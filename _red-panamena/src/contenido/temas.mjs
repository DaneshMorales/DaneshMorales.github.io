// Los proyectos de tesis, por carrera. De aquí salen la página «Oportunidades para estudiantes» y el PDF de temas
// (npm run pdf). Trato de tú, frases cortas y sin fórmulas. Aquí solo se dice de qué trata cada uno: el plan se conversa con cada estudiante.
//
// Campos de cada tema:
//   slug           ancla en la dirección: oportunidades/#<slug> (no cambiarlo una vez publicado)
//   grupo          clave de `grupos`
//   titulo         título en palabras sencillas
//   pregunta       la pregunta de la tesis
//   idea           opcional; una a tres frases: de qué se trata. Vacía si basta con la pregunta
//   necesitas      materias o conocimientos para empezar
//   primero        true si es un buen primer tema
//   referencias    claves de referencias.mjs

export const grupos = [
  {
    clave: 'matematica',
    nombre: 'Matemática',
    titulo: 'Para estudiantes de Matemática',
    texto: 'El álgebra lineal, los grupos y la probabilidad de la carrera son el lenguaje de la computación cuántica. Aquí hay demostraciones y programas cortos para comprobarlas.',
  },
  {
    clave: 'fisica',
    nombre: 'Física',
    titulo: 'Para estudiantes de Física',
    texto: 'Un qubit pierde su información con facilidad. Estos temas usan la mecánica cuántica para entender por qué y para protegerla.',
  },
  {
    clave: 'ingenieria',
    nombre: 'Ingeniería',
    titulo: 'Para estudiantes de Ingeniería',
    texto: 'Medir, simular y mejorar una computadora cuántica que comete errores. Se trabaja con estadística y programación, y dos de los temas se pueden probar por internet en las computadoras de IBM.',
  },
];

export const temas = [
  // --- Matemática ---------------------------------------------------------------------------
  {
    slug: 'codigos-css',
    grupo: 'matematica',
    titulo: 'De un código clásico a uno cuántico',
    pregunta: '¿Cómo se convierte un código como el que protege la memoria de una computadora en uno que protege qubits?',
    idea: 'El código de Hamming corrige errores en la memoria de las computadoras desde hace décadas. Con códigos clásicos que encajen bien entre sí se puede armar uno cuántico.',
    necesitas: 'Álgebra lineal. Ayuda haber visto teoría de grupos.',
    primero: true,
    referencias: ['css', 'ibmqec'],
  },
  {
    slug: 'medida-haar',
    grupo: 'matematica',
    titulo: 'Escoger una rotación al azar sin hacer trampa',
    pregunta: '¿Cómo se escoge una rotación al azar sin favorecer a ninguna?',
    idea: 'Si sorteas la latitud y la longitud de un punto en una esfera, caen demasiados cerca de los polos. Con las operaciones cuánticas pasa lo mismo, y es fácil no darse cuenta.',
    necesitas: 'Álgebra lineal y probabilidad. Se puede empezar sin saber cuántica.',
    primero: true,
    referencias: ['haar', 'mele'],
  },
  {
    slug: 'disenos-unitarios',
    grupo: 'matematica',
    titulo: 'Pocas operaciones en lugar de infinitas',
    pregunta: '¿Cuándo bastan unas pocas operaciones para calcular un promedio sobre todas?',
    idea: 'Para evaluar una computadora cuántica habría que promediar sobre infinitas operaciones. Ciertos conjuntos finitos dan exactamente el mismo promedio: se llaman diseños unitarios.',
    necesitas: 'Álgebra lineal, probabilidad y algo de teoría de grupos.',
    referencias: ['designs', 'mele'],
  },

  // --- Física -------------------------------------------------------------------------------
  {
    slug: 'subespacios-libres-decoherencia',
    grupo: 'fisica',
    titulo: 'Esconder información donde el ruido no llega',
    pregunta: 'Si dos qubits sufren el mismo ruido, ¿se puede usar esa simetría para protegerlos?',
    idea: 'Cuando el ruido afecta igual a los dos qubits, hay estados que no lo notan. En la práctica nunca los afecta exactamente igual.',
    necesitas: 'Álgebra lineal y cuántica básica.',
    primero: true,
    referencias: ['dfs'],
  },
  {
    slug: 'desacoplamiento-dinamico',
    grupo: 'fisica',
    titulo: 'Cuidar a un qubit mientras espera',
    pregunta: '¿Cuándo conviene darle pulsos a un qubit que está en espera?',
    idea: '',
    necesitas: 'Mecánica cuántica, ecuaciones diferenciales y programación.',
    referencias: ['dd', 'dfs'],
  },
  {
    slug: 'codigo-torico',
    grupo: 'fisica',
    titulo: 'Guardar información en una rosca: el código tórico',
    pregunta: '¿Por qué la forma de una superficie puede proteger la información?',
    idea: '',
    necesitas: 'Álgebra lineal, curiosidad por la topología y, para investigar, programación.',
    referencias: ['toric', 'ibmqec'],
  },

  // --- Ingeniería ---------------------------------------------------------------------------
  {
    slug: 'errores-lectura',
    grupo: 'ingenieria',
    titulo: 'Errores al leer los qubits',
    pregunta: 'Al leer varios qubits a la vez, ¿basta con corregir cada uno por separado?',
    idea: '',
    necesitas: 'Probabilidad, álgebra lineal y algo de Python.',
    primero: true,
    referencias: ['readout'],
  },
  {
    slug: 'codigo-repeticion-ibm',
    grupo: 'ingenieria',
    titulo: '¿Cada cuánto conviene corregir?',
    pregunta: 'Corregir también introduce errores. ¿Con qué frecuencia conviene hacerlo?',
    idea: '',
    necesitas: 'Programación en Python y álgebra lineal.',
    referencias: ['wootton', 'ibmrep'],
  },
  {
    slug: 'benchmarking-rendimiento',
    grupo: 'ingenieria',
    titulo: 'Dos computadoras cuánticas con la misma nota',
    pregunta: 'Si las dos tienen el mismo error promedio, ¿funcionan igual de bien?',
    idea: 'La calidad de una computadora cuántica se suele resumir en un número. Pero un error que siempre empuja hacia el mismo lado se acumula más rápido que uno al azar, aunque el promedio sea igual.',
    necesitas: 'Estadística, programación y cuántica básica.',
    referencias: ['rb', 'rc'],
  },
];

// Fuera de la cuántica: ideas que podemos apoyar, pero no supervisar, porque no son nuestra especialidad.
export const otros = [
  {
    slug: 'semaforos',
    titulo: 'Semáforos para que el tráfico avance',
    area: 'Optimización',
    pregunta: '¿Cuánto debe durar cada luz verde para que se formen menos filas?',
    idea: '',
    referencias: ['sumo', 'presion'],
  },
  {
    slug: 'robots',
    titulo: 'Robots que se mueven con menos esfuerzo',
    area: 'Geometría diferencial',
    pregunta: '¿Cuál es el camino que menos energía le cuesta a un brazo robótico?',
    idea: '',
    referencias: ['geodesicas', 'geodesicasMovimiento'],
  },
  {
    slug: 'bombas-de-agua',
    titulo: 'Bombas de agua que gastan menos',
    area: 'Control',
    pregunta: '¿A qué horas conviene encender las bombas de un acueducto si la luz cuesta distinto durante el día?',
    idea: '',
    referencias: ['bombas'],
  },
  {
    slug: 'sol-baterias-y-riego',
    titulo: 'Sol, baterías y riego',
    area: 'Control y probabilidad',
    pregunta: '¿Cómo se reparte la energía de unos paneles solares sin saber cuánto sol habrá mañana?',
    idea: '',
    referencias: ['riego'],
  },
  {
    slug: 'sistemas-dinamicos',
    titulo: 'Sistemas dinámicos',
    area: 'Matemática aplicada',
    pregunta: '¿Por qué un sistema que parecía estable cambia de golpe?',
    idea: '',
    referencias: ['strogatz'],
  },
  {
    slug: 'matematica-pura',
    titulo: 'Matemática pura y física teórica',
    area: 'Geometría, topología, relatividad',
    pregunta: '¿Qué tema de un curso te dejó con ganas de más?',
    idea: 'Formas diferenciales, topología, órbitas alrededor de un agujero negro. Trae tu idea y te ayudamos a convertirla en un buen proyecto de tesis.',
    referencias: [],
  },
];
