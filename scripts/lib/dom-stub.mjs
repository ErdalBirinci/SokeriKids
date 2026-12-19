// Minimal DOM stub for Node-based checks (V9, V12) and unit tests. Test tool only; never shipped.
// It implements only the small API surface the app uses and throws on innerHTML-style access.

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

function kebab(name) {
  return String(name).replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
}

export class StubEvent {
  constructor(type, init = {}) {
    this.type = String(type);
    this.bubbles = init.bubbles !== false;
    this.cancelable = !!init.cancelable;
    this.defaultPrevented = false;
    this.propagationStopped = false;
    this.target = null;
    this.currentTarget = null;
    Object.assign(this, init);
  }
  preventDefault() { this.defaultPrevented = true; }
  stopPropagation() { this.propagationStopped = true; }
}

export class StubCustomEvent extends StubEvent {
  constructor(type, init = {}) {
    super(type, init);
    this.detail = init.detail;
  }
}

class ClassList {
  constructor(el) { this.el = el; }
  _list() { return (this.el.getAttribute('class') || '').split(/\s+/).filter(Boolean); }
  _set(list) { this.el.setAttribute('class', list.join(' ')); }
  add(...names) { const l = this._list(); for (const n of names) if (n && !l.includes(n)) l.push(n); this._set(l); }
  remove(...names) { this._set(this._list().filter((n) => !names.includes(n))); }
  contains(n) { return this._list().includes(n); }
  toggle(n, force) {
    const want = force === undefined ? !this.contains(n) : !!force;
    if (want) this.add(n); else this.remove(n);
    return want;
  }
  get length() { return this._list().length; }
  toString() { return this.el.getAttribute('class') || ''; }
}

export class StubNode {
  constructor(doc, nodeType) {
    this.ownerDocument = doc;
    this.nodeType = nodeType;
    this.parentNode = null;
    this.childNodes = [];
    this._listeners = new Map();
  }
  get children() { return this.childNodes.filter((n) => n.nodeType === 1); }
  get childElementCount() { return this.children.length; }
  get firstChild() { return this.childNodes[0] || null; }
  get lastChild() { return this.childNodes[this.childNodes.length - 1] || null; }
  get parentElement() { return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null; }
  get nextSibling() { if (!this.parentNode) return null; const i = this.parentNode.childNodes.indexOf(this); return this.parentNode.childNodes[i + 1] || null; }
  appendChild(child) {
    if (!child) return child;
    if (child.nodeType === 11) {
      for (const c of child.childNodes.slice()) this.appendChild(c);
      return child;
    }
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }
  insertBefore(child, ref) {
    if (!ref) return this.appendChild(child);
    if (child.nodeType === 11) { for (const c of child.childNodes.slice()) this.insertBefore(c, ref); return child; }
    if (child.parentNode) child.parentNode.removeChild(child);
    const i = this.childNodes.indexOf(ref);
    if (i < 0) throw new Error('Reference node is not a child');
    child.parentNode = this;
    this.childNodes.splice(i, 0, child);
    return child;
  }
  append(...nodes) {
    for (const n of nodes) this.appendChild(typeof n === 'string' ? this.ownerDocument.createTextNode(n) : n);
  }
  removeChild(child) {
    const i = this.childNodes.indexOf(child);
    if (i < 0) throw new Error('Node is not a child');
    this.childNodes.splice(i, 1);
    child.parentNode = null;
    return child;
  }
  replaceChildren(...nodes) {
    for (const c of this.childNodes.slice()) this.removeChild(c);
    this.append(...nodes);
  }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  contains(node) { let n = node; while (n) { if (n === this) return true; n = n.parentNode; } return false; }
  addEventListener(type, fn) {
    if (typeof fn !== 'function') return;
    if (!this._listeners.has(type)) this._listeners.set(type, []);
    const arr = this._listeners.get(type);
    if (!arr.includes(fn)) arr.push(fn);
  }
  removeEventListener(type, fn) {
    const arr = this._listeners.get(type);
    if (!arr) return;
    const i = arr.indexOf(fn);
    if (i >= 0) arr.splice(i, 1);
  }
  dispatchEvent(ev) {
    if (!ev.target) ev.target = this;
    ev.currentTarget = this;
    const arr = this._listeners.get(ev.type);
    if (arr) for (const fn of arr.slice()) fn.call(this, ev);
    if (ev.bubbles !== false && !ev.propagationStopped && this.parentNode) this.parentNode.dispatchEvent(ev);
    return !ev.defaultPrevented;
  }
  get textContent() { return this.childNodes.map((n) => n.textContent).join(''); }
  set textContent(v) {
    for (const c of this.childNodes.slice()) this.removeChild(c);
    const s = v === null || v === undefined ? '' : String(v);
    if (s !== '') this.appendChild(this.ownerDocument.createTextNode(s));
  }
}

export class StubText extends StubNode {
  constructor(doc, text) { super(doc, 3); this.data = String(text); }
  get textContent() { return this.data; }
  set textContent(v) { this.data = String(v); }
  get nodeValue() { return this.data; }
  set nodeValue(v) { this.data = String(v); }
  cloneNode() { return new StubText(this.ownerDocument, this.data); }
}

export class StubComment extends StubNode {
  constructor(doc, text) { super(doc, 8); this.data = String(text); }
  get textContent() { return this.data; }
  set textContent(v) { this.data = String(v); }
}

export class StubFragment extends StubNode {
  constructor(doc) { super(doc, 11); }
  cloneNode(deep) {
    const f = new StubFragment(this.ownerDocument);
    if (deep) for (const c of this.childNodes) f.appendChild(c.cloneNode(true));
    return f;
  }
}

function parseCompound(selector) {
  const out = { tag: null, id: null, classes: [], attrs: [] };
  const s = selector.trim();
  const re = /([a-zA-Z][\w-]*)|#([\w-]+)|\.([\w-]+)|\[\s*([\w:-]+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\]\s]+)))?\s*\]/g;
  let m;
  let idx = 0;
  while ((m = re.exec(s))) {
    if (m.index !== idx) throw new Error('Unsupported selector: ' + selector);
    idx = re.lastIndex;
    if (m[1]) out.tag = m[1].toLowerCase();
    else if (m[2]) out.id = m[2];
    else if (m[3]) out.classes.push(m[3]);
    else if (m[4]) out.attrs.push({ name: m[4], value: m[5] ?? m[6] ?? m[7] ?? null });
  }
  if (idx !== s.length || idx === 0) throw new Error('Unsupported selector: ' + selector);
  return out;
}

function matchesCompound(el, c) {
  if (el.nodeType !== 1) return false;
  if (c.tag && el.localName.toLowerCase() !== c.tag) return false;
  if (c.id && el.getAttribute('id') !== c.id) return false;
  for (const cls of c.classes) if (!el.classList.contains(cls)) return false;
  for (const a of c.attrs) {
    if (!el.hasAttribute(a.name)) return false;
    if (a.value !== null && el.getAttribute(a.name) !== a.value) return false;
  }
  return true;
}

function matchesSelector(el, selector) {
  const parts = String(selector).trim().split(/\s+/).map(parseCompound);
  const last = parts[parts.length - 1];
  if (!matchesCompound(el, last)) return false;
  let node = el.parentNode;
  for (let i = parts.length - 2; i >= 0; i--) {
    let ok = false;
    while (node && node.nodeType === 1) {
      if (matchesCompound(node, parts[i])) { ok = true; node = node.parentNode; break; }
      node = node.parentNode;
    }
    if (!ok) return false;
  }
  return true;
}

function collectDescendants(root, out) {
  for (const c of root.childNodes) {
    if (c.nodeType === 1) { out.push(c); collectDescendants(c, out); }
  }
  return out;
}

export class StubElement extends StubNode {
  constructor(doc, tag, ns = null) {
    super(doc, 1);
    this.localName = String(tag);
    this.namespaceURI = ns;
    this.attributes = new Map();
    this.style = {};
    this._value = '';
    this._checked = false;
    this.classList = new ClassList(this);
    const self = this;
    this.dataset = new Proxy({}, {
      get(_, p) { const v = self.getAttribute('data-' + kebab(p)); return v === null ? undefined : v; },
      set(_, p, v) { self.setAttribute('data-' + kebab(p), v); return true; },
      deleteProperty(_, p) { self.removeAttribute('data-' + kebab(p)); return true; },
      has(_, p) { return self.hasAttribute('data-' + kebab(p)); }
    });
  }
  get tagName() { return this.namespaceURI ? this.localName : this.localName.toUpperCase(); }
  get nodeName() { return this.tagName; }
  getAttribute(name) { const k = String(name); return this.attributes.has(k) ? this.attributes.get(k) : null; }
  hasAttribute(name) { return this.attributes.has(String(name)); }
  setAttribute(name, value) {
    const k = String(name);
    if (k === 'style') throw new Error('style attribute is not allowed');
    if (/^on/i.test(k)) throw new Error('Event handler attribute is not allowed: ' + k);
    this.attributes.set(k, String(value));
  }
  removeAttribute(name) { this.attributes.delete(String(name)); }
  get attributesList() { return [...this.attributes.entries()]; }
  get id() { return this.getAttribute('id') || ''; }
  set id(v) { this.setAttribute('id', v); }
  get className() { return this.getAttribute('class') || ''; }
  set className(v) { this.setAttribute('class', v); }
  get title() { return this.getAttribute('title') || ''; }
  set title(v) { this.setAttribute('title', v); }
  get lang() { return this.getAttribute('lang') || ''; }
  set lang(v) { this.setAttribute('lang', v); }
  get dir() { return this.getAttribute('dir') || ''; }
  set dir(v) { this.setAttribute('dir', v); }
  get role() { return this.getAttribute('role') || ''; }
  set role(v) { this.setAttribute('role', v); }
  get href() { return this.getAttribute('href') || ''; }
  set href(v) { this.setAttribute('href', v); }
  get alt() { return this.getAttribute('alt') || ''; }
  set alt(v) { this.setAttribute('alt', v); }
  get htmlFor() { return this.getAttribute('for') || ''; }
  set htmlFor(v) { this.setAttribute('for', v); }
  get type() { return this.getAttribute('type') || ''; }
  set type(v) { this.setAttribute('type', v); }
  get name() { return this.getAttribute('name') || ''; }
  set name(v) { this.setAttribute('name', v); }
  get value() { return this._value; }
  set value(v) { this._value = String(v); }
  get checked() { return this._checked; }
  set checked(v) { this._checked = !!v; }
  get disabled() { const v = this.getAttribute('disabled'); return v !== null; }
  set disabled(v) { if (v) this.setAttribute('disabled', ''); else this.removeAttribute('disabled'); }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(v) { if (v) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  get selected() { return this.hasAttribute('selected'); }
  set selected(v) { if (v) this.setAttribute('selected', ''); else this.removeAttribute('selected'); }
  get textContent() { return super.textContent; }
  set textContent(v) { super.textContent = v; }
  get innerHTML() { throw new Error('innerHTML is not available in the DOM stub'); }
  set innerHTML(_v) { throw new Error('innerHTML is not allowed'); }
  get outerHTML() { throw new Error('outerHTML is not available in the DOM stub'); }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    const out = [];
    const candidates = collectDescendants(this, []);
    for (const part of String(selector).split(',')) {
      for (const el of candidates) if (matchesSelector(el, part)) out.push(el);
    }
    return out;
  }
  matches(selector) { return matchesSelector(this, selector); }
  closest(selector) {
    let n = this;
    while (n && n.nodeType === 1) {
      if (matchesSelector(n, selector)) return n;
      n = n.parentNode;
    }
    return null;
  }
  cloneNode(deep = false) {
    const copy = new StubElement(this.ownerDocument, this.localName, this.namespaceURI);
    for (const [k, v] of this.attributes) copy.attributes.set(k, v);
    copy._value = this._value;
    copy._checked = this._checked;
    for (const k of Object.keys(this.style)) copy.style[k] = this.style[k];
    if (deep) for (const c of this.childNodes) copy.appendChild(c.cloneNode(true));
    return copy;
  }
  focus() { this.ownerDocument.activeElement = this; }
  blur() { if (this.ownerDocument.activeElement === this) this.ownerDocument.activeElement = null; }
  click() { this.dispatchEvent(new StubEvent('click', { bubbles: true, cancelable: true })); }
}

export class StubDocument extends StubNode {
  constructor() {
    super(null, 9);
    this.ownerDocument = this;
    this.documentElement = new StubElement(this, 'html');
    this.head = new StubElement(this, 'head');
    this.body = new StubElement(this, 'body');
    this.appendChild(this.documentElement);
    this.documentElement.appendChild(this.head);
    this.documentElement.appendChild(this.body);
    this.activeElement = null;
    this.title = '';
  }
  createElement(tag) { return new StubElement(this, String(tag).toLowerCase(), null); }
  createElementNS(ns, tag) { return new StubElement(this, String(tag), String(ns)); }
  createTextNode(text) { return new StubText(this, text); }
  createComment(text) { return new StubComment(this, text); }
  createDocumentFragment() { return new StubFragment(this); }
  getElementById(id) { return this.documentElement.querySelector('#' + id); }
  querySelector(selector) { return this.documentElement.querySelector(selector); }
  querySelectorAll(selector) { return this.documentElement.querySelectorAll(selector); }
}

export class StubWindow extends StubNode {
  constructor(doc) {
    super(doc, 100);
    this.document = doc;
    this.printCalls = 0;
    this.location = { _hash: '', href: 'http://localhost/', pathname: '/', search: '', origin: 'http://localhost', protocol: 'http:' };
    const self = this;
    Object.defineProperty(this.location, 'hash', {
      get() { return this._hash; },
      set(v) {
        let h = String(v);
        if (h && !h.startsWith('#')) h = '#' + h;
        if (h === this._hash) return;
        this._hash = h;
        self.dispatchEvent(new StubEvent('hashchange', { bubbles: false }));
      }
    });
    this.matchMedia = (q) => ({ matches: false, media: String(q), addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  }
  print() {
    this.printCalls += 1;
    this.dispatchEvent(new StubEvent('afterprint', { bubbles: false }));
  }
  scrollTo() {}
  requestAnimationFrame(fn) { return setTimeout(() => fn(Date.now()), 0); }
}

export class MemoryStorage {
  constructor() { this.map = new Map(); }
  get length() { return this.map.size; }
  key(i) { return [...this.map.keys()][i] ?? null; }
  getItem(k) { const v = this.map.get(String(k)); return v === undefined ? null : v; }
  setItem(k, v) { this.map.set(String(k), String(v)); }
  removeItem(k) { this.map.delete(String(k)); }
  clear() { this.map.clear(); }
}

export function installDom(options = {}) {
  const doc = new StubDocument();
  const win = new StubWindow(doc);
  const localStorage = options.storage !== undefined ? options.storage : new MemoryStorage();
  const navigator = {
    languages: options.languages || ['en-US', 'en'],
    language: (options.languages || ['en-US'])[0],
    userAgent: 'node-dom-stub',
    onLine: true
  };
  const define = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  define('window', win);
  define('document', doc);
  define('location', win.location);
  define('navigator', navigator);
  define('localStorage', localStorage);
  define('sessionStorage', localStorage);
  define('Event', StubEvent);
  define('CustomEvent', StubCustomEvent);
  if (!globalThis.requestAnimationFrame) define('requestAnimationFrame', (fn) => setTimeout(() => fn(Date.now()), 0));
  return { window: win, document: doc, location: win.location, navigator, localStorage };
}

export function escapeXml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Serialize a stub node tree to text for well-formedness checks in tests.
export function serialize(node) {
  if (!node) return '';
  if (node.nodeType === 3) return escapeXml(node.data);
  if (node.nodeType === 8) return '<!--' + node.data + '-->';
  if (node.nodeType === 11 || node.nodeType === 9) return node.childNodes.map(serialize).join('');
  const tag = node.localName;
  let out = '<' + tag;
  for (const [k, v] of node.attributes) out += ' ' + k + '="' + escapeXml(v) + '"';
  const isVoid = !node.namespaceURI && VOID_TAGS.has(tag);
  if (isVoid) return out + '/>';
  out += '>';
  for (const c of node.childNodes) out += serialize(c);
  return out + '</' + tag + '>';
}
