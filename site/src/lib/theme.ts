// The switch between the light and the dark (sunset) theme. The choice is kept in this browser only.
// The first paint is handled by the small inline script in BaseLayout, so the page never flashes.
import { createGlobe, type Globe } from './globe';
import { isCalm, onMotionChange } from './motion';

type Theme = 'light' | 'dark';
const root = document.documentElement;
const switches = [...document.querySelectorAll<HTMLButtonElement>('.theme-switch')];
const current = (): Theme => (root.dataset.theme === 'dark' ? 'dark' : 'light');

function apply(theme: Theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#2a1a16' : '#ffffff');
  switches.forEach((s) => s.setAttribute('aria-checked', String(theme === 'dark')));
}

/** Fades every colour of the page together (see "theming" in global.css). */
let timer = 0;
function fadeTo(theme: Theme) {
  root.classList.add('theming');
  apply(theme);
  clearTimeout(timer);
  timer = window.setTimeout(() => root.classList.remove('theming'), 1300);
}

const big = document.querySelector<HTMLElement>('.hero .big');
let globe: Promise<Globe | null> | undefined;
const prepare = () => (globe ??= big ? createGlobe(big).catch(() => null) : Promise.resolve(null));
const inView = () => { const r = big?.getBoundingClientRect(); return !!r && r.bottom > 0 && r.top < innerHeight; };

async function toggle() {
  // The globe is ready long before this on a mouse; a slow phone waits a moment at most.
  const g = inView() && !isCalm() ? await Promise.race([prepare(), new Promise<null>((r) => setTimeout(r, 400, null))]) : null;
  const next: Theme = current() === 'dark' ? 'light' : 'dark';
  g?.spin(current() === 'dark');
  fadeTo(next);
  try { localStorage.setItem('theme', next); } catch { /* private mode: it lasts for this page */ }
}

for (const s of switches) {
  for (const e of ['pointerenter', 'focus']) s.addEventListener(e, () => { if (!isCalm()) prepare(); });
  s.addEventListener('click', toggle);
}
onMotionChange((calm) => { if (calm) { globe?.then((g) => g?.stop()); root.classList.remove('theming'); } });
// Another tab, or a page brought back with the Back button, may hold an older choice.
const sync = () => { try { apply(localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'); } catch { /* keep it */ } };
addEventListener('storage', (e) => { if (e.key === 'theme') sync(); });
addEventListener('pageshow', (e) => { if (e.persisted) sync(); });
apply(current());
