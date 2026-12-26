// Textos de la portada, escritos para profesores y autoridades (trato de usted).
// Las citas [[clave]] remiten a fuentes.mjs. {{raiz}} es la raíz del sitio.

export const propuesta = {
  descripcion:
    'Panamá tiene estudiantes con talento, profesores que ya publican en cuántica y un centro nacional de semiconductores. Una propuesta para que se investigue más, desde la licenciatura.',

  titulo: 'Panamá tiene con qué hacer investigación cuántica',
  entrada:
    'Hay estudiantes con talento para la física y la matemática, profesores que ya publican en cuántica y un centro nacional de semiconductores. Proponemos una red que los junte, para que investigar desde la licenciatura sea aquí tan normal como en otros países.',
  enlaces: { contacto: 'Escríbanos', temas: 'Temas de tesis', porque: 'Por qué estudiar cuántica', propuesta: 'La propuesta en dos páginas' },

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

  silicio: {
    titulo: 'El C-TASC le abre a Panamá una&nbsp;puerta a la cuántica',
    chip: 'Panamá ya decidió entrar en la industria de los semiconductores. El <strong>Centro de Tecnología Avanzada de Semiconductores (C-TASC)</strong>, con sede en la UTP,[[ctasc]] abrió en febrero de 2026 un laboratorio para diseñar chips.[[laboratorio]] En octubre se graduaron las primeras doce personas de su curso de circuitos, cuatro de ellas profesores: 610 horas, desde la física de los dispositivos hasta un diseño completo.[[mixed]] Para 2027 la SENACYT anunció cerca de 40 becas en esta área.[[foro]]',
    qubit: 'Con esa misma tecnología se hacen qubits, las piezas de una computadora cuántica. En un transistor, una compuerta de metal deja pasar o detiene a muchos electrones. En un qubit de silicio, compuertas parecidas atrapan a uno solo. En 2025, un equipo de Australia y Bélgica publicó en <cite>Nature</cite> qubits hechos en una línea de fabricación de chips: aciertan más del 99&nbsp;% de las operaciones.[[espin]]',
    transistor: {
      titulo: 'Un transistor, la pieza de un chip',
      descripcion: 'Corte de un transistor: una compuerta de metal sobre silicio. Con la compuerta encendida, muchos electrones pasan de un lado al otro. Apagada, se detienen.',
      leyenda: 'Con la compuerta encendida, los electrones pasan. Apagada, se detienen. Un chip moderno tiene miles de millones de estos interruptores.',
      rotulos: { compuerta: 'compuerta', silicio: 'silicio' },
    },
    qubits: {
      titulo: 'Dos qubits de silicio',
      descripcion: 'Corte de un dispositivo con tres compuertas de metal sobre silicio. Bajo cada una de las compuertas de los lados hay un electrón, dibujado como una nube de puntos. La del centro es una barrera entre los dos.',
      leyenda: 'Cada nube es un solo electrón, y su color es su estado. Al abrir la compuerta del centro, los dos intercambian su estado: esa es una operación de una computadora cuántica.',
      rotulos: { barrera: 'compuerta del centro', silicio: 'silicio', escala: '50 nanómetros' },
      control: 'Compuerta del centro',
      extremos: ['cerrada', 'abierta'],
      estados: {
        guarda: 'Cerrada: cada electrón guarda su estado.',
        cambia: 'Abierta: los dos electrones están intercambiando su estado.',
        enlazados: 'Se cerró a mitad del intercambio: los dos electrones quedaron entrelazados.',
      },
      nota: 'Las nubes salen de resolver la ecuación de Schrödinger en una dimensión, con números típicos del silicio.[[burkard]] La profundidad está exagerada. Un segundo en la pantalla son diez nanosegundos en el chip.',
    },
    propuesta: {
      titulo: 'Lo que quisiéramos hacer con el C-TASC',
      texto: [
        'La estrategia nacional de semiconductores ya cuenta la información cuántica entre las tecnologías ligadas a esta industria.[[estrategia]] Para llegar ahí hacen falta dos clases de gente: la que sabe hacer un chip y la que sabe qué calcular con él. El C-TASC ya está formando a la primera. La segunda sale de las carreras de física y de matemática, y ahí queremos ayudar.',
        'Esto es lo que quisiéramos conversar con el C-TASC, la UTP y la SENACYT:',
      ],
      lista: [
        'Un curso corto de computación cuántica para quienes se están formando en semiconductores. Ya hay interés: en agosto, los participantes de un curso del C-TASC propusieron ese tema, entre otros, para el siguiente.[[deepdive]]',
        'Visitas al laboratorio para estudiantes de física y matemática de todo el país, para que vean dónde se usa lo que estudian.',
        'Más adelante, investigación experimental en la UTP con qubits hechos de semiconductores.',
      ],
    },
  },

  yaHay: {
    titulo: 'En Panamá ya se trabaja en cuántica',
    lista: [
      {
        titulo: 'En la Universidad de Panamá',
        texto: 'El grupo de Óptica Cuántica y Física de la Materia Condensada[[qomp]] publicó en agosto de 2026 un artículo en <cite>Physical Review B</cite> que los editores destacaron. Su primer autor hizo ese trabajo como estudiante de licenciatura.[[prb]] En la misma universidad se estudian moléculas magnéticas que podrían guardar información cuántica.[[biard]]',
      },
      {
        titulo: 'En la UTP y la UNACHI',
        texto: 'Las dos participan desde octubre de 2026 en QC3AI-LA, un proyecto con fondos europeos en el que doce universidades de Europa y América Latina prepararán cursos de computación cuántica.[[qc3ai]]',
      },
      {
        titulo: 'En las aulas',
        texto: 'Física Cuántica es obligatoria en la licenciatura en Física de la UP[[planup]] y en la maestría de la UTP.[[planutp]] Para practicar, IBM presta sus computadoras cuánticas por internet, sin costo, a grupos de 5 a 100 estudiantes.[[ibm]]',
      },
      {
        titulo: 'Y en la región',
        texto: 'Costa Rica reunió este año en Golfito, cerca de la frontera, a estudiantes de once universidades en una escuela de tecnologías cuánticas.[[golfito]] Chile publicó en diciembre de 2025 una estrategia nacional para la cuántica, después de financiar más de 300 proyectos de investigación desde 1983.[[chile]]',
      },
    ],
  },

  talento: {
    titulo: 'Por qué hace falta una red',
    antes: [
      'En Panamá hay mucha gente con talento para la física y la matemática. También hay un estigma: que estudiarlas no da para vivir. Muchos las descartan por eso, y a los que se animan les cuesta encontrar con quién investigar. En 2022, la UP graduó a 43 licenciados en Matemática y a 5 en Física.[[graduadosup]]',
      'De los de Matemática que la universidad encuestó dos años después, trabajaba el 82&nbsp;%; el promedio de todas las carreras fue 66&nbsp;%.[[ocupacion]] Enseñar es una salida, y el país necesita buenos profesores. No es la única: en Estados Unidos, donde se mide cada año, más de la mitad de los recién graduados de física que consiguen trabajo lo hacen en una empresa privada, y el campo más común es la ingeniería.[[aip]] Quien aprende a plantear un modelo y a demostrar cuándo falla puede trabajar en chips, energía, finanzas o robótica.',
      'Otros países pequeños apostaron por esto hace tiempo. Uruguay, con menos habitantes que Panamá, creó en 1986 un programa para sus ciencias básicas. Al año siguiente reunía a 155 investigadores; hoy pasan de 1,300.[[pedeciba]] La diferencia se nota en lo que se publica:',
    ],
    grafico: {
      titulo: 'Artículos científicos con algún autor en el país',
      fuente: '[[nsf]]',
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

  proponemos: {
    titulo: 'Qué proponemos',
    texto: ['Queremos animar a más gente a estudiar física y matemática, ayudar a que se enseñen mejor y formar grupos que investiguen, sobre todo en computación cuántica.'],
    lista: [
      {
        titulo: 'Tesis de licenciatura',
        texto: 'Podemos supervisar catorce temas de computación cuántica. Ponemos el tema, las lecturas y una reunión cada semana o cada dos; el asesor oficial es un profesor de la universidad del estudiante. <a href="{{raiz}}temas/">Ver los temas</a>',
      },
      {
        titulo: 'Grupos de lectura',
        texto: 'Tres o cuatro estudiantes y un profesor leen un artículo reciente durante un semestre, con nosotros por videollamada. En la UP pueden inscribirse como semillero de investigación.[[semilleros]]',
      },
      {
        titulo: 'Charlas en universidades y colegios',
        texto: 'Para que un estudiante de David, de Chitré o de San Miguelito sepa que la física y la matemática también son una carrera, y conozca a gente que vive de eso.',
      },
      {
        titulo: 'Puertas afuera, y de regreso',
        texto: 'Ayudamos a buscar pasantías, becas y posgrados en otros países, y a que quien se va siga trabajando con Panamá desde allá.',
      },
    ],
    cierre: [
      'Fuera de la cuántica también hay ideas que se pueden realizar, en sistemas dinámicos, control, geometría diferencial y matemática pura. Podemos apoyarlas, pero no supervisarlas, porque no son nuestra especialidad.',
      'No cobramos. Cuántas tesis podemos supervisar depende del semestre: escríbanos y lo vemos.',
    ],
  },

  integrantes: {
    titulo: 'Estudiantes e investigadores',
    texto: ['Estas son las personas de la red por ahora. Si usted estudia o investiga en cuántica, en Panamá o afuera, y quiere sumarse, escríbanos.'],
  },

  metas: {
    titulo: 'Adónde queremos llegar',
    texto: ['Estas son metas. Para cumplirlas hacen falta profesores, autoridades e instituciones que quieran construirlas con nosotros.'],
    descripcion: 'Mapa de Panamá con las metas. En 2027, un punto en la ciudad de Panamá. En 2030, líneas que unen Panamá con Colón, Penonomé, Chitré, Santiago y David. En 2036, líneas que salen del país y regresan.',
    etapas: [
      {
        anio: '2027',
        titulo: 'Las primeras tesis',
        texto: 'Y un grupo de lectura con estudiantes de la UP y de la UTP.',
      },
      {
        anio: '2030',
        titulo: 'Una red en varias provincias',
        texto: 'Profesores y estudiantes que publican juntos desde Panamá, y relación con empresas e institutos de afuera, como IBM, que reciban a nuestros estudiantes.',
      },
      {
        anio: '2036',
        titulo: 'Un centro de investigación teórica',
        texto: 'En cuántica, física y matemática, reconocido en la región, con puestos para quien se formó afuera y quiere volver, y con congresos internacionales de cuántica. Reunir gente aquí es fácil: desde Tocumen se vuela a más de noventa destinos internacionales.[[tocumen]]',
      },
    ],
  },

  preguntas: {
    titulo: 'Preguntas frecuentes',
    lista: [
      {
        pregunta: '¿Para qué sirve una computadora cuántica?',
        respuesta: 'Se espera que ayude a calcular cómo se comportan moléculas y materiales, algo que a las computadoras comunes les cuesta mucho.[[materiales]] También se sabe que una lo bastante grande rompería el cifrado RSA, con el que hoy se protegen muchos datos. Ninguna de las actuales puede hacerlo, pero la agencia de normas técnicas de Estados Unidos dejará de admitir RSA después de 2035.[[nist]]',
      },
      {
        pregunta: '¿No es muy pronto para apostar por la cuántica?',
        // Las cifras salen de publicaciones.mjs y de la página de estudiantes: si cambian allá, hay que cambiarlas aquí.
        respuesta: 'Las máquinas de hoy cometen demasiados errores, y todavía no se ha demostrado que resuelvan un problema práctico mejor que una computadora común.[[brechas]] Corregir esos errores es en buena parte un problema de matemática, y a eso nos dedicamos. Otros países ya se preparan: en 2025 salieron 8,592 artículos sobre el tema, con autores de 107 países y territorios,[[openalex]] y las empresas recibieron 10,885 millones de dólares.[[qir]] Formar a un investigador toma unos diez años, así que la gente que Panamá necesite en 2036 tendría que empezar pronto. <a href="{{raiz}}estudiantes/#por-que">Ver los datos año por año</a>',
      },
      {
        pregunta: '¿Por qué en Panamá?',
        respuesta: 'Por su posición y por lo que ya tiene. Por aguas panameñas pasan siete sistemas de cables submarinos,[[cables]] y en diciembre de 2026 Google y una empresa panameña empezaron a instalar otro, que sale de Colón.[[alisios]] La información cuántica también puede viajar por fibra: entre Sicilia y Malta ya se repartieron fotones entrelazados por 96 kilómetros de cable submarino.[[fibra]] El C-TASC ya forma gente en semiconductores, y los bancos tendrán que cambiar su cifrado. Con gente preparada, Panamá puede llegar a ser una potencia regional.',
      },
      {
        pregunta: '¿Qué gana la universidad?',
        respuesta: 'Tesis que pueden terminar en un artículo internacional, estudiantes mejor preparados para un posgrado y profesores con más ayuda para investigar. Con el tiempo, también nombre: congresos, visitantes y proyectos con otros países.',
      },
      {
        pregunta: '¿Qué tiene que poner?',
        respuesta: 'Un profesor que acepte ser el asesor oficial. Los reglamentos de la UP[[tesisup]] y de la UTP[[estatutoutp]] ya admiten tesis teóricas, y en la UP esas horas le cuentan como labor académica a un profesor de tiempo completo. Para empezar no hay que comprar equipo ni firmar un convenio.',
      },
      {
        pregunta: '¿Hace falta una computadora cuántica?',
        respuesta: 'No. Los temas se trabajan con lápiz, papel y una laptop. Si conviene probar algo en una máquina real, se usan las de IBM por internet.',
      },
      {
        pregunta: '¿Y si los estudiantes se van y no vuelven?',
        respuesta: 'Algunos se irán, y es bueno que se formen donde puedan. Para que vuelvan tiene que haber aquí dónde investigar. Es lo que la OCDE le aconseja a Panamá para los semiconductores: formar gente y, a la vez, abrir investigación y empresas donde pueda trabajar.[[ocde]]',
      },
      {
        pregunta: '¿Qué debe saber un estudiante para empezar?',
        respuesta: 'Álgebra lineal y algo de programación. Lo mejor es empezar en segundo o tercer año; la mecánica cuántica se aprende en el camino. En Matemática, Física e Ingeniería hay otras materias que ayudan: <a href="{{raiz}}carreras/">para qué sirve cada una</a>.',
      },
      {
        pregunta: '¿Y los grupos que ya existen?',
        respuesta: 'Nos sumamos a ellos. Si un estudiante ya trabaja con un grupo de su universidad, ayudamos desde afuera con lecturas, programas o revisión.',
      },
    ],
  },
};
