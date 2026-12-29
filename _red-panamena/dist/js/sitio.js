// El sitio funciona completo sin JavaScript. Este archivo añade dos cosas: los días que faltan para cada
// plazo y la apertura de un tema o de una fuente cuando se llega por su enlace (temas/#codigos-css).
// Las animaciones están en los otros archivos de esta carpeta.
(function () {
  'use strict';

  // --- Plazos de convocatorias ---------------------------------------------------
  // Si un plazo venció después de publicar la página, cambia el texto. Si no, dice cuántos días faltan
  // y dibuja una raya por día.
  var h = new Date();
  var hoy = h.getFullYear() + '-' + String(h.getMonth() + 1).padStart(2, '0') + '-' + String(h.getDate()).padStart(2, '0');
  document.querySelectorAll('[data-cierre]').forEach(function (el) {
    var cierre = el.getAttribute('data-cierre');
    if (el.classList.contains('es-cerrada')) return;
    if (hoy > cierre) {
      el.textContent = el.getAttribute('data-cerrado');
      el.classList.add('es-cerrada');
      return;
    }
    var dias = Math.round((Date.parse(cierre) - Date.parse(hoy)) / 864e5);
    var faltan = document.createElement('span');
    faltan.className = 'faltan';
    faltan.textContent = dias > 1 ? 'Faltan ' + dias + ' días' : dias ? 'Falta un día' : 'Cierra hoy';
    el.append(faltan);
    if (dias) {
      var rayas = document.createElement('span');
      rayas.className = 'dias';
      rayas.style.setProperty('--dias', dias);
      el.append(rayas);
    }
  });

  // --- Abrir el tema o la fuente a la que apunta la dirección --------------------------
  var abrir = function () {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    var plegado = el && el.closest('details:not([open])');
    if (plegado) { plegado.open = true; el.scrollIntoView(); }
  };
  window.addEventListener('hashchange', abrir);
  abrir();
})();
