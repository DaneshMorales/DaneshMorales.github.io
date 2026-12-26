// Un interferómetro hecho con dos guías de luz. Donde las guías casi se tocan, la luz pasa de una a la otra.
// Lo usan el navegador (fotones.js) y el compilador del sitio, que dibuja con él la figura fija.

const tramo = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
const curva = (s) => s * s * s * (10 + s * (6 * s - 15));

// Los dos sitios donde se acercan las guías, y el centro del tramo donde se retrasa la de arriba.
export const CRUCES = [[100, 150], [330, 380]], RETRASO = 240, DETECTOR = 438, CENTRO = 125, LEJOS = 50, CERCA = 5.5;

// Distancia de cada guía al centro de la figura.
export const separacion = (x) => {
  const acerca = curva(tramo(x, 46, 100)) - curva(tramo(x, 150, 204)) + curva(tramo(x, 276, 330)) - curva(tramo(x, 380, 434));
  return LEJOS + (CERCA - LEJOS) * acerca;
};

// Probabilidad de encontrar el fotón en la guía de abajo si entró por la de arriba. En cada cruce la luz se
// reparte por la mitad: θ va de 0 a π/4. `fi` es el retraso del camino de arriba, como ángulo.
export const abajo = (x, fi) => {
  const [[a, b], [c, d]] = CRUCES, t1 = (Math.PI / 4) * tramo(x, a, b), t2 = (Math.PI / 4) * tramo(x, c, d);
  return x < c ? Math.sin(t1) ** 2 : (1 + Math.sin(2 * t2) * Math.cos(fi)) / 2;
};
