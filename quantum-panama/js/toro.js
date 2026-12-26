// El código tórico: errores al azar, corrección y cuenta de aciertos.

import { lienzo, suave } from './lienzo.js?v=9c77bc0869';
import { intento, extremos } from './toro-fisica.js?v=9c77bc0869';

const AZUL = '#1547b0', HONDO = '#0d3183', ROJO = '#d0202c';

document.querySelectorAll('[data-animacion="toro"]').forEach((figura) => {
  const marco = figura.querySelector('.marco'), svg = marco.querySelector('svg');
  const L = +svg.dataset.l, P = +svg.dataset.paso, M = +svg.dataset.margen, LADO = L * P;
  const entrada = figura.querySelector('input'), valor = figura.querySelector('[data-valor]');
  const cuentas = { bien: figura.querySelector('[data-bien]'), mal: figura.querySelector('[data-mal]') };
  const aviso = figura.querySelector('[data-aviso]');
  let p = entrada.value / 100, r = null, t = 0, bien = 0, mal = 0, contado = false, saltar = false;

  const lugar = (n) => [M + ((n % L) + 0.5) * P, M + (((n / L) | 0) + 0.5) * P];
  // Traza una fracción w de la línea e. Si cruza el borde, sigue por el lado opuesto.
  const linea = (ctx, e, w = 1, desdeElFinal = false) => {
    const [a] = extremos(L, e), [x, y] = lugar(a), [dx, dy] = e & 1 ? [0, P] : [P, 0];
    const u0 = desdeElFinal ? 1 - w : 0, u1 = desdeElFinal ? 1 : w;
    const cruza = e & 1 ? y + P > M + LADO : x + P > M + LADO;
    const tramo = (c, d, sx, sy) => { if (d <= c) return; ctx.moveTo(x + dx * c + sx, y + dy * c + sy); ctx.lineTo(x + dx * d + sx, y + dy * d + sy); };
    if (!cruza) tramo(u0, u1, 0, 0);
    else { tramo(u0, Math.min(u1, 0.5), 0, 0); tramo(Math.max(u0, 0.5), u1, e & 1 ? 0 : -LADO, e & 1 ? -LADO : 0); }
  };
  const pintar = (ctx, color, ancho, dibujo) => { ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.beginPath(); dibujo(); ctx.stroke(); };

  const contar = () => {
    cuentas.bien.textContent = bien;
    cuentas.mal.textContent = mal;
  };
  const nuevo = () => { r = intento(L, p, Math.random); t = 0; contado = false; };

  const T1 = 1.1, T2 = 1.8, T3 = 2.6, FIN = 4;
  const control = lienzo(marco, {
    base: 2 * M + LADO,
    boton: figura.querySelector('[data-pausa]'),
    dibujar: (ctx, dt) => {
      if (!r || t > FIN) nuevo();
      t += dt;
      const fin = 1 - suave((t - FIN + 0.4) / 0.4);
      ctx.lineCap = 'round';
      const errores = [...r.errores.keys()].filter((e) => r.errores[e]);
      // Errores
      ctx.globalAlpha = suave(t / 0.35) * (1 - 0.72 * suave((t - T1) / 0.5)) * fin;
      pintar(ctx, ROJO, P * 0.2, () => errores.forEach((e) => linea(ctx, e)));
      // Corrección
      if (t > T2) {
        ctx.globalAlpha = fin;
        pintar(ctx, AZUL, P * 0.2, () => r.caminos.forEach((c) => {
          const avance = suave((t - T2) / (T3 - T2)) * c.length;
          c.forEach((e, i) => { if (avance > i) linea(ctx, e, Math.min(1, avance - i)); });
        }));
      }
      // Puntos encendidos
      const luz = suave((t - 0.7) / 0.3) * (1 - suave((t - T3) / 0.3));
      if (luz > 0) {
        ctx.globalAlpha = luz;
        ctx.fillStyle = HONDO;
        ctx.beginPath();
        for (const n of r.luces) { const [x, y] = lugar(n); ctx.moveTo(x + P * 0.24, y); ctx.arc(x, y, P * 0.24, 0, 7); }
        ctx.fill();
      }
      // Si se perdió la información, se marca el lazo que da la vuelta.
      if (r.perdido && t > T3) {
        ctx.globalAlpha = suave((t - T3) / 0.25) * fin;
        pintar(ctx, ROJO, P * 0.34, () => r.resto.forEach((v, e) => { if (v) linea(ctx, e); }));
      }
      if (t > T3 && !contado) {
        contado = true;
        if (r.perdido) mal++; else bien++;
        contar();
        aviso.textContent = r.perdido ? aviso.dataset.mal : aviso.dataset.bien;
        aviso.classList.toggle('es-mal', r.perdido);
        saltar = false;
      }
      ctx.globalAlpha = 1;
      return saltar;
    },
  });

  entrada.addEventListener('input', () => {
    p = entrada.value / 100;
    valor.textContent = `${entrada.value} %`;
    entrada.setAttribute('aria-valuetext', `${entrada.value} por ciento`);
    bien = mal = 0;
    contar();
    nuevo();
    saltar = true; // en pausa, muestra un intento completo y vuelve a detenerse
    control.seguir();
  });
  figura.querySelector('[data-cien]').addEventListener('click', () => {
    let k = 0;
    for (let i = 0; i < 100; i++) if (intento(L, p, Math.random).perdido) k++;
    mal += k; bien += 100 - k;
    contar();
  });
  figura.querySelectorAll('[data-con-js]').forEach((e) => { e.hidden = false; });
});
