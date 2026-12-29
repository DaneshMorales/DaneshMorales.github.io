# Red Panameña de Computación e Información Cuántica

Sitio de la iniciativa de Danesh Morales Hashemi y Marc Urcia para que en Panamá se investigue más en cuántica, física y matemática. Es estático: no tiene servidor, cuentas, analítica ni servicios externos, y funciona completo sin JavaScript.

## Las seis páginas

Cada página contesta una pregunta, y las pestañas van en el orden en que alguien se las haría.

| Página | Qué contesta | Trato |
| --- | --- | --- |
| `/` Portada | Qué es esto, a dónde ir y quiénes somos | usted |
| `/por-que/` Por qué cuántica | Si vale la pena estudiarla: para qué sirve, quién publica, quién pone dinero y qué trabajo hay, con datos | tú |
| `/carreras/` Por carrera | Qué tiene que ver con lo que ya estudias, en Matemática y Física de la UP y en Ingeniería de la UTP, y cinco maneras de construir una computadora cuántica | tú |
| `/temas/` Temas de tesis | En qué se puede trabajar: 14 temas de computación cuántica que pueden supervisar, y 5 ideas de otras áreas que pueden apoyar | tú |
| `/estudiantes/` Cómo empezar | Qué hacer ahora: pasos, convocatorias, material, consejos y el diálogo en YouTube | tú |
| `/propuesta/` La propuesta | Qué se le propone a la universidad. Es para profesores, decanos y autoridades | usted |

De `navegacion`, en `sitio.mjs`, salen las pestañas, los enlaces de la portada, «En esta página», «Siguiente» y el mapa del pie. Para cambiar el orden o un nombre basta con cambiarlo ahí.

Las direcciones de la versión anterior (`/vision/`, `/equipo/`, `/temas/codigos-css/`…) siguen funcionando: cada una lleva a la parte equivalente. También los enlaces a partes que cambiaron de página, como `/#metas`. Se definen en `sitio.mjs`, en `redirecciones` y `mudanzas`.

## Ejecutar

Solo hace falta [Node.js](https://nodejs.org/) 18 o posterior. No hay nada que instalar. Dentro de esta carpeta:

```sh
npm run editar           # abre el sitio en http://localhost:4321 para cambiar los textos en la misma página
npm run dev              # vista local en http://localhost:4321; se actualiza al guardar
npm run check            # compila en dist/ y revisa enlaces internos, anclas, títulos y metadatos
npm run check:externos   # además abre todos los enlaces externos (necesita internet)
npm run pdf              # vuelve a hacer los dos PDF (necesita LuaLaTeX, por ejemplo de MacTeX)
npm run vista            # arma en vista/ una copia para abrirla en Claude antes de publicar, también editable
npm run publicar         # genera ../quantum-panama/, la carpeta que se publica, y la revisa
```

## Cambiar los textos

La manera más fácil es `npm run editar`:

1. Pulsa «Editar los textos» y toca la frase que quieras cambiar.
2. Escribe encima. «Añadir párrafo» agrega otro y «Quitar…» pregunta si es solo ese texto o todo el bloque.
   Lo que no se puede hacer escribiendo encima (mover algo, añadir una sección, cambiar un dibujo) se pide con «Nota para Claude».
3. «N cambios» muestra lo que llevas, para revisarlo o deshacerlo. «Pasarlos a los archivos» lo escribe en `src/contenido/`. Si el sitio no se puede armar así, no cambia nada.

- Mientras no los pases, los cambios esperan en `cambios.json`, que no se sube.
- Para un enlace, escribe `[palabras](https://dirección)`. En «La propuesta», una fuente se cita con su `[[clave]]`, igual que en el archivo.
- Las citas de otros textos se pueden quitar, no cambiar.
- Lo que está dentro de un dibujo, los botones, las fechas y las direcciones se cambian en el archivo. Al tocar un dibujo se le puede dejar una nota.
- Una nota no cambia nada sola: queda en `cambios.json`, con `nota.` delante del lugar que comenta, hasta que alguien la atiende y la borra.
- Una sección o un dibujo se pueden marcar para quitarlos, pero hay que hacerlo a mano en su plantilla, en `src/plantillas/paginas/`. Quedan en la lista hasta entonces.

Para no perder de vista las frases que falta decir con palabras propias, ponlas en `notas/por-revisar.json`, una lista de textos que no se sube. Si en vez del texto pones `[texto, por qué]`, ese porqué sale al tocarla. Al editar salen subrayadas con puntos hasta que se cambian.

Si los cambios se hicieron en la copia de Claude, se pasan con `node scripts/textos.mjs cambios.json`.

## Dónde se edita cada cosa

Todo el texto está en `src/contenido/`. Admite HTML sencillo (`<em>`, `<strong>`, `<a>`). Donde caben varios párrafos, el texto puede ser uno solo (`'…'`) o una lista (`['…', '…']`).

| Qué | Archivo |
| --- | --- |
| Nombre, dominio, mapa del sitio, fecha de revisión, WhatsApp, redirecciones | `sitio.mjs` |
| Portada | `textos-inicio.mjs` |
| La propuesta | `propuesta.mjs` |
| Estudiantes e investigadores de la red | `integrantes.mjs` |
| Fuentes numeradas de «La propuesta» | `fuentes.mjs` |
| Los temas de tesis, los de cuántica y los demás | `temas.mjs` |
| Artículos y datos de los temas | `referencias.mjs` |
| Textos de las otras páginas | `textos-por-que.mjs`, `textos-carreras.mjs`, `textos-temas.mjs`, `textos-estudiantes.mjs` |
| Citas de otros textos y enlaces a definiciones, en «Por carrera» | `citas.mjs` |
| Artículos sobre cuántica por año y por país | `publicaciones.mjs`; lo escribe un programa, no se edita a mano |
| Convocatorias, material, colegio, consejos | `recursos.mjs` |
| El diálogo de octubre de 2026: video y capítulos | `charla.mjs` |
| Correos y pie de página | `contacto.mjs` |
| Estilos | `src/estatico/css/estilos.css` (colores y letra al principio) |

- **Integrantes.** Para sumar a alguien, copia un bloque de `integrantes.mjs` y cambia los datos. Pídele permiso antes.
- **Citas.** En «La propuesta» se cita escribiendo `[[clave]]`, con una clave de `fuentes.mjs`. Los números y la lista final se arman solos, y la compilación avisa si una clave no existe o si una fuente quedó sin citar.
- **«Escríbenos».** Donde se invita a escribir, la palabra enlaza a `#contacto`, que está al pie de todas las páginas.
- **«Por carrera».** Por ahora es un borrador: sale en la vista local y en la copia para editar, pero no en el sitio publicado. Para publicarla, quita `borrador: true` en `sitio.mjs`. Lo que explica un concepto es una cita de `citas.mjs`, copiada tal cual y con su enlace, o una frase que ya estaba en el sitio. En `textos-carreras.mjs` solo se escribe lo que hace cada dibujo. Los temas de tesis se ponen por su `slug`, y el título y la pregunta salen de `temas.mjs`. Todo corte se marca con […]. Wikipedia pide decir de dónde sale el texto y que su licencia es CC BY-SA 4.0: está al final de la página. La revista *¿Cómo ves?* permite copiar sus textos sin fines de lucro, con la fuente completa y la dirección.
- **Materias.** Los nombres son los de los planes oficiales: [Matemática](https://facciencias.up.ac.pa/sites/facciencias/files/arch-img-ciencias/lic/Plan%20V.%20LIC.MAT.%207-16.pdf) y [Física](https://facciencias.up.ac.pa/sites/facciencias/files/2025-06/PLAN%20DE%20ESTUDIO%20LIC.%20FISICA.pdf) de la UP; de la UTP, los de 2025 de las facultades de [Eléctrica](https://fie.utp.ac.pa/), [Mecánica](https://fim.utp.ac.pa/sites/fim.utp.ac.pa/files/documentos/2025/pdf/utp-fim-ing-mecanica-2025.pdf) y [Sistemas](https://fisc.utp.ac.pa/licenciatura-en-ingenieria-de-sistemas-y-computacion). Si cambia un plan, revísalos.
- **Convocatorias.** `resumen` es lo que se ve; `descripcion`, lo que sale al abrirla. Si pones `cierre` (AAAA-MM-DD), la página dice cuántos días faltan y el texto cambia solo a `estadoCerrado` cuando pasa la fecha. La portada muestra la próxima que cierra. Al revisar los plazos, actualiza `revisado` en `sitio.mjs` y la fecha que aparece en `textos-estudiantes.mjs`.
- **WhatsApp.** Pega la invitación en `whatsapp`, dentro de `sitio.mjs`. Mientras esté vacío no aparece el botón para entrar al grupo. Si restableces el enlace en WhatsApp, el viejo deja de servir: pega aquí el nuevo.
- **Temas.** El `slug` es parte de la dirección (`/temas/#codigos-css`). No lo cambies una vez publicado.

## Los datos de «Por qué cuántica»

Se revisan una vez al año.

1. **Artículos y países.** `python3 scripts/figuras/publicaciones.py 2000 2026` vuelve a contar en [OpenAlex](https://openalex.org) y escribe `publicaciones.mjs`. No hace falta cuenta. Espera a que el año esté completo: el de 2025 se contó a finales de 2026, y uno a medias parecería una caída.
2. **Dinero a empresas.** Es la lista `serie` de `textos-por-que.mjs`. Sale del [Quantum Index Report](https://qir.mit.edu/funding/) del MIT, que se publica cada año.
3. **Los textos.** Las cifras escritas en `textos-por-que.mjs` se cambian a mano. `npm run check` avisa si los artículos o los países ya no coinciden con los datos.
4. **Los próximos diez años.** La tira empieza en 2027. Cada enero cambia `desde` y `hasta`, dentro de `camino`, y revisa las frases «Estarías…».

En el mapa cada país se pinta según sus artículos: mientras más oscuro, más artículos. Los tramos están en `src/estatico/js/mundo.js` y los colores en `estilos.css` (`--tramo-0` a `--tramo-5`). Panamá lleva siempre el borde rojo, aunque un año no tenga artículos. OpenAlex le asigna un artículo en 2025 que en realidad es de Costa Rica; está corregido en `publicaciones.py`, con la explicación.

## Figuras

Los colores significan lo mismo en todo el sitio: **azul, lo que funciona o lo que ya hay; rojo, el error o el cambio**. No los uses para otra cosa.

- `src/plantillas/graficos.mjs` dibuja las figuras fijas, en SVG. Son las que se ven sin JavaScript, en papel y en los PDF.
- Las de «Por carrera» están en `graficos-carreras.mjs`. Lo que se mueve lo dibuja la misma escena que usa el navegador, detenida en un instante (`lienzo-svg.mjs`), así que la figura fija y la animada siempre dicen lo mismo. El instante se escoge en `en`.
- `scripts/figuras/mapa.py` genera el mapa de Panamá a partir de World Data Bank II (dominio público).
- `scripts/figuras/mundo.mjs` genera los países del mapa del mundo a partir de Natural Earth (dominio público), las regiones a las que se acerca y los nombres que se ven en cada una. Para agregar una región basta con ponerla en `VISTAS` y darle nombre en `textos-por-que.mjs`.
- `scripts/figuras/iconos.mjs` genera el icono y las páginas con que se hicieron los PNG. Si cambia el nombre, hay que volver a hacer `img/social.png`, la imagen que sale al compartir el enlace.

## Animaciones

Cada una tiene su archivo en `src/estatico/js/`. Una página carga solo las suyas: las pide en `guiones`, al final de su plantilla.

| Archivo | Qué mueve | Dónde |
| --- | --- | --- |
| `aparecer.js` | Lo que entra al bajar: textos, listas, filas y los pasos para empezar. También abre los desplegables poco a poco | todas |
| `carreras.js` | Las carreras, de una en una | por carrera |
| `barras.js` | Las barras de artículos, año por año | la propuesta |
| `correccion.js` | Errores y su corrección en el mapa de Panamá | portada |
| `silicio.js` | El transistor y los dos qubits de silicio | la propuesta, C-TASC |
| `red.js` | El mapa de las metas | la propuesta |
| `toro.js`, `ruido.js`, `esferas.js`, `brazo.js` | Una figura por grupo de temas | temas |
| `cuadrado.js` | El cuadrado que se voltea con X y con Z, y las cuatro matrices de Pauli | por carrera |
| `rosca.js`, `potencias.js` | Las curvas de la rosca y el reloj que encuentra factores | por carrera |
| `transmon.js`, `iones.js`, `atomos.js`, `fotones.js`, `rmn.js` | Las cinco computadoras cuánticas | por carrera |
| `nevera.js` | El ruido que baja por el cable hasta el qubit | por carrera |
| `qubit.js` | El qubit como vector | cómo empezar |
| `anios.js` | Las gráficas que avanzan año por año: el mapa del mundo con sus columnas y el dinero a empresas | por qué cuántica |
| `camino.js` | Dónde estarías en los próximos diez años | por qué cuántica |

- `lienzo.js` es la base de las figuras: solo dibujan mientras están en pantalla, y cada una tiene un botón para pausarla.
- `nube.js` es lo que comparten las de «Por carrera»: las nubes de puntos, los pulsos y el paso que se enciende. En la banda oscura, el 0 es blanco y el 1 es rojo.
- Las cuentas son de verdad. Los archivos que terminan en `-fisica.js` las hacen, y los usan tanto la animación como la figura fija.
- Si alguien pidió «menos movimiento» en su teléfono o computadora, no se mueve nada hasta que pulsa «Animar» o «Repetir».
- Los títulos grandes (`h1`, `h2` y los de cada razón) se quedan quietos a propósito.
- Sin JavaScript y al imprimir, todo se ve completo y quieto. Los estilos están en `estilos.css`, en «Movimiento».
- No agregues `scroll-behavior: smooth`: en Chrome rompe los saltos a las fuentes y a los temas.

## Los dos PDF

Se hacen con `npm run pdf` y quedan en `src/estatico/materiales/`.

- **Temas de tesis** sale solo de `temas.mjs`, `referencias.mjs` y `textos-temas.mjs`.
- **La propuesta en dos páginas** está escrita a mano en `scripts/pdf/propuesta.tex`. Es un resumen de la portada y de «La propuesta»: si allá cambia un dato, cámbialo también ahí.

## Publicar

La carpeta que se publica es `quantum-panama/`, en la raíz del repositorio. No se edita a mano: `npm run publicar` la borra y la vuelve a hacer, y solo si la reconoce por el archivo `.generado-por-quantum-panama`. Después hay que hacer commit y push a `main`; GitHub Pages tarda uno o dos minutos. GitHub Pages no publica las carpetas que empiezan por `_`.

Si algún día el sitio se muda a un dominio propio, cambia `url` y `rutaBase` en `sitio.mjs` (por ejemplo, `url: 'https://ejemplo.org'` y `rutaBase: '/'`).

## Notas privadas

`notas/` está en `.gitignore`: se queda en esta computadora. Ahí van los contactos, los próximos pasos y los informes con que se escribió el sitio.

## Cuidados al editar

- Ninguna universidad ni institución participa todavía. Hasta que alguna lo confirme por escrito, no digas que hay convenio, alianza, aval o afiliación, y no pongas sus logotipos.
- Con ustedes, el asesor de tesis es siempre un profesor de la universidad. Ustedes son mentores o, si el asesor lo autoriza, consultores.
- Fuera de la cuántica (sistemas dinámicos, control, geometría diferencial, matemática pura) no supervisan: son ideas que pueden apoyar. Está dicho en «La propuesta», en los temas y en los dos PDF.
- Cada cifra tiene su fuente. Si agregas una, agrega también de dónde sale.
- Si nombras el trabajo de una persona, avísale antes.

## Letra

[Alegreya y Alegreya Sans](https://www.huertatipografica.com/), de Juan Pablo del Peral (Huerta Tipográfica, Argentina), bajo la SIL Open Font License. Están en `src/estatico/fuentes/` con su licencia.
