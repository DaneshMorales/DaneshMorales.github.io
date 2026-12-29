// /empezar/ — cómo empezar: el formulario para contarnos de ti, material gratuito y el colegio (trato de tú).

import { textosEmpezar as t } from '../../contenido/textos-empezar.mjs';
import { cursos, lecturas, colegio } from '../../contenido/recursos.mjs';
import { contacto } from '../../contenido/contacto.mjs';
import { sitio } from '../../contenido/sitio.mjs';
import { indice, plazo, botonPausa } from '../componentes.mjs';
import { unQubit } from '../graficos.mjs';
import { conRaiz, parrafos, enlace, esc } from '../utilidades.mjs';

export const ruta = 'empezar/';

const recurso = (r) => `<li><h3>${enlace(r.url, r.lang ? `<span lang="${r.lang}">${r.nombre}</span>` : r.nombre)}</h3>
${plazo(r)}<p>${r.descripcion}</p></li>`;

// --- El formulario -------------------------------------------------------------------------
// No manda nada por su cuenta: js/formulario.js arma con él un mensaje de WhatsApp o un correo. Sin JavaScript queda
// escondido y se ve en su lugar el párrafo `sin`.
const c = t.cuentanos, k = c.campos;
const pista = (id) => (k[id].pista ? `<span class="campo__pista" id="${id}-pista">${k[id].pista}</span>` : '');
const datos = (id) => `id="${id}" name="${id}" data-rotulo="${esc(k[id].nombre)}"${k[id].pista ? ` aria-describedby="${id}-pista"` : ''}`;
const campo = (id, control, clase = '') => `<div class="campo${clase}"><label for="${id}">${k[id].nombre}</label>${pista(id)}${control}</div>`;

const formulario = () => `<form class="formulario" data-formulario="${esc(JSON.stringify({ telefono: contacto.telefono, correo: contacto.correo, asunto: contacto.asunto, saludo: c.saludo, adjunto: c.adjunto }))}" hidden>
    ${campo('nombre', `<input ${datos('nombre')} type="text" autocomplete="name" required>`, ' campo--ancho')}
    ${campo('universidad', `<input ${datos('universidad')} type="text" list="universidades" autocomplete="organization" required><datalist id="universidades">${k.universidad.opciones.map((o) => `<option value="${esc(o)}"></option>`).join('')}</datalist>`, ' campo--ancho')}
    ${campo('carrera', `<input ${datos('carrera')} type="text" required>`)}
    ${campo('indice', `<input ${datos('indice')} type="text" inputmode="decimal">`)}
    <fieldset class="campo campo--ancho"><legend>${k.ingles.nombre}</legend><div class="opciones">${k.ingles.opciones.map((o, i) => `<label><input type="radio" name="ingles" value="${esc(o)}" data-rotulo="${esc(k.ingles.nombre)}"${i ? '' : ' required'}><span>${o}</span></label>`).join('')}</div></fieldset>
    ${campo('interes', `<textarea ${datos('interes')} rows="4" required></textarea>`, ' campo--ancho')}
    <p class="campo--ancho">${c.curriculum}</p>
    <p class="botones campo--ancho"><button class="boton boton--lleno" type="submit" value="whatsapp">${c.enviar.whatsapp}</button> <button class="boton" type="submit" value="correo">${c.enviar.correo}</button></p>
    <p class="formulario__listo campo--ancho" role="status" data-listo hidden>${c.listo} ${contacto.telefono.replaceAll(' ', '&nbsp;')} o a ${esc(contacto.correo)}. <button class="mando__boton" type="button" data-copiar data-copiado="${c.copiado}">${c.enviar.copiar}</button></p>
    <p class="nota campo--ancho">${c.privacidad}</p>
  </form>`;

export function render(ctx) {
  const q = t.recursos.qubit;
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  ${indice(ctx)}
</div>

<section class="seccion" aria-labelledby="cuentanos">
  <h2 id="cuentanos">${c.titulo}</h2>
  ${parrafos(c.texto, ctx)}
  ${sitio.formulario ? `<p class="botones"><a class="boton boton--lleno" href="${esc(sitio.formulario)}">${c.externo}</a></p>` : `<p data-sin-js>${conRaiz(c.sin, ctx)} <a href="#contacto">${contacto.titulo}</a>.</p>
  ${formulario()}`}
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

<section class="seccion" aria-labelledby="colegio">
  <h2 id="colegio">${t.colegio.titulo}</h2>
  ${parrafos(t.colegio.texto, ctx)}
  <ul class="recursos">
${colegio.map(recurso).join('\n')}
  </ul>
</section>
</div>`;

  return { titulo: t.titulo, descripcion: t.descripcion, cuerpo, guiones: ['qubit', 'formulario'] };
}
