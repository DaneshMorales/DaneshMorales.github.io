// Una fila de iones en una trampa: la trampa los empuja hacia el centro y ellos se repelen entre sí.
// Lo usan el navegador (iones.js) y el compilador del sitio, que dibuja con él la figura fija.
//
// Las distancias se miden en la unidad natural del problema (James, 1998): de unas pocas micras.

// Posiciones de equilibrio, por el método de Newton: u = Σ ±1/(u − v)².
export function equilibrio(N) {
  let u = Array.from({ length: N }, (_, i) => (i - (N - 1) / 2) * 1.1);
  for (let vuelta = 0; vuelta < 60; vuelta++) {
    const F = u.map((a, i) => a - u.reduce((s, b, j) => (i === j ? s : s + Math.sign(a - b) / (a - b) ** 2), 0));
    const paso = resolver(rigidez(u), F);
    u = u.map((a, i) => a - paso[i]);
    if (Math.max(...paso.map(Math.abs)) < 1e-12) break;
  }
  return u;
}

// Matriz de los resortes que unen a cada ion con todos los demás.
export const rigidez = (u) => u.map((a, i) => u.map((b, j) =>
  (i === j ? 1 + u.reduce((s, c, k) => (k === i ? s : s + 2 / Math.abs(a - c) ** 3), 0) : -2 / Math.abs(a - b) ** 3)));

function resolver(A, b) {
  const n = b.length, M = A.map((f, i) => [...f, b[i]]);
  for (let i = 0; i < n; i++) {
    for (let k = i + 1; k < n; k++) { const m = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= m * M[i][j]; }
  }
  const x = new Array(n);
  for (let i = n - 1; i >= 0; i--) x[i] = (M[i][n] - x.slice(i + 1).reduce((s, v, k) => s + v * M[i][i + 1 + k], 0)) / M[i][i];
  return x;
}

// Los dos movimientos que comparten todos: ir de un lado a otro juntos (frecuencia 1)
// y abrirse y cerrarse como un acordeón (frecuencia √3). Son exactos para cualquier número de iones.
export const JUNTOS = 1, ACORDEON = Math.sqrt(3);
