// Las hojas de los dos PDF, en HTML. Los textos están en src/contenido/pdf-resumen.mjs y pdf-temas.mjs; los títulos
// de los temas, en temas.mjs. scripts/pdf.mjs las pasa por Chrome.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitio } from '../../src/contenido/sitio.mjs';
import { contacto } from '../../src/contenido/contacto.mjs';
import { grupos, temas } from '../../src/contenido/temas.mjs';
import { referencias } from '../../src/contenido/referencias.mjs';
import { cursos } from '../../src/contenido/recursos.mjs';
import { textosInicio } from '../../src/contenido/textos-inicio.mjs';
import { textosOportunidades } from '../../src/contenido/textos-oportunidades.mjs';
import { pdfResumen as r } from '../../src/contenido/pdf-resumen.mjs';
import { pdfTemas as g } from '../../src/contenido/pdf-temas.mjs';
import { GUIA, RESUMEN } from '../../src/plantillas/componentes.mjs';
import { logo, SOBRE_AZUL, bandera, mapaPuntos, circuitoRepeticion, dosEsferas, toro } from '../../src/plantillas/graficos.mjs';
import { esc, enlaceWhatsapp } from '../../src/plantillas/utilidades.mjs';
import { qrSVG } from './qr.mjs';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const DIRECCION = `${sitio.url}${sitio.rutaBase}`, CORTA = DIRECCION.replace(/^https?:\/\/|\/$/g, '');
const a = (ruta, texto) => `<a href="${esc(ruta)}">${texto}</a>`;
const fecha = new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${sitio.revisado}T00:00:00Z`));
const mes = fecha[0].toUpperCase() + fecha.slice(1);

// Las mismas letras del sitio, con contornos TrueType: así Chrome las guarda en el PDF como letras y se ven más nítidas
const letra = (familia, archivo, peso, estilo = 'normal') => `@font-face{font-family:"${familia}";font-weight:${peso};font-style:${estilo};src:url(data:font/woff2;base64,${readFileSync(path.join(aqui, 'letras', `${archivo}.woff2`)).toString('base64')}) format("woff2")}`;
const letras = [['Alegreya', 'alegreya-regular', 400], ['Alegreya', 'alegreya-italic', 400, 'italic'], ['Alegreya', 'alegreya-extrabold', 800],
  ['Alegreya Sans', 'alegreyasans-regular', 400], ['Alegreya Sans', 'alegreyasans-italic', 400, 'italic'], ['Alegreya Sans', 'alegreyasans-medium', 500], ['Alegreya Sans', 'alegreyasans-bold', 700]].map((l) => letra(...l)).join('\n');

// Lo que comparten los dos: colores, letras y dibujos, iguales que en la página
const COMUN = `:root{--azul:#1547b0;--hondo:#0d3183;--rojo:#d0202c;--tinta:#15181f;--gris:#4b515e;--linea:#d6dbe4;--serif:Alegreya,Georgia,serif;--sans:"Alegreya Sans",sans-serif}
*{box-sizing:border-box;margin:0;font-variant-numeric:lining-nums!important}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{color:var(--tinta);font-family:var(--serif);background:#fff}
a{color:var(--azul);text-decoration:none}
ul,ol{padding:0;list-style:none}
h1,h2,h3{font-weight:800;letter-spacing:-.012em;line-height:1.05;text-wrap:balance}
p,li,td{text-wrap:pretty}
.hoja{position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
.hoja:last-child{break-after:auto}
svg{display:block}
.m-lineas,.m-puntos,.m-error,.m-arreglo{fill:none;stroke-linecap:round;stroke-linejoin:round}
.m-lineas{stroke:#c4d1ee}.m-puntos{stroke:var(--azul)}.m-error{stroke:var(--rojo)}.m-arreglo{stroke:var(--azul)}.m-luz{fill:var(--hondo)}
.malla--gruesa{display:none}`;

const documento = (titulo, estilo, hojas) => `<!doctype html><html lang="es-PA"><head><meta charset="utf-8"><title>${esc(titulo)}</title><style>\n${letras}\n${COMUN}\n${estilo}</style></head><body>${hojas.join('\n')}</body></html>`;

const marca = (colores) => `<p class="marca">${logo(colores)}<span>${esc(sitio.nombre)}</span></p>`;
const vias = () => [[contacto.rotulos.whatsapp, a(enlaceWhatsapp(contacto.telefono), contacto.telefono.replaceAll(' ', '&nbsp;'))], ['Correo', a(`mailto:${contacto.correo}`, contacto.correo)], ['Página', a(DIRECCION, CORTA)]];

// --- El resumen: cuatro hojas de 8 × 10 pulgadas, la forma que mejor se ve en un teléfono y que admiten las redes --------
const resumen = () => documento(r.titulo, `@page{size:8in 10in;margin:0}
.hoja{width:768px;height:960px;padding:58px 60px;font-size:29px;line-height:1.32}
.azul{background:var(--azul);color:#fff}.azul a{color:#fff}
.marca{display:flex;align-items:center;gap:22px;font-weight:800;font-size:29px;line-height:1.12}
.marca .logo{flex:none;width:122px;height:auto}
.marca span{max-width:13.8em}
h1{font-size:78px;line-height:1;margin-top:64px}
h2{font-size:66px}
.alpie{margin-top:auto;display:flex;align-items:center;gap:26px}
.alpie .bandera{flex:none;width:108px;height:72px}
.para{font:500 31px/1.3 var(--sans)}
.direccion{font:700 25px/1.3 var(--sans);margin-top:8px}
.portada .mapa{width:716px;margin:46px 0 0 -34px;overflow:visible}
.portada .m-lineas{stroke:#5b82d8}.portada .m-puntos{stroke:#fff}.portada .m-error{stroke:#ff6f67}.portada .m-arreglo{stroke:#a9c4ff}.portada .m-luz{fill:#fff}
.datos{margin-top:44px;display:grid;gap:38px}
.datos li{display:grid;grid-template-columns:182px 1fr;gap:28px;align-items:start}
.datos b{font-size:88px;line-height:.86;color:var(--azul);letter-spacing:-.03em;font-weight:800}
.cierre{margin-top:auto;padding-top:30px;border-top:2px solid var(--linea);font-weight:800;font-size:35px;line-height:1.2;text-wrap:balance}
.fuentes{font:400 18px/1.3 var(--sans);color:var(--gris);margin-top:16px}
.texto{margin-top:18px}
.carreras{margin-top:28px;display:grid;gap:22px}
.carreras h3{font:700 25px/1.2 var(--sans);letter-spacing:0;color:var(--azul)}
.carreras li{font-weight:800;font-size:28.5px;line-height:1.14;margin-top:7px;letter-spacing:-.008em}
.ademas{margin-top:auto;padding-top:22px;border-top:2px solid var(--linea);font:400 25px/1.32 var(--sans);color:var(--gris)}
.pasos{margin-top:32px;display:grid;gap:20px;counter-reset:p}
.pasos li{display:grid;grid-template-columns:58px 1fr;counter-increment:p}
.pasos li::before{content:counter(p);font-weight:800;font-size:52px;line-height:.86}
.meta{margin-top:28px;padding-top:24px;border-top:2px solid #6d8fda}
.contacto{margin-top:auto;display:grid;grid-template-columns:1fr 160px;gap:30px;align-items:end}
.contacto dt{font:400 20px/1.2 var(--sans);color:#d3def7}
.contacto dd{font:700 26px/1.2 var(--sans);margin-bottom:13px}
.contacto dd:last-child{margin-bottom:0}
.qr{width:160px;height:160px}
.azul .contacto + .direccion{margin-top:20px}
.aval{font:400 17px/1.35 var(--sans);color:#d3def7;margin-top:14px}`, [
  `<section class="hoja azul portada">${marca(SOBRE_AZUL)}<h1>${textosInicio.titulo}</h1>${mapaPuntos({ titulo: textosInicio.correccion.titulo, descripcion: 'Mapa de Panamá hecho con puntos.' })}<div class="alpie">${bandera()}<div><p class="para">${r.para}</p><p class="direccion">${a(DIRECCION, CORTA)}</p></div></div></section>`,
  `<section class="hoja"><h2>${r.porque.titulo}</h2><ul class="datos">${r.porque.datos.map((d) => `<li><b>${d.cifra}</b><p>${d.texto}</p></li>`).join('')}</ul><p class="cierre">${r.porque.cierre}</p><p class="fuentes">${r.porque.fuentes}</p></section>`,
  `<section class="hoja"><h2>${r.temas.titulo}</h2><p class="texto">${r.temas.texto}</p><div class="carreras">${grupos.map((k) => `<div><h3>${k.nombre}</h3><ul>${temas.filter((x) => x.grupo === k.clave).map((x) => `<li>${x.titulo}</li>`).join('')}</ul></div>`).join('')}</div><p class="ademas">${r.temas.ademas}</p></section>`,
  `<section class="hoja azul"><h2>${r.empezar.titulo}</h2><ol class="pasos">${r.empezar.pasos.map((p) => `<li><p>${p}</p></li>`).join('')}</ol><p class="meta">${r.empezar.meta}</p><div class="contacto"><dl>${vias().slice(0, 2).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>${a(DIRECCION, qrSVG(DIRECCION))}</div><p class="direccion">${a(DIRECCION, CORTA)}</p><p class="aval">${contacto.pie.join(' ')} ${mes}.</p></section>`,
]);

// --- La guía de temas: la portada y una hoja por carrera, de tamaño carta --------------------------------------------------------------------
const delTema = (x) => {
  if (!g.temas[x.slug]) throw new Error(`pdf-temas.mjs: falta el tema «${x.slug}».`);
  return g.temas[x.slug];
};
const enlaceTema = (x) => a(`${DIRECCION}oportunidades/#${x.slug}`, x.titulo);
const tf = textosOportunidades.figuras;
const figuras = {
  matematica: () => dosEsferas(tf.esferas),
  fisica: () => toro({ ...tf.toro, L: 6 }),
  ingenieria: () => circuitoRepeticion(),
};
// Una referencia, con un enlace que también se puede copiar desde el papel: el número de arXiv o el sitio
const cita = (clave) => {
  const c = referencias[clave];
  if (!c) throw new Error(`Referencia desconocida: ${clave}`);
  const donde = c.arxiv ? a(`https://arxiv.org/abs/${c.arxiv}`, `arXiv:${c.arxiv}`) : c.doi ? a(`https://doi.org/${c.doi}`, `doi:${c.doi}`) : a(c.url, new URL(c.url).host);
  return `<li>${c.autores}${c.anio ? ` (${c.anio})` : ''}. <cite${c.idioma === 'es' ? '' : ' lang="en"'}>${c.titulo}</cite>.${c.fuente ? ` ${c.fuente}.` : ''} ${donde}.</li>`;
};
const carrera = (clave) => {
  const k = grupos.find((x) => x.clave === clave);
  return `<div class="cabeza ${clave}"><h2>${k.titulo}</h2><p>${g.figuras[clave]}</p>${figuras[clave]()}</div>${temas.filter((x) => x.grupo === clave).map((x) => `<article><h3>${enlaceTema(x)}</h3><p>${delTema(x).texto ?? x.pregunta}</p>
<dl><dt>${g.buscar}</dt><dd>${delTema(x).buscar}.</dd>${x.referencias.length ? `<dt>${g.referencias}</dt><dd><ul>${x.referencias.map(cita).join('')}</ul></dd>` : ''}</dl></article>`).join('\n')}`;
};
const materias = () => {
  const claves = Object.keys(g.materias.lista), filas = grupos.map((k) => `<tbody><tr><th class="grupo" scope="rowgroup" colspan="${claves.length + 1}">${k.nombre}</th></tr>${temas.filter((x) => x.grupo === k.clave)
    .map((x) => `<tr><th scope="row">${enlaceTema(x)}</th>${claves.map((c) => `<td>${delTema(x).ayudan.includes(c) ? '•' : ''}</td>`).join('')}</tr>`).join('')}</tbody>`);
  return `<table><thead><tr><th scope="col">${g.materias.tema}</th>${claves.map((c) => `<th scope="col">${g.materias.lista[c]}</th>`).join('')}</tr></thead>${filas.join('')}</table>`;
};

const guia = () => {
  const hojas = [
    `${marca()}<h1>${g.titulo}</h1><p class="bajada">${g.bajada}</p><p class="entrada">${g.entrada}</p><p class="entrada">${g.base.replace(/\{\{(.+?)\}\}/g, (_, n) => {
      const c = cursos.find((x) => x.nombre === n);
      if (!c) throw new Error(`pdf-temas.mjs: «${n}» no está entre los cursos de recursos.mjs.`);
      return a(c.url, n.replace(/ (?=\d)/g, '&nbsp;'));
    })}</p>
<h2>${g.materias.titulo}</h2><p>${g.materias.texto}</p>${materias()}`,
    carrera('matematica'),
    carrera('fisica'),
    `${carrera('ingenieria')}
<p class="otros">${g.otros}</p>
<div class="contacto"><div><h2>${g.contacto.titulo}</h2><p>${g.contacto.texto}</p><p>${g.contacto.profesores}</p><dl>${vias().map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>${a(DIRECCION, qrSVG(DIRECCION))}</div>`,
  ];
  return documento(g.titulo, `@page{size:8.5in 11in;margin:0}
.hoja{width:816px;height:1056px;padding:58px 76px 74px;font-size:16.2px;line-height:1.42}
.marca{display:flex;align-items:center;gap:16px;font-weight:800;font-size:20px;line-height:1.08}
.marca .logo{flex:none;width:79px;height:auto}
.marca span{max-width:13.8em}
.piepagina{position:absolute;left:76px;right:76px;bottom:32px;display:flex;justify-content:space-between;font:400 13px/1 var(--sans);color:var(--gris)}
.piepagina a{color:inherit}
h1{font-size:43px;margin-top:32px;text-wrap:wrap}
h2{font-size:27px;margin:25px 0 7px}
h3{font-size:19.5px;line-height:1.15}
.bajada{font:500 21px/1.3 var(--sans);color:var(--gris);margin-top:12px}
.entrada{font-size:18.5px;line-height:1.4;margin-top:16px}
.entrada + .entrada{margin-top:10px}
.entrada + h2{margin-top:24px}
table{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:12px;font:400 14.8px/1.25 var(--sans)}
th,td{text-align:left;padding:6px 0;border-bottom:1px solid var(--linea)}
thead th{font-weight:500;color:var(--gris);font-size:12.7px;line-height:1.15;vertical-align:bottom}
thead th:first-child{width:44.4%}
:is(thead th,td):not(:first-child){text-align:center}
tbody th{font-weight:700}
td{font:800 30px/14px var(--serif);color:var(--azul);padding:1px 0 11px}
.grupo{color:var(--tinta);font:800 18px/1.2 var(--serif);padding-top:12px}
.cabeza{display:grid;grid-template:auto 1fr/1fr auto;gap:8px 36px;margin-bottom:20px}
.cabeza h2{font-size:36px;margin:0;max-width:8.5em}
.cabeza p{font:400 14.6px/1.4 var(--sans);color:var(--gris)}
.cabeza svg{grid-area:1/2/3/3;height:186px;width:auto}
.matematica svg{height:164px}
.p-esfera{fill:#f3f6fd;stroke:#c4d1ee}.p-lejos,.p-cerca{fill:none;stroke-linecap:round}.p-lejos{stroke:#b9c8ea;stroke-width:3}.p-cerca{stroke:var(--azul);stroke-width:4}
.g-linea,.g-trazo,.g-borde,.g-caja{fill:none;stroke:var(--gris);stroke-width:1.4}.g-trazo{stroke:var(--azul);stroke-width:2.2;stroke-linecap:round}.g-relleno{fill:var(--azul)}.g-caja{fill:#fff}.g-borde{stroke-dasharray:5 4}.g-eje{font:500 17px var(--sans);fill:var(--tinta)}
article{border-top:1px solid var(--linea);padding:16px 0 20px;line-height:1.4}
article h3{margin-bottom:3px}
article dl{display:grid;grid-template-columns:92px 1fr;gap:4px 0;margin-top:6px;font:400 14.2px/1.34 var(--sans);color:var(--gris)}
article dt{font-weight:700}
article :is(dt,cite){color:var(--tinta)}
article li{text-wrap:wrap}
article li a{white-space:nowrap}
article li + li{margin-top:3px}
.otros{margin-top:4px;font:400 14.6px/1.4 var(--sans);color:var(--gris)}
/* La última lleva además el contacto */
.hoja:last-child article{padding:11px 0 14px;line-height:1.36}.hoja:last-child .cabeza{margin-bottom:12px}.hoja:last-child .cabeza svg{height:108px}
.contacto{margin-top:auto;background:var(--azul);color:#fff;border-radius:4px;padding:18px 24px;display:grid;grid-template-columns:1fr 136px;gap:28px;align-items:center;font-size:15.8px;line-height:1.38}
.contacto h2{margin:0 0 5px}.contacto a{color:#fff;font-weight:700}
.contacto p + p{margin-top:5px}
.contacto dl{display:grid;grid-template-columns:82px 1fr;gap:1px 0;margin-top:9px;font:400 15.4px/1.38 var(--sans)}
.contacto dt{color:#d3def7}
.qr{width:136px;height:136px}`, hojas.map((h, i) => `<section class="hoja">${h}<p class="piepagina"><span>${i ? esc(sitio.nombre) : mes}</span><span>${a(DIRECCION, CORTA)} · ${i + 1}</span></p></section>`));
};

export const documentos = {
  resumen: { archivo: RESUMEN, paginas: 4, ancho: 768, alto: 960, html: resumen },
  temas: { archivo: GUIA, paginas: 4, ancho: 816, alto: 1056, html: guia },
};
// Una huella de lo que dice cada PDF, para avisar cuando un texto cambió y el PDF no (npm run check)
export const huella = (clave) => createHash('sha256').update(documentos[clave].html().replace(letras, '')).digest('hex').slice(0, 16);
