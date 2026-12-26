// Dos brazos que hacen el mismo movimiento en el mismo tiempo: articulación por articulación y por la geodésica.

import { lienzo, suave } from './lienzo.js?v=2382bc2b04';
import { caminos, puntos, energia } from './brazo-fisica.js?v=2382bc2b04';

const GRIS = '#7c8596', AZUL = '#1547b0', TINTA = '#15181f', ESCALA = 58, BASE = 150, IDA = 2.8, PAUSA = 1.1, BARRA = 200;

document.querySelectorAll('[data-animacion="brazo"]').forEach((figura) => {
  const rutas = caminos(), total = rutas.map(energia), mayor = Math.max(...total);
  let t = 0, vuelta = false;

  const postura = (ruta, s) => {
    const k = Math.min(Math.max(s, 0), 1) * (ruta.length - 1), i = Math.min(Math.floor(k), ruta.length - 2), w = k - i;
    return ruta[i].map((v, j) => v + (ruta[i + 1][j] - v) * w);
  };
  lienzo(figura.querySelector('.marco'), {
    base: 480,
    boton: figura.querySelector('[data-pausa]'),
    dibujar: (ctx, dt) => {
      t += dt;
      if (t > IDA + 2 * PAUSA) { t = 0; vuelta = !vuelta; }
      const s = Math.min(Math.max((t - PAUSA / 2) / IDA, 0), 1), u = vuelta ? 1 - s : s;
      const visto = 1 - suave((t - IDA - 1.6 * PAUSA) / (0.4 * PAUSA));
      rutas.forEach((ruta, k) => {
        const x0 = 120 + 240 * k, color = k ? AZUL : GRIS;
        const lugar = ([x, y]) => [x0 + ESCALA * x, BASE - ESCALA * y];
        ctx.lineCap = ctx.lineJoin = 'round';
        // Estela de la punta
        ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.5 * visto;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const v = (i / 60) * s, q = lugar(puntos(postura(ruta, vuelta ? 1 - v : v))[1]);
          ctx[i ? 'lineTo' : 'moveTo'](...q);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        // Brazo
        const [codo, punta] = puntos(postura(ruta, u)).map(lugar);
        ctx.strokeStyle = color; ctx.lineWidth = 11;
        ctx.beginPath(); ctx.moveTo(x0, BASE); ctx.lineTo(...codo); ctx.lineTo(...punta); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.strokeStyle = TINTA; ctx.lineWidth = 2.5;
        for (const q of [[x0, BASE], codo]) { ctx.beginPath(); ctx.arc(...q, 5, 0, 7); ctx.fill(); ctx.stroke(); }
        // Energía gastada hasta ahora
        ctx.fillStyle = color; ctx.globalAlpha = visto;
        ctx.fillRect(20 + 240 * k, 216, (BARRA * total[k] * s) / mayor, 12);
        ctx.globalAlpha = 1;
      });
      return false;
    },
  });
});
