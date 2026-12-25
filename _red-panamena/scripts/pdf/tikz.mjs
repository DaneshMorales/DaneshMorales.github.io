// Pasa las figuras del sitio (SVG hechos por src/plantillas/graficos.mjs) a TikZ, para los PDF.
// Entiende lo que esas figuras usan: path (M L H V Q A Z), circle, rect, text y grupos anidados.

// Color de línea, relleno, grosor y extremos de cada clase. Los colores están en documento.sty.
const REDONDO = 'line cap=round,line join=round';
const CLASES = {
  'm-lineas': { linea: 'malla' }, 'm-puntos': { linea: 'azul', mas: REDONDO },
  'm-error': { linea: 'rojo', mas: REDONDO }, 'm-arreglo': { linea: 'azul', mas: REDONDO }, 'm-luz': { relleno: 'azulhondo' },
  'g-borde': { linea: 'medio', grosor: 1.4, mas: 'dash pattern=on 3pt off 3pt' }, 'g-trazo': { linea: 'tinta', grosor: 1.8 },
  'g-linea': { linea: 'medio', grosor: 1.3 }, 'g-relleno': { relleno: 'tinta' }, 'g-caja': { linea: 'medio', relleno: 'white', grosor: 1.3 }, 'g-eje': { texto: 'gris' },
  'p-esfera': { relleno: 'agua', linea: 'malla', grosor: 2 }, 'p-sector': { relleno: 'rojo', opacidad: 0.2 },
  'p-arco': { linea: 'rojo', grosor: 5 }, 'p-aguja': { linea: 'tinta', grosor: 4, mas: REDONDO }, 'p-punta': { relleno: 'tinta' },
  'p-marcas': { linea: 'rojo', grosor: 2.5, opacidad: 0.55, mas: REDONDO },
  'p-lejos': { linea: 'lejos', grosor: 2.8, mas: REDONDO }, 'p-cerca': { linea: 'azul', grosor: 3.8, mas: REDONDO },
  'p-brazo': { grosor: 11, mas: REDONDO, hereda: true }, 'p-brazo--sombra': { linea: 'sombra', grosor: 7 },
  'p-brazo--gris': { linea: 'medio' }, 'p-brazo--azul': { linea: 'azul' },
  'p-estela': { grosor: 2.5, opacidad: 0.5, hereda: true }, 'p-eje': { linea: 'tinta', relleno: 'white', grosor: 2.5 },
  'p-riel': { linea: 'riel', grosor: 12 }, 'p-rotulo': { texto: 'gris' },
  's-silicio': { relleno: 'silicio' }, 's-contacto': { relleno: 'contacto' }, 's-oxido': { relleno: 'oxido', opacidad: 0.6 },
  's-compuerta': { relleno: 'compuerta' }, 's-compuerta--centro': { relleno: 'barrera' }, 'es-abierta': {},
  's-electron': { linea: 'white', mas: REDONDO }, 's-nube': { linea: 'white', mas: REDONDO }, 's-nube--uno': { linea: 'rojoclaro' },
  's-escala': { linea: 'tenue', grosor: 1.6 }, 's-rotulo': { texto: 'white' }, 's-rotulo--tenue': { texto: 'tenue' },
};

const n = (v) => String(Math.round(v * 1000) / 1000);

// Curva de `d` a segmentos absolutos. Los arcos se dibujan como tramos de tres grados.
function trazos(d) {
  const piezas = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const salida = [];
  let i = 0, orden = '', x = 0, y = 0, x0 = 0, y0 = 0;
  const num = () => Number(piezas[i++]);
  while (i < piezas.length) {
    if (/[a-zA-Z]/.test(piezas[i])) orden = piezas[i++];
    const rel = orden === orden.toLowerCase(), O = orden.toUpperCase();
    if (O === 'Z') { salida.push(['Z']); x = x0; y = y0; continue; }
    if (O === 'M' || O === 'L') {
      const a = num(), b = num();
      x = rel ? x + a : a; y = rel ? y + b : b;
      salida.push([O, x, y]);
      if (O === 'M') { x0 = x; y0 = y; orden = rel ? 'l' : 'L'; }
    } else if (O === 'H') { const a = num(); x = rel ? x + a : a; salida.push(['L', x, y]); }
    else if (O === 'V') { const b = num(); y = rel ? y + b : b; salida.push(['L', x, y]); }
    else if (O === 'Q') {
      const [a, b, c, e] = [num(), num(), num(), num()].map((v, k) => (rel ? v + (k % 2 ? y : x) : v));
      salida.push(['C', x + (2 / 3) * (a - x), y + (2 / 3) * (b - y), c + (2 / 3) * (a - c), e + (2 / 3) * (b - e), c, e]);
      x = c; y = e;
    } else if (O === 'A') {
      const r = num(); num(); num();
      const grande = num(), giro = num(), a = num(), b = num(), X = rel ? x + a : a, Y = rel ? y + b : b;
      const dx = (x - X) / 2, dy = (y - Y) / 2, q = dx * dx + dy * dy;
      const R = Math.max(r, Math.sqrt(q)), k = (grande === giro ? -1 : 1) * Math.sqrt(Math.max(0, (R * R - q) / q));
      const cx = k * dy + (x + X) / 2, cy = -k * dx + (y + Y) / 2;
      const t1 = Math.atan2(y - cy, x - cx);
      let t = Math.atan2(Y - cy, X - cx) - t1;
      if (giro && t < 0) t += 2 * Math.PI; else if (!giro && t > 0) t -= 2 * Math.PI;
      const pasos = Math.max(2, Math.ceil(Math.abs(t) / 0.052));
      for (let j = 1; j <= pasos; j++) salida.push(['L', cx + R * Math.cos(t1 + (t * j) / pasos), cy + R * Math.sin(t1 + (t * j) / pasos)]);
      x = X; y = Y;
    } else throw new Error(`tikz.mjs no conoce la orden «${orden}»`);
  }
  return salida;
}

// `svg`: texto de la figura. `ancho`: en puntos. `grupo`: clase del grupo que se quiere, si la figura trae varios.
export function tikz(svg, { ancho, grupo, letra = 8.6, sinTexto = false }) {
  const [, vx, vy, vw, vh] = svg.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);
  const s = ancho / vw, X = (x) => n((x - vx) * s), Y = (y) => n(-(y - vy) * s);
  const pila = [{ clases: [], visible: !grupo }];
  const salida = [];
  for (const encontrado of svg.matchAll(/<(\/?)(g|path|circle|rect|text)\b([^>]*?)\/?>/g)) {
    const [entero, cierre, etiqueta, atributos] = encontrado, posicion = encontrado.index;
    if (cierre) { if (etiqueta === 'g') pila.pop(); continue; }
    const at = Object.fromEntries([...atributos.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    const clases = (at.class ?? '').split(' ').filter(Boolean), arriba = pila.at(-1);
    if (etiqueta === 'g') { pila.push({ clases: [...arriba.clases, ...clases], visible: arriba.visible || clases.includes(grupo) }); continue; }
    if (!arriba.visible) continue;
    const estilo = Object.assign({}, ...clases.map((c) => CLASES[c]).filter(Boolean));
    const padre = Object.assign({}, ...arriba.clases.map((c) => CLASES[c]).filter(Boolean));
    if (estilo.hereda && !estilo.linea) estilo.linea = padre.linea;
    if (etiqueta === 'rect' && !estilo.relleno) estilo.relleno = padre.linea;
    if (etiqueta === 'text') {
      if (sinTexto) continue;
      const contenido = svg.slice(posicion + entero.length).split('</text>')[0]
        .replace(/<tspan class="g-sub"[^>]*>(.*?)<\/tspan>/g, '\\textsubscript{$1}').replace(/<[^>]+>/g, '').replace('|0⟩', '$|0\\rangle$');
      const lado = { middle: 'base', end: 'base east' }[at['text-anchor']] ?? 'base west';
      salida.push(`\\node[anchor=${lado},inner sep=0pt,text=${estilo.texto ?? 'tinta'},font=\\palo\\fontsize{${letra}}{${letra}}\\selectfont] at (${X(+at.x)}pt,${Y(+at.y)}pt) {${contenido}};`);
      continue;
    }
    const grosor = at['stroke-width'] ? +at['stroke-width'] : estilo.grosor ?? 1;
    const opacidad = at.opacity ?? estilo.opacidad;
    const op = [estilo.linea && `draw=${estilo.linea},line width=${n(grosor * s)}pt`, estilo.relleno && `fill=${estilo.relleno}`, estilo.mas, opacidad && `opacity=${opacidad}`].filter(Boolean).join(',');
    if (etiqueta === 'circle') salida.push(`\\path[${op}] (${X(+at.cx)}pt,${Y(+at.cy)}pt) circle[radius=${n(+at.r * s)}pt];`);
    else if (etiqueta === 'rect') salida.push(`\\path[${op}${at.rx ? `,rounded corners=${n(+at.rx * s)}pt` : ''}] (${X(+at.x)}pt,${Y(+at.y)}pt) rectangle (${X(+at.x + +at.width)}pt,${Y(+at.y + +at.height)}pt);`);
    else {
      const [, tx = 0, ty = 0, giro = 0] = (at.transform?.match(/translate\((-?[\d.]+) (-?[\d.]+)\) rotate\((-?[\d.]+)\)/) ?? []).map(Number);
      const c = Math.cos((giro * Math.PI) / 180), e = Math.sin((giro * Math.PI) / 180);
      const p = (x, y) => `(${X(tx + x * c - y * e)}pt,${Y(ty + x * e + y * c)}pt)`;
      let antes = '';
      const camino = trazos(at.d).map(([o, ...v]) => {
        if (o === 'Z') return '--cycle';
        if (o === 'M') { antes = p(...v); return ` ${antes}`; }
        if (o === 'C') return `..controls ${p(v[0], v[1])} and ${p(v[2], v[3])}..${p(v[4], v[5])}`;
        // Un punto es una línea de largo cero: se alarga una nada para que todos los visores lo pinten.
        const q = p(...v);
        return q === antes ? '--++(0.02pt,0pt)' : `--${(antes = q)}`;
      }).join('');
      salida.push(`\\path[${op}]${camino};`);
    }
  }
  const alto = n(vh * s);
  return `\\begin{tikzpicture}[baseline=(current bounding box.north)]\n\\useasboundingbox (0,0) rectangle (${n(ancho)}pt,-${alto}pt);\n${salida.join('\n')}\n\\end{tikzpicture}`;
}

// Textos del sitio (HTML sencillo) a LaTeX. `raiz` es la dirección pública del sitio.
export const tex = (html, raiz = 'https://daneshmorales.github.io/quantum-panama/') => String(html ?? '')
  .replace(/\[\[[\w-]+\]\]/g, '')
  .replaceAll('{{raiz}}', raiz)
  .replaceAll('&nbsp;', '~')
  .replace(/&amp;/g, '&')
  .replace(/([&%#$_])/g, '\\$1')
  .replace(/<a href="([^"]*)">(.*?)<\/a>/g, (_, url, t) => `\\href{${url.replace(/\\([&%#$_])/g, '$1').replace(/[%#]/g, '\\$&')}}{\\color{azul}${t}}`)
  .replace(/<(em|cite)\b[^>]*>(.*?)<\/\1>/g, '\\textit{$2}')
  .replace(/<strong>(.*?)<\/strong>/g, '\\textbf{$1}')
  .replace(/<[^>]+>/g, '')
  .replace(/₀/g, '\\textsubscript{0}').replace(/₁/g, '\\textsubscript{1}')
  .replace(/\b(C-TASC|QC3AI-LA)\b/g, '\\mbox{$1}');
