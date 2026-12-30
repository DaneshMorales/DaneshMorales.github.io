// Textos de la guía en PDF «Temas de investigación» (npm run pdf). Dice en pocas palabras de qué trata cada tema, qué
// materias ayudan y con qué nombres buscarlo. No repite la página ni desglosa los proyectos: eso se conversa con cada
// estudiante y su profesor. Los títulos salen de temas.mjs y abren el tema en la página, donde están las lecturas; los
// cursos salen de recursos.mjs.

export const pdfTemas = {
  titulo: 'Temas de investigación en computación e información cuántica',
  bajada: 'Nueve ideas para estudiantes de Matemática, Física e Ingeniería en Panamá',
  entrada: 'Con cualquiera de estos temas se puede escribir una tesis, o empezar a investigar por curiosidad. No hace falta un laboratorio: se trabajan con papel y una laptop. La cuántica básica se aprende por el camino, con los cursos gratuitos que están al final.',

  materias: {
    titulo: 'Las materias que ayudan',
    texto: 'Busca las que ya llevaste. El álgebra lineal sirve en todos los temas. Toca un título para abrir el tema en la página, con sus lecturas.',
    tema: 'Tema',
    lista: { algebra: 'Álgebra lineal', grupos: 'Grupos', probabilidad: 'Probabilidad y estadística', programacion: 'Programación', cuantica: 'Mecánica cuántica' },
  },

  buscar: 'Para buscar',
  // `ayudan`: claves de materias.lista. `buscar`: los nombres técnicos, para dar con el tema en internet o reconocerlo.
  temas: {
    'codigos-css': {
      ayudan: ['algebra', 'grupos', 'programacion'],
      texto: 'El código de Hamming encuentra y arregla un bit dañado. Dos códigos como ese, si encajan bien, forman uno que protege qubits. Así se construyó uno de los primeros códigos cuánticos, el de Steane.',
      buscar: 'códigos CSS, código de Steane, estabilizadores',
    },
    'medida-haar': {
      ayudan: ['algebra', 'probabilidad', 'programacion'],
      texto: 'Muchos experimentos piden una operación cuántica escogida al azar. Primero hay que decidir qué quiere decir «al azar» cuando hay infinitas para escoger, y después programarlo bien.',
      buscar: 'medida de Haar, matrices unitarias al azar, descomposición QR',
    },
    'disenos-unitarios': {
      ayudan: ['algebra', 'grupos', 'probabilidad'],
      texto: 'Un promedio sobre infinitas operaciones se puede calcular, a veces, con solo 4 o 24 bien escogidas. El tema explica por qué.',
      buscar: 'diseños unitarios (<em lang="en">unitary designs</em>), grupo de Pauli, grupo de Clifford',
    },
    'subespacios-libres-decoherencia': {
      ayudan: ['algebra', 'cuantica'],
      texto: 'Si el mismo ruido afecta a dos qubits, la diferencia entre ellos no cambia. En esa diferencia se puede guardar información sin tener que corregirla.',
      buscar: 'subespacios libres de decoherencia (<em lang="en">decoherence-free subspaces</em>), ruido colectivo',
    },
    'desacoplamiento-dinamico': {
      ayudan: ['algebra', 'programacion', 'cuantica'],
      texto: 'Un pulso en el momento justo deshace parte de lo que hizo el ruido. Es la misma idea del eco que se usa en la resonancia magnética de los hospitales.',
      buscar: 'desacoplamiento dinámico (<em lang="en">dynamical decoupling</em>), eco de Hahn, secuencia XY4',
    },
    'codigo-torico': {
      ayudan: ['algebra', 'programacion'],
      texto: 'En este código la información no está en ningún qubit en particular, sino repartida por toda la superficie de una rosca. De él salió el código de superficie, uno de los más estudiados hoy.',
      buscar: 'código tórico, código de superficie (<em lang="en">surface code</em>), estabilizadores',
    },
    'errores-lectura': {
      ayudan: ['algebra', 'probabilidad', 'programacion'],
      texto: 'Al final de todo cálculo hay que leer los qubits, y leer también falla. Con estadística se puede corregir buena parte de ese error después de medir.',
      buscar: 'errores de lectura, <em lang="en">readout error mitigation</em>, matriz de calibración',
    },
    'codigo-repeticion-ibm': {
      ayudan: ['algebra', 'programacion'],
      texto: 'Con uno de los códigos más sencillos se estudia una pregunta práctica: revisar más seguido protege más, pero cada revisión también puede fallar. Se puede probar en las computadoras de IBM.',
      buscar: 'código de repetición, medición de síndromes, Qiskit',
    },
    'benchmarking-rendimiento': {
      ayudan: ['algebra', 'probabilidad', 'programacion'],
      texto: 'A cada computadora cuántica se le pone una nota según cuánto se equivoca. Dos con la misma nota pueden fallar de maneras muy distintas, y la diferencia aparece en los programas largos.',
      buscar: '<em lang="en">randomized benchmarking</em>, ruido coherente, ruido estocástico',
    },
  },

  base: 'Para aprender la base',
  otros: 'En la página hay también ideas fuera de la cuántica: semáforos, robots, bombas de agua, energía solar y más.',
  contacto: {
    titulo: 'Escríbenos',
    texto: 'Cuéntanos de ti y del tema que te llamó la atención. Con la aprobación de un profesor asesor de tu universidad, podemos acompañarte como asesores externos. Los detalles del proyecto los vemos después.',
    profesores: 'Si eres profesor y te gustaría asesorar una tesis en estos temas, escríbenos también.',
  },
};
