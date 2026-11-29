// ÉLORA V11 — выразительные редакционные появления без перехвата прокрутки.
// Web Animations API + IntersectionObserver. Ни GSAP, ни Lenis не нужны.
export function initAnimations() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const running = new Map();
  const seen = new WeakSet();
  const plan = new Map();

  function play(el, kind = 'rise', delay = 0) {
    if (!el || reduced.matches || seen.has(el) || !el.getClientRects().length) return;
    seen.add(el);
    let frames, duration;
    switch (kind) {
      case 'heading':
        frames = [
          {opacity: 0, transform: 'translateY(44px)', clipPath: 'inset(0 0 100% 0)'},
          {opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)'}
        ];
        duration = 1050;
        break;
      case 'photo':
        frames = [
          {opacity: .15, clipPath: 'inset(100% 0 0 0)'},
          {opacity: 1, clipPath: 'inset(0 0 0 0)'}
        ];
        duration = 1150;
        break;
      case 'detail':
        frames = [{opacity: 0, transform: 'translateY(22px) scale(.88)'},
                  {opacity: 1, transform: 'translateY(0) scale(1)'}];
        duration = 850;
        break;
      case 'label':
        frames = [{opacity: 0, transform: 'translateY(12px)'},
                  {opacity: 1, transform: 'translateY(0)'}];
        duration = 650;
        break;
      default:
        frames = [{opacity: 0, transform: 'translateY(34px)'},
                  {opacity: 1, transform: 'translateY(0)'}];
        duration = 850;
    }
    // No permanent inline styles or hidden content: the animation releases
    // all properties at its end. Backwards fill only covers the short delay.
    const animation = el.animate(frames, {duration, delay, easing: ease, fill: 'backwards'});
    running.set(el, animation);
    const cleanup = () => { if (running.get(el) === animation) running.delete(el); };
    animation.onfinish = cleanup;
    animation.oncancel = cleanup;
  }

  function add(trigger, targets) {
    if (trigger) plan.set(trigger, targets.filter(t => t.el));
  }
  function one(selector, kind = 'rise', delay = 0) {
    document.querySelectorAll(selector).forEach(el => add(el, [{el, kind, delay}]));
  }
  function stagger(selector, kind = 'rise', step = 85) {
    document.querySelectorAll(selector).forEach((el, i) => add(el, [{el, kind, delay: (i % 3) * step}]));
  }

  // The first screen is an editorial composition, not a single fading block.
  one('.hero-label', 'label');
  one('.hero-copy .overline', 'label', 60);
  one('.hero-copy h1', 'heading', 130);
  one('.hero-description', 'rise', 240);
  one('.hero-actions', 'rise', 300);
  one('.hero-portrait', 'photo', 90);
  one('.hero-detail', 'detail', 330);
  one('.hero-visual .image-note', 'label', 180);
  one('.hero-foot', 'label');

  // Trigger individual elements on arrival, rather than animating an entire
  // tall section at once. This also works on a narrow phone screen.
  one('main section:not(.hero) .section-label', 'label');
  one('.about-grid h2, .services-left h2, .gallery-heading h2, .prices-copy h2', 'heading');
  one('.about-description, .service-intro, .prices-copy > p', 'rise', 85);
  one('.about-photo', 'photo', 100);
  stagger('.values > div', 'rise', 100);
  document.querySelectorAll('.service-item').forEach((row, i) => {
    add(row, [...row.children].map(el => ({el, kind: 'rise', delay: (i % 3) * 85})));
  });
  one('.service-prices-link', 'label');
  // Never animate the sticky wrapper itself, nor the image whose opacity is
  // controlled by service selection. Reveal its separate frame and text.
  one('.service-preview .preview-photo', 'photo');
  one('.service-preview .preview-info', 'rise', 90);

  one('.manifesto-center h2', 'rise');
  one('.manifesto-center .portal', 'photo', 150);
  stagger('.manifesto-meta > *', 'rise', 90);
  one('.gallery-filters', 'rise', 100);
  document.querySelectorAll('.gallery-card').forEach((card, i) => {
    add(card, [
      {el: card.querySelector('.gallery-image'), kind: 'photo', delay: (i % 3) * 95},
      {el: card.querySelector('.gallery-caption'), kind: 'label', delay: 160 + (i % 3) * 95}
    ]);
  });
  document.querySelectorAll('.price-toggle').forEach((row, i) => {
    add(row, [...row.children].map(el => ({el, kind: 'rise', delay: (i % 3) * 85})));
  });
  one('.footer-main', 'rise');
  one('.footer-meta', 'label');

  // Observe the actual elements. A shallow threshold remains reachable for
  // large headings and images on short screens. Each reveal runs once.
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio <= 0 || reduced.matches) continue;
      observer.unobserve(entry.target);
      for (const target of plan.get(entry.target) || []) play(target.el, target.kind, target.delay);
      plan.delete(entry.target);
    }
  }, {threshold: [0, .01], rootMargin: '0px 0px -5% 0px'});
  plan.forEach((_, trigger) => observer.observe(trigger));

  // Keyboard navigation must not wait for an animation to finish.
  document.addEventListener('focusin', event => {
    for (const [el, animation] of running) {
      if (el.contains(event.target) || event.target.contains(el)) animation.cancel();
    }
    for (const [trigger, targets] of plan) {
      if (trigger.contains(event.target) || event.target.contains(trigger)) {
        observer.unobserve(trigger);
        targets.forEach(({el}) => seen.add(el));
        plan.delete(trigger);
      }
    }
  });

  // Respect a system setting changed while the page is open.
  reduced.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    plan.clear();
    running.forEach(animation => animation.cancel());
    running.clear();
  });
}
