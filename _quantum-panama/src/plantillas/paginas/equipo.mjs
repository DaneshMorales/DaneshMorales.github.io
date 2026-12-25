import { equipo as c } from '../../contenido/equipo.mjs';
import { personas } from '../../contenido/personas.mjs';
import { temas } from '../../contenido/temas.mjs';
import { cabeceraPagina, retrato, boton } from '../componentes.mjs';
import { parrafos, esc, enlaceExterno } from '../utilidades.mjs';

export const ruta = 'equipo/';

export function render(ctx) {
  const r = ctx.raiz;

  const perfil = (p) => `<article class="perfil" aria-labelledby="perfil-${p.id}">
  <header class="perfil__cabecera">
    ${retrato(p, ctx)}
    <div>
      <h2 id="perfil-${p.id}">${p.nombre}</h2>
      <p class="perfil__especialidad">${p.especialidad}</p>
    </div>
  </header>
  <div class="prosa">${parrafos(p.bio, ctx)}</div>
  <h3 class="subtitulo">Formación</h3>
  <ul class="lista-simple">${p.formacion.map((f) => `<li>${f}</li>`).join('')}</ul>
  <h3 class="subtitulo">Intereses</h3>
  <ul class="chips">${p.intereses.map((i) => `<li class="chip chip--interes">${i}</li>`).join('')}</ul>
  ${p.trabajos?.length ? `<h3 class="subtitulo">Trabajos</h3>
  <ul class="lista-simple">${p.trabajos.map((t) => `<li>${t.texto}${t.url ? ` ${enlaceExterno(t.url, t.etiqueta ?? 'Enlace')}` : ''}</li>`).join('')}</ul>` : ''}
  <h3 class="subtitulo">Temas de tesis afines</h3>
  <ul class="lista-simple lista-simple--compacta">${p.temas.map((slug) => {
    const t = temas.find((x) => x.slug === slug);
    return `<li><a href="${r}temas/${t.slug}/">${t.numero}. ${t.titulo}</a></li>`;
  }).join('')}</ul>
  <p class="perfil__contacto"><span class="tenue">Correo</span> <a href="mailto:${esc(p.correo)}">${esc(p.correo)}</a></p>
</article>`;

  const cuerpo = `
${cabeceraPagina({ etiqueta: 'La iniciativa', titulo: c.titulo, entrada: c.entrada })}

<section class="seccion seccion--sin-borde">
  <div class="envoltura perfiles">
    ${personas.map(perfil).join('')}
  </div>
</section>

<section class="seccion seccion--tinte">
  <div class="envoltura centrado">
    <p class="destacado">Consultas de estudiantes y docentes</p>
    <div class="acciones acciones--centradas">
      ${boton(`${r}contacto/`, 'Escríbenos')}
      ${boton(`${r}temas/`, 'Explorar temas de tesis', 'secundario')}
    </div>
  </div>
</section>`;

  return {
    titulo: c.titulo,
    descripcion: 'Danesh Morales Hashemi y Marc Urcia: dos panameños que investigan en corrección y caracterización de errores cuánticos en la Universidad de Waterloo.',
    cuerpo,
  };
}
