// Contagem regressiva (reinicia em 15:00 quando termina)
const TOTAL = 15 * 60;
let left = TOTAL;
try {
  const saved = Number(sessionStorage.getItem('natal-left'));
  if (saved > 0 && saved <= TOTAL) left = saved;
} catch {}
const timers = document.querySelectorAll('[data-timer]');
const fmt = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
const tick = () => {
  timers.forEach((t) => (t.textContent = fmt(left)));
  try { sessionStorage.setItem('natal-left', String(left)); } catch {}
  left = left > 0 ? left - 1 : TOTAL;
};
tick();
setInterval(tick, 1000);

// Carrossel do hero
const car = document.getElementById('carousel');
const track = car.querySelector('.carousel__track');
const dotsEl = car.querySelector('.carousel__dots');
const slides = [...track.children];
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', (document.documentElement.lang === 'es' ? 'Diapositiva ' : 'Slide ') + (i + 1));
  b.addEventListener('click', () => go(i, true));
  dotsEl.appendChild(b);
});
const dots = [...dotsEl.children];
let idx = 0;
const mark = () => dots.forEach((d, i) => d.classList.toggle('on', i === idx));
let lock = 0;
function go(i, user) {
  lock = Date.now() + 800;
  const wrap = i >= slides.length || i < 0;
  idx = (i + slides.length) % slides.length;
  track.scrollTo({ left: idx * track.clientWidth, behavior: wrap ? 'auto' : 'smooth' });
  mark();
  if (user) restart();
}
track.addEventListener('scroll', () => {
  if (Date.now() < lock) return;
  const w = slides[0].offsetWidth;
  const i = Math.round(track.scrollLeft / w);
  if (i !== idx) { idx = i; mark(); }
}, { passive: true });
let auto;
const restart = () => { clearInterval(auto); auto = setInterval(() => go(idx + 1), 2500); };
mark();
restart();
track.addEventListener('pointerdown', () => clearInterval(auto));
track.addEventListener('pointerup', restart);


// CTA fixo (mobile): aparece depois do hero e some quando a oferta está na tela
const sticky = document.getElementById('stickyCta');
if (sticky && 'IntersectionObserver' in window) {
  const state = { hero: true, offer: false, final: false };
  const upd = () => sticky.classList.toggle('show', !state.hero && !state.offer && !state.final);
  [['.hero', 'hero'], ['#oferta', 'offer'], ['.final', 'final']].forEach(([sel, key]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    new IntersectionObserver(([e]) => { state[key] = e.isIntersecting; upd(); }, { threshold: key === 'hero' ? 0.15 : 0.05 }).observe(el);
  });
}
