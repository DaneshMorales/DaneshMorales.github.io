// Dos electrones en un doble punto cuántico de silicio, en una dimensión.
// Lo usan el navegador (silicio.js) y el compilador del sitio, que dibuja con él la figura fija.
//
// Unidades: nanómetros, milielectronvoltios y nanosegundos.
//   - Potencial: doble pozo cuártico (Burkard, Loss y DiVincenzo, 1999) más la compuerta del centro,
//     que sube o baja la barrera.
//   - Se resuelve la ecuación de Schrödinger de un electrón para el estado par y el impar más bajos.
//     La diferencia de energía es 2t, y con t sale el intercambio J = 4t²/U (modelo de Hubbard).
//   - J dice a qué ritmo se intercambian los espines: un intercambio completo tarda h/(2J).

const MASA = 200.5;       // ħ²/(2m) en meV·nm², con masa efectiva transversal 0.19
const H_PLANCK = 4.135667e-3; // h en meV·ns
const U = 10;             // energía de poner dos electrones en el mismo punto, meV
const HW = 3;             // separación de niveles de cada pozo, meV
const A = 46;             // semidistancia entre los puntos, nm
export const LARGO = 100; // se calcula de 0 a 100 nm; la otra mitad es simétrica
const N = 320, D = LARGO / N;

// `apertura` va de 0 (compuerta cerrada, J/h de unos 50 kHz) a 1 (abierta, unos 60 MHz).
const potencial = (x, apertura) => {
  const k = (HW * HW) / (4 * MASA); // mω²/2 en meV/nm²
  const pozo = (k * (x * x - A * A) ** 2) / (4 * A * A);
  return pozo + (-1.12 - 3.5 * apertura) * Math.exp(-(x * x) / (2 * 17 * 17));
};

// Estado más bajo de una paridad en la media recta, por iteración inversa con un sistema tridiagonal.
function estado(V, par) {
  const c = MASA / (D * D);
  const diag = V.map((v, i) => 2 * c + v - (i === 0 ? (par ? c : -c) : 0)); // nodos en (i + 1/2)·D
  let psi = V.map((_, i) => Math.exp(-(((i + 0.5) * D - A) ** 2) / 300));
  let E = 0;
  for (let vuelta = 0; vuelta < 60; vuelta++) {
    // (H − E0) y = psi, con E0 = 0: el fondo de los pozos está en cero y H es definida positiva,
    // salvo si la compuerta baja mucho; por eso se desplaza 10 meV.
    const S = 10, b = new Array(N), d = new Array(N);
    b[0] = diag[0] + S; d[0] = psi[0];
    for (let i = 1; i < N; i++) { const m = -c / b[i - 1]; b[i] = diag[i] + S + m * c; d[i] = d[i - 1] * -m + psi[i]; }
    const y = new Array(N);
    y[N - 1] = d[N - 1] / b[N - 1];
    for (let i = N - 2; i >= 0; i--) y[i] = (d[i] + c * y[i + 1]) / b[i];
    let yy = 0, py = 0;
    for (let i = 0; i < N; i++) { yy += y[i] * y[i]; py += y[i] * psi[i]; }
    const nueva = py / yy - S, n = Math.sqrt(yy);
    psi = y.map((v) => v / n);
    if (vuelta > 5 && Math.abs(nueva - E) < 1e-13) { E = nueva; break; }
    E = nueva;
  }
  return { E, psi };
}

export function resolver(apertura) {
  const V = Array.from({ length: N }, (_, i) => potencial((i + 0.5) * D, apertura));
  const par = estado(V, true), impar = estado(V, false);
  const t = (impar.E - par.E) / 2;
  const J = (4 * t * t) / U;
  // Electrón de la derecha: (par + impar)/√2. A la izquierda de cero cambia el signo del impar.
  const densidad = new Array(2 * N);
  for (let i = 0; i < N; i++) {
    densidad[N + i] = (par.psi[i] + impar.psi[i]) ** 2;
    densidad[N - 1 - i] = (par.psi[i] - impar.psi[i]) ** 2;
  }
  let s = 0;
  const acumulada = densidad.map((v) => (s += v));
  return { apertura, t, J, periodo: H_PLANCK / J, acumulada: acumulada.map((v) => v / s) };
}

// Tabla para varias aperturas. `posicion(u, a)` da el punto x (en nm) donde la probabilidad
// acumulada del electrón derecho vale u; para el izquierdo se cambia el signo.
export function tabla(pasos = 40, cuantiles = 96) {
  const filas = Array.from({ length: pasos + 1 }, (_, k) => {
    const r = resolver(k / pasos);
    const q = [];
    let i = 0;
    for (let j = 0; j <= cuantiles; j++) {
      const u = (j + 0.5) / (cuantiles + 1);
      while (r.acumulada[i] < u) i++;
      const antes = i ? r.acumulada[i - 1] : 0;
      q.push(-LARGO + (i + (u - antes) / (r.acumulada[i] - antes)) * D);
    }
    return { J: r.J, periodo: r.periodo, q };
  });
  const interpolar = (a, f) => {
    const k = Math.min(Math.max(a, 0), 1) * pasos, i = Math.min(Math.floor(k), pasos - 1), w = k - i;
    return f(filas[i]) * (1 - w) + f(filas[i + 1]) * w;
  };
  return {
    posicion: (u, a) => {
      const j = Math.min(Math.max(u, 0), 1) * cuantiles, m = Math.min(Math.floor(j), cuantiles - 1), w = j - m;
      return interpolar(a, (r) => r.q[m] * (1 - w) + r.q[m + 1] * w);
    },
    // Tiempo de un intercambio completo de espines, en nanosegundos: h/(2J).
    intercambio: (a) => Math.exp(interpolar(a, (r) => Math.log(r.periodo / 2))),
  };
}

// --- Lo que comparten la figura fija y la animada ------------------------------------------

// De la posición del control (0 a 1) a la apertura. J crece de forma exponencial con la apertura:
// con esta curva, el intercambio se alcanza a ver en la mitad de arriba del recorrido.
export const aperturaDe = (s) => Math.min(Math.max(s, 0), 1) ** 0.6;

// Radio de cada punto de la nube y profundidad (en unidades del dibujo) a la que puede aparecer.
// El electrón está pegado al óxido; la profundidad no está a la misma escala que el ancho.
export const RADIO = 2.1;
export const profundidad = (azar) => 7 - 10 * Math.log(1 - 0.97 * azar()) - 10 * Math.log(1 - 0.97 * azar());
export const nube = (n, azar) => Array.from({ length: n }, (_, i) => [(i + azar()) / n, profundidad(azar)]);
