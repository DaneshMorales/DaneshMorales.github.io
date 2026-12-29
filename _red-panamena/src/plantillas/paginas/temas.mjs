// /temas/ — los temas de tesis en computación cuántica, por grupos, y otras áreas (trato de tú).

import { temas, grupos, otros } from '../../contenido/temas.mjs';
import { textosTemas as t } from '../../contenido/textos-temas.mjs';
import { indice, referencia, botonPausa } from '../componentes.mjs';
import { circuitoRepeticion, toro, dosRuidos, dosEsferas, dosBrazos, ahorroBrazo } from '../graficos.mjs';
import { conRaiz, parrafos, tamanoArchivo, esc } from '../utilidades.mjs';

export const ruta = 'temas/';

const PDF = 'materiales/temas-tesis-informacion-cuantica.pdf';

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
  corregir: () => `<figure class="figura-grupo figura-grupo--toro" data-animacion="toro">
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
  ruido: () => par('ruido', dosRuidos(f.ruido), f.ruido, `<span data-con-js hidden><strong data-cuenta>100</strong> ${f.ruido.operaciones}</span>`),
  matematica: () => par('esferas', dosEsferas(f.esferas), f.esferas),
  otros: () => par('brazo', dosBrazos({ ...f.brazo, rotulo: f.brazo.energia }), { ...f.brazo, leyenda: f.brazo.leyenda.replace('{{ahorro}}', ahorroBrazo()) }),
};

const tema = (x, ctx) => `<details class="desplegable desplegable--tema" id="${x.slug}">
<summary><h3>${x.titulo}</h3><span class="tema__pregunta">${x.pregunta}${x.primero ? '<span class="nota">Buen primer tema</span>' : ''}</span></summary>
<div class="desplegable__cuerpo">
${parrafos(x.idea, ctx)}
<ol class="tema__pasos">${x.pasos.map((p) => `<li>${p}</li>`).join('')}</ol>
${figuras[x.slug]?.() ?? ''}
<dl class="ficha"><dt>Necesitas</dt><dd>${x.necesitas}</dd><dt>Al final tendrás</dt><dd>${x.resultado}</dd></dl>
<ul class="fuentes fuentes--tema">${x.referencias.map(referencia).join('')}</ul>
</div>
</details>`;

const otro = (x, ctx) => `<details class="desplegable desplegable--tema" id="${x.slug}">
<summary><h3>${x.titulo}</h3><span class="tema__pregunta">${x.pregunta}<span class="nota">${x.area}</span></span></summary>
<div class="desplegable__cuerpo">
${parrafos(x.idea, ctx)}
${x.referencias.length ? `<ul class="fuentes fuentes--tema">${x.referencias.map(referencia).join('')}</ul>` : ''}
</div>
</details>`;

export function render(ctx) {
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
  ${ctx.materiales.has(PDF) ? `<p class="nota"><a href="${ctx.raiz}${PDF}">${t.pdf}</a> (${tamanoArchivo(ctx.materiales.get(PDF))})</p>` : ''}
  ${indice(ctx)}
</div>

${grupos.map((g) => `<section class="seccion" aria-labelledby="${g.clave}">
  <h2 id="${g.clave}">${g.titulo}</h2>
  ${parrafos(g.texto, ctx)}
  ${animaciones[g.clave]()}
  <div class="ancho">
${temas.filter((x) => x.grupo === g.clave).map((x) => tema(x, ctx)).join('\n')}
  </div>
</section>`).join('\n\n')}

<section class="seccion" aria-labelledby="otros">
  <h2 id="otros">${t.otros.titulo}</h2>
  ${parrafos(t.otros.texto, ctx)}
  ${animaciones.otros()}
  <div class="ancho">
${otros.map((x) => otro(x, ctx)).join('\n')}
  </div>
</section>

<section class="seccion" aria-labelledby="trabajamos">
  <h2 id="trabajamos">${t.comoFunciona.titulo}</h2>
  ${parrafos(t.comoFunciona.texto, ctx)}
</section>

<section class="seccion" aria-labelledby="propio">
  <h2 id="propio">${t.propio.titulo}</h2>
  ${parrafos(t.propio.texto, ctx)}
</section>
</div>`;

  return { titulo: t.titulo, descripcion: t.descripcion, cuerpo, publico: 'estudiantes', guiones: ['toro', 'ruido', 'esferas', 'brazo'] };
}
