// Una rosca, que en matemática se llama toro, y curvas cerradas sobre ella.
// Lo usan el navegador (rosca.js) y el compilador del sitio, que dibuja con él la figura fija.

const R = 1, r = 0.44, ALZADA = 0.9; // radios de la rosca y ángulo desde el que se mira
const c = Math.cos(ALZADA), s = Math.sin(ALZADA);
export const FIGURA = { cx: 240, cy: 150, escala: 118, R, r, achatada: s };

// Punto de la superficie: u da la vuelta al agujero y v da la vuelta al tubo.
const punto = (u, v) => [(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)];
export const enFigura = (u, v) => { const [x, y, z] = punto(u, v); return [FIGURA.cx + FIGURA.escala * x, FIGURA.cy - FIGURA.escala * (y * s + z * c)]; };

// ¿Se ve desde aquí? La superficie tiene que mirar hacia nosotros y no puede haber otra parte delante.
export function seVe(u, v) {
  const n = [Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v)];
  if (n[2] * s - n[1] * c <= 0.01) return false;
  const [x, y, z] = punto(u, v).map((p, i) => p + 0.012 * n[i]);
  for (let d = 0.06; d < 2.9; d += 0.09) {
    const Y = y - d * c, Z = z + d * s;
    if (Z > r) break;
    if ((Math.hypot(x, Y) - R) ** 2 + Z * Z < r * r) return false;
  }
  return true;
}

// Tres curvas cerradas; t va de 0 a 1. La primera se puede encoger hasta un punto. Las otras dos, no.
export const curvas = {
  chica: (u, v, radio) => (t) => [u + (radio * Math.cos(2 * Math.PI * t)) / (R + r * Math.cos(v)), v + (radio * Math.sin(2 * Math.PI * t)) / r],
  agujero: (v) => (t) => [2 * Math.PI * t - Math.PI / 2, v],
  tubo: (u) => (t) => [u, 2 * Math.PI * t - 0.4],
};
