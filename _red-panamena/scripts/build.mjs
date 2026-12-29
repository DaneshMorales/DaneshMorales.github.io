// Compila el sitio en dist/. Uso: node scripts/build.mjs
// Con EDITAR=1 sale la copia para editar, con cada texto señalado (scripts/textos.mjs).
// Sin dependencias: solo Node.js 18 o posterior.

import { mkdir, writeFile, rm, cp, readFile, readdir, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { editable } from './textos.mjs'; // va antes que las plantillas
import { sitio, navegacion } from '../src/contenido/sitio.mjs';
import { temas, grupos, otros } from '../src/contenido/temas.mjs';
import { referencias } from '../src/contenido/referencias.mjs';
import { documento } from '../src/plantillas/layout.mjs';
import * as inicio from '../src/plantillas/paginas/inicio.mjs';
import * as porQue from '../src/plantillas/paginas/por-que.mjs';
import * as oportunidades from '../src/plantillas/paginas/oportunidades.mjs';
import * as empezar from '../src/plantillas/paginas/empezar.mjs';
import * as error404 from '../src/plantillas/paginas/error404.mjs';
import * as carreras from '../src/plantillas/paginas/carreras.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ESTATICO = path.join(RAIZ, 'src', 'estatico');
// Carpeta de salida: dist/ para la vista local; SALIDA=../red-cuantica-panama para publicar.
const DIST = path.resolve(RAIZ, process.env.SALIDA || 'dist');
// Marca que identifica una carpeta generada por este script (y que, por tanto, se puede vaciar).
const MARCA = '.generado-por-la-red-panamena', MARCAS = [MARCA, '.generado-por-quantum-panama']; // la segunda, de antes
const EDITAR = Boolean(process.env.EDITAR);

// Los borradores se arman solo en la vista local. No salen en las pestañas: se abren por su dirección (carreras/).
const paginas = [inicio, porQue, oportunidades, empezar, error404], borradores = process.env.PUBLICAR ? [] : [carreras];

// --- Validación del contenido -------------------------------------------
function validar() {
  const errores = [];
  const slugs = new Set();
  for (const t of temas) {
    if (slugs.has(t.slug)) errores.push(`Slug repetido: ${t.slug}`);
    slugs.add(t.slug);
    if (!/^[a-z0-9-]+$/.test(t.slug)) errores.push(`Slug no válido: ${t.slug}`);
    for (const campo of ['titulo', 'pregunta', 'idea', 'sintesis', 'investigacion', 'necesitas']) {
      if (!t[campo]) errores.push(`Tema ${t.slug}: falta «${campo}»`);
    }
    if (!grupos.some((g) => g.clave === t.grupo)) errores.push(`Tema ${t.slug}: grupo desconocido «${t.grupo}»`);
    if (!t.referencias?.length) errores.push(`Tema ${t.slug}: no tiene lecturas`);
  }
  for (const t of [...temas, ...otros]) t.referencias.forEach((k) => referencias[k] || errores.push(`Tema ${t.slug}: referencia desconocida «${k}»`));
  for (const { ruta, sigue } of navegacion) for (const r of [ruta, sigue]) if (r && !paginas.some((p) => p.ruta === r)) errores.push(`El mapa del sitio nombra «${r}», que no es una página`);
  if (errores.length) {
    console.error(`El contenido tiene ${errores.length} error(es):\n  - ${errores.join('\n  - ')}`);
    process.exit(1);
  }
}

// --- Utilidades ------------------------------------------------------------
const huella = async (...archivos) => {
  const h = createHash('sha256');
  for (const a of archivos) h.update(await readFile(path.join(ESTATICO, a)));
  return h.digest('hex').slice(0, 10);
};

async function archivosEn(dir, base = dir) {
  const salida = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) salida.push(...await archivosEn(p, base));
    else if (!e.name.startsWith('.')) salida.push(path.relative(base, p).split(path.sep).join('/'));
  }
  return salida;
}

const raizRelativa = (ruta) => '../'.repeat(ruta.split('/').filter(Boolean).length) || './';

// Los programas que piden las páginas y los que piden esos programas
function pedidosPor(html) {
  const pedidos = new Set([...html.matchAll(/src="[^"]*(js\/[\w-]+\.js)/g)].map((m) => m[1]));
  for (const rel of pedidos) for (const m of readFileSync(path.join(ESTATICO, rel), 'utf8').matchAll(/from '\.\/([\w-]+\.js)'/g)) pedidos.add(`js/${m[1]}`);
  return pedidos;
}

async function escribir(rel, contenido) {
  const destino = path.join(DIST, rel);
  await mkdir(path.dirname(destino), { recursive: true });
  await writeFile(destino, contenido);
}

// --- Compilación -------------------------------------------------------------
async function construir() {
  validar();
  const rutaBase = process.env.RUTA_BASE || sitio.rutaBase || '/';
  if (!rutaBase.startsWith('/') || !rutaBase.endsWith('/')) {
    console.error(`La ruta base debe empezar y terminar en «/»: ${rutaBase}`);
    process.exit(1);
  }
  sitio.rutaBase = rutaBase;

  // Solo se vacía una carpeta de salida que generó este mismo script.
  if (DIST === RAIZ || RAIZ.startsWith(DIST + path.sep)) {
    console.error(`La carpeta de salida no puede contener el proyecto: ${DIST}`);
    process.exit(1);
  }
  const previo = await readdir(DIST).catch(() => []);
  if (previo.length && !MARCAS.some((m) => previo.includes(m))) {
    console.error(`La carpeta de salida ${DIST} no está vacía y no la generó este script; no se borrará.`);
    process.exit(1);
  }

  const guiones = (await archivosEn(path.join(ESTATICO, 'js'), ESTATICO)).sort();
  const versiones = {
    css: await huella('css/estilos.css', 'css/carreras.css'),
    js: await huella(...guiones),
    social: await huella('img/social.png'),
    icono: await huella('img/favicon.svg'),
  };
  // Materiales disponibles: las páginas solo enlazan descargas que existen.
  const materiales = new Map();
  for (const rel of await archivosEn(path.join(ESTATICO, 'materiales'), ESTATICO)) {
    materiales.set(rel, (await stat(path.join(ESTATICO, rel))).size);
  }

  // Las páginas se generan antes de vaciar la carpeta: si algo falla, la versión anterior sigue en pie.
  const salida = [], rutas = [];
  for (const pagina of [...paginas, ...borradores]) {
    const es404 = pagina.ruta === '404.html';
    const ctx = { ruta: pagina.ruta, raiz: es404 ? rutaBase : raizRelativa(pagina.ruta), versiones, materiales, editar: EDITAR };
    const html = documento(ctx, pagina.render(ctx));
    salida.push([es404 ? '404.html' : `${pagina.ruta}index.html`, EDITAR ? editable(html, ctx) : html]);
    if (!es404 && paginas.includes(pagina)) rutas.push(pagina.ruta);
  }
  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
  await cp(ESTATICO, DIST, { recursive: true, filter: (src) => !path.basename(src).startsWith('.') });
  if (EDITAR) await cp(path.join(RAIZ, 'scripts', 'editar'), path.join(DIST, 'editar'), { recursive: true });
  await escribir(MARCA, `Carpeta generada con «npm run publicar» desde ${path.basename(RAIZ)}/. No la edites a mano: se borra en cada compilación.\n`);
  // Los módulos se importan entre sí con la misma versión, para que el navegador no mezcle archivos viejos y nuevos.
  const pedidos = pedidosPor(salida.map(([, html]) => html).join(''));
  for (const rel of guiones) {
    if (!borradores.length && !pedidos.has(rel)) { await rm(path.join(DIST, rel)); continue; } // solo lo usa un borrador
    const codigo = await readFile(path.join(DIST, rel), 'utf8');
    await escribir(rel, codigo.replace(/(from '\.\/[\w-]+\.js)'/g, `$1?v=${versiones.js}'`));
  }
  if (!borradores.length) await rm(path.join(DIST, 'css', 'carreras.css'));
  for (const [rel, html] of salida) await escribir(rel, html);

  // sitemap.xml solo con dominio; robots.txt solo si el sitio ocupa la raíz del dominio
  // (los buscadores no lo leen en un subdirectorio).
  if (sitio.url) {
    const base = `${sitio.url}${rutaBase}`;
    await escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rutas.map((r) => `  <url><loc>${base}${r}</loc><lastmod>${sitio.revisado}</lastmod></url>`).join('\n')}\n</urlset>\n`);
    if (rutaBase === '/') await escribir('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
  }

  console.log(`Sitio compilado en ${path.relative(process.cwd(), DIST) || '.'}/: ${rutas.length} páginas${borradores.length ? `, ${borradores.length} borrador` : ''} y 404.html (ruta base «${rutaBase}»).`);
}

await construir();
