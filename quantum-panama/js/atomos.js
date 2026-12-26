// Átomos neutros en pinzas de luz. Cada pinza atrapa un átomo más o menos la mitad de las veces; después se
// ordenan, se acercan por parejas y un láser enlaza todas las parejas a la vez.

import { guion, suave } from './lienzo.js?v=2382bc2b04';
import { crearNube, pintarNubes, gota, montar, LUZ } from './nube.js?v=2382bc2b04';

export const COLUMNAS = 10, FILAS = 4, PASO = 46;
export const enX = (c) => 240 + PASO * (c - (COLUMNAS - 1) / 2), enY = (f) => 41 + 56 * f;
const LLENAS = 4, PRIMERA = (COLUMNAS - LLENAS) / 2; // columnas que quedan completas al ordenar
const ACERCA = 34; // cuánto sube la segunda fila de cada pareja

export function crear(azar) {
  let atomos = [], orden = 0, cerca = 0, luz = 0, t = 0;

  // Si a una fila le faltan átomos para completarla, se vuelve a cargar, como en el laboratorio.
  const cargar = () => {
    atomos = [];
    for (let f = 0; f < FILAS; f++) {
      let cs;
      do cs = Array.from({ length: COLUMNAS }, (_, c) => c).filter(() => azar() < 0.5); while (cs.length < LLENAS);
      // De los que hay se usan los cuatro seguidos que menos tienen que moverse: así ninguno cruza a otro.
      let k = 0, mejor = Infinity;
      for (let i = 0; i + LLENAS <= cs.length; i++) {
        const costo = cs.slice(i, i + LLENAS).reduce((s, c, j) => s + Math.abs(c - PRIMERA - j), 0);
        if (costo < mejor) { mejor = costo; k = i; }
      }
      cs.forEach((c, i) => atomos.push({ f, c, meta: i >= k && i < k + LLENAS ? PRIMERA + i - k : -1, espera: azar(), P: 0, nube: crearNube(18, azar) }));
    }
  };
  // Los dos átomos de una pareja salen iguales.
  const medir = () => {
    const salio = Array.from({ length: LLENAS * FILAS / 2 }, () => (azar() < 0.5 ? 1 : 0));
    for (const a of atomos) if (a.meta >= 0) a.P = salio[(a.f >> 1) * LLENAS + a.meta - PRIMERA];
  };
  let llegada = 0, salida = 0, sobran = 1;
  const en = (m, f) => (s) => { escena.momento = m; f?.(s); };
  const seguir = guion([
    [1.5, en(0, (s) => { llegada = s; })],
    [1, en(0)],
    [0.6, en(1, (s) => { sobran = 1 - s; })],
    [1.9, en(1, (s) => { orden = suave(s); })],
    [0.6, en(1)],
    [1.1, en(2, (s) => { cerca = suave(s); })],
    [1.3, en(2, (s) => { luz = Math.sin(Math.PI * s); for (const a of atomos) if (a.meta >= 0) a.P = suave(s) / 2; })],
    [1.1, en(2, (s) => { cerca = 1 - suave(s); })],
    [1.2, en(2)],
    [0, medir],
    [2.2, en(2)],
    [0.6, en(2, (s) => { salida = s; })],
    [0, () => { orden = llegada = salida = 0; sobran = 1; cargar(); }],
  ]);
  cargar();

  const escena = {
    momento: 0,
    paso(dt) { t += dt; for (const a of atomos) a.nube.paso(dt); seguir(dt); },
    dibujar(ctx) {
      if (luz > 0.01) {
        ctx.fillStyle = LUZ; ctx.globalAlpha = 0.2 * luz;
        ctx.beginPath(); ctx.rect(0, 0, 480, 250); ctx.fill();
        // Cerca del otro, solo uno de los dos átomos puede excitarse: eso es lo que los enlaza.
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.globalAlpha = 0.85 * luz;
        ctx.beginPath();
        for (let f = 0; f < FILAS; f += 2) for (let c = PRIMERA; c < PRIMERA + LLENAS; c++) {
          const x = enX(c), y = enY(f) + (56 - ACERCA) / 2;
          ctx.moveTo(x + 21, y); ctx.arc(x, y, 21, 0, 2 * Math.PI);
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      pintarNubes(ctx, atomos.map((a) => {
        const util = a.meta >= 0, c = util ? a.c + (a.meta - a.c) * orden : a.c;
        const alfa = suave((llegada - 0.75 * a.espera) / 0.25) * (util ? 1 : sobran) * (1 - salida);
        return { nube: a.nube, P: a.P, alfa, lugar: gota(enX(c), enY(a.f) - (a.f % 2 ? ACERCA * cerca : 0), 3.9) };
      }), 1.9);
    },
  };
  return escena;
}

montar('atomos', crear);
