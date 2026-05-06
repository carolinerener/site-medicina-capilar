/* =========================================================
   CONTADOR ANIMADO — credentials strip
========================================================= */
(function () {
  const counters = document.querySelectorAll('.cred-num[data-target]');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const duration = 1800; // ms
    const start    = performance.now();

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOut(progress);
      const value    = Math.floor(eased * target);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = prefix + target + suffix;
    }

    requestAnimationFrame(tick);
  }

  // Dispara apenas quando a strip entrar na viewport
  const stripObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      counters.forEach(animateCounter);
      stripObserver.disconnect(); // roda só uma vez
    });
  }, { threshold: 0.4 });

  const strip = document.querySelector('.credentials-strip');
  if (strip) stripObserver.observe(strip);
})();


/* =========================================================
   PARALLAX SUAVE — HERO
========================================================= */
(function () {
  const heroBg = document.querySelector('.hero__bg');
  if (!heroBg) return;

  // Desativa em mobile (performance + não faz sentido em touch)
  const mq = window.matchMedia('(min-width: 981px)');

  function onScroll() {
    if (!mq.matches) return;
    const scrollY = window.scrollY;
    // Move o fundo a 40% da velocidade do scroll — sensação de profundidade
    heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

