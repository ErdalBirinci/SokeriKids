// Shared view helpers: screen header, age-band picker, cards, preview boxes, action rows.
import { h } from '../dom.js';
import { BANDS } from '../settings.js';

export function screenHead(title, intro, extra = []) {
  return h('header', { class: 'view-head' }, [
    h('h1', { class: 'view-title', text: title }),
    intro ? h('p', { class: 'view-intro', text: intro }) : null,
    ...extra
  ]);
}

export function bandPicker(ctx, { label = null } = {}) {
  const ui = ctx.ui;
  const buttons = BANDS.map((band) => h('button', {
    type: 'button',
    class: 'chip' + (ctx.settings.ageBand === band ? ' is-active' : ''),
    'aria-pressed': ctx.settings.ageBand === band ? 'true' : 'false',
    text: ui.bands[band],
    onClick: () => ctx.updateSettings({ ageBand: band }, { rerender: true })
  }));
  return h('div', { class: 'band-picker', role: 'group', 'aria-label': label || ui.common.ageBand }, buttons);
}

export function card(title, body, options = {}) {
  const children = [];
  if (options.icon) children.push(options.icon);
  if (title) children.push(h('h3', { class: 'card-title', text: title }));
  if (Array.isArray(body)) children.push(...body);
  else if (body) children.push(body);
  if (options.actions) children.push(h('div', { class: 'card-actions' }, options.actions));
  return h('article', { class: 'card' + (options.className ? ' ' + options.className : '') }, children);
}

export function btn(label, onClick, options = {}) {
  return h('button', {
    type: 'button',
    class: 'btn' + (options.primary ? ' btn-primary' : '') + (options.className ? ' ' + options.className : ''),
    text: label,
    'aria-pressed': options.pressed === undefined ? null : (options.pressed ? 'true' : 'false'),
    disabled: !!options.disabled,
    onClick
  });
}

export function actionRow(buttons) {
  return h('div', { class: 'actions-row' }, buttons);
}

export function previewBox(nodes, extraClass = '') {
  return h('div', { class: 'preview ' + extraClass }, nodes);
}

export function pagePreviewSections(pages) {
  return pages.map((page) => ({ page }));
}

export function grid(children, extraClass = '') {
  return h('div', { class: 'card-grid ' + extraClass }, children);
}
