// Las barras de artículos avanzan año por año. Cuando la figura llega a la vista, cada barra va sumando los
// artículos de cada año hasta el total, y la fecha del título avanza con ellas. Se repite si la figura sale
// de la pantalla y vuelve. Sin JavaScript, o si el sistema pide menos movimiento, se ven los totales.

const SEGUNDOS_POR_ANIO = 0.42;

document.querySelectorAll('[data-animacion="barras"]').forEach((figura) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const max = Number(figura.dataset.max), desde = Number(figura.dataset.desde);
  const anio = figura.querySelector('[data-anio]');
  const filas = [...figura.querySelectorAll('[data-serie]')].map((li) => {
    const acumulado = [0];
    for (const n of li.dataset.serie.split(' ')) acumulado.push(acumulado.at(-1) + Number(n));
    return { barra: li.querySelector('i'), cifra: li.querySelector('[data-cifra]'), acumulado };
  });
  const anios = filas[0].acumulado.length - 1;

  // `t`: años transcurridos, de 0 a `anios`. Dentro de cada año la barra crece a velocidad constante.
  const poner = (t) => {
    const k = Math.min(Math.floor(t), anios - 1);
    for (const { barra, cifra, acumulado } of filas) {
      const valor = acumulado[k] + (acumulado[k + 1] - acumulado[k]) * (t - k);
      barra.style.width = `${((100 * valor) / max).toFixed(2)}%`;
      cifra.textContent = Math.round(valor);
    }
    anio.textContent = desde + k;
    figura.classList.toggle('contando', t < anios);
  };

  let cuadro = 0, inicio = 0, corrio = false;
  const paso = (ahora) => {
    inicio ||= ahora;
    const t = Math.min((ahora - inicio) / 1000 / SEGUNDOS_POR_ANIO, anios);
    poner(t);
    cuadro = t < anios ? requestAnimationFrame(paso) : 0;
  };
  const parar = () => { cancelAnimationFrame(cuadro); cuadro = 0; inicio = 0; };

  poner(0);
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) { parar(); corrio = false; poner(0); }
    else if (e.intersectionRatio >= 0.5 && !corrio) { corrio = true; cuadro = requestAnimationFrame(paso); }
  }, { threshold: [0, 0.5] }).observe(figura);
  window.addEventListener('beforeprint', () => { parar(); poner(anios); });
});
