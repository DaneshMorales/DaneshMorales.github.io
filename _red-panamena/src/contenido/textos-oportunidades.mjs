// Textos de la página «Oportunidades para estudiantes». Los temas están en temas.mjs y las convocatorias, en recursos.mjs.

export const textosOportunidades = {
  titulo: 'Oportunidades para estudiantes',
  descripcion:
    'Temas de tesis en computación e información cuántica para estudiantes de matemática, física e ingeniería de Panamá, qué te piden en una tesis, y pasantías, escuelas y becas con sus fechas.',
  entrada:
    'Queremos comenzar esta iniciativa reclutando estudiantes de licenciatura o maestría de universidades nacionales que tengan interés o curiosidad por las ciencias cuánticas. Una gran manera de comenzar es escribir una tesis sobre estos temas: con la aprobación de un profesor asesor de tu universidad, nosotros podemos acompañarte como asesores externos. Si te interesan estos temas y no quieres hacer una tesis, también puedes <a href="#contacto">escribirnos</a>.',

  proyectos: {
    titulo: 'Posibles proyectos de tesis',
    texto: ['Aquí tenemos posibles proyectos de tesis para estudiantes panameños, basados en sus carreras e intereses. Lo bueno de la investigación en computación e información cuántica es que no se necesita un laboratorio ni materiales.'],
    pdf: 'PDF de temas de investigación',
    escoge: 'Escoge tu carrera',
    primero: 'Buen primer tema',
    rotulos: { sintesis: 'Como síntesis', investigacion: 'Como investigación', necesitas: 'Necesitas' },
  },

  tesis: {
    titulo: 'Qué te piden en una tesis',
    texto: ['Esto dicen los reglamentos de la Universidad de Panamá (UP) y de la Universidad Tecnológica (UTP). Cada facultad tiene además el suyo, así que confírmalo con tu profesor asesor.'],
    lista: [
      {
        titulo: 'Investigación propia o síntesis',
        texto: 'No siempre hace falta descubrir algo nuevo. También puedes hacer una síntesis: leer varios artículos, explicarlos con tus palabras y completar las demostraciones. En la UP la tesis puede ser así, <a href="https://www.up.ac.pa/sites/default/files/2019-03/Reglamento%20de%20Trabajo%20de%20Graduaci%C3%B3n.pdf">documental</a>, también <a href="https://vicinvestigacion.up.ac.pa/sites/vicinvestigacion/files/2026-08/REGLAMENTO%20ESPECIAL%20FINAL%203.1.pdf">en la maestría</a>. En la UTP hace falta un paso más: el <a href="https://fie.utp.ac.pa/sites/fie.utp.ac.pa/files/documentos/2021/pdf/guia-trabajo-graduacion_teorico-tpractico-ver-01-2021.pdf">trabajo teórico</a> pide resultados nuevos, y el teórico-práctico, aplicar la teoría a un problema.',
      },
      {
        titulo: 'Una propuesta',
        texto: 'Antes de empezar presentas la pregunta, el plan y lo que vas a leer, y tu facultad lo aprueba. En Ingeniería Eléctrica de la UTP se puede entregar <a href="https://fie.utp.ac.pa/sites/fie.utp.ac.pa/files/documentos/2021/pdf/guia-trabajo-graduacion_teorico-tpractico-ver-01-2021.pdf">desde el primer semestre del último año</a>, al menos seis meses antes de la defensa.',
      },
      {
        titulo: 'Una defensa',
        texto: 'Al final expones tu trabajo en público ante un tribunal de tres profesores, que te hacen preguntas. En la UTP lo preside tu asesor, y hay <a href="https://fisc.utp.ac.pa/sites/fisc.utp.ac.pa/files/pdf/Instructivo%20Completo%20de%20Trabajo%20de%20Graduaci%C3%B3n.pdf">hasta una hora para exponer y otra para responder</a>.',
      },
    ],
    profesores: 'Si eres profesor y te gustaría asesorar una tesis en estos temas, <a href="#contacto">escríbenos</a> también.',
  },

  figuras: {
    toro: {
      titulo: 'El código tórico en acción',
      descripcion: 'Red cuadrada cuyos bordes opuestos están pegados, como en una rosca. Los errores, en rojo, se corrigen uniendo sus extremos con caminos azules. Si el resultado da la vuelta completa a la red, la información se pierde.',
      leyenda: 'Los bordes opuestos están pegados, como en una rosca. Rojo: qubits que fallaron. Puntos oscuros: lo único que se ve al revisar. Azul: la corrección. Si el rojo y el azul juntos dan la vuelta completa, se pierde la información.',
      control: 'Qubits que fallan',
      cuenta: { bien: 'Corregidos', mal: 'Perdidos' },
      avisos: { bien: 'Corregido: los lazos que quedan no dan la vuelta.', mal: 'Se perdió: un lazo dio la vuelta completa.' },
      cien: 'Hacer 100 intentos',
      nota: 'Prueba con 5&nbsp;% y con 14&nbsp;%. En una red muy grande, esta corrección funciona mientras falle menos del 10&nbsp;% de los qubits.',
    },
    ruido: {
      titulo: 'Dos errores con el mismo promedio',
      descripcion: 'Dos círculos con una aguja que debería quedarse en su sitio después de cada operación. En el primero, cada error la empuja siempre hacia el mismo lado y se aleja deprisa. En el segundo, los errores van a un lado o al otro al azar y se aleja mucho más despacio.',
      rotulos: ['Siempre hacia el mismo lado', 'A un lado o al otro, al azar'],
      leyenda: 'Las dos agujas se equivocan lo mismo en cada operación. Tras 100 operaciones, el error que siempre va al mismo lado es unas diez veces mayor.',
      operaciones: 'operaciones',
    },
    esferas: {
      titulo: 'Dos maneras de sortear puntos en una esfera',
      descripcion: 'Dos esferas que giran, con cientos de puntos cada una. En la primera se sortearon la latitud y la longitud, y los puntos se amontonan en los polos. En la segunda están repartidos por igual.',
      rotulos: ['Sorteando la latitud', 'Bien sorteados'],
      leyenda: 'En la de la izquierda se sorteó cada ángulo por separado, y los puntos se amontonan en los polos. En la de la derecha, ningún lugar tiene ventaja.',
    },
    circuito: {
      leyenda: 'El circuito del tema. Los dos qubits auxiliares, a₀ y a₁, comparan qubits vecinos: si alguno pasó de 0 a 1 o al revés, la medida lo delata sin leer la información guardada.',
    },
    brazo: {
      titulo: 'Dos caminos para el mismo movimiento',
      descripcion: 'Dos brazos robóticos de dos piezas que van de la misma postura inicial a la misma postura final en el mismo tiempo. El primero mueve cada articulación a velocidad constante. El segundo sigue la geodésica y gasta menos energía.',
      rotulos: ['Cada articulación por su cuenta', 'Por la geodésica'],
      leyenda: 'Los dos brazos salen de la misma postura, llegan a la misma y tardan lo mismo. El de la derecha sigue la geodésica: recoge el codo en el camino y, en promedio, necesita un {{ahorro}}&nbsp;% menos de energía de movimiento.',
      energia: 'energía',
    },
  },

  convocatorias: {
    titulo: 'Convocatorias, por fecha',
    proxima: 'Próxima convocatoria', // en la puerta de la portada
    oficial: 'Página oficial',
    texto: ['Pasantías, escuelas y becas. Revisadas el 25 de diciembre de 2026; las horas son de Panamá. Confirma siempre en la página oficial, porque las fechas cambian.'],
    sinFecha: 'Otras que todavía no tienen fecha',
  },

  otros: {
    titulo: 'Ideas fuera de la cuántica',
    texto: [
      'Si conoces a alguien a quien quizás no le interese la cuántica, estos temas también se pueden investigar desde Panamá. Como no son nuestra especialidad, los podemos apoyar, pero no supervisar: damos lecturas para empezar y ayudamos a buscar un profesor del área que dirija la tesis.',
    ],
  },
};
