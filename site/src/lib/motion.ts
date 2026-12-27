// Animations on or off. On by default; the choice is kept in this browser only.
// CSS reads html[data-motion='off'] (end of global.css), scripts ask isCalm().
// Nothing here may touch the browser on import: the photo reel is also rendered at build time.

/** True when nothing should move: the visitor's device asks for it, or they used the button. */
export const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || isOff();
const isOff = () => document.documentElement.dataset.motion === 'off';

/** Calls back whenever the button is used. Returns a function that stops listening. */
export function onMotionChange(run: (calm: boolean) => void) {
  const f = () => run(isCalm());
  addEventListener('motionchange', f);
  return () => removeEventListener('motionchange', f);
}

function apply(off: boolean) {
  if (off) document.documentElement.dataset.motion = 'off'; else delete document.documentElement.dataset.motion;
  document.querySelectorAll<HTMLElement>('.motion-switch').forEach((b) => b.setAttribute('aria-label', (off ? b.dataset.off : b.dataset.on)!));
  dispatchEvent(new Event('motionchange'));
}

export function startMotionSwitch() {
  document.querySelectorAll<HTMLButtonElement>('.motion-switch').forEach((b) => {
    b.addEventListener('click', () => {
      const off = !isOff();
      apply(off);
      try { localStorage.setItem('motion', off ? 'off' : 'on'); } catch { /* private mode: it lasts for this page */ }
    });
    // Escape puts the tooltip away without moving the pointer.
    b.addEventListener('keydown', (e) => { if (e.key === 'Escape') b.dataset.quiet = ''; });
    for (const e of ['pointerleave', 'blur']) b.addEventListener(e, () => delete b.dataset.quiet);
  });
  const sync = () => { try { apply(localStorage.getItem('motion') === 'off'); } catch { /* keep it */ } };
  addEventListener('storage', (e) => { if (e.key === 'motion') sync(); });
  addEventListener('pageshow', (e) => { if (e.persisted) sync(); });
  apply(isOff());
}
