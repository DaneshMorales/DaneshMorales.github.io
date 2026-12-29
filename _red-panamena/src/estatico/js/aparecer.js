// Movimiento al bajar por la página. Va en todas; los estilos están en css/estilos.css, «Movimiento».
//   - Los textos y las listas suben un poco al aparecer; los que llegan a la vez entran uno tras otro.
//     Los títulos grandes (h1, h2 y los de cada razón) no se mueven nunca.
//   - Las filas dibujan primero su línea, de izquierda a derecha.
//   - Los pasos para empezar se van uniendo según se baja.
//   - Los desplegables se abren y se cierran poco a poco.
// Solo se esconde lo que está por debajo de la pantalla al cargar, y se muestra una sola vez. Sin JavaScript,
// al imprimir, o si el sistema pide menos movimiento, la página está completa desde el principio.

const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const FILAS = '.filas > li, .desplegable:not(.desplegable--fuentes), .pregunta-afuera, .capitulos > li';
const BLOQUES = [
  '.seccion > p', '.seccion > figure', '.seccion > div > p', '.seccion > div > ul > li',
  '.razon > p', '.razon > figure', '.pares > *', '.preguntas > *', '.pasos > li', '.recursos > li', '.pareja > *', '.computadora > *', '.puerta',
  '.metas > p', '.etapas > li', '.cierre__rejilla p', '.cierre__rejilla li',
].join(', ');

if (!calma && 'IntersectionObserver' in window) {
  // El margen de arriba es enorme para que cuente también lo que ya quedó atrás, por ejemplo al saltar al final.
  const vista = new IntersectionObserver((entradas) => {
    let turno = 0;
    entradas.filter((e) => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach(({ target, boundingClientRect: caja }) => {
        vista.unobserve(target);
        target.classList.remove('espera');
        if (caja.bottom < 0) return;
        target.style.setProperty('--turno', Math.min(turno++, 5));
        target.classList.add('llega');
      });
  }, { rootMargin: '99999px 0px -6% 0px' });

  const preparar = (selector, clase) => document.querySelectorAll(selector).forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    if (clase) el.classList.add(clase);
    el.classList.add('espera');
    vista.observe(el);
  });
  preparar(FILAS, 'fila');
  preparar(BLOQUES);
}

// Los pasos: cada tramo se llena mientras cruza la parte baja de la pantalla.
document.querySelectorAll('.pasos').forEach((lista) => {
  if (calma) return;
  const pasos = [...lista.children];
  let pendiente = 0;
  const medir = () => {
    pendiente = 0;
    const lectura = window.innerHeight * 0.68;
    pasos.forEach((p, i) => {
      const { top } = p.getBoundingClientRect(), fin = pasos[i + 1]?.getBoundingClientRect().top ?? top;
      const f = fin > top ? (lectura - top) / (fin - top) : 0;
      p.style.setProperty('--avance', Math.min(1, Math.max(0, f)).toFixed(3));
      p.classList.toggle('falta', top > lectura);
    });
  };
  const pedir = () => { pendiente ||= requestAnimationFrame(medir); };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  medir();
});

// Desplegables: la clase que los anima se pone solo al pulsarlos. Al llegar por un enlace (temas/#codigo-torico,
// una cita de la portada) se abren de golpe; si no, el navegador mediría mal a dónde bajar.
if (!calma) {
  document.querySelectorAll('.desplegable > summary').forEach((s) => s.addEventListener('click', () => {
    const d = s.parentElement;
    d.classList.add('se-mueve');
    clearTimeout(d.reloj);
    d.reloj = setTimeout(() => d.classList.remove('se-mueve'), 500);
  }));
}
