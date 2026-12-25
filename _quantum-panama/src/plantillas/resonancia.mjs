// Un pulso π de 0,5 s con frecuencia de Rabi en resonancia de 1 Hz.
// Cada posición del control corresponde a un vértice de la curva.
const limite = 4;
const paso = 0.05;
const ancho = 336;
const inicio = 1;

function punto(hz) {
  const u = Math.sqrt(1 + hz ** 2);
  const porcentaje = 100 * (Math.sin(Math.PI * u / 2) / u) ** 2;
  return { x: (hz + limite) * ancho / (2 * limite), y: porcentaje };
}

function curva() {
  const pasos = 2 * limite / paso;
  const puntos = Array.from({ length: pasos + 1 }, (_, i) => {
    const { x, y } = punto(i * paso - limite);
    return `${x.toFixed(1)},${y.toFixed(4)}`;
  });
  const { x, y } = punto(inicio);
  return `<svg class="resonancia__grafica" viewBox="0 0 400 144" role="img" aria-labelledby="reloj-titulo reloj-descripcion">
    <title id="reloj-titulo">Probabilidad de transición según la diferencia de frecuencia</title>
    <desc id="reloj-descripcion">La curva es simétrica. El máximo del 100 % ocurre en resonancia, a 0 Hz de diferencia. A un hercio por encima o por debajo, la probabilidad baja al 31,7 %.</desc>
    <g transform="translate(47 113)">
      ${[0, 50, 100].map(p => `<line x2="${ancho}" y1="-${p}" y2="-${p}" stroke="currentColor" opacity="${p ? 0.22 : 0.6}"/>
      <text x="-8" y="${5 - p}" text-anchor="end">${p} %</text>`).join('')}
      <line x1="${ancho / 2}" x2="${ancho / 2}" y2="-100" stroke="currentColor" stroke-dasharray="2 3" opacity=".4"/>
      <text x="-20" y="22" text-anchor="end">Hz</text>
      ${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(hz => `<text x="${punto(hz).x}" y="22" text-anchor="middle">${hz > 0 ? '+' : ''}${String(hz).replace('-', '−')}</text>`).join('')}
      <g transform="scale(1 -1)">
        <polyline id="reloj-curva" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" points="${puntos.join(' ')}"/>
        <g class="resonancia__marca" id="reloj-marca" transform="translate(${x} 0)">
          <line y2="${y}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/>
          <circle cy="${y}" r="5.5" fill="currentColor" stroke-width="2"/>
        </g>
      </g>
    </g>
  </svg>`;
}

export function resonancia(ctx) {
  return `<section class="seccion resonancia" id="reloj" aria-labelledby="reloj-pregunta">
  <div class="envoltura resonancia__columnas">
    <div class="resonancia__texto">
      <p class="etiqueta">Física cotidiana</p>
      <h2 id="reloj-pregunta">¿Qué tiene que ver la cuántica con la hora de Panamá?</h2>
      <p class="entrada">En la Ciudad del Saber, el <a href="https://cenamep.org.pa/">Centro Nacional de Metrología de Panamá</a> usa relojes de cesio para mantener la hora oficial del país.</p>
      <p>Dentro de un <a href="https://www.nist.gov/atomic-clocks/how-atomic-clocks-work/beams-atoms-first-atomic-clocks" hreflang="en">reloj atómico</a>, una señal de microondas puede hacer que un átomo pase de un nivel de energía a otro. El reloj cuenta cuántos átomos dan ese salto para ajustar la frecuencia de la señal.</p>
      <p>¿Importa si la señal se desvía un hercio por encima o por debajo de la frecuencia del cesio? <span data-requiere-js>Mueve el control y compara +1 Hz con −1 Hz.</span></p>
      <details class="resonancia__detalle">
        <summary>La matemática de la curva</summary>
        <p>El <a href="https://www.bipm.org/en/si-base-units/second" hreflang="en">segundo</a> se define a partir de una transición del cesio-133 a 9 192 631 770 Hz. Llamamos <i>x</i> a la diferencia entre la frecuencia de la señal y esa referencia, dividida por 1 Hz.</p>
        <p>El átomo parte del nivel inferior. Con un pulso rectangular de 0,5 s y una frecuencia de Rabi en resonancia de 1 Hz, la <a href="https://physics.berkeley.edu/sites/default/files/two_and_three_level_systems_notes.pdf#page=2" hreflang="en">ecuación de Rabi (PDF, ec. 6)</a> da la probabilidad de hallarlo en el nivel superior.</p>
        <p class="resonancia__formula"><i>P</i> = sen²(π<i>u</i> / 2) / <i>u</i>², &nbsp; <i>u</i> = √(1 + <i>x</i>²)</p>
        <p>Como <i>x</i> aparece al cuadrado, cambiar su signo deja intacta la probabilidad. ¿Cómo podríamos saber entonces si hay que subir o bajar la frecuencia?</p>
      </details>
    </div>
    <figure class="resonancia__figura">
      <div class="resonancia__lecturas">
        <div><span id="reloj-etiqueta">Diferencia de frecuencia</span><strong id="reloj-hz">+1,00 Hz</strong></div>
        <div>Probabilidad de transición<strong id="reloj-probabilidad">31,7 %</strong></div>
      </div>
      ${curva()}
      <div id="reloj-control" hidden>
        <input id="reloj-frecuencia" type="range" min="-${limite}" max="${limite}" step="${paso}" value="${inicio}" aria-labelledby="reloj-etiqueta">
      </div>
      <figcaption>Simulación de un átomo ideal de dos niveles, sin datos de las <a href="https://publicaciones.apanac.org.pa/index.php/congreso2025/article/view/60">mediciones del CENAMEP</a>.</figcaption>
    </figure>
  </div>
</section>`;
}
