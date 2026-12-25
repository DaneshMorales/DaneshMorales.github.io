// Fuentes de la portada. En los textos se citan con [[clave]] y se numeran solas
// por orden de aparición. Consultadas el 24 y el 25 de diciembre de 2026.
//
// Campos: texto (HTML sencillo), url y enlace (texto del enlace; si falta, «Ver la fuente»).

import { consulta } from './publicaciones.mjs';

export const fuentes = {
  ctasc: {
    texto: 'Centro de Tecnología Avanzada de Semiconductores, C-TASC AIP. Lo respalda el Decreto Ejecutivo 7 de 30 de abril de 2024.',
    url: 'https://c-tasc.org.pa/conocenos',
  },
  laboratorio: {
    texto: '«Universidad Tecnológica de Panamá inaugura laboratorio de semiconductores y curso», TVN Noticias, 23 de febrero de 2026.',
    url: 'https://www.tvn-2.com/nacionales/universidad-tecnologica-de-panama-inaugura-laboratorio-semiconductores-curso_1_2228957.html',
  },
  mixed: {
    texto: 'C-TASC AIP, «Doce profesionales panameños se gradúan del Curso Mixed-Signal», 20 de octubre de 2026. Lo dieron instructores del Cinvestav de Guadalajara; entre los graduados hay cuatro profesores, de la UTP, la UP y el INADEH.',
    url: 'https://c-tasc.org.pa/noticias/graduandos-mixed-signal',
  },
  foro: {
    texto: 'C-TASC AIP, foro «Semiconductores: oportunidades de desarrollo para Panamá», 22 de octubre de 2026.',
    url: 'https://www.c-tasc.org.pa/noticias/foro-semiconductores-oportunidades-de-desarrollo-para-panama',
  },
  espin: {
    texto: 'P. Steinacker y otros, <cite lang="en">Industry-compatible silicon spin-qubit unit cells exceeding 99% fidelity</cite>, <em>Nature</em> 646, 81–87 (2025). Hay <a href="https://arxiv.org/abs/2410.15590">versión abierta</a>. Los diseñó Diraq, en Sídney, y los fabricó imec, en Lovaina, en obleas de 300&nbsp;mm.',
    url: 'https://doi.org/10.1038/s41586-025-09531-9',
  },
  burkard: {
    texto: 'G. Burkard y otros, <cite lang="en">Semiconductor spin qubits</cite>, <em>Reviews of Modern Physics</em> 95, 025003 (2023). Hay <a href="https://arxiv.org/abs/2112.08863">versión abierta</a>.',
    url: 'https://doi.org/10.1103/RevModPhys.95.025003',
  },
  estrategia: {
    texto: 'Ministerio de Comercio e Industrias y SENACYT, Estrategia Nacional de Semiconductores y Microelectrónica (julio de 2025, en inglés), página 15.',
    url: 'https://web.archive.org/web/20251031094334/https://www.panama-smart.com/wp-content/uploads/2025/09/semiconductorePanamaSmart-EN.pdf',
  },
  deepdive: {
    texto: 'C-TASC AIP, nota de prensa sobre el curso «Deep Dive #2 into Semiconductors», 7 de septiembre de 2026. Los participantes pidieron continuidad con temas como software de diseño, fotónica y computación cuántica.',
    url: 'https://c-tasc.org.pa/noticias/deepdive2',
  },
  qomp: {
    texto: 'Grupo de Óptica Cuántica y Física de la Materia Condensada, Departamento de Física, Universidad de Panamá.',
    url: 'https://fisica.up.ac.pa/v3/research-details.php?focus=1',
  },
  prb: {
    texto: 'B. Lorenzo y otros, <cite lang="en">High harmonic spectroscopy from lower-order to higher-order topological insulators</cite>, <em>Physical Review B</em> 114, 084307 (24 de agosto de 2026).',
    url: 'https://doi.org/10.1103/7zjc-4b4r',
  },
  biard: {
    texto: 'H. Biard, E. Moreno-Pineda y otros, <cite lang="en">Increasing the Hilbert space dimension using a single coupled molecular spin</cite>, <em>Nature Communications</em> 12, 4443 (2021). Moreno-Pineda firma por la Universidad de Panamá, con grupos de Francia y Alemania.',
    url: 'https://doi.org/10.1038/s41467-021-24693-6',
  },
  qc3ai: {
    texto: 'QC3AI-LA, proyecto Erasmus+ 101324075, coordinado por la Universidad de Castilla-La Mancha (octubre de 2026 a septiembre de 2029). La UTP publica la <a href="https://qc3ai-la.utp.ac.pa/es/socios/">lista de socios</a>.',
    url: 'https://www.uned.es/universidad/inicio/internacional/proyectos-internacionales/proyectos-uned/QCEAI.html',
  },
  planup: {
    texto: 'Plan de estudios de la Licenciatura en Física, Universidad de Panamá.',
    url: 'https://facciencias.up.ac.pa/sites/facciencias/files/2025-06/PLAN%20DE%20ESTUDIO%20LIC.%20FISICA.pdf',
  },
  planutp: {
    texto: 'Plan de la Maestría en Ciencias Físicas, UTP, vigente desde enero de 2026.',
    url: 'https://fct.utp.ac.pa/sites/fct.utp.ac.pa/files/documentos/2026/pdf/utp-cyt-m-ciencias-fisicas-2026.pdf',
  },
  ibm: {
    texto: 'IBM Quantum, cuentas de clase para docentes (28 de mayo de 2026). No piden tarjeta.',
    url: 'https://www.ibm.com/quantum/blog/classroom-accounts',
  },
  golfito: {
    texto: '«Sede del Sur de la UCR reúne estudiantes latinoamericanos en escuela sobre tecnologías cuánticas», <em>Semanario Universidad</em> (Costa Rica), 26 de agosto de 2026. La organizó con la Universidad de Stuttgart.',
    url: 'https://semanariouniversidad.com/universitarias/sede-del-sur-de-la-ucr-reune-estudiantes-latinoamericanos-en-escuela-sobre-tecnologias-cuanticas/',
  },
  chile: {
    texto: 'Ministerio de Ciencia, Tecnología, Conocimiento e Innovación de Chile, Estrategia Nacional de Tecnologías Cuánticas 2025–2035 (diciembre de 2025), página 13.',
    url: 'https://minciencia.gob.cl/archivos/sharing/1765921440/4584',
  },
  graduadosup: {
    texto: 'Universidad de Panamá, graduados por facultad y título, año académico 2022, cuadro 20, página 4. En total fueron 9,665.',
    url: 'https://www.up.ac.pa/sites/default/files/2024-01/cuadro-20-BOL-102_0.pdf',
  },
  ocupacion: {
    texto: 'Universidad de Panamá, Observatorio Ocupacional, <em>Ocupación laboral de los graduados</em>, año 2024, cohorte 2022 (mayo de 2026), página 28. Encuesta por teléfono; incluye las carreras con veinte graduados o más, así que Física no aparece.',
    url: 'https://dirplanificacion.up.ac.pa/sites/dirplanificacion/files/2026-07/Ocupacio%CC%81nLaboralGraduadosUniversidadPanama%CC%812024.pdf',
  },
  aip: {
    texto: 'T. Feder, <cite lang="en">Smaller share of physics grads enter workforce</cite>, <em>Physics Today</em>, 4 de diciembre de 2026, con la <a href="https://www.aip.org/statistics/physics-bachelors-initial-employment-academic-years-2023-24-and-2024-25">encuesta del American Institute of Physics</a> a los graduados de 2023–24 y 2024–25. De los que trabajaban, el 57&nbsp;% estaba en la empresa privada.',
    url: 'https://physicstoday.aip.org/news/smaller-share-of-physics-grads-enter-workforce',
  },
  pedeciba: {
    texto: 'Presidencia de Uruguay, 10 de noviembre de 2026. La cifra actual suma investigadores activos, asociados y eméritos.',
    url: 'https://www.gub.uy/presidencia/comunicacion/noticias/ciencia-pedeciba-40-aniversario-mahia-mec',
  },
  nsf: {
    texto: 'National Science Board, <cite lang="en">Publications Output</cite>, NSB-2025-7, tablas por disciplina, con datos de Scopus. Cuenta los artículos con al menos un autor en el país.',
    url: 'https://ncses.nsf.gov/pubs/nsb20257/data',
  },
  semilleros: {
    texto: 'Universidad de Panamá, Reglamento del Programa de Semilleros de Investigación (CGU 2-23), artículos 6, 10 y 14.',
    url: 'https://vicinvestigacion.up.ac.pa/sites/vicinvestigacion/files/2024-09/Reglamento%20General%20del%20Programa%20de%20Semilleros%20de%20Investigaci%C3%B3n%20CGU_N%C2%B02-23.pdf',
  },
  tocumen: {
    texto: '«El tráfico aéreo en Tocumen crece un 14.4 % a noviembre y enlaza 95 rutas», <em>La Estrella de Panamá</em>, 16 de diciembre de 2026: 94 destinos internacionales y uno nacional.',
    url: 'https://www.laestrella.com.pa/economia/el-trafico-aereo-en-tocumen-crece-un-144-a-noviembre-y-enlaza-95-rutas-a-que-destinos-vuela-la-region-GJ28039816',
  },
  tesisup: {
    texto: 'Universidad de Panamá, Reglamento de Trabajo de Graduación (CGU 3-15), artículos 16, 25, 26 y 27.',
    url: 'https://www.up.ac.pa/sites/default/files/2019-03/Reglamento%20de%20Trabajo%20de%20Graduaci%C3%B3n.pdf',
  },
  estatutoutp: {
    texto: 'Estatuto de la UTP, artículo 225: el «Trabajo Teórico» es una de las opciones de graduación y pide una investigación inédita.',
    url: 'https://utp.ac.pa/sites/default/files/documentos/2026/pdf/utp-estatuto-universitario-modificado-cgu-8-5-2025.pdf',
  },
  materiales: {
    texto: 'T. Hoefler, T. Häner y M. Troyer, <cite lang="en">Disentangling hype from practicality</cite>, <em>Communications of the ACM</em> 66(5), 82–87 (2023).',
    url: 'https://doi.org/10.1145/3571725',
  },
  nist: {
    texto: 'NIST IR 8547, calendario para retirar RSA y las curvas elípticas (27 de octubre de 2026).',
    url: 'https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf',
  },
  brechas: {
    texto: 'J. Eisert y J. Preskill, <cite lang="en">Mind the gaps: The fraught road to quantum advantage</cite>, arXiv:2510.19928 (2026).',
    url: 'https://arxiv.org/abs/2510.19928',
  },
  openalex: {
    texto: 'OpenAlex, base de datos abierta de publicaciones científicas: artículos de revistas sobre computación e información cuántica, contados el 25 de diciembre de 2026.',
    url: consulta,
    enlace: 'Ver la consulta',
  },
  qir: {
    texto: 'MIT, <cite lang="en">Quantum Index Report 2026</cite>, con datos de The Quantum Insider. Suma capital privado, bolsa y fondos públicos.',
    url: 'https://qir.mit.edu/funding/',
  },
  cables: {
    texto: '«AMP supervisa cables submarinos que sostienen el tráfico de internet en la región», Telemetro, 28 de julio de 2026.',
    url: 'https://www.telemetro.com/nacionales/amp-supervisa-cables-submarinos-que-sostienen-el-trafico-internet-la-region-n6086638',
  },
  alisios: {
    texto: '«Panamá formaliza alianza con Google para instalar cable submarino y centro de datos», EFE, 16 de diciembre de 2026. El cable se llama Alisios y la empresa es TransOcean Network; la estación, en María Chiquita, podrá recibir hasta cuatro cables.',
    url: 'https://www.infobae.com/america/agencias/2026/12/16/panama-formaliza-alianza-con-google-para-instalar-cable-submarino-y-centro-de-datos/',
  },
  fibra: {
    texto: 'S. Wengerowsky y otros, <cite lang="en">Entanglement distribution over a 96-km-long submarine optical fiber</cite>, <em>PNAS</em> 116, 6684–6688 (2019). Hay <a href="https://arxiv.org/abs/1803.00583">versión abierta</a>.',
    url: 'https://doi.org/10.1073/pnas.1818752116',
  },
  ocde: {
    texto: 'OCDE, <cite lang="en">Promoting the Development of the Semiconductor Ecosystem in Panama</cite> (2026), página 18.',
    url: 'https://doi.org/10.1787/50f1e10d-en',
  },
};
