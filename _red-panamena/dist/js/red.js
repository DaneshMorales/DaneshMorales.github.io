// El mapa de las metas: al llegar a la vista recorre 2027, 2030 y 2036 una sola vez.
// Después, cada año es un botón. Sin JavaScript se ve la última etapa completa.

const calma = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('[data-animacion="red"]').forEach((figura) => {
  const mapa = figura.querySelector('svg');
  const etapas = [...figura.querySelectorAll('[data-etapa-boton]')];
  let relojes = [];

  const mostrar = (n) => {
    figura.dataset.etapa = n;
    etapas.forEach((e, i) => {
      e.setAttribute('aria-pressed', String(i + 1 === n));
      e.closest('li').classList.toggle('es-actual', i + 1 === n);
    });
    viajar(n === 3);
  };
  const recorrer = () => {
    relojes.forEach(clearTimeout);
    relojes = [1, 2, 3].map((n, i) => setTimeout(() => mostrar(n), i * 1900));
  };

  // Viajeros: puntos que salen del país por las líneas de afuera y regresan por ellas.
  const caminos = calma.matches ? [] : [...mapa.querySelectorAll('.r-afuera')];
  const viajeros = caminos.flatMap((c) => [0, 0.5].map((desfase) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    p.setAttribute('r', 6);
    p.setAttribute('class', 'r-viajero');
    mapa.append(p);
    return { p, c, largo: c.getTotalLength(), desfase };
  }));
  let cuadro = 0, visible = false, activos = false, t = 0, antes = 0;
  const paso = (ahora) => {
    cuadro = 0;
    t += antes ? Math.min((ahora - antes) / 1000, 0.05) : 0;
    antes = ahora;
    for (const v of viajeros) {
      const f = (t / 7 + v.desfase) % 1, ida = f < 0.5 ? f * 2 : 2 - f * 2;
      const q = v.c.getPointAtLength(v.largo * ida);
      v.p.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
    }
    seguir();
  };
  const seguir = () => {
    if (activos && visible && !document.hidden && !calma.matches) { if (!cuadro) cuadro = requestAnimationFrame(paso); } else { cancelAnimationFrame(cuadro); cuadro = 0; antes = 0; }
  };
  const viajar = (si) => { activos = si; seguir(); };
  document.addEventListener('visibilitychange', seguir);

  etapas.forEach((e, i) => {
    e.disabled = false;
    e.addEventListener('click', () => { relojes.forEach(clearTimeout); mostrar(i + 1); });
  });

  let empezo = calma.matches;
  figura.classList.add('con-etapas');
  if (empezo) mostrar(3); else figura.dataset.etapa = 0;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !empezo) { empezo = true; recorrer(); }
    seguir();
  }, { threshold: 0.35 }).observe(mapa);
});
