// Print Pack builder: choose language, age band and categories, see the page count, then print.
import { h } from '../dom.js';
import { screenHead, btn, actionRow, card } from './parts.js';
import { computePackPages, PACK_CATEGORIES } from '../pack.js';
import { buildPackPages } from '../printables.js';
import { loadLanguage, t } from '../i18n.js';
import { BANDS } from '../settings.js';

const state = { categories: new Set(PACK_CATEGORIES), band: null, langCode: null, status: '' };

const CATEGORY_KEYS = {
  coloring: 'catColoring', puzzles: 'catPuzzles', stories: 'catStories', feelings: 'catFeelings',
  certificates: 'catCertificates', family: 'catFamily', school: 'catSchool'
};

export function render(ctx) {
  const ui = ctx.ui;
  if (state.band === null) state.band = ctx.settings.ageBand;
  if (state.langCode === null || !ctx.languages.some((l) => l.code === state.langCode)) state.langCode = ctx.lang.code;
  const langEntry = ctx.languages.find((l) => l.code === state.langCode) || ctx.lang;
  const info = computePackPages([...state.categories], {
    band: state.band,
    wordsearchEnabled: !!(langEntry.wordsearch && langEntry.wordsearch.enabled)
  });

  const langSelect = h('select', {
    id: 'pack-lang',
    onChange: (ev) => { state.langCode = ev.target.value; ctx.rerender(); }
  }, ctx.languages.map((l) => h('option', { value: l.code, selected: l.code === state.langCode, text: l.nativeName })));

  const bandSelect = h('select', {
    id: 'pack-band',
    onChange: (ev) => { state.band = ev.target.value; ctx.rerender(); }
  }, BANDS.map((band) => h('option', { value: band, selected: band === state.band, text: ui.bands[band] })));

  const checks = PACK_CATEGORIES.map((cat) => h('label', { class: 'check-row' }, [
    h('input', {
      type: 'checkbox',
      checked: state.categories.has(cat),
      onChange: (ev) => {
        if (ev.target.checked) state.categories.add(cat);
        else state.categories.delete(cat);
        ctx.rerender();
      }
    }),
    h('span', { text: ui.pack[CATEGORY_KEYS[cat]] })
  ]));

  const printPack = async () => {
    if (info.total === 0) return;
    try {
      const bundle = await loadLanguage(state.langCode);
      const pages = buildPackPages({
        bundle,
        settings: ctx.settings,
        band: state.band,
        categories: [...state.categories],
        site: ctx.site
      });
      ctx.print(pages);
    } catch (e) {
      state.status = ui.common.errorText;
      ctx.rerender();
    }
  };

  const summary = h('div', { class: 'pack-summary', role: 'status' }, [
    h('p', { class: 'pack-count', text: t(ctx.bundle, 'common.pageCount', { count: info.total }) }),
    info.warn ? h('p', { class: 'pack-warning', text: ui.pack.warning }) : null,
    info.total === 0 ? h('p', { class: 'pack-empty', text: ui.pack.nothingSelected }) : null,
    state.status ? h('p', { class: 'muted', text: state.status }) : null
  ]);

  return h('div', { class: 'view view-pack' }, [
    screenHead(ui.pack.title, ui.pack.intro),
    card(ui.pack.categories, [
      h('div', { class: 'form-row' }, [h('label', { for: 'pack-lang', text: ui.pack.language }), langSelect]),
      h('div', { class: 'form-row' }, [h('label', { for: 'pack-band', text: ui.pack.band }), bandSelect]),
      h('div', { class: 'check-grid' }, checks)
    ]),
    summary,
    actionRow([btn(ui.pack.printPack, printPack, { primary: true, disabled: info.total === 0 })])
  ]);
}
