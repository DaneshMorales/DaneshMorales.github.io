// Textos de la página de temas (trato de tú).

export const textosTemas = {
  titulo: 'Temas de tesis que podemos supervisar',
  descripcion:
    'Catorce temas de computación cuántica para tesis de licenciatura en Panamá, explicados en pasos sencillos, y algunas ideas de control, geometría diferencial, sistemas dinámicos y matemática pura.',
  entrada:
    'Catorce temas de computación cuántica para una tesis de licenciatura y, al final, ideas de otras áreas que podemos apoyar. Ninguno necesita laboratorio: se trabajan con lápiz, papel y una laptop.',
  pdf: 'Todos los temas en un PDF',

  comoFunciona: {
    titulo: 'Cómo trabajamos',
    texto: [
      'Escoges un tema o traes el tuyo. Te damos lecturas para empezar, nos reunimos por videollamada cada semana o cada dos y revisamos tus borradores. No cobramos.',
      'El asesor oficial de la tesis es un profesor de tu universidad; si no tienes uno, te ayudamos a buscarlo y a explicarle el tema. Cuántas tesis podemos llevar a la vez depende del semestre, así que <a href="#contacto">escríbenos</a> con tiempo.',
    ],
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

  // Solo en el PDF, que circula por separado. En la web, estas reglas están en la página de estudiantes.
  asesores: {
    titulo: 'Para el profesor que asesora',
    texto: [
      'El asesor oficial es siempre un profesor de la universidad del estudiante. El reglamento de la UP admite tesis teóricas, y permite consultores con formación en el tema si el asesor los autoriza. En la UTP, el «Trabajo Teórico» es una de las opciones para graduarse y pide una investigación inédita.',
      'En 2026 la SENACYT ofreció hasta B/.15,000 por tesis de licenciatura. La convocatoria de 2027 todavía no se ha anunciado.',
    ],
  },

  otros: {
    titulo: 'Ideas fuera de la cuántica',
    texto: [
      'Estas ideas también se pueden realizar desde Panamá. Como no son nuestra especialidad, las podemos apoyar, pero no supervisar: te damos lecturas para empezar y te ayudamos a buscar un profesor del área que dirija la tesis.',
      'Las tres primeras las contamos en nuestro <a href="{{raiz}}estudiantes/#charla">diálogo de octubre</a>.',
    ],
  },

  propio: {
    titulo: 'También puedes traer tu propia pregunta',
    texto: [
      '<a href="#contacto">Escríbenos</a> aunque la idea esté a medias. Si no sabemos del tema, te ayudamos a buscar a alguien que sí.',
    ],
  },
};
