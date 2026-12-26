// El cable que baja hasta un qubit superconductor. El calor baja por él como ruido, en rojo, y en cada piso de la
// nevera un atenuador frena casi todo. Las cuentas están en nevera-fisica.js; aquí se ven sin números.

import { ruido, falla } from './nevera-fisica.js?v=2382bc2b04';
import { crearNube, pintarNubes, gota, campana, puntos, rotulo, montar } from './nube.js?v=2382bc2b04';

const AZUL = '#1547b0', ROJO = '#d0202c', GRIS = '#7c8596';
export const CABLE = 336, PISOS = [88, 168, 248], QUBIT = 302;
// El ruido va de más de mil fotones a milésimas: los puntos que se dibujan siguen el logaritmo.
const cantidad = (n) => Math.max(0.03, Math.min(1, (Math.log10(n) + 2.8) / 5.9));

export function crear(azar) {
  const nube = crearNube(190, azar);
  const baja = Array.from({ length: 260 }, () => ({ y: azar() * (QUBIT - 22), u: azar(), v: azar(), ritmo: 62 + 30 * azar() }));
  const filtros = [true, true, true];
  let vista = ruido(filtros).map(cantidad), P = falla(ruido(filtros)[3]), mueve = 0;

  return {
    filtros,
    get quieta() { return mueve < 0.004; },
    poner(i, si) { filtros[i] = si; mueve = 1; },
    paso(dt) {
      const n = ruido(filtros), k = Math.min(1, 4 * dt), d = falla(n[3]) - P;
      const faltan = vista.map((g, i) => cantidad(n[i]) - g);
      mueve = Math.max(Math.abs(d), ...faltan.map(Math.abs));
      vista = vista.map((g, i) => g + k * faltan[i]);
      P += k * d;
      nube.paso(dt);
      for (const p of baja) if ((p.y += p.ritmo * dt) > QUBIT - 22) { p.y -= QUBIT - 22; p.u = azar(); p.v = azar(); }
    },
    dibujar(ctx, escala = 1) {
      const xy = [];
      for (const { y, u, v } of baja) {
        const g = vista[PISOS.filter((p) => y > p).length];
        if (u < g) xy.push(CABLE + (3 + 9 * g) * campana(v), y);
      }
      ctx.fillStyle = ROJO; ctx.globalAlpha = 0.85; puntos(ctx, xy, 2.3); ctx.globalAlpha = 1;
      PISOS.forEach((y, i) => {
        ctx.beginPath(); ctx.roundRect(CABLE - 58, y - 17, 116, 34, 4);
        if (filtros[i]) {
          ctx.fillStyle = AZUL; ctx.fill(); ctx.fillStyle = '#ffffff';
          rotulo(ctx, 'atenuador', CABLE, y + 6, { clase: 'p-numero p-numero--claro', tamano: escala < 0.85 ? 22 : 18, grueso: 700 });
        } else { ctx.strokeStyle = GRIS; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]); }
      });
      pintarNubes(ctx, [{ nube, P, lugar: gota(CABLE, QUBIT, 9.5) }], 2.1, [AZUL, ROJO]);
    },
  };
}

montar('nevera', crear, (figura, escena, control) => {
  const aviso = figura.querySelector('[data-aviso]'), frases = JSON.parse(aviso.dataset.aviso);
  figura.querySelectorAll('[data-filtro]').forEach((b, i) => b.addEventListener('click', () => {
    const si = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(si));
    escena.poner(i, si);
    const faltan = escena.filtros.filter((f) => !f).length;
    aviso.textContent = frases[Math.min(faltan, 2)];
    aviso.classList.toggle('es-mal', faltan > 0);
    control.atender(() => !escena.quieta);
  }));
});
