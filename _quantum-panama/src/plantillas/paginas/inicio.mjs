import { inicio as c } from '../../contenido/inicio.mjs';
import { enlaceFlecha, enlacePropuesta, flecha } from '../componentes.mjs';
import { parrafos } from '../utilidades.mjs';
import { atractor } from '../atractor.mjs';

export const ruta = '';

export function render(ctx) {
  const r = ctx.raiz;
  const cuerpo = `
<section class="portada" aria-labelledby="titulo">
  <div class="envoltura portada__rejilla">
    <div class="portada__texto">
      <h1 id="titulo">${c.titulo}</h1>
      <p class="entrada">${c.entrada}</p>
      <div class="acciones">
        <a class="boton boton--primario" href="${r}vision/">Nuestra propuesta ${flecha()}</a>
        <a class="enlace-flecha" href="#participar">Cómo participar ${flecha('abajo')}</a>
      </div>
    </div>
    ${atractor(ctx)}
  </div>
</section>

<section class="seccion futuro" aria-labelledby="horizonte">
  <div class="envoltura portada__columnas">
    <h2 id="horizonte">${c.red.titulo}</h2>
    <div>
      ${parrafos(c.red.texto, ctx)}
      ${enlaceFlecha(`${r}vision/#contexto`, 'Investigación en la UP y la UTP')}
    </div>
  </div>
</section>

<section class="seccion" id="participar" aria-labelledby="participacion">
  <div class="envoltura portada__columnas">
    <div>
      <h2 id="participacion">${c.invitacion.titulo}</h2>
      <p>${c.invitacion.texto}</p>
      ${enlacePropuesta(ctx)}
    </div>
    <ul class="puertas">
      ${c.invitacion.enlaces.map(([texto, ruta]) => `<li>${enlaceFlecha(r + ruta, texto)}</li>`).join('')}
    </ul>
  </div>
</section>`;

  return { titulo: '', descripcion: '', cuerpo, clase: 'pagina-inicio' };
}
