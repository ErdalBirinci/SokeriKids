// App shell: header, navigation, footer, router, language switching, banners and service worker.
import siteConfig from '../site.config.js';
import { h, setChildren } from './dom.js';
import { loadSettings, saveSettings, resetEverything } from './settings.js';
import { enabledLanguages, loadLanguage, findLanguage, applyDocumentLanguage, t, suggestLanguage } from './i18n.js';
import { createRouter, parseHash, ROUTES } from './router.js';
import { applyPaper, printPages } from './print.js';
import * as homeView from './views/home.js';
import * as coloringView from './views/coloring.js';
import * as puzzlesView from './views/puzzles.js';
import * as storiesView from './views/stories.js';
import * as feelingsView from './views/feelings.js';
import * as certificatesView from './views/certificates.js';
import * as familyView from './views/family.js';
import * as schoolView from './views/school.js';
import * as packView from './views/pack.js';
import * as settingsView from './views/settings.js';
import * as aboutView from './views/about.js';

const VIEWS = {
  home: homeView, coloring: coloringView, puzzles: puzzlesView, stories: storiesView, feelings: feelingsView,
  certificates: certificatesView, family: familyView, school: schoolView, pack: packView, settings: settingsView, about: aboutView
};
const NAV_KEYS = { home: 'home', coloring: 'coloring', puzzles: 'puzzles', stories: 'stories', feelings: 'feelings', certificates: 'certificates', family: 'family', school: 'school', pack: 'pack', settings: 'settings', about: 'about' };

export async function startApp() {
  const doc = globalThis.document;
  const win = globalThis.window;
  const state = {
    settings: loadSettings(),
    bundle: null,
    route: { route: 'home', id: null },
    dismissedReview: new Set(),
    navLinks: new Map()
  };
  let lastRender = Promise.resolve();

  function applyBodyState() {
    const body = doc.body;
    body.classList.toggle('ink-saver', !!state.settings.inkSaver);
    body.classList.toggle('text-large', state.settings.textSize === 'large');
    body.classList.toggle('text-xlarge', state.settings.textSize === 'xlarge');
    body.classList.toggle('spacing-wide', state.settings.spacing === 'wide');
    applyPaper(doc, state.settings.paper);
  }

  function renderShell() {
    const ui = state.bundle.ui;
    const lang = state.bundle.lang;
    const skip = doc.getElementById('skip-link');
    if (skip) skip.textContent = ui.skipLink;

    const langButtons = enabledLanguages().map((l) => h('li', { role: 'none' }, [
      h('button', {
        type: 'button',
        role: 'menuitemradio',
        class: 'lang-option' + (l.code === lang.code ? ' is-current' : ''),
        'aria-checked': l.code === lang.code ? 'true' : 'false',
        lang: l.code,
        dir: l.dir,
        text: l.nativeName,
        onClick: () => { closeMenus(); app.setLanguage(l.code); }
      })
    ]));
    const langMenu = h('details', { class: 'lang-menu' }, [
      h('summary', { class: 'lang-summary', 'aria-label': ui.common.changeLanguage }, [
        h('span', { class: 'sr-only', text: ui.common.changeLanguage + ': ' }),
        h('span', { lang: lang.code, text: lang.nativeName })
      ]),
      h('ul', { class: 'lang-list-menu', role: 'menu', 'aria-label': ui.common.language }, langButtons)
    ]);

    const header = doc.getElementById('site-header');
    if (header) {
      setChildren(header, [
        h('a', { class: 'brand', href: '#home' }, [
          h('span', { class: 'brand-mark', 'aria-hidden': 'true', text: '\u2605' }),
          h('span', { class: 'brand-name', text: ui.meta.title })
        ]),
        h('div', { class: 'header-tools' }, [
          langMenu,
          h('a', { class: 'header-link', href: '#settings', 'aria-label': ui.common.openSettings, text: ui.common.settings })
        ])
      ]);
    }

    const nav = doc.getElementById('site-nav');
    if (nav) {
      state.navLinks.clear();
      nav.setAttribute('aria-label', ui.nav.label);
      const list = h('ul', { class: 'nav-list' });
      for (const route of ROUTES) {
        const link = h('a', { class: 'nav-link', href: '#' + route, text: ui.nav[NAV_KEYS[route]], 'data-route': route });
        state.navLinks.set(route, link);
        list.appendChild(h('li', { class: 'nav-item' }, [link]));
      }
      setChildren(nav, [list]);
      updateNavCurrent();
    }

    const footer = doc.getElementById('site-footer');
    if (footer) {
      const children = [h('p', { class: 'footer-disclaimer', text: ui.disclaimer })];
      if (lang.code !== 'en' && !lang.nativeReviewed && !state.dismissedReview.has(lang.code)) {
        children.push(h('p', { class: 'review-notice' }, [
          h('span', { text: ui.reviewNotice }),
          h('button', {
            type: 'button', class: 'notice-close', 'aria-label': ui.common.close, text: '\u00d7',
            onClick: () => { state.dismissedReview.add(lang.code); renderShell(); }
          })
        ]));
      }
      children.push(h('p', { class: 'footer-links' }, [h('a', { href: '#about', text: ui.common.aboutLink })]));
      setChildren(footer, children);
    }
  }

  function updateNavCurrent() {
    for (const [route, link] of state.navLinks) {
      if (route === state.route.route) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function closeMenus() {
    const menu = doc.querySelector('.lang-menu');
    if (menu) menu.removeAttribute('open');
  }

  function makeCtx() {
    return {
      app,
      bundle: state.bundle,
      ui: state.bundle.ui,
      lang: state.bundle.lang,
      settings: state.settings,
      site: siteConfig,
      languages: enabledLanguages(),
      id: state.route.id,
      route: state.route.route,
      t: (path, vars) => t(state.bundle, path, vars),
      go: (route, id) => app.go(route, id),
      rerender: () => app.rerender(),
      setLanguage: (code) => app.setLanguage(code),
      updateSettings: (patch, opts) => app.updateSettings(patch, opts),
      print: (pages) => printPages(pages),
      resetAll: () => app.resetAll()
    };
  }

  async function renderRoute() {
    const main = doc.getElementById('main');
    const view = VIEWS[state.route.route] || VIEWS.home;
    try {
      const node = await view.render(makeCtx());
      setChildren(main, [node]);
    } catch (e) {
      const ui = state.bundle.ui;
      setChildren(main, [h('div', { class: 'view view-error' }, [h('h1', { text: ui.common.errorTitle }), h('p', { text: ui.common.errorText })])]);
      if (globalThis.console) console.error('Sokeri Kids render error:', e);
    }
    updateNavCurrent();
    applyBodyState();
  }

  const router = createRouter({
    onChange: (r) => {
      state.route = r;
      lastRender = renderRoute();
    }
  });

  const app = {
    async setLanguage(code) {
      const lang = findLanguage(code);
      state.bundle = await loadLanguage(lang.code);
      state.settings = saveSettings({ ...state.settings, language: lang.code, languageChosen: true, suggestionDismissed: true });
      applyDocumentLanguage(doc, state.bundle);
      renderShell();
      lastRender = renderRoute();
      await lastRender;
    },
    updateSettings(patch, opts = {}) {
      state.settings = saveSettings({ ...state.settings, ...patch });
      applyBodyState();
      if (opts.rerender) lastRender = renderRoute();
    },
    async go(route, id) {
      router.navigate(ROUTES.includes(route) ? route : 'home', id || null);
      await lastRender;
    },
    rerender() {
      lastRender = renderRoute();
    },
    async resetAll() {
      const nav = globalThis.navigator;
      const browserLangs = nav && nav.languages ? Array.from(nav.languages) : [nav && nav.language ? nav.language : 'en-US'];
      state.settings = resetEverything(browserLangs);
      settingsView.resetSettingsViewState();
      state.bundle = await loadLanguage('en');
      applyDocumentLanguage(doc, state.bundle);
      renderShell();
      lastRender = renderRoute();
      await lastRender;
    },
    getSettings() {
      return state.settings;
    },
    getBundle() {
      return state.bundle;
    }
  };

  async function maybeShowSuggestion() {
    const nav = globalThis.navigator || {};
    const browserLangs = nav.languages ? Array.from(nav.languages) : (nav.language ? [nav.language] : []);
    const suggested = suggestLanguage(browserLangs, state.bundle.lang.code, state.settings);
    if (!suggested || doc.getElementById('lang-suggestion')) return;
    const sb = await loadLanguage(suggested.code);
    const question = sb.ui.switchBanner.question.replace('{language}', suggested.nativeName);
    const banner = h('div', { class: 'suggestion-banner', id: 'lang-suggestion', role: 'region', 'aria-label': question }, [
      h('p', { lang: suggested.code, dir: suggested.dir, text: question }),
      h('div', { class: 'banner-actions' }, [
        h('button', {
          type: 'button', class: 'btn btn-primary', lang: suggested.code, dir: suggested.dir, text: sb.ui.switchBanner.yes,
          onClick: () => { banner.remove(); app.setLanguage(suggested.code); }
        }),
        h('button', {
          type: 'button', class: 'btn', lang: suggested.code, dir: suggested.dir, text: sb.ui.switchBanner.no,
          onClick: () => {
            state.settings = saveSettings({ ...state.settings, suggestionDismissed: true });
            banner.remove();
          }
        })
      ])
    ]);
    doc.body.appendChild(banner);
  }

  function registerServiceWorker() {
    try {
      const nav = globalThis.navigator;
      if (!nav || !nav.serviceWorker || typeof nav.serviceWorker.register !== 'function') return;
      const hadController = !!nav.serviceWorker.controller;
      nav.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        const checkForUpdate = () => {
          if (reg && typeof reg.update === 'function') {
            try { const p = reg.update(); if (p && typeof p.catch === 'function') p.catch(() => {}); } catch (e) { /* ignore */ }
          }
        };
        if (typeof doc.addEventListener === 'function') {
          doc.addEventListener('visibilitychange', () => {
            if (doc.visibilityState === 'visible') checkForUpdate();
          });
        }
        const showUpdate = (worker) => {
          if (!worker || doc.getElementById('update-btn')) return;
          doc.body.appendChild(h('button', {
            type: 'button', id: 'update-btn', class: 'update-btn', text: state.bundle.ui.updateReady,
            onClick: () => worker.postMessage({ type: 'SKIP_WAITING' })
          }));
        };
        if (reg.waiting && nav.serviceWorker.controller) showUpdate(reg.waiting);
        if (typeof reg.addEventListener === 'function') {
          reg.addEventListener('updatefound', () => {
            const next = reg.installing;
            if (!next || typeof next.addEventListener !== 'function') return;
            next.addEventListener('statechange', () => {
              if (next.state === 'installed' && nav.serviceWorker.controller) showUpdate(next);
            });
          });
        }
        let reloaded = false;
        if (typeof nav.serviceWorker.addEventListener === 'function') {
          nav.serviceWorker.addEventListener('controllerchange', () => {
            if (!hadController || reloaded) return;
            reloaded = true;
            if (win.location && typeof win.location.reload === 'function') win.location.reload();
          });
        }
      }).catch(() => {});
    } catch (e) { /* offline support is optional */ }
  }

  // Initial boot
  doc.body.classList.add('app-ready');
  state.bundle = await loadLanguage(state.settings.language);
  if (state.settings.language !== state.bundle.lang.code) {
    state.settings = saveSettings({ ...state.settings, language: state.bundle.lang.code });
  }
  applyDocumentLanguage(doc, state.bundle);
  applyBodyState();
  renderShell();
  const skip = doc.getElementById('skip-link');
  if (skip) {
    skip.addEventListener('click', (ev) => {
      if (ev.preventDefault) ev.preventDefault();
      const main = doc.getElementById('main');
      if (main && typeof main.focus === 'function') main.focus();
    });
  }
  router.start();
  await lastRender;
  await maybeShowSuggestion();
  registerServiceWorker();
  return app;
}

const autoStart = typeof globalThis.window !== 'undefined' && typeof globalThis.document !== 'undefined' && globalThis.__SOKERI_NO_AUTO__ !== true;
if (autoStart) {
  const boot = () => {
    startApp().catch((e) => { if (globalThis.console) console.error('Sokeri Kids failed to start:', e); });
  };
  if (globalThis.document.readyState === 'loading') globalThis.document.addEventListener('DOMContentLoaded', boot);
  else boot();
}
