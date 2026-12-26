// El mapa del mundo pintado según los artículos de cada país.
//   - Al señalar o tocar un país se lee su nombre y su número.
//   - Al tocarlo, el mapa se acerca a su región. También se acerca con los botones.
// Los tramos de color los usan la figura fija (graficos.mjs) y la animación.

export const TRAMOS = [1, 10, 50, 200, 1000];
export const tramo = (n) => TRAMOS.filter((t) => n >= t).length;

const SEGUNDOS = 0.7;
const miles = (n) => n.toLocaleString('en-US');

// Devuelve la función que pinta el año número `k` de la serie.
export function mapaVivo(figura, { desde, calma }) {
  const svg = figura.querySelector('.mundo'), letrero = figura.querySelector('[data-letrero]'), pista = letrero.textContent;
  const botones = [...figura.querySelectorAll('[data-vista]')], rotulos = [...svg.querySelectorAll('[data-rotulos]')], marca = svg.querySelector('.w-marca');
  const paises = [...svg.querySelectorAll('[data-pais]')].map((el) => ({ el, nombre: el.dataset.pais, punto: el.matches('.w-punto'), serie: el.dataset.serie?.split(' ').map(Number) ?? [] }));
  const deElemento = new Map(paises.map((p) => [p.el, p]));
  let anio = 0, marcado = null, vista = botones[0], cuadro = 0;

  const leer = () => {
    if (!marcado) { letrero.textContent = pista; return; }
    const n = marcado.serie[anio] ?? 0;
    letrero.textContent = `${marcado.nombre}: ${n ? (n === 1 ? 'un artículo' : `${miles(n)} artículos`) : 'ningún artículo'} en ${desde + anio}`;
  };
  const marcar = (p) => { if (p === marcado) return; marcado = p; marca.setAttribute('d', p?.el.getAttribute('d') ?? ''); marca.classList.toggle('w-punto', Boolean(p?.punto)); leer(); };

  // --- Acercarse ---------------------------------------------------------------------
  const caja = (b) => b.dataset.caja.split(' ').map(Number);
  const poner = (c) => { svg.setAttribute('viewBox', c.map((v) => v.toFixed(1)).join(' ')); svg.style.setProperty('--ancho', c[2].toFixed(1)); };
  const acercar = (b, deGolpe = calma) => {
    const a = svg.getAttribute('viewBox').split(' ').map(Number), c = caja(b);
    cancelAnimationFrame(cuadro);
    vista = b;
    botones.forEach((o) => o.setAttribute('aria-pressed', o === b));
    rotulos.forEach((g) => { g.toggleAttribute('hidden', g.dataset.rotulos !== b.dataset.vista); });
    if (deGolpe) { poner(c); return; }
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / 1000 / SEGUNDOS, 1), s = t * t * (3 - 2 * t);
      // El aumento cambia siempre al mismo ritmo, y el punto al que se acerca no se mueve de su sitio.
      const lado = (i) => { const l = a[i + 2] * (c[i + 2] / a[i + 2]) ** s; return [a[i] + (c[i] - a[i]) * (Math.abs(a[i + 2] - c[i + 2]) < 1 ? s : (a[i + 2] - l) / (a[i + 2] - c[i + 2])), l]; };
      const [x, w] = lado(0), [y, h] = lado(1);
      poner([x, y, w, h]);
      if (t < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
  };
  const region = new Map(botones.flatMap((b) => (b.dataset.paises ?? '').split(' ').filter(Boolean).map((c) => [c, b])));
  botones.forEach((b) => b.addEventListener('click', () => { marcar(null); acercar(b); }));

  // --- Señalar y tocar -----------------------------------------------------------------
  // Un país diminuto se escoge aunque se toque un poco al lado. En el mar, el país pequeño que esté ahí mismo.
  const medida = (p) => (p.medida ??= ((r) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2, lado: Math.max(r.width, r.height) }))(p.el.getBBox()));
  const cercano = (lista, x, y, radio) => {
    let mejor = null, cerca = radio;
    for (const p of lista) { const c = medida(p), d = Math.hypot(c.x - x, c.y - y); if (d < cerca) { cerca = d; mejor = p; } }
    return mejor;
  };
  const cual = (e) => {
    const m = svg.getScreenCTM(), { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()), dedo = e.pointerType !== 'mouse';
    return cercano(paises.filter((p) => p.punto && p.serie[anio]), x, y, (dedo ? 12 : 6) / m.a) ?? deElemento.get(e.target)
      ?? cercano(paises.filter((p) => medida(p).lado * m.a < 50), x, y, (dedo ? 24 : 12) / m.a);
  };
  svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') marcar(cual(e)); });
  svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') marcar(null); });
  svg.addEventListener('click', (e) => {
    const p = cual(e);
    marcar(p);
    if (p && vista === botones[0] && region.has(p.el.dataset.codigo)) acercar(region.get(p.el.dataset.codigo));
  });
  window.addEventListener('beforeprint', () => { marcar(null); acercar(botones[0], true); });

  return (k) => {
    if (k === anio && svg.dataset.listo) return;
    anio = k; svg.dataset.listo = 1;
    for (const p of paises) { p.el.style.setProperty('--c', `var(--tramo-${tramo(p.serie[k] ?? 0)})`); if (p.punto) p.el.toggleAttribute('hidden', !p.serie[k]); }
    if (marcado) leer();
  };
}
