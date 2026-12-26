// Textos ajenos que se citan en «Por carrera», y artículos de Wikipedia en español donde buscar cada palabra.
//
// Las citas van tal cual están en la fuente. No las corrijas ni las resumas: si hay que cortar, márcalo con […], y lo
// que se agregue para que se entienda va entre corchetes.
//
// ¿Cómo ves? es la revista de divulgación de la UNAM. Permite reproducir sus textos sin fines de lucro, con la fuente
// completa y la dirección. Los de Wikipedia llevan licencia CC BY-SA 4.0: el aviso está al final de la página.

const wiki = (articulo) => `https://es.wikipedia.org/wiki/${encodeURIComponent(articulo.replaceAll(' ', '_')).replaceAll('%2C', ',')}`;
const deWikipedia = (titulo, articulo, texto) => ({ texto, titulo, fuente: 'Wikipedia', url: wiki(articulo) });
const deComoVes = (titulo, autor, numero, ruta, texto) => ({ texto, titulo, fuente: `de ${autor}. Revista <cite>¿Cómo ves?</cite>, n.º ${numero}, UNAM`, url: `https://www.comoves.unam.mx/numeros/${ruta}` });

const SUENO = ['El sueño de la computación cuántica', 'Daniel Martín Reina', 253, 'articulo/253/el-sueno-de-la-computacion-cuantica'];

export const citas = {
  qubit: deComoVes(...SUENO,
    'Un bit cuántico, o cúbit, tiene más posibilidades de almacenar información que uno clásico porque, además de los dos estados clásicos 0 y 1, puede encontrarse en combinaciones de ambos. Dicho de otra manera, puede estar parcialmente en uno y otro al mismo tiempo.'),

  grupo: deWikipedia('Grupo', 'Grupo (matemática)',
    'Las simetrías (es decir, las rotaciones y las reflexiones) de un cuadrado forman un grupo llamado diédrico […]. Un cuadrado tiene ocho simetrías.'),
  pauli: deWikipedia('Corrección de errores cuántica', 'Corrección de errores cuántica',
    'En un registro de bits clásicos el único error posible es la inversión de los bits, pero en un registro de qubits […] también es posible la inversión del signo […] El canal de error puede inducir una inversión en el bit, en el signo, o en ambos.'),
  shor: deComoVes(...SUENO,
    'El tiempo que tarda una computadora clásica en factorizar un número de n cifras —es decir, descomponerlo en un producto de números primos— crece exponencialmente con el número de cifras. […] En 1994 el matemático estadounidense Peter Shor desarrolló un algoritmo cuántico que reducía notablemente el número de pasos a realizar.'),

  superconductores: deComoVes(...SUENO,
    'La técnica más extendida utiliza corrientes en circuitos de superconductores (materiales que no oponen resistencia al paso de la corriente eléctrica cuando su temperatura baja de un cierto valor crítico). Con el fin de trabajar con estos cúbits el mayor tiempo posible es necesario mantenerlos muy fríos, a temperaturas cercanas al cero absoluto, inferiores a las del espacio exterior.'),
  iones: deComoVes('Los premios Nobel de ciencias naturales 2012', 'Martha Duhne', 169, 'rafagas/169',
    'En su laboratorio en Colorado, David Wineland y su equipo atraparon unos átomos en una trampa construida con campos eléctricos. Por medio de pulsos de luz láser puso los átomos en dos niveles de energía al mismo tiempo. Otro láser sirvió para observar esta situación sin alterarla.'),
  atomos: deComoVes('Premio Nobel de física', 'Martha Duhne', 240, 'rafagas/240',
    '[Arthur] Ashkin demostró en la década de los años 70 que la luz láser se puede usar para manipular partículas diminutas, de unas millonésimas de metro. Con esto inventó unas pinzas ópticas con la capacidad de atrapar átomos, virus o células.'),
  fotones: deComoVes('Ondas de espacio, ondas de tiempo', 'Miguel Alcubierre', 68, 'articulo/68/ondas-de-espacio-ondas-de-tiempo',
    'Si separamos un rayo de luz en dos, los enviamos en direcciones diferentes, los reflejamos de vuelta, y los volvemos a combinar, los dos rayos interfieren. Si las distancias que recorrieron son iguales, la interferencia será constructiva y veremos un haz brillante, si las distancias son distintas y la diferencia es tal que se combinan crestas con valles, los rayos se anulan y no vemos nada.'),
  rmn: deComoVes('Para verte mejor: el cuerpo por dentro', 'Gertrudis Uruchurtu', 181, 'articulo/181/para-verte-mejor-el-cuerpo-por-dentro',
    'Cuando una persona está inmersa en un campo magnético muy intenso, los ejes de rotación de los protones del agua tienden a alinearse con el campo. Por medio de otro campo magnético oscilante se puede alterar la orientación de estas brújulas diminutas, que luego tratarán de volverse a orientar en la dirección del campo. Al hacerlo, emiten radiación electromagnética en forma de ondas de radiofrecuencia […].'),

  entorno: deComoVes(...SUENO,
    'El principal obstáculo es que las propiedades cuánticas que hacen especiales a los cúbits (superposición y entrelazamiento) son muy frágiles, y desaparecen ante la más mínima interacción con el entorno. Dicho de otro modo, si los cúbits no están perfectamente aislados, la más mínima perturbación introducirá errores en los cálculos y alterará el resultado.'),
};

export const definiciones = Object.fromEntries(Object.entries({
  grupo: ['Grupo', 'Grupo (matemática)'],
  pauli: ['Matrices de Pauli'],
  puerta: ['Puerta cuántica'],
  correccion: ['Corrección de errores cuántica'],
  toro: ['Toro', 'Toro (geometría)'],
  homotopia: ['Homotopía'],
  topologia: ['Topología'],
  shor: ['Algoritmo de Shor'],
  modular: ['Aritmética modular'],
  rsa: ['RSA'],
  qubit: ['Cúbit'],
  superposicion: ['Superposición cuántica'],
  entrelazamiento: ['Entrelazamiento cuántico'],
  superconductividad: ['Superconductividad'],
  josephson: ['Efecto Josephson'],
  trampa: ['Trampa iónica'],
  ion: ['Ion'],
  laser: ['Láser'],
  pinzas: ['Pinza óptica'],
  rydberg: ['Átomo de Rydberg'],
  foton: ['Fotón'],
  divisor: ['Divisor de haz'],
  interferometro: ['Interferómetro de Mach-Zehnder'],
  resonancia: ['Resonancia magnética nuclear'],
  espin: ['Espín'],
  microondas: ['Microondas'],
  atenuador: ['Atenuador', 'Atenuador de magnitud'],
  cero: ['Cero absoluto'],
}).map(([clave, [nombre, articulo = nombre]]) => [clave, { nombre, url: wiki(articulo) }]));
