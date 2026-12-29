// Comprueba el sitio compilado en dist/. Uso:
//   node scripts/check.mjs              enlaces internos, anclas y metadatos
//   node scripts/check.mjs --externos   además, comprueba los enlaces externos
// Con SALIDA=../quantum-panama comprueba la versión publicada en lugar de dist/.

import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitio, mudanzas } from '../src/contenido/sitio.mjs';
import { textosPorQue } from '../src/contenido/textos-por-que.mjs';
import * as publicaciones from '../src/contenido/publicaciones.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(RAIZ, process.env.SALIDA || 'dist');
const externos = process.argv.includes('--externos');

async function htmlEn(dir) {
  const salida = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) salida.push(...await htmlEn(p));
    else if (e.name.endsWith('.html')) salida.push(p);
  }
  return salida;
}

const existe = (p) => stat(p).then(() => true, () => false);
const atributos = (html, nombre) => [...html.matchAll(new RegExp(`\\s${nombre}="([^"]*)"`, 'g'))].map((m) => m[1].replaceAll('&amp;', '&'));
const ids = (html) => new Set(atributos(html, 'id'));

// Las redirecciones de la versión anterior solo tienen que apuntar a algo que exista.
const esRedireccion = (html) => /<meta http-equiv="refresh"/.test(html);

const errores = [];
const avisos = [];
const titulos = new Map();
const urlsExternas = new Map();
const paginas = await htmlEn(DIST);
let normales = 0;
const cache = new Map();
const leer = async (p) => { if (!cache.has(p)) cache.set(p, await readFile(p, 'utf8')); return cache.get(p); };

for (const archivo of paginas) {
  const rel = path.relative(DIST, archivo);
  const html = await leer(archivo);
  const es404 = rel === '404.html';

  // Metadatos básicos
  if (!esRedireccion(html)) {
    normales += 1;
    const titulo = html.match(/<title>([^<]*)<\/title>/)?.[1];
    if (!titulo) errores.push(`${rel}: falta <title>`);
    else if (titulos.has(titulo)) errores.push(`${rel}: título repetido con ${titulos.get(titulo)}`);
    else titulos.set(titulo, rel);
    if (!/<meta name="description" content="[^"]{40,}"/.test(html)) errores.push(`${rel}: falta una meta descripción suficiente`);
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) errores.push(`${rel}: tiene ${h1} elementos <h1>`);
    // Los títulos no saltan niveles (h2 → h4).
    const niveles = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    niveles.forEach((n, i) => { if (i && n > niveles[i - 1] + 1) errores.push(`${rel}: un <h${n}> sigue a un <h${niveles[i - 1]}>`); });
  }
  if (!/<html lang="es(-PA)?"/.test(html)) errores.push(`${rel}: falta lang="es"`);
  for (const img of html.match(/<img\b[^>]*>/g) || []) if (!/\salt="/.test(img)) errores.push(`${rel}: imagen sin alt`);
  for (const id of atributos(html, 'id')) if (html.split(`id="${id}"`).length > 2) errores.push(`${rel}: id repetido «${id}»`);
  if (/<button\b(?![^>]*type=)/.test(html)) errores.push(`${rel}: <button> sin type`);

  // Enlaces y recursos
  const refs = [...atributos(html, 'href'), ...atributos(html, 'src')];
  for (const ref of refs) {
    if (/^(mailto:|tel:|data:)/.test(ref)) continue;
    // Las direcciones del propio sitio no se abren: puede que aún no esté publicado.
    if (/^https?:\/\//.test(ref)) { if (!ref.startsWith(sitio.url) && !urlsExternas.has(ref)) urlsExternas.set(ref, rel); continue; }
    if (es404) continue; // usa rutas absolutas desde la ruta base; se comprueba al publicar
    const [sinAncla, ancla] = ref.split('#');
    const limpio = sinAncla.split('?')[0];
    let destino = limpio ? path.resolve(path.dirname(archivo), limpio) : archivo;
    if (limpio.endsWith('/') || (await existe(destino) && (await stat(destino)).isDirectory())) destino = path.join(destino, 'index.html');
    if (!destino.startsWith(DIST)) { errores.push(`${rel}: enlace fuera del sitio «${ref}»`); continue; }
    if (!await existe(destino)) { errores.push(`${rel}: enlace roto «${ref}»`); continue; }
    if (ancla && destino.endsWith('.html') && !ids(await leer(destino)).has(ancla)) errores.push(`${rel}: ancla inexistente «${ref}»`);
  }
}

// Las partes que se mudaron tienen que haber salido de una página y estar en la otra.
for (const [de, partes] of Object.entries(mudanzas)) for (const [parte, a] of Object.entries(partes)) {
  const [ruta, ancla] = a.split('#');
  if (ids(await leer(path.join(DIST, de, 'index.html'))).has(parte)) errores.push(`sitio.mjs: «${parte}» sigue en ${de || 'la portada'}, así que no se mudó`);
  if (ancla && !ids(await leer(path.join(DIST, ruta, 'index.html'))).has(ancla)) errores.push(`sitio.mjs: «${parte}» se mudó a «${a}», que no existe`);
}

// Las cifras escritas a mano en los textos tienen que ser las de los datos que dibujan las gráficas.
{
  const { desde, articulos, todas, paises } = publicaciones, dinero = textosPorQue.dinero.figura;
  const miles = (n) => n.toLocaleString('en-US'), veces = (serie) => (serie.at(-1) / serie[2005 - desde]).toFixed(1);
  const anio = desde + articulos.length - 1, total = miles(articulos.at(-1)), monto = miles(dinero.serie.at(-1));
  const cuantos = Object.values(paises).filter((s) => !s.endsWith(' 0')).length;
  const revisar = (archivo, objeto, frases) => {
    const texto = JSON.stringify(objeto);
    for (const f of frases) if (!texto.includes(f)) errores.push(`${archivo}: según los datos debería decir «${f}»`);
  };
  revisar('textos-por-que.mjs', textosPorQue, [
    `se multiplicaron por ${veces(articulos)}`, `todas las ciencias juntas, por ${veces(todas)}`, `${total} en ${anio}`, `en ${anio}, ${cuantos}`,
    `recibieron ${monto} millones`, `${monto} en ${dinero.desde + dinero.serie.length - 1}`,
  ]);
}

if (externos) {
  console.log(`Comprobando ${urlsExternas.size} enlaces externos…`);
  const agente = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
  const comprobar = async ([url, origen]) => {
    for (const metodo of ['HEAD', 'GET']) {
      try {
        const r = await fetch(url, { method: metodo, redirect: 'follow', headers: { 'User-Agent': agente }, signal: AbortSignal.timeout(20000) });
        if (r.ok) return;
        if (metodo === 'GET') {
          // Algunos sitios bloquean peticiones automáticas aunque funcionen en el navegador.
          ([401, 403, 429, 503].includes(r.status) ? avisos : errores).push(`${origen}: ${url} respondió ${r.status}`);
        }
      } catch (e) {
        if (metodo === 'GET') errores.push(`${origen}: ${url} no respondió (${e.cause?.code || e.name})`);
      }
    }
  };
  const cola = [...urlsExternas];
  await Promise.all(Array.from({ length: 6 }, async () => { while (cola.length) await comprobar(cola.shift()); }));
}

for (const a of avisos) console.warn(`Aviso: ${a}`);
if (errores.length) {
  console.error(`\n${errores.length} problema(s):\n  - ${errores.join('\n  - ')}`);
  process.exit(1);
}
console.log(`Correcto: ${normales} páginas y ${paginas.length - normales} redirecciones revisadas${externos ? `, ${urlsExternas.size} enlaces externos` : ''}.`);
