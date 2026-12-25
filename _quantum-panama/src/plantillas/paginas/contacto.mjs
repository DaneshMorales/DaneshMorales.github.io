import { contacto as c } from '../../contenido/contacto.mjs';
import { personas } from '../../contenido/personas.mjs';
import { temas } from '../../contenido/temas.mjs';
import { sitio } from '../../contenido/sitio.mjs';
import { cabeceraPagina } from '../componentes.mjs';
import { esc } from '../utilidades.mjs';

export const ruta = 'contacto/';

export function render() {
  const destinatarios = [personas, ...personas.map((p) => [p])];
  const cuerpo = `
${cabeceraPagina({ titulo: c.titulo, entrada: c.entrada })}

<section class="seccion seccion--sin-borde" aria-label="Contacto">
  <div class="envoltura contacto">
    <div class="contacto__formulario">
      <form class="formulario" data-contacto data-sitio="${esc(sitio.nombre)}" hidden>
        <div class="campo">
          <label for="motivo">Motivo del correo</label>
          <select id="motivo" name="motivo">
            ${c.motivos.map((m) => `<option value="${esc(m.id)}" data-asunto="${esc(m.asunto)}" data-borrador="${esc(m.borrador)}">${esc(m.texto)}</option>`).join('')}
          </select>
        </div>
        <div class="campo" data-campo-tema>
          <label for="tema">Tema de investigación <span class="opcional">(opcional)</span></label>
          <select id="tema" name="tema">
            <option value="sin-tema">Por definir</option>
            <option value="otro">Otro tema</option>
            <optgroup label="Información cuántica">
              ${temas.map((t) => `<option value="${esc(t.slug)}">${t.numero}. ${esc(t.titulo)}</option>`).join('')}
            </optgroup>
          </select>
        </div>
        <div class="campo">
          <label for="para">Para</label>
          <select id="para" name="para">
            ${destinatarios.map((grupo) => `<option value="${esc(grupo.map((p) => p.correo).join(','))}" data-saludo="${esc(grupo.map((p) => p.nombreCorto).join(' y '))}">${esc(grupo.map((p) => p.nombre).join(' y '))}</option>`).join('')}
          </select>
        </div>
        <div class="campo">
          <label for="mensaje">Borrador del mensaje</label>
          <p class="campo__ayuda" id="ayuda-mensaje">${c.privacidad}</p>
          <textarea id="mensaje" name="mensaje" rows="7" aria-describedby="ayuda-mensaje"></textarea>
        </div>
        <div class="formulario__acciones">
          <button class="boton boton--primario" type="button" data-preparar>Abrir mi correo</button>
          <button class="boton boton--secundario" type="button" data-copiar>Copiar mensaje</button>
        </div>
        <p class="estado" data-estado role="status"></p>
      </form>
      <noscript><p>Puedes escribirnos a cualquiera de los siguientes correos.</p></noscript>
    </div>

    <aside class="contacto__lateral">
      <div class="contacto__bloque">
        <h2 class="subtitulo">Correo directo</h2>
        <ul class="lista-simple">
          ${personas.map((p) => `<li>
            <strong>${esc(p.nombre)}</strong><br>
            ${esc(p.especialidad)}. ${esc(c.orientacion[p.id])}<br>
            <a href="mailto:${esc(p.correo)}">${esc(p.correo)}</a>
          </li>`).join('')}
        </ul>
      </div>
      ${sitio.whatsapp ? `<div class="contacto__bloque">
        <h2 class="subtitulo">Comunidad</h2>
        <a class="boton boton--secundario" href="${esc(sitio.whatsapp)}" rel="noopener">Unirme al grupo de WhatsApp</a>
      </div>` : ''}
    </aside>
  </div>
</section>`;

  return {
    titulo: 'Contacto',
    descripcion: 'Escribe a Danesh Morales Hashemi y Marc Urcia desde el colegio, la universidad o el extranjero para hablar de investigación en física y matemática en Panamá.',
    cuerpo,
  };
}
