// Gráficos en SVG, generados como texto. Son las figuras fijas: las que se ven sin JavaScript,
// al imprimir y cuando el sistema pide menos movimiento. Las animaciones se dibujan encima
// y usan los mismos módulos (src/estatico/js/), así que la física es una sola.
//
// Colores en todo el sitio: azul, lo que funciona; rojo, el error o el cambio.

import { proyeccion, alto, tierra, islas, lagoGatun } from '../contenido/mapa-geometria.mjs';
import { GROSOR, vecindad, distancias, camino, sindrome, emparejar } from '../estatico/js/correccion.js';
import { extremos, intento } from '../estatico/js/toro-fisica.js';
import { ingenuo, uniforme, proyectar } from '../estatico/js/esferas.js';
import { caminos, puntos as articulaciones, energia } from '../estatico/js/brazo-fisica.js';
import { FIGURA as Q, lugar as lugarMedida, probabilidad, nivel } from '../estatico/js/qubit.js';
import * as mundo from '../contenido/mundo-geometria.mjs';
import { tramo } from '../estatico/js/mundo.js';
import { esc } from './utilidades.mjs';

const r1 = (n) => Math.round(n * 10) / 10;
const r2 = (n) => Math.round(n * 100) / 100;

// Números al azar que se repiten en cada compilación, para que las figuras no cambien solas.
const azarFijo = (semilla) => () => (semilla = (semilla * 48271) % 2147483647) / 2147483647;

// --- Panamá hecho de puntos -------------------------------------------------------
function poligonos(d) {
  const salida = [];
  let p = null, x = 0, y = 0;
  for (const [, c, a, b] of d.matchAll(/([Ml])\s*(-?[\d.]+)[ ,]*(-?[\d.]+)|z/g)) {
    if (c === 'M') { x = +a; y = +b; p = [[x, y]]; salida.push(p); }
    else if (c === 'l') { x += +a; y += +b; p.push([x, y]); }
  }
  return salida;
}
const dentro = (x, y, p) => {
  let r = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [a, b] = p[i], [c, d] = p[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) r = !r;
  }
  return r;
};
const zonas = [...poligonos(tierra), ...poligonos(islas)], lago = poligonos(lagoGatun);
const esTierra = (x, y) => zonas.some((p) => dentro(x, y, p)) && !lago.some((p) => dentro(x, y, p));

// Red de puntos en diagonal. Hay punto donde al menos el 42 % de su celda es tierra.
// Se quitan los que quedan sueltos: sin vecinos no hay qubits que revisar.
function reticula(paso) {
  const nodos = [];
  for (let j = 0; (j + 0.5) * paso < alto + paso; j++) {
    for (let i = j % 2; (i + 0.5) * paso < 1000 + paso; i += 2) {
      const x = (i + 0.5) * paso, y = (j + 0.5) * paso;
      let s = 0;
      for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (esTierra(x + a * paso * 0.18, y + b * paso * 0.18)) s++;
      if (s / 25 >= 0.42) nodos.push([r2(x), r2(y)]);
    }
  }
  const v = vecindad(nodos, paso);
  return nodos.filter((_, i) => v[i].length);
}

// Un momento de la animación, para la figura fija: cadenas de error, puntos encendidos y correcciones.
// Cada cadena se da como un punto de partida (en unidades del mapa) y una lista de pasos diagonales.
function instante(nodos, paso, cadenas) {
  const vecinos = vecindad(nodos, paso), azar = azarFijo(11);
  const cerca = (x, y) => nodos.reduce((m, [a, b], i) => (Math.hypot(a - x, b - y) < Math.hypot(nodos[m][0] - x, nodos[m][1] - y) ? i : m), 0);
  const rutas = cadenas.map(([x, y, pasos]) => {
    const ruta = [cerca(x, y)];
    for (const [a, b] of pasos) {
      const u = nodos[ruta.at(-1)];
      const v = vecinos[ruta.at(-1)].find((k) => Math.sign(nodos[k][0] - u[0]) === a && Math.sign(nodos[k][1] - u[1]) === b);
      if (v !== undefined) ruta.push(v);
    }
    return ruta;
  });
  const luces = sindrome(rutas);
  // De todos los caminos más cortos sirve cualquiera. Aquí se escoge el que menos tapa los errores.
  const lados = (r) => r.slice(1).map((n, i) => [r[i], n].sort((a, b) => a - b).join('-'));
  const malos = new Set(rutas.flatMap(lados)), tapados = (r) => lados(r).filter((e) => malos.has(e)).length;
  const arreglos = emparejar(vecinos, luces).map(([a, b]) => Array.from({ length: 40 }, () => camino(vecinos, a, b, azar))
    .reduce((mejor, r) => (tapados(r) < tapados(mejor) ? r : mejor)));
  const trazo = (r) => r.map((n, i) => `${i ? 'L' : 'M'}${nodos[n].join(' ')}`).join('');
  return `<g class="fijo"><path class="m-error" stroke-width="${r1(paso * GROSOR.cadena)}" d="${rutas.map(trazo).join('')}"/>`
    + `<path class="m-arreglo" stroke-width="${r1(paso * GROSOR.cadena)}" d="${arreglos.map(trazo).join('')}"/>`
    + luces.map((n) => `<circle class="m-luz" cx="${nodos[n][0]}" cy="${nodos[n][1]}" r="${r1(paso * GROSOR.luz)}"/>`).join('') + '</g>';
}

// Las líneas de la red. Las que siguen en la misma diagonal se dibujan de un solo trazo.
function lineas(nodos, paso) {
  const vecinos = vecindad(nodos, paso);
  const hacia = (i, a, b) => vecinos[i].find((k) => Math.sign(nodos[k][0] - nodos[i][0]) === a && Math.sign(nodos[k][1] - nodos[i][1]) === b);
  let d = '';
  for (const [a, b] of [[1, 1], [1, -1]]) {
    nodos.forEach((n, i) => {
      if (hacia(i, -a, -b) !== undefined) return;
      let j = i, k;
      while ((k = hacia(j, a, b)) !== undefined) j = k;
      if (j !== i) d += `M${n.join(' ')}L${nodos[j].join(' ')}`;
    });
  }
  return d;
}

// Dos redes: una fina para pantallas anchas y otra con menos puntos para el teléfono.
export function mapaPuntos({ id = 'mapa', titulo, descripcion }) {
  const ne = [1, -1], se = [1, 1], no = [-1, -1], so = [-1, 1];
  const mallas = [
    { paso: 10.5, clase: 'malla--fina', cadenas: [[120, 190, [ne, se, se, ne]], [330, 250, [se, se, so, se]], [470, 190, [ne, ne, se]], [715, 95, [se, ne, se, se, so]], [905, 300, [no, ne, no]]] },
    { paso: 17, clase: 'malla--gruesa', cadenas: [[130, 180, [se, ne, se]], [420, 230, [ne, ne, se]], [870, 200, [se, so, se]]] },
  ];
  return `<svg class="mapa" viewBox="0 0 1000 ${alto + 4}" role="img" aria-labelledby="${id}-t ${id}-d">`
    + `<title id="${id}-t">${esc(titulo)}</title><desc id="${id}-d">${esc(descripcion)}</desc>`
    + mallas.map(({ paso, clase, cadenas }) => {
      const nodos = reticula(paso);
      return `<g class="malla ${clase}" data-malla="${paso}"><path class="m-lineas" stroke-width="${r1(paso * GROSOR.linea)}" d="${lineas(nodos, paso)}"/><path class="m-puntos" stroke-width="${r1(paso * GROSOR.punto)}" d="${nodos.map((n) => `M${n.join(' ')}h0`).join('')}"/>${instante(nodos, paso, cadenas)}</g>`;
    }).join('') + '</svg>';
}

// --- La red que queremos ----------------------------------------------------------------
const punto = ([lat, lon]) => [(lon - proyeccion.lon0) * proyeccion.k * proyeccion.escala, (proyeccion.lat0 - lat) * proyeccion.escala];

// `ciudades`: { clave: { nombre, en: [lat, lon], dx, dy, ancla } }; la primera es el punto grande
// `lineas`: [clave, clave, curva]; `afuera`: [clave, x, y, curva] hacia un punto fuera del mapa.
// js/red.js dibuja las líneas en este orden y después pone puntos a ir y venir por ellas.
export function mapaRed({ id = 'red', titulo, descripcion, ciudades, lineas, afuera }) {
  const arco = ([x1, y1], [x2, y2], curva) => {
    const mx = (x1 + x2) / 2 + (y2 - y1) * curva, my = (y1 + y2) / 2 - (x2 - x1) * curva;
    return `M${r1(x1)} ${r1(y1)}Q${r1(mx)} ${r1(my)} ${r1(x2)} ${r1(y2)}`;
  };
  const p = Object.fromEntries(Object.entries(ciudades).map(([k, c]) => [k, punto(c.en)]));
  return `<svg class="mapa mapa--red" viewBox="0 -60 1000 ${alto + 64}" role="img" aria-labelledby="${id}-t ${id}-d">`
    + `<title id="${id}-t">${esc(titulo)}</title><desc id="${id}-d">${esc(descripcion)}</desc>`
    + `<path class="r-tierra" d="${tierra}${islas}"/><path class="r-agua" d="${lagoGatun}"/>`
    + afuera.map(([k, x, y, curva]) => `<path class="r-afuera" pathLength="1" d="${arco(p[k], [x, y], curva)}"/>`).join('')
    + lineas.map(([a, b, curva], i) => `<path class="r-linea" pathLength="1" style="--turno:${i}" d="${arco(p[a], p[b], curva)}"/>`).join('')
    + Object.entries(ciudades).map(([k, c], i) => `<g class="r-ciudad"><circle cx="${r1(p[k][0])}" cy="${r1(p[k][1])}" r="${i ? 9 : 11}"/>`
      + `<text x="${r1(p[k][0] + c.dx)}" y="${r1(p[k][1] + c.dy)}" text-anchor="${c.ancla ?? 'start'}">${esc(c.nombre)}</text></g>`).join('')
    + '</svg>';
}

// --- El mundo, según lo que publica cada país -------------------------------------------
// Cada país o territorio se pinta según sus artículos del último año, y lleva su serie de años para la animación.
// Los diminutos, como Singapur, llevan además un punto que mide lo mismo aunque el mapa se acerque.
export const vistasMundo = mundo.vistas;
const nombrePais = new Intl.DisplayNames(['es-PA'], { type: 'region' });
const NOMBRES = { HK: 'Hong Kong', MO: 'Macao', US: 'Estados Unidos' }, CORTOS = { US: 'EE. UU.', DO: 'Rep. Dominicana' };
export const pais = (codigo) => NOMBRES[codigo] ?? nombrePais.of(codigo);

export function mapaMundo({ id = 'mundo', titulo, descripcion, series }) {
  const sinLugar = Object.keys(series).filter((p) => !mundo.paises[p]);
  if (sinLugar.length) throw new Error(`Hay países con artículos que no están en el mapa: ${sinLugar.join(', ')}. Se dibujan en scripts/figuras/mundo.mjs.`);
  const ultimo = (p) => Number(series[p]?.split(' ').at(-1) ?? 0), color = (p) => `style="--c:var(--tramo-${tramo(ultimo(p))})"`;
  const datos = (p) => (p ? ` data-codigo="${p}" data-pais="${esc(pais(p))}"${series[p] ? ` data-serie="${series[p]}"` : ''}` : '');
  const rotulo = ([p, x, y, ancla, soloAncho]) => `<text class="w-rotulo${p === 'PA' ? ' w-rotulo--panama' : ''}${soloAncho ? ' w-rotulo--ancho' : ''}" x="${x}" y="${y}" text-anchor="${ancla}">${esc(CORTOS[p] ?? pais(p))}</text>`;
  return `<svg class="mapa mundo" viewBox="${vistasMundo.mundo.caja.join(' ')}" style="--ancho:${vistasMundo.mundo.caja[2]}" role="img" aria-labelledby="${id}-t ${id}-d">`
    + `<title id="${id}-t">${esc(titulo)}</title><desc id="${id}-d">${esc(descripcion)}</desc>`
    + `<g class="w-paises">${Object.entries(mundo.paises).map(([p, d]) => `<path ${color(p)}${datos(p)} d="${d}"/>`).join('')}</g>`
    + `<path class="w-panama" d="${mundo.paises.PA}"/><path class="w-marca" d=""/>`
    + `<g class="w-puntos">${Object.entries(mundo.lugares).filter(([p, [, , diminuto]]) => diminuto && series[p]).map(([p, [x, y]]) => `<path class="w-punto" ${color(p)}${datos(p)} d="M${x} ${y}h0"${ultimo(p) ? '' : ' hidden'}/>`).join('')}</g>`
    + Object.entries(mundo.rotulos).map(([v, lista]) => `<g data-rotulos="${v}"${v === 'mundo' ? '' : ' hidden'}>${lista.map(rotulo).join('')}</g>`).join('')
    + '</svg>';
}

// --- Figuras de los temas de tesis ---------------------------------------------
const sub = (base, indice) => `${base}<tspan class="g-sub" dy="3">${indice}</tspan>`;

// Circuito de extracción de síndromes del código de repetición de tres qubits:
// dos qubits auxiliares miden las paridades Z₀Z₁ y Z₁Z₂ mediante CNOT.
export function circuitoRepeticion({ id = 'circuito' } = {}) {
  const datos = [24, 60, 96], auxiliares = [146, 186];
  const x0 = 40, xFin = 400, xMedida = 336;
  const puertas = [[130, 0, 0], [180, 1, 0], [230, 1, 1], [280, 2, 1]];
  const hilos = [
    ...datos.map((y) => `<path class="g-linea" d="M${x0} ${y}H${xFin}"/>`),
    ...auxiliares.map((y) => `<path class="g-linea" d="M${x0 + 38} ${y}H${xMedida - 14}"/><path class="g-linea" d="M${xMedida + 14} ${y - 2}H${xFin}M${xMedida + 14} ${y + 2}H${xFin}"/>`),
  ].join('');
  const etiquetas = [
    ...datos.map((y, i) => `<text class="g-eje" x="${x0 - 10}" y="${y + 5}" text-anchor="end">${sub('q', i)}</text>`),
    ...auxiliares.map((y, i) => `<text class="g-eje" x="${x0 - 10}" y="${y + 5}" text-anchor="end">${sub('a', i)}</text><text class="g-eje" x="${x0 + 4}" y="${y + 5}">|0⟩</text><text class="g-eje" x="${xFin}" y="${y - 9}" text-anchor="end">${sub('s', i)}</text>`),
  ].join('');
  const cnots = puertas.map(([x, d, a]) => {
    const yc = datos[d], yt = auxiliares[a];
    return `<path class="g-trazo" d="M${x} ${yc}V${yt + 10}M${x - 10} ${yt}H${x + 10}"/><circle class="g-relleno" cx="${x}" cy="${yc}" r="4.5"/><circle class="g-trazo" cx="${x}" cy="${yt}" r="10"/>`;
  }).join('');
  const medidas = auxiliares.map((y) => `<rect class="g-caja" x="${xMedida - 14}" y="${y - 12}" width="28" height="24"/><path class="g-linea" d="M${xMedida - 8} ${y + 5}a8 8 0 0 1 16 0M${xMedida} ${y + 6}l6 -10"/>`).join('');
  return `<svg class="figura-tema" viewBox="0 0 404 206" role="img" aria-labelledby="${id}-t ${id}-d">`
    + `<title id="${id}-t">Circuito de un código de repetición de tres qubits</title>`
    + `<desc id="${id}-d">Tres qubits de datos, q0, q1 y q2, y dos qubits auxiliares, a0 y a1, preparados en el estado cero. Cuatro compuertas CNOT copian en a0 la paridad de q0 y q1, y en a1 la paridad de q1 y q2. Al medir los auxiliares se obtienen los bits de síndrome s0 y s1 sin medir los qubits de datos.</desc>`
    + `${hilos}${cnots}${medidas}${etiquetas}</svg>`;
}

// Código tórico: red de L × L con los bordes opuestos pegados, en medio de una corrección.
export function toro({ id = 'toro', titulo, descripcion, L = 8 }) {
  const P = 40, M = 12, lado = L * P, fin = M + lado;
  const lugar = (n) => [M + ((n % L) + 0.5) * P, M + (Math.floor(n / L) + 0.5) * P];
  const linea = (e) => {
    const [x, y] = lugar(extremos(L, e)[0]), [dx, dy] = e % 2 ? [0, P] : [P, 0];
    if (x + dx < fin && y + dy < fin) return `M${x} ${y}l${dx} ${dy}`;
    return `M${x} ${y}l${dx / 2} ${dy / 2}` + (e % 2 ? `M${x} ${M}v${P / 2}` : `M${M} ${y}h${P / 2}`);
  };
  // Un ejemplo en el que se vean las dos cosas: errores que la corrección no repite y lazos que se cierran.
  let r, semilla = 40;
  do r = intento(L, 0.1, azarFijo(++semilla)); while (r.perdido || r.luces.length !== 10 || r.resto.reduce((a, b) => a + b) < 12);
  let red = '', nodos = '';
  for (let i = 0; i < L; i++) red += `M${M} ${M + (i + 0.5) * P}H${fin}M${M + (i + 0.5) * P} ${M}V${fin}`;
  for (let n = 0; n < L * L; n++) nodos += `M${lugar(n).join(' ')}h0`;
  const flecha = (x, y, giro, doble) => `<path class="g-trazo" transform="translate(${x} ${y}) rotate(${giro})" d="M-5 -5L1 0L-5 5${doble ? 'M1 -5L7 0L1 5' : ''}"/>`;
  const medio = M + lado / 2;
  return `<svg class="figura-panel" viewBox="0 0 ${fin + M} ${fin + M}" data-l="${L}" data-paso="${P}" data-margen="${M}" role="img" aria-labelledby="${id}-t ${id}-d">`
    + `<title id="${id}-t">${esc(titulo)}</title><desc id="${id}-d">${esc(descripcion)}</desc>`
    + `<path class="m-lineas" stroke-width="2.4" d="${red}"/><path class="g-borde" d="M${M} ${M}H${fin}V${fin}H${M}z"/>`
    + flecha(medio, M, 0, true) + flecha(medio, fin, 0, true) + flecha(M, medio, -90) + flecha(fin, medio, -90)
    + `<path class="m-puntos" stroke-width="9" d="${nodos}"/>`
    + `<g class="fijo"><path class="m-error" stroke-width="8" d="${[...r.errores.keys()].filter((e) => r.errores[e]).map(linea).join('')}"/>`
    + `<path class="m-arreglo" stroke-width="8" d="${r.caminos.flat().map(linea).join('')}"/>${r.luces.map((n) => `<circle class="m-luz" cx="${lugar(n)[0]}" cy="${lugar(n)[1]}" r="9.6"/>`).join('')}</g></svg>`;
}

const panel = (id, alto, titulo, descripcion, dibujo) => `<svg class="figura-panel" viewBox="0 0 480 ${alto}" role="img" aria-labelledby="${id}-t ${id}-d">`
  + `<title id="${id}-t">${esc(titulo)}</title><desc id="${id}-d">${esc(descripcion)}</desc>${dibujo}</svg>`;

// Dos errores con el mismo promedio, después de 100 operaciones.
export function dosRuidos({ id = 'ruido', titulo, descripcion }) {
  const G = Math.PI / 180, azar = azarFijo(9);
  const esfera = (x) => `<circle class="p-esfera" cx="${x}" cy="122" r="97"/>`;
  const aguja = (x, grados) => {
    const px = r1(x + 97 * Math.sin(grados * G)), py = r1(122 - 97 * Math.cos(grados * G)), arco = `A97 97 0 0 ${grados > 0 ? 1 : 0} ${px} ${py}`;
    return `<path class="p-sector" d="M${x} 122V25${arco}z"/><path class="p-arco" d="M${x} 25${arco}"/><path class="p-aguja" d="M${x} 122L${px} ${py}"/><circle class="p-punta" cx="${px}" cy="${py}" r="7"/>`;
  };
  // Marcas: dónde terminan otros veinte intentos al azar.
  const marcas = Array.from({ length: 20 }, () => { let b = 0; for (let i = 0; i < 100; i++) b += azar() < 0.5 ? 1.5 : -1.5; return `M${r1(360 + 103 * Math.sin(b * G))} ${r1(122 - 103 * Math.cos(b * G))}L${r1(360 + 112 * Math.sin(b * G))} ${r1(122 - 112 * Math.cos(b * G))}`; }).join('');
  return panel(id, 226, titulo, descripcion, `${esfera(120)}${esfera(360)}<g class="fijo">${aguja(120, 150)}<path class="p-marcas" d="${marcas}"/>${aguja(360, 12)}</g>`);
}

// Puntos sorteados en una esfera: sorteando la latitud y con densidad uniforme.
export function dosEsferas({ id = 'esferas', titulo, descripcion }) {
  const azar = azarFijo(77), n = 420;
  const sorteos = Array.from({ length: n }, () => [azar(), azar()]);
  const esfera = (x, f) => {
    const lejos = [], cerca = [];
    for (const [u, v] of sorteos) { const [a, b, z] = proyectar(f(u, v), 0.4); (z < 0 ? lejos : cerca).push(`M${r1(x + 104 * a)} ${r1(118 + 104 * b)}h0`); }
    return `<circle class="p-esfera" cx="${x}" cy="118" r="104"/><g class="fijo"><path class="p-lejos" d="${lejos.join('')}"/><path class="p-cerca" d="${cerca.join('')}"/></g>`;
  };
  return panel(id, 226, titulo, descripcion, esfera(120, ingenuo) + esfera(360, uniforme));
}

// Dos brazos con el mismo principio y el mismo final. Las posturas intermedias están a intervalos iguales de tiempo.
export const ahorroBrazo = () => { const [a, b] = caminos().map(energia); return Math.round(100 * (1 - b / a)); };
export function dosBrazos({ id = 'brazo', titulo, descripcion, rotulo }) {
  const E = 58, Y = 150, rutas = caminos(), total = rutas.map(energia), mayor = Math.max(...total);
  const dibujo = rutas.map((ruta, k) => {
    const x0 = 120 + 240 * k, lugar = ([x, y]) => `${r1(x0 + E * x)} ${r1(Y - E * y)}`;
    const brazo = (q) => { const [c, p] = articulaciones(q); return `M${x0} ${Y}L${lugar(c)}L${lugar(p)}`; };
    const intermedias = Array.from({ length: 9 }, (_, i) => ruta[Math.round((i * (ruta.length - 1)) / 8)]);
    const [codo] = articulaciones(ruta.at(-1));
    const clase = k ? 'p-brazo--azul' : 'p-brazo--gris';
    return `<path class="p-brazo p-brazo--sombra" d="${intermedias.map(brazo).join('')}"/>`
      + `<path class="p-riel" d="M${20 + 240 * k} 222h200"/><text class="p-rotulo" x="${20 + 240 * k}" y="207">${esc(rotulo)}</text>`
      + `<g class="fijo ${clase}"><path class="p-estela" d="M${ruta.map((q) => lugar(articulaciones(q)[1])).join('L')}"/><path class="p-brazo" d="${brazo(ruta.at(-1))}"/>`
      + `<rect x="${20 + 240 * k}" y="216" width="${r1((200 * total[k]) / mayor)}" height="12"/>`
      + `<circle class="p-eje" cx="${x0}" cy="${Y}" r="5"/><circle class="p-eje" cx="${lugar(codo).split(' ')[0]}" cy="${lugar(codo).split(' ')[1]}" r="5"/></g>`;
  }).join('');
  return panel(id, 234, titulo, descripcion, dibujo);
}

// Un qubit como vector, con cien medidas ya hechas.
export function unQubit({ id = 'qubit', titulo, descripcion, grados = 35 }) {
  const { x, y, r, columnas: c, medio } = Q, azar = azarFijo(5), a = (grados * Math.PI) / 180, p = probabilidad(grados);
  const px = r1(x + r * Math.cos(a)), py = r1(y - r * Math.sin(a)), salio = [0, 0];
  const puntos = Array.from({ length: 100 }, () => { const k = azar() < p ? 0 : 1; return `M${lugarMedida(k, salio[k]++).map(r1).join(' ')}h0`; }).join('');
  const punta = [2.6, -2.6].map((s) => `M${r1(px + 17 * Math.cos(a + s))} ${r1(py - 17 * Math.sin(a + s))}L${px} ${py}`).join('');
  const rotulo = (tx, ty, t) => `<text class="p-rotulo p-rotulo--fuerte" x="${tx}" y="${ty}" text-anchor="middle">${t}</text>`;
  return panel(id, 222, titulo, descripcion,
    `<path class="q-arco" d="M${x + r} ${y}A${r} ${r} 0 0 0 ${x} ${y - r}"/><path class="g-linea" d="M${x} ${y - r - 8}V${y}H${x + r + 8}M${c[0] - medio} ${y}h${2 * medio}M${c[1] - medio} ${y}h${2 * medio}"/>`
    + rotulo(x + r + 24, y + 6, 0) + rotulo(x, y - r - 16, 1) + rotulo(c[0], y + 23, 0) + rotulo(c[1], y + 23, 1)
    + `<g class="fijo"><path class="q-componente" d="M${x} ${y}H${px}M${x} ${y}V${py}"/><path class="q-guia" d="M${px} ${py}V${y}M${px} ${py}H${x}"/>`
    + `<path class="q-flecha" d="M${x} ${y}L${px} ${py}${punta}"/><path class="q-teoria" d="${[p, 1 - p].map((v, i) => `M${c[i] - medio} ${r1(nivel(v))}h${2 * medio}`).join('')}"/>`
    + `<path class="q-puntos" d="${puntos}"/></g>`);
}

// --- El logo ------------------------------------------------------------------------------
// El istmo dentro de un «ket», |Panamá⟩: así se escribe un estado cuántico. La silueta es la de mapa-geometria.mjs, un
// poco más gruesa y dibujada con curvas, para que se lea en pequeño. Sobre azul lleva otros colores: logo(SOBRE_AZUL).
const ISTMO = 'M14.18 12.16q-.9-.46-1.66 .51-.76 .98-.73 3.1 .02 2.13 .73 2.81 .71 .68 .08 1.47-.63 .8-.23 1.6 .4 .8 .41 1.27 .01 .46-1.08 1.46-1.09 1-.47 1.58 .61 .59 .84 1.7 .22 1.11 .51 1.21 .3 .1 .69-.18 .4-.27 .48-1.22 .09-.95 .45-1.16 .36-.22 1.45-.01 1.09 .21 2.04 .06 .95-.15 1.63 .56 .67 .71 1.25 .46 .57-.24 1.85 .17 1.29 .41 2.04 1.37 .75 .96 .9 1.71 .14 .75 .53 1.17 .38 .41 2.04 .94 1.66 .52 2.11 .02 .46-.49 .74-.45 .29 .04 .89 1.46 .6 1.41 .44 2.04-.17 .63 .34 1.07 .51 .44 2.88 .24 2.36-.21 3.2-1.14 .83-.92 2.3-1.22 1.47-.3 1.27-1.49-.21-1.2-2.28-3.37-2.08-2.17-2.1-2.64-.02-.48 .28-.79 .3-.31 1.08-.29 .78 .02 3.24-1.49 2.47-1.51 2.6-2.8 .14-1.29 1.11-1.54 .97-.25 1.36-.73 .38-.47 1.97-.43 1.59 .04 2.36 .39 .77 .34 1.18 .87 .4 .54 .85 .61 .44 .08 1.46 .85 1.02 .76 1.14 1.61 .12 .84 .59 1.47 .46 .64 .86 .79 .4 .15 .56 .52 .16 .36 .08 .61-.08 .26-.6 .41-.53 .15-.67 .41-.15 .26 .6 2.33 .75 2.06 2.9 4.54 2.16 2.48 2.54 2.35 .37-.12 .79-1.35 .42-1.23 .91-1.51 .49-.28 1.05-.17 .55 .11 1.81-.82 1.26-.92 1.41-1.87 .14-.94 1.03-1.39 .9-.45-.18-2.35-1.08-1.9-1.44-2.96-.35-1.05-.01-1.81 .33-.76 .25-1.05-.08-.3-.96-.51-.87-.22-2.18-1.87-1.32-1.65-2.56-2.64-1.24-1-3.92-2.04-2.69-1.04-4.32-1.06-1.64-.01-2.03-.58-.39-.56-1.81-.49-1.43 .07-2.54-.08-1.11-.16-1.64-.46-.52-.3-1.3 .06-.78 .36-1.44 1.11-.66 .76-1.49 1.05-.83 .29-1.47 .95-.64 .66-2.73 1.27-2.09 .6-3.68 1.71-1.59 1.1-3.97 1.59-2.38 .5-3.3 .27-.92-.24-2.67-2.02-1.75-1.77-2.37-1.39-.61 .39-.55 1.11 .06 .72-.37 .85-.44 .14-.8-.02-.37-.15-.48-.37-.11-.22 .11-.58 .23-.36 .2-.84-.02-.47-.75-.68-.73-.22-.86-1.19-.14-.98-1.38-1.8-1.24-.83-1.87-.62-.62 .21-1.52-.24z';
export const SOBRE_AZUL = { ket: '#fff', istmo: '#ff6f67' };
const partesLogo = (ket, istmo, lineas, mueve = '') => `<path fill="none" stroke="${ket}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" d="${lineas}"/>`
  + `<path${mueve} fill="${istmo}" d="${ISTMO}"/>`;
export const logo = ({ ket = '#1547b0', istmo = '#d0202c' } = {}) => `<svg class="logo" viewBox="0 0 88 48" aria-hidden="true">${partesLogo(ket, istmo, 'M4 5V43M72 5L83.5 24L72 43')}</svg>`;
// El mismo, más apretado y en un cuadrado blanco, para los iconos. `aire` es el margen; `redondo`, el de las esquinas.
export const logoCuadrado = ({ aire = 0, redondo = 0 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-aire} ${-aire} ${64 + 2 * aire} ${64 + 2 * aire}"><rect x="${-aire}" y="${-aire}" width="${64 + 2 * aire}" height="${64 + 2 * aire}" rx="${redondo}" fill="#fff"/>`
  + `${partesLogo('#1547b0', '#d0202c', 'M7 11V53M47 11L58 32L47 53', ' transform="translate(5.2 11.9) scale(.6 .82)"')}</svg>`;

// --- La bandera de Panamá -----------------------------------------------------------------
// Con las proporciones y los colores de Wikipedia. Es un símbolo patrio: no se le cambia ni se le añade nada.
export const bandera = () => '<svg class="bandera" viewBox="0 0 36 24" aria-hidden="true"><path fill="#fff" d="M0 0h36v24H0z"/><path fill="#da121a" d="M18 0h18v12H18z"/><path fill="#072357" d="M0 12h18v12H0z"/>'
  + '<path fill="#072357" d="M9.00 3.00L9.67 5.07L11.85 5.07L10.09 6.35L10.76 8.43L9.00 7.15L7.24 8.43L7.91 6.35L6.15 5.07L8.33 5.07z"/><path fill="#da121a" d="M27.00 15.00L27.67 17.07L29.85 17.07L28.09 18.35L28.76 20.43L27.00 19.15L25.24 20.43L25.91 18.35L24.15 17.07L26.33 17.07z"/></svg>';
