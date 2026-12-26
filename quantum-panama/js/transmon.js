// Un qubit superconductor: el chip a la izquierda y sus niveles de energía a la derecha.
// La física está en transmon-fisica.js. Un pulso de microondas gira el estado en proporción a su área.

import { guion } from './lienzo.js?v=2382bc2b04';
import { resolver, densidad, angulos } from './transmon-fisica.js?v=2382bc2b04';
import { crearNube, pintarNubes, pulso, area, campana, montar, LUZ } from './nube.js?v=2382bc2b04';

// Del ángulo y la energía (en gigahercios) al dibujo.
export const X = (f) => 340 + 66 * f, Y = (E) => 232 - 16 * (E + 12.5);
// Las dos placas de metal del chip: la carga pasa de una a la otra por la unión que tienen en medio.
export const PLACAS = [[92, 64, 86, 54], [92, 152, 86, 54]], CABLE = 78, MEDIO = 135;

export function crear(azar) {
  const niveles = resolver(), nube = crearNube(240, azar), LARGO = 110;
  const altura = (P) => Y(niveles[0].E + P * (niveles[1].E - niveles[0].E));
  let giro = 0, desde = 0, fase = 0, tren = null;

  // Un pulso que gira el estado `a` radianes. Su altura va con el ángulo: medio pulso, media altura.
  const enviar = (m, a) => (s) => {
    const cabeza = s * (CABLE + LARGO);
    escena.momento = m;
    tren = s < 1 ? { cabeza, alto: (22 * Math.abs(a)) / Math.PI } : null;
    giro = desde + a * area((cabeza - CABLE) / LARGO);
    if (s === 1) desde = giro;
  };
  const quieto = (m) => () => { escena.momento = m; };
  const seguir = guion([
    [1.5, quieto(0)], [1.7, enviar(1, Math.PI)], [1.7, quieto(1)], [1.7, enviar(1, Math.PI)], [0.9, quieto(0)],
    [1.7, enviar(2, Math.PI / 2)], [6.2, quieto(2)], [1.7, enviar(2, -Math.PI / 2)],
  ]);

  const escena = {
    momento: 0,
    paso(dt) { nube.paso(dt); fase += 3.1 * dt; seguir(dt); },
    dibujar(ctx) {
      const P = Math.sin(giro / 2) ** 2, vaiven = Math.sin(giro) * Math.sin(fase);
      PLACAS.forEach(([x, y, w, h], i) => {
        const a = (i ? -vaiven : vaiven) * 0.85;
        if (a < 0.02) return;
        ctx.globalAlpha = a; ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.roundRect(x, y, w, h, 4); ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (tren) {
        ctx.strokeStyle = LUZ; ctx.lineWidth = 3; ctx.lineCap = ctx.lineJoin = 'round';
        pulso(ctx, { x0: 0, x1: CABLE, y: MEDIO, largo: LARGO, ondas: 5, ...tren });
      }
      // Los puntos se reparten según la densidad de probabilidad de este instante.
      let suma = 0;
      const acumulada = densidad(niveles, giro, fase).map((d) => (suma += d)), y = altura(P);
      const lugar = (p) => {
        const meta = p.u * suma;
        let i = 0, j = acumulada.length - 1;
        while (i < j) { const m = (i + j) >> 1; if (acumulada[m] < meta) i = m + 1; else j = m; }
        return [X(angulos[i] + (p.v - 0.5) * 0.039), y + 10 * campana((p.umbral * 97 + p.v * 13) % 1)];
      };
      pintarNubes(ctx, [{ nube, lugar, P }]);
    },
  };
  return escena;
}

montar('transmon', crear);
