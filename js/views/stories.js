// Stories: printable picture books and an on-screen reader with one page at a time.
import { h } from '../dom.js';
import { screenHead, bandPicker, btn, card, grid, actionRow, previewBox } from './parts.js';
import { storyPages, bylineNode, sparkySvg } from '../printables.js';
import { sceneSvg } from '../art/scenes.js';

const reader = { id: null, page: 0 };

const STORY_A_VERSIONS = ['3-5', '6-8', '9-12'];
const STORY_B_VERSIONS = ['6-8', '9-12'];
const ID_RE = /^([ab])-(3-5|6-8|9-12)$/i;

function bookFor(bundle, key) {
  return key === 'A' ? bundle.storyA : bundle.storyB;
}

function previewCover(ctx, key, version) {
  const name = key === 'A' ? 'cover' : 'coverB';
  return sceneSvg(name, {
    mode: 'color', detail: version === '3-5' ? 1 : 2, character: ctx.settings.character,
    expression: 'happy', idPrefix: 'cover-' + key + '-' + version, label: ctx.ui.art.sceneLabel
  });
}

function versionRow(ctx, key, version) {
  const ui = ctx.ui;
  const book = bookFor(ctx.bundle, key);
  const pages = book.versions[version].pages;
  const id = key.toLowerCase() + '-' + version;
  const printBook = () => ctx.print(storyPages({ storyKey: key, version, bundle: ctx.bundle, settings: ctx.settings, site: ctx.site }));
  return h('li', { class: 'version-row' }, [
    h('div', { class: 'version-info' }, [
      h('strong', { text: ui.bands[version] }),
      h('span', { class: 'muted small', text: ' \u00b7 ' + pages.length + ' ' + ui.common.page.toLowerCase() })
    ]),
    h('div', { class: 'version-actions' }, [
      btn(ui.stories.readOnline, () => ctx.go('stories', id)),
      btn(ui.common.printThisPage, printBook)
    ])
  ]);
}

function renderList(ctx) {
  const ui = ctx.ui;
  const band = ctx.settings.ageBand;
  const printBand = () => {
    const out = storyPages({ storyKey: 'A', version: band, bundle: ctx.bundle, settings: ctx.settings, site: ctx.site });
    if (band !== '3-5') out.push(...storyPages({ storyKey: 'B', version: band, bundle: ctx.bundle, settings: ctx.settings, site: ctx.site }));
    ctx.print(out);
  };
  const storyACard = card(ctx.bundle.storyA.title, [
    h('p', { class: 'muted', text: ui.stories.storyA }),
    previewBox(previewCover(ctx, 'A', band), 'preview-story'),
    h('ul', { class: 'version-list' }, STORY_A_VERSIONS.map((v) => versionRow(ctx, 'A', v)))
  ], { className: 'story-card' });
  const storyBCard = card(ctx.bundle.storyB.title, [
    h('p', { class: 'muted', text: ui.stories.storyB + ' \u00b7 ' + ui.stories.storyBVersions }),
    previewBox(previewCover(ctx, 'B', band === '3-5' ? '6-8' : band), 'preview-story'),
    h('ul', { class: 'version-list' }, STORY_B_VERSIONS.map((v) => versionRow(ctx, 'B', v)))
  ], { className: 'story-card' });
  return h('div', { class: 'view view-stories' }, [
    screenHead(ui.stories.title, ui.stories.intro),
    actionRow([bandPicker(ctx), btn(ui.common.printAll, printBand, { primary: true })]),
    grid([storyACard, storyBCard], 'stories-grid')
  ]);
}

function renderReader(ctx, key, version) {
  const ui = ctx.ui;
  const id = key.toLowerCase() + '-' + version;
  if (reader.id !== id) { reader.id = id; reader.page = 0; }
  const book = bookFor(ctx.bundle, key);
  const ver = book.versions[version];
  const total = ver.pages.length;
  const pageIndex = Math.max(0, Math.min(total - 1, reader.page));
  const page = ver.pages[pageIndex];
  const goPage = (n) => { reader.page = n; ctx.rerender(); };

  let content;
  if (page.kind === 'note') {
    content = h('div', { class: 'reader-note' }, [
      h('div', { class: 'reader-note-head' }, [
        sparkySvg({ label: ui.art.sparkyLabel, idPrefix: 'reader-note-sparky', scale: 0.8 }),
        h('h3', { text: page.title || ui.stories.noteTitle })
      ]),
      h('ul', { class: 'story-note-list' }, page.prompts.map((p) => h('li', { text: p })))
    ]);
  } else {
    const svg = sceneSvg(page.scene.name, {
      mode: 'color', detail: version === '3-5' ? 1 : 2, character: ctx.settings.character,
      expression: page.scene.expression, idPrefix: 'reader-' + id + '-' + pageIndex, label: ui.art.sceneLabel
    });
    const parts = [];
    if (pageIndex === 0) {
      parts.push(h('div', { class: 'reader-cover' }, [
        h('p', { class: 'story-label', text: ui.stories['story' + key] }),
        h('p', { class: 'story-byline' }, [bylineNode(ui.stories.storyBy, ctx.settings.childName, ui.common.blankLine)])
      ]));
    }
    parts.push(h('div', { class: 'reader-art' }, [svg]));
    parts.push(h('p', { class: 'story-text band-' + version, text: page.text }));
    content = h('div', { class: 'reader-page' }, parts);
  }

  return h('div', { class: 'view view-reader' }, [
    h('div', { class: 'reader-head' }, [
      h('div', {}, [
        h('h1', { class: 'view-title', text: book.title }),
        h('p', { class: 'muted', text: ui.stories['story' + key] + ' \u00b7 ' + ui.bands[version] })
      ]),
      actionRow([
        btn(ui.stories.closeReader, () => ctx.go('stories')),
        btn(ui.common.printThisPage, () => ctx.print(storyPages({ storyKey: key, version, bundle: ctx.bundle, settings: ctx.settings, site: ctx.site })), { primary: true })
      ])
    ]),
    h('div', { class: 'reader-stage' }, [content]),
    h('p', { class: 'reader-progress', text: ui.stories.pageOf.replace('{page}', String(pageIndex + 1)).replace('{total}', String(total)) }),
    actionRow([
      btn(ui.common.prev, () => goPage(pageIndex - 1), { disabled: pageIndex === 0 }),
      btn(ui.common.next, () => goPage(pageIndex + 1), { disabled: pageIndex >= total - 1 })
    ])
  ]);
}

export function render(ctx) {
  const m = ctx.id ? String(ctx.id).match(ID_RE) : null;
  if (m) {
    const key = m[1].toUpperCase();
    const version = m[2];
    const book = bookFor(ctx.bundle, key);
    if (book.versions[version]) return renderReader(ctx, key, version);
  }
  return renderList(ctx);
}
