// Dónde estarías en los próximos diez años: cada botón corre la tira de estudios y cambia las frases.
// Sin JavaScript se ve la opción de quien empieza la universidad.

document.querySelectorAll('[data-animacion="camino"]').forEach((figura) => {
  const botones = [...figura.querySelectorAll('[data-corre]')];
  const frases = [...figura.querySelectorAll('[data-estarias]')].map((p) => ({ p, textos: JSON.parse(p.dataset.estarias) }));
  figura.querySelectorAll('[data-con-js]').forEach((el) => { el.hidden = false; });

  botones.forEach((b, i) => b.addEventListener('click', () => {
    botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    figura.style.setProperty('--corre', b.dataset.corre);
    frases.forEach(({ p, textos }) => { p.textContent = `Estarías ${textos[i]}.`; });
  }));
});
