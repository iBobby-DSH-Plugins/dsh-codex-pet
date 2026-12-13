/* Verify the actual browser template without reading or generating user assets. */
'use strict';

function makeEl() {
  return {
    style: { setProperty(k, v) { this[k] = v; }, removeProperty() {} },
    className: '', dataset: {}, listeners: {}, children: null,
    setAttribute() {}, removeAttribute() {},
    appendChild(c) { (this.children ??= []).push(c); },
    remove() {},
    getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 100 }; },
    setPointerCapture() {},
    addEventListener(t, f) { (this.listeners[t] ??= []).push(f); },
  };
}
const createdEls = [];
global.document = {
  createElement: () => { const e = makeEl(); createdEls.push(e); return e; },
  getElementById: () => null,
  head: { appendChild() {} },
};
const windowEvents = new EventTarget();
global.window = Object.assign(windowEvents, {
  innerWidth: 390,
  innerHeight: 700,
  matchMedia(query) {
    if (query !== '(width < 768px)') throw new Error('unexpected pet media query: ' + query);
    return { get matches() { return window.innerWidth < 768; } };
  },
});
let rafCb = null;
global.requestAnimationFrame = (cb) => { rafCb = cb; return 1; };
global.cancelAnimationFrame = () => {};

let loadedEntry = null;
global.window.__ModuleLoader__ = { load(entry) { loadedEntry = entry; } };

let refStore = [], effectStore = [], refIdx = 0, effectIdx = 0;
const reactStub = {
  useRef(init) { const i = refIdx++; if (!(i in refStore)) refStore[i] = { current: init }; return refStore[i]; },
  useEffect(fn) { effectStore[effectIdx++] = fn; },
  useSyncExternalStore(_s, get) { return get(); },
  createElement(type, props) { return { type, props }; },
};
const req = (id) => { if (id === 'react') return reactStub; throw new Error('unexpected require: ' + id); };

const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const template = fs.readFileSync(path.join(__dirname, 'lib/client.template.js'), 'utf8');
vm.runInThisContext(template.replace('__CONFIG_JSON__', '{}').replace('__SPRITESHEET_DATA_URI__', 'data:image/png;base64,'));
if (!loadedEntry) throw new Error('bundle did not register via __ModuleLoader__');
console.log('module id:', loadedEntry.id);
const mod = loadedEntry.factory(req);

// 纯函数
console.log('deriveActivity(tool) ->', mod.deriveActivity({ running: true, runningCalls: [{ name: 'Write' }], pending: [] }), '(expect running)');
console.log('deriveActivity(streaming) ->', mod.deriveActivity({ running: true, runningCalls: [], pending: [] }), '(expect review)');
console.log('deriveActivity(idle) ->', mod.deriveActivity({ running: false, runningCalls: [], pending: [] }), '(expect idle)');

// apply 注册
let registerArgs = null;
const sessionSnap = { running: false, runningCalls: [], partial: null, pending: [] };
const interactions = new Map();
const ctx = {
  slots: {
    register(o, c) { registerArgs = { options: o, component: c }; return () => {}; },
    inject(name, cb) { cb(); },
  },
  uiSession: {
    adapter: { current: {
      getSnapshot: () => ({ key: 'session-1', hooks: {
        session: { getSnapshot: () => sessionSnap, subscribe: () => () => {} },
        chat: { getSnapshot: () => ({ legacy: sessionSnap }), subscribe: () => () => {} },
      } }),
      subscribe: () => () => {},
    } },
    pendingInteractions: { getSnapshot: () => interactions, subscribe: () => () => {} },
  },
};
mod.apply(ctx);
if (!registerArgs) throw new Error('apply did not register');
console.log('registered:', registerArgs.options.name, '/', registerArgs.options.id, '/', registerArgs.options.label);

// 挂载（render + mount effect）
function beginRender() { refIdx = 0; effectIdx = 0; effectStore = []; }
function render() {
  beginRender();
  const wrapped = registerArgs.component({});
  return wrapped.type(wrapped.props);
}
const el = render();
console.log('component:', el.type, '/', el.props.className);
const assert = require('node:assert/strict');
if (refStore[0]) refStore[0].current = makeEl();
effectStore[0](); effectStore[1](); effectStore[2]();
const petEl = window.__pet.element;
assert.equal(petEl.style.WebkitAppRegion, 'no-drag', 'the exported sprite keeps its own drag interaction');
const style = createdEls.find(element => element.id === 'codex-to-dsh-pet-style');
assert.ok(style.textContent.includes('@media (width < 768px){.' + el.props.className + '{display:none}}'),
  'the exported overlay, including the sprite and bubble, is hidden on narrow viewports');
assert.equal(petEl.style.left, undefined, 'no placement while compact');
window.innerWidth = 768;
window.dispatchEvent(new Event('resize'));
assert.equal(petEl.style.left, '636px', 'placement resumes at the breakpoint');
console.log('pet mounted:', !!petEl, '| debug handle:', !!global.window.__pet);
sessionSnap.running = true;
sessionSnap.runningCalls = [{ name: 'read' }];
render(); effectStore[1](); effectStore[2]();
const bubble = createdEls.find(element => element.className === 'codex-to-dsh-pet-bubble');
assert.ok(bubble.textContent.includes('read'), 'current chat tool reaches the bubble');
assert.equal(bubble.style.display, 'block');
interactions.set('another-session', { key: 'question', kind: 'question' });
render(); effectStore[1](); effectStore[2]();
assert.equal(bubble.style.display, 'block', 'another session cannot hide this tool');
interactions.set('session-1', { key: 'approval', kind: 'approval' });
render(); effectStore[1](); effectStore[2]();
assert.equal(window.__pet.animation, 'waiting');
interactions.clear();
sessionSnap.running = false;
sessionSnap.runningCalls = [];
render(); effectStore[1](); effectStore[2]();
assert.equal(bubble.style.display, 'none', 'idle closes the working bubble');


console.log('\nVERIFY OK');
