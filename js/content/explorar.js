/* =====================================================================
 * explorar.js — Contenido ampliado de la sección "Explorar":
 *   QC.eras          historia en 6 eras, cada evento con "qué pasó" y "por qué importa"
 *   QC.people        +área, frase simple y enlace al curso (se amplía la lista de extras.js)
 *   QC.peopleAreas   áreas para filtrar
 *   QC.appsDetail    aplicaciones explicadas a fondo (problema, ventaja, mito/realidad…)
 *   QC.profiles      "¿Me afecta?" según tu perfil
 *   QC.newsCheck     preguntas para leer noticias con espíritu crítico
 * ===================================================================== */
(function () {
  const QC = window.QC;

  // ------------------------------------------------------------------ Historia por eras
  QC.eras = [
    {
      id: 'fisica', years: '1900–1935', icon: '⚛️', title: 'Nace la física cuántica',
      simple: 'Los científicos descubren que la luz y los átomos no obedecen las reglas de la física "de siempre". La energía viene en paquetes, las partículas se comportan como ondas y el azar es parte de la naturaleza.',
      events: [
        { y: '1900', t: 'Planck: la energía viene en paquetes', que: 'Max Planck explica la luz que emiten los cuerpos calientes suponiendo que la energía solo se intercambia en "cuantos" (E = h·ν).', importa: 'Es el nacimiento de la palabra "cuántico". Sin cuantos no habría niveles de energía discretos, que es justo lo que usa un qubit.', link: ['Lección 11.1', '#/m/11/l/1'] },
        { y: '1905', t: 'Einstein: la luz está hecha de fotones', que: 'Einstein explica el efecto fotoeléctrico: la luz llega en partículas (fotones). Le valió el Nobel de 1921.', importa: 'Los fotones son hoy qubits en la criptografía cuántica (BB84) y en los ordenadores cuánticos fotónicos.', link: ['Laboratorio BB84', '#/lab/bb84'] },
        { y: '1913', t: 'Bohr: el átomo con escalones', que: 'Niels Bohr propone que los electrones solo pueden estar en ciertas órbitas (niveles de energía).', importa: 'Dos de esos niveles son el |0⟩ y el |1⟩ de muchos qubits reales (iones, átomos neutros).', link: ['¿Cómo se construye un qubit?', '#/m/9/l/1'] },
        { y: '1924', t: 'De Broglie: la materia también es onda', que: 'Louis de Broglie propone que los electrones tienen comportamiento ondulatorio.', importa: 'Si la materia es onda, puede interferir. La interferencia es el motor de todos los algoritmos cuánticos.', link: ['Amplitudes e interferencia', '#/m/1/l/6'] },
        { y: '1925–26', t: 'Heisenberg y Schrödinger: la nueva mecánica', que: 'Heisenberg crea la mecánica de matrices y Schrödinger la ecuación de onda. Born interpreta |ψ|² como una probabilidad.', importa: 'Las matrices de Heisenberg son las compuertas cuánticas, y la regla de Born es la que usamos al medir.', link: ['Medición y regla de Born', '#/m/2/l/3'] },
        { y: '1927', t: 'Principio de incertidumbre y congreso Solvay', que: 'Heisenberg formula la incertidumbre. En el congreso Solvay, Einstein y Bohr empiezan su famoso debate.', importa: 'Medir cambia el sistema: por eso no se puede "espiar" un qubit sin alterarlo.', link: ['Bases de medición', '#/m/2/l/6'] },
        { y: '1932', t: 'Von Neumann formaliza la teoría', que: 'John von Neumann escribe la mecánica cuántica con vectores en espacios de Hilbert y operadores.', importa: 'Es el lenguaje matemático exacto que usa este curso: vectores de estado, matrices unitarias, medición.', link: ['Vectores y notación de Dirac', '#/m/1/l/4'] },
      ],
    },
    {
      id: 'entrelazamiento', years: '1935–1980', icon: '🔗', title: 'El misterio del entrelazamiento',
      simple: 'Einstein cree que la teoría está incompleta porque predice conexiones "fantasmales" entre partículas lejanas. Durante décadas parece filosofía, hasta que John Bell muestra cómo comprobarlo en un laboratorio.',
      events: [
        { y: '1935', t: 'Paradoja EPR y el gato de Schrödinger', que: 'Einstein, Podolsky y Rosen argumentan que el entrelazamiento implica que la teoría está incompleta. Schrödinger acuña la palabra "entrelazamiento" y plantea su gato.', importa: 'El entrelazamiento, que Einstein veía como un fallo, es hoy un recurso: sin él no hay teleportación ni ventaja cuántica.', link: ['Entrelazamiento y estados de Bell', '#/m/4/l/3'] },
        { y: '1964', t: 'Teorema de Bell', que: 'John Bell demuestra que ninguna teoría de "instrucciones ocultas" locales puede reproducir todas las predicciones cuánticas, y propone una desigualdad medible.', importa: 'Convirtió una discusión filosófica en un experimento. Es la base del juego CHSH y del protocolo E91.', link: ['Juego CHSH', '#/lab/chsh'] },
        { y: '1969', t: 'Desigualdad CHSH', que: 'Clauser, Horne, Shimony y Holt reformulan la desigualdad de Bell para que se pueda medir con fotones reales.', importa: 'Es exactamente el juego del laboratorio CHSH: clásico ≤ 75 %, cuántico ≈ 85 %.', link: ['Juego CHSH', '#/lab/chsh'] },
        { y: '~1970', t: 'Wiesner: dinero cuántico', que: 'Stephen Wiesner propone billetes imposibles de falsificar usando qubits en bases ocultas (publicado en 1983).', importa: 'Fue la semilla de BB84: usar bases elegidas al azar para detectar copias.', link: ['BB84', '#/m/8/l/4'] },
        { y: '1972', t: 'Primer experimento de Bell', que: 'Freedman y Clauser miden fotones entrelazados y encuentran violación de la desigualdad de Bell.', importa: 'Primera evidencia experimental de que el entrelazamiento es real.', link: ['Historia del entrelazamiento', '#/m/11/l/2'] },
        { y: '1982', t: 'Aspect y el teorema de no-clonación', que: 'Alain Aspect cierra varias "trampas" del experimento de Bell cambiando las mediciones durante el vuelo de los fotones. Ese mismo año se demuestra que un estado cuántico desconocido no se puede copiar.', importa: 'La no-clonación es la razón por la que la criptografía cuántica detecta espías.', link: ['No-clonación y GHZ', '#/m/4/l/6'] },
      ],
    },
    {
      id: 'idea', years: '1980–1993', icon: '💡', title: 'Nace la idea de computar con lo cuántico',
      simple: 'Varios científicos se preguntan: si la naturaleza es cuántica, ¿por qué no construir ordenadores que funcionen con esas reglas? Aparecen los primeros modelos teóricos y los primeros protocolos.',
      events: [
        { y: '1980', t: 'Benioff y Manin', que: 'Paul Benioff describe una máquina de Turing que funciona con mecánica cuántica. Yuri Manin sugiere que un autómata cuántico podría simular sistemas que un ordenador clásico no puede.', importa: 'Primeras propuestas de que la computación y la física cuántica se pueden unir.', link: ['Nace la computación cuántica', '#/m/11/l/3'] },
        { y: '1981', t: 'Feynman: "la naturaleza no es clásica"', que: 'En una conferencia en el MIT, Richard Feynman explica que simular física cuántica con ordenadores clásicos es exponencialmente difícil y propone usar ordenadores cuánticos.', importa: 'Es la motivación original del campo y sigue siendo su aplicación más prometedora: simular moléculas y materiales.', link: ['Simulación cuántica', '#/m/10/l/5'] },
        { y: '1984', t: 'BB84: criptografía cuántica', que: 'Charles Bennett y Gilles Brassard publican el primer protocolo para compartir claves secretas con fotones.', importa: 'Primera aplicación práctica de la información cuántica. Hoy existen redes comerciales basadas en esta idea.', link: ['Laboratorio BB84', '#/lab/bb84'] },
        { y: '1985', t: 'Deutsch: el ordenador cuántico universal', que: 'David Deutsch define formalmente una máquina de Turing cuántica universal y da el primer ejemplo de problema que se resuelve mejor con ella.', importa: 'Demostró que un ordenador cuántico es una máquina programable, no un aparato para un solo problema.', link: ['Deutsch y Deutsch-Jozsa', '#/m/6/l/2'] },
        { y: '1991', t: 'E91: criptografía con entrelazamiento', que: 'Artur Ekert propone generar claves con pares entrelazados y verificar la seguridad con la desigualdad de Bell.', importa: 'Unió el teorema de Bell con la seguridad práctica.', link: ['E91 y QRNG', '#/m/8/l/5'] },
        { y: '1992', t: 'Deutsch-Jozsa', que: 'Deutsch y Jozsa generalizan el algoritmo a n qubits: una consulta frente a 2ⁿ⁻¹ + 1 en el peor caso clásico.', importa: 'Primera separación clara (aunque artificial) entre lo clásico y lo cuántico.', link: ['Deutsch-Jozsa', '#/m/6/l/2'] },
        { y: '1993', t: 'Teleportación y complejidad cuántica', que: 'Bennett y colaboradores inventan la teleportación cuántica. Bernstein y Vazirani formalizan la teoría de complejidad cuántica (clase BQP).', importa: 'La teleportación es la base de las redes cuánticas; BQP define qué problemas puede resolver eficientemente un ordenador cuántico.', link: ['Teleportación paso a paso', '#/lab/teleport'] },
      ],
    },
    {
      id: 'algoritmos', years: '1994–2000', icon: '🚀', title: 'Algoritmos que lo cambian todo',
      simple: 'Peter Shor demuestra que un ordenador cuántico rompería la criptografía de internet. De repente, gobiernos y empresas se interesan. Aparecen la búsqueda de Grover, la corrección de errores y los primeros qubits en laboratorio.',
      events: [
        { y: '1994', t: 'Algoritmo de Shor', que: 'Peter Shor descubre cómo factorizar números enteros en tiempo polinómico con un ordenador cuántico. Daniel Simon había mostrado poco antes una ventaja exponencial en un problema de periodos.', importa: 'RSA y la criptografía de curva elíptica dejarían de ser seguras. Es la razón de la migración post-cuántica actual.', link: ['El algoritmo de Shor', '#/m/7/l/3'] },
        { y: '1995', t: 'Corrección de errores y primera compuerta', que: 'Shor inventa el primer código de corrección de errores cuánticos (9 qubits). Cirac y Zoller proponen usar iones atrapados, y el grupo de Wineland realiza una compuerta CNOT con un ion.', importa: 'Demostró que los errores cuánticos se pueden corregir, algo que muchos creían imposible.', link: ['Corrección de errores', '#/m/9/l/4'] },
        { y: '1996', t: 'Grover, Steane, Lloyd', que: 'Lov Grover publica la búsqueda cuántica (√N). Andrew Steane crea el código de 7 qubits. Seth Lloyd demuestra que un ordenador cuántico puede simular cualquier sistema cuántico local.', importa: 'Grover da ventaja en búsqueda y optimización; Lloyd confirma la intuición de Feynman.', link: ['Laboratorio Grover', '#/lab/grover'] },
        { y: '1996–97', t: 'Teorema del umbral', que: 'Varios grupos (Aharonov y Ben-Or; Knill, Laflamme y Zurek; Kitaev) demuestran que si el error por compuerta está por debajo de un umbral, se puede computar todo el tiempo que se quiera.', importa: 'Es la promesa que persigue hoy toda la industria: bajar del umbral y escalar.', link: ['Código de superficie', '#/m/9/l/5'] },
        { y: '1997', t: 'Teleportación experimental y códigos topológicos', que: 'El grupo de Zeilinger en Innsbruck (y el de De Martini en Roma) teleporta el estado de un fotón. Kitaev propone el código tórico.', importa: 'La teleportación pasa de idea a experimento; el código tórico inspira el código de superficie actual.', link: ['Teleportación', '#/m/6/l/5'] },
        { y: '1998', t: 'Primeros algoritmos en una máquina', que: 'Chuang, Gershenfeld y Kubinec ejecutan Deutsch-Jozsa y Grover con 2 qubits en resonancia magnética nuclear (RMN).', importa: 'Primera vez que un algoritmo cuántico se ejecuta físicamente.', link: ['Grover', '#/m/7/l/4'] },
        { y: '1999', t: 'Primer qubit superconductor', que: 'Nakamura, Pashkin y Tsai (NEC, Japón) observan oscilaciones coherentes en una "caja de pares de Cooper".', importa: 'Es el antepasado de los qubits de IBM y Google.', link: ['Plataformas de hardware', '#/m/9/l/2'] },
        { y: '2000', t: 'Criterios de DiVincenzo y el "Mike & Ike"', que: 'David DiVincenzo publica los requisitos para construir un ordenador cuántico. Nielsen y Chuang publican el libro de referencia del campo.', importa: 'La lista de DiVincenzo sigue usándose para evaluar tecnologías; el libro sigue siendo la referencia.', link: ['¿Cómo se construye un qubit?', '#/m/9/l/1'] },
      ],
    },
    {
      id: 'nube', years: '2001–2018', icon: '☁️', title: 'Del laboratorio a la nube',
      simple: 'Los qubits mejoran poco a poco. Se inventa el transmon, aparecen las primeras empresas y, en 2016, IBM permite a cualquiera usar un ordenador cuántico real por internet.',
      events: [
        { y: '2001', t: 'IBM factoriza 15', que: 'Un equipo de IBM y Stanford ejecuta una versión simplificada de Shor con 7 qubits de RMN: 15 = 3 × 5.', importa: 'Demostración de principio; aún muy lejos de números útiles.', link: ['Shor para N = 15', '#/lab/cripto'] },
        { y: '2004', t: 'Electrodinámica cuántica de circuitos', que: 'El grupo de Schoelkopf y Girvin en Yale acopla un qubit superconductor a un resonador de microondas.', importa: 'Es la forma en que hoy se controlan y leen los qubits superconductores.', link: ['Plataformas de hardware', '#/m/9/l/2'] },
        { y: '2007', t: 'El qubit transmon', que: 'Koch y colaboradores (Yale) diseñan el transmon, mucho menos sensible al ruido de carga.', importa: 'Es el qubit que usan IBM, Google y muchos otros.', link: ['Plataformas de hardware', '#/m/9/l/2'] },
        { y: '2011', t: 'Primer equipo cuántico comercial', que: 'D-Wave vende su primer "annealer" cuántico, especializado en optimización.', importa: 'Abrió el mercado comercial, aunque no es un ordenador cuántico universal.', link: ['Simulación y annealing', '#/m/10/l/5'] },
        { y: '2012', t: 'Nobel a Haroche y Wineland · "supremacía cuántica"', que: 'Serge Haroche y David Wineland reciben el Nobel por medir y manipular sistemas cuánticos individuales. John Preskill acuña "supremacía cuántica".', importa: 'Reconocimiento al control de qubits individuales, la base de toda la tecnología.', link: ['La carrera del hardware', '#/m/11/l/5'] },
        { y: '2016', t: 'IBM abre su ordenador cuántico al público', que: 'IBM Quantum Experience permite usar un procesador real de 5 qubits gratis por internet. China lanza el satélite Micius.', importa: 'Por primera vez cualquier estudiante puede programar hardware cuántico real. Puedes hacerlo tú hoy.', link: ['Usa una computadora cuántica real', '#/m/12/l/2'] },
        { y: '2017', t: 'Qiskit, OpenQASM y QKD por satélite', que: 'IBM publica Qiskit y OpenQASM. Micius distribuye claves cuánticas entre China y Austria.', importa: 'Nacen las herramientas que usas en este curso.', link: ['Qiskit desde cero', '#/m/5/l/3'] },
        { y: '2018', t: 'La era NISQ', que: 'Preskill bautiza la era actual como NISQ: dispositivos cuánticos ruidosos de escala intermedia.', importa: 'Define cómo trabajamos hoy: circuitos cortos, algoritmos híbridos y mitigación de errores.', link: ['Decoherencia y NISQ', '#/m/9/l/3'] },
      ],
    },
    {
      id: 'ventaja', years: '2019–hoy', icon: '🏁', title: 'La carrera por la ventaja y la corrección de errores',
      simple: 'Los ordenadores cuánticos superan a los clásicos en tareas de demostración, los primeros qubits lógicos funcionan y el mundo empieza a migrar a criptografía post-cuántica.',
      events: [
        { y: '2019', t: 'Google Sycamore', que: 'Google afirma que su chip de 53 qubits hizo en 200 segundos un muestreo que a un superordenador le llevaría miles de años. IBM y otros discuten la estimación clásica.', importa: 'Primera demostración experimental ampliamente citada de ventaja cuántica, aunque en una tarea sin utilidad práctica.', link: ['La carrera del hardware', '#/m/11/l/5'] },
        { y: '2020', t: 'Jiuzhang: ventaja con fotones', que: 'El grupo de Jian-Wei Pan (USTC, China) demuestra ventaja cuántica con muestreo de bosones usando fotones.', importa: 'Muestra que hay varias tecnologías capaces de superar a lo clásico en tareas concretas.', link: ['Plataformas de hardware', '#/m/9/l/2'] },
        { y: '2022', t: 'Nobel por el entrelazamiento · NIST elige algoritmos PQC', que: 'Aspect, Clauser y Zeilinger reciben el Nobel de Física. El NIST selecciona CRYSTALS-Kyber y Dilithium, entre otros, para estandarizar.', importa: 'El entrelazamiento queda "oficialmente" confirmado y empieza la migración criptográfica.', link: ['Criptografía post-cuántica', '#/m/8/l/3'] },
        { y: '2023', t: 'Decenas de qubits lógicos', que: 'Harvard, MIT y QuEra ejecutan algoritmos con hasta 48 qubits lógicos en átomos neutros. IBM presenta un chip de más de 1000 qubits.', importa: 'Se pasa de "contar qubits físicos" a "contar qubits lógicos", que es lo que de verdad importa.', link: ['Código de superficie', '#/m/9/l/5'] },
        { y: '2024', t: 'Willow bajo el umbral · estándares FIPS 203/204/205', que: 'Google muestra que al hacer más grande su código de superficie el error lógico baja (chip Willow). El NIST publica ML-KEM, ML-DSA y SLH-DSA.', importa: 'Primera prueba clara de que la corrección de errores escala. Y ya hay estándares oficiales para protegerse de Shor.', link: ['Criptografía post-cuántica', '#/m/8/l/3'] },
        { y: '2025', t: 'Nobel a los circuitos cuánticos · HQC', que: 'Clarke, Devoret y Martinis reciben el Nobel de Física por el efecto túnel cuántico macroscópico en circuitos eléctricos. El NIST selecciona HQC como respaldo de ML-KEM.', importa: 'Reconoce los experimentos de los años 80 que hicieron posibles los qubits superconductores.', link: ['Plataformas de hardware', '#/m/9/l/2'] },
      ],
    },
  ];

  // ------------------------------------------------------------------ Personas: ampliación
  QC.peopleAreas = {
    fundadores: ['🧪', 'Fundadores de la física cuántica'],
    entrelazamiento: ['🔗', 'Entrelazamiento y fundamentos'],
    teoria: ['🧠', 'Teoría de la computación cuántica'],
    algoritmos: ['🧮', 'Algoritmos'],
    cripto: ['🔐', 'Criptografía y comunicaciones'],
    errores: ['🛡️', 'Corrección de errores'],
    hardware: ['🔧', 'Hardware y experimentos'],
    software: ['💻', 'Software y divulgación'],
  };
  // Área, frase simple y enlace para las personas que ya estaban en extras.js
  const EXTRA = {
    'Max Planck': ['fundadores', 'Descubrió que la energía viene en paquetes.', '#/m/11/l/1'],
    'Albert Einstein': ['fundadores', 'Descubrió el fotón y desconfió del entrelazamiento.', '#/m/11/l/2'],
    'Niels Bohr': ['fundadores', 'Explicó los niveles de energía del átomo.', '#/m/11/l/1'],
    'Werner Heisenberg': ['fundadores', 'Inventó la mecánica de matrices.', '#/m/1/l/5'],
    'Erwin Schrödinger': ['fundadores', 'Escribió la ecuación de onda y bautizó el entrelazamiento.', '#/m/4/l/3'],
    'Paul Dirac': ['fundadores', 'Inventó la notación |ket⟩ que usamos en todo el curso.', '#/m/1/l/4'],
    'Max Born': ['fundadores', 'Dijo que |amplitud|² es una probabilidad.', '#/m/2/l/3'],
    'Wolfgang Pauli': ['fundadores', 'Sus matrices son las compuertas X, Y, Z.', '#/m/3/l/2'],
    'John von Neumann': ['fundadores', 'Dio a la teoría su forma matemática exacta.', '#/m/1/l/4'],
    'John Stewart Bell': ['entrelazamiento', 'Convirtió el debate del entrelazamiento en un experimento.', '#/lab/chsh'],
    'Richard Feynman': ['teoria', 'Propuso usar ordenadores cuánticos para simular la naturaleza.', '#/m/10/l/5'],
    'David Deutsch': ['teoria', 'Definió el ordenador cuántico universal.', '#/m/6/l/2'],
    'Charles Bennett': ['cripto', 'Coinventó BB84 y la teleportación.', '#/lab/bb84'],
    'Gilles Brassard': ['cripto', 'Coinventó BB84 y la teleportación.', '#/lab/bb84'],
    'Artur Ekert': ['cripto', 'Usó el entrelazamiento para crear claves secretas.', '#/m/8/l/5'],
    'Peter Shor': ['algoritmos', 'Demostró que lo cuántico rompería RSA.', '#/m/7/l/3'],
    'Lov Grover': ['algoritmos', 'Inventó la búsqueda cuántica.', '#/lab/grover'],
    'Ignacio Cirac': ['hardware', 'Propuso cómo computar con iones atrapados.', '#/m/9/l/2'],
    'Peter Zoller': ['hardware', 'Propuso cómo computar con iones atrapados.', '#/m/9/l/2'],
    'Alexei Kitaev': ['errores', 'Inventó el código tórico y la estimación de fase.', '#/m/9/l/5'],
    'John Preskill': ['teoria', 'Bautizó la "supremacía cuántica" y la era NISQ.', '#/m/9/l/3'],
    'Michael Nielsen e Isaac Chuang': ['software', 'Escribieron el libro de referencia del campo.', '#/m/12/l/3'],
    'David Wineland': ['hardware', 'Controló iones uno a uno e hizo la primera CNOT.', '#/m/9/l/2'],
    'Alain Aspect, John Clauser, Anton Zeilinger': ['entrelazamiento', 'Demostraron experimentalmente el entrelazamiento.', '#/m/11/l/2'],
    'John Clarke, Michel Devoret, John Martinis': ['hardware', 'Mostraron efectos cuánticos en circuitos eléctricos.', '#/m/9/l/2'],
  };
  const NUEVAS = [
    { n: 'Paul Benioff', y: '1930–2022', p: 'EE. UU.', r: 'Físico (Argonne)', a: 'teoria', s: 'Describió la primera máquina de Turing cuántica.', c: 'En 1980 mostró que un ordenador podía funcionar siguiendo las leyes de la mecánica cuántica sin perder energía.', l: '#/m/11/l/3' },
    { n: 'Yuri Manin', y: '1937–2023', p: 'Rusia', r: 'Matemático', a: 'teoria', s: 'Intuyó que lo cuántico podía simular lo que lo clásico no puede.', c: 'En su libro "Computable e incomputable" (1980) sugirió la idea de un autómata cuántico.', l: '#/m/11/l/3' },
    { n: 'Stephen Wiesner', y: '1942–2021', p: 'EE. UU./Israel', r: 'Físico', a: 'cripto', s: 'Inventó el dinero cuántico, semilla de BB84.', c: 'Su "codificación conjugada" (escrita hacia 1970, publicada en 1983) usaba bases ocultas para impedir falsificaciones.', l: '#/m/8/l/4' },
    { n: 'Umesh Vazirani', y: '1959–', p: 'India/EE. UU.', r: 'Informático (Berkeley)', a: 'teoria', s: 'Fundó la teoría de complejidad cuántica.', c: 'Con Ethan Bernstein (1993) definió la clase BQP y el algoritmo que lleva sus nombres.', l: '#/m/6/l/3' },
    { n: 'Daniel Simon', y: '', p: '', r: 'Informático', a: 'algoritmos', s: 'Encontró la primera ventaja exponencial, que inspiró a Shor.', c: 'Su algoritmo (1994) encuentra un patrón XOR oculto con muchas menos consultas que cualquier método clásico.', l: '#/m/6/l/4' },
    { n: 'Andrew Steane', y: '1965–', p: 'Reino Unido', r: 'Físico (Oxford)', a: 'errores', s: 'Creó el código de corrección de 7 qubits.', c: 'El código de Steane (1996) fue uno de los primeros en corregir cualquier error de un qubit de forma elegante.', l: '#/m/9/l/4' },
    { n: 'Dorit Aharonov', y: '1970–', p: 'Israel', r: 'Informática (Univ. Hebrea)', a: 'errores', s: 'Demostró que la computación cuántica tolera errores.', c: 'Con Michael Ben-Or probó el teorema del umbral: si los errores son lo bastante pequeños, se pueden corregir indefinidamente.', l: '#/m/9/l/5' },
    { n: 'Daniel Gottesman', y: '1970–', p: 'EE. UU.', r: 'Físico', a: 'errores', s: 'Creó el formalismo de estabilizadores.', c: 'Su tesis (1997) describe casi todos los códigos de corrección modernos. El teorema de Gottesman-Knill explica qué circuitos se simulan fácilmente.', l: '#/m/9/l/5' },
    { n: 'Seth Lloyd', y: '1960–', p: 'EE. UU.', r: 'Ingeniero (MIT)', a: 'algoritmos', s: 'Demostró que un ordenador cuántico puede simular cualquier sistema cuántico.', c: 'Probó la conjetura de Feynman (1996) y es coautor del algoritmo HHL (2009) para sistemas lineales.', l: '#/m/7/l/5' },
    { n: 'Yasunobu Nakamura', y: '1968–', p: 'Japón', r: 'Físico (RIKEN)', a: 'hardware', s: 'Creó el primer qubit superconductor.', c: 'En 1999, en NEC, observó por primera vez oscilaciones cuánticas controladas en un circuito superconductor.', l: '#/m/9/l/2' },
    { n: 'Robert Schoelkopf', y: '1964–', p: 'EE. UU.', r: 'Físico (Yale)', a: 'hardware', s: 'Coinventó la forma de controlar qubits con microondas.', c: 'Pionero de la electrodinámica cuántica de circuitos (2004) y del transmon (2007).', l: '#/m/9/l/2' },
    { n: 'Serge Haroche', y: '1944–', p: 'Francia', r: 'Físico · Nobel 2012', a: 'hardware', s: 'Atrapó fotones y observó cómo pierden su "cuanticidad".', c: 'Midió fotones individuales sin destruirlos y observó la decoherencia en directo.', l: '#/m/9/l/3' },
    { n: 'Christopher Monroe', y: '1965–', p: 'EE. UU.', r: 'Físico', a: 'hardware', s: 'Llevó los iones atrapados del laboratorio a la industria.', c: 'Participó en la primera compuerta con iones (1995, con Wineland) y cofundó IonQ.', l: '#/m/9/l/2' },
    { n: 'Mikhail Lukin', y: '1971–', p: 'Rusia/EE. UU.', r: 'Físico (Harvard)', a: 'hardware', s: 'Impulsó los ordenadores de átomos neutros.', c: 'Su grupo demostró en 2023 algoritmos con decenas de qubits lógicos usando átomos movidos con láseres.', l: '#/m/9/l/5' },
    { n: 'Jian-Wei Pan', y: '1970–', p: 'China', r: 'Físico (USTC)', a: 'cripto', s: 'Lideró la comunicación cuántica por satélite.', c: 'Dirigió el satélite Micius (2016) y los experimentos de ventaja fotónica Jiuzhang (2020).', l: '#/m/8/l/5' },
    { n: 'Michelle Simmons', y: '1967–', p: 'Reino Unido/Australia', r: 'Física (UNSW)', a: 'hardware', s: 'Construye qubits colocando átomos uno a uno en silicio.', c: 'Su equipo fabricó un transistor de un solo átomo (2012) y trabaja en qubits de fósforo en silicio.', l: '#/m/9/l/2' },
    { n: 'Scott Aaronson', y: '1981–', p: 'EE. UU.', r: 'Informático (UT Austin)', a: 'teoria', s: 'Explica con rigor qué puede y qué no puede hacer lo cuántico.', c: 'Coinventor del muestreo de bosones (con Arkhipov, 2011) y gran divulgador contra el "hype".', l: '#/m/7/l/5' },
    { n: 'Jay Gambetta', y: '', p: 'Australia/EE. UU.', r: 'Físico (IBM)', a: 'software', s: 'Lidera el programa cuántico de IBM y Qiskit.', c: 'Impulsó la nube cuántica de IBM y el desarrollo de Qiskit, el SDK que usas en este curso.', l: '#/m/5/l/3' },
    { n: 'Krysta Svore', y: '', p: 'EE. UU.', r: 'Informática', a: 'software', s: 'Impulsó el lenguaje Q# y el software cuántico de Microsoft.', c: 'Trabajó en compiladores, estimación de recursos y corrección de errores para el ecosistema de Microsoft.', l: '#/m/5/l/4' },
  ];
  const C = ['#8b5cf6', '#22d3ee', '#f472b6', '#34d399', '#fbbf24', '#60a5fa', '#f87171'];
  (QC.people || []).forEach((p) => { const e = EXTRA[p.n]; if (e) { p.a = e[0]; p.s = e[1]; p.l = e[2]; } else p.a = p.a || 'teoria'; });
  NUEVAS.forEach((p, i) => { if (!(QC.people || []).some((x) => x.n === p.n)) QC.people.push({ ...p, color: C[(i + 3) % C.length] }); });

  // ------------------------------------------------------------------ Aplicaciones a fondo
  // madurez: 1 = exploratorio … 5 = ya en uso
  QC.appsDetail = [
    {
      id: 'cripto', icon: '🔐', t: 'Ciberseguridad', madurez: 5, horizonte: 'Ya: la migración empezó', s: 'Ya en marcha',
      problema: 'Toda la seguridad de internet (bancos, WhatsApp, HTTPS) depende de que ciertos problemas matemáticos sean imposibles de resolver en la práctica.',
      clasico: 'Para un ordenador clásico, factorizar un número de 2048 bits llevaría más tiempo que la edad del universo.',
      cuantico: 'El algoritmo de Shor lo haría en horas o días con un ordenador cuántico grande y tolerante a fallos. Por eso hay que cambiar ya a criptografía post-cuántica (que funciona en ordenadores normales).',
      algoritmos: [['Shor', '#/m/7/l/3'], ['Grover', '#/m/7/l/4'], ['BB84', '#/m/8/l/4'], ['PQC: ML-KEM / ML-DSA', '#/m/8/l/3']],
      ejemplos: 'Los navegadores modernos ya negocian claves híbridas con ML-KEM; Signal e iMessage usan protocolos post-cuánticos; existen redes de QKD en China y Europa.',
      mito: '"Los ordenadores cuánticos ya pueden romper RSA."',
      realidad: 'Aún no: harían falta miles de qubits lógicos. Pero los datos cifrados hoy pueden guardarse y descifrarse en el futuro, por eso la migración es urgente.',
      practica: [['Laboratorio BB84', '#/lab/bb84'], ['Criptografía y Shor', '#/lab/cripto'], ['🛡️ Post-cuántica explicada (noticia de dic. 2026)', '#/postcuantica'], ['🎓 Módulo 13: ciberseguridad cuántica como profesión', '#/m/13']],
    },
    {
      id: 'quimica', icon: '🧪', t: 'Química y fármacos', madurez: 2, horizonte: '5–15 años para ventaja útil', s: 'Investigación activa',
      problema: 'Diseñar medicamentos, fertilizantes o catalizadores requiere saber cómo se comportan los electrones de una molécula.',
      clasico: 'Describir exactamente N electrones necesita una cantidad de memoria que crece exponencialmente: con unas decenas de orbitales ya no cabe en ningún ordenador.',
      cuantico: 'Un ordenador cuántico usa qubits para representar los orbitales directamente, de forma natural. Algoritmos como QPE darían energías exactas; VQE es una versión aproximada para el hardware actual.',
      algoritmos: [['VQE', '#/m/10/l/2'], ['QPE', '#/m/7/l/2'], ['Simulación', '#/m/10/l/5']],
      ejemplos: 'Cálculo de la energía de H₂, LiH y moléculas pequeñas en hardware real; estudios sobre FeMoco (fijación de nitrógeno) y el citocromo P450 que estiman los recursos necesarios.',
      mito: '"Los ordenadores cuánticos ya diseñan medicamentos."',
      realidad: 'Hoy solo simulan moléculas que un portátil también resuelve. La ventaja llegará con ordenadores con corrección de errores.',
      practica: [['ejemplos/07_vqe_h2.py', '#/recursos']],
    },
    {
      id: 'materiales', icon: '🔋', t: 'Materiales y energía', madurez: 3, horizonte: '3–10 años', s: 'Investigación activa',
      problema: 'Queremos mejores baterías, superconductores a temperatura ambiente o paneles solares más eficientes.',
      clasico: 'Los materiales con muchos electrones fuertemente interaccionando son de los problemas más difíciles de la física computacional.',
      cuantico: 'Los simuladores cuánticos (incluso analógicos, sin corrección de errores) ya reproducen fenómenos de materiales que cuesta mucho simular de forma clásica.',
      algoritmos: [['Simulación cuántica', '#/m/10/l/5'], ['VQE', '#/m/10/l/2']],
      ejemplos: 'Simulación de imanes cuánticos y fases exóticas con átomos neutros y qubits superconductores; estudios de electrolitos de baterías.',
      mito: '"Ya se descubrió un superconductor con un ordenador cuántico."',
      realidad: 'Se estudian modelos simplificados de física fundamental; el diseño de materiales reales todavía es investigación.',
      practica: [['Lección de simulación', '#/m/10/l/5']],
    },
    {
      id: 'finanzas', icon: '💰', t: 'Finanzas', madurez: 2, horizonte: '5–10 años', s: 'Pilotos',
      problema: 'Los bancos calculan riesgos y precios de productos financieros simulando miles de escenarios posibles (método de Monte Carlo).',
      clasico: 'Para reducir el error a la mitad, Monte Carlo necesita 4 veces más simulaciones.',
      cuantico: 'La estimación de amplitud (pariente de Grover) necesitaría solo el doble: una ventaja cuadrática. También se estudia la optimización de carteras con QAOA.',
      algoritmos: [['Amplificación de amplitud', '#/m/7/l/5'], ['QAOA', '#/m/10/l/3']],
      ejemplos: 'Pruebas de concepto de grandes bancos con IBM, Quantinuum y otros para valorar opciones y optimizar carteras.',
      mito: '"Los bancos ya usan ordenadores cuánticos para invertir."',
      realidad: 'Son pilotos de investigación. La ventaja cuadrática requiere hardware con corrección de errores para compensar.',
      practica: [['Laboratorio Grover', '#/lab/grover']],
    },
    {
      id: 'logistica', icon: '🚚', t: 'Logística y optimización', madurez: 2, horizonte: 'Incierto', s: 'Pilotos',
      problema: 'Decidir rutas de reparto, horarios de vuelos o cómo repartir recursos: hay más combinaciones posibles que átomos en el universo.',
      clasico: 'Para muchos de estos problemas no existe un método rápido que garantice la mejor solución; se usan heurísticas muy buenas.',
      cuantico: 'QAOA y el annealing cuántico exploran las soluciones de otra forma. No se espera resolver estos problemas exactamente, sino quizás encontrar buenas soluciones más rápido.',
      algoritmos: [['QAOA', '#/m/10/l/3'], ['Annealing', '#/m/10/l/5'], ['Grover', '#/m/7/l/4']],
      ejemplos: 'Experimentos con annealers de D-Wave para rutas, puertos y horarios; QAOA en problemas de MaxCut pequeños.',
      mito: '"Lo cuántico resuelve el problema del viajante al instante."',
      realidad: 'No se conoce ventaja exponencial para estos problemas. Los mejores métodos clásicos siguen siendo muy competitivos.',
      practica: [['ejemplos/11_qaoa_maxcut.py', '#/recursos']],
    },
    {
      id: 'ia', icon: '🤖', t: 'Inteligencia artificial', madurez: 1, horizonte: 'Incierto', s: 'Exploratorio',
      problema: 'Entrenar modelos de IA requiere enormes cálculos con matrices y grandes cantidades de datos.',
      clasico: 'Las GPUs son extremadamente eficientes para esto y mejoran cada año.',
      cuantico: 'Se investigan modelos cuánticos (kernels, redes de circuitos con parámetros). Donde más sentido tiene es en aprender sobre datos que ya son cuánticos (de sensores o experimentos).',
      algoritmos: [['Quantum Machine Learning', '#/m/10/l/4'], ['Variacionales', '#/m/10/l/1']],
      ejemplos: 'Bibliotecas como PennyLane y TensorFlow Quantum; clasificadores pequeños entrenados en hardware real.',
      mito: '"La IA cuántica superará pronto a ChatGPT."',
      realidad: 'Cargar datos clásicos en qubits es lento y muchas propuestas de aceleración se han igualado con algoritmos clásicos. No hay ventaja práctica demostrada.',
      practica: [['Lección de QML', '#/m/10/l/4']],
    },
    {
      id: 'comunicaciones', icon: '📡', t: 'Comunicaciones e internet cuántico', madurez: 3, horizonte: 'Redes locales ya; internet global 10+ años', s: 'Despliegue inicial',
      problema: 'Queremos comunicaciones cuya seguridad no dependa de suposiciones matemáticas, y conectar ordenadores cuánticos entre sí.',
      clasico: 'La seguridad clásica se basa en la dificultad de ciertos cálculos, que podría romperse.',
      cuantico: 'La QKD detecta cualquier espía por leyes físicas. La teleportación permitiría enviar estados cuánticos entre nodos de una red.',
      algoritmos: [['BB84', '#/m/8/l/4'], ['E91', '#/m/8/l/5'], ['Teleportación', '#/m/6/l/5']],
      ejemplos: 'Satélite Micius (2016); red troncal de QKD Pekín–Shanghái; proyecto europeo EuroQCI; redes metropolitanas experimentales.',
      mito: '"El entrelazamiento permite comunicarse más rápido que la luz."',
      realidad: 'Nunca: siempre hace falta un canal clásico. Y la QKD real tiene límites de distancia y de coste.',
      practica: [['Teleportación paso a paso', '#/lab/teleport'], ['Juego CHSH', '#/lab/chsh']],
    },
    {
      id: 'sensores', icon: '🧭', t: 'Sensores y metrología', madurez: 4, horizonte: 'Ya comercial', s: 'Comercial',
      problema: 'Medir con muchísima precisión el tiempo, campos magnéticos, la gravedad o la posición sin GPS.',
      clasico: 'Los sensores clásicos tienen límites de ruido que no se pueden superar con mejor ingeniería.',
      cuantico: 'La sensibilidad extrema de los estados cuánticos (lo que los hace frágiles para computar) es perfecta para medir.',
      algoritmos: [['Estimación de fase', '#/m/7/l/2']],
      ejemplos: 'Relojes atómicos (GPS), magnetómetros para medicina, gravímetros de átomos fríos, centros NV en diamante.',
      mito: '"Lo cuántico solo sirve para computar."',
      realidad: 'Los sensores cuánticos son una de las tecnologías cuánticas más maduras y ya se venden.',
      practica: [['Lección de QPE', '#/m/7/l/2']],
    },
    {
      id: 'ciencia', icon: '🌦️', t: 'Clima y ciencia básica', madurez: 1, horizonte: '10+ años', s: 'Exploratorio',
      problema: 'Predecir el clima, simular fluidos o entender la física de partículas requiere resolver ecuaciones gigantes.',
      clasico: 'Los superordenadores actuales ya son muy buenos, pero algunos sistemas físicos (como la física de altas energías) son intrínsecamente cuánticos.',
      cuantico: 'Algoritmos para ecuaciones lineales y diferenciales y simulación de teorías cuánticas de campos. La ventaja depende de condiciones estrictas.',
      algoritmos: [['HHL', '#/m/7/l/5'], ['Simulación', '#/m/10/l/5']],
      ejemplos: 'Simulación de modelos simplificados de física de partículas en hardware cuántico (CERN, laboratorios nacionales).',
      mito: '"Un ordenador cuántico predecirá el tiempo perfectamente."',
      realidad: 'Para la mayoría de simulaciones clásicas no se espera ventaja. Donde sí hay esperanza es en simular física cuántica.',
      practica: [['Lección 7.5', '#/m/7/l/5']],
    },
  ];

  QC.profiles = [
    { icon: '🎓', t: 'Estudiante', d: 'Es un buen momento para aprender: hay demanda y pocos perfiles formados. Combina álgebra lineal, Python y este curso.', a: [['Empieza la ruta', '#/modulos'], ['Ruta de estudio', '#/m/12/l/3']] },
    { icon: '💻', t: 'Programador/a', d: 'No necesitas ser físico. Aprende Qiskit, entiende la transpilación y prueba hardware real. Los SDK cuánticos son librerías de Python.', a: [['Qiskit desde cero', '#/m/5/l/3'], ['Editor OpenQASM', '#/lab/qasm']] },
    { icon: '🛡️', t: 'Ciberseguridad / IT', d: 'Te afecta <b>ya</b>. Inventaria dónde usas RSA y curvas elípticas, prueba TLS híbrido y planifica la migración a ML-KEM y ML-DSA.', a: [['Módulo 8', '#/m/8'], ['Cosechar ahora…', '#/m/8/l/2']] },
    { icon: '🏢', t: 'Empresa / dirección', d: 'Prioridad 1: la migración post-cuántica (riesgo real). Prioridad 2: formar a un pequeño equipo y vigilar casos de uso de tu sector sin caer en el "hype".', a: [['Aplicaciones', '#/aplicaciones'], ['Roles profesionales', '#/m/12/l/1']] },
    { icon: '🔬', t: 'Ciencia / investigación', d: 'Química, materiales y física son las áreas con más potencial. Aprende VQE, QPE y simulación, y colabora con equipos de hardware.', a: [['VQE', '#/m/10/l/2'], ['Simulación', '#/m/10/l/5']] },
    { icon: '🙋', t: 'Ciudadano/a curioso/a', d: 'Tu móvil no será cuántico, pero tus datos sí estarán protegidos por criptografía post-cuántica. Desconfía de productos "cuánticos" milagrosos.', a: [['¿Qué es la computación cuántica?', '#/m/1/l/1'], ['Cómo leer noticias', '#/aplicaciones']] },
  ];

  QC.newsCheck = [
    ['¿Comparado con qué?', '¿Se compara con el <b>mejor</b> algoritmo clásico conocido o con uno cualquiera?'],
    ['¿Problema útil o demostración?', 'Muchas "ventajas" son en tareas diseñadas para el experimento, sin aplicación práctica.'],
    ['¿Qubits físicos o lógicos?', '1000 qubits ruidosos no son 1000 qubits útiles. Pregunta por la tasa de error y los qubits lógicos.'],
    ['¿Incluye todo el coste?', '¿Cuenta el tiempo de cargar los datos, repetir miles de veces y leer el resultado?'],
    ['¿Revisado por pares?', 'Un comunicado de prensa no es un artículo científico. Busca el artículo y las reacciones de expertos.'],
  ];
})();
