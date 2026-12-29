// Las tres carreras, de una en una. Sin JavaScript se ven seguidas, y los mismos enlaces bajan a cada una.
// La dirección guarda cuál se está viendo: oportunidades/#fisica abre en Física, y oportunidades/#errores-lectura, en
// Ingeniería y con ese tema abierto.

const caja = document.querySelector('[data-carreras]'), lista = caja.querySelector('.carreras__cual ul');
const enlaces = [...lista.querySelectorAll('a')], carreras = enlaces.map((a) => document.getElementById(a.hash.slice(1)).closest('.carrera'));

const elegir = (k) => enlaces.forEach((a, i) => {
  a.setAttribute('aria-selected', String(i === k));
  a.tabIndex = i === k ? 0 : -1;
  carreras[i].hidden = i !== k;
});

lista.setAttribute('role', 'tablist');
enlaces.forEach((a, i) => {
  a.parentElement.setAttribute('role', 'presentation');
  a.setAttribute('role', 'tab');
  carreras[i].id = `carrera-${i}`;
  a.setAttribute('aria-controls', carreras[i].id);
  carreras[i].setAttribute('role', 'tabpanel');
  a.addEventListener('click', (e) => { e.preventDefault(); elegir(i); history.replaceState(null, '', a.hash); });
  a.addEventListener('keydown', (e) => {
    const paso = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const otro = enlaces[(i + paso + enlaces.length) % enlaces.length];
    otro.focus();
    otro.click();
  });
});
caja.classList.add('de-una-en-una');

// Al llegar por un enlace a algo que está dentro de una carrera, se abre esa.
const ir = () => {
  const destino = document.getElementById(decodeURIComponent(location.hash.slice(1))), k = carreras.findIndex((c) => c.contains(destino));
  if (!destino || k < 0) return;
  elegir(k);
  // Si el enlace es el de la carrera, se ven también las otras dos, para poder cambiar.
  (destino.closest('h2') ? caja : destino).scrollIntoView();
};
elegir(0);
ir();
window.addEventListener('hashchange', ir);
