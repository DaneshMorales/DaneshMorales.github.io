// Perfiles del equipo. Información fechada: revisar cuando cambie.
//
// Fotografías: coloca la imagen en src/estatico/img/personas/ (cuadrada,
// al menos 400 × 400 px) y escribe su ruta en `foto`, p. ej.
//   foto: 'img/personas/danesh.jpg'
// Mientras `foto` sea null se muestra un monograma con las iniciales.
//
// `temas` enlaza con temas del catálogo cercanos al trabajo de cada persona
// (usa los `slug` de temas.mjs).

export const personas = [
  {
    id: 'danesh',
    nombre: 'Danesh Morales Hashemi',
    nombreCorto: 'Danesh',
    iniciales: 'DM',
    foto: null,
    correo: 'danesh.moraleshashemi@uwaterloo.ca',
    especialidad: 'Corrección de errores cuánticos',
    formacion: [
      'Licenciatura en Física Matemática, Universidad de Waterloo',
      'Maestría en Matemática Aplicada, especialización en Información Cuántica, Universidad de Waterloo (en curso)',
      'Vinculado al Institute for Quantum Computing (IQC)',
    ],
    bio: [
      'Danesh es de Chitré. Estudia cómo proteger la información de una memoria cuántica cuando los errores que ocurren en distintos momentos están relacionados.',
      'También ofrece orientación en sistemas dinámicos y geometría diferencial.',
    ],
    intereses: [
      'Códigos estabilizadores y decodificación',
      'Ruido temporalmente correlacionado',
      'Sistemas cuánticos abiertos',
      'Álgebra lineal y probabilidad',
    ],
    trabajos: [
      {
        texto:
          '<span lang="en">What Must a Quantum-Memory Decoder Know About Temporally Correlated Noise?</span> D. Morales-Hashemi, G. Smith y N. Cao (2026).',
        url: 'https://arxiv.org/abs/2610.03545',
        etiqueta: 'arXiv:2610.03545',
      },
      {
        texto:
          'Proyecto de licenciatura (2025) sobre <span lang="en">Circuit Benchmarking</span>, un protocolo para estimar la fiabilidad de circuitos cuánticos arbitrarios en plataformas ruidosas.',
      },
    ],
    temas: ['codigos-css', 'decodificacion-adaptada', 'codigo-torico', 'codigo-repeticion-ibm', 'memoria-entorno-qec', 'subespacios-libres-decoherencia'],
  },
  {
    id: 'marc',
    nombre: 'Marc Urcia',
    nombreCorto: 'Marc',
    iniciales: 'MU',
    foto: null,
    correo: 'marc.urciasoto@uwaterloo.ca',
    especialidad: 'Caracterización de errores cuánticos',
    formacion: [
      'Licenciatura en Física',
      'Maestría en Matemática Aplicada, especialización en Información Cuántica, Universidad de Waterloo (en curso)',
      'Vinculado al Institute for Quantum Computing (IQC)',
    ],
    bio: [
      'Marc estudia cómo medir el ruido de los dispositivos cuánticos y estimar con qué precisión ejecutan una operación.',
      'Su trabajo de licenciatura aborda las formas diferenciales y sus aplicaciones en mecánica y electromagnetismo.',
    ],
    intereses: [
      'Benchmarking y tomografía de procesos',
      'Estadística e incertidumbre en la estimación',
      'Grupos y simetrías en la caracterización',
      'Geometría y formas diferenciales',
    ],
    trabajos: [
      {
        texto:
          'Trabajo de licenciatura (2023): «Aplicación de las formas diferenciales en física clásica», una herramienta didáctica para mecánica analítica y electromagnetismo.',
      },
    ],
    temas: ['tomografia-qubit', 'benchmarking-rendimiento', 'errores-lectura', 'compilacion-aleatorizada', 'desacoplamiento-dinamico', 'disenos-unitarios'],
  },
];
