// Dos errores con el mismo promedio por operación. En la primera aguja el giro sobrante va siempre hacia
// el mismo lado: tras N operaciones el error es N veces el de una. En la segunda va a un lado o al otro
// al azar, y crece en promedio como la raíz de N.

import { lienzo } from './lienzo.js?v=9c77bc0869';

const ROJO = '#d0202c', TINTA = '#15181f', GIRO = (1.5 * Math.PI) / 180, TOTAL = 100, RITMO = 13;
const ARRIBA = -Math.PI / 2;

document.querySelectorAll('[data-animacion="ruido"]').forEach((figura) => {
  const cuenta = figura.querySelector('[data-cuenta]');
  figura.querySelectorAll('[data-con-js]').forEach((e) => { e.hidden = false; });
  let n = 0, hechas = 0, a = 0, b = 0, antesB = 0, reposo = 0;
  const previos = [];
  const reiniciar = () => { n = hechas = a = b = antesB = reposo = 0; };

  const aguja = (ctx, x, y, r, angulo) => {
    if (Math.abs(angulo) > 1e-4) {
      ctx.fillStyle = ROJO;
      ctx.globalAlpha = 0.2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, ARRIBA, ARRIBA + angulo, angulo < 0); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = ROJO; ctx.lineWidth = 5; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(x, y, r, ARRIBA, ARRIBA + angulo, angulo < 0); ctx.stroke();
    }
    ctx.strokeStyle = TINTA; ctx.fillStyle = TINTA; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const px = x + r * Math.cos(ARRIBA + angulo), py = y + r * Math.sin(ARRIBA + angulo);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py); ctx.stroke();
    ctx.beginPath(); ctx.arc(px, py, 7, 0, 7); ctx.fill();
  };

  lienzo(figura.querySelector('.marco'), {
    base: 480,
    boton: figura.querySelector('[data-pausa]'),
    dibujar: (ctx, dt) => {
      if (n < TOTAL) {
        n = Math.min(TOTAL, n + dt * RITMO);
        while (hechas < Math.floor(n)) { hechas++; a += GIRO; antesB = b; b += Math.random() < 0.5 ? GIRO : -GIRO; }
      } else {
        reposo += dt;
        if (reposo > 2.2) { previos.push(b); if (previos.length > 40) previos.shift(); reiniciar(); }
      }
      if (cuenta.textContent !== String(hechas)) cuenta.textContent = hechas;
      // Marcas de los intentos anteriores
      ctx.strokeStyle = ROJO; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.55; ctx.lineCap = 'round';
      ctx.beginPath();
      for (const v of previos) { const c = Math.cos(ARRIBA + v), s = Math.sin(ARRIBA + v); ctx.moveTo(360 + 103 * c, 122 + 103 * s); ctx.lineTo(360 + 112 * c, 122 + 112 * s); }
      ctx.stroke();
      ctx.globalAlpha = 1;
      const w = n - Math.floor(n);
      aguja(ctx, 120, 122, 97, a + (n < TOTAL ? w * GIRO : 0));
      aguja(ctx, 360, 122, 97, antesB + (b - antesB) * (n < TOTAL ? Math.min(1, w * 3) : 1));
      return false;
    },
  });
});
