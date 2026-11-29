const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const running = new WeakMap();
// Native Web Animations API: no dependencies and no scroll interception.
export function setPanel(panel, open, animate = true) {
  const previous = running.get(panel);
  const start = panel.hidden ? 0 : panel.getBoundingClientRect().height;
  previous?.cancel();
  running.delete(panel);
  if (!animate || reduced.matches || !panel.animate) {
    panel.hidden = !open;
    return;
  }
  if (!open && panel.hidden) return;
  panel.hidden = false;
  const end = open ? panel.scrollHeight : 0;
  const animation = panel.animate([{height: `${start}px`, opacity: start ? 1 : 0}, {height: `${end}px`, opacity: open ? 1 : 0}], {duration: 200, easing: 'ease-out'});
  running.set(panel, animation);
  animation.onfinish = () => {
    if (running.get(panel) !== animation) return;
    panel.hidden = !open;
    running.delete(panel);
  };
}
export function initPrices() {
  const buttons = [...document.querySelectorAll('.price-toggle')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const opening = button.getAttribute('aria-expanded') !== 'true';
    buttons.forEach(el => {
      const open = el === button && opening;
      if (el.getAttribute('aria-expanded') === String(open)) return;
      el.setAttribute('aria-expanded', String(open));
      el.querySelector('.price-icon').textContent = open ? '−' : '+';
      setPanel(document.getElementById(el.getAttribute('aria-controls')), open);
    });
  }));
}
