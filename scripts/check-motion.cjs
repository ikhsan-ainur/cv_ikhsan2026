// Unit checks for accordion state and interrupted transitions; no browser-layout claims.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const code = fs.readFileSync('assets/js/main.js', 'utf8').split('// Smooth native details enhancement.')[1].split('\n').slice(1).join('\n');
const handlers = {}, motionHandlers = {}, documentHandlers = {};
let click, prevented = false;
const animations = [];
const styles = { removeProperty(key) { delete this[key]; } };
const summary = { addEventListener(_, fn) { click = fn; }, getBoundingClientRect() { return { height: 60 }; } };
const body = { getBoundingClientRect() { return { height: 100 }; } };
const details = {
  open: false, style: styles,
  querySelector(selector) { return selector === 'summary' ? summary : body; },
  getBoundingClientRect() { return { height: this.open ? 162 : 62 }; },
  animate(frames, options) { const animation = { frames, options, cancelled: false, cancel() { this.cancelled = true; } }; animations.push(animation); return animation; }
};
const preference = { matches: false, addEventListener(event, fn) { motionHandlers[event] = fn; } };
const document = { hidden: false, querySelectorAll() { return [details]; }, addEventListener(event, fn) { documentHandlers[event] = fn; } };
vm.runInNewContext(code, { Map, Array, parseFloat, document, motionPreference: preference,
  getComputedStyle() { return { borderTopWidth: '1', borderBottomWidth: '1' }; },
  window: { addEventListener(event, fn) { handlers[event] = fn; } }
});
function press() { prevented = false; click({ defaultPrevented: false, preventDefault() { prevented = true; } }); }
press(); assert.equal(prevented, true); assert.equal(details.open, true);
assert.equal(animations[0].frames.height[1], '162px');
animations[0].onfinish(); assert.equal(details.open, true); assert.equal(styles.height, undefined);
console.log('PASS open animation and natural height');
press(); assert.equal(animations[1].frames.height[1], '62px');
animations[1].onfinish(); assert.equal(details.open, false); assert.equal(styles.overflow, undefined);
console.log('PASS close animation and state cleanup');
press(); const interrupted = animations.at(-1); press(); assert.equal(interrupted.cancelled, true);
animations.at(-1).onfinish(); assert.equal(details.open, false);
console.log('PASS rapid reverse cancels previous animation');
press(); handlers.resize(); assert.equal(details.open, true); assert.equal(styles.height, undefined);
console.log('PASS resize settles requested state');
press(); preference.matches = true; motionHandlers.change({ matches: true });
assert.equal(details.open, false); assert.equal(styles.height, undefined);
press(); assert.equal(prevented, false);
console.log('PASS reduced motion keeps native behavior');
preference.matches = false; press(); document.hidden = true; documentHandlers.visibilitychange();
assert.equal(details.open, true); assert.equal(styles.height, undefined);
console.log('PASS hidden document settles animation');
