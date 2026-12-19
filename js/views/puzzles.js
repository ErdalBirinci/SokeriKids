// Puzzles screen: seeded puzzle set per age band with new puzzle, show answer and print options.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, previewBox, actionRow } from './parts.js';
import { buildPuzzleSet } from '../puzzles/index.js';
import { puzzlePagesFor } from '../printables.js';
import { renderMazeSvg, renderWordSearchHtml, renderMatchingHtml, renderSpotDiffHtml, renderDotsSvg } from '../puzzle-art.js';

const state = { key: '', seed: 1, answers: new Set(), set: [] };

function promptText(text, count) {
  return String(text).replace('{count}', String(count));
}

function infoFor(item, ui) {
  const p = ui.puzzles;
  if (item.type === 'maze') return { title: p.mazeTitle, intro: p.mazeIntro };
  if (item.type === 'wordsearch') {
    return { title: p.wordsearchTitle + ' (' + p.sizes[item.level] + ')', intro: item.level === 'easy' ? p.wordsearchIntro : p.wordsearchIntroHard };
  }
  if (item.type === 'matching') {
    const intro = item.kind === 'shadows' ? p.matchingShadows : item.kind === 'faces' ? p.matchingFaces : p.matchSituations;
    return { title: p.matchingTitle, intro };
  }
  if (item.type === 'spotdiff') return { title: p.spotdiffTitle, intro: promptText(p.spotdiffIntro, item.data.diffs.length) };
  return { title: p.dotsTitle, intro: promptText(p.dotsIntro, item.data.count) };
}

function ensureSet(ctx) {
  const key = ctx.lang.code + ':' + ctx.settings.ageBand;
  if (state.key !== key || !state.set.length) {
    state.key = key;
    state.seed = 1;
    state.answers.clear();
    rebuild(ctx);
  }
}

function rebuild(ctx) {
  state.set = buildPuzzleSet({
    band: ctx.settings.ageBand,
    seed: state.seed,
    bundle: ctx.bundle,
    langEntry: ctx.lang
  });
}

function previewArt(item, showAnswer, ctx) {
  const ui = ctx.ui;
  const pfx = 'pv-' + item.key + (showAnswer ? '-a' : '');
  if (item.type === 'maze') {
    return renderMazeSvg({ maze: item.data, showAnswer, label: showAnswer ? ui.art.answerLabel : ui.art.mazeLabel, idPrefix: pfx });
  }
  if (item.type === 'wordsearch') {
    return renderWordSearchHtml({ result: item.data, showAnswer, label: showAnswer ? ui.art.answerLabel : ui.art.wordsearchLabel, langCode: ctx.lang.code });
  }
  if (item.type === 'matching') {
    return renderMatchingHtml({ match: item.data, kind: item.kind, ui, showAnswer });
  }
  if (item.type === 'spotdiff') {
    return renderSpotDiffHtml({ puzzle: item.data, ui, showAnswer, idPrefix: pfx });
  }
  return renderDotsSvg({ dots: item.data, showAnswer, label: showAnswer ? ui.art.answerLabel : ui.art.dotsLabel, idPrefix: pfx });
}

export function render(ctx) {
  const ui = ctx.ui;
  ensureSet(ctx);
  const site = ctx.site;
  const cards = state.set.map((item) => {
    const info = infoFor(item, ui);
    const showAnswer = state.answers.has(item.key);
    const page = (ans) => puzzlePagesFor(item, ctx.bundle, { site, showAnswer: ans });
    return card(info.title, [
      h('p', { class: 'muted', text: info.intro }),
      previewBox(previewArt(item, showAnswer, ctx), 'preview-puzzle'),
      showAnswer ? h('p', { class: 'answer-flag', text: ui.common.answerKey }) : null
    ], {
      actions: [
        btn(showAnswer ? ui.common.hideAnswer : ui.common.showAnswer, () => {
          if (showAnswer) state.answers.delete(item.key);
          else state.answers.add(item.key);
          ctx.rerender();
        }),
        btn(ui.common.printWithoutAnswers, () => ctx.print(page(false))),
        btn(ui.common.printWithAnswers, () => ctx.print([...page(false), ...page(true)]))
      ]
    });
  });

  const allPages = (withAnswers) => {
    const out = [];
    for (const item of state.set) {
      out.push(...puzzlePagesFor(item, ctx.bundle, { site, showAnswer: false }));
      if (withAnswers) out.push(...puzzlePagesFor(item, ctx.bundle, { site, showAnswer: true }));
    }
    return out;
  };

  return h('div', { class: 'view view-puzzles' }, [
    screenHead(ui.puzzles.title, ui.puzzles.intro),
    actionRow([
      bandPicker(ctx),
      btn(ui.common.newPuzzle, () => {
        state.seed = (state.seed % 100000) + 1;
        state.answers.clear();
        rebuild(ctx);
        ctx.rerender();
      }, { primary: true }),
      btn(ui.common.printWithoutAnswers, () => ctx.print(allPages(false))),
      btn(ui.common.printWithAnswers, () => ctx.print(allPages(true)))
    ]),
    grid(cards, 'puzzles-grid')
  ]);
}

export function resetPuzzleState() {
  state.key = '';
  state.set = [];
  state.answers.clear();
  state.seed = 1;
}
