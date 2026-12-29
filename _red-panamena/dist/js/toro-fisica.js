// El código tórico en una red de L × L con los bordes opuestos pegados.
// Lo usan el navegador (toro.js) y el compilador del sitio, que dibuja con él la figura fija.
//
// Hay un qubit en cada línea de la red. La línea 2·(y·L + x) sale del punto (x, y) hacia la derecha
// y la siguiente, hacia abajo. Un punto se enciende si toca un número impar de qubits con error.

export const extremos = (L, e) => {
  const v = e >> 1, x = v % L, y = (v / L) | 0;
  return [v, e & 1 ? ((y + 1) % L) * L + x : y * L + ((x + 1) % L)];
};

// Cada qubit falla con probabilidad p, sin depender de los demás.
export const sortear = (L, p, azar) => Uint8Array.from({ length: 2 * L * L }, () => (azar() < p ? 1 : 0));

export function encendidos(L, errores) {
  const paridad = new Uint8Array(L * L);
  errores.forEach((v, e) => { if (v) for (const n of extremos(L, e)) paridad[n] ^= 1; });
  return [...paridad.keys()].filter((n) => paridad[n]);
}

const corto = (L, d) => { const m = ((d % L) + L) % L; return m > L / 2 ? m - L : m; };
export const distancia = (L, a, b) => Math.abs(corto(L, (b % L) - (a % L))) + Math.abs(corto(L, ((b / L) | 0) - ((a / L) | 0)));

// Parejas con la menor distancia total. Con pocos puntos se prueban todas las combinaciones;
// con muchos se busca una muy buena: se parte de varias al azar y se intercambian parejas mientras mejore.
export function emparejar(L, puntos, azar) {
  const n = puntos.length, d = puntos.map((a) => puntos.map((b) => distancia(L, a, b)));
  if (!n) return [];
  if (n <= 12) {
    const memoria = new Map();
    const mejor = (libres) => {
      if (!libres) return [0, []];
      if (memoria.has(libres)) return memoria.get(libres);
      const i = 31 - Math.clz32(libres);
      let r = [Infinity, []];
      for (let j = 0; j < i; j++) {
        if (!(libres & (1 << j))) continue;
        const [peso, pares] = mejor(libres & ~(1 << i) & ~(1 << j));
        if (peso + d[i][j] < r[0]) r = [peso + d[i][j], [...pares, [i, j]]];
      }
      memoria.set(libres, r);
      return r;
    };
    return mejor(2 ** n - 1)[1].map(([i, j]) => [puntos[i], puntos[j]]);
  }
  let ganador = null, minimo = Infinity;
  for (let vuelta = 0; vuelta < 14; vuelta++) {
    const orden = puntos.map((_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
    const libres = new Set(orden), pares = [];
    for (const i of orden) {
      if (!libres.delete(i)) continue;
      let cerca = -1;
      for (const j of libres) if (cerca < 0 || d[i][j] < d[i][cerca]) cerca = j;
      libres.delete(cerca);
      pares.push([i, cerca]);
    }
    for (let cambio = true; cambio;) {
      cambio = false;
      for (let u = 0; u < pares.length; u++) for (let v = u + 1; v < pares.length; v++) {
        const [a, b] = pares[u], [c, e] = pares[v], hoy = d[a][b] + d[c][e];
        if (d[a][c] + d[b][e] < hoy) { pares[u] = [a, c]; pares[v] = [b, e]; cambio = true; }
        else if (d[a][e] + d[b][c] < hoy) { pares[u] = [a, e]; pares[v] = [b, c]; cambio = true; }
      }
    }
    const peso = pares.reduce((s, [a, b]) => s + d[a][b], 0);
    if (peso < minimo) { minimo = peso; ganador = pares; }
  }
  return ganador.map(([i, j]) => [puntos[i], puntos[j]]);
}

// Líneas de un camino más corto de a hasta b, en orden.
export function camino(L, a, b, azar) {
  let x = a % L, y = (a / L) | 0, dx = corto(L, (b % L) - x), dy = corto(L, ((b / L) | 0) - y);
  const ruta = [];
  while (dx || dy) {
    if (dx && (!dy || azar() < Math.abs(dx) / (Math.abs(dx) + Math.abs(dy)))) {
      if (dx > 0) { ruta.push(2 * (y * L + x)); x = (x + 1) % L; dx--; } else { x = (x + L - 1) % L; ruta.push(2 * (y * L + x)); dx++; }
    } else if (dy > 0) { ruta.push(2 * (y * L + x) + 1); y = (y + 1) % L; dy--; } else { y = (y + L - 1) % L; ruta.push(2 * (y * L + x) + 1); dy++; }
  }
  return ruta;
}

// Un intento completo: errores, puntos encendidos, corrección y si se perdió la información.
export function intento(L, p, azar) {
  const errores = sortear(L, p, azar), luces = encendidos(L, errores);
  const caminos = emparejar(L, luces, azar).map(([a, b]) => camino(L, a, b, azar));
  const resto = errores.slice();
  for (const c of caminos) for (const e of c) resto[e] ^= 1;
  // Lo que queda son lazos. Dan la vuelta si cruzan un borde un número impar de veces.
  let h = 0, v = 0;
  for (let k = 0; k < L; k++) { h ^= resto[2 * (k * L + L - 1)]; v ^= resto[2 * ((L - 1) * L + k) + 1]; }
  return { errores, luces, caminos, resto, perdido: Boolean(h || v) };
}
