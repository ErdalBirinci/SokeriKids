// About and Safety screen: what the site is and is not, privacy, facts, license, credits, languages.
import { h } from '../dom.js';
import { screenHead, card, grid } from './parts.js';

function para(text, cls = '') {
  return h('p', { class: cls, text });
}

export function render(ctx) {
  const ui = ctx.ui;
  const a = ui.about;
  const site = ctx.site;
  const facts = Object.keys(ctx.bundle.facts).map((key) => h('li', { text: ctx.bundle.facts[key] }));
  const languages = ctx.languages.map((l) => h('li', { class: 'lang-item' }, [
    h('span', { class: 'lang-name', lang: l.code, dir: l.dir, text: l.nativeName }),
    h('span', { class: 'lang-status', text: a.nativeReview + ': ' + (l.nativeReviewed ? a.reviewed : a.notReviewed) })
  ]));

  const creditItems = [];
  if (site.authorName) creditItems.push(para(a.author + ': ' + site.authorName));
  if (site.contactEmail) creditItems.push(para(a.contact + ': ' + site.contactEmail));
  if (site.reviewedBy) {
    creditItems.push(para(a.reviewedBy + ': ' + site.reviewedBy));
    creditItems.push(para(a.expertReview + ': ' + a.expertDone));
  } else {
    creditItems.push(para(a.expertReview + ': ' + a.expertNot));
  }
  if (creditItems.length === 0) creditItems.push(para(a.openSource));

  return h('div', { class: 'view view-about' }, [
    screenHead(a.title, null),
    grid([
      card(a.whatTitle, [para(a.whatText)]),
      card(a.notTitle, [para(a.notText)], { className: 'card-not' }),
      card(a.privacyTitle, [para(a.privacyText)]),
      card(a.licenseTitle, [para(a.licenseText)]),
      card(a.creditsTitle, creditItems, { className: 'card-credits' })
    ], 'about-grid'),
    card(a.factsTitle, [para(a.factsIntro), h('ol', { class: 'fact-list' }, facts)], { className: 'card-facts' }),
    card(a.languagesTitle, [h('ul', { class: 'lang-list' }, languages)], { className: 'card-languages' })
  ]);
}
