// Componentes reutilizables.

import { referencias } from '../contenido/referencias.mjs';
import { navegacion } from '../contenido/sitio.mjs';
import { contacto } from '../contenido/contacto.mjs';
import { esc, enlace, unir } from './utilidades.mjs';

// --- En esta página ----------------------------------------------------------------
// Las partes de cada página se escriben en sitio.mjs. Al final va el contacto, que está al pie de todas.
export const indice = (ctx, publico = 'estudiantes') => `<nav class="indice" aria-labelledby="en-esta-pagina"><p id="en-esta-pagina">En esta página</p><ul class="accesos">${navegacion.find((p) => p.ruta === ctx.ruta).partes.concat([['contacto', contacto[publico].titulo]]).map(([id, nombre]) => `<li><a href="#${id}">${nombre}</a></li>`).join('')}</ul></nav>`;

// --- Lo esencial a la vista y lo demás plegado -----------------------------------------
export const leerMas = (html) => (html ? `<details class="mas"><summary>Leer más</summary>${html}</details>` : '');

// --- Plazo de una convocatoria ------------------------------------------------------
// Si la página se compila después del plazo, sale ya como vencida; si vence después, lo cambia js/sitio.js.
export const vencida = (o) => Boolean(o.cierre) && new Date().toISOString().slice(0, 10) > o.cierre;
export const plazo = (o) => {
  if (!o.estado) return '';
  const datos = o.cierre && !vencida(o) ? ` data-cierre="${o.cierre}" data-cerrado="${esc(o.estadoCerrado)}"` : '';
  // La hora no se parte al final de una línea
  const cuando = o.estado.replace(/(\d:\d\d) ([ap])\. m\./, '$1&nbsp;$2.&nbsp;m.');
  return `<p class="plazo${vencida(o) || o.cerrada ? ' es-cerrada' : ''}"${datos}>${vencida(o) ? o.estadoCerrado : cuando}</p>`;
};

// --- Fuentes numeradas -----------------------------------------------------------
// En los textos se cita con [[clave]] (claves de contenido/fuentes.mjs). Los números
// se asignan por orden de aparición y la lista se imprime al final de la página.
export function crearCitas(fuentes) {
  const orden = [];
  const numero = (clave) => {
    if (!fuentes[clave]) throw new Error(`Fuente desconocida: ${clave}`);
    if (!orden.includes(clave)) orden.push(clave);
    return orden.indexOf(clave) + 1;
  };
  return {
    aplicar: (html) => String(html).replace(/(?:\s*\[\[[\w-]+\]\])+/g, (grupo) => {
      const enlaces = [...grupo.matchAll(/\[\[([\w-]+)\]\]/g)].map(([, k]) => {
        const n = numero(k);
        return `<a href="#fuente-${n}" aria-label="Fuente ${n}">${n}</a>`;
      });
      return `<sup>${enlaces.join(', ')}</sup>`;
    }),
    lista: () => `<ol class="fuentes">${orden.map((k, i) => {
      const f = fuentes[k];
      return `<li id="fuente-${i + 1}">${f.texto}${f.url ? ` ${enlace(f.url, f.enlace ?? 'Ver la fuente')}.` : ''}</li>`;
    }).join('\n')}</ol>`,
    usadas: () => [...orden],
  };
}

// --- Botones de las animaciones ------------------------------------------------------
// Salen ocultos y los muestra el script: sin JavaScript no harían nada.
export const botonPausa = () => '<button class="mando__boton" type="button" data-pausa="Pausar" data-seguir="Animar" hidden>Pausar</button>';
// Para las que terminan solas: detiene, sigue o vuelve a empezar.
export const botonRepetir = () => '<button class="mando__boton" type="button" data-pausa="Pausar" data-seguir="Seguir" data-otra="Repetir" hidden>Pausar</button>';
export const botonProvocar = (texto) => `<button class="mando__boton" type="button" data-provocar hidden>${texto}</button>`;

// --- Referencia bibliográfica de un tema --------------------------------------------
export function referencia(clave) {
  const r = referencias[clave];
  if (!r) throw new Error(`Referencia desconocida: ${clave}`);
  const enlaces = unir([
    r.doi && enlace(`https://doi.org/${r.doi}`, 'DOI'),
    r.arxiv && enlace(`https://arxiv.org/abs/${r.arxiv}`, `arXiv:${r.arxiv}`),
    r.url && enlace(r.url, 'Abrir'),
  ], ', ');
  return `<li>${r.autores}${r.anio ? ` (${r.anio})` : ''}. <cite${r.idioma === 'en' ? ' lang="en"' : ''}>${r.titulo}</cite>. ${r.fuente ? `${r.fuente}. ` : ''}${r.nota ? `${r.nota} ` : ''}${enlaces ? `${enlaces}.` : ''}</li>`;
}

// --- Barras horizontales ------------------------------------------------------------
// `datos`: [{ nombre, serie, destacado }]; la barra es la suma de la serie, que tiene un número por año.
// `max` permite que varios grupos compartan la misma escala. Con JavaScript, js/barras.js recorre los años;
// el número que se oye en un lector de pantalla es siempre el total.
export const suma = (serie) => serie.reduce((a, b) => a + b, 0);
export function barras(datos, { titulo, max = Math.max(...datos.map((d) => suma(d.serie))) }) {
  return `<ul class="barras" aria-label="${esc(titulo)}">
${datos.map((d) => { const total = suma(d.serie); return `<li${d.destacado ? ' class="es-destacada"' : ''} data-serie="${d.serie.join(' ')}"><span>${d.nombre}</span><i style="width:${((100 * total) / max).toFixed(1)}%"></i><b><span class="oculto">${total}</span><span aria-hidden="true" data-cifra>${total}</span></b></li>`; }).join('\n')}
</ul>`;
}

// --- Columnas por año -----------------------------------------------------------------
// `serie`: un número por año. `anios`: los que se escriben debajo. `cifras`: las columnas que llevan su número;
// las de `cifrasAnchas` lo llevan solo donde cabe, en pantallas anchas.
// js/anios.js las hace crecer; sin JavaScript se ven completas. Se lee como una sola imagen con su descripción.
export const miles = (n) => n.toLocaleString('en-US'); // 8,592, como se escribe en Panamá
export function columnas(serie, { desde, descripcion, anios, cifras = [], cifrasAnchas = [] }) {
  const max = Math.max(...serie);
  return `<div class="columnas" style="--n:${serie.length}" role="img" aria-label="${esc(descripcion)}">
${serie.map((n, i) => `<i style="--v:${((100 * n) / max).toFixed(1)}%" data-n="${n}">${cifras.includes(i) ? `<span>${miles(n)}</span>` : cifrasAnchas.includes(i) ? `<span class="solo-ancho">${miles(n)}</span>` : ''}</i>`).join('')}
</div>
<div class="columnas-anios" style="--n:${serie.length}" aria-hidden="true">${anios.map((a) => `<span style="grid-column:${a - desde + 1}">${a}</span>`).join('')}</div>`;
}
