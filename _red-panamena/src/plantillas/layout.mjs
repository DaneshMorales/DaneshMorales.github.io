// Documento HTML común: metadatos, cabecera con las pestañas, «Siguiente», cierre con el contacto, mapa del sitio y pie.

import { sitio, navegacion, mudanzas } from '../contenido/sitio.mjs';
import { contacto } from '../contenido/contacto.mjs';
import { puerta } from './puertas.mjs';
import { esc, fechaLarga, conRaiz } from './utilidades.mjs';

// Un texto que se deja vacío ('') no deja hueco en la página.
const sinHuecos = (html) => html.replace(/<(p|li|h[34]|dd)( class="[^"]*")?>\s*<\/\1>\n?/g, '').replace(/<li data-paso>\s*<\/li>/g, '<li data-paso hidden></li>');

const nombre = () => `<span${sitio.idiomaNombre ? ` lang="${esc(sitio.idiomaNombre)}"` : ''}>${esc(sitio.nombre)}</span>`;

// `publico`: 'universidades' (trato de usted) o 'estudiantes' (trato de tú).
// `guiones`: animaciones que usa la página (archivos de js/, sin la extensión). El movimiento al bajar,
// js/aparecer.js, va en todas.
export function documento(ctx, { titulo, descripcion, cuerpo, publico = 'universidades', guiones = [] }) {
  const tituloCompleto = titulo ? `${titulo} · ${sitio.nombre}` : `${sitio.nombre} · ${sitio.lema}`;
  const desc = descripcion || sitio.descripcion;
  const absoluta = sitio.url && ctx.ruta !== '404.html' ? `${sitio.url}${sitio.rutaBase}${ctx.ruta}` : '';
  const imagen = sitio.url ? `${sitio.url}${sitio.rutaBase}img/social.png?v=${ctx.versiones.social}` : '';

  return `<!doctype html>
<html lang="es-PA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tituloCompleto)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_PA">
<meta property="og:site_name" content="${esc(sitio.nombre)}">
<meta property="og:title" content="${esc(titulo || sitio.lema)}">
<meta property="og:description" content="${esc(desc)}">
${absoluta ? `<link rel="canonical" href="${esc(absoluta)}">\n<meta property="og:url" content="${esc(absoluta)}">\n` : '<meta name="robots" content="noindex">\n'}${imagen ? `<meta property="og:image" content="${esc(imagen)}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Mapa de Panamá con el título «${esc(sitio.lema)}».">\n<meta name="twitter:card" content="summary_large_image">\n` : ''}<link rel="icon" href="${ctx.raiz}img/favicon.svg?v=${ctx.versiones.icono}" type="image/svg+xml">
<link rel="icon" href="${ctx.raiz}img/favicon-32.png?v=${ctx.versiones.icono}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${ctx.raiz}img/apple-touch-icon.png?v=${ctx.versiones.icono}">
<link rel="preload" href="${ctx.raiz}fuentes/alegreya-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.raiz}fuentes/alegreya-extrabold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ctx.raiz}css/estilos.css?v=${ctx.versiones.css}">
<script src="${ctx.raiz}js/sitio.js?v=${ctx.versiones.js}" defer></script>
${['aparecer', ...guiones].map((g) => `<script type="module" src="${ctx.raiz}js/${g}.js?v=${ctx.versiones.js}"></script>\n`).join('')}</head>
<body${mudadas(ctx)}>
<a class="saltar" href="#contenido">Saltar al contenido</a>
${cabecera(ctx)}
<main id="contenido" tabindex="-1">
${sinHuecos(cuerpo)}
${siguiente(ctx)}</main>
${cierre(ctx, publico)}
</body>
</html>
`;
}

// Las partes que se mudaron a otra página. Lo que va tras el # no llega al servidor: manda js/sitio.js.
const mudadas = ({ ruta, raiz }) => (mudanzas[ruta] ? ` data-mudanzas="${esc(JSON.stringify(Object.fromEntries(Object.entries(mudanzas[ruta]).map(([de, a]) => [de, raiz + a]))))}"` : '');

// Al bajar, el nombre se va y las pestañas se quedan arriba. En teléfonos llevan el nombre corto.
function cabecera(ctx) {
  const enlaces = navegacion.map(({ ruta, texto, corto }) =>
    `<li><a href="${ctx.raiz}${ruta}"${ctx.ruta === ruta ? ' aria-current="page"' : ''}><span class="largo">${texto}</span><span class="corto">${corto}</span></a></li>`).join('');
  return `<header class="caja cabecera"><a class="nombre" href="${ctx.raiz}">${nombre()}</a></header>
<nav class="menu" aria-label="Páginas del sitio"><ul class="caja">${enlaces}</ul></nav>`;
}

function siguiente(ctx) {
  const sigue = navegacion.find((p) => p.ruta === ctx.ruta)?.sigue;
  return sigue ? `<nav class="caja seccion siguiente" aria-labelledby="siguiente">
<h2 id="siguiente">Siguiente</h2>
${puerta(ctx, sigue)}
</nav>
` : '';
}

const mapa = (ctx) => `<nav class="mapa-sitio" aria-label="Mapa del sitio"><ul>${navegacion.map(({ ruta, texto, partes }) =>
  `<li><a href="${ctx.raiz}${ruta}">${texto}</a><ul>${partes.map(([id, parte]) => `<li><a href="${ctx.raiz}${ruta}#${id}">${parte}</a></li>`).join('')}</ul></li>`).join('')}</ul></nav>`;

function cierre(ctx, publico) {
  const c = contacto[publico];
  const asunto = encodeURIComponent(c.asunto);
  const direccion = `${sitio.url}${sitio.rutaBase}${ctx.ruta === '404.html' ? '' : ctx.ruta}`;
  const mensaje = encodeURIComponent(`${c.compartir} ${direccion}`);
  return `<footer class="cierre" id="contacto">
  <div class="caja">
    <div class="cierre__rejilla">
      <div>
        <h2>${c.titulo}</h2>
        ${c.texto.map((p) => `<p>${conRaiz(p, ctx)}</p>`).join('\n        ')}
      </div>
      <div>
        <ul class="correos">
          ${contacto.personas.map((p) => `<li>${esc(p.nombre)}<br><a href="mailto:${esc(p.correo)}?subject=${asunto}">${esc(p.correo)}</a></li>`).join('\n          ')}
        </ul>
        ${sitio.whatsapp ? `<p><a class="boton boton--lleno" href="${esc(sitio.whatsapp)}">Entrar al grupo de WhatsApp</a></p>` : ''}
        ${sitio.url ? `<p><a class="boton" href="https://wa.me/?text=${mensaje}">Compartir por WhatsApp</a></p>` : ''}
      </div>
    </div>
    ${mapa(ctx)}
    <div class="pie">
      ${contacto.pie.map((p) => `<p>${conRaiz(p, ctx)}</p>`).join('\n      ')}
      <p>Última revisión: ${fechaLarga(sitio.revisado)}.</p>
    </div>
  </div>
</footer>`;
}

// Página mínima para las direcciones de la versión anterior del sitio.
export function redireccion(ctx, destino) {
  const [ruta, ancla] = destino.split('#');
  const url = `${ctx.raiz}${ruta}${ancla ? `#${ancla}` : ''}`;
  return `<!doctype html>
<html lang="es-PA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Esta página cambió de lugar · ${esc(sitio.nombre)}</title>
<meta http-equiv="refresh" content="0; url=${esc(url)}">
${sitio.url ? `<link rel="canonical" href="${esc(`${sitio.url}${sitio.rutaBase}${ruta}`)}">\n` : ''}</head>
<body>
<p>Esta página cambió de lugar. <a href="${esc(url)}">Ir a la página nueva</a>.</p>
</body>
</html>
`;
}
