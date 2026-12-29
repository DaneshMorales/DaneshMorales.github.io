# Complemento teórico a la investigación que ya se hace en Panamá

*Dossier 07. Todas las consultas en línea: 23–24 de diciembre de 2026. Etiquetas: **VERIFICADO** = abrí la fuente y leí la frase que lo respalda; **PROBABLE** = fuente secundaria fiable o inferencia razonable sin confirmar en fuente primaria; **NO ENCONTRADO** = lo busqué y no existe o no lo pude comprobar.*

## Lo esencial (máx. 200 palabras)

Panamá ya produce ciencia medible y publicada: hidrología del Canal (ACP + CIHH-UTP), ecología tropical de largo plazo (STRI/Barro Colorado), epidemiología de arbovirus y malaria (Gorgas + UTP + MINSA), sismología (IGC-UP, PINS-UTP), oceanografía costera (STRI), metrología de tiempo (CENAMEP AIP), redes eléctricas y optimización (UTP), magnetismo molecular y óptica no lineal (UP). Casi toda es **observacional, experimental o aplicada**. Lo que falta casi por completo es la capa teórica que la cierra: modelos, demostraciones, inferencia, mecánica estadística, teoría de la información. Esa capa es la que **no requiere laboratorio**: requiere un asesor, una computadora y datos públicos — y los datos públicos existen y se descargan (ACP nivel del lago Gatún, 1965–2026 sin días faltantes; Dryad BCI 423 617 árboles CC0; USGS catálogo sísmico; OpenDengue semanal de Panamá; PNAS 2025 con sus datos).

De ahí la tesis de la iniciativa: Panamá no necesita construir primero un laboratorio cuántico para hacer física teórica de primer nivel. Necesita que los datos que ya genera encuentren a la gente que sabe modelarlos. La computación cuántica entra como **puerta de entrada** (es lo que los fundadores pueden asesorar), no como el único destino.

## Filas: lo que ya se hace ↔ la pregunta teórica que lo complementa

---

### Fila 1 — Agua y Canal de Panamá · **la más fuerte**

**(a) Lo que ya se hace — VERIFICADO.**
La Autoridad del Canal de Panamá (ACP) publica el *Anuario Hidrológico*; el de 2025 (publicado mayo de 2026) reporta aportes de 221 m³/s (6977 hm³) en una cuenca de 3338 km², «por encima del promedio histórico de 181 m3/s (5734 hm3) en un 22%» → https://pancanal.com/wp-content/uploads/2021/09/Anuario-Hidrologico-2025.pdf (ACP, mayo 2026).
El Centro de Investigaciones Hidráulicas e Hidrotécnicas (CIHH-UTP) tiene un proyecto activo 2024–2029 sobre variabilidad climática interanual en la cuenca del Canal, IP **Dr. Reinhardt Pinzón**, con la ACP (Héctor De Lima), IMHPA (Berta Olmedo), MRI e ICHARM de Japón, financiado por KAKEN 23KK0077; disdrómetro y cámara de todo el cielo instalados en la azotea del ELII, mediciones desde abril de 2025 → https://cihh.utp.ac.pa/sites/default/files/documentos/2026/pdf/disdrometro_radar.pdf y https://investigadores.utp.ac.pa/proyectos/1360.
Castrellón *et al.* 2025 (J. Hydrology: Regional Studies, DOI 10.1016/j.ejrh.2025.102199), con coautores de la ACP (C.C. Lu, Iván Domínguez, Raúl Matos, Karen Anguizola): la salinidad de Gatún pasó de <0,05 PSU antes de la ampliación a un pico de 0,39±0,19 PSU en junio de 2020.
Muñoz, Lawrence & Wang 2025, «Drying of the Panama Canal in a Warming Climate», *Geophysical Research Letters*, DOI 10.1029/2025GL117038 (17 sep 2025): proyecciones reducidas de escala y corregidas de sesgo; los niveles mínimos anuales del lago bajan de forma sustancial bajo SSP3-7.0 y SSP5-8.5, con operaciones mantenidas constantes.

**(b) La pregunta teórica.**
*¿El sistema Gatún–Alhajuela admite biestabilidad en el sentido de Coutinho–Prado–Kraenkel —es decir, dos estados estacionarios del volumen almacenado para un mismo régimen de lluvia, con una transición catastrófica entre ellos— o su dinámica es monoestable y los mínimos de 2023–24 fueron sólo una excursión grande de un sistema lineal forzado?* La pregunta es decidible: si hay biestabilidad, la varianza condicional de los incrementos diarios del nivel tiene un máximo en un nivel crítico interior, y el modelo con aporte dependiente del volumen (dV = (αR^β V^γ − E)dt + σV dW) gana en verosimilitud al modelo de aporte independiente.

**(c) Matemática y física.**
Ecuaciones diferenciales estocásticas, descomposición deriva–difusión–salto, teoría de bifurcaciones (silla-nodo), máxima verosimilitud y filtros de partículas. Materias de licenciatura que bastan: Cálculo III, Ecuaciones Diferenciales, Probabilidad y Estadística, Métodos Numéricos y un curso de programación. **No hace falta** medida e integración ni cálculo de Itô formal: se puede trabajar con el esquema de Euler–Maruyama y estimación empírica de los momentos condicionales.

**(d) Primer paso realista.**
Reproducir Coutinho, Prado & Kraenkel, *Catastrophic Regime Shift in Water Reservoirs and São Paulo Water Supply Crisis*, arXiv:1506.07134 (IFT-UNESP + USP) sobre el sistema Cantareira, y luego repetir el procedimiento con la serie diaria de Gatún. Datos **VERIFICADO**: `https://evtms-rpts.pancanal.com/eng/h2o/Download_Gatun_Lake_Water_Level_History.csv` — 22 636 filas, 1965-01-01 → 2026-12-22, **cero días faltantes** (lo descargué y lo conté). Índice: `https://evtms-rpts.pancanal.com/eng/h2o/index.html`. ⚠️ **Advertencia legal**: la página dice que el usuario «shall not copy, modify, distribute, transmit, display, publish, or create derivative works» sin consentimiento previo escrito de la ACP. Hay que pedir permiso a la ACP antes de publicar nada derivado; para una tesis conviene escribir a la ACP primero. Mis cálculos propios sobre esa serie (reproducibles): mínimos históricos 78,31 ft (18-may-2016), 78,55 ft (22-abr-1998), 79,24 ft (25-jul-2023); **251 días consecutivos entre el 13-jul-2023 y el 19-mar-2024 fueron mínimos históricos para su fecha del calendario**; descenso medio diario ene–mar: −0,0263 ft/d (1965–99), −0,0287 (2000–15), −0,0351 (2017–26).
Criterio de resultado: una cifra con intervalo de confianza para el cociente de verosimilitudes entre los dos modelos, más la posición (si existe) del nivel crítico en pies. Un resultado negativo —«no hay evidencia de biestabilidad»— **también es un resultado publicable** y hay que decirlo así desde el principio.

**(e) Quién más en el mundo.**
El grupo de Kraenkel en el IFT-UNESP (São Paulo); Scheffer y Dakos en Wageningen sobre indicadores tempranos de transición crítica; y, del lado hidrológico, Castrellón, Jonoski y Popescu en IHE Delft / TU Delft, que presentaron en la EGU 2025 (abstract EGU25-19078) un HEC-HMS de tres subcuencas del Canal acoplado a CMIP6 con caudal medio anual de −10 % a −25 % en dos de las tres.

**(f) Qué NO prometer.**
No prometer que el modelo predice el nivel del lago, ni que sirve para operar el Canal, ni que sustituye los modelos de la ACP (HEC-HMS/HEC-ResSim). No prometer atribución al cambio climático: World Weather Attribution (1 may 2024, https://www.worldweatherattribution.org/) **no pudo atribuir** el secado de 2023-24 al cambio climático antropogénico, y señala que la evapotranspiración en Panamá la mandan el viento, la humedad y la nubosidad más que la temperatura. No ignorar que Kusunoki, Nakaegawa, Pinzón y Fábrega 2019 (*Climate Dynamics*, DOI 10.1007/s00382-019-04842-w) proyectaron un **aumento** de precipitación sobre la cuenca durante casi toda la estación lluviosa: signo contrario a Muñoz 2025. Esa contradicción es precisamente el interés de la pregunta, y hay que presentarla como tal.

---

### Fila 2 — Bosque tropical y mecánica estadística · **muy fuerte**

**(a) Lo que ya se hace — VERIFICADO.**
La parcela de 50 ha de Barro Colorado (STRI) tiene ocho censos completos (1982 y cada cinco años entre 1985 y 2015) de **423 617 árboles** con posición en metros y diámetro en milímetros, publicados en Dryad por Condit, Pérez, Aguilar, Lao, Foster y Hubbell (7 jun 2019), DOI 10.15146/5xcp-0d46, 286,72 MB, licencia **CC0-1.0** → https://datadryad.org/dataset/doi:10.15146/5xcp-0d46. La página pide que se informe a los IP (Condit y Hubbell) de los artículos que se publiquen y advierte que pueden solicitar coautoría.

**(b) La pregunta teórica.**
Villegas, Gili, Caldarelli y Gabrielli (arXiv:2301.05917, publicado como *Phys. Rev. E* **109**, L042402, 2024) mostraron que la comunidad de BCI, vista como percolación continua, tiene una transición ordinaria en r̂c ≈ 2,4 ± 0,1 con exponente de Fisher τ ≈ 2,0 ± 0,1, mientras que la especie más abundante (*Hybanthus prunifolius*) **no muestra escala característica**, con una región ancha de susceptibilidad alta en r̂ ∈ (2,4). Pregunta: *¿el exponente de percolación y la posición del punto crítico cambian de forma sistemática entre censos, y ese cambio se correlaciona con la demografía (especies en expansión frente a especies en contracción) o con la sequía de El Niño de 1982-83 y 2015-16?* Los propios autores señalan que analizar especies en expansión o contracción «is still of great interest».

**(c) Matemática y física.**
Percolación, exponentes críticos y escalamiento de tamaño finito; procesos puntuales espaciales; teoría neutral de la biodiversidad. Materias: Física Estadística (o Termodinámica + Probabilidad), Programación científica, Estadística. Se hace entero con `pandas`, `scipy` y un algoritmo de unión-búsqueda; no hace falta supercómputo.

**(d) Primer paso realista.**
Reproducir la figura de la transición de percolación de arXiv:2301.05917 para el censo de 2010 (el que usan) y luego repetirla para los ocho censos. Criterio de resultado: una tabla de r̂c y τ por censo con barras de error por bootstrap, y una prueba honesta de si las diferencias superan el ruido. Trabajo más reciente que da el contexto: Zgaga, Villegas, Caruso y Gili, arXiv:2611.09479 (6 nov 2026), que encuentran un cruce de organización interactuante a efectivamente neutral por encima de los 20–35 m en ocho censos de BCI.

**(e) Quién más en el mundo.**
El grupo de Miguel A. Muñoz y Jorge Hidalgo en Granada; Andrea Gabrielli y Guido Caldarelli en Roma; Sandro Azaele y Amos Maritan en Padua (teoría neutral espacialmente explícita); Annette Ostling en Michigan.

**(f) Qué NO prometer.**
No prometer que la criticidad implica fragilidad del bosque ni que sirve para predecir mortalidad de árboles: el vínculo entre criticidad estadística y riesgo ecológico es exactamente lo que está en disputa. No llamar «autoorganización crítica» a lo que en BCI a nivel de comunidad resultó ser una percolación ordinaria. No decir que los datos son nuestros: son del STRI y de los IP, con CC0 pero con una petición explícita de cortesía.

---

### Fila 3 — Epidemias: dengue, malaria, Oropouche · **muy fuerte**

**(a) Lo que ya se hace — VERIFICADO.**
Navarro Valencia, Díaz, Pascale, Boni y Sánchez-Galán 2023 (*Heliyon*, DOI 10.1016/j.heliyon.2023.e15424; UTP + Instituto Conmemorativo Gorgas + Penn State) ajustaron SIR, SEIR y SIR-SI con *Particle Swarm Optimization* a la incidencia de dengue en Panamá 1999–2022 y obtuvieron R₀ entre 1,09 y 1,74; es, según sus autores, el primer cálculo de R₀ para brotes de dengue en Panamá.
Quijada, Vicco, Bajura, Moreno, Díaz, Laydon, Cerezo, Roa y Dorigatti 2026 (*Lancet Regional Health – Americas*, DOI 10.1016/j.lana.2026.101471; Gorgas + MINSA + Imperial College, financiado por SENACYT-IFARHU): 128 890 casos de dengue de 16 regiones y 82 distritos, 2000–2024, con fuerza de infección media regional por serotipo de 0,008 y modelos catalíticos.
El MINSA publica el *Informe Epidemiológico Semanal de Dengue*: el de la SE 17 de 2026 (elaborado el 12 de mayo de 2026) da 2345 confirmados acumulados y la serie anual 1993–2026, con 32 361 confirmados en 2024 y 16 262 en 2025 → https://minsa.gob.pa/sites/default/files/publicacion-general/informe_de_dengue_se_17_2026.pdf.
Oropouche: Rodríguez, Pérez-Jiménez … Carrera 2026, preprint en Research Square DOI 10.21203/rs.3.rs-9862429/v1 (CC BY 4.0, en revisión): 1040 personas evaluadas, 43 % positivas, tasa de ataque secundario en el hogar del 56 %, una sola introducción en octubre de 2024, y Bocas del Toro y Los Santos como las provincias de mayor riesgo siguiente.
Malaria: Hurtado *et al.* 2020 (*Malaria Journal*, DOI 10.1186/s12936-020-03329-y; Gorgas + UP + MINSA) reconstruyen la serie de malaria **1884–2019** y encuentran un efecto significativo de ENSO sobre la transmisión.

**(b) La pregunta teórica.**
*¿Cuáles de los parámetros de un modelo vectorial de dengue son realmente identificables a partir de los datos que Panamá publica —incidencia humana semanal por región, sin series entomológicas—, y cuáles sólo lo son en combinaciones?* Kao y Eisenberg 2018 (*Epidemics*, DOI 10.1016/j.epidem.2018.05.010) demostraron que un modelo vectorial estándar es **no identificable** a partir de incidencia, aunque R₀ sí se recupera bien a lo largo del conjunto no identificable. Si eso es cierto, el R₀ de 1,09–1,74 de Navarro Valencia *et al.* es más robusto de lo que parece, pero las conclusiones sobre intervenciones concretas (fumigación frente a eliminación de criaderos) no lo son — y eso se puede demostrar formalmente para el caso panameño.

**(c) Matemática y física.**
Sistemas dinámicos, matriz de la siguiente generación, identificabilidad estructural (álgebra diferencial, eliminación de Gröbner) e identificabilidad práctica (perfiles de verosimilitud, Fisher). Materias: Ecuaciones Diferenciales, Álgebra Lineal, Probabilidad, Métodos Numéricos. Herramientas gratuitas: `StructuralIdentifiability.jl`, `DAISY`, o perfiles de verosimilitud a mano.

**(d) Primer paso realista.**
Reproducir el análisis de identificabilidad de Kao y Eisenberg (preprint abierto: bioRxiv 10.1101/164079; versión final en *Epidemics*) sobre su caso de Kaohsiung, y luego aplicarlo al modelo SIR-SI exacto de Navarro Valencia *et al.* con datos de Panamá. Datos **VERIFICADO**: OpenDengue v1.4 (Clarke, Lim, Gupte, Pigott, van Panhuis, Brady; *Sci Data* 11:296, 2024) → https://opendengue.github.io/master-repo/data.html. Lo descargué: para Panamá contiene **627 semanas a nivel nacional** (dic-2013 a 2025), 5718 filas semana × provincia y 144 mes × provincia, con serie anual desde 1980; la fuente de cada fila viene identificada (`WHOPAHO-…`, `MOH-PAN-…`, `TYCHO-…`), y algunas filas semanales 2024-25 están marcadas `(Imputed)` — hay que excluirlas o tratarlas aparte. Complemento oficial: los informes semanales del MINSA en PDF (hay que extraer las tablas). Criterio de resultado: la lista explícita de combinaciones identificables y no identificables, con los perfiles de verosimilitud que lo muestran.

**(e) Quién más en el mundo.**
Marisa Eisenberg (Michigan) y su grupo de identificabilidad; Ilaria Dorigatti y el MRC Centre del Imperial College, **que ya publica con Gorgas y el MINSA** — es decir, hay un canal de colaboración que ya existe; Gerardo Chowell (Georgia State), autor del «tutorial-based primer» sobre identificabilidad estructural (arXiv:2209.12821).

**(f) Qué NO prometer.**
No prometer predicción de brotes ni una herramienta para el MINSA. No prometer que el trabajo mejora la vigilancia: lo que hace es acotar qué puede y qué no puede concluirse de los datos que existen, que es un servicio distinto y más honesto. No usar el preprint de Oropouche como si fuera un artículo revisado — está **en revisión**. No tocar datos individuales de pacientes: todo lo propuesto usa agregados públicos.

---

### Fila 4 — Océano: el afloramiento del Golfo de Panamá · **muy fuerte y muy actual**

**(a) Lo que ya se hace — VERIFICADO.**
O'Dea, Sellers, Pérez-Medina, Díaz, Guzmán Bloise, Pöhlker, Chiliński, Aardema, Cybulski, Heins, Paton, Slagter, Schiebel y Haug 2025, «Unprecedented suppression of Panama's Pacific upwelling in 2025», *PNAS* 122(36), DOI 10.1073/pnas.2512056122, publicado el 2 de septiembre de 2025, acceso abierto. Primer autor del Smithsonian Tropical Research Institute **y del Sistema Nacional de Investigación de Panamá**. El resumen dice que el afloramiento estacional del Golfo ha entregado aguas frías y ricas en nutrientes vía vientos alisios del norte cada enero–abril «for at least 40 y», documenta su fallo en 2025, y atribuye la causa a una reducción en frecuencia, duración e intensidad del chorro de viento de Panamá, «possibly related to the Intertropical Convergence Zone (ITCZ) position during the 2024-2025 La Niña, though the mechanisms remain unclear». Steven Paton, coautor, dirige el programa de monitoreo físico del STRI.

**(b) La pregunta teórica.**
*¿Basta la teoría de Ekman de afloramiento costero forzado por viento, con la estratificación observada, para reproducir el fallo de 2025 a partir sólo de la serie de viento — o hace falta invocar un cambio en la profundidad de la termoclina?* Formulada de otro modo: si uno alimenta un modelo de capas de Ekman (o el modelo de profundidad de la fuente de afloramiento de Jones *et al.*) con los vientos observados de 1980–2026, ¿predice el fallo de 2025 como un evento de cola, o subestima su magnitud, lo que indicaría que falta un mecanismo? Es una pregunta de dos semestres porque el número de parámetros es pequeño y el evento a explicar es uno solo y está bien caracterizado.

**(c) Matemática y física.**
Dinámica de fluidos geofísicos elemental: balance de Ekman, transporte y bombeo, número de Rossby, estratificación y frecuencia de Brunt–Väisälä. Estadística de extremos (GEV) para decidir si 2025 es una cola de la distribución o un punto fuera de ella. Materias: Mecánica Clásica, Ecuaciones Diferenciales, Métodos Matemáticos de la Física, Estadística; con Mecánica de Fluidos se va más lejos pero no es imprescindible.

**(d) Primer paso realista.**
Reproducir las figuras principales del PNAS (es OA: https://www.pnas.org/doi/pdf/10.1073/pnas.2512056122) con datos públicos. Tres fuentes, las tres comprobadas hoy:
- **VERIFICADO**: el propio **programa de Monitoreo Físico del STRI**, que dirige **Steven Paton — coautor del artículo del PNAS** — publica sus datos en https://striresearch.si.edu/physical-monitoring/. La página dice: «STRI's physical monitoring program began in 1972 on Barro Colorado Island and the Punta Galeta marine station», e incluye nueve estaciones meteorológicas automáticas, dos vertederos, sensores remotos de temperatura oceánica en ambas costas y calidad de agua multiparamétrica en la bahía de Panamá. La sección de SST (https://striresearch.si.edu/physical-monitoring/sst-monitoring/) dice: «Since 1995 STRI has maintained an array of underwater temperature sensors in the Caribbean and Pacific sides of Panama. At present, we are measuring underwater temperature at 25 locations», con botones de *Data Download* y un resumen mensual en Excel. La política de datos es explícita: «It is the policy of the Smithsonian to make its data as freely and widely available as possible», y pide reconocimiento al reutilizar o redistribuir. Los datos traen campos de control de calidad (`chk_note`, `chk_fail`) y una copia de los datos crudos (`Raw`) — es decir, están preparados para que alguien de fuera haga su propio control de calidad, que es precisamente lo que una tesis debería hacer.
- **VERIFICADO**: NOAA OISST v2.1 diario, descarga directa sin registro — probé `https://www.ncei.noaa.gov/data/sea-surface-temperature-optimum-interpolation/v2.1/access/avhrr/202512/oisst-avhrr-v02r01.20251201.nc` y responde HTTP 200.
- Vientos: reanálisis ERA5 vía Copernicus CDS (requiere registro gratuito; no lo verifiqué en esta sesión).
Luego añadir el verano austral de 2026, que el artículo no cubre. Para el componente teórico, el punto de partida es arXiv:2312.04706, «The upwelling source depth distribution and its response to wind stress and stratification» (7 dic 2023), que da exactamente el formalismo que falta. Criterio de resultado: una curva de transporte de Ekman predicho frente a enfriamiento observado para 40 años, con 2025 marcado, y una afirmación cuantitativa sobre si el déficit de viento explica el déficit de enfriamiento o no.
⚠️ **NO ENCONTRADO**: no pude confirmar el estado de la temporada 2026 en una fuente primaria (prensa secundaria sugiere que 2026 no repitió el patrón de 2025, pero no hallé el dato del STRI ni la serie). Hay que verificarlo antes de escribirlo en cualquier sitio.

**(e) Quién más en el mundo.**
Shang-Ping Xie (Scripps), citado en la cobertura de *Eos* diciendo que La Niña por sí sola no explica el evento — es decir, la pregunta está explícitamente abierta en la literatura. El Max Planck Institute for Chemistry (Haug, Pöhlker, Schiebel) ya es coautor del artículo panameño; y los grupos de sistemas de afloramiento de frontera oriental (p. ej. el CMIP6 de afloramiento atlántico, arXiv:2501.12920, Brest/CNRM/Met Office).

**(f) Qué NO prometer.**
No prometer una explicación del fallo: los propios autores dicen que los mecanismos siguen sin estar claros. No atribuirlo al cambio climático — el artículo no lo hace. No prometer consecuencias pesqueras cuantificadas. No decir que «el afloramiento desapareció para siempre»: la prensa lo hizo y es falso.

---

### Fila 5 — Sismos: la secuencia de Azuero de 2026 · **la más inmediata**

**(a) Lo que ya se hace — VERIFICADO.**
El Instituto de Geociencias de la Universidad de Panamá (IGC-UP), dirigido por **Néstor Luque**, contabilizó 1056 réplicas hasta las 08:18 del 26 de octubre de 2026 tras el sismo principal, atribuye la secuencia a un reajuste del sistema de fallas Azuero–Soná y advierte que el conteo automático subestima los eventos pequeños. El USGS cataloga el evento principal como `us6000u18k`, **Mw 7,7**, 9 de octubre de 2026 a las 17:56:05 UTC, 15 km al OSO de Pitaloza Arriba, 10 km de profundidad. ⚠️ El IGC-UP lo reporta como **M 7,5** y el USGS como **7,7**: la discrepancia hay que decirla, no esconderla.
La Red Nacional de Acelerógrafos de la UTP (PINS) publicó datos abiertos: Zenodo DOI 10.5281/zenodo.24637264, «Strong-motion records of the 9 October 2026 Mw 7.7 Azuero, Panama, earthquake at the UTP-PINS free-field network», Carlos Alejandro González Jiménez, 28 nov 2026, **CC-BY-4.0**.
Hay además tradición local de física estadística de sismos: Samudio, Weigandt, Toral y Sotolongo-Costa, «No extensividad en catálogos sísmicos de Panamá», *Nova Scientia* 7(13), 2014 (Departamento de Física de la UNACHI + geotecnia del Canal + Havana/UAEM), que ajusta la ley de Sotolongo-Posadas (tipo Tsallis) a tres catálogos panameños y observa que Gutenberg–Richter falla en magnitudes pequeñas y grandes. Y Camacho y Alvarado 2023, *REICIT* 3(2), DOI 10.48204/reict.v3n2.4679 (Depto. de Física, UP), sobre sismos históricos de fallas del Panamá central con tasas de deslizamiento de 3 mm/año (falla Río Gatún) y 8±2 mm/año (falla Limón).

**(b) La pregunta teórica.**
*¿La secuencia de Azuero de 2026 es compatible con un proceso de ramificación ETAS (Hawkes) con los parámetros típicos de la región, y qué razón de ramificación n implica?* Y la versión más fina: *¿el exponente de fertilidad γ = b/α cae en el régimen 1 < γ ≤ 2 donde Saichev, Helmstetter y Sornette predicen distribuciones de ley de potencia para el número de descendientes y de generaciones, en lugar de los valores de campo medio 3/2 y 2?* Mis propios ajustes exploratorios de Omori–Utsu sobre el catálogo del USGS (no publicados, sólo para mostrar que la pregunta es abordable) dan p ≈ 1,27, c ≈ 0,03 d y b ≈ 1,3 a magnitud de completitud 4,5; p sube a 1,42 si se sube Mc a 4,9 — la sensibilidad a Mc es justamente parte del problema.

**(c) Matemática y física.**
Procesos puntuales, procesos de ramificación (Galton–Watson), máxima verosimilitud sobre procesos de Hawkes, leyes de potencia y estimación de exponentes, mecánica estadística no extensiva. Materias: Probabilidad, Procesos Estocásticos (o Estadística Matemática), Métodos Numéricos. Totalmente factible en `Python` con el catálogo descargado.

**(d) Primer paso realista.**
Reproducir Saichev, Helmstetter & Sornette, «Power Law Distributions of Offspring and Generation Numbers in Branching Models of Earthquake Triggering», cond-mat/0305007 (arXiv, abierto), y luego ajustar ETAS al catálogo panameño. Datos **VERIFICADO**: API de eventos del USGS, `https://earthquake.usgs.gov/fdsnws/event/1/query?format=csv&starttime=…&minlatitude=6.5&maxlatitude=8.5&minlongitude=-82.5&maxlongitude=-79&minmagnitude=2.5` — lo descargué: 171 eventos M≥4,0 y 184 eventos M≥2,5 en esa caja desde el sismo principal hasta el 24 de diciembre de 2026; réplicas mayores Mw 6,6 (mismo día, 20:25), 6,1 (12 oct) y 6,0 (10 oct). Más los acelerogramas abiertos de la UTP en Zenodo. Criterio de resultado: parámetros ETAS con intervalos de confianza y una razón de ramificación con su incertidumbre, más una prueba de bondad de ajuste por transformación del tiempo (residuos de Ogata).
⚠️ Hay un tercer depósito, Zenodo 10.5281/zenodo.25165838 (datos y scripts del artículo enviado a *Earthquake Spectra*, 13 dic 2026), que dice explícitamente «This version is provided for editorial and confidential peer review»: **no se puede citar ni presentar como público**. Y Zenodo 10.5281/zenodo.24934141 (póster IESTEC 2026 de respuesta de sitio de la red UTP) está marcado **restringido**.

**(e) Quién más en el mundo.**
Didier Sornette (ETH/Southern University of Science and Technology), Agnès Helmstetter (Grenoble), Yosihiko Ogata (ISM Tokio, autor de ETAS), Jiancang Zhuang (ISM); y, del lado no extensivo, Oscar Sotolongo-Costa, que **ya publicó con físicos panameños** en 2014.

**(f) Qué NO prometer.**
No prometer predicción de sismos — ETAS da probabilidades condicionales, no predicciones, y decirlo mal destruye la credibilidad del grupo entero. No prometer evaluación de riesgo ni de daños en edificios: eso lo hace ingeniería sísmica con otros datos. No usar los dos depósitos restringidos. No presentar mis ajustes exploratorios como resultado: son una demostración de factibilidad.

---

### Fila 6 — Metrología del tiempo ↔ física cuántica · **el puente institucional más limpio**

**(a) Lo que ya se hace — VERIFICADO.**
El Centro Nacional de Metrología de Panamá (CENAMEP AIP) mantiene una escala de tiempo nacional UTC(CNMP) y publica sobre ella. **Raúl Fernando Solís** encabeza ese trabajo: «Comparison of UTC realizations in Central America», EFTF/IFCS 2025, DOI 10.1109/eftf/ifcs64367.2025.11194417; «Comparison of the Multinational SIM Time Scale to UTC and UTCr», *IEEE Transactions on Instrumentation and Measurement*, 2019; y ponencias en APANAC sobre calibración de receptores GNSS multicanal, mediciones de femtosegundos sobre patrones atómicos y detección de interferencia con arreglos de antenas GNSS.

**(b) La pregunta teórica.**
*¿Cuál es el límite de estabilidad alcanzable por la escala de tiempo UTC(CNMP) dado su conjunto actual de relojes y su enlace GNSS, y dónde está el cuello de botella: en el ruido del oscilador, en el algoritmo de combinación (ALGOS/Kalman) o en el enlace?* El puente con lo cuántico es directo y no retórico: el segundo se define por una transición hiperfina del cesio-133, la estabilidad de un reloj atómico está limitada por el **ruido de proyección cuántica** (σ_y ∝ 1/(Q·S/N·√N)), y los relojes de red óptica actuales operan en el régimen donde el entrelazamiento (estados comprimidos de espín) mejora esa cota. Una tesis puede analizar la varianza de Allan de los datos reales de Panamá y situarlos respecto a esa jerarquía de límites, cuánticos incluidos.

**(c) Matemática y física.**
Procesos estocásticos y análisis espectral (varianzas de Allan, Hadamard y modificadas; ruido de tipo f^α), filtro de Kalman, y mecánica cuántica de dos niveles (Rabi, Ramsey) para la parte conceptual. Materias: Mecánica Cuántica I, Estadística, Electrónica o Instrumentación, Métodos Numéricos. Es **la fila que más naturalmente conecta con la iniciativa cuántica** sin requerir un laboratorio cuántico.

**(d) Primer paso realista.**
Reproducir el cálculo de varianza de Allan de un artículo del BIPM o del grupo de tiempo y frecuencia del NIST sobre una escala de tiempo nacional, usando los datos públicos del BIPM: la **Circular T** y los archivos de `UTC-UTC(k)` del BIPM están publicados y son descargables (ftp/https del BIPM, sección Time Department), y Panamá aparece como laboratorio participante (`UTC(CNMP)`). Para el enlace GNSS, los datos del SIM Time Network están disponibles vía el propio SIM. Criterio de resultado: la curva σ_y(τ) de UTC(CNMP) frente al tiempo de promediado, con la identificación del tipo de ruido dominante en cada tramo y una cota superior defendible sobre qué mejora cabe esperar de cada componente.
⚠️ **PROBABLE**, no verificado al 100 %: debo confirmar que las series de `UTC-UTC(CNMP)` están en los archivos abiertos del BIPM con suficiente longitud. La participación de Panamá en el SIM Time Scale sí está verificada por los artículos de Solís.

**(e) Quién más en el mundo.**
El Time Department del BIPM (Sèvres); la división de tiempo y frecuencia del NIST en Boulder; Michael Lombardi (NIST), coautor histórico de los artículos del SIM Time Network; y, del lado cuántico, los grupos de relojes ópticos de JILA (Jun Ye) y PTB.

**(f) Qué NO prometer.**
No prometer que Panamá va a construir un reloj óptico. No confundir «metrología cuántica» con «tener relojes atómicos»: CENAMEP tiene patrones atómicos comerciales, no un experimento cuántico. No prometer mejoras operativas a CENAMEP sin hablarlo con ellos primero.

---

### Fila 7 — Materiales y magnetismo molecular: la física cuántica que **ya existe** en la UP

**(a) Lo que ya se hace — VERIFICADO.**
El profesor **Eufemio Moreno Pineda**, de la Universidad de Panamá, publica de forma sostenida sobre imanes moleculares para tecnologías cuánticas: «Measuring molecular magnets for quantum technologies», *Nature Reviews Physics* (2021, ~298 citas); «Increasing the Hilbert space dimension using a single coupled molecular spin», *Nature Communications* (2021); lectura indirecta de espín por STM en *Physical Review Letters* (2021); «Quantum information processing with molecular magnets», *Physica B* (2022); y el «Roadmap on atomically-engineered quantum platforms», *Nano Futures* (2025).
**Alexis Chacón**, también de la UP, trabaja en generación de armónicos altos: «Quantum interference and occupation control in high harmonic generation from monolayer WS₂», *Nature Communications* (2025), y arXiv:2605.28236 sobre ruptura de simetría por luz cuántica en HHG de estado sólido.
En la UTP hay materiales experimentales: Elida de Obaldía y Orlando Auciello sobre capacitores MOS de diamante/AlOx-TiOy (*Carbon*, 2020) y películas de diamante (DOI 10.3390/app11093990); un grupo de plasmónica (Alfredo Campos, Franck Aguilar, Héctor Miranda, *J. Phys. Chem. C* 2023); y simulaciones de dinámica molecular de resistencia a radiación en nanopartículas núcleo-coraza (Tramontina *et al.* 2023, DOI 10.1016/j.commatsci.2023.112304, con Reinhardt Pinzón).
Dato incómodo y **VERIFICADO**: en OpenAlex, la UTP tiene prácticamente **cero** producción en temas cuánticos (5 trabajos, en su mayoría preprints dudosos). La fortaleza cuántica panameña está en la UP, no en la UTP.

**(b) La pregunta teórica.**
*Dado un qudit molecular concreto de los que publica el grupo de Moreno Pineda, ¿cuál es el tiempo de coherencia alcanzable en función del baño nuclear, y qué secuencia de desacoplamiento dinámico lo optimiza?* Es una pregunta puramente teórica y computacional (el experimento ya existe y está publicado), y es exactamente el tipo de cálculo que un estudiante con Mecánica Cuántica II puede hacer.

**(c) Matemática y física.**
Hamiltonianos de espín, matriz densidad, ecuación maestra de Lindblad, teoría de decoherencia, álgebra de operadores. Materias: Mecánica Cuántica I y II, Álgebra Lineal, Métodos Numéricos. Herramienta: `QuTiP`, gratuita.

**(d) Primer paso realista.**
Reproducir numéricamente la dinámica de dos niveles acoplados del artículo de *Nature Communications* 2021 del propio grupo de la UP, con `QuTiP`, y luego variar el baño. Ventaja decisiva: **el asesor está en Panamá**. Criterio de resultado: una curva de T₂ frente a parámetro del baño que reproduzca el valor experimental publicado dentro de su barra de error, y una predicción nueva para una secuencia de pulsos distinta.

**(e) Quién más en el mundo.**
Richard Winpenny y Nicholas Chilton (Manchester), coautores habituales de Moreno Pineda; Stefano Carretta y Paolo Santini (Parma); Wolfgang Wernsdorfer (KIT).

**(f) Qué NO prometer.**
No prometer un qubit panameño ni un laboratorio. No presentar los artículos del grupo de la UP como si fueran de la iniciativa. No decir que Panamá «ya hace computación cuántica»: hace química-física de sistemas candidatos a qubit, que es distinto y ya es bastante.

---

### Fila 8 — Energía: la red eléctrica panameña como sistema dinámico

**(a) Lo que ya se hace — VERIFICADO.**
Jesús Araúz y Sergio Martínez (UTP) publican sobre control primario de frecuencia usando la inercia térmica de trenes: *Sustainable Energy, Grids and Networks* (2023), *IEEE Access* (2023 y 2024), *IEEE Open Journal of Power Electronics* (2025). Navarro Valencia y Sánchez-Galán (UTP) aplicaron redes neuronales con atención al pronóstico de carga de corto plazo en Panamá (CONCAPAN 2022). Miguel Chen Austin y Dafni Mora (UTP) trabajan en microrredes y edificios de energía casi nula.

**(b) La pregunta teórica.**
*¿Cuál es el margen de estabilidad de frecuencia del sistema panameño —un sistema pequeño, hidro-dominado y ahora con penetración solar creciente— modelado como una red de osciladores acoplados (Kuramoto de segundo orden / modelo de oscilador de swing), y cómo se degrada ese margen al sustituir generación síncrona por inversores sin inercia?* La pregunta es buena porque el sistema panameño es lo bastante pequeño para modelarlo entero con datos públicos y lo bastante grande para no ser trivial.

**(c) Matemática y física.**
Sistemas dinámicos no lineales, sincronización, función de Lyapunov, teoría de grafos y matriz laplaciana. Materias: Mecánica Clásica, Ecuaciones Diferenciales, Álgebra Lineal, Métodos Numéricos. Punto de entrada clásico: la literatura de Kuramoto de segundo orden en redes eléctricas (Filatrella–Nielsen–Pedersen; Motter, Myers, Anghel & Nishikawa, *Nature Physics* 2013).

**(d) Primer paso realista.**
Reproducir el modelo de oscilador de swing de Motter *et al.* para una red de prueba IEEE y luego sustituirla por la topología panameña. Datos: el Centro Nacional de Despacho (CND) de ETESA publica el despacho e informes del Sistema Interconectado Nacional en `https://www.cnd.com.pa/`, y la Secretaría Nacional de Energía publica balances. ⚠️ **PROBABLE**: no he verificado esta sesión que el CND ofrezca series descargables en CSV ni con qué resolución temporal; hay que comprobarlo antes de prometerlo. Criterio de resultado: la curva de margen de sincronización frente a fracción de generación sin inercia, con la topología real.

**(e) Quién más en el mundo.**
Adilson Motter (Northwestern); Dirk Witthaut y Marc Timme (Jülich/Dresde), que tienen toda una línea sobre redes eléctricas como sistemas de osciladores; Florian Dörfler (ETH).

**(f) Qué NO prometer.**
No prometer recomendaciones operativas a ETESA ni a la ASEP. No afirmar nada sobre apagones concretos. No presentar el modelo de swing como si fuera un estudio de estabilidad de ingeniería: es una abstracción de física, y hay que decirlo.

---

### Fila 9 — Criptografía poscuántica: el hueco más grande y el argumento más vendible

**(a) Lo que ya se hace — y lo que NO.**
**NO ENCONTRADO**: busqué en OpenAlex la producción de la UTP y la UP en criptografía poscuántica y **no hay esencialmente nada**. Lo que hay es seguridad aplicada y aprendizaje automático: detección de DDoS (DOI 10.1109/latincom59467.2023.10361882), un conjunto de datos LOIC-DDoS (2025), una encuesta sobre NIST CSF 2.0 (2026) y trabajos de pagos con blockchain. Es un hueco real y hay que presentarlo como hueco, no inventar actividad.
El contexto que sí existe: Panamá es una plaza bancaria y un hub de telecomunicaciones con el Canal como activo logístico crítico, con reguladores (Superintendencia de Bancos, ASEP, AIG) que ya emiten normativa de ciberseguridad.

**(b) La pregunta teórica.**
Aquí conviene una pregunta **matemática**, no de política pública: *¿cuál es el costo real —en operaciones y en memoria— de los mejores ataques conocidos contra una instancia concreta de un esquema de retículos (Kyber/ML-KEM o Dilithium/ML-DSA) en los parámetros que la norma NIST fija, y cómo cambia esa estimación con los refinamientos recientes del «core-SVP»?* Es acotada, es reproducible y no requiere nada más que matemática y una computadora.

**(c) Matemática y física.**
Álgebra lineal sobre retículos, teoría de números elemental, reducción de bases (LLL, BKZ), complejidad algorítmica. Materias: Álgebra Lineal, Álgebra Abstracta (o Estructuras Algebraicas), Teoría de Números, Algoritmos. Es la fila **más accesible para un estudiante de Matemática pura** y la que menos infraestructura necesita.

**(d) Primer paso realista.**
Reproducir los estimadores públicos: el `lattice-estimator` de Albrecht *et al.* (código abierto en GitHub, con artículo asociado) sobre los parámetros publicados de ML-KEM en el FIPS 203 del NIST (documento público y descargable en `https://csrc.nist.gov/pubs/fips/203/final`). Criterio de resultado: una tabla de estimaciones de seguridad reproducidas, con la sensibilidad a los supuestos del modelo de costo — y, si alcanza, una revisión crítica de uno de esos supuestos.

**(e) Quién más en el mundo.**
Martin Albrecht (King's College London / SandboxAQ), autor del `lattice-estimator`; Léo Ducas (CWI Ámsterdam); el propio proceso del NIST; y en América Latina, grupos en la UNICAMP y la UBA.

**(f) Qué NO prometer.**
No prometer asesoría a bancos ni a reguladores. No decir que «los bancos panameños están en riesgo» — es alarmismo y no se sostiene con lo que sabemos. No prometer romper nada. No decir que existe un grupo de criptografía en Panamá: no existe, y la honestidad en este punto es parte del argumento.

---

### Fila 10 — Astronomía y determinación de órbitas (añadida por accesibilidad)

**(a) Lo que ya se hace — VERIFICADO.**
Batista-Mendoza, Chung, Martínez Soto, Fábrega y Fernández Valdés publicaron en *Tecnociencia* (UP, 2025) una implementación abierta por Monte Carlo del método de Gauss para determinación inicial de órbitas. También hay diagnóstico de contaminación lumínica en Panamá (*Tecnociencia*, 2026) y un artículo de la UTP en *MNRAS* (2026) sobre verosimilitud de barras galácticas (Manuel Alejandro Chacón).

**(b) La pregunta teórica.** *¿Cómo se propaga la incertidumbre astrométrica a los elementos orbitales en el método de Gauss, y a partir de cuántas observaciones y qué separación angular la solución deja de ser degenerada?* Es un problema clásico, bien definido, con respuesta verificable contra las efemérides del JPL.

**(c)** Mecánica celeste, propagación de errores, Monte Carlo. Materias: Mecánica Clásica, Métodos Numéricos, Estadística. **(d)** Reproducir el propio artículo de la UP y validar contra JPL Horizons (público y gratuito: `https://ssd.jpl.nasa.gov/horizons/`) y los datos del Minor Planet Center. **(e)** Davide Farnocchia y el JPL CNEOS; el Minor Planet Center. **(f)** No prometer descubrimiento de asteroides ni un observatorio.

---

## No verificado o contradictorio

- **Censo noveno de BCI (2020 o 2025)**: NO ENCONTRADO. Los datos públicos llegan a 2015.
- **Temporada 2026 del afloramiento del Golfo de Panamá**: NO ENCONTRADO en fuente primaria. Prensa secundaria sugiere que no se repitió el fallo; no usar.
- **Embalse de río Indio**: sólo prensa (diseño ~35 %, licitación 2026-2027, EIA para dic-2026/ene-2027, US$82 M en el año fiscal 2027, la SPIA pidiendo evaluación científica más rigurosa). NO verificado contra fuentes primarias de la ACP. No citar cifras.
- **Series descargables del CND/ETESA y del IMHPA**: PROBABLE pero no verificado esta sesión (`hidromet.com.pa` no respondió). Verificar antes de prometerlo en la web.
- **Archivos `UTC-UTC(CNMP)` del BIPM**: PROBABLE. La participación de Panamá está verificada por los artículos de Solís; la descargabilidad de la serie, no.
- **Contradicción de signo en las proyecciones de lluvia sobre la cuenca del Canal**: Kusunoki *et al.* 2019 proyectan aumento; Muñoz *et al.* 2025 proyectan secado. Ambos están publicados y revisados. Esto es un hecho sobre el estado del conocimiento, no un error que corregir.
- **Discrepancia de magnitud del sismo de Azuero**: IGC-UP M 7,5 frente a USGS Mw 7,7.
- **Modelo matemático del reservorio de hantavirus** (*Oligoryzomys costaricensis*, hantavirus Choclo): NO ENCONTRADO. Hay vigilancia y ecología publicadas (DOI 10.3390/v15061390) pero ningún modelo. Es un hueco genuino, aunque más arriesgado para una tesis porque los datos de abundancia del roedor no son públicos.
- **Un artículo revisado de balance hídrico de Gatún** y **cualquier artículo de optimización del uso de agua en las esclusas**: NO ENCONTRADO. Las cifras de esclusaje (50–120 millones de galones por esclusaje, 32–36 esclusajes diarios) provienen de un resumen de congreso (EGU25-19078), no de un artículo revisado.
- **Georgia Tech Panama y C-TASC (semiconductores)**: no alcancé a investigarlos a la profundidad de las demás filas. Pendiente.

## Qué pondría en la web (máx. 10 puntos) y qué NO conviene decir

1. **El argumento central, en una frase**: Panamá ya genera datos de clase mundial; lo que falta es la capa teórica que los interpreta, y esa capa cuesta un asesor y una computadora, no un laboratorio.
2. **Seis preguntas concretas**, con su artículo a reproducir y su enlace de datos, en este orden de solidez: (1) biestabilidad del lago Gatún; (2) percolación en los ocho censos de Barro Colorado; (3) identificabilidad del modelo de dengue con los datos que Panamá publica; (4) ETAS para la secuencia de Azuero de 2026; (5) Ekman frente al fallo del afloramiento de 2025; (6) decoherencia de un qudit molecular de la UP. Son las seis que tienen a la vez: institución panameña real, dato público descargable comprobado, artículo teórico reproducible y criterio de éxito falsable.
3. **Nombrar las instituciones con su trabajo real y su referencia** (ACP, CIHH-UTP, STRI, Gorgas, MINSA, IGC-UP, PINS-UTP, CENAMEP, UP). Un profesor reconoce de inmediato si la página sabe de qué habla.
4. **Decir dónde están los datos**, con el enlace. Es lo que distingue una página seria de un folleto.
5. **Decir que la UP ya tiene física cuántica publicada** (Moreno Pineda, Chacón) y que la iniciativa se apoya en eso, no lo sustituye.
6. **Decir el hueco de criptografía poscuántica tal cual es**: no hay nadie. Un hueco honesto es más atractivo que un logro inflado.
7. **Incluir una pregunta de matemática pura o casi pura** (la de retículos), para que un matemático no sienta que la página es sólo de física.
8. **Mostrar un criterio de éxito por pregunta**, incluyendo que un resultado negativo cuenta.
9. **Poner las advertencias legales de los datos** (licencia de la ACP, cortesía de los IP de BCI, depósitos restringidos de Zenodo). Transmite seriedad.
10. **Enseñar las contradicciones** (signo de las proyecciones de lluvia; magnitud 7,5 frente a 7,7). Es lo contrario de una página generada por una máquina.

**Qué NO conviene decir:** que Panamá puede competir en hardware cuántico; que la computación cuántica resolverá la logística del Canal o la optimización del agua (no hay evidencia y los expertos del área no lo sostienen); que el cambio climático causó la sequía de 2023-24 (WWA no lo pudo atribuir); que ETAS predice sismos; que la iniciativa colabora con instituciones con las que todavía no ha hablado; cifras de río Indio; nada que venga sólo de prensa; y no nombrar estudiantes que no sean autores de un trabajo público.
