import { resonancia } from '../resonancia.mjs';
import { grupos, revisionOportunidades } from '../../contenido/recursos.mjs';
import { cabeceraPagina, enlaceFlecha } from '../componentes.mjs';
import { esc, enlaceExterno, fechaLarga } from '../utilidades.mjs';

export const ruta = 'recursos/';

function plazo(cierre, hoy) {
  if (!cierre) return '';
  const fecha = fechaLarga(cierre);
  const cerrado = hoy > cierre;
  const aviso = `El plazo cerró el ${fecha}.`;
  return `<p class="oportunidad__estado${cerrado ? ' es-cerrada' : ''}" data-cierre="${cierre}" data-texto-cerrado="${aviso}">${cerrado ? aviso : `Solicitudes hasta el ${fecha}.`}</p>`;
}

export function render(ctx) {
  const titulo = 'Recursos para investigar';
  const enlace = (e) => {
    const nombre = esc(e.texto ?? e.nombre);
    return e.ruta ? `<a href="${ctx.raiz}${esc(e.ruta)}">${nombre}</a>` : enlaceExterno(e.url, nombre);
  };
  const enlaces = (lista) => lista?.length
    ? `<p class="recurso__enlaces">${lista.map(enlace).join('<br>')}</p>`
    : '';
  const masRecursos = (mas) => mas ? `<details class="area__refs">
    <summary>${esc(mas.titulo)}</summary>
    ${mas.texto ? `<p>${esc(mas.texto)}</p>` : ''}
    ${enlaces(mas.enlaces)}
  </details>` : '';
  const recurso = (x) => `<li class="recurso">
    <h3 class="recurso__nombre"${x.id ? ` id="${esc(x.id)}"` : ''}>${enlace(x)}</h3>
    <p>${esc(x.descripcion)}</p>
    ${enlaces(x.enlaces)}
    ${plazo(x.cierre, ctx.fechaCompilacion)}
  </li>`;

  const cuerpo = `
${cabeceraPagina({
  titulo,
  entrada: 'Problemas para el colegio, grupos universitarios y oportunidades para quienes quieren investigar en física y matemática en Panamá.',
  extra: `<nav class="indice" aria-label="Secciones de esta página"><ul>
    ${grupos.map((g) => `<li><a href="#${esc(g.id)}">${esc(g.indice)}</a></li>`).join('')}
    <li><a href="#reloj">Reloj atómico</a></li>
  </ul></nav>`,
})}

${grupos.map((g, i) => `<section class="seccion${i === 0 ? ' seccion--sin-borde' : ''}" aria-labelledby="${esc(g.id)}">
  <div class="envoltura lateral">
    <div class="lateral__titulo">
      <h2 id="${esc(g.id)}">${esc(g.titulo)}</h2>
      <p class="lateral__nota">${esc(g.entrada)}</p>
      ${g.acciones ? `<div class="acciones">${g.acciones.map((a) => a.ruta
        ? enlaceFlecha(ctx.raiz + esc(a.ruta), esc(a.texto))
        : enlace(a)).join('')}</div>` : ''}
    </div>
    <div class="lateral__cuerpo">
      <ul class="recursos">${g.recursos.map(recurso).join('')}</ul>
      ${masRecursos(g.mas)}
      ${g.recursos.some((x) => x.cierre) ? `<p class="recurso__meta">Plazos revisados el ${fechaLarga(revisionOportunidades)}. Confirma la hora de cierre en cada convocatoria.</p>` : ''}
    </div>
  </div>
</section>`).join('')}

${resonancia(ctx)}`;

  return {
    titulo,
    descripcion: 'Actividades de física y matemática para el colegio, semilleros universitarios, lecturas en español y oportunidades de investigación al volver a Panamá.',
    cuerpo,
  };
}
