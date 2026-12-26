// Un cuadrado que se voltea con X y con Z, y la rueda de sus ocho posiciones, cada una con el nombre de su Pauli.

import { suave } from './lienzo.js?v=9c77bc0869';
import { RUEDA, PAULIS, nombre, mover, amedias, aplicar, por } from './cuadrado-fisica.js?v=9c77bc0869';
import { rotulo, montar } from './nube.js?v=9c77bc0869';

const AZUL = '#1547b0', ROJO = '#d0202c', CLARO = '#e6ecfa', GRIS = '#7c8596';
export const CUADRO = [122, 132, 58], ANILLO = [352, 132, 98], CHICO = 17, NOMBRE = 60;
// Una P, que se ve distinta en cada una de las ocho posiciones.
const LETRA = [[-0.32, -0.6], [-0.32, 0.6], [0.1, 0.6], ...Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (0.5 - i / 16); return [0.1 + 0.32 * Math.cos(a), 0.28 + 0.32 * Math.sin(a)]; }), [0.1, -0.04], [-0.32, -0.04]];
const ESQUINAS = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

export const enRueda = (k, r = ANILLO[2]) => { const a = (Math.PI / 4) * k - Math.PI / 2; return [ANILLO[0] + r * Math.cos(a), ANILLO[1] + r * Math.sin(a)]; };

export function pieza(ctx, M, x, y, r, { fondo, borde, letra, grueso }) {
  const trazo = (puntos) => puntos.forEach((p, i) => { const [a, b] = aplicar(M, p); ctx[i ? 'lineTo' : 'moveTo'](x + r * a, y - r * b); });
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.beginPath(); trazo(ESQUINAS); ctx.closePath();
  ctx.fillStyle = fondo; ctx.fill();
  ctx.strokeStyle = borde; ctx.lineWidth = grueso * 0.4; ctx.stroke();
  ctx.strokeStyle = letra; ctx.lineWidth = grueso;
  ctx.beginPath(); trazo(LETRA); ctx.stroke();
}

// La rueda: ocho posiciones unidas por los movimientos que llevan de una a otra. `s` es el avance por el tramo.
// Se encienden la posición k y su opuesta, que es la misma Pauli.
export function rueda(ctx, k, tramo, s, escala) {
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const [x1, y1] = enRueda(i), [x2, y2] = enRueda(i + 1), activo = tramo && (tramo.a === i && tramo.b === (i + 1) % 8 || tramo.b === i && tramo.a === (i + 1) % 8);
    ctx.strokeStyle = activo ? ROJO : '#b3c3ea'; ctx.lineWidth = activo ? 5 : 3;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  if (tramo) {
    const [x, y] = enRueda(tramo.a + ((tramo.b - tramo.a + 12) % 8 - 4) * s);
    ctx.fillStyle = ROJO; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
  }
  RUEDA.forEach((M, i) => {
    const [x, y] = enRueda(i), [nx, ny] = enRueda(i, NOMBRE), aqui = i === k, opuesta = k >= 0 && i === (k + 4) % 8;
    pieza(ctx, M, x, y, CHICO, { fondo: aqui ? AZUL : opuesta ? CLARO : '#ffffff', borde: aqui || opuesta ? AZUL : GRIS, letra: aqui ? '#ffffff' : opuesta ? AZUL : GRIS, grueso: 3.6 });
    ctx.fillStyle = aqui || opuesta ? AZUL : GRIS;
    rotulo(ctx, nombre(M), nx, ny + 7, { clase: 'p-numero p-numero--pauli', tamano: escala < 0.85 ? 26 : 21, grueso: 700 });
  });
}

export function crear() {
  const GIRO = 0.8;
  // Solo: una vuelta completa a la rueda y, después, dos pasos para el otro lado y de regreso.
  const solo = 'XZXZXZXZ ZX XZ '.split(''), cola = [];
  let k = 0, turno = 0, espera = 1.2, giro = null, propio = false;

  const escena = {
    get quieta() { return !giro && !cola.length; },
    get momento() { return PAULIS.indexOf(nombre(RUEDA[giro ? (giro.s < 0.5 ? giro.a : giro.b) : k])); },
    pedir(cual) { propio = true; if (cola.length < 4) cola.push(cual); },
    paso(dt) {
      if (giro) {
        giro.s += dt / GIRO;
        if (giro.s >= 1) { k = giro.b; giro = null; espera = 0.4; }
      } else if (cola.length || (!propio && (espera -= dt) <= 0)) {
        const cual = cola.shift() ?? solo[turno++ % solo.length];
        if (cual === ' ') espera = 1.3; else giro = { cual, s: 0, a: k, b: mover(k, cual) };
      }
    },
    dibujar(ctx, escala = 1) {
      const [x, y, r] = CUADRO, s = giro ? suave(giro.s) : 0;
      const M = giro ? por(amedias(giro.cual, s), RUEDA[k]) : RUEDA[k];
      if (giro) {
        const l = r * (giro.cual === 'X' ? 1.42 : 1.5), d = giro.cual === 'X' ? l : 0;
        ctx.strokeStyle = ROJO; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x - l, y + d); ctx.lineTo(x + l, y - d); ctx.stroke();
      }
      pieza(ctx, M, x, y, r, { fondo: CLARO, borde: AZUL, letra: AZUL, grueso: 11 });
      rueda(ctx, giro ? -1 : k, giro, s, escala);
    },
  };
  return escena;
}

montar('cuadrado', crear, (figura, escena, control) => {
  figura.querySelectorAll('[data-mueve]').forEach((b) => b.addEventListener('click', () => {
    escena.pedir(b.dataset.mueve);
    control.atender(() => !escena.quieta);
  }));
});
