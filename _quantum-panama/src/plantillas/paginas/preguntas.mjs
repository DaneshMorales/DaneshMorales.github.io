import { preguntas } from '../../contenido/preguntas.mjs';
import { cabeceraPagina, enlaceFlecha } from '../componentes.mjs';
import { parrafos } from '../utilidades.mjs';

export const ruta = 'preguntas/';

export function render(ctx) {
  const cuerpo = `
${cabeceraPagina({ titulo: 'Preguntas frecuentes' })}

<section class="seccion seccion--sin-borde" aria-label="Preguntas y respuestas">
  <div class="envoltura lateral">
    <nav class="lateral__titulo indice indice--vertical" aria-label="Preguntas por tema">
      <ul>${preguntas.map((p) => `<li><a href="#${p.id}">${p.indice}</a></li>`).join('')}</ul>
    </nav>
    <div class="lateral__cuerpo preguntas">
      ${preguntas.map((p) => `<section class="pregunta" aria-labelledby="${p.id}">
        <h2 id="${p.id}">${p.pregunta}</h2>
        <div class="prosa">${parrafos(p.respuesta, ctx)}</div>
      </section>`).join('')}
      <div class="acciones">${enlaceFlecha(`${ctx.raiz}contacto/`, 'Hacer otra pregunta')}</div>
    </div>
  </div>
</section>`;

  return {
    titulo: 'Preguntas frecuentes',
    descripcion: 'Orientación para estudiantes y docentes de colegio, asesoría de tesis y colaboración con investigadores en física y matemática en Panamá.',
    cuerpo,
  };
}
