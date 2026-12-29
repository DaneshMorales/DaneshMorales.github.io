// Servidor local con recompilación automática. Uso: node scripts/dev.mjs
// Abre http://localhost:4321 (cambia el puerto con PUERTO=8080).
// Con EDITAR=1 (npm run editar) los textos se cambian tocándolos en la página. Los cambios esperan en cambios.json
// hasta que se pasan a los archivos con el botón de la página.

import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { watch } from 'node:fs';
import { readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { aplicar } from './textos.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(RAIZ, 'dist');
const PUERTO = Number(process.env.PUERTO || process.env.PORT || 4321);
const EDITAR = Boolean(process.env.EDITAR), CAMBIOS = path.join(RAIZ, 'cambios.json');

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};

function compilar() {
  // Se compila en un proceso aparte para que los cambios en los módulos de contenido se lean de nuevo.
  const r = spawnSync(process.execPath, [path.join(RAIZ, 'scripts', 'build.mjs')], { stdio: ['ignore', 'inherit', 'pipe'], encoding: 'utf8', env: { ...process.env, RUTA_BASE: '/', SALIDA: 'dist' } });
  if (r.stderr) console.error(r.stderr);
  return r.status ? r.stderr || 'El sitio no se pudo compilar.' : '';
}

compilar();

let pendiente, quieto = 0;
watch(path.join(RAIZ, 'src'), { recursive: true }, () => {
  if (Date.now() < quieto) return; // lo acaba de compilar edicion()
  clearTimeout(pendiente);
  pendiente = setTimeout(() => { console.log('Cambios detectados, recompilando…'); compilar(); }, 150);
});

// Lo que piden las páginas de la copia para editar (scripts/editar/editar.js)
async function edicion(req, que) {
  if (req.method === 'GET') return readFile(CAMBIOS, 'utf8').then(JSON.parse, () => []);
  let cuerpo = '';
  for await (const trozo of req) cuerpo += trozo;
  if (que === 'cambios') { await writeFile(CAMBIOS, `${JSON.stringify(JSON.parse(cuerpo), null, 2)}\n`); return true; }
  const { archivos, aMano, mensaje } = aplicar(await edicion({ method: 'GET' }));
  quieto = Date.now() + 5000;
  await Promise.all(archivos.map((a) => writeFile(a.ruta, a.ahora)));
  const error = compilar();
  if (error) { // si el sitio no se puede armar así, los archivos quedan como estaban
    await Promise.all(archivos.map((a) => writeFile(a.ruta, a.antes)));
    compilar();
    throw new Error(`No cambié nada, porque el sitio no se puede armar así. ${/^\w*Error: (.*)$/m.exec(error)?.[1] ?? error.split('\n')[0]}`);
  }
  await writeFile(CAMBIOS, `${JSON.stringify(aMano, null, 2)}\n`);
  return mensaje;
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (EDITAR && /^\/__(?:cambios|aplicar)$/.test(url.pathname)) {
    // Solo la propia página puede escribir: otra que esté abierta en el navegador no puede mandar esta cabecera
    const suya = /^(?:localhost|127\.0\.0\.1):/.test(req.headers.host) && (req.method === 'GET' || req.headers['x-editar']);
    const [estado, dice] = suya ? await edicion(req, url.pathname.slice(3)).then((r) => [200, JSON.stringify(r)], (e) => [500, e.message]) : [403, ''];
    res.writeHead(estado, { 'Content-Type': TIPOS['.html'], 'Cache-Control': 'no-store' }).end(dice);
    return;
  }
  let ruta = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  let archivo = path.join(DIST, ruta);
  if (!archivo.startsWith(DIST)) { res.writeHead(403).end(); return; }
  try {
    const info = await stat(archivo);
    if (info.isDirectory()) {
      if (!url.pathname.endsWith('/')) { res.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end(); return; }
      archivo = path.join(archivo, 'index.html');
    }
    const cuerpo = await readFile(archivo);
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(archivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(cuerpo);
  } catch {
    const cuerpo = await readFile(path.join(DIST, '404.html')).catch(() => 'No encontrado');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(cuerpo);
  }
}).listen(PUERTO, EDITAR ? '127.0.0.1' : undefined, () => {
  console.log(`\nSitio disponible en http://localhost:${PUERTO}/  (Ctrl+C para detener)\n`);
});
