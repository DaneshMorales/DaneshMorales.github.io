// Hace el icono del sitio y la imagen que aparece al compartir el enlace, en src/estatico/img/. Uso: npm run imagenes
//   favicon.svg, favicon-32.png y apple-touch-icon.png   la silueta del istmo
//   social.png (1200 × 630)                              la bandera, el nombre y el mapa de puntos de la portada
// Los PNG los fotografía Chrome (scripts/pdf/navegador.mjs). Si cambia el nombre o el lema, hay que volver a hacerlos.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { silueta } from '../../src/contenido/mapa-geometria.mjs';
import { bandera, mapaPuntos } from '../../src/plantillas/graficos.mjs';
import { sitio } from '../../src/contenido/sitio.mjs';
import { abrirNavegador } from '../pdf/navegador.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), IMG = path.join(RAIZ, 'src/estatico/img');
const AZUL = '#1547b0';

// La silueta mide 1000 × 419; en el icono ocupa casi todo el ancho y se engorda un poco para que se lea.
const icono = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200"><rect width="1200" height="1200" fill="${AZUL}"/><path transform="translate(70 335) scale(1.06 1.26)" d="${silueta}" fill="#fff" stroke="#fff" stroke-width="26" stroke-linejoin="round"/></svg>\n`;
writeFileSync(path.join(IMG, 'favicon.svg'), icono);

const letra = readFileSync(path.join(RAIZ, 'src/estatico/fuentes/alegreya-extrabold.woff2')).toString('base64');
const hoja = (estilo, cuerpo) => `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:A;src:url(data:font/woff2;base64,${letra})}html,body{margin:0}svg{display:block}${estilo}</style>${cuerpo}`;
const social = hoja(`body{width:1200px;height:630px;background:${AZUL};color:#fff;font-family:A;position:relative;overflow:hidden}
.bandera{position:absolute;left:64px;top:54px;width:96px;height:64px}
p{position:absolute;left:184px;top:54px;margin:0;font-size:29px;line-height:32px}
h1{position:absolute;left:62px;top:146px;margin:0;font-size:67px;line-height:1;letter-spacing:-.012em;white-space:nowrap}
.mapa{position:absolute;left:180px;top:238px;width:840px;overflow:visible}
.malla--gruesa{display:none}.m-lineas,.m-puntos,.m-error,.m-arreglo{fill:none;stroke-linecap:round;stroke-linejoin:round}
.m-lineas{stroke:#5b82d8}.m-puntos{stroke:#fff}.m-error{stroke:#ff6f67}.m-arreglo{stroke:#a9c4ff}.m-luz{fill:#fff}`,
`${bandera()}<p>${sitio.nombre.replace(' e ', ' e<br>')}</p><h1>${sitio.lema}</h1>${mapaPuntos({ titulo: '', descripcion: '' })}`);

const chrome = await abrirNavegador();
try {
  const foto = async (html, archivo, width, height) => { writeFileSync(path.join(IMG, archivo), await (await chrome.pagina(html)).foto({ x: 0, y: 0, width, height, scale: 1 })); console.log(`img/${archivo}: ${width} × ${height}`); };
  for (const [archivo, lado] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180]]) await foto(hoja(`svg{width:${lado}px;height:${lado}px}`, icono), archivo, lado, lado);
  await foto(social, 'social.png', 1200, 630);
} finally {
  await chrome.cerrar();
}
