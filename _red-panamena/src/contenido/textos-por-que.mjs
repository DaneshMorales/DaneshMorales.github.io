// Textos de la página «Por qué cuántica» (trato de tú). Cada parte contesta una pregunta.
//
// Cada cifra está comprobada en la fuente que se enlaza (25 de diciembre de 2026). Las de publicaciones
// salen de publicaciones.mjs: al añadir un año hay que revisar este texto.
//
// `mas` es lo que se ve al pulsar «Más datos».

export const textosPorQue = {
  titulo: 'Por qué estudiar computación e información cuántica',
  descripcion:
    'Para qué sirve una computadora cuántica, quién publica sobre el tema, cuánto dinero recibe, qué trabajo hay y por qué en Panamá. Cada dato lleva su fuente.',
  entrada:
    'Escoger una carrera es una apuesta, y es normal preguntarse si esta tiene salida. Aquí están los datos, cada uno con su fuente, para que decidas tú.',

  paraQue: {
    titulo: '¿Para qué sirve una computadora cuántica?',
    texto: [
      'Se espera que ayude a calcular cómo se comportan moléculas y materiales, algo que a las computadoras comunes <a href="https://doi.org/10.1145/3571725">les cuesta mucho</a>. También se sabe que una lo bastante grande rompería el cifrado RSA, con el que hoy se protegen muchos datos. Ninguna de las actuales puede hacerlo.',
      'Las máquinas de hoy cometen demasiados errores, y todavía <a href="https://arxiv.org/abs/2510.19928">no se ha demostrado</a> que resuelvan un problema práctico mejor que una computadora común. Corregir esos errores es en buena parte un problema de matemática, y a eso nos dedicamos.',
    ],
  },

  publicaciones: {
    titulo: 'Se publica cada vez más, y en más países',
    texto: [
      'Entre 2005 y 2025, los artículos sobre este tema se multiplicaron por 4.4. Los de todas las ciencias juntas, por 2.4. En 2025, el <a href="https://www.nobelprize.org/prizes/physics/2025/press-release/">Nobel de Física</a> fue para los experimentos que mostraron efectos cuánticos en un circuito eléctrico, la base de algunas de las computadoras cuánticas de hoy.',
      'En América Latina publican sobre todo Brasil, México, Argentina, Chile y Colombia. Panamá casi no aparece todavía, aunque aquí <a href="{{raiz}}propuesta/#ya-hay">ya se trabaja en temas vecinos</a>, como la óptica cuántica. Quien empiece ahora llega temprano.',
    ],
    figura: {
      titulo: 'Artículos de computación e información cuántica en revistas científicas',
      descripcion: 'Mapa del mundo. Cada país está pintado según los artículos que publicó en 2025: mientras más oscuro, más artículos. Los que más publican son China y Estados Unidos; les siguen Alemania, India y el Reino Unido. En 2000 publicaban 43 países y territorios; en 2025, 107.',
      // Los nombres del mapa y lo que se ve al acercarse se escogen en scripts/figuras/mundo.mjs
      tramos: 'Artículos de cada país en el año',
      acercar: 'Acércate a una región',
      vistas: { mundo: 'Mundo', centroamerica: 'Centroamérica', suramerica: 'Suramérica', europa: 'Europa', asia: 'Asia', africa: 'África' },
      columnas: 'Artículos por año, de 741 en el año 2000 a 8,592 en 2025.',
      unidad: 'artículos',
      control: 'Escoge un año',
      pista: 'Toca un país para acercarte y ver cuántos publicó.',
      leyenda: 'Mientras más oscuro el país, más artículos con algún autor allí. Cuenta hecha con <a href="https://openalex.org">OpenAlex</a>, una base de datos abierta, el 25 de diciembre de 2026.',
      enlaceConsulta: 'Ver la consulta',
    },
  },

  dinero: {
    titulo: 'Las empresas y los gobiernos ponen dinero',
    texto: [
      'En 2025 las empresas de cuántica recibieron 10,885 millones de dólares, casi cuatro veces lo del año anterior. No sube todos los años: en 2023 bajó un 35&nbsp;%.',
    ],
    mas: [
      'Los gobiernos han comprometido unos 55,700 millones de dólares desde 2013, según una estimación que <a href="https://doi.org/10.1787/5e55e7ab-en">recoge la OCDE</a>. En noviembre de 2025 ya tenían una estrategia nacional para la cuántica 18 de los países de esa organización, y también la Unión Europea. El <a href="https://www.gov.uk/government/publications/national-quantum-strategy/national-quantum-strategy-accessible-webpage">Reino Unido</a> apartó 2,500 millones de libras para diez años y <a href="https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transformacion-digital-y-funcion-publica/paginas/2025/240425-lopez-estrategia-cuantica.aspx">España</a>, 808 millones de euros hasta 2030. <a href="https://minciencia.gob.cl/archivos/sharing/1765921440/4584">Chile</a> publicó su estrategia nacional en diciembre de 2025.',
    ],
    figura: {
      titulo: 'Dinero que recibieron las empresas de cuántica en el mundo',
      columnas: 'Millones de dólares por año, de 126 en 2014 a 10,885 en 2025. Subió a 2,808 en 2022, bajó a 1,834 en 2023 y volvió a subir.',
      unidad: 'millones de dólares',
      desde: 2014,
      // Sumas por año de la figura 3.a del informe del MIT, en millones de dólares
      serie: [126, 183, 259, 397, 415, 739, 807, 2275, 2808, 1834, 2753, 10885],
      leyenda: 'Capital privado, bolsa y fondos públicos. Fuente: <a href="https://qir.mit.edu/funding/">Quantum Index Report 2026</a>, del MIT, con datos de The Quantum Insider.',
    },
  },

  trabajo: {
    titulo: 'También hay trabajo sin doctorado',
    texto: [
      'Un <a href="https://doi.org/10.1140/epjqt/s40507-026-00477-z">estudio</a> revisó 3,641 ofertas de empleo en cuántica de 2023 y 2024, de todo el mundo. Cuatro de cada diez pedían licenciatura o maestría, y una de cada tres, doctorado. El 49&nbsp;% mencionaba física; el 27&nbsp;%, programación, y el 20&nbsp;%, electrónica.',
      'El sector todavía es pequeño: en 2025 trabajaban unas <a href="https://quantumconsortium.org/global-quantum-computing-market-to-double/">16,500 personas</a> en empresas dedicadas solo a la cuántica, 2,000 más que el año anterior. Casi todas están en otros países, así que cuenta con salir un tiempo. Para prepararse ya hay <a href="https://qir.mit.edu/education/">83 maestrías</a> con la palabra «cuántica» en el nombre, en 23 países; un año antes eran 68.',
    ],
  },

  respaldo: {
    titulo: 'Si la cuántica tarda, lo que aprendiste te sirve',
    texto: [
      'Nadie sabe cuándo habrá una computadora cuántica que resuelva problemas útiles, y puede tardar más de lo que anuncian las empresas. Si tarda, te quedan el álgebra lineal, la probabilidad, la programación y la costumbre de demostrar lo que afirmas. Con eso se trabaja en inteligencia artificial, finanzas, ingeniería y seguridad informática.',
      'De los licenciados en Matemática que la UP graduó en 2022 y <a href="https://dirplanificacion.up.ac.pa/sites/dirplanificacion/files/2026-07/Ocupacio%CC%81nLaboralGraduadosUniversidadPanama%CC%812024.pdf">encuestó dos años después</a>, trabajaba el 82&nbsp;%; el promedio de todas las carreras fue 66&nbsp;%. En Estados Unidos, el 57&nbsp;% de los <a href="https://physicstoday.aip.org/news/smaller-share-of-physics-grads-enter-workforce">recién graduados de física</a> que trabajan está en la empresa privada.',
    ],
  },

  panama: {
    titulo: 'Panamá puede llegar a ser una potencia regional',
    texto: [
      'La posición ayuda. Por aguas panameñas pasan <a href="https://www.telemetro.com/nacionales/amp-supervisa-cables-submarinos-que-sostienen-el-trafico-internet-la-region-n6086638">siete sistemas de cables submarinos</a>, y en diciembre de 2026 Google y una empresa panameña empezaron a instalar otro; la <a href="https://www.infobae.com/america/agencias/2026/12/16/panama-formaliza-alianza-con-google-para-instalar-cable-submarino-y-centro-de-datos/">estación de María Chiquita</a>, en Colón, podrá recibir cuatro. La información cuántica también puede viajar por fibra: entre Sicilia y Malta ya se repartieron <a href="https://doi.org/10.1073/pnas.1818752116">fotones entrelazados por 96 kilómetros de cable submarino</a>. Cruzar un océano es mucho más difícil, y cómo hacerlo es un problema abierto.',
      'También están aquí el <a href="{{raiz}}propuesta/#c-tasc">C-TASC</a>, que ya forma gente en semiconductores, y un centro bancario que tendrá que cambiar el cifrado que una computadora cuántica grande podría romper.',
      'Para aprovecharlo hay que estar preparados, y formar a un investigador toma unos diez años. Por eso conviene empezar ya.',
    ],
    camino: {
      titulo: 'Dónde estarías en los próximos diez años',
      pregunta: 'Hoy',
      desde: 2027,
      hasta: 2036,
      tramos: [
        { nombre: 'Colegio', anios: 2 },
        { nombre: 'Licenciatura', anios: 4 },
        { nombre: 'Maestría', anios: 2 },
        { nombre: 'Doctorado', anios: 4 },
        { nombre: 'Ya con doctorado', anios: 4 },
      ],
      // `corre`: años que se adelanta la tira. `inicial`: la que se ve sin JavaScript.
      opciones: [
        { nombre: 'Estoy en el colegio', corre: 0 },
        { nombre: 'Empiezo la universidad', corre: 2, inicial: true },
        { nombre: 'Termino la licenciatura', corre: 6 },
      ],
      fechas: [
        {
          anio: 2029,
          texto: 'IBM <a href="https://www.ibm.com/roadmaps/quantum/">planea</a> tener lista su primera computadora cuántica que corrige errores.',
          estarias: ['empezando la licenciatura', 'en tercer año de la licenciatura', 'empezando el doctorado'],
        },
        {
          anio: 2030,
          texto: 'Al terminar este año, la agencia de normas técnicas de Estados Unidos <a href="https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf">desaconsejará</a> el cifrado RSA, que hoy protege muchos datos. Después de 2035 no lo admitirá.',
          estarias: ['en segundo año de la licenciatura', 'terminando la licenciatura', 'en el doctorado'],
        },
        {
          anio: 2035,
          texto: 'Termina la primera <a href="https://minciencia.gob.cl/archivos/sharing/1765921440/4584">estrategia cuántica de Chile</a>, que empezó en 2025.',
          estarias: ['empezando el doctorado', 'en el doctorado', 'con el doctorado terminado'],
        },
        {
          anio: 2036,
          texto: '<a href="{{raiz}}propuesta/#metas">Nuestra meta</a> para este año: un centro de investigación teórica en Panamá, con puestos para quien se formó afuera y quiere volver.',
          estarias: ['en el doctorado', 'terminando el doctorado', 'con varios años de experiencia después del doctorado'],
        },
      ],
      leyenda: 'Es un ejemplo, con cuatro años de licenciatura, dos de maestría y cuatro de doctorado. Hay quien tarda más, y muchos empiezan a trabajar antes de llegar al final.',
    },
  },

  datos: 'Los números, año por año',
};
