// Genera src/contenido/mundo-geometria.mjs: el contorno de cada país, para pintarlo según sus artículos.
//
// Países: Natural Earth 1:50 millones (dominio público), en la versión de Visionscarto, que sigue las fronteras
// de las Naciones Unidas (paquete de npm visionscarto-world-atlas, licencia BSD de 3 cláusulas).
// Uso:  node scripts/figuras/mundo.mjs [archivo 50m.json]     Sin archivo, descarga el paquete de npm.
//
// Proyección Equal Earth, que respeta las áreas. El corte cae en el Pacífico, así que ningún país sale partido.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';

const PAQUETE = 'https://registry.npmjs.org/visionscarto-world-atlas/-/visionscarto-world-atlas-1.0.1.tgz';
const HUELLA = 'c06173123eb5468f40c82f4d2e8bf044fcf8b0a347980c9750f282c012942763'; // sha256 del .tgz
const CENTRO = 11, NORTE = 80, SUR = -56; // el corte queda a 169° O
const UNIDADES = 10000; // ancho del mapa: con números enteros el archivo pesa menos

// Lo que se ve al acercarse a cada región (oeste, sur, este y norte, en grados) y sus países. Un país que no está en
// ninguna, como Estados Unidos o Rusia, ya se ve bien en el mapa completo.
// `alLado`: nombres que van en el mar, junto al país (longitud, latitud, alineación; «ancho», solo en pantallas
// anchas). Los demás van dentro de su país, si caben.
const FORMA = 1.5; // ancho entre alto de una región
const VISTAS = {
  // De Alaska a Fiyi: así el océano de los lados no le quita tamaño a los países.
  mundo: { lados: [1100, 9650], paises: 'US CN IN BR', alLado: { PA: [-82.6, 3.4, 'end'] } },
  centroamerica: {
    borde: [-96, 5, -66, 25], paises: 'MX GT BZ HN SV NI CR PA CU HT DO JM PR BS TT BB LC VC GD AG DM KN MS AI VG VI TC KY AW CW SX MF BL GP MQ',
    alLado: {
      PA: [-80.3, 6.4, 'middle'], GT: [-92, 13.7, 'end'], SV: [-89.6, 12.5, 'end'], CR: [-85.9, 9.3, 'end'], BZ: [-87.6, 17.6, 'start'], HN: [-83, 15.2, 'start'], NI: [-83.2, 12.4, 'start'],
      CU: [-79, 21.2, 'middle'], JM: [-77.3, 17, 'middle'], HT: [-72.8, 20.5, 'middle', 'ancho'], DO: [-69.8, 16.8, 'middle'], PR: [-66.4, 19.1, 'middle', 'ancho'],
    },
  },
  suramerica: {
    borde: [-82, -55.5, -34, 13], paises: 'CO VE GY SR GF EC PE BR BO PY UY AR CL FK',
    alLado: { CO: [-79, 3.4, 'end'], VE: [-59.6, 10.2, 'start'], EC: [-82, -1.8, 'end'], PE: [-80, -11.5, 'end'], CL: [-74.6, -34, 'end'], UY: [-52.8, -35, 'start'], AR: [-61.6, -42.5, 'start'] },
  },
  europa: {
    borde: [-11, 35.5, 32, 62.5], paises: 'IS IE GB IM JE GG FO NO SE FI AX DK EE LV LT PL DE NL BE LU FR MC ES PT AD IT SM VA MT CH LI AT CZ SK HU SI HR BA RS ME XK AL MK GR BG RO MD UA BY CY',
    alLado: { PT: [-10.2, 39.3, 'end'], IE: [-11, 53, 'end'], GB: [-7.6, 56.9, 'end'], GR: [22.5, 35.7, 'middle'] },
  },
  asia: {
    borde: [34, -10.5, 142, 53], paises: 'TR GE AM AZ SY LB IL PS JO IQ KW SA BH QA AE OM YE IR AF PK IN LK MV NP BT BD MM TH LA KH VN MY SG BN ID TL PH CN HK MO TW MN KP KR JP KZ UZ TM KG TJ',
    alLado: { JP: [142.5, 34.5, 'start'], KR: [130.4, 33.2, 'start', 'ancho'], TW: [122.8, 23, 'start'], PH: [127, 11.5, 'start'], SG: [103, -0.6, 'end', 'ancho'] },
  },
  africa: {
    borde: [-18, -35.5, 52, 37.8], paises: 'DZ AO BJ BW BF BI CM CV CF TD KM CG CD CI DJ EG GQ ER ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU YT MA MZ NA NE NG RE RW SH ST SN SC SL SO ZA SS SD SZ TZ TG TN UG EH ZM ZW',
    alLado: { MA: [-10.6, 31.2, 'end'], SN: [-18.3, 14.4, 'end'], GH: [-1, 2.4, 'middle'], KE: [41.6, -2.8, 'start'] },
  },
};
// Tamaño de los nombres, en partes del ancho del cuadro: 13 px en un teléfono y 16 en una pantalla ancha, donde el
// mapa mide 688. Es el mismo `--letra` de los estilos.
const PANTALLA = 688, LETRA = { telefono: 0.035, ancho: 0.023 };

// --- Leer el paquete ------------------------------------------------------------------
async function atlas() {
  if (process.argv[2]) return JSON.parse(await readFile(process.argv[2], 'utf8'));
  const tgz = Buffer.from(await (await fetch(PAQUETE)).arrayBuffer());
  const huella = createHash('sha256').update(tgz).digest('hex');
  if (huella !== HUELLA) throw new Error(`El paquete descargado no es el esperado: ${huella}`);
  const tar = gunzipSync(tgz);
  for (let i = 0; i < tar.length;) {
    const nombre = tar.toString('utf8', i, i + 100).replace(/\0.*$/s, ''), largo = parseInt(tar.toString('utf8', i + 124, i + 136), 8) || 0;
    if (nombre.endsWith('world/50m.json')) return JSON.parse(tar.toString('utf8', i + 512, i + 512 + largo));
    i += 512 + Math.ceil(largo / 512) * 512;
  }
  throw new Error('El paquete no trae world/50m.json');
}
const mapa = await atlas();

// --- Proyección Equal Earth (Šavrič, Patterson y Jenny, 2018) ----------------------------
const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2, RAD = Math.PI / 180;
const ejeY = (t) => t * (A1 + A2 * t ** 2 + A3 * t ** 6 + A4 * t ** 8);
const derivada = (t) => A1 + 3 * A2 * t ** 2 + 7 * A3 * t ** 6 + 9 * A4 * t ** 8;
const plano = (lon, lat) => { const t = Math.asin(M * Math.sin(lat * RAD)); return [(lon - CENTRO) * RAD * Math.cos(t) / (M * derivada(t)), ejeY(t)]; };
const ESC = UNIDADES / (2 * plano(CENTRO + 180, 0)[0]), ARRIBA = plano(CENTRO, NORTE)[1];
const proyectar = (lon, lat) => { const [x, y] = plano(lon, lat); return [UNIDADES / 2 + x * ESC, (ARRIBA - y) * ESC]; };
const ANCHO = UNIDADES, ALTO = Math.round((ARRIBA - plano(CENTRO, SUR)[1]) * ESC);

// El cuadro de cada región: lo que abarca su borde, ensanchado hasta tener la forma.
for (const v of Object.values(VISTAS)) {
  if (v.lados) { v.caja = [v.lados[0], 0, v.lados[1] - v.lados[0], ALTO]; continue; }
  const [oeste, sur, este, norte] = v.borde, medio = (sur + norte) / 2, arriba = proyectar(oeste, norte)[1], abajo = proyectar(oeste, sur)[1];
  const izquierda = proyectar(oeste, medio)[0], derecha = proyectar(este, medio)[0], w = Math.max(derecha - izquierda, (abajo - arriba) * FORMA), h = w / FORMA;
  v.caja = [(izquierda + derecha - w) / 2, (arriba + abajo - h) / 2, w, h].map(Math.round);
}
// Cuántas unidades del mapa mide un píxel donde está ese punto, en la vista que más lo acerca.
const pixel = ([x, y]) => Math.min(...Object.values(VISTAS).filter(({ caja: [a, b, w, h] }) => x >= a && x <= a + w && y >= b && y <= b + h).map(({ caja }) => caja[2]), ANCHO) / PANTALLA;

// --- Los arcos, en longitud y latitud. Cada frontera es un solo arco, así que dos vecinos encajan siempre -------------
const { scale: [ex, ey], translate: [ox, oy] } = mapa.transform;
const arcos = mapa.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * ex + ox, (y += dy) * ey + oy]); });

// Quitar los puntos que no se notan (Visvalingam y Whyatt, 1993): fuera el que forma el triángulo más pequeño con
// sus vecinos, hasta que todos pasen del umbral. Se conserva más detalle donde el mapa se acerca más.
function simplificar(arco) {
  const p = arco.map(([lon, lat]) => { const xy = proyectar(lon, lat); return { lon, lat, xy, minima: 1.4 * pixel(xy) ** 2 }; });
  const area = (a, b, c) => Math.abs((b.xy[0] - a.xy[0]) * (c.xy[1] - a.xy[1]) - (c.xy[0] - a.xy[0]) * (b.xy[1] - a.xy[1])) / 2;
  const cerrado = arco[0][0] === arco.at(-1)[0] && arco[0][1] === arco.at(-1)[1], minimo = cerrado ? 4 : 2;
  while (p.length > minimo) {
    let peor = -1, valor = 1;
    for (let i = 1; i < p.length - 1; i++) {
      const v = area(p[i - 1], p[i], p[i + 1]) / p[i].minima;
      if (v < valor) { valor = v; peor = i; }
    }
    if (peor < 0) break;
    p.splice(peor, 1);
  }
  return p.map(({ lon, lat }) => [lon, lat]);
}
const simples = arcos.map(simplificar);

// --- De los arcos a los países --------------------------------------------------------------
const anillo = (indices) => indices.flatMap((i, k) => { const a = i < 0 ? [...simples[~i]].reverse() : simples[i]; return k ? a.slice(1) : a; });
// La longitud sigue de corrido aunque el país pase de los 180°, y cada pedazo va entero al lado donde está su centro.
function continuo(r) {
  let giro = 0;
  const s = r.map(([lon, lat], i) => { if (i) { const d = lon - r[i - 1][0]; if (d > 180) giro -= 360; else if (d < -180) giro += 360; } return [lon + giro, lat]; });
  const xs = s.map((q) => q[0]), medio = (Math.min(...xs) + Math.max(...xs)) / 2, mover = medio < CENTRO - 180 ? 360 : medio > CENTRO + 180 ? -360 : 0;
  return s.map(([lon, lat]) => [lon + mover, lat]);
}
const superficie = (r) => r.reduce((s, [x, y], i) => { const [u, v] = r[(i + 1) % r.length]; return s + x * v - u * y; }, 0) / 2;

// El código de dos letras de cada país. OpenAlex cuenta aparte los territorios franceses de ultramar.
const ESPECIALES = { CYN: 'CY', SOL: 'SO', XKX: 'XK', KAS: '', IOA: null, ATA: null, ATC: null, HMD: null, ATF: null, SGS: null };
const codigo = ({ id, properties: { a3 } }) => (a3 in ESPECIALES ? ESPECIALES[a3] : new Intl.Locale(`und-${String(id).padStart(3, '0')}`).region);
const ULTRAMAR = [['GF', -55, -51, 2, 6], ['GP', -62, -61, 15.7, 16.6], ['MQ', -61.3, -60.7, 14.3, 15], ['RE', 55, 56, -21.5, -20.7], ['YT', 45, 45.4, -13.1, -12.5]];
const paises = {};
for (const g of mapa.objects.countries.geometries) {
  const p = codigo(g);
  if (p === null) continue;
  for (const poligono of g.type === 'Polygon' ? [g.arcs] : g.arcs) {
    const anillos = poligono.map((r) => continuo(anillo(r))), [lon, lat] = anillos[0][0];
    const aparte = p === 'FR' && ULTRAMAR.find(([, o, e, s, n]) => lon > o && lon < e && lat > s && lat < n);
    (paises[aparte ? aparte[0] : p] ??= []).push(anillos.map((r) => r.slice(0, -1).map(([a, b]) => proyectar(a, b))));
  }
}

// --- Escribir ----------------------------------------------------------------------------------
const DIMINUTO = 700; // en unidades cuadradas: un país así de pequeño lleva además un punto, para que se vea
const trazo = (anillos) => anillos.map((r) => {
  if (new Set(r.map((q) => q.map(Math.round).join())).size < 3) return '';
  let [x, y] = r[0].map(Math.round), d = `M${x} ${y}l`, antes = '';
  for (const q of r.slice(1)) {
    const [u, v] = q.map(Math.round), dx = u - x, dy = v - y;
    if (!dx && !dy) continue;
    d += `${antes && dx >= 0 ? ' ' : ''}${dx}${dy >= 0 ? ' ' : ''}${dy}`; antes = 1; x = u; y = v;
  }
  return `${d}z`;
}).join('');
const salida = {}, lugares = {};
let islas = 0;
for (const [p, poligonos] of Object.entries(paises).sort(([a], [b]) => a.localeCompare(b))) {
  const conArea = poligonos.map((a) => ({ a, s: Math.abs(superficie(a[0])) })).filter(({ a }) => a[0].some(([, y]) => y < ALTO)).sort((a, b) => b.s - a.s);
  if (!conArea.length) continue;
  const total = conArea.reduce((s, q) => s + q.s, 0);
  // Las islas que no llegan a verse se quitan, salvo la mayor de cada país.
  const visibles = conArea.filter(({ s, a }, i) => i === 0 || s > 5 * pixel(a[0][0]) ** 2);
  islas += conArea.length - visibles.length;
  if (p) {
    const mayor = conArea[0].a[0], xs = mayor.map((q) => q[0]), ys = mayor.map((q) => q[1]);
    lugares[p] = [Math.round((Math.min(...xs) + Math.max(...xs)) / 2), Math.round((Math.min(...ys) + Math.max(...ys)) / 2), total < DIMINUTO ? 1 : 0];
  }
  // Uno tan pequeño que se queda sin contorno, como Macao, se dibuja como un rombo.
  salida[p] = visibles.map(({ a }) => trazo(a)).join('') || (p && `M${lugares[p][0] - 4} ${lugares[p][1]}l4-4 4 4-4 4z`);
}
// --- Nombres -------------------------------------------------------------------------------------
// Dentro del país, en el renglón más ancho que tenga, si caben.
const nombres = new Intl.DisplayNames(['es-PA'], { type: 'region' }), CORTOS = { US: 'EE. UU.', DO: 'Rep. Dominicana' };
const nombre = (p) => CORTOS[p] ?? nombres.of(p);
const largo = (p, letra) => nombre(p).length * letra * 0.47;
const marco = ([p, x, y, ancla], letra) => { const l = largo(p, letra), a = ancla === 'end' ? x - l : ancla === 'start' ? x : x - l / 2; return [a - letra * 0.2, y - letra * 0.8, a + l + letra * 0.2, y + letra * 0.3]; };
function renglon(poligono, alto) {
  const cortes = (y) => poligono.flatMap((r) => r.flatMap(([x, v], i) => { const [u, w] = r[(i + 1) % r.length]; return v > y !== w > y ? [x + ((y - v) / (w - v)) * (u - x)] : []; })).sort((a, b) => a - b);
  const tramos = (y) => { const c = cortes(y); return c.flatMap((x, i) => (i % 2 ? [] : [[x, c[i + 1]]])); };
  const ys = poligono[0].map((q) => q[1]), arriba = Math.min(...ys), abajo = Math.max(...ys);
  let mejor = { ancho: 0 };
  for (let k = 1; k < 40; k++) {
    const y = arriba + ((abajo - arriba) * k) / 40;
    for (const [a, b] of tramos(y)) {
      let i = a, d = b;
      for (const v of [y - alto / 2, y + alto / 2]) { const t = tramos(v).map(([p, q]) => [Math.max(p, i), Math.min(q, d)]).sort((p, q) => q[1] - q[0] - p[1] + p[0])[0]; if (!t || t[1] <= t[0]) { i = d; break; } [i, d] = t; }
      if (d - i > mejor.ancho) mejor = { ancho: d - i, x: (i + d) / 2, y };
    }
  }
  return mejor;
}
// Los nombres se ponen del país más grande al más pequeño, y ninguno encima de otro. Pueden salirse un poco del país.
const HOLGURA = 1.4, vistas = {}, rotulos = {};
for (const [k, { lados, caja, paises: suyos, alLado }] of Object.entries(VISTAS)) {
  const dentro = (p) => { const [x, y] = lugares[p] ?? [-1, -1]; return x > caja[0] && x < caja[0] + caja[2] && y > caja[1] && y < caja[1] + caja[3]; };
  vistas[k] = { caja, paises: lados ? '' : suyos.split(' ').filter(dentro).join(' ') };
  const area = (p) => Math.max(...(paises[p] ?? []).map((q) => Math.abs(superficie(q[0]))));
  const orden = suyos.split(' ').filter((p) => paises[p]).sort((p, q) => area(q) - area(p));
  if (!orden.includes('PA') && alLado.PA) orden.unshift('PA');
  const puestos = [];
  for (const [soloAncho, letra] of [LETRA.telefono, LETRA.ancho].entries()) {
    const t = letra * caja[2], ocupadas = puestos.map((r) => marco(r, t));
    for (const p of orden) {
      if (puestos.some((r) => r[0] === p)) continue;
      let r;
      if (alLado[p]) {
        const [lon, lat, ancla, donde] = alLado[p];
        if (donde === 'ancho' && !soloAncho) continue;
        r = [p, ...proyectar(lon, lat).map(Math.round), ancla, soloAncho];
      } else {
        const mayor = [...paises[p]].sort((a, b) => Math.abs(superficie(b[0])) - Math.abs(superficie(a[0])))[0], g = renglon(mayor, t * 0.6);
        if (g.ancho * HOLGURA < largo(p, t)) continue;
        r = [p, Math.round(g.x), Math.round(g.y + t * 0.24), 'middle', soloAncho];
      }
      const m = marco(r, t);
      if (m[0] < caja[0] || m[2] > caja[0] + caja[2] || m[1] < caja[1] || m[3] > caja[1] + caja[3] || ocupadas.some((o) => m[0] < o[2] && o[0] < m[2] && m[1] < o[3] && o[1] < m[3])) continue;
      puestos.push(r); ocupadas.push(m);
    }
  }
  rotulos[k] = puestos;
}
const texto = `// Generado por scripts/figuras/mundo.mjs. No editar a mano.
// Países: Natural Earth (dominio público), en la versión de Visionscarto (© Visionscarto, licencia BSD de 3 cláusulas).
// Proyección Equal Earth, en unidades enteras.
// Contorno de cada país o territorio, por código ISO.
export const paises = {
${Object.entries(salida).map(([p, d]) => `  ${p || "''"}: '${d}',`).join('\n')}
};
// Centro de cada uno; el tercer número es 1 si es tan pequeño que hay que marcarlo con un punto.
export const lugares = {
${Object.entries(lugares).map(([p, l]) => `  ${p}: [${l.join(', ')}],`).join('\n')}
};
// Lo que se ve en el mapa completo y al acercarse a cada región (x, y, ancho y alto), y los países que llevan a ella.
export const vistas = {
${Object.entries(vistas).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`).join('\n')}
};
// Nombres que se ven en cada vista: país, x, y, alineación y 1 si solo cabe en pantallas anchas.
export const rotulos = {
${Object.entries(rotulos).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`).join('\n')}
};
`;
const archivo = new URL('../../src/contenido/mundo-geometria.mjs', import.meta.url);
await writeFile(process.env.SALIDA_MUNDO ?? archivo, texto);
console.log(`mundo-geometria.mjs: ${texto.length} bytes, ${Object.keys(salida).length} países y territorios, ${islas} islas pequeñas fuera, alto ${ALTO}`);
