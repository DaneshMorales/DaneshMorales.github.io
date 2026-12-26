// Factorizar un número con el periodo de las potencias de otro, como en el algoritmo de Shor.
// Lo usan el navegador (potencias.js) y el compilador del sitio, que dibuja con él la figura fija.

const mcd = (a, b) => (b ? mcd(b, a % b) : a);

// Los residuos de 1, a, a², a³… al dividir entre N, hasta que vuelven a 1.
export function vuelta(a, N) {
  const residuos = [1];
  for (let x = a % N; x !== 1; x = (x * a) % N) residuos.push(x);
  return residuos;
}

// Con un periodo par, la potencia de la mitad del camino da los factores.
export function factores(a, N) {
  const v = vuelta(a, N), mitad = v[v.length / 2];
  return [mcd(mitad - 1, N), mcd(mitad + 1, N)].sort((x, y) => x - y);
}

export const CASOS = [[7, 15], [2, 21], [2, 35]]; // [a, N]
