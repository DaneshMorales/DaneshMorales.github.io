# Red Panameña de Computación e Información Cuántica

Sitio de la iniciativa de Danesh Morales Hashemi y Marc Urcia para que en Panamá se investigue más en cuántica, física y matemática. Es estático: no tiene servidor, cuentas, analítica ni servicios externos, y funciona completo sin JavaScript.

## Las cuatro páginas

| Página | Para quién | Trato |
| --- | --- | --- |
| `/` La propuesta | Profesores, decanos y autoridades | usted |
| `/temas/` Temas de tesis | Estudiantes y asesores: 14 temas de computación cuántica que pueden supervisar, y 5 ideas de otras áreas que pueden apoyar | tú |
| `/carreras/` Por carrera | Estudiantes de Matemática y Física de la UP y de Ingeniería de la UTP, y sus profesores: para qué sirve cada materia y cinco maneras de construir una computadora cuántica, con dibujos que se mueven | tú |
| `/estudiantes/` Para estudiantes | Universidad, colegio y panameños afuera: por qué estudiar cuántica, con datos, primeros pasos, convocatorias, material y el diálogo en YouTube | tú |

Las direcciones de la versión anterior (`/vision/`, `/equipo/`, `/temas/codigos-css/`…) siguen funcionando: cada una lleva a la parte equivalente. Se definen en `sitio.mjs`.

## Ejecutar

Solo hace falta [Node.js](https://nodejs.org/) 18 o posterior. No hay nada que instalar. Dentro de esta carpeta:

```sh
npm run dev              # vista local en http://localhost:4321; se actualiza al guardar
npm run check            # compila en dist/ y revisa enlaces internos, anclas, títulos y metadatos
npm run check:externos   # además abre todos los enlaces externos (necesita internet)
npm run pdf              # vuelve a hacer los dos PDF (necesita LuaLaTeX, por ejemplo de MacTeX)
npm run publicar         # genera ../quantum-panama/, la carpeta que se publica, y la revisa
```

## Dónde se edita cada cosa

Todo el texto está en `src/contenido/`. Admite HTML sencillo (`<em>`, `<strong>`, `<a>`).

| Qué | Archivo |
| --- | --- |
| Nombre, dominio, menú, fecha de revisión, WhatsApp, redirecciones | `sitio.mjs` |
| La propuesta (portada) | `propuesta.mjs` |
| Estudiantes e investigadores de la red | `integrantes.mjs` |
| Fuentes numeradas de la portada | `fuentes.mjs` |
| Los temas de tesis, los de cuántica y los demás | `temas.mjs` |
| Artículos y datos de los temas | `referencias.mjs` |
| Textos de las otras tres páginas | `textos-temas.mjs`, `textos-carreras.mjs`, `textos-estudiantes.mjs` |
| Citas de otros textos y enlaces a definiciones, en «Por carrera» | `citas.mjs` |
| Artículos sobre cuántica por año y por país | `publicaciones.mjs`; lo escribe un programa, no se edita a mano |
| Convocatorias, material, colegio, consejos | `recursos.mjs` |
| El diálogo de octubre de 2026: video y capítulos | `charla.mjs` |
| Correos y pie de página | `contacto.mjs` |
| Estilos | `src/estatico/css/estilos.css` (colores y letra al principio) |

- **Integrantes.** Para sumar a alguien, copia un bloque de `integrantes.mjs` y cambia los datos. Pídele permiso antes.
- **Citas.** En la portada se cita escribiendo `[[clave]]`, con una clave de `fuentes.mjs`. Los números y la lista final se arman solos, y la compilación avisa si una clave no existe o si una fuente quedó sin citar.
- **«Por carrera».** Lo que explica un concepto es una cita de `citas.mjs`, copiada tal cual y con su enlace, o una frase que ya estaba en el sitio. En `textos-carreras.mjs` solo se escribe lo que hace cada dibujo. Los temas de tesis se ponen por su `slug`, y el título y la pregunta salen de `temas.mjs`. Todo corte se marca con […]. Wikipedia pide decir de dónde sale el texto y que su licencia es CC BY-SA 4.0: está al final de la página. La revista *¿Cómo ves?* permite copiar sus textos sin fines de lucro, con la fuente completa y la dirección.
- **Materias.** Los nombres son los de los planes oficiales: [Matemática](https://facciencias.up.ac.pa/sites/facciencias/files/arch-img-ciencias/lic/Plan%20V.%20LIC.MAT.%207-16.pdf) y [Física](https://facciencias.up.ac.pa/sites/facciencias/files/2025-06/PLAN%20DE%20ESTUDIO%20LIC.%20FISICA.pdf) de la UP; de la UTP, los de 2025 de las facultades de [Eléctrica](https://fie.utp.ac.pa/), [Mecánica](https://fim.utp.ac.pa/sites/fim.utp.ac.pa/files/documentos/2025/pdf/utp-fim-ing-mecanica-2025.pdf) y [Sistemas](https://fisc.utp.ac.pa/licenciatura-en-ingenieria-de-sistemas-y-computacion). Si cambia un plan, revísalos.
- **Convocatorias.** Si pones `cierre` (AAAA-MM-DD), la página dice cuántos días faltan y el texto cambia solo a `estadoCerrado` cuando pasa la fecha. Al revisar los plazos, actualiza `revisado` en `sitio.mjs` y la fecha que aparece en `textos-estudiantes.mjs`.
- **WhatsApp.** Pega la invitación en `whatsapp`, dentro de `sitio.mjs`. Mientras esté vacío no aparece el botón para entrar al grupo.
- **Temas.** El `slug` es parte de la dirección (`/temas/#codigos-css`). No lo cambies una vez publicado.

## Los datos de «Por qué estudiar computación e información cuántica»

Están en la página de estudiantes, y dos de ellos también en la portada. Se revisan una vez al año.

1. **Artículos y países.** `python3 scripts/figuras/publicaciones.py 2000 2026` vuelve a contar en [OpenAlex](https://openalex.org) y escribe `publicaciones.mjs`. No hace falta cuenta. Espera a que el año esté completo: el de 2025 se contó a finales de 2026, y uno a medias parecería una caída.
2. **Dinero a empresas.** Es la lista `serie` de `textos-estudiantes.mjs`. Sale del [Quantum Index Report](https://qir.mit.edu/funding/) del MIT, que se publica cada año.
3. **Los textos.** Las cifras escritas en `textos-estudiantes.mjs` y en la pregunta «¿No es muy pronto…?» de `propuesta.mjs` se cambian a mano. `npm run check` avisa si los artículos o los países ya no coinciden con los datos.
4. **Los próximos diez años.** La tira empieza en 2027. Cada enero cambia `desde` y `hasta`, dentro de `camino`, y revisa las frases «Estarías…».

En el mapa cada país se pinta según sus artículos: mientras más oscuro, más artículos. Los tramos están en `src/estatico/js/mundo.js` y los colores en `estilos.css` (`--tramo-0` a `--tramo-5`). Panamá lleva siempre el borde rojo, aunque un año no tenga artículos. OpenAlex le asigna un artículo en 2025 que en realidad es de Costa Rica; está corregido en `publicaciones.py`, con la explicación.

## Figuras

Los colores significan lo mismo en todo el sitio: **azul, lo que funciona o lo que ya hay; rojo, el error o el cambio**. No los uses para otra cosa.

- `src/plantillas/graficos.mjs` dibuja las figuras fijas, en SVG. Son las que se ven sin JavaScript, en papel y en los PDF.
- Las de «Por carrera» están en `graficos-carreras.mjs`. Lo que se mueve lo dibuja la misma escena que usa el navegador, detenida en un instante (`lienzo-svg.mjs`), así que la figura fija y la animada siempre dicen lo mismo. El instante se escoge en `en`.
- `scripts/figuras/mapa.py` genera el mapa de Panamá a partir de World Data Bank II (dominio público).
- `scripts/figuras/mundo.mjs` genera los países del mapa del mundo a partir de Natural Earth (dominio público), las regiones a las que se acerca y los nombres que se ven en cada una. Para agregar una región basta con ponerla en `VISTAS` y darle nombre en `textos-estudiantes.mjs`.
- `scripts/figuras/iconos.mjs` genera el icono y las páginas con que se hicieron los PNG. Si cambia el nombre, hay que volver a hacer `img/social.png`, la imagen que sale al compartir el enlace.

## Animaciones

Cada una tiene su archivo en `src/estatico/js/`. Una página carga solo las suyas: las pide en `guiones`, al final de su plantilla.

| Archivo | Qué mueve | Dónde |
| --- | --- | --- |
| `aparecer.js` | Lo que entra al bajar: textos, listas, filas y los pasos para empezar. También abre los desplegables poco a poco | todas |
| `barras.js` | Las barras de artículos, año por año | portada |
| `correccion.js` | Errores y su corrección en el mapa de Panamá | portada |
| `silicio.js` | El transistor y los dos qubits de silicio | portada, C-TASC |
| `red.js` | El mapa de las metas | portada |
| `toro.js`, `ruido.js`, `esferas.js`, `brazo.js` | Una figura por grupo de temas | temas |
| `cuadrado.js` | El cuadrado que se voltea con X y con Z, y las cuatro matrices de Pauli | por carrera |
| `rosca.js`, `potencias.js` | Las curvas de la rosca y el reloj que encuentra factores | por carrera |
| `transmon.js`, `iones.js`, `atomos.js`, `fotones.js`, `rmn.js` | Las cinco computadoras cuánticas | por carrera |
| `nevera.js` | El ruido que baja por el cable hasta el qubit | por carrera |
| `qubit.js` | El qubit como vector | estudiantes |
| `anios.js` | Las gráficas que avanzan año por año: el mapa del mundo con sus columnas y el dinero a empresas | estudiantes |
| `camino.js` | Dónde estarías en los próximos diez años | estudiantes |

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
- **La propuesta en dos páginas** está escrita a mano en `scripts/pdf/propuesta.tex`. Es un resumen de la portada: si allá cambia un dato, cámbialo también ahí.

## Publicar

La carpeta que se publica es `quantum-panama/`, en la raíz del repositorio. No se edita a mano: `npm run publicar` la borra y la vuelve a hacer, y solo si la reconoce por el archivo `.generado-por-quantum-panama`. Después hay que hacer commit y push a `main`; GitHub Pages tarda uno o dos minutos. GitHub Pages no publica las carpetas que empiezan por `_`.

Si algún día el sitio se muda a un dominio propio, cambia `url` y `rutaBase` en `sitio.mjs` (por ejemplo, `url: 'https://ejemplo.org'` y `rutaBase: '/'`).

## Notas privadas

`notas/` está en `.gitignore`: se queda en esta computadora. Ahí van los contactos, los próximos pasos y los informes con que se escribió el sitio.

## Cuidados al editar

- Ninguna universidad ni institución participa todavía. Hasta que alguna lo confirme por escrito, no digas que hay convenio, alianza, aval o afiliación, y no pongas sus logotipos.
- Con ustedes, el asesor de tesis es siempre un profesor de la universidad. Ustedes son mentores o, si el asesor lo autoriza, consultores.
- Fuera de la cuántica (sistemas dinámicos, control, geometría diferencial, matemática pura) no supervisan: son ideas que pueden apoyar. Está dicho en la portada, en los temas y en los dos PDF.
- Cada cifra de la portada tiene su fuente. Si agregas una, agrega también de dónde sale.
- Si nombras el trabajo de una persona, avísale antes.

## Letra

[Alegreya y Alegreya Sans](https://www.huertatipografica.com/), de Juan Pablo del Peral (Huerta Tipográfica, Argentina), bajo la SIL Open Font License. Están en `src/estatico/fuentes/` con su licencia.
