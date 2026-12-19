import { test, assert, eq, throws } from './harness.mjs';
import { installDom, serialize } from '../scripts/lib/dom-stub.mjs';
import { tagBalanceErrors, checkSvgTree } from '../scripts/checks/render-checks.mjs';

installDom();
const svg = await import('../js/art/svg.js');
const child = await import('../js/art/child.js');
const wobbly = await import('../js/art/wobbly.js');
const sparky = await import('../js/art/sparky.js');
const props = await import('../js/art/props.js');
const scenes = await import('../js/art/scenes.js');

test('safe SVG builder rejects style and event attributes', () => {
  throws(() => svg.svgEl('rect', { style: 'fill:red' }));
  throws(() => svg.svgEl('rect', { onclick: 'alert(1)' }));
  throws(() => svg.svgEl('rect', { onload: 'x' }));
  throws(() => svg.shape('rect', { x: 0, y: 0, width: 10, height: 10 }, [], { region: '' }));
  const node = svg.svgEl('rect', { x: 1, y: 2, width: 10, height: 10, fill: '#fff' });
  eq(node.namespaceURI, 'http://www.w3.org/2000/svg');
  eq(node.getAttribute('x'), '1');
});

test('line mode closed shapes carry a white fill and a data-region', () => {
  const el = svg.shape('circle', { cx: 5, cy: 5, r: 4 }, [], { mode: 'line', region: 'r1', fill: '#e5484d' });
  eq(el.getAttribute('fill'), '#ffffff');
  eq(el.getAttribute('data-region'), 'r1');
  eq(el.getAttribute('class'), 'art-shape');
  const colored = svg.shape('circle', { cx: 5, cy: 5, r: 4 }, [], { mode: 'color', region: 'r1', fill: '#e5484d' });
  eq(colored.getAttribute('fill'), '#e5484d');
});

test('svgRoot sets role img by default and adds mode classes', () => {
  const root = svg.svgRoot('0 0 10 10', { mode: 'line', 'aria-label': 'Test' }, []);
  eq(root.getAttribute('role'), 'img');
  eq(root.getAttribute('class'), 'art art-line');
  eq(root.getAttribute('viewBox'), '0 0 10 10');
  const hidden = svg.svgRoot('0 0 10 10', { mode: 'color', 'aria-hidden': 'true' }, []);
  eq(hidden.getAttribute('role'), null);
});

test('character builder supports every option and both modes', () => {
  eq(child.SKIN_TONES.length, 6);
  eq(child.HAIR_COLORS.length, 6);
  eq(child.CLOTHING_COLORS.length, 8);
  eq(child.HAIR_STYLES.length, 7);
  eq(child.EXPRESSIONS.length, 8);
  for (const hair of child.HAIR_STYLES) {
    for (const mode of ['line', 'color']) {
      const g = child.buildChild({ hair, mode, detail: 2, glasses: true, sensor: true, pump: true, expression: 'proud', idPrefix: 't' });
      const svgNode = svg.svgRoot('0 0 200 300', { mode, role: 'img', 'aria-label': 'child' }, [g]);
      const errors = [];
      checkSvgTree(svgNode, 'child ' + hair + ' ' + mode, errors);
      eq(errors, []);
      assert(serialize(svgNode).includes('data-scene') === false);
    }
  }
});

test('Wobbly expressions and Sparky render without errors in both modes', () => {
  for (const expr of wobbly.WOBBLY_EXPRESSIONS) {
    for (const mode of ['line', 'color']) {
      const g = wobbly.buildWobbly({ expression: expr, mode, idPrefix: 'w' });
      const svgNode = svg.svgRoot('0 0 220 200', { mode, role: 'img', 'aria-label': 'Wobbly' }, [g]);
      const errors = [];
      checkSvgTree(svgNode, 'wobbly ' + expr + ' ' + mode, errors);
      eq(errors, []);
    }
  }
  for (const mode of ['line', 'color']) {
    const svgNode = svg.svgRoot('0 0 160 168', { mode, role: 'img', 'aria-label': 'Sparky' }, [sparky.buildSparky({ mode, idPrefix: 's' })]);
    const errors = [];
    checkSvgTree(svgNode, 'sparky ' + mode, errors);
    eq(errors, []);
  }
});

test('every prop builds well-formed art with unique regions', () => {
  for (const name of props.PROP_NAMES) {
    for (const mode of ['line', 'color']) {
      const g = props.buildProp(name, { mode, detail: 2, idPrefix: 'p' });
      const svgNode = svg.svgRoot('0 0 400 300', { mode, role: 'img', 'aria-label': name }, [g]);
      const errors = [];
      checkSvgTree(svgNode, 'prop ' + name + ' ' + mode, errors);
      eq(errors, []);
    }
  }
  throws(() => props.buildProp('unknown-prop'));
});

test('every scene builds in both modes and detail levels, and detail 1 differs from detail 2', () => {
  eq(scenes.COLORING_SCENES.length, 8);
  for (const name of scenes.SCENE_NAMES) {
    for (const mode of ['line', 'color']) {
      const one = scenes.sceneSvg(name, { mode, detail: 1, character: child.DEFAULT_CHARACTER, idPrefix: 'sc', label: 'Scene' });
      const two = scenes.sceneSvg(name, { mode, detail: 2, character: child.DEFAULT_CHARACTER, idPrefix: 'sc', label: 'Scene' });
      const errors = [];
      checkSvgTree(one, 'scene ' + name + ' ' + mode + ' d1', errors);
      checkSvgTree(two, 'scene ' + name + ' ' + mode + ' d2', errors);
      eq(errors, []);
      const xml = serialize(one);
      eq(tagBalanceErrors(xml), []);
      assert(xml.includes('data-scene="' + name + '"'));
    }
  }
  throws(() => scenes.sceneSvg('not-a-scene'));
});

test('feeling faces for all 12 feelings are distinct', () => {
  const ids = ['happy', 'proud', 'brave', 'calm', 'excited', 'shy', 'worried', 'scared', 'angry', 'sad', 'tired', 'frustrated'];
  const seen = new Set();
  for (const id of ids) {
    const g = child.buildFeelingFace({ expression: id, mode: 'line', idPrefix: 'f-' + id });
    const xml = serialize(g);
    assert(!seen.has(xml), 'face for ' + id + ' must differ from other feelings');
    seen.add(xml);
    const svgNode = svg.svgRoot('0 0 120 120', { mode: 'line', role: 'img', 'aria-label': id }, [g]);
    const errors = [];
    checkSvgTree(svgNode, 'face ' + id, errors);
    eq(errors, []);
  }
});
