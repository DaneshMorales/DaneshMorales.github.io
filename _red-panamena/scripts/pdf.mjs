// Hace los dos PDF que ofrece la web y los guarda en src/estatico/materiales/:
//   resumen-red-panamena.pdf      cuatro hojas para compartir por WhatsApp y redes
//   temas-de-investigacion.pdf    los nueve temas, con sus referencias, en cuatro hojas
//
// Uso: npm run pdf               (los dos)
//      npm run pdf -- resumen    (uno: resumen o temas)
//      npm run pdf -- imagenes   (los dos, y el resumen en imágenes de 1080 × 1350 en redes/, que no se publica)
// Necesita Chrome, Edge, Brave o Chromium. Los textos están en src/contenido/pdf-resumen.mjs y pdf-temas.mjs.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { documentos, huella } from './pdf/hojas.mjs';
import { abrirNavegador } from './pdf/navegador.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), HECHOS = path.join(RAIZ, 'scripts/pdf/hechos.json');
const pedidos = process.argv.slice(2), claves = Object.keys(documentos).filter((k) => !pedidos.some((p) => p in documentos) || pedidos.includes(k));
const raro = pedidos.find((p) => !(p in documentos) && p !== 'imagenes');
if (raro) { console.error(`No sé hacer «${raro}». Puede ser: ${Object.keys(documentos).join(', ')} o imagenes.`); process.exit(1); }

const hechos = existsSync(HECHOS) ? JSON.parse(readFileSync(HECHOS, 'utf8')) : {};
const chrome = await abrirNavegador();
try {
  for (const clave of claves) {
    const d = documentos[clave], hoja = await chrome.pagina(d.html());
    // Lo que no cabe en su hoja se cortaría sin avisar
    const sobra = await hoja.medir('[...document.querySelectorAll(".hoja")].map((h) => { const fin = h.getBoundingClientRect().bottom - parseFloat(getComputedStyle(h).paddingBottom); return Math.round(Math.max(...[...h.children].filter((e) => !e.matches(".piepagina")).map((e) => e.getBoundingClientRect().bottom)) - fin); })');
    sobra.forEach((n, i) => { if (n > 1) { console.error(`${path.basename(d.archivo)}: a la hoja ${i + 1} le sobran ${n} puntos de texto. Acorta algo.`); process.exitCode = 1; } });
    const pdf = await hoja.pdf(), paginas = [...pdf.toString('latin1').matchAll(/\/Type\s*\/Page\b(?!s)/g)].length;
    if (paginas !== d.paginas) { console.error(`${path.basename(d.archivo)}: salieron ${paginas} hojas y deberían ser ${d.paginas}.`); process.exitCode = 1; }
    const salida = path.join(RAIZ, 'src/estatico', d.archivo);
    mkdirSync(path.dirname(salida), { recursive: true });
    writeFileSync(salida, pdf);
    hechos[clave] = huella(clave);
    console.log(`${path.basename(d.archivo)}: ${paginas} hojas, ${Math.round(pdf.length / 1024)} KB.`);
    if (clave === 'resumen' && pedidos.includes('imagenes')) {
      mkdirSync(path.join(RAIZ, 'redes'), { recursive: true });
      for (let i = 0; i < d.paginas; i++) writeFileSync(path.join(RAIZ, 'redes', `resumen-${i + 1}.png`), await hoja.foto({ x: 0, y: i * d.alto, width: d.ancho, height: d.alto, scale: 1080 / d.ancho }));
      console.log(`redes/: ${d.paginas} imágenes de 1080 × 1350.`);
    }
  }
  writeFileSync(HECHOS, `${JSON.stringify(hechos, null, 2)}\n`);
} finally {
  await chrome.cerrar();
}
