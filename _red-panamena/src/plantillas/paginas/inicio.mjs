// Portada: qué es esto, a dónde ir y quiénes somos (trato de usted).

import { textosInicio as t } from '../../contenido/textos-inicio.mjs';
import { propuesta } from '../../contenido/propuesta.mjs';
import { integrantes } from '../../contenido/integrantes.mjs';
import { navegacion } from '../../contenido/sitio.mjs';
import { botonPausa, botonProvocar } from '../componentes.mjs';
import { mapaPuntos } from '../graficos.mjs';
import { puerta } from '../puertas.mjs';
import { conRaiz, parrafos, esc, enlace, unir } from '../utilidades.mjs';

export const ruta = '';

const persona = (i) => `<li>
<h3>${esc(i.nombre)}</h3>
<p>${i.area}</p>
<p class="nota">${i.lugar}</p>
${unir([i.correo && `<a href="mailto:${esc(i.correo)}">${esc(i.correo)}</a>`, i.web && enlace(i.web, 'Página personal')].map((k) => k && `<p class="nota">${k}</p>`), '\n')}
</li>`;

export function render(ctx) {
  const c = t.correccion, pdf = 'materiales/propuesta-red-panamena.pdf';
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
  <p class="entrar"><a class="boton" href="#para-estudiantes">${t.puertas.estudiantes}</a> <a class="boton" href="${ctx.raiz}propuesta/">${t.puertas.universidades}</a></p>
</div>

<figure class="heroe" data-animacion="correccion">
  <div class="marco">${mapaPuntos({ id: 'mapa', titulo: c.titulo, descripcion: c.descripcion })}</div>
  <figcaption>
    <p class="figura-titulo">${c.titulo}</p>
    <ol class="tiempos">
${c.pasos.map((k) => `<li data-paso>${k}</li>`).join('\n')}
    </ol>
    <p class="mando"><span data-con-js hidden>${c.invitacion}</span> ${botonProvocar(c.provocar)} ${botonPausa()}</p>
  </figcaption>
</figure>

<section class="seccion" aria-labelledby="para-estudiantes">
  <h2 id="para-estudiantes">${t.puertas.estudiantes}</h2>
  <div class="ancho puertas">
${navegacion.filter((p) => p.ruta !== 'propuesta/').map((p) => puerta(ctx, p.ruta)).join('\n')}
  </div>
</section>

<section class="seccion" aria-labelledby="para-universidades">
  <h2 id="para-universidades">${t.puertas.universidades}</h2>
  ${puerta(ctx, 'propuesta/', ctx.materiales.has(pdf) ? `<p class="nota"><a href="${ctx.raiz}${pdf}">${propuesta.pdf}</a> (PDF)</p>` : '')}
</section>

<section class="seccion" aria-labelledby="integrantes">
  <h2 id="integrantes">${t.integrantes.titulo}</h2>
  ${parrafos(t.integrantes.texto, ctx)}
  <ul class="pares personas">
${integrantes.map(persona).join('\n')}
  </ul>
</section>
</div>`;

  return { titulo: '', descripcion: t.descripcion, cuerpo, publico: 'universidades', guiones: ['correccion'] };
}
