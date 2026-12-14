(() => {
  'use strict';
  const raiz = document.documentElement;
  raiz.classList.add('js');

  const boton = document.querySelector('.menu');
  const menu = document.getElementById('nav');
  if (boton && menu) {
    const movil = window.matchMedia('(max-width: 980px)');
    const poner = (abierto) => {
      boton.setAttribute('aria-expanded', String(abierto));
      menu.classList.toggle('abierto', abierto);
    };
    const ajustar = () => { boton.hidden = !movil.matches; poner(false); };
    boton.addEventListener('click', () => poner(boton.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') { poner(false); boton.focus(); }
    });
    movil.addEventListener('change', ajustar);
    ajustar();
  }

  const piezas = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) {
    piezas.forEach((el) => el.classList.add('visto'));
    return;
  }
  const ver = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      ver.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  piezas.forEach((el) => ver.observe(el));
})();

for (const el of document.querySelectorAll('[data-hasta],[data-despues]')) {
  const fin = el.dataset.hasta || el.dataset.despues;
  el.hidden = (Date.now() >= Date.parse(fin)) === Boolean(el.dataset.hasta);
}
