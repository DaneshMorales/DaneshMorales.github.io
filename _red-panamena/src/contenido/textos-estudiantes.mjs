// Textos de la página «Cómo empezar» (trato de tú).

export const textosEstudiantes = {
  titulo: 'Cómo empezar a investigar desde Panamá',
  descripcion:
    'Guía para estudiantes panameños que quieren investigar en física, matemática o computación cuántica: cómo empezar, convocatorias con sus fechas y material gratuito.',
  entrada:
    'Si te gustan la física o la matemática, no las descartes porque te digan que no dan trabajo: abren muchas puertas. Y se puede empezar a investigar en la licenciatura, sin salir del país. Aquí están los primeros pasos, las convocatorias con sus fechas y material gratuito.',

  empezar: {
    titulo: 'Cuatro pasos para arrancar',
    pasos: [
      {
        titulo: '<a href="#contacto">Escríbenos</a>, aunque no tengas tema',
        texto: 'Cuéntanos qué materias llevaste y qué te interesa. Te contestamos con una o dos lecturas para empezar.',
      },
      {
        titulo: 'Haz algo pequeño',
        texto: 'Lee una sección de un artículo o repite una simulación. En unas semanas sabrás si te gusta, y nosotros sabremos si te podemos ayudar.',
      },
      {
        titulo: 'Junta a otras dos personas y a un profesor',
        texto: 'En la UP, tres estudiantes y un profesor pueden inscribir un <a href="https://vicinvestigacion.up.ac.pa/sites/vicinvestigacion/files/2024-09/Reglamento%20General%20del%20Programa%20de%20Semilleros%20de%20Investigaci%C3%B3n%20CGU_N%C2%B02-23.pdf">semillero de investigación</a> en cualquier época del año. En la UTP pueden formar una <a href="https://utp.ac.pa/liderazgo-agrupaciones-estudiantiles">agrupación estudiantil</a>.',
      },
      {
        titulo: 'Conviértelo en tesis',
        texto: 'El <a href="https://www.up.ac.pa/sites/default/files/2019-03/Reglamento%20de%20Trabajo%20de%20Graduaci%C3%B3n.pdf">reglamento de la UP</a> y el <a href="https://utp.ac.pa/sites/default/files/documentos/2026/pdf/utp-estatuto-universitario-modificado-cgu-8-5-2025.pdf">estatuto de la UTP</a> (artículo 225) admiten tesis teóricas. La dirige un profesor de tu universidad; te ayudamos a explicarle el tema y seguimos contigo mientras la escribes. Mira los <a href="{{raiz}}temas/">temas que podemos supervisar</a>.',
      },
    ],
  },

  ofrecemos: {
    titulo: 'Lo que puedes esperar de nosotros',
    texto: [
      'Te ayudamos a escoger y recortar una pregunta, a encontrar lecturas y a revisar tus avances, por videollamada o por correo. No cobramos.',
      'También somos estudiantes, así que vemos cada caso según el tiempo que tengamos. No podemos prometerte una publicación, una admisión, dinero ni reconocimiento académico.',
    ],
  },

  convocatorias: {
    titulo: 'Convocatorias, por fecha',
    proxima: 'Próxima convocatoria', // en la puerta de la portada
    oficial: 'Página oficial',
    texto: ['Revisadas el 25 de diciembre de 2026; las horas son de Panamá. Confirma siempre en la página oficial, porque las fechas cambian.'],
  },

  recursos: {
    titulo: 'Para estudiar por tu cuenta',
    texto: ['Para empezar en información cuántica basta el álgebra lineal: vectores, matrices y valores propios. La mecánica cuántica se aprende en el camino.'],
    qubit: {
      titulo: 'Un qubit es un vector',
      descripcion: 'A la izquierda, una flecha de largo uno entre dos ejes, llamados 0 y 1, con sus dos componentes marcadas. A la derecha, el resultado de medir cien veces: la parte de ceros y la de unos se acercan al cuadrado de cada componente.',
      rotulos: ['El estado', 'Cien medidas'],
      leyenda: 'Al medir un qubit sale 0 o 1. La probabilidad de cada uno es el cuadrado de la componente de la flecha en ese eje. Las rayas marcan esa predicción; cada punto es una medida, con el qubit preparado otra vez.',
      control: 'Mueve la flecha',
      salio: ['Salió 0', 'Salió 1'],
    },
  },

  colegio: {
    titulo: 'Si todavía estás en el colegio',
    texto: ['No hace falta saber qué vas a estudiar. Si te gusta resolver problemas, empieza por aquí. Y si eres docente y quieres que hablemos con tu grupo, <a href="#contacto">escríbenos</a>.'],
  },

  volver: {
    titulo: 'Si estás afuera',
    texto: ['Si haces un posgrado en física o matemática y te gustaría orientar a estudiantes de Panamá en tu área, <a href="#contacto">escríbenos</a>. Nos falta sobre todo gente de áreas distintas de la cuántica.'],
  },

  consejos: { titulo: 'Consejos para la primera tesis' },

  charla: {
    titulo: 'Diálogo sobre el desarrollo de oportunidades de investigación teórica en&nbsp;Panamá',
    texto: ['Fue el 31 de octubre de 2026 y está en YouTube: 35 minutos de exposición y casi 40 de preguntas. Salta a la parte que te interese.'],
    pdf: 'Resumen del diálogo en dos páginas',
  },
};
