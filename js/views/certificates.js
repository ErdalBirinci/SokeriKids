// Certificates screen: six portrait certificates to preview and print.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, previewBox, actionRow } from './parts.js';
import { certificatePage } from '../printables.js';

export function render(ctx) {
  const ui = ctx.ui;
  const base = { bundle: ctx.bundle, settings: ctx.settings, site: ctx.site };
  const cards = ctx.bundle.certificates.map((cert) => card(cert.title, [
    previewBox(certificatePage({ id: cert.id, ...base }), 'preview-page preview-portrait')
  ], {
    actions: [btn(ui.common.printThisPage, () => ctx.print([certificatePage({ id: cert.id, ...base })]))]
  }));
  return h('div', { class: 'view view-certificates' }, [
    screenHead(ui.certificates.title, ui.certificates.intro),
    actionRow([
      bandPicker(ctx),
      btn(ui.common.printAll, () => ctx.print(ctx.bundle.certificates.map((c) => certificatePage({ id: c.id, ...base }))), { primary: true })
    ]),
    grid(cards, 'certificates-grid')
  ]);
}
