// Copia del sitio para abrirla en Claude antes de publicarlo, con los textos listos para editar. Uso: npm run vista
// Queda en vista/. En Claude cada página es un archivo suelto y no hay carpetas, así que se reescriben los enlaces.
// No toca el sitio publicado.

import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitio, navegacion } from '../src/contenido/sitio.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SALIDA = path.join(RAIZ, 'vista');
const PUBLICO = `${sitio.url}${sitio.rutaBase}`;
const TITULO = 'Quantum Panama: orden nuevo, para editar';
const RESUMEN = 'Copia privada del sitio de la Red Panameña de Computación e Información Cuántica, con las páginas en un orden nuevo. La portada es corta y lleva a «Por qué cuántica», «Por carrera», «Temas de tesis», «Cómo empezar» y «La propuesta». El botón «Editar los textos» permite tocar una frase para cambiarla, quitarla o añadir otra; los cambios se guardan solos y se ven en una lista. Fondo blanco, azul y rojo.';

// Página del sitio → archivo de la copia
const PAGINAS = Object.fromEntries([['', 'index.html'], ...navegacion.map((p) => [p.ruta, `${p.ruta.slice(0, -1)}.html`])]);

const origen = mkdtempSync(path.join(tmpdir(), 'vista-'));
const r = spawnSync(process.execPath, [path.join(RAIZ, 'scripts', 'build.mjs')], { stdio: 'inherit', env: { ...process.env, EDITAR: '1', SALIDA: origen } });
if (r.status) process.exit(r.status);
rmSync(SALIDA, { recursive: true, force: true });
mkdirSync(SALIDA, { recursive: true });

const sinVersion = (t) => t.replace(/(\.(?:js|css|svg|png|woff2))\?v=[0-9a-f]+/g, '$1');
const usados = new Set();
const destino = (desde, ref) => {
  if (/^(?:#|https?:|mailto:|data:)/.test(ref)) return ref;
  const [ruta, ancla] = ref.split('#'), lugar = path.posix.join('/', desde, ruta).slice(1), cola = ancla === undefined ? '' : `#${ancla}`;
  if (lugar in PAGINAS) return PAGINAS[lugar] + cola;
  if (lugar.endsWith('.pdf')) return PUBLICO + lugar; // los PDF ya están en el sitio publicado
  if (!existsSync(path.join(origen, lugar))) throw new Error(`No existe ${lugar} (en ${desde || 'la portada'}: ${ref})`);
  usados.add(lugar);
  return lugar;
};

for (const [desde, archivo] of Object.entries(PAGINAS)) {
  const html = sinVersion(readFileSync(path.join(origen, desde, 'index.html'), 'utf8'))
    .replace(/\b(href|src)="([^"]*)"/g, (_, a, ref) => `${a}="${destino(desde, ref)}"`)
    .replace(/data-mudanzas="([^"]*)"/, (_, m) => `data-mudanzas="${m.replace(/(&quot;:&quot;)([^&]*)/g, (__, dos, ref) => dos + destino(desde, ref))}"`)
    .replace(/(id="textos">)(.*?)(<\/script>)/s, (_, a, datos, z) => `${a}${JSON.stringify({ ...JSON.parse(datos), raiz: '', rutas: PAGINAS }).replace(/</g, '\\u003c')}${z}`)
    // Las etiquetas para redes y buscadores apuntan al sitio publicado
    .replace(/<meta (?:property="og:|name="twitter:)[^>]*>\n?/g, '').replace(/<link rel="canonical"[^>]*>\n?/, '');
  writeFileSync(path.join(SALIDA, archivo), desde ? html : html.replace(/<title>[^<]*<\/title>/, `<title>${TITULO}</title>\n<meta name="claude:search" content="${RESUMEN}">`));
}

// Los archivos que piden las páginas, y los que piden esos archivos
for (const f of usados) {
  const copia = path.join(SALIDA, f);
  mkdirSync(path.dirname(copia), { recursive: true });
  if (!/\.(?:js|css|svg)$/.test(f)) { cpSync(path.join(origen, f), copia); continue; }
  const t = sinVersion(readFileSync(path.join(origen, f), 'utf8'));
  writeFileSync(copia, t);
  for (const [, otro] of t.matchAll(f.endsWith('.js') ? /from '(\.[^']+)'/g : /url\(([^)"']+)\)/g)) usados.add(path.posix.join(path.posix.dirname(f), otro));
}
cpSync(path.join(origen, 'fuentes', 'LICENCIA-Alegreya.txt'), path.join(SALIDA, 'fuentes', 'LICENCIA-Alegreya.txt'));
rmSync(origen, { recursive: true, force: true });
console.log(`Copia lista en ${path.relative(process.cwd(), SALIDA)}/: ${Object.keys(PAGINAS).length} páginas y ${usados.size + 1} archivos.`);
