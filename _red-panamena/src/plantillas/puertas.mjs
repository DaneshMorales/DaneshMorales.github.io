// Una puerta: el dibujo de una página, su nombre y una frase. Las hay en la portada y en el «Siguiente» de cada página.
// El nombre y la frase salen de sitio.mjs. Los dibujos son figuras del propio sitio, sin sus textos.

import { navegacion } from '../contenido/sitio.mjs';
import { articulos } from '../contenido/publicaciones.mjs';
import { oportunidades } from '../contenido/recursos.mjs';
import { textosEstudiantes } from '../contenido/textos-estudiantes.mjs';
import { plazo, vencida } from './componentes.mjs';
import { dosEsferas, dosQubits } from './graficos.mjs';
import { rosca } from './graficos-carreras.mjs';

const adorno = (svg) => svg.replace(/<title.*?<\/desc>/s, '').replace(/ role="img" aria-labelledby="[^"]*"/, '');
const sinTexto = { titulo: '', descripcion: '' };

// Los artículos de cada año, en columnas
const columnas = () => {
  const max = Math.max(...articulos);
  return `<svg viewBox="0 0 ${articulos.length * 10 - 2} 120">${articulos.map((n, i) => { const h = Math.round((1200 * n) / max) / 10; return `<rect x="${i * 10}" y="${(120 - h).toFixed(1)}" width="8" height="${h}" rx="1.5"/>`; }).join('')}</svg>`;
};

// La primera convocatoria que siga abierta. Van todas las que tienen fecha: cuando una vence, js/sitio.js muestra la siguiente.
const proxima = () => {
  const abiertas = oportunidades.filter((o) => o.cierre && !vencida(o)).sort((a, b) => a.cierre.localeCompare(b.cierre));
  return abiertas.length ? `<div class="proxima" data-proxima><p>${textosEstudiantes.convocatorias.proxima}</p>${abiertas.map((o, i) => `<div${i ? ' hidden' : ''}><p class="proxima__nombre"${o.lang ? ` lang="${o.lang}"` : ''}>${o.nombre}</p>${plazo(o)}</div>`).join('')}</div>` : '';
};

const dibujo = (html, clase = '') => `<div class="puerta__dibujo${clase}" aria-hidden="true">${html}</div>`;
const dibujos = {
  'por-que/': () => dibujo(columnas(), ' puerta__dibujo--columnas'),
  'carreras/': () => dibujo(adorno(rosca(sinTexto))),
  'temas/': () => dibujo(adorno(dosEsferas(sinTexto))),
  'estudiantes/': proxima,
  'propuesta/': () => dibujo(adorno(dosQubits({ ...sinTexto, rotulos: { barrera: '', silicio: '', escala: '' } })), ' puerta__dibujo--noche'),
};

export function puerta(ctx, ruta, extra = '') {
  const { texto, resumen } = navegacion.find((p) => p.ruta === ruta);
  return `<div class="puerta">${dibujos[ruta]()}<div><h3><a href="${ctx.raiz}${ruta}">${texto}</a></h3><p>${resumen}</p>${extra}</div></div>`;
}
