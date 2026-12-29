// Dos maneras de sortear puntos en una esfera: sorteando la latitud (mal) y con densidad uniforme (bien).

import { lienzo } from './lienzo.js?v=fd926616c3';

const AZUL = '#1547b0', TENUE = '#b3c3ea', INCLINACION = 0.5;

// Punto de la esfera a partir de dos números entre 0 y 1.
export const ingenuo = (u, v) => { const lat = Math.PI * (u - 0.5), lon = 2 * Math.PI * v; return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)]; };
export const uniforme = (u, v) => { const y = 2 * u - 1, r = Math.sqrt(1 - y * y), lon = 2 * Math.PI * v; return [r * Math.cos(lon), y, r * Math.sin(lon)]; };

// Proyección con el eje inclinado hacia quien mira. Devuelve [x, y, profundidad].
export function proyectar([x, y, z], giro) {
  const X = x * Math.cos(giro) + z * Math.sin(giro), Z = -x * Math.sin(giro) + z * Math.cos(giro);
  return [X, -(y * Math.cos(INCLINACION) - Z * Math.sin(INCLINACION)), y * Math.sin(INCLINACION) + Z * Math.cos(INCLINACION)];
}

function iniciar(figura) {
  const MAXIMO = 900;
  const esferas = [{ x: 120, sorteo: ingenuo, puntos: [] }, { x: 360, sorteo: uniforme, puntos: [] }];
  let giro = 0.4, pendientes = 0;
  const agregar = (k) => { for (let i = 0; i < k; i++) { const u = Math.random(), v = Math.random(); for (const e of esferas) if (e.puntos.length < MAXIMO) e.puntos.push(e.sorteo(u, v)); } };
  agregar(140);
  lienzo(figura.querySelector('.marco'), {
    base: 480,
    boton: figura.querySelector('[data-pausa]'),
    dibujar: (ctx, dt) => {
      giro += dt * 0.28;
      pendientes += dt * 130;
      const k = Math.floor(pendientes); pendientes -= k; agregar(k);
      for (const { x, puntos } of esferas) {
        const lejos = [], cerca = [];
        for (const p of puntos) { const [a, b, z] = proyectar(p, giro); (z < 0 ? lejos : cerca).push(x + 104 * a, 118 + 104 * b); }
        for (const [lista, color, r] of [[lejos, TENUE, 1.4], [cerca, AZUL, 1.9]]) {
          ctx.fillStyle = color;
          ctx.beginPath();
          for (let i = 0; i < lista.length; i += 2) { ctx.moveTo(lista[i] + r, lista[i + 1]); ctx.arc(lista[i], lista[i + 1], r, 0, 7); }
          ctx.fill();
        }
      }
      return false;
    },
  });
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-animacion="esferas"]').forEach(iniciar);
