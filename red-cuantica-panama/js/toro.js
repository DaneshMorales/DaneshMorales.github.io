// El código tórico: aparecen errores al azar, se corrigen y vuelta a empezar.

import { lienzo, suave } from './lienzo.js?v=31ee3e8b9f';
import { intento, extremos } from './toro-fisica.js?v=31ee3e8b9f';

const AZUL = '#1547b0', HONDO = '#0d3183', ROJO = '#d0202c';
const FALLAN = 0.06; // fallan 6 de cada 100 qubits
// Cuándo empieza y termina la corrección, y cuándo se vuelve a empezar, en segundos
const EMPIEZA = 1.8, TERMINA = 2.6, FIN = 4;

document.querySelectorAll('[data-animacion="toro"]').forEach((figura) => {
  const marco = figura.querySelector('.marco'), svg = marco.querySelector('svg');
  const L = +svg.dataset.l, P = +svg.dataset.paso, M = +svg.dataset.margen, LADO = L * P;
  let r = null, t = 0;

  const lugar = (n) => [M + ((n % L) + 0.5) * P, M + (((n / L) | 0) + 0.5) * P];
  // Traza una fracción w de la línea e. Si cruza el borde, sigue por el lado opuesto.
  const linea = (ctx, e, w = 1) => {
    const [a] = extremos(L, e), [x, y] = lugar(a), [dx, dy] = e & 1 ? [0, P] : [P, 0];
    const cruza = e & 1 ? y + P > M + LADO : x + P > M + LADO;
    const tramo = (c, d, sx, sy) => { if (d <= c) return; ctx.moveTo(x + dx * c + sx, y + dy * c + sy); ctx.lineTo(x + dx * d + sx, y + dy * d + sy); };
    if (!cruza) tramo(0, w, 0, 0);
    else { tramo(0, Math.min(w, 0.5), 0, 0); tramo(0.5, w, e & 1 ? 0 : -LADO, e & 1 ? -LADO : 0); }
  };
  const pintar = (ctx, color, ancho, dibujo) => { ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.beginPath(); dibujo(); ctx.stroke(); };

  lienzo(marco, {
    base: 2 * M + LADO,
    dibujar: (ctx, dt) => {
      if (!r || t > FIN) { r = intento(L, FALLAN, Math.random); t = 0; }
      t += dt;
      const fin = 1 - suave((t - FIN + 0.4) / 0.4);
      ctx.lineCap = 'round';
      // Errores
      ctx.globalAlpha = suave(t / 0.35) * (1 - 0.72 * suave((t - 1.1) / 0.5)) * fin;
      pintar(ctx, ROJO, P * 0.2, () => r.errores.forEach((falla, e) => { if (falla) linea(ctx, e); }));
      // Corrección
      if (t > EMPIEZA) {
        ctx.globalAlpha = fin;
        pintar(ctx, AZUL, P * 0.2, () => r.caminos.forEach((c) => {
          const avance = suave((t - EMPIEZA) / (TERMINA - EMPIEZA)) * c.length;
          c.forEach((e, i) => { if (avance > i) linea(ctx, e, Math.min(1, avance - i)); });
        }));
      }
      // Puntos encendidos
      const luz = suave((t - 0.7) / 0.3) * (1 - suave((t - TERMINA) / 0.3));
      if (luz > 0) {
        ctx.globalAlpha = luz;
        ctx.fillStyle = HONDO;
        ctx.beginPath();
        for (const n of r.luces) { const [x, y] = lugar(n); ctx.moveTo(x + P * 0.24, y); ctx.arc(x, y, P * 0.24, 0, 7); }
        ctx.fill();
      }
      // Si se perdió la información, se marca el lazo que da la vuelta.
      if (r.perdido && t > TERMINA) {
        ctx.globalAlpha = suave((t - TERMINA) / 0.25) * fin;
        pintar(ctx, ROJO, P * 0.34, () => r.resto.forEach((v, e) => { if (v) linea(ctx, e); }));
      }
      ctx.globalAlpha = 1;
    },
  });
});
