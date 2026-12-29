// Interacciones del sitio. Todo el contenido funciona sin JavaScript;
// este archivo añade el menú móvil, los filtros del catálogo, el
// asistente de contacto y la carga del video bajo demanda.
(function () {
  'use strict';

  var doc = document;
  var normalizar = function (s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  };

  // --- Menú móvil -----------------------------------------------------------
  var botonMenu = doc.querySelector('[data-menu-boton]');
  if (botonMenu) {
    var alternar = function (abrir) {
      botonMenu.setAttribute('aria-expanded', String(abrir));
      doc.documentElement.classList.toggle('menu-abierto', abrir);
    };
    botonMenu.addEventListener('click', function () {
      alternar(botonMenu.getAttribute('aria-expanded') !== 'true');
    });
    doc.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && botonMenu.getAttribute('aria-expanded') === 'true') {
        alternar(false);
        botonMenu.focus();
      }
    });
    var menu = doc.getElementById('menu-principal');
    doc.addEventListener('click', function (ev) {
      if (!botonMenu.contains(ev.target) && (!menu.contains(ev.target) || ev.target.closest('a'))) alternar(false);
    });
    doc.addEventListener('focusin', function (ev) {
      if (!botonMenu.contains(ev.target) && !menu.contains(ev.target)) alternar(false);
    });
    window.matchMedia('(min-width: 52em)').addEventListener('change', function (mq) {
      if (mq.matches) alternar(false);
    });
  }

  // --- Catálogo de temas ----------------------------------------------------
  var filtros = doc.querySelector('[data-filtros]');
  var lista = doc.querySelector('[data-catalogo]');
  if (filtros && lista) {
    filtros.hidden = false;
    var filas = Array.prototype.slice.call(lista.querySelectorAll('[data-tema]'));
    var buscador = filtros.querySelector('input[type="search"]');
    var conteo = filtros.querySelector('[data-conteo]');
    var vacio = doc.querySelector('[data-sin-resultados]');
    var botonesLimpiar = doc.querySelectorAll('[data-limpiar]');
    var total = filas.length;
    var botonFiltros = filtros.querySelector('[data-alternar-filtros]');
    var panel = filtros.querySelector('#opciones');
    botonFiltros.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      botonFiltros.setAttribute('aria-expanded', String(!panel.hidden));
    });

    var marcados = function (nombre) {
      return Array.prototype.map.call(filtros.querySelectorAll('input[name="' + nombre + '"]:checked'), function (c) { return c.value; });
    };

    var aplicar = function (actualizarUrl) {
      var terminos = normalizar(buscador.value).split(/\s+/).filter(Boolean);
      var intereses = marcados('interes');
      var tipos = marcados('tipo');
      var visibles = 0;

      filas.forEach(function (fila) {
        var texto = fila.getAttribute('data-texto');
        var deFila = { i: fila.getAttribute('data-intereses').split(' '), t: fila.getAttribute('data-tipos').split(' ') };
        var ok = terminos.every(function (t) { return texto.indexOf(t) !== -1; })
          && (!intereses.length || intereses.some(function (k) { return deFila.i.indexOf(k) !== -1; }))
          && (!tipos.length || tipos.some(function (k) { return deFila.t.indexOf(k) !== -1; }));
        fila.hidden = !ok;
        if (ok) visibles++;
      });

      var cantidad = intereses.length + tipos.length;
      var activos = terminos.length || cantidad;
      botonFiltros.querySelector('span').textContent = cantidad ? 'Filtros (' + cantidad + ')' : 'Filtros';
      conteo.textContent = !activos
        ? 'Se muestran los ' + total + ' temas.'
        : visibles === 1 ? 'Se muestra 1 de ' + total + ' temas.'
        : 'Se muestran ' + visibles + ' de ' + total + ' temas.';
      vacio.hidden = visibles > 0;
      lista.hidden = visibles === 0;
      botonesLimpiar.forEach(function (b) { if (b.closest('[data-filtros]')) b.hidden = !activos; });

      if (actualizarUrl) {
        var params = new URLSearchParams();
        if (buscador.value.trim()) params.set('q', buscador.value.trim());
        if (intereses.length) params.set('interes', intereses.join(','));
        if (tipos.length) params.set('tipo', tipos.join(','));
        var qs = params.toString();
        history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
      }
    };

    // Estado inicial desde la URL (enlaces compartibles).
    var inicial = new URLSearchParams(location.search);
    buscador.value = inicial.get('q') || '';
    ['interes', 'tipo'].forEach(function (nombre) {
      (inicial.get(nombre) || '').split(',').filter(Boolean).forEach(function (valor) {
        var c = filtros.querySelector('input[name="' + nombre + '"][value="' + CSS.escape(valor) + '"]');
        if (c) c.checked = true;
      });
    });

    if (filtros.querySelector('input:checked')) botonFiltros.click();
    filtros.addEventListener('input', function () { aplicar(true); });
    filtros.addEventListener('change', function () { aplicar(true); });
    filtros.addEventListener('submit', function (ev) { ev.preventDefault(); });
    botonesLimpiar.forEach(function (b) {
      b.addEventListener('click', function () {
        filtros.reset();
        buscador.value = '';
        aplicar(true);
        buscador.focus();
      });
    });
    aplicar(false);
  }

  // --- Asistente de contacto ------------------------------------------------
  var form = doc.querySelector('[data-contacto]');
  if (form) {
    var motivo = form.querySelector('#motivo');
    var tema = form.querySelector('#tema');
    var para = form.querySelector('#para');
    var mensaje = form.querySelector('#mensaje');
    var estado = form.querySelector('[data-estado]');
    var parametros = new URLSearchParams(location.search);
    var sugerencia = '';

    // Solo se admiten valores ya presentes en los selectores.
    var seleccionar = function (campo, valor) {
      var existe = Array.from(campo.options).some(function (opcion) { return opcion.value === valor; });
      if (existe) campo.value = valor;
      return existe;
    };
    seleccionar(tema, parametros.get('tema'));
    if (!seleccionar(motivo, parametros.get('motivo')) && tema.value !== 'sin-tema') {
      motivo.value = tema.value === 'otro' ? 'proyecto' : 'tesis';
    }

    var tituloTema = function () {
      return tema.value === 'sin-tema' || tema.value === 'otro' ? ''
        : tema.selectedOptions[0].text.replace(/^\d+\.\s*/, '');
    };

    var actualizarBorrador = function () {
      form.querySelector('[data-campo-tema]').hidden =
        tema.value === 'sin-tema' && motivo.value !== 'tesis' && motivo.value !== 'proyecto';

      var personalizado = mensaje.value.trim() && mensaje.value !== sugerencia;
      var saludo = 'Hola, ' + para.selectedOptions[0].dataset.saludo + ':';
      var texto = motivo.selectedOptions[0].dataset.borrador;
      if (tituloTema()) texto += '\n\nMe interesa el tema «' + tituloTema() + '».';
      sugerencia = [saludo, texto, 'Muchas gracias.'].join('\n\n');
      if (!personalizado) mensaje.value = sugerencia;
      estado.textContent = personalizado ? 'Conservamos tu mensaje. Revisa el saludo y el tema antes de enviarlo.' : '';
    };

    [motivo, tema, para].forEach(function (campo) {
      campo.addEventListener('change', actualizarBorrador);
    });
    mensaje.addEventListener('input', function () { estado.textContent = ''; });
    form.addEventListener('submit', function (ev) { ev.preventDefault(); });

    form.querySelector('[data-preparar]').addEventListener('click', function () {
      var asunto = [form.dataset.sitio, motivo.selectedOptions[0].dataset.asunto, tituloTema()].filter(Boolean).join(' · ');
      window.location.href = 'mailto:' + para.value
        + '?subject=' + encodeURIComponent(asunto)
        + '&body=' + encodeURIComponent(mensaje.value.replace(/\n/g, '\r\n'));
      estado.textContent = 'Envía el mensaje desde tu correo. Si la aplicación no se abrió, puedes copiar el texto y usar el correo directo.';
    });

    form.querySelector('[data-copiar]').addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(mensaje.value);
        estado.textContent = 'Mensaje copiado. Pégalo en un correo para ' + para.value.replace(',', ' y ') + '.';
      } catch {
        mensaje.focus();
        mensaje.select();
        estado.textContent = 'Seleccionamos el mensaje para que puedas copiarlo manualmente.';
      }
    });

    actualizarBorrador();
    form.hidden = false;
  }

  // --- Video bajo demanda -----------------------------------------------------
  doc.querySelectorAll('[data-video]').forEach(function (contenedor) {
    var id = contenedor.getAttribute('data-video');
    var titulo = contenedor.getAttribute('data-titulo') || 'Video';
    var cargar = function (inicio, conFoco) {
      var src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0' + (inicio ? '&start=' + inicio : '');
      var iframe = contenedor.querySelector('iframe');
      if (!iframe) {
        iframe = doc.createElement('iframe');
        iframe.title = titulo;
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        contenedor.innerHTML = '';
        contenedor.appendChild(iframe);
      }
      iframe.src = src;
      if (conFoco) iframe.focus();
    };
    var portada = contenedor.querySelector('[data-video-reproducir]');
    if (portada) {
      portada.addEventListener('click', function (ev) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
        ev.preventDefault();
        cargar(0, true);
      });
    }
    doc.querySelectorAll('[data-inicio]').forEach(function (enlace) {
      enlace.addEventListener('click', function (ev) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
        ev.preventDefault();
        cargar(parseInt(enlace.getAttribute('data-inicio'), 10) || 0, false);
        contenedor.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      });
    });
  });

  // --- Plazos de convocatorias --------------------------------------------
  // Si la página se compiló antes de un cierre que ya pasó, actualiza el texto.
  var hoy = new Date();
  var hoyIso = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
  doc.querySelectorAll('[data-cierre]').forEach(function (el) {
    if (hoyIso > el.getAttribute('data-cierre') && !el.classList.contains('es-cerrada')) {
      el.textContent = el.getAttribute('data-texto-cerrado');
      el.classList.add('es-cerrada');
    }
  });
})();
