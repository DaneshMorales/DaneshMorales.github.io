// Los textos del sitio y el lugar de cada uno en src/contenido. Con esto se puede cambiar una frase tocándola en la
// página (npm run editar) y pasarla después a su archivo.
//
//   localizar(código)   dónde empieza y termina cada texto, lista y objeto de un archivo
//   editable(html)      la misma página, con cada texto señalado y el programa de scripts/editar/
//   aplicar(cambios)    escribe los cambios en los archivos. También: node scripts/textos.mjs cambios.json
//
// Cada texto se nombra por su camino: `propuesta.preguntas.lista.2.respuesta`.
// Un cambio es { id, antes, ahora }. `ahora` vacío quita el texto, y cada renglón de `ahora` es un párrafo. El `id`
// puede ser también el de un bloque entero (`propuesta.preguntas.lista.2`), una cita (`citas.shor`) o una parte de una
// página (`pagina.por-que.dinero`); las partes de una página no están en un solo archivo y se quitan a mano.
// Para no borrar lo que no es, un bloque dice en `dentro` cuál era uno de sus textos: ['respuesta', 'No. Los temas…'].
// Una nota (`nota.` y el camino de lo que comenta) dice en `ahora` lo que hay que hacer allí. Nunca se aplica sola.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Se importan antes que las plantillas: para editar, los textos se señalan aquí, antes de que nadie los use.
import * as charla from '../src/contenido/charla.mjs';
import * as citas from '../src/contenido/citas.mjs';
import * as contacto from '../src/contenido/contacto.mjs';
import * as fuentes from '../src/contenido/fuentes.mjs';
import * as integrantes from '../src/contenido/integrantes.mjs';
import * as propuesta from '../src/contenido/propuesta.mjs';
import * as recursos from '../src/contenido/recursos.mjs';
import * as sitio from '../src/contenido/sitio.mjs';
import * as temas from '../src/contenido/temas.mjs';
import * as carreras from '../src/contenido/textos-carreras.mjs';
import * as estudiantes from '../src/contenido/textos-estudiantes.mjs';
import * as inicio from '../src/contenido/textos-inicio.mjs';
import * as porQue from '../src/contenido/textos-por-que.mjs';
import * as textosTemas from '../src/contenido/textos-temas.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MODULOS = {
  charla, contacto, fuentes, integrantes, propuesta, recursos, sitio, temas,
  'textos-carreras': carreras, 'textos-estudiantes': estudiantes, 'textos-inicio': inicio, 'textos-por-que': porQue, 'textos-temas': textosTemas,
};
const archivo = (nombre) => path.join(RAIZ, 'src', 'contenido', `${nombre}.mjs`);

const TEXTO = /'(?:[^'\\\n]|\\[^])*'|"(?:[^"\\\n]|\\[^])*"/y;
const literal = (s) => `'${s.replace(/[\\']/g, '\\$&')}'`;
// Lo que nunca escribe la página para editar: otras etiquetas, programas y direcciones raras. Se deja para revisarlo a mano.
const RARO = /<(?!\/?(?:a|b|strong|i|em|cite|var|sub|sup|span)\b)[a-z!/?]|<[^>]*\son\w+\s*=|href="(?!https?:|mailto:|#|\{\{raiz\}\})/i;
const seguir = (objeto, camino) => camino.split('.').reduce((o, k) => o?.[k], objeto);

// Solo entiende objetos, listas y textos escritos tal cual. Lo que se calcula (una llamada, una variable) se salta.
export function localizar(codigo) {
  const lugares = new Map();
  let i = 0;
  const comer = (re) => { re.lastIndex = i; const m = re.exec(codigo); if (m) i = re.lastIndex; return m?.[0]; };
  const blancos = () => comer(/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/y);
  const saltar = () => {
    for (let hondo = 0; i < codigo.length && (hondo || !/[,;\])}]/.test(codigo[i])); i += 1) {
      if (comer(TEXTO) || comer(/`(?:[^`\\]|\\[^])*`|\/\/.*|\/\*[^]*?\*\//y)) i -= 1;
      else if ('([{'.includes(codigo[i])) hondo += 1;
      else if (')]}'.includes(codigo[i])) hondo -= 1;
    }
  };
  const valor = (camino) => {
    blancos();
    const de = i, abre = comer(/[[{]/y);
    if (abre) {
      for (let n = 0; blancos(), i < codigo.length && !comer(/[\]}]/y); n += 1) {
        const clave = abre === '[' ? n : comer(TEXTO)?.slice(1, -1) ?? comer(/[\w$]+/y);
        if (abre === '{') { blancos(); comer(/:/y); }
        valor(`${camino}.${clave}`);
        blancos();
        comer(/,/y);
      }
    }
    const tipo = abre ? { '[': 'lista', '{': 'objeto' }[abre] : comer(TEXTO) && 'texto', a = i;
    blancos();
    // Si sigue algo más, era el principio de una cuenta: 'a' + b
    if (tipo && (i >= codigo.length || /[,;\])}]/.test(codigo[i]))) lugares.set(camino, { de, a, tipo });
    else { [...lugares.keys()].filter((k) => k.startsWith(`${camino}.`)).forEach((k) => lugares.delete(k)); saltar(); }
  };
  for (const m of codigo.matchAll(/^export const (\w+) = /gm)) { i = m.index + m[0].length; valor(m[1]); }
  return lugares;
}

// --- Pasar los cambios a los archivos -----------------------------------------------------------
export function aplicar(cambios) {
  const codigos = new Map(Object.keys(MODULOS).map((n) => [n, readFileSync(archivo(n), 'utf8')]));
  const hechos = [], aMano = [];
  // El texto de un lugar. Los archivos pueden haber cambiado desde que se importaron, así que se lee del código.
  const dice = (codigo, { de, a }) => codigo.slice(de, a).slice(1, -1).replace(/\\([^])/g, '$1');

  const pendientes = [];
  for (const cambio of cambios) {
    if (cambio.id.startsWith('nota.') || RARO.test(cambio.ahora)) { aMano.push(cambio); continue; }
    const cita = /^citas\.(\w+)$/.exec(cambio.id)?.[1], sitios = [], [clave, texto] = cambio.dentro ?? [], lista = cambio.id.replace(/\.\d+$/, '');
    for (const [nombre, codigo] of codigos) {
      const lugares = localizar(codigo), esBloque = (id) => { const l = clave && !cambio.ahora && id.replace(/\.\d+$/, '') === lista && lugares.get(`${id}.${clave}`); return l && l.tipo === 'texto' && dice(codigo, l) === texto; };
      for (const [id, l] of lugares) {
        const suyo = cita ? l.tipo === 'texto' && /\.citas\.\d+$/.test(id) && dice(codigo, l) === cita
          : l.tipo === 'texto' ? cambio.antes && dice(codigo, l) === cambio.antes : esBloque(id);
        if (suyo) sitios.push({ nombre, id, de: l.de });
      }
    }
    // Si algo se movió desde que se hizo el cambio, vale el único texto que diga lo mismo que decía ese.
    const exacto = sitios.find((s) => s.id === cambio.id), cual = exacto ? [exacto] : cita || sitios.length === 1 ? sitios : [];
    if (cual.length) cual.forEach((s) => pendientes.push({ ...s, cambio })); else aMano.push(cambio);
  }

  // Del final al principio de cada archivo: así lo que falta por cambiar no se mueve de lugar.
  for (const { nombre, id, cambio } of pendientes.sort((a, b) => b.de - a.de)) {
    const codigo = codigos.get(nombre), lugares = localizar(codigo), { de, a, tipo } = lugares.get(id);
    const enLista = lugares.get(id.replace(/\.[^.]+$/, ''))?.tipo === 'lista';
    const parrafos = tipo === 'texto' && !/^citas\./.test(cambio.id) ? cambio.ahora.split('\n').filter(Boolean).map(literal) : [];
    const sangria = /(?:^|\n)([ \t]*)$/.exec(codigo.slice(0, de))?.[1];
    let desde = de, hasta = a, nuevo;
    if (parrafos.length || !enLista) {
      nuevo = parrafos.length < 2 ? parrafos[0] ?? "''" : enLista ? parrafos.join(sangria === undefined ? ', ' : `,\n${sangria}`) : `[${parrafos.join(', ')}]`;
    } else { // se quita de la lista, con su coma y, si ocupaba el renglón, con él
      nuevo = '';
      const resto = codigo.slice(a), renglon = sangria !== undefined && /^,?[ \t]*(?:\/\/.*)?\n/.exec(resto), coma = /^\s*,[ \t]*/.exec(resto);
      if (renglon) { desde -= sangria.length; hasta += renglon[0].length; }
      else if (coma) hasta += coma[0].length;
      else desde -= /,?\s*$/.exec(codigo.slice(0, de))[0].length;
    }
    codigos.set(nombre, codigo.slice(0, desde) + nuevo + codigo.slice(hasta));
    if (!hechos.includes(cambio)) hechos.push(cambio);
  }
  const archivos = [...codigos].map(([n, ahora]) => ({ nombre: `${n}.mjs`, ruta: archivo(n), antes: readFileSync(archivo(n), 'utf8'), ahora })).filter((x) => x.antes !== x.ahora);
  const mensaje = `${hechos.length} de ${cambios.length} cambio(s) pasados a ${archivos.map((x) => x.nombre).join(', ') || 'ningún archivo'}.${aMano.length ? ` Para hacer a mano: ${aMano.map((c) => (c.id.startsWith('nota.') ? `la nota «${c.ahora}»` : c.id)).join(', ')}.` : ''}`;
  return { archivos, aMano, mensaje };
}

// --- Señalar los textos en las páginas -------------------------------------------------------------
// Antes de armar las páginas, a cada texto se le ponen al principio su número y al final una marca, con caracteres
// que no se ven y que nadie más usa. Donde esas marcas caen dentro de una página, ahí está el texto.
const [ABRE, CIERRA, FIN, CIFRA] = ['\uE000', '\uE001', '\uE002', 0xe010];
const MARCAS = /[\uE000-\uE01F]/g;
const textos = [];
// Lo que no es texto para leer: claves, direcciones, fechas y números de los dibujos.
const NO = /(?:^|\.)(?:asunto|compartir|slug|clave|grupo|url|ruta|sigue|idiomaNombre|rutaBase|whatsapp|revisado|id|lang|cierre(?!\.)|correo|web|video|fecha|minuto|dibujo|animacion|citas|definiciones|temas\.\d+|tema|referencias|leer|casos|matrices\.\d+\.[01]|botones\.\d+\.0|partes\.\d+\.0|materias\.\d+\.idea|lista\.\d+\.1\.\d+|afuera\.\d+\.enlace)(?:\.|$)/;

if (process.env.EDITAR) {
  const marcar = (objeto, clave, id) => {
    const numero = [...textos.length.toString(16)].map((c) => String.fromCharCode(CIFRA + parseInt(c, 16))).join('');
    textos.push({ id, valor: objeto[clave] });
    objeto[clave] = ABRE + numero + CIERRA + objeto[clave] + FIN;
  };
  for (const [nombre, modulo] of Object.entries(MODULOS)) {
    const codigo = readFileSync(archivo(nombre), 'utf8');
    for (const [id, { de, a, tipo }] of localizar(codigo)) {
      const [, camino, clave] = /^(.*)\.([^.]+)$/.exec(id) ?? [], valor = seguir(modulo, id);
      if (tipo === 'texto' && camino && valor && !NO.test(nombre === 'temas' ? id.replace(/^temas\.\d+/, '') : id) && literal(valor) === literal(codigo.slice(de + 1, a - 1).replace(/\\([^])/g, '$1'))) marcar(seguir(modulo, camino), clave, id);
    }
  }
  for (const clave of Object.keys(citas.citas)) marcar(citas.citas[clave], 'texto', `citas.${clave}`);
}
// Los que conviene mirar primero: una lista, si existe, de textos o de pares [texto, por qué]. Salen subrayados con puntos al editar.
const LISTA = path.join(RAIZ, 'notas', 'por-revisar.json');
const porRevisar = new Map((process.env.EDITAR && existsSync(LISTA) ? JSON.parse(readFileSync(LISTA, 'utf8')) : []).map((x) => (Array.isArray(x) ? x : [x, 'Falta decirlo con tus palabras.'])));

export function editable(html, { raiz, ruta }) {
  const usados = {};
  const cuerpo = html.replace(/<(script|style|svg|title)\b[^]*?<\/\1>|<[^>]*>|[^<]+/g, (trozo) => (trozo[0] === '<' ? trozo.replace(MARCAS, '')
    : trozo.replace(/\uE000([\uE010-\uE01F]+)\uE001|\uE002/g, (_, numero) => {
      if (!numero) return '</x-t>';
      const { id, valor } = textos[parseInt([...numero].map((c) => (c.charCodeAt(0) - CIFRA).toString(16)).join(''), 16)];
      usados[id] = valor;
      return `<x-t n="${id}">`;
    })));
  const paginas = [['', 'Portada'], ...sitio.navegacion.map((p) => [p.ruta, p.texto.replace(MARCAS, '')])];
  const datos = JSON.stringify({ raiz, ruta, paginas, textos: usados, revisar: Object.fromEntries(Object.entries(usados).filter(([, texto]) => porRevisar.has(texto)).map(([id, texto]) => [id, porRevisar.get(texto)])) }).replace(/</g, '\\u003c');
  return cuerpo.replace('</head>', () => `<link rel="stylesheet" href="${raiz}editar/editar.css">\n</head>`)
    .replace('</body>', () => `<script type="application/json" id="textos">${datos}</script>\n<script type="module" src="${raiz}editar/editar.js"></script>\n</body>`);
}

// --- Desde la terminal -----------------------------------------------------------------------------
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { archivos, mensaje } = aplicar(JSON.parse(readFileSync(process.argv[2], 'utf8')));
  for (const { ruta, ahora } of archivos) writeFileSync(ruta, ahora);
  console.log(mensaje);
}
