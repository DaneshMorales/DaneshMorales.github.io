// /por-que/ — para qué sirve la computación cuántica, qué puertas abre y por qué en Panamá, con datos (trato de tú).

import { textosPorQue as t } from '../../contenido/textos-por-que.mjs';
import * as publicaciones from '../../contenido/publicaciones.mjs';
import { indice, leerMas, botonRepetir, columnas, miles } from '../componentes.mjs';
import { mapaMundo, vistasMundo, pais } from '../graficos.mjs';
import { TRAMOS } from '../../estatico/js/mundo.js';
import { conRaiz, parrafos, enlace, esc } from '../utilidades.mjs';

export const ruta = 'por-que/';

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

// Las fechas que vienen, en una línea de puntos. js/aparecer.js la va llenando al bajar.
const hitos = (h, ctx) => `<div class="razon">
  <h3>${h.titulo}</h3>
  <ol class="pasos">
${h.lista.map((d) => `<li><h4>${d.anio}</h4><p>${conRaiz(d.texto, ctx)}</p></li>`).join('\n')}
  </ol>
  </div>`;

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

export function render(ctx) {
  // Cada parte: el título dice la conclusión; siguen la figura, si la hay, y el texto.
  const parte = (id, { titulo, texto, mas }, { antes = '', despues = '' } = {}) => `<section class="seccion" aria-labelledby="${id}">
  <h2 id="${id}">${titulo}</h2>
  ${antes}
  ${parrafos(texto, ctx)}
  ${leerMas(parrafos(mas, ctx))}
  ${despues}
</section>`;
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  <p class="entrada">${conRaiz(t.entrada, ctx)}</p>
  ${indice(ctx)}
</div>

${parte('para-que', t.paraQue)}

${parte('publicaciones', t.publicaciones, { antes: figuraPublicaciones(t.publicaciones.figura) })}

${parte('dinero', t.dinero, { antes: figuraDinero(t.dinero.figura), despues: tablaDatos(t) })}

${parte('respaldo', t.respaldo)}

${parte('panama', t.panama, { despues: hitos(t.panama.hitos, ctx) })}
</div>`;

  return { titulo: t.titulo, descripcion: t.descripcion, cuerpo, guiones: ['anios'] };
}
