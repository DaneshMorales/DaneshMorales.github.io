// Cambiar los textos tocándolos en la página. Solo va en la copia para editar: el sitio publicado no lo lleva.
//
// Cada texto está dentro de <x-t n="su camino"> (scripts/textos.mjs). Lo que se guarda es el texto como se escribe en su
// archivo, con {{raiz}} y [[fuente]]; pintar() lo convierte en lo que se ve y leer() hace el camino de vuelta.
// Los cambios se guardan solos: en la base de datos de la vista previa de Claude, en cambios.json si la página viene de
// `npm run editar`, y si no hay ninguna de las dos, en este navegador.

const { raiz, ruta, paginas, textos, revisar, rutas = {} } = JSON.parse(document.getElementById('textos').textContent);

const todos = (selector, en = document) => [...en.querySelectorAll(selector)];
const crear = (etiqueta, datos, ...hijos) => { const e = Object.assign(document.createElement(etiqueta), datos); e.append(...hijos); return e; };
const boton = (texto, alPulsar, clase = '') => crear('button', { type: 'button', textContent: texto, className: clase, onclick: alPulsar });
const camino = (t) => t.getAttribute('n');
const lugares = (id) => todos(`x-t[n="${id}"]`).filter((t) => !t.closest('.ed-mas'));
const memoria = {
  leer: (clave) => { try { return JSON.parse(localStorage.getItem(`editar:${clave}`)); } catch { return null; } },
  guardar: (clave, valor) => { try { localStorage.setItem(`editar:${clave}`, JSON.stringify(valor)); } catch { /* sin memoria, solo se pierde al recargar */ } },
};

// --- Del archivo a la página, y de vuelta ----------------------------------------------------
const VALEN = new Set(['A', 'B', 'STRONG', 'I', 'EM', 'CITE', 'VAR', 'SUB', 'SUP', 'SPAN']);
const FUENTES = /((?:\s*\[\[[\w-]+\]\])+)/;
const analizar = (crudo) => new DOMParser().parseFromString(crudo, 'text/html').body;
const direccion = (h) => (h.startsWith('{{raiz}}') ? raiz + h.slice(8).replace(/^[^#]*/, (r) => rutas[r] ?? r) : h);

// El número que tiene cada fuente en esta página
const numeros = new Map();
for (const t of todos('x-t')) {
  const grupos = (textos[camino(t)] ?? '').match(new RegExp(FUENTES, 'g')) ?? [];
  todos('sup', t).forEach((s, i) => numeros.set(grupos[i]?.trim(), s.textContent));
}

// Se arma pieza por pieza con las etiquetas que valen: nada de lo guardado se ejecuta.
function pintar(crudo, donde) {
  const copiar = (de, a) => de.childNodes.forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) {
      n.data.split(FUENTES).forEach((s, i) => {
        if (i % 2) { const f = crear('sup', { contentEditable: 'false', textContent: numeros.get(s.trim()) ?? '✱' }); f.dataset.fuente = s; a.append(f); } else if (s) a.append(s);
      });
    } else if (n.nodeType === Node.ELEMENT_NODE) {
      if (!VALEN.has(n.nodeName)) { copiar(n, a); return; }
      const e = document.createElement(n.nodeName), h = n.getAttribute('href') ?? '';
      for (const k of ['lang', 'hreflang']) if (n.hasAttribute(k)) e.setAttribute(k, n.getAttribute(k));
      if (n.nodeName === 'A') { e.dataset.href = h; if (/^(?:https?:|mailto:|#|\{\{raiz\}\})/.test(h)) e.href = direccion(h); }
      copiar(n, e);
      a.append(e);
    }
  });
  donde.replaceChildren();
  copiar(analizar(crudo), donde);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a0/g, '&nbsp;');
function leer(nodo) {
  return [...nodo.childNodes].map((n) => {
    if (n.nodeType === Node.TEXT_NODE) return esc(n.data);
    if (n.dataset?.fuente) return n.dataset.fuente;
    if (n.nodeName === 'BR') return '\n';
    if (!VALEN.has(n.nodeName)) return `\n${leer(n)}`;
    const e = n.nodeName.toLowerCase(), atributos = [n.dataset.href && ['href', n.dataset.href], ...['lang', 'hreflang'].map((k) => n.hasAttribute(k) && [k, n.getAttribute(k)])];
    return n.textContent ? `<${e}${atributos.filter(Boolean).map(([k, v]) => ` ${k}="${esc(v).replace(/"/g, '&quot;')}"`).join('')}>${leer(n)}</${e}>` : '';
  }).join('');
}
// Un renglón por párrafo. [palabras](https://dirección) se convierte en un enlace.
const ordenar = (crudo) => crudo.replace(/\[([^[\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
  .split('\n').map((s) => s.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).join('\n');
const igual = (crudo) => { const e = document.createElement('div'); pintar(crudo, e); return ordenar(leer(e)); };

// --- Los cambios --------------------------------------------------------------------------------
// id → { antes, ahora, ruta }. Si `ahora` está vacío, eso se quita. Lo que no es un texto sino un bloque lleva además `que`,
// para nombrarlo en la lista de cambios, y `dentro`, su primer texto, para reconocerlo si después se mueve de lugar.
// Lo que no se puede hacer escribiendo encima (mover, añadir, cambiar un dibujo) se pide en una nota: es un cambio más, con
// `nota.` delante del camino de lo que comenta. `ahora` es lo que dice y `que`, sobre qué.
const cambios = new Map(memoria.leer('cambios') ?? []), sinGuardar = new Set(memoria.leer('sin-guardar') ?? []);

// Lo que rodea a un texto y no tiene nada más
const cajaDe = (t) => { let e = t; while (/^(?:P|LI|H[1-4]|SPAN|A|B|DT|DD|BUTTON|FIGCAPTION)$/.test(e.parentElement.nodeName) && e.parentElement.textContent.trim() === e.textContent.trim()) e = e.parentElement; return e; };

// Un bloque es lo que se repite en una lista: una pregunta, una tarjeta, una convocatoria. En la página es la pieza
// más grande cuyo primer texto es suyo.
const PIEZA = 'li, .pares > div, .rutas > div, .tema, .desplegable, .razon, .computadora, .pregunta-afuera';
const bloqueDe = (id) => (/^(?:navegacion|citas)\b/.test(id) ? null : /^(.*\.\d+)\./.exec(id.replace(/\.(?:figuras?|camino|grafico|qubits?|correccion|transistor)\..*/, '.'))?.[1]);
const piezaDe = (t, bloque) => { let suya = null; for (let e = t.closest(PIEZA); e; e = e.parentElement.closest(PIEZA)) if (camino(e.querySelector('x-t')).startsWith(`${bloque}.`)) suya = e; return suya; };

const pagina = `pagina.${ruta.replace(/\/$/, '') || 'portada'}`;
const nombreFigura = (f) => `figura-${f.closest('[data-animacion]')?.dataset.animacion ?? todos('main figure').indexOf(f)}`;
const nombreParte = (s) => s.getAttribute('aria-labelledby') ?? s.id;
const NOMBRE_FIGURA = '.figura-titulo, .comparacion__titulo x-t';

function elementos(id) {
  if (id.startsWith('nota.')) return elementos(id.slice(5)).slice(0, 1);
  if (id === pagina) return todos('main .indice, main h1').slice(-1);
  if (id.startsWith('pagina.')) {
    if (!id.startsWith(`${pagina}.`)) return [];
    const nombre = id.slice(pagina.length + 1), parte = [...todos('main section, #fuentes').filter((s) => nombreParte(s) === nombre), ...todos('main figure').filter((f) => nombreFigura(f) === nombre)];
    return [...parte, ...todos(`.indice a[href$="#${nombre}"], .carreras__cual a[href$="#${nombre}"]`).map((a) => a.parentElement)];
  }
  if (id.startsWith('citas.')) return lugares(id).map((t) => t.closest('.cita'));
  if (id in textos) return lugares(id).map(cajaDe);
  return [...new Set(todos('x-t').filter((t) => camino(t).startsWith(`${id}.`)).map((t) => piezaDe(t, id) ?? cajaDe(t)))];
}

function mostrar(id) {
  const cambio = cambios.get(id), quitado = cambio?.ahora === '';
  if (id.startsWith('nota.')) { elementos(id).forEach((e) => e.classList.toggle('ed-con-nota', Boolean(cambio))); return; }
  if (id in textos && !id.startsWith('citas.')) {
    const [primero, ...mas] = (cambio?.ahora || '').split('\n');
    for (const t of lugares(id)) {
      t.original ??= [...t.childNodes];
      if (primero) pintar(primero, t); else t.replaceChildren(...t.original);
      t.classList.toggle('ed-cambiado', Boolean(cambio));
      t.classList.toggle('ed-revisar', !cambio && id in revisar);
      t.mas?.forEach((e) => e.remove());
      let ultimo = t.closest('[data-mas]');
      t.mas = ultimo ? mas.map((s) => {
        const x = crear('x-t', { className: 'ed-cambiado' }), otro = ultimo.cloneNode(false);
        x.setAttribute('n', id);
        pintar(s, x);
        otro.classList.add('ed-mas');
        otro.append(x);
        ultimo.after(otro);
        ultimo = otro;
        return otro;
      }) : [];
    }
  }
  elementos(id).forEach((e) => e.classList.toggle('ed-quitado', quitado));
}

function cambiar(id, ahora, que = '') {
  const antes = textos[id] ?? '', primero = Object.keys(textos).find((k) => k.startsWith(`${id}.`));
  if (ahora === null || (id in textos && ahora && ahora === igual(antes))) cambios.delete(id);
  else cambios.set(id, { antes, ahora, ruta, ...(id in textos ? {} : { que, ...(primero && { dentro: [primero.slice(id.length + 1), textos[primero]] }) }) });
  mostrar(id);
  sinGuardar.add(id);
  guardar();
}

// --- Dónde se guardan ----------------------------------------------------------------------------
// Un almacén avisa de lo que hay guardado, `seguir(llega, falla)`, y guarda los cambios de uno en uno.
async function abrirAlmacen() {
  if (window.claude?.use) {
    const db = await window.claude.use('db').catch(() => null);
    return db && {
      // Lo que venga de la memoria del navegador (fromCache) puede estar incompleto o ser viejo
      seguir: (llega, falla) => db.collection('cambios').onSnapshot((s) => llega(s.docs.map((d) => [d.id, d.data()]), !s.metadata.fromCache), falla),
      guardar: (id, cambio) => (cambio ? db.doc(`cambios/${id}`).set(cambio) : db.doc(`cambios/${id}`).delete()),
    };
  }
  const pedir = async (que, datos) => {
    const r = await fetch(`/__${que}`, datos && { method: 'POST', headers: { 'X-Editar': '1' }, body: JSON.stringify(datos) });
    if (!r.ok) throw new Error(await r.text());
    return r.json();
  };
  return pedir('cambios').then((lista) => {
    const enArchivo = new Map(lista.map(({ id, ...c }) => [id, c]));
    return {
      seguir: (llega) => llega([...enArchivo], true),
      guardar: (id, cambio) => { if (cambio) enArchivo.set(id, cambio); else enArchivo.delete(id); return pedir('cambios', [...enArchivo].map(([k, c]) => ({ id: k, ...c }))); },
      aplicar: () => pedir('aplicar', {}),
    };
  }, () => null);
}

const AQUI = 'Tus cambios se quedan en este navegador';
let almacen = null, esperando = true, ocupado = false, otraVez = 0;
async function guardar() {
  memoria.guardar('cambios', [...cambios]);
  memoria.guardar('sin-guardar', [...sinGuardar]);
  contar();
  if (ocupado || !sinGuardar.size) return;
  if (!almacen) { decir(esperando ? 'Guardando…' : AQUI); return; }
  ocupado = true;
  clearTimeout(otraVez);
  try {
    for (let id; [id] = sinGuardar, id;) {
      decir('Guardando…');
      const cambio = cambios.get(id);
      await almacen.guardar(id, cambio);
      if (cambios.get(id) === cambio) sinGuardar.delete(id); // si cambió mientras tanto, se guarda otra vez
    }
    decir('Guardado');
  } catch (e) {
    if (e?.code && !/^(?:unavailable|resource_exhausted)$/.test(e.code)) soloAqui(); // no hay permiso, o ya no hay dónde
    else { decir('No se pudo guardar. Lo intento otra vez en un momento.'); otraVez = setTimeout(guardar, 5000); }
  }
  ocupado = false;
  memoria.guardar('sin-guardar', [...sinGuardar]);
}
function soloAqui() { almacen = null; esperando = false; decir(AQUI); }

function recibir(lista, completo) {
  const guardados = new Map(lista);
  for (const id of new Set([...cambios.keys(), ...guardados.keys()])) {
    // Lo que se cambió aquí y aún no se ha guardado vale más que lo guardado; lo que se está escribiendo no se toca
    if (sinGuardar.has(id) || abierta?.id === id) continue;
    const nuevo = guardados.get(id), viejo = cambios.get(id);
    if (nuevo ? nuevo.ahora === viejo?.ahora : !completo) continue;
    if (nuevo) cambios.set(id, nuevo); else cambios.delete(id);
    mostrar(id);
  }
  memoria.guardar('cambios', [...cambios]);
  contar();
}

async function empezar() {
  Object.keys(revisar).forEach(mostrar);
  cambios.forEach((_, id) => mostrar(id));
  contar();
  const abierto = await abrirAlmacen();
  if (!abierto) { soloAqui(); return; }
  const tarda = setTimeout(() => decir(`Todavía no puedo leer lo guardado. ${AQUI} mientras tanto`), 10000);
  // Hasta que llega lo que ya estaba guardado no se guarda nada encima
  abierto.seguir((lista, completo) => {
    recibir(lista, completo);
    if (!completo || almacen) return;
    clearTimeout(tarda);
    if (esperando) { esperando = false; almacen = abierto; if (/^Todavía/.test(mensaje.textContent)) decir(''); guardar(); }
  }, () => { clearTimeout(tarda); soloAqui(); });
}

// --- La tarjeta para cambiar un texto ------------------------------------------------------------
let abierta = null;

function cerrar() {
  if (!abierta) return;
  clearTimeout(abierta.reloj);
  escribirTarjeta();
  abierta.tarjeta.remove();
  abierta = null;
}
function escribirTarjeta() {
  const { id, campo, nota, sobre } = abierta, clave = `nota.${id}`, dice = nota.value.trim();
  if (campo.isContentEditable) escribir(id, campo);
  if (dice !== (cambios.get(clave)?.ahora ?? '')) cambiar(clave, dice || null, sobre);
}
const escribir = (id, campo) => { const ahora = ordenar(leer(campo)), habia = cambios.get(id)?.ahora ?? igual(textos[id]); if (ahora !== habia) cambiar(id, ahora); };

function abrir(t, id = camino(t)) {
  cerrar();
  const esTexto = id in textos, crudo = textos[id] ?? '', cambio = cambios.get(id), titulo = t.closest('h1, h2');
  const cita = id.startsWith('citas.'), quitado = cambio?.ahora === '', fijo = !esTexto || cita || quitado || /\{\{(?!raiz)/.test(crudo), varios = lugares(id).some((x) => x.parentElement.matches('[data-mas]'));
  const campo = crear('div', { className: 'ed-campo', hidden: !esTexto, role: 'textbox', ariaLabel: 'Texto', ariaMultiLine: String(varios) });
  (cambio?.ahora || crudo).split('\n').forEach((s, i) => { const e = document.createElement('div'); pintar(s, e); campo.append(...(i ? ['\n'] : []), ...e.childNodes); });

  // Qué se puede quitar: el texto, su bloque, el dibujo y la parte de la página
  const quitar = [], bloque = bloqueDe(id), pieza = bloque && piezaDe(t, bloque), figura = t.closest('main figure:not(.cita)'), parte = t.closest('main section, #fuentes');
  const entre = (s) => s && ` «${s.length > 42 ? `${s.slice(0, 40)}…` : s}»`, nombre = (e, que) => entre(e.querySelector(que)?.textContent.replace(/\s+/g, ' ').trim() ?? '');
  if (esTexto && !titulo) quitar.push([cita ? 'Esta cita' : 'Solo este texto', id]);
  if (pieza) quitar.push([`Todo${nombre(pieza, 'h3, h4, dt, b, a')}`, bloque]);
  if (figura) quitar.push([`El dibujo${nombre(figura, NOMBRE_FIGURA)}`, `${pagina}.${nombreFigura(figura)}`]);
  if (parte) quitar.push([`Toda la sección${nombre(parte, 'h2')}`, `${pagina}.${nombreParte(parte)}`]);
  const quitados = quitar.filter(([, k]) => cambios.get(k)?.ahora === '');

  const opciones = crear('div', { className: 'ed-opciones', hidden: true }, ...quitar.map(([texto, k]) => boton(texto, () => { abierta.campo.contentEditable = 'false'; cerrar(); cambiar(k, '', texto); })));
  const aviso = crear('p', { className: 'ed-aviso' }, ...(!cambio && id in revisar ? [crear('b', { textContent: revisar[id] }), ' '] : []), !esTexto ? 'Esto no se cambia escribiendo encima. Di aquí qué quieres y Claude lo hace.' : quitado ? 'Este texto está quitado.' : cita ? 'Es una cita: se puede quitar, pero no cambiar.' : fijo ? 'Este texto lleva un número que se calcula solo. Deja una nota de cómo lo quieres.' : varios ? 'Cada renglón es un párrafo. Para un enlace, escribe [palabras](https://dirección).' : '');
  const sobre = (esTexto ? entre(palabras(crudo)) : figura ? `el dibujo${nombre(figura, NOMBRE_FIGURA)}` : parte ? `la sección${nombre(parte, 'h2')}` : 'toda la página').trim();
  const nota = crear('textarea', { className: 'ed-nota', rows: 2, value: cambios.get(`nota.${id}`)?.ahora ?? '', placeholder: 'Mueve esto al principio, añade aquí que…, cambia el dibujo…', ariaLabel: 'Nota para Claude' });
  nota.hidden = esTexto && !nota.value;
  const botones = crear('div', { className: 'ed-botones' },
    boton('Listo', cerrar, 'ed-principal'),
    ...(varios && !fijo ? [boton('Añadir párrafo', () => { campo.append('\n\n'); campo.focus(); getSelection().selectAllChildren(campo); getSelection().collapseToEnd(); })] : []),
    ...(nota.hidden ? [boton('Nota para Claude', (e) => { e.target.remove(); nota.hidden = false; nota.focus(); tarjeta.scrollIntoView({ block: 'nearest' }); })] : []),
    ...(quitar.length ? [boton('Quitar…', () => { opciones.hidden = !opciones.hidden; if (!opciones.hidden) opciones.scrollIntoView({ block: 'nearest' }); })] : []),
    ...(cambio && !quitado ? [boton('Dejar como estaba', () => { campo.contentEditable = 'false'; cerrar(); cambiar(id, null); })] : []),
    ...quitados.map(([texto, k]) => boton(quitados.length > 1 ? `Devolver: ${texto}` : 'Devolver', () => { campo.contentEditable = 'false'; cerrar(); cambiar(k, null); })));
  const tarjeta = crear('div', { className: 'ed-tarjeta', role: 'dialog', ariaLabel: esTexto ? 'Cambiar este texto' : 'Nota para Claude' }, campo, aviso, nota, botones, opciones);
  document.body.append(tarjeta);
  abierta = { id, t, campo, nota, sobre, tarjeta };
  colocar();

  const guardarSolo = () => { clearTimeout(abierta.reloj); abierta.reloj = setTimeout(escribirTarjeta, 900); };
  nota.addEventListener('input', guardarSolo);
  nota.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); cerrar(); } });

  if (!fijo) {
    try { campo.contentEditable = 'plaintext-only'; } catch { campo.contentEditable = 'true'; }
    campo.addEventListener('paste', (e) => { e.preventDefault(); const s = e.clipboardData.getData('text/plain').trim(); document.execCommand('insertText', false, varios ? s : s.replace(/\s+/g, ' ')); });
    campo.addEventListener('keydown', (e) => { if (e.key === 'Escape' || (e.key === 'Enter' && !varios)) { e.preventDefault(); cerrar(); } });
    campo.addEventListener('input', guardarSolo);
  }
  if (!fijo || !esTexto) (esTexto ? campo : nota).focus({ preventScroll: true });
  tarjeta.scrollIntoView({ block: 'nearest' });
}

// La tarjeta tapa el texto que se está cambiando
function colocar() {
  if (!abierta) return;
  if (!abierta.t.isConnected) [abierta.t] = [...lugares(abierta.id), ...elementos(abierta.id)];
  const r = cajaDe(abierta.t).getBoundingClientRect(), total = document.documentElement.clientWidth, ancho = Math.min(Math.max(r.width + 30, 340), 700, total - 12);
  Object.assign(abierta.tarjeta.style, { width: `${ancho}px`, left: `${Math.max(6, Math.min(r.left - 15, total - ancho - 6)) + scrollX}px`, top: `${r.top + scrollY - 11}px` });
}
addEventListener('resize', colocar);
addEventListener('pagehide', cerrar);

// --- La barra y la lista de cambios ----------------------------------------------------------------
const mensaje = crear('span', { className: 'ed-mensaje', role: 'status' });
const modo = boton('', () => editar(!editando), 'ed-principal'), cuantos = boton('', () => verCambios());
const decir = (s) => { mensaje.textContent = s; };
const contar = () => { cuantos.textContent = cambios.size === 1 ? '1 cambio' : `${cambios.size} cambios`; cuantos.hidden = !cambios.size; };
document.body.append(crear('div', { className: 'ed-barra' }, modo, cuantos, mensaje));

let editando = false, plegados = [];
function editar(si) {
  cerrar();
  editando = si;
  memoria.guardar('editando', si);
  document.documentElement.classList.toggle('ed-editando', si);
  modo.textContent = si ? 'Ver cómo queda' : 'Editar los textos';
  decir(!si ? '' : todos('main .ed-revisar').length ? 'Toca un texto para cambiarlo. Con puntos, lo que conviene mirar primero' : 'Toca un texto para cambiarlo');
  // Para editar se ve todo, también lo plegado
  if (si) plegados = todos('main details:not([open])');
  plegados.forEach((d) => { d.open = si; });
}

// El texto que se toca. También vale tocar entre dos renglones suyos, o al lado de las palabras si en ese renglón no hay otro texto
const tocado = ({ target, clientX: x, clientY: y }) => {
  if (!editando || target.closest('.ed-barra, .ed-tarjeta, .ed-dialogo')) return null;
  const cerca = todos('x-t', target), solo = cerca.length === 1 && /^(?:P|LI|H[1-4]|D[TD]|B|SUMMARY|FIGCAPTION|BLOCKQUOTE)$/.test(target.nodeName);
  const encima = (n) => { const r = n.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; };
  const t = target.closest('x-t') ?? (solo ? cerca[0] : cerca.find(encima));
  return !t || t.closest('.cabecera, .menu, .mapa-sitio') ? null : t;
};

// Claude abre los enlaces antes de que la página se entere del toque: al tocar uno para editarlo, se queda un momento sin destino
let quieto = null;
const soltar = () => { quieto?.[0].setAttribute('href', quieto[1]); quieto = null; };
document.addEventListener('pointerdown', (e) => {
  soltar();
  const a = tocado(e) && e.target.closest('a[href]');
  if (a) { quieto = [a, a.getAttribute('href')]; a.removeAttribute('href'); }
}, true);
document.addEventListener('pointercancel', soltar, true);

document.addEventListener('click', (e) => {
  soltar();
  if (!editando || e.target.closest('.ed-barra, .ed-tarjeta, .ed-dialogo')) return;
  const t = tocado(e);
  if (t) { e.preventDefault(); e.stopPropagation(); abrir(t); return; }
  cerrar();
  // Las tres carreras se ven seguidas: la pestaña baja hasta la suya
  const carrera = e.target.closest('.carreras__cual a');
  if (carrera) document.getElementById(carrera.hash.slice(1))?.scrollIntoView();
  // Un dibujo, una fecha o un número no son textos de un archivo: se deja una nota sobre el dibujo o la parte de la página
  const otro = e.target.closest('main') && !e.target.closest('a, button, input, summary, label') && e.target.closest('svg, canvas, p, li, dt, td, th');
  if (!otro) return;
  e.preventDefault();
  e.stopPropagation();
  const figura = otro.closest('main figure:not(.cita)'), parte = otro.closest('main section, #fuentes');
  abrir(otro, figura ? `${pagina}.${nombreFigura(figura)}` : parte ? `${pagina}.${nombreParte(parte)}` : pagina);
}, true);

function irAlCambio(id) {
  if (!editando) editar(true);
  const [e] = elementos(id), sobre = id.slice(5);
  e?.scrollIntoView({ block: 'center' });
  if (e && id.startsWith('nota.')) abrir(lugares(sobre)[0] ?? e, sobre);
}

// Lo que cambió, con unas palabras alrededor
const palabras = (crudo) => analizar(crudo.replace(/\n/g, ' ¶ ')).textContent.replace(new RegExp(FUENTES, 'g'), '');
function diferencia({ antes, ahora }) {
  const a = palabras(antes).split(' '), b = palabras(ahora).split(' ');
  let i = 0, j = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
  while (j < a.length - i && j < b.length - i && a.at(-1 - j) === b.at(-1 - j)) j += 1;
  const corto = (s, n = 26) => (s.length > n ? `${s.slice(0, n - 6).join(' ')} … ${s.slice(-5).join(' ')}` : s.join(' '));
  return crear('p', {}, `${i > 4 ? '… ' : ''}${a.slice(Math.max(0, i - 4), i).join(' ')} `, crear('del', { textContent: corto(a.slice(i, a.length - j)) }), ' ', crear('ins', { textContent: corto(b.slice(i, b.length - j)) }), ` ${a.slice(a.length - j, a.length - j + 4).join(' ')}${j > 4 ? ' …' : ''}`);
}

function verCambios() {
  cerrar();
  const dialogo = crear('dialog', { className: 'ed-dialogo' }), lista = crear('ul');
  const irA = Object.fromEntries(paginas.map(([r], i) => [r, todos('.menu a')[i]]));
  for (const [id, c] of cambios) {
    const aqui = c.ruta === ruta;
    const fila = crear('li', {}, crear('p', { className: 'ed-donde', textContent: paginas.find(([r]) => r === c.ruta)?.[1] ?? '' }), id.startsWith('nota.') ? crear('p', {}, crear('b', { textContent: 'Nota: ' }), `${c.ahora} (sobre ${c.que})`) : c.antes ? diferencia(c) : crear('p', { textContent: `Quitar: ${c.que}` }),
      crear('div', { className: 'ed-botones' }, boton('Ver', () => { dialogo.close(); if (aqui) irAlCambio(id); else { memoria.guardar('ir', id); irA[c.ruta].click(); } }), boton('Deshacer', () => { cambiar(id, null); fila.remove(); if (!cambios.size) dialogo.close(); })));
    lista.append(fila);
  }
  const copiar = boton('Copiar los cambios', async () => {
    const texto = JSON.stringify([...cambios].map(([id, c]) => ({ id, ...c })), null, 1);
    try { await navigator.clipboard.writeText(texto); copiar.textContent = 'Copiados'; } catch { copiar.replaceWith(crear('textarea', { value: texto, rows: 6, readOnly: true })); }
  });
  const aplicar = boton('Pasarlos a los archivos', async () => {
    aplicar.disabled = true;
    nota.textContent = 'Armando la página…';
    try { nota.textContent = await almacen.aplicar(); memoria.guardar('cambios', []); aplicar.replaceWith(boton('Ver la página nueva', () => location.reload(), 'ed-principal')); } catch (e) { nota.textContent = e.message; aplicar.disabled = false; }
  }, 'ed-principal');
  const nota = crear('p', { className: 'ed-aviso', textContent: almacen?.aplicar ? 'Se escriben en src/contenido y la página se vuelve a armar.' : almacen ? 'Ya están guardados. Dile a Claude que los pase al sitio.' : 'Cópialos y pégalos en el chat para que Claude los pase al sitio.' });
  dialogo.append(crear('h2', { textContent: 'Tus cambios' }), lista, nota, crear('div', { className: 'ed-botones' }, ...(almacen?.aplicar ? [aplicar] : almacen ? [] : [copiar]), boton('Cerrar', () => dialogo.close())));
  dialogo.addEventListener('close', () => dialogo.remove());
  document.body.append(dialogo);
  dialogo.showModal();
}

editar(memoria.leer('editando') === true);
empezar();
if (memoria.leer('ir')) { irAlCambio(memoria.leer('ir')); memoria.guardar('ir', null); }
