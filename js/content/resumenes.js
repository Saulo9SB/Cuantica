/* =====================================================================
 * resumenes.js — "⚡ En 30 segundos": la idea de cada lección en
 * lenguaje sencillo, antes de entrar en el detalle.
 *   simple    1–2 frases sin jerga
 *   ideas     3 ideas clave para recordar
 *   analogia  (opcional) una imagen cotidiana
 * ===================================================================== */
(function () {
  const S = {
    // ---------------- Módulo 1: Fundamentos ----------------
    '1-1': { simple: 'Un ordenador cuántico no es un ordenador "más rápido": usa reglas distintas de la física (superposición, entrelazamiento, interferencia) para resolver <b>ciertos</b> problemas que a uno normal le llevarían una eternidad.',
      ideas: ['La unidad básica es el <b>qubit</b>, que puede estar en una combinación de 0 y 1.', 'Al medir, el qubit da siempre un 0 o un 1 normal.', 'La ventaja viene de hacer que las respuestas incorrectas se cancelen (interferencia).'],
      analogia: 'Un bit es un interruptor (encendido/apagado). Un qubit se parece más a una flecha que puede apuntar en cualquier dirección; al mirarla, solo puede verse "arriba" o "abajo".' },
    '1-2': { simple: 'Hay problemas cuyo coste crece tan rápido (exponencialmente) que ni todos los superordenadores juntos podrían resolverlos. Simular moléculas y factorizar números grandes son dos ejemplos.',
      ideas: ['Duplicar el tamaño de algunos problemas multiplica el tiempo por millones.', 'Describir 300 qubits exige más números que átomos hay en el universo observable.', 'Lo cuántico ayuda en problemas concretos, no en todos (no acelera abrir un navegador).'] },
    '1-3': { simple: 'Los números complejos son números con dos partes (real e imaginaria). Los qubits los usan para guardar no solo "cuánto" sino también "hacia dónde" (la fase).',
      ideas: ['i es el número que cumple i² = −1.', 'Un complejo se puede ver como una flecha en un plano: longitud (módulo) y ángulo (fase).', 'La probabilidad se calcula con el módulo al cuadrado: |a + bi|² = a² + b².'],
      analogia: 'Como las agujas de un reloj: importa su largo y también hacia qué hora apuntan.' },
    '1-4': { simple: 'El estado de un qubit se escribe como una lista de números (un vector). La notación de Dirac, con "kets" como |0⟩ y |1⟩, es una forma corta y cómoda de escribir esos vectores.',
      ideas: ['|0⟩ = (1, 0) y |1⟩ = (0, 1).', 'Un estado general es α|0⟩ + β|1⟩.', 'Las probabilidades deben sumar 1: |α|² + |β|² = 1.'] },
    '1-5': { simple: 'Una matriz es una tabla de números que transforma un vector en otro. Cada compuerta cuántica es una matriz: aplicarla es multiplicar.',
      ideas: ['Matriz × vector = nuevo estado.', 'Aplicar dos compuertas seguidas = multiplicar sus matrices (en orden inverso).', 'Las matrices cuánticas son <b>unitarias</b>: siempre se pueden deshacer.'] },
    '1-6': { simple: 'Las amplitudes pueden ser positivas o negativas, así que pueden <b>sumarse o cancelarse</b>, como las olas. Los algoritmos cuánticos usan esto para hacer desaparecer las respuestas incorrectas.',
      ideas: ['Interferencia constructiva: amplitudes iguales se refuerzan.', 'Interferencia destructiva: amplitudes opuestas se anulan.', 'Las probabilidades nunca son negativas; las amplitudes sí pueden serlo.'],
      analogia: 'Dos olas que se encuentran: cresta con cresta crece; cresta con valle se aplana.' },

    // ---------------- Módulo 2: El qubit ----------------
    '2-1': { simple: 'Un qubit es cualquier sistema físico con dos estados distinguibles (como el espín de un electrón o dos niveles de energía de un átomo) que podemos controlar y medir.',
      ideas: ['Su estado es α|0⟩ + β|1⟩ con α, β complejos.', 'Puede construirse con circuitos superconductores, iones, fotones, átomos…', 'Es frágil: el entorno lo perturba (decoherencia).'] },
    '2-2': { simple: 'Superposición significa que el qubit está en una combinación de 0 y 1 <b>a la vez</b>, con ciertos pesos. No es que "esté en uno y no lo sepamos".',
      ideas: ['|+⟩ = (|0⟩ + |1⟩)/√2 da 50 % de 0 y 50 % de 1.', 'La superposición no son "muchas respuestas gratis": al medir solo obtienes una.', 'La compuerta H es la forma más común de crearla.'] },
    '2-3': { simple: 'Medir obliga al qubit a decidirse: obtienes 0 o 1, con probabilidades dadas por el cuadrado de las amplitudes (regla de Born). Después, el qubit queda en ese resultado.',
      ideas: ['P(0) = |α|² y P(1) = |β|².', 'La medición destruye la superposición (colapso).', 'Por eso se repite el circuito muchas veces ("shots") para estimar probabilidades.'] },
    '2-4': { simple: 'Cualquier estado de un qubit se puede dibujar como un punto en una esfera: arriba |0⟩, abajo |1⟩, el ecuador son las superposiciones 50/50.',
      ideas: ['La altura del punto decide las probabilidades.', 'El giro alrededor del eje vertical es la fase.', 'Toda compuerta de un qubit es una rotación de esta esfera.'],
      analogia: 'Un globo terráqueo: el polo norte es 0, el polo sur es 1, y la longitud es la fase.' },
    '2-5': { simple: 'Multiplicar todo el estado por un mismo ángulo (fase global) no cambia nada observable. Pero la diferencia de ángulo entre |0⟩ y |1⟩ (fase relativa) sí importa, y mucho.',
      ideas: ['|+⟩ y |−⟩ dan las mismas probabilidades en Z, pero son estados distintos.', 'La fase relativa se vuelve visible al aplicar una H antes de medir.', 'La fase global se puede ignorar siempre.'] },
    '2-6': { simple: 'Medir "en la base Z" pregunta "¿0 o 1?". También se puede preguntar "¿+ o −?" (base X) o "¿+i o −i?" (base Y), girando el qubit antes de medir.',
      ideas: ['Medir en X = aplicar H y medir en Z.', 'Medir en Y = aplicar S† y H, y medir en Z.', 'Un estado seguro en una base puede ser 50/50 en otra.'] },

    // ---------------- Módulo 3: Compuertas de un qubit ----------------
    '3-1': { simple: 'Una compuerta cuántica es una operación que cambia el estado de uno o varios qubits de forma reversible. Es la "instrucción" de los programas cuánticos.',
      ideas: ['Se representa con una matriz unitaria.', 'Siempre se puede deshacer (a diferencia de AND u OR clásicos).', 'Un circuito es una secuencia de compuertas leída de izquierda a derecha.'] },
    '3-2': { simple: 'Las compuertas de Pauli son las tres básicas: X voltea 0↔1 (el NOT cuántico), Z cambia el signo de |1⟩, e Y hace ambas cosas a la vez.',
      ideas: ['X = giro de 180° alrededor del eje X.', 'Z no cambia probabilidades, solo la fase.', 'Cada una es su propia inversa: aplicarla dos veces no hace nada.'] },
    '3-3': { simple: 'La compuerta Hadamard (H) convierte |0⟩ en una superposición 50/50 y viceversa. Es la puerta de entrada a casi todos los algoritmos.',
      ideas: ['H|0⟩ = |+⟩ y H|1⟩ = |−⟩.', 'H·H = identidad.', 'Intercambia las bases Z y X (por eso se usa para "medir en X").'] },
    '3-4': { simple: 'Las compuertas de fase giran el qubit alrededor del eje vertical: no cambian las probabilidades, pero ajustan la fase. S gira 90°, T gira 45° y P(λ) gira lo que quieras.',
      ideas: ['S = T·T y Z = S·S.', 'T es clave para la computación universal (Clifford + T).', 'Sus efectos se ven tras una H.'] },
    '3-5': { simple: 'RX, RY y RZ giran el qubit un ángulo θ alrededor de cada eje. La compuerta U combina tres giros y puede producir cualquier operación de un qubit.',
      ideas: ['RY(θ) desde |0⟩ da probabilidades cos²(θ/2) y sen²(θ/2).', 'Son la base de los circuitos variacionales (VQE, QAOA, QML).', 'U(θ, φ, λ) es la compuerta universal de un qubit.'] },
    '3-6': { simple: 'Las compuertas cumplen "reglas de álgebra": algunas se cancelan, otras se transforman en otras. Conocerlas permite simplificar circuitos.',
      ideas: ['H·X·H = Z y H·Z·H = X.', 'Muchas compuertas son autoinversas (X, Y, Z, H).', 'Simplificar un circuito reduce errores en hardware real.'] },

    // ---------------- Módulo 4: Varios qubits ----------------
    '4-1': { simple: 'Con n qubits hay 2ⁿ combinaciones posibles (00, 01, 10, 11…) y el estado guarda una amplitud para cada una. El producto tensorial (⊗) es la regla para combinar qubits.',
      ideas: ['2 qubits → 4 amplitudes; 10 qubits → 1024.', '|0⟩⊗|1⟩ se escribe |01⟩.', 'En Qiskit el qubit 0 es el dígito de la <b>derecha</b>.'] },
    '4-2': { simple: 'La CNOT es como un "si… entonces": si el qubit de control vale 1, voltea el qubit objetivo. Es la forma básica en que dos qubits se comunican.',
      ideas: ['|10⟩ → |11⟩ y |11⟩ → |10⟩ (control = qubit de la izquierda en notación de libro).', 'Con el control en superposición, crea entrelazamiento.', 'CNOT + compuertas de un qubit = cualquier circuito.'] },
    '4-3': { simple: 'Dos qubits entrelazados forman un solo sistema: medir uno determina al instante el resultado del otro, aunque estén lejos. Los estados de Bell son los ejemplos más simples.',
      ideas: ['|Φ⁺⟩ = (|00⟩ + |11⟩)/√2: siempre salen iguales.', 'Se crea con H + CNOT.', 'No permite enviar mensajes más rápido que la luz.'],
      analogia: 'Como dos monedas mágicas que siempre caen igual, pero ninguna "decide" hasta que miras una.' },
    '4-4': { simple: 'Además de CNOT existen otras compuertas de varios qubits: CZ (cambia el signo si ambos son 1), SWAP (intercambia dos qubits) y Toffoli (un NOT con dos controles).',
      ideas: ['CZ es simétrica: da igual cuál es el control.', 'SWAP = 3 CNOT.', 'Toffoli permite hacer cualquier cálculo clásico de forma reversible.'] },
    '4-5': { simple: 'Phase kickback: cuando una compuerta controlada actúa sobre un estado especial, la fase "rebota" hacia el qubit de control. Es el truco detrás de Deutsch-Jozsa, Grover y Shor.',
      ideas: ['El objetivo no cambia; el control gana una fase.', 'Una CNOT con el objetivo en |−⟩ cambia el signo del control.', 'Convierte información de una función en una fase medible.'] },
    '4-6': { simple: 'Un estado cuántico desconocido no se puede copiar (teorema de no-clonación). El estado GHZ extiende el entrelazamiento a 3 o más qubits.',
      ideas: ['No-clonación: no existe una "fotocopiadora" cuántica.', 'Por eso BB84 detecta espías.', 'GHZ = (|000⟩ + |111⟩)/√2.'] },

    // ---------------- Módulo 5: Programación ----------------
    '5-1': { simple: 'Un programa cuántico es un circuito: preparas qubits, aplicas compuertas, mides y repites muchas veces. Un ordenador clásico prepara el trabajo y analiza los resultados.',
      ideas: ['Flujo: diseñar → transpilar → ejecutar → analizar.', 'Los resultados son estadísticos (cuentas por resultado).', 'Casi todo algoritmo útil es híbrido clásico-cuántico.'] },
    '5-2': { simple: 'OpenQASM es un lenguaje de texto sencillo para describir circuitos, línea a línea. Es el "idioma común" que entienden Qiskit, IBM y muchos simuladores.',
      ideas: ['<code>qreg q[2];</code> declara qubits; <code>h q[0];</code> aplica una H.', '<code>measure q -> c;</code> mide en bits clásicos.', 'Pruébalo en el Editor OpenQASM del curso.'] },
    '5-3': { simple: 'Qiskit es la librería de Python más usada para programar ordenadores cuánticos. Con unas pocas líneas creas un circuito, lo simulas y lo envías a un chip real de IBM.',
      ideas: ['<code>QuantumCircuit(2)</code> crea un circuito de 2 qubits.', 'Los <i>primitives</i> Sampler y Estimator ejecutan circuitos.', 'qiskit-aer simula en tu ordenador.'] },
    '5-4': { simple: 'Además de Qiskit hay otros frameworks: Cirq (Google), PennyLane (machine learning), Q# (Microsoft), Braket (Amazon) y CUDA-Q (NVIDIA). Las ideas son las mismas; cambia la sintaxis.',
      ideas: ['Todos describen circuitos con qubits y compuertas.', 'PennyLane destaca en optimización con gradientes.', 'OpenQASM sirve de puente entre muchos de ellos.'] },
    '5-5': { simple: 'Un chip real solo entiende unas pocas compuertas y no todos sus qubits están conectados entre sí. La transpilación traduce tu circuito ideal a lo que el chip puede hacer.',
      ideas: ['Convierte compuertas a las "nativas" del hardware.', 'Añade SWAPs si los qubits no están conectados.', 'Optimiza para reducir errores (menos compuertas = mejor).'] },
    '5-6': { simple: 'Cada ejecución (shot) da un resultado aleatorio. Repitiendo miles de veces obtienes un histograma que estima las probabilidades. Depurar es comparar ese histograma con lo esperado.',
      ideas: ['Error estadístico ≈ 1/√shots.', 'Usa el simulador de vector de estado para ver el estado exacto.', 'Los circuitos reales tienen ruido: espera pequeñas desviaciones.'] },

    // ---------------- Módulo 6: Primeros algoritmos ----------------
    '6-1': { simple: 'Un oráculo es una "caja negra" que esconde una función. Muchos algoritmos cuánticos miden cuántas veces hay que preguntar al oráculo para descubrir su secreto.',
      ideas: ['Se implementa como un circuito reversible.', 'Suele marcar la respuesta con una fase (−1).', 'La ventaja cuántica se mide en número de consultas.'] },
    '6-2': { simple: 'Deutsch-Jozsa decide si una función es constante o equilibrada con <b>una sola</b> consulta, mientras que un ordenador clásico necesita, en el peor caso, más de la mitad de las entradas.',
      ideas: ['Primer ejemplo de ventaja cuántica exacta.', 'Usa H, oráculo de fase y H.', 'Si mides todo 0 → constante; si no → equilibrada.'] },
    '6-3': { simple: 'Bernstein-Vazirani descubre un número secreto de n bits con una sola consulta, cuando clásicamente harían falta n.',
      ideas: ['El oráculo calcula s·x (mod 2).', 'Mismo circuito que Deutsch-Jozsa.', 'El resultado medido es directamente el secreto s.'] },
    '6-4': { simple: 'Simon encuentra un "patrón oculto" (un periodo XOR) exponencialmente más rápido que cualquier método clásico. Inspiró directamente a Shor.',
      ideas: ['Cada ejecución da una ecuación sobre el secreto.', 'Con unas n ejecuciones se resuelve el sistema.', 'Primera ventaja exponencial demostrada frente a algoritmos clásicos probabilísticos.'] },
    '6-5': { simple: 'La teleportación transfiere el estado de un qubit a otro lejano usando un par entrelazado y 2 bits clásicos. No viaja materia ni se supera la velocidad de la luz.',
      ideas: ['El original se destruye (no-clonación).', 'Bob corrige con X y/o Z según los 2 bits.', 'Es la base de las redes cuánticas.'] },
    '6-6': { simple: 'La codificación superdensa es lo contrario de la teleportación: con un qubit entrelazado previamente, Alice envía 2 bits clásicos mandando un solo qubit.',
      ideas: ['Alice aplica I, X, Z o XZ a su qubit.', 'Bob deshace el entrelazamiento y lee 2 bits.', 'Muestra que el entrelazamiento es un recurso.'] },

    // ---------------- Módulo 7: Algoritmos principales ----------------
    '7-1': { simple: 'La QFT es la versión cuántica de la transformada de Fourier: detecta periodos y frecuencias. Es exponencialmente más eficiente que la versión clásica, pero su resultado solo se puede leer midiendo.',
      ideas: ['Usa H y rotaciones de fase controladas.', 'n qubits → unas n²/2 compuertas.', 'Pieza central de QPE y Shor.'] },
    '7-2': { simple: 'La estimación de fase (QPE) mide el "ángulo" asociado a una operación. Muchos algoritmos se reducen a esto: Shor, química cuántica, HHL.',
      ideas: ['Usa qubits contadores + U controladas + QFT inversa.', 'Más qubits contadores = más precisión.', 'El resultado es una fracción binaria de la fase.'] },
    '7-3': { simple: 'Shor factoriza números enteros grandes en tiempo polinómico. Con un ordenador cuántico lo bastante grande rompería RSA y la criptografía de curva elíptica.',
      ideas: ['Convierte factorizar en encontrar un periodo.', 'El periodo se encuentra con QPE/QFT.', 'Hoy no hay hardware suficiente: harían falta miles de qubits lógicos.'] },
    '7-4': { simple: 'Grover busca un elemento en una lista desordenada de N elementos con unas √N consultas, en lugar de N/2. Es una ventaja cuadrática, útil en muchos problemas.',
      ideas: ['Oráculo (marca) + difusión (amplifica), repetido ~(π/4)√N veces.', 'Pasarse de iteraciones empeora el resultado.', 'Debilita (no rompe) la criptografía simétrica: basta con duplicar la clave.'] },
    '7-5': { simple: 'Otras ideas importantes: amplificación de amplitud (generaliza Grover), simulación de sistemas cuánticos (la aplicación más prometedora) y HHL (sistemas lineales, con muchas letras pequeñas).',
      ideas: ['La simulación fue la motivación original de Feynman.', 'HHL solo da ventaja bajo condiciones estrictas.', 'Muchas "aceleraciones" se han "descuantizado" con algoritmos clásicos.'] },

    // ---------------- Módulo 8: Criptografía ----------------
    '8-1': { simple: 'La criptografía de clave pública actual (RSA, curvas elípticas) se basa en problemas que Shor resolvería. La criptografía simétrica (AES) y los hashes solo se debilitan con Grover.',
      ideas: ['RSA, ECDH, ECDSA → rotos por Shor.', 'AES-256, SHA-256 → siguen siendo seguros.', 'El problema no es hoy, pero hay que prepararse ya.'] },
    '8-2': { simple: 'Un atacante puede guardar hoy datos cifrados y descifrarlos cuando tenga un ordenador cuántico ("cosechar ahora, descifrar después"). Por eso la migración debe empezar antes.',
      ideas: ['Afecta a datos que deben seguir secretos muchos años.', 'Teorema de Mosca: si tiempo de vida + tiempo de migración > tiempo hasta el ordenador cuántico, ya vas tarde.', 'Primer paso: inventariar dónde usas criptografía.'] },
    '8-3': { simple: 'La criptografía post-cuántica (PQC) son algoritmos clásicos nuevos que resisten ataques cuánticos. El NIST estandarizó ML-KEM (Kyber) para intercambiar claves y ML-DSA (Dilithium) para firmas en 2024.',
      ideas: ['Funcionan en ordenadores normales: no requieren hardware cuántico.', 'Se basan en problemas de retículos (lattices) y hashes.', 'Ya se usan en navegadores y mensajería (modo híbrido).'] },
    '8-4': { simple: 'BB84 usa fotones para que Alice y Bob compartan una clave secreta. Si alguien espía, la medición altera los fotones y aparecen errores que lo delatan.',
      ideas: ['Alice y Bob eligen bases al azar y se quedan con las coincidentes.', 'Un espía introduce ~25 % de errores.', 'La seguridad viene de la física, no de la dificultad matemática.'] },
    '8-5': { simple: 'E91 genera claves con pares entrelazados y comprueba la seguridad con la desigualdad de Bell. Los QRNG producen números verdaderamente aleatorios. El internet cuántico conectaría ordenadores cuánticos entre sí.',
      ideas: ['E91 usa el juego CHSH para detectar espías.', 'La aleatoriedad cuántica es impredecible por principio.', 'Los repetidores cuánticos aún son un reto.'] },
    '8-6': { simple: 'Grover reduciría la seguridad de SHA-256 frente a preimágenes de 256 a ~128 bits: sigue siendo enorme. Los hashes no están en peligro real.',
      ideas: ['Seguridad cuántica ≈ la mitad de bits.', 'Grover es difícil de paralelizar.', 'Por eso las firmas basadas en hash (SLH-DSA) son post-cuánticas.'] },

    // ---------------- Módulo 9: Hardware ----------------
    '9-1': { simple: 'Para construir un qubit hace falta un sistema con dos estados que puedas preparar, manipular con pulsos (de microondas o láser), mantener aislado y medir.',
      ideas: ['Criterios de DiVincenzo: lista de requisitos para un ordenador cuántico.', 'Aislamiento vs. control: el gran dilema.', 'Muchos necesitan temperaturas cercanas al cero absoluto.'] },
    '9-2': { simple: 'Hay varias tecnologías compitiendo: superconductores (IBM, Google), iones atrapados (Quantinuum, IonQ), átomos neutros (QuEra, Pasqal), fotones (PsiQuantum, Xanadu) y espines en silicio.',
      ideas: ['Superconductores: rápidos pero de vida corta.', 'Iones: muy precisos y totalmente conectados, pero lentos.', 'Ninguna ha ganado todavía.'] },
    '9-3': { simple: 'La decoherencia es la pérdida de la "cuanticidad" por interacción con el entorno. Los chips actuales son ruidosos e intermedios (era NISQ): hay que hacer circuitos cortos.',
      ideas: ['T1: tiempo hasta perder la energía; T2: tiempo hasta perder la fase.', 'Cada compuerta añade un pequeño error.', 'La mitigación de errores ayuda sin corregirlos del todo.'] },
    '9-4': { simple: 'La corrección de errores protege la información repartiéndola entre varios qubits. El código de repetición (3 qubits) corrige un bit volteado sin mirar directamente los datos.',
      ideas: ['Se miden "síndromes" con qubits auxiliares.', 'No se puede copiar, pero sí entrelazar redundantemente.', 'Un código completo debe corregir errores de bit y de fase.'] },
    '9-5': { simple: 'El código de superficie organiza los qubits en una cuadrícula y corrige errores mientras la tasa de error física esté por debajo de un umbral (~1 %). Muchos qubits físicos forman un qubit lógico fiable.',
      ideas: ['Más qubits por lógico → menos errores (si estás bajo el umbral).', 'Google demostró en 2024 este comportamiento (Willow).', 'Un ordenador útil necesitará miles de qubits lógicos.'] },

    // ---------------- Módulo 10: NISQ y aplicaciones ----------------
    '10-1': { simple: 'Los algoritmos variacionales combinan un circuito cuántico con parámetros ajustables y un optimizador clásico que los va mejorando, como afinar una radio.',
      ideas: ['Circuito corto → adecuado para hardware ruidoso.', 'El ordenador clásico decide los nuevos parámetros.', 'Problema típico: "mesetas estériles" (gradientes que desaparecen).'] },
    '10-2': { simple: 'VQE busca la energía mínima de una molécula, que determina sus propiedades químicas. Es una de las aplicaciones más esperadas en química y materiales.',
      ideas: ['Principio variacional: cualquier estado da una energía ≥ la mínima.', 'El hamiltoniano se descompone en términos de Pauli.', 'Hoy solo funciona para moléculas pequeñas.'] },
    '10-3': { simple: 'QAOA es un algoritmo variacional para problemas de optimización (rutas, horarios, cortes de grafos). Alterna capas de "coste" y de "mezcla".',
      ideas: ['Ejemplo clásico: MaxCut.', 'Más capas (p) → mejor aproximación en teoría.', 'Aún no supera de forma clara a los mejores métodos clásicos.'] },
    '10-4': { simple: 'El machine learning cuántico usa circuitos con parámetros como modelos de aprendizaje. Es un campo activo, pero la ventaja práctica todavía no está demostrada.',
      ideas: ['Codificar datos clásicos en qubits es costoso.', 'Kernels cuánticos y redes neuronales cuánticas son las ideas principales.', 'Desconfía de promesas exageradas.'] },
    '10-5': { simple: 'La simulación cuántica usa un sistema cuántico controlable para imitar otro (moléculas, materiales). El annealing cuántico (D-Wave) es otro enfoque, especializado en optimización.',
      ideas: ['La simulación es la aplicación con más consenso.', 'El annealing no es un ordenador cuántico universal.', 'Trotterización: dividir la evolución en pasos pequeños.'] },

    // ---------------- Módulo 11: Historia ----------------
    '11-1': { simple: 'Entre 1900 y 1935, Planck, Einstein, Bohr, Heisenberg, Schrödinger, Dirac y otros descubrieron que la naturaleza, a escala atómica, sigue reglas probabilísticas y extrañas.',
      ideas: ['1900: Planck propone los cuantos de energía.', '1925–26: nace la mecánica cuántica moderna.', 'Las mismas reglas son hoy la base de los qubits.'] },
    '11-2': { simple: 'Einstein pensó que el entrelazamiento mostraba que la teoría estaba incompleta (EPR, 1935). Bell (1964) propuso cómo comprobarlo y los experimentos dieron la razón a la mecánica cuántica: Nobel 2022.',
      ideas: ['"Acción fantasmal a distancia".', 'Desigualdad de Bell: límite clásico que la naturaleza viola.', 'Aspect, Clauser y Zeilinger, Nobel de Física 2022.'] },
    '11-3': { simple: 'En los años 80 Feynman, Benioff y Deutsch propusieron usar la mecánica cuántica para computar. En 1993 se inventó la teleportación y Bernstein-Vazirani formalizaron la complejidad cuántica.',
      ideas: ['1981: charla de Feynman sobre simular la física.', '1985: Deutsch define el ordenador cuántico universal.', '1984: BB84, la primera criptografía cuántica.'] },
    '11-4': { simple: 'En 1994 Shor demostró que un ordenador cuántico podría romper RSA, y en 1996 Grover presentó la búsqueda cuántica. El campo pasó de curiosidad a prioridad mundial.',
      ideas: ['1995: Shor y Steane inventan la corrección de errores cuántica.', 'Criterios de DiVincenzo (2000).', 'Primeros experimentos con RMN y pocos qubits.'] },
    '11-5': { simple: 'Desde 2000, los qubits pasaron del laboratorio a la nube: IBM abrió su ordenador cuántico al público en 2016, Google anunció la "supremacía" en 2019 y en 2024 se demostró corrección de errores bajo el umbral.',
      ideas: ['De 2 qubits a más de 1000.', 'La calidad (error por compuerta) importa más que la cantidad.', 'Siguiente meta: qubits lógicos útiles.'] },

    // ---------------- Módulo 12: Carrera ----------------
    '12-1': { simple: 'La industria cuántica necesita físicos, pero también programadores, ingenieros, especialistas en criptografía, gestores de producto y divulgadores.',
      ideas: ['No hace falta un doctorado para muchos roles.', 'Python + álgebra lineal + Qiskit es una base excelente.', 'La migración post-cuántica crea empleo en ciberseguridad.'] },
    '12-2': { simple: 'Puedes ejecutar circuitos en ordenadores cuánticos reales gratis a través de la nube (IBM Quantum ofrece minutos mensuales). Solo necesitas una cuenta y Python.',
      ideas: ['Crea una cuenta, obtén tu token.', 'Prueba primero en el simulador.', 'Compara el resultado real (con ruido) con el ideal.'] },
    '12-3': { simple: 'Una buena ruta: álgebra lineal básica → este curso → Qiskit en profundidad → el libro de Nielsen y Chuang → especializarte en un área.',
      ideas: ['Practica cada semana con código.', 'Los libros clásicos siguen siendo la mejor referencia.', 'Las comunidades (Qiskit Slack, foros) aceleran el aprendizaje.'] },
    '12-4': { simple: 'Los proyectos propios demuestran lo que sabes mejor que un certificado: implementa algoritmos, compara simulador vs. hardware, crea herramientas o explica conceptos.',
      ideas: ['Publica en GitHub con un README claro.', 'Empieza pequeño y termina lo que empiezas.', 'Documenta qué aprendiste y qué falló.'] },
    '12-5': { simple: 'El campo avanza rápido: corrección de errores, más qubits lógicos y criptografía post-cuántica son las áreas clave de los próximos años. Mantente al día con fuentes fiables.',
      ideas: ['Desconfía de titulares exagerados.', 'Sigue arXiv (quant-ph), blogs de IBM/Google y conferencias.', 'Lo que aprendiste aquí seguirá siendo válido.'] },

    // ---------------- Módulo 13: Ciberseguridad cuántica ----------------
    '13-1': { simple: 'La ciberseguridad cuántica protege la información en un mundo con ordenadores cuánticos. La mayor parte del trabajo es cambiar el cifrado actual por criptografía post-cuántica antes de que sea tarde.',
      ideas: ['Cuatro frentes: defenderse de los cuánticos (PQC), usar la física cuántica (QKD), criptoanálisis y proteger los propios ordenadores cuánticos.', 'Hay plazos oficiales: 2030 y 2035.', 'No hace falta ser físico: la mayoría de los puestos son de ingeniería de seguridad.'],
      analogia: 'Como cuando hubo que adaptar todos los ordenadores al año 2000: un cambio enorme, con fecha límite, que necesita a mucha gente que sepa hacerlo.' },
    '13-2': { simple: 'Primero, ser buen profesional de seguridad (redes, sistemas, criptografía aplicada). Después, lo cuántico justo para entender el riesgo y la criptografía post-cuántica práctica.',
      ideas: ['Lo imprescindible: TLS, PKI, hashes, firmas y qué rompen Shor y Grover.', 'Para destacar: retículos, implementación segura y normas (NIST, CNSA 2.0, UE).', 'Saber explicar el riesgo sin exagerar es una habilidad clave.'] },
    '13-3': { simple: 'Una migración real empieza por un inventario de toda la criptografía, prioriza lo que se puede "cosechar" hoy y deja todo preparado para poder cambiar de algoritmo rápido.',
      ideas: ['Inventario (CBOM) → riesgo → prioridades → pilotos → despliegue → vigilancia.', 'Teorema de Mosca: si X + Y > Z, vas tarde.', 'Primero el intercambio de claves (híbrido); después las firmas de larga vida.'] },
    '13-4': { simple: 'Un algoritmo seguro puede fallar por cómo se programa (canales laterales), la criptografía cuántica también se ha hackeado en la práctica y la IA acelera los descubrimientos.',
      ideas: ['KyberSlash (2024): el tiempo de cálculo filtraba la clave.', 'QKD: la teoría es segura, los aparatos no son perfectos (cegado de detectores).', 'Respuesta: tiempo constante, híbridos, diversidad y agilidad criptográfica.'] },
    '13-5': { simple: 'Con OpenSSL, OpenSSH, el navegador y Wireshark puedes comprobar en minutos si una web o un servidor ya usa criptografía post-cuántica.',
      ideas: ['openssl s_client -groups X25519MLKEM768 dice qué intercambio acepta un servidor.', 'Muchas webs ya acuerdan claves post-cuánticas, pero sus certificados siguen siendo clásicos.', 'Un laboratorio casero con nginx y OpenSSL 3.5 ya es un proyecto de portafolio.'] },
    '13-6': { simple: 'En unos 12 meses, con 6–8 horas por semana, puedes pasar de los fundamentos de seguridad a tu primer puesto, si construyes un portafolio público.',
      ideas: ['Meses 1–3 seguridad, 4–6 cuántica, 7–9 PQC práctica, 10–12 especialización.', 'Aún no hay una certificación PQC de referencia: valen los proyectos.', 'Comunidades: NIST, Open Quantum Safe, IACR, CTF de criptografía.'] },
  };
  window.QC.summaries = S;
})();
