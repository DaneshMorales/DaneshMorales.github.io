// Un brazo de dos piezas iguales que se mueve en un plano horizontal (sin gravedad).
// Lo usan el navegador (brazo.js) y el compilador del sitio, que dibuja con él la figura fija.
//
// La energía cinética es T = ½ q̇ᵀ M(q) q̇. La matriz de masa M define una distancia entre posturas,
// y la curva más corta en ella (una geodésica) es el movimiento que, con la misma duración, pide
// menos energía cinética en promedio. Piezas de largo 1 y masa 1.

const masa = (codo) => { const c = Math.cos(codo); return [5 / 3 + c, 1 / 3 + c / 2, 1 / 3]; };
const norma = (codo, a, b) => { const [m, n, k] = masa(codo); return m * a * a + 2 * n * a * b + k * b * b; };

// Energía cinética promedio de un camino recorrido en un tiempo 1, con pasos iguales.
export const energia = (camino) => {
  let s = 0;
  for (let i = 1; i < camino.length; i++) s += norma((camino[i][1] + camino[i - 1][1]) / 2, camino[i][0] - camino[i - 1][0], camino[i][1] - camino[i - 1][1]);
  return (s * (camino.length - 1)) / 2;
};

export const recta = (de, a, n = 60) => Array.from({ length: n + 1 }, (_, i) => de.map((v, k) => v + ((a[k] - v) * i) / n));

// Geodésica entre dos posturas: se parte de un camino con el codo recogido y se baja por el gradiente
// de la energía, suavizado con el laplaciano para que converja rápido.
export function geodesica(de, a, n = 60, pliegue = 1.6) {
  let q = recta(de, a, n).map(([hombro, codo], i) => [hombro - 0.5 * pliegue * Math.sin((Math.PI * i) / n), codo + pliegue * Math.sin((Math.PI * i) / n)]);
  let E = energia(q), paso = 0.4;
  for (let vuelta = 0; vuelta < 4000; vuelta++) {
    const g = q.map(() => [0, 0]);
    for (let i = 1; i <= n; i++) {
      const u = q[i][0] - q[i - 1][0], v = q[i][1] - q[i - 1][1], codo = (q[i][1] + q[i - 1][1]) / 2;
      const [m, h, k] = masa(codo), s = Math.sin(codo);
      const gu = n * (m * u + h * v), gv = n * (h * u + k * v), gc = (n * (-s * u * u - s * u * v)) / 4;
      g[i][0] += gu; g[i - 1][0] -= gu;
      g[i][1] += gv + gc; g[i - 1][1] += -gv + gc;
    }
    // Resuelve (−Δ) p = g con extremos fijos.
    const p = [0, 1].map((k) => {
      const c = new Array(n), d = new Array(n);
      c[1] = -0.5; d[1] = g[1][k] / (2 * n);
      for (let i = 2; i < n; i++) { const m = 2 + c[i - 1]; c[i] = -1 / m; d[i] = (g[i][k] / n + d[i - 1]) / m; }
      const x = new Array(n + 1).fill(0);
      for (let i = n - 1; i >= 1; i--) x[i] = d[i] - c[i] * x[i + 1];
      return x;
    });
    const nuevo = q.map(([x, y], i) => [x - paso * p[0][i], y - paso * p[1][i]]);
    const F = energia(nuevo);
    if (F < E) { const mejora = E - F; q = nuevo; E = F; paso = Math.min(paso * 1.2, 1.5); if (mejora < 1e-12) break; } else { paso /= 2; if (paso < 1e-9) break; }
  }
  return q;
}

// Posturas del ejemplo: el brazo pasa de un lado al otro con el codo un poco doblado.
const G = Math.PI / 180;
export const SALIDA = [-12 * G, 40 * G], LLEGADA = [152 * G, 40 * G];
export const caminos = () => [recta(SALIDA, LLEGADA), geodesica(SALIDA, LLEGADA)];

// Posición del codo y de la punta para una postura.
export const puntos = ([hombro, codo]) => {
  const x = Math.cos(hombro), y = Math.sin(hombro);
  return [[x, y], [x + Math.cos(hombro + codo), y + Math.sin(hombro + codo)]];
};
