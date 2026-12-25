// Enlaces directos en /contacto/?motivo=<id>. Cada borrador se puede editar.
export const contacto = {
  titulo: 'Contacto',
  entrada: 'Escríbenos si buscas orientación en física o matemática, o si te interesa colaborar desde tu colegio o universidad.',
  privacidad: 'El borrador se prepara en tu dispositivo. Tú lo envías desde tu correo.',
  orientacion: {
    danesh: 'También puede orientarte en sistemas dinámicos y geometría diferencial.',
  },
  motivos: [
    {
      id: 'orientacion',
      texto: 'Pedir orientación',
      asunto: 'Orientación',
      borrador: 'Me interesa investigar y quisiera saber por dónde empezar.',
    },
    {
      id: 'colegio',
      texto: 'Consultar como estudiante de colegio',
      asunto: 'Física y matemática en el colegio',
      borrador: 'Estoy en el colegio y quisiera saber qué lecturas de física o matemática son adecuadas para mi nivel.',
    },
    {
      id: 'docente-colegio',
      texto: 'Consultar como docente de colegio',
      asunto: 'Orientación para docentes de colegio',
      borrador: 'Busco orientación para trabajar una pregunta de física o matemática con mis estudiantes de colegio.',
    },
    {
      id: 'tesis',
      texto: 'Consultar sobre una tesis',
      asunto: 'Tesis de licenciatura',
      borrador: '¿Podemos conversar sobre una posible tesis de licenciatura?',
    },
    {
      id: 'proyecto',
      texto: 'Proponer una pregunta',
      asunto: 'Pregunta de investigación',
      borrador: 'Quisiera consultar cómo abordar una pregunta de investigación.',
    },
    {
      id: 'docente',
      texto: 'Colaborar como docente universitario',
      asunto: 'Investigación con estudiantes',
      borrador: 'Me gustaría conversar sobre cómo orientar a mis estudiantes en su primer trabajo de investigación.',
    },
    {
      id: 'institucion',
      texto: 'Escribir desde una universidad',
      asunto: 'Investigación en nuestra universidad',
      borrador: '¿Podemos conversar sobre las líneas de investigación de nuestra universidad y cómo incorporar a más estudiantes?',
    },
    {
      id: 'posgrado',
      texto: 'Colaborar desde el posgrado',
      asunto: 'Colaboración desde el posgrado',
      borrador: 'Me gustaría compartir lo que estudio en el posgrado con estudiantes de Panamá.',
    },
    {
      id: 'retorno',
      texto: 'Conocer grupos de investigación en Panamá',
      asunto: 'Continuidad de la investigación en Panamá',
      borrador: 'Me interesa conocer qué grupos en Panamá trabajan en mi área de investigación.',
    },
  ],
};
