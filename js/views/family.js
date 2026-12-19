// Family Welcome Guide screen: eight guide pages with previews and printing.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, previewBox, actionRow } from './parts.js';
import { guidePages } from '../printables.js';

export function render(ctx) {
  const ui = ctx.ui;
  const pages = guidePages(ctx.bundle, ctx.site);
  const cards = pages.map((page, i) => card(ctx.bundle.guide.pages[i].title, [
    previewBox(page, 'preview-page preview-text')
  ], {
    actions: [btn(ui.common.printThisPage, () => ctx.print([guidePages(ctx.bundle, ctx.site)[i]]))]
  }));
  return h('div', { class: 'view view-family' }, [
    screenHead(ui.family.title, ui.family.intro),
    actionRow([bandPicker(ctx), btn(ui.common.printAll, () => ctx.print(pages), { primary: true })]),
    grid(cards, 'pages-grid')
  ]);
}
