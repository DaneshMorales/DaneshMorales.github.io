// El formulario de «Cómo empezar». No manda ni guarda nada: con lo que se escribe arma un mensaje y abre WhatsApp o
// el correo de quien lo llena, que lo revisa, adjunta su currículum y lo envía.

document.querySelectorAll('[data-formulario]').forEach((formulario) => {
  const { telefono, correo, asunto, saludo, adjunto } = JSON.parse(formulario.dataset.formulario);
  const listo = formulario.querySelector('[data-listo]'), copiar = formulario.querySelector('[data-copiar]');
  formulario.hidden = false;
  document.querySelectorAll('[data-sin-js]').forEach((p) => { p.hidden = true; });

  // Un renglón por respuesta. Lo que quedó en blanco no sale.
  const mensaje = () => {
    const respuestas = [...new FormData(formulario)].map(([campo, valor]) => [formulario.querySelector(`[name="${campo}"]`).dataset.rotulo, valor.trim()]);
    return `${saludo}\n\n${respuestas.filter(([, valor]) => valor).map(([rotulo, valor]) => `${rotulo.replace(/^¿|\?$/g, '')}: ${valor}`).join('\n')}\n\n${adjunto}`;
  };

  formulario.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const texto = encodeURIComponent(mensaje());
    if (ev.submitter?.value === 'correo') window.location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${texto}`;
    else window.open(`https://wa.me/${telefono.replace(/\D/g, '')}?text=${texto}`, '_blank', 'noopener');
    listo.hidden = false;
  });

  copiar.addEventListener('click', async () => {
    const antes = copiar.textContent;
    try { await navigator.clipboard.writeText(mensaje()); } catch { return; }
    copiar.textContent = copiar.dataset.copiado;
    setTimeout(() => { copiar.textContent = antes; }, 2000);
  });
});
