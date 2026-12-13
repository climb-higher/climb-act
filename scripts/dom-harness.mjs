/**
 * A small DOM stand-in so tests can click and type through index.html.
 * It is not a browser. It only supports the controls these tests press.
 */
import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function attrsFrom(raw) {
  const attrs = {};
  const re = /([:@\w-]+)(?:\s*=\s*"([^"]*)")?/g;
  let m;
  while ((m = re.exec(raw))) attrs[m[1]] = m[2] == null ? "" : m[2];
  return attrs;
}

function makeEl(tag, attrs) {
  const el = {
    tagName: String(tag || "div").toUpperCase(),
    attrs,
    id: attrs.id || "",
    className: attrs.class || "",
    value: attrs.value || "",
    textContent: "",
    children: [],
    parent: null,
    classList: {
      contains(name) {
        return (el.className || "").split(/\s+/).includes(name);
      },
      toggle(name, on) {
        const has = el.classList.contains(name);
        const next = on == null ? !has : !!on;
        const parts = (el.className || "").split(/\s+/).filter((part) => part && part !== name);
        if (next) parts.push(name);
        el.className = parts.join(" ");
      },
      add(name) { el.classList.toggle(name, true); },
      remove(name) { el.classList.toggle(name, false); }
    },
    style: {},
    dataset: {
      act: attrs["data-act"] || "",
      arg: attrs["data-arg"] || "",
      arg2: attrs["data-arg2"] || "",
      enter: attrs["data-enter"] || ""
    },
    getAttribute(name) { return Object.prototype.hasOwnProperty.call(el.attrs, name) ? el.attrs[name] : null; },
    hasAttribute(name) { return Object.prototype.hasOwnProperty.call(el.attrs, name); },
    setAttribute(name, value) {
      el.attrs[name] = String(value);
      if (name === "id") el.id = el.attrs.id;
      if (name === "class") el.className = el.attrs.class;
    },
    closest(sel) {
      if (sel === "[data-act]" && el.dataset.act) return el;
      if (sel === "[data-enter]" && el.dataset.enter) return el;
      return null;
    },
    contains(node) {
      if (node === el) return true;
      return el.children.some((child) => child.contains && child.contains(node));
    },
    querySelector(sel) { return queryAll(el, sel)[0] || null; },
    querySelectorAll(sel) { return queryAll(el, sel); },
    focus() { current.activeElement = el; },
    blur() { if (current.activeElement === el) current.activeElement = current.body; },
    parentNode: null,
    innerHTML: "",
    appendChild(child) {
      this.children.push(child);
      child.parent = this;
      child.parentNode = this;
      return child;
    },
    removeChild(child) {
      this.children = this.children.filter((node) => node !== child);
      child.parentNode = null;
      return child;
    },
    remove() { if (this.parentNode) this.parentNode.removeChild(this); },
    click() {}
  };
  return el;
}

function queryAll(scope, sel) {
  const out = [];
  const nodes = scope.tagName ? [scope].concat(scope.children || []) : scope.children || [];
  const walk = scope.children || [];
  const all = [];
  (function rec(node) {
    all.push(node);
    (node.children || []).forEach(rec);
  })(scope);
  const attr = sel.match(/^\[([^=\]]+)="([^"]*)"\]$/);
  const present = sel.match(/^\[([^=\]]+)\]$/);
  const cls = sel.match(/^\.([A-Za-z0-9_-]+)$/);
  const id = sel.match(/^#([A-Za-z0-9_-]+)$/);
  const tag = sel.match(/^[a-z0-9]+$/i);
  for (const node of all) {
    if (node === scope && scope.tagName === "DIV" && scope.id === "app") continue;
    if (attr && node.getAttribute && node.getAttribute(attr[1]) === attr[2]) out.push(node);
    else if (present && node.getAttribute && node.getAttribute(present[1]) != null) out.push(node);
    else if (cls && node.classList && node.classList.contains(cls[1])) out.push(node);
    else if (id && node.id === id[1]) out.push(node);
    else if (tag && node.tagName === tag[0].toUpperCase()) out.push(node);
  }
  return out;
}

function indexTree(rootEl, bucket) {
  bucket.push(rootEl);
  (rootEl.children || []).forEach((child) => indexTree(child, bucket));
}

function parseChildren(html) {
  const roots = [];
  const re = /<([a-zA-Z0-9]+)([^>]*)>([\s\S]*?)<\/\1>|<([a-zA-Z0-9]+)([^>]*)\/?>/g;
  let m;
  let last = 0;
  const found = [];
  while ((m = re.exec(html))) {
    found.push(m);
  }
  // A flat scan is enough: tests look up ids and data-act, not layout.
  const tagRe = /<([a-zA-Z0-9]+)(\s[^<>]*?)?\s*(\/?)>/g;
  const skip = new Set(["br", "hr", "img", "input", "meta", "link", "source"]);
  while ((m = tagRe.exec(html))) {
    const tag = m[1].toLowerCase();
    if (tag === "!--") continue;
    const el = makeEl(tag, attrsFrom(m[2] || ""));
    if (!m[3] && !skip.has(tag)) {
      const close = new RegExp("</" + tag + ">", "i");
      const rest = html.slice(m.index + m[0].length);
      const end = rest.search(close);
      el.textContent = end >= 0 ? rest.slice(0, end).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "";
    }
    roots.push(el);
    last = m.index;
  }
  return roots;
}

const store = {};
const sessionStore = {};
function memoryStorage(bucket) {
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(bucket, k) ? bucket[k] : null; },
    setItem(k, v) { bucket[k] = String(v); },
    removeItem(k) { delete bucket[k]; },
    clear() { for (const k of Object.keys(bucket)) delete bucket[k]; }
  };
}

const timers = [];
const current = { activeElement: null, body: null, app: null, byId: {} };

function rebuild(host, html) {
  host.children = parseChildren(html);
  host.children.forEach((child) => { child.parent = host; });
  host._html = html;
  current.byId = {};
  const all = [];
  indexTree(current.body || host, all);
  for (const node of all) if (node.id) current.byId[node.id] = node;
  if (current.activeElement && current.activeElement !== current.body && !(current.body && current.body.contains(current.activeElement))) {
    current.activeElement = current.body;
  }
}

function boot(seed, options) {
  for (const k of Object.keys(store)) delete store[k];
  for (const k of Object.keys(sessionStore)) delete sessionStore[k];
  if (seed) Object.assign(store, seed);
  timers.length = 0;
  current.byId = {};
  const body = makeEl("body", {});
  const app = makeEl("div", { id: "app" });
  const live = makeEl("div", { id: "climbLive" });
  const toasts = makeEl("div", { id: "toasts" });
  body.children = [app, live, toasts];
  current.body = body;
  current.app = app;
  current.activeElement = body;
  current.byId.app = app;
  current.byId.climbLive = live;
  current.byId.toasts = toasts;
  Object.defineProperty(app, "innerHTML", {
    get() { return app._html || ""; },
    set(html) { rebuild(app, String(html)); }
  });
  Object.defineProperty(live, "textContent", {
    get() { return live._text || ""; },
    set(v) { live._text = String(v); }
  });

  const listeners = { click: [], keydown: [] };
  app.addEventListener = (type, fn) => { (listeners[type] = listeners[type] || []).push(fn); };
  app.dispatch = (type, event) => { (listeners[type] || []).forEach((fn) => fn(event)); };

  const document = {
    getElementById(id) { return current.byId[id] || null; },
    querySelector(sel) { return app.querySelector(sel); },
    querySelectorAll(sel) { return app.querySelectorAll(sel); },
    addEventListener() {},
    removeEventListener() {},
    createElement(tag) { return makeEl(tag, {}); },
    body,
    documentElement: body
  };
  Object.defineProperty(document, "activeElement", {
    get() { return current.activeElement; },
    set(el) { current.activeElement = el; }
  });

  const sandbox = {
    console,
    document,
    localStorage: memoryStorage(store),
    sessionStorage: memoryStorage(sessionStore),
    location: { protocol: "file:", href: "file:///index.html", search: "" },
    history: { replaceState() {}, pushState() {} },
    navigator: {},
    requestAnimationFrame() { return 0; },
    cancelAnimationFrame() {},
    setTimeout(fn) { timers.push(fn); return timers.length; },
    clearTimeout() {},
    setInterval() { return 1; },
    clearInterval() {},
    confirm() { return sandbox._confirm !== false; },
    prompt() { return sandbox._prompt == null ? "" : sandbox._prompt; },
    alert() {},
    URL: { createObjectURL() { return "blob:report"; }, revokeObjectURL() { sandbox._revoked = true; } },
    Blob: function Blob() {},
    getComputedStyle() { return { content: "none" }; }
  };
  sandbox.window = sandbox;
  sandbox.addEventListener = () => {};
  sandbox.removeEventListener = () => {};
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const file of ["app/flags.js", "app/version.js", "app/data.js", "app/starter-data.js", "app/content-v2.js", "app/bank.js", "app/generators.js", "app/variety.js", "app/config.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  }
  options = options || {};
  if (options.flags) Object.assign(sandbox.CLIMB_FLAGS, options.flags);
  if (options.sessionThrows) sandbox.sessionStorage.getItem = () => { throw new Error("blocked"); };
  const html = fs.readFileSync(path.join(root, "app/index.html"), "utf8");
  const scripts = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)];
  vm.runInContext(scripts[scripts.length - 1][1], sandbox, { filename: "app/index.html" });
  return { sandbox, document, app, store, sessionStore, timers };
}

export function click(app, act, arg) {
  const els = app.querySelectorAll(`[data-act="${act}"]`);
  const el = arg == null ? els[0] : els.find((node) => node.getAttribute("data-arg") === String(arg));
  if (!el) throw new Error("missing control " + act + (arg == null ? "" : " " + arg));
  el.focus();
  app.dispatch("click", { target: el, preventDefault() {}, key: "" });
  return el;
}

export function key(app, el, name) {
  el.focus();
  app.dispatch("keydown", { key: name, target: el, preventDefault() {} });
}

export function flush(timers) {
  const queued = timers.splice(0, timers.length);
  queued.forEach((fn) => fn());
}

export function htmlOf(app) {
  return app.innerHTML;
}

export function bootApp(seed, options) {
  return boot(seed, options);
}
