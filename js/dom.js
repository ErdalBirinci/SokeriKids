// Safe DOM helpers. All elements are built with createElement / createElementNS and textContent.
export function appendChildren(parent, children) {
  if (children === null || children === undefined || children === false) return parent;
  if (Array.isArray(children)) {
    for (const child of children) appendChildren(parent, child);
    return parent;
  }
  if (typeof children === 'string' || typeof children === 'number') {
    parent.appendChild(document.createTextNode(String(children)));
    return parent;
  }
  parent.appendChild(children);
  return parent;
}

// h(tag, attrs, children)
// attrs: "class", "text", "value", "checked", "disabled", "dataset" ({camelCase: value}),
// "onClick"/"onChange"/... (event listeners), or any plain attribute name.
export function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'text') { el.textContent = String(value); continue; }
    if (key === 'class') { el.setAttribute('class', String(value)); continue; }
    if (key === 'style') throw new Error('Unsupported attribute: ' + key);
    if (key === 'dataset') {
      for (const [dk, dv] of Object.entries(value)) el.setAttribute('data-' + dk.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()), String(dv));
      continue;
    }
    if (key.startsWith('on') && key.length > 2 && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
      continue;
    }
    if (key === 'value') { el.value = String(value); el.setAttribute('value', String(value)); continue; }
    if (key === 'checked') { el.checked = true; el.setAttribute('checked', ''); continue; }
    if (key === 'disabled') { el.disabled = true; continue; }
    if (key === 'selected') { el.selected = true; el.setAttribute('selected', ''); continue; }
    if (value === true) el.setAttribute(key, '');
    else el.setAttribute(key, String(value));
  }
  return appendChildren(el, children);
}

export function clear(node) {
  node.replaceChildren();
  return node;
}

export function setChildren(node, children) {
  node.replaceChildren();
  return appendChildren(node, children);
}
