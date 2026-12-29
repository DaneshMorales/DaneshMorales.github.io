// Los proyectos de tesis, por carrera. De aquí salen la página «Oportunidades para estudiantes» y el PDF de temas
// (npm run pdf). Trato de tú, frases cortas y sin fórmulas: los detalles técnicos se hablan con cada estudiante.
//
// Campos de cada tema:
//   slug           ancla en la dirección: oportunidades/#<slug> (no cambiarlo una vez publicado)
//   grupo          clave de `grupos`
//   titulo         título en palabras sencillas
//   pregunta       la pregunta de la tesis
//   idea           una a tres frases: de qué se trata
//   sintesis       qué harías si la tesis es una síntesis de lo que otros ya publicaron
//   investigacion  qué harías si además buscas un resultado tuyo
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
    texto: 'Medir, simular y mejorar una máquina que se equivoca. Se trabaja con estadística y programación, y dos de los temas se pueden probar por internet en las computadoras cuánticas de IBM. En la UTP la síntesis sola no basta: es el primer capítulo.',
  },
];

export const temas = [
  // --- Matemática ---------------------------------------------------------------------------
  {
    slug: 'codigos-css',
    grupo: 'matematica',
    titulo: 'De un código clásico a uno cuántico',
    pregunta: '¿Cómo se convierte un código como el que protege la memoria de una computadora en uno que protege qubits?',
    idea: 'El código de Hamming corrige errores en la memoria de las computadoras desde hace décadas. Con códigos clásicos que encajen bien entre sí se puede armar uno cuántico; el método se llama CSS, por Calderbank, Shor y Steane.',
    sintesis: 'Explicas cómo el código de Hamming corrige un bit dañado y construyes con él el código de Steane, que guarda un qubit en siete, con sus demostraciones.',
    investigacion: 'Escribes un programa que arme códigos pequeños de este tipo y buscas cuáles corrigen más errores con menos qubits.',
    necesitas: 'Álgebra lineal. Ayuda haber visto grupos.',
    primero: true,
    referencias: ['css', 'ibmqec'],
  },
  {
    slug: 'medida-haar',
    grupo: 'matematica',
    titulo: 'Escoger una rotación al azar sin hacer trampa',
    pregunta: '¿Cómo se escoge una rotación al azar sin favorecer a ninguna?',
    idea: 'Si sorteas la latitud y la longitud de un punto en una esfera, caen demasiados cerca de los polos. Con las operaciones cuánticas pasa lo mismo, y es fácil no darse cuenta.',
    sintesis: 'Explicas qué significa «uniforme» para un grupo de matrices, que es la medida de Haar, y demuestras por qué funciona el método correcto.',
    investigacion: 'Programas el método correcto y el ingenuo, y diseñas pruebas que delaten al ingenuo con pocas muestras.',
    necesitas: 'Álgebra lineal y probabilidad. Se puede empezar sin saber cuántica.',
    primero: true,
    referencias: ['haar'],
  },
  {
    slug: 'disenos-unitarios',
    grupo: 'matematica',
    titulo: 'Pocas operaciones en lugar de infinitas',
    pregunta: '¿Cuándo bastan unas pocas operaciones para calcular un promedio sobre todas?',
    idea: 'Para evaluar una máquina habría que promediar sobre infinitas operaciones. Ciertos conjuntos finitos dan exactamente el mismo promedio: se llaman diseños unitarios.',
    sintesis: 'Estudias los dos ejemplos más pequeños, las operaciones de Pauli y las de Clifford de un qubit, y demuestras qué promedios reproduce cada uno.',
    investigacion: 'Los usas para estimar la calidad de una operación con ruido y averiguas cuántas pruebas hacen falta.',
    necesitas: 'Álgebra lineal, probabilidad y algo de grupos.',
    referencias: ['designs'],
  },

  // --- Física -------------------------------------------------------------------------------
  {
    slug: 'subespacios-libres-decoherencia',
    grupo: 'fisica',
    titulo: 'Esconder información donde el ruido no llega',
    pregunta: 'Si dos qubits sufren el mismo ruido, ¿se puede usar esa simetría para protegerlos?',
    idea: 'Cuando el ruido afecta igual a los dos qubits, hay estados que no lo notan. En la práctica nunca los afecta exactamente igual.',
    sintesis: 'Demuestras qué estados de dos qubits quedan protegidos y explicas de dónde sale esa protección.',
    investigacion: 'Haces que el ruido sea un poco distinto en cada qubit y calculas cuánto dura la protección.',
    necesitas: 'Álgebra lineal y cuántica básica.',
    primero: true,
    referencias: ['dfs'],
  },
  {
    slug: 'desacoplamiento-dinamico',
    grupo: 'fisica',
    titulo: 'Cuidar a un qubit mientras espera',
    pregunta: '¿Cuándo conviene darle pulsos a un qubit que está en espera?',
    idea: 'Un qubit quieto pierde su información poco a poco. Una serie de pulsos puede cancelar parte del ruido, pero cada pulso también falla.',
    sintesis: 'Explicas por qué un pulso a medio camino, el eco, cancela un ruido que cambia despacio, y qué le añade la secuencia XY4.',
    investigacion: 'Simulas pulsos con errores y buscas cuándo hacen más daño que bien.',
    necesitas: 'Mecánica cuántica, ecuaciones diferenciales y programación.',
    referencias: ['dd'],
  },
  {
    slug: 'codigo-torico',
    grupo: 'fisica',
    titulo: 'Guardar información en una rosca: el código tórico',
    pregunta: '¿Por qué la forma de una superficie puede proteger la información?',
    idea: 'Los qubits se ponen en las líneas de una red dibujada sobre una rosca. Si los errores cierran un lazo pequeño, no pasa nada. La información solo se daña cuando dan la vuelta completa.',
    sintesis: 'Dibujas el código en una red pequeña y explicas por qué todas sus revisiones se pueden hacer a la vez y por qué solo importan los lazos que le dan la vuelta a la rosca.',
    investigacion: 'Programas la red, le pones errores de distintos tipos y mides cuántos aguanta antes de perder la información.',
    necesitas: 'Álgebra lineal, curiosidad por la topología y, para investigar, programación.',
    referencias: ['toric', 'ibmqec'],
  },

  // --- Ingeniería ---------------------------------------------------------------------------
  {
    slug: 'errores-lectura',
    grupo: 'ingenieria',
    titulo: 'Errores al leer los qubits',
    pregunta: 'Al leer varios qubits a la vez, ¿basta con corregir cada uno por separado?',
    idea: 'Leer un qubit también falla, y a veces el error de uno depende de su vecino. Tratarlos juntos es más preciso, pero cuesta más mediciones.',
    sintesis: 'Comparas los métodos que ya existen para corregir la lectura: qué supone cada uno y cuántas mediciones gasta.',
    investigacion: 'Simulas la lectura de dos o tres qubits, los corriges por separado y juntos, y mides cuál acierta más. Con acceso, lo repites en una computadora de IBM.',
    necesitas: 'Probabilidad, álgebra lineal y algo de Python.',
    primero: true,
    referencias: ['readout'],
  },
  {
    slug: 'codigo-repeticion-ibm',
    grupo: 'ingenieria',
    titulo: '¿Cada cuánto conviene corregir?',
    pregunta: 'Corregir también introduce errores. ¿Con qué frecuencia conviene hacerlo?',
    idea: 'El código de repetición guarda un bit en tres qubits, como cuando repites una palabra porque la llamada se oye mal. Cada revisión ayuda, pero agrega operaciones que también fallan.',
    sintesis: 'Explicas el código y programas su circuito, con tres qubits de datos y dos que los revisan.',
    investigacion: 'Comparas en simulación corregir una vez al final o varias por el camino, y buscas cuándo corregir más deja de ayudar. Con acceso, lo pruebas en una computadora de IBM.',
    necesitas: 'Programación en Python y álgebra lineal.',
    referencias: ['wootton', 'ibmrep'],
  },
  {
    slug: 'benchmarking-rendimiento',
    grupo: 'ingenieria',
    titulo: 'Dos máquinas con la misma nota',
    pregunta: 'Si dos computadoras cuánticas tienen el mismo error promedio, ¿funcionan igual de bien?',
    idea: 'La calidad de una máquina se suele resumir en un número. Pero un error que siempre empuja hacia el mismo lado se acumula más rápido que uno al azar, aunque el promedio sea igual.',
    sintesis: 'Explicas la prueba más usada para poner esa nota, el <em lang="en">randomized benchmarking</em>, y qué cosas no puede ver.',
    investigacion: 'La programas para dos ruidos, un giro que siempre se pasa un poco y errores al azar, y comparas cómo se acumulan en circuitos cada vez más largos.',
    necesitas: 'Estadística, programación y cuántica básica.',
    referencias: ['rb'],
  },
];

// Fuera de la cuántica: ideas que podemos apoyar, pero no supervisar, porque no son nuestra especialidad.
export const otros = [
  {
    slug: 'semaforos',
    titulo: 'Semáforos para que el tráfico avance',
    area: 'Optimización',
    pregunta: '¿Cuánto debe durar cada luz verde para que se formen menos filas?',
    idea: 'Se simulan las calles de un barrio en la computadora y se compara un horario fijo con semáforos que responden a los carros que hay en cada momento. El simulador SUMO es gratuito.',
    referencias: ['sumo', 'presion'],
  },
  {
    slug: 'robots',
    titulo: 'Robots que se mueven con menos esfuerzo',
    area: 'Geometría diferencial',
    pregunta: '¿Cuál es el camino que menos energía le cuesta a un brazo robótico?',
    idea: 'La masa del brazo define una geometría, y en ella el camino más barato entre dos posturas es una curva: una geodésica.',
    referencias: ['geodesicas', 'geodesicasMovimiento'],
  },
  {
    slug: 'bombas-de-agua',
    titulo: 'Bombas de agua que gastan menos',
    area: 'Control',
    pregunta: '¿A qué horas conviene encender las bombas de un acueducto si la luz cuesta distinto durante el día?',
    idea: 'Un modelo aprende de los datos cómo responden los tanques, y con él se decide cuándo bombear sin que falte agua.',
    referencias: ['bombas'],
  },
  {
    slug: 'sol-baterias-y-riego',
    titulo: 'Sol, baterías y riego',
    area: 'Control y probabilidad',
    pregunta: '¿Cómo se reparte la energía de unos paneles solares sin saber cuánto sol habrá mañana?',
    idea: 'El pronóstico siempre trae duda. Se puede decidir cuándo cargar la batería y cuándo regar teniendo en cuenta esa duda.',
    referencias: ['riego'],
  },
  {
    slug: 'sistemas-dinamicos',
    titulo: 'Sistemas dinámicos',
    area: 'Matemática aplicada',
    pregunta: '¿Por qué un sistema que parecía estable cambia de golpe?',
    idea: 'Poblaciones, péndulos, clima: con ecuaciones cortas se estudian equilibrios, bifurcaciones y caos.',
    referencias: ['strogatz'],
  },
  {
    slug: 'matematica-pura',
    titulo: 'Matemática pura y física teórica',
    area: 'Geometría, topología, relatividad',
    pregunta: '¿Qué tema de un curso te dejó con ganas de más?',
    idea: 'Formas diferenciales, topología, órbitas alrededor de un agujero negro. Trae la tuya y te ayudamos a convertirla en una pregunta que quepa en una tesis.',
    referencias: [],
  },
];
