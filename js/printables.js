// Builders for every printable page (section.print-page). Shared by the views and the Print Pack.
import { h } from './dom.js';
import siteConfig from '../site.config.js';
import { appendName } from './bidi.js';
import { svgRoot } from './art/svg.js';
import { sceneSvg, COLORING_SCENES, COLORING_EXPRESSIONS } from './art/scenes.js';
import { buildSparky } from './art/sparky.js';
import { buildWobbly } from './art/wobbly.js';
import { buildFeelingFace } from './art/child.js';
import { SVG_NS } from './art/svg.js';
import { renderMazeSvg, renderWordSearchHtml, renderMatchingHtml, renderSpotDiffHtml, renderDotsSvg } from './puzzle-art.js';
import { buildPuzzleSet } from './puzzles/index.js';
import { hashSeed } from './prng.js';

export const COLORING_IDS = [1, 2, 3, 4, 5, 6, 7, 8];
export const CERTIFICATE_PAGES = 6;

export function siteAddress(site = siteConfig) {
  return String(site.siteUrl || '').replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

export function bylineNode(template, name, blankText) {
  const span = h('span', { class: 'byline' });
  const parts = String(template || '').split('{name}');
  parts.forEach((part, i) => {
    if (part) span.appendChild(document.createTextNode(part));
    if (i < parts.length - 1) appendName(span, name, blankText);
  });
  return span;
}

function footer(ui, site) {
  return h('div', { class: 'print-footer' }, [
    h('p', { class: 'footer-disclaimer', text: ui.disclaimer }),
    h('p', { class: 'footer-site', text: siteAddress(site) })
  ]);
}

export function printPage({ lang, ui, site, className = '', children = [] }) {
  return h('section', { class: 'print-page ' + className, lang: lang.code, dir: lang.dir }, [...children, footer(ui, site)]);
}

export function sparkySvg({ mode = 'color', label, idPrefix = 'sparky', x = 0, y = 0, scale = 1 }) {
  const g = buildSparky({ mode, detail: 2, idPrefix, x, y, scale });
  return svgRoot('0 0 160 168', { mode, class: 'sparky-svg' + (mode === 'line' ? ' colorable' : ''), role: 'img', 'aria-label': label }, [g]);
}

export function wobblySvg({ mode = 'color', label, idPrefix = 'wobbly', expression = 'happy' }) {
  const g = buildWobbly({ expression, mode, detail: 2, idPrefix });
  return svgRoot('0 0 220 200', { mode, class: 'wobbly-svg', role: 'img', 'aria-label': label }, [g]);
}

export function feelingFaceSvg({ expression, label, detail = 1, idPrefix = 'ff', mode = 'line' }) {
  const g = buildFeelingFace({ expression, mode, detail, idPrefix });
  return svgRoot('0 0 120 120', { mode, class: 'feeling-svg', role: 'img', 'aria-label': label }, [g]);
}

// ---------- Coloring ----------
export function coloringPage({ id, band, bundle, settings, site = siteConfig }) {
  const ui = bundle.ui;
  const scene = COLORING_SCENES[id - 1];
  const title = ui.coloring['p' + id];
  const detail = band === '3-5' ? 1 : 2;
  const svg = sceneSvg(scene, { mode: 'line', detail, character: settings.character, expression: COLORING_EXPRESSIONS[scene], idPrefix: 'col' + id, label: title });
  svg.classList.add('coloring-art');
  return printPage({
    lang: bundle.lang, ui, site, className: 'coloring-page',
    children: [h('h2', { class: 'page-title', text: title }), h('div', { class: 'art-frame' }, [svg])]
  });
}

// ---------- Feelings ----------
export function feelingCardNode(feeling, ui, idPrefix, detail = 1) {
  return h('div', { class: 'feeling-card' }, [
    h('div', { class: 'feeling-face' }, [feelingFaceSvg({ expression: feeling.id, label: ui.art.faceLabel, idPrefix, detail })]),
    h('p', { class: 'feeling-word', text: feeling.word }),
    h('p', { class: 'feeling-prompt', text: feeling.prompt })
  ]);
}

export function feelingsPages(bundle, settings, site = siteConfig) {
  const ui = bundle.ui;
  const list = bundle.feelings;
  const pages = [];
  for (let s = 0; s < 2; s++) {
    const cards = list.slice(s * 6, s * 6 + 6).map((f, i) => feelingCardNode(f, ui, 'fc' + s + '-' + i, 1));
    pages.push(printPage({
      lang: bundle.lang, ui, site, className: 'feelings-page',
      children: [h('h2', { class: 'page-title', text: ui.feelings.sheetTitle }), h('p', { class: 'cut-note', text: ui.feelings.cutLine }), h('div', { class: 'feelings-grid' }, cards)]
    }));
  }
  const chartFaces = list.map((f, i) => h('div', { class: 'chart-item' }, [
    feelingFaceSvg({ expression: f.id, label: f.word, idPrefix: 'chart-' + i, detail: 2 }),
    h('p', { class: 'chart-word', text: f.word })
  ]));
  pages.push(printPage({
    lang: bundle.lang, ui, site, className: 'feelings-chart-page',
    children: [h('h2', { class: 'page-title', text: ui.feelings.chartTitle }), h('p', { class: 'chart-intro', text: ui.feelings.chartIntro }), h('div', { class: 'feelings-chart' }, chartFaces)]
  }));
  return pages;
}

// ---------- Certificates ----------
export function certificatePage({ id, bundle, settings, site = siteConfig }) {
  const ui = bundle.ui;
  const cert = bundle.certificates.find((c) => c.id === id) || bundle.certificates[0];
  const frame = h('div', { class: 'cert-frame', 'aria-hidden': 'true' }, [buildCertificateBorder()]);
  const nameLine = h('span', { class: 'cert-name-line' });
  appendName(nameLine, settings.childName, ui.common.blankLine);
  const nameRow = h('div', { class: 'cert-name' }, [h('span', { class: 'cert-label', text: ui.certificates.givenTo }), nameLine]);
  return printPage({
    lang: bundle.lang, ui, site, className: 'certificate-page',
    children: [
      frame,
      h('div', { class: 'cert-body' }, [
        sparkySvg({ label: ui.art.certificateLabel, idPrefix: 'cert-' + cert.id }),
        h('p', { class: 'cert-kicker', text: bundle.ui.certificates.printedBy }),
        h('h2', { class: 'cert-title', text: cert.title }),
        nameRow,
        h('p', { class: 'cert-line' }, [h('span', { class: 'cert-label', text: ui.certificates.dateLabel }), h('span', { class: 'write-line' })]),
        h('p', { class: 'cert-line' }, [h('span', { class: 'cert-label', text: ui.certificates.signedBy }), h('span', { class: 'write-line' })])
      ])
    ]
  });
}

function buildCertificateBorder() {
  const svg = svgRoot('0 0 400 560', { mode: 'line', class: 'cert-border-svg', 'aria-hidden': 'true' });
  const outer = document.createElementNS(SVG_NS, 'rect');
  outer.setAttribute('x', '10'); outer.setAttribute('y', '10'); outer.setAttribute('width', '380'); outer.setAttribute('height', '540');
  outer.setAttribute('rx', '30'); outer.setAttribute('fill', '#ffffff'); outer.setAttribute('data-region', 'cert-border-outer'); outer.setAttribute('class', 'art-shape');
  const inner = document.createElementNS(SVG_NS, 'rect');
  inner.setAttribute('x', '26'); inner.setAttribute('y', '26'); inner.setAttribute('width', '348'); inner.setAttribute('height', '508');
  inner.setAttribute('rx', '20'); inner.setAttribute('fill', '#ffffff'); inner.setAttribute('data-region', 'cert-border-inner'); inner.setAttribute('class', 'art-shape');
  svg.appendChild(outer);
  svg.appendChild(inner);
  return svg;
}

// ---------- Stories ----------
export function storyPages({ storyKey, version, bundle, settings, site = siteConfig, artMode = 'line' }) {
  const ui = bundle.ui;
  const story = storyKey === 'A' ? bundle.storyA : bundle.storyB;
  const ver = story.versions[version];
  if (!ver) return [];
  const total = ver.pages.length;
  const pages = [];
  ver.pages.forEach((page, index) => {
    if (page.kind === 'note') {
      const prompts = page.prompts.map((p) => h('li', { text: p }));
      pages.push(printPage({
        lang: bundle.lang, ui, site, className: 'story-note-page',
        children: [
          h('div', { class: 'story-note-head' }, [sparkySvg({ label: ui.art.sparkyLabel, idPrefix: 'note-sparky', scale: 0.9 }), h('h2', { class: 'page-title', text: page.title || ui.stories.noteTitle })]),
          h('ul', { class: 'story-note-list' }, prompts)
        ]
      }));
      return;
    }
    const children = [];
    if (index === 0) {
      const cover = h('div', { class: 'story-cover' }, [
        h('p', { class: 'story-label', text: ui.stories['story' + storyKey] }),
        h('h2', { class: 'story-title', text: story.title }),
        h('p', { class: 'story-byline' }, [bylineNode(ui.stories.storyBy, settings.childName, ui.common.blankLine)])
      ]);
      children.push(cover);
    }
    const svg = sceneSvg(page.scene.name, {
      mode: artMode, detail: version === '3-5' ? 1 : 2, character: settings.character,
      expression: page.scene.expression, idPrefix: 'story' + storyKey + version + '-' + index, label: ui.art.sceneLabel
    });
    children.push(h('div', { class: 'story-art' + (artMode === 'line' ? ' colorable' : '') }, [svg]));
    children.push(h('p', { class: 'story-text band-' + version, text: page.text }));
    children.push(h('div', { class: 'story-progress' }, [h('span', { text: ui.stories.pageOf.replace('{page}', String(index + 1)).replace('{total}', String(total)) })]));
    pages.push(printPage({ lang: bundle.lang, ui, site, className: 'story-page band-' + version, children }));
  });
  return pages;
}

// ---------- Family guide ----------
function guideBlock(blk, ui) {
  if (blk.type === 'p') return h('p', { class: 'guide-p', text: blk.text });
  if (blk.type === 'h') return h('h3', { class: 'guide-h', text: blk.text });
  if (blk.type === 'list') return h('ul', { class: 'guide-list' }, blk.items.map((it) => h('li', { text: it })));
  if (blk.type === 'note') return h('aside', { class: 'guide-note' }, [h('p', { text: blk.text })]);
  if (blk.type === 'examples') {
    const out = [];
    let lastBand = null;
    let currentList = null;
    for (const ex of blk.items) {
      if (ex.band !== lastBand) {
        lastBand = ex.band;
        out.push(h('h4', { class: 'example-band', text: ui.bands[ex.band] || ex.band }));
        currentList = h('ul', { class: 'guide-examples' });
        out.push(currentList);
      }
      currentList.appendChild(h('li', { text: ex.text }));
    }
    return h('div', { class: 'examples-wrap' }, out);
  }
  if (blk.type === 'questions') {
    return h('ol', { class: 'guide-questions' }, blk.items.map((q) => h('li', { class: 'q-item' }, [h('span', { class: 'q-text', text: q }), h('span', { class: 'q-space', 'aria-hidden': 'true' })])));
  }
  if (blk.type === 'lines') {
    return h('div', { class: 'fill-lines' }, blk.items.map((label) => h('p', { class: 'fill-line' }, [h('span', { class: 'fill-label', text: label }), h('span', { class: 'write-line' })])));
  }
  return h('p', { class: 'guide-p', text: '' });
}

export function guidePages(bundle, site = siteConfig) {
  const ui = bundle.ui;
  return bundle.guide.pages.map((page, i) => printPage({
    lang: bundle.lang, ui, site, className: 'guide-page',
    children: [
      h('p', { class: 'page-kicker', text: bundle.ui.family.printedBy + ' \u00b7 ' + (i + 1) + ' / ' + bundle.guide.pages.length }),
      h('h2', { class: 'page-title', text: page.title }),
      ...page.blocks.map((blk) => guideBlock(blk, ui))
    ]
  }));
}

// ---------- School and caregivers ----------
export function schoolPage({ kind, bundle, settings, site = siteConfig }) {
  const ui = bundle.ui;
  const s = bundle.school;
  const lang = bundle.lang;
  if (kind === 'teacher') {
    return printPage({
      lang, ui, site, className: 'school-page school-teacher',
      children: [
        h('p', { class: 'page-kicker', text: ui.school.printedBy }),
        h('h2', { class: 'page-title', text: s.teacher.title }),
        h('p', { class: 'lead', text: s.teacher.intro }),
        h('ul', { class: 'school-points' }, s.teacher.points.map((p) => h('li', { text: p }))),
        h('aside', { class: 'guide-note' }, [h('p', { text: s.teacher.closing })])
      ]
    });
  }
  if (kind === 'caregiverCard') {
    const c = s.caregiverCard;
    const lines = c.contactLines.map((label) => h('p', { class: 'fill-line' }, [h('span', { class: 'fill-label', text: label }), h('span', { class: 'write-line' })]));
    const emergencyValue = settings.emergencyNumber
      ? h('bdi', { class: 'emergency-value', text: settings.emergencyNumber })
      : h('span', { class: 'write-line' });
    return printPage({
      lang, ui, site, className: 'school-page school-caregiver',
      children: [
        h('p', { class: 'page-kicker', text: ui.school.printedBy }),
        h('h2', { class: 'page-title', text: c.title }),
        h('p', { class: 'lead', text: c.intro }),
        h('div', { class: 'fill-lines' }, lines),
        h('p', { class: 'fill-line emergency-line' }, [h('span', { class: 'fill-label', text: c.emergencyLabel }), emergencyValue]),
        h('aside', { class: 'guide-note plan-line' }, [h('p', { text: c.planLine })]),
        h('p', { class: 'small-note', text: c.note })
      ]
    });
  }
  if (kind === 'sibling') {
    const c = s.sibling;
    return printPage({
      lang, ui, site, className: 'school-page school-sibling',
      children: [
        h('p', { class: 'page-kicker', text: ui.school.printedBy }),
        h('h2', { class: 'page-title', text: c.title }),
        h('p', { class: 'lead', text: c.intro }),
        h('ul', { class: 'school-facts' }, c.facts.map((f) => h('li', { text: f }))),
        h('h3', { class: 'guide-h', text: c.activityTitle }),
        h('ol', { class: 'activity-steps' }, c.activitySteps.map((st) => h('li', { text: st }))),
        h('div', { class: 'draw-box', 'aria-hidden': 'true' })
      ]
    });
  }
  if (kind === 'classPoster') {
    const c = s.classPoster;
    return printPage({
      lang, ui, site, className: 'school-page school-poster',
      children: [
        h('p', { class: 'page-kicker', text: ui.school.printedBy }),
        h('h2', { class: 'poster-heading', text: c.heading }),
        h('div', { class: 'poster-art' }, [sparkySvg({ label: ui.art.sparkyLabel, idPrefix: 'poster-sparky' }), wobblySvg({ label: ui.art.wobblyLabel, idPrefix: 'poster-wobbly' })]),
        h('ul', { class: 'poster-facts' }, c.facts.map((f) => h('li', { text: f }))),
        h('p', { class: 'poster-footer', text: c.footer })
      ]
    });
  }
  const c = s.bagList;
  const lines = [];
  for (let i = 0; i < c.lineCount; i++) lines.push(h('p', { class: 'fill-line bag-line' }, [h('span', { class: 'write-line' })]));
  return printPage({
    lang, ui, site, className: 'school-page school-bag',
    children: [
      h('p', { class: 'page-kicker', text: ui.school.printedBy }),
      h('h2', { class: 'page-title', text: c.title }),
      h('p', { class: 'lead', text: c.intro }),
      h('h3', { class: 'guide-h', text: c.lineLabel }),
      h('div', { class: 'fill-lines bag-lines' }, lines),
      h('aside', { class: 'guide-note' }, [h('p', { text: c.note })])
    ]
  });
}

// ---------- Puzzles ----------
function dotsPrompt(text, count) {
  return String(text).replace('{count}', String(count));
}

export function puzzlePagesFor(item, bundle, { site = siteConfig, showAnswer = false } = {}) {
  const ui = bundle.ui;
  const p = ui.puzzles;
  const lang = bundle.lang;
  let title = '';
  let intro = '';
  let art = null;
  if (item.type === 'maze') {
    title = p.mazeTitle; intro = p.mazeIntro;
    art = renderMazeSvg({ maze: item.data, showAnswer, label: showAnswer ? ui.art.answerLabel : ui.art.mazeLabel, idPrefix: 'pg-maze' + (showAnswer ? '-ans' : '') });
  } else if (item.type === 'wordsearch') {
    title = p.wordsearchTitle;
    const hard = item.level !== 'easy';
    intro = hard ? p.wordsearchIntroHard : p.wordsearchIntro;
    art = renderWordSearchHtml({ result: item.data, showAnswer, label: showAnswer ? ui.art.answerLabel : ui.art.wordsearchLabel, langCode: lang.code });
  } else if (item.type === 'matching') {
    title = p.matchingTitle;
    intro = item.kind === 'shadows' ? p.matchingShadows : item.kind === 'faces' ? p.matchingFaces : p.matchSituations;
    art = renderMatchingHtml({ match: item.data, kind: item.kind, ui, showAnswer });
  } else if (item.type === 'spotdiff') {
    title = p.spotdiffTitle;
    intro = dotsPrompt(p.spotdiffIntro, item.data.diffs.length);
    art = renderSpotDiffHtml({ puzzle: item.data, ui, showAnswer, idPrefix: 'pg-sd' + (showAnswer ? '-ans' : '') });
  } else if (item.type === 'dots') {
    title = p.dotsTitle;
    intro = dotsPrompt(p.dotsIntro, item.data.count);
    art = renderDotsSvg({ dots: item.data, showAnswer, label: showAnswer ? ui.art.answerLabel : ui.art.dotsLabel, idPrefix: 'pg-dots' + (showAnswer ? '-ans' : '') });
  }
  if (showAnswer) {
    return [printPage({
      lang, ui, site, className: 'puzzle-page puzzle-answer-page',
      children: [h('h2', { class: 'page-title', text: p.answerTitle }), h('p', { class: 'lead', text: p.explanations[item.type] }), h('div', { class: 'puzzle-art' }, [art])]
    })];
  }
  return [printPage({
    lang, ui, site, className: 'puzzle-page puzzle-' + item.type,
    children: [h('h2', { class: 'page-title', text: title }), h('p', { class: 'lead', text: intro }), h('div', { class: 'puzzle-art' }, [art])]
  })];
}

// ---------- Print Pack ----------
export function buildPackPages({ bundle, settings, band, categories, site = siteConfig }) {
  const pages = [];
  const has = (c) => categories.includes(c);
  if (has('coloring')) {
    for (const id of COLORING_IDS) pages.push(coloringPage({ id, band, bundle, settings, site }));
  }
  if (has('puzzles')) {
    const seed = hashSeed('pack:' + bundle.lang.code + ':' + band) % 100000;
    const set = buildPuzzleSet({ band, seed, bundle, langEntry: bundle.lang });
    for (const item of set) {
      pages.push(...puzzlePagesFor(item, bundle, { site, showAnswer: false }));
      pages.push(...puzzlePagesFor(item, bundle, { site, showAnswer: true }));
    }
  }
  if (has('stories')) {
    pages.push(...storyPages({ storyKey: 'A', version: band, bundle, settings, site }));
    if (band !== '3-5') pages.push(...storyPages({ storyKey: 'B', version: band, bundle, settings, site }));
  }
  if (has('feelings')) pages.push(...feelingsPages(bundle, settings, site));
  if (has('certificates')) {
    for (const cert of bundle.certificates) pages.push(certificatePage({ id: cert.id, bundle, settings, site }));
  }
  if (has('family')) pages.push(...guidePages(bundle, site));
  if (has('school')) {
    for (const kind of ['teacher', 'caregiverCard', 'sibling', 'classPoster', 'bagList']) pages.push(schoolPage({ kind, bundle, settings, site }));
  }
  return pages;
}
