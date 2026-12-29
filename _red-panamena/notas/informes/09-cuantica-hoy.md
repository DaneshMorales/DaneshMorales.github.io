# Computación e información cuánticas: estado real a diciembre de 2026

**Etiquetas.** **VERIFICADO** = abrí y leí la fuente primaria, el documento oficial o el resumen oficial del artículo. **PROBABLE** = se apoya en un preprint sin revisión por pares, en una sola fuente secundaria o en una inferencia mía (se dice cuál). **NO ENCONTRADO** = lo busqué y no apareció; no equivale a «no existe».
**Fecha de consulta** de todas las fuentes: 24 de diciembre de 2026.

## Lo esencial (máx. 200 palabras)

- Las computadoras cuánticas existen y se usan gratis por internet. No hay una demostración aceptada de que resuelvan un problema práctico mejor que una computadora convencional.
- Lo que cambió: desde diciembre de 2024 hay experimentos revisados por pares en los que agregar qubits reduce el error.
- La teoría mueve el campo: el costo estimado de romper RSA-2048 bajó de 20 millones a menos de 1 millón de qubits, con los mismos supuestos de máquina.
- Bancos y Estado: NIST no permitirá RSA ni curvas elípticas después de 2035. El certificado raíz de la firma electrónica de Panamá es RSA y vence en 2053. No es una emergencia; es una tarea por planificar.
- IBM da 10 minutos gratis cada 28 días. Panamá no está en su lista de países sin cuenta personal. Para profesores hay cuentas de clase sin tarjeta.
- Datos incómodos: el sector emplea a poca gente y en 2026 la inteligencia artificial empezó a resolver problemas abiertos de matemáticas y de teoría cuántica. El sitio debe reconocer ambas cosas.

## Frases listas para el sitio (exactas, sin exagerar)

1. Las computadoras cuánticas ya existen y se pueden usar por internet, pero todavía no se ha demostrado que resuelvan un problema práctico mejor que una computadora convencional. *(apoyo: A)*
2. No son más rápidas para todo. Se espera que ayuden en problemas muy particulares, como simular moléculas y materiales o factorizar números grandes. *(B)*
3. La mayor esperanza está en química y materiales, aunque nadie ha probado una ventaja general. En rutas y logística no hay ventaja demostrada. *(B)*
4. El gran obstáculo son los errores. Desde 2024 hay experimentos en los que usar más qubits baja el error; falta lograrlo en máquinas mucho más grandes. *(A)*
5. Ninguna computadora cuántica de hoy puede romper el cifrado de un banco. Cambiar ese cifrado toma años, y por eso ya hay normas nuevas y un calendario que llega a 2035. *(C)*
6. No hace falta una computadora cuántica para investigar teoría cuántica: en la Universidad de Panamá ya se publica. *(E)*
7. Con una computadora corriente y un programa gratuito se simulan circuitos de corrección de errores con miles de qubits. *(D)*
8. Las fechas que anuncian las empresas para 2029 o 2033 son planes, no resultados. *(A)*

## Qué es un qubit y qué es corregir errores cuánticos (80 a 120 palabras)

> Un bit vale 0 o 1. Un qubit es un sistema físico controlado, como un átomo o un circuito superconductor, cuyo estado puede ser una combinación de ambos valores. Al medirlo solo se obtiene un 0 o un 1, con probabilidades que dependen de esa combinación. Un algoritmo cuántico organiza las combinaciones para que las respuestas equivocadas se cancelen y la correcta sea la más probable. El entorno altera los qubits con facilidad, y un estado cuántico desconocido no se puede copiar para tener un respaldo. Corregir errores cuánticos es repartir la información entre muchos qubits y hacer mediciones que revelan qué error ocurrió sin revelar, ni dañar, la información guardada.

## Datos verificados

### A. Qué pueden y qué no pueden hacer hoy

- **Google mostró que, con un código de superficie, agrandar el código reduce el error: el error lógico se divide entre 2,14 cada vez que la distancia aumenta en dos.** VERIFICADO
  - Fuente: https://doi.org/10.1038/s41586-024-08449-y («Quantum error correction below the surface code threshold», Nature 638, 920–926; en línea 9 dic 2024); texto abierto: https://arxiv.org/abs/2408.13687
  - Cita: «beyond break-even»
  - Confianza: alta, revisado por pares. Matiz obligatorio: es UN qubit lógico usado como memoria (101 qubits, 0,143 % de error por ciclo), no una computadora útil.
- **Un equipo con hasta 448 átomos (Harvard, MIT, QuEra) reunió los elementos de una arquitectura tolerante a fallas, con una reducción de errores también de 2,14.** VERIFICADO
  - Fuente: https://doi.org/10.1038/s41586-025-09848-5 (Nature 649, 39–46; en línea 10 nov 2025); https://arxiv.org/abs/2506.20661
  - Cita: «all key elements of a universal, fault-tolerant quantum processing architecture» (versión de arXiv)
  - Confianza: alta, revisado por pares.
- **Google repitió la reducción de errores con otro código, el de color (factor 1,56).** VERIFICADO
  - Fuente: https://doi.org/10.1038/s41586-025-09061-4 (Nature 645, 614–619; en línea 26 may 2025); https://arxiv.org/abs/2412.14256
  - Confianza: alta, revisado por pares.
- **Quantinuum informó en octubre de 2026 una reducción de errores mucho mayor (factor 12) en su procesador Helios, de 98 iones.** PROBABLE (preprint)
  - Fuente: https://arxiv.org/abs/2610.24077 (16 oct 2026); https://arxiv.org/abs/2511.05465 (máquina, 7 nov 2025). Análisis crítico: https://postquantum.com/industry-news/quantinuum-color-code-helios/ (20 oct 2026)
  - Cita: «error suppression by over an order of magnitude»
  - Confianza: media. El mejor punto se apoya en 3 fallas en 29 000 corridas y la decodificación no fue en tiempo real, según el análisis citado.

**Lo que NO pueden hacer hoy**

- **No se ha demostrado que superen a los métodos clásicos en optimización práctica.** VERIFICADO
  - Fuente: https://arxiv.org/abs/2504.03832 (v2, 28 ago 2025), publicado en Nature Computational Science 6, 653–671 (23 jun 2026), https://doi.org/10.1038/s43588-026-00991-1. Entre los 27 autores hay personal de IBM.
  - Cita: «practical demonstrations of quantum advantage in optimization are still missing»
  - Confianza: alta. La cita es de la versión de arXiv; la página de la revista daba error 503.
- **No pueden romper el cifrado en uso. Las estimaciones más recientes piden de unos 10 000 a casi un millón de qubits físicos, según el diseño; los procesadores actuales de IBM y Quantinuum tienen entre 98 y 156.** VERIFICADO el tamaño de las máquinas; PROBABLE las estimaciones (preprints)
  - Fuente: https://arxiv.org/abs/2603.28627 (30 mar 2026), https://arxiv.org/abs/2602.11457 (feb 2026), https://arxiv.org/abs/2505.15917 (21 may 2025); procesadores: https://quantum.cloud.ibm.com/docs/en/guides/processor-types
  - Confianza: alta en que hoy no es posible. Los autores de la cifra más baja advierten que quedan «substantial engineering challenges».
- **Dos investigadores de seguridad informática igualaron los récords de factorización cuántica con una computadora casera de 1981, un ábaco y un perro.** VERIFICADO (es una sátira técnica, con argumento serio)
  - Fuente: https://eprint.iacr.org/2025/1237 (Gutmann y Neuhaus, versión de dic 2025; preprint)
  - Cita: «a VIC-20 8-bit home computer from 1981, an abacus, and a dog»
  - Confianza: alta. Sirve para conversar con un físico escéptico; no hace falta ponerlo en el sitio.
- **Fecha posible, según la agencia alemana de ciberseguridad (BSI): alrededor de 2040, o unos 10 años si ciertos códigos funcionan bien.** VERIFICADO como estimación oficial
  - Fuente: https://bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Quantentechnologien-und-Post-Quanten-Kryptografie/Entwicklungsstand-Quantencomputer/entwicklungsstand-quantencomputer.html (estudio, versión 2.2)
  - Cita: «likely to be available within 15 years»
  - Confianza: alta en la cita; es un pronóstico.

**Afirmaciones de «ventaja cuántica» en disputa**

- **En julio de 2026 IBM y socios anunciaron tres experimentos de ventaja. Son preprints y especialistas independientes discuten su alcance.** VERIFICADO
  - Fuente: https://www.ibm.com/quantum/blog/quantum-advantage (30 jul 2026); https://spectrum.ieee.org/ibm-verifiable-quantum-advantage (IEEE Spectrum, 31 jul 2026)
  - Cita: «highly-contrived problems» (IEEE Spectrum, sobre la mayoría de las demostraciones)
  - Confianza: alta en que la disputa existe.
- **A veces estas afirmaciones se caen: un cálculo que se dijo tomaría 3,2 millones de años en una computadora clásica se hizo después en alrededor de una hora.** VERIFICADO
  - Fuente: https://www.ibm.com/quantum/blog/quantum-advantage-tracker (23 feb 2026); https://arxiv.org/abs/2604.21908 (23 abr 2026)
  - Confianza: alta. Lo cuenta la propia IBM.
- **La excepción que podría citar un especialista: generar números aleatorios certificados con 56 qubits, algo imposible solo con cómputo clásico.** VERIFICADO
  - Fuente: https://doi.org/10.1038/s41586-025-08737-1 (Nature 640, 343–348; en línea 26 mar 2025); https://arxiv.org/abs/2503.20498
  - Cita: «a step towards the practical applicability of today's quantum computers»
  - Confianza: alta, revisado por pares. Los autores piden supuestos adicionales y verificaron con supercomputadoras. Por eso la frase 1 dice «no se ha demostrado» y no «es imposible».
- **Dos teóricos de referencia (Eisert y Preskill) describen una brecha grande entre las máquinas de hoy y las útiles.** VERIFICADO como opinión experta
  - Fuente: https://arxiv.org/abs/2510.19928 («Mind the gaps: The fraught road to quantum advantage», v3, may 2026)
  - Cita: «substantial gaps separate today's»
  - Confianza: alta.

**Hojas de ruta: planes de empresas**

- **IBM planea una máquina de 200 qubits lógicos (Starling) para 2029 y otra de 2000 (Blue Jay) para 2033 o después.** VERIFICADO como plan
  - Fuente: https://www.ibm.com/roadmaps/quantum/
  - Cita: «is subject to change or withdrawal»
  - Confianza: alta en que ese es el plan. Señal de cautela (PROBABLE, una sola fuente de análisis): el módulo Kookaburra, prometido para 2026, no aparece en las notas de IBM de noviembre: https://postquantum.com/engineering-news/ibm-quantum-roadmap-kookaburra/

### B. Para qué se espera usarlas

| Uso | Evidencia a diciembre de 2026 | Plazo prudente (inferencia mía) | Escepticismo fundado |
|---|---|---|---|
| Simular moléculas y materiales | El mejor respaldo teórico; sin ventaja práctica todavía | Cuando haya máquinas grandes con corrección de errores | No hay evidencia de ventaja exponencial general |
| Romper RSA y curvas elípticas | Algoritmo de Shor, demostrado en el papel | Sin fecha; la BSI estima hacia 2040 | Las máquinas actuales son de otro orden de tamaño |
| Optimización y logística | Ninguna ventaja práctica demostrada | Sin fecha | Los programas clásicos son excelentes |
| Aprendizaje automático | Expectativas modestas | Sin fecha | Un ejemplo emblemático de ventaja se cayó (caso Tang, en E) |
| Sensores cuánticos | Resultados de campo publicados | Hoy | No son computadoras; muchas cifras son de fabricantes |

- **Las dos expectativas serias son simular sistemas cuánticos y romper el cifrado en uso; en optimización y aprendizaje automático se esperan mejoras modestas.** VERIFICADO como opinión experta
  - Fuente: https://scottaaronson.blog/?p=9425 (Scott Aaronson, dic 2025)
  - Confianza: alta como opinión de un especialista conocido por criticar las exageraciones.
- **En química, un estudio de 18 autores no halló evidencia de una ventaja exponencial general.** VERIFICADO
  - Fuente: https://doi.org/10.1038/s41467-023-37587-6 (Lee y otros, Nature Communications 14, 1952, 2023); https://arxiv.org/abs/2208.02199
  - Cita: «evidence for such an exponential advantage across chemical space has yet to be found»
  - Confianza: alta, revisado por pares. Agrega que las máquinas aún pueden resultar útiles.
- **Un estudio de noviembre de 2026 calcula que, aun con máquinas futuras a un precio optimista, el cálculo clásico sale más barato en seis de siete sistemas químicos.** PROBABLE (preprint)
  - Fuente: https://arxiv.org/abs/2611.34889 (25 nov 2026)
  - Cita: «classical computation remains cheaper for six of seven systems»
  - Confianza: media.
- **Para que valga la pena hacen falta problemas con pocos datos y aceleraciones mayores que la cuadrática; química y materiales son los mejores candidatos.** VERIFICADO
  - Fuente: https://doi.org/10.1145/3571725 (Hoefler, Häner y Troyer, Communications of the ACM 66(5), 82–87, 2023); https://arxiv.org/abs/2307.00523
  - Cita: «huge potential in material science and chemistry»
  - Confianza: alta.
- **En rutas de vehículos, los autores del banco de pruebas de referencia advierten que todos sus casos ya se resuelven con métodos clásicos.** VERIFICADO
  - Fuente: https://arxiv.org/abs/2504.03832 (secciones 3 y 4.9)
  - Cita: «can be solved to optimality with existing methods»
  - Confianza: alta. **Consecuencia: no prometer que lo cuántico optimizará puertos, el Canal ni las rutas.**
- **Los sensores cuánticos sí dan resultados de campo: un gravímetro registró cambios de masa bajo el volcán Etna y otro detectó un túnel de dos metros.** VERIFICADO
  - Fuente: https://doi.org/10.1029/2022GL097814 (Geophysical Research Letters 49, 29 jun 2022); https://doi.org/10.1038/s41586-021-04315-3 (Nature 602, 590–594, 23 feb 2022)
  - Cita: «detecting a 2-metre tunnel»
  - Confianza: alta, revisados por pares.

### C. Criptografía poscuántica: por qué interesa a bancos y al Estado

- **NIST publicó el 13 de agosto de 2024 tres normas resistentes a computadoras cuánticas: FIPS 203 (ML-KEM, intercambio de claves), FIPS 204 (ML-DSA, firmas) y FIPS 205 (SLH-DSA, firmas).** VERIFICADO
  - Fuente: https://csrc.nist.gov/projects/post-quantum-cryptography (actualizada el 14 dic 2026)
  - Cita: «organizations should begin migrating their systems to quantum-resistant cryptography»
  - Confianza: alta. La norma FN-DSA (FIPS 206) y la de HQC, elegido el 11 mar 2025, seguían sin publicarse.
- **Calendario de NIST: RSA, ECDSA, EdDSA y Diffie-Hellman quedan desaconsejados después de 2030 y no permitidos después de 2035.** VERIFICADO
  - Fuente: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf (NIST IR 8547, final, 27 oct 2026)
  - Cita: «Disallowed after 2035»
  - Confianza: alta. Rige para el gobierno federal de Estados Unidos, no para Panamá. Que marque la pauta de proveedores y bancos corresponsales es inferencia mía: PROBABLE.
- **La razón para empezar antes: alguien puede guardar hoy datos cifrados y leerlos cuando exista la máquina.** VERIFICADO
  - Fuente: la misma NIST IR 8547
  - Cita: «harvest now, decrypt later»
  - Confianza: alta.
- **Estados Unidos pide a sus sistemas de alto valor migrar el intercambio de claves a más tardar el 31 de diciembre de 2030 y las firmas a más tardar el 31 de diciembre de 2031.** VERIFICADO
  - Fuente: https://www.whitehouse.gov/wp-content/uploads/2026/06/eo-14412.pdf (Orden Ejecutiva 14412, 22 jun 2026)
  - Cita: «use PQC for key establishment by December 31, 2030»
  - Confianza: alta.
- **El grupo de ciberseguridad del G7 sugiere al sector financiero 2035 como meta general y 2030 a 2032 para lo más crítico. No es obligatorio y Panamá no es miembro.** VERIFICADO
  - Fuente: https://home.treasury.gov/system/files/136/G7-CEG-Quantum-Roadmap.pdf (ene 2026)
  - Cita: «does not set guidance or regulatory expectations»
  - Confianza: alta.
- **El Estado panameño tiene un caso concreto: el certificado raíz de su firma electrónica, del Registro Público, usa RSA de 4096 bits y vence el 8 de mayo de 2053, 18 años después de 2035.** VERIFICADO
  - Fuente: certificado público http://www.pki.gob.pa/cacerts/caraiz.crt (leído el 24 dic 2026); documento: https://www.firmaelectronica.gob.pa/normativa/P-11-Declaracion-de-Practicas-de-Certificacion.pdf (v0.4, 6 oct 2023, pp. 14–15). El certificado de la «CA de Gobierno de Panamá» es RSA de 2048 bits y vence el 9 de mayo de 2033.
  - Cita: «Fecha de expiración 2053-05-08»; «Longitud de clave RSA 4096»
  - Confianza: alta. **Es el mejor ejemplo local.** Hoy no hay un riesgo conocido: decir «habrá que planificar el cambio», nunca «la firma electrónica es insegura». Antes de publicarlo conviene avisar por cortesía a la Dirección Nacional de Firma Electrónica (decisión de los autores).
- **El Centro Bancario Internacional sumaba 171 816 millones de dólares en activos netos a septiembre de 2026.** PROBABLE (prensa que cita a la Superintendencia de Bancos)
  - Fuente: https://www.laestrella.com.pa/economia/banca-cbi-de-panama-eleva-su-liquidez-al-55-y-amplia-su-red-de-corresponsalias-internacionales-KF26987739 (2 nov 2026)
  - Confianza: media-alta.
- **La base es matemática que un estudiante puede empezar a estudiar: retículos (FIPS 203 y 204) y códigos correctores (HQC).** VERIFICADO en cuanto a la base matemática
  - Fuente: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf (13 ago 2024)
  - Cita: «the computational difficulty of the Module Learning with Errors problem»
  - Confianza: alta. Que sea accesible en licenciatura avanzada es juicio mío.
- **Es un campo con preguntas abiertas: el 30 de noviembre de 2026 se publicó un algoritmo cuántico que debilita en teoría una familia de retículos estructurados. Hoy es impracticable, y NIST mantiene su recomendación de migrar.** VERIFICADO
  - Fuente: https://research.ibm.com/blog/anthropic-pqc-security (Vadim Lyubashevsky, 1 dic 2026); una lectura más preocupada: https://scottaaronson.blog/?p=10405
  - Cita: «do not currently pose a practical threat to either standard»
  - Confianza: alta en lo publicado. El trabajo es de Anthropic y este dossier lo redacta un modelo de Anthropic: use las fuentes independientes.
- **El 2 de diciembre de 2026 el gobierno de Estados Unidos informó que empresas de IA hallaron debilidades en parte de la criptografía en uso, sin amenaza inmediata y generalizada.** VERIFICADO
  - Fuente: https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf ; lectura independiente: https://www.cs.columbia.edu/~smb/blog/2026-12/2026-12-03.html (Steven Bellovin)
  - Cita: «do not present an immediate and widespread threat»
  - Confianza: alta en el comunicado; no hay detalles técnicos públicos. **Recomendación: no entrar en esto en el sitio; cambia de una semana a otra.**

### D. Acceso gratuito a IBM Quantum: condiciones exactas (diciembre de 2026)

| Vía | Tiempo | Requisitos |
|---|---|---|
| Plan abierto (Open Plan) | 10 minutos por ventana móvil de 28 días | Cuenta de IBM Cloud verificada con tarjeta; no se cobra. Solo región us-east |
| Prueba | El mismo plan durante 30 días | Sin tarjeta; al final hay que darla para seguir |
| Promoción única | 180 minutos para usar en 12 meses | Haber usado 20 minutos en 12 meses; cuenta que no sea de prueba |
| Cuenta de clase | 10 minutos al mes por estudiante, 365 días renovables | Solicitud del docente y aprobación; 5 a 100 estudiantes; nadie da tarjeta; sin la promoción de 180 minutos |

- **El plan gratuito da hasta 10 minutos de procesador cuántico por ventana móvil de 28 días.** VERIFICADO
  - Fuente: https://quantum.cloud.ibm.com/docs/en/guides/plans-overview ; https://www.ibm.com/quantum/pricing
  - Cita: «up to 10 minutes per 28-day rolling window»
  - Confianza: alta. Desde noviembre de 2026 IBM lo mide en «unidades de recurso»: 1 equivale a 1 minuto.
- **La promoción de 180 minutos sigue anunciada.** VERIFICADO
  - Fuente: https://www.ibm.com/quantum/blog/open-plan-updates (16 mar 2026). Incluye acceso a ibm_kingston, un procesador Heron r2.
  - Cita: «use 20 minutes of runtime within any 12-month period»
  - Confianza: alta; puede retirarse.
- **La tarjeta se pide para verificar la cuenta, no para cobrar el plan gratuito; la prueba de 30 días no la exige.** VERIFICADO
  - Fuente: https://quantum.cloud.ibm.com/docs/en/guides/support
  - Cita: «for 30 days without providing billing information»
  - Confianza: alta. La tarjeta es la barrera real para muchos estudiantes.
- **Cuentas de clase: de 5 a 100 estudiantes, sin tarjeta para nadie.** VERIFICADO
  - Fuente: https://www.ibm.com/quantum/blog/classroom-accounts (28 may 2026)
  - Cita: «no credit card required for educators or students»
  - Confianza: alta. **Es el dato más útil para un profesor de la UP o la UTP.** Hay 12 módulos de enseñanza que no piden cuenta.
- **Restricción por país: IBM Cloud no admite cuentas de uso personal en 28 países y territorios de África, Asia y Europa. Panamá no está en la lista, ni ningún país de América.** VERIFICADO
  - Fuente: https://cloud.ibm.com/docs/account?topic=account-account-getting-started (sección «Personal use availability»; texto fuente actualizado el 11 nov 2026: https://github.com/ibm-cloud-docs/account/blob/master/acct-getstart-tutorial.md)
  - Confianza: alta en la lista. No creé una cuenta para comprobarlo. El anuncio de IBM de 2023 sobre países ya no está en línea (error 404).
- **Programas gratuitos y de código abierto: Qiskit, Stim, PennyLane, Cirq y PyMatching (licencia Apache 2.0).** VERIFICADO
  - Fuente: https://github.com/Qiskit/qiskit ; https://github.com/quantumlib/Stim ; https://github.com/PennyLaneAI/pennylane ; https://github.com/quantumlib/Cirq ; https://github.com/oscarhiggott/PyMatching
  - Confianza: alta.
- **Los circuitos de corrección de errores (de estabilizadores) se simulan con miles de qubits en una computadora común: Stim analiza uno de 20 mil qubits en 15 segundos.** VERIFICADO
  - Fuente: https://doi.org/10.22331/q-2021-07-06-497 (Gidney, Quantum 5, 497, 2021); base: https://doi.org/10.1103/PhysRevA.70.052328 (Aaronson y Gottesman, 2004)
  - Cita: «can handle thousands of qubits easily» (Aaronson y Gottesman, sobre su programa CHP)
  - Confianza: alta. Razón: basta seguir los generadores del estabilizador, cuyo número crece con el de qubits; no hay que guardar todas las amplitudes.
- **Un circuito cuántico general es otra cosa: la memoria se duplica con cada qubit. El récord de simulación completa es de 50 qubits, en una supercomputadora europea.** VERIFICADO
  - Fuente: https://arxiv.org/abs/2511.03359 (JUQCS-50; Future Generation Computer Systems, 2026)
  - Cita: «a 50-qubit universal quantum computer for the first time»
  - Confianza: alta. En una laptop el límite ronda los 30 qubits: 2^30 amplitudes de 16 bytes son 16 GiB (cálculo propio).

### E. Por qué la teoría está al alcance de un país sin laboratorio cuántico

- **Ya pasa en Panamá: cuatro de los diez autores de un artículo de agosto de 2026 en Physical Review B sobre aislantes topológicos firman por la Universidad de Panamá.** VERIFICADO en Crossref
  - Fuente: https://doi.org/10.1103/7zjc-4b4r (Physical Review B 114, 084307, 24 ago 2026)
  - Confianza: alta en firmas y afiliaciones. Es física teórica de materiales, no computación cuántica. Detalle, y qué autores eran estudiantes: `03-cuantica-en-panama.md`. **No escribir «seríamos los primeros».**
- **Guatemala: Giovanni Ramírez, de la Universidad de San Carlos, es coautor de trabajos sobre entrelazamiento con colegas de España, Francia e Italia.** VERIFICADO (OpenAlex y arXiv)
  - Fuente: https://doi.org/10.1088/1751-8121/aa6268 (Journal of Physics A 50, 164001, 2017); https://doi.org/10.1103/PhysRevB.107.L121114 (Physical Review B, 2023)
  - Confianza: alta. Es el espejo más cercano: universidad pública centroamericana, teoría y colaboración externa.
- **Uruguay: cuatro autores de la Universidad de la República publicaron en 2006 un artículo analítico sobre caminatas cuánticas, citado unas 130 veces.** VERIFICADO (OpenAlex y arXiv)
  - Fuente: https://doi.org/10.1103/PhysRevA.73.042302 (Physical Review A 73, 042302); https://arxiv.org/abs/quant-ph/0507264
  - Confianza: alta.
- **Paraguay: de la Universidad Nacional de Asunción salen trabajos sobre autómatas afines y sobre optimización en computadoras cuánticas adiabáticas.** VERIFICADO autoría y afiliación (OpenAlex)
  - Fuente: https://doi.org/10.1007/s11047-017-9652-z (Villagra y Yakaryılmaz, Natural Computing, 2017); https://doi.org/10.1016/j.entcs.2016.12.003 (Barán y Villagra, 2016)
  - Confianza: media-alta; leí el registro bibliográfico, no los artículos.
- **Un proyecto de segundo año de licenciatura en la Universidad de Sídney terminó en un código de corrección de errores publicado en Nature Communications.** VERIFICADO
  - Fuente: https://doi.org/10.1038/s41467-021-22274-1 («The XZZX surface code», 12 abr 2021); https://www.eurekalert.org/news-releases/912744
  - Cita: «What started out as a second-year physics project»
  - Confianza: alta. No atribuir nacionalidad al primer autor: no la encontré. Contó con cuatro coautores expertos.
- **Ewin Tang encontró para su tesis de licenciatura, a los 18 años, un algoritmo clásico casi tan rápido como uno cuántico que se creía insuperable.** VERIFICADO
  - Fuente: https://doi.org/10.1145/3313276.3316310 (STOC 2019, una sola firma); https://www.quantamagazine.org/teenager-finds-classical-alternative-to-quantum-recommendation-algorithm-20180731/
  - Cita: «only polynomially slower than the quantum algorithm»
  - Confianza: alta. Tuvo de asesor a un especialista de primer nivel: sin mentoría el caso no se repite.
- **En matemáticas puras: Hannah Cairo, a los 17 años, refutó una conjetura de análisis de 40 años.** VERIFICADO
  - Fuente: https://arxiv.org/abs/2502.06137 (feb 2025); https://www.quantamagazine.org/at-17-hannah-cairo-solved-a-major-math-mystery-20250801/
  - Confianza: alta. Es un caso excepcional; no presentarlo como lo esperable.
- **El costo estimado de romper RSA-2048 bajó de 20 millones de qubits (2019) a menos de un millón (2025), con los mismos supuestos de máquina: solo cambió la teoría.** VERIFICADO
  - Fuente: https://arxiv.org/abs/2505.15917 (Craig Gidney, un solo autor, 21 may 2025); https://arxiv.org/abs/1905.09749 (Gidney y Ekerå, publicado en Quantum 5, 433, 2021)
  - Cita: «I make the same assumptions as in 2019»
  - Confianza: alta. El de 2025 es preprint y su autor trabaja en Google: prueba que la palanca es teórica, no que cualquiera tenga esos medios.
- **Encontrar problemas concretos donde lo cuántico sirva es, según un equipo de Google, esencial y recibe pocos recursos.** VERIFICADO como diagnóstico experto
  - Fuente: https://arxiv.org/abs/2511.09124 («The Grand Challenge of Quantum Applications», nov 2025)
  - Cita: «essential and currently under-resourced challenges»
  - Confianza: alta.

### F. Empleo: datos serios

- **Es un sector pequeño: unas 16 500 personas en empresas dedicadas solo a lo cuántico en 2025, 2000 más que el año anterior.** VERIFICADO
  - Fuente: https://quantumconsortium.org/global-quantum-computing-market-to-double/ (QED-C, 14 abr 2026)
  - Cita: «an increase of 2,000 workers in a single year»
  - Confianza: media; es un consorcio de la propia industria.
- **La OCDE y la Oficina Europea de Patentes contaron unas 620 vacantes al mes en Canadá, Reino Unido y Estados Unidos juntos, con el máximo a fines de 2022.** VERIFICADO
  - Fuente: https://link.epo.org/web/publications/studies/en-mapping-the-global-quantum-ecosystem.pdf (dic 2025, sección 6.1)
  - Cita: «averaging around 620 monthly postings for quantum-related skills»
  - Confianza: alta. Es la fuente más sobria.
- **El MIT ve un repunte: en Estados Unidos la proporción de vacantes que piden habilidades cuánticas llegó a su máximo a inicios de 2026.** VERIFICADO
  - Fuente: https://qir.mit.edu/workforce (Quantum Index Report 2026, oct 2026)
  - Cita: «increased more than fivefold since 2011»
  - Confianza: alta. Es una proporción, no un número de empleos.
- **De 3641 vacantes en el mundo (2023 y 2024), 34 % pedía doctorado y 40 % licenciatura o maestría; 49 % mencionaba física.** VERIFICADO
  - Fuente: https://doi.org/10.1140/epjqt/s40507-026-00477-z (EPJ Quantum Technology 13, 36, 2 mar 2026); https://arxiv.org/abs/2503.19004
  - Confianza: alta, revisado por pares; una sola bolsa de empleo, concentrada en Estados Unidos y Europa. **No hay un mercado cuántico panameño que prometer.**

### G. Objeciones de un decano escéptico

1. **«Es una burbuja.»** Tiene parte de razón. En 2025 el mercado mundial fue de 1900 millones de dólares y solo el capital de riesgo invirtió 4900 millones (QED-C, misma nota). *Respuesta:* una burbuja afecta a las acciones, no al álgebra lineal, la teoría de códigos ni la mecánica estadística que aprende el estudiante.
2. **«Se nos van.»** Tiene razón: el doctorado y el empleo están casi siempre afuera. *Respuesta:* la teoría permite seguir colaborando desde Panamá, como muestran la UP y la Universidad de San Carlos. No prometer que evita la fuga.
3. **«No hay masa crítica.»** Tiene razón. Panamá invirtió en investigación y desarrollo 0,196 % del PIB en 2024; el promedio de América Latina y el Caribe fue 0,68 % en 2023 (VERIFICADO; Banco Mundial, indicador GB.XPD.RSDV.GD.ZS leído por su API, base del 16 dic 2026; página para personas: https://data.worldbank.org/indicator/GB.XPD.RSDV.GD.ZS?locations=PA-ZJ). *Respuesta:* por eso se propone empezar por lo que no necesita equipo y con codirección externa.
4. **«Las aplicaciones están lejos.»** Tiene razón. *Respuesta:* la única con calendario es la criptografía poscuántica, y en Panamá toca a la banca y a la firma electrónica del Estado.
5. **«¿Para qué formar teóricos si la inteligencia artificial ya demuestra teoremas?»** Es la objeción nueva y la más difícil. Reuters documentó en 2026 varios problemas abiertos resueltos con IA y la inquietud de investigadores jóvenes (https://cyprus-mail.com/2026/12/19/ai-upends-mathematics-as-machines-tackle-problems-once-reserved-for-humans, 19 dic 2026). Un teórico cuántico dice lo mismo de su campo: «a tsunami is coming over the next couple years» (https://scottaaronson.blog/?p=10487, dic 2026). *Respuesta honesta:* nadie sabe cómo quedará la profesión. Elegir preguntas, entender y comprobar respuestas sigue exigiendo formación, y estas herramientas bajan el costo de entrada para un país pequeño, aunque también suben la vara. Si el sitio calla este punto, parecerá desactualizado. (La respuesta es juicio mío, no un dato.)

### H. 2025, Año Internacional de la Ciencia y la Tecnología Cuánticas

- **La Asamblea General de la ONU lo proclamó el 7 de junio de 2024 (resolución 78/287) y pidió a la UNESCO coordinarlo. Coincidió con los cien años de la mecánica cuántica.** VERIFICADO
  - Fuente: https://docs.un.org/es/A/RES/78/287 (texto oficial en español)
  - Cita: «Decide proclamar 2025 Año Internacional de la Ciencia y la Tecnología Cuánticas»
  - Confianza: alta. El texto menciona dos veces la necesidad de apoyar a los países en desarrollo.
- **México impulsó la idea en la UNESCO y Ghana la llevó a la ONU; Perú estuvo entre los seis países que presentaron el proyecto.** VERIFICADO
  - Fuente: https://quantum2025.org/background-history/ ; https://docs.un.org/es/A/78/L.70 (10 may 2024: Finlandia, Ghana, India, Perú, Sudáfrica y Turkmenistán)
  - Confianza: alta. La lista final de patrocinadores consta en el acta, que no abrí.
- **Balance de la UNESCO: más de 1300 actividades en 83 países y territorios y 1,2 millones de participantes. Cerró en Acra, Ghana, el 10 y 11 de febrero de 2026.** VERIFICADO
  - Fuente: https://www.unesco.org/en/years/quantum-science-technology ; https://physicsworld.com/a/international-year-of-quantum-science-and-technology-draws-to-a-close/ (12 feb 2026)
  - Cita: «over 1300 events and activities from 83 countries and regions»
  - Confianza: alta como cifra oficial.
- **¿Participó Panamá?** NO ENCONTRADO. Tres búsquedas sin resultado y ninguna mención de «Panam» en la página de actividades de quantum2025.org. El informe final de la UNESCO (https://unesdoc.unesco.org/ark:/48223/pf0000398055), que debería traer la lista de países, no permite lectura automática. **Lo puede abrir una persona en el navegador; hasta entonces, no afirmar ni negar la participación.**

## No verificado o contradictorio

- **NO ENCONTRADO:** guía de la Superintendencia de Bancos de Panamá sobre criptografía poscuántica (la Memoria 2025 no contiene «cuántic», «criptogr» ni «cifrad»). Decir «no la encontramos».
- **NO ENCONTRADO:** plan público para cambiar los algoritmos de la firma electrónica de Panamá. Solo revisé los documentos de 2023 y el certificado; la declaración de prácticas que hoy enlaza el sitio daba error 403.
- **NO ENCONTRADO:** un artículo teórico de corrección de errores cuánticos firmado por estudiantes de licenciatura de América Latina.
- **Contradictorio:** número de bancos en Panamá (63 según La Estrella; las listas de la Memoria 2025 suman 40, 14 y 2 por tipo de licencia). No citar un número.
- **Contradictorio:** tendencia del empleo cuántico (OCDE: máximo en 2022 y luego estable; MIT: máximo en 2026, como proporción y solo en Estados Unidos).
- **Sin verificar:** la cifra de escasez de especialistas en corrección de errores que difunde Riverlane. Es una empresa interesada y su sitio bloquea la lectura automática.
- **Las estimaciones para romper RSA con menos de un millón de qubits** son preprints y usan supuestos de máquina distintos: no compararlas como si fueran una sola serie. La única comparación limpia es la de Gidney, 2019 y 2025.

## Qué pondría en la web (máx. 10 puntos) y qué NO conviene decir

1. La explicación del qubit de arriba.
2. «Para qué sirve y para qué no», con el límite junto a cada uso.
3. El artículo de la UP en Physical Review B: la prueba está en casa.
4. Guatemala y Uruguay como espejos cercanos.
5. El proyecto de segundo año que terminó en Nature Communications.
6. La caída del costo de romper RSA-2048 como ejemplo de lo que logra la teoría.
7. El calendario 2030 y 2035 en dos frases, con la firma electrónica como tema de estudio local.
8. Las cuentas de clase de IBM y la lista de programas gratuitos, para profesores.
9. Una respuesta breve a «¿y la inteligencia artificial?».
10. Una línea que diga qué no se promete: ni empleo cuántico en Panamá ni aplicaciones a corto plazo.

**No conviene decir:** que lo cuántico «revolucionará» la logística, el Canal o la banca; que «prueba todas las respuestas a la vez»; «supremacía cuántica» sin explicar; fechas de empresas como hechos; «los bancos están en peligro» o «la firma electrónica es insegura»; «faltan miles de empleos»; que Panamá «será» un centro cuántico; ni que aquí «no hay investigación cuántica».
