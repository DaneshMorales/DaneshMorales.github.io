// Los identificadores son enlaces permanentes en /preguntas/#<id>.
export const preguntas = [
  {
    id: 'colegio',
    indice: 'Colegio',
    pregunta: '¿Puedo pedir orientación desde el colegio?',
    respuesta: 'Sí. <a href="{{raiz}}contacto/?motivo=colegio">Indica qué tema te interesa</a> y qué has estudiado en clase para que podamos sugerirte una lectura adecuada.',
  },
  {
    id: 'docente-colegio',
    indice: 'Docentes de colegio',
    pregunta: '¿Pueden orientar a docentes de colegio?',
    respuesta: 'Sí. Podemos ayudarte a elegir un texto de física o matemática y a plantear una pregunta para tus estudiantes. <a href="{{raiz}}contacto/?motivo=docente-colegio">Escríbenos con el grado y el tema de la clase</a>.',
  },
  {
    id: 'centro-regional',
    indice: 'Centros regionales',
    pregunta: '¿Puedo consultar desde un centro regional?',
    respuesta: 'Sí, la orientación puede ser a distancia. Si preparas una tesis, consulta con tu escuela quién podría asesorarte en tu centro.',
  },
  {
    id: 'otro-tema',
    indice: 'Otras áreas',
    pregunta: '¿Puedo proponer un tema fuera de la cuántica?',
    respuesta: 'Sí. Puedes <a href="{{raiz}}contacto/?tema=otro">proponer una pregunta</a> de física teórica, matemática pura o matemática aplicada. Danesh también puede orientarte en sistemas dinámicos y geometría diferencial.',
  },
  {
    id: 'tesis',
    indice: 'Asesoría de tesis',
    pregunta: '¿Pueden asesorar mi tesis?',
    respuesta: 'Podemos revisar contigo y con tu profesor el alcance de un <a href="{{raiz}}temas/">tema de tesis</a>. La asesoría formal depende de la aprobación de tu universidad y de nuestra disponibilidad.',
  },
  {
    id: 'cuantica',
    indice: 'Preparación',
    pregunta: '¿Qué necesito saber para estudiar información cuántica?',
    respuesta: 'Para empezar con un qubit te conviene repasar vectores, matrices y números complejos. Cada tema de tesis indica qué conocimientos hacen falta.',
  },
  {
    id: 'programar',
    indice: 'Programación',
    pregunta: '¿Hace falta programar?',
    respuesta: 'Para trabajar en una demostración puede bastar con lápiz y papel. Varias de las simulaciones que proponemos se pueden hacer en Python.',
  },
  {
    id: 'computadora-cuantica',
    indice: 'Equipos',
    pregunta: '¿Necesito acceso a una computadora cuántica?',
    respuesta: 'Puedes simular circuitos pequeños en una computadora común. Algunos temas incluyen la opción de probarlos en un procesador cuántico si tienes acceso.',
  },
  {
    id: 'posgrado',
    indice: 'Posgrado',
    pregunta: '¿Cómo puedo colaborar si estoy en un posgrado?',
    respuesta: '<a href="{{raiz}}contacto/?motivo=posgrado">Cuéntanos qué investigas</a> y qué lectura le recomendarías a un estudiante de licenciatura que quiera conocer tu área.',
  },
  {
    id: 'retorno',
    indice: 'Grupos de investigación',
    pregunta: '¿Cómo encuentro investigadores de mi área en Panamá?',
    respuesta: 'Consulta las <a href="{{raiz}}recursos/#explorar">líneas de investigación de la UP y la UTP</a>. Puedes escribir a los autores de trabajos afines al tuyo para conocer sus proyectos actuales.',
  },
  {
    id: 'primer-mensaje',
    indice: 'Primer correo',
    pregunta: '¿Qué incluyo en el primer correo?',
    respuesta: 'Describe brevemente tu área de estudio o de docencia y el motivo de tu consulta. Si la pregunta se refiere a un artículo, incluye el enlace y la página.',
  },
];
