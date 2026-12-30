// Base común de las animaciones: un lienzo transparente encima de una figura que ya se ve sin él.
//   - Solo dibuja mientras la figura está en pantalla y la pestaña a la vista.
//   - Quien pidió menos movimiento en su sistema ve la figura fija (.fijo) hasta que la pone en marcha
//     con el botón o la usa.
//   - El botón [data-pausa] de la figura detiene y reanuda.

const calma = typeof window === 'undefined' ? { matches: true } : window.matchMedia('(prefers-reduced-motion: reduce)');

// `marco`: elemento que contiene la figura fija. `base`: ancho de la figura en sus propias unidades.
// `dibujar(ctx, dt)`: recibe los segundos transcurridos y devuelve true si aún queda algo por mover.
// `alMedir(escala)`: se llama al empezar y cada vez que cambia el tamaño.
export function lienzo(marco, { base, dibujar, alMedir, alPausar, boton }) {
  const tela = document.createElement('canvas');
  tela.setAttribute('aria-hidden', 'true');
  marco.append(tela);
  const ctx = tela.getContext('2d');
  let enPantalla = false, pausada = calma.matches, dormida = pausada, cuadro = 0, antes = 0, ancho = 0;

  const pintar = (dt) => {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, tela.width, tela.height);
    ctx.restore();
    return dormida ? false : dibujar(ctx, dt);
  };
  const paso = (ahora) => {
    cuadro = 0;
    const dt = antes ? Math.min((ahora - antes) / 1000, 0.05) : 0;
    antes = ahora;
    if (pintar(dt) || !pausada) seguir(); else antes = 0;
  };
  const seguir = () => {
    if (!cuadro && enPantalla && !document.hidden) cuadro = requestAnimationFrame(paso);
  };
  const despertar = () => { if (dormida) { dormida = false; marco.classList.remove('quieta'); } };
  const parar = () => { cancelAnimationFrame(cuadro); cuadro = 0; antes = 0; };

  const medir = () => {
    const caja = marco.getBoundingClientRect();
    if (!caja.width || Math.abs(caja.width - ancho) < 0.5) return;
    ancho = caja.width;
    const nitidez = Math.min(window.devicePixelRatio || 1, 2);
    tela.width = Math.round(caja.width * nitidez);
    tela.height = Math.round(caja.height * nitidez);
    const escala = caja.width / base;
    ctx.setTransform(nitidez * escala, 0, 0, nitidez * escala, 0, 0);
    alMedir?.(escala);
    pintar(0);
  };

  const pausar = (si) => {
    pausada = si;
    if (!si) despertar();
    marco.classList.toggle('en-pausa', si);
    if (boton) boton.textContent = si ? boton.dataset.seguir : boton.dataset.pausa;
    alPausar?.(si);
    seguir();
  };

  marco.classList.add('con-lienzo');
  marco.classList.toggle('quieta', dormida);
  new ResizeObserver(medir).observe(marco);
  new IntersectionObserver(([e]) => {
    enPantalla = e.isIntersecting;
    if (enPantalla) { medir(); seguir(); } else parar();
  }, { threshold: 0.15 }).observe(marco);
  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : seguir()));
  if (boton) {
    boton.hidden = false;
    boton.addEventListener('click', () => pausar(!pausada));
  }
  medir();
  pausar(pausada);
  return { seguir: () => { despertar(); seguir(); }, pausar };
}

// Aceleración y frenado suaves para valores entre 0 y 1.
export const suave = (s) => (s <= 0 ? 0 : s >= 1 ? 1 : s * s * (3 - 2 * s));

// Un guion: actos de cierta duración, en segundos, que se repiten en orden. Cada uno recibe su avance, de 0 a 1.
// Un acto que dura cero ocurre una vez y sigue de largo.
export function guion(actos) {
  let k = 0, t = 0;
  return (dt) => {
    for (t += dt; t >= actos[k][0]; k = (k + 1) % actos.length) { t -= actos[k][0]; actos[k][1]?.(1); }
    actos[k][1]?.(t / actos[k][0]);
  };
}
