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
