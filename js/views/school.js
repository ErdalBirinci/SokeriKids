// School and Caregivers screen: teacher note, caregiver card, sibling page, class poster, bag list.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, previewBox, actionRow } from './parts.js';
import { schoolPage } from '../printables.js';

const KINDS = ['teacher', 'caregiverCard', 'sibling', 'classPoster', 'bagList'];

export function render(ctx) {
  const ui = ctx.ui;
  const base = { bundle: ctx.bundle, settings: ctx.settings, site: ctx.site };
  const cards = KINDS.map((kind) => card(ui.school[kind], [
    previewBox(schoolPage({ kind, ...base }), 'preview-page preview-text')
  ], {
    actions: [btn(ui.common.printThisPage, () => ctx.print([schoolPage({ kind, ...base })]))]
  }));
  return h('div', { class: 'view view-school' }, [
    screenHead(ui.school.title, ui.school.intro),
    actionRow([
      bandPicker(ctx),
      btn(ui.common.printAll, () => ctx.print(KINDS.map((kind) => schoolPage({ kind, ...base }))), { primary: true })
    ]),
    grid(cards, 'pages-grid')
  ]);
}
