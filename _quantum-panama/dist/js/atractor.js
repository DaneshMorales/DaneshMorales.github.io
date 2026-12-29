import { simulacion, trazar } from './lorenz.js';

const figura = document.querySelector('.atractor');
const lienzo = figura.querySelector('canvas');
const ctx = lienzo.getContext('2d');
const pausa = figura.querySelector('[data-pausa]');
const info = figura.querySelector('[data-info]');
const dialogo = figura.querySelector('dialog');
const reducir = matchMedia('(prefers-reduced-motion: reduce)');
const sistema = simulacion();
let tiempo = 0, ultima = 0, pendiente;
let pausada = reducir.matches, visible = true;

function dibujar() {
  ctx.clearRect(-300, -180, 600, 360);
  const [x, y] = trazar(sistema, tiempo,
    (color, grosor) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = grosor;
    },
    (u, v) => ctx.lineTo(u, v),
    () => ctx.stroke()
  );
  ctx.beginPath();
  ctx.arc(x, y, 6.5, 0, Math.PI * 2);
  ctx.fillStyle = '#d13538';
  ctx.fill();
  ctx.lineWidth = 2.25;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
}

function animar(ahora) {
  if (ahora - ultima >= 1000 / 60 - 1) {
    const dt = ultima ? Math.min(100, ahora - ultima) / 1000 : 0;
    tiempo += dt;
    sistema.avanzar(dt);
    ultima = ahora;
    dibujar();
  }
  pendiente = requestAnimationFrame(animar);
}

function actualizar() {
  cancelAnimationFrame(pendiente);
  ultima = 0;
  pausa.title = pausada ? 'Reproducir animación' : 'Pausar animación';
  pausa.setAttribute('aria-label', pausa.title);
  pausa.classList.toggle('pausada', pausada);
  if (ctx && !pausada && visible && !document.hidden && !dialogo.open) pendiente = requestAnimationFrame(animar);
}

info.disabled = false;
info.addEventListener('click', () => { dialogo.showModal(); actualizar(); });
dialogo.addEventListener('close', actualizar);
dialogo.addEventListener('click', ev => {
  if (ev.target !== dialogo) return;
  const r = dialogo.getBoundingClientRect();
  if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) dialogo.close();
});

if (ctx) {
  ctx.setTransform(2, 0, 0, 2, 600, 360);
  ctx.lineJoin = 'round';
  dibujar();
  lienzo.setAttribute('aria-label', figura.querySelector('img').alt);
  figura.querySelector('img').hidden = true;
  pausa.hidden = lienzo.hidden = false;
  pausa.addEventListener('click', () => { pausada = !pausada; actualizar(); });
  reducir.addEventListener('change', () => { pausada = reducir.matches; actualizar(); });
  document.addEventListener('visibilitychange', actualizar);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; actualizar(); }).observe(figura);
  actualizar();
}
