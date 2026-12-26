// Textos de la página «Por carrera» (trato de tú; de usted, solo la parte para quien enseña).
//
// Es para que alguien que nunca ha visto cuántica reconozca una materia suya. Pocas palabras, sin ecuaciones ni
// cifras. Las explicaciones no se escriben aquí: son citas de textos publicados (citas.mjs) o frases que ya están en
// el sitio. Lo que se escribe aquí es lo que hace cada dibujo.
//
// `temas` son los slugs de temas.mjs: de ahí salen el título, la pregunta y, donde se pide, la idea de cada uno.
// 'propio' es la invitación a traer una pregunta. `citas` y `definiciones` son claves de citas.mjs.

export const textosCarreras = {
  titulo: 'Computación cuántica por carrera',
  encabezado: 'Lo que ya estudias sirve para la cuántica',
  descripcion:
    'Para qué sirven en computación cuántica las materias de Matemática y Física de la Universidad de Panamá y las de Ingeniería de la UTP, con animaciones de cinco maneras de construir una computadora cuántica.',
  // La primera frase es del resumen del diálogo del 31 de octubre de 2026.
  entrada:
    'La computación cuántica es un punto de encuentro entre física, matemática, química e ingeniería. Busca tu carrera: cada materia lleva a un dibujo o a un tema de tesis.',

  indice: [
    ['matematica', 'Matemática'],
    ['fisica', 'Física'],
    ['ingenieria', 'Ingeniería'],
    ['computadoras', 'Las cinco computadoras'],
  ],

  rotulos: { tesis: 'Para tu tesis', propio: 'trae tu propia pregunta', empezar: 'Temas de tesis para empezar', definiciones: 'Definiciones en Wikipedia', leer: 'Para leer más', licencia: 'Las citas de Wikipedia se publican con licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>. El signo […] indica un corte.' },

  // --- Matemática -------------------------------------------------------------------------
  matematica: {
    titulo: 'Matemática',
    casa: 'Universidad de Panamá',
    texto: ['Las computadoras cuánticas de hoy cometen demasiados errores. Corregirlos es en buena parte un problema de matemática, y a eso nos dedicamos.'],
    materias: [
      {
        materia: 'Álgebra: el grupo de Pauli',
        texto: 'El cuadrado se voltea de dos maneras, X y Z. Por más que las mezcles, siempre queda en una de las ocho posiciones de la rueda. Un qubit no distingue las que están una frente a la otra, así que quedan cuatro: I, X, Y y Z, las <b>matrices de Pauli</b>. Las ocho posiciones son la mitad del <b>grupo de Pauli</b>; la otra mitad son las mismas, multiplicadas por <var>i</var>.',
        citas: ['grupo', 'pauli'],
        definiciones: ['grupo', 'pauli', 'puerta', 'correccion'],
        figura: {
          dibujo: 'cuadrado',
          titulo: 'Un cuadrado que se voltea',
          descripcion: 'Un cuadrado con la letra P y dos espejos: X, en la diagonal, y Z, horizontal. Al lado, una rueda con las ocho posiciones en que puede quedar, cada una con el nombre de su matriz de Pauli: I, X, Y, Z, I, X, Y, Z. Se pasa de una a la siguiente con X y con Z, por turnos.',
          // Las cuatro, por filas, y lo que le hace cada una a un qubit
          matrices: [['I', ['1', '0', '0', '1'], 'no cambia nada'], ['X', ['0', '1', '1', '0'], 'invierte el bit'], ['Y', ['0', '−i', 'i', '0'], 'invierte los dos'], ['Z', ['1', '0', '0', '−1'], 'invierte el signo']],
          botones: [['X', 'Voltear con X'], ['Z', 'Voltear con Z']],
        },
        temas: ['codigos-css', 'disenos-unitarios'],
      },
      {
        materia: 'Topología general',
        idea: 'codigo-torico',
        definiciones: ['toro', 'homotopia', 'topologia'],
        figura: {
          dibujo: 'rosca',
          titulo: 'Tres curvas sobre una rosca',
          descripcion: 'Una rosca con tres curvas cerradas. La azul es pequeña y se encoge hasta desaparecer. De las dos rojas, una rodea el hueco y la otra rodea el tubo; ninguna se puede encoger.',
          pasos: ['Esta curva se encoge hasta desaparecer.', 'Esta rodea el hueco. No puede desaparecer.', 'Esta rodea el tubo. Tampoco puede.'],
        },
        temas: ['codigo-torico'],
      },
      {
        materia: 'Teoría elemental de números',
        texto: 'Una computadora cuántica lo bastante grande rompería el cifrado RSA, con el que hoy se protegen muchos datos. Ninguna de las actuales puede hacerlo, pero la agencia de normas técnicas de Estados Unidos <a href="https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf">dejará de admitir RSA</a> después de 2035.',
        citas: ['shor'],
        definiciones: ['shor', 'modular', 'rsa'],
        figura: {
          dibujo: 'potencias',
          titulo: 'Un reloj que encuentra factores',
          descripcion: 'Un reloj de quince horas. Se empieza en el 1 y se multiplica siempre por siete: el camino pasa por el 7, el 4 y el 13, y vuelve al 1. Al cerrarse la vuelta aparecen los factores de quince: tres por cinco.',
          pasos: ['Empieza en el 1 y multiplica siempre por el mismo número.', 'Cada vez caes en otra hora del reloj.', 'Al final vuelves al 1. El largo de esa vuelta revela los factores.'],
          casos: ['15', '21', '35'],
          control: 'Prueba con otro número',
        },
        temas: ['propio'],
      },
    ],
    otras: {
      titulo: 'Y otras materias',
      // Una frase que ya está en el sitio, o el slug de un tema, que pone su título y su pregunta
      lista: [
        ['Álgebra lineal', 'Para empezar en información cuántica basta el álgebra lineal: vectores, matrices y valores propios. <a href="{{raiz}}estudiantes/#recursos">Mira un qubit</a>.'],
        ['Teoría de la probabilidad', { tema: 'errores-lectura' }],
        ['Ecuaciones diferenciales', { tema: 'desacoplamiento-dinamico' }],
        ['Teoría de grafos y redes', 'Los errores terminan en puntos de una red. Un algoritmo une esos puntos por el camino más corto, y los errores se cancelan. <a href="{{raiz}}">Mira el mapa de la portada</a>.'],
        ['Estadística', { tema: 'benchmarking-rendimiento' }],
        ['Análisis', { tema: 'medida-haar' }],
      ],
    },
  },

  // --- Física -----------------------------------------------------------------------------
  fisica: {
    titulo: 'Física',
    casa: 'Universidad de Panamá',
    texto: ['Escoge la materia que más te gustó y mira la computadora cuántica que sale de ella.'],
    // Materia y máquinas (`id` de la lista de computadoras; 'computadoras' son todas)
    lista: [
      ['Óptica', ['fotones']],
      ['Física moderna', ['atomos']],
      ['Electromagnetismo', ['iones']],
      ['Física del estado sólido', ['superconductores']],
      ['Física nuclear y física médica', ['rmn']],
      ['Física cuántica', ['computadoras']],
    ],
    todas: 'Las cinco',
    temas: ['desacoplamiento-dinamico', 'subespacios-libres-decoherencia', 'tomografia-qubit'],
  },

  // --- Las cinco computadoras -------------------------------------------------------------
  computadoras: {
    titulo: 'Cinco maneras de construir una computadora cuántica',
    citas: ['qubit'],
    texto: 'Cada máquina hace sus qubits con algo distinto. En los dibujos, el 0 es blanco y el 1 es rojo; una nube con los dos colores es una superposición.',
    definiciones: ['qubit', 'superposicion', 'entrelazamiento'],
    lista: [
      {
        id: 'superconductores', dibujo: 'superconductores', animacion: 'transmon',
        nombre: 'Superconductores',
        citas: ['superconductores'],
        definiciones: ['superconductividad', 'josephson'],
        descripcion: 'A la izquierda, un chip con dos placas de metal unidas por una pieza muy fina, y un cable por donde llegan los pulsos. A la derecha, una nube de puntos en un valle con dos escalones, el 0 y el 1. La nube está entre los dos.',
        letreros: { circuito: 'circuito', energia: 'energía' },
        pasos: ['En reposo, el circuito está en 0.', 'Un pulso de microondas lo sube al 1.', 'Con medio pulso queda en una mezcla de los dos.'],
        leer: ['A quantum engineer’s guide to superconducting qubits', 'P. Krantz y otros', '1904.06560'],
      },
      {
        id: 'iones', dibujo: 'iones', animacion: 'iones',
        nombre: 'Iones atrapados',
        citas: ['iones'],
        definiciones: ['trampa', 'ion', 'laser'],
        descripcion: 'Cinco iones flotan en fila sobre un chip. Dos rayos láser caen sobre dos de ellos, que quedan mitad blancos y mitad rojos.',
        letreros: { chip: 'chip' },
        pasos: ['Los iones flotan en fila, todos en 0.', 'Dos láseres tocan a dos de ellos. La fila se mueve y los dos quedan entrelazados.', 'Con más luz, los que están en 1 brillan. Los entrelazados siempre salen iguales.'],
        leer: ['Trapped-ion quantum computing: Progress and challenges', 'C. D. Bruzewicz y otros', '1904.04178'],
      },
      {
        id: 'atomos', dibujo: 'atomos', animacion: 'atomos',
        nombre: 'Átomos neutros',
        citas: ['atomos'],
        definiciones: ['pinzas', 'rydberg'],
        descripcion: 'Una cuadrícula de pinzas de luz. En el centro, dieciséis átomos se acercaron de dos en dos y un láser entrelaza todas las parejas a la vez.',
        letreros: {},
        pasos: ['Las pinzas atrapan átomos, pero quedan huecos.', 'Las pinzas mueven los átomos hasta llenar los huecos.', 'Se acercan de dos en dos y un láser entrelaza todas las parejas a la vez.'],
        leer: ['Quantum computing with neutral atoms', 'L. Henriet y otros', '2006.12326'],
      },
      {
        id: 'fotones', dibujo: 'fotones', animacion: 'fotones',
        nombre: 'Fotones',
        citas: ['fotones'],
        definiciones: ['foton', 'divisor', 'interferometro'],
        descripcion: 'Un chip con dos caminos de luz que se acercan, se separan y se vuelven a acercar. Un fotón va repartido entre los dos. Al final de cada camino hay un detector, y un punto por cada fotón que llegó.',
        letreros: {},
        pasos: ['Un solo fotón se reparte entre los dos caminos. Al juntarse, sale siempre por abajo.', 'Si un camino se retrasa lo justo, sale siempre por arriba.', 'Si se retrasa la mitad, sale por un lado o por el otro, al azar.'],
        control: { titulo: 'Retrasa un camino', inicio: 'Muévelo y mira por dónde salen.', frases: ['Todos salen por abajo.', 'Casi todos salen por abajo.', 'Salen por los dos lados, al azar.', 'Casi todos salen por arriba.', 'Todos salen por arriba.'] },
        leer: ['Photonic quantum information processing: a concise review', 'S. Slussarenko y G. J. Pryde', '1907.06331'],
      },
      {
        id: 'rmn', dibujo: 'rmn', animacion: 'rmn',
        nombre: 'Resonancia magnética nuclear',
        citas: ['rmn'],
        definiciones: ['resonancia', 'espin'],
        descripcion: 'Un imán y, en el centro, una muestra rodeada por una bobina. Una flecha gira inclinada. En una pantalla se ve la señal de radio, una onda que se va apagando.',
        letreros: { iman: 'imán', senal: 'señal de radio' },
        pasos: ['Un imán alinea los núcleos de una molécula. Cada uno es un qubit.', 'Un pulso de radio los inclina: quedan en una mezcla.', 'Al girar mandan una señal de radio, que se va apagando.'],
        leer: ['NMR techniques for quantum control and computation', 'L. M. K. Vandersypen e I. L. Chuang', 'quant-ph/0404064'],
      },
    ],
    mas: 'Hay más maneras. Una, con <a href="{{raiz}}#c-tasc">qubits de silicio</a>, está en la portada.',
  },

  // --- Ingeniería -------------------------------------------------------------------------
  ingenieria: {
    titulo: 'Ingeniería',
    casa: 'Universidad Tecnológica de Panamá',
    // De la portada, donde están las fuentes
    texto: ['El Centro de Tecnología Avanzada de Semiconductores (C-TASC), con sede en la UTP, abrió en febrero de 2026 un laboratorio para diseñar chips. Con esa misma tecnología <a href="{{raiz}}#c-tasc">se hacen qubits</a>, las piezas de una computadora cuántica.'],
    figura: {
      dibujo: 'nevera',
      materia: 'Microondas: el cable que llega al qubit',
      texto: 'Los pulsos bajan al qubit por un cable, y con ellos baja ruido. En cada piso de la nevera, un atenuador frena casi todo.',
      citas: ['entorno'],
      definiciones: ['microondas', 'atenuador', 'cero'],
      titulo: 'Un cable que baja por la nevera',
      descripcion: 'Un cable baja desde la temperatura ambiente hasta un qubit, por tres pisos cada vez más fríos. El ruido son puntos rojos. En cada piso un atenuador frena casi todos, y el qubit queda azul, sin errores.',
      rotulos: { ruido: 'ruido', qubit: 'qubit', pisos: ['temperatura ambiente', 'frío', 'más frío', 'casi el cero absoluto'] },
      control: 'Quita un atenuador',
      filtros: ['Arriba', 'Medio', 'Abajo'],
      avisos: ['Con los tres, el qubit está tranquilo.', 'Se cuela ruido y el qubit se equivoca a veces.', 'Con tanto ruido, el qubit no sirve.'],
    },
    otras: {
      titulo: 'Según tu ingeniería',
      // Programa, a dónde va (una máquina, la nevera o un tema) y materias que lo preparan
      lista: [
        ['Eléctrica y electrónica', ['superconductores'], 'Circuitos, Teoría electromagnética'],
        ['Electrónica y telecomunicaciones', ['fotones', 'nevera'], 'Comunicaciones ópticas, Microondas'],
        ['Mecánica y electromecánica', ['nevera'], 'Termodinámica, Transferencia de calor'],
        ['Control y automatización', [{ tema: 'desacoplamiento-dinamico' }], 'Fundamentos de control, Control en tiempo discreto'],
        ['Sistemas y computación', [{ tema: 'codigo-repeticion-ibm' }], 'Lenguaje de programación, Estructuras discretas'],
      ],
    },
    nevera: 'La nevera',
    temas: ['codigo-repeticion-ibm', 'errores-lectura', 'desacoplamiento-dinamico'],
  },

  profesores: {
    titulo: 'Para quien enseña estas materias',
    texto: ['Puede usar estos dibujos en clase. Si un estudiante quiere hacer su tesis, ponemos <a href="{{raiz}}temas/">el tema</a>, las lecturas y una reunión cada semana o cada dos; el asesor oficial es un profesor de su universidad.'],
  },
};
