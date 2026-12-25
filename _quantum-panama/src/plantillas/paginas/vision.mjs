import { vision as c } from '../../contenido/vision.mjs';
import { cabeceraPagina, enlaceFlecha, boton, enlacePropuesta } from '../componentes.mjs';
import { parrafos } from '../utilidades.mjs';

export const ruta = 'vision/';

export function render(ctx) {
  const r = ctx.raiz;
  const cuerpo = `
${cabeceraPagina({ etiqueta: 'La iniciativa', titulo: c.titulo, entrada: c.entrada })}

<div class="envoltura lateral iniciativa__cuerpo">
  <aside class="lateral__titulo">
    <nav class="indice" aria-label="Contenido de la propuesta">
      <ul>
        ${c.secciones.map(s => `<li><a href="#${s.id}">${s.indice}</a></li>`).join('')}
        <li><a href="#universidades">${c.invitacion.titulo}</a></li>
      </ul>
    </nav>
    ${enlacePropuesta(ctx)}
  </aside>
  <div class="lateral__cuerpo">
    ${c.secciones.map(s => `<section aria-labelledby="${s.id}">
      <h2 id="${s.id}">${s.titulo}</h2>
      ${parrafos(s.texto, ctx)}
      ${enlaceFlecha(r + s.enlace[1], s.enlace[0])}
    </section>`).join('')}
  </div>
</div>

<section class="seccion seccion--tinte" aria-labelledby="universidades">
  <div class="envoltura lateral">
    <h2 id="universidades">${c.invitacion.titulo}</h2>
    <div class="lateral__cuerpo">
      ${parrafos(c.invitacion.texto, ctx)}
      <div class="acciones">
        ${boton(r + 'contacto/?motivo=institucion', 'Contactar desde una universidad')}
        ${enlaceFlecha(r + 'contacto/?motivo=docente', 'Colaborar como docente')}
      </div>
    </div>
  </div>
</section>`;

  return {
    titulo: 'La iniciativa',
    descripcion: 'Propuesta para conectar a docentes, estudiantes e investigadores de Panamá en física teórica, matemática pura y aplicada e información cuántica.',
    cuerpo, clase: 'iniciativa',
  };
}
