// Resonancia magnética nuclear. Un pulso de radio inclina los núcleos; al girar, inducen una señal en la bobina.
// La física está en rmn-fisica.js.

import { guion } from './lienzo.js?v=2382bc2b04';
import { flecha, GIRO } from './rmn-fisica.js?v=2382bc2b04';
import { crearNube, pintarNubes, gota, pulso, area, montar, BLANCO, NOCHE, LUZ } from './nube.js?v=2382bc2b04';

export const CENTRO = [118, 125], BOBINA = 62, PANTALLA = [270, 62, 200, 126];
const LARGO = 100, ESCUCHA = 6.6, LARGA = 68; // largo del pulso, segundos que se escucha y largo de la flecha
const enPlano = ([x, y, z]) => [CENTRO[0] + LARGA * x, CENTRO[1] - LARGA * (0.945 * z + 0.327 * y)];

export function crear(azar) {
  const nube = crearNube(150, azar), entrada = CENTRO[0] - BOBINA;
  let teta = 0, t = 0, fase = 0, tren = null, trazo = [], estela = [];

  const seguir = guion([
    [1.6, () => { escena.momento = 0; teta = t = 0; trazo = []; estela = []; }],
    [1.9, (s) => {
      escena.momento = 1;
      const cabeza = s * (entrada + LARGO);
      tren = s < 1 ? { cabeza } : null;
      teta = (Math.PI / 2) * area((cabeza - entrada) / LARGO);
    }],
    [ESCUCHA, (s) => { escena.momento = 2; t = s * ESCUCHA; trazo.push(s, flecha(teta, t, fase)[0]); }],
    [1.1, (s) => { t = ESCUCHA + 14 * s * s; }], // lo que falta para volver al principio, más rápido
  ]);

  const escena = {
    momento: 0,
    paso(dt) {
      fase += GIRO * dt; nube.paso(dt); seguir(dt);
      const [x, y] = enPlano(flecha(teta, t, fase));
      estela.push(x, y);
      if (estela.length > 56) estela.splice(0, 2);
    },
    dibujar(ctx) {
      const M = flecha(teta, t, fase), [x, y] = enPlano(M), [cx, cy] = CENTRO, [px, py, pw, ph] = PANTALLA;
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.strokeStyle = LUZ; ctx.lineWidth = 3;
      if (tren) pulso(ctx, { x0: 0, x1: entrada, y: cy, largo: LARGO, ondas: 4, alto: 20, ...tren });
      if (trazo.length > 2) {
        ctx.beginPath();
        for (let i = 0; i < trazo.length; i += 2) ctx[i ? 'lineTo' : 'moveTo'](px + 8 + (pw - 16) * trazo[i], py + ph / 2 - (ph / 2 - 10) * trazo[i + 1]);
        ctx.stroke();
      }
      pintarNubes(ctx, [{ nube, lugar: gota(cx, cy, 11.5), P: (1 - M[2]) / 2 }]);
      if (estela.length > 2) {
        ctx.globalAlpha = 0.55; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i < estela.length; i += 2) ctx[i ? 'lineTo' : 'moveTo'](estela[i], estela[i + 1]);
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      // La flecha, con su punta y un borde oscuro que la separa de la nube.
      const a = Math.atan2(y - cy, x - cx), punta = 15;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y);
      for (const s of [-1, 1]) { ctx.moveTo(x, y); ctx.lineTo(x - punta * Math.cos(a + 0.5 * s), y - punta * Math.sin(a + 0.5 * s)); }
      for (const [color, ancho] of [[NOCHE, 15], [BLANCO, 6]]) { ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.stroke(); }
    },
  };
  return escena;
}

montar('rmn', crear);
