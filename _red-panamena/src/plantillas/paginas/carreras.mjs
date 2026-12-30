// /carreras/ — para qué sirve en computación cuántica lo que se estudia en cada carrera, y cinco maneras de
// construir una computadora cuántica (trato de tú).

import { textosCarreras as t } from '../../contenido/textos-carreras.mjs';
import { citas, definiciones } from '../../contenido/citas.mjs';
import { temas } from '../../contenido/temas.mjs';
import { contacto } from '../../contenido/contacto.mjs';
import { leerMas, botonPausa } from '../componentes.mjs';
import * as dibujos from '../graficos-carreras.mjs';
import { conRaiz, parrafos, enlace, esc } from '../utilidades.mjs';

export const ruta = 'carreras/';

const json = (x) => esc(JSON.stringify(x));
const buscar = (donde, clave, que) => { if (!donde[clave]) throw new Error(`${que} en «Por carrera»: ${clave}`); return donde[clave]; };

// Un texto ajeno, tal cual, con su fuente.
const cita = (clave) => {
  const { texto, titulo, fuente, url } = buscar(citas, clave, 'Cita desconocida');
  return `<figure class="cita"><blockquote cite="${esc(url)}"><p>«${texto}»</p></blockquote><figcaption>${enlace(url, titulo)}, ${fuente}.</figcaption></figure>`;
};
const citar = (claves = []) => claves.map(cita).join('\n');
// Enlaces para buscar qué quiere decir cada palabra.
const definir = (claves) => (claves ? `<p class="nota">${t.rotulos.definiciones}: ${claves.map((k) => { const { nombre, url } = buscar(definiciones, k, 'Definición desconocida'); return enlace(url, nombre); }).join(', ')}.</p>` : '');

// Los tres pasos de una animación. El que se está viendo se enciende.
const momentos = (pasos) => `<ol class="momentos">${pasos.map((p) => `<li data-paso>${p}</li>`).join('')}</ol>`;

// Las cuatro matrices de Pauli. Se enciende la de la posición en que está el cuadrado.
const matrices = (lista) => `<ul class="paulis">${lista.map(([nombre, m, que]) => `<li data-paso><b>${nombre}</b> <span class="matriz" role="img" aria-label="Matriz de filas ${m[0]}, ${m[1]} y ${m[2]}, ${m[3]}">${m.map((x) => `<span>${x.replace('i', '<var>i</var>')}</span>`).join('')}</span> <span class="paulis__que">${que}</span></li>`).join('')}</ul>`;

// Botones que cambian el dibujo: solo sirven con JavaScript.
const controles = {
  cuadrado: (f) => f.botones.map(([cual, texto]) => `<button class="mando__boton" type="button" data-mueve="${cual}" data-con-js hidden>${texto}</button>`).join(' '),
  potencias: (f) => `<span data-con-js hidden>${f.control}:</span> ${f.casos.map((n, i) => `<button class="mando__boton" type="button" data-caso aria-pressed="${i === 0}" data-con-js hidden>${n}</button>`).join(' ')}`,
  nevera: (f) => `<span data-con-js hidden>${f.control}:</span> ${f.filtros.map((texto) => `<button class="mando__boton" type="button" data-filtro aria-pressed="true" data-con-js hidden>${texto}</button>`).join(' ')}`,
};

const figura = (f) => `<figure class="figura-grupo figura-grupo--chica" data-animacion="${f.dibujo}">
    <p class="figura-titulo">${f.titulo}</p>
    <div class="marco">${dibujos[f.dibujo](f)}</div>
    <figcaption>
      ${f.matrices ? matrices(f.matrices) : ''}${f.pasos ? momentos(f.pasos) : ''}${f.avisos ? `<p class="aviso" data-aviso="${json(f.avisos)}" role="status">${f.avisos[0]}</p>` : ''}
      <p class="mando">${controles[f.dibujo]?.(f) ?? ''} ${botonPausa()}</p>
    </figcaption>
  </figure>`;

// Un artículo de repaso, en inglés, para quien quiera seguir.
const lectura = ([titulo, autores, arxiv]) => `${enlace(`https://arxiv.org/abs/${arxiv}`, `<cite lang="en">${titulo}</cite>`, { lang: 'en' })}, de ${autores}. En inglés.`;

// Los temas de tesis, por su slug. El título y la pregunta salen de temas.mjs.
const tema = (slug, ctx) => {
  const x = buscar(Object.fromEntries(temas.map((y) => [y.slug, y])), slug, 'Tema desconocido');
  return { ...x, enlace: `<a href="${ctx.raiz}oportunidades/#${slug}">${x.titulo}</a>` };
};
const empezar = (slugs, ctx) => `<div class="razon">
  <h3>${t.rotulos.empezar}</h3>
  <ul class="recursos">${slugs.map((s) => tema(s, ctx)).map((x) => `<li><h4>${x.enlace}</h4><p>${x.pregunta}</p></li>`).join('')}</ul>
  </div>`;

const conPregunta = ({ titulo, enlace: a, pregunta }) => `${a}${/[?.!]$/.test(titulo) ? '' : '.'} ${pregunta}`;

// Materias con una frase del sitio o con un tema de tesis.
const pares = (lista, ctx) => `<div class="pares">
${lista.map(([materia, x]) => `<div><h4>${materia}</h4><p>${x.tema ? conPregunta(tema(x.tema, ctx)) : conRaiz(x, ctx)}</p></div>`).join('\n')}
  </div>`;

// Materias o programas y a dónde llevan: una de las computadoras, la nevera o un tema de tesis.
const maquinas = Object.fromEntries([...t.computadoras.lista.map((m) => [m.id, m.nombre]), ['nevera', t.ingenieria.nevera], ['computadoras', t.fisica.todas]]);
const rutas = (lista, ctx) => `<dl class="rutas">
${lista.map(([de, a, materias]) => `<div><dt>${de}${materias ? ` <span>${materias}</span>` : ''}</dt><dd>${a.map((x) => (x.tema ? tema(x.tema, ctx).enlace : `<a href="#${x}">${buscar(maquinas, x, 'Máquina desconocida')}</a>`)).join(', ')}</dd></div>`).join('\n')}
  </dl>`;

// Una carrera. Con JavaScript se ven de una en una (js/carreras.js); sin él, las tres seguidas.
const carrera = (id, { titulo, casa, texto }, contenido, ctx) => `<section class="carrera" aria-labelledby="${id}">
  <h2 id="${id}"><span class="carrera__nombre">${titulo}</span> <span class="casa">${casa}</span></h2>
  ${parrafos(texto, ctx)}
  ${contenido}
</section>`;

function computadora(m) {
  const c = m.control;
  return `<div class="computadora" id="${m.id}" data-animacion="${m.animacion}">
  <div class="computadora__que"><h3>${m.nombre}</h3>${citar(m.citas)}</div>
  <div class="marco">${dibujos[m.dibujo]({ titulo: m.nombre, descripcion: m.descripcion, rotulos: m.letreros })}</div>
  <div class="computadora__como">
    ${momentos(m.pasos)}
    ${c ? `<div class="mando mando--deslizar" data-con-js hidden>
      <label for="retraso">${c.titulo}</label>
      <p class="deslizador"><input id="retraso" type="range" min="0" max="100" value="0" aria-valuetext="${c.frases[0]}"></p>
      <output for="retraso" data-frases="${json(c.frases)}">${c.inicio}</output>
    </div>` : ''}
    <p class="mando">${botonPausa()}</p>
    ${definir(m.definiciones)}
    <p class="nota">${t.rotulos.leer}: ${lectura(m.leer)}</p>
  </div>
</div>`;
}

export function render(ctx) {
  const { matematica: mat, fisica, computadoras: comp, ingenieria: ing, profesores } = t;
  // Las tres carreras y, aparte, lo que es para todas
  const partes = [['matematica', 'Matemática'], ['fisica', 'Física'], ['ingenieria', 'Ingeniería'], ['computadoras', 'Las cinco computadoras'], ['profesores', 'Para quien enseña']], parte = ([id, nombre]) => `<li><a href="#${id}">${nombre}</a></li>`;
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.encabezado}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
</div>

<div class="seccion carreras" data-carreras>
<nav class="carreras__cual" aria-label="En esta página"><ul>${partes.slice(0, 3).map(parte).join('')}</ul><ul class="accesos">${partes.slice(3).concat([['contacto', contacto.titulo]]).map(parte).join('')}</ul></nav>
<div>
${carrera('matematica', mat, `${mat.materias.map((m) => `<div class="razon">
  <h3>${m.materia}</h3>
  ${figura(m.figura)}
  ${parrafos(m.idea ? tema(m.idea, ctx).idea : m.texto, ctx)}
  ${leerMas(citar(m.citas))}
  <p class="nota">${t.rotulos.tesis}: ${m.temas.map((s) => tema(s, ctx).enlace).join('; ')}.</p>
  ${definir(m.definiciones)}
  </div>`).join('\n  ')}
  <div class="razon">
  <h3>${mat.otras.titulo}</h3>
  ${pares(mat.otras.lista, ctx)}
  </div>`, ctx)}

${carrera('fisica', fisica, `${rutas(fisica.lista, ctx)}
  ${empezar(fisica.temas, ctx)}`, ctx)}

${carrera('ingenieria', ing, `<div class="razon">
  <h3>${ing.otras.titulo}</h3>
  ${rutas(ing.otras.lista, ctx)}
  </div>
  <div class="razon" id="nevera">
  <h3>${ing.figura.materia}</h3>
  ${figura(ing.figura)}
  ${parrafos(ing.figura.texto, ctx)}
  ${leerMas(citar(ing.figura.citas))}
  ${definir(ing.figura.definiciones)}
  </div>
  ${empezar(ing.temas, ctx)}`, ctx)}
</div>
</div>
</div>

<section class="banda" aria-labelledby="computadoras">
<div class="caja">
  <h2 id="computadoras">${comp.titulo}</h2>
  ${citar(comp.citas)}
  ${parrafos(comp.texto, ctx)}
  ${definir(comp.definiciones)}
  <nav aria-label="Las cinco computadoras"><ul class="accesos">${comp.lista.map((m) => `<li><a href="#${m.id}">${m.nombre}</a></li>`).join('')}</ul></nav>
${comp.lista.map(computadora).join('\n')}
  <p class="computadora__mas">${conRaiz(comp.mas, ctx)}</p>
</div>
</section>

<div class="caja">
<section class="seccion" aria-labelledby="profesores">
  <h2 id="profesores">${profesores.titulo}</h2>
  ${parrafos(profesores.texto, ctx)}
  <p class="nota">${t.rotulos.licencia}</p>
</section>
</div>`;

  return {
    titulo: t.titulo, descripcion: t.descripcion, cuerpo, estilos: ['carreras'],
    guiones: ['carreras', 'cuadrado', 'rosca', 'potencias', 'transmon', 'iones', 'atomos', 'fotones', 'rmn', 'nevera'],
  };
}
