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
    'Propuesta para que estudiantes y profesores de Panamá investiguen en computación cuántica, física y matemática desde la licenciatura.',

  // Dominio donde se publica, sin barra final, y ruta dentro de ese dominio.
  url: 'https://daneshmorales.github.io',
  rutaBase: '/quantum-panama/',

  // Fecha de la última revisión del contenido (AAAA-MM-DD). Se muestra en el pie.
  revisado: '2026-12-29',

  // Invitación a un grupo de WhatsApp. Vacío = no se muestra ningún enlace.
  whatsapp: '',
};

// El mapa del sitio. Cada página contesta una pregunta, y las pestañas van en el orden en que alguien se las haría.
// De aquí salen también las puertas de la portada, el «Siguiente» del final de cada página y el mapa del pie.
//   ruta      relativa a la raíz del sitio
//   texto     nombre de la pestaña; `corto`, el que cabe en un teléfono
//   resumen   la frase que acompaña al nombre en la portada y en «Siguiente»
//   partes    [ancla, nombre] de sus secciones, para «En esta página» y el mapa del pie
//   sigue     la página que se ofrece al terminar
//   borrador  la página todavía no se publica: sale en la vista local y en la copia para editar, no con «npm run publicar»
export const navegacion = [
  {
    ruta: 'por-que/', texto: 'Por qué cuántica', corto: 'Por qué', sigue: 'carreras/',
    resumen: 'Escoger una carrera es una apuesta, y es normal preguntarse si esta tiene salida.',
    partes: [['para-que', 'Para qué sirve'], ['publicaciones', 'Quién publica'], ['dinero', 'Quién pone dinero'], ['trabajo', 'Qué trabajo hay'], ['respaldo', 'Y si tarda'], ['panama', 'Por qué en Panamá']],
  },
  {
    ruta: 'carreras/', texto: 'Por carrera', corto: 'Carreras', sigue: 'temas/', borrador: true,
    resumen: 'Cada materia lleva a un dibujo o a un tema de tesis.',
    partes: [['matematica', 'Matemática'], ['fisica', 'Física'], ['ingenieria', 'Ingeniería'], ['computadoras', 'Las cinco computadoras'], ['profesores', 'Para quien enseña']],
  },
  {
    ruta: 'temas/', texto: 'Temas de tesis', corto: 'Tesis', sigue: 'estudiantes/',
    resumen: 'Catorce temas de computación cuántica. Ninguno necesita laboratorio: se trabajan con lápiz, papel y una laptop.',
    partes: [['corregir', 'Corregir errores'], ['ruido', 'Medir y reducir el ruido'], ['matematica', 'La matemática de la cuántica'], ['otros', 'Fuera de la cuántica'], ['trabajamos', 'Cómo trabajamos']],
  },
  {
    ruta: 'estudiantes/', texto: 'Cómo empezar', corto: 'Empezar',
    resumen: 'Los primeros pasos, las convocatorias con sus fechas y material gratuito.',
    partes: [['empezar', 'Cuatro pasos'], ['convocatorias', 'Convocatorias'], ['recursos', 'Material gratuito'], ['consejos', 'Consejos'], ['charla', 'El diálogo en YouTube'], ['colegio', 'Si estás en el colegio'], ['volver', 'Si estás afuera']],
  },
  {
    ruta: 'propuesta/', texto: 'La propuesta', corto: 'Propuesta',
    resumen: 'Queremos animar a más gente a estudiar física y matemática, ayudar a que se enseñen mejor y formar grupos que investiguen, sobre todo en computación cuántica.',
    partes: [['proponemos', 'Qué proponemos'], ['gana', 'Qué gana la universidad'], ['poner', 'Qué tiene que poner'], ['talento', 'Por qué una red'], ['ya-hay', 'Lo que ya hay'], ['c-tasc', 'El C-TASC'], ['metas', 'Adónde queremos llegar'], ['preguntas', 'Preguntas']],
  },
];

// Al publicar, los borradores salen del mapa y el «Siguiente» que llevaba a uno pasa a la página de después.
export const borradores = process.env.PUBLICAR ? navegacion.filter((p) => p.borrador) : [];
for (const b of borradores) {
  navegacion.splice(navegacion.indexOf(b), 1);
  for (const p of navegacion) if (p.sigue === b.ruta) p.sigue = b.sigue;
}

// Direcciones de la versión anterior, que ya circulan por WhatsApp y correo:
// cada una lleva a la parte equivalente del sitio nuevo.
export const redirecciones = {
  'vision/': 'propuesta/',
  'equipo/': '#integrantes',
  'mentoria/': 'estudiantes/',
  'recursos/': 'estudiantes/#recursos',
  'charla/': 'estudiantes/#charla',
  'preguntas/': 'propuesta/#preguntas',
  'contacto/': '#contacto',
};

// Partes que cambiaron de página: quien llega con el enlace viejo, por ejemplo a la portada con #metas, va a la nueva.
export const mudanzas = {
  '': Object.fromEntries(['c-tasc', 'ya-hay', 'talento', 'proponemos', 'metas', 'preguntas', 'fuentes'].map((k) => [k, `propuesta/#${k}`])),
  'estudiantes/': { 'por-que': 'por-que/' },
};
