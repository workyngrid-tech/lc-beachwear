/* Carrossel ESSÊNCIA LC — fotos reais com controles e miniaturas. */
(() => {
  'use strict';
  const carousel = document.getElementById('editorialCarousel');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('[data-editorial-slide]')];
  const thumbs = [...carousel.querySelectorAll('[data-editorial-thumb]')];
  const counter = document.getElementById('editorialCounter');
  const next = document.getElementById('editorialNext');
  const prev = document.getElementById('editorialPrev');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer = null;
  const choose = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-current', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    thumbs.forEach((thumb, i) => {
      const active = i === current;
      thumb.classList.toggle('is-current', active);
      thumb.setAttribute('aria-current', String(active));
    });
    counter.textContent = `${String(current + 1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  };
  const stop = () => { if (timer !== null) { window.clearInterval(timer); timer = null; } };
  const start = () => { if (!reduceMotion && !timer && !document.hidden) timer = window.setInterval(() => choose(current + 1), 6500); };
  const navigate = (index) => { choose(index); stop(); start(); };
  next.addEventListener('click', () => navigate(current + 1));
  prev.addEventListener('click', () => navigate(current - 1));
  thumbs.forEach((button, i) => button.addEventListener('click', () => navigate(i)));
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); navigate(current + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(current - 1); }
  });
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', (event) => { if (!carousel.contains(event.relatedTarget)) start(); });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  choose(0);
  start();
})();
