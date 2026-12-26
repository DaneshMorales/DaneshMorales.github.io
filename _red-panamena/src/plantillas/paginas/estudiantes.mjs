// /estudiantes/ — por qué estudiar cuántica, cómo empezar, qué ofrecemos, convocatorias, estudio,
// consejos, recursos para el colegio y para quien está afuera, y la charla.

import { textosEstudiantes as t } from '../../contenido/textos-estudiantes.mjs';
import { oportunidades, cursos, lecturas, colegio, volver, consejos } from '../../contenido/recursos.mjs';
import { charla } from '../../contenido/charla.mjs';
import * as publicaciones from '../../contenido/publicaciones.mjs';
import { botonPausa, botonRepetir, columnas, miles } from '../componentes.mjs';
import { unQubit, mapaMundo, vistasMundo, pais } from '../graficos.mjs';
import { TRAMOS } from '../../estatico/js/mundo.js';
import { conRaiz, parrafos, enlace, esc, tamanoArchivo } from '../utilidades.mjs';

export const ruta = 'estudiantes/';

// Si la página se compila después del plazo, sale ya como vencida; si vence después, lo cambia el script.
const plazo = (o) => {
  if (!o.estado) return '';
  const vencida = o.cierre && new Date().toISOString().slice(0, 10) > o.cierre;
  const datos = o.cierre && !vencida ? ` data-cierre="${o.cierre}" data-cerrado="${esc(o.estadoCerrado)}"` : '';
  return `<p class="plazo${vencida || o.cerrada ? ' es-cerrada' : ''}"${datos}>${vencida ? o.estadoCerrado : o.estado}</p>`;
};

// Una convocatoria por fila: el plazo a la izquierda y la descripción a la derecha.
const convocatoria = (r) => `<li>${plazo(r)}<div><h3>${enlace(r.url, r.lang ? `<span lang="${r.lang}">${r.nombre}</span>` : r.nombre)}</h3><p>${r.descripcion}</p></div></li>`;

const recurso = (r) => `<li><h3>${enlace(r.url, r.lang ? `<span lang="${r.lang}">${r.nombre}</span>` : r.nombre)}</h3>
${plazo(r)}<p>${r.descripcion}</p></li>`;

// --- Por qué estudiar cuántica -------------------------------------------------------
const series = Object.entries(publicaciones.paises).map(([p, s]) => ({ p, n: s.split(' ').map(Number) }));
const cuentaPaises = publicaciones.articulos.map((_, i) => series.filter(({ n }) => n[i] > 0).length);
const ultimo = publicaciones.desde + publicaciones.articulos.length - 1;
const lista = (nombres) => new Intl.ListFormat('es').format(nombres);

function figuraPublicaciones(f) {
  return `<figure class="figura-grupo anual" data-animacion="anios" data-desde="${publicaciones.desde}" data-unidad="${f.unidad}" data-paises="${cuentaPaises.join(' ')}">
  <p class="figura-titulo">${f.titulo}</p>
  <p class="anual__lectura"><b data-anio>${ultimo}</b> <span data-lectura>${miles(publicaciones.articulos.at(-1))} ${f.unidad}, de ${cuentaPaises.at(-1)} países y territorios</span></p>
  <div class="mando mando--vistas" role="group" aria-label="${f.acercar}" data-con-js hidden>
    ${Object.entries(vistasMundo).map(([v, { caja, paises }]) => `<button class="mando__boton" type="button" data-vista="${v}" data-caja="${caja.join(' ')}"${paises && ` data-paises="${paises}"`} aria-pressed="${v === 'mundo'}">${f.vistas[v]}</button>`).join('\n    ')}
  </div>
  ${mapaMundo({ titulo: f.titulo, descripcion: f.descripcion, series: publicaciones.paises })}
  <ul class="tramos" aria-label="${f.tramos}">
    ${[0, ...TRAMOS].map((n, i, todos) => `<li style="--c:var(--tramo-${i})">${i === 0 ? '0' : todos[i + 1] ? `${miles(n)}–${miles(todos[i + 1] - 1)}` : `${miles(n)} o más`}</li>`).join('\n    ')}
  </ul>
  <p class="anual__letrero" data-con-js data-letrero hidden>${f.pista}</p>
  ${columnas(publicaciones.articulos, { desde: publicaciones.desde, descripcion: f.columnas, anios: publicaciones.articulos.map((_, i) => publicaciones.desde + i).filter((a) => a % 5 === 0), cifras: [0, publicaciones.articulos.length - 1] })}
  <div class="mando mando--deslizar mando--azul anual__control" style="--n:${publicaciones.articulos.length}" data-con-js hidden>
    <input id="anio-articulos" type="range" min="${publicaciones.desde}" max="${ultimo}" value="${ultimo}" aria-label="${f.control}">
  </div>
  <figcaption>
    <p>${f.leyenda} ${enlace(publicaciones.consulta, f.enlaceConsulta)}.</p>
    <p class="mando">${botonRepetir()}</p>
  </figcaption>
</figure>`;
}

function figuraDinero(f) {
  const fin = f.serie.length - 1;
  return `<figure class="figura-grupo anual anual--alta" data-animacion="anios" data-desde="${f.desde}" data-unidad="${f.unidad}">
  <p class="figura-titulo">${f.titulo}</p>
  <p class="anual__lectura"><b data-anio>${f.desde + fin}</b> <span data-lectura>${miles(f.serie[fin])} ${f.unidad}</span></p>
  ${columnas(f.serie, { desde: f.desde, descripcion: f.columnas, anios: [2015, 2017, 2019, 2021, 2023, 2025], cifras: [0, 8, fin], cifrasAnchas: [9] })}
  <figcaption><p>${f.leyenda}</p></figcaption>
</figure>`;
}

function figuraCamino(f, ctx) {
  const anios = f.hasta - f.desde + 1, k = f.opciones.findIndex((o) => o.inicial);
  const fechas = f.fechas.map((d) => d.anio);
  return `<figure class="figura-grupo camino" data-animacion="camino" style="--anios:${anios};--corre:${f.opciones[k].corre}">
  <p class="figura-titulo">${f.titulo}</p>
  <div class="camino__opciones" role="group" aria-label="${f.pregunta}" data-con-js hidden>
    ${f.opciones.map((o, i) => `<button class="mando__boton" type="button" data-corre="${o.corre}" aria-pressed="${i === k}">${o.nombre}</button>`).join('\n    ')}
  </div>
  <div class="camino__linea" aria-hidden="true">
    <div class="camino__ventana"><div class="camino__tira">${f.tramos.map((r) => `<span style="--largo:${r.anios}">${r.nombre}</span>`).join('')}</div></div>
    <div class="camino__anios">${Array.from({ length: anios }, (_, i) => f.desde + i).map((a, i) => `<span${fechas.includes(a) ? ' class="es-fecha"' : ''}>${i % 3 ? '' : a}</span>`).join('')}</div>
  </div>
  <ol class="camino__fechas">
${f.fechas.map((d) => `<li><b>${d.anio}</b><p>${conRaiz(d.texto, ctx)}</p><p class="camino__tu" data-estarias="${esc(JSON.stringify(d.estarias))}">Estarías ${d.estarias[k]}.</p></li>`).join('\n')}
  </ol>
  <figcaption><p>${f.leyenda}</p></figcaption>
</figure>`;
}

// Los números de las gráficas en una tabla, para copiarlos o para quien no puede verlas.
function tablaDatos(r) {
  const { desde, serie } = r.dinero.figura, orden = [...series].sort((a, b) => b.n.at(-1) - a.n.at(-1));
  const conCifra = ({ p, n }) => `${pais(p)} (${miles(n.at(-1))})`;
  const america = 'BR MX AR CL CO UY PE EC BO PY VE CU CR GT HN SV NI DO PA'.split(' ');
  const filas = publicaciones.articulos.map((n, i) => {
    const a = publicaciones.desde + i, d = serie[a - desde];
    return `<tr><th scope="row">${a}</th><td>${miles(n)}</td><td>${cuentaPaises[i]}</td><td>${d ? miles(d) : '–'}</td></tr>`;
  }).join('\n');
  return `<details class="desplegable">
  <summary><h3>${r.datos}</h3></summary>
  <div class="desplegable__cuerpo">
    <p>En ${ultimo}, los diez países con más artículos fueron ${lista(orden.slice(0, 10).map(conCifra))}. En América Latina: ${lista(orden.filter(({ p, n }) => america.includes(p) && n.at(-1) > 0).map(conCifra))}. Un artículo con autores de varios países cuenta en cada uno.</p>
    <table class="tabla">
      <thead><tr><th scope="col">Año</th><th scope="col">Artículos</th><th scope="col">Países y territorios</th><th scope="col">Dinero a empresas (millones de dólares)</th></tr></thead>
      <tbody>
${filas}
      </tbody>
    </table>
  </div>
</details>`;
}

function razones(r, ctx) {
  const razon = ({ titulo, texto }, figura = '') => `<div class="razon">
  <h3>${titulo}</h3>
  ${figura}
  ${parrafos(texto, ctx)}
</div>`;
  const { camino, titulo, texto } = r.panama;
  return `<section class="seccion" aria-labelledby="por-que">
  <h2 id="por-que">${r.titulo}</h2>
  ${parrafos(r.texto, ctx)}
  ${razon(r.publicaciones, figuraPublicaciones(r.publicaciones.figura))}
  ${razon(r.dinero, figuraDinero(r.dinero.figura))}
  ${razon(r.trabajo)}
  ${razon(r.respaldo)}
  <div class="razon">
  <h3>${titulo}</h3>
  ${parrafos(texto, ctx)}
  ${figuraCamino(camino, ctx)}
  <p class="tras-lista">${conRaiz(r.cierre, ctx)}</p>
</div>
  ${tablaDatos(r)}
</section>`;
}

export function render(ctx) {
  const resumen = 'materiales/resumen-dialogo-investigacion-panama.pdf', q = t.recursos.qubit;
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
  <nav aria-label="En esta página"><ul class="accesos">${t.indice.map(([id, texto]) => `<li><a href="#${id}">${texto}</a></li>`).join('')}</ul></nav>
</div>

${razones(t.porque, ctx)}

<section class="seccion" aria-labelledby="empezar">
  <h2 id="empezar">${t.empezar.titulo}</h2>
  <ol class="pasos">
${t.empezar.pasos.map((p) => `<li><h3>${p.titulo}</h3><p>${conRaiz(p.texto, ctx)}</p></li>`).join('\n')}
  </ol>
</section>

<section class="seccion" aria-labelledby="ofrecemos">
  <h2 id="ofrecemos">${t.ofrecemos.titulo}</h2>
  ${parrafos(t.ofrecemos.texto, ctx)}
</section>

<section class="seccion" aria-labelledby="convocatorias">
  <h2 id="convocatorias">${t.convocatorias.titulo}</h2>
  ${parrafos(t.convocatorias.texto, ctx)}
  <ul class="filas ancho">
${oportunidades.map(convocatoria).join('\n')}
  </ul>
</section>

<section class="seccion" aria-labelledby="recursos">
  <h2 id="recursos">${t.recursos.titulo}</h2>
  ${parrafos(t.recursos.texto, ctx)}
  <figure class="figura-grupo" data-animacion="qubit">
    <p class="figura-titulo">${q.titulo}</p>
    <div class="marco">${unQubit(q)}</div>
    <div class="par-rotulos"><p>${q.rotulos[0]}</p><p>${q.rotulos[1]}</p></div>
    <figcaption>
      <p>${q.leyenda}</p>
      <div class="mando mando--deslizar mando--azul" data-con-js hidden>
        <label for="flecha">${q.control}</label>
        <input id="flecha" type="range" min="0" max="90" value="35" aria-valuetext="35 grados">
        <p class="cuentas"><span>${q.salio[0]}: <strong data-salio>0</strong></span> <span>${q.salio[1]}: <strong data-salio>0</strong></span></p>
      </div>
      <p class="mando">${botonPausa()}</p>
    </figcaption>
  </figure>
  <ul class="recursos">
${[...cursos, ...lecturas].map(recurso).join('\n')}
  </ul>
</section>

<section class="seccion" aria-labelledby="consejos">
  <h2 id="consejos">${t.consejos.titulo}</h2>
  <div class="pares">
${consejos.map((c) => `<div><h3>${c.titulo}</h3><p>${conRaiz(c.texto, ctx)}</p></div>`).join('\n')}
  </div>
</section>

<section class="seccion" aria-labelledby="colegio">
  <h2 id="colegio">${t.colegio.titulo}</h2>
  ${parrafos(t.colegio.texto, ctx)}
  <ul class="recursos">
${colegio.map(recurso).join('\n')}
  </ul>
</section>

<section class="seccion" aria-labelledby="volver">
  <h2 id="volver">${t.volver.titulo}</h2>
  ${parrafos(t.volver.texto, ctx)}
  <ul class="recursos">
${volver.map(recurso).join('\n')}
  </ul>
</section>

<section class="seccion" aria-labelledby="charla">
  <h2 id="charla">${t.charla.titulo}</h2>
  ${parrafos(t.charla.texto, ctx)}
  <ul class="capitulos">
${charla.capitulos.map((c) => `<li><a href="https://www.youtube.com/watch?v=${charla.video}&amp;t=${c.segundo}s">${c.titulo}</a> <span class="nota">${c.minuto}</span></li>`).join('\n')}
  </ul>
  ${ctx.materiales.has(resumen) ? `<p class="nota"><a href="${ctx.raiz}${resumen}">Resumen del diálogo en dos páginas</a> (PDF, ${tamanoArchivo(ctx.materiales.get(resumen))})</p>` : ''}
</section>
</div>`;

  return { titulo: t.titulo, descripcion: t.descripcion, cuerpo, publico: 'estudiantes', guiones: ['qubit', 'anios', 'camino'] };
}
