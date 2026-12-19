// Palette of 24 named colors for interactive coloring. Names live in content/<lang>/ui.js under `palette`.
export const PALETTE = [
  { id: 'red', hex: '#e5484d' },
  { id: 'orange', hex: '#f28c28' },
  { id: 'yellow', hex: '#f5c518' },
  { id: 'gold', hex: '#d4a017' },
  { id: 'lime', hex: '#9bc53d' },
  { id: 'green', hex: '#3aa655' },
  { id: 'mint', hex: '#86e0b6' },
  { id: 'teal', hex: '#1fa8a0' },
  { id: 'turquoise', hex: '#2ec4c9' },
  { id: 'sky', hex: '#7cc6f2' },
  { id: 'blue', hex: '#2f6fd6' },
  { id: 'navy', hex: '#1e3a6e' },
  { id: 'purple', hex: '#8a4fd3' },
  { id: 'violet', hex: '#c77dff' },
  { id: 'pink', hex: '#f48fb1' },
  { id: 'magenta', hex: '#d63384' },
  { id: 'coral', hex: '#ff7f6a' },
  { id: 'peach', hex: '#ffc9a3' },
  { id: 'brown', hex: '#8b5a2b' },
  { id: 'tan', hex: '#d2a679' },
  { id: 'olive', hex: '#7a8b2e' },
  { id: 'gray', hex: '#8a94a6' },
  { id: 'black', hex: '#22252b' },
  { id: 'white', hex: '#ffffff' }
];

export function paletteName(ui, id) {
  return (ui && ui.palette && ui.palette[id]) || id;
}

export const WHITE_HEX = '#ffffff';
