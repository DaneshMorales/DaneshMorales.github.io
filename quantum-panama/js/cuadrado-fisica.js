// Las matrices de Pauli X y Z, vistas como movimientos de un cuadrado.
// Lo usan el navegador (cuadrado.js) y el compilador del sitio, que dibuja con él la figura fija.
//
// X cambia (a, b) por (b, a): un espejo en la diagonal. Z lo cambia por (a, −b): un espejo horizontal.
// Repitiéndolos en cualquier orden solo salen ocho posiciones: I, X, Z, iY y sus opuestas, que son la mitad del
// grupo de Pauli (la otra mitad son las mismas multiplicadas por i). Puestas en rueda, una al lado de la otra, se
// pasa de cada una a la siguiente con X, con Z, con X…

const por = ([[a, b], [c, d]], [[e, f], [g, h]]) => [[a * e + b * g, a * f + b * h], [c * e + d * g, c * f + d * h]];

export const ESPEJOS = { X: [[0, 1], [1, 0]], Z: [[1, 0], [0, -1]] };
export const RUEDA = [[[1, 0], [0, 1]]];
for (let k = 1; k < 8; k++) RUEDA.push(por(ESPEJOS[k % 2 ? 'X' : 'Z'], RUEDA[k - 1]));

// Qué Pauli es cada posición. Dos opuestas solo difieren en el signo, que un qubit no nota: llevan el mismo nombre.
export const nombre = ([[a, b], [c, d]]) => (b === 0 ? (a === d ? 'I' : 'Z') : b === c ? 'X' : 'Y');
export const PAULIS = ['I', 'X', 'Y', 'Z'];

// A qué lugar de la rueda lleva cada error desde el lugar k.
export const mover = (k, cual) => (k + ((k % 2 === 0) === (cual === 'X') ? 1 : 7)) % 8;

// El espejo a medio girar: lo que está sobre el eje no se mueve y lo demás cruza al otro lado.
export const amedias = (cual, s) => {
  const [x, y] = cual === 'X' ? [Math.SQRT1_2, Math.SQRT1_2] : [1, 0], c = Math.cos(Math.PI * s);
  return [[x * x + c * y * y, (1 - c) * x * y], [(1 - c) * x * y, y * y + c * x * x]];
};
export const aplicar = ([[a, b], [c, d]], [x, y]) => [a * x + b * y, c * x + d * y];
export { por };
