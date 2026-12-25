// Los temas de tesis. De aquí salen la página /temas/ y el PDF «Temas de tesis que podemos supervisar»
// (npm run pdf). Trato de tú, frases cortas y sin fórmulas: los detalles técnicos se hablan
// con cada estudiante.
//
// Campos de cada tema:
//   slug          ancla en la URL: /temas/#<slug> (no cambiarlo una vez publicado)
//   grupo         clave de `grupos`
//   titulo        título en palabras sencillas
//   pregunta      la pregunta de la tesis
//   idea          una a tres frases: de qué se trata
//   pasos         lista de tres pasos, en segunda persona
//   necesitas     materias o conocimientos para empezar
//   resultado     qué tendrás al final
//   primero       true si es un buen primer tema
//   referencias   claves de referencias.mjs

export const grupos = [
  {
    clave: 'corregir',
    titulo: 'Corregir errores',
    texto: 'Una computadora cuántica se equivoca mucho más que una común. Estos temas estudian cómo guardar la información para que los errores se puedan arreglar.',
  },
  {
    clave: 'ruido',
    titulo: 'Medir y reducir el ruido',
    texto: 'Antes de arreglar un error hay que conocerlo. Aquí se usan estadística y simulaciones, y varios temas se pueden probar en las computadoras cuánticas de IBM.',
  },
  {
    clave: 'matematica',
    titulo: 'La matemática de la cuántica',
    texto: 'Van bien para estudiantes de Matemática: hay demostraciones y programas cortos para comprobarlas.',
  },
];

export const temas = [
  {
    slug: 'codigos-css',
    grupo: 'corregir',
    titulo: 'De un código clásico a uno cuántico',
    pregunta: '¿Cómo se convierte un código como el que protege la memoria de una computadora en uno que protege qubits?',
    idea: 'El código de Hamming corrige errores en la memoria de las computadoras desde hace décadas. Con códigos clásicos que encajen bien entre sí se puede armar uno cuántico; el método se llama CSS, por Calderbank, Shor y Steane.',
    pasos: [
      'Aprende cómo el código de Hamming encuentra y corrige un bit dañado.',
      'Construye con él el código de Steane, que guarda un qubit en siete.',
      'Escribe un programa que diga, para códigos pequeños, si la construcción funciona y cuántos errores corrige.',
    ],
    necesitas: 'Álgebra lineal. Ayuda haber visto grupos.',
    resultado: 'Una exposición con sus demostraciones y un programa que otros puedan usar.',
    primero: true,
    referencias: ['css', 'ibmqec'],
  },
  {
    slug: 'codigo-torico',
    grupo: 'corregir',
    titulo: 'Guardar información en una rosca: el código tórico',
    pregunta: '¿Por qué la forma de una superficie puede proteger la información?',
    idea: 'Los qubits se ponen en las líneas de una red dibujada sobre una rosca. Si los errores cierran un lazo pequeño, no pasa nada. La información solo se daña cuando dan la vuelta completa.',
    pasos: [
      'Dibuja el código en una red pequeña y comprueba que todas sus revisiones se pueden hacer a la vez.',
      'Explica por qué solo importan los lazos que le dan la vuelta a la rosca.',
      'Programa la red, ponle errores al azar y cuenta cuántas veces se pierde la información.',
    ],
    necesitas: 'Álgebra lineal y curiosidad por la topología.',
    resultado: 'Una explicación matemática del código y un programa que dibuja sus errores.',
    referencias: ['toric', 'ibmqec'],
  },
  {
    slug: 'decodificacion-adaptada',
    grupo: 'corregir',
    titulo: 'Corregir mejor cuando se conoce el ruido',
    pregunta: 'Si sabes qué errores son más probables, ¿cuánto mejor puedes corregir?',
    idea: 'Cuando algo falla hay que deducir qué error lo causó. La regla sencilla apuesta por el menor número de errores. Otra más fina usa la probabilidad de cada uno.',
    pasos: [
      'Estudia el código de cinco qubits, el más pequeño que corrige cualquier error en uno de ellos.',
      'Enumera todos sus errores con un programa y compara las dos reglas.',
      'Cambia el ruido y mira qué pasa cuando las probabilidades se conocen mal.',
    ],
    necesitas: 'Probabilidad, álgebra lineal y programación.',
    resultado: 'Un mapa que diga cuándo vale la pena la regla más fina.',
    referencias: ['adapted'],
  },
  {
    slug: 'codigo-repeticion-ibm',
    grupo: 'corregir',
    titulo: '¿Cada cuánto conviene corregir?',
    pregunta: 'Corregir también introduce errores. ¿Con qué frecuencia conviene hacerlo?',
    idea: 'El código de repetición guarda un bit en tres qubits, como cuando repites una palabra porque la llamada se oye mal. Cada revisión ayuda, pero agrega operaciones que también fallan.',
    pasos: [
      'Programa el código con tres qubits de datos y dos que los revisan.',
      'Compara en simulación: corregir una vez al final o varias por el camino, con la misma duración total.',
      'Si hay acceso, repite la prueba en una computadora cuántica de IBM.',
    ],
    necesitas: 'Programación en Python y álgebra lineal.',
    resultado: 'Una curva que muestra cuándo corregir más deja de ayudar.',
    referencias: ['wootton', 'ibmrep'],
  },
  {
    slug: 'memoria-entorno-qec',
    grupo: 'corregir',
    titulo: 'Cuando el ruido tiene memoria',
    pregunta: '¿Qué pasa con la corrección si el ruido de ahora depende del de antes?',
    idea: 'Casi toda la teoría supone que cada error es independiente del anterior. En un aparato real, lo que rodea al qubit puede guardar memoria de un momento al siguiente.',
    pasos: [
      'Simula un código pequeño unido a un qubit que hace de entorno.',
      'Compara dos casos: el entorno se reinicia entre una corrección y otra, o conserva su memoria.',
      'Mide cuánto cambia la protección.',
    ],
    necesitas: 'Mecánica cuántica, álgebra lineal sólida y programación. Es de los más exigentes.',
    resultado: 'Un estudio corto de cómo afecta la memoria a la corrección.',
    referencias: ['memory'],
  },
  {
    slug: 'errores-lectura',
    grupo: 'ruido',
    titulo: 'Errores al leer los qubits',
    pregunta: 'Al leer varios qubits a la vez, ¿basta con corregir cada uno por separado?',
    idea: 'Leer un qubit también falla, y a veces el error de uno depende de su vecino. Tratarlos juntos es más preciso, pero cuesta más mediciones.',
    pasos: [
      'Simula la lectura de dos o tres qubits con errores.',
      'Compara tres opciones: no corregir, corregir cada qubit por separado y corregirlos juntos.',
      'Cuenta cuántas mediciones gasta cada una y, si hay acceso, pruébalas en una computadora de IBM.',
    ],
    necesitas: 'Probabilidad, álgebra lineal y algo de Python.',
    resultado: 'Una recomendación: qué método usar según las mediciones que tengas.',
    primero: true,
    referencias: ['readout'],
  },
  {
    slug: 'benchmarking-rendimiento',
    grupo: 'ruido',
    titulo: 'Dos máquinas con la misma nota',
    pregunta: 'Si dos computadoras cuánticas tienen el mismo error promedio, ¿funcionan igual de bien?',
    idea: 'La calidad de una máquina se suele resumir en un número. Pero un error que siempre empuja hacia el mismo lado se acumula más rápido que uno al azar, aunque el promedio sea igual.',
    pasos: [
      'Programa la prueba más usada para un qubit, el <em lang="en">randomized benchmarking</em>.',
      'Aplícala a dos ruidos: un giro que siempre se pasa un poco y errores al azar.',
      'Corre los dos en circuitos cada vez más largos y compara.',
    ],
    necesitas: 'Estadística, programación y cuántica básica.',
    resultado: 'Ejemplos con números de lo que ese promedio dice y de lo que esconde.',
    referencias: ['rb'],
  },
  {
    slug: 'compilacion-aleatorizada',
    grupo: 'ruido',
    titulo: 'Desordenar los errores para que no se acumulen',
    pregunta: '¿Se puede cambiar un error que se acumula por otro que crece más despacio?',
    idea: 'Hay una técnica que agrega operaciones al azar y después las compensa. El cálculo no cambia, pero los errores dejan de sumarse en la misma dirección.',
    pasos: [
      'Reproduce la técnica, llamada <em lang="en">randomized compiling</em>, en circuitos pequeños.',
      'Comprueba que el circuito sin ruido sigue dando lo mismo.',
      'Con un número fijo de mediciones, averigua cuántas versiones distintas conviene correr.',
    ],
    necesitas: 'Álgebra lineal, probabilidad y nociones de grupos.',
    resultado: 'Un programa y curvas de precisión contra costo.',
    referencias: ['rc'],
  },
  {
    slug: 'tomografia-qubit',
    grupo: 'ruido',
    titulo: 'Reconstruir lo que le pasa a un qubit',
    pregunta: '¿Cuándo basta un modelo sencillo del ruido y cuándo hace falta el completo?',
    idea: 'La tomografía reconstruye una operación a partir de muchas mediciones, como un escáner arma una imagen a partir de muchas tomas. Un modelo sencillo pide menos, pero algo se pierde.',
    pasos: [
      'Simula un qubit con ruido, prepáralo de varias formas y mídelo.',
      'Ajusta dos modelos: uno sencillo, de tres números, y uno completo, de doce.',
      'Mira cuál predice mejor los datos que no usaste en el ajuste.',
    ],
    necesitas: 'Álgebra lineal, estadística y métodos numéricos.',
    resultado: 'Una comparación de cuánto acierta y cuánto cuesta cada modelo.',
    referencias: ['tomography'],
  },
  {
    slug: 'desacoplamiento-dinamico',
    grupo: 'ruido',
    titulo: 'Cuidar a un qubit mientras espera',
    pregunta: '¿Cuándo conviene darle pulsos a un qubit que está en espera?',
    idea: 'Un qubit quieto pierde su información poco a poco. Una serie de pulsos puede cancelar parte del ruido, pero cada pulso también falla.',
    pasos: [
      'Simula un qubit en espera con un ruido que cambia despacio.',
      'Compara tres opciones de igual duración: no hacer nada, un eco y la secuencia XY4.',
      'Agrega errores a los pulsos y busca cuándo hacen más daño que bien.',
    ],
    necesitas: 'Mecánica cuántica, ecuaciones diferenciales y programación.',
    resultado: 'Un mapa de cuándo ayudan los pulsos.',
    referencias: ['dd'],
  },
  {
    slug: 'subespacios-libres-decoherencia',
    grupo: 'ruido',
    titulo: 'Esconder información donde el ruido no llega',
    pregunta: 'Si dos qubits sufren el mismo ruido, ¿se puede usar esa simetría para protegerlos?',
    idea: 'Cuando el ruido afecta igual a los dos qubits, hay estados que no lo notan. En la práctica nunca los afecta exactamente igual.',
    pasos: [
      'Demuestra qué estados de dos qubits quedan protegidos.',
      'Haz que el ruido sea un poco distinto en cada uno.',
      'Calcula cuánto dura la protección.',
    ],
    necesitas: 'Álgebra lineal y cuántica básica.',
    resultado: 'Una demostración y un cálculo de cuánto aguanta la protección.',
    referencias: ['dfs'],
  },
  {
    slug: 'medida-haar',
    grupo: 'matematica',
    titulo: 'Escoger una rotación al azar sin hacer trampa',
    pregunta: '¿Cómo se escoge una rotación al azar sin favorecer a ninguna?',
    idea: 'Si sorteas la latitud y la longitud de un punto en una esfera, caen demasiados cerca de los polos. Con las operaciones cuánticas pasa lo mismo, y es fácil no darse cuenta.',
    pasos: [
      'Entiende qué significa «uniforme» para un grupo de matrices: es la medida de Haar.',
      'Programa el método correcto y el ingenuo para matrices de 2 × 2 y de 4 × 4.',
      'Diseña pruebas que delaten al ingenuo.',
    ],
    necesitas: 'Álgebra lineal y probabilidad. Se puede empezar sin saber cuántica.',
    resultado: 'Una demostración de que el método funciona y un programa que compara los dos.',
    primero: true,
    referencias: ['haar'],
  },
  {
    slug: 'disenos-unitarios',
    grupo: 'matematica',
    titulo: 'Pocas operaciones en lugar de infinitas',
    pregunta: '¿Cuándo bastan unas pocas operaciones para calcular un promedio sobre todas?',
    idea: 'Para evaluar una máquina habría que promediar sobre infinitas operaciones. Ciertos conjuntos finitos dan exactamente el mismo promedio: se llaman diseños unitarios.',
    pasos: [
      'Estudia los dos ejemplos más pequeños, las operaciones de Pauli y las de Clifford de un qubit.',
      'Demuestra qué promedios reproduce cada uno.',
      'Úsalos para estimar la calidad de una operación con ruido.',
    ],
    necesitas: 'Álgebra lineal, probabilidad y algo de grupos.',
    resultado: 'Una exposición con demostraciones y una prueba numérica.',
    referencias: ['designs'],
  },
  {
    slug: 'estados-aleatorios-entrelazamiento',
    grupo: 'matematica',
    titulo: 'Cuánto se entrelaza un estado al azar',
    pregunta: 'Si tomas un estado cuántico al azar, ¿qué tan entrelazadas están sus partes?',
    idea: 'Casi al máximo, cuando una parte es mucho más grande que la otra. Lo bonito es que el promedio se puede calcular a mano y comprobar en la computadora.',
    pasos: [
      'Genera estados al azar con un programa.',
      'Calcula a mano el promedio de la pureza, un número que mide el entrelazamiento.',
      'Compara tu fórmula con los histogramas.',
    ],
    necesitas: 'Álgebra lineal y probabilidad.',
    resultado: 'Una fórmula deducida por ti y simulaciones que la comprueban.',
    referencias: ['randomstates'],
  },
];

// Todos tenían página propia en la versión anterior del sitio: se conserva una redirección.
for (const tema of temas) tema.antiguo = true;

// Fuera de la cuántica: ideas que podemos apoyar, pero no supervisar, porque no son nuestra especialidad.
export const otros = [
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
