// Portada: qué es esto, por qué hace falta, qué queremos lograr, a dónde seguir y quiénes somos.

import { textosInicio as t } from '../../contenido/textos-inicio.mjs';
import { integrantes } from '../../contenido/integrantes.mjs';
import { navegacion } from '../../contenido/sitio.mjs';
import { botonPausa, botonProvocar, barras, suma } from '../componentes.mjs';
import { mapaPuntos, mapaRed } from '../graficos.mjs';
import { puerta } from '../puertas.mjs';
import { conRaiz, parrafos, esc, enlace, unir } from '../utilidades.mjs';

export const ruta = '';

// Ciudades y líneas del mapa de la red. En Colón, Penonomé, Azuero, Santiago y David hay sedes de la UP y de la UTP.
const red = {
  ciudades: {
    panama: { nombre: 'Panamá', en: [8.98, -79.53], dx: 24, dy: 34 },
    colon: { nombre: 'Colón', en: [9.355, -79.90], dx: -16, dy: -14, ancla: 'end' },
    penonome: { nombre: 'Penonomé', en: [8.515, -80.36], dx: 18, dy: 19 },
    chitre: { nombre: 'Chitré', en: [7.965, -80.43], dx: 18, dy: 4 },
    santos: { nombre: 'Los Santos', en: [7.765, -80.275], dx: 18, dy: 14 },
    santiago: { nombre: 'Santiago', en: [8.10, -80.98], dx: -14, dy: 28, ancla: 'end' },
    david: { nombre: 'David', en: [8.43, -82.43], dx: 0, dy: 34, ancla: 'middle' },
  },
  lineas: [
    ['panama', 'colon', 0.12], ['panama', 'penonome', 0.16], ['panama', 'david', -0.11], ['penonome', 'chitre', 0.14],
    ['penonome', 'santiago', 0.18], ['chitre', 'santos', 0.2], ['chitre', 'santiago', 0.16], ['santiago', 'david', 0.16],
  ],
  afuera: [['panama', 1010, -34, 0.16], ['panama', 660, -66, 0.12], ['panama', 760, 430, -0.2], ['david', -14, 20, -0.14]],
};

const persona = (i) => `<li>
<h3>${esc(i.nombre)}</h3>
<p>${i.area}</p>
<p class="nota">${i.lugar}</p>
${unir([i.correo && `<a href="mailto:${esc(i.correo)}">${esc(i.correo)}</a>`, i.web && enlace(i.web, 'Página personal')].map((k) => k && `<p class="nota">${k}</p>`), '\n')}
</li>`;

export function render(ctx) {
  const c = t.correccion, m = t.metas, g = t.talento.grafico, mayor = Math.max(...g.grupos.flatMap((k) => k.series.map(suma)));
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
  <p class="botones"><a class="boton boton--lleno" href="${ctx.raiz}oportunidades/">${t.botones.oportunidades}</a> <a class="boton" href="${ctx.raiz}empezar/#cuentanos">${t.botones.participar}</a></p>
</div>

<figure class="heroe" data-animacion="correccion">
  <div class="marco">${mapaPuntos({ id: 'mapa', titulo: c.titulo, descripcion: c.descripcion })}</div>
  <figcaption class="mando"><span data-con-js hidden>${c.invitacion}</span> ${botonProvocar(c.provocar)} ${botonPausa()}</figcaption>
</figure>

<section class="seccion" aria-labelledby="talento">
  <h2 id="talento">${t.talento.titulo}</h2>
  ${parrafos(t.talento.texto, ctx)}
  <figure class="comparacion" data-animacion="barras" data-desde="${g.desde}" data-max="${mayor}">
    <p class="comparacion__titulo">${g.titulo}, ${g.desde}–<span data-anio>${g.hasta}</span></p>
    ${g.grupos.map((k) => `<div><h3>${k.nombre}</h3>${barras(k.series.map((serie, i) => ({ nombre: g.paises[i], serie, destacado: i === 0 })), { titulo: `${k.nombre}: ${g.titulo.toLowerCase()}, ${g.desde}–${g.hasta}`, max: mayor })}</div>`).join('\n    ')}
    <figcaption>${g.fuente}</figcaption>
  </figure>
</section>

<section class="seccion" aria-labelledby="metas">
  <h2 id="metas">${m.titulo}</h2>
  ${parrafos(m.texto, ctx)}
  <figure class="ancho red" data-animacion="red">
    ${mapaRed({ titulo: m.titulo, descripcion: m.descripcion, ...red })}
    <figcaption class="mando">${botonPausa()}</figcaption>
  </figure>
</section>

<section class="seccion" aria-labelledby="seguir">
  <h2 id="seguir">${t.puertas.titulo}</h2>
  <div class="ancho puertas">
${navegacion.map((p) => puerta(ctx, p.ruta)).join('\n')}
  </div>
</section>

<section class="seccion" aria-labelledby="integrantes">
  <h2 id="integrantes">${t.integrantes.titulo}</h2>
  ${parrafos(t.integrantes.texto, ctx)}
  <ul class="pares personas">
${integrantes.map(persona).join('\n')}
  </ul>
</section>
</div>`;

  return { titulo: '', cuerpo, guiones: ['correccion', 'barras', 'red'] };
}
