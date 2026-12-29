// /estudiantes/ — cómo empezar: los pasos, qué ofrecemos, convocatorias, material, consejos, el diálogo,
// el colegio y quien está afuera (trato de tú).

import { textosEstudiantes as t } from '../../contenido/textos-estudiantes.mjs';
import { oportunidades, cursos, lecturas, colegio, volver, consejos } from '../../contenido/recursos.mjs';
import { charla } from '../../contenido/charla.mjs';
import { indice, plazo, botonPausa } from '../componentes.mjs';
import { unQubit } from '../graficos.mjs';
import { conRaiz, parrafos, enlace, unir, tamanoArchivo } from '../utilidades.mjs';

export const ruta = 'estudiantes/';

const nombre = (r) => (r.lang ? `<span lang="${r.lang}">${r.nombre}</span>` : r.nombre);

// Una convocatoria por fila: el plazo a la izquierda; a la derecha, qué es. Lo demás se lee al abrirla.
const convocatoria = (r) => `<details class="desplegable desplegable--tema desplegable--plazo">
<summary>${plazo(r)}<div><h3>${nombre(r)}</h3><p>${r.resumen}</p></div></summary>
<div class="desplegable__cuerpo"><p>${unir([r.descripcion, enlace(r.url, t.convocatorias.oficial)], ' ')}</p></div>
</details>`;

const recurso = (r) => `<li><h3>${enlace(r.url, nombre(r))}</h3>
${plazo(r)}<p>${r.descripcion}</p></li>`;

export function render(ctx) {
  const resumen = 'materiales/resumen-dialogo-investigacion-panama.pdf', q = t.recursos.qubit;
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
  ${indice(ctx)}
</div>

<section class="seccion" aria-labelledby="empezar">
  <h2 id="empezar">${t.empezar.titulo}</h2>
  <ol class="pasos">
${t.empezar.pasos.map((p) => `<li><h3>${p.titulo}</h3><p>${conRaiz(p.texto, ctx)}</p></li>`).join('\n')}
  </ol>
</section>

<section class="seccion" aria-labelledby="ofrecemos">
  <h2 id="ofrecemos">${t.ofrecemos.titulo}</h2>
  ${parrafos(t.ofrecemos.texto, ctx)}
</section>

<section class="seccion" aria-labelledby="convocatorias">
  <h2 id="convocatorias">${t.convocatorias.titulo}</h2>
  ${parrafos(t.convocatorias.texto, ctx)}
  <div class="ancho">
${oportunidades.map(convocatoria).join('\n')}
  </div>
</section>

<section class="seccion" aria-labelledby="recursos">
  <h2 id="recursos">${t.recursos.titulo}</h2>
  ${parrafos(t.recursos.texto, ctx)}
  <figure class="figura-grupo" data-animacion="qubit">
    <p class="figura-titulo">${q.titulo}</p>
    <div class="marco">${unQubit(q)}</div>
    <div class="par-rotulos"><p>${q.rotulos[0]}</p><p>${q.rotulos[1]}</p></div>
    <figcaption>
      <p>${q.leyenda}</p>
      <div class="mando mando--deslizar mando--azul" data-con-js hidden>
        <label for="flecha">${q.control}</label>
        <input id="flecha" type="range" min="0" max="90" value="35" aria-valuetext="35 grados">
        <p class="cuentas"><span>${q.salio[0]}: <strong data-salio>0</strong></span> <span>${q.salio[1]}: <strong data-salio>0</strong></span></p>
      </div>
      <p class="mando">${botonPausa()}</p>
    </figcaption>
  </figure>
  <ul class="recursos">
${[...cursos, ...lecturas].map(recurso).join('\n')}
  </ul>
</section>

<section class="seccion" aria-labelledby="consejos">
  <h2 id="consejos">${t.consejos.titulo}</h2>
  <div>
${consejos.map((c) => `<details class="desplegable"><summary><h3>${c.titulo}</h3></summary><div class="desplegable__cuerpo"><p>${conRaiz(c.texto, ctx)}</p></div></details>`).join('\n')}
  </div>
</section>

<section class="seccion" aria-labelledby="charla">
  <h2 id="charla">${t.charla.titulo}</h2>
  ${parrafos(t.charla.texto, ctx)}
  <ul class="capitulos">
${charla.capitulos.map((c) => `<li><a href="https://www.youtube.com/watch?v=${charla.video}&amp;t=${c.segundo}s">${c.titulo}</a> <span class="nota">${c.minuto}</span></li>`).join('\n')}
  </ul>
  ${ctx.materiales.has(resumen) ? `<p class="nota"><a href="${ctx.raiz}${resumen}">Resumen del diálogo en dos páginas</a> (PDF, ${tamanoArchivo(ctx.materiales.get(resumen))})</p>` : ''}
</section>

<section class="seccion" aria-labelledby="colegio">
  <h2 id="colegio">${t.colegio.titulo}</h2>
  ${parrafos(t.colegio.texto, ctx)}
  <ul class="recursos">
${colegio.map(recurso).join('\n')}
  </ul>
</section>

<section class="seccion" aria-labelledby="volver">
  <h2 id="volver">${t.volver.titulo}</h2>
  ${parrafos(t.volver.texto, ctx)}
  <ul class="recursos">
${volver.map(recurso).join('\n')}
  </ul>
</section>
</div>`;

  return { titulo: t.titulo, descripcion: t.descripcion, cuerpo, publico: 'estudiantes', guiones: ['qubit'] };
}
