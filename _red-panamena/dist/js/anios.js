// Gráficas que avanzan año por año: quién publica sobre cuántica y cuánto dinero reciben las empresas.
//   - Al llegar a la vista, las columnas crecen una tras otra y los círculos del mapa cambian con ellas.
//   - Después se escoge un año con el control o pasando por encima de una columna.
//   - En el mapa, al señalar o tocar un círculo se lee de qué país es.
// Los números escritos son siempre los de un año completo; lo que pasa de uno a otro poco a poco es el tamaño.
// Quien pidió menos movimiento ve el último año y puede cambiarlo a mano.

import { radio } from './mundo.js?v=fd926616c3';

const SEGUNDOS_POR_ANIO = 0.3;
const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const miles = (n) => n.toLocaleString('en-US');

document.querySelectorAll('[data-animacion="anios"]').forEach((figura) => {
  const caja = figura.querySelector('.columnas'), columnas = [...caja.querySelectorAll('[data-n]')];
  const valores = columnas.map((c) => Number(c.dataset.n)), fin = valores.length - 1;
  const desde = Number(figura.dataset.desde), paises = figura.dataset.paises?.split(' ');
  const mapa = figura.querySelector('.mundo');
  const circulos = [...figura.querySelectorAll('[data-serie]')].map((c) => ({ c, serie: c.dataset.serie.split(' ').map(Number) }));
  const anio = figura.querySelector('[data-anio]'), lectura = figura.querySelector('[data-lectura]');
  const control = figura.querySelector('input'), boton = figura.querySelector('[data-pausa]');

  const frase = (k) => `${miles(valores[k])} ${figura.dataset.unidad}${paises ? `, de ${paises[k]} países y territorios` : ''}`;

  // `t`: posición en la serie. Entre k - 1 y k crece la columna k. `alcance`: hasta dónde se ven columnas.
  let actual = fin;
  const mostrar = (t, alcance = fin) => {
    const k = Math.min(Math.max(Math.ceil(t), 0), fin), f = Math.min(Math.max(t - k + 1, 0), 1);
    columnas.forEach((c, i) => {
      c.style.setProperty('--f', i > alcance ? 0 : i === alcance && alcance === k ? f.toFixed(3) : 1);
      c.classList.toggle('es-despues', i > k);
      c.classList.toggle('es-falta', i > alcance);
    });
    for (const { c, serie } of circulos) c.setAttribute('r', radio((serie[k - 1] ?? 0) * (1 - f) + serie[k] * f).toFixed(1));
    if (k !== actual || anio.textContent === '') { anio.textContent = desde + k; lectura.textContent = frase(k); }
    actual = k;
    if (control) { control.value = desde + k; control.setAttribute('aria-valuetext', `${desde + k}: ${frase(k)}`); }
  };

  // --- Reproducción -----------------------------------------------------------------
  let t = fin, cuadro = 0, antes = 0, corre = false, tocada = false, vista = false;
  const rotular = () => { if (boton) boton.textContent = corre ? boton.dataset.pausa : t < fin ? boton.dataset.seguir : boton.dataset.otra; };
  const paso = (ahora) => {
    t = Math.min(t + (antes ? Math.min((ahora - antes) / 1000, 0.05) : 0) / SEGUNDOS_POR_ANIO, fin);
    antes = ahora;
    mostrar(t, Math.max(Math.ceil(t), 0));
    if (t < fin) cuadro = requestAnimationFrame(paso); else parar();
  };
  const parar = () => { cancelAnimationFrame(cuadro); cuadro = 0; antes = 0; corre = false; rotular(); };
  const correr = () => { if (t >= fin) t = -1; corre = true; rotular(); cuadro ||= requestAnimationFrame(paso); };
  // Escoger un año detiene la animación y deja a la vista todas las columnas.
  const escoger = (k) => { parar(); tocada = true; t = fin; rotular(); mostrar(k); };

  if (!calma && 'IntersectionObserver' in window) {
    mostrar(-1, 0);
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && vista && !tocada) { parar(); t = fin; mostrar(-1, 0); vista = false; }
      else if (e.intersectionRatio >= 0.45 && !vista) { vista = true; if (!tocada) correr(); }
    }, { threshold: [0, 0.45] }).observe(figura);
  }
  window.addEventListener('beforeprint', () => { parar(); t = fin; mostrar(fin); });

  boton?.addEventListener('click', () => { tocada = true; if (corre) parar(); else correr(); });
  control?.addEventListener('input', () => escoger(Number(control.value) - desde));

  // --- Señalar una columna --------------------------------------------------------------
  const cual = (e) => { const r = caja.getBoundingClientRect(); return Math.min(fin, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * valores.length))); };
  let elegido = fin;
  control?.addEventListener('input', () => { elegido = Number(control.value) - desde; });
  caja.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !corre) mostrar(cual(e)); });
  caja.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !corre) mostrar(elegido); });
  caja.addEventListener('click', (e) => { elegido = cual(e); escoger(elegido); });

  // --- Señalar un país ----------------------------------------------------------------
  const letrero = figura.querySelector('[data-letrero]'), pista = letrero?.textContent;
  let marcado = null;
  const senalar = (e) => {
    const m = mapa.getScreenCTM(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    let mejor = null, cerca = 14 / m.a;
    for (const o of circulos) {
      const r = Number(o.c.getAttribute('r')); if (!r) continue;
      const d = Math.hypot(o.c.cx.baseVal.value - p.x, o.c.cy.baseVal.value - p.y);
      // Dentro de varios círculos a la vez gana el más pequeño; fuera de todos, el más cercano.
      const lejos = d <= r ? r / 1000 - 1 : d - r;
      if (lejos < cerca) { cerca = lejos; mejor = o; }
    }
    if (mejor === marcado) return;
    marcado?.c.classList.remove('es-sobre');
    marcado = mejor;
    mejor?.c.classList.add('es-sobre');
    leer();
  };
  const leer = () => {
    if (!marcado) { letrero.textContent = pista; return; }
    const n = marcado.serie[actual];
    letrero.textContent = `${marcado.c.dataset.pais}: ${n === 1 ? 'un artículo' : `${miles(n)} artículos`} en ${desde + actual}`;
  };
  if (mapa) {
    mapa.addEventListener('pointermove', senalar);
    mapa.addEventListener('pointerdown', senalar);
    mapa.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { marcado?.c.classList.remove('es-sobre'); marcado = null; leer(); } });
    control?.addEventListener('input', leer);
  }

  figura.querySelectorAll('[data-con-js]').forEach((el) => { el.hidden = false; });
  if (boton) { boton.hidden = false; rotular(); }
});
