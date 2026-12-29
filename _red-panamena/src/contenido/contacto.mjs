// Cierre de todas las páginas: a quién escribir y qué decir.
// `universidades` aparece en la portada y en la propuesta (trato de usted) y `estudiantes` en las otras páginas (trato de tú).

export const contacto = {
  personas: [
    { nombre: 'Danesh Morales Hashemi', correo: 'danesh.moraleshashemi@uwaterloo.ca' },
    { nombre: 'Marc Urcia', correo: 'marc.urciasoto@uwaterloo.ca' },
  ],

  universidades: {
    titulo: 'Escríbanos',
    texto: [
      'Con tres líneas basta: dónde trabaja, qué enseña o investiga y qué le gustaría intentar. De ahí acordamos una videollamada de media hora.',
      'Y si conoce a alguien a quien le pueda interesar, pásele esta página.',
    ],
    asunto: 'Investigación cuántica en Panamá',
    compartir: 'Una propuesta para que en Panamá se investigue más en cuántica, física y matemática:',
  },

  estudiantes: {
    titulo: 'Escríbenos',
    texto: [
      'Dinos en qué universidad o colegio estás y qué te gustaría investigar. Puedes escribir sin tener tema y sin haber llevado cuántica.',
      'Si tienes un compañero o un profesor al que le pueda interesar, pásale esta página.',
    ],
    asunto: 'Quiero hacer una tesis en teoría',
    compartir: 'Temas de tesis en computación cuántica, física y matemática para estudiantes de Panamá:',
  },

  pie: [
    'Iniciativa independiente. Las universidades e instituciones que se nombran aquí no la patrocinan ni la avalan.',
    'Letra: Alegreya, de Juan Pablo del Peral, Huerta Tipográfica (Argentina). Mapas: World Data Bank II y Natural Earth.',
  ],
};
