import { simulacion, trazar } from '../estatico/js/lorenz.js';

// La imagen sin JavaScript comparte la trayectoria inicial con el lienzo.
export function laminaAtractor() {
  const trazos = [];
  let curva;
  const [x, y] = trazar(simulacion(), 0,
    (color, grosor) => { curva = `<path stroke="${color}" stroke-width="${grosor.toFixed(2)}" d="M`; },
    (u, v) => { curva += `${u.toFixed(1)} ${v.toFixed(1)} `; },
    () => trazos.push(curva + '"/>')
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -180 600 360" fill="none" stroke-linejoin="round">
    ${trazos.join('')}
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="#d13538" stroke="white" stroke-width="2.25"/>
  </svg>`;
}

const icono = d => `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true">${d}</svg>`;

const ecuacion = (variable, expresion) => `<math display="block">
  <mfrac><mrow><mi mathvariant="normal">d</mi><mi>${variable}</mi></mrow><mrow><mi mathvariant="normal">d</mi><mi>t</mi></mrow></mfrac>
  <mo>=</mo>${expresion}
</math>`;

export function atractor(ctx) {
  return `<figure class="atractor">
    <div class="atractor__escena">
      <img width="600" height="360" src="${ctx.raiz}img/atractor.svg?v=${ctx.versiones.atractor}" alt="Trayectoria del sistema de Lorenz que gira de un lado al otro formando dos alas. El punto rojo indica el estado actual.">
      <canvas width="1200" height="720" role="img" hidden></canvas>
    </div>
    <figcaption>
      <button type="button" class="atractor__info" data-info aria-haspopup="dialog" disabled>
        Atractor de Lorenz
        ${icono('<circle cx="12" cy="12" r="9"/><path d="M12 10v7 M12 6.4v1.9"/>')}
      </button>
      <button type="button" data-pausa hidden>
        ${icono('<path d="M8.5 5v14m7-14v14" stroke-width="3"/>')}
        ${icono('<path d="M7 5 18 12 7 19Z" fill="currentColor"/>')}
      </button>
    </figcaption>
    <dialog aria-labelledby="titulo-atractor">
      <form method="dialog"><button type="submit" aria-label="Cerrar explicación" autofocus>${icono('<path d="m5 5 14 14 M19 5 5 19"/>')}</button></form>
      <p class="etiqueta">Sistemas dinámicos</p>
      <h2 id="titulo-atractor">El atractor de Lorenz</h2>
      <p>Edward Lorenz usó tres ecuaciones para estudiar cómo circula un fluido al calentarlo desde abajo. Cada ala del atractor corresponde a un sentido de circulación.</p>
      <p>El punto rojo resume el movimiento y la temperatura del fluido en un instante. La línea azul muestra cómo cambia ese estado con el tiempo.</p>
      <p>El sistema es <strong>no lineal</strong> porque sus ecuaciones incluyen productos entre variables. En esta simulación, dos estados iniciales casi idénticos pueden dar lugar a trayectorias muy distintas.</p>
      <details>
        <summary>Ecuaciones de la animación</summary>
        <div class="atractor__ecuaciones">
          ${ecuacion('x', '<mn>10</mn><mo>(</mo><mi>y</mi><mo>−</mo><mi>x</mi><mo>)</mo>')}
          ${ecuacion('y', '<mn>28</mn><mi>x</mi><mo>−</mo><mi>y</mi><mo>−</mo><mi>x</mi><mi>z</mi>')}
          ${ecuacion('z', '<mi>x</mi><mi>y</mi><mo>−</mo><mfrac><mn>8</mn><mn>3</mn></mfrac><mi>z</mi>')}
        </div>
      </details>
      <a href="https://wind.mit.edu/~emanuel/Lorenz/EdLorenz/Deterministic_63.pdf#page=6" hreflang="en">Artículo original de Lorenz, 1963 (PDF en inglés)</a>
    </dialog>
  </figure>`;
}
