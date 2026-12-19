// Hash router. Routes are plain names with an optional item id: #coloring/3.
// No personal data or language code ever goes into the URL.
export const ROUTES = ['home', 'coloring', 'puzzles', 'stories', 'feelings', 'certificates', 'family', 'school', 'pack', 'settings', 'about'];

const ID_RE = /^[a-z0-9-]{1,24}$/i;

export function parseHash(hash) {
  const raw = String(hash || '').replace(/^#\/?/, '');
  const parts = raw.split('/');
  const route = ROUTES.includes(parts[0]) ? parts[0] : 'home';
  const id = parts[1] && ID_RE.test(parts[1]) ? parts[1] : null;
  return { route, id };
}

export function routeHash(route, id) {
  const safeRoute = ROUTES.includes(route) ? route : 'home';
  const safeId = id && ID_RE.test(String(id)) ? '/' + id : '';
  return '#' + safeRoute + safeId;
}

export function createRouter({ onChange }) {
  const handle = () => onChange(parseHash(globalThis.location.hash));
  let started = false;
  return {
    start() {
      if (started) return;
      started = true;
      globalThis.window.addEventListener('hashchange', handle);
      handle();
    },
    navigate(route, id) {
      const target = routeHash(route, id);
      if (globalThis.location.hash === target) handle();
      else globalThis.location.hash = target;
    }
  };
}
