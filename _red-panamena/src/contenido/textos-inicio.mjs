// Textos de la portada (trato de usted). Es corta a propósito: qué es esto, a dónde ir y quiénes somos.
// El nombre de cada página y la frase que la acompaña están en sitio.mjs; las personas, en integrantes.mjs.
// {{raiz}} es la raíz del sitio.

export const textosInicio = {
  descripcion:
    'Panamá tiene estudiantes con talento, profesores que ya publican en cuántica y un centro nacional de semiconductores. Una propuesta para que se investigue más, desde la licenciatura.',

  titulo: 'Panamá tiene con qué hacer investigación cuántica',
  entrada:
    'Hay estudiantes con talento para la física y la matemática, profesores que ya publican en cuántica y un centro nacional de semiconductores. Proponemos una red que los junte, para que investigar desde la licenciatura sea aquí tan normal como en otros países.',

  correccion: {
    titulo: 'Cómo se corrigen los errores de una computadora cuántica',
    descripcion:
      'Una red de puntos con la forma de Panamá. Algunas líneas rojas unen puntos vecinos: son qubits que fallaron. En los extremos de cada cadena roja se enciende un punto, y un camino azul une esos extremos para corregir el error.',
    pasos: [
      'Cada línea entre dos puntos es un qubit. Las rojas son las que fallaron.',
      'Mirar un qubit daña su información, así que solo se revisan los puntos. Se encienden donde termina cada cadena de errores.',
      'Un algoritmo une esos puntos por el camino más corto, y los errores se cancelan.',
    ],
    invitacion: 'Toque el mapa para dañar un qubit, o use el botón.',
    provocar: 'Provocar un error',
  },

  // Los dos grupos de puertas a las otras páginas; también son los botones del principio
  puertas: { estudiantes: 'Para estudiantes', universidades: 'Para profesores y autoridades' },

  integrantes: {
    titulo: 'Estudiantes e investigadores',
    texto: ['Estas son las personas de la red por ahora. Si usted estudia o investiga en cuántica, en Panamá o afuera, y quiere sumarse, <a href="#contacto">escríbanos</a>.'],
  },
};
