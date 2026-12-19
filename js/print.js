// Print engine. Pages are built into the hidden #print-root, then window.print() is called after a user click.
// The print stylesheet link (#print-paper) is switched between A4 and Letter; no style elements are injected.
export const PAPER_A4 = 'a4';
export const PAPER_LETTER = 'letter';

export function paperHref(paper) {
  return paper === PAPER_LETTER ? './css/print-letter.css' : './css/print-a4.css';
}

export function normalizePaper(paper) {
  return paper === PAPER_LETTER ? PAPER_LETTER : PAPER_A4;
}

export function applyPaper(doc, paper) {
  const p = normalizePaper(paper);
  const link = doc.getElementById('print-paper');
  if (link) link.setAttribute('href', paperHref(p));
  if (doc.body) doc.body.setAttribute('data-paper', p);
  return p;
}

export function printPages(pages) {
  if (!Array.isArray(pages) || pages.length === 0) return false;
  const doc = globalThis.document;
  const win = globalThis.window;
  const root = doc.getElementById('print-root');
  if (!root) return false;
  root.replaceChildren();
  for (const page of pages) {
    if (!page) continue;
    page.classList.add('print-page');
    root.appendChild(page);
  }
  doc.body.classList.add('printing');
  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    doc.body.classList.remove('printing');
    root.replaceChildren();
    win.removeEventListener('afterprint', cleanup);
  };
  win.addEventListener('afterprint', cleanup);
  win.print();
  return true;
}

// Whether the print dialog is currently prepared (used by views to reset buttons).
export function isPrinting(doc) {
  return !!(doc && doc.body && doc.body.classList.contains('printing'));
}
