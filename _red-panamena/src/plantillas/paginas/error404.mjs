// Se publica como 404.html. Sus enlaces usan la ruta base del sitio
// (no relativa), porque el servidor la muestra en cualquier dirección.
import { navegacion } from '../../contenido/sitio.mjs';

export const ruta = '404.html';

export function render({ raiz }) {
  return {
    titulo: 'Página no encontrada',
    descripcion: 'La página que buscas no existe o cambió de lugar.',
    cuerpo: `<div class="caja portada">
  <h1>Esta página no existe</h1>
  <p class="entrada">Puede que la dirección esté mal escrita o que la página haya cambiado de lugar. Estas son las que hay:</p>
  <ul class="accesos">${[{ ruta: '', texto: 'Portada' }, ...navegacion].map((p) => `<li><a href="${raiz}${p.ruta}">${p.texto}</a></li>`).join('')}</ul>
</div>`,
  };
}
