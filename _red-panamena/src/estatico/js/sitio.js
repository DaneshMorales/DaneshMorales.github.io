// El sitio funciona completo sin JavaScript. Este archivo añade los días que faltan para cada plazo, la apertura
// de un tema o de una fuente cuando se llega por su enlace (temas/#codigos-css) y el paso a la página nueva cuando
// el enlace es de una parte que se mudó.
// Las animaciones están en los otros archivos de esta carpeta.
(function () {
  'use strict';

  // --- Partes que se mudaron de página (contenido/sitio.mjs) ---------------------------
  var mudanza = JSON.parse(document.body.getAttribute('data-mudanzas') || '{}')[location.hash.slice(1)];
  if (mudanza) { location.replace(mudanza); return; }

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

  // En las puertas se ve una sola convocatoria: la primera que siga abierta.
  document.querySelectorAll('[data-proxima]').forEach(function (caja) {
    var abierta = Array.prototype.find.call(caja.children, function (c) { return c.querySelector('.plazo:not(.es-cerrada)'); });
    caja.querySelectorAll('div').forEach(function (c) { c.hidden = c !== abierta; });
    caja.hidden = !abierta;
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
