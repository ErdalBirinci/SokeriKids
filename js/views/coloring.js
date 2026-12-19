// Coloring pages: preview cards, printing and interactive coloring with fill, undo/redo, PNG download.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, previewBox, actionRow } from './parts.js';
import { coloringPage, COLORING_IDS, printPage } from '../printables.js';
import { sceneSvg, COLORING_SCENES, COLORING_EXPRESSIONS } from '../art/scenes.js';
import { PALETTE, WHITE_HEX, paletteName } from '../palette.js';
import siteConfig from '../../site.config.js';

const MAX_HISTORY = 50;

export function render(ctx) {
  const numeric = ctx.id ? parseInt(ctx.id, 10) : 0;
  if (Number.isInteger(numeric) && numeric >= 1 && numeric <= 8) return renderInteractive(ctx, numeric);
  return renderList(ctx);
}

function renderList(ctx) {
  const ui = ctx.ui;
  const band = ctx.settings.ageBand;
  const base = { bundle: ctx.bundle, settings: ctx.settings, site: ctx.site };
  const detailNote = band === '3-5' ? ui.coloring.detailSimple : ui.coloring.detailDetailed;
  const cards = COLORING_IDS.map((id) => {
    const title = ui.coloring['p' + id];
    const page = () => coloringPage({ id, band, ...base });
    return card(title, [
      h('p', { class: 'muted small', text: detailNote }),
      previewBox(page(), 'preview-page')
    ], {
      actions: [
        btn(ui.common.printThisPage, () => ctx.print([page()])),
        btn(ui.common.colorOnline, () => ctx.go('coloring', String(id)))
      ]
    });
  });
  return h('div', { class: 'view view-coloring' }, [
    screenHead(ui.coloring.title, ui.coloring.intro),
    actionRow([
      bandPicker(ctx),
      btn(ui.common.printAll, () => ctx.print(COLORING_IDS.map((id) => coloringPage({ id, band, ...base }))), { primary: true })
    ]),
    grid(cards, 'coloring-grid')
  ]);
}

function applyRegion(region, nextFill, history, redo) {
  const current = region.style.fill || '';
  if (current === nextFill) return;
  history.push({ el: region, prev: current, next: nextFill });
  if (history.length > MAX_HISTORY) history.shift();
  redo.length = 0;
  region.style.fill = nextFill;
}

function downloadPng(svg, filename, onError) {
  try {
    const win = globalThis.window;
    const doc = globalThis.document;
    if (!win.XMLSerializer || !win.Blob || !win.URL || !win.URL.createObjectURL || typeof win.Image !== 'function') {
      if (onError) onError();
      return;
    }
    const clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '2000');
    clone.setAttribute('height', '1500');
    const xml = new win.XMLSerializer().serializeToString(clone);
    const url = win.URL.createObjectURL(new win.Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
    const img = new win.Image();
    img.onload = () => {
      try {
        const canvas = doc.createElement('canvas');
        canvas.width = 2480;
        canvas.height = 3508;
        const g = canvas.getContext('2d');
        g.fillStyle = WHITE_HEX;
        g.fillRect(0, 0, 2480, 3508);
        const scale = Math.min(2380 / img.width, 3200 / img.height);
        const w = img.width * scale;
        const hh = img.height * scale;
        g.drawImage(img, (2480 - w) / 2, (3508 - hh) / 2, w, hh);
        win.URL.revokeObjectURL(url);
        canvas.toBlob((blob) => {
          if (!blob) { if (onError) onError(); return; }
          const a = doc.createElement('a');
          const blobUrl = win.URL.createObjectURL(blob);
          a.href = blobUrl;
          a.download = filename;
          doc.body.appendChild(a);
          a.click();
          a.remove();
          win.URL.revokeObjectURL(blobUrl);
        }, 'image/png');
      } catch (e) { if (onError) onError(); }
    };
    img.onerror = () => { win.URL.revokeObjectURL(url); if (onError) onError(); };
    img.src = url;
  } catch (e) { if (onError) onError(); }
}

function renderInteractive(ctx, id) {
  const ui = ctx.ui;
  const band = ctx.settings.ageBand;
  const sceneName = COLORING_SCENES[id - 1];
  const title = ui.coloring['p' + id];
  const svg = sceneSvg(sceneName, {
    mode: 'line',
    detail: band === '3-5' ? 1 : 2,
    character: ctx.settings.character,
    expression: COLORING_EXPRESSIONS[sceneName],
    idPrefix: 'interactive',
    label: title
  });
  svg.classList.add('interactive-art');
  for (const region of svg.querySelectorAll('[data-region]')) {
    region.setAttribute('tabindex', '0');
    region.setAttribute('role', 'button');
    region.setAttribute('aria-label', ui.coloring.regionLabel);
  }

  let selected = PALETTE[0];
  let erasing = false;
  const history = [];
  const redo = [];
  const swatchButtons = [];
  const status = h('p', { class: 'sr-status', role: 'status', 'aria-live': 'polite' });

  const undoBtn = btn(ui.common.undo, () => {
    const op = history.pop();
    if (!op) return;
    redo.push(op);
    op.el.style.fill = op.prev;
    refresh();
  });
  const redoBtn = btn(ui.common.redo, () => {
    const op = redo.pop();
    if (!op) return;
    history.push(op);
    op.el.style.fill = op.next;
    refresh();
  });
  const eraserBtn = btn(ui.common.eraser, () => {
    erasing = !erasing;
    refresh();
  });
  const resetBtn = btn(ui.common.reset, () => {
    for (const op of history) op.el.style.fill = '';
    for (const op of redo) op.el.style.fill = '';
    history.length = 0;
    redo.length = 0;
    refresh();
  });

  function refresh() {
    undoBtn.disabled = history.length === 0;
    redoBtn.disabled = redo.length === 0;
    eraserBtn.setAttribute('aria-pressed', erasing ? 'true' : 'false');
    eraserBtn.classList.toggle('is-active', erasing);
    swatchButtons.forEach((b, i) => {
      const on = !erasing && PALETTE[i].id === selected.id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-active', on);
    });
  }

  const onFill = (region) => {
    const next = erasing ? '' : selected.hex;
    applyRegion(region, next, history, redo);
    refresh();
  };

  svg.addEventListener('pointerdown', (ev) => {
    if (typeof ev.button === 'number' && ev.button !== 0) return;
    const target = ev.target;
    const region = target && target.closest ? target.closest('[data-region]') : null;
    if (region && svg.contains(region)) {
      if (ev.preventDefault) ev.preventDefault();
      onFill(region);
    }
  });
  svg.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter' && ev.key !== ' ' && ev.key !== 'Spacebar') return;
    const target = ev.target;
    const region = target && target.closest ? target.closest('[data-region]') : null;
    if (region && svg.contains(region)) {
      if (ev.preventDefault) ev.preventDefault();
      onFill(region);
    }
  });

  const palette = h('div', { class: 'palette', role: 'group', 'aria-label': ui.coloring.paletteLabel }, PALETTE.map((color, i) => {
    const swatch = h('span', { class: 'swatch', 'aria-hidden': 'true' });
    swatch.style.background = color.hex;
    const b = h('button', {
      type: 'button',
      class: 'swatch-btn',
      'aria-label': paletteName(ui, color.id),
      title: paletteName(ui, color.id),
      onClick: () => { selected = color; erasing = false; refresh(); }
    }, [swatch]);
    swatchButtons.push(b);
    return b;
  }));

  const downloadBtn = btn(ui.common.downloadPng, () => {
    downloadPng(svg, 'sokeri-kids-coloring-' + id + '.png', () => {
      status.textContent = ui.common.errorText;
    });
  });
  const printBtn = btn(ui.common.printColored, () => {
    const clone = svg.cloneNode(true);
    clone.classList.remove('interactive-art');
    clone.setAttribute('role', 'img');
    clone.setAttribute('aria-label', title);
    for (const region of clone.querySelectorAll('[data-region]')) {
      region.removeAttribute('tabindex');
      region.removeAttribute('role');
      region.removeAttribute('aria-label');
    }
    const page = printPage({
      lang: ctx.bundle.lang, ui, site: ctx.site, className: 'coloring-page',
      children: [h('h2', { class: 'page-title', text: title }), h('div', { class: 'art-frame' }, [clone])]
    });
    ctx.print([page]);
  }, { primary: true });

  refresh();

  return h('div', { class: 'view view-coloring-online' }, [
    screenHead(ui.coloring.onlineTitle, ui.coloring.onlineHelp),
    actionRow([btn(ui.common.backToColoring, () => ctx.go('coloring'))]),
    h('h2', { class: 'section-title', text: title }),
    h('div', { class: 'color-layout' }, [
      h('div', { class: 'color-stage' }, [svg]),
      h('div', { class: 'color-tools' }, [
        palette,
        h('div', { class: 'tool-row' }, [eraserBtn, undoBtn, redoBtn, resetBtn]),
        h('div', { class: 'tool-row' }, [printBtn, downloadBtn]),
        h('p', { class: 'muted small', text: ui.coloring.savedNote }),
        status
      ])
    ]),
    h('p', { class: 'muted small', text: siteConfig.siteName })
  ]);
}
