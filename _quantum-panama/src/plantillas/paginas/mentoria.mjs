import { mentoria as c } from '../../contenido/mentoria.mjs';
import { cabeceraPagina, boton, enlaceFlecha } from '../componentes.mjs';
import { parrafos } from '../utilidades.mjs';

export const ruta = 'mentoria/';

export function render(ctx) {
  const r = ctx.raiz;
  const cuerpo = `
${cabeceraPagina({ titulo: c.titulo, entrada: c.entrada })}

<section class="seccion seccion--sin-borde" aria-labelledby="proceso">
  <div class="envoltura lateral">
    <h2 id="proceso" class="lateral__titulo">${c.temas.titulo}</h2>
    <div class="lateral__cuerpo prosa">
      ${parrafos(c.temas.texto, ctx)}
      <div class="acciones">
        ${boton(`${r}contacto/?motivo=orientacion`, 'Pedir orientación')}
        ${enlaceFlecha(`${r}contacto/?motivo=docente-colegio`, 'Consultar como docente de colegio')}
      </div>
    </div>
  </div>
</section>

<section class="seccion seccion--tinte" aria-labelledby="modalidades">
  <div class="envoltura lateral">
    <h2 id="modalidades" class="lateral__titulo">${c.tesis.titulo}</h2>
    <div class="lateral__cuerpo prosa">
      <p>${c.tesis.texto}</p>
      <p id="claridad">${c.tesis.alcance}</p>
      <div class="acciones">
        ${enlaceFlecha(`${r}temas/`, 'Ver temas de tesis')}
        ${enlaceFlecha(`${r}contacto/?tema=otro`, 'Proponer otra pregunta')}
      </div>
    </div>
  </div>
</section>

<section class="seccion" aria-labelledby="otros">
  <div class="envoltura lateral">
    <h2 id="otros" class="lateral__titulo">${c.vinculos.titulo}</h2>
    <div class="lateral__cuerpo prosa">
      ${parrafos(c.vinculos.texto, ctx)}
      <div class="acciones">
        ${enlaceFlecha(`${r}contacto/?motivo=docente`, 'Escribir como docente')}
        ${enlaceFlecha(`${r}contacto/?motivo=retorno`, 'Consultar sobre investigación en Panamá')}
      </div>
    </div>
  </div>
</section>`;

  return {
    titulo: c.titulo,
    descripcion: 'Orientación desde el colegio y la universidad en Panamá. Información cuántica, sistemas dinámicos, geometría diferencial y preguntas de tesis.',
    cuerpo,
  };
}
