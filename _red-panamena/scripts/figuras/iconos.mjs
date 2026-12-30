// Hace los iconos del sitio, la imagen que aparece al compartir el enlace y el logo suelto. Uso: npm run imagenes
//   src/estatico/img/   favicon.svg, favicon-32.png y apple-touch-icon.png   el logo en un cuadrado blanco
//                       social.png (1200 × 630)                              el logo, el nombre y el mapa de puntos
//   logo/               logo.svg, logo-sobre-azul.svg y logo-perfil.png      para afiches, presentaciones y redes; no se publica
// El logo está en src/plantillas/graficos.mjs. Los PNG los fotografía Chrome (scripts/pdf/navegador.mjs).
// Si cambia el logo, el nombre o el lema, hay que volver a hacerlos.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { logo, logoCuadrado, SOBRE_AZUL, mapaPuntos } from '../../src/plantillas/graficos.mjs';
import { sitio } from '../../src/contenido/sitio.mjs';
import { abrirNavegador } from '../pdf/navegador.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), IMG = path.join(RAIZ, 'src/estatico/img'), LOGO = path.join(RAIZ, 'logo');
const suelto = (svg) => `${svg.replace(/<svg[^>]*?viewBox=("[^"]*")[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox=$1>')}\n`;
const guardar = (carpeta, archivo, datos) => { mkdirSync(carpeta, { recursive: true }); writeFileSync(path.join(carpeta, archivo), datos); console.log(`${path.relative(RAIZ, carpeta)}/${archivo}`); };

guardar(IMG, 'favicon.svg', suelto(logoCuadrado({ redondo: 10 })));
guardar(LOGO, 'logo.svg', suelto(logo()));
guardar(LOGO, 'logo-sobre-azul.svg', suelto(logo(SOBRE_AZUL)));

const letra = readFileSync(path.join(RAIZ, 'src/estatico/fuentes/alegreya-extrabold.woff2')).toString('base64');
const hoja = (estilo, cuerpo) => `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:A;src:url(data:font/woff2;base64,${letra})}html,body{margin:0}svg{display:block}${estilo}</style>${cuerpo}`;
const social = hoja(`body{width:1200px;height:630px;background:#1547b0;color:#fff;font-family:A;position:relative;overflow:hidden}
.logo{position:absolute;left:62px;top:52px;width:128px}
p{position:absolute;left:212px;top:54px;margin:0;max-width:13.8em;font-size:31px;line-height:33px}
h1{position:absolute;left:62px;top:146px;margin:0;font-size:67px;line-height:1;letter-spacing:-.012em;white-space:nowrap}
.mapa{position:absolute;left:180px;top:238px;width:840px;overflow:visible}
.malla--gruesa{display:none}.m-lineas,.m-puntos,.m-error,.m-arreglo{fill:none;stroke-linecap:round;stroke-linejoin:round}
.m-lineas{stroke:#5b82d8}.m-puntos{stroke:#fff}.m-error{stroke:#ff6f67}.m-arreglo{stroke:#a9c4ff}.m-luz{fill:#fff}`,
`${logo(SOBRE_AZUL)}<p>${sitio.nombre}</p><h1>${sitio.lema}</h1>${mapaPuntos({ titulo: '', descripcion: '' })}`);

const chrome = await abrirNavegador();
try {
  const foto = async (carpeta, archivo, html, width, height) => guardar(carpeta, archivo, await (await chrome.pagina(html)).foto({ x: 0, y: 0, width, height, scale: 1 }));
  const cuadrado = (lado, svg) => hoja(`svg{width:${lado}px;height:${lado}px}`, svg);
  await foto(IMG, 'favicon-32.png', cuadrado(32, logoCuadrado()), 32, 32);
  await foto(IMG, 'apple-touch-icon.png', cuadrado(180, logoCuadrado({ aire: 5 })), 180, 180);
  // Las fotos de perfil se recortan en círculo: el logo ocupa tres cuartos del ancho
  await foto(LOGO, 'logo-perfil.png', hoja('body{width:1080px;height:1080px;display:grid;place-items:center;background:#fff}svg{width:800px}', logo()), 1080, 1080);
  await foto(IMG, 'social.png', social, 1200, 630);
} finally {
  await chrome.cerrar();
}
