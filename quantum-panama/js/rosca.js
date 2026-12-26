// Tres curvas sobre una rosca: una se encoge hasta desaparecer y dos no pueden, por más que se muevan.
// La geometría está en rosca-fisica.js.

import { guion, suave } from './lienzo.js?v=9c77bc0869';
import { FIGURA, enFigura, seVe, curvas } from './rosca-fisica.js?v=9c77bc0869';
import { montar } from './nube.js?v=9c77bc0869';

const AZUL = '#1547b0', ROJO = '#d0202c', FRENTE = -Math.PI / 2;
const TAU = 2 * Math.PI;

// Dibuja en un solo trazo las partes de una curva que se ven y devuelve las que quedan detrás.
function trazar(ctx, curva, n, hasta = 1) {
  const ocultas = [];
  let antes = null;
  for (let i = 0; i <= n; i++) {
    const uv = curva((i / n) * hasta), p = enFigura(...uv), v = seVe(...uv);
    if (antes) { if (v && antes.v) { if (antes.nuevo) ctx.moveTo(...antes.p); ctx.lineTo(...p); antes.nuevo = false; } else ocultas.push(antes.p, p); }
    antes = { p, v, nuevo: !(v && antes?.v) };
  }
  return ocultas;
}

export function rosca(ctx, giro, trazos) {
  const { cx, cy, escala, R, r, achatada } = FIGURA;
  // La silueta es una elipse tan gruesa como el tubo.
  for (const [color, mas] of [['#8fa4d6', 3], ['#f3f6fd', 0]]) {
    ctx.strokeStyle = color; ctx.lineWidth = 2 * r * escala + mas;
    ctx.beginPath(); ctx.ellipse(cx, cy, escala * R, escala * R * achatada, 0, 0, TAU); ctx.stroke();
  }
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.strokeStyle = '#c4d1ee'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < 24; i++) trazar(ctx, (t) => [giro + (TAU * i) / 24, TAU * t], 22);
  for (let i = 0; i < 10; i++) trazar(ctx, (t) => [TAU * t, (TAU * i) / 10], 56);
  ctx.stroke();
  for (const { color, curva, hasta = 1, alfa = 1 } of trazos) {
    ctx.strokeStyle = color;
    ctx.globalAlpha = alfa; ctx.lineWidth = 6.5;
    ctx.beginPath();
    const ocultas = trazar(ctx, (t) => { const [u, v] = curva(t); return [u + giro, v]; }, 90, hasta);
    ctx.stroke();
    if (ocultas.length) {
      ctx.globalAlpha = 0.45 * alfa; ctx.lineWidth = 2.5; ctx.setLineDash([2, 6]);
      ctx.beginPath();
      for (let i = 0; i < ocultas.length; i += 2) { if (ocultas[i - 1] !== ocultas[i]) ctx.moveTo(...ocultas[i]); ctx.lineTo(...ocultas[i + 1]); }
      ctx.stroke(); ctx.setLineDash([]);
    }
  }
  ctx.globalAlpha = 1;
}

// Las tres a la vez, para la figura fija.
export const TRES = [
  { color: AZUL, curva: curvas.chica(FRENTE + 0.62, 0.95, 0.27) },
  { color: ROJO, curva: curvas.agujero(2.1) },
  { color: ROJO, curva: curvas.tubo(FRENTE - 0.75) },
];

export function crear() {
  let t = 0, trazos = [];
  const una = (m, color, hacer) => (s) => { escena.momento = m; trazos = [{ color, ...hacer(s) }]; };
  const nada = () => { trazos = []; };
  const RADIO = 0.4, vaiven = (s) => 0.5 - 0.5 * Math.cos(TAU * s);
  const seguir = guion([
    [1, una(0, AZUL, (s) => ({ curva: curvas.chica(FRENTE + 0.35, 0.9, RADIO), hasta: suave(s) }))],
    [2.2, una(0, AZUL, (s) => ({ curva: curvas.chica(FRENTE + 0.35, 0.9, RADIO * (1 - suave(s)) + 0.004) }))],
    [0.7, una(0, AZUL, (s) => ({ curva: curvas.chica(FRENTE + 0.35, 0.9, 0.004), alfa: 1 - s }))],
    [0.4, nada],
    [1.5, una(1, ROJO, (s) => ({ curva: curvas.agujero(0.8), hasta: suave(s) }))],
    [4.4, una(1, ROJO, (s) => ({ curva: curvas.agujero(0.8 + 1.75 * vaiven(s)) }))],
    [0.5, una(1, ROJO, (s) => ({ curva: curvas.agujero(0.8), alfa: 1 - s }))],
    [0.4, nada],
    [1.2, una(2, ROJO, (s) => ({ curva: curvas.tubo(FRENTE - 0.9), hasta: suave(s) }))],
    [4.4, una(2, ROJO, (s) => ({ curva: curvas.tubo(FRENTE - 0.9 + 1.8 * vaiven(s)) }))],
    [0.5, una(2, ROJO, (s) => ({ curva: curvas.tubo(FRENTE - 0.9), alfa: 1 - s }))],
    [0.6, nada],
  ]);
  const escena = {
    momento: 0,
    paso(dt) { t += dt; seguir(dt); },
    dibujar(ctx) { rosca(ctx, 0.16 * Math.sin(0.5 * t), trazos); },
  };
  return escena;
}

montar('rosca', crear);
