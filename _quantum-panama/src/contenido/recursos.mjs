// Las rutas internas parten de la raíz del sitio.
// Para las convocatorias, «cierre» es el último día de recepción (AAAA-MM-DD).
export const revisionOportunidades = '2026-12-24';

export const grupos = [
  {
    id: 'colegio',
    indice: 'Colegio',
    titulo: 'En el colegio',
    entrada: 'Dos problemas para resolver por tu cuenta o con tu profesor de matemática o física.',
    recursos: [
      {
        nombre: 'Geometría en una mesa de billar',
        url: 'https://opm.org.pa/problema-de-la-semana-2022-42/',
        descripcion: '¿En qué esquina caerá la bola? Prueba a reflejar la mesa en cada borde y traza el recorrido en línea recta.',
        enlaces: [
          { texto: 'Olimpiada Panameña de Matemática', url: 'https://opm.org.pa/problemas/' },
        ],
      },
      {
        nombre: 'Péndulos en el simulador de PhET',
        url: 'https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab_es.html',
        descripcion: '¿Cuánto tarda el péndulo en ir y volver diez veces? Duplica la masa y mide otra vez. Luego restablece la masa y duplica la longitud de la cuerda.',
      },
      {
        nombre: 'Retos de FUNDAPROMAT para docentes',
        url: 'https://fundapromat.org/project/recursos-didacticos/',
        descripcion: 'Descarga afiches de geometría, álgebra y probabilidad para imprimir o adapta una actividad de los Jolgorios Matemáticos a tu clase.',
      },
    ],
    mas: {
      titulo: 'Cómo preparar un proyecto para Jóvenes Científicos',
      texto: 'En la edición 2027, la SENACYT invitó a estudiantes panameños de 8.º a 12.º grado. Esa ronda ya cerró. Puedes revisar con tu docente el formulario «Idea de proyecto y motivación» y consultar qué temas trabajan los mentores de tu provincia.',
      enlaces: [
        { texto: 'Formularios de la SENACYT', url: 'https://www.senacyt.gob.pa/programa-de-jovenes-cientificos-para-el-ano-2027-ronda-2/' },
        { texto: 'Mentores por provincia y área de investigación (PDF)', url: 'https://www.senacyt.gob.pa/wp-content/uploads/2026/11/mentores-para-el-2027.cleaned-1.pdf' },
      ],
    },
  },
  {
    id: 'explorar',
    indice: 'Universidad',
    titulo: 'En la universidad',
    entrada: 'En tu facultad o centro regional, pregunta qué grupos reciben estudiantes de licenciatura.',
    acciones: [
      { texto: 'Matemática pura y aplicada en la Universidad Autónoma de Chiriquí', url: 'https://unachi.ac.pa/cimape' },
    ],
    recursos: [
      {
        nombre: 'Semilleros de investigación de la Universidad de Panamá',
        url: 'https://vicinvestigacion.up.ac.pa/sites/vicinvestigacion/files/2024-09/Reglamento%20General%20del%20Programa%20de%20Semilleros%20de%20Investigaci%C3%B3n%20CGU_N%C2%B02-23.pdf#page=11',
        descripcion: 'Tres estudiantes y un profesor tutor de la UP pueden formar un semillero en cualquier mes. El artículo 14 del reglamento (PDF) explica cómo inscribirlo.',
        enlaces: [
          { texto: 'Líneas de física y matemática en la UP', url: 'https://facciencias.up.ac.pa/lineasdeInvestigacion' },
        ],
      },
      {
        nombre: 'Jornada de Iniciación Científica de la UTP',
        url: 'https://iniciacioncientifica.utp.ac.pa/participar/',
        descripcion: 'La Universidad Tecnológica de Panamá publica la plantilla del artículo y las guías para estudiantes y asesores de las universidades participantes.',
        enlaces: [
          { texto: 'Modelado y simulación en la UTP', url: 'https://fct.utp.ac.pa/departamento-de-ciencias-exactas' },
        ],
      },
      {
        id: 'tesis',
        nombre: 'Cómo encontrar asesoría para una tesis',
        ruta: 'charla/#capitulos',
        descripcion: 'En nuestra charla hablamos de asesorar a distancia (45:05) y de cómo escribirle a un investigador (50:40).',
        enlaces: [
          { texto: 'Temas de tesis en información cuántica', ruta: 'temas/' },
          { texto: 'Mentoría en matemática en español e inglés', url: 'https://sites.google.com/view/outsourcingmathresearch/home' },
        ],
      },
    ],
  },
  {
    id: 'fundamentos',
    indice: 'Lecturas',
    titulo: 'Lecturas en español',
    entrada: 'Si probaste el simulador, en el capítulo sobre péndulos puedes ver por qué la masa desaparece de la ecuación.',
    recursos: [
      {
        nombre: 'Física y matemática aplicada · OpenStax',
        url: 'https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/15-4-pendulos',
        descripcion: 'En el modelo del péndulo, ¿qué error cometes si aproximas el seno del ángulo por el ángulo en radianes? Compara 5°, 15° y 30°.',
      },
      {
        nombre: 'Álgebra lineal · UNAM',
        url: 'https://dcb.ingenieria.unam.mx/wp-content/themes/tempera-child/CoordinacionesAcademicas/M/AL/Notas/3.pdf#page=10',
        descripcion: '¿Por qué una transformación lineal queda determinada por lo que hace con los vectores de una base? Apuntes de Aldo Jiménez Arteaga (PDF).',
      },
      {
        nombre: 'Fundamentos de la información cuántica · IBM',
        url: 'https://quantum.cloud.ibm.com/learning/es/courses/basics-of-quantum-information',
        descripcion: 'La primera lección usa vectores y matrices para calcular la probabilidad de cada resultado al medir un qubit.',
        enlaces: [
          { texto: 'Simula tu primer circuito en Qiskit', url: 'https://quantum.cloud.ibm.com/docs/es/guides/quick-start' },
        ],
      },
    ],
    mas: {
      titulo: 'Libros, artículos y ejercicios en inglés',
      enlaces: [
        { texto: 'Ejercicios de física teórica del ICTP-SAIFR y Perimeter Institute', url: 'https://journeys.ictp-saifr.org/' },
        { texto: 'The Theory of Quantum Information, de John Watrous', url: 'https://cs.uwaterloo.ca/~watrous/TQI/' },
        { texto: 'Quantum Computation and Quantum Information, de Nielsen y Chuang', url: 'https://www.cambridge.org/highereducation/books/quantum-computation-and-quantum-information/01E10196D0A682A6AEFFEA52D53BE9AE' },
        { texto: 'Trabajos recientes de física cuántica en arXiv', url: 'https://arxiv.org/list/quant-ph/new' },
      ],
    },
  },
  {
    id: 'oportunidades',
    indice: 'Becas y escuelas',
    titulo: 'Becas y escuelas',
    entrada: 'La SENACYT publica convocatorias para estudiar en Panamá y en el extranjero. Estas dos escuelas en Canadá se dirigen a estudiantes de licenciatura.',
    recursos: [
      {
        nombre: 'Información cuántica en Waterloo',
        url: 'https://uwaterloo.ca/institute-for-quantum-computing/outreach/useqip',
        descripcion: 'USEQIP ofrece prácticas de laboratorio del 31 de mayo al 11 de junio de 2027 y ayudas de viaje.',
        cierre: '2027-01-03',
      },
      {
        nombre: 'Física teórica en el Perimeter Institute',
        url: 'https://perimeterinstitute.ca/undergraduate-summer-programs',
        descripcion: 'Del 14 al 25 de junio de 2027. Para quienes conocen mecánica clásica y cuántica y planean iniciar un posgrado en física en 2028 o después. Hay opción de pasantía remunerada.',
        cierre: '2027-01-17',
      },
    ],
    acciones: [
      { texto: 'Convocatorias abiertas de la SENACYT', url: 'https://www.senacyt.gob.pa/convocatorias-abiertas/' },
    ],
  },
  {
    id: 'retorno',
    indice: 'Volver a Panamá',
    titulo: 'Volver a investigar en Panamá',
    entrada: 'Contactos y convocatorias para colaborar con grupos del país durante el posgrado y después de regresar.',
    recursos: [
      {
        nombre: 'Red de Científicos de Panamá en el Exterior',
        url: 'https://panaciencia.senacyt.gob.pa/',
        descripcion: 'La SENACYT invita a investigadores panameños que trabajan en el extranjero a registrar su especialidad e indicar cómo les gustaría colaborar con el país.',
        enlaces: [
          { texto: 'Líneas de investigación de la UP y la UTP', ruta: 'vision/#contexto' },
        ],
      },
      {
        nombre: 'Inserción profesional para panameños con doctorado',
        url: 'https://www.senacyt.gob.pa/convocatoria-publica-para-la-insercion-de-profesionales-2026-ronda-ii/',
        descripcion: 'Esta ronda reúne ofertas para quienes recibieron una beca de la SENACYT o se doctoraron en una de las primeras 200 universidades de la clasificación QS. La SENACYT recibe solicitudes hasta las 3 p. m., hora de Panamá, del día de cierre.',
        cierre: '2027-02-17',
      },
    ],
    acciones: [
      { texto: 'Conversar sobre mi regreso', ruta: 'contacto/?motivo=retorno' },
      { texto: 'Colaborar desde el posgrado', ruta: 'contacto/?motivo=posgrado' },
    ],
  },
];
