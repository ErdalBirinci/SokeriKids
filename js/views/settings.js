// Settings screen: language, child's name, age band, paper, emergency number, display options, character customizer, reset.
import { h } from '../dom.js';
import { BANDS, TEXT_SIZES, SPACINGS } from '../settings.js';
import { sanitizeName, sanitizeEmergency, NAME_MAX, EMERGENCY_MAX } from '../sanitize.js';
import { SKIN_TONES, HAIR_COLORS, CLOTHING_COLORS, HAIR_STYLES, EXPRESSIONS, buildChild } from '../art/child.js';
import { svgRoot } from '../art/svg.js';
import { screenHead, btn, card, actionRow } from './parts.js';

let statusMessage = '';
let confirmingReset = false;

function section(title, children, id) {
  return h('section', { class: 'settings-section', 'aria-labelledby': id }, [
    h('h2', { class: 'section-title', id, text: title }),
    ...children
  ]);
}

function chips(ctx, label, values, current, labelFor, onPick) {
  return h('div', { class: 'form-row' }, [
    h('span', { class: 'form-label', text: label }),
    h('div', { class: 'chip-row', role: 'group', 'aria-label': label }, values.map((value) => h('button', {
      type: 'button',
      class: 'chip' + (current === value ? ' is-active' : ''),
      'aria-pressed': current === value ? 'true' : 'false',
      text: labelFor(value),
      onClick: () => onPick(value)
    })))
  ]);
}

function swatchRow(label, colors, current, onPick) {
  return h('div', { class: 'form-row' }, [
    h('span', { class: 'form-label', text: label }),
    h('div', { class: 'chip-row', role: 'group', 'aria-label': label }, colors.map((c, i) => {
      const sw = h('span', { class: 'swatch', 'aria-hidden': 'true' });
      sw.style.background = c.hex;
      return h('button', {
        type: 'button',
        class: 'swatch-btn' + (current === i ? ' is-active' : ''),
        'aria-label': label + ' ' + (i + 1),
        'aria-pressed': current === i ? 'true' : 'false',
        title: label + ' ' + (i + 1),
        onClick: () => onPick(i)
      }, [sw]);
    }))
  ]);
}

export function render(ctx) {
  const ui = ctx.ui;
  const s = ui.settings;
  let character = { ...ctx.settings.character };

  // Language
  const langSelect = h('select', {
    id: 'lang-select',
    'aria-describedby': 'lang-help',
    onChange: (ev) => ctx.setLanguage(ev.target.value)
  }, ctx.languages.map((l) => h('option', { value: l.code, selected: l.code === ctx.lang.code, text: l.nativeName })));

  // Child's name
  const nameInput = h('input', {
    id: 'name-input',
    type: 'text',
    class: 'text-input',
    value: ctx.settings.childName,
    maxlength: NAME_MAX,
    autocomplete: 'off',
    spellcheck: 'false',
    'aria-describedby': 'name-help',
    onInput: (ev) => {
      const clean = sanitizeName(ev.target.value);
      if (ev.target.value !== clean) ev.target.value = clean;
      ctx.updateSettings({ childName: clean }, { rerender: false });
    }
  });

  // Emergency number
  const emergencyInput = h('input', {
    id: 'emergency-input',
    type: 'text',
    class: 'text-input',
    value: ctx.settings.emergencyNumber,
    maxlength: EMERGENCY_MAX,
    autocomplete: 'off',
    inputmode: 'text',
    'aria-describedby': 'emergency-help',
    onInput: (ev) => {
      const clean = sanitizeEmergency(ev.target.value);
      if (ev.target.value !== clean) ev.target.value = clean;
      ctx.updateSettings({ emergencyNumber: clean }, { rerender: false });
    }
  });

  const inkCheckbox = h('input', {
    id: 'ink-saver',
    type: 'checkbox',
    checked: ctx.settings.inkSaver,
    onChange: (ev) => ctx.updateSettings({ inkSaver: !!ev.target.checked }, { rerender: false })
  });

  // Character customizer
  const previewBox = h('div', { class: 'customizer-preview' });
  const drawPreview = () => {
    const g = buildChild({ ...character, mode: 'color', detail: 2, idPrefix: 'customizer' });
    const svg = svgRoot('0 0 200 300', { mode: 'color', class: 'customizer-svg', role: 'img', 'aria-label': s.preview }, [g]);
    previewBox.replaceChildren(svg);
  };
  const updateCharacter = (patch) => {
    character = { ...character, ...patch };
    ctx.updateSettings({ character }, { rerender: false });
    drawPreview();
  };
  drawPreview();

  const hairButtons = HAIR_STYLES.map((hair) => h('button', {
    type: 'button',
    class: 'chip' + (character.hair === hair ? ' is-active' : ''),
    'aria-pressed': character.hair === hair ? 'true' : 'false',
    text: s.hairs[hair],
    onClick: (ev) => {
      updateCharacter({ hair });
      for (const b of hairButtons) { const on = b === ev.currentTarget; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    }
  }));

  const exprButtons = EXPRESSIONS.map((expression) => h('button', {
    type: 'button',
    class: 'chip' + (character.expression === expression ? ' is-active' : ''),
    'aria-pressed': character.expression === expression ? 'true' : 'false',
    text: s.expressions[expression],
    onClick: (ev) => {
      updateCharacter({ expression });
      for (const b of exprButtons) { const on = b === ev.currentTarget; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    }
  }));

  const toggleRow = (key, label) => h('div', { class: 'form-row' }, [
    h('span', { class: 'form-label', text: label }),
    h('div', { class: 'chip-row', role: 'group', 'aria-label': label }, ['off', 'on'].map((state) => h('button', {
      type: 'button',
      class: 'chip' + ((character[key] ? 'on' : 'off') === state ? ' is-active' : ''),
      'aria-pressed': (character[key] ? 'on' : 'off') === state ? 'true' : 'false',
      text: state === 'on' ? s.on : s.off,
      onClick: (ev) => {
        updateCharacter({ [key]: state === 'on' });
        const row = ev.currentTarget.parentNode;
        const buttons = row.querySelectorAll('button');
        buttons.forEach((b) => { const on = b === ev.currentTarget; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      }
    })))
  ]);

  const languageSection = section(s.language, [
    h('div', { class: 'form-row' }, [h('label', { for: 'lang-select', text: s.language }), langSelect]),
    h('p', { class: 'muted small', id: 'lang-help', text: s.languageHelp })
  ], 'set-language');

  const nameSection = section(s.childName, [
    h('div', { class: 'form-row' }, [h('label', { for: 'name-input', text: s.childName }), nameInput]),
    h('p', { class: 'muted small', id: 'name-help', text: s.childNameHelp }),
    actionRow([btn(s.clearName, () => { statusMessage = s.nameCleared; ctx.updateSettings({ childName: '' }, { rerender: true }); })]),
    statusMessage ? h('p', { class: 'status-line', role: 'status', text: statusMessage }) : null
  ], 'set-name');

  const bandSection = section(s.ageBand, [chips(ctx, s.ageBand, BANDS, ctx.settings.ageBand, (b) => ui.bands[b], (b) => ctx.updateSettings({ ageBand: b }, { rerender: true }))], 'set-band');

  const paperSection = section(s.paper, [chips(ctx, s.paper, ['a4', 'letter'], ctx.settings.paper, (p) => (p === 'a4' ? s.paperA4 : s.paperLetter), (p) => ctx.updateSettings({ paper: p, paperChosen: true }, { rerender: true }))], 'set-paper');

  const emergencySection = section(s.emergencyNumber, [
    h('div', { class: 'form-row' }, [h('label', { for: 'emergency-input', text: s.emergencyNumber }), emergencyInput]),
    h('p', { class: 'muted small', id: 'emergency-help', text: s.emergencyHelp })
  ], 'set-emergency');

  const displaySection = section(s.textSize, [
    h('div', { class: 'form-row check-row' }, [inkCheckbox, h('label', { for: 'ink-saver', text: s.inkSaver })]),
    h('p', { class: 'muted small', text: s.inkSaverHelp }),
    chips(ctx, s.textSize, TEXT_SIZES, ctx.settings.textSize, (v) => (v === 'normal' ? s.textNormal : v === 'large' ? s.textLarge : s.textExtra), (v) => ctx.updateSettings({ textSize: v }, { rerender: true })),
    chips(ctx, s.spacing, SPACINGS, ctx.settings.spacing, (v) => (v === 'normal' ? s.spacingNormal : s.spacingWide), (v) => ctx.updateSettings({ spacing: v }, { rerender: true }))
  ], 'set-display');

  const characterSection = section(s.character, [
    h('p', { class: 'muted small', text: s.characterHelp }),
    h('div', { class: 'customizer' }, [
      previewBox,
      h('div', { class: 'customizer-options' }, [
        swatchRow(s.skin, SKIN_TONES, character.skin, (i) => { updateCharacter({ skin: i }); ctx.rerender(); }),
        h('div', { class: 'form-row' }, [h('span', { class: 'form-label', text: s.hair }), h('div', { class: 'chip-row', role: 'group', 'aria-label': s.hair }, hairButtons)]),
        swatchRow(s.hairColor, HAIR_COLORS, character.hairColor, (i) => { updateCharacter({ hairColor: i }); ctx.rerender(); }),
        swatchRow(s.clothing, CLOTHING_COLORS, character.clothing, (i) => { updateCharacter({ clothing: i }); ctx.rerender(); }),
        toggleRow('glasses', s.glasses),
        toggleRow('sensor', s.sensor),
        toggleRow('pump', s.pump),
        h('div', { class: 'form-row' }, [h('span', { class: 'form-label', text: s.expression }), h('div', { class: 'chip-row', role: 'group', 'aria-label': s.expression }, exprButtons)])
      ])
    ])
  ], 'set-character');

  const resetSection = section(s.resetAll, [
    confirmingReset
      ? h('div', { class: 'reset-confirm' }, [
        h('p', { text: s.resetConfirm }),
        actionRow([
          btn(s.resetYes, () => { confirmingReset = false; statusMessage = s.resetDone; ctx.resetAll(); }, { primary: true }),
          btn(s.resetNo, () => { confirmingReset = false; ctx.rerender(); })
        ])
      ])
      : actionRow([btn(s.resetAll, () => { confirmingReset = true; ctx.rerender(); })])
  ], 'set-reset');

  return h('div', { class: 'view view-settings' }, [
    screenHead(s.title, s.intro),
    h('div', { class: 'settings-grid' }, [
      card(null, [languageSection], { className: 'settings-card' }),
      card(null, [nameSection, bandSection], { className: 'settings-card' }),
      card(null, [paperSection, emergencySection], { className: 'settings-card' }),
      card(null, [displaySection], { className: 'settings-card' }),
      card(null, [characterSection], { className: 'settings-card settings-wide' }),
      card(null, [resetSection], { className: 'settings-card settings-wide' })
    ])
  ]);
}

export function resetSettingsViewState() {
  statusMessage = '';
  confirmingReset = false;
}
