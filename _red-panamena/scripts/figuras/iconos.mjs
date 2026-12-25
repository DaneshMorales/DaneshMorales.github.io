// Genera el icono del sitio (src/estatico/img/favicon.svg) y las páginas que se
// fotografían para hacer los PNG: el icono, con la silueta del istmo, y la imagen que aparece al
// compartir el enlace, con el mapa de puntos de la portada.
// Uso: node scripts/figuras/iconos.mjs [carpeta-para-las-páginas]
//
// Los PNG son capturas de esas páginas, hechas con cualquier navegador:
//   icono.html a 32 × 32 (favicon-32.png) y a 180 × 180 (apple-touch-icon.png)
//   social.html a 1200 × 630 (social.png)

import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { silueta } from '../../src/contenido/mapa-geometria.mjs';
import { mapaPuntos } from '../../src/plantillas/graficos.mjs';
import { sitio } from '../../src/contenido/sitio.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const AZUL = '#1547b0';

// La silueta mide 1000 × 419; en el icono ocupa casi todo el ancho y se engorda un poco para que se lea.
const icono = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200"><rect width="1200" height="1200" fill="${AZUL}"/><path transform="translate(70 335) scale(1.06 1.26)" d="${silueta}" fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round"/></svg>\n`;
writeFileSync(path.join(RAIZ, 'src/estatico/img/favicon.svg'), icono);

const destino = process.argv[2];
if (destino) {
  mkdirSync(destino, { recursive: true });
  const fuentes = path.join(RAIZ, 'src/estatico/fuentes');
  const base = 'html,body{margin:0;height:100%}svg{display:block}';
  writeFileSync(path.join(destino, 'icono.html'), `<!doctype html><meta charset="utf-8"><style>${base}svg{width:100vw;height:100vh}</style>${icono}`);
  writeFileSync(path.join(destino, 'social.html'), `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:A;src:url(alegreya-extrabold.woff2)}
${base}body{background:#0b1a40;color:#fff;font:800 80px/1.02 A;letter-spacing:-.012em;position:relative;overflow:hidden}
p{position:absolute;left:64px;top:46px;margin:0;font-size:32px;letter-spacing:-.005em;color:#c5cfe8}
h1{position:absolute;left:62px;top:96px;margin:0;font-size:66px;white-space:nowrap}
svg{position:absolute;left:142px;top:198px;width:916px;overflow:visible}
.malla--gruesa{display:none}.m-lineas,.m-puntos,.m-error,.m-arreglo{fill:none;stroke-linecap:round;stroke-linejoin:round}
.m-lineas{stroke:#2b4891}.m-puntos{stroke:#c9d7ff}.m-error{stroke:#ff5a52}.m-arreglo{stroke:#5b8cff}.m-luz{fill:#fff}
</style><p>${sitio.nombre}</p><h1>${sitio.lema}</h1>${mapaPuntos({ titulo: '', descripcion: '' })}`);
  console.log(`Páginas en ${destino}. Copie ahí ${path.join(fuentes, 'alegreya-extrabold.woff2')} antes de capturar social.html.`);
}
