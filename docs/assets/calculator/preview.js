(() => {
  const supportedModels = Object.freeze([
    'hp12c', 'hp12c-platinum', 'hp15c', 'ba-ii-plus', 'scientific-991'
  ]);
  const locale = () => (
    globalThis.document?.documentElement.lang.toLowerCase().startsWith('pt')
      ? 'pt' : 'en'
  );
  const translations = Object.freeze({
    en: {
      reset: 'Reset calculator', expression: 'Mathematical expression',
      screen: 'Calculation display', keyboard: 'Calculator keyboard',
      profile: 'Scientific profile', error: 'Calculation error',
      unavailable: 'Calculator preview could not load. Please refresh.',
      stopped: 'Program stopped at the browser preview limit.',
      scope: 'Interactive practice. Screen-only tools from the mobile app are not available here. Results are calculated locally.'
    },
    pt: {
      reset: 'Reiniciar calculadora', expression: 'Expressão matemática',
      screen: 'Visor da calculadora', keyboard: 'Teclado da calculadora',
      profile: 'Perfil científico', error: 'Erro de cálculo',
      unavailable: 'Não foi possível carregar a calculadora. Atualize a página.',
      stopped: 'Programa interrompido no limite da prévia web.',
      scope: 'Prática interativa. Ferramentas que dependem de telas do app não estão disponíveis aqui. Os cálculos são realizados localmente.'
    }
  });
  const localized = name => translations[locale()][name];

  function createSession(model, profile = 'la') {
    if (!supportedModels.includes(model)) throw new RangeError('Unknown calculator model');
    if (model === 'hp15c') {
      const machine = globalThis.rpnKitHp15Factory();
      return Object.freeze({
        keys: JSON.parse(globalThis.rpnKitKeys(model, profile)),
        press(command = '') {
          const [value, prefix, indicators, running, pause] =
            JSON.parse(machine(command === '' || command === 'tick' ? null : command, null));
          return {
            value: String(value),
            expression: '',
            indicators: [prefix, indicators].filter(Boolean).join('  '),
            running, delay: pause > 0 ? pause : 60,
            rejected: String(value).startsWith('Error')
          };
        }
      });
    }
    const machine = globalThis.rpnKitCreateEngine(model, profile);
    return Object.freeze({
      keys: JSON.parse(globalThis.rpnKitKeys(model, profile)),
      press(command = '') {
        return JSON.parse(machine(command));
      }
    });
  }

  function element(tag, className, text = '') {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function displayText(value) {
    return value
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
      .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
      .replaceAll('\\times', '×')
      .replaceAll('\\angle', '∠');
  }

  const financialOrder = [
    0,1,2,3,4,16,20,21,22,23, 5,6,7,8,9,17,25,26,27,28,
    29,14,12,13,18,15,30,31,32,33, 19,24,10,11,34,35,36,37
  ];
  const landscapeOrder = {
    hp12c: financialOrder,
    'hp12c-platinum': financialOrder,
    hp15c: [
      0,1,2,3,4,29,20,21,22,23, 5,6,7,8,9,16,25,26,27,28,
      10,11,12,13,14,15,30,31,32,33, 19,24,17,18,34,35,36,37
    ],
    'ba-ii-plus': [
      0,1,2,3,25,26,27,18, 4,5,6,7,8,30,31,32,23, 9,10,11,12,13,35,36,37,28,
      14,15,16,17,24,40,41,42,33, 19,20,21,22,29,34,39,38
    ]
  };

  function scientificLegend(text) {
    const symbols = {
      'asin(': 'sin⁻¹', 'acos(': 'cos⁻¹', 'atan(': 'tan⁻¹', 'diff(': 'd/dx',
      'sum(': 'Σ', 'cbrt(': '∛', 'root(': 'ⁿ√', '10^': '10ˣ', 'exp(': 'eˣ',
      store: 'STO', subtract: 'M−', fraction: 'a b/c', 'sd(': 'σ'
    };
    return symbols[text] ?? text?.replace(/[(]$/, '');
  }

  function makeKey(key, scientific) {
    const button = element('button', 'calculator-key');
    button.type = 'button';
    button.dataset.command = key.command;
    button.dataset.face = key.label;
    button.setAttribute('aria-label', [key.label, key.upper, key.lower].filter(Boolean).join(', '));
    const legend = element('span', 'calculator-key-legend');
    const face = element('span', 'calculator-key-face');
    const format = text => scientific ? scientificLegend(text) : text;
    if (key.upper) legend.append(element('span', 'calculator-key-upper', format(key.upper)));
    face.append(element('span', 'calculator-key-label', key.label));
    if (key.lower) {
      (scientific ? legend : face).append(element('span', 'calculator-key-lower', format(key.lower)));
    }
    if (/^[0-9]$/.test(key.label)) button.classList.add('digit');
    if (key.label.length >= 4) button.classList.add('compact');
    button.append(legend, face);
    return button;
  }

  function keyboardCommand(model, key, keys) {
    const aliases = { '*': '×', '/': '÷', '-': '−', '.': '•' };
    const direct = keys.find(face => face.label === key);
    if (direct) return direct.command;
    const label = key === 'Enter'
      ? (model === 'scientific-991' ? '=' : 'ENTER')
      : key === 'Backspace' ? (model === 'scientific-991' ? 'DEL' : model === 'hp15c' ? '←' : model === 'ba-ii-plus' ? '→' : 'CLx')
      : key === 'Escape' ? (model === 'scientific-991' ? 'AC' : model === 'hp15c' ? '←' : model === 'ba-ii-plus' ? 'CE|C' : 'CLx')
      : aliases[key] || key;
    return keys.find(face => face.label === label)?.command;
  }

  function mount(root) {
    const model = root.dataset.calculatorModel;
    const isScientific = model === 'scientific-991';
    let profile = 'la';
    let session = createSession(model, profile);
    let timer;
    let ticks = 0;
    let frame = session.press();

    root.classList.add('calculator-preview');
    root.tabIndex = 0;
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', localized('keyboard'));

    const screen = element('div', 'calculator-screen');
    screen.setAttribute('aria-label', localized('screen'));
    const indicators = element('div', 'calculator-indicators');
    const expression = isScientific
      ? element('input', 'calculator-expression-input')
      : element('div', 'calculator-expression');
    if (isScientific) {
      expression.type = 'text';
      expression.maxLength = 300;
      expression.spellcheck = false;
      expression.autocomplete = 'off';
      expression.inputMode = 'text';
      expression.setAttribute('aria-label', localized('expression'));
    }
    const value = element('output', 'calculator-value');
    value.setAttribute('aria-live', 'polite');
    value.setAttribute('aria-atomic', 'true');
    const toolbar = element('div', 'calculator-toolbar');
    const reset = element('button', 'calculator-reset', localized('reset'));
    reset.type = 'button';
    const resetIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    resetIcon.setAttribute('viewBox', '0 0 20 20');
    resetIcon.setAttribute('aria-hidden', 'true');
    const arc = document.createElementNS(resetIcon.namespaceURI, 'path');
    arc.setAttribute('d', 'M3 3v6h6M3.5 8A7 7 0 1 1 4 14');
    resetIcon.append(arc);
    reset.prepend(resetIcon);
    const grid = element('div', 'calculator-key-grid');
    grid.dataset.calculatorModel = model;
    const scope = element('p', 'calculator-status', localized('scope'));
    const status = element('p', 'calculator-status');
    status.setAttribute('role', 'status');

    screen.append(indicators, expression, value);
    if (isScientific) {
      const label = element('label', 'calculator-profile-label', localized('profile') + ' ');
      const selector = element('select', 'calculator-profile');
      for (const option of JSON.parse(globalThis.rpnKitProfiles())) {
        const node = element('option', '', option.label);
        node.value = option.value;
        selector.append(node);
      }
      selector.value = profile;
      selector.addEventListener('change', () => {
        profile = selector.value;
        rebuild();
      });
      label.append(selector);
      toolbar.append(label);
    }
    toolbar.append(reset);
    const surround = element('div', 'calculator-surround');
    surround.append(screen);
    root.replaceChildren(surround, grid, toolbar, status, scope);

    function render() {
      indicators.textContent = frame.indicators || '\u00a0';
      if (isScientific) {
        if (expression.value !== frame.expression) expression.value = frame.expression;
      } else {
        expression.textContent = frame.expression || '\u00a0';
      }
      value.textContent = displayText(frame.value || '\u00a0');
      status.textContent = frame.rejected ? localized('error') : '';
      root.classList.toggle('calculator-preview--error', frame.rejected);
    }

    function update(command, tick = false) {
      clearTimeout(timer);
      if (!tick) ticks = 0;
      try {
        frame = session.press(command);
        render();
        if (!frame.running) return;
        if (++ticks >= 300) {
          frame = session.press(model === 'hp15c' ? 'P' : 'run');
          render();
          status.textContent = localized('stopped');
          return;
        }
        timer = setTimeout(() => update('tick', true), Math.max(30, frame.delay || 60));
      } catch (error) {
        frame = {value: localized('error'), expression: isScientific ? expression.value : '',
          indicators: '', running: false, rejected: true};
        render();
      }
    }

    let buttons;
    let landscape = false;
    function arrangeKeys() {
      const active = document.activeElement;
      const order = landscapeOrder[model];
      grid.replaceChildren(...(landscape ? order.map(index => buttons[index]) : buttons));
      if (buttons.includes(active)) active.focus({preventScroll: true});
    }

    function renderKeys() {
      buttons = session.keys.map(key => {
        const button = makeKey(key, isScientific);
        button.addEventListener('click', () => update(key.command));
        return button;
      });
      if (!isScientific) return arrangeKeys();
      const functions = element('div', 'scientific-functions');
      const numbers = element('div', 'scientific-numbers');
      const firstDigit = buttons.findIndex(button => button.dataset.face === '7');
      functions.append(...buttons.slice(0, firstDigit));
      numbers.append(...buttons.slice(firstDigit));
      grid.replaceChildren(functions, numbers);
    }

    if (!isScientific) {
      const observer = new ResizeObserver(([entry]) => {
        const wide = entry.contentRect.width >= 556;
        if (wide === landscape) return;
        landscape = wide;
        grid.classList.toggle('landscape', wide);
        arrangeKeys();
      });
      observer.observe(grid);
    }

    function rebuild() {
      clearTimeout(timer);
      ticks = 0;
      session = createSession(model, profile);
      frame = session.press();
      renderKeys();
      render();
    }

    reset.addEventListener('click', rebuild);
    if (isScientific) {
      expression.addEventListener('input', () => update('text:' + expression.value));
      expression.addEventListener('keydown', event => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        update('=');
      });
    }
    root.addEventListener('keydown', event => {
      if (event.target !== root || event.ctrlKey || event.metaKey || event.altKey) return;
      const command = keyboardCommand(model, event.key, session.keys);
      if (command === undefined) return;
      event.preventDefault();
      const face = buttons.find(button => button.dataset.command === command)?.lastElementChild;
      if (face && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        face.animate([{transform: 'translateY(2px)', filter: 'brightness(.7)'}, {transform: 'none'}], 145);
      }
      update(command);
    });
    renderKeys();
    render();
  }

  function initialize() {
    document.querySelectorAll('[data-calculator-model]').forEach(root => {
      if (root.dataset.calculatorMounted || root.classList.contains('calculator-key-grid')) return;
      root.dataset.calculatorMounted = 'true';
      try {
        mount(root);
      } catch (error) {
        root.replaceChildren(element('p', 'calculator-status', localized('unavailable')));
      }
    });
  }

  globalThis.rpnKitPreview = Object.freeze({createSession, keyboardCommand, initialize});
  if (globalThis.document) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize);
    else initialize();
  }
})();
