// Textos del resumen para compartir por WhatsApp y redes: cuatro hojas verticales (npm run pdf).
// El título de la primera es el de la portada del sitio; los temas salen de temas.mjs y el contacto, de contacto.mjs.

export const pdfResumen = {
  titulo: 'Resumen de la Red Panameña de Computación e Información Cuántica',
  para: 'Para estudiantes de física, matemática e ingeniería',

  porque: {
    titulo: 'Por qué cuántica',
    datos: [
      { cifra: '×4.4', texto: 'Lo que crecieron, de 2005 a 2025, los artículos sobre computación e información cuántica. Los de todas las ciencias juntas, ×2.4.' },
      { cifra: '2029', texto: 'El año en que IBM planea tener lista su primera computadora cuántica grande que corrige errores.' },
      { cifra: '0', texto: 'Los laboratorios que necesitas para empezar. Bastan el álgebra lineal, papel y una laptop.' },
    ],
    cierre: 'En Panamá casi nadie publica todavía sobre esto: quien empiece ahora llega temprano.',
    fuentes: 'Fuentes: OpenAlex e IBM.',
  },

  temas: {
    titulo: 'Posibles temas de tesis',
    texto: 'Puede ser una investigación tuya o, si tu facultad lo acepta, una síntesis de lo que otros publicaron.',
    ademas: 'En la página hay también pasantías, escuelas y becas con sus fechas, e ideas fuera de la cuántica.',
  },

  empezar: {
    titulo: 'Cómo empezar',
    pasos: [
      'Mira en la página los temas de tu carrera.',
      'Cuéntanos de ti: tu universidad, tu carrera y lo que te interesa.',
      'Con la aprobación de un profesor asesor de tu universidad, te acompañamos como asesores externos.',
    ],
    meta: 'Queremos una red donde los panameños investiguen juntos desde cualquier provincia y colaboren con instituciones y empresas de otros países.',
  },
};
