// Fotones, de uno en uno, por un chip con dos guías de luz. Aquí 0 y 1 son los dos caminos.
// El retraso de uno de ellos decide por dónde salen. La física está en fotones-fisica.js.

import { suave } from './lienzo.js?v=9c77bc0869';
import { separacion, abajo, RETRASO, DETECTOR, CENTRO, LEJOS } from './fotones-fisica.js?v=9c77bc0869';
import { crearNube, pintarNubes, campana, puntos, montar, BLANCO, ROJO, LUZ } from './nube.js?v=9c77bc0869';

const FILA = 18; // puntos que caben junto a cada detector
const VELOCIDAD = 165, CADA = 1.05; // unidades y segundos entre un fotón y el siguiente
// Retrasos que se prueban solos y con cuántos fotones: nada, media onda y un cuarto de onda.
const PRUEBAS = [[0, 9], [Math.PI, 9], [Math.PI / 2, 18]];

export function crear(azar) {
  let fotones = [], reloj = CADA, prueba = 0, van = 0, fi = 0, desde = 0, cambio = 1, propio = false, tanda = 0;
  let cuenta = { tanda: 0, abajo: 0, arriba: 0 };
  const destello = { abajo: 0, arriba: 0 };

  const lanzar = () => fotones.push({ x: -16, fi: null, tanda: 0, nube: crearNube(64, azar) });
  const llegar = (f) => {
    if (f.tanda !== cuenta.tanda) cuenta = { tanda: f.tanda, abajo: 0, arriba: 0 };
    const salida = azar() < abajo(DETECTOR, f.fi) ? 'abajo' : 'arriba';
    cuenta[salida]++; destello[salida] = 1;
  };

  const escena = {
    momento: 0,
    get fi() { return fi; },
    set fi(v) { propio = true; fi = v; cambio = 1; tanda++; escena.momento = -1; },
    paso(dt) {
      // El retraso cambia entre un fotón y otro.
      if (cambio < 1) { cambio = Math.min(1, cambio + dt / 0.8); fi = desde + (PRUEBAS[prueba][0] - desde) * suave(cambio); }
      if ((reloj += dt) >= CADA) { reloj -= CADA; lanzar(); }
      for (const f of fotones) {
        f.x += VELOCIDAD * dt; f.nube.paso(dt);
        if (f.fi === null && f.x > RETRASO) {
          f.fi = fi; f.tanda = tanda;
          if (!propio && ++van >= PRUEBAS[prueba][1]) { van = 0; prueba = (prueba + 1) % PRUEBAS.length; desde = fi; cambio = 0; tanda++; }
        }
        if (f.x > DETECTOR) { llegar(f); f.fin = true; if (!propio) escena.momento = PRUEBAS.findIndex(([v]) => Math.abs(v - f.fi) < 1e-6); }
      }
      fotones = fotones.filter((f) => !f.fin);
      for (const k in destello) destello[k] = Math.max(0, destello[k] - dt / 0.45);
    },
    dibujar(ctx) {
      // El reloj del retraso: una vuelta completa es una onda entera.
      ctx.strokeStyle = LUZ; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(RETRASO, 34); ctx.lineTo(RETRASO + 13 * Math.sin(fi), 34 - 13 * Math.cos(fi)); ctx.stroke();
      if (fi > 0.05) {
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(RETRASO, 34, 19, -Math.PI / 2, -Math.PI / 2 + Math.min(fi, 6.283)); ctx.stroke();
      }
      for (const [k, y, color] of [['arriba', CENTRO - LEJOS, BLANCO], ['abajo', CENTRO + LEJOS, ROJO]]) {
        ctx.fillStyle = color;
        if (destello[k] > 0.01) {
          ctx.globalAlpha = destello[k];
          ctx.beginPath(); ctx.arc(DETECTOR, y, 17, -Math.PI / 2, Math.PI / 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        // Un punto por cada fotón que llegó. Con la fila llena, vuelve a empezar.
        const llenos = cuenta[k] && (cuenta[k] - 1) % FILA + 1;
        puntos(ctx, Array.from({ length: 2 * llenos }, (_, i) => (i % 2 ? (k === 'abajo' ? y + 38 : y - 38) : 470 - 11 * (i >> 1))), 4);
      }
      pintarNubes(ctx, fotones.map((f) => {
        const donde = (p) => f.x + 11 * campana(p.u), P = (p) => abajo(donde(p), f.fi ?? 0);
        return { nube: f.nube, P, lugar: (p) => {
          const x = Math.min(donde(p), DETECTOR - 2), lado = p.umbral < P(p) ? 1 : -1;
          return [x, CENTRO + lado * separacion(x) + 2 * campana(p.v)];
        } };
      }), 1.9);
    },
  };
  return escena;
}

montar('fotones', crear, (figura, escena, control) => {
  const entrada = figura.querySelector('input'), aviso = figura.querySelector('output'), frases = JSON.parse(aviso.dataset.frases);
  entrada.addEventListener('input', () => {
    escena.fi = (entrada.value / 100) * Math.PI; // de nada a media onda, donde el fotón cambia de salida
    // De «todos por abajo» a «todos por arriba», en cinco frases.
    const p = Math.sin(escena.fi / 2) ** 2, k = p < 0.02 ? 0 : p < 0.35 ? 1 : p < 0.65 ? 2 : p < 0.98 ? 3 : 4;
    aviso.textContent = frases[k];
    entrada.setAttribute('aria-valuetext', frases[k]);
    // En pausa, siguen los fotones que hagan falta para ver el cambio.
    const hasta = performance.now() + 9000;
    control.atender(() => performance.now() < hasta);
  });
});
