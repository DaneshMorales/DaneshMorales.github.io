// La dirección de antes. Uso: npm run publicar, que arma el sitio y después esta carpeta.
// Hubo una versión en quantum-panama/, y sus enlaces ya circulan por WhatsApp y correo. Allí queda una página mínima por
// cada dirección, que lleva a la de ahora (`anteriores`, en contenido/sitio.mjs). Si alguien vuelve a compartir un enlace
// de esos, sale la misma imagen que con los nuevos.

import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitio, anteriores } from '../src/contenido/sitio.mjs';
import { esc } from '../src/plantillas/utilidades.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, '..', sitio.anterior.slice(1, -1));
const MARCA = '.generado-por-la-red-panamena', MARCAS = [MARCA, '.generado-por-quantum-panama'];

// Lo que va tras el # no llega al servidor ni pasa solo a la página nueva: lo pasa el programa. Sin JavaScript se va a la
// página, sin su parte.
const pagina = ([destino, partes = {}]) => {
  const url = (a) => `${sitio.rutaBase}${a}`, datos = JSON.stringify(Object.fromEntries(Object.entries(partes).map(([k, a]) => [k, url(a)])));
  return `<!doctype html>
<html lang="es-PA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Esta página cambió de lugar · ${esc(sitio.nombre)}</title>
<script>
var partes = ${datos}, parte = decodeURIComponent(location.hash.slice(1)), pagina = '${url(destino)}';
location.replace(partes[parte] || (parte && pagina.indexOf('#') < 0 ? pagina + '#' + parte : pagina));
</script>
<noscript><meta http-equiv="refresh" content="0; url=${esc(url(destino))}"></noscript>
<link rel="canonical" href="${esc(`${sitio.url}${url(destino.split('#')[0])}`)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(sitio.nombre)}">
<meta property="og:description" content="${esc(sitio.descripcion)}">
<meta property="og:image" content="${esc(`${sitio.url}${url('img/social.png')}`)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
</head>
<body>
<p>Esta página cambió de lugar. <a href="${esc(url(destino))}">Ir a la página nueva</a>.</p>
</body>
</html>
`;
};

const previo = await readdir(SALIDA).catch(() => []);
if (previo.length && !MARCAS.some((m) => previo.includes(m))) {
  console.error(`La carpeta ${SALIDA} no está vacía y no la generó este proyecto; no se borrará.`);
  process.exit(1);
}
await rm(SALIDA, { recursive: true, force: true });
for (const [de, a] of Object.entries(anteriores)) {
  await mkdir(path.join(SALIDA, de), { recursive: true });
  await writeFile(path.join(SALIDA, de, 'index.html'), pagina(a));
}
await writeFile(path.join(SALIDA, MARCA), `Carpeta generada con «npm run publicar» desde ${path.basename(RAIZ)}/. Solo lleva a ${sitio.rutaBase}. No la edites a mano: se borra en cada compilación.\n`);
console.log(`Dirección anterior en ${path.relative(process.cwd(), SALIDA)}/: ${Object.keys(anteriores).length} páginas que llevan a ${sitio.rutaBase}.`);
