const assert = require('node:assert/strict');
const {test} = require('node:test');
globalThis.self = globalThis;
require('../assets/calculator/engines.js');
require('../assets/calculator/hp15c.js');
require('../assets/calculator/preview.js');

const {createSession, keyboardCommand} = globalThis.rpnKitPreview;

function press(session, labels) {
  return labels.reduce((_, label) => {
    const key = session.keys.find(face => face.label === label);
    assert.ok(key, 'Missing key: ' + label);
    return session.press(key.command);
  }, session.press());
}

function numeric(frame) {
  return Number(frame.value.replaceAll(',', ''));
}

test('All financial models and HP 15C use actual arithmetic engines', () => {
  for (const model of ['hp12c', 'hp12c-platinum', 'hp15c']) {
    const session = createSession(model);
    assert.equal(numeric(press(session, ['8','ENTER','3','+'])), 11, model);
    assert.equal(numeric(createSession(model).press()), 0, model);
  }
  const session = createSession('ba-ii-plus');
  assert.equal(numeric(press(session, ['8','+','3','='])), 11);
  assert.equal(numeric(createSession('ba-ii-plus').press()), 0);
});

test('HP 12C and Platinum compound interest over twelve periods', () => {
  for (const model of ['hp12c', 'hp12c-platinum']) {
    const session = createSession(model);
    const result = press(session, ['1','0','0','0','CHS','PV','1','i','1','2','n','FV']);
    assert.equal(numeric(result), Math.round(1000 * Math.pow(1.01, 12) * 100) / 100);
  }
});

test('BA II Plus computes annual interest via the actual TVM worksheet', () => {
  const session = createSession('ba-ii-plus');
  assert.equal(numeric(press(session, ['2','N','1','0','0','PV','1','2','1','+/−','FV','CPT','I/Y'])), 10);
});

test('HP 15C square root and sessions do not share emulator state', () => {
  const first = createSession('hp15c');
  const second = createSession('hp15c');
  assert.equal(numeric(press(first, ['9','√x'])), 3);
  assert.equal(numeric(second.press()), 0);
});

test('Scientific 991 expressions, trigonometry, errors and distinct profiles', () => {
  const session = createSession('scientific-991', 'la');
  assert.equal(numeric(press(session, ['8','+','3','='])), 11);
  session.press('text:sin(30)');
  assert.ok(Math.abs(numeric(session.press('=')) - .5) < 1e-9);
  session.press('text:1/0');
  assert.equal(session.press('=').rejected, true);
  session.press('text:sqrt(49)');
  assert.equal(numeric(session.press('=')), 7);
  assert.equal(numeric(createSession('scientific-991','classic').press()), 0);
  assert.equal(JSON.parse(globalThis.rpnKitProfiles()).length, 58);
});

test('Physical-key mappings respect notation and isolate fresh previews', () => {
  const classic = createSession('hp12c');
  const platinum = createSession('hp12c-platinum');
  assert.equal(keyboardCommand('hp12c','Enter',classic.keys),'enter');
  assert.equal(keyboardCommand('hp12c','*',classic.keys),'multiply');
  assert.equal(keyboardCommand('scientific-991','Enter',createSession('scientific-991').keys),'=');
  press(classic,['2','ENTER','8','+']);
  assert.equal(numeric(platinum.press()),0);
  assert.equal(numeric(classic.press()),10);
});

test('Worked guide examples agree with independent formulas and the pinned engines', () => {
  const payment=12000*0.01/(1-1.01**-12);
  const annuity=100*(1.01**12-1)/0.01;
  const expected={
    'successive-discounts-hp-12c':[500*.8*.9,100*(.8*.9-1)],
    'percent-change-hp-12c':[100*(92/80-1),100*(80/92-1)],
    'fixed-payment-hp-12c':[-payment,12*payment-12000],
    'present-value-hp-12c':[-10000/1.01**24],
    'begin-end-hp-12c':[annuity,annuity*1.01],
    'effective-annual-rate-hp-12c':[100*(1.01**12-1)],
    'algebraic-rpn-hp-12c-platinum':[(45+15)/3,(45+15)/3],
    'annual-yield-ba-ii-plus':[100*(Math.cbrt(10648/8000)-1)],
    'savings-deposits-ba-ii-plus':[-10000*.06/(1.06**5-1)],
    'hypotenuse-hp-15c':[Math.hypot(6,8)],
    'mean-hp-15c':[(12+16+23+17)/4],
    'radians-degrees-scientific-991':[Math.sin(30*Math.PI/180),Math.sin(Math.PI/6)],
    'fractions-decimals-scientific-991':[3/4+1/8,7/8]
  };
  const guides=require('../content/guides.json');
  assert.deepEqual(guides.map(guide=>guide.en.slug).sort(),Object.keys(expected).sort());
  for(const guide of guides){
    const answers=expected[guide.en.slug];
    assert.equal(guide.examples.length,answers.length);
    guide.examples.forEach(({keys,result},index)=>{
      const labels=keys.split(' ').flatMap(key=>/^\d+$/.test(key)?[...key]:[key]);
      const frame=press(createSession(guide.model),labels);
      assert.equal(frame.rejected,false,keys);
      if(result==='(7)/(8)'){
        assert.equal(frame.value,'\\frac{7}{8}');
        assert.equal(answers[index],.875);
      } else {
        assert.equal(frame.value.replaceAll(',',''),result,keys);
        assert.equal(answers[index].toFixed(result.split('.')[1].length),result,keys);
      }
    });
  }
});
