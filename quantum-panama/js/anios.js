// Gráficas que avanzan año por año: quién publica sobre cuántica y cuánto dinero reciben las empresas.
//   - Al llegar a la vista, las columnas crecen una tras otra y los países del mapa se oscurecen con ellas.
//   - Después se escoge un año con el control o pasando por encima de una columna.
//   - Lo demás del mapa (señalar un país, acercarse) está en mundo.js.
// Los números escritos son siempre los de un año completo; lo que pasa de uno a otro poco a poco es el tamaño.
// Quien pidió menos movimiento ve el último año y puede cambiarlo a mano.

import { mapaVivo } from './mundo.js?v=2382bc2b04';

const SEGUNDOS_POR_ANIO = 0.3;
const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const miles = (n) => n.toLocaleString('en-US');

document.querySelectorAll('[data-animacion="anios"]').forEach((figura) => {
  const caja = figura.querySelector('.columnas'), columnas = [...caja.querySelectorAll('[data-n]')];
  const valores = columnas.map((c) => Number(c.dataset.n)), fin = valores.length - 1;
  const desde = Number(figura.dataset.desde), paises = figura.dataset.paises?.split(' ');
  const pintar = figura.querySelector('.mundo') && mapaVivo(figura, { desde, calma });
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
    pintar?.(k);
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

  figura.querySelectorAll('[data-con-js]').forEach((el) => { el.hidden = false; });
  if (boton) { boton.hidden = false; rotular(); }
});
