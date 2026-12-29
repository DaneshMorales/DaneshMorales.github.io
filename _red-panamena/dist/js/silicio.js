// Las dos figuras del C-TASC: un transistor y dos qubits de silicio.
// La física está en silicio-fisica.js; aquí solo se dibuja.

import { lienzo, suave } from './lienzo.js?v=fd926616c3';
import { tabla, aperturaDe, profundidad, RADIO } from './silicio-fisica.js?v=fd926616c3';

const BLANCO = '#ffffff', ROJO = '#ff8f86';
const azar = (a, b) => a + Math.random() * (b - a);

// --- Transistor --------------------------------------------------------------------------
// Los electrones esperan a la izquierda. Con la compuerta encendida, algunos entran al canal, una
// capa fina bajo el óxido, y salen por la derecha; el circuito los devuelve al principio.
function transistor(figura, boton) {
  const marco = figura.querySelector('.marco');
  const VEL = 105, ENTRADA = 112, SALIDA = 368;
  const suelto = (x) => ({ x, y: azar(96, 128), vx: azar(-9, 9), vy: azar(-7, 7), cruza: false, canal: azar(94, 104), hondo: azar(96, 128), v: VEL * azar(0.88, 1.12) });
  const electrones = Array.from({ length: 52 }, (_, i) => {
    const e = suelto(i < 14 ? azar(5, 108) : azar(ENTRADA, 480));
    if (i >= 14) { e.cruza = true; e.y = e.x < SALIDA ? e.canal : e.hondo; }
    return e;
  });
  let t = 0, encendida = 1;

  return lienzo(marco, {
    base: 480,
    boton,
    dibujar: (ctx, dt) => {
      t = (t + dt) % 7;
      const quiere = t < 4.2 ? 1 : 0;
      encendida += (quiere - encendida) * Math.min(1, dt * 9);
      for (const e of electrones) {
        if (!e.cruza && encendida > 0.6 && Math.random() < 0.95 * dt) e.cruza = true;
        if (e.cruza) {
          e.x += e.v * dt;
          const meta = e.x < SALIDA ? e.canal : e.hondo;
          e.y += (meta - e.y) * Math.min(1, dt * (e.x < ENTRADA ? 5 : 3.5));
          if (e.x > 487) Object.assign(e, suelto(-7), { vx: azar(14, 30) });
        } else {
          // Paseo al azar dentro del contacto
          e.vx += azar(-60, 60) * dt; e.vy += azar(-60, 60) * dt;
          e.x += e.vx * dt; e.y += e.vy * dt;
          if (e.x > 108) { e.x = 108; e.vx = -Math.abs(e.vx); }
          if (e.x < 5 && e.vx < 0) e.vx = -e.vx;
          if (e.y < 95) { e.y = 95; e.vy = Math.abs(e.vy); }
          if (e.y > 129) { e.y = 129; e.vy = -Math.abs(e.vy); }
          e.vx = Math.max(-26, Math.min(26, e.vx)); e.vy = Math.max(-14, Math.min(14, e.vy));
        }
      }
      if (encendida > 0.01) {
        ctx.globalAlpha = encendida;
        ctx.fillStyle = BLANCO;
        ctx.beginPath(); ctx.roundRect(150, 30, 180, 50, 3); ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = BLANCO;
      ctx.beginPath();
      for (const e of electrones) { ctx.moveTo(e.x + 4, e.y); ctx.arc(e.x, e.y, 4, 0, 7); }
      ctx.fill();
      return false;
    },
  });
}

// --- Dos qubits ----------------------------------------------------------------------------
// Cada electrón se dibuja con puntos que aparecen y desaparecen: son posiciones sorteadas con la
// probabilidad que da la función de onda. Un punto es rojo con probabilidad P, la de encontrar al
// electrón en el otro estado, P = sen²(πθ/2), donde θ cuenta los intercambios completos.
const NS_POR_SEGUNDO = 10;

function qubits(figura, boton) {
  const marco = figura.querySelector('.marco');
  const mando = figura.querySelector('.mando'), entrada = mando.querySelector('input'), aviso = mando.querySelector('output');
  const T = tabla();
  const ritmo = (s) => NS_POR_SEGUNDO / T.intercambio(aperturaDe(s)); // intercambios por segundo de pantalla
  const punto = (lado) => ({ lado, u: Math.random(), v: profundidad(Math.random), umbral: Math.random(), edad: 0, vida: azar(0.7, 1.7) });
  const puntos = [...Array.from({ length: 260 }, () => punto(-1)), ...Array.from({ length: 260 }, () => punto(1))];
  puntos.forEach((p) => { p.edad = Math.random() * p.vida; });

  let s = 0, teta = 0, propio = false, movido = false, estado = '';

  // Guion mientras nadie mueve el control: un intercambio completo, medio intercambio y otra vez.
  const RAMPA = 0.9, NIVEL = 0.86;
  let girado = 0; // lo que avanza θ en cada rampa
  for (let k = 0; k < 200; k++) girado += ritmo(NIVEL * suave((k + 0.5) / 200)) * (RAMPA / 200);
  const guion = [{ gira: 1, reposo: 1.5 }, { gira: 0.5, reposo: 3.2 }, { gira: 0.5, reposo: 1.5 }];
  let acto = 0, reloj = 0, fase = 'reposo', meta = 0, espera = 1.4;
  const actuar = (dt) => {
    reloj += dt;
    if (fase === 'reposo') { s = 0; if (reloj > espera) { fase = 'abrir'; reloj = 0; meta += guion[acto].gira; } }
    else if (fase === 'abrir') { s = NIVEL * suave(reloj / RAMPA); if (reloj >= RAMPA) { fase = 'sostener'; reloj = 0; } }
    else if (fase === 'sostener') { s = NIVEL; if (teta + girado >= meta) { fase = 'cerrar'; reloj = 0; } }
    else { s = NIVEL * (1 - suave(reloj / RAMPA)); if (reloj >= RAMPA) { teta = meta; fase = 'reposo'; reloj = 0; espera = guion[acto].reposo; acto = (acto + 1) % guion.length; } }
  };

  const explicar = (P) => {
    const nuevo = ritmo(s) > 0.06 ? 'cambia' : P > 0.2 && P < 0.8 ? 'enlazados' : 'guarda';
    if (nuevo !== estado) {
      estado = nuevo;
      aviso.textContent = aviso.dataset[nuevo];
      if (propio) entrada.setAttribute('aria-valuetext', aviso.textContent);
    }
  };

  const control = lienzo(marco, {
    base: 480,
    boton,
    alPausar: () => { movido = false; },
    dibujar: (ctx, dt) => {
      if (!propio) { actuar(dt); entrada.value = Math.round(s * 100); }
      teta += ritmo(s) * dt;
      const P = Math.sin((Math.PI * teta) / 2) ** 2, a = aperturaDe(s);
      explicar(P);
      // La compuerta del centro se ilumina al abrirse.
      ctx.globalAlpha = s;
      ctx.fillStyle = BLANCO;
      ctx.beginPath(); ctx.roundRect(204, 30, 72, 50, 3); ctx.fill();
      // Se agrupan por color y transparencia para dibujar pocas veces.
      const grupos = new Map();
      for (const p of puntos) {
        p.edad += dt;
        if (p.edad > p.vida) Object.assign(p, punto(p.lado));
        const k = Math.max(1, Math.ceil(4 * Math.min(1, 1.5 * Math.sin((Math.PI * p.edad) / p.vida))));
        const rojo = p.lado > 0 ? p.umbral >= P : p.umbral < P;
        const clave = (rojo ? 10 : 0) + k;
        const x = 240 + p.lado * 2.4 * T.posicion(p.u, a), y = 88 + p.v;
        (grupos.get(clave) ?? grupos.set(clave, []).get(clave)).push(x, y);
      }
      for (const [clave, xy] of grupos) {
        ctx.globalAlpha = (clave % 10) / 4;
        ctx.fillStyle = clave > 10 ? ROJO : BLANCO;
        ctx.beginPath();
        for (let i = 0; i < xy.length; i += 2) { ctx.moveTo(xy[i] + RADIO, xy[i + 1]); ctx.arc(xy[i], xy[i + 1], RADIO, 0, 7); }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return movido && ritmo(s) > 0.02; // en pausa, sigue solo si se acaba de mover el control
    },
  });

  const tomar = () => { if (!propio) { propio = true; aviso.setAttribute('aria-live', 'polite'); } };
  entrada.addEventListener('pointerdown', tomar);
  entrada.addEventListener('keydown', tomar);
  entrada.addEventListener('input', () => { tomar(); movido = true; s = entrada.value / 100; control.seguir(); });
  mando.hidden = false;
  return control;
}

document.querySelectorAll('[data-animacion="silicio"]').forEach((figura) => {
  const boton = figura.querySelector('[data-pausa]');
  transistor(figura.querySelector('[data-parte="transistor"]'), boton);
  qubits(figura.querySelector('[data-parte="qubits"]'), boton);
});
