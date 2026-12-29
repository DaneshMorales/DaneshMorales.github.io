// Textos de la portada: qué es esto, qué queremos lograr, a dónde ir y quiénes somos.
// El nombre de cada página y la frase que la acompaña están en sitio.mjs; las personas, en integrantes.mjs.
// {{raiz}} es la raíz del sitio.

export const textosInicio = {
  titulo: 'Panamá tiene gran potencial para las ciencias cuánticas',
  entrada:
    'En Panamá hay estudiantes con talento para la física y la matemática. La computación e información cuántica es un área con un futuro prometedor, interesante y accesible para estudiantes de física, matemática e ingeniería: se puede empezar a investigar desde la licenciatura, sin laboratorio y sin salir del país.',
  botones: { oportunidades: 'Oportunidades para estudiantes', participar: 'Cuéntanos de ti' },

  // El mapa de puntos es una curiosidad: solo lleva una línea
  correccion: {
    titulo: 'Cómo se corrigen los errores de una computadora cuántica',
    descripcion:
      'Una red de puntos con la forma de Panamá. Algunas líneas rojas unen puntos vecinos: son qubits que fallaron. En los extremos de cada cadena roja se enciende un punto, y un camino azul une esos extremos para corregir el error.',
    invitacion: 'Una curiosidad: toca el mapa y verás cómo se corrige un error cuántico.',
    provocar: 'Provocar un error',
  },

  metas: {
    titulo: 'Adónde queremos llegar',
    texto: ['Queremos crear en Panamá una red de investigación en computación e información cuántica, donde los panameños puedan colaborar entre sí desde cualquier provincia, y ampliarla para colaborar con instituciones y empresas de otros países.'],
    descripcion: 'Mapa de Panamá con siete puntos unidos por líneas: Panamá, Colón, Penonomé, Chitré, Los Santos, Santiago y David. Otras líneas salen del país y regresan.',
  },

  talento: {
    titulo: 'Por qué hace falta una red',
    texto: [
      'En Panamá hay mucha gente con talento para la física y la matemática. También hay un estigma: que estudiarlas no da para vivir. Muchos las descartan por eso, y a los que se animan les cuesta encontrar con quién investigar. En 2022, la Universidad de Panamá graduó a <a href="https://www.up.ac.pa/sites/default/files/2024-01/cuadro-20-BOL-102_0.pdf">43 licenciados en Matemática y a 5 en Física</a>.',
      'Otros países pequeños apostaron por esto hace tiempo. Uruguay, con menos habitantes que Panamá, creó en 1986 un programa para sus ciencias básicas. Al año siguiente reunía a 155 investigadores; <a href="https://www.gub.uy/presidencia/comunicacion/noticias/ciencia-pedeciba-40-aniversario-mahia-mec">hoy pasan de 1,300</a>. La diferencia se nota en lo que se publica:',
    ],
    grafico: {
      titulo: 'Artículos científicos con algún autor en el país',
      fuente: 'Fuente: <a href="https://ncses.nsf.gov/pubs/nsb20257/data">National Science Board</a>, con datos de Scopus.',
      desde: 2014,
      hasta: 2023,
      paises: ['Panamá', 'Costa Rica', 'Uruguay'],
      // Artículos de cada año, por país. La barra es la suma.
      grupos: [
        {
          nombre: 'Matemática y estadística',
          series: [
            [0, 1, 1, 2, 0, 0, 3, 4, 3, 3],
            [8, 9, 10, 24, 20, 18, 24, 28, 28, 30],
            [39, 37, 41, 57, 39, 62, 46, 50, 49, 47],
          ],
        },
        {
          nombre: 'Física',
          series: [
            [7, 5, 5, 4, 9, 26, 13, 15, 10, 16],
            [31, 26, 37, 45, 38, 32, 30, 38, 43, 30],
            [68, 94, 86, 78, 82, 101, 78, 92, 89, 71],
          ],
        },
      ],
    },
  },

  puertas: { titulo: 'Por dónde seguir' },

  integrantes: {
    titulo: 'Estudiantes e investigadores',
    texto: ['Estas son las personas de la red por ahora. Si estudias o investigas en cuántica, en Panamá o afuera, y quieres sumarte, <a href="#contacto">escríbenos</a>.'],
  },
};
