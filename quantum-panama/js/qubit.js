// Un qubit como vector. La flecha es el estado; cada punto, una medida con el qubit recién preparado.
// Si la flecha forma un ángulo θ con el eje 0, sale 0 con probabilidad cos²θ y 1 con probabilidad sen²θ.

import { lienzo, suave } from './lienzo.js?v=2382bc2b04';

const AZUL = '#1547b0', TINTA = '#15181f', GRIS = '#7c8596';
const TOTAL = 100, RITMO = 34, ANGULOS = [35, 62, 12, 45, 78];

// Medidas de la figura, que también usa la versión fija (plantillas/graficos.mjs).
export const FIGURA = { x: 46, y: 192, r: 152, columnas: [318, 418], fila: 8.1, medio: 36 };
export const lugar = (columna, k) => [FIGURA.columnas[columna] + ((k % 5) - 2) * 11, FIGURA.y - 7 - Math.floor(k / 5) * FIGURA.fila];
export const probabilidad = (grados) => Math.cos((grados * Math.PI) / 180) ** 2; // la de que salga 0
export const nivel = (p) => FIGURA.y - 3 - p * (TOTAL / 5) * FIGURA.fila;         // altura que predice la teoría

function iniciar(figura) {
  const entrada = figura.querySelector('input'), cuentas = [...figura.querySelectorAll('[data-salio]')];
  const { x, y, r, columnas, medio } = FIGURA;
  let angulo = ANGULOS[0], desde = angulo, hacia = angulo, giro = 1, acto = 0;
  let puntos = [], viejos = [], salio = [0, 0], pendientes = 0, espera = 0.7, reposo = 0;
  let propio = false, movido = false; // movido: en pausa, termina las cien medidas y se detiene

  const contar = () => cuentas.forEach((c, i) => { c.textContent = salio[i]; });
  const limpiar = () => { viejos = puntos; puntos = []; salio = [0, 0]; pendientes = reposo = 0; contar(); };
  const siguiente = () => { acto = (acto + 1) % ANGULOS.length; desde = angulo; hacia = ANGULOS[acto]; giro = 0; espera = 0.4; limpiar(); };
  const medir = () => {
    const cual = Math.random() < probabilidad(angulo) ? 0 : 1;
    puntos.push({ xy: lugar(cual, salio[cual]), edad: 0 });
    salio[cual]++;
  };

  const control = lienzo(figura.querySelector('.marco'), {
    base: 480,
    boton: figura.querySelector('[data-pausa]'),
    alPausar: (si) => { movido = false; if (!si) propio = false; },
    dibujar: (ctx, dt) => {
      if (giro < 1) { giro = Math.min(1, giro + dt / 1.1); angulo = desde + (hacia - desde) * suave(giro); }
      else if (espera > 0) espera -= dt;
      else if (puntos.length < TOTAL) {
        for (pendientes += dt * RITMO; pendientes >= 1 && puntos.length < TOTAL; pendientes--) medir();
        contar();
      } else if (!propio) { reposo += dt; if (reposo > 2.4) siguiente(); }
      if (!propio) entrada.value = Math.round(angulo);

      const a = (angulo * Math.PI) / 180, px = x + r * Math.cos(a), py = y - r * Math.sin(a);
      // Componentes, sobre los ejes
      ctx.strokeStyle = AZUL; ctx.lineWidth = 9; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, y); ctx.moveTo(x, y); ctx.lineTo(x, py); ctx.stroke();
      ctx.strokeStyle = GRIS; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, y); ctx.moveTo(px, py); ctx.lineTo(x, py); ctx.stroke();
      ctx.setLineDash([]);
      // La flecha
      ctx.strokeStyle = TINTA; ctx.lineWidth = 5; ctx.lineCap = ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py);
      for (const s of [2.6, -2.6]) { ctx.moveTo(px + 17 * Math.cos(a + s), py - 17 * Math.sin(a + s)); ctx.lineTo(px, py); }
      ctx.stroke();
      // Lo que predice la teoría y las medidas
      const p = probabilidad(angulo);
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      columnas.forEach((c, i) => { const h = nivel(i ? 1 - p : p); ctx.moveTo(c - medio, h); ctx.lineTo(c + medio, h); });
      ctx.stroke();
      ctx.fillStyle = AZUL;
      if (viejos.length) {
        viejos.forEach((v) => { v.queda = (v.queda ?? 1) - dt / 0.35; });
        ctx.globalAlpha = Math.max(0, viejos[0].queda);
        ctx.beginPath(); for (const { xy } of viejos) { ctx.moveTo(xy[0] + 3.4, xy[1]); ctx.arc(...xy, 3.4, 0, 7); } ctx.fill();
        ctx.globalAlpha = 1;
        if (viejos[0].queda <= 0) viejos = [];
      }
      ctx.beginPath();
      for (const q of puntos) { q.edad += dt; const g = 3.4 * Math.min(1, 0.3 + q.edad * 6); ctx.moveTo(q.xy[0] + g, q.xy[1]); ctx.arc(...q.xy, g, 0, 7); }
      ctx.fill();
      return movido && (puntos.length < TOTAL || viejos.length > 0);
    },
  });

  entrada.addEventListener('input', () => {
    propio = movido = true;
    giro = 1; espera = 0.3;
    angulo = +entrada.value;
    const p = Math.round(100 * probabilidad(angulo));
    entrada.setAttribute('aria-valuetext', `${angulo} grados: sale 0 con probabilidad ${p} %, y 1 con ${100 - p} %`);
    limpiar();
    control.seguir();
  });
  figura.querySelectorAll('[data-con-js]').forEach((e) => { e.hidden = false; });
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-animacion="qubit"]').forEach(iniciar);
