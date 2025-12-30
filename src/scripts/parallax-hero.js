/**
 * Parallax para el hero
 * Busca: [data-parallax-hero] > [data-parallax-img]
 * Lee el factor desde data-factor (0.1 - 0.5 recomendado)
 */
(() => {
  /** @type {HTMLElement|null} */
  const container = document.querySelector('[data-parallax-hero]');
  /** @type {HTMLImageElement|null} */
  const img = container?.querySelector('[data-parallax-img]') || null;

  if (!container || !img) return;

  let ticking = false;
  const factor = clamp(+img.dataset.factor || 0.25, 0.1, 0.5);

  function clamp(n, min, max) {
    return Math.min(Math.max(n, min), max);
  }

  /** @param {Element} el */
  function inView(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }

  function onScroll() {
    if (!inView(container)) return;
    const rect = container.getBoundingClientRect();
    const progress = rect.top <= 0
      ? Math.min(Math.abs(rect.top) / (rect.height || 1), 1)
      : 0;

    const y = progress * window.innerHeight * factor;
    img.style.transform = `translate3d(0, ${y}px, 0) scale(1.1)`;
  }

  function rafScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScroll();
      ticking = false;
    });
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        window.addEventListener('scroll', rafScroll, { passive: true });
        onScroll();
      } else {
        window.removeEventListener('scroll', rafScroll);
      }
    });
  }, { threshold: [0, 0.01, 1] });

  io.observe(container);
  // primer render
  onScroll();
})();
