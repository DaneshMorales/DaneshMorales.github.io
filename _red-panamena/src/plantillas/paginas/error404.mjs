// Se publica como 404.html. Sus enlaces usan la ruta base del sitio
// (no relativa), porque el servidor la muestra en cualquier dirección.
export const ruta = '404.html';

export function render({ raiz }) {
  return {
    titulo: 'Página no encontrada',
    descripcion: 'La página que busca no existe o cambió de lugar.',
    cuerpo: `<div class="caja portada">
  <h1>Esta página no existe</h1>
  <p class="entrada">Puede que la dirección esté mal escrita o que la página haya cambiado de lugar. El sitio tiene tres páginas: <a href="${raiz}">la propuesta</a>, <a href="${raiz}temas/">los temas de tesis</a> y <a href="${raiz}estudiantes/">la guía para estudiantes</a>.</p>
</div>`,
  };
}
