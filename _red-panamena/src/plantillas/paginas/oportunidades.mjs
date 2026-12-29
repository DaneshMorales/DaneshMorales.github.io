// /oportunidades/ — los proyectos por carrera, qué te piden en una tesis, las convocatorias e ideas de otras áreas (trato de tú).

import { temas, grupos, otros } from '../../contenido/temas.mjs';
import { oportunidades } from '../../contenido/recursos.mjs';
import { textosOportunidades as t } from '../../contenido/textos-oportunidades.mjs';
import { indice, referencia, plazo, vencida, botonPausa, GUIA } from '../componentes.mjs';
import { circuitoRepeticion, toro, dosRuidos, dosEsferas, dosBrazos, ahorroBrazo } from '../graficos.mjs';
import { conRaiz, parrafos, enlace, unir, tamanoArchivo, esc } from '../utilidades.mjs';

export const ruta = 'oportunidades/';

// Figura que acompaña a un tema, con su explicación.
const figuras = {
  'codigo-repeticion-ibm': () => `<figure>${circuitoRepeticion()}<figcaption>${t.figuras.circuito.leyenda}</figcaption></figure>`,
};

// Una animación por grupo. Debajo, la figura fija que la respalda.
const f = t.figuras;
const par = (nombre, dibujo, { titulo, rotulos, leyenda }, extra = '') => `<figure class="figura-grupo" data-animacion="${nombre}">
    <p class="figura-titulo">${titulo}</p>
    <div class="marco">${dibujo}</div>
    <div class="par-rotulos"><p>${rotulos[0]}</p><p>${rotulos[1]}</p></div>
    <figcaption><p>${leyenda}</p><p class="mando">${botonPausa()}${extra}</p></figcaption>
  </figure>`;
const animaciones = {
  fisica: () => `<figure class="figura-grupo figura-grupo--toro" data-animacion="toro">
    <p class="figura-titulo">${f.toro.titulo}</p>
    <div class="marco">${toro(f.toro)}</div>
    <figcaption>
      <p>${f.toro.leyenda}</p>
      <div class="mando mando--deslizar" data-con-js hidden>
        <label for="fallan">${f.toro.control}: <strong data-valor>6 %</strong></label>
        <input id="fallan" type="range" min="1" max="20" value="6" aria-valuetext="6 por ciento">
        <p class="cuentas"><span>${f.toro.cuenta.bien}: <strong data-bien>0</strong></span> <span>${f.toro.cuenta.mal}: <strong data-mal>0</strong></span></p>
        <p class="aviso" data-aviso data-bien="${esc(f.toro.avisos.bien)}" data-mal="${esc(f.toro.avisos.mal)}"></p>
        <p>${f.toro.nota}</p>
      </div>
      <p class="mando"><button class="mando__boton" type="button" data-cien data-con-js hidden>${f.toro.cien}</button> ${botonPausa()}</p>
    </figcaption>
  </figure>`,
  ingenieria: () => par('ruido', dosRuidos(f.ruido), f.ruido, `<span data-con-js hidden><strong data-cuenta>100</strong> ${f.ruido.operaciones}</span>`),
  matematica: () => par('esferas', dosEsferas(f.esferas), f.esferas),
  otros: () => par('brazo', dosBrazos({ ...f.brazo, rotulo: f.brazo.energia }), { ...f.brazo, leyenda: f.brazo.leyenda.replace('{{ahorro}}', ahorroBrazo()) }),
};

const lecturas = (x) => (x.referencias.length ? `<ul class="fuentes fuentes--tema">${x.referencias.map(referencia).join('')}</ul>` : '');

// Una fila por tema: el título a la izquierda y la pregunta a la derecha. Lo demás se lee al abrirla.
const fila = (x, nota, cuerpo) => `<details class="desplegable desplegable--tema" id="${x.slug}">
<summary><h3>${x.titulo}</h3><span class="tema__pregunta">${x.pregunta}${nota ? `<span class="nota">${nota}</span>` : ''}</span></summary>
<div class="desplegable__cuerpo">
${cuerpo}
</div>
</details>`;

const { rotulos } = t.proyectos;
const tema = (x, ctx) => fila(x, x.primero ? t.proyectos.primero : '', `${parrafos(x.idea, ctx)}
<dl class="ficha">${['sintesis', 'investigacion', 'necesitas'].map((k) => `<dt>${rotulos[k]}</dt><dd>${conRaiz(x[k], ctx)}</dd>`).join('')}</dl>
${figuras[x.slug]?.() ?? ''}
${lecturas(x)}`);
const otro = (x, ctx) => fila(x, x.area, `${parrafos(x.idea, ctx)}\n${lecturas(x)}`);

// Una convocatoria por fila: el plazo a la izquierda; a la derecha, qué es.
const convocatoria = (r) => `<details class="desplegable desplegable--tema desplegable--plazo">
<summary>${plazo(r)}<div><h3>${r.lang ? `<span lang="${r.lang}">${r.nombre}</span>` : r.nombre}</h3><p>${r.resumen}</p></div></summary>
<div class="desplegable__cuerpo"><p>${unir([r.descripcion, enlace(r.url, t.convocatorias.oficial)], ' ')}</p></div>
</details>`;

export function render(ctx) {
  const abiertas = oportunidades.filter((r) => r.cierre && !vencida(r)), demas = oportunidades.filter((r) => !abiertas.includes(r));
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
  ${indice(ctx)}
</div>

<section class="seccion" aria-labelledby="proyectos">
  <h2 id="proyectos">${t.proyectos.titulo}</h2>
  ${parrafos(t.proyectos.texto, ctx)}
  ${ctx.materiales.has(GUIA) ? `<p class="botones"><a class="boton" href="${ctx.raiz}${GUIA}">${t.proyectos.pdf}</a> <span class="nota">${tamanoArchivo(ctx.materiales.get(GUIA))}</span></p>` : ''}
</section>

<div class="seccion carreras" data-carreras>
<nav class="carreras__cual" aria-label="${t.proyectos.escoge}"><ul>${grupos.map((g) => `<li><a href="#${g.clave}">${g.nombre}</a></li>`).join('')}</ul></nav>
<div>
${grupos.map((g) => `<section class="carrera" aria-labelledby="${g.clave}">
  <h2 id="${g.clave}"><span class="carrera__nombre">${g.titulo}</span></h2>
  ${parrafos(g.texto, ctx)}
  ${animaciones[g.clave]()}
${temas.filter((x) => x.grupo === g.clave).map((x) => tema(x, ctx)).join('\n')}
</section>`).join('\n\n')}
</div>
</div>

<section class="seccion" aria-labelledby="tesis">
  <h2 id="tesis">${t.tesis.titulo}</h2>
  ${parrafos(t.tesis.texto, ctx)}
${t.tesis.lista.map((k) => `  <div class="punto"><h3>${k.titulo}</h3>${parrafos(k.texto, ctx)}</div>`).join('\n')}
  <p class="nota">${conRaiz(t.tesis.profesores, ctx)}</p>
</section>

<section class="seccion" aria-labelledby="convocatorias">
  <h2 id="convocatorias">${t.convocatorias.titulo}</h2>
  ${parrafos(t.convocatorias.texto, ctx)}
  <div class="ancho">
${abiertas.map(convocatoria).join('\n')}
  </div>
  ${demas.length ? `<details class="mas ancho"><summary>${t.convocatorias.sinFecha}</summary><div>${demas.map(convocatoria).join('\n')}</div></details>` : ''}
</section>

<section class="seccion" aria-labelledby="otros">
  <h2 id="otros">${t.otros.titulo}</h2>
  ${parrafos(t.otros.texto, ctx)}
  ${animaciones.otros()}
  <div class="ancho">
${otros.map((x) => otro(x, ctx)).join('\n')}
  </div>
</section>
</div>`;

  return { titulo: t.titulo, descripcion: t.descripcion, cuerpo, guiones: ['carreras', 'toro', 'ruido', 'esferas', 'brazo'] };
}
