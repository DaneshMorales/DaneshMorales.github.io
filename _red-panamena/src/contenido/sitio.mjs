// Configuración general y mapa del sitio. Todas las páginas toman de aquí el nombre, el dominio,
// las pestañas y las redirecciones.

export const sitio = {
  // Cambiar el nombre aquí lo cambia en todo el sitio.
  nombre: 'Red Panameña de Computación e Información Cuántica',
  // Idioma del nombre, si no es español (por ejemplo 'en'), para los lectores de pantalla.
  idiomaNombre: '',

  // Frase que acompaña al nombre en el título de la portada y al compartir el enlace.
  lema: 'Investigación cuántica desde Panamá',
  descripcion:
    'Temas de tesis, orientación y convocatorias para estudiantes de física, matemática e ingeniería de Panamá que quieran investigar en computación e información cuántica.',

  // Dominio donde se publica, sin barra final, y ruta dentro de ese dominio.
  url: 'https://daneshmorales.github.io',
  rutaBase: '/red-cuantica-panama/',
  // La dirección de antes, que ya circula. Allí quedan solo páginas que llevan a las de ahora (scripts/anteriores.mjs).
  anterior: '/quantum-panama/',

  // Fecha de la última revisión del contenido (AAAA-MM-DD). Se muestra en el pie.
  revisado: '2026-12-30',

  // Invitación a un grupo de WhatsApp. Vacío = no se muestra ningún enlace.
  whatsapp: '',

  // Un formulario hecho en otro servicio, como Google Forms. Vacío = se usa el de la página «Cómo empezar»,
  // que arma un mensaje de WhatsApp o un correo.
  formulario: '',
};

// El mapa del sitio: la portada y las otras páginas. Cada una contesta una pregunta, y las pestañas van en el orden en que
// alguien se las haría. De aquí salen también las puertas de la portada, el «Siguiente» del final y el mapa del pie.
//   ruta      relativa a la raíz del sitio
//   texto     nombre de la página
//   pestana   el que lleva en la pestaña, si es otro; `corto`, el de los teléfonos, si no cabe
//   resumen   la frase que acompaña al nombre en la portada y en «Siguiente»
//   partes    [ancla, nombre] de sus secciones, para «En esta página» y el mapa del pie
//   sigue     la página que se ofrece al terminar
export const portada = {
  ruta: '', texto: 'Inicio',
  partes: [['talento', 'Por qué hace falta una red'], ['metas', 'Adónde queremos llegar'], ['integrantes', 'Estudiantes e investigadores']],
};

export const navegacion = [
  {
    ruta: 'por-que/', texto: 'Por qué cuántica', corto: 'Por qué', sigue: 'oportunidades/',
    resumen: 'Para qué sirve, quién investiga, qué puertas abre y por qué en Panamá.',
    partes: [['para-que', 'Para qué sirve'], ['publicaciones', 'Quién publica'], ['dinero', 'Quién pone dinero'], ['respaldo', 'Qué puertas abre'], ['panama', 'Por qué en Panamá']],
  },
  {
    ruta: 'oportunidades/', texto: 'Oportunidades para estudiantes', pestana: 'Oportunidades', sigue: 'empezar/',
    resumen: 'Temas de tesis para matemática, física e ingeniería, y pasantías, escuelas y becas con sus fechas.',
    partes: [['matematica', 'Matemática'], ['fisica', 'Física'], ['ingenieria', 'Ingeniería'], ['convocatorias', 'Convocatorias'], ['otros', 'Fuera de la cuántica']],
  },
  {
    ruta: 'empezar/', texto: 'Cómo empezar', corto: 'Empezar',
    resumen: 'Cuéntanos de ti en un formulario corto y empieza a estudiar con material gratuito.',
    partes: [['cuentanos', 'Cuéntanos de ti'], ['recursos', 'Material gratuito'], ['colegio', 'Si estás en el colegio']],
  },
];

// Direcciones que ya circulan por WhatsApp y correo, dentro de `anterior`: a dónde lleva cada página ahora y, si hace
// falta, a dónde llevan sus partes (lo que va tras el #). Una parte que no está aquí conserva su nombre.
const TEMAS = 'oportunidades/', PANAMA = 'por-que/#panama';
const propuesta = { proponemos: TEMAS, gana: TEMAS, poner: TEMAS, preguntas: TEMAS, 'c-tasc': PANAMA, 'ya-hay': PANAMA };
// Los temas de antes tenían una parte en temas/ y además una página cada uno. Los que ya no están llevan a su carrera.
const temas = {
  'codigos-css': 'codigos-css', 'medida-haar': 'medida-haar', 'disenos-unitarios': 'disenos-unitarios',
  'codigo-torico': 'codigo-torico', 'desacoplamiento-dinamico': 'desacoplamiento-dinamico', 'subespacios-libres-decoherencia': 'subespacios-libres-decoherencia',
  'errores-lectura': 'errores-lectura', 'codigo-repeticion-ibm': 'codigo-repeticion-ibm', 'benchmarking-rendimiento': 'benchmarking-rendimiento',
  'estados-aleatorios-entrelazamiento': 'matematica', 'memoria-entorno-qec': 'fisica', 'tomografia-qubit': 'fisica',
  'decodificacion-adaptada': 'ingenieria', 'compilacion-aleatorizada': 'ingenieria',
};
const aTema = (slug) => `oportunidades/#${temas[slug]}`;

export const anteriores = {
  '': ['', { ...propuesta, 'para-estudiantes': TEMAS }],
  'por-que/': ['por-que/', { trabajo: 'por-que/#respaldo' }],
  'temas/': [TEMAS, {
    corregir: 'oportunidades/#fisica', ruido: 'oportunidades/#ingenieria', trabajamos: TEMAS, propio: 'empezar/#cuentanos',
    ...Object.fromEntries(Object.keys(temas).filter((k) => temas[k] !== k).map((k) => [k, aTema(k)])),
  }],
  ...Object.fromEntries(Object.keys(temas).map((k) => [`temas/${k}/`, [aTema(k)]])),
  'estudiantes/': ['empezar/', { convocatorias: 'oportunidades/#convocatorias', empezar: 'empezar/#cuentanos', ofrecemos: 'empezar/#cuentanos', 'por-que': 'por-que/' }],
  'propuesta/': ['', propuesta],
  'vision/': ['#metas'],
  'equipo/': ['#integrantes'],
  'mentoria/': ['empezar/'],
  'recursos/': ['empezar/#recursos'],
  'charla/': ['empezar/'],
  'preguntas/': [TEMAS],
  'contacto/': ['#contacto'],
  // GitHub abre la página de una carpeta aunque se pida sin la barra, así que un PDF que ya no está también puede llevar a otro sitio.
  'materiales/temas-tesis-informacion-cuantica.pdf/': ['materiales/temas-de-investigacion.pdf'],
  'materiales/propuesta-red-panamena.pdf/': [''],
  'materiales/resumen-dialogo-investigacion-panama.pdf/': ['empezar/'],
};
