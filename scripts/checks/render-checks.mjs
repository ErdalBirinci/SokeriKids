// Checks V9 (SVG generators) and V12 (every route renders in every enabled language) using the DOM stub.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, loadLanguages, loadEnabledLanguages } from '../lib/content.mjs';
import { installDom, serialize } from '../lib/dom-stub.mjs';

const CLOSED_TAGS = new Set(['circle', 'ellipse', 'rect', 'polygon']);

export function tagBalanceErrors(xml) {
  const errors = [];
  const re = /<(\/?)([a-zA-Z][\w:.-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  const stack = [];
  let m;
  while ((m = re.exec(xml))) {
    const closing = m[1] === '/';
    const name = m[2];
    const selfClosing = m[4] === '/';
    if (closing) {
      const top = stack.pop();
      if (top !== name) errors.push('unbalanced tag: expected </' + (top || 'none') + '> but found </' + name + '>');
    } else if (!selfClosing) stack.push(name);
  }
  if (stack.length) errors.push('unclosed tags: ' + stack.join(', '));
  return errors;
}

function isClosedShape(el) {
  if (CLOSED_TAGS.has(el.localName)) return true;
  if (el.localName === 'path') {
    const d = el.getAttribute('d') || '';
    return /[zZ]/.test(d);
  }
  return false;
}

export function checkSvgTree(root, label, errors, opts = {}) {
  const regions = new Set();
  const walk = (node) => {
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'text' && !node.hasAttribute('data-generated')) errors.push(label + ': <text> element without data-generated');
    if (isClosedShape(node)) {
      const fill = node.getAttribute('fill');
      const region = node.getAttribute('data-region');
      const lineMode = opts.lineMode || (fill === '#ffffff' && node.classList.contains('art-shape'));
      if (fill !== 'none' && lineMode && !region) errors.push(label + ': line-mode closed shape <' + tag + '> has no data-region');
      if (fill !== 'none' && !region && tag !== 'text') errors.push(label + ': closed shape <' + tag + '> has no data-region');
      if (region) {
        if (regions.has(region)) errors.push(label + ': duplicate data-region "' + region + '"');
        regions.add(region);
      }
    }
    for (const c of node.childNodes) walk(c);
  };
  if (root.localName === 'svg') {
    const role = root.getAttribute('role');
    const hidden = root.getAttribute('aria-hidden');
    if (role === 'img') {
      if (!root.getAttribute('aria-label')) errors.push(label + ': svg role="img" without aria-label');
    } else if (hidden !== 'true') {
      errors.push(label + ': svg is neither role="img" with a label nor aria-hidden="true"');
    }
  }
  walk(root);
  const xml = serialize(root);
  for (const e of tagBalanceErrors(xml)) errors.push(label + ': ' + e);
  const lower = xml.toLowerCase();
  if (lower.includes('style=') || /\son[a-z]+\s*=/.test(lower)) errors.push(label + ': svg contains a style or event attribute');
}

function wrap(g, mode) {
  const doc = globalThis.document;
  const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 400 300');
  svg.setAttribute('class', 'art art-' + mode);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'test');
  svg.appendChild(g);
  return svg;
}

export async function checkV9() {
  const errors = [];
  const scenesPath = path.join(ROOT, 'js', 'art', 'scenes.js');
  if (!fs.existsSync(scenesPath)) return { id: 'V9', title: 'SVG generators', errors, skipped: 'art kit not present yet' };
  installDom();
  const imp = async (rel) => import(pathToFileURL(path.join(ROOT, rel)).href);
  const scenes = await imp('js/art/scenes.js');
  const child = await imp('js/art/child.js');
  const wobbly = await imp('js/art/wobbly.js');
  const sparky = await imp('js/art/sparky.js');
  const props = await imp('js/art/props.js');
  try {
    for (const name of scenes.SCENE_NAMES) {
      for (const mode of ['line', 'color']) {
        for (const detail of [1, 2]) {
          const svg = scenes.sceneSvg(name, { mode, detail, character: child.DEFAULT_CHARACTER, expression: 'happy', idPrefix: 'v9', label: 'Scene ' + name });
          checkSvgTree(svg, 'scene ' + name + ' ' + mode + ' detail ' + detail, errors);
        }
      }
    }
    for (const expression of child.EXPRESSIONS) {
      for (const mode of ['line', 'color']) {
        for (const detail of [1, 2]) {
          const g = child.buildChild({ expression, mode, detail, glasses: true, sensor: mode === 'color', pump: true, hair: 'headscarf', idPrefix: 'v9c' });
          checkSvgTree(wrap(g, mode), 'child ' + expression + ' ' + mode, errors);
        }
        const face = child.buildFeelingFace({ expression, mode, detail: 1, idPrefix: 'v9f' });
        checkSvgTree(wrap(face, mode), 'face ' + expression + ' ' + mode, errors);
      }
    }
    for (const hair of child.HAIR_STYLES) {
      const g = child.buildChild({ hair, mode: 'line', detail: 2, idPrefix: 'v9h' });
      checkSvgTree(wrap(g, 'line'), 'child hair ' + hair, errors);
    }
    const grown = child.buildGrownup({ mode: 'color', detail: 2, idPrefix: 'v9g' });
    checkSvgTree(wrap(grown, 'color'), 'grownup', errors);
    for (const expression of wobbly.WOBBLY_EXPRESSIONS) {
      for (const mode of ['line', 'color']) {
        const g = wobbly.buildWobbly({ expression, mode, detail: 1, idPrefix: 'v9w' });
        checkSvgTree(wrap(g, mode), 'wobbly ' + expression + ' ' + mode, errors);
      }
    }
    for (const mode of ['line', 'color']) {
      const g = sparky.buildSparky({ mode, detail: 2, idPrefix: 'v9s' });
      checkSvgTree(wrap(g, mode), 'sparky ' + mode, errors);
    }
    for (const name of props.PROP_NAMES) {
      for (const mode of ['line', 'color']) {
        const g = props.buildProp(name, { mode, detail: 1, idPrefix: 'v9p' });
        checkSvgTree(wrap(g, mode), 'prop ' + name + ' ' + mode, errors);
      }
    }
  } catch (e) {
    errors.push('SVG generator threw: ' + (e && e.stack ? e.stack.split('\n')[0] : e));
  }
  return { id: 'V9', title: 'SVG generators well-formed, regions, labels', errors };
}

export async function checkV12() {
  const errors = [];
  const mainPath = path.join(ROOT, 'js', 'main.js');
  if (!fs.existsSync(mainPath)) return { id: 'V12', title: 'Routes render in every enabled language', errors, skipped: 'app shell not present yet' };
  const dom = installDom({ languages: ['en-US'] });
  globalThis.__SOKERI_NO_AUTO__ = true;
  const doc = dom.document;
  // Build the same static shell that index.html provides.
  const meta = doc.createElement('meta');
  meta.setAttribute('name', 'description'); meta.setAttribute('content', '');
  doc.head.appendChild(meta);
  const paperLink = doc.createElement('link');
  paperLink.setAttribute('id', 'print-paper'); paperLink.setAttribute('rel', 'stylesheet'); paperLink.setAttribute('media', 'print');
  doc.head.appendChild(paperLink);
  const skip = doc.createElement('a');
  skip.setAttribute('id', 'skip-link'); skip.setAttribute('href', '#main'); skip.textContent = 'Skip';
  doc.body.appendChild(skip);
  for (const [tag, id] of [['header', 'site-header'], ['nav', 'site-nav'], ['main', 'main'], ['footer', 'site-footer'], ['div', 'print-root']]) {
    const el = doc.createElement(tag);
    el.setAttribute('id', id);
    doc.body.appendChild(el);
  }
  const main = await import(pathToFileURL(mainPath).href + '?v=' + Date.now());
  const app = await main.startApp();
  const langs = await loadEnabledLanguages();
  const routes = ['home', 'coloring', 'puzzles', 'stories', 'feelings', 'certificates', 'family', 'school', 'pack', 'settings', 'about'];
  const checkRendered = (label) => {
    const mainEl = doc.querySelector('main');
    if (!mainEl || mainEl.childNodes.length === 0) errors.push(label + ': main content is empty');
    const svgs = doc.querySelectorAll('svg');
    svgs.forEach((svg, i) => {
      const lineMode = svg.classList.contains('art-line');
      checkSvgTree(svg, label + ' svg#' + i, errors, { lineMode });
    });
  };
  try {
    for (const lang of langs) {
      await app.setLanguage(lang.code);
      if (doc.documentElement.lang !== lang.code) errors.push(lang.code + ': html lang is "' + doc.documentElement.lang + '"');
      if (doc.documentElement.dir !== lang.dir) errors.push(lang.code + ': html dir is "' + doc.documentElement.dir + '"');
      for (const band of ['3-5', '6-8', '9-12']) {
        app.updateSettings({ ageBand: band });
        for (const route of routes) {
          await app.go(route);
          checkRendered(lang.code + ' #' + route + ' ' + band);
        }
        await app.go('coloring', '3');
        checkRendered(lang.code + ' #coloring/3 ' + band);
      }
      for (let i = 1; i <= 8; i++) {
        await app.go('coloring', String(i));
        checkRendered(lang.code + ' #coloring/' + i);
      }
      for (const id of ['a-3-5', 'a-6-8', 'a-9-12', 'b-6-8', 'b-9-12']) {
        await app.go('stories', id);
        checkRendered(lang.code + ' #stories/' + id);
      }
    }
  } catch (e) {
    errors.push('route render threw: ' + (e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e));
  }
  return { id: 'V12', title: 'Every route and item renders in every enabled language', errors };
}
