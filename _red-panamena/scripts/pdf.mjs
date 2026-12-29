// Hace los dos PDF que ofrece la web y los guarda en src/estatico/materiales/:
//   temas-tesis-informacion-cuantica.pdf   los temas, con los textos de src/contenido/temas.mjs
//   propuesta-red-panamena.pdf             la propuesta en dos páginas, escrita en pdf/propuesta.tex
//
// Uso: npm run pdf            (los dos)
//      npm run pdf -- temas   (uno: temas o propuesta)
// Necesita LuaLaTeX con las letras Alegreya y Alegreya Sans (vienen en TeX Live completo).

import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tikz, tex } from './pdf/tikz.mjs';
import { mapaPuntos, transistor, dosQubits, toro, dosRuidos, dosEsferas, circuitoRepeticion } from '../src/plantillas/graficos.mjs';
import { grupos, temas, otros } from '../src/contenido/temas.mjs';
import { referencias } from '../src/contenido/referencias.mjs';
import { textosTemas as t } from '../src/contenido/textos-temas.mjs';
import { contacto } from '../src/contenido/contacto.mjs';
import { propuesta } from '../src/contenido/propuesta.mjs';

const aqui = dirname(fileURLToPath(import.meta.url)), materiales = join(aqui, '../src/estatico/materiales');
const PULGADA = 72.27;
const fecha = new Intl.DateTimeFormat('es-PA', { month: 'long', year: 'numeric', timeZone: 'America/Panama' }).format(new Date());
const mes = fecha[0].toUpperCase() + fecha.slice(1);

const referencia = (clave) => {
  const r = referencias[clave];
  const donde = r.arxiv ? ['https://arxiv.org/abs/' + r.arxiv, 'arXiv:' + r.arxiv] : r.doi ? ['https://doi.org/' + r.doi, 'doi:' + r.doi] : [r.url, new URL(r.url).host];
  return [`${tex(r.autores)}${r.anio ? ` (${r.anio})` : ''}.`, `\\textit{${tex(r.titulo)}}.`, r.fuente && `${tex(r.fuente)}.`, r.nota && tex(r.nota),
    `\\mbox{\\href{${donde[0].replace(/[%#]/g, '\\$&')}}{\\color{azul}${tex(donde[1])}}}.`].filter(Boolean).join(' ');
};
const parrafos = (lista) => lista.map((p) => tex(p)).join('\\p\n');
const seguidos = (valor) => [].concat(valor).map(tex).join(' '); // un texto o varios párrafos, donde solo cabe uno

// --- Los temas ---
function contenidoTemas() {
  const f = t.figuras;
  const par = (dibujo, { titulo, rotulos, leyenda }) => `{3.1in}{${tikz(dibujo, { ancho: 3.1 * PULGADA, letra: 7.6 })}\\par\\vspace{2pt}{\\palo\\bfseries\\fontsize{8.6}{10}\\selectfont\\makebox[.5\\linewidth]{${tex(rotulos[0])}}\\makebox[.5\\linewidth]{${tex(rotulos[1])}}\\par}}{${tex(titulo)}}{${tex(leyenda)}}`;
  const figuras = {
    corregir: `{2.15in}{${tikz(toro(f.toro), { ancho: 2.15 * PULGADA })}}{${tex(f.toro.titulo)}}{${tex(f.toro.leyenda)} En la web esta figura se mueve, y se puede cambiar cuántos qubits fallan.}`,
    ruido: par(dosRuidos(f.ruido), f.ruido),
    matematica: par(dosEsferas(f.esferas), f.esferas),
  };
  const tema = (x) => `\\tema{${x.slug}}{${tex(x.titulo)}}{${x.primero ? '\\primero' : ''}}{${tex(x.pregunta)}}{${seguidos(x.idea)}}{${x.pasos.map((p) => `\\item ${tex(p)}`).join('\n')}}{\\ficha{${tex(x.necesitas)}}{${tex(x.resultado)}}}{${x.referencias.map(referencia).join('\\par\\vspace{1.5pt}')}}`;
  const otro = (x) => `\\otro{${x.slug}}{${tex(x.titulo)}}{${tex(x.area)}}{${tex(x.pregunta)} ${seguidos(x.idea)}}{${x.referencias.map(referencia).join('\\par\\vspace{1.5pt}')}}`;
  const indice = (titulo, lista) => `{\\palo\\bfseries\\fontsize{10.4}{14}\\selectfont ${tex(titulo)}\\par}\\vspace{1pt}${lista.map((x) => `\\entrada{${x.slug}}{${tex(x.titulo)}}`).join('')}\\vspace{7pt}`;
  const enGrupo = (g) => temas.filter((x) => x.grupo === g.clave);
  return `% Generado por scripts/pdf.mjs. No editar a mano.
\\expandafter\\def\\csname extra-codigo-repeticion-ibm\\endcsname{\\vspace{6pt}\\noindent\\begin{minipage}[c]{2.75in}${tikz(circuitoRepeticion(), { ancho: 2.75 * PULGADA, letra: 8.6 })}\\end{minipage}\\hfill\\begin{minipage}[c]{2in}\\chico\\color{gris}\\raggedright ${tex(f.circuito.leyenda)}\\end{minipage}\\par\\vspace{2pt}}
\\cabeza{${mes}}
\\vspace{22pt}
{\\bfseries\\fontsize{31}{32}\\selectfont\\raggedright Temas de tesis que\\\\ podemos supervisar\\par}
\\vspace{11pt}
{\\fontsize{12.6}{16.6}\\selectfont\\raggedright ${tex(t.entrada)}\\par}
\\vspace{14pt}
\\noindent ${tikz(mapaPuntos({ titulo: '', descripcion: '' }), { ancho: 6.9 * PULGADA, grupo: 'malla--fina' })}\\par
\\vspace{14pt}
\\bloque{${tex(t.comoFunciona.titulo)}}{${parrafos(t.comoFunciona.texto)}}
\\vspace{15pt}
{\\palo\\fontsize{9.9}{13.4}\\selectfont\\raggedright
\\noindent\\begin{minipage}[t]{3.3in}\\vspace{0pt}${indice(grupos[0].titulo, enGrupo(grupos[0]))}\\par ${indice(grupos[2].titulo, enGrupo(grupos[2]))}\\end{minipage}\\hfill
\\begin{minipage}[t]{3.3in}\\vspace{0pt}${indice(grupos[1].titulo, enGrupo(grupos[1]))}\\par ${indice(t.otros.titulo, otros)}\\end{minipage}\\par}
\\newpage
${grupos.map((g, i) => `${i ? '' : '\\vspace*{-14pt}'}\\grupo{${tex(g.titulo)}}{${seguidos(g.texto)}}${figuras[g.clave]}\n${enGrupo(g).map(tema).join('\n')}`).join('\n')}
\\raya\\nointerlineskip\\vspace{9pt}\\nointerlineskip
\\bloque{${tex(t.asesores.titulo)}}{${parrafos(t.asesores.texto)}}
\\newpage
\\apartado{${tex(t.otros.titulo)}}{${parrafos(t.otros.texto)}}
${otros.map(otro).join('\n')}
\\raya\\vfill
\\contacto{${tex(contacto.estudiantes.titulo)}}{${tex(contacto.estudiantes.texto[0])}}{Con animaciones: \\textbf{\\href{https://daneshmorales.github.io/quantum-panama/temas/}{daneshmorales.github.io/quantum-panama/temas}}}
\\vspace{5pt}
\\avisolegal
`;
}

// --- Las figuras de la propuesta ---
function figurasPropuesta() {
  const { transistor: tr, qubits: q } = propuesta.silicio;
  const orden = (nombre, cuerpo) => `\\newcommand\\${nombre}{${cuerpo}}\n`;
  return '% Generado por scripts/pdf.mjs. No editar a mano.\n'
    + orden('figmapa', tikz(mapaPuntos({ titulo: '', descripcion: '' }), { ancho: 6.9 * PULGADA, grupo: 'malla--fina' }))
    + orden('figtransistor', tikz(transistor({ ...tr, alto: 200 }), { ancho: 3.08 * PULGADA, letra: 8.4 }))
    + orden('figqubits', tikz(dosQubits({ ...q, alto: 200 }), { ancho: 3.08 * PULGADA, letra: 8.4 }))
    + orden('mes', mes);
}

// --- Compilar ---
const documentos = {
  temas: { fuente: 'temas.tex', salida: 'temas-tesis-informacion-cuantica.pdf', extra: ['temas-contenido.tex', contenidoTemas] },
  propuesta: { fuente: 'propuesta.tex', salida: 'propuesta-red-panamena.pdf', extra: ['figuras.tex', figurasPropuesta], paginas: 2 },
};
const pedidos = process.argv.slice(2);
for (const [nombre, d] of Object.entries(documentos)) {
  if (pedidos.length && !pedidos.includes(nombre)) continue;
  const taller = mkdtempSync(join(tmpdir(), 'red-pdf-'));
  try {
    for (const a of ['documento.sty', d.fuente]) copyFileSync(join(aqui, 'pdf', a), join(taller, a));
    writeFileSync(join(taller, d.extra[0]), d.extra[1]());
    for (let vuelta = 0; vuelta < 2; vuelta++) {
      try {
        execFileSync('lualatex', ['-interaction=nonstopmode', '-halt-on-error', d.fuente], { cwd: taller, stdio: 'pipe' });
      } catch (e) {
        console.error(`${nombre}: LuaLaTeX se detuvo.\n${String(e.stdout ?? e).split('\n').filter((l) => /^!|^l\.\d|not found/.test(l)).slice(0, 12).join('\n')}`);
        process.exit(1);
      }
    }
    const registro = readFileSync(join(taller, d.fuente.replace('.tex', '.log')), 'utf8').replace(/\n(?=[^\n]{0,78}\n)/g, '\n');
    const paginas = Number(registro.match(/Output written on .*?\((\d+) pages?/s)?.[1]);
    const avisos = [...registro.matchAll(/^(Overfull \\[hv]box \([\d.]+pt.*|Missing character.*|LaTeX Warning: Reference.*)$/gm)].map((m) => m[1]);
    copyFileSync(join(taller, d.fuente.replace('.tex', '.pdf')), join(materiales, d.salida));
    console.log(`${d.salida}: ${paginas} páginas.`);
    avisos.forEach((a) => console.log(`  aviso: ${a}`));
    if (d.paginas && paginas !== d.paginas) { console.error(`  Debería tener ${d.paginas} páginas.`); process.exitCode = 1; }
  } finally {
    rmSync(taller, { recursive: true, force: true });
  }
}
