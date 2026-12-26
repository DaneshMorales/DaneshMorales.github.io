// El ruido térmico que baja por un cable hasta un qubit superconductor.
// Lo usan el navegador (nevera.js) y el compilador del sitio, que dibuja con él la figura fija.
//
// Un cable a temperatura T lleva n(T) = 1/(e^{hf/kT} − 1) fotones de ruido. Un atenuador de 20 decibelios deja pasar
// la centésima parte de lo que le llega y pone el resto de su propio ruido, que es menor porque está más frío.

const F = 5e9, H_K = 4.799243e-11; // frecuencia del qubit, en hercios; h/k, en kelvin por hercio
export const ETAPAS = [300, 4, 0.1, 0.01]; // kelvin
export const termico = (T) => 1 / Math.expm1((H_K * F) / T);
const PASA = 10 ** (-20 / 10);

// Fotones de ruido en cada tramo del cable; `puestos` dice qué etapas frías llevan atenuador.
export function ruido(puestos) {
  let n = termico(ETAPAS[0]);
  return [n, ...puestos.map((si, i) => (n = si ? n * PASA + (1 - PASA) * termico(ETAPAS[i + 1]) : n))];
}
// Si el qubit solo recibiera lo que baja por este cable, estas veces aparecería en 1 cuando debería estar en 0.
export const falla = (n) => n / (1 + 2 * n);
