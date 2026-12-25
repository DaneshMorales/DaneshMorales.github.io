(() => {
  const control = document.getElementById('reloj-frecuencia');
  if (!control) return;

  // La coordenada vertical de cada punto ya está en porcentaje.
  const puntos = document.getElementById('reloj-curva').points;
  const marca = document.getElementById('reloj-marca');
  const guia = marca.querySelector('line');
  const circulo = marca.querySelector('circle');
  const frecuencia = document.getElementById('reloj-hz');
  const probabilidad = document.getElementById('reloj-probabilidad');

  function actualizar() {
    const hz = control.valueAsNumber;
    const indice = Math.round((hz - Number(control.min)) / Number(control.step));
    const { x, y } = puntos.getItem(indice);
    marca.setAttribute('transform', `translate(${x} 0)`);
    guia.setAttribute('y2', y);
    circulo.setAttribute('cy', y);

    const signo = hz > 0 ? '+' : hz < 0 ? '−' : '';
    const valor = Math.abs(hz).toFixed(2).replace('.', ',');
    const porcentaje = y.toFixed(1).replace('.', ',');
    frecuencia.textContent = `${signo}${valor} Hz`;
    probabilidad.textContent = `${porcentaje} %`;
    const lado = hz > 0 ? 'por encima' : 'por debajo';
    const posicion = hz === 0 ? 'En resonancia' : `${valor} Hz ${lado} de la resonancia`;
    control.setAttribute('aria-valuetext', `${posicion}. Probabilidad de transición del ${porcentaje} %`);
  }

  actualizar();
  control.addEventListener('input', actualizar);
  document.getElementById('reloj-control').hidden = false;
})();
