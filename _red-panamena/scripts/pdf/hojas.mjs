// Las hojas de los dos PDF, en HTML. Los textos están en src/contenido/pdf-resumen.mjs y pdf-temas.mjs; los títulos
// de los temas y sus lecturas, en temas.mjs. scripts/pdf.mjs las pasa por Chrome.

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
import { bandera, mapaPuntos, circuitoRepeticion, dosEsferas, toro } from '../../src/plantillas/graficos.mjs';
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

const marca = () => `<p class="marca">${bandera()}<span>${esc(sitio.nombre)}</span></p>`;
const vias = () => [[contacto.rotulos.whatsapp, a(enlaceWhatsapp(contacto.telefono), contacto.telefono.replaceAll(' ', '&nbsp;'))], ['Correo', a(`mailto:${contacto.correo}`, contacto.correo)], ['Página', a(DIRECCION, CORTA)]];

// --- El resumen: cuatro hojas de 8 × 10 pulgadas, la forma que mejor se ve en un teléfono y que admiten las redes --------
const resumen = () => documento(r.titulo, `@page{size:8in 10in;margin:0}
.hoja{width:768px;height:960px;padding:58px 60px;font-size:29px;line-height:1.32}
.azul{background:var(--azul);color:#fff}.azul a{color:#fff}
.marca{display:flex;align-items:center;gap:22px;font-weight:800;font-size:29px;line-height:1.12}
.marca .bandera{flex:none;width:99px;height:66px}
.marca span{max-width:16em}
h1{font-size:78px;line-height:1;margin-top:64px}
h2{font-size:66px}
.para{font:500 31px/1.3 var(--sans);margin-top:auto}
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
  `<section class="hoja azul portada">${marca()}<h1>${textosInicio.titulo}</h1>${mapaPuntos({ titulo: textosInicio.correccion.titulo, descripcion: 'Mapa de Panamá hecho con puntos.' })}<p class="para">${r.para}</p><p class="direccion">${a(DIRECCION, CORTA)}</p></section>`,
  `<section class="hoja"><h2>${r.porque.titulo}</h2><ul class="datos">${r.porque.datos.map((d) => `<li><b>${d.cifra}</b><p>${d.texto}</p></li>`).join('')}</ul><p class="cierre">${r.porque.cierre}</p><p class="fuentes">${r.porque.fuentes}</p></section>`,
  `<section class="hoja"><h2>${r.temas.titulo}</h2><p class="texto">${r.temas.texto}</p><div class="carreras">${grupos.map((k) => `<div><h3>${k.nombre}</h3><ul>${temas.filter((x) => x.grupo === k.clave).map((x) => `<li>${x.titulo}</li>`).join('')}</ul></div>`).join('')}</div><p class="ademas">${r.temas.ademas}</p></section>`,
  `<section class="hoja azul"><h2>${r.empezar.titulo}</h2><ol class="pasos">${r.empezar.pasos.map((p) => `<li><p>${p}</p></li>`).join('')}</ol><p class="meta">${r.empezar.meta}</p><div class="contacto"><dl>${vias().slice(0, 2).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>${a(DIRECCION, qrSVG(DIRECCION))}</div><p class="direccion">${a(DIRECCION, CORTA)}</p><p class="aval">${contacto.pie.join(' ')} ${mes}.</p></section>`,
]);

// --- La guía de temas: seis hojas de tamaño carta --------------------------------------------------------------------
const lectura = (clave) => {
  const x = referencias[clave], [url, donde] = x.arxiv ? [`https://arxiv.org/abs/${x.arxiv}`, `arXiv:${x.arxiv}`] : x.doi ? [`https://doi.org/${x.doi}`, 'DOI'] : [x.url, new URL(x.url).host];
  return `${x.autores}${x.anio ? ` (${x.anio})` : ''}. <cite${x.idioma === 'en' ? ' lang="en"' : ''}>${x.titulo}</cite>. ${a(url, donde)}.`;
};
const ficha = (x) => {
  const f = g.temas[x.slug];
  if (!f) throw new Error(`pdf-temas.mjs: falta el tema «${x.slug}».`);
  return `<article><h3>${x.titulo}</h3><dl>
<dt>${g.rotulos.probar}</dt><dd>${f.probar}</dd>
<dt>${g.rotulos.capitulos}</dt><dd><ol class="capitulos">${f.capitulos.map((c) => `<li>${c}</li>`).join('')}</ol></dd>
<dt>${g.rotulos.lejos}</dt><dd>${f.lejos}</dd>
<dt>${g.rotulos.lectura}</dt><dd class="lectura">${x.referencias.map(lectura).join(' ')}</dd></dl></article>`;
};
const tf = textosOportunidades.figuras;
const figuras = {
  matematica: () => `<figure class="ancha">${dosEsferas(tf.esferas)}<figcaption><span>${tf.esferas.rotulos[0]}</span><span>${tf.esferas.rotulos[1]}</span></figcaption></figure>`,
  fisica: () => `<figure class="cuadrada">${toro({ ...tf.toro, L: 6 })}</figure>`,
  ingenieria: () => `<figure class="ancha">${circuitoRepeticion()}</figure>`,
};
const tabla = (t, clase) => `<table class="${clase}"><thead><tr>${t.columnas.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${t.filas.map((f) => `<tr>${f.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
const partes = (lista) => `<dl class="partes">${lista.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;

const guia = () => {
  const hojas = [
    `${marca()}<h1>${g.titulo}</h1><p class="bajada">${g.bajada}</p><p class="entrada">${g.entrada}</p>
<h2>${g.escoger.titulo}</h2><ol class="numerada">${g.escoger.pasos.map((p) => `<li>${p}</li>`).join('')}</ol>
<h2>${g.vistazo.titulo}</h2><table class="vistazo"><thead><tr>${g.vistazo.columnas.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>${grupos.map((k) => `<tbody><tr><th class="grupo" scope="rowgroup" colspan="3">${k.nombre}</th></tr>${temas.filter((x) => x.grupo === k.clave).map((x) => `<tr><th scope="row"><a href="#${x.slug}">${x.titulo}</a></th><td>${g.temas[x.slug]?.materias}</td><td>${g.temas[x.slug]?.con}</td></tr>`).join('')}</tbody>`).join('')}</table>`,
    ...grupos.map((k) => `<div class="cabeza"><h2>${k.titulo}</h2>${figuras[k.clave]()}</div>${temas.filter((x) => x.grupo === k.clave).map((x) => ficha(x).replace('<article>', `<article id="${x.slug}">`)).join('\n')}`),
    `<h2>${g.propuesta.titulo}</h2><p>${g.propuesta.texto}</p>${partes(g.propuesta.partes)}<div class="ejemplo"><h3>${g.ejemplo.titulo}</h3>${partes(g.ejemplo.partes)}</div><h2>${g.plan.titulo}</h2>${tabla(g.plan, 'plan')}`,
    `<h2>${g.reglas.titulo}</h2>${tabla(g.reglas, 'reglas')}<p class="nota">${g.reglas.fuentes}</p>
<h2>${g.base}</h2><ul class="base">${cursos.map((c) => `<li>${a(c.url, `<strong${c.lang ? ` lang="${c.lang}"` : ''}>${c.nombre}</strong>`)}. ${c.descripcion.split('. ')[0].replace(/\.$/, '')}.</li>`).join('')}</ul>
<h2>${g.otros.titulo}</h2><p>${g.otros.texto}</p>
<div class="contacto"><div><h2>${g.contacto.titulo}</h2><p>${g.contacto.texto}</p><dl>${vias().map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>${a(DIRECCION, qrSVG(DIRECCION))}</div>`,
  ];
  return documento(g.titulo, `@page{size:8.5in 11in;margin:0}
.hoja{width:816px;height:1056px;padding:58px 76px 74px;font-size:16.2px;line-height:1.42}
.marca{display:flex;align-items:center;gap:11px;font-weight:800;font-size:17px}
.bandera{flex:none;width:42px;height:28px}
.piepagina{position:absolute;left:76px;right:76px;bottom:32px;display:flex;justify-content:space-between;font:400 13px/1 var(--sans);color:var(--gris)}
.piepagina a{color:inherit}
h1{font-size:41px;margin-top:34px;text-wrap:wrap}
h2{font-size:27px;margin:25px 0 7px}
.hoja>h2:first-child{margin-top:0}
h3{font-size:19.5px;line-height:1.15}
.bajada{font:500 21px/1.3 var(--sans);color:var(--gris);margin-top:12px}
.entrada{font-size:18px;line-height:1.42;margin-top:18px}
.numerada{counter-reset:n;display:grid;gap:6px}
.numerada li{counter-increment:n;padding-left:26px;position:relative}
.numerada li::before{content:counter(n);position:absolute;left:0;font-weight:800;color:var(--azul)}
table{width:100%;border-collapse:collapse;font:400 15.2px/1.32 var(--sans)}
th,td{text-align:left;vertical-align:top;padding:5px 16px 5px 0;border-bottom:1px solid var(--linea)}
th:last-child,td:last-child{padding-right:0}
thead th{font-weight:500;color:var(--gris);font-size:14px}
tbody th{font-weight:700}
.vistazo{font-size:14.8px}.vistazo th[scope=row]{width:48%}.vistazo td:nth-child(2){width:34%}
.grupo{color:var(--tinta);font:800 17px/1.2 var(--serif);padding-top:12px;border-bottom:0}
.cabeza{display:flex;justify-content:space-between;align-items:center;min-height:118px;margin-bottom:6px}
.cabeza h2{font-size:36px;margin:0;max-width:8.5em}
figure{color:var(--gris);font:500 12px/1.2 var(--sans)}
.ancha svg{height:128px;width:auto}.cuadrada svg{height:124px;width:auto}
.cabeza .ancha:has(figcaption) svg{height:104px}
figcaption{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin-top:2px}
.p-esfera{fill:#f3f6fd;stroke:#c4d1ee}.p-lejos,.p-cerca{fill:none;stroke-linecap:round}.p-lejos{stroke:#b9c8ea;stroke-width:3}.p-cerca{stroke:var(--azul);stroke-width:4}
.g-linea,.g-trazo,.g-borde,.g-caja{fill:none;stroke:var(--gris);stroke-width:1.4}.g-trazo{stroke:var(--azul);stroke-width:2.2;stroke-linecap:round}.g-relleno{fill:var(--azul)}.g-caja{fill:#fff}.g-borde{stroke-dasharray:5 4}.g-eje{font:500 17px var(--sans);fill:var(--tinta)}
article{border-top:1px solid var(--linea);padding:13px 0 12px}
article h3{margin-bottom:7px}
article dl{display:grid;grid-template-columns:112px 1fr;gap:5px 16px;font-size:15.2px;line-height:1.38}
dt{font:700 13.6px/1.55 var(--sans);color:var(--azul)}
.capitulos{counter-reset:c;display:grid;grid-template-columns:1fr 1fr;gap:1px 18px;font:400 14.6px/1.36 var(--sans)}
.capitulos li{counter-increment:c;padding-left:16px;position:relative}
.capitulos li::before{content:counter(c);position:absolute;left:0;font-weight:700;color:var(--gris)}
.lectura{font:400 14px/1.4 var(--sans);color:var(--gris)}.lectura a{white-space:nowrap}
.partes{display:grid;grid-template-columns:104px 1fr;gap:5px 16px;margin-top:10px}
.partes dt{line-height:1.7}
.ejemplo{background:#f3f6fd;padding:16px 20px 18px;margin-top:20px;border-radius:4px}
.ejemplo .partes{font-size:15.6px;grid-template-columns:96px 1fr;margin-top:6px}
.plan th[scope=row]{width:62px}.plan td:last-child{width:34%}
.reglas th[scope=row]{width:124px}.reglas td:nth-child(2){width:34%}
.reglas thead th{color:var(--tinta);font-weight:700;font-size:15.2px}
.nota{font:400 14px/1.4 var(--sans);color:var(--gris);margin-top:10px}
.base{display:grid;gap:6px}
.contacto{margin-top:auto;background:var(--azul);color:#fff;border-radius:4px;padding:22px 26px;display:grid;grid-template-columns:1fr 142px;gap:28px;align-items:center}
.contacto h2{margin:0 0 6px}.contacto a{color:#fff;font-weight:700}
.contacto dl{display:grid;grid-template-columns:82px 1fr;gap:2px 0;margin-top:12px;font:400 15.6px/1.4 var(--sans)}
.contacto dt{color:#d3def7;font:400 15.6px/1.4 var(--sans)}
.qr{width:142px;height:142px}`, hojas.map((h, i) => `<section class="hoja">${h}<p class="piepagina"><span>${i ? esc(sitio.nombre) : mes}</span><span>${a(DIRECCION, CORTA)} · ${i + 1}</span></p></section>`));
};

export const documentos = {
  resumen: { archivo: RESUMEN, paginas: 4, ancho: 768, alto: 960, html: resumen },
  temas: { archivo: GUIA, paginas: 6, ancho: 816, alto: 1056, html: guia },
};
// Una huella de lo que dice cada PDF, para avisar cuando un texto cambió y el PDF no (npm run check)
export const huella = (clave) => createHash('sha256').update(documentos[clave].html().replace(letras, '')).digest('hex').slice(0, 16);
