/* Módulos 1–4: Fundamentos, el qubit, compuertas de 1 qubit, multi-qubit */
(function () {
  const { mat, frac, s2, code, miniCircuit: circ } = UI;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const eq = (s) => `<div class="eq">${s}</div>`;
  const T = (es, en) => `<b>${es}</b> <span class="en">(${en})</span>`;
  const M = (QC.modules = QC.modules || []);

  /* =============================================================== */
  M.push({
    id: 1, icon: '🧭', level: 1,
    title: 'Fundamentos y matemáticas mínimas', en: 'Foundations & minimal math',
    desc: 'Qué es (y qué no es) la computación cuántica, por qué importa, y las matemáticas justas: números complejos, vectores, matrices y amplitudes.',
    goals: ['Explicar la diferencia entre un bit y un qubit.', 'Manejar números complejos, vectores y matrices al nivel necesario.', 'Entender por qué las amplitudes pueden cancelarse (interferencia).'],
    lessons: [
      {
        id: '1-1', title: '¿Qué es la computación cuántica?', en: 'What is quantum computing?', minutes: 10, tags: 'introducción bit qubit',
        html: () => `
<p>Una computadora clásica (tu laptop, tu celular) procesa <b>bits</b>: interruptores que valen <code>0</code> o <code>1</code>. Una computadora cuántica procesa ${T('qubits', 'quantum bits')}: sistemas físicos (un átomo, un fotón, un circuito superconductor) que obedecen las leyes de la mecánica cuántica.</p>
<p>Esas leyes permiten tres "superpoderes" que los bits no tienen:</p>
<div class="grid g3">
  <div class="card"><h3>🌊 Superposición</h3><p class="small">Un qubit puede estar en una combinación de 0 y 1 a la vez, descrita por <i>amplitudes</i>.</p></div>
  <div class="card"><h3>🔗 Entrelazamiento</h3><p class="small">Varios qubits pueden compartir un estado conjunto que no se puede describir qubit por qubit.</p></div>
  <div class="card"><h3>〰️ Interferencia</h3><p class="small">Las amplitudes se suman o se cancelan como ondas. Los algoritmos amplifican la respuesta correcta y cancelan las incorrectas.</p></div>
</div>
<figure class="figure"><svg viewBox="0 0 560 170" width="560">
  <g font-family="sans-serif" fill="currentColor">
  <text x="90" y="20" text-anchor="middle" font-weight="700">BIT clásico</text>
  <rect x="30" y="40" width="50" height="50" rx="10" fill="#334155"/><text x="55" y="72" text-anchor="middle" fill="#fff" font-size="22">0</text>
  <text x="90" y="72" text-anchor="middle">ó</text>
  <rect x="100" y="40" width="50" height="50" rx="10" fill="#8b5cf6"/><text x="125" y="72" text-anchor="middle" fill="#fff" font-size="22">1</text>
  <text x="90" y="120" text-anchor="middle" font-size="12" opacity=".7">Siempre uno de los dos</text>
  <text x="400" y="20" text-anchor="middle" font-weight="700">QUBIT</text>
  <circle cx="400" cy="85" r="55" fill="none" stroke="#22d3ee" stroke-width="2"/>
  <ellipse cx="400" cy="85" rx="55" ry="16" fill="none" stroke="#22d3ee" stroke-dasharray="4 4" opacity=".6"/>
  <line x1="400" y1="85" x2="440" y2="48" stroke="#f472b6" stroke-width="4"/><circle cx="440" cy="48" r="6" fill="#f472b6"/>
  <text x="400" y="24" text-anchor="middle" font-size="13">|0⟩</text><text x="400" y="158" text-anchor="middle" font-size="13">|1⟩</text>
  <text x="400" y="168" text-anchor="middle" font-size="1"> </text>
  <text x="520" y="90" text-anchor="middle" font-size="12" opacity=".7">Cualquier punto</text><text x="520" y="105" text-anchor="middle" font-size="12" opacity=".7">de la esfera</text>
  </g></svg><figcaption>Un bit es un interruptor; un qubit es una flecha que puede apuntar a cualquier dirección de una esfera (la esfera de Bloch).</figcaption></figure>

${box('warn', 'Mito común: "prueba todas las respuestas a la vez"', 'Es tentador decir que una computadora cuántica "calcula todas las posibilidades en paralelo". No es exacto: al medir solo obtienes <b>un</b> resultado aleatorio. El truco está en diseñar el circuito para que la <b>interferencia</b> haga muy probable la respuesta correcta. Por eso solo ciertos problemas se aceleran.')}

<h2>¿Qué problemas resuelve mejor?</h2>
<table><tr><th>Área</th><th>Ejemplo</th><th>Ventaja esperada</th></tr>
<tr><td>Simular la naturaleza</td><td>Moléculas, materiales, fármacos</td><td>Exponencial (en ciertos casos)</td></tr>
<tr><td>Criptografía</td><td>Factorizar números grandes (Shor)</td><td>Exponencial → rompe RSA</td></tr>
<tr><td>Búsqueda</td><td>Buscar en datos sin estructura (Grover)</td><td>Cuadrática (√N)</td></tr>
<tr><td>Optimización / IA</td><td>Logística, finanzas, QML</td><td>En investigación</td></tr></table>
<p>Para navegar por internet, editar texto o jugar videojuegos, una computadora clásica seguirá siendo mejor. La computación cuántica es un <b>acelerador especializado</b>, como una GPU, no un reemplazo.</p>
${box('key', 'Idea clave', 'Programar una computadora cuántica es <b>diseñar interferencia</b>: preparar superposiciones, entrelazar qubits con compuertas y lograr que al medir salga la respuesta buscada con alta probabilidad.')}
${circ('qreg q[1]; h q[0];', { caption: 'Tu primer circuito: una compuerta Hadamard pone al qubit en superposición 50 % / 50 %.' })}`,
        check: { q: '¿Cuál de estas afirmaciones es correcta?', o: ['Una computadora cuántica devuelve todas las respuestas posibles al medir.', 'Al medir un qubit se obtiene un solo resultado: 0 o 1.', 'Las computadoras cuánticas reemplazarán a las clásicas en todo.', 'Un qubit es simplemente un bit más rápido.'], a: 1, e: 'La medición siempre da un resultado clásico. La ventaja viene de la interferencia antes de medir.' },
      },
      {
        id: '1-2', title: 'Por qué importa: límites de lo clásico', en: 'Why it matters', minutes: 9, tags: 'feynman moore exponencial',
        html: () => `
<p>En 1981 el físico <b>Richard Feynman</b> dijo: <i>"La naturaleza no es clásica, maldita sea, y si quieres simular la naturaleza, mejor hazlo de forma cuántica"</i>. ¿Por qué?</p>
<h2>La explosión exponencial</h2>
<p>Para describir <b>n</b> qubits necesitas <b>2ⁿ</b> números complejos (amplitudes). Mira cómo crece:</p>
<table><tr><th>Qubits</th><th>Amplitudes</th><th>Memoria clásica (16 bytes c/u)</th></tr>
<tr><td>10</td><td>1 024</td><td>16 KB</td></tr>
<tr><td>30</td><td>~10⁹</td><td>16 GB (una laptop potente)</td></tr>
<tr><td>50</td><td>~10¹⁵</td><td>16 PB (supercomputadora)</td></tr>
<tr><td>300</td><td>~10⁹⁰</td><td>Más que átomos en el universo observable (~10⁸⁰)</td></tr></table>
${box('analogy', 'Analogía', 'Describir 300 qubits con una computadora clásica es como intentar escribir en papel cada partida posible de ajedrez: imposible. Pero un sistema de 300 qubits <i>es</i> ese estado; la naturaleza lo "calcula" gratis.')}
<h2>El fin de la Ley de Moore</h2>
<p>Durante décadas el número de transistores se duplicó cada ~2 años. Hoy los transistores miden pocos nanómetros y aparecen efectos cuánticos (efecto túnel) que <i>estorban</i>. La computación cuántica convierte ese "problema" en recurso.</p>
<h2>Clases de complejidad (sin miedo)</h2>
<ul>
<li>${T('P', 'Polynomial')}: problemas que una computadora clásica resuelve eficientemente.</li>
<li>${T('NP', 'Nondeterministic Polynomial')}: problemas cuya solución es fácil de <i>verificar</i> (ej. sudoku).</li>
<li>${T('BQP', 'Bounded-error Quantum Polynomial')}: lo que una computadora cuántica resuelve eficientemente con error acotado. Contiene la factorización (Shor). <b>No se cree</b> que contenga a todos los NP-completos.</li>
</ul>
${box('warn', 'Cuidado con el marketing', 'Escucharás "supremacía" o "ventaja cuántica". Significa que se resolvió <i>alguna</i> tarea (a veces artificial) más rápido que la mejor supercomputadora. No significa que ya se pueda romper RSA ni que sirva para todo.')}`,
        check: { q: '¿Cuántas amplitudes describen el estado de 20 qubits?', o: ['20', '400', '2²⁰ ≈ 1 millón', '20²'], a: 2, e: 'n qubits necesitan 2ⁿ amplitudes: 2²⁰ = 1 048 576.' },
      },
      {
        id: '1-3', title: 'Números complejos en 10 minutos', en: 'Complex numbers', minutes: 12, tags: 'complejos euler fase módulo',
        html: () => `
<p>Las amplitudes cuánticas son ${T('números complejos', 'complex numbers')}. No te asustes: solo necesitas 5 ideas.</p>
<h3>1. La unidad imaginaria</h3>
${eq('i² = −1')}
<p>Un número complejo es <span class="math">z = a + b·i</span>, con <i>a</i> = parte real y <i>b</i> = parte imaginaria. Lo puedes ver como un punto (a, b) en un plano.</p>
<figure class="figure"><svg viewBox="0 0 300 220" width="300"><g fill="currentColor" font-family="sans-serif" font-size="12">
<line x1="20" y1="120" x2="280" y2="120" stroke="currentColor" opacity=".4"/><line x1="150" y1="210" x2="150" y2="10" stroke="currentColor" opacity=".4"/>
<text x="270" y="135">Re</text><text x="156" y="20">Im</text>
<circle cx="150" cy="120" r="90" fill="none" stroke="#22d3ee" stroke-dasharray="4 4" opacity=".6"/>
<line x1="150" y1="120" x2="214" y2="56" stroke="#f472b6" stroke-width="3"/><circle cx="214" cy="56" r="5" fill="#f472b6"/>
<text x="220" y="50">z = a + bi</text><path d="M180 120 A30 30 0 0 0 171 99" fill="none" stroke="#fbbf24" stroke-width="2"/><text x="186" y="108" fill="#fbbf24">θ</text>
<text x="168" y="95">|z|</text></g></svg><figcaption>Un número complejo es una flecha: tiene longitud (módulo) y ángulo (fase).</figcaption></figure>
<h3>2. Módulo al cuadrado = probabilidad</h3>
${eq('|z|² = a² + b²')}
<p>Esto es lo más importante del curso: <b>la probabilidad de un resultado es el módulo al cuadrado de su amplitud</b>.</p>
<h3>3. El conjugado</h3>
<p><span class="math">z* = a − b·i</span>. Cumple <span class="math">z·z* = |z|²</span>.</p>
<h3>4. Forma polar y fórmula de Euler</h3>
${eq('e^{iθ} = cos θ + i·sen θ &nbsp;&nbsp;⟹&nbsp;&nbsp; z = |z|·e^{iθ}')}
<p>El ángulo θ se llama ${T('fase', 'phase')}. Multiplicar por <span class="math">e^{iθ}</span> <b>gira</b> la flecha θ radianes sin cambiar su longitud. Ejemplos: <span class="math">e^{iπ} = −1</span>, <span class="math">e^{iπ/2} = i</span>.</p>
<h3>5. Multiplicar = multiplicar longitudes y sumar ángulos</h3>
<p>Por eso las compuertas de fase (que multiplican por <span class="math">e^{iφ}</span>) no cambian probabilidades, pero sí cómo interfieren las amplitudes después.</p>
${code(`import numpy as np

z = 3 + 4j                 # en Python la unidad imaginaria es "j"
print(abs(z))              # 5.0   -> módulo
print(abs(z)**2)           # 25.0  -> módulo al cuadrado
print(np.conj(z))          # (3-4j)
print(np.angle(z))         # 0.927 rad -> fase

fase = np.exp(1j * np.pi / 2)
print(np.round(fase, 3))   # 1j  -> e^{iπ/2} = i`)}
${box('tip', 'Truco mental', 'Piensa en cada amplitud como una flechita. La longitud² te da la probabilidad; la dirección (fase) decide si dos flechitas se suman o se cancelan cuando se juntan.')}`,
        check: { q: 'Si una amplitud vale (1 + i)/2, ¿cuál es la probabilidad asociada?', o: ['1/2', '1/4', '1', '√2/2'], a: 0, e: '|(1+i)/2|² = (1² + 1²)/4 = 2/4 = 1/2.' },
      },
      {
        id: '1-4', title: 'Vectores y notación de Dirac', en: 'Vectors & bra-ket notation', minutes: 12, tags: 'ket bra dirac producto interno',
        html: () => `
<p>El estado de un qubit es un <b>vector</b> de 2 números complejos. El físico <b>Paul Dirac</b> inventó una notación muy cómoda: el ${T('ket', 'ket')} <span class="math">|ψ⟩</span>.</p>
<h2>La base computacional</h2>
${eq(`|0⟩ = ${mat([['1'], ['0']])} &nbsp;&nbsp;&nbsp; |1⟩ = ${mat([['0'], ['1']])}`)}
<p>Cualquier estado de un qubit es una combinación:</p>
${eq(`|ψ⟩ = α|0⟩ + β|1⟩ = ${mat([['α'], ['β']])}`)}
<h2>El bra y el producto interno</h2>
<p>El ${T('bra', 'bra')} <span class="math">⟨ψ|</span> es el vector fila conjugado: <span class="math">⟨ψ| = (α*, β*)</span>. Juntos forman un "bra-ket" (<i>bracket</i>, paréntesis):</p>
${eq('⟨φ|ψ⟩ = φ₀*·ψ₀ + φ₁*·ψ₁')}
<p>El producto interno mide <b>cuánto se parecen</b> dos estados:</p>
<ul><li><span class="math">⟨0|0⟩ = 1</span> (idénticos)</li><li><span class="math">⟨0|1⟩ = 0</span> (ortogonales: perfectamente distinguibles)</li>
<li>La probabilidad de medir <span class="math">|ψ⟩</span> y obtener el estado <span class="math">|x⟩</span> es <span class="math">|⟨x|ψ⟩|²</span>.</li></ul>
<h2>Normalización</h2>
${eq('⟨ψ|ψ⟩ = |α|² + |β|² = 1')}
<p>Las probabilidades deben sumar 100 %. Todo estado cuántico válido está ${T('normalizado', 'normalized')}.</p>
${box('code', 'En código, un estado es un array', 'En un simulador, el estado de n qubits es simplemente un array de 2ⁿ números complejos. Este mismo sitio usa un <code>Float64Array</code> para la parte real y otro para la imaginaria.')}
${code(`import numpy as np
ket0 = np.array([1, 0], dtype=complex)
ket1 = np.array([0, 1], dtype=complex)

psi = (ket0 + ket1) / np.sqrt(2)      # |+⟩
print(np.vdot(psi, psi))              # (1+0j)  -> normalizado
print(abs(np.vdot(ket0, psi))**2)     # 0.5     -> P(0)`)}
<h2>Estados famosos de un qubit</h2>
<table><tr><th>Nombre</th><th>Ket</th><th>Vector</th></tr>
<tr><td>Cero</td><td>|0⟩</td><td>(1, 0)</td></tr><tr><td>Uno</td><td>|1⟩</td><td>(0, 1)</td></tr>
<tr><td>Más</td><td>|+⟩ = (|0⟩+|1⟩)/√2</td><td>(1/√2, 1/√2)</td></tr>
<tr><td>Menos</td><td>|−⟩ = (|0⟩−|1⟩)/√2</td><td>(1/√2, −1/√2)</td></tr>
<tr><td>Más i</td><td>|+i⟩ = (|0⟩+i|1⟩)/√2</td><td>(1/√2, i/√2)</td></tr>
<tr><td>Menos i</td><td>|−i⟩ = (|0⟩−i|1⟩)/√2</td><td>(1/√2, −i/√2)</td></tr></table>`,
        check: { q: '¿Cuál es el valor de ⟨+|−⟩?', o: ['1', '0', '1/2', '−1'], a: 1, e: '⟨+|−⟩ = (1·1 + 1·(−1))/2 = 0. |+⟩ y |−⟩ son ortogonales: forman otra base (la base X).' },
      },
      {
        id: '1-5', title: 'Matrices: el lenguaje de las compuertas', en: 'Matrices & unitaries', minutes: 12, tags: 'matriz unitaria adjunta reversibilidad',
        html: () => `
<p>Si los estados son vectores, las ${T('compuertas', 'gates')} son <b>matrices</b>. Aplicar una compuerta = multiplicar la matriz por el vector.</p>
<h2>Multiplicar matriz × vector</h2>
${eq(`${mat([['a', 'b'], ['c', 'd']])} ${mat([['α'], ['β']])} = ${mat([['aα + bβ'], ['cα + dβ']])}`)}
<p>Ejemplo con la compuerta X (el NOT cuántico):</p>
${eq(`X|0⟩ = ${mat([['0', '1'], ['1', '0']])} ${mat([['1'], ['0']])} = ${mat([['0'], ['1']])} = |1⟩`)}
<h2>Matrices unitarias</h2>
<p>La adjunta <span class="math">U†</span> es la transpuesta conjugada (intercambias filas por columnas y conjugas). Una matriz es ${T('unitaria', 'unitary')} si:</p>
${eq('U†U = UU† = I')}
<p>¿Por qué importa? Porque las unitarias <b>conservan la normalización</b> (las probabilidades siguen sumando 1) y son <b>reversibles</b>: siempre puedes deshacer U aplicando U†.</p>
${box('key', 'Regla de oro', 'Toda compuerta cuántica es una matriz unitaria. Por eso, salvo la medición, todo cálculo cuántico es reversible. No existe un "AND cuántico" que borre información: se usan compuertas reversibles como Toffoli.')}
<h2>Componer compuertas</h2>
<p>Si aplicas primero A y luego B, la matriz total es <span class="math">B·A</span> (¡orden inverso al escribir!). En los diagramas de circuito el tiempo va de izquierda a derecha, pero en las ecuaciones se escribe de derecha a izquierda.</p>
${code(`import numpy as np
X = np.array([[0, 1], [1, 0]])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)

U = H @ X                          # primero X, luego H
print(np.allclose(U.conj().T @ U, np.eye(2)))   # True -> unitaria
print(U @ np.array([1, 0]))        # H X |0⟩ = H|1⟩ = |−⟩`)}
${box('warn', 'Error común', 'Escribir <code>X @ H</code> pensando "X y luego H". En matrices, la operación que actúa primero va a la <b>derecha</b>.')}`,
        check: { q: 'En un circuito se aplica primero A y después B. ¿Cuál es la matriz total?', o: ['A·B', 'B·A', 'A + B', 'A ⊗ B'], a: 1, e: 'La matriz que actúa primero queda a la derecha: |ψ\'⟩ = B(A|ψ⟩) = (BA)|ψ⟩.' },
      },
      {
        id: '1-6', title: 'Amplitudes e interferencia', en: 'Amplitudes & interference', minutes: 10, tags: 'interferencia amplitud probabilidad',
        html: () => `
<p>Esta es la diferencia profunda entre lo cuántico y lo probabilístico clásico.</p>
<div class="grid g2">
<div class="card"><h3>🎲 Probabilidad clásica</h3><p class="small">Las probabilidades son números entre 0 y 1. Se <b>suman</b>: dos caminos hacia el mismo resultado siempre lo hacen <i>más</i> probable.</p></div>
<div class="card"><h3>〰️ Amplitud cuántica</h3><p class="small">Las amplitudes pueden ser negativas o complejas. Dos caminos pueden <b>cancelarse</b> y hacer un resultado <i>imposible</i>.</p></div></div>
<h2>El experimento HH</h2>
<p>Aplica Hadamard dos veces a <span class="math">|0⟩</span>:</p>
${eq(`|0⟩ →<sup>H</sup> ${s2}(|0⟩ + |1⟩) →<sup>H</sup> ½(|0⟩+|1⟩) + ½(|0⟩−|1⟩) = |0⟩`)}
<p>Tras el primer H, el qubit es 50/50. Uno pensaría que otro H lo deja 50/50 también. ¡Pero vuelve a <span class="math">|0⟩</span> con 100 %! Los dos caminos que llevan a <span class="math">|1⟩</span> tienen amplitudes <span class="math">+½</span> y <span class="math">−½</span>, y se <b>cancelan</b> (interferencia destructiva). Los caminos a <span class="math">|0⟩</span> se suman (constructiva).</p>
${circ('qreg q[1]; h q[0]; h q[0];', { caption: 'H·H = I: la interferencia devuelve al qubit a |0⟩.' })}
${box('analogy', 'Analogía: ondas en un estanque', 'Dos piedras crean ondas. Donde coinciden dos crestas, el agua sube más (constructiva). Donde una cresta coincide con un valle, el agua queda plana (destructiva). Los algoritmos cuánticos colocan "crestas" en la respuesta correcta y "crestas contra valles" en las incorrectas.')}
<p>Este mismo fenómeno ocurre con la luz en un ${T('interferómetro Mach-Zehnder', 'Mach-Zehnder interferometer')}: dos divisores de haz (que actúan como H) hacen que el fotón salga siempre por el mismo detector.</p>
<p>Ahora inserta una compuerta Z (que cambia el signo de <span class="math">|1⟩</span>) entre los dos H y el resultado se invierte: HZH = X.</p>
${circ('qreg q[1]; h q[0]; z q[0]; h q[0];', { caption: 'Un cambio de fase invisible a la medición cambia por completo el resultado final.' })}`,
        check: { q: '¿Por qué H·H|0⟩ da |0⟩ con probabilidad 1?', o: ['Porque H no hace nada.', 'Porque las amplitudes hacia |1⟩ se cancelan (interferencia destructiva).', 'Porque la medición lo corrige.', 'Por ruido del hardware.'], a: 1, e: 'Los dos caminos hacia |1⟩ tienen amplitudes +½ y −½, que suman 0.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 2, icon: '⚛️', level: 1,
    title: 'El qubit', en: 'The qubit',
    desc: 'Superposición, medición, la esfera de Bloch, fase global vs relativa y bases de medición.',
    goals: ['Escribir el estado de un qubit y calcular probabilidades.', 'Ubicar cualquier estado en la esfera de Bloch.', 'Medir en las bases Z, X e Y.'],
    lessons: [
      {
        id: '2-1', title: 'Anatomía de un qubit', en: 'Anatomy of a qubit', minutes: 9, tags: 'qubit estado amplitudes',
        html: () => `
${eq('|ψ⟩ = α|0⟩ + β|1⟩, &nbsp;&nbsp; con &nbsp; |α|² + |β|² = 1')}
<ul><li><b>α</b> y <b>β</b> son amplitudes complejas.</li><li><b>|α|²</b> = probabilidad de medir 0. <b>|β|²</b> = probabilidad de medir 1.</li></ul>
<h2>¿Qué es un qubit físicamente?</h2>
<p>Cualquier sistema con dos niveles bien definidos:</p>
<table><tr><th>Tecnología</th><th>|0⟩</th><th>|1⟩</th><th>Quién lo usa</th></tr>
<tr><td>Circuito superconductor (transmon)</td><td>Estado de mínima energía</td><td>Primer estado excitado</td><td>IBM, Google, Rigetti</td></tr>
<tr><td>Ion atrapado</td><td>Nivel hiperfino bajo</td><td>Nivel hiperfino alto</td><td>Quantinuum, IonQ</td></tr>
<tr><td>Átomo neutro</td><td>Estado fundamental</td><td>Estado de Rydberg / hiperfino</td><td>QuEra, Pasqal, Atom Computing</td></tr>
<tr><td>Fotón</td><td>Polarización horizontal</td><td>Polarización vertical</td><td>Xanadu, PsiQuantum</td></tr>
<tr><td>Espín de electrón</td><td>Espín ↑</td><td>Espín ↓</td><td>Intel (silicio)</td></tr></table>
${box('info', '¿Cuánta información guarda un qubit?', 'Para describir α y β necesitas infinitos decimales… pero al medir solo obtienes <b>1 bit</b>. El <i>teorema de Holevo</i> dice que n qubits no pueden transmitir más de n bits clásicos (salvo con entrelazamiento previo, como en la codificación superdensa).')}
${code(`from qiskit.quantum_info import Statevector
import numpy as np

psi = Statevector([np.sqrt(0.8), np.sqrt(0.2)])   # α=√0.8, β=√0.2
print(psi.probabilities())      # [0.8 0.2]
print(psi.is_valid())           # True (normalizado)`)}`,
        check: { q: 'Un qubit está en |ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩. ¿Probabilidad de medir 1?', o: ['1/2', '1/4', '3/4', '√3/2'], a: 1, e: '|β|² = (1/2)² = 1/4 = 25 %.' },
      },
      {
        id: '2-2', title: 'Superposición', en: 'Superposition', minutes: 8, tags: 'superposición hadamard',
        html: () => `
<p>Un qubit en ${T('superposición', 'superposition')} no está "en 0 y en 1 a la vez" como dos monedas superpuestas, ni "en uno de los dos, pero no sabemos cuál". Está en un estado nuevo, con amplitudes para ambos resultados, que puede interferir.</p>
${box('analogy', 'Analogía: una moneda girando', 'Mientras gira no es cara ni cruz: es un movimiento. Al detenerla (medir) cae en una de las dos. La analogía falla en algo importante: una moneda girando no tiene <i>fase</i> que pueda cancelarse; un qubit sí.')}
<h2>¿Cómo se crea?</h2>
<p>Con la compuerta Hadamard (H):</p>
${eq(`H|0⟩ = ${s2}(|0⟩ + |1⟩) = |+⟩ &nbsp;&nbsp;&nbsp; H|1⟩ = ${s2}(|0⟩ − |1⟩) = |−⟩`)}
<p><span class="math">|+⟩</span> y <span class="math">|−⟩</span> dan las <b>mismas</b> probabilidades (50/50) pero son estados <b>distintos</b>: difieren en la fase de <span class="math">|1⟩</span>. Se distinguen perfectamente aplicando H de nuevo.</p>
<h2>Superposición de muchos qubits</h2>
<p>Aplicar H a cada uno de n qubits crea una superposición uniforme de los 2ⁿ números:</p>
${eq('H<sup>⊗n</sup>|0…0⟩ = (1/√2ⁿ) Σₓ |x⟩')}
${circ('qreg q[3]; h q;', { caption: '3 Hadamards → los 8 números de 000 a 111 con igual probabilidad (12.5 %). Es el punto de partida de casi todos los algoritmos.' })}`,
        check: { q: '¿Qué diferencia a |+⟩ de |−⟩?', o: ['Las probabilidades de medir 0 y 1.', 'La fase relativa de |1⟩ (signo + o −).', 'Nada, son el mismo estado.', 'El número de qubits.'], a: 1, e: 'Ambos dan 50/50 en la base Z, pero tienen fase relativa 0 y π respectivamente.' },
      },
      {
        id: '2-3', title: 'Medición y regla de Born', en: 'Measurement & Born rule', minutes: 10, tags: 'medición colapso shots born',
        html: () => `
<p>${T('Medir', 'measure')} es la única forma de sacar información de un qubit… y lo cambia irreversiblemente.</p>
<h2>Regla de Born</h2>
${eq('P(x) = |⟨x|ψ⟩|²')}
<p>Tras medir y obtener <i>x</i>, el estado ${T('colapsa', 'collapses')} a <span class="math">|x⟩</span>. Si mides otra vez, obtienes lo mismo.</p>
<h2>Shots: la estadística de los programas cuánticos</h2>
<p>Como cada medición es aleatoria, los programas cuánticos se ejecutan muchas veces (${T('shots', 'shots')}) y se construye un histograma.</p>
${code(`from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

qc = QuantumCircuit(1, 1)
qc.h(0)
qc.measure(0, 0)

counts = AerSimulator().run(qc, shots=1000).result().get_counts()
print(counts)    # {'0': 508, '1': 492}  (varía en cada ejecución)`)}
${box('tip', 'Pruébalo', 'Abre el compositor, pon una H y pulsa "Simular shots" varias veces. Verás que los números cambian pero siempre rondan el 50 %. El error estadístico típico es ~1/√shots.')}
<h2>Medición parcial</h2>
<p>Si mides solo un qubit de un sistema de varios, el resto colapsa de forma consistente con el resultado. Esto es crucial en la teleportación y en la corrección de errores.</p>
${box('warn', 'No hay "mirar sin tocar"', 'No existe forma de leer α y β de un único qubit. Reconstruir un estado desconocido requiere muchas copias y mediciones en varias bases (<i>tomografía cuántica</i>).')}`,
        check: { q: 'Mides |+⟩ y obtienes 1. ¿Qué obtendrás si lo mides de nuevo inmediatamente?', o: ['0 o 1 con 50 %', 'Siempre 1', 'Siempre 0', 'Un error'], a: 1, e: 'Tras la medición el estado colapsó a |1⟩; medir de nuevo da 1 con certeza.' },
      },
      {
        id: '2-4', title: 'La esfera de Bloch', en: 'The Bloch sphere', minutes: 14, tags: 'bloch theta phi esfera',
        html: () => `
<p>Todo estado puro de un qubit se puede escribir (ignorando la fase global) como:</p>
${eq('|ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}·sen(θ/2)|1⟩')}
<p>Dos ángulos ⇒ un punto en una esfera: la ${T('esfera de Bloch', 'Bloch sphere')}, por <b>Felix Bloch</b> (Nobel 1952).</p>
<ul><li><b>θ</b> (0 a π) — latitud: 0 = polo norte <span class="math">|0⟩</span>, π = polo sur <span class="math">|1⟩</span>.</li>
<li><b>φ</b> (0 a 2π) — longitud: la fase relativa.</li></ul>
<div class="grid g2" style="align-items:center">
<div style="text-align:center"><canvas id="lessonBloch" width="300" height="300"></canvas><div class="small muted">Arrastra para girar la vista</div></div>
<div class="card"><label>θ = <b id="thv">0</b></label><input type="range" id="th" min="0" max="3.1416" step="0.01" value="0">
<label>φ = <b id="phv">0</b></label><input type="range" id="ph" min="0" max="6.2832" step="0.01" value="0">
<div class="ket-out" id="bket" style="margin-top:10px"></div><div class="small muted" id="bprob" style="margin-top:6px"></div>
<div class="row" style="margin-top:10px">${[['|0⟩', 0, 0], ['|1⟩', Math.PI, 0], ['|+⟩', Math.PI / 2, 0], ['|−⟩', Math.PI / 2, Math.PI], ['|+i⟩', Math.PI / 2, Math.PI / 2], ['|−i⟩', Math.PI / 2, 3 * Math.PI / 2]].map(([l, t, p]) => `<button class="btn btn-sm" data-t="${t}" data-p="${p}">${l}</button>`).join('')}</div></div></div>
<h2>Las compuertas son rotaciones</h2>
<p>Cada compuerta de un qubit gira la flecha: X gira 180° sobre el eje X, Z 180° sobre Z, H 180° sobre el eje diagonal entre X y Z. Practica en el <a href="#/lab/bloch">laboratorio de la esfera de Bloch</a>.</p>
${box('info', 'Coordenadas cartesianas', 'x = sen θ cos φ, y = sen θ sen φ, z = cos θ. La probabilidad de medir 0 es (1 + z)/2.')}
${box('warn', 'Ojo con los ángulos', 'Estados ortogonales (como |0⟩ y |1⟩) quedan en polos <b>opuestos</b> de la esfera, separados 180°, aunque como vectores formen 90°. Por eso aparece θ/2 en la fórmula.')}`,
        init: (el) => {
          const b = UI.bloch(el.querySelector('#lessonBloch'));
          const th = el.querySelector('#th'), ph = el.querySelector('#ph');
          const upd = () => {
            const t = +th.value, p = +ph.value;
            el.querySelector('#thv').textContent = (t / Math.PI).toFixed(2) + 'π';
            el.querySelector('#phv').textContent = (p / Math.PI).toFixed(2) + 'π';
            b.set({ x: Math.sin(t) * Math.cos(p), y: Math.sin(t) * Math.sin(p), z: Math.cos(t) });
            const s = new Q.Simulator(1).setAmplitudes([[Math.cos(t / 2), 0], [Math.cos(p) * Math.sin(t / 2), Math.sin(p) * Math.sin(t / 2)]]);
            el.querySelector('#bket').textContent = '|ψ⟩ = ' + s.ket(3);
            el.querySelector('#bprob').textContent = `P(0) = ${(Math.cos(t / 2) ** 2 * 100).toFixed(1)}% · P(1) = ${(Math.sin(t / 2) ** 2 * 100).toFixed(1)}%`;
          };
          th.oninput = ph.oninput = upd;
          el.querySelectorAll('[data-t]').forEach((x) => (x.onclick = () => { th.value = x.dataset.t; ph.value = x.dataset.p; upd(); }));
          upd();
        },
        check: { q: '¿Dónde está |−⟩ en la esfera de Bloch?', o: ['Polo norte', 'Polo sur', 'Ecuador, sobre el eje −X', 'Ecuador, sobre el eje +Y'], a: 2, e: '|−⟩ tiene θ = π/2 y φ = π: está en el ecuador apuntando a −X.' },
      },
      {
        id: '2-5', title: 'Fase global vs. fase relativa', en: 'Global vs relative phase', minutes: 9, tags: 'fase global relativa',
        html: () => `
<h2>Fase global: invisible</h2>
<p>Los estados <span class="math">|ψ⟩</span> y <span class="math">e^{iγ}|ψ⟩</span> son físicamente <b>idénticos</b>: ninguna medición los distingue, porque <span class="math">|e^{iγ}|² = 1</span>. Por ejemplo, <span class="math">|1⟩</span> y <span class="math">−|1⟩</span> son el mismo estado.</p>
<h2>Fase relativa: decisiva</h2>
<p>La fase <i>entre</i> los componentes sí importa:</p>
${eq(`${s2}(|0⟩ + |1⟩) &nbsp; ≠ &nbsp; ${s2}(|0⟩ − |1⟩) &nbsp; ≠ &nbsp; ${s2}(|0⟩ + i|1⟩)`)}
<p>Los tres dan 50/50 al medir en Z, pero son puntos distintos del ecuador de Bloch y se comportan distinto ante otras compuertas.</p>
${box('key', 'Por qué esto es la clave de los algoritmos', 'Casi todos los algoritmos cuánticos esconden la respuesta en <b>fases relativas</b> (oráculos de fase, QFT, estimación de fase) y al final usan compuertas como H para convertir esas fases en diferencias de probabilidad medibles.')}
${circ('qreg q[1]; h q[0]; s q[0];', { caption: 'S añade fase i a |1⟩: el estado pasa de |+⟩ a |+i⟩. Las probabilidades no cambian.' })}
${box('code', 'En la práctica', 'Cuando compares vectores de estado en tus pruebas (por ejemplo, en los retos de este sitio), compara <b>hasta una fase global</b>: usa la fidelidad |⟨a|b⟩|² en lugar de comparar componente a componente.')}`,
        check: { q: '¿Cuál de estos pares representa el MISMO estado físico?', o: ['|0⟩ y |1⟩', '|+⟩ y |−⟩', '|+⟩ y −|+⟩', '|+⟩ y |+i⟩'], a: 2, e: '−|+⟩ = e^{iπ}|+⟩ difiere solo en fase global, que es inobservable.' },
      },
      {
        id: '2-6', title: 'Bases de medición: Z, X e Y', en: 'Measurement bases', minutes: 10, tags: 'base x base y medir',
        html: () => `
<p>El hardware casi siempre mide en la base ${T('computacional', 'computational')} o base Z: <span class="math">{|0⟩, |1⟩}</span>. ¿Y si quieres saber si un qubit está en <span class="math">|+⟩</span> o <span class="math">|−⟩</span>?</p>
<h2>Truco: rota antes de medir</h2>
<table><tr><th>Base</th><th>Estados</th><th>Qué aplicar antes de medir</th></tr>
<tr><td>Z</td><td>|0⟩, |1⟩</td><td>Nada</td></tr>
<tr><td>X</td><td>|+⟩, |−⟩</td><td>H</td></tr>
<tr><td>Y</td><td>|+i⟩, |−i⟩</td><td>S† y luego H</td></tr></table>
${circ('qreg q[1]; creg c[1]; h q[0]; z q[0]; h q[0]; measure q[0] -> c[0];', { caption: 'Preparamos |−⟩ (H, Z) y medimos en base X (H + medida): sale 1 siempre, que significa "|−⟩".' })}
${box('analogy', 'Analogía de las gafas polarizadas', 'Medir en una base es como mirar con unas gafas polarizadas orientadas de cierta forma. Si giras las gafas (aplicas una compuerta), ves otra propiedad del mismo fotón.')}
<h2>Principio de incertidumbre en acción</h2>
<p>Si un qubit tiene valor definido en Z (por ejemplo <span class="math">|0⟩</span>), medirlo en X da 50/50 totalmente aleatorio. No puede tener valor definido en ambas bases a la vez. ¡Esta es la base de la seguridad del protocolo BB84 de criptografía cuántica!</p>`,
        check: { q: 'Quieres distinguir |+⟩ de |−⟩ con certeza. ¿Qué haces?', o: ['Medir directamente', 'Aplicar H y medir', 'Aplicar X y medir', 'Es imposible'], a: 1, e: 'H transforma |+⟩→|0⟩ y |−⟩→|1⟩, que se distinguen midiendo en Z.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 3, icon: '🎛️', level: 1,
    title: 'Compuertas de un qubit', en: 'Single-qubit gates',
    desc: 'Pauli X, Y, Z; Hadamard; fases S y T; rotaciones RX, RY, RZ; la compuerta universal U e identidades útiles.',
    goals: ['Conocer las matrices de las compuertas principales.', 'Predecir su efecto en la esfera de Bloch.', 'Usar identidades para simplificar circuitos.'],
    lessons: [
      {
        id: '3-1', title: '¿Qué es una compuerta cuántica?', en: 'What is a quantum gate?', minutes: 8, tags: 'compuerta unitaria lógica',
        html: () => `
<p>En electrónica clásica, una compuerta lógica (AND, OR, NOT) toma bits y produce bits. Una ${T('compuerta cuántica', 'quantum gate')} toma un estado cuántico y produce otro, aplicando una matriz unitaria.</p>
<div class="grid g2">
<div class="card"><h3>Clásica</h3><ul class="small"><li>AND, OR: 2 entradas → 1 salida (pierde información, irreversible)</li><li>Operan sobre 0/1</li><li>Se implementan con transistores</li></ul></div>
<div class="card"><h3>Cuántica</h3><ul class="small"><li>Mismo número de entradas y salidas (reversible)</li><li>Operan sobre amplitudes complejas</li><li>Se implementan con pulsos de microondas, láseres…</li></ul></div></div>
<h2>Cómo leer un diagrama de circuito</h2>
<ul><li>Cada línea horizontal es un qubit (q0 arriba).</li><li>El tiempo avanza de izquierda a derecha.</li><li>Las cajas son compuertas; los puntos negros son controles; el símbolo ⊕ es un NOT controlado.</li><li>El medidor (🕐) convierte el qubit en un bit clásico.</li></ul>
${circ('qreg q[2]; creg c[2]; h q[0]; x q[1]; cx q[0],q[1]; measure q -> c;', { caption: 'Un circuito típico: preparación, compuertas y medición.' })}
${box('info', 'Colores de este sitio', 'Verde = Pauli (X, Y, Z) · Rosa = Hadamard · Cian = fase (S, T, P) · Naranja = rotaciones · Gris = medición. Los mismos colores que usa el compositor.')}
<h2>Físicamente</h2>
<p>En un procesador superconductor, aplicar X es enviar un pulso de microondas de ~20–50 nanosegundos a la frecuencia exacta del qubit. En iones atrapados, se usan pulsos láser. El "software" que traduce compuertas en pulsos se llama <i>control a nivel de pulso</i>.</p>`,
        check: { q: '¿Por qué una compuerta AND clásica no puede ser una compuerta cuántica tal cual?', o: ['Porque es muy lenta.', 'Porque no es reversible: de la salida no se puede recuperar la entrada.', 'Porque usa transistores.', 'Sí puede serlo.'], a: 1, e: 'AND tiene 2 entradas y 1 salida; si sale 0 no sabes si la entrada fue 00, 01 o 10. Las compuertas cuánticas deben ser unitarias (reversibles).' },
      },
      {
        id: '3-2', title: 'Las compuertas de Pauli: X, Y, Z', en: 'Pauli gates', minutes: 11, tags: 'pauli x y z not bit flip phase flip',
        html: () => `
<p>Llevan el nombre de <b>Wolfgang Pauli</b>. Son giros de 180° alrededor de los ejes X, Y, Z de la esfera de Bloch.</p>
<div class="grid g3">
<div class="card"><h3>X — "bit flip"</h3>${eq(`X = ${mat([['0', '1'], ['1', '0']])}`)}<p class="small">|0⟩ ↔ |1⟩. Es el NOT cuántico.</p></div>
<div class="card"><h3>Z — "phase flip"</h3>${eq(`Z = ${mat([['1', '0'], ['0', '−1']])}`)}<p class="small">|0⟩ → |0⟩, |1⟩ → −|1⟩. Intercambia |+⟩ ↔ |−⟩.</p></div>
<div class="card"><h3>Y — ambos</h3>${eq(`Y = ${mat([['0', '−i'], ['i', '0']])}`)}<p class="small">|0⟩ → i|1⟩, |1⟩ → −i|0⟩. Y = iXZ.</p></div></div>
<h2>Propiedades</h2>
<ul><li>Son su propia inversa: <span class="math">XX = YY = ZZ = I</span>.</li><li>Anticonmutan: <span class="math">XZ = −ZX</span>.</li><li>Junto con I forman una base para describir <b>errores</b> cuánticos: todo error de un qubit se puede escribir como combinación de I, X, Y, Z. ¡Por eso la corrección de errores se centra en ellas!</li></ul>
${circ('qreg q[1]; x q[0];', { caption: 'X|0⟩ = |1⟩' })}
${circ('qreg q[1]; h q[0]; z q[0];', { caption: 'Z convierte |+⟩ en |−⟩: el cambio solo se ve en la fase.' })}
${code(`from qiskit import QuantumCircuit
from qiskit.quantum_info import Operator

qc = QuantumCircuit(1)
qc.x(0); qc.y(0); qc.z(0)
print(Operator(qc).data.round(3))   # XYZ aplicado en orden -> matriz total`)}`,
        check: { q: '¿Qué hace Z sobre |+⟩?', o: ['Lo deja igual', 'Lo convierte en |−⟩', 'Lo convierte en |1⟩', 'Lo convierte en |0⟩'], a: 1, e: 'Z cambia el signo de la componente |1⟩: (|0⟩+|1⟩)/√2 → (|0⟩−|1⟩)/√2 = |−⟩.' },
      },
      {
        id: '3-3', title: 'Hadamard: la fábrica de superposiciones', en: 'Hadamard gate', minutes: 10, tags: 'hadamard superposición cambio de base',
        html: () => `
${eq(`H = ${s2} ${mat([['1', '1'], ['1', '−1']])}`)}
<p>Nombrada por el matemático <b>Jacques Hadamard</b>. Es probablemente la compuerta más usada.</p>
<table><tr><th>Entrada</th><th>Salida</th></tr><tr><td>|0⟩</td><td>|+⟩</td></tr><tr><td>|1⟩</td><td>|−⟩</td></tr><tr><td>|+⟩</td><td>|0⟩</td></tr><tr><td>|−⟩</td><td>|1⟩</td></tr></table>
<h2>Tres formas de verla</h2>
<ol><li><b>Generador de superposición</b>: de un estado definido produce 50/50.</li><li><b>Cambio de base</b>: traduce entre la base Z y la base X. Por eso <span class="math">HZH = X</span> y <span class="math">HXH = Z</span>.</li>
<li><b>Rotación</b>: giro de 180° alrededor del eje (X+Z)/√2.</li></ol>
${box('key', 'Patrón "sándwich de Hadamard"', 'Muchos algoritmos tienen la forma H → (algo que marca fases) → H. El primer H "abre" la superposición, el oráculo marca con fases, y el segundo H convierte esas fases en resultados medibles. Lo verás en Deutsch-Jozsa, Bernstein-Vazirani y Grover.')}
${box('info', 'Transformada de Walsh-Hadamard', 'H aplicada a n qubits a la vez (H⊗ⁿ) es la transformada de Walsh-Hadamard, una versión "binaria" de la transformada de Fourier. Tiene su propia historia en procesamiento de señales.')}`,
        check: { q: '¿A qué es igual H·X·H?', o: ['X', 'Z', 'Y', 'I'], a: 1, e: 'H cambia de base X a Z: HXH = Z (y HZH = X).' },
      },
      {
        id: '3-4', title: 'Compuertas de fase: S, T y P(λ)', en: 'Phase gates', minutes: 10, tags: 's t fase p',
        html: () => `
<p>Las compuertas de fase dejan <span class="math">|0⟩</span> intacto y multiplican <span class="math">|1⟩</span> por <span class="math">e^{iλ}</span>. Son giros alrededor del eje Z.</p>
${eq(`P(λ) = ${mat([['1', '0'], ['0', 'e<sup>iλ</sup>']])}`)}
<table><tr><th>Compuerta</th><th>λ</th><th>Fase sobre |1⟩</th><th>Relación</th></tr>
<tr><td>Z</td><td>π</td><td>−1</td><td>Z = S²</td></tr><tr><td>S</td><td>π/2</td><td>i</td><td>S = T² = √Z</td></tr>
<tr><td>T</td><td>π/4</td><td>e^{iπ/4}</td><td>T = √S</td></tr><tr><td>S†, T†</td><td>−π/2, −π/4</td><td>−i, e^{−iπ/4}</td><td>inversas</td></tr></table>
${box('key', 'La compuerta T es especial', 'Con {H, S, CNOT} solo puedes crear circuitos "Clifford", que una computadora clásica simula eficientemente (teorema de Gottesman-Knill). Añadir T da un conjunto <b>universal</b>. En computación tolerante a fallos, las T son las más caras, y el número de T ("T-count") es una métrica clave de costo.')}
${circ('qreg q[1]; h q[0]; t q[0]; t q[0];', { caption: 'T·T = S: el estado gira 90° en el ecuador de Bloch (de |+⟩ a |+i⟩).' })}`,
        check: { q: '¿Cuántas compuertas T equivalen a una Z?', o: ['2', '4', '8', '1'], a: 1, e: 'T = fase π/4; Z = fase π. π / (π/4) = 4.' },
      },
      {
        id: '3-5', title: 'Rotaciones RX, RY, RZ y la compuerta U', en: 'Rotation gates', minutes: 12, tags: 'rotación rx ry rz u universal',
        html: () => `
<p>Las rotaciones permiten girar <b>cualquier</b> ángulo θ (no solo 90° o 180°):</p>
${eq(`R<sub>X</sub>(θ) = ${mat([['cos(θ/2)', '−i·sen(θ/2)'], ['−i·sen(θ/2)', 'cos(θ/2)']])}`)}
${eq(`R<sub>Y</sub>(θ) = ${mat([['cos(θ/2)', '−sen(θ/2)'], ['sen(θ/2)', 'cos(θ/2)']])} &nbsp;&nbsp; R<sub>Z</sub>(θ) = ${mat([['e<sup>−iθ/2</sup>', '0'], ['0', 'e<sup>iθ/2</sup>']])}`)}
<ul><li><span class="math">R<sub>X</sub>(π) = −iX</span>, es decir, X salvo fase global.</li><li><span class="math">R<sub>Z</sub>(λ) = P(λ)</span> salvo fase global.</li><li>RY con amplitudes reales es ideal para preparar probabilidades concretas: <span class="math">R<sub>Y</sub>(θ)|0⟩</span> da P(1) = sen²(θ/2).</li></ul>
${circ('qreg q[1]; ry(2*pi/3) q[0];', { caption: 'RY(2π/3)|0⟩: P(1) = sen²(π/3) = 75 %.' })}
<h2>La compuerta universal de 1 qubit</h2>
${eq('U(θ, φ, λ) = R<sub>Z</sub>(φ)·R<sub>Y</sub>(θ)·R<sub>Z</sub>(λ) &nbsp; (salvo fase global)')}
<p>Cualquier compuerta de un qubit se puede escribir así (descomposición de Euler). Las computadoras de IBM, por ejemplo, implementan todo con sus compuertas nativas <code>rz</code>, <code>sx</code> y <code>x</code>.</p>
${box('code', 'Parámetros = el corazón del ML cuántico', 'En los algoritmos variacionales (VQE, QAOA, QML) los ángulos θ de las rotaciones son parámetros que un optimizador clásico ajusta, como los pesos de una red neuronal.')}
${code(`from qiskit import QuantumCircuit
from qiskit.circuit import Parameter

theta = Parameter('θ')
qc = QuantumCircuit(1)
qc.ry(theta, 0)
qc_bound = qc.assign_parameters({theta: 3.1416 / 2})
print(qc_bound)`)}`,
        check: { q: '¿Qué probabilidad de medir 1 da RY(π/2)|0⟩?', o: ['25 %', '50 %', '75 %', '100 %'], a: 1, e: 'P(1) = sen²(θ/2) = sen²(π/4) = 1/2.' },
      },
      {
        id: '3-6', title: 'Álgebra de compuertas e identidades', en: 'Gate identities', minutes: 10, tags: 'identidades simplificar universal clifford',
        html: () => `
<p>Como programador/a, conocer identidades te permite <b>optimizar</b> circuitos (menos compuertas = menos errores).</p>
<table><tr><th>Identidad</th><th>Uso</th></tr>
<tr><td>XX = YY = ZZ = HH = I</td><td>Eliminar pares redundantes</td></tr>
<tr><td>HXH = Z, &nbsp; HZH = X</td><td>Cambiar entre bases</td></tr>
<tr><td>HYH = −Y</td><td>Y cambia de signo</td></tr>
<tr><td>S² = Z, &nbsp; T² = S</td><td>Fusionar fases</td></tr>
<tr><td>R<sub>Z</sub>(a)·R<sub>Z</sub>(b) = R<sub>Z</sub>(a+b)</td><td>Fusionar rotaciones del mismo eje</td></tr>
<tr><td>XZ = −ZX</td><td>Reordenar Paulis (cambia el signo global)</td></tr>
<tr><td>SXS† = Y</td><td>Construir Y</td></tr></table>
<h2>Conjuntos universales</h2>
<p>Un conjunto de compuertas es ${T('universal', 'universal')} si puede aproximar cualquier unitaria con la precisión que quieras. Ejemplos:</p>
<ul><li>{H, T, CNOT} — el clásico de los libros.</li><li>{RZ, SX, X, CNOT/ECR/CZ} — nativo en IBM.</li><li>{rotaciones arbitrarias + CZ} — habitual en átomos neutros.</li></ul>
${box('info', 'Teorema de Solovay–Kitaev', 'Garantiza que cualquier compuerta de un qubit se puede aproximar con error ε usando solo O(log<sup>c</sup>(1/ε)) compuertas de un conjunto universal finito. En la práctica, compiladores como el transpilador de Qiskit hacen esto automáticamente.')}
<p><b>Ejercicio:</b> verifica en el compositor que este circuito equivale a no hacer nada:</p>
${circ('qreg q[1]; h q[0]; s q[0]; s q[0]; h q[0]; x q[0];', { caption: 'H·S·S·H = HZH = X, y X·X = I. Resultado: |0⟩.' })}`,
        check: { q: '¿A qué equivale RZ(π/4)·RZ(π/4)?', o: ['RZ(π/16)', 'RZ(π/2)', 'RX(π/2)', 'I'], a: 1, e: 'Las rotaciones sobre el mismo eje se suman: π/4 + π/4 = π/2.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 4, icon: '🔗', level: 2,
    title: 'Múltiples qubits y entrelazamiento', en: 'Multi-qubit systems & entanglement',
    desc: 'Cómo se "hablan" las compuertas: producto tensorial, CNOT, estados de Bell, CZ, SWAP, Toffoli, phase kickback y no-clonación.',
    goals: ['Escribir estados de varios qubits y entender el orden de bits.', 'Usar compuertas controladas y crear entrelazamiento.', 'Explicar el phase kickback y el teorema de no-clonación.'],
    lessons: [
      {
        id: '4-1', title: 'Varios qubits y el producto tensorial', en: 'Tensor product', minutes: 12, tags: 'tensorial orden bits little endian',
        html: () => `
<p>Dos qubits tienen 4 estados base: <span class="math">|00⟩, |01⟩, |10⟩, |11⟩</span>. El estado general es:</p>
${eq('|ψ⟩ = a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩, &nbsp; |a|²+|b|²+|c|²+|d|² = 1')}
<h2>Producto tensorial (⊗)</h2>
<p>Si cada qubit está en su propio estado, el estado conjunto es el ${T('producto tensorial', 'tensor product')}:</p>
${eq(`${mat([['α₀'], ['β₀']])} ⊗ ${mat([['α₁'], ['β₁']])} = ${mat([['α₀α₁'], ['α₀β₁'], ['β₀α₁'], ['β₀β₁']])}`)}
<p>Las compuertas también se combinan: aplicar H al primer qubit y nada al segundo es la matriz <span class="math">H ⊗ I</span> (4×4).</p>
${box('warn', '⚠️ El orden de los bits (¡fuente nº 1 de bugs!)', 'Los libros de texto escriben |q0 q1⟩ (q0 a la izquierda). <b>Qiskit y este sitio</b> usan <i>little-endian</i>: |q1 q0⟩, con q0 a la <b>derecha</b>, como en los números binarios. Así, en Qiskit, X en q0 de 2 qubits da <code>|01⟩</code>, y el resultado de medir se lee <code>"c1c0"</code>. Cirq y muchos libros usan el orden contrario.')}
${circ('qreg q[2]; x q[0];', { caption: 'X en q0 → |01⟩ (q1=0, q0=1). Índice binario 01 = 1.' })}
${code(`from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

qc = QuantumCircuit(2)
qc.x(0)
print(Statevector(qc).probabilities_dict())   # {'01': 1.0}  <- q0 a la derecha`)}
<h2>Estados separables</h2>
<p>Si el estado se puede escribir como producto tensorial de estados individuales, es ${T('separable', 'separable / product state')}. Ejemplo: <span class="math">|+⟩⊗|0⟩</span>. Si <b>no</b> se puede, está entrelazado (próximas lecciones).</p>`,
        check: { q: 'En la convención de Qiskit, ¿qué ket resulta de aplicar X solo a q1 en un sistema de 3 qubits?', o: ['|100⟩', '|010⟩', '|001⟩', '|110⟩'], a: 1, e: 'El orden es |q2 q1 q0⟩, así que q1=1 da |010⟩.' },
      },
      {
        id: '4-2', title: 'CNOT: cómo se hablan los qubits', en: 'Controlled-NOT', minutes: 13, tags: 'cnot control objetivo cx',
        html: () => `
<p>La ${T('CNOT', 'controlled-NOT, CX')} es la compuerta de dos qubits más importante. Tiene un qubit de <b>control</b> (●) y uno <b>objetivo</b> (⊕):</p>
<div class="callout key"><b>Regla</b>Si el control es |1⟩, aplica X al objetivo. Si es |0⟩, no hace nada.</div>
<div class="grid g2"><div><table><tr><th>Control</th><th>Objetivo</th><th>→ Control</th><th>→ Objetivo</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td><b>1</b></td></tr><tr><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr></table>
<p class="small muted">Clásicamente: objetivo ← objetivo XOR control.</p></div>
<div>${eq(`CNOT = ${mat([['1', '0', '0', '0'], ['0', '1', '0', '0'], ['0', '0', '0', '1'], ['0', '0', '1', '0']])}`)}<p class="small muted">(en orden de libro |control, objetivo⟩)</p></div></div>
<h2>¿Y si el control está en superposición?</h2>
<p>Aquí está la magia. La CNOT actúa sobre <b>cada componente</b> de la superposición por separado (linealidad):</p>
${eq(`CNOT · ${s2}(|0⟩+|1⟩)<sub>c</sub>|0⟩<sub>t</sub> = ${s2}(|00⟩ + |11⟩)`)}
<p>El resultado ya no se puede escribir como "estado del control" ⊗ "estado del objetivo": ¡los qubits están <b>entrelazados</b>!</p>
${circ('qreg q[2]; h q[0]; cx q[0],q[1];', { caption: 'H + CNOT = estado de Bell. Solo salen 00 o 11, nunca 01 ni 10.' })}
${box('analogy', '¿Cómo se "comunican" las compuertas?', 'Las compuertas de un qubit son como instrucciones locales. Las compuertas de dos qubits (CNOT, CZ…) son los "cables" que conectan la información: crean correlaciones (entrelazamiento) y permiten que la fase de un qubit afecte a otro. Sin ellas, n qubits serían n computadoras independientes de 1 qubit, fáciles de simular.')}
${box('info', 'En el hardware', 'Las compuertas de dos qubits son 10× más lentas y ruidosas que las de uno. Cada chip tiene un <i>mapa de acoplamiento</i> (coupling map) que indica qué pares de qubits pueden interactuar directamente.')}`,
        check: { q: 'Aplicas CNOT (control q0, objetivo q1) al estado |q1 q0⟩ = |01⟩. ¿Resultado?', o: ['|01⟩', '|11⟩', '|10⟩', '|00⟩'], a: 1, e: 'q0 = 1 (control activo) → q1 se invierte de 0 a 1: |11⟩.' },
      },
      {
        id: '4-3', title: 'Entrelazamiento y estados de Bell', en: 'Entanglement & Bell states', minutes: 13, tags: 'entrelazamiento bell epr',
        html: () => `
<p>${T('Entrelazamiento', 'entanglement')}: correlaciones entre qubits más fuertes que cualquier correlación clásica posible. Einstein lo llamó "acción fantasmal a distancia".</p>
<h2>Los cuatro estados de Bell</h2>
<table><tr><th>Estado</th><th>Fórmula</th><th>Circuito (desde |00⟩)</th></tr>
<tr><td>|Φ⁺⟩</td><td>(|00⟩ + |11⟩)/√2</td><td>H q0 · CX q0→q1</td></tr>
<tr><td>|Φ⁻⟩</td><td>(|00⟩ − |11⟩)/√2</td><td>X q0 · H q0 · CX</td></tr>
<tr><td>|Ψ⁺⟩</td><td>(|01⟩ + |10⟩)/√2</td><td>X q1 · H q0 · CX</td></tr>
<tr><td>|Ψ⁻⟩</td><td>(|01⟩ − |10⟩)/√2</td><td>X q0 · X q1 · H q0 · CX</td></tr></table>
${circ('qreg q[2]; x q[0]; x q[1]; h q[0]; cx q[0],q[1];', { caption: 'El "singlete" |Ψ⁻⟩: los dos qubits siempre dan resultados opuestos, en cualquier base.' })}
<h2>¿Qué tiene de raro?</h2>
<ul><li>Cada qubit por separado es <b>totalmente aleatorio</b> (50/50). En la esfera de Bloch, su vector tiene longitud 0: ¡está en el centro! (míralo en el compositor).</li>
<li>Pero los resultados están <b>perfectamente correlacionados</b>, aunque los qubits estén a kilómetros.</li>
<li>La correlación se mantiene si mides ambos en la base X, o en cualquier otra base igual: eso no lo puede imitar una "lista de instrucciones" oculta (desigualdad de Bell; ver el <a href="#/lab/chsh">juego CHSH</a>).</li></ul>
${box('warn', 'No permite comunicación más rápida que la luz', 'Alice no puede elegir su resultado (es aleatorio), así que Bob, mirando solo sus qubits, ve ruido puro. Las correlaciones solo aparecen al comparar resultados por un canal clásico (teorema de no-comunicación).')}
${box('key', 'El entrelazamiento es un recurso', 'Se "consume" en teleportación, codificación superdensa, criptografía E91 y corrección de errores. Las empresas miden la calidad de sus chips por cuánto entrelazamiento pueden crear con fidelidad (por ejemplo, estados GHZ grandes).')}`,
        check: { q: 'En el estado (|00⟩ + |11⟩)/√2 mides q0 y obtienes 1. ¿Qué dará q1?', o: ['0 o 1 al 50 %', 'Siempre 1', 'Siempre 0', 'Depende de la distancia'], a: 1, e: 'Solo hay componentes 00 y 11: si q0=1, el estado colapsa a |11⟩.' },
      },
      {
        id: '4-4', title: 'CZ, SWAP, Toffoli y compuertas controladas', en: 'More multi-qubit gates', minutes: 12, tags: 'cz swap toffoli fredkin ccx controlada',
        html: () => `
<div class="grid g2">
<div class="card"><h3>CZ — Z controlada</h3><p class="small">Pone un signo − solo en |11⟩. Es <b>simétrica</b>: no importa cuál sea control y cuál objetivo. Nativa en Google y átomos neutros. CNOT = (I⊗H)·CZ·(I⊗H).</p></div>
<div class="card"><h3>SWAP</h3><p class="small">Intercambia el estado de dos qubits. Equivale a 3 CNOT alternadas. El transpilador inserta SWAPs para mover qubits que no son vecinos en el chip.</p></div>
<div class="card"><h3>Toffoli (CCX)</h3><p class="small">2 controles: invierte el objetivo si ambos son 1. Es un AND reversible: con objetivo en 0, objetivo ← a AND b. Universal para la computación clásica reversible.</p></div>
<div class="card"><h3>Fredkin (CSWAP)</h3><p class="small">Intercambia dos qubits si el control es 1. Se usa en el "SWAP test" para comparar estados.</p></div></div>
${circ('qreg q[2]; x q[0]; cx q[0],q[1]; cx q[1],q[0]; cx q[0],q[1];', { caption: '3 CNOT = SWAP. Empezamos con |01⟩ y terminamos con |10⟩.' })}
${circ('qreg q[3]; x q[0]; x q[1]; ccx q[0],q[1],q[2];', { caption: 'Toffoli: 1 AND 1 = 1 → q2 se activa. Resultado |111⟩.' })}
<h2>Cualquier compuerta puede controlarse</h2>
<p>Si U es una compuerta, "U controlada" aplica U solo si el control es |1⟩. En Qiskit: <code>qc.cp(λ, c, t)</code>, <code>qc.crz(θ, c, t)</code>, <code>qc.mcx([c1,c2,c3], t)</code>, o en general <code>UGate.control(n)</code>.</p>
${code(`from qiskit import QuantumCircuit
from qiskit.circuit.library import HGate

qc = QuantumCircuit(3)
qc.ccx(0, 1, 2)                         # Toffoli
qc.append(HGate().control(2, annotated=False), [0, 1, 2])  # H con 2 controles
qc.mcx([0, 1], 2)                       # X multi-controlada
print(qc.decompose().count_ops())       # cuántas compuertas básicas cuesta`)}
${box('tip', 'En el compositor', 'Para crear compuertas controladas coloca uno o varios puntos de control ● en la misma columna que la compuerta. Todas las compuertas de esa columna quedarán controladas.')}`,
        check: { q: '¿Qué compuerta implementa un AND clásico de forma reversible?', o: ['CNOT', 'SWAP', 'Toffoli', 'Hadamard'], a: 2, e: 'Toffoli con objetivo en |0⟩ escribe a AND b en el objetivo sin borrar a y b.' },
      },
      {
        id: '4-5', title: 'Phase kickback: el truco secreto', en: 'Phase kickback', minutes: 12, tags: 'phase kickback retroceso de fase oráculo',
        html: () => `
<p>Intuitivamente, en una CNOT el control "manda" sobre el objetivo. Pero en cuántica la influencia puede ir <b>al revés</b>.</p>
<h2>El experimento</h2>
<p>Pon el objetivo en <span class="math">|−⟩</span>. Resulta que <span class="math">X|−⟩ = −|−⟩</span>: |−⟩ es un <i>autoestado</i> de X con valor −1. Entonces:</p>
${eq('CNOT(|1⟩|−⟩) = |1⟩ ⊗ X|−⟩ = −|1⟩|−⟩')}
<p>El signo −1 se puede atribuir al <b>control</b>. Si el control está en <span class="math">|+⟩</span>:</p>
${eq(`CNOT · |+⟩|−⟩ = ${s2}(|0⟩ − |1⟩)|−⟩ = |−⟩|−⟩`)}
<p>¡El objetivo no cambió, pero el control pasó de |+⟩ a |−⟩! La fase "rebotó" (${T('kickback', 'phase kickback')}) hacia el control.</p>
${circ('qreg q[2]; h q[0]; x q[1]; h q[1]; cx q[0],q[1]; h q[0];', { caption: 'q0 empieza en |+⟩, q1 en |−⟩. Tras la CNOT, un H final en q0 revela que q0 cambió: medirlo da 1.' })}
${box('key', 'Por qué es fundamental', 'Es el mecanismo que hace funcionar Deutsch-Jozsa, Bernstein-Vazirani, Grover, la estimación de fase y Shor: un "oráculo" que actúa sobre un qubit auxiliar en |−⟩ escribe la respuesta como una <b>fase</b> en los qubits de entrada, sin enredarse con el auxiliar.')}
${box('analogy', 'Analogía', 'Es como empujar a alguien en patines: tú también te mueves hacia atrás. En cuántica, toda interacción tiene "reacción", y bien diseñada se convierte en información útil.')}`,
        check: { q: 'Para que una CNOT haga phase kickback sobre el control, ¿en qué estado debe estar el objetivo?', o: ['|0⟩', '|1⟩', '|+⟩', '|−⟩'], a: 3, e: '|−⟩ es autoestado de X con valor −1; esa fase se transfiere al control.' },
      },
      {
        id: '4-6', title: 'No-clonación, GHZ y los límites', en: 'No-cloning & GHZ', minutes: 10, tags: 'no clonación ghz w',
        html: () => `
<h2>Teorema de no-clonación</h2>
<p>En 1982, Wootters, Zurek y Dieks demostraron que <b>no existe</b> una operación que copie un estado cuántico desconocido: <span class="math">|ψ⟩|0⟩ → |ψ⟩|ψ⟩</span> es imposible para todo ψ.</p>
<p><b>Prueba en una línea:</b> si U copiara |0⟩ y |1⟩, por linealidad haría <span class="math">U(|+⟩|0⟩) = (|00⟩+|11⟩)/√2</span>, que no es <span class="math">|+⟩|+⟩</span>.</p>
${box('warn', '¿Pero la CNOT no copia?', 'Copia los estados base |0⟩ y |1⟩, sí. Con |+⟩ produce un estado de Bell, no dos |+⟩. Es exactamente la prueba de arriba.')}
<p><b>Consecuencias:</b> no hay "copiar y pegar" ni <code>backup</code> de qubits; la corrección de errores tuvo que inventar otra estrategia (codificar en entrelazamiento); y un espía no puede copiar los qubits de una comunicación cuántica sin ser detectado (QKD).</p>
<h2>Estado GHZ: entrelazamiento de muchos</h2>
${eq('|GHZ⟩ = (|000…0⟩ + |111…1⟩)/√2')}
${circ('qreg q[4]; h q[0]; cx q[0],q[1]; cx q[1],q[2]; cx q[2],q[3];', { caption: 'GHZ de 4 qubits: todos 0 o todos 1. Es un benchmark clásico de calidad de hardware.' })}
<p>Nombrado por Greenberger, Horne y Zeilinger. Medir un solo qubit decide el valor de todos. Es muy frágil: perder un qubit destruye el entrelazamiento de todos. El estado <b>W</b> (|001⟩+|010⟩+|100⟩)/√3, en cambio, sobrevive mejor a la pérdida de un qubit.</p>`,
        check: { q: '¿Qué dice el teorema de no-clonación?', o: ['No se pueden crear estados de Bell.', 'No se puede copiar un estado cuántico desconocido arbitrario.', 'No se puede medir un qubit dos veces.', 'No se pueden usar más de 2 qubits.'], a: 1, e: 'La linealidad de la mecánica cuántica impide copiar estados desconocidos.' },
      },
    ],
  });
})();
