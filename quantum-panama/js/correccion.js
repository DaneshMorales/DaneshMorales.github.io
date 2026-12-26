// Corrección de errores en una red de puntos con la forma de Panamá.
//
// Cada línea entre dos puntos vecinos es un qubit; cada punto, una comprobación de paridad.
// Un punto se enciende cuando toca un número impar de qubits con error. Con los puntos encendidos
// se buscan las parejas que suman la menor distancia (emparejamiento perfecto de peso mínimo) y se
// corrige por el camino más corto. El error y la corrección forman lazos cerrados, que no dañan nada.

import { lienzo, suave } from './lienzo.js?v=9c77bc0869';

// --- La red ---------------------------------------------------------------------------
// Vecinos en diagonal de cada punto. `paso` es la separación horizontal entre columnas.
export function vecindad(nodos, paso) {
  const clave = (x, y) => `${Math.floor(x / paso)},${Math.floor(y / paso)}`;
  const indice = new Map(nodos.map(([x, y], i) => [clave(x, y), i]));
  return nodos.map(([x, y]) => [[1, 1], [1, -1], [-1, 1], [-1, -1]]
    .map(([a, b]) => indice.get(clave(x + a * paso, y + b * paso)))
    .filter((i) => i !== undefined));
}

// Distancia en pasos desde un punto a todos los demás.
export function distancias(vecinos, origen) {
  const d = new Int32Array(vecinos.length).fill(-1);
  d[origen] = 0;
  for (let cola = [origen], k = 0; k < cola.length; k++) {
    for (const v of vecinos[cola[k]]) if (d[v] < 0) { d[v] = d[cola[k]] + 1; cola.push(v); }
  }
  return d;
}

// Un camino más corto de a hasta b. Si hay varios, uno al azar.
export function camino(vecinos, a, b, azar = Math.random) {
  const d = distancias(vecinos, b);
  if (d[a] < 0) return null;
  const ruta = [a];
  while (ruta.at(-1) !== b) {
    const cerca = vecinos[ruta.at(-1)].filter((v) => d[v] === d[ruta.at(-1)] - 1);
    ruta.push(cerca[Math.floor(azar() * cerca.length)]);
  }
  return ruta;
}

const arista = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);

// Puntos que tocan un número impar de errores.
export function sindrome(cadenas) {
  const grado = new Map();
  const errores = new Set();
  for (const c of cadenas) for (let i = 1; i < c.length; i++) {
    const e = arista(c[i - 1], c[i]);
    if (!errores.delete(e)) errores.add(e);
  }
  for (const e of errores) for (const n of e.split('-')) grado.set(+n, (grado.get(+n) ?? 0) + 1);
  return [...grado].filter(([, g]) => g % 2).map(([n]) => n);
}

// Emparejamiento perfecto de peso mínimo, exacto: prueba todas las parejas del primer punto libre.
export function emparejar(vecinos, puntos) {
  const d = puntos.map((p) => distancias(vecinos, p));
  const memoria = new Map();
  const mejor = (libres) => {
    if (!libres) return { peso: 0, pares: [] };
    if (memoria.has(libres)) return memoria.get(libres);
    const i = 31 - Math.clz32(libres);
    let r = { peso: Infinity, pares: [] };
    for (let j = 0; j < i; j++) {
      if (!(libres & (1 << j)) || d[i][puntos[j]] < 0) continue;
      const resto = mejor(libres & ~(1 << i) & ~(1 << j));
      const peso = resto.peso + d[i][puntos[j]];
      if (peso < r.peso) r = { peso, pares: [...resto.pares, [puntos[i], puntos[j]]] };
    }
    memoria.set(libres, r);
    return r;
  };
  return mejor((1 << puntos.length) - 1).pares;
}

// Cadena de errores: un paseo corto que tiende a seguir derecho y no repite puntos.
export function cadena(nodos, vecinos, inicio, largo, azar = Math.random) {
  const c = [inicio];
  while (c.length <= largo) {
    const u = c.at(-1), p = c.at(-2);
    const libres = vecinos[u].filter((v) => !c.includes(v));
    if (!libres.length) break;
    const recto = p === undefined ? undefined : libres.find((v) =>
      nodos[v][0] - nodos[u][0] === nodos[u][0] - nodos[p][0] && nodos[v][1] - nodos[u][1] === nodos[u][1] - nodos[p][1]);
    c.push(recto !== undefined && azar() < 0.55 ? recto : libres[Math.floor(azar() * libres.length)]);
  }
  return c;
}

// Lazos cerrados que quedan al juntar errores y correcciones (lo que coincide se cancela).
export function lazos(caminos) {
  const quedan = new Map();
  const cruzar = (a, b) => {
    const s = quedan.get(a) ?? quedan.set(a, new Set()).get(a), t = quedan.get(b) ?? quedan.set(b, new Set()).get(b);
    if (!s.delete(b)) { s.add(b); t.add(a); } else t.delete(a);
  };
  for (const c of caminos) for (let i = 1; i < c.length; i++) cruzar(c[i - 1], c[i]);
  const salida = [];
  for (const [n, s] of quedan) {
    while (s.size) {
      const lazo = [n];
      do {
        const u = lazo.at(-1), v = quedan.get(u).values().next().value;
        quedan.get(u).delete(v);
        quedan.get(v).delete(u);
        lazo.push(v);
      } while (lazo.at(-1) !== n);
      salida.push(lazo);
    }
  }
  return salida;
}

// --- La animación ------------------------------------------------------------------------
const AZUL = '#1547b0', HONDO = '#0d3183', ROJO = '#d0202c';
const POR_TRAMO = 0.13;   // segundos que tarda en dibujarse cada línea
const ESPERA = 1.7;       // con los puntos encendidos, antes de corregir

function iniciar(figura) {
  const marco = figura.querySelector('.marco');
  const pasos = [...figura.querySelectorAll('[data-paso]')];
  const capas = [...marco.querySelectorAll('[data-malla]')].map((g) => {
    const paso = +g.dataset.malla;
    const nodos = [...g.querySelector('.m-puntos').getAttribute('d').matchAll(/M([\d.]+) ([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
    const vecinos = vecindad(nodos, paso);
    // Solo la parte más grande: en una isla de dos puntos no cabe una cadena.
    const centro = nodos.reduce((m, [x, y], i) => (Math.hypot(x - 430, y - 220) < Math.hypot(nodos[m][0] - 430, nodos[m][1] - 220) ? i : m), 0);
    const d = distancias(vecinos, centro);
    return { g, paso, nodos, vecinos, unidos: nodos.map((_, i) => i).filter((i) => d[i] >= 0) };
  });
  let capa = capas[0], episodios = [], reposo = 0.6, automatico = true;

  // Un episodio reúne cadenas que aparecen, se detectan y se corrigen juntas.
  const episodio = (cadenas, propio) => {
    const { vecinos } = capa;
    const encendidos = sindrome(cadenas);
    const correcciones = emparejar(vecinos, encendidos).map(([a, b]) => camino(vecinos, a, b));
    const inicios = cadenas.map((_, i) => (propio ? 0 : i * 0.28));
    const finErrores = Math.max(...cadenas.map((c, i) => inicios[i] + (c.length - 1) * POR_TRAMO));
    const inicioCorreccion = finErrores + ESPERA;
    const finCorreccion = inicioCorreccion + 0.25 + Math.max(0, ...correcciones.map((c) => (c.length - 1) * POR_TRAMO));
    return {
      t: 0, propio, cadenas, inicios, encendidos, correcciones, lazos: lazos([...cadenas, ...correcciones]),
      finErrores, inicioCorreccion, finCorreccion, fin: finCorreccion + 1.5,
    };
  };
  const ronda = () => {
    const { nodos, vecinos, unidos, paso } = capa;
    const cuantas = paso > 14 ? 3 : 5, cadenas = [];
    // Cadenas separadas entre sí, para que se distingan.
    for (let intento = 0; cadenas.length < cuantas && intento < 60; intento++) {
      const i = unidos[Math.floor(Math.random() * unidos.length)];
      if (cadenas.some((c) => c.some((n) => Math.hypot(nodos[n][0] - nodos[i][0], nodos[n][1] - nodos[i][1]) < 10 * paso))) continue;
      const c = cadena(nodos, vecinos, i, (paso > 14 ? 3 : 4) + Math.floor(Math.random() * 4));
      if (c.length > 3 && sindrome([c]).length === 2) cadenas.push(c);
    }
    return episodio(cadenas, false);
  };

  const trazar = (ctx, ruta, tramos, desdeElFinal = false) => {
    const { nodos } = capa;
    const r = desdeElFinal ? [...ruta].reverse() : ruta;
    const n = Math.min(tramos, r.length - 1);
    if (n <= 0) return;
    ctx.beginPath();
    ctx.moveTo(...nodos[r[0]]);
    for (let i = 1; i <= Math.floor(n); i++) ctx.lineTo(...nodos[r[i]]);
    const k = Math.floor(n), w = n - k;
    if (w > 0) ctx.lineTo(nodos[r[k]][0] + (nodos[r[k + 1]][0] - nodos[r[k]][0]) * w, nodos[r[k]][1] + (nodos[r[k + 1]][1] - nodos[r[k]][1]) * w);
    ctx.stroke();
  };

  const dibujarEpisodio = (ctx, e) => {
    const { nodos, paso } = capa;
    const g = paso * 0.52;
    const salida = 1 - suave((e.t - e.finCorreccion - 0.55) / 0.8);
    ctx.lineCap = ctx.lineJoin = 'round';
    // Lazos cerrados
    const cierre = suave((e.t - e.finCorreccion) / 0.3) * salida;
    if (cierre > 0) {
      ctx.globalAlpha = 0.22 * cierre;
      ctx.fillStyle = AZUL;
      for (const l of e.lazos) { ctx.beginPath(); l.forEach((n, i) => ctx[i ? 'lineTo' : 'moveTo'](...nodos[n])); ctx.fill(); }
    }
    // Errores: se ven al aparecer, se esconden mientras la máquina decide y vuelven al cerrarse el lazo.
    const oculto = suave((e.t - e.finErrores - 0.45) / 0.5) * (1 - suave((e.t - e.finCorreccion + 0.1) / 0.3));
    ctx.strokeStyle = ROJO;
    ctx.lineWidth = g;
    ctx.globalAlpha = (1 - 0.86 * oculto) * salida;
    e.cadenas.forEach((c, i) => trazar(ctx, c, (e.t - e.inicios[i]) / POR_TRAMO));
    // Correcciones, desde los dos extremos
    if (e.t > e.inicioCorreccion) {
      ctx.strokeStyle = AZUL;
      ctx.lineWidth = g;
      ctx.globalAlpha = salida;
      for (const c of e.correcciones) {
        const mitad = Math.min((e.t - e.inicioCorreccion) / POR_TRAMO / 2, (c.length - 1) / 2);
        trazar(ctx, c, mitad);
        trazar(ctx, c, mitad, true);
      }
    }
    // Puntos encendidos
    const luz = suave((e.t - e.finErrores - 0.2) / 0.35) * (1 - suave((e.t - e.finCorreccion) / 0.4));
    if (luz > 0) {
      const onda = ((e.t - e.finErrores - 0.2) % 1.1) / 1.1;
      for (const n of e.encendidos) {
        const [x, y] = nodos[n];
        ctx.globalAlpha = luz;
        ctx.fillStyle = HONDO;
        ctx.beginPath(); ctx.arc(x, y, paso * 0.55, 0, 7); ctx.fill();
        if (e.t < e.inicioCorreccion) {
          ctx.globalAlpha = luz * (1 - onda) * 0.8;
          ctx.strokeStyle = HONDO;
          ctx.lineWidth = paso * 0.13;
          ctx.beginPath(); ctx.arc(x, y, paso * (0.55 + onda * 1.15), 0, 7); ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  };

  const explicar = () => {
    const e = episodios.find((x) => !x.propio) ?? episodios[0];
    const actual = !e ? -1 : e.t < e.finErrores + 0.3 ? 0 : e.t < e.inicioCorreccion ? 1 : 2;
    pasos.forEach((p, i) => p.classList.toggle('es-actual', i === actual));
    figura.classList.toggle('explicando', actual >= 0);
  };

  const control = lienzo(marco, {
    base: 1000,
    boton: figura.querySelector('[data-pausa]'),
    alMedir: () => {
      const nueva = capas.find((c) => getComputedStyle(c.g).display !== 'none') ?? capas[0];
      if (nueva !== capa) { capa = nueva; episodios = []; }
    },
    alPausar: (si) => { automatico = !si; episodios.forEach((e) => { e.fijo = si; }); },
    dibujar: (ctx, dt) => {
      episodios.forEach((e) => { if (!e.fijo) e.t += dt; });
      episodios = episodios.filter((e) => e.t < e.fin);
      if (automatico && dt && !episodios.some((e) => !e.propio)) {
        reposo -= dt;
        if (reposo <= 0) { episodios.push(ronda()); reposo = 0.5; }
      }
      // Detenida y sin nada que mostrar, se ve el ejemplo fijo que trae la figura.
      marco.classList.toggle('quieta', !automatico && !episodios.length);
      episodios.forEach((e) => dibujarEpisodio(ctx, e));
      explicar();
      return episodios.some((e) => !e.fijo);
    },
  });

  // Provocar un error con un toque en el mapa o con el botón.
  const provocar = (x, y) => {
    const { nodos, vecinos, unidos } = capa;
    const cerca = unidos.reduce((m, i) => (Math.hypot(nodos[i][0] - x, nodos[i][1] - y) < Math.hypot(nodos[m][0] - x, nodos[m][1] - y) ? i : m), unidos[0]);
    if (Math.hypot(nodos[cerca][0] - x, nodos[cerca][1] - y) > 60) return;
    if (!automatico) episodios = episodios.filter((e) => !e.fijo);
    for (let intento = 0; intento < 20; intento++) {
      const c = cadena(nodos, vecinos, cerca, 4 + Math.floor(Math.random() * 3));
      if (c.length > 2 && sindrome([c]).length === 2) { episodios.push(episodio([c], true)); break; }
    }
    control.seguir();
  };
  marco.addEventListener('click', (ev) => {
    const r = marco.getBoundingClientRect();
    provocar(((ev.clientX - r.left) / r.width) * 1000, ((ev.clientY - r.top) / r.width) * 1000);
  });
  figura.querySelectorAll('[data-con-js]').forEach((e) => { e.hidden = false; });
  const boton = figura.querySelector('[data-provocar]');
  if (boton) {
    boton.hidden = false;
    boton.addEventListener('click', () => {
      const { nodos, unidos } = capa, [x, y] = nodos[unidos[Math.floor(Math.random() * unidos.length)]];
      provocar(x, y);
    });
  }
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-animacion="correccion"]').forEach(iniciar);
