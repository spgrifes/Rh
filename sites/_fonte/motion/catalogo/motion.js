/* Movimento do Catálogo: GSAP (entrada, rolagem e contador). Leve e opcional. */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function load(src) {
    return new Promise(function (ok, fail) {
      var s = document.createElement('script');
      s.src = src; s.async = true; s.onload = ok; s.onerror = fail;
      document.head.appendChild(s);
    });
  }
  function start() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    gsap.registerPlugin(ST);

    var bar = document.createElement('div');
    bar.className = 'prog';
    document.body.appendChild(bar);
    gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    gsap.from('.cover .w > *, .cover > *', { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.1, clearProps: 'all' });

    var big = document.querySelector('.big');
    if (big) {
      var alvo = parseInt(big.textContent, 10), o = { v: 0 };
      if (alvo > 0) gsap.to(o, { v: alvo, duration: 1.4, ease: 'power2.out', delay: 0.4, onUpdate: function () { big.textContent = Math.round(o.v); }, onComplete: function () { big.textContent = alvo; } });
    }

    gsap.set('.cat', { opacity: 1 });
    ST.batch('.cat', {
      start: 'top 92%', once: true,
      onEnter: function (els) { gsap.from(els, { y: 36, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'all' }); }
    });
  }
  load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js')
    .then(function () { return load('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js'); })
    .then(start).catch(function () {});
})();
