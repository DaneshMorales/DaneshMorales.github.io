// Portada: la propuesta, escrita para profesores y autoridades (trato de usted).

import { propuesta as t } from '../../contenido/propuesta.mjs';
import { fuentes } from '../../contenido/fuentes.mjs';
import { integrantes } from '../../contenido/integrantes.mjs';
import { crearCitas, barras, suma, botonPausa, botonProvocar } from '../componentes.mjs';
import { mapaPuntos, transistor, dosQubits, mapaRed } from '../graficos.mjs';
import { conRaiz, esc, enlace, unir } from '../utilidades.mjs';

export const ruta = '';

const PDF = 'materiales/propuesta-red-panamena.pdf';

// Ciudades y líneas del mapa de las metas. `etapa`: 1 = 2027, 2 = 2030, 3 = 2036.
const red = {
  ciudades: {
    panama: { nombre: 'Panamá', en: [8.98, -79.53], etapa: 1, dx: 4, dy: 36, ancla: 'start' },
    colon: { nombre: 'Colón', en: [9.355, -79.90], etapa: 2, dx: -16, dy: -14, ancla: 'end' },
    penonome: { nombre: 'Penonomé', en: [8.515, -80.36], etapa: 2, dx: 18, dy: 19 },
    chitre: { nombre: 'Chitré', en: [7.965, -80.43], etapa: 2, dx: 18, dy: 16 },
    santiago: { nombre: 'Santiago', en: [8.10, -80.98], etapa: 2, dx: 0, dy: 34, ancla: 'middle' },
    david: { nombre: 'David', en: [8.43, -82.43], etapa: 2, dx: 0, dy: 34, ancla: 'middle' },
  },
  lineas: [
    ['panama', 'colon', 2, 0.12], ['panama', 'penonome', 2, 0.16], ['penonome', 'chitre', 2, 0.14],
    ['penonome', 'santiago', 2, 0.18], ['santiago', 'david', 2, 0.16], ['panama', 'david', 2, -0.11], ['chitre', 'santiago', 2, 0.16],
  ],
  afuera: [['panama', 1010, -34, 0.16], ['panama', 660, -66, 0.12], ['panama', 760, 430, -0.2], ['david', -14, 20, -0.14]],
};

const persona = (i) => `<li>
<h3>${esc(i.nombre)}</h3>
<p>${i.area}</p>
<p class="nota">${i.lugar}</p>
${unir([i.correo && `<a href="mailto:${esc(i.correo)}">${esc(i.correo)}</a>`, i.web && enlace(i.web, 'Página personal')].map((k) => k && `<p class="nota">${k}</p>`), '\n')}
</li>`;

export function render(ctx) {
  const citas = crearCitas(fuentes);
  const x = (html) => citas.aplicar(conRaiz(html, ctx));
  const p = (lista) => [].concat(lista).map((s) => `<p>${x(s)}</p>`).join('\n  ');
  const { correccion: c, silicio: s, metas: m } = t, g = t.talento.grafico, q = s.qubits;
  const mayor = Math.max(...g.grupos.flatMap((k) => k.series.map(suma)));

  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${x(t.entrada)}</p>
  <ul class="accesos">
    <li><a href="#contacto">${t.enlaces.contacto}</a></li>
    <li><a href="${ctx.raiz}temas/">${t.enlaces.temas}</a></li>
    <li><a href="${ctx.raiz}estudiantes/#por-que">${t.enlaces.porque}</a></li>${ctx.materiales.has(PDF) ? `
    <li><a href="${ctx.raiz}${PDF}">${t.enlaces.propuesta}</a></li>` : ''}
  </ul>
</div>

<figure class="heroe" data-animacion="correccion">
  <div class="marco">${mapaPuntos({ id: 'mapa', titulo: c.titulo, descripcion: c.descripcion })}</div>
  <figcaption>
    <p class="figura-titulo">${c.titulo}</p>
    <ol class="tiempos">
${c.pasos.map((k) => `<li data-paso>${x(k)}</li>`).join('\n')}
    </ol>
    <p class="mando"><span data-con-js hidden>${c.invitacion}</span> ${botonProvocar(c.provocar)} ${botonPausa()}</p>
  </figcaption>
</figure>
</div>

<section class="banda" aria-labelledby="c-tasc">
<div class="caja">
  <h2 id="c-tasc">${s.titulo}</h2>
  <div class="pareja" data-animacion="silicio">
    <p>${x(s.chip)}</p>
    <figure data-parte="transistor">
      <p class="figura-titulo">${s.transistor.titulo}</p>
      <div class="marco">${transistor({ ...s.transistor })}</div>
      <figcaption><p>${x(s.transistor.leyenda)}</p><p class="mando">${botonPausa()}</p></figcaption>
    </figure>
    <p>${x(s.qubit)}</p>
    <figure data-parte="qubits">
      <p class="figura-titulo">${q.titulo}</p>
      <div class="marco">${dosQubits({ ...q })}</div>
      <figcaption>
        <div class="mando mando--deslizar" hidden>
          <label for="barrera">${q.control}</label>
          <span class="deslizador"><span aria-hidden="true">${q.extremos[0]}</span><input id="barrera" type="range" min="0" max="100" value="0" aria-valuetext="${esc(q.estados.guarda)}"><span aria-hidden="true">${q.extremos[1]}</span></span>
          <output for="barrera" aria-live="off"${Object.entries(q.estados).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')}>${q.estados.guarda}</output>
        </div>
        <p>${x(q.leyenda)}</p>
        <p class="nota">${x(q.nota)}</p>
      </figcaption>
    </figure>
  </div>
  <div class="seccion">
    <h3 class="titulo-margen">${s.propuesta.titulo}</h3>
    <div>
    ${p(s.propuesta.texto)}
    <ul>
${s.propuesta.lista.map((k) => `<li>${x(k)}</li>`).join('\n')}
    </ul>
    </div>
  </div>
</div>
</section>

<div class="caja">
<section class="seccion" aria-labelledby="ya-hay">
  <h2 id="ya-hay">${t.yaHay.titulo}</h2>
  <div class="pares">
${t.yaHay.lista.map((k) => `<div><h3>${k.titulo}</h3><p>${x(k.texto)}</p></div>`).join('\n')}
  </div>
</section>

<section class="seccion" aria-labelledby="talento">
  <h2 id="talento">${t.talento.titulo}</h2>
  ${p(t.talento.antes)}
  <figure class="comparacion" data-animacion="barras" data-desde="${g.desde}" data-max="${mayor}">
    <p class="comparacion__titulo">${g.titulo}, ${g.desde}–<span data-anio>${g.hasta}</span>${x(g.fuente)}</p>
    ${g.grupos.map((k) => `<div><h3>${k.nombre}</h3>${barras(k.series.map((serie, i) => ({ nombre: g.paises[i], serie, destacado: i === 0 })), { titulo: `${k.nombre}: ${g.titulo.toLowerCase()}, ${g.desde}–${g.hasta}`, max: mayor })}</div>`).join('\n    ')}
  </figure>
</section>

<section class="seccion" aria-labelledby="proponemos">
  <h2 id="proponemos">${t.proponemos.titulo}</h2>
  ${p(t.proponemos.texto)}
  <div class="pares">
${t.proponemos.lista.map((k) => `<div><h3>${k.titulo}</h3><p>${x(k.texto)}</p></div>`).join('\n')}
  </div>
  ${t.proponemos.cierre.map((k, i) => `<p${i ? '' : ' class="tras-lista"'}>${x(k)}</p>`).join('\n  ')}
</section>

<section class="seccion" aria-labelledby="integrantes">
  <h2 id="integrantes">${t.integrantes.titulo}</h2>
  ${p(t.integrantes.texto)}
  <ul class="pares personas">
${integrantes.map(persona).join('\n')}
  </ul>
</section>

<section class="metas" aria-labelledby="metas" data-animacion="red">
  <h2 id="metas">${m.titulo}</h2>
  ${p(m.texto)}
  ${mapaRed({ titulo: m.titulo, descripcion: m.descripcion, ...red })}
  <ol class="etapas">
${m.etapas.map((k) => `<li><button type="button" data-etapa-boton disabled>${k.anio}</button><h3>${k.titulo}</h3><p>${x(k.texto)}</p></li>`).join('\n')}
  </ol>
</section>

<section class="seccion" aria-labelledby="preguntas">
  <h2 id="preguntas">${t.preguntas.titulo}</h2>
  <div class="preguntas">
${t.preguntas.lista.map((d) => `<div><h3>${d.pregunta}</h3><p>${x(d.respuesta)}</p></div>`).join('\n')}
  </div>
</section>

<details class="desplegable desplegable--fuentes" id="fuentes">
<summary><h2>Fuentes</h2></summary>
<div class="desplegable__cuerpo">
<p class="nota">Consultadas el 24 y el 25 de diciembre de 2026. Si encuentra un error, escríbanos y lo corregimos.</p>
${citas.lista()}
</div>
</details>
</div>`;

  citas.usadas().forEach((k) => ctx.citadas.add(k));
  return { titulo: '', descripcion: t.descripcion, cuerpo, publico: 'universidades', guiones: ['correccion', 'silicio', 'barras', 'red'] };
}
