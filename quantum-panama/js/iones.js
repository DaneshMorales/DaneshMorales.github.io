// Cinco iones atrapados sobre un chip. Dos láseres tocan dos iones, la fila se mueve y los dos quedan enlazados.
// Al leer, brillan los que están en 1. Las posiciones y los movimientos salen de iones-fisica.js.

import { guion, suave } from './lienzo.js?v=2382bc2b04';
import { equilibrio, JUNTOS, ACORDEON } from './iones-fisica.js?v=2382bc2b04';
import { crearNube, pintarNubes, gota, montar, LUZ, ROJO } from './nube.js?v=2382bc2b04';

export const ALTURA = 118;
export const ESCALA = 84;
const N = 5, u = equilibrio(N), CENTRO = 240, RITMO = 6.5;

export function crear(azar) {
  const iones = u.map((v) => ({ u: v, P: 0, brillo: 0, nube: crearNube(58, azar) }));
  let par = [1, 3], modo = ACORDEON, luz = 0, camara = 0, amplitud = 0, t = 0;

  // Toda la fila se mueve a la vez. Si uno de los dos es el del centro, que en el acordeón no se mueve,
  // se usa el otro movimiento.
  const escoger = () => {
    const a = Math.floor(azar() * N), b = (a + 1 + Math.floor(azar() * (N - 1))) % N;
    par = [a, b]; modo = par.includes(2) ? JUNTOS : ACORDEON;
  };
  const en = (m, f) => (s) => { escena.momento = m; f?.(s); };
  const seguir = guion([
    [1.8, en(0)],
    [0.5, en(1, (s) => { luz = s; })],
    [2.9, en(1, (s) => { amplitud = Math.sin(Math.PI * s) ** 2; for (const i of par) iones[i].P = suave(s) / 2; })],
    [0.5, en(1, (s) => { luz = 1 - s; })],
    [1.3, en(1)],
    // Los dos salen iguales, y cuál de los dos resultados sale es al azar.
    [0, () => { const r = azar() < 0.5 ? 1 : 0; for (const i of par) iones[i].P = r; }],
    [0.5, en(2, (s) => { camara = s; for (const i of iones) i.brillo = s * i.P; })],
    [2.3, en(2)],
    [0.6, en(2, (s) => { camara = 1 - s; for (const i of iones) i.brillo = (1 - s) * i.P; })],
    [0, () => { for (const i of iones) i.P = 0; escoger(); }],
  ]);

  const escena = {
    momento: 0,
    paso(dt) { t += dt; for (const i of iones) i.nube.paso(dt); seguir(dt); },
    dibujar(ctx) {
      const lugar = (v) => CENTRO + ESCALA * v + 15 * amplitud * Math.sin(RITMO * modo * t) * (modo === JUNTOS ? 1 : v / u[N - 1]);
      ctx.fillStyle = LUZ;
      for (const i of par) {
        for (const [ancho, a] of [[36, 0.07], [29, 0.08], [23, 0.09], [17, 0.11], [11, 0.14], [5, 0.2]]) {
          if (luz < 0.01) break;
          ctx.globalAlpha = a * luz;
          ctx.beginPath(); ctx.rect(CENTRO + ESCALA * u[i] - ancho / 2, 0, ancho, ALTURA + 14); ctx.fill();
        }
      }
      if (camara > 0.01) { ctx.globalAlpha = 0.2 * camara; ctx.beginPath(); ctx.rect(0, ALTURA - 20, 480, 40); ctx.fill(); }
      ctx.fillStyle = ROJO;
      for (const { u: v, brillo } of iones) {
        if (brillo < 0.01) continue;
        for (const [r, a] of [[46, 0.13], [33, 0.17], [22, 0.3]]) { ctx.globalAlpha = a * brillo; ctx.beginPath(); ctx.arc(lugar(v), ALTURA, r, 0, 7); ctx.fill(); }
      }
      pintarNubes(ctx, iones.map(({ u: v, P, nube }) => ({ nube, P, lugar: gota(lugar(v), ALTURA, 7.4) })));
    },
  };
  return escena;
}

montar('iones', crear);
