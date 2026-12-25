// Sistema de Lorenz, σ = 10, ρ = 28, β = 8/3. El paso de integración
// es fijo e independiente del ritmo de refresco del dispositivo.
const h = .008;
const campo = ([x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z];
const sumar = (p, k, dt) => p.map((v, i) => v + dt * k[i]);

export function paso(p) {
  const a = campo(p);
  const b = campo(sumar(p, a, h / 2));
  const c = campo(sumar(p, b, h / 2));
  const d = campo(sumar(p, c, h));
  return p.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
}

// Historial circular. Se descarta el transitorio para mostrar de inmediato
// las dos regiones del atractor, también en la lámina estática.
const longitud = 94 * 100 + 1;
export function simulacion() {
  let p = [1, 1, 1];
  for (let i = 0; i < 2400; i++) p = paso(p);
  const puntos = Array.from({ length: longitud }, () => (p = paso(p)));
  let inicio = 0;
  let resto = 0;
  let siguiente = paso(p);

  return {
    avanzar(segundos) {
      resto += segundos * .24 / h;
      while (resto >= 1) {
        puntos[inicio] = siguiente;
        inicio = (inicio + 1) % longitud;
        siguiente = paso(siguiente);
        resto--;
      }
    },
    punto(i) {
      if (i < longitud) return puntos[(inicio + i) % longitud];
      const ultimo = puntos[(inicio + longitud - 1) % longitud];
      return ultimo.map((v, j) => v + resto * (siguiente[j] - v));
    },
  };
}

// Proyección oblicua. Un cambio suave de perspectiva permite distinguir
// partes de la órbita que se superponen en el plano de la pantalla.
export function proyeccion(t) {
  const a = -.89 + .13 * Math.sin(.24 * t);
  const b = 1.31 + .16 * Math.sin(.32 * t);
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  return ([x, y, z]) => {
    const u = x * ca - y * sa;
    const v = (x * sa + y * ca) * cb - (z - 25) * sb;
    return [8.95 * (u + .095 * v), 6.55 * (v - .095 * u) + 8];
  };
}

// Estela de la solución numérica. Los tramos recientes se dibujan al final.
export function trazar(sim, t, iniciar, agregar, cerrar) {
  const proyectar = proyeccion(t);
  let fin;
  for (let i = 0; i < longitud - 1; i += 100) {
    const f = i / (longitud - 1);
    iniciar(`hsla(${214 + f * 11},89%,${60 - 26 * f}%,${.18 + .54 * f})`, 1.05 + .38 * f);
    for (let j = i; j <= i + 100; j++) agregar(...proyectar(sim.punto(j)));
    cerrar();
  }
  // El extremo se interpola entre pasos, sin alterar la integración.
  for (let i = longitud - 121; i < longitud; i += 10) {
    const f = (i - longitud + 121) / 120;
    iniciar(`rgba(6,62,183,${.1 + .9 * f})`, 1.7 + 1.5 * f);
    for (let j = i; j <= Math.min(longitud, i + 10); j++) {
      fin = proyectar(sim.punto(j));
      agregar(...fin);
    }
    cerrar();
  }
  return fin;
}
