// Lo que comparten las figuras de la página «Por carrera».
//
// En las cinco computadoras cuánticas cada qubit es una nube de puntos, como los de silicio de la portada:
// blanco es 0 y rojo es 1. Un punto es rojo si su umbral queda por debajo de P, la probabilidad de encontrar
// un 1, así que una nube mitad y mitad es una superposición. Los puntos aparecen y desaparecen porque son
// posiciones sorteadas.

import { lienzo } from './lienzo.js?v=9c77bc0869';

export const BLANCO = '#ffffff', ROJO = '#ff8f86', LUZ = '#9db7ff', NOCHE = '#0b1a40', RADIO = 2.1;

export function crearNube(n, azar = Math.random) {
  const poner = (p) => Object.assign(p, { u: azar(), v: azar(), edad: 0, vida: 0.7 + azar() });
  const puntos = Array.from({ length: n }, (_, i) => poner({ umbral: (i + azar()) / n }));
  for (const p of puntos) p.edad = azar() * p.vida;
  return { puntos, paso: (dt) => { for (const p of puntos) { p.edad += dt; if (p.edad > p.vida) poner(p); } } };
}

// Lugar de un punto en una nube redonda de ancho s alrededor de (x, y).
export const gota = (x, y, s) => ({ u, v }) => {
  const r = s * Math.sqrt(-2 * Math.log(1 - 0.95 * u)), a = 2 * Math.PI * v;
  return [x + r * Math.cos(a), y + r * Math.sin(a)];
};

// De un número entre 0 y 1 a un desplazamiento en forma de campana, de unas −2 a 2.
export const campana = (v) => 0.55 * Math.log((0.02 + 0.96 * v) / (0.98 - 0.96 * v));

// Muchos puntos del mismo color, de una vez. `xy` es [x0, y0, x1, y1…].
export function puntos(ctx, xy, r = RADIO) {
  if (ctx.puntos) { ctx.puntos(xy, r); return; } // la figura fija los escribe más cortos
  ctx.beginPath();
  for (let i = 0; i < xy.length; i += 2) { ctx.moveTo(xy[i] + r, xy[i + 1]); ctx.arc(xy[i], xy[i + 1], r, 0, 7); }
  ctx.fill();
}

// `nubes`: [{ nube, lugar, P, alfa }]; P puede ser un número o depender del punto. Se agrupan por color y
// transparencia para dibujar pocas veces. `colores`: el del 0 y el del 1.
export function pintarNubes(ctx, nubes, r = RADIO, colores = [BLANCO, ROJO]) {
  const grupos = new Map();
  for (const { nube, lugar, P, alfa = 1 } of nubes) {
    for (const p of nube.puntos) {
      const k = Math.ceil(5 * alfa * Math.min(1, 1.6 * Math.sin((Math.PI * p.edad) / p.vida)));
      if (k < 1) continue;
      const clave = (p.umbral < (P.call ? P(p) : P) ? 10 : 0) + k;
      (grupos.get(clave) ?? grupos.set(clave, []).get(clave)).push(...lugar(p));
    }
  }
  for (const [clave, xy] of grupos) {
    ctx.globalAlpha = (clave % 10) / 5;
    ctx.fillStyle = colores[clave > 10 ? 1 : 0];
    puntos(ctx, xy, r);
  }
  ctx.globalAlpha = 1;
}

// Un tren de ondas (un pulso de microondas o de radio) que va de x0 a x1 a la altura y.
// `cabeza` es lo que ha avanzado su frente y `largo`, su longitud; solo se dibuja lo que cae entre x0 y x1.
// `area(s)` es la parte del pulso que ya llegó: el estado de un qubit gira en proporción a ella.
export const area = (s) => (s <= 0 ? 0 : s >= 1 ? 1 : s - Math.sin(2 * Math.PI * s) / (2 * Math.PI));
export function pulso(ctx, { x0, x1, y, cabeza, largo, ondas, alto }) {
  const desde = Math.max(x0, x0 + cabeza - largo), hasta = Math.min(x1, x0 + cabeza);
  if (hasta <= desde) return;
  ctx.beginPath();
  for (let x = desde; x <= hasta; x += 1.5) {
    const s = (x0 + cabeza - x) / largo;
    ctx[x === desde ? 'moveTo' : 'lineTo'](x, y - alto * (0.5 - 0.5 * Math.cos(2 * Math.PI * s)) * Math.sin(2 * Math.PI * ondas * s));
  }
  ctx.stroke();
}

// Un número o una letra que cambia con la animación. `tamano` va en unidades de la figura.
export function rotulo(ctx, t, x, y, { clase = 's-rotulo', tamano = 17, grueso = 500, ancla = 'middle' } = {}) {
  if (ctx.texto) { ctx.texto(t, x, y, { clase, ancla }); return; }
  ctx.font = `${grueso} ${tamano}px "Alegreya Sans", "Gill Sans", sans-serif`;
  ctx.textAlign = ancla === 'middle' ? 'center' : ancla;
  ctx.fillText(t, x, y);
}

// Pone en marcha una escena { paso(dt), dibujar(ctx, escala) } en cada figura que la pide. `conectar` recibe la
// figura, la escena y el control del lienzo, para enlazar botones y deslizadores. La lista [data-paso] de la
// leyenda se enciende según `escena.momento`.
export function montar(nombre, crear, conectar) {
  if (typeof document === 'undefined') return; // al compilar el sitio solo se usan las escenas
  document.querySelectorAll(`[data-animacion="${nombre}"]`).forEach((figura) => {
    const marco = figura.querySelector('.marco'), escena = crear(Math.random);
    const momentos = [...figura.querySelectorAll('[data-paso]')];
    let escala = 1, visto = -1, ocupada = () => false;
    const control = lienzo(marco, {
      base: marco.querySelector('svg').viewBox.baseVal.width,
      boton: figura.querySelector('[data-pausa]'),
      alMedir: (e) => { escala = e; },
      alPausar: () => { ocupada = () => false; },
      dibujar: (ctx, dt) => {
        escena.paso(dt);
        escena.dibujar(ctx, escala);
        if (momentos.length && escena.momento !== visto) {
          visto = escena.momento;
          momentos.forEach((m, i) => m.classList.toggle('es-actual', i === visto));
        }
        return ocupada();
      },
    });
    conectar?.(figura, escena, {
      ...control,
      // Lo que pide el visitante se ve aunque la figura esté en pausa: se mueve mientras `sigue()` diga que sí.
      atender: (sigue) => { ocupada = sigue; control.seguir(); },
    });
    figura.querySelectorAll('[data-con-js]').forEach((e) => { e.hidden = false; });
  });
}
