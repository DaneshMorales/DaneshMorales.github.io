// Textos de la guía en PDF «Temas de investigación» (npm run pdf). No repite la página: de cada tema da un ejercicio
// para probarlo, una idea de los capítulos y una pregunta para ir más lejos; después, cómo escribir la propuesta.
// Los títulos y las lecturas salen de temas.mjs. Los resultados de los ejercicios están comprobados.

export const pdfTemas = {
  titulo: 'Temas de investigación en computación e información cuántica',
  bajada: 'Cómo escoger uno, probarlo en una tarde y escribir la propuesta de tesis',
  entrada: 'La página web cuenta de qué trata cada tema. Esta guía es para el paso siguiente. De cada uno trae un ejercicio corto para saber si te gusta, una idea de cómo quedarían los capítulos y una pregunta para ir más lejos.',

  escoger: {
    titulo: 'Cómo escoger',
    pasos: [
      'Lee los tres temas de tu carrera. Si te llama más uno de otra, también vale.',
      'Haz el ejercicio. Ninguno pide haber llevado cuántica.',
      'Si te quedaste con ganas de seguir, escríbenos y busca en tu universidad a un profesor que quiera asesorarte.',
    ],
  },
  vistazo: { titulo: 'Los nueve temas de un vistazo', columnas: ['Tema', 'Materias que ayudan', 'Se trabaja con'] },

  rotulos: { probar: 'Para probarlo', capitulos: 'Los capítulos', lejos: 'Para ir más lejos', lectura: 'Para leer' },
  temas: {
    'codigos-css': {
      materias: 'Álgebra lineal, grupos', con: 'Papel y Python',
      probar: 'Escribe los números del 1 al 7 en binario, uno por columna: es la matriz que revisa el código de Hamming. Multiplícala, módulo 2, por una palabra de seis ceros y un 1. El resultado es la posición del 1 en binario: así se encuentra el bit dañado.',
      capitulos: ['Códigos lineales y el código de Hamming', 'Qubits, matrices de Pauli y estabilizadores', 'La construcción CSS y por qué funciona', 'El código de Steane, paso a paso'],
      lejos: '¿Cuál es el código CSS más pequeño que corrige un error cualquiera? Un programa corto puede revisar todos los de pocos qubits.',
    },
    'medida-haar': {
      materias: 'Álgebra lineal, probabilidad', con: 'Papel y Python',
      probar: 'Sortea mil puntos en una esfera de dos maneras: primero, con la latitud y la longitud al azar; después, con tres números normales divididos entre su largo. Cuenta cuántos caen a menos de 30 grados de alguno de los dos polos. Si están bien repartidos, son cerca del 13&nbsp;%.',
      capitulos: ['Grupos de matrices', 'La medida de Haar y por qué es única', 'Cómo sortear una matriz: el método QR', 'Pruebas que delatan al método ingenuo'],
      lejos: '¿Cuántas matrices hacen falta para que una prueba delate al método ingenuo?',
    },
    'disenos-unitarios': {
      materias: 'Álgebra lineal, grupos', con: 'Papel',
      probar: 'Toma una matriz A de 2×2 y calcula PAP con cada una de las cuatro matrices de Pauli: I, X, Y y Z. El promedio de los cuatro resultados siempre es la identidad por la mitad de la traza de A, igual que si promediaras sobre todas las rotaciones.',
      capitulos: ['Promedios sobre infinitas operaciones', 'Las matrices de Pauli y el primer promedio', 'El grupo de Clifford y el segundo', 'Cómo se mide la calidad de una operación'],
      lejos: 'El grupo de Clifford de un qubit tiene 24 operaciones. ¿Basta con menos?',
    },
    'subespacios-libres-decoherencia': {
      materias: 'Álgebra lineal, mecánica cuántica', con: 'Papel',
      probar: 'Dos qubits reciben el mismo giro: cada 1 multiplica el estado por un número complejo z de módulo uno, y cada 0 lo deja igual. Escribe por cuánto se multiplican 00, 01, 10 y 11. A dos de ellos les toca lo mismo: guarda ahí la información y el ruido no la daña.',
      capitulos: ['Estados, medidas y ruido', 'Dos qubits con el mismo ruido', 'De dónde sale la protección: la simetría', 'Qué pasa cuando el ruido no es igual'],
      lejos: 'Si el ruido de los dos se parece en un 90&nbsp;%, ¿cuántas veces más dura la información que en un qubit solo?',
    },
    'desacoplamiento-dinamico': {
      materias: 'Mecánica cuántica', con: 'Papel y Python',
      probar: 'Haz girar mil flechas que salen juntas, cada una a su propia velocidad, que no cambia. Al rato apuntan a todos lados. Repite, pero a la mitad del tiempo refléjalas todas respecto a la dirección de salida: al final vuelven a juntarse. Eso es el eco.',
      capitulos: ['Por qué un qubit pierde su información', 'El eco', 'Series de pulsos: CPMG y XY4', 'Cuando los pulsos también fallan'],
      lejos: 'Si cada pulso se pasa un 1&nbsp;%, ¿cuántos conviene dar?',
    },
    'codigo-torico': {
      materias: 'Álgebra lineal', con: 'Papel y Python',
      probar: 'Dibuja una cuadrícula de 3×3 con los bordes opuestos pegados y pon un qubit en cada línea: son 18. Pinta tres líneas de rojo y encierra los cruces donde se junta un número impar de ellas: es lo único que se ve al revisar. Busca otras líneas que den los mismos cruces. Son errores que el código no distingue.',
      capitulos: ['Estabilizadores', 'La red sobre la rosca: cruces y caras', 'Por qué todas las revisiones se pueden hacer a la vez', 'Los lazos que dan la vuelta y los dos qubits guardados'],
      lejos: '¿Cuántos errores aguanta la red según su tamaño? ¿Y si los errores vienen en grupos?',
    },
    'errores-lectura': {
      materias: 'Probabilidad, álgebra lineal', con: 'Python',
      probar: 'Una máquina lee mal el 0 el 2&nbsp;% de las veces y el 1, el 8&nbsp;%. Si debería dar tantos ceros como unos, ¿qué porcentaje de unos verías? Escribe la matriz de 2×2 que lleva de lo real a lo leído, inviértela y recupera el 50&nbsp;%. (Verías un 47&nbsp;%.)',
      capitulos: ['Qué es medir un qubit y cómo falla', 'La matriz de lectura y cómo se estima', 'Qué supone cada método que ya existe', 'Comparación con dos y tres qubits'],
      lejos: '¿Cuánta influencia entre vecinos hace falta para que corregirlos juntos valga la pena?',
    },
    'codigo-repeticion-ibm': {
      materias: 'Programación, álgebra lineal', con: 'Python',
      probar: 'Guarda un bit en tres copias y decide por mayoría. Si cada copia se daña con probabilidad p, te equivocas con probabilidad 3p² − 2p³. Dibújala junto a p: repetir ayuda mientras p sea menor que la mitad. Ahora supón que revisar también daña un poco y busca hasta dónde sigue ayudando.',
      capitulos: ['Del código de repetición clásico al cuántico', 'El circuito y sus dos qubits auxiliares', 'Un modelo de ruido para las operaciones', 'Corregir una vez o varias'],
      lejos: '¿Qué tan buenas tienen que ser las operaciones para que corregir más seguido ayude?',
    },
    'benchmarking-rendimiento': {
      materias: 'Estadística, programación', con: 'Python',
      probar: 'Una aguja se corre un grado en cada paso. Si siempre va hacia el mismo lado, a los 100 pasos está a 100 grados. Si cada paso va a un lado o al otro al azar, ¿a cuántos grados queda? Repítelo mil veces en Python y saca el promedio. (Queda a unos 8.)',
      capitulos: ['Cómo se mide la calidad de una operación', 'El <em lang="en">randomized benchmarking</em>, paso a paso', 'Errores hacia un lado y errores al azar', 'Cómo se acumulan en un circuito largo'],
      lejos: 'Si solo pudieras medir dos números de cada máquina, ¿cuáles dirían mejor cuál hará bien un circuito largo?',
    },
  },

  propuesta: {
    titulo: 'La propuesta en una página',
    texto: 'Cada facultad tiene su formato. Estas partes te ayudan a tener claro lo que vas a hacer, y con ellas puedes ir a hablar con un profesor.',
    partes: [
      ['Título', 'Que diga qué vas a averiguar.'],
      ['Pregunta', 'Una sola, en una oración.'],
      ['Qué se sabe', 'Dos o tres artículos, contados en un párrafo.'],
      ['Qué harás', 'Una síntesis, una demostración o una simulación, y con qué herramientas.'],
      ['Lo mínimo', 'Lo que no puede faltar para defenderla. Lo demás es ganancia.'],
      ['Plan', 'Mes por mes, hasta la defensa.'],
    ],
  },
  ejemplo: {
    titulo: 'Un ejemplo',
    partes: [
      ['Título', '¿Basta con corregir cada qubit por separado? Comparación de dos métodos para los errores de lectura.'],
      ['Pregunta', '¿Cuánta influencia tiene que haber entre dos qubits vecinos para que corregirlos juntos sea mejor que corregirlos por separado?'],
      ['Qué se sabe', 'Los errores de lectura se describen con una matriz y se pueden deshacer después de medir (Maciejewski y otros, 2020). Si se corrigen varios qubits juntos, con cada qubit más la matriz tiene el doble de filas, y hay que medir más.'],
      ['Qué haré', 'Simularé en Python la lectura de dos y tres qubits, con más y con menos influencia entre ellos, y corregiré los mismos datos de las dos maneras.'],
      ['Lo mínimo', 'Una gráfica del error de cada método según la influencia, y el programa para repetirla.'],
    ],
  },
  plan: {
    titulo: 'Un plan para dos semestres',
    columnas: ['Mes', 'Qué haces', 'Qué tienes al terminar'],
    filas: [
      ['1', 'Haces el ejercicio, lees un artículo y buscas un profesor asesor.', 'El tema'],
      ['2', 'Escribes la propuesta y la corriges con tu asesor.', 'La propuesta entregada'],
      ['3 y 4', 'Estudias la base y escribes los primeros capítulos.', 'La mitad del texto'],
      ['5 y 6', 'Haces la demostración o la simulación principal.', 'Un resultado conocido, hecho por ti'],
      ['7 y 8', 'Comparas los artículos entre sí o pruebas un caso nuevo.', 'Tu aporte'],
      ['9', 'Terminas de escribir y tu asesor lo revisa.', 'La tesis entregada'],
      ['10', 'El tribunal la lee y tú ensayas la exposición.', 'La defensa'],
    ],
  },

  reglas: {
    titulo: 'Qué dicen los reglamentos',
    columnas: ['', 'Universidad de Panamá', 'Universidad Tecnológica de Panamá'],
    filas: [
      ['¿Vale una síntesis?', 'Sí: la tesis puede ser documental, teórica o práctica. El trabajo y las palabras tienen que ser tuyos.', 'Como punto de partida. El trabajo teórico pide un resultado nuevo, y el teórico-práctico, aplicar la teoría a un problema.'],
      ['Autores', 'Uno, salvo permiso.', 'En Sistemas, uno; dos, en casos excepcionales.'],
      ['Propuesta', 'Según la facultad.', 'En Eléctrica, desde el primer semestre del último año y al menos seis meses antes de la defensa.'],
      ['Tribunal', 'Tres profesores, con quince días hábiles para leerla.', 'Tres profesores; lo preside tu asesor.'],
      ['Defensa', 'Pública y anunciada al menos cinco días hábiles antes.', 'En Sistemas, de 45 minutos a dos horas: hasta una para exponer y otra para preguntas.'],
    ],
    fuentes: 'Revisado en diciembre de 2026 en el <a href="https://www.up.ac.pa/sites/default/files/2019-03/Reglamento%20de%20Trabajo%20de%20Graduaci%C3%B3n.pdf">reglamento de la UP</a> y en los de la UTP para <a href="https://fie.utp.ac.pa/sites/fie.utp.ac.pa/files/documentos/2021/pdf/guia-trabajo-graduacion_teorico-tpractico-ver-01-2021.pdf">Ingeniería Eléctrica</a> y <a href="https://fisc.utp.ac.pa/sites/fisc.utp.ac.pa/files/documentos/2019/pdf/reglamento_trabajo_graduacion_2018_junta_facultad_12-11-2018.pdf">Sistemas</a>. Confírmalo con tu facultad.',
  },

  base: 'Para aprender la base', // los cursos salen de recursos.mjs
  otros: {
    titulo: '¿Y si no es cuántica?',
    texto: 'Si conoces a alguien que prefiera otra cosa, en la página hay ideas sobre semáforos, robots, bombas de agua, energía solar, sistemas dinámicos y matemática pura.',
  },
  contacto: {
    titulo: 'Escríbenos',
    texto: 'Cuéntanos de ti y del tema que probaste. Con la aprobación de un profesor asesor de tu universidad, podemos acompañarte como asesores externos.',
  },
};
