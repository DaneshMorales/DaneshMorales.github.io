// Un reloj con tantas horas como el número que se quiere factorizar. Se empieza en el 1 y se multiplica siempre
// por lo mismo: el largo de la vuelta hasta volver al 1 da los factores. Las cuentas están en potencias-fisica.js.

import { suave } from './lienzo.js?v=2382bc2b04';
import { vuelta, factores, CASOS } from './potencias-fisica.js?v=2382bc2b04';
import { rotulo, montar } from './nube.js?v=2382bc2b04';

const AZUL = '#1547b0', ROJO = '#d0202c', TINTA = '#15181f', GRIS = '#7c8596';
const CENTRO = [150, 152], RADIO = 112, TEXTO = 388, SALTO = 0.85, PAUSA = 4.5;

export function crear() {
  let caso = 0, t = -0.8, propio = false;
  const saltos = () => Math.max(0, Math.min(vuelta(...CASOS[caso]).length, Math.floor(t / SALTO)));

  const escena = {
    momento: 0,
    get cerrada() { return saltos() === vuelta(...CASOS[caso]).length; },
    get caso() { return caso; },
    escoger(k) { propio = true; caso = k; t = -0.4; },
    paso(dt) {
      t += dt;
      if (t > vuelta(...CASOS[caso]).length * SALTO + PAUSA) { if (!propio) caso = (caso + 1) % CASOS.length; t = -0.8; }
      escena.momento = t < 0 ? 0 : escena.cerrada ? 2 : 1;
    },
    dibujar(ctx, escala = 1) {
      const [a, N] = CASOS[caso], v = vuelta(a, N), [cx, cy] = CENTRO, chica = escala < 0.85, hechos = saltos();
      const en = (x, r = RADIO) => { const w = (2 * Math.PI * x) / N - Math.PI / 2; return [cx + r * Math.cos(w), cy + r * Math.sin(w)]; };
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.strokeStyle = '#d6dbe4'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, RADIO, 0, 7); ctx.stroke();
      ctx.fillStyle = '#b3c3ea';
      ctx.beginPath();
      for (let x = 0; x < N; x++) { const [px, py] = en(x); ctx.moveTo(px + 5, py); ctx.arc(px, py, 5, 0, 7); }
      ctx.fill();
      if (escena.cerrada) { ctx.fillStyle = '#e6ecfa'; ctx.beginPath(); v.forEach((x, i) => ctx[i ? 'lineTo' : 'moveTo'](...en(x))); ctx.closePath(); ctx.fill(); }
      const salto = (i, s) => { const p = en(v[i]), q = en(v[(i + 1) % v.length]); ctx.moveTo(...p); ctx.lineTo(p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s); };
      const s = t < 0 ? 0 : suave((t / SALTO - hechos - 0.1) / 0.75);
      ctx.strokeStyle = AZUL; ctx.lineWidth = 5;
      ctx.beginPath(); for (let i = 0; i < hechos; i++) salto(i, 1);
      if (hechos) ctx.stroke();
      if (hechos < v.length && s > 0) { ctx.strokeStyle = ROJO; ctx.beginPath(); salto(hechos, s); ctx.stroke(); }
      // Las horas: en negrita las que ya se visitaron.
      const vistas = v.slice(0, hechos + 1), ultima = escena.cerrada ? -1 : v[hechos];
      for (let x = 0; x < N; x++) {
        const vista = vistas.includes(x);
        if (!vista && (N > 21 || chica)) continue;
        const [px, py] = en(x), [nx, ny] = en(x, RADIO + (chica ? 24 : 20));
        if (vista) { ctx.fillStyle = x === ultima && hechos ? ROJO : AZUL; ctx.beginPath(); ctx.arc(px, py, 7.5, 0, 7); ctx.fill(); }
        ctx.fillStyle = vista ? TINTA : GRIS;
        rotulo(ctx, String(x), nx, ny + 6, { clase: vista ? 'p-numero' : 'p-numero p-numero--gris', tamano: (chica ? 23 : 18) - (vista ? 0 : 3), grueso: vista ? 700 : 400 });
      }
      ctx.fillStyle = TINTA;
      rotulo(ctx, String(N), TEXTO, cy - 8, { clase: 'p-numero p-numero--enorme', tamano: 58, grueso: 700 });
      ctx.fillStyle = escena.cerrada ? AZUL : GRIS;
      rotulo(ctx, escena.cerrada ? factores(a, N).join(' × ') : '? × ?', TEXTO, cy + 38, { clase: 'p-numero p-numero--grande', tamano: 38, grueso: 700 });
    },
  };
  return escena;
}

montar('potencias', crear, (figura, escena, control) => {
  const botones = [...figura.querySelectorAll('[data-caso]')], { paso } = escena;
  let visto = 0;
  // El botón encendido es siempre el del número que se ve, también cuando cambia solo.
  escena.paso = (dt) => {
    paso(dt);
    if (escena.caso !== visto) { visto = escena.caso; botones.forEach((b, k) => b.setAttribute('aria-pressed', String(k === visto))); }
  };
  botones.forEach((b, k) => b.addEventListener('click', () => { escena.escoger(k); control.atender(() => !escena.cerrada); }));
});
