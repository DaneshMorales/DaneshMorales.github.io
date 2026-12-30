// Funciones auxiliares compartidas por las plantillas.

const ENTIDADES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

// Escapa texto para usarlo dentro de HTML o de un atributo.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ENTIDADES[c]);

// Quita etiquetas HTML (para títulos y descripciones).
export const texto = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const formatoFecha = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const fechaLarga = (iso) => formatoFecha.format(new Date(`${iso}T00:00:00Z`));

// Une fragmentos de HTML, ignorando los vacíos.
export const unir = (partes, sep = '') => partes.filter(Boolean).join(sep);

// Sustituye {{raiz}} en los textos por la ruta a la raíz del sitio, para poder enlazar entre páginas.
// De paso, evita que siglas como C-TASC se partan en el guion al final de una línea.
export const conRaiz = (html, ctx) => String(html ?? '').replaceAll('{{raiz}}', ctx.raiz).replace(/\b(?:C-TASC|QC3AI-LA)\b(?![^<]*>)/g, '<span class="junto">$&</span>');

// Párrafos a partir de un texto o una lista de textos. En la copia para editar, `data-mas` dice que caben más.
export const parrafos = (valor, ctx, poner = conRaiz) => [].concat(valor ?? []).filter(Boolean).map((p) => `<p${ctx.editar ? ' data-mas' : ''}>${poner(p, ctx)}</p>`).join('\n');

// Enlace a otro sitio. `lang` indica el idioma de la página de destino.
export const enlace = (url, contenido, { lang = '' } = {}) =>
  `<a href="${esc(url)}"${lang ? ` hreflang="${lang}"` : ''}>${contenido}</a>`;

// Un chat de WhatsApp con ese número, escrito con espacios y con el código del país.
export const enlaceWhatsapp = (telefono) => `https://wa.me/${telefono.replace(/\D/g, '')}`;

export const tamanoArchivo = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
