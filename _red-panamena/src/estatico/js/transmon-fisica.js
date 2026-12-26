// Un qubit superconductor (transmon): un circuito que oscila, con una unión Josephson en lugar de bobina.
// Lo usan el navegador (transmon.js) y el compilador del sitio, que dibuja con él la figura fija.
//
//   H = 4·E_C·n² − E_J·cos φ        (Koch y otros, 2007), con las energías en gigahercios
//
// Se resuelve en la base de la carga, donde n es entero y H es tridiagonal. Con estos valores, del 0 al 1
// hay 4.7 GHz y del 1 al 2, un poco menos: por eso un pulso puede mover un escalón y no el otro.

export const EJ = 12.5, EC = 0.25;
const M = 15, PUNTOS = 161; // cargas de −M a M; ángulos de −π a π

// Estado de energía más cercana a `cerca`, por iteración inversa.
function estado(cerca) {
  const n = 2 * M + 1, diag = Array.from({ length: n }, (_, i) => 4 * EC * (i - M) ** 2 - cerca), fuera = -EJ / 2;
  let c = Array.from({ length: n }, (_, i) => Math.exp(-((i - M - 0.7) ** 2) / 8)), E = 0; // sin simetría, para que sirva a pares e impares
  for (let vuelta = 0; vuelta < 40; vuelta++) {
    const b = [diag[0]], d = [c[0]];
    for (let i = 1; i < n; i++) { const m = fuera / b[i - 1]; b[i] = diag[i] - m * fuera; d[i] = c[i] - m * d[i - 1]; }
    const y = new Array(n);
    y[n - 1] = d[n - 1] / b[n - 1];
    for (let i = n - 2; i >= 0; i--) y[i] = (d[i] - fuera * y[i + 1]) / b[i];
    const yy = y.reduce((s, v) => s + v * v, 0), yc = y.reduce((s, v, i) => s + v * c[i], 0);
    E = cerca + yc / yy;
    c = y.map((v) => v / Math.sqrt(yy));
  }
  return { E, c };
}

export const angulos = Array.from({ length: PUNTOS }, (_, i) => Math.PI * ((2 * i) / (PUNTOS - 1) - 1));

// Los tres niveles más bajos, con su función de onda en φ. Las pares llevan cosenos y la impar, senos.
export function resolver() {
  const w = Math.sqrt(8 * EJ * EC);
  return [0, 1, 2].map((k) => {
    const { E, c } = estado(-EJ + w * (k + 0.5) - (EC / 12) * (6 * k * k + 6 * k + 3));
    const onda = angulos.map((f) => c.reduce((s, v, i) => s + v * (k % 2 ? Math.sin((i - M) * f) : Math.cos((i - M) * f)), 0));
    const signo = Math.sign(onda[(PUNTOS >> 1) + (k % 2 ? 10 : 0)]); // la impar, positiva a la derecha
    const norma = Math.sqrt(onda.reduce((s, v) => s + v * v, 0));
    return { E, onda: onda.map((v) => (signo * v) / norma) };
  });
}

// Densidad de probabilidad cuando el qubit giró un ángulo `giro` desde 0 y la oscilación va por `fase`.
export const densidad = ([cero, uno], giro, fase) => {
  const a = Math.cos(giro / 2), b = Math.sin(giro / 2), cruce = 2 * a * b * Math.cos(fase);
  return cero.onda.map((v, i) => a * a * v * v + b * b * uno.onda[i] ** 2 + cruce * v * uno.onda[i]);
};
