/* =====================================================================
 * ayuda.js — Botones "ℹ️ ¿Qué tengo que hacer?"
 * Cada entrada sigue el mismo formato:
 *   t      título del panel
 *   intro  una frase muy simple de qué es esto
 *   obj    🎯 objetivo
 *   pasos  👣 lista de pasos concretos (con los nombres reales de los botones)
 *   ok     ✅ cómo sé que lo hice bien
 *   tips   💡 consejos
 *   xp / tiempo / nivel   metadatos
 *   extra  HTML adicional opcional
 * QC.helpFor(clave) devuelve la entrada (también genera las de cada reto y ejercicio).
 * ===================================================================== */
(function () {
  const QC = window.QC;
  const H = {};

  // ------------------------------------------------------------------ Laboratorios
  H['lab:compositor'] = {
    t: 'Compositor de circuitos',
    intro: 'Es como un pentagrama musical: cada línea horizontal es un qubit y las compuertas son las "notas" que se tocan de izquierda a derecha.',
    obj: 'Construir un circuito colocando compuertas sobre los qubits y entender qué le hace cada una al estado, mirando las probabilidades, las esferas de Bloch y el código que se genera.',
    pasos: [
      'Elige cuántos qubits quieres con <b>−</b> / <b>+</b> (empieza con 1 o 2).',
      'Haz clic en una compuerta de la paleta (por ejemplo <b>H</b>). Abajo verás qué hace y su matriz.',
      'Haz clic sobre la línea de un qubit para colocarla. Puedes también arrastrarla.',
      'Mira el panel <b>📊 Probabilidades</b>: cada barra es la probabilidad de obtener ese resultado al medir.',
      'Abre las pestañas de la derecha: <b>Estado</b> (amplitudes y fases), <b>Paso a paso</b> (qué cambia en cada columna), <b>Bloch</b> (cada qubit en 3D), <b>Matriz U</b> (la matriz total) y <b>Código</b> (Qiskit / OpenQASM listo para copiar).',
      'Pulsa <b>▶ Simular 1024 shots</b> para ver resultados "reales" con el azar de la medición.',
      'Para una compuerta de dos qubits: coloca un <b>●</b> (control) y en la misma columna una <b>X</b> → eso es una CNOT.',
    ],
    ok: 'No hay respuesta única: es una mesa de experimentos. Vas bien si puedes predecir las barras de probabilidad <i>antes</i> de colocar la compuerta. Prueba con el menú <b>📂 Ejemplos…</b> (Bell, GHZ, Grover…) y compara.',
    tips: [
      '<b>Clic derecho</b> sobre una compuerta = borrarla. <b>Ctrl+Z</b> = deshacer. <b>Esc</b> = soltar la herramienta.',
      '<b>Doble clic</b> en una rotación (RX, RY, RZ, P) para cambiar su ángulo. Puedes escribir <code>pi/4</code>.',
      'En la pestaña <b>Paso a paso</b> se explica en lenguaje simple qué hizo cada columna.',
      '<b>🔗 Compartir</b> copia un enlace con tu circuito exacto.',
      'Si una esfera de Bloch muestra la flecha encogida hacia el centro, ese qubit está <b>entrelazado</b> con otro.',
    ],
    xp: '+15 XP al explorar el laboratorio', tiempo: '10–30 min', nivel: 'Desde cero',
  };
  H['lab:bloch'] = {
    t: 'Esfera de Bloch',
    intro: 'Un qubit se puede dibujar como una flecha dentro de una esfera. Arriba es |0⟩, abajo es |1⟩, y el ecuador son las superposiciones 50/50.',
    obj: 'Ver que cada compuerta de un qubit es simplemente un <b>giro</b> de la flecha, y aprender a qué punto lleva cada una.',
    pasos: [
      'Empiezas con la flecha arriba (|0⟩, polo norte).',
      'Pulsa los botones de compuertas (X, Y, Z, H, S, T…) y observa hacia dónde gira la flecha.',
      'Prueba una rotación libre: elige <b>RX / RY / RZ</b>, escribe un ángulo (ej. <code>pi/4</code>) y pulsa <b>Aplicar</b>.',
      'Pulsa <b>📏 Medir</b>: la flecha "salta" a un polo (0 o 1) con la probabilidad que marca su altura.',
      'Usa <b>↺ Volver a |0⟩</b> para empezar de nuevo y <b>Borrar estela</b> para limpiar el rastro.',
    ],
    ok: 'Lo has entendido si sabes predecir: <b>H</b> lleva el polo norte al ecuador (|+⟩), <b>X</b> lo voltea al polo sur, y <b>Z</b> no cambia las probabilidades (gira alrededor del eje vertical).',
    tips: [
      'Aplica <b>H</b> dos veces: vuelves al inicio. Muchas compuertas son su propia inversa.',
      'Desde |+⟩, aplica <b>S</b> cuatro veces: la flecha da una vuelta completa por el ecuador.',
      'La altura de la flecha decide la probabilidad de 0 y 1; el giro horizontal es la <b>fase</b>, invisible al medir directamente.',
    ],
    xp: '+15 XP al explorar', tiempo: '10 min', nivel: 'Desde cero',
  };
  H['lab:qasm'] = {
    t: 'Editor OpenQASM',
    intro: 'OpenQASM es el "ensamblador" de los ordenadores cuánticos: un texto simple que describe el circuito línea a línea, y que entienden IBM, Qiskit y muchos simuladores.',
    obj: 'Escribir un programa cuántico en texto, ejecutarlo y leer los resultados (cuentas de cada salida).',
    pasos: [
      'Empieza por los ejemplos que ya trae el editor o escribe tu programa. Siempre empieza con <code>OPENQASM 2.0;</code> e <code>include "qelib1.inc";</code>.',
      'Declara los qubits y bits clásicos: <code>qreg q[2]; creg c[2];</code>',
      'Añade compuertas, una por línea: <code>h q[0];</code> <code>cx q[0],q[1];</code>',
      'Mide al final: <code>measure q -> c;</code>',
      'Elige el número de <b>Shots</b> (repeticiones) y pulsa <b>▶ Ejecutar</b> (o Ctrl+Enter).',
      'Lee la tabla: cada fila es un resultado y cuántas veces salió.',
    ],
    ok: 'Si escribes el estado de Bell (h + cx + measure) debes ver solo <code>00</code> y <code>11</code>, cada uno cerca del 50 %. Si hay un error de sintaxis, el editor te dice la línea.',
    tips: [
      'Abre <b>📘 Referencia rápida de OpenQASM 2.0</b> bajo el editor para ver todo lo que se admite (if, reset, barrier, parámetros con pi…).',
      'Las cadenas de resultado se leen de <b>derecha a izquierda</b>: el último carácter es q0 (convención de Qiskit).',
      'Cada línea termina en <code>;</code>. Es el error más común.',
      'También funcionan compuertas de 2 qubits avanzadas: <code>rzz</code>, <code>iswap</code>, <code>ecr</code>…',
    ],
    xp: '+15 XP al explorar', tiempo: '15 min', nivel: 'Intermedio',
  };
  H['lab:grover'] = {
    t: 'Algoritmo de Grover',
    intro: 'Grover encuentra un elemento escondido entre N posibilidades en unos √N intentos, en lugar de N/2. Aquí lo ves funcionar barra a barra.',
    obj: 'Entender cómo dos operaciones —el <b>oráculo</b> (marca la respuesta) y la <b>difusión</b> (amplifica lo marcado)— hacen crecer la probabilidad de la respuesta correcta.',
    pasos: [
      'Elige el número de <b>Qubits</b> (3 = 8 posibilidades) y el <b>Elemento buscado</b>.',
      'Al inicio, todas las barras miden lo mismo: superposición uniforme.',
      'Pulsa <b>1️⃣ Oráculo</b>: la barra del elemento buscado se vuelve <b>negativa</b> (cambia de signo). Las probabilidades aún no cambian.',
      'Pulsa <b>2️⃣ Difusión</b>: todas las barras se reflejan respecto a la media (línea discontinua). La negativa sube mucho, el resto baja.',
      'Repite (o usa <b>⟳ Iteración completa</b>) hasta llegar al número óptimo de iteraciones (lo indica la línea <b>Iteraciones: … · Óptimo para N</b>).',
      'Prueba a pasarte de iteraciones: la probabilidad vuelve a bajar.',
    ],
    ok: 'Con 3 qubits, tras 2 iteraciones la barra buscada debe estar cerca del 95 %. El panel de la derecha muestra la probabilidad de éxito actual y la curva teórica.',
    tips: [
      'Grover no "mira" la respuesta: el oráculo solo invierte un signo. La magia está en la interferencia.',
      'El número óptimo es ≈ (π/4)·√N. Con 6 qubits (64 elementos) son unas 6 iteraciones.',
      'Pasarse es tan malo como quedarse corto: el estado sigue girando.',
    ],
    xp: '+15 XP al explorar', tiempo: '10 min', nivel: 'Intermedio',
  };
  H['lab:bb84'] = {
    t: 'BB84: criptografía cuántica',
    intro: 'Alice envía fotones a Bob para crear una clave secreta. Si alguien espía, la física cambia los fotones y el espía queda al descubierto.',
    obj: 'Comprobar que sin espía la tasa de error (QBER) es ~0 % y que, con Eve escuchando, sube a ~25 %: así se detecta el espionaje.',
    pasos: [
      'Elige cuántos <b>Fotones</b> enviar (24 está bien para empezar).',
      'Pulsa <b>▶ Enviar fotones</b> sin Eve. Mira la tabla <i>Fotón a fotón</i>: solo se conservan los bits donde Alice y Bob usaron la misma base (verde).',
      'Fíjate en el <b>QBER</b> (tasa de error): debe ser 0 %.',
      'Marca <b>🕵️ Activar a Eve</b> y vuelve a enviar. El QBER sube; las filas rojas son errores que delatan a Eve.',
      'Pulsa <b>📊 Repetir 200 veces</b> para ver el promedio estadístico (~25 % con Eve).',
      'Sube el <b>Ruido del canal</b> para ver que el ruido real también produce errores, y por qué el umbral para abortar es ~11 %.',
    ],
    ok: 'Sin Eve y sin ruido: QBER = 0 %. Con Eve: QBER ≈ 25 % en promedio. El veredicto de arriba te dice si la clave es segura o hay que abortar.',
    tips: [
      'Con pocos fotones el QBER varía mucho por azar: usa 256 fotones o "Repetir 200 veces".',
      'Alrededor de la mitad de los fotones se descartan siempre (bases distintas): es normal.',
      'Lee las dos tarjetas de abajo para entender el ½ × ½ = 25 %.',
    ],
    xp: '+15 XP al explorar', tiempo: '10–15 min', nivel: 'Principiante',
  };
  H['lab:teleport'] = {
    t: 'Teleportación paso a paso',
    intro: 'Teleportar no mueve materia: transfiere el estado de un qubit a otro qubit lejano usando un par entrelazado y 2 bits normales enviados por teléfono.',
    obj: 'Seguir los 8 pasos del protocolo y comprobar que, al final, el qubit de Bob (q2) tiene exactamente el estado que Alice tenía en q0.',
    pasos: [
      'Elige el estado a enviar con los sliders <b>θ</b> y <b>φ</b>. Fíjate en su esfera de Bloch.',
      'Pulsa <b>Siguiente paso →</b> y lee la explicación de cada etapa (crear el par de Bell, entrelazar, medir, corregir).',
      'En el paso de medición verás los dos bits <b>m0</b> y <b>m1</b> que Alice envía a Bob.',
      'Observa cómo Bob aplica X y/o Z según esos bits.',
      'En el último paso compara la esfera de q2 con la del estado original: deben ser iguales.',
      'Pulsa <b>🎲 Repetir con nuevas mediciones</b>: aunque cambien m0 y m1, el resultado final siempre es correcto.',
    ],
    ok: 'Al final, la esfera de q2 apunta exactamente al mismo sitio que la de q0 al principio, para cualquier θ, φ y cualquier resultado de medición.',
    tips: [
      'El estado original de q0 se destruye al medir: no se puede copiar (teorema de no clonación).',
      'Sin los 2 bits clásicos, Bob solo tiene ruido: por eso no se puede enviar información más rápido que la luz.',
      'Usa <b>← Anterior</b> para volver y comparar.',
    ],
    xp: '+15 XP al explorar', tiempo: '10 min', nivel: 'Intermedio',
  };
  H['lab:cripto'] = {
    t: 'Criptografía y hashes',
    intro: 'Tres mini-laboratorios para entender qué cripto rompe un ordenador cuántico (RSA) y cuál solo debilita (hashes y claves simétricas).',
    obj: 'Ver el efecto avalancha de SHA-256, comparar fuerza bruta clásica vs. Grover, y factorizar un número pequeño con la idea de Shor.',
    pasos: [
      '<b>#️⃣ SHA-256 y avalancha:</b> escribe en Texto A y cambia un solo carácter en Texto B. Mira cuántos bits del hash cambian (≈ 50 %).',
      '<b>⚔️ Fuerza bruta vs Grover:</b> mueve el <b>Tamaño de la clave</b> y compara cuántos intentos necesita cada método (N/2 frente a √N).',
      '<b>🧮 Shor y RSA:</b> elige <b>N</b> (el número a factorizar) y <b>a</b> (o pulsa <b>🎲 a aleatorio</b>).',
      'Pulsa <b>📏 Medir</b> para obtener un resultado de la "QFT"; con él se deduce el periodo r y de ahí los factores.',
    ],
    ok: 'En la pestaña de Shor, cuando el periodo r es par y válido, el laboratorio muestra los dos factores de N (por ejemplo 15 = 3 × 5).',
    tips: [
      'Grover solo da una ventaja cuadrática: AES-256 sigue siendo seguro (equivale a 128 bits frente a un ordenador cuántico).',
      'Shor da ventaja exponencial: RSA y las curvas elípticas quedan rotas. Por eso existe la criptografía post-cuántica (ML-KEM, ML-DSA).',
      'Si un "a" no funciona (periodo impar), prueba otro: es parte del algoritmo real.',
    ],
    xp: '+15 XP al explorar', tiempo: '15 min', nivel: 'Principiante–Intermedio',
  };
  H['lab:chsh'] = {
    t: 'Juego CHSH',
    intro: 'Un juego cooperativo donde dos jugadores que no pueden hablarse ganan más veces si comparten qubits entrelazados. Es la prueba de que el entrelazamiento es real.',
    obj: 'Comprobar que ninguna estrategia clásica supera el 75 % de victorias y que la estrategia cuántica llega a ~85 %.',
    pasos: [
      'Lee las <b>Reglas</b>: ganan si a ⊕ b = x · y.',
      'Elige una estrategia en el desplegable (clásicas o cuántica).',
      'Pulsa <b>▶ 1 ronda</b> para ver una partida concreta, o <b>⏩ 1 000 rondas</b> para la estadística.',
      'Pulsa <b>Comparar todas</b> para jugar todas las estrategias y ver sus barras lado a lado.',
      'Usa <b>↺</b> para reiniciar las estadísticas.',
    ],
    ok: 'Las barras clásicas se quedan en ≤ 75 %; la cuántica ronda el 85 %. Esa diferencia es una violación de la desigualdad de Bell (Nobel de Física 2022).',
    tips: [
      'Con pocas rondas el azar engaña: usa 1 000 rondas o más.',
      'Ningún mensaje viaja entre Alice y Bob: la correlación viene del entrelazamiento.',
      'Lee la tarjeta "¿Cuál es la estrategia cuántica?" para ver los ángulos de medida.',
    ],
    xp: '+15 XP al explorar', tiempo: '10 min', nivel: 'Principiante',
  };

  // ------------------------------------------------------------------ Páginas de listado
  H.labs = {
    t: 'Laboratorios',
    intro: 'Herramientas interactivas para experimentar sin instalar nada. Todo se calcula en tu navegador con un simulador cuántico real.',
    obj: 'Elegir un laboratorio y jugar con él hasta entender la idea que enseña. No hay forma de "romper" nada.',
    pasos: [
      'Si empiezas desde cero: <b>🌐 Esfera de Bloch</b> → <b>⚛️ Compositor</b> → <b>🔑 BB84</b>.',
      'Si ya sabes lo básico: <b>📡 Teleportación</b>, <b>🔎 Grover</b>, <b>🎲 CHSH</b>.',
      'Si te gusta programar: <b>⌨️ Editor OpenQASM</b>.',
      'Dentro de cada laboratorio pulsa <b>ℹ️ ¿Qué tengo que hacer?</b> para ver los pasos concretos.',
    ],
    ok: 'Cada laboratorio queda marcado como <b>✓ Visitado</b> al pasar unos segundos en él.',
    tips: ['Después de un laboratorio, intenta un <a href="#/retos">reto</a> relacionado: es la mejor forma de fijar lo aprendido.'],
    xp: '+15 XP por cada laboratorio', tiempo: '10–30 min cada uno', nivel: 'Todos',
  };
  H.retos = {
    t: 'Retos de circuitos',
    intro: 'Cada reto te da un estado cuántico objetivo y lo resuelves en el compositor. Hay cuatro tipos: <b>🎯 Construye el estado</b> (desde cero), <b>✂️ Optimiza</b> (el mismo resultado con menos compuertas), <b>🐞 Encuentra el error</b> (arregla un circuito que falla) y <b>🔧 Hardware real</b> (solo compuertas nativas o qubits conectados en fila, como en un chip de verdad).',
    obj: 'Encontrar un circuito cuyo resultado sea exactamente el estado objetivo (la fase global no cuenta) y que cumpla las reglas del reto, si las tiene.',
    pasos: [
      'Elige un tipo con las pestañas y un reto. Empieza por los <b>Fáciles</b> (verde) aunque sepas algo: calientan.',
      'Pulsa <b>Resolver</b>: se abre el compositor con el número de qubits correcto y el objetivo arriba. En «Optimiza» y «Encuentra el error» ya hay un circuito cargado.',
      'Lee las <b>reglas</b> (etiquetas bajo el objetivo): máximo de compuertas, compuertas permitidas o conectividad.',
      'Coloca compuertas. La línea <b>"Similitud con el objetivo (fidelidad)"</b> y el contador de compuertas se actualizan al instante.',
      'Si te atascas, usa <b>💡 Pista</b>. Como último recurso, <b>👀 Ver solución</b> (la solución mostrada no suma XP: límpiala y constrúyela tú).',
    ],
    ok: 'Cuando la fidelidad supera el 99.9 % <b>y</b> se cumplen las reglas aparece <b>✅ ¡Reto superado!</b> y la tarjeta queda marcada. Si el estado es correcto pero falla una regla, el compositor te dice cuál.',
    tips: [
      'Lee el objetivo como una receta: ¿qué resultados aparecen? ¿con qué probabilidad? ¿hay signos − o fases i?',
      'Probabilidad 50/50 → probablemente una H. Signo − → Z o una X antes de la H. Fase i → S.',
      'Hay muchas soluciones válidas: la del sistema es solo una.',
      'Pulsa ℹ️ en cada reto para ver una guía específica.',
    ],
    xp: '+20 XP por reto', tiempo: '2–15 min cada uno', nivel: 'Fácil → Difícil',
  };
  H.ejercicios = {
    t: 'Ejercicios resueltos',
    intro: 'Problemas con solución detallada, de cuatro tipos: lápiz y papel, código, compositor y concepto.',
    obj: 'Practicar lo aprendido en cada módulo resolviendo problemas por tu cuenta y comparando con la solución explicada.',
    pasos: [
      'Filtra por <b>Módulo</b> (el que estés estudiando) y por <b>Tipo</b> si quieres practicar algo concreto.',
      'Lee el enunciado e intenta resolverlo <b>antes</b> de abrir nada (en un papel, en el compositor o en Python).',
      'Escribe tu respuesta en el recuadro <b>🧪 Comprueba tu respuesta</b>: números, bits, opciones o un circuito.',
      'Pulsa <b>Comprobar</b> (o Enter). Lo que esté bien se marca en verde y lo que no, en rojo.',
      'Si fallas dos veces, aparece el botón <b>💡 Abrir la pista</b>.',
      'Al acertar se abre <b>✅ Ver solución</b>: compara tu razonamiento paso a paso.',
    ],
    ok: 'Los 67 ejercicios se corrigen solos. Los números admiten varias formas: 0.5, 0,5, 1/2, 50 %, √2/2, pi/4… (con un pequeño margen de redondeo). Los de circuito comparan tu estado con el objetivo, salvo fase global.',
    tips: [
      'Los ejercicios de circuito tienen un botón <b>⚛️ Resolver en el compositor</b>: se corrige solo mientras colocas compuertas. También puedes escribir el circuito en OpenQASM dentro de la tarjeta.',
      'Los ejercicios de proyecto (sin respuesta única) usan una <b>autoevaluación</b>: marca los criterios que cumple tu trabajo.',
      'Si una solución usa una palabra que no conoces, pasa el ratón por encima de las palabras subrayadas: verás su definición.',
      'Cada tarjeta tiene su propio botón ℹ️ con instrucciones del tipo de ejercicio.',
    ],
    xp: '+5 XP por ejercicio acertado', tiempo: '2–10 min cada uno', nivel: 'Básico → Avanzado',
  };
  H.tests = {
    t: 'Tests',
    intro: 'Preguntas de opción múltiple para comprobar lo que sabes, con explicación de cada respuesta.',
    obj: 'Medir cuánto dominas cada módulo y detectar qué repasar.',
    pasos: [
      'Elige el test del módulo que acabas de estudiar (o el <b>🎓 Examen final</b> con 30 preguntas de todo el curso).',
      'Lee la pregunta y pulsa la opción que creas correcta.',
      'Lee siempre la explicación, aciertes o falles.',
      'Pulsa <b>Siguiente →</b> y, al terminar, revisa la lista de fallos.',
    ],
    ok: 'Al final ves tu porcentaje. Se guarda tu <b>mejor</b> puntuación. 70 % o más = buen dominio; 90 % = excelente.',
    tips: [
      'Las opciones se barajan cada vez: no memorices letras, entiende la idea.',
      'Si fallas varias de un tema, vuelve a la lección enlazada en el módulo.',
      'Las preguntas que falles pasan a tu <a href="#/repaso">🔁 Repaso de hoy</a>: volverán a salir hasta que las domines.',
      'El examen final cambia de preguntas cada vez que lo haces.',
    ],
    xp: 'Hasta +50 XP por test (proporcional a tu mejor nota)', tiempo: '5–15 min', nivel: 'Todos',
  };
  H.test = {
    t: 'Cómo funciona este test',
    intro: 'Una pregunta cada vez. Al responder ves si acertaste y por qué.',
    obj: 'Responder todas las preguntas y entender la explicación de cada una.',
    pasos: [
      'Lee la pregunta completa (algunas tienen trampas sutiles como "¿cuál NO…?").',
      'Pulsa una opción (A, B, C…). Se marca en verde la correcta y en rojo la tuya si fallaste.',
      'Lee la explicación que aparece debajo.',
      'Pulsa <b>Siguiente →</b>. Al terminar verás tu nota y los fallos para repasar.',
    ],
    ok: 'El contador <b>✓</b> arriba a la derecha muestra tus aciertos. Al final se guarda tu mejor porcentaje.',
    tips: ['No hay límite de tiempo.', 'Si dudas entre dos, descarta primero las que son claramente falsas.', 'Puedes repetir el test todas las veces que quieras.'],
    xp: 'Hasta +50 XP (según tu mejor nota)', tiempo: '5–15 min', nivel: '—',
  };
  H.quick = {
    t: 'Comprueba lo aprendido',
    intro: 'Una sola pregunta al final de la lección para asegurarte de que captaste la idea principal.',
    obj: 'Responder correctamente la pregunta usando lo que acabas de leer.',
    pasos: ['Lee la pregunta.', 'Pulsa la respuesta que creas correcta.', 'Lee la explicación (aciertes o no).', 'Pulsa <b>Marcar como completada</b> al final de la lección.'],
    ok: 'Si aciertas aparece <b>✅ ¡Correcto!</b> y ganas XP. Si fallas, la correcta se marca en verde: relee esa parte de la lección.',
    tips: ['Solo cuenta el primer intento para el XP, pero puedes recargar la página para volver a intentarlo.', 'Si fallas, la pregunta se añade a tu <a href="#/repaso">🔁 Repaso de hoy</a>.'],
    xp: '+5 XP al acertar', tiempo: '1 min', nivel: '—',
  };
  H.lesson = {
    t: 'Cómo estudiar una lección',
    intro: 'Cada lección explica una idea con texto, ejemplos, código y a veces un mini-laboratorio.',
    obj: 'Entender la idea principal de la lección y poder usarla.',
    pasos: [
      'Lee primero el recuadro <b>En 30 segundos</b> para tener la idea general.',
      'Lee la lección completa. Pasa el ratón (o toca) las <span class="term">palabras subrayadas</span> para ver su definición.',
      'Copia y ejecuta el código (botón <b>Copiar</b>) en tu Python, o abre el circuito en el compositor.',
      'Responde <b>🧠 Comprueba lo aprendido</b>.',
      'Pulsa <b>Marcar como completada</b> y pasa a la siguiente.',
    ],
    ok: 'Puedes explicar con tus palabras la idea del recuadro "En 30 segundos" y aciertas la pregunta rápida.',
    tips: ['Al final de cada módulo hay ejercicios resueltos y un test.', 'Si una lección se hace dura, haz primero el laboratorio relacionado y vuelve.'],
    xp: '+10 XP por completar la lección', tiempo: '8–15 min', nivel: '—',
  };
  H.manual = {
    t: 'Manual de compuertas',
    intro: 'Una ficha completa de cada compuerta cuántica, de lo más simple a lo profesional, con un probador interactivo.',
    obj: 'Entender qué hace cada compuerta, cómo se escribe en código y cuándo usarla.',
    pasos: [
      'Empieza por la pestaña <b>🌱 Empieza aquí</b> si es tu primera vez: explica qué es una compuerta sin fórmulas.',
      'En <b>1️⃣ Un qubit</b> y <b>🔗 Varios qubits</b>, pulsa una compuerta en la fila de fichas para ver su ficha completa.',
      'Usa el <b>probador</b> de cada ficha: elige el estado de entrada y mira la salida.',
      'Revisa <b>📏 Medir y controlar</b>, después <b>🎓 Nivel profesional</b> (identidades, compilación) y guarda la <b>📋 Chuleta rápida</b> para consultar.',
    ],
    ok: 'Sabes decir, para cada compuerta: qué hace con |0⟩ y |1⟩, cuál es su inversa y un uso típico.',
    tips: ['Cada ficha tiene enlace para abrirla en el compositor.', 'La chuleta se puede imprimir.'],
    xp: '—', tiempo: 'Consulta libre', nivel: 'Cero → Profesional',
  };

  H.repaso = {
    t: 'Repaso de hoy (repaso espaciado)',
    intro: 'Tu memoria olvida rápido lo que no usa. Esta página te vuelve a preguntar lo que fallaste justo cuando estás a punto de olvidarlo.',
    obj: 'Responder las tarjetas pendientes de hoy. Unos minutos al día bastan.',
    pasos: [
      'Las tarjetas llegan solas: preguntas de test y preguntas rápidas que fallas, y términos del glosario que marcas como "No lo sabía" (o con <b>＋ Al repaso</b>).',
      'Pulsa <b>▶ Empezar repaso</b>. Responde cada pregunta; en las del glosario, piensa la respuesta, pulsa <b>Mostrar</b> y di si la sabías.',
      'Si aciertas, la tarjeta sube de caja y vuelve más tarde: 1 día, 3, 7, 16 y 35 días.',
      'Si fallas, vuelve a la caja 1 y te la preguntamos otra vez al final de la sesión.',
    ],
    ok: 'Al terminar ves tus aciertos y la fecha del próximo repaso. Cuando una tarjeta llega a la caja 6, ya está en tu memoria a largo plazo.',
    tips: ['Repasa un poco cada día: la racha 🔥 cuenta los días seguidos.', 'Máximo 20 tarjetas por sesión para que no se haga pesado.', 'El repaso no da XP: da memoria.'],
    xp: 'Sin XP', tiempo: '2–10 min al día', nivel: 'Todos',
  };
  H.nivel = {
    t: 'Prueba de nivel',
    intro: 'Unas preguntas cortas, una o dos por módulo, para saber qué sabes ya y por dónde te conviene empezar.',
    obj: 'Responder con sinceridad. Si no sabes una, pulsa <b>🤷 No lo sé</b>: adivinar solo te haría empezar demasiado adelante.',
    pasos: [
      'Pulsa <b>Empezar</b>. Verás una pregunta cada vez.',
      'Elige una respuesta o <b>🤷 No lo sé</b>. Puedes pulsar <b>Terminar ya</b> en cualquier momento.',
      'Al final verás el resultado por módulo y el módulo recomendado para empezar.',
    ],
    ok: 'El módulo recomendado es el primero en el que fallaste (o dijiste "No lo sé"). Queda marcado con 🧭 en la ruta de aprendizaje.',
    tips: ['No da XP ni cuenta para tu nivel.', 'Puedes repetirla cuando quieras.', 'Aunque empieces más adelante, los módulos anteriores siguen disponibles para consultar.'],
    xp: 'Sin XP', tiempo: '3–5 min', nivel: 'Todos',
  };
  H.postcuantica = {
    t: 'Criptografía post-cuántica, explicada',
    intro: 'Una guía para entender la noticia de diciembre de 2026 sin alarmismo, qué significa "post-cuántico" y cómo se nota en tu navegador, tus apps y el código.',
    obj: 'Saber responder: ¿ya descifran contraseñas los ordenadores cuánticos? (no), ¿qué es la criptografía post-cuántica? y ¿qué tengo que hacer yo?',
    pasos: [
      'Lee la respuesta corta del principio y la noticia paso a paso (rumores frente a hechos confirmados).',
      'Abre los <b>mitos y realidad</b> que te generen dudas.',
      'En <b>Pruébalo</b>, cifra un bit con el cifrado de retículos de juguete y ataca como Eva: primero con ruido 0 y luego con ruido ±2. Sube el ruido a ±8 y prueba 1 000 cifrados.',
      'Mira en <b>apps y páginas</b> qué ya está protegido y qué no, y copia los comandos de <b>En código</b> para comprobarlo tú mismo.',
    ],
    ok: 'Sabes explicar con tus palabras por qué la noticia no significa que hoy se rompan contraseñas, por qué el ruido protege a LWE y qué hace X25519MLKEM768.',
    tips: ['Los comandos de OpenSSL necesitan la versión 3.5 o superior (<code>openssl version</code>).', 'Si quieres dedicarte a esto, sigue con el módulo 13.', 'Es un tema que cambia rápido: la página indica la fecha de actualización y sus fuentes.'],
    xp: 'Sin XP', tiempo: '15–30 min', nivel: 'Todos',
  };

  // ------------------------------------------------------------------ Tipos de ejercicio
  H['ex:lapiz'] = {
    t: '✏️ Ejercicio de lápiz y papel',
    intro: 'Se resuelve calculando a mano: sumas, productos de matrices, probabilidades.',
    pasos: [
      'Copia el enunciado en un papel.',
      'Escribe el estado inicial como vector o ket (por ejemplo |0⟩ = (1, 0)).',
      'Aplica cada compuerta una a una (multiplica la matriz por el vector) y escribe el resultado intermedio.',
      'Para probabilidades: eleva al cuadrado el módulo de cada amplitud. Deben sumar 1.',
      'Escribe el resultado en las casillas y pulsa <b>Comprobar</b>.',
    ],
    ok: 'Las casillas se ponen en verde. Vale cualquier forma equivalente: 0.5, 1/2, 50 %, √2/2 ≈ 0.707… Comprueba siempre que las probabilidades suman 1.',
    tips: ['1/√2 ≈ 0.707 y (1/√2)² = 1/2.', 'i² = −1. El módulo al cuadrado de a + bi es a² + b².', 'Puedes verificar tu cálculo en el compositor.'],
  };
  H['ex:codigo'] = {
    t: '💻 Ejercicio de código',
    intro: 'Se resuelve escribiendo (o leyendo) un programa en Python con Qiskit o en OpenQASM.',
    pasos: [
      'Lee qué tiene que hacer el programa y qué resultado se espera.',
      'Escríbelo en tu editor (si tienes Qiskit instalado) o en el <a href="#/lab/qasm">Editor OpenQASM</a> del curso.',
      'Ejecútalo y compara la salida con lo esperado.',
      'Responde en <b>🧪 Comprueba tu respuesta</b> (salida esperada, opción correcta o el circuito en OpenQASM) y pulsa <b>Comprobar</b>.',
      'Abre <b>✅ Ver solución</b>: trae código completo con botón <b>Copiar</b>.',
    ],
    ok: 'La comprobación sale en verde. Si escribes un circuito, se compara su vector de estado con el objetivo (las mediciones no cuentan, salvo que el ejercicio pida medir).',
    tips: ['Para instalar Qiskit: <code>pip install qiskit qiskit-aer</code>. Ver <a href="#/recursos">Recursos</a>.', 'Recuerda: en Qiskit el qubit 0 es el bit de la <b>derecha</b> en los resultados.'],
  };
  H['ex:compositor'] = {
    t: '⚛️ Ejercicio en el compositor',
    intro: 'Se resuelve construyendo un circuito en el compositor visual.',
    pasos: [
      'Pulsa <b>⚛️ Resolver en el compositor</b>: se abre con el objetivo, las reglas y, si hace falta, un circuito de partida.',
      'Coloca las compuertas que creas necesarias. La fidelidad con el objetivo se actualiza al instante.',
      'Cuando aparezca <b>✅ ¡Ejercicio resuelto!</b>, vuelve con <b>Volver al ejercicio</b> y compara con <b>✅ Ver solución</b>.',
      'También puedes escribir el circuito en OpenQASM en la propia tarjeta y pulsar <b>Comprobar</b>.',
    ],
    ok: 'El estado de tu circuito coincide con el objetivo (salvo fase global) y cumple las reglas del ejercicio (por ejemplo "al menos 2 CNOT").',
    tips: ['Usa la pestaña <b>Paso a paso</b> para ver qué hace cada columna.', 'Clic derecho borra una compuerta; Ctrl+Z deshace.'],
  };
  H['ex:concepto'] = {
    t: '💬 Ejercicio de concepto',
    intro: 'Una pregunta para pensar y responder con tus palabras. No hay cálculos.',
    pasos: [
      'Lee la pregunta despacio.',
      'Escribe (o di en voz alta) tu respuesta en 2–4 frases.',
      'Piensa un ejemplo que la apoye.',
      'Elige en <b>🧪 Comprueba tu respuesta</b> las opciones que coinciden con tu idea y pulsa <b>Comprobar</b>.',
      'Compara con <b>✅ Ver solución</b>: ¿mencionaste la idea clave?',
    ],
    ok: 'Aciertas las preguntas de comprobación y tu respuesta contiene la idea principal de la solución, aunque la digas con otras palabras.',
    tips: ['Desconfía de respuestas del tipo "porque es cuántico": busca el mecanismo concreto.', 'Las palabras subrayadas tienen definición al pasar el ratón.'],
  };

  // ------------------------------------------------------------------ Generadores dinámicos
  const GATE_NAMES = { x: 'X', y: 'Y', z: 'Z', h: 'H (Hadamard)', s: 'S', sdg: 'S†', t: 'T', tdg: 'T†', rx: 'RX', ry: 'RY', rz: 'RZ', p: 'P (fase)', cx: 'CNOT (● + X)', cz: 'CZ (● + Z)', ccx: 'Toffoli (● ● + X)', swap: 'SWAP', cp: 'Fase controlada' };
  function retoHelp(id) {
    const R = QC.retos || [];
    const i = R.findIndex((r) => r.id === id), r = R[i];
    if (!r) return null;
    const esc = UI.esc;
    // Desglose del estado objetivo: cada término con su probabilidad y su fase
    const terms = r.target.map(([re, im], k) => ({ k, p: re * re + im * im, ph: Math.atan2(im, re) })).filter((x) => x.p > 1e-6);
    const ph0 = terms[0].ph; // quitamos la fase global para que sea más legible
    const phTxt = (a) => { let d = Math.round(((a - ph0) * 180) / Math.PI); d = ((d % 360) + 540) % 360 - 180; return d === 0 ? '+ (positivo)' : d === 180 || d === -180 ? '− (negativo)' : d === 90 ? '+i' : d === -90 ? '−i' : d + '°'; };
    const tbl = `<table class="small help-tbl"><tr><th>Resultado</th><th>Probabilidad</th><th>Signo / fase</th></tr>${terms.map((x) =>
      `<tr><td><code>|${Q.bits(x.k, r.n)}⟩</code></td><td>${(x.p * 100).toFixed(1)} %</td><td>${phTxt(x.ph)}</td></tr>`).join('')}</table>`;
    const gates = [...new Set((r.sol.match(/[a-z]+(?=[ (])/g) || []).filter((g) => g !== 'q'))];
    const nOps = (r.sol.match(/;/g) || []).length;
    const lvl = ['', 'Fácil', 'Medio', 'Difícil'][r.level];
    const T = (QC.retoTipos || {})[r.tipo] || ['🏆', 'Reto'];
    const L = QC.learn;
    const reglas = [];
    if (r.maxPuertas != null) reglas.push(`Máximo <b>${r.maxPuertas}</b> compuerta${r.maxPuertas === 1 ? '' : 's'} (las mediciones no cuentan).`);
    if (r.permitidas) reglas.push(`Solo puedes usar: <b>${r.permitidas.map(L.gateLabel).join(', ')}</b>. La paleta del compositor solo muestra esas.`);
    if (r.conectividad === 'lineal') reglas.push(`Conectividad lineal: las compuertas de 2 qubits solo valen entre vecinos (${Array.from({ length: r.n }, (_, q) => 'q' + q).join('–')}) y no hay compuertas de 3 qubits.`);
    const reglasHTML = reglas.length ? `<h4>📏 Reglas de este reto</h4><ul>${reglas.map((x) => `<li>${x}</li>`).join('')}</ul>` : '';
    const PASOS = {
      optimiza: [
        `Pulsa <b>Resolver</b>: el compositor se abre con un circuito que <b>ya funciona</b> pero usa demasiadas compuertas.`,
        'Mira la pestaña <b>Paso a paso</b>: busca compuertas que se anulan (H·H, X·X, T·T†), que actúan sobre qubits en |0⟩ sin efecto, o secuencias que equivalen a una sola compuerta.',
        'Quita o sustituye compuertas (clic derecho borra). El contador <b>Compuertas: n / máx.</b> te dice cuánto te falta.',
        'Comprueba que la fidelidad sigue en 100 % mientras reduces.',
        'Si lo estropeas, <b>↺ Circuito inicial</b> lo restaura.',
      ],
      depura: [
        `Pulsa <b>Resolver</b>: el compositor se abre con un circuito que <b>debería</b> producir el objetivo, pero tiene un fallo.`,
        'Antes de tocar nada, compara el estado actual (pestaña <b>Estado</b>) con el objetivo: ¿qué sobra o qué falta?',
        'Usa <b>Paso a paso</b> para encontrar la primera columna donde el estado se desvía de lo que esperas.',
        'Corrige el fallo (orden de compuertas, control y objetivo intercambiados, una compuerta de más o equivocada).',
        'Si lo empeoras, <b>↺ Circuito inicial</b> lo restaura.',
      ],
      hardware: [
        `Pulsa <b>Resolver</b>: el compositor se abre con <b>${r.n} qubit${r.n > 1 ? 's' : ''}</b> y una paleta reducida a las compuertas del chip.`,
        'Escribe primero (en papel) el circuito "ideal" con las compuertas de siempre.',
        'Traduce cada compuerta prohibida a las permitidas usando identidades (están en el <a href="#/chuleta">Manual de compuertas</a>, nivel profesional).',
        'Si hay conectividad lineal, usa el qubit del medio como intermediario.',
        'Vigila la fidelidad y la lista de reglas incumplidas bajo el objetivo.',
      ],
    };
    const tipsByLevel = {
      1: ['Una o dos compuertas bastan.', 'Pregúntate: ¿hace falta superposición (H)? ¿un 1 (X)? ¿una fase (Z, S)?'],
      2: ['Construye el estado por partes: primero las probabilidades, después los signos o el entrelazamiento.', 'Para entrelazar: H en un qubit y luego CNOT desde él.'],
      3: ['Mira si el estado se puede separar en qubits independientes (producto). Si sí, prepara cada qubit por su cuenta.', 'El orden importa: una fase antes o después de la CNOT da resultados distintos.'],
    };
    const numTipo = R.filter((x) => x.tipo === r.tipo).findIndex((x) => x.id === r.id) + 1;
    return {
      t: `${T[0]} ${T[1]} ${numTipo}: ${r.title}`,
      intro: `Dificultad: <b>${lvl}</b> · ${r.n} qubit${r.n > 1 ? 's' : ''}. ${r.desc}`,
      obj: `${r.tipo === 'optimiza' ? 'Conseguir con menos compuertas' : r.tipo === 'depura' ? 'Arreglar el circuito para que dé' : 'Construir un circuito cuyo estado final sea'} <span class="ket-out" style="display:inline-block;padding:2px 8px">${esc(r.targetText)}</span>${reglas.length ? ' cumpliendo las reglas.' : ''}`,
      pasos: PASOS[r.tipo] || [
        `Pulsa <b>Resolver</b> (o ya estás en él): el compositor se abre con <b>${r.n} qubit${r.n > 1 ? 's' : ''}</b> fijos, todos empezando en |0⟩.`,
        'Mira la tabla de abajo: qué resultados deben aparecer, con qué probabilidad y con qué signo.',
        'Coloca la primera compuerta y observa cómo cambian las barras de probabilidad.',
        'Vigila la línea <b>"Similitud con el objetivo (fidelidad)"</b>: cuanto más cerca del 100 %, mejor vas.',
        'Si las probabilidades ya coinciden pero la fidelidad no llega al 100 %, te falta corregir un <b>signo o fase</b> (prueba Z, S o S†).',
      ],
      ok: `Al superar el <b>99.9 %</b> de fidelidad${reglas.length ? ' <b>y</b> cumplir las reglas' : ''} aparece <b>✅ ¡Reto superado!</b>. La fase global no importa: si todo el estado está multiplicado por −1 o por i, también cuenta como correcto.`,
      tips: [...tipsByLevel[r.level], 'Usa <b>💡 Pista</b> antes de <b>👀 Ver solución</b>.'],
      xp: '+20 XP la primera vez', tiempo: ['', '1–3 min', '3–8 min', '5–15 min'][r.level], nivel: lvl,
      extra: `${reglasHTML}<h4>🔍 Desglose del objetivo</h4>${tbl}
        <details class="ex-d"><summary>🧩 Mini-pista: qué compuertas usa la solución de referencia</summary><div class="ex-body">${nOps} compuerta${nOps > 1 ? 's' : ''} en total, de estos tipos: ${gates.map((g) => `<span class="tag">${esc(GATE_NAMES[g] || g)}</span>`).join(' ')}</div></details>`,
    };
  }
  function exHelp(id) {
    const e = (QC.allExercises ? QC.allExercises() : []).find((x) => x.id === id);
    if (!e) return null;
    const base = H['ex:' + e.tipo] || H.ejercicios;
    const NIV = ['', 'Básico', 'Intermedio', 'Avanzado'];
    const mod = (QC.modules || []).find((m) => m.id === e.m);
    return {
      ...base,
      t: `${base.t.split(' ')[0]} ${e.t}`,
      intro: base.intro + (mod ? ` Pertenece al <a href="#/m/${mod.id}">Módulo ${mod.id}: ${UI.esc(mod.title)}</a>.` : ''),
      obj: `Resolver: <i>${e.t}</i>. ${e.check && e.check.estado ? 'Se resuelve construyendo un circuito: en el compositor (se corrige solo) o en OpenQASM dentro de la tarjeta.' : e.check ? 'Escribe tu respuesta en <b>🧪 Comprueba tu respuesta</b> y pulsa <b>Comprobar</b>.' : ''}${e.pista ? ' Hay una pista disponible si la necesitas.' : ''}`,
      ok: e.check && e.check.estado ? H['ex:compositor'].ok : base.ok,
      xp: '+5 XP al acertar la comprobación', tiempo: ['', '2–4 min', '4–8 min', '8–15 min'][e.nivel] || '', nivel: NIV[e.nivel] || '',
    };
  }

  QC.help = H;
  QC.helpFor = (key) => {
    if (!key) return null;
    if (key.startsWith('reto:')) return retoHelp(key.slice(5));
    if (key.startsWith('ex:') && !H[key]) return exHelp(key.slice(3));
    return H[key] || null;
  };
})();
