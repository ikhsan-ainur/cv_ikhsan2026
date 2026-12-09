const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const code = fs.readFileSync('assets/js/theme.js', 'utf8');
const values = new Map();
function load(readyState, language = 'en') {
  const documentEvents = new Map();
  const buttonEvents = new Map();
  const attributes = new Map();
  const button = {
    addEventListener(name, handler) { buttonEvents.set(name, handler); },
    setAttribute(name, value) { attributes.set(name, value); }
  };
  const document = {
    readyState,
    documentElement: { dataset: {}, lang: language },
    addEventListener(name, handler) { documentEvents.set(name, handler); },
    querySelectorAll() { return [button]; }
  };
  const localStorage = {
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, value); }
  };
  vm.runInNewContext(code, { document, localStorage });
  return { document, documentEvents, buttonEvents, attributes };
}

const first = load('loading');
assert.equal(first.document.documentElement.dataset.theme, 'light');
first.documentEvents.get('DOMContentLoaded')();
first.buttonEvents.get('click')();
assert.equal(first.document.documentElement.dataset.theme, 'dark');
assert.equal(first.attributes.get('aria-pressed'), 'true');
assert.equal(values.get('cv-theme'), 'dark');
first.document.documentElement.lang = 'id';
first.documentEvents.get('languagechange')();
assert.equal(first.attributes.get('aria-label'), 'Aktifkan mode terang');
first.buttonEvents.get('click')();
assert.equal(first.document.documentElement.dataset.theme, 'light');

values.set('cv-theme', 'dark');
const next = load('complete');
assert.equal(next.document.documentElement.dataset.theme, 'dark');
assert.equal(next.attributes.get('aria-pressed'), 'true');
next.buttonEvents.get('click')();
assert.equal(next.document.documentElement.dataset.theme, 'light');
console.log('PASS theme toggle, saved preference, and language labels');
