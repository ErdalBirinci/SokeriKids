// Home screen: modern illustrated hero for children, age band selector, three entry points and quick print tiles.
import { h } from '../dom.js';
import { bandPicker, btn, card, grid, previewBox } from './parts.js';
import { coloringPage, feelingsPages, certificatePage, puzzlePagesFor } from '../printables.js';
import { generateMazeFor } from '../puzzles/index.js';
import { homeIcon, homeDoodle } from '../art/homeart.js';
import { homeHeroArt } from '../art/heroscene.js';

function playButton(ctx, route, label, iconName, accent, idPrefix) {
  return h('button', {
    type: 'button', class: 'play-btn ' + accent, onClick: () => ctx.go(route)
  }, [
    homeIcon(iconName, { idPrefix, className: 'play-icon' }),
    h('span', { class: 'play-label', text: label })
  ]);
}

export function render(ctx) {
  const ui = ctx.ui;
  const band = ctx.settings.ageBand;
  const base = { bundle: ctx.bundle, settings: ctx.settings, site: ctx.site };

  const heroArt = homeHeroArt({
    character: ctx.settings.character, expression: 'happy', idPrefix: 'home-hero', label: ui.art.sceneLabel
  });

  const hero = h('section', { class: 'hero', 'aria-labelledby': 'home-title' }, [
    homeDoodle('sparkle', { className: 'hero-doodle hero-doodle-1', idPrefix: 'hero-doodle-1' }),
    homeDoodle('ring', { className: 'hero-doodle hero-doodle-2', idPrefix: 'hero-doodle-2' }),
    homeDoodle('plus', { className: 'hero-doodle hero-doodle-3', idPrefix: 'hero-doodle-3' }),
    homeDoodle('dots', { className: 'hero-doodle hero-doodle-4', idPrefix: 'hero-doodle-4' }),
    h('div', { class: 'hero-text' }, [
      h('p', { class: 'hero-hi', text: ui.home.heroHi }),
      h('h1', { class: 'hero-title', id: 'home-title', text: ui.home.title }),
      h('p', { class: 'hero-intro', text: ui.home.intro }),
      h('p', { class: 'hero-prompt', text: ui.home.heroPrompt }),
      h('div', { class: 'play-grid' }, [
        playButton(ctx, 'coloring', ui.nav.coloring, 'paint', 'play-coloring', 'home-play-coloring'),
        playButton(ctx, 'puzzles', ui.nav.puzzles, 'puzzle', 'play-puzzles', 'home-play-puzzles'),
        playButton(ctx, 'stories', ui.nav.stories, 'book', 'play-stories', 'home-play-stories')
      ])
    ]),
    h('div', { class: 'hero-art' }, [heroArt])
  ]);

  const bandBox = h('div', { class: 'home-band' }, [
    h('div', { class: 'band-icon', 'aria-hidden': 'true' }, [homeIcon('child', { idPrefix: 'home-band-icon', className: 'band-icon-svg' })]),
    h('div', { class: 'band-text' }, [
      h('h2', { class: 'section-title', text: ui.home.bandTitle }),
      h('p', { class: 'muted', text: ui.home.bandHelp })
    ]),
    bandPicker(ctx)
  ]);

  const entries = grid([
    card(ui.home.forChildTitle, [h('p', { text: ui.home.forChildText })], {
      icon: homeIcon('child', { idPrefix: 'home-icon-child', className: 'card-icon' }),
      className: 'entry-card tint-pink',
      actions: [btn(ui.home.forChildAction, () => ctx.go('coloring'), { primary: true })]
    }),
    card(ui.home.forFamilyTitle, [h('p', { text: ui.home.forFamilyText })], {
      icon: homeIcon('family', { idPrefix: 'home-icon-family', className: 'card-icon' }),
      className: 'entry-card tint-amber',
      actions: [btn(ui.home.forFamilyAction, () => ctx.go('family'))]
    }),
    card(ui.home.forSchoolTitle, [h('p', { text: ui.home.forSchoolText })], {
      icon: homeIcon('school', { idPrefix: 'home-icon-school', className: 'card-icon' }),
      className: 'entry-card tint-sky',
      actions: [btn(ui.home.forSchoolAction, () => ctx.go('school'))]
    })
  ], 'entry-grid');

  const printMaze = () => {
    const seed = (Date.now() % 100000) + 1;
    const item = { type: 'maze', data: generateMazeFor(band, seed) };
    ctx.print(puzzlePagesFor(item, ctx.bundle, { site: ctx.site, showAnswer: false }));
  };

  const mazePreview = puzzlePagesFor({ type: 'maze', data: generateMazeFor(band, 7) }, ctx.bundle, { site: ctx.site, showAnswer: false })[0];
  const tiles = grid([
    card(ui.home.tileColoringTitle, [
      h('p', { text: ui.home.tileColoringText }),
      previewBox(coloringPage({ id: 1, band, ...base }), 'preview-small')
    ], {
      icon: homeIcon('paint', { idPrefix: 'home-icon-tile-coloring', className: 'card-icon' }),
      className: 'tile-card tint-pink',
      actions: [btn(ui.common.printThisPage, () => ctx.print([coloringPage({ id: 1, band, ...base })]))]
    }),
    card(ui.home.tileMazeTitle, [
      h('p', { text: ui.home.tileMazeText }),
      previewBox(mazePreview, 'preview-small')
    ], {
      icon: homeIcon('maze', { idPrefix: 'home-icon-tile-maze', className: 'card-icon' }),
      className: 'tile-card tint-violet',
      actions: [btn(ui.common.printThisPage, printMaze)]
    }),
    card(ui.home.tileFeelingsTitle, [
      h('p', { text: ui.home.tileFeelingsText }),
      previewBox(feelingsPages(ctx.bundle, ctx.settings, ctx.site)[0], 'preview-small')
    ], {
      icon: homeIcon('feelings', { idPrefix: 'home-icon-tile-feelings', className: 'card-icon' }),
      className: 'tile-card tint-amber',
      actions: [btn(ui.common.printThisPage, () => ctx.print([feelingsPages(ctx.bundle, ctx.settings, ctx.site)[0]]))]
    }),
    card(ui.home.tileCertificateTitle, [
      h('p', { text: ui.home.tileCertificateText }),
      previewBox(certificatePage({ id: ctx.bundle.certificates[0].id, ...base }), 'preview-small')
    ], {
      icon: homeIcon('award', { idPrefix: 'home-icon-tile-cert', className: 'card-icon' }),
      className: 'tile-card tint-mint',
      actions: [btn(ui.common.printThisPage, () => ctx.print([certificatePage({ id: ctx.bundle.certificates[0].id, ...base })]))]
    })
  ], 'tiles-grid');

  return h('div', { class: 'view view-home' }, [
    hero,
    bandBox,
    entries,
    h('section', { class: 'home-print' }, [h('h2', { class: 'section-title', text: ui.home.printNow }), tiles]),
    h('p', { class: 'privacy-note' }, [
      homeIcon('lock', { idPrefix: 'home-icon-lock', className: 'privacy-icon' }),
      h('span', { text: ui.home.privacy })
    ])
  ]);
}
