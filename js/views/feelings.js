// Feelings cards screen: two card sheets and the feelings chart.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, previewBox, actionRow } from './parts.js';
import { feelingsPages } from '../printables.js';

export function render(ctx) {
  const ui = ctx.ui;
  const pages = feelingsPages(ctx.bundle, ctx.settings, ctx.site);
  const groups = [
    { title: ui.feelings.sheetTitle + ' 1', page: pages[0] },
    { title: ui.feelings.sheetTitle + ' 2', page: pages[1] },
    { title: ui.feelings.chartTitle, page: pages[2] }
  ];
  const cards = groups.map((g) => card(g.title, [previewBox(g.page, 'preview-page')], {
    actions: [btn(ui.common.printThisPage, () => ctx.print([g.page]))]
  }));
  return h('div', { class: 'view view-feelings' }, [
    screenHead(ui.feelings.title, ui.feelings.intro),
    actionRow([bandPicker(ctx), btn(ui.common.printAll, () => ctx.print(pages), { primary: true })]),
    grid(cards, 'feelings-preview-grid')
  ]);
}
