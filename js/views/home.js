// Home screen: welcome, age band selector, three entry points and quick print tiles.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, previewBox } from './parts.js';
import { coloringPage, feelingsPages, certificatePage, puzzlePagesFor, sparkySvg, wobblySvg } from '../printables.js';
import { generateMazeFor } from '../puzzles/index.js';

export function render(ctx) {
  const ui = ctx.ui;
  const band = ctx.settings.ageBand;
  const base = { bundle: ctx.bundle, settings: ctx.settings, site: ctx.site };

  const bandBox = h('div', { class: 'home-band' }, [
    h('h2', { class: 'section-title', text: ui.home.bandTitle }),
    h('p', { class: 'muted', text: ui.home.bandHelp }),
    bandPicker(ctx)
  ]);

  const entries = grid([
    card(ui.home.forChildTitle, [h('p', { text: ui.home.forChildText })], {
      actions: [btn(ui.home.forChildAction, () => ctx.go('coloring'), { primary: true })]
    }),
    card(ui.home.forFamilyTitle, [h('p', { text: ui.home.forFamilyText })], {
      actions: [btn(ui.home.forFamilyAction, () => ctx.go('family'))]
    }),
    card(ui.home.forSchoolTitle, [h('p', { text: ui.home.forSchoolText })], {
      actions: [btn(ui.home.forSchoolAction, () => ctx.go('school'))]
    })
  ], 'entry-grid');

  const printMaze = () => {
    const seed = (Date.now() % 100000) + 1;
    const item = { type: 'maze', data: generateMazeFor(band, seed) };
    ctx.print(puzzlePagesFor(item, ctx.bundle, { site: ctx.site, showAnswer: false }));
  };

  const tiles = grid([
    card(ui.home.tileColoringTitle, [
      h('p', { text: ui.home.tileColoringText }),
      previewBox(coloringPage({ id: 1, band, ...base }), 'preview-small')
    ], { actions: [btn(ui.common.printThisPage, () => ctx.print([coloringPage({ id: 1, band, ...base })]))] }),
    card(ui.home.tileMazeTitle, [h('p', { text: ui.home.tileMazeText })], { actions: [btn(ui.common.printThisPage, printMaze)] }),
    card(ui.home.tileFeelingsTitle, [h('p', { text: ui.home.tileFeelingsText })], {
      actions: [btn(ui.common.printThisPage, () => ctx.print([feelingsPages(ctx.bundle, ctx.settings, ctx.site)[0]]))]
    }),
    card(ui.home.tileCertificateTitle, [h('p', { text: ui.home.tileCertificateText })], {
      actions: [btn(ui.common.printThisPage, () => ctx.print([certificatePage({ id: ctx.bundle.certificates[0].id, ...base })]))]
    })
  ], 'tiles-grid');

  return h('div', { class: 'view view-home' }, [
    screenHead(ui.home.title, ui.home.intro),
    h('div', { class: 'home-art', 'aria-hidden': 'true' }, [
      wobblySvg({ label: ui.art.wobblyLabel, idPrefix: 'home-wobbly' }),
      sparkySvg({ label: ui.art.sparkyLabel, idPrefix: 'home-sparky' })
    ]),
    bandBox,
    entries,
    h('section', { class: 'home-print' }, [h('h2', { class: 'section-title', text: ui.home.printNow }), tiles]),
    h('p', { class: 'privacy-note', text: ui.home.privacy })
  ]);
}
