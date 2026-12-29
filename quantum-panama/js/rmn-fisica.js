// Los núcleos de una muestra dentro de un imán, con las ecuaciones de Bloch.
// Lo usan el navegador (rmn.js) y el compilador del sitio, que dibuja con él la figura fija.
//
// La flecha es el promedio de toda la muestra. Gira alrededor del campo del imán; T2 es lo que tardan los
// núcleos en dejar de girar a la par, y T1, lo que tardan en volver a alinearse con el imán.

export const GIRO = 2 * Math.PI * 1.05, T1 = 5, T2 = 3;

// Después de un pulso que inclinó la flecha un ángulo `teta`, y al cabo de `t` segundos.
export const flecha = (teta, t, fase) => {
  const plano = Math.sin(teta) * Math.exp(-t / T2);
  return [plano * Math.cos(fase), plano * Math.sin(fase), 1 - (1 - Math.cos(teta)) * Math.exp(-t / T1)];
};
