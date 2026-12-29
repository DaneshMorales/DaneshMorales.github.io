// Textos de la página «Cómo empezar». El material y el colegio están en recursos.mjs.

export const textosEmpezar = {
  titulo: 'Cómo empezar a investigar desde Panamá',
  descripcion:
    'Para estudiantes panameños que quieren investigar en computación e información cuántica: un formulario para contarnos de ti y material gratuito para empezar a estudiar.',

  cuentanos: {
    titulo: 'Cuéntanos de ti',
    texto: [
      'Puedes contactarte con nosotros: cuéntanos acerca de tus intereses y nosotros te podemos orientar.',
      'También somos estudiantes, así que vemos cada caso según el tiempo que tengamos. No podemos prometerte una publicación, una admisión, dinero ni reconocimiento académico.',
    ],
    externo: 'Llenar el formulario', // el botón, si `formulario` lleva una dirección en sitio.mjs
    // Lo que se lee si el navegador no tiene JavaScript
    sin: 'Escríbenos con tu nombre completo, tu universidad y tu carrera, tu nivel de inglés, tu índice académico, lo que te interesa y tu currículum en PDF.',
    campos: {
      nombre: { nombre: 'Nombre completo' },
      universidad: { nombre: 'Universidad donde estudias o estudiaste', opciones: ['Universidad de Panamá', 'Universidad Tecnológica de Panamá', 'Universidad Autónoma de Chiriquí', 'Universidad Santa María La Antigua'] },
      carrera: { nombre: 'Carrera', pista: 'Y el año que cursas, o el año en que te graduaste.' },
      ingles: { nombre: 'Nivel de inglés', opciones: ['Básico', 'Intermedio', 'Avanzado'] },
      indice: { nombre: 'Índice académico', pista: 'Déjalo en blanco si todavía no tienes.' },
      interes: { nombre: '¿Qué te interesa?', pista: 'Un tema de tesis, una materia que te gustó o una pregunta.' },
    },
    curriculum: 'Al enviar se abre tu WhatsApp o tu correo con el mensaje listo. Antes de mandarlo, adjunta tu currículum en PDF.',
    enviar: { whatsapp: 'Enviar por WhatsApp', correo: 'Enviar por correo', copiar: 'Copiar el mensaje' },
    listo: '¿No se abrió? Copia el mensaje y mándalo a',
    copiado: 'Copiado.',
    privacidad: 'Esta página no guarda lo que escribes. El mensaje le llega a Danesh, y lo leemos Danesh y Marc para poder orientarte.',
    // Cómo empieza el mensaje, y su última línea
    saludo: 'Hola. Quiero saber más de la Red Panameña de Computación e Información Cuántica.',
    adjunto: 'Currículum: lo adjunto.',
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
};
