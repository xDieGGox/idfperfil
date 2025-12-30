// public/parallax-hero.js (versión robusta con getBoundingClientRect)
(() => {
  const container = document.querySelector('[data-parallax-hero]');
  const img = container?.querySelector('[data-parallax-img]');
  if (!container || !img) return;

  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
  const factor = clamp(parseFloat(img.dataset.factor || '0.25'), 0.1, 0.5);

  let ticking = false;

  function update() {
    // rect.top: distancia desde el top del viewport al top del hero (negativo si ya scrolleaste)
    const rect = container.getBoundingClientRect();
    // Progreso de scroll mientras el hero está a la vista
    // Cuando el top del hero sube, rect.top ↓ (negativo), por eso usamos -rect.top
    const progress = clamp(-rect.top, 0, rect.height);
    const y = progress * factor; // mueve menos que el contenido => parallax

    img.style.transform = `translate3d(0, ${y}px, 0) scale(1.1)`;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }

  // Corre en scroll y resize
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Primer render
  update();
})();
