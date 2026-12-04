/* =====================================================================
 * Ejercicios resueltos por módulo (lápiz y papel, código y compositor)
 * Campos: id, tipo (lapiz | codigo | compositor | concepto), nivel (1-3),
 *         t (título), q (enunciado HTML), pista (HTML), sol (HTML),
 *         circ (QASM opcional que se dibuja en la solución),
 *         abrir (QASM opcional para empezar en el compositor),
 *         code ({ lang, src } opcional, código de la solución)
 * ===================================================================== */
(function () {
  const QC = window.QC;

  QC.exercises = [
    // ------------------------------------------------------------------
    { m: 1, items: [
      { id: 'e1-1', tipo: 'lapiz', nivel: 1, t: 'Multiplica dos números complejos',
        q: 'Calcula <b>(2 + 3i)·(1 − i)</b>. Recuerda que i² = −1.',
        pista: 'Multiplica término a término como en (a + b)(c + d) y sustituye i² por −1.',
        sol: '(2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 2 + i − 3(−1) = <b>5 + i</b>.' },
      { id: 'e1-2', tipo: 'lapiz', nivel: 1, t: 'Módulo al cuadrado de una amplitud',
        q: 'Una amplitud vale <b>a = (1 + i)/2</b>. ¿Qué probabilidad representa |a|²?',
        pista: 'Para z = x + iy, |z|² = x² + y² = z·z̄.',
        sol: '|a|² = (1² + 1²)/2² = 2/4 = <b>1/2 = 50 %</b>. La fase (45°) no cambia la probabilidad, solo la magnitud importa.' },
      { id: 'e1-3', tipo: 'lapiz', nivel: 1, t: 'Normaliza un vector de estado',
        q: 'El vector (1, 2i) no es un estado válido. Normalízalo y di qué probabilidades tiene cada resultado.',
        pista: 'Divide entre la norma √(|1|² + |2i|²).',
        sol: 'Norma² = 1 + 4 = 5, norma = √5. Estado: <b>(1/√5)|0⟩ + (2i/√5)|1⟩</b>. P(0) = 1/5 = 20 %, P(1) = 4/5 = 80 %. Suman 1 ✔.' },
      { id: 'e1-4', tipo: 'lapiz', nivel: 1, t: 'Matriz por vector: la compuerta X',
        q: 'Aplica X = [[0, 1], [1, 0]] al vector genérico (α, β). Después demuestra que X·X = I.',
        pista: 'Fila por columna: la primera fila de X es (0, 1).',
        sol: 'X(α, β) = (0·α + 1·β, 1·α + 0·β) = <b>(β, α)</b>: intercambia las amplitudes de |0⟩ y |1⟩. Aplicarla dos veces devuelve (α, β), así que X·X = I: X es su propia inversa.' },
      { id: 'e1-5', tipo: 'lapiz', nivel: 2, t: 'Interferencia destructiva',
        q: 'Dos caminos llevan al mismo resultado con amplitudes a₁ = +1/2 y a₂ = −1/2. ¿Qué probabilidad tiene ese resultado? ¿Y si fueran probabilidades clásicas de 1/4 cada una?',
        pista: 'En cuántica se suman las amplitudes y <i>después</i> se eleva al cuadrado.',
        sol: 'Cuántico: |a₁ + a₂|² = |0|² = <b>0</b> (interferencia destructiva). Clásico: 1/4 + 1/4 = <b>1/2</b>. Esta diferencia es el motor de todos los algoritmos cuánticos: hacer que los caminos hacia respuestas incorrectas se cancelen.' },
      { id: 'e1-6', tipo: 'codigo', nivel: 2, t: 'Producto interno con NumPy',
        q: 'Con NumPy, calcula ⟨+|−⟩ siendo |+⟩ = (1, 1)/√2 y |−⟩ = (1, −1)/√2. ¿Qué significa el resultado?',
        pista: '<code>np.vdot(a, b)</code> conjuga el primer vector, como el bra ⟨a|.',
        sol: 'El resultado es 0: |+⟩ y |−⟩ son <b>ortogonales</b>, es decir, perfectamente distinguibles midiendo en la base X.',
        code: { lang: 'python', src: `import numpy as np

mas = np.array([1, 1]) / np.sqrt(2)
menos = np.array([1, -1]) / np.sqrt(2)

print("⟨+|−⟩ =", np.vdot(mas, menos))   # 0.0 -> ortogonales
print("⟨+|+⟩ =", np.vdot(mas, mas))     # 1.0 -> normalizado` } },
    ] },

    // ------------------------------------------------------------------
    { m: 2, items: [
      { id: 'e2-1', tipo: 'lapiz', nivel: 1, t: 'Regla de Born',
        q: 'Para |ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩, ¿cuál es la probabilidad de medir 0 y de medir 1?',
        pista: 'P(x) = |amplitud de x|².',
        sol: 'P(0) = (√3/2)² = <b>3/4 = 75 %</b>; P(1) = (1/2)² = <b>1/4 = 25 %</b>.',
        circ: 'qreg q[1]; ry(pi/3) q[0];' },
      { id: 'e2-2', tipo: 'lapiz', nivel: 1, t: '¿Es un estado válido?',
        q: '¿Es (1/2)|0⟩ + (1/2)|1⟩ un estado cuántico válido? Si no, corrígelo manteniendo P(0) = P(1).',
        pista: 'Las probabilidades deben sumar 1.',
        sol: '(1/2)² + (1/2)² = 1/2 ≠ 1 → <b>no es válido</b>. Para que P(0) = P(1) = 1/2, cada amplitud debe tener módulo 1/√2: <b>|+⟩ = (|0⟩ + |1⟩)/√2</b>.' },
      { id: 'e2-3', tipo: 'lapiz', nivel: 2, t: 'Coordenadas en la esfera de Bloch',
        q: 'Escribe |+i⟩ = (|0⟩ + i|1⟩)/√2 en la forma cos(θ/2)|0⟩ + e^{iφ} sen(θ/2)|1⟩ y calcula su vector de Bloch (x, y, z).',
        pista: 'x = sen θ cos φ, y = sen θ sen φ, z = cos θ.',
        sol: 'cos(θ/2) = 1/√2 → θ = π/2; e^{iφ} = i → φ = π/2. Vector: (sen(π/2)cos(π/2), sen(π/2)sen(π/2), cos(π/2)) = <b>(0, 1, 0)</b>: el polo +Y.',
        circ: 'qreg q[1]; h q[0]; s q[0];' },
      { id: 'e2-4', tipo: 'concepto', nivel: 2, t: 'Fase global frente a fase relativa',
        q: '(a) ¿Se pueden distinguir |0⟩ y −|0⟩ con algún experimento? (b) ¿Y |+⟩ y |−⟩?',
        pista: 'Una fase que multiplica a <i>todo</i> el estado no cambia ninguna probabilidad.',
        sol: '(a) <b>No</b>: −1 es una fase global, todas las probabilidades son idénticas en cualquier base. (b) <b>Sí</b>: |+⟩ y |−⟩ solo difieren en una fase <i>relativa</i>. Midiendo en la base X (aplicar H y medir) |+⟩ da siempre 0 y |−⟩ siempre 1.' },
      { id: 'e2-5', tipo: 'compositor', nivel: 1, t: 'Medir en la base X',
        q: 'Prepara |+⟩ y mídelo en la base X. Pista de montaje: medir en X = aplicar H justo antes de medir en Z. ¿Qué resultado sale y con qué probabilidad?',
        pista: 'H|+⟩ = |0⟩.',
        sol: 'Circuito H → H → medir. Como H·H = I, el estado vuelve a |0⟩ y el resultado es <b>0 con 100 %</b>. En la base Z, |+⟩ es "50/50"; en la base X es totalmente determinista.',
        circ: 'qreg q[1]; creg c[1]; h q[0]; h q[0]; measure q[0] -> c[0];', abrir: 'qreg q[1]; h q[0];' },
      { id: 'e2-6', tipo: 'lapiz', nivel: 2, t: 'Calcula el ángulo para una moneda trucada',
        q: '¿Qué ángulo θ debe tener RY(θ) aplicada a |0⟩ para que P(1) = 25 %?',
        pista: 'RY(θ)|0⟩ = cos(θ/2)|0⟩ + sen(θ/2)|1⟩.',
        sol: 'sen²(θ/2) = 1/4 → sen(θ/2) = 1/2 → θ/2 = π/6 → <b>θ = π/3 ≈ 1.047 rad (60°)</b>.',
        circ: 'qreg q[1]; ry(pi/3) q[0];' },
    ] },

    // ------------------------------------------------------------------
    { m: 3, items: [
      { id: 'e3-1', tipo: 'lapiz', nivel: 2, t: 'Demuestra que HZH = X',
        q: 'Multiplica las matrices H·Z·H y comprueba que el resultado es X.',
        pista: 'H = (1/√2)[[1, 1], [1, −1]]. Calcula primero Z·H.',
        sol: 'Z·H = (1/√2)[[1, 1], [−1, 1]]. H·(Z·H) = (1/2)[[1−1, 1+1], [1+1, 1−1]] = [[0, 1], [1, 0]] = <b>X</b>. Interpretación: H cambia de base Z ↔ X, así que "un Z visto desde la base X" es un X.' },
      { id: 'e3-2', tipo: 'lapiz', nivel: 1, t: 'Potencias de las compuertas de fase',
        q: '¿A qué compuerta equivale S·S? ¿Y T⁴? ¿Cuántas T seguidas hacen falta para volver a la identidad?',
        pista: 'S = P(π/2) y T = P(π/4); las fases se suman: P(a)·P(b) = P(a + b).',
        sol: 'S·S = P(π) = <b>Z</b>. T⁴ = P(π) = <b>Z</b>. T⁸ = P(2π) = <b>I</b>: hacen falta 8.' },
      { id: 'e3-3', tipo: 'compositor', nivel: 1, t: 'Prepara |−i⟩',
        q: 'Empezando en |0⟩, consigue |−i⟩ = (|0⟩ − i|1⟩)/√2 usando dos compuertas.',
        pista: 'Primero crea superposición; después gira la fase −90°.',
        sol: '<b>H y después S†</b>: H|0⟩ = |+⟩ y S† multiplica |1⟩ por −i. En la esfera de Bloch la flecha apunta a −Y.',
        circ: 'qreg q[1]; h q[0]; sdg q[0];' },
      { id: 'e3-4', tipo: 'lapiz', nivel: 2, t: 'Producto de Paulis',
        q: 'Calcula X·Z y exprésalo en función de Y. ¿Qué le hace X·Z a |1⟩?',
        pista: 'Y = [[0, −i], [i, 0]].',
        sol: 'X·Z = [[0, −1], [1, 0]] = <b>−iY</b>. Sobre |1⟩: Z|1⟩ = −|1⟩ y luego X da <b>−|0⟩</b> (igual a |0⟩ salvo fase global). Ojo: el orden importa, Z·X = +iY.' },
      { id: 'e3-5', tipo: 'lapiz', nivel: 2, t: 'Rotaciones de 180°',
        q: 'Calcula RY(π)|0⟩ y RX(π)|0⟩. ¿Son el mismo estado físico?',
        pista: 'RY(θ) = [[cos θ/2, −sen θ/2], [sen θ/2, cos θ/2]]; RX(θ) = [[cos θ/2, −i sen θ/2], [−i sen θ/2, cos θ/2]].',
        sol: 'RY(π)|0⟩ = <b>|1⟩</b>; RX(π)|0⟩ = <b>−i|1⟩</b>. Solo difieren en la fase global −i, así que físicamente son <b>el mismo estado</b> (polo sur de la esfera).' },
      { id: 'e3-6', tipo: 'codigo', nivel: 2, t: 'Verifica identidades con Qiskit',
        q: 'Usa <code>Operator</code> de Qiskit para comprobar que H·H = I y que H·X·H = Z.',
        pista: '<code>Operator(qc).equiv(otro)</code> compara matrices ignorando la fase global.',
        sol: 'Ambas comparaciones imprimen <b>True</b>. Es una técnica muy útil para depurar: antes de optimizar un circuito, comprueba que el nuevo es equivalente al original.',
        code: { lang: 'python', src: `from qiskit import QuantumCircuit
from qiskit.quantum_info import Operator

hh = QuantumCircuit(1)
hh.h(0)
hh.h(0)
print("H·H = I ?", Operator(hh).equiv(Operator(QuantumCircuit(1))))

hxh = QuantumCircuit(1)
hxh.h(0)
hxh.x(0)
hxh.h(0)
z = QuantumCircuit(1)
z.z(0)
print("H·X·H = Z ?", Operator(hxh).equiv(Operator(z)))` } },
    ] },

    // ------------------------------------------------------------------
    { m: 4, items: [
      { id: 'e4-1', tipo: 'lapiz', nivel: 1, t: 'Producto tensorial',
        q: 'Desarrolla |1⟩ ⊗ |+⟩ como combinación de |00⟩, |01⟩, |10⟩, |11⟩.',
        pista: '|+⟩ = (|0⟩ + |1⟩)/√2 y |a⟩⊗|b⟩ = |ab⟩.',
        sol: '|1⟩ ⊗ (|0⟩ + |1⟩)/√2 = <b>(|10⟩ + |11⟩)/√2</b>. En orden Qiskit (|q1 q0⟩) eso es q1 = |1⟩ y q0 = |+⟩.',
        circ: 'qreg q[2]; x q[1]; h q[0];' },
      { id: 'e4-2', tipo: 'lapiz', nivel: 2, t: '¿Entrelazado o separable?',
        q: 'Para a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩, el estado es separable si y solo si <b>a·d = b·c</b>. Aplica el criterio a: (a) (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 y (b) (|00⟩ + |11⟩)/√2.',
        pista: 'Sustituye las cuatro amplitudes y compara los productos.',
        sol: '(a) a·d = 1/4 = b·c → <b>separable</b>: es |+⟩⊗|+⟩. (b) a·d = 1/2 pero b·c = 0 → <b>entrelazado</b> (estado de Bell Φ⁺).' },
      { id: 'e4-3', tipo: 'compositor', nivel: 2, t: 'Construye |Φ⁻⟩',
        q: 'Construye el estado de Bell |Φ⁻⟩ = (|00⟩ − |11⟩)/√2 con tres compuertas.',
        pista: 'Parte del circuito de Φ⁺ (H + CNOT) y añade un signo menos al control antes de entrelazar.',
        sol: '<b>H en q0 → Z en q0 → CNOT(q0 → q1)</b>. H y Z dejan q0 en |−⟩; la CNOT copia la "base" y el signo acompaña a |11⟩.',
        circ: 'qreg q[2]; h q[0]; z q[0]; cx q[0],q[1];', abrir: 'qreg q[2]; h q[0]; cx q[0],q[1];' },
      { id: 'e4-4', tipo: 'lapiz', nivel: 3, t: 'Phase kickback a mano',
        q: 'Aplica una CNOT con control q0 = |+⟩ y objetivo q1 = |−⟩. ¿En qué estado queda el <i>control</i>?',
        pista: '|−⟩ es autoestado de X con autovalor −1: X|−⟩ = −|−⟩.',
        sol: 'Cuando el control es |1⟩ se aplica X al objetivo, que devuelve −|−⟩. Ese −1 "rebota" al control: (|0⟩ + |1⟩)|−⟩/√2 → (|0⟩ − |1⟩)|−⟩/√2. El control pasa a <b>|−⟩</b> y el objetivo no cambia. Es el truco de Deutsch-Jozsa, Bernstein-Vazirani y QPE.',
        circ: 'qreg q[2]; x q[1]; h q[1]; h q[0]; cx q[0],q[1];' },
      { id: 'e4-5', tipo: 'lapiz', nivel: 1, t: 'SWAP con tres CNOT',
        q: 'Sigue el estado |q1 q0⟩ = |01⟩ a través de CNOT(q0→q1), CNOT(q1→q0), CNOT(q0→q1). ¿Qué estado sale?',
        pista: 'En cada CNOT, el objetivo cambia solo si el control vale 1.',
        sol: '|01⟩ → (q0 = 1 controla q1) |11⟩ → (q1 = 1 controla q0) |10⟩ → (q0 = 0, nada) <b>|10⟩</b>. Los valores se intercambiaron: es un SWAP.',
        circ: 'qreg q[2]; x q[0]; cx q[0],q[1]; cx q[1],q[0]; cx q[0],q[1];' },
      { id: 'e4-6', tipo: 'lapiz', nivel: 1, t: 'AND reversible con Toffoli',
        q: 'Quieres calcular a AND b sin perder a ni b. ¿Cómo lo haces con una Toffoli? ¿Qué sale si a = 1, b = 1?',
        pista: 'La Toffoli invierte el objetivo solo si los dos controles valen 1.',
        sol: 'Pon a y b como controles y un tercer qubit objetivo en |0⟩: al final el objetivo vale <b>a AND b</b> y a y b siguen intactos. Con a = b = 1 sale |111⟩. Así se construye cualquier circuito clásico de forma reversible.',
        circ: 'qreg q[3]; x q[0]; x q[1]; ccx q[0],q[1],q[2];' },
      { id: 'e4-7', tipo: 'concepto', nivel: 2, t: '¿Por qué la CNOT no clona?',
        q: 'Si la CNOT copia |0⟩ → |00⟩ y |1⟩ → |11⟩, ¿por qué no puede copiar |+⟩ en |+⟩|+⟩?',
        pista: 'Calcula CNOT(|+⟩|0⟩) y compáralo con |+⟩|+⟩.',
        sol: 'CNOT(|+⟩|0⟩) = (|00⟩ + |11⟩)/√2 (un Bell), pero |+⟩|+⟩ = (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2. <b>No son iguales</b>: la linealidad copia solo la base, no las superposiciones. Es el teorema de no-clonación.' },
    ] },

    // ------------------------------------------------------------------
    { m: 5, items: [
      { id: 'e5-1', tipo: 'codigo', nivel: 1, t: 'Tu primer OpenQASM',
        q: 'Escribe en OpenQASM 2.0 un estado GHZ de 3 qubits con medición de todos ellos.',
        pista: 'Una H y dos CNOT en cadena; <code>measure q -> c;</code> mide todo el registro.',
        sol: 'Ejecútalo en el editor OpenQASM: obtendrás solo <b>000</b> y <b>111</b>, mitad y mitad.',
        code: { lang: 'qasm', src: `OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
creg c[3];
h q[0];
cx q[0], q[1];
cx q[1], q[2];
measure q -> c;` } },
      { id: 'e5-2', tipo: 'codigo', nivel: 1, t: 'Ejecuta un Bell con el Sampler',
        q: 'En Qiskit, crea un estado de Bell, mide y obtén los conteos de 1000 shots con <code>StatevectorSampler</code>.',
        pista: '<code>measure_all()</code> crea un registro clásico llamado <code>meas</code>.',
        sol: 'Verás algo como <code>{\'00\': 507, \'11\': 493}</code>. Las cifras cambian cada vez: es estadística, no un error.',
        code: { lang: 'python', src: `from qiskit import QuantumCircuit
from qiskit.primitives import StatevectorSampler

qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()

resultado = StatevectorSampler().run([qc], shots=1000).result()
print(resultado[0].data.meas.get_counts())` } },
      { id: 'e5-3', tipo: 'lapiz', nivel: 1, t: 'Little-endian: lee bien los resultados',
        q: 'En un circuito de 3 qubits aplicas X solo a q0 y mides todo. ¿Qué cadena imprime Qiskit?',
        pista: 'Qiskit escribe q0 a la derecha.',
        sol: '<b>"001"</b>. El orden es q2 q1 q0. Es la confusión número uno al empezar: si lees "100", estás leyendo al revés.' },
      { id: 'e5-4', tipo: 'lapiz', nivel: 2, t: 'Cuánta variación es normal',
        q: 'Mides |+⟩ 1000 veces y obtienes 470 ceros. ¿Hay un error en el hardware?',
        pista: 'Desviación típica de una binomial: σ = √(N·p·(1 − p)).',
        sol: 'σ = √(1000·0.5·0.5) ≈ <b>15.8</b>. 470 está a 30/15.8 ≈ 1.9 σ de 500: es raro pero perfectamente posible (~6 % de las veces). <b>No</b> indica un error. Para estimar p con ±1 % necesitas unos 2500 shots (σₚ = √(p(1−p)/N)).' },
      { id: 'e5-5', tipo: 'codigo', nivel: 2, t: 'Transpila a las compuertas nativas',
        q: 'Transpila un circuito con una H a la base de IBM (rz, sx, x, cx). ¿En qué se convierte la H?',
        pista: '<code>transpile(qc, basis_gates=[...])</code>.',
        sol: 'La H se convierte en <b>rz(π/2) · sx · rz(π/2)</b> (igual salvo fase global). Las compuertas RZ son "virtuales" en hardware superconductor: no cuestan tiempo.',
        code: { lang: 'python', src: `from qiskit import QuantumCircuit, transpile

qc = QuantumCircuit(1)
qc.h(0)
nativo = transpile(qc, basis_gates=["rz", "sx", "x", "cx"], optimization_level=1)
print(nativo.draw())
print(dict(nativo.count_ops()))` } },
      { id: 'e5-6', tipo: 'concepto', nivel: 2, t: 'Depura este error',
        q: 'Este código falla: <code>qc.measure_all()</code> y después <code>Statevector.from_instruction(qc)</code>. ¿Por qué y cómo lo arreglas?',
        pista: 'Una medición no es una operación unitaria.',
        sol: 'Statevector solo admite operaciones unitarias y la medición no lo es. Soluciones: calcular el estado <b>antes</b> de medir, o usar <code>qc.remove_final_measurements(inplace=False)</code>.',
        code: { lang: 'python', src: `from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()

sin_medidas = qc.remove_final_measurements(inplace=False)
print(Statevector.from_instruction(sin_medidas))` } },
    ] },

    // ------------------------------------------------------------------
    { m: 6, items: [
      { id: 'e6-1', tipo: 'lapiz', nivel: 1, t: 'Deutsch con f(x) = NOT x',
        q: 'Ejecutas el algoritmo de Deutsch con el oráculo f(x) = NOT x. ¿Qué medirás y qué significa?',
        pista: 'f(0) = 1 y f(1) = 0: ¿constante o balanceada?',
        sol: 'f es <b>balanceada</b> (f(0) ≠ f(1)), así que el qubit de consulta da <b>1</b> con certeza. Con una sola consulta sabes algo que clásicamente exige dos.' },
      { id: 'e6-2', tipo: 'compositor', nivel: 2, t: 'Bernstein-Vazirani con s = 110',
        q: 'Construye el circuito de Bernstein-Vazirani para la cadena secreta s = 110 (s₂ = 1, s₁ = 1, s₀ = 0) con 3 qubits de datos y una ancilla q3.',
        pista: 'Una CNOT de cada qubit de datos con sᵢ = 1 hacia la ancilla, que empieza en |−⟩.',
        sol: 'X en q3 → H en todos → CNOT(q1 → q3), CNOT(q2 → q3) → H en todos. Los qubits de datos quedan en <b>|110⟩</b> (la ancilla en |1⟩): una consulta basta para leer s entera.',
        circ: 'qreg q[4]; x q[3]; h q; cx q[1],q[3]; cx q[2],q[3]; h q;' },
      { id: 'e6-3', tipo: 'lapiz', nivel: 1, t: 'Consultas clásicas frente a cuánticas',
        q: 'Para descubrir una cadena secreta de 10 bits con f(x) = s·x mod 2, ¿cuántas consultas necesitas clásicamente y cuántas con Bernstein-Vazirani?',
        pista: 'Clásicamente cada consulta devuelve un solo bit de información.',
        sol: 'Clásico: <b>10</b> consultas (x = 1000…0, 0100…0, … cada una revela un bit). Cuántico: <b>1</b>.' },
      { id: 'e6-4', tipo: 'lapiz', nivel: 3, t: 'Ecuaciones de Simon',
        q: 'En el problema de Simon con n = 3 y s = 101, cada ejecución da un y con y·s = 0 (mod 2). ¿Qué valores de y pueden salir?',
        pista: 'y·s = y₂·1 ⊕ y₁·0 ⊕ y₀·1 = y₂ ⊕ y₀.',
        sol: 'Hace falta y₂ = y₀: <b>000, 010, 101, 111</b>. Con dos y independientes no nulos (p. ej. 010 y 101) se despeja s = 101 resolviendo el sistema lineal.' },
      { id: 'e6-5', tipo: 'lapiz', nivel: 2, t: 'Correcciones en la teleportación',
        q: 'En la teleportación Alice mide m0 = 1 (su qubit con ψ, tras la H) y m1 = 0. ¿Qué corrección aplica Bob?',
        pista: 'm1 controla una X y m0 controla una Z.',
        sol: 'Solo <b>Z</b> (m1 = 0 → sin X; m0 = 1 → con Z). Pruébalo en el laboratorio de teleportación: con cualquier par de resultados, la fidelidad final es 100 %.' },
      { id: 'e6-6', tipo: 'compositor', nivel: 2, t: 'Codificación superdensa: envía "01"',
        q: 'Con el convenio del curso (00 → I, 10 → X, 01 → Z, 11 → X y Z), ¿qué compuerta aplica Alice para enviar "01"? Compruébalo en el compositor.',
        pista: 'Parte de un par Bell y termina con CNOT + H (decodificación de Bob).',
        sol: 'Aplica <b>Z</b> a su qubit. Tras la decodificación de Bob el estado es <b>|01⟩</b> con 100 %: dos bits clásicos viajaron en un solo qubit.',
        circ: 'qreg q[2]; h q[0]; cx q[0],q[1]; z q[0]; cx q[0],q[1]; h q[0];' },
    ] },

    // ------------------------------------------------------------------
    { m: 7, items: [
      { id: 'e7-1', tipo: 'lapiz', nivel: 1, t: 'QFT del estado cero',
        q: '¿Qué estado produce la QFT de 2 qubits aplicada a |00⟩?',
        pista: 'QFT|x⟩ = (1/√N) Σ_k e^{2πi·x·k/N}|k⟩. Con x = 0 todas las fases valen 1.',
        sol: 'La superposición uniforme <b>(|00⟩ + |01⟩ + |10⟩ + |11⟩)/2</b> = |+⟩|+⟩. Igual que H en cada qubit.' },
      { id: 'e7-2', tipo: 'lapiz', nivel: 2, t: 'QPE sobre la compuerta T',
        q: 'T|1⟩ = e^{iπ/4}|1⟩ = e^{2πi·φ}|1⟩. ¿Cuánto vale φ? ¿Qué cadena mide QPE con 3 qubits de conteo?',
        pista: 'Resuelve 2πφ = π/4. QPE mide el entero 2ⁿ·φ.',
        sol: 'φ = <b>1/8</b>. Con 3 qubits: 2³·(1/8) = 1 → mide <b>001</b> con probabilidad 100 % (φ cabe exacta en 3 bits).' },
      { id: 'e7-3', tipo: 'lapiz', nivel: 2, t: 'Shor a mano: N = 21, a = 2',
        q: 'Encuentra el periodo r de f(x) = 2ˣ mod 21 y úsalo para factorizar 21.',
        pista: 'Calcula 2, 4, 8, 16, 32 mod 21… hasta volver a 1.',
        sol: '2, 4, 8, 16, 11, 1 → <b>r = 6</b> (par ✔). a^{r/2} = 2³ = 8. gcd(8 − 1, 21) = <b>7</b> y gcd(8 + 1, 21) = <b>3</b>. 21 = 3 × 7. Pruébalo en el laboratorio de criptografía (pestaña Shor).' },
      { id: 'e7-4', tipo: 'lapiz', nivel: 1, t: 'Iteraciones de Grover',
        q: 'Buscas 1 elemento entre N = 1024. ¿Cuántas iteraciones de Grover son óptimas? ¿Cuántas consultas haría de media una búsqueda clásica?',
        pista: 'k ≈ (π/4)·√N.',
        sol: '(π/4)·√1024 = (π/4)·32 ≈ 25.1 → <b>25 iteraciones</b>. Clásico: N/2 = <b>512</b> de media. La ventaja es cuadrática.' },
      { id: 'e7-5', tipo: 'lapiz', nivel: 2, t: 'Grover perfecto con N = 4',
        q: 'Demuestra que con N = 4 y un solo elemento marcado, una iteración de Grover encuentra la respuesta con 100 %.',
        pista: 'El estado inicial forma un ángulo θ con sen θ = 1/√N; cada iteración suma 2θ.',
        sol: 'sen θ = 1/2 → θ = 30°. Tras 1 iteración el ángulo es 3θ = <b>90°</b> → P = sen²(90°) = <b>1</b>.' },
      { id: 'e7-6', tipo: 'compositor', nivel: 2, t: 'Grover de 2 qubits que busca |10⟩',
        q: 'Adapta el ejemplo "Grover 2 qubits (busca |11⟩)" del compositor para que busque |10⟩.',
        pista: 'El oráculo de |11⟩ es una CZ. Para marcar |10⟩, convierte temporalmente q0 = 0 en 1 con X antes y después de la CZ.',
        sol: 'Oráculo: <b>X(q0) · CZ · X(q0)</b>; la difusión no cambia. El resultado es |10⟩ con 100 % (el signo − es fase global).',
        circ: 'qreg q[2]; h q; x q[0]; cz q[0],q[1]; x q[0]; h q; x q; cz q[0],q[1]; x q; h q;', abrir: 'qreg q[2]; h q; cz q[0],q[1]; h q; x q; cz q[0],q[1]; x q; h q;' },
    ] },

    // ------------------------------------------------------------------
    { m: 8, items: [
      { id: 'e8-1', tipo: 'concepto', nivel: 1, t: '¿Qué se rompe y qué no?',
        q: 'Clasifica frente a una computadora cuántica grande: RSA-2048, ECDH P-256, AES-128, AES-256, SHA-256 (preimagen).',
        pista: 'Shor rompe problemas de factorización y logaritmo discreto; Grover solo da una ventaja cuadrática.',
        sol: '<b>Rotos por Shor:</b> RSA-2048 y ECDH P-256. <b>Debilitados por Grover:</b> AES-128 (≈ 2⁶⁴ operaciones, se recomienda pasar a 256). <b>Seguros:</b> AES-256 (≈ 2¹²⁸) y SHA-256 frente a preimágenes (≈ 2¹²⁸).' },
      { id: 'e8-2', tipo: 'lapiz', nivel: 1, t: 'La desigualdad de Mosca',
        q: 'Tus datos deben seguir secretos x = 10 años, migrar a PQC te llevará y = 5 años y estimas que habrá una computadora cuántica capaz de romper RSA en z = 12 años. ¿Estás en riesgo?',
        pista: 'Hay riesgo si x + y > z.',
        sol: 'x + y = 15 > 12 → <b>sí, en riesgo</b>: lo que se cifre hoy podría guardarse y descifrarse antes de que deje de ser sensible ("cosechar ahora, descifrar después"). Hay que empezar a migrar ya.' },
      { id: 'e8-3', tipo: 'lapiz', nivel: 2, t: 'Un fotón en BB84',
        q: 'Alice envía el bit 1 en la base X (estado |−⟩). Bob mide en la base Z. ¿Qué obtiene y qué pasa con ese bit?',
        pista: '|−⟩ = (|0⟩ − |1⟩)/√2.',
        sol: 'Bob obtiene 0 o 1 con 50 % cada uno. Al comparar bases en público ven que no coinciden y <b>descartan ese bit</b> (tamizado o "sifting").' },
      { id: 'e8-4', tipo: 'lapiz', nivel: 2, t: 'Detecta a Eve',
        q: 'Alice envía 1000 fotones. ¿Cuántos bits quedan tras el tamizado? Si sacrificáis 100 para estimar errores y la tasa (QBER) sale 24 %, ¿qué concluís?',
        pista: 'Las bases coinciden la mitad de las veces. Un espía que intercepta y reenvía introduce un 25 % de errores.',
        sol: '≈ <b>500</b> bits tras el tamizado (400 tras sacrificar 100). Un QBER del 24 % es justo lo que produce Eve interceptando todo (25 %): <b>abortar</b> y no usar la clave. Con un QBER de 1–3 % (ruido normal) se sigue con corrección de errores y amplificación de privacidad.' },
      { id: 'e8-5', tipo: 'codigo', nivel: 2, t: 'Mide el rendimiento de ML-KEM',
        q: 'Modifica el ejemplo 09 para medir el tiempo medio de 20 encapsulaciones con ML-KEM-768 (kyber-py).',
        pista: 'Usa <code>time.perf_counter()</code> alrededor de un bucle.',
        sol: 'En Python puro sale en torno a unos milisegundos por operación; en C (liboqs/OpenSSL) son <b>microsegundos</b>, más rápido que RSA. El tamaño (1184 B de clave pública) es el coste real de PQC, no la velocidad.',
        code: { lang: 'python', src: `import time
from kyber_py.ml_kem import ML_KEM_768

ek, dk = ML_KEM_768.keygen()
inicio = time.perf_counter()
for _ in range(20):
    clave, ct = ML_KEM_768.encaps(ek)
    assert ML_KEM_768.decaps(dk, ct) == clave
ms = (time.perf_counter() - inicio) * 1000 / 20
print(f"encaps + decaps: {ms:.1f} ms por operación (Python puro)")` } },
      { id: 'e8-6', tipo: 'concepto', nivel: 1, t: 'Elige el reemplazo',
        q: '¿Qué estándar del NIST sustituye a (a) ECDH/RSA para intercambio de claves y (b) ECDSA/RSA para firmas? ¿Qué es X25519MLKEM768?',
        pista: 'FIPS 203, 204 y 205 (2024).',
        sol: '(a) <b>ML-KEM</b> (FIPS 203, antes Kyber). (b) <b>ML-DSA</b> (FIPS 204, antes Dilithium) o SLH-DSA (FIPS 205, basada en hashes). X25519MLKEM768 es el intercambio <b>híbrido</b> de TLS 1.3: combina X25519 clásico con ML-KEM-768, así la conexión es segura si cualquiera de los dos resiste.' },
    ] },

    // ------------------------------------------------------------------
    { m: 9, items: [
      { id: 'e9-1', tipo: 'lapiz', nivel: 1, t: '¿Cuántas compuertas caben en T2?',
        q: 'Un qubit tiene T2 = 100 µs y una compuerta de dos qubits dura 300 ns. ¿Cuántas compuertas seguidas caben antes de perder la coherencia?',
        pista: 'Divide los tiempos con las mismas unidades.',
        sol: '100 µs / 0.3 µs ≈ <b>333 compuertas</b>. En la práctica bastantes menos, porque los errores de cada compuerta se acumulan antes.' },
      { id: 'e9-2', tipo: 'lapiz', nivel: 2, t: 'Los errores se multiplican',
        q: 'Cada compuerta tiene una fidelidad del 99.5 %. ¿Qué fidelidad aproximada tiene un circuito de 100 compuertas? ¿Y de 1000?',
        pista: 'F_total ≈ Fⁿ.',
        sol: '0.995¹⁰⁰ ≈ <b>0.61</b>; 0.995¹⁰⁰⁰ ≈ <b>0.007</b>. Por eso los circuitos profundos necesitan corrección de errores, y por eso el transpilador intenta reducir el número de CNOT.' },
      { id: 'e9-3', tipo: 'lapiz', nivel: 2, t: 'Código de repetición de 3 bits',
        q: 'Cada bit físico se invierte con probabilidad p = 0.1. Con el código de repetición de 3 bits y voto por mayoría, ¿cuál es la probabilidad de error lógico?',
        pista: 'Falla si se invierten 2 o 3 bits.',
        sol: 'P = 3p²(1 − p) + p³ = 3·0.01·0.9 + 0.001 = <b>0.028</b>. Mejor que 0.1: el código ayuda siempre que p esté por debajo de su umbral (p < 0.5 para este código).' },
      { id: 'e9-4', tipo: 'compositor', nivel: 2, t: 'Lee el síndrome',
        q: 'Abre el ejemplo "Código de repetición + error" (datos q0–q2, ancillas q3 = q0⊕q1, q4 = q1⊕q2). Mueve el error X a q2 en vez de q1. ¿Qué valen q3 y q4? ¿Y si el error está en q0?',
        pista: 'Una ancilla vale 1 si los dos qubits que compara son distintos.',
        sol: 'Tabla de síndromes (q3, q4): sin error (0, 0) · error en q0 → <b>(1, 0)</b> · error en q1 → (1, 1) · error en q2 → <b>(0, 1)</b>. El síndrome localiza el error <i>sin medir los datos</i>, así que la superposición se conserva. (La Toffoli final del ejemplo solo corrige q1.)',
        abrir: 'qreg q[5]; ry(1.0) q[0]; cx q[0],q[1]; cx q[0],q[2]; x q[1]; cx q[0],q[3]; cx q[1],q[3]; cx q[1],q[4]; cx q[2],q[4]; ccx q[3],q[4],q[1];' },
      { id: 'e9-5', tipo: 'lapiz', nivel: 2, t: 'Código de superficie',
        q: 'Un código de superficie de distancia d = 5, ¿cuántos errores corrige? ¿Cuántos qubits físicos usa aproximadamente (variante rotada: 2d² − 1)?',
        pista: 'Corrige ⌊(d − 1)/2⌋ errores.',
        sol: 'Corrige <b>2</b> errores y usa 2·25 − 1 = <b>49</b> qubits físicos para 1 qubit lógico. Al subir d el error lógico baja exponencialmente si el hardware está por debajo del umbral (≈ 1 %), como demostró Google Willow en 2024.' },
      { id: 'e9-6', tipo: 'concepto', nivel: 1, t: 'Relaciona plataforma y rasgo',
        q: 'Relaciona: (1) superconductores, (2) iones atrapados, (3) átomos neutros, (4) fotónica con (a) temperatura ambiente e ideal para redes, (b) conectividad total y fidelidades récord pero compuertas lentas, (c) compuertas muy rápidas a ~10 mK, (d) miles de átomos reorganizables con pinzas ópticas.',
        pista: 'Piensa en IBM/Google, Quantinuum/IonQ, QuEra/Pasqal y PsiQuantum/Xanadu.',
        sol: '<b>1-c, 2-b, 3-d, 4-a</b>.' },
    ] },

    // ------------------------------------------------------------------
    { m: 10, items: [
      { id: 'e10-1', tipo: 'lapiz', nivel: 1, t: 'Valor esperado de Z',
        q: 'Calcula ⟨Z⟩ para RY(θ)|0⟩ = cos(θ/2)|0⟩ + sen(θ/2)|1⟩. ¿Para qué θ es mínimo?',
        pista: '⟨Z⟩ = P(0) − P(1).',
        sol: '⟨Z⟩ = cos²(θ/2) − sen²(θ/2) = <b>cos θ</b>. Mínimo −1 en <b>θ = π</b> (estado |1⟩). Este es el "VQE más pequeño del mundo".' },
      { id: 'e10-2', tipo: 'lapiz', nivel: 2, t: 'Regla del desplazamiento de parámetro',
        q: 'Con f(θ) = cos θ, aplica la regla <i>parameter-shift</i>: f′(θ) = [f(θ + π/2) − f(θ − π/2)]/2. ¿Coincide con la derivada exacta?',
        pista: 'cos(θ ± π/2) = ∓ sen θ.',
        sol: '[−sen θ − sen θ]/2 = <b>−sen θ</b>, que es la derivada exacta. El gradiente se obtiene ejecutando el <i>mismo</i> circuito con dos ángulos distintos: así entrenan PennyLane y Qiskit en hardware real.' },
      { id: 'e10-3', tipo: 'lapiz', nivel: 1, t: 'MaxCut en un triángulo',
        q: 'Para un grafo triángulo (3 nodos, 3 aristas), ¿cuál es el corte máximo? ¿Cuántas de las 8 asignaciones lo alcanzan?',
        pista: 'Con 3 nodos y 2 grupos, siempre hay dos nodos en el mismo grupo.',
        sol: 'El corte máximo es <b>2</b>. Lo alcanzan <b>6 de 8</b> asignaciones (todas excepto 000 y 111). QAOA intenta concentrar la probabilidad en esas 6.' },
      { id: 'e10-4', tipo: 'codigo', nivel: 2, t: 'Optimiza un circuito con PennyLane',
        q: 'Usa PennyLane para encontrar el θ que minimiza ⟨Z⟩ tras RY(θ), con descenso de gradiente.',
        pista: '<code>qml.GradientDescentOptimizer</code> calcula el gradiente por ti.',
        sol: 'θ converge a <b>≈ π</b> y el coste a <b>≈ −1</b>, como predijo el ejercicio anterior.',
        code: { lang: 'python', src: `import pennylane as qml
from pennylane import numpy as np

dev = qml.device("default.qubit", wires=1)

@qml.qnode(dev)
def costo(theta):
    qml.RY(theta, wires=0)
    return qml.expval(qml.PauliZ(0))

opt = qml.GradientDescentOptimizer(stepsize=0.4)
theta = np.array(0.1, requires_grad=True)
for paso in range(60):
    theta = opt.step(costo, theta)
print(f"theta = {float(theta):.4f} (π = 3.1416) · costo = {float(costo(theta)):.4f}")` } },
      { id: 'e10-5', tipo: 'lapiz', nivel: 2, t: 'Energía de un hamiltoniano',
        q: 'Para H = Z⊗Z, calcula ⟨H⟩ en |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 y en |Ψ⁺⟩ = (|01⟩ + |10⟩)/√2. ¿Cuál es el estado fundamental?',
        pista: 'Z⊗Z vale +1 si los dos bits son iguales y −1 si son distintos.',
        sol: '⟨H⟩(Φ⁺) = <b>+1</b>; ⟨H⟩(Ψ⁺) = <b>−1</b>. Cualquier estado con bits opuestos (|01⟩, |10⟩ o sus combinaciones) tiene la energía mínima −1. VQE buscaría eso variando los parámetros.' },
      { id: 'e10-6', tipo: 'concepto', nivel: 3, t: 'Mesetas estériles',
        q: '¿Qué es un <i>barren plateau</i> y dos formas de mitigarlo?',
        pista: 'Piensa en qué pasa con el gradiente al crecer el número de qubits con un ansatz aleatorio.',
        sol: 'Es una región donde el gradiente es exponencialmente pequeño en el número de qubits: el optimizador no sabe hacia dónde ir. Mitigación: <b>ansatz con estructura del problema</b> (p. ej. UCC en química o QAOA), <b>funciones de coste locales</b>, buena inicialización (cerca de la identidad) y circuitos poco profundos.' },
    ] },

    // ------------------------------------------------------------------
    { m: 11, items: [
      { id: 'e11-1', tipo: 'concepto', nivel: 1, t: 'Relaciona persona y aporte',
        q: 'Relaciona: (1) Peter Shor, (2) Lov Grover, (3) Bennett y Brassard, (4) Richard Feynman, (5) David Deutsch con (a) BB84 (1984), (b) búsqueda cuadrática (1996), (c) simular la naturaleza con computadoras cuánticas (1981), (d) factorización (1994), (e) computadora cuántica universal (1985).',
        pista: 'Revisa la línea de tiempo de la página Historia.',
        sol: '<b>1-d, 2-b, 3-a, 4-c, 5-e</b>.' },
      { id: 'e11-2', tipo: 'concepto', nivel: 1, t: 'Ordena la historia',
        q: 'Ordena cronológicamente: Nobel a Aspect, Clauser y Zeilinger · teorema de Bell · algoritmo de Shor · experimento de "supremacía" de Google · propuesta de Feynman.',
        pista: 'Una fecha es de los años 60 y otra de los 2020.',
        sol: 'Bell (<b>1964</b>) → Feynman (<b>1981</b>) → Shor (<b>1994</b>) → Google Sycamore (<b>2019</b>) → Nobel (<b>2022</b>).' },
      { id: 'e11-3', tipo: 'concepto', nivel: 2, t: '¿Por qué el Nobel de 2022?',
        q: 'Explica con tus palabras por qué se dio el Nobel de Física 2022 y qué laboratorio de este curso reproduce la idea.',
        pista: 'Einstein pensaba que existían "variables ocultas".',
        sol: 'Aspect, Clauser y Zeilinger demostraron experimentalmente que el entrelazamiento <b>viola las desigualdades de Bell</b>: ninguna teoría local de variables ocultas explica las correlaciones cuánticas. Esa misma correlación es un recurso para QKD (E91) y teleportación. Lo reproduces en el laboratorio <b>Juego CHSH</b> (~85 % frente al 75 % clásico).' },
    ] },

    // ------------------------------------------------------------------
    { m: 12, items: [
      { id: 'e12-1', tipo: 'codigo', nivel: 2, t: 'Tu primer circuito en hardware real',
        q: 'Ejecuta un estado de Bell en una computadora cuántica de IBM (plan Open gratuito) y compara con el simulador.',
        pista: 'Necesitas transpilar para el backend con <code>generate_preset_pass_manager</code> y usar <code>SamplerV2</code>.',
        sol: 'Verás sobre todo 00 y 11, pero también un 2–6 % de 01 y 10: es el <b>ruido real</b> (errores de compuerta y de lectura). Ese es el momento en el que todo el módulo 9 cobra sentido. Guarda tu token con <code>QiskitRuntimeService.save_account()</code> una sola vez.',
        code: { lang: 'python', src: `from qiskit import QuantumCircuit
from qiskit.transpiler import generate_preset_pass_manager
from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2

servicio = QiskitRuntimeService()          # usa la cuenta guardada
backend = servicio.least_busy(operational=True, simulator=False)

qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()

isa = generate_preset_pass_manager(backend=backend, optimization_level=1).run(qc)
job = SamplerV2(mode=backend).run([isa], shots=1000)
print(backend.name, job.result()[0].data.meas.get_counts())` } },
      { id: 'e12-2', tipo: 'concepto', nivel: 1, t: 'Elige tu rol',
        q: 'Te gusta programar y la seguridad, pero no la física de laboratorio. ¿Qué dos roles de la industria cuántica encajan mejor y qué deberías estudiar primero?',
        pista: 'Repasa la lección 12-1.',
        sol: 'Encajan <b>ingeniero/a de software cuántico</b> (SDKs, compiladores, nube) y <b>especialista en criptografía post-cuántica</b> (migración PQC, inventario criptográfico). Primero: Qiskit + álgebra lineal, después ML-KEM/ML-DSA con OpenSSL 3.5 y un proyecto de TLS híbrido para el portafolio.' },
      { id: 'e12-3', tipo: 'concepto', nivel: 2, t: 'Diseña un proyecto de portafolio',
        q: 'Elige un proyecto de la lección 12-4 y escribe su README en cinco apartados.',
        pista: 'Un buen README responde: qué, por qué, cómo, resultados y siguientes pasos.',
        sol: 'Ejemplo: <b>"Grover en hardware real"</b>. (1) Qué: búsqueda de 2 y 3 qubits en IBM Quantum. (2) Por qué: medir cuánto degrada el ruido la ventaja. (3) Cómo: Qiskit, transpilación nivel 3, 4000 shots, mitigación de lectura. (4) Resultados: gráfica de P(éxito) ideal frente a real según la profundidad. (5) Siguientes pasos: probar con supresión dinámica de errores. Súbelo a GitHub con un notebook reproducible.' },
    ] },

    // ------------------------------------------------------------------
    { m: 13, items: [
      { id: 'e13-1', tipo: 'concepto', nivel: 1, t: '¿Qué migrarías primero?',
        q: 'Eres el especialista de un hospital. Clasifica cada sistema: <b>urgente</b> (se puede grabar hoy y descifrar mañana), <b>planificar</b> (firmas que hay que cambiar con calendario) o <b>no hace falta</b> cambiarlo.',
        pista: 'Pregúntate dos cosas: ¿usa RSA o curvas elípticas? Y si es así, ¿protege secretos que alguien pueda grabar hoy?',
        sol: 'Urgente: la <b>VPN con Diffie-Hellman clásico</b> que transporta historiales y la <b>web de citas con TLS que solo usa X25519</b> (ambas se pueden cosechar). Planificar: la <b>firma del firmware</b> de los equipos médicos con ECDSA (larga vida, pero una firma solo hay que romperla en el momento). No hace falta: las <b>copias con AES-256</b> y las <b>contraseñas con Argon2id</b>.' },
      { id: 'e13-2', tipo: 'lapiz', nivel: 1, t: 'El teorema de Mosca con números',
        q: 'Un banco guarda contratos que deben seguir secretos <b>X = 10 años</b>. Su migración durará <b>Y = 6 años</b>. Estima que un ordenador cuántico capaz de romper RSA llegará en <b>Z = 12 años</b>. Calcula X + Y y cuántos años de exposición habría (X + Y − Z).',
        pista: 'Mosca: si X + Y > Z, hay un problema. La diferencia son los años en que los datos estarían expuestos.',
        sol: 'X + Y = 10 + 6 = <b>16</b> > 12, así que hay un problema: los contratos cifrados al final de la migración quedarían expuestos durante <b>16 − 12 = 4 años</b>. Soluciones: empezar ya, acortar Y priorizando lo cosechable (intercambio de claves híbrido) o reducir X (no guardar datos más tiempo del necesario).' },
      { id: 'e13-3', tipo: 'lapiz', nivel: 2, t: '¿Cuánto pesa el saludo híbrido?',
        q: 'En TLS con X25519MLKEM768, el cliente envía su clave pública X25519 (32 bytes) y la de ML-KEM-768 (1 184 bytes). El servidor responde con su clave X25519 (32 bytes) y la cápsula de ML-KEM (1 088 bytes). ¿Cuántos bytes envía cada uno? ¿Cuántas veces más que solo con X25519 envía el cliente?',
        pista: 'Suma las dos partes de cada lado. Con X25519 solo, el cliente enviaría 32 bytes.',
        sol: 'Cliente: 32 + 1 184 = <b>1 216 bytes</b>. Servidor: 32 + 1 088 = <b>1 120 bytes</b>. El cliente envía 1 216 / 32 = <b>38 veces</b> más. Por eso el primer mensaje puede no caber en un solo paquete y algunos equipos de red antiguos fallan: hay que probarlo antes de desplegar.' },
      { id: 'e13-4', tipo: 'codigo', nivel: 2, t: 'Tu primer inventario criptográfico',
        q: 'Ejecuta el escáner de la <a href="#/m/13/l/6">lección 13.6</a>. ¿Qué archivo es más urgente y por qué? ¿Por qué <code>nginx.conf</code> sale como OK aunque contiene «X25519»? ¿Hace falta un ordenador cuántico para romper lo que usa <code>legacy.js</code>? Este fragmento reproduce la clasificación línea a línea.',
        pista: 'Fíjate en la columna de riesgo: «cosechable» es la palabra clave.',
        sol: '<b>vpn.conf</b> es el más urgente: usa un intercambio de claves Diffie-Hellman clásico (<code>modp2048</code>), y el tráfico de la VPN se puede grabar hoy y descifrar en el futuro. <b>nginx.conf</b> usa <code>X25519MLKEM768</code>, que es híbrido: habría que romper X25519 y ML-KEM a la vez. <b>legacy.js</b> usa MD5, que ya está roto con ordenadores normales: hay que cambiarlo aunque nunca existan ordenadores cuánticos. Reto extra: añade una regla para detectar <code>Ed25519</code> en los archivos <code>.pub</code> de SSH.',
        code: { lang: 'python', src: `import re

# Clasifica una línea de configuración, como hace el escáner de la lección 13.6
def riesgo(linea):
    if re.search(r"ML-?KEM|ML-?DSA|SLH-?DSA", linea, re.I):
        return "OK (post-cuántico o híbrido)"
    if re.search(r"X25519|ECDH|modp", linea, re.I):
        return "ALTO (cosechable)"
    if re.search(r"\\bMD5\\b|\\bSHA-?1\\b", linea, re.I):
        return "ALTO (roto sin cuántica)"
    return "sin criptografía reconocida"

for linea in ["ike=aes256-sha256-modp2048", "ssl_ecdh_curve X25519MLKEM768:X25519;", "createHash('MD5')"]:
    print(f"{linea:<40} → {riesgo(linea)}")` } },
      { id: 'e13-5', tipo: 'concepto', nivel: 2, t: 'Tu plan personal de 12 meses',
        q: 'Escribe tu propio plan para llegar a especialista en ciberseguridad cuántica, partiendo de tu perfil actual (lección 13.11).',
        pista: 'Un buen plan dice de dónde partes, qué estudiarás cada trimestre, qué proyectos publicarás y a qué puestos apuntas.',
        sol: 'Ejemplo (desarrolladora web): <b>Partida</b>: JavaScript y Git, poca criptografía. <b>Meses 1–3</b>: redes, TLS y <i>Cryptography I</i>; proyecto: "HTTPS explicado con Wireshark". <b>Meses 4–6</b>: módulos 1–4, 7 y 8 de este curso; proyecto: BB84 con espía. <b>Meses 7–9</b>: OpenSSL 3.5, TLS híbrido, inventario; proyecto: escáner con salida CBOM. <b>Meses 10–12</b>: plan de migración de una empresa ficticia y contribución a Open Quantum Safe; candidaturas a <i>PQC Engineer</i> y <i>Cryptography Engineer</i>. <b>Constancia</b>: 7 horas por semana y un artículo al mes.' },
      { id: 'e13-6', tipo: 'concepto', nivel: 1, t: 'Desde cero: ¿qué rompe un ordenador cuántico?',
        q: 'Para cada algoritmo, decide si un ordenador cuántico grande lo <b>rompe</b> (Shor), lo <b>debilita</b> (Grover, conviene subir el tamaño) o si <b>sigue siendo seguro</b> en la práctica: RSA-2048, ECDSA P-256, AES-128, AES-256 y SHA-256.',
        pista: 'Shor ataca la criptografía de clave pública (factorizar, logaritmo discreto). Grover solo da una aceleración de raíz cuadrada contra la simétrica y los hashes.',
        sol: '<b>Rotos</b> por Shor: RSA-2048 y ECDSA P-256 (son de clave pública). <b>Debilitado</b> por Grover: AES-128 (queda en unos 64 bits; pasa a AES-256). <b>Seguros</b>: AES-256 y SHA-256. Repasa la <a href="#/m/13/l/1">lección 13.1</a>.' },
      { id: 'e13-7', tipo: 'concepto', nivel: 2, t: 'Elige la receta correcta',
        q: 'Eres responsable de sistemas. Para cada caso, elige la acción correcta para tener protección post-cuántica: (a) una app de iPhone con iOS 26 que usa URLSession; (b) un servidor nginx enlazado con OpenSSL 3.0; (c) la firma de los instaladores de tu software; (d) un servidor con OpenSSH 8.',
        pista: 'Mira la tabla del inicio de la <a href="#/m/13/l/5">lección 13.5</a>: muchas veces basta con actualizar.',
        sol: '(a) <b>Nada</b>: iOS 26 anuncia X25519MLKEM768 por defecto en URLSession. (b) <b>Actualizar a OpenSSL 3.5</b> y poner <code>ssl_ecdh_curve X25519MLKEM768:X25519</code>. (c) Crear una <b>clave ML-DSA en un HSM o KMS</b> y firmar con ella. (d) <b>Actualizar a OpenSSH 10</b>, que usa mlkem768x25519-sha256 por defecto.' },
      { id: 'e13-8', tipo: 'lapiz', nivel: 3, t: 'Avanzado: ¿cuánto pesa una cadena de certificados post-cuántica?',
        q: 'Un saludo TLS envía 2 certificados (cada uno con una clave pública y una firma) y además una firma del servidor (CertificateVerify). Con <b>ML-DSA-65</b>: clave pública 1 952 B y firma 3 309 B. Con <b>ECDSA P-256</b>: clave 64 B y firma 64 B. Calcula los bytes de claves y firmas en cada caso y cuántas veces más pesa el post-cuántico (redondea).',
        pista: 'Total = 2 × (clave + firma) + 1 firma extra. Ignora el resto de campos del certificado.',
        sol: 'ML-DSA-65: 2 × (1 952 + 3 309) + 3 309 = <b>13 831 bytes</b>. ECDSA: 2 × (64 + 64) + 64 = <b>320 bytes</b>. Unas <b>43 veces</b> más. Por eso Google y Cloudflare impulsan los Merkle Tree Certificates (<a href="#/m/13/l/8">lección 13.8</a>).' },
    ] },
  ];
})();
