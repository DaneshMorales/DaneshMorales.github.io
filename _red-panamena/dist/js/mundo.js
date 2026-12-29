// Tamaño de los círculos del mapa del mundo. Lo usan la figura fija y la animación.
// El área crece con el número de artículos; un país con uno solo se ve igual, como un punto.
const ESCALA = 0.85, MENOR = 2;
export const radio = (n) => (n > 0 ? Math.max(MENOR, ESCALA * Math.sqrt(n)) : 0);
