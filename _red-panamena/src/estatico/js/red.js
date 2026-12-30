// El mapa de la red. Al llegar a la vista se dibujan primero las líneas que unen las provincias y después las que
// salen del país. Luego unos puntos van y vienen por ellas. El botón los detiene. Sin JavaScript, o si el sistema
// pide menos movimiento, se ve el mapa completo y quieto.

const calma = window.matchMedia('(prefers-reduced-motion: reduce)');
const MUESTRAS = 48, VUELTA = 7; // puntos en que se mide cada línea; segundos de ida y vuelta

document.querySelectorAll('[data-animacion="red"]').forEach((figura) => {
  const mapa = figura.querySelector('svg'), boton = figura.querySelector('[data-pausa]');
  let pausada = calma.matches, visible = false, llego = pausada, cuadro = 0, t = 0, antes = 0;

  const viajeros = [...mapa.querySelectorAll('.r-linea, .r-afuera')].flatMap((linea, i) => {
    const largo = linea.getTotalLength(), afuera = linea.matches('.r-afuera');
    const lugares = Array.from({ length: MUESTRAS + 1 }, (_, n) => linea.getPointAtLength((largo * n) / MUESTRAS));
    return (afuera ? [0, 0.5] : [0]).map((desfase) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      p.setAttribute('r', 6);
      p.setAttribute('class', 'r-viajero');
      mapa.append(p);
      return { p, lugares, desfase: desfase + i * 0.37 };
    });
  });
  const poner = () => {
    for (const { p, lugares, desfase } of viajeros) {
      const f = (t / VUELTA + desfase) % 1, x = (f < 0.5 ? f * 2 : 2 - f * 2) * MUESTRAS, k = Math.min(Math.floor(x), MUESTRAS - 1);
      const a = lugares[k], b = lugares[k + 1];
      p.setAttribute('transform', `translate(${(a.x + (b.x - a.x) * (x - k)).toFixed(1)} ${(a.y + (b.y - a.y) * (x - k)).toFixed(1)})`);
    }
  };
  const paso = (ahora) => {
    t += antes ? Math.min((ahora - antes) / 1000, 0.05) : 0;
    antes = ahora;
    poner();
    cuadro = requestAnimationFrame(paso);
  };
  const seguir = () => {
    cancelAnimationFrame(cuadro);
    antes = 0;
    if (!pausada && visible && llego && !document.hidden) cuadro = requestAnimationFrame(paso);
  };
  const pausar = (si) => {
    pausada = si;
    boton.textContent = si ? boton.dataset.seguir : boton.dataset.pausa;
    if (!si && calma.matches) figura.classList.add('viajan');
    seguir();
  };

  poner();
  boton.hidden = false;
  boton.addEventListener('click', () => pausar(!pausada));
  document.addEventListener('visibilitychange', seguir);
  if (!llego) figura.classList.add('por-dibujar');
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !llego) { llego = true; figura.classList.replace('por-dibujar', 'dibujada'); }
    seguir();
  }, { threshold: 0.35 }).observe(mapa);
  pausar(pausada);
});
