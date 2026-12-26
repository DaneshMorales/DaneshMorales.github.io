// Configuración general. Todas las páginas toman de aquí el nombre, el dominio,
// el menú y las redirecciones.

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
  revisado: '2026-12-26',

  // Invitación a un grupo de WhatsApp. Vacío = no se muestra ningún enlace.
  whatsapp: '',
};

// Menú. `ruta` es relativa a la raíz del sitio.
export const navegacion = [
  { ruta: '', texto: 'La propuesta' },
  { ruta: 'temas/', texto: 'Temas de tesis' },
  { ruta: 'carreras/', texto: 'Por carrera' },
  { ruta: 'estudiantes/', texto: 'Para estudiantes' },
];

// Direcciones de la versión anterior, que ya circulan por WhatsApp y correo:
// cada una lleva a la parte equivalente del sitio nuevo.
export const redirecciones = {
  'vision/': '',
  'equipo/': '#integrantes',
  'mentoria/': 'estudiantes/',
  'recursos/': 'estudiantes/#recursos',
  'charla/': 'estudiantes/#charla',
  'preguntas/': '#preguntas',
  'contacto/': '#contacto',
};
