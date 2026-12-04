/* Banco de preguntas por módulo. a = índice de la respuesta correcta; e = explicación */
(function () {
  const Z = QC.quizzes;
  const q = (q, o, a, e) => ({ q, o, a, e });

  Z[1] = [
    q('¿Qué es un qubit?', ['Un bit muy rápido', 'Un sistema cuántico de dos niveles que puede estar en superposición', 'Un transistor pequeño', 'Un byte cuántico'], 1, 'Un qubit es un sistema físico de dos niveles descrito por amplitudes complejas.'),
    q('¿Cuántas amplitudes complejas describen 10 qubits?', ['10', '20', '100', '1 024'], 3, '2¹⁰ = 1 024.'),
    q('¿Qué valor tiene i²?', ['1', '−1', 'i', '0'], 1, 'Por definición, la unidad imaginaria cumple i² = −1.'),
    q('La probabilidad asociada a una amplitud z es…', ['z', '|z|²', '√z', 'Re(z)'], 1, 'Regla de Born: probabilidad = módulo al cuadrado.'),
    q('¿Qué es e^{iπ}?', ['1', '−1', 'i', '0'], 1, 'Identidad de Euler: e^{iπ} = cos π + i sen π = −1.'),
    q('Una matriz U es unitaria si…', ['U = U²', 'U†U = I', 'det U = 0', 'Todas sus entradas son reales'], 1, 'Unitaria: su adjunta es su inversa. Conserva normas y es reversible.'),
    q('¿Por qué los cálculos cuánticos (sin medición) son reversibles?', ['Por el ruido', 'Porque todas las compuertas son unitarias', 'Porque se usan transistores', 'No lo son'], 1, 'Toda unitaria U tiene inversa U†.'),
    q('¿Qué fenómeno permite que dos caminos hacia un resultado se cancelen?', ['Decoherencia', 'Interferencia', 'Medición', 'Clonación'], 1, 'Las amplitudes con signos opuestos interfieren destructivamente.'),
    q('¿Cuál es ⟨0|1⟩?', ['1', '0', '1/2', 'i'], 1, 'Los estados base son ortogonales.'),
    q('¿Qué clase de complejidad agrupa lo que una computadora cuántica resuelve eficientemente?', ['P', 'NP', 'BQP', 'EXP'], 2, 'BQP: Bounded-error Quantum Polynomial time.'),
    q('Aplicas A y luego B a un estado. La matriz total es:', ['AB', 'BA', 'A+B', 'A⊗B'], 1, 'La primera operación queda a la derecha.'),
  ];

  Z[2] = [
    q('Un estado |ψ⟩ = α|0⟩ + β|1⟩ debe cumplir:', ['α + β = 1', '|α|² + |β|² = 1', 'α = β', 'αβ = 1'], 1, 'Normalización: las probabilidades suman 1.'),
    q('¿Qué estado produce H|0⟩?', ['|1⟩', '|+⟩', '|−⟩', '|0⟩'], 1, 'H|0⟩ = (|0⟩+|1⟩)/√2 = |+⟩.'),
    q('Tras medir un qubit y obtener 0, su estado es:', ['|+⟩', '|0⟩', 'El mismo que antes', 'Aleatorio'], 1, 'La medición colapsa al estado correspondiente al resultado.'),
    q('En la esfera de Bloch, el polo sur corresponde a:', ['|0⟩', '|1⟩', '|+⟩', '|+i⟩'], 1, 'θ = π: polo sur = |1⟩.'),
    q('Los estados |0⟩ y |1⟩ en la esfera de Bloch están separados por:', ['90°', '180°', '45°', '360°'], 1, 'Estados ortogonales son puntos antipodales.'),
    q('¿Qué tipo de fase NO es observable?', ['Relativa', 'Global', 'Ninguna', 'Ambas'], 1, 'Una fase global multiplica todo el estado y no afecta a ninguna probabilidad.'),
    q('¿Cuál es la probabilidad de medir 0 en el estado |−⟩?', ['0 %', '50 %', '100 %', '25 %'], 1, '|1/√2|² = 1/2.'),
    q('Para medir en la base Y debes aplicar antes:', ['H', 'S† y luego H', 'X', 'T'], 1, 'S† lleva |±i⟩ a |±⟩ y H los lleva a |0⟩/|1⟩.'),
    q('¿Qué coordenada z de Bloch tiene un estado con P(0) = 75 %?', ['0.75', '0.5', '0.25', '1'], 1, 'P(0) = (1+z)/2 → z = 0.5.'),
    q('¿Qué son los "shots"?', ['Errores', 'Repeticiones de un circuito para estimar probabilidades', 'Compuertas', 'Qubits'], 1, 'Cada shot es una ejecución completa con una medición.'),
    q('El teorema de Holevo dice que de n qubits puedes extraer como máximo…', ['2ⁿ bits', 'n bits clásicos', 'infinitos bits', '1 bit'], 1, 'Aunque haya 2ⁿ amplitudes, solo se extraen n bits.'),
  ];

  Z[3] = [
    q('¿Qué compuerta es el NOT cuántico?', ['Z', 'X', 'H', 'S'], 1, 'X intercambia |0⟩ y |1⟩.'),
    q('¿Qué hace Z sobre |1⟩?', ['|0⟩', '−|1⟩', '|1⟩', 'i|1⟩'], 1, 'Z = diag(1, −1).'),
    q('HZH es igual a:', ['Z', 'X', 'Y', 'I'], 1, 'H intercambia las bases X y Z.'),
    q('¿Cuál de estas compuertas NO es Clifford y hace universal el conjunto {H, S, CNOT}?', ['X', 'Z', 'T', 'H'], 2, 'Añadir T rompe la simulabilidad eficiente (Gottesman-Knill).'),
    q('S² es igual a:', ['T', 'Z', 'X', 'I'], 1, 'S = fase π/2; dos veces = fase π = Z.'),
    q('RY(π)|0⟩ es igual a:', ['|0⟩', '|1⟩', '|+⟩', '|−⟩'], 1, 'Rotación de 180° alrededor de Y lleva el polo norte al sur.'),
    q('¿Qué compuerta añade una fase arbitraria e^{iλ} a |1⟩?', ['RX(λ)', 'P(λ)', 'H', 'SWAP'], 1, 'P(λ) = diag(1, e^{iλ}).'),
    q('¿Cuál es la inversa de T?', ['T', 'T†', 'S', 'Z'], 1, 'T† aplica fase −π/4.'),
    q('XX es igual a:', ['X', 'I', 'Z', '−I'], 1, 'Las Paulis son su propia inversa.'),
    q('¿Cuáles son las compuertas nativas típicas de IBM?', ['H, T, CNOT', 'RZ, SX, X y una de 2 qubits (ECR/CZ)', 'Solo Toffoli', 'RX y RY'], 1, 'El hardware de IBM implementa RZ (virtual), SX, X y ECR o CZ.'),
    q('¿Qué teorema garantiza aproximar eficientemente cualquier compuerta con un conjunto finito universal?', ['Bell', 'Solovay–Kitaev', 'No-clonación', 'Holevo'], 1, 'Solovay–Kitaev: costo polilogarítmico en 1/ε.'),
    q('Toda compuerta de 1 qubit es, en la esfera de Bloch, una…', ['Traslación', 'Rotación', 'Medición', 'Proyección'], 1, 'Las unitarias de 1 qubit corresponden a rotaciones de la esfera.'),
  ];

  Z[4] = [
    q('En Qiskit, ¿qué ket da X sobre q0 en 2 qubits?', ['|10⟩', '|01⟩', '|11⟩', '|00⟩'], 1, 'Little-endian: |q1 q0⟩ = |01⟩.'),
    q('¿Qué estado produce H en q0 seguido de CNOT (q0→q1) desde |00⟩?', ['|00⟩', '(|00⟩+|11⟩)/√2', '(|01⟩+|10⟩)/√2', '|11⟩'], 1, 'Es el estado de Bell |Φ⁺⟩.'),
    q('¿Cuántas CNOT forman un SWAP?', ['1', '2', '3', '4'], 2, 'Tres CNOT alternando control y objetivo.'),
    q('Un qubit de un par de Bell, mirado por separado, está…', ['En |0⟩', 'En |+⟩', 'Totalmente mezclado (centro de la esfera de Bloch)', 'En |1⟩'], 2, 'Su estado reducido es I/2: vector de Bloch de longitud 0.'),
    q('¿Permite el entrelazamiento enviar mensajes más rápido que la luz?', ['Sí', 'No', 'Solo con GHZ', 'Solo de noche'], 1, 'Teorema de no-comunicación: los resultados locales son aleatorios.'),
    q('La compuerta CZ es…', ['Asimétrica', 'Simétrica entre sus dos qubits', 'De un qubit', 'Una medición'], 1, 'CZ solo pone un signo en |11⟩: no distingue control de objetivo.'),
    q('Phase kickback ocurre cuando el objetivo es un autoestado de la compuerta controlada. ¿Qué pasa?', ['El objetivo cambia', 'La fase (autovalor) se transfiere al control', 'Se mide el control', 'Nada'], 1, 'El autovalor aparece como fase relativa en el control.'),
    q('¿Qué compuerta de 3 qubits implementa un AND reversible?', ['Fredkin', 'Toffoli', 'SWAP', 'CZ'], 1, 'CCX: objetivo ⊕= a·b.'),
    q('El teorema de no-clonación impide…', ['Crear estados de Bell', 'Copiar estados cuánticos desconocidos', 'Medir', 'Usar CNOT'], 1, 'No existe unitaria que copie estados arbitrarios.'),
    q('Un estado GHZ de 3 qubits es:', ['(|000⟩+|111⟩)/√2', '(|001⟩+|010⟩+|100⟩)/√3', '|+++⟩', '|000⟩'], 0, 'GHZ: superposición de todos 0 y todos 1.'),
    q('El estado |+⟩⊗|0⟩ es…', ['Entrelazado', 'Separable', 'Imposible', 'Mixto'], 1, 'Es un producto tensorial de estados individuales.'),
    q('¿Cuál de los estados de Bell da siempre resultados opuestos en cualquier base?', ['Φ⁺', 'Φ⁻', 'Ψ⁺', 'Ψ⁻ (singlete)'], 3, 'El singlete es invariante bajo rotaciones iguales en ambos qubits.'),
  ];

  Z[5] = [
    q('¿Qué es OpenQASM?', ['Un chip', 'Un lenguaje de bajo nivel para describir circuitos cuánticos', 'Un algoritmo', 'Un simulador de IBM únicamente'], 1, 'Es una representación intermedia abierta.'),
    q('En OpenQASM 2.0, ¿cómo se declaran 3 qubits?', ['qubit q = 3;', 'qreg q[3];', 'int q[3];', 'new Qubit(3)'], 1, 'qreg nombre[tamaño];'),
    q('¿Qué hace el transpilador?', ['Mide qubits', 'Adapta el circuito a las compuertas nativas y la conectividad del hardware', 'Enfría el chip', 'Genera números aleatorios'], 1, 'Descomposición, layout, routing, optimización.'),
    q('¿Qué primitiva de Qiskit devuelve distribuciones de bits?', ['Estimator', 'Sampler', 'Operator', 'Statevector'], 1, 'Sampler → cuasi-distribuciones/counts.'),
    q('¿Qué SDK es de Google?', ['Qiskit', 'Cirq', 'Q#', 'Braket'], 1, 'Cirq fue desarrollado por Google Quantum AI.'),
    q('¿Qué métrica afecta más al ruido de un circuito en hardware actual?', ['Longitud del nombre', 'Número de compuertas de 2 qubits y profundidad', 'Número de comentarios', 'Lenguaje usado'], 1, 'Las compuertas de 2 qubits son las más ruidosas.'),
    q('Con 1 000 shots, el error estadístico típico de una probabilidad de 0.5 es:', ['±0.1 %', '±1.6 %', '±10 %', '±50 %'], 1, '√(0.25/1000) ≈ 0.016.'),
    q('¿Qué instrucción de OpenQASM condiciona una compuerta a un bit clásico?', ['while', 'if(c==1)', 'switch', 'goto'], 1, 'if(creg==valor) compuerta;'),
    q('¿Cuál es la mejor forma de comparar dos vectores de estado en un test?', ['Igualdad exacta componente a componente', 'Fidelidad / equivalencia hasta fase global', 'Comparar solo el primer valor', 'No se puede'], 1, 'La fase global no es física; Statevector.equiv la ignora.'),
    q('¿Qué SDK está orientado a la simulación acelerada por GPU de NVIDIA?', ['CUDA-Q', 'PennyLane', 'Q#', 'Cirq'], 0, 'CUDA-Q (antes CUDA Quantum).'),
    q('¿Por qué se insertan SWAPs durante el routing?', ['Para añadir ruido', 'Porque los qubits que interactúan no son vecinos en el chip', 'Para medir', 'Por estética'], 1, 'El mapa de acoplamiento restringe las interacciones.'),
  ];

  Z[6] = [
    q('¿Cuántas consultas necesita Deutsch-Jozsa?', ['1', 'n', '2ⁿ⁻¹+1', '√N'], 0, 'Una consulta en superposición.'),
    q('En Deutsch-Jozsa, el qubit auxiliar se prepara en:', ['|0⟩', '|+⟩', '|−⟩', '|1⟩ sin H'], 2, '|−⟩ convierte el oráculo de bit en oráculo de fase.'),
    q('Bernstein-Vazirani encuentra…', ['Un elemento marcado', 'Una cadena secreta s en f(x)=s·x', 'Factores primos', 'Un periodo'], 1, 'Revela s con una consulta.'),
    q('¿Qué algoritmo inspiró a Shor?', ['Grover', 'Simon', 'Deutsch', 'BB84'], 1, 'Simon: periodo XOR con ventaja exponencial.'),
    q('En la teleportación, ¿qué recurso previo comparten Alice y Bob?', ['Un bit clásico', 'Un par de Bell', 'Una copia de |ψ⟩', 'Nada'], 1, 'El entrelazamiento es indispensable.'),
    q('Tras la teleportación, el estado original de Alice…', ['Se conserva', 'Se destruye (al medirlo)', 'Se duplica', 'Viaja más rápido que la luz'], 1, 'Consistente con la no-clonación.'),
    q('En la teleportación, si Alice obtiene m1=1 (q1), Bob aplica:', ['Z', 'X', 'H', 'Nada'], 1, 'El bit del qubit de Bell indica una corrección X.'),
    q('La codificación superdensa permite enviar…', ['1 qubit con 2 bits', '2 bits clásicos con 1 qubit (más un par de Bell previo)', '4 bits con 1 qubit', 'Infinitos bits'], 1, 'Requiere entrelazamiento previo.'),
    q('Un oráculo de fase transforma |x⟩ en:', ['|f(x)⟩', '(−1)^{f(x)}|x⟩', '|x⟩|f(x)⟩', '|0⟩'], 1, 'Marca con un signo las soluciones.'),
    q('En BV con s = 101, ¿qué medimos en las entradas?', ['000', '101', '111', '010'], 1, 'El resultado es exactamente s.'),
    q('El "principio de medición diferida" dice que…', ['No se puede medir', 'Las mediciones intermedias con control clásico pueden reemplazarse por compuertas controladas y medir al final', 'Hay que medir dos veces', 'La medición es reversible'], 1, 'Por eso la teleportación puede hacerse con CNOT y CZ.'),
  ];

  Z[7] = [
    q('¿Qué hace la QFT?', ['Factoriza números', 'Transforma amplitudes a la base de Fourier (información en fases)', 'Mide qubits', 'Corrige errores'], 1, 'Es la transformada de Fourier discreta aplicada a las amplitudes.'),
    q('Complejidad en compuertas de la QFT de n qubits:', ['O(n²)', 'O(2ⁿ)', 'O(n!)', 'O(1)'], 0, 'Exponencialmente más eficiente que la FFT sobre 2ⁿ elementos.'),
    q('La estimación de fase calcula…', ['La energía cinética', 'φ en U|u⟩ = e^{2πiφ}|u⟩', 'El número de qubits', 'La temperatura'], 1, 'QPE estima autovalores de unitarias.'),
    q('Shor reduce la factorización a…', ['Búsqueda sin estructura', 'Encontrar el periodo de aˣ mod N', 'Ordenar una lista', 'Resolver un sudoku'], 1, 'El periodo r da los factores con gcd(a^{r/2}±1, N).'),
    q('Para N = 15 y a = 7, el periodo es:', ['2', '3', '4', '15'], 2, '7, 4, 13, 1 → r = 4.'),
    q('¿Qué aceleración ofrece Grover?', ['Exponencial', 'Cuadrática', 'Ninguna', 'Cúbica'], 1, '√N frente a N.'),
    q('Número óptimo de iteraciones de Grover para N = 64 con 1 marcado:', ['1', '6', '32', '64'], 1, '(π/4)·8 ≈ 6.28 → 6.'),
    q('¿Qué pasa si haces demasiadas iteraciones de Grover?', ['Mejora siempre', 'La probabilidad de éxito vuelve a bajar', 'Se rompe el chip', 'Nada'], 1, 'Grover es una rotación: te puedes pasar del objetivo.'),
    q('La difusión de Grover realiza…', ['Una medición', 'Una inversión sobre la media', 'Una QFT', 'Un SWAP'], 1, 'a → 2·media − a.'),
    q('¿Qué parte de Shor es clásica?', ['Ninguna', 'Elegir a, fracciones continuas y calcular gcd', 'Todo', 'La QFT'], 1, 'La parte cuántica es solo la búsqueda del periodo.'),
    q('¿Qué algoritmo resuelve sistemas lineales con ventaja bajo ciertas condiciones?', ['HHL', 'BB84', 'Deutsch', 'QAOA'], 0, 'Harrow-Hassidim-Lloyd (2009).'),
  ];

  Z[8] = [
    q('¿Qué algoritmos de clave pública rompe Shor?', ['AES y SHA', 'RSA, ECC y Diffie-Hellman', 'Solo RSA', 'Ninguno'], 1, 'Factorización y logaritmo discreto caen con Shor.'),
    q('¿Qué hacer con AES-128 ante Grover?', ['Nada, es eterno', 'Migrar a AES-256', 'Usar RSA', 'Usar MD5'], 1, 'AES-256 conserva ~128 bits de seguridad cuántica.'),
    q('"Harvest now, decrypt later" significa…', ['Cosechar qubits', 'Grabar tráfico cifrado hoy para descifrarlo cuando exista una CRQC', 'Usar QKD', 'Comprar hardware'], 1, 'Por eso la migración es urgente para datos de larga vida.'),
    q('¿Qué estándar es ML-KEM?', ['FIPS 197', 'FIPS 203', 'FIPS 186', 'FIPS 140'], 1, 'FIPS 203 (2024), basado en CRYSTALS-Kyber.'),
    q('ML-DSA es…', ['Un cifrado simétrico', 'Una firma digital post-cuántica basada en retículos', 'Un hash', 'Un protocolo QKD'], 1, 'FIPS 204, antes CRYSTALS-Dilithium.'),
    q('¿En qué problema matemático se basan ML-KEM y ML-DSA?', ['Factorización', 'Retículos (Module-LWE)', 'Curvas elípticas', 'Logaritmo discreto'], 1, 'Learning With Errors sobre módulos.'),
    q('En BB84, ¿qué se compara por el canal público?', ['Los bits', 'Las bases', 'La clave final', 'Nada'], 1, 'Solo las bases; los bits quedan secretos.'),
    q('Sin espía y sin ruido, ¿qué fracción de bits se conserva tras el sifting de BB84?', ['~25 %', '~50 %', '~75 %', '100 %'], 1, 'Las bases coinciden la mitad de las veces.'),
    q('¿Qué protocolo QKD usa pares entrelazados y la desigualdad de Bell?', ['BB84', 'E91', 'RSA', 'TLS'], 1, 'Propuesto por Artur Ekert en 1991.'),
    q('¿Qué intercambio de claves híbrido usan hoy navegadores como Chrome?', ['RSA-1024', 'X25519MLKEM768', 'DES', 'MD5'], 1, 'Combina ECDH clásico con ML-KEM-768.'),
    q('La seguridad de la QKD se basa en…', ['La dificultad de factorizar', 'Leyes físicas: perturbación por medición y no-clonación', 'Contraseñas largas', 'Firewalls'], 1, 'Es seguridad basada en la física.'),
    q('Teorema de Mosca: hay problema si…', ['X + Y > Z', 'X < Y', 'Z > 100', 'Nunca'], 0, 'Vida del secreto + tiempo de migración > tiempo hasta la CRQC.'),
  ];

  Z[9] = [
    q('¿Qué mide T1?', ['El tiempo de desfase', 'El tiempo de relajación de |1⟩ a |0⟩', 'La temperatura', 'La velocidad de una compuerta'], 1, 'T1 = pérdida de energía.'),
    q('¿Qué significa NISQ?', ['New Integrated Silicon Qubits', 'Noisy Intermediate-Scale Quantum', 'Non-Invasive Superposition Quantum', 'Nada'], 1, 'Término de John Preskill (2018).'),
    q('¿Qué plataforma necesita temperaturas de ~10 mK?', ['Iones atrapados', 'Superconductores', 'Fotónica a temperatura ambiente', 'Ninguna'], 1, 'Los transmones operan en refrigeradores de dilución.'),
    q('El código de repetición de 3 qubits corrige…', ['Cualquier error', 'Un bit flip', 'Dos bit flips', 'Errores de fase'], 1, 'Solo errores X en un qubit.'),
    q('¿Cuántos qubits físicos usa el código de Shor por qubit lógico?', ['3', '5', '7', '9'], 3, 'Concatena repetición en bases Z y X.'),
    q('Medir el síndrome revela…', ['α y β', 'Dónde ocurrió el error, sin revelar la información lógica', 'Nada', 'El estado completo'], 1, 'Mide paridades, no los valores.'),
    q('Por debajo del umbral, aumentar la distancia del código…', ['Aumenta el error lógico', 'Reduce exponencialmente el error lógico', 'No cambia nada', 'Destruye el qubit'], 1, 'Es el principio de la tolerancia a fallos.'),
    q('¿Qué demostró Google Willow (2024)?', ['RSA roto', 'Corrección de errores por debajo del umbral', 'Qubits a temperatura ambiente', 'Teleportación a la Luna'], 1, 'Distancias 3, 5 y 7 con supresión exponencial del error.'),
    q('ZNE (zero-noise extrapolation) es una técnica de…', ['Corrección de errores', 'Mitigación de errores', 'Transpilación', 'Criptografía'], 1, 'Amplifica el ruido y extrapola a ruido cero.'),
    q('¿Qué criterio NO es de DiVincenzo?', ['Inicialización', 'Medición', 'Coherencia larga', 'Funcionar a temperatura ambiente'], 3, 'No se exige temperatura ambiente.'),
    q('¿Qué plataforma ofrece conectividad todos-con-todos y fidelidades récord?', ['Iones atrapados', 'Annealers', 'Espines en silicio', 'Topológicos'], 0, 'Quantinuum e IonQ usan iones.'),
  ];

  Z[10] = [
    q('En un algoritmo variacional, el ansatz es…', ['El optimizador', 'Un circuito con parámetros ajustables', 'El hardware', 'La medición'], 1, 'Es la familia de estados de prueba.'),
    q('VQE se usa principalmente para…', ['Factorizar', 'Encontrar la energía del estado fundamental de moléculas', 'Buscar en listas', 'QKD'], 1, 'Química y materiales.'),
    q('El principio variacional garantiza que ⟨ψ(θ)|H|ψ(θ)⟩ es…', ['≤ E₀', '≥ E₀', '= 0', 'Aleatorio'], 1, 'Cota superior de la energía mínima.'),
    q('QAOA ataca problemas de…', ['Optimización combinatoria', 'Factorización', 'Criptografía', 'Teleportación'], 0, 'MaxCut, rutas, carteras, etc.'),
    q('La regla de desplazamiento de parámetro calcula…', ['Gradientes exactos de circuitos', 'Errores', 'Probabilidades', 'Fases globales'], 0, 'Evaluando el circuito en θ ± π/2.'),
    q('Las "mesetas estériles" son…', ['Zonas de hardware sin qubits', 'Regiones con gradientes exponencialmente pequeños', 'Errores de lectura', 'Un tipo de chip'], 1, 'Dificultan entrenar ansatz grandes.'),
    q('Un kernel cuántico compara datos mediante…', ['Distancia euclídea', 'El solapamiento |⟨φ(x)|φ(y)⟩|²', 'Hash', 'Ordenamiento'], 1, 'Se usa dentro de una SVM clásica.'),
    q('¿Qué tipo de máquina es D-Wave?', ['Computadora universal de compuertas', 'Quantum annealer para QUBO/Ising', 'Simulador clásico', 'Red cuántica'], 1, 'Especializada en optimización.'),
    q('¿Qué framework es especialmente popular para QML?', ['PennyLane', 'OpenSSL', 'Q# únicamente', 'Excel'], 0, 'Diferenciación automática e integración con PyTorch/JAX.'),
    q('¿Qué optimizador clásico se usa a menudo en VQE con hardware ruidoso?', ['SPSA', 'Bubble sort', 'Dijkstra', 'RSA'], 0, 'SPSA requiere solo 2 evaluaciones por paso y tolera ruido.'),
  ];

  Z[11] = [
    q('¿Quién propuso los cuantos de energía en 1900?', ['Einstein', 'Planck', 'Bohr', 'Dirac'], 1, 'Max Planck.'),
    q('¿Quién inventó la notación bra-ket?', ['Heisenberg', 'Dirac', 'Schrödinger', 'Feynman'], 1, 'Paul Dirac.'),
    q('La paradoja EPR (1935) fue planteada por…', ['Einstein, Podolsky y Rosen', 'Bohr y Born', 'Bell y Aspect', 'Shor y Grover'], 0, 'Argumentaban que la mecánica cuántica era incompleta.'),
    q('¿Quién formuló en 1964 la desigualdad que permite probar el entrelazamiento?', ['John Bell', 'Richard Feynman', 'Max Born', 'Peter Shor'], 0, 'John Stewart Bell.'),
    q('Nobel de Física 2022:', ['Aspect, Clauser y Zeilinger', 'Shor y Grover', 'Bennett y Brassard', 'Haroche y Wineland'], 0, 'Por experimentos con fotones entrelazados.'),
    q('¿Quién definió la computadora cuántica universal en 1985?', ['David Deutsch', 'Alan Turing', 'John Preskill', 'Lov Grover'], 0, 'David Deutsch, Oxford.'),
    q('¿En qué año publicó Shor su algoritmo?', ['1984', '1994', '2004', '2014'], 1, '1994, en Bell Labs.'),
    q('¿Quiénes inventaron BB84?', ['Bennett y Brassard', 'Cirac y Zoller', 'Nielsen y Chuang', 'Deutsch y Jozsa'], 0, 'Charles Bennett y Gilles Brassard, 1984.'),
    q('¿Qué empresa puso la primera computadora cuántica gratis en la nube (2016)?', ['Google', 'IBM', 'Microsoft', 'Amazon'], 1, 'IBM Quantum Experience.'),
    q('Nobel de Física 2025 (base de los qubits superconductores):', ['Clarke, Devoret y Martinis', 'Aspect, Clauser y Zeilinger', 'Haroche y Wineland', 'Higgs y Englert'], 0, 'Por el efecto túnel cuántico macroscópico en circuitos eléctricos.'),
    q('¿Quién acuñó el término NISQ?', ['John Preskill', 'Peter Shor', 'Richard Feynman', 'David Deutsch'], 0, 'En 2018.'),
  ];

  Z[12] = [
    q('¿Qué plataforma ofrece acceso gratuito mensual a QPUs reales con Qiskit?', ['IBM Quantum Platform', 'Ninguna', 'Solo Google', 'Excel'], 0, 'El plan Open de IBM.'),
    q('¿Qué servicio de nube da acceso a IonQ, Rigetti, IQM y QuEra?', ['Amazon Braket', 'Netflix', 'GitHub', 'npm'], 0, 'AWS Braket es multi-proveedor.'),
    q('Antes de enviar a hardware real, conviene…', ['No probar nada', 'Simular con un modelo de ruido del dispositivo', 'Usar 1 shot', 'Quitar las medidas'], 1, 'Ahorra minutos de QPU y detecta problemas.'),
    q('¿Qué libro es la referencia clásica del campo?', ['Nielsen & Chuang', 'Clean Code', 'El Quijote', 'SICP'], 0, 'Quantum Computation and Quantum Information.'),
    q('¿Qué rol se centra en migrar sistemas a ML-KEM/ML-DSA?', ['Ingeniero/a de criogenia', 'Especialista en criptografía post-cuántica', 'Físico/a de partículas', 'Diseñador/a gráfico'], 1, 'Alta demanda por los plazos de migración.'),
    q('¿Qué herramientas se usan para simular y decodificar códigos de superficie?', ['Stim y PyMatching', 'Photoshop', 'MySQL', 'React'], 0, 'Stim (simulador Clifford rápido) y PyMatching (decodificador).'),
    q('¿Qué recurso ofrece mentorías gratuitas en software cuántico?', ['QOSF', 'Ninguno', 'Solo universidades privadas', 'Netflix'], 0, 'Quantum Open Source Foundation.'),
    q('Ante un titular "computadora cuántica rompe RSA", lo correcto es…', ['Creerlo', 'Verificar el artículo original: casi siempre son números diminutos o trucos', 'Vender la casa', 'Ignorar la criptografía'], 1, 'Espíritu crítico basado en evidencia.'),
    q('¿Qué hace optimization_level=3 en el transpilador de Qiskit?', ['Nada', 'Aplica la optimización más agresiva para reducir compuertas', 'Añade ruido', 'Ejecuta 3 veces'], 1, 'Más tiempo de compilación, circuitos más cortos.'),
    q('¿Qué evento anual de Xanadu es un hackathon de computación cuántica?', ['QHack', 'WWDC', 'CES', 'E3'], 0, 'QHack, centrado en PennyLane y QML.'),
  ];

  Z[13] = [
    q('¿Qué frente de la ciberseguridad cuántica concentra más puestos de trabajo hoy?', ['Fabricar qubits', 'Migrar a la criptografía post-cuántica', 'Romper RSA', 'Teletransportar datos'], 1, 'Todas las organizaciones deben cambiar su criptografía antes de 2030–2035.'),
    q('¿Qué es un CBOM?', ['Un tipo de qubit', 'Un inventario de toda la criptografía de un sistema', 'Un ataque cuántico', 'Una norma de contraseñas'], 1, 'Cryptographic Bill of Materials: CycloneDX 1.6 lo estandariza.'),
    q('Teorema de Mosca: X = 10 años de secreto, Y = 4 de migración, Z = 12 hasta el ordenador cuántico. ¿Hay problema?', ['No, porque 10 < 12', 'Sí, porque X + Y = 14 > 12', 'Solo si Y > Z', 'No se puede saber'], 1, 'Se compara X + Y con Z: 14 > 12, así que los datos de hoy quedarían expuestos.'),
    q('¿Qué conviene migrar primero?', ['Las contraseñas guardadas con Argon2', 'El intercambio de claves, porque el tráfico se puede grabar hoy', 'Las copias con AES-256', 'Nada hasta 2035'], 1, '"Cosechar ahora, descifrar después" afecta al intercambio de claves; las firmas solo hay que romperlas en el momento.'),
    q('¿Qué es la agilidad criptográfica?', ['Cifrar más rápido', 'Poder cambiar de algoritmo sin rehacer el sistema', 'Usar solo AES', 'Una certificación'], 1, 'Algoritmos configurables y no escritos a fuego en el código.'),
    q('¿Qué demostró KyberSlash (2024)?', ['Que ML-KEM está roto', 'Que el tiempo de cálculo de algunas implementaciones filtraba la clave', 'Que la QKD es imposible', 'Que RSA es seguro'], 1, 'Un fallo de implementación (canal lateral de tiempo), no del algoritmo.'),
    q('¿Cómo se "hackearon" sistemas QKD comerciales en 2010?', ['Rompiendo BB84 matemáticamente', 'Cegando sus detectores con un láser', 'Con un ordenador cuántico', 'Adivinando la clave'], 1, 'La teoría es segura, pero los aparatos reales tienen imperfecciones.'),
    q('Una web negocia X25519MLKEM768 y su certificado es ECDSA. Está…', ['Totalmente migrada', 'Migrada a medias: el intercambio de claves sí, las firmas aún no', 'Sin cifrar', 'Rota hoy'], 1, 'Es lo que pasaba en diciembre de 2026 con Google y Cloudflare.'),
    q('¿Qué comando lista los intercambios de claves que admite tu cliente SSH?', ['ssh -Q kex', 'ssh --list', 'openssl ssh', 'ping -kex'], 0, 'En OpenSSH 10 aparece mlkem768x25519-sha256 (y es el predeterminado).'),
    q('¿Qué pesa más para conseguir el primer empleo en este campo?', ['Un curso de un fin de semana con título de "experto cuántico"', 'Proyectos públicos y saber explicar sin exagerar', 'Memorizar FIPS 203', 'Tener un doctorado en física, siempre'], 1, 'Aún no hay una certificación PQC de referencia: el portafolio demuestra lo que sabes hacer.'),
  ];
})();
