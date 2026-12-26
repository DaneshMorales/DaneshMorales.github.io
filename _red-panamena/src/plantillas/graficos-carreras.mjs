// Las figuras de la página «Por carrera». Lo que no se mueve se dibuja aquí; lo que se mueve lo dibuja la misma
// escena que usa el navegador (src/estatico/js/), detenida en un instante. Por eso la figura fija y la animada
// no pueden decir cosas distintas.

import { lienzoSVG } from './lienzo-svg.mjs';
import { esc } from './utilidades.mjs';
import * as transmonAnimado from '../estatico/js/transmon.js';
import * as ionesAnimados from '../estatico/js/iones.js';
import * as atomosAnimados from '../estatico/js/atomos.js';
import * as fotonesAnimados from '../estatico/js/fotones.js';
import * as rmnAnimada from '../estatico/js/rmn.js';
import * as cuadradoAnimado from '../estatico/js/cuadrado.js';
import * as potenciasAnimadas from '../estatico/js/potencias.js';
import * as neveraAnimada from '../estatico/js/nevera.js';
import { rosca as pintarRosca, TRES } from '../estatico/js/rosca.js';
import { resolver, EJ } from '../estatico/js/transmon-fisica.js';
import { separacion, RETRASO, DETECTOR, CENTRO, LEJOS } from '../estatico/js/fotones-fisica.js';

const r1 = (n) => Math.round(n * 10) / 10 + 0;
const azarFijo = (semilla) => () => (semilla = (semilla * 48271) % 2147483647) / 2147483647;
const serie = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// El instante de una escena al cabo de `segundos`. Cada figura recibe el suyo en `en`.
function instante({ crear }, segundos, semilla) {
  const escena = crear(azarFijo(semilla)), { ctx, svg } = lienzoSVG();
  for (let i = 0; i < segundos * 60; i++) escena.paso(1 / 60);
  escena.dibujar(ctx, 1);
  return `<g class="fijo">${svg()}</g>`;
}

const figura = (id, clase, alto, titulo, descripcion, dibujo) =>
  `<svg class="${clase}" viewBox="0 0 480 ${alto}" role="img" aria-labelledby="${id}-t ${id}-d">`
  + `<title id="${id}-t">${esc(titulo)}</title><desc id="${id}-d">${esc(descripcion)}</desc>${dibujo}</svg>`;
const caja = (clase, x, y, w, h, r = 3) => `<rect class="${clase}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}"/>`;
const letra = (t, x, y, { clase = 's-rotulo', ancla = 'middle' } = {}) => `<text class="${clase}" x="${r1(x)}" y="${r1(y)}" text-anchor="${ancla}">${esc(t)}</text>`;
const linea = (puntos) => puntos.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join('');

// --- Las cinco máquinas -----------------------------------------------------------------
export function superconductores({ titulo, descripcion, rotulos, en = 11.4 }) {
  const { X, Y, PLACAS, CABLE, MEDIO } = transmonAnimado, niveles = resolver().slice(0, 2);
  const [[px, py, pw, ph], [, qy]] = PLACAS, cx = px + pw / 2;
  const nivel = ({ E }, i) => {
    const borde = Math.acos(-E / EJ), [a, b] = [X(-borde), X(borde)];
    return `<path class="s-nivel" d="M${r1(a)} ${r1(Y(E))}H${r1(b)}"/><path class="s-guion" d="M${r1(b + 7)} ${r1(Y(E))}H456"/>${letra(String(i), 470, Y(E) + 6, { clase: i ? 's-rotulo s-rotulo--uno' : 's-rotulo' })}`;
  };
  return figura('transmon', 's-figura', 250, titulo, descripcion,
    caja('s-silicio', 0, 36, 206, 198, 4)
    + letra(rotulos.circuito, 103, 22) + letra(rotulos.energia, X(0), 22)
    + `<path class="s-cable" d="M0 ${MEDIO}H${CABLE}"/>`
    + PLACAS.map(([x, y, w, h]) => caja('s-placa', x, y, w, h, 4)).join('')
    + `<path class="s-union" d="M${cx} ${py + ph}V${qy}M${cx - 8} ${MEDIO - 8}l16 16m0 -16l-16 16"/>`
    + `<path class="s-pozo" d="${linea(serie(61, (i) => { const f = -1.45 + (2.9 * i) / 60; return [X(f), Y(-EJ * Math.cos(f))]; }))}"/>`
    + niveles.map(nivel).join('')
    + instante(transmonAnimado, en, 5));
}

export function iones({ titulo, descripcion, rotulos, en = 5.0 }) {
  const n = 8, ancho = 480 / n;
  return figura('iones', 's-figura', 250, titulo, descripcion,
    caja('s-silicio', 0, 200, 480, 50, 0)
    + serie(n, (i) => caja('s-compuerta', i * ancho + 3, 186, ancho - 6, 14, 2)).join('')
    + letra(rotulos.chip, 14, 238, { clase: 's-rotulo s-rotulo--tenue', ancla: 'start' })
    + instante(ionesAnimados, en, 3));
}

export function atomos({ titulo, descripcion, en = 7.4 }) {
  const { COLUMNAS, FILAS, enX, enY } = atomosAnimados;
  const pinzas = serie(COLUMNAS * FILAS, (i) => `M${r1(enX(i % COLUMNAS) - 14)} ${enY(Math.floor(i / COLUMNAS))}a14 14 0 1 0 28 0a14 14 0 1 0 -28 0`).join('');
  return figura('atomos', 's-figura', 250, titulo, descripcion, `<path class="s-pinza" d="${pinzas}"/>${instante(atomosAnimados, en, 4)}`);
}

export function fotones({ titulo, descripcion, en = 27.2 }) {
  const xs = serie(121, (i) => i * (DETECTOR / 120));
  const guia = (lado) => linea(xs.map((x) => [x, CENTRO + lado * separacion(x)]));
  const detector = (y) => `<path class="s-detector" d="M${DETECTOR} ${y - 17}a17 17 0 0 1 0 34z"/>`;
  return figura('fotones', 's-figura', 250, titulo, descripcion,
    caja('s-silicio', 0, 54, 480, 142, 4)
    + `<path class="s-guia" d="${guia(-1)}${guia(1)}"/>`
    + `<path class="s-cable" d="M${RETRASO} 53V64"/>${caja('s-calentador', RETRASO - 30, 63, 60, 24, 4)}`
    + `<circle class="s-reloj" cx="${RETRASO}" cy="34" r="19"/>`
    + detector(CENTRO - LEJOS) + detector(CENTRO + LEJOS)
    + letra('0', 12, 43) + letra('1', 12, 220, { clase: 's-rotulo s-rotulo--uno' })
    + instante(fotonesAnimados, en, 9));
}

export function rmn({ titulo, descripcion, rotulos, en = 4.9 }) {
  const { CENTRO: [cx, cy], BOBINA, PANTALLA: [x, y, w, h] } = rmnAnimada;
  const vueltas = [-1, 1].flatMap((s) => [0, 1, 2].map((k) => cx + s * (BOBINA - 6 - 11 * k)));
  return figura('rmn', 's-figura', 250, titulo, descripcion,
    `<path class="s-campo" d="${serie(4, (i) => `M${cx - 51 + 34 * i} 30V220`).join('')}"/>`
    + caja('s-contacto', cx - 72, 0, 144, 32) + caja('s-contacto', cx - 72, 218, 144, 32)
    + letra(rotulos.iman, cx, 23)
    + `<path class="s-cable" d="M0 ${cy}H${cx - BOBINA}M${cx + BOBINA} ${cy}H${x}"/>`
    + `<path class="s-bobina" d="${vueltas.map((v) => `M${v - 5} ${cy}a5 44 0 1 0 10 0a5 44 0 1 0 -10 0`).join('')}"/>`
    + caja('s-silicio', x, y, w, h, 6) + `<path class="s-campo" d="M${x + 8} ${y + h / 2}h${w - 16}"/>`
    + letra(rotulos.senal, x + w / 2, y - 12)
    + instante(rmnAnimada, en, 8));
}

// --- Matemática ---------------------------------------------------------------------------
// Los dos espejos van punteados; al mover el cuadrado se enciende el que se usa.
export function cuadrado({ titulo, descripcion, en = 0.5 }) {
  const [x, y, r] = cuadradoAnimado.CUADRO, d = r * 1.42, h = r * 1.5;
  return figura('cuadrado', 'figura-panel', 264, titulo, descripcion,
    `<path class="p-espejo" d="M${r1(x - d)} ${r1(y + d)}L${r1(x + d)} ${r1(y - d)}M${r1(x - h)} ${y}H${r1(x + h)}"/>`
    + letra('X', x + d + 9, y - d + 2, { clase: 'p-rotulo p-rotulo--fuerte' }) + letra('Z', x - h - 14, y + 6, { clase: 'p-rotulo p-rotulo--fuerte' })
    + instante(cuadradoAnimado, en, 1));
}

export function rosca({ titulo, descripcion }) {
  const { ctx, svg } = lienzoSVG();
  pintarRosca(ctx, 0, TRES);
  return figura('rosca', 'figura-panel', 300, titulo, descripcion, `<g class="fijo">${svg()}</g>`);
}

export function potencias({ titulo, descripcion, en = 5.2 }) {
  return figura('potencias', 'figura-panel', 304, titulo, descripcion, instante(potenciasAnimadas, en, 1));
}

// --- Ingeniería ---------------------------------------------------------------------------
export function nevera({ titulo, descripcion, rotulos, en = 4 }) {
  const { CABLE, PISOS, QUBIT } = neveraAnimada;
  return figura('nevera', 'figura-panel', 336, titulo, descripcion,
    `<path class="p-placa" d="${PISOS.map((y) => `M4 ${y}H476`).join('')}"/><path class="p-cable" d="M${CABLE} 0V${QUBIT - 22}"/>`
    + caja('p-chip', CABLE - 42, QUBIT - 26, 84, 52, 4)
    + rotulos.pisos.map((t, i) => letra(t, 6, i ? PISOS[i - 1] - 13 : 26, { clase: 'p-rotulo', ancla: 'start' })).join('')
    + letra(rotulos.ruido, CABLE + 40, 26, { clase: 'p-rotulo p-rotulo--mal', ancla: 'start' })
    + letra(rotulos.qubit, CABLE + 54, QUBIT + 6, { clase: 'p-rotulo p-rotulo--bien', ancla: 'start' })
    + instante(neveraAnimada, en, 6));
}
