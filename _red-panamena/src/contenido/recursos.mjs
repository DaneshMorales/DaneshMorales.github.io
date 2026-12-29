// Convocatorias, material de estudio y consejos de la página «Cómo empezar».
//
// Campos de cada entrada:
//   nombre, url, descripcion
//   resumen        solo en las convocatorias: lo que se ve antes de abrirla (la descripción es lo demás)
//   lang           'en' si el nombre está en inglés
//   estado         plazo o situación, tal como se muestra
//   cierre         fecha límite (AAAA-MM-DD); al pasar, `estado` se cambia solo por `estadoCerrado`
//   cerrada        true si no hay convocatoria abierta (se muestra en gris)
//
// Plazos revisados en las páginas oficiales el 24 y 25 de diciembre de 2026.

export const oportunidades = [
  {
    nombre: 'USEQIP',
    url: 'https://uwaterloo.ca/institute-for-quantum-computing/outreach/useqip',
    estado: 'Hasta el 3 de enero de 2027',
    cierre: '2027-01-03',
    estadoCerrado: 'La edición de 2027 cerró el 3 de enero. Vuelve a mirar a finales de año.',
    resumen: 'Dos semanas de clases y laboratorio de información cuántica en la Universidad de Waterloo, Canadá.',
    descripcion:
      'El curso es gratis. Desde Panamá hay que pedir a la vez la pasantía de investigación pagada de mitad de año (URA).',
  },
  {
    nombre: 'Fields Undergraduate Summer Research Program',
    lang: 'en',
    url: 'https://www2.fields.utoronto.ca/activities/26-27/FUSRP',
    estado: 'Hasta el 4 de enero de 2027, 1:00 p. m.',
    cierre: '2027-01-04',
    estadoCerrado: 'La edición de 2027 cerró el 4 de enero. Vuelve a mirar a finales de año.',
    resumen: 'Dos meses de investigación en matemática, en grupo, en Toronto o en London (Ontario).',
    descripcion:
      'Reciben estudiantes de licenciatura de cualquier país y cubren la mayor parte del viaje y la estadía.',
  },
  {
    nombre: 'PSI Start',
    lang: 'en',
    url: 'https://perimeterinstitute.ca/undergraduate-summer-programs',
    estado: 'Hasta el 17 de enero de 2027',
    cierre: '2027-01-17',
    estadoCerrado: 'La edición de 2027 cerró el 17 de enero. Vuelve a mirar a finales de año.',
    resumen: 'Dos semanas de física teórica en el Instituto Perimeter, en Waterloo, con opción a una pasantía de investigación pagada.',
    descripcion:
      'Piden mecánica clásica y cuántica, y que pienses solicitar un posgrado en física que empiece en 2028 o después.',
  },
  {
    nombre: 'CERN Summer Student Programme',
    lang: 'en',
    url: 'https://careers.cern/summer',
    estado: 'Hasta el 21 de enero de 2027, 5:59 p. m.',
    cierre: '2027-01-21',
    estadoCerrado: 'La edición de 2027 cerró el 21 de enero. Vuelve a mirar a finales de año.',
    resumen: 'De ocho a trece semanas de clases y trabajo con un equipo del CERN, en Ginebra.',
    descripcion:
      'Pagan una asignación diaria. Tienes que haber completado seis semestres y seguir matriculado.',
  },
  {
    nombre: 'DESY Summer Student Programme',
    lang: 'en',
    url: 'https://summerstudents.desy.de/',
    estado: 'Hasta el 31 de enero de 2027',
    cierre: '2027-01-31',
    estadoCerrado: 'La edición de 2027 cerró el 31 de enero. Vuelve a mirar a finales de año.',
    resumen: 'Siete semanas y media con un grupo de investigación en Alemania; hay proyectos de teoría.',
    descripcion:
      'Dan alojamiento y una asignación diaria. Piden tres años de carrera y una constancia de matrícula firmada y sellada por tu universidad.',
  },
  {
    nombre: 'MCQST Summer Bachelor Program',
    lang: 'en',
    url: 'https://www.mcqst.de/support/summer-bachelor-program/',
    estado: 'Hasta el 1 de febrero de 2027, 4:59 p. m.',
    cierre: '2027-02-01',
    estadoCerrado: 'La edición de 2027 cerró el 1 de febrero. Vuelve a mirar a finales de año.',
    resumen: 'Cuatro semanas en Múnich, tres de ellas de investigación en ciencia cuántica.',
    descripcion:
      'La cuota es de 220 euros e incluye el alojamiento, no la comida; el viaje lo reembolsan después, hasta 1,400 euros.',
  },
  {
    nombre: 'Becas de maestría y doctorado de SENACYT',
    url: 'https://www.senacyt.gob.pa/la-senacyt-tiene-seis-convocatorias-de-becas-para-maestrias-y-doctorados-en-2027/',
    estado: 'Hasta el 3 de febrero de 2027, 2:00 p. m.',
    cierre: '2027-02-03',
    estadoCerrado: 'La de centros de excelencia cerró el 3 de febrero de 2027.',
    resumen: 'Para después de la licenciatura. Esta fecha es la de las maestrías en centros de excelencia; hay otras cinco convocatorias, con plazos entre el 27 de enero y el 11 de febrero.',
    descripcion:
      'Una es para maestros de primaria del sistema oficial que quieran una maestría en Didáctica de la Matemática.',
  },
  {
    nombre: 'Escuela CIMPA en El Salvador',
    url: 'https://www.cimpa.info/en/node/8004',
    estado: 'Hasta el 11 de marzo de 2027',
    cierre: '2027-03-11',
    estadoCerrado: 'El plazo cerró el 11 de marzo de 2027.',
    resumen: 'Del 11 al 23 de julio, en San Salvador y en español: análisis, ecuaciones diferenciales y geometría.',
    descripcion:
      'Es para los últimos años de la licenciatura en Matemática, posgrado y profesores. Se puede pedir ayuda para el viaje y la estadía. Si estudias Matemática, es la que más te recomendamos.',
  },
  {
    nombre: 'Cursos y convocatorias del C-TASC',
    url: 'https://c-tasc.org.pa/convocatorias',
    estado: 'Se anuncian en su página.',
    cerrada: true,
    resumen: 'El centro nacional de semiconductores, con sede en la UTP.',
    descripcion:
      'En 2026 dio un curso de ocho meses de diseño de circuitos y dos cursos cortos sobre cómo se hacen los chips. Si te atrae la parte experimental de la cuántica, empieza por aquí.',
  },
  {
    nombre: 'Jornada de Iniciación Científica (JIC)',
    url: 'https://utp.ac.pa/sites/default/files/documentos/2026/pdf/lineamientos-jic-2026.pdf',
    estado: 'Cada año. Faltan las fechas nacionales de 2027; la UTP hace la suya al final del primer semestre.',
    cerrada: true,
    resumen: 'El concurso nacional de investigación para estudiantes de licenciatura, en equipos de dos o tres con un docente de su universidad.',
    descripcion:
      'En 2026 cada universidad escogió a sus equipos entre mayo y agosto. Pregunta antes si aceptan trabajos teóricos, porque las reglas solo mencionan prototipos y experimentos.',
  },
  {
    nombre: 'Semillero de Investigación en Educación Superior (SIES)',
    url: 'https://www.senacyt.gob.pa/convocatoria-de-semillero-de-investigacion-en-educacion-superior-2026-ronda-i/',
    estado: 'Cada año. La de 2027 no se ha anunciado.',
    cerrada: true,
    resumen: 'Fondos de SENACYT para la tesis: hasta B/.15,000 en licenciatura, en los dos últimos años de la carrera.',
    descripcion:
      'Hace falta un asesor con doctorado.',
  },
  {
    nombre: 'Journeys into Theoretical Physics',
    lang: 'en',
    url: 'https://www.ictp-saifr.org/2027-activities/',
    estado: 'Será del 19 al 25 de julio de 2027. Todavía no abre.',
    cerrada: true,
    resumen: 'Una semana de física teórica en São Paulo para estudiantes de América Latina en su último año de licenciatura.',
  },
  {
    nombre: 'Outsourcing Math Research',
    lang: 'en',
    url: 'https://sites.google.com/view/outsourcingmathresearch/home',
    estado: 'Sin convocatoria abierta',
    cerrada: true,
    resumen: 'Mentoría, seminarios e investigación en matemática a distancia, en español y en inglés.',
    descripcion:
      'Lo llevan voluntarios; escríbeles para preguntar.',
  },
];

export const cursos = [
  {
    nombre: 'Fundamentos de la información cuántica',
    url: 'https://quantum.cloud.ibm.com/learning/es/courses/basics-of-quantum-information',
    descripcion: 'Curso gratuito de IBM, escrito por John Watrous y traducido al español. Pide álgebra lineal básica y números complejos.',
  },
  {
    nombre: 'Física universitaria, volumen 3',
    url: 'https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/7-introduccion',
    descripcion: 'Libro gratuito de OpenStax, en español. El capítulo 7 es de mecánica cuántica.',
  },
  {
    nombre: 'Esencia del álgebra lineal',
    url: 'https://www.youtube.com/playlist?list=PLIb_io8a5NB2DddFf-PwvZDCOUNT1GZoA',
    descripcion: 'Videos cortos de 3Blue1Brown, en español. Sirven para ver qué hace una matriz antes de calcular con ella.',
  },
];

export const lecturas = [
  {
    nombre: 'Understanding Quantum Information and Computation',
    lang: 'en',
    url: 'https://arxiv.org/abs/2507.11536',
    descripcion: 'El curso completo de Watrous en un solo PDF gratuito, en inglés. Llega hasta la corrección de errores.',
  },
  {
    nombre: 'Quantum Computation and Quantum Information',
    lang: 'en',
    url: 'https://www.cambridge.org/highereducation/books/quantum-computation-and-quantum-information/01E10196D0A682A6AEFFEA52D53BE9AE',
    descripcion: 'El libro de Nielsen y Chuang, el clásico del área. En inglés; búscalo primero en una biblioteca.',
  },
  {
    nombre: 'arXiv',
    url: 'https://arxiv.org/',
    descripcion: 'Aquí se publican gratis muchísimos artículos de física y matemática, a menudo antes de que los revise una revista.',
  },
];

export const colegio = [
  {
    nombre: 'Problemas de la Olimpiada Panameña de Matemática',
    url: 'https://opm.org.pa/recursos/',
    descripcion: 'Problemas de competencias anteriores, para resolver con calma y con compañeros.',
  },
  {
    nombre: 'FUNDAPROMAT',
    url: 'https://fundapromat.org/',
    descripcion: 'Una fundación panameña que organiza actividades gratuitas de matemática para todas las edades.',
  },
  {
    nombre: 'Laboratorio de péndulos de PhET',
    url: 'https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab_es.html',
    descripcion: 'Una simulación en español. Después intenta medir la gravedad de Panamá con un péndulo de verdad, como hicieron en Portobelo en 1704.',
  },
  {
    nombre: 'Jóvenes Científicos',
    url: 'https://www.senacyt.gob.pa/programa-de-jovenes-cientificos-para-el-ano-2027-ronda-2/',
    estado: 'La convocatoria para 2027 ya cerró',
    cerrada: true,
    descripcion: 'Programa de SENACYT para estudiantes de octavo a duodécimo grado que quieren investigar con un científico.',
  },
];

export const volver = [
  {
    nombre: 'Inserción de Profesionales, ronda II de 2026',
    url: 'https://www.senacyt.gob.pa/convocatoria-publica-para-la-insercion-de-profesionales-2026-ronda-ii/',
    estado: 'Hasta el 17 de febrero de 2027, 3:00 p. m.',
    cierre: '2027-02-17',
    estadoCerrado: 'Esta ronda cerró el 17 de febrero de 2027.',
    descripcion: 'SENACYT paga hasta tres años para que una institución de Panamá contrate a un panameño con doctorado. Hay que haber tenido una beca de SENACYT o haber hecho el doctorado en una de las 200 primeras universidades del ranking QS, y haber vuelto al país a más tardar el 5 de febrero de 2027.',
  },
];

export const consejos = [
  {
    titulo: 'Lee el artículo en desorden',
    texto: 'Primero el resumen, las figuras y las conclusiones; después lo demás. Escribe la pregunta y el resultado con tus palabras, y anota lo que no entiendas.',
  },
  {
    titulo: 'Repite antes de inventar',
    texto: 'Reproducir una figura o un cálculo es la mejor manera de entender un artículo. Después cambia una sola cosa y compara.',
  },
  {
    titulo: 'Haz la pregunta más pequeña',
    texto: 'Si suena a «estudiar tal cosa en general», todavía es muy grande. Quédate con un solo caso que puedas terminar en dos semestres.',
  },
  {
    titulo: 'Escríbele a quien hizo el trabajo',
    texto: 'Preséntate en dos líneas, haz una pregunta concreta y no pidas más de una cosa. Si no te contesta, no lo tomes a mal y escríbele a otra persona.',
  },
  {
    titulo: 'Usa la IA, pero comprueba todo',
    texto: 'Ayuda a buscar, a programar y a revisar cuentas. La pregunta la escoges tú, y cada paso lo compruebas antes de seguir, porque los errores se acumulan.',
  },
  {
    titulo: 'Un posgrado puede venir pagado',
    texto: 'Muchos doctorados y algunas maestrías de investigación pagan un sueldo. Depende de cada lugar, así que pregunta antes de mandar la solicitud.',
  },
];
