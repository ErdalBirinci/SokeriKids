// Home screen: playful hero for children, age band selector, three entry points and quick print tiles.
import { h } from '../dom.js';
import { bandPicker, btn, card, grid, previewBox } from './parts.js';
import { coloringPage, feelingsPages, certificatePage, puzzlePagesFor } from '../printables.js';
import { generateMazeFor } from '../puzzles/index.js';
import { sceneSvg } from '../art/scenes.js';
import { svgRoot } from '../art/svg.js';
import { buildProp } from '../art/props.js';

function playIcon(propName, idPrefix) {
  return svgRoot('0 0 64 64', { mode: 'color', class: 'play-icon', 'aria-hidden': 'true' }, [
    buildProp(propName, { mode: 'color', detail: 2, idPrefix, x: 32, y: 34, scale: 0.78 })
  ]);
}

function playButton(ctx, route, label, propName, idPrefix) {
  return h('button', {
    type: 'button', class: 'play-btn', onClick: () => ctx.go(route)
  }, [
    playIcon(propName, idPrefix),
    h('span', { class: 'play-label', text: label })
  ]);
}

export function render(ctx) {
  const ui = ctx.ui;
  const band = ctx.settings.ageBand;
  const base = { bundle: ctx.bundle, settings: ctx.settings, site: ctx.site };

  const heroScene = sceneSvg('cover', {
    mode: 'color', detail: 2, character: ctx.settings.character, expression: 'happy',
    idPrefix: 'home-hero', label: ui.art.sceneLabel
  });
  heroScene.classList.add('hero-scene');

  const hero = h('section', { class: 'hero', 'aria-labelledby': 'home-title' }, [
    h('span', { class: 'hero-spark hero-spark-1', 'aria-hidden': 'true', text: '\u2605' }),
    h('span', { class: 'hero-spark hero-spark-2', 'aria-hidden': 'true', text: '\u2726' }),
    h('span', { class: 'hero-spark hero-spark-3', 'aria-hidden': 'true', text: '\u2605' }),
    h('div', { class: 'hero-text' }, [
      h('p', { class: 'hero-hi', text: ui.home.heroHi }),
      h('h1', { class: 'hero-title', id: 'home-title', text: ui.home.title }),
      h('p', { class: 'hero-intro', text: ui.home.intro }),
      h('p', { class: 'hero-prompt', text: ui.home.heroPrompt }),
      h('div', { class: 'play-grid' }, [
        playButton(ctx, 'coloring', ui.nav.coloring, 'balloon', 'home-play-coloring'),
        playButton(ctx, 'puzzles', ui.nav.puzzles, 'star', 'home-play-puzzles'),
        playButton(ctx, 'stories', ui.nav.stories, 'book', 'home-play-stories')
      ])
    ]),
    h('div', { class: 'hero-art' }, [heroScene])
  ]);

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
    hero,
    bandBox,
    entries,
    h('section', { class: 'home-print' }, [h('h2', { class: 'section-title', text: ui.home.printNow }), tiles]),
    h('p', { class: 'privacy-note', text: ui.home.privacy })
  ]);
}
