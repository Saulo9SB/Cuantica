/* Módulos 5–8: Programación, algoritmos, algoritmos avanzados, criptografía */
(function () {
  const { mat, s2, code, miniCircuit: circ } = UI;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const eq = (s) => `<div class="eq">${s}</div>`;
  const T = (es, en) => `<b>${es}</b> <span class="en">(${en})</span>`;
  const M = QC.modules;

  /* =============================================================== */
  M.push({
    id: 5, icon: '💻', level: 2,
    title: 'Programación cuántica', en: 'Quantum programming',
    desc: 'El modelo de circuito, OpenQASM, Qiskit paso a paso, otros frameworks (Cirq, PennyLane, Q#, Braket, CUDA-Q), transpilación y depuración.',
    goals: ['Escribir programas cuánticos en OpenQASM y Qiskit.', 'Comparar los principales SDKs.', 'Entender transpilación, shots y buenas prácticas.'],
    lessons: [
      {
        id: '5-1', title: 'El modelo de circuito y el flujo de trabajo', en: 'Circuit model & workflow', minutes: 9, tags: 'flujo híbrido circuito',
        html: () => `
<p>Todo programa cuántico actual sigue el mismo patrón de 4 pasos (IBM lo llama <i>Qiskit patterns</i>):</p>
<div class="grid g4">
<div class="card"><h3>1. Mapear</h3><p class="small">Traducir el problema (molécula, grafo, número) a qubits y operadores.</p></div>
<div class="card"><h3>2. Optimizar</h3><p class="small">Transpilar el circuito para el hardware concreto.</p></div>
<div class="card"><h3>3. Ejecutar</h3><p class="small">Enviar a un simulador o QPU, con N shots.</p></div>
<div class="card"><h3>4. Post-procesar</h3><p class="small">Interpretar el histograma con código clásico.</p></div></div>
<h2>Computación híbrida</h2>
<p>La QPU (<i>Quantum Processing Unit</i>) nunca trabaja sola. Una CPU clásica prepara los circuitos, los envía, recibe los bits y decide qué hacer después. En algoritmos variacionales esto ocurre en bucle cientos de veces.</p>
<figure class="figure"><svg viewBox="0 0 560 120" width="560"><g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="10" y="30" width="150" height="60" rx="12" fill="#334155"/><text x="85" y="58" text-anchor="middle" fill="#fff" font-weight="700">CPU clásica</text><text x="85" y="76" text-anchor="middle" fill="#cbd5e1" font-size="11">Python, optimizador</text>
<rect x="400" y="30" width="150" height="60" rx="12" fill="#8b5cf6"/><text x="475" y="58" text-anchor="middle" fill="#fff" font-weight="700">QPU</text><text x="475" y="76" text-anchor="middle" fill="#ede9fe" font-size="11">circuito + medición</text>
<path d="M165 48 H395" stroke="#22d3ee" stroke-width="2" marker-end="url(#ar)"/><text x="280" y="42" text-anchor="middle" font-size="11">circuito (parámetros θ)</text>
<path d="M395 76 H165" stroke="#f472b6" stroke-width="2" marker-end="url(#ar)"/><text x="280" y="96" text-anchor="middle" font-size="11">bits medidos (counts)</text>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs></g></svg></figure>
<h2>Las capas del stack cuántico</h2>
<table><tr><th>Capa</th><th>Ejemplos</th></tr>
<tr><td>Aplicación / algoritmos</td><td>Qiskit Nature, PennyLane, bibliotecas de optimización</td></tr>
<tr><td>SDK / lenguaje</td><td>Qiskit, Cirq, Q#, Braket SDK, CUDA-Q</td></tr>
<tr><td>Representación intermedia</td><td>OpenQASM 2/3, QIR</td></tr>
<tr><td>Compilador / transpilador</td><td>Transpilador de Qiskit, tket</td></tr>
<tr><td>Control de pulsos</td><td>Pulsos de microondas / láser</td></tr>
<tr><td>Hardware</td><td>Chips superconductores, trampas de iones…</td></tr></table>`,
        check: { q: '¿Qué hace la CPU clásica en un algoritmo híbrido?', o: ['Nada, todo lo hace la QPU.', 'Prepara circuitos, procesa resultados y ajusta parámetros.', 'Solo enfría el chip.', 'Simula todos los qubits.'], a: 1, e: 'La parte clásica orquesta: construye y envía circuitos, interpreta mediciones y optimiza parámetros.' },
      },
      {
        id: '5-2', title: 'OpenQASM: el ensamblador cuántico', en: 'OpenQASM', minutes: 12, tags: 'openqasm qasm lenguaje',
        html: () => `
<p>${T('OpenQASM', 'Open Quantum Assembly Language')} es un lenguaje de bajo nivel para describir circuitos. Lo creó IBM en 2017 y hoy es un estándar abierto que entienden casi todas las plataformas.</p>
<h2>Anatomía de un programa (OpenQASM 2.0)</h2>
${code(`OPENQASM 2.0;
include "qelib1.inc";      // biblioteca estándar de compuertas
qreg q[2];                 // 2 qubits
creg c[2];                 // 2 bits clásicos

h q[0];                    // Hadamard
cx q[0], q[1];             // CNOT control q0, objetivo q1
rz(pi/4) q[1];             // rotación con parámetro
barrier q;                 // separador visual / de optimización
measure q -> c;            // mide todos los qubits`, 'qasm')}
<table><tr><th>Instrucción</th><th>Significado</th></tr>
<tr><td><code>qreg q[n]</code> / <code>creg c[n]</code></td><td>Declara registros cuánticos / clásicos</td></tr>
<tr><td><code>h q;</code></td><td>Aplica a todos los qubits del registro (broadcast)</td></tr>
<tr><td><code>u(θ,φ,λ) q[0];</code></td><td>Compuerta general</td></tr>
<tr><td><code>measure q[0] -> c[0];</code></td><td>Medición</td></tr>
<tr><td><code>reset q[0];</code></td><td>Devuelve el qubit a |0⟩</td></tr>
<tr><td><code>if(c==1) x q[1];</code></td><td>Operación condicionada a bits clásicos</td></tr></table>
<h2>OpenQASM 3: un lenguaje de verdad</h2>
<p>La versión 3 añade tipos, bucles, funciones, control de tiempo y lógica clásica en tiempo real (<i>dynamic circuits</i>):</p>
${code(`OPENQASM 3.0;
include "stdgates.inc";
qubit[2] q;
bit[2] c;

h q[0];
cx q[0], q[1];
c = measure q;

if (c[0] == 1) {
    x q[1];
}`, 'qasm', 'OpenQASM 3.0')}
${box('tip', 'Practica ya', 'El <a href="#/lab/qasm">Editor OpenQASM</a> de este sitio ejecuta OpenQASM 2.0 (incluyendo <code>measure</code>, <code>reset</code> e <code>if</code>) directamente en tu navegador.')}`,
        check: { q: 'En OpenQASM 2.0, ¿qué hace "h q;" si q tiene 3 qubits?', o: ['Error de sintaxis', 'Aplica H solo a q[0]', 'Aplica H a los 3 qubits', 'Mide los 3 qubits'], a: 2, e: 'Aplicar una compuerta a un registro completo la difunde (broadcast) a cada qubit.' },
      },
      {
        id: '5-3', title: 'Qiskit desde cero', en: 'Qiskit from scratch', minutes: 16, tags: 'qiskit python ibm sampler estimator',
        html: () => `
<p>${T('Qiskit', 'Quantum Information Science Kit')} es el SDK de código abierto más usado del mundo, creado por IBM. Se programa en Python.</p>
<h2>1. Instalación</h2>
${code(`python -m venv venv
venv\\Scripts\\activate        # en Windows  (source venv/bin/activate en Linux/Mac)
pip install qiskit qiskit-aer qiskit-ibm-runtime matplotlib pylatexenc`, 'bash')}
<h2>2. Tu primer circuito</h2>
${code(`from qiskit import QuantumCircuit

qc = QuantumCircuit(2, 2)   # 2 qubits, 2 bits clásicos
qc.h(0)
qc.cx(0, 1)
qc.measure([0, 1], [0, 1])

print(qc.draw())            # dibujo en texto
# qc.draw('mpl')            # dibujo bonito con matplotlib`)}
<h2>3. Ver el vector de estado (sin medir)</h2>
${code(`from qiskit.quantum_info import Statevector

bell = QuantumCircuit(2)
bell.h(0)
bell.cx(0, 1)
sv = Statevector(bell)
print(sv)                       # amplitudes
print(sv.probabilities_dict())  # {'00': 0.5, '11': 0.5}`)}
<h2>4. Simular con shots (Aer)</h2>
${code(`from qiskit_aer import AerSimulator

sim = AerSimulator()
result = sim.run(qc, shots=1024).result()
print(result.get_counts())      # {'00': 517, '11': 507}`)}
<h2>5. Primitivas: Sampler y Estimator</h2>
<p>Qiskit moderno organiza la ejecución en dos ${T('primitivas', 'primitives')}:</p>
<ul><li><b>Sampler</b>: devuelve distribuciones de bits (histogramas).</li><li><b>Estimator</b>: devuelve valores esperados de observables, como la energía ⟨H⟩ de una molécula.</li></ul>
${code(`from qiskit.primitives import StatevectorEstimator
from qiskit.quantum_info import SparsePauliOp

obs = SparsePauliOp.from_list([("ZZ", 1.0), ("XX", 1.0)])
job = StatevectorEstimator().run([(bell, obs)])
print(job.result()[0].data.evs)   # 2.0  -> el estado de Bell es autoestado de ZZ y XX`)}
<h2>6. Ejecutar en una computadora cuántica REAL de IBM</h2>
${code(`from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2 as Sampler
from qiskit.transpiler import generate_preset_pass_manager

# Solo la primera vez (token gratuito en quantum.cloud.ibm.com):
# QiskitRuntimeService.save_account(channel="ibm_quantum_platform", token="TU_TOKEN", instance="TU_CRN")

service = QiskitRuntimeService()
backend = service.least_busy(operational=True, simulator=False)

pm = generate_preset_pass_manager(backend=backend, optimization_level=1)
isa_circuit = pm.run(qc)               # adaptado a las compuertas del chip

job = Sampler(mode=backend).run([isa_circuit], shots=1000)
print("Job:", job.job_id())
counts = job.result()[0].data.c.get_counts()   # "c" = nombre del registro clásico
print(counts)   # verás un poco de 01 y 10: ¡eso es ruido real!`)}
${box('warn', 'Las APIs evolucionan', 'Qiskit cambia rápido (1.0 en 2024, 2.x en 2025). Si un import falla, consulta docs.quantum.ibm.com. Los conceptos (circuito → transpilar → primitiva) se mantienen.')}
${box('tip', 'Ejemplos listos', 'En la carpeta <code>ejemplos/</code> tienes 12 scripts de Python completos y probados: Bell, Deutsch-Jozsa, Grover, teleportación, BB84, QFT/QPE, VQE, hardware real de IBM, criptografía post-cuántica, ruido y mitigación, QAOA y Shor. Instala todo con <code>pip install -r ejemplos/requirements.txt</code>.')}`,
        check: { q: '¿Qué primitiva de Qiskit usarías para calcular la energía esperada ⟨H⟩ de una molécula?', o: ['Sampler', 'Estimator', 'Transpiler', 'Statevector'], a: 1, e: 'Estimator calcula valores esperados de observables; Sampler devuelve distribuciones de bits.' },
      },
      {
        id: '5-4', title: 'Otros frameworks: Cirq, PennyLane, Q#, Braket, CUDA-Q', en: 'Other SDKs', minutes: 12, tags: 'cirq pennylane qsharp braket cudaq',
        html: () => `
<p>El mismo estado de Bell en 5 frameworks. ¡Fíjate en lo parecidos que son!</p>
<h3>Cirq (Google)</h3>
${code(`import cirq
q0, q1 = cirq.LineQubit.range(2)
circuit = cirq.Circuit(cirq.H(q0), cirq.CNOT(q0, q1), cirq.measure(q0, q1, key='m'))
print(circuit)
print(cirq.Simulator().run(circuit, repetitions=1000).histogram(key='m'))`, 'python', 'Python · Cirq')}
<h3>PennyLane (Xanadu) — ideal para ML cuántico</h3>
${code(`import pennylane as qml

dev = qml.device("default.qubit", wires=2)

@qml.qnode(dev)
def bell():
    qml.Hadamard(wires=0)
    qml.CNOT(wires=[0, 1])
    return qml.probs(wires=[0, 1])

print(bell())   # [0.5 0.  0.  0.5]`, 'python', 'Python · PennyLane')}
<h3>Q# (Microsoft Azure Quantum)</h3>
${code(`operation Bell() : (Result, Result) {
    use (q0, q1) = (Qubit(), Qubit());
    H(q0);
    CNOT(q0, q1);
    let r = (M(q0), M(q1));
    ResetAll([q0, q1]);
    return r;
}`, 'text', 'Q#')}
<h3>Amazon Braket SDK</h3>
${code(`from braket.circuits import Circuit
from braket.devices import LocalSimulator

bell = Circuit().h(0).cnot(0, 1)
print(LocalSimulator().run(bell, shots=1000).result().measurement_counts)`, 'python', 'Python · Braket')}
<h3>CUDA-Q (NVIDIA) — simulación acelerada por GPU</h3>
${code(`import cudaq

@cudaq.kernel
def bell():
    q = cudaq.qvector(2)
    h(q[0])
    x.ctrl(q[0], q[1])
    mz(q)

print(cudaq.sample(bell))`, 'python', 'Python · CUDA-Q')}
<table><tr><th>SDK</th><th>Empresa</th><th>Fuerte en</th></tr>
<tr><td>Qiskit</td><td>IBM</td><td>Comunidad enorme, hardware real gratis, transpilador</td></tr>
<tr><td>Cirq</td><td>Google</td><td>Control fino, investigación NISQ</td></tr>
<tr><td>PennyLane</td><td>Xanadu</td><td>ML cuántico, diferenciación automática, se integra con PyTorch/JAX</td></tr>
<tr><td>Q#</td><td>Microsoft</td><td>Lenguaje tipado, estimación de recursos tolerantes a fallos</td></tr>
<tr><td>Braket</td><td>AWS</td><td>Acceso a varios fabricantes (IonQ, Rigetti, QuEra, IQM)</td></tr>
<tr><td>CUDA-Q</td><td>NVIDIA</td><td>Simulación masiva en GPU, HPC híbrido</td></tr></table>
${box('key', 'Recomendación', 'Empieza con <b>Qiskit</b> (más tutoriales y hardware gratis). Cuando domines los conceptos, prueba <b>PennyLane</b> si te interesa la IA, o <b>Cirq</b> si te interesa la investigación. Los conceptos se transfieren al 100 %.')}`,
        check: { q: '¿Qué framework está especialmente orientado a machine learning cuántico con diferenciación automática?', o: ['Q#', 'PennyLane', 'OpenQASM', 'Braket'], a: 1, e: 'PennyLane integra circuitos cuánticos con PyTorch, TensorFlow y JAX y calcula gradientes automáticamente.' },
      },
      {
        id: '5-5', title: 'Transpilación: del circuito ideal al chip real', en: 'Transpilation', minutes: 12, tags: 'transpilación compuertas nativas conectividad profundidad',
        html: () => `
<p>Tu circuito usa compuertas "bonitas" (H, Toffoli, rotaciones arbitrarias…). El chip solo sabe hacer unas pocas, y solo entre qubits vecinos. El ${T('transpilador', 'transpiler')} hace la traducción.</p>
<h2>Etapas de la transpilación</h2>
<ol><li><b>Descomposición</b>: Toffoli → 6 CNOT + compuertas de 1 qubit; H → RZ·SX·RZ…</li>
<li><b>Layout</b>: elegir qué qubit físico representa cada qubit lógico.</li>
<li><b>Routing</b>: insertar SWAPs cuando dos qubits que interactúan no son vecinos.</li>
<li><b>Optimización</b>: cancelar compuertas (XX = I), fusionar rotaciones, reducir CNOTs.</li>
<li><b>Scheduling</b>: decidir tiempos exactos y añadir <i>dynamical decoupling</i> contra el ruido.</li></ol>
${code(`from qiskit import QuantumCircuit
from qiskit.transpiler import generate_preset_pass_manager
from qiskit_ibm_runtime.fake_provider import FakeSherbrooke   # chip simulado de 127 qubits

qc = QuantumCircuit(3)
qc.ccx(0, 1, 2)

backend = FakeSherbrooke()
for level in [0, 1, 2, 3]:
    pm = generate_preset_pass_manager(optimization_level=level, backend=backend)
    t = pm.run(qc)
    print(level, "profundidad:", t.depth(), "ops:", dict(t.count_ops()))`)}
<h2>Métricas que importan</h2>
<table><tr><th>Métrica</th><th>Por qué</th></tr>
<tr><td>Profundidad (<i>depth</i>)</td><td>Más capas = más tiempo = más decoherencia</td></tr>
<tr><td>Nº de compuertas de 2 qubits</td><td>Son las más ruidosas (error ~0.1–1 %)</td></tr>
<tr><td>Ancho (<i>width</i>)</td><td>Nº de qubits usados</td></tr>
<tr><td>T-count</td><td>Costo en computación tolerante a fallos</td></tr></table>
${box('info', 'Compuertas nativas por fabricante', 'IBM: RZ, SX, X, ECR/CZ · Google: √iSWAP/CZ + rotaciones · Quantinuum: ZZ (Mølmer–Sørensen) + rotaciones · IonQ: MS/ZZ + GPi · Átomos neutros: CZ + rotaciones globales.')}`,
        check: { q: '¿Por qué el transpilador inserta compuertas SWAP?', o: ['Para añadir ruido.', 'Porque dos qubits que deben interactuar no están conectados directamente en el chip.', 'Para medir más rápido.', 'Para crear superposición.'], a: 1, e: 'El mapa de acoplamiento limita qué pares interactúan; los SWAP mueven los estados hasta que quedan vecinos.' },
      },
      {
        id: '5-6', title: 'Shots, estadística y depuración', en: 'Shots, statistics & debugging', minutes: 11, tags: 'debug shots pruebas estadística',
        html: () => `
<p>Depurar programas cuánticos es distinto: no puedes poner un <code>print()</code> a mitad del circuito sin destruir el estado.</p>
<h2>Estrategias de depuración</h2>
<ol><li><b>Simula el vector de estado</b> con pocos qubits: inspecciona las amplitudes en cada paso (como hace el compositor de este sitio).</li>
<li><b>Divide el circuito</b> en bloques y verifica cada uno por separado con <code>Operator</code> o <code>Statevector</code>.</li>
<li><b>Tests unitarios</b>: compara con resultados esperados usando tolerancia estadística.</li>
<li><b>Prueba entradas base</b>: ejecuta con |00…0⟩, |00…1⟩, etc., y verifica la tabla de verdad.</li>
<li><b>Revisa el orden de bits</b> (little-endian): es el bug nº 1.</li></ol>
${code(`import numpy as np
from qiskit.quantum_info import Statevector, Operator

def test_bell():
    sv = Statevector(bell)
    expected = Statevector([1/np.sqrt(2), 0, 0, 1/np.sqrt(2)])
    assert sv.equiv(expected)      # compara ignorando la fase global

def test_inversa():
    U = Operator(qc)
    assert U.compose(U.adjoint()).equiv(Operator.from_label('I' * qc.num_qubits))`)}
<h2>¿Cuántos shots necesito?</h2>
<p>El error estadístico de una probabilidad estimada con N shots es aproximadamente <span class="math">√(p(1−p)/N)</span>:</p>
<table><tr><th>Shots</th><th>Error típico (p = 0.5)</th></tr><tr><td>100</td><td>±5 %</td></tr><tr><td>1 000</td><td>±1.6 %</td></tr><tr><td>10 000</td><td>±0.5 %</td></tr></table>
${box('tip', 'Buenas prácticas', 'Parametriza tus circuitos (<code>Parameter</code>), encapsula sub-circuitos como funciones o <code>Gate</code>s reutilizables, usa nombres descriptivos para registros, y guarda siempre el <code>job_id</code> de ejecuciones en hardware real.')}`,
        check: { q: 'Quieres estimar una probabilidad con ±0.5 % de error. ¿Cuántos shots necesitas aproximadamente?', o: ['100', '1 000', '10 000', '10'], a: 2, e: '√(0.25/N) = 0.005 → N = 10 000.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 6, icon: '🧩', level: 2,
    title: 'Algoritmos fundamentales', en: 'Foundational algorithms',
    desc: 'Oráculos, Deutsch-Jozsa, Bernstein-Vazirani, Simon, teleportación cuántica y codificación superdensa.',
    goals: ['Construir oráculos de fase.', 'Implementar los primeros algoritmos con ventaja demostrable.', 'Teleportar un qubit y enviar 2 bits con 1 qubit.'],
    lessons: [
      {
        id: '6-1', title: 'Oráculos: la caja negra', en: 'Oracles', minutes: 10, tags: 'oráculo caja negra consulta',
        html: () => `
<p>Muchos algoritmos se plantean así: hay una función <span class="math">f(x)</span> escondida en una ${T('caja negra', 'black box / oracle')} y queremos descubrir una propiedad de f con el menor número de <b>consultas</b>.</p>
<h2>Dos formas de construir un oráculo</h2>
<div class="grid g2">
<div class="card"><h3>Oráculo de bit</h3>${eq('|x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩')}<p class="small">Escribe f(x) en un qubit auxiliar con XOR. Reversible por diseño.</p></div>
<div class="card"><h3>Oráculo de fase</h3>${eq('|x⟩ → (−1)<sup>f(x)</sup>|x⟩')}<p class="small">Marca con un signo − las entradas donde f(x) = 1.</p></div></div>
<p>Con phase kickback, un oráculo de bit con el auxiliar en <span class="math">|−⟩</span> se convierte en uno de fase:</p>
${eq('|x⟩|−⟩ → (−1)<sup>f(x)</sup>|x⟩|−⟩')}
${box('key', 'Paralelismo cuántico (bien entendido)', 'Si la entrada es una superposición de todos los x, una sola consulta escribe f(x) en las fases de <i>todos</i> los términos. No puedes leerlos todos, pero si te interesa una propiedad <b>global</b> de f (¿es constante?, ¿qué periodo tiene?), la interferencia puede extraerla.')}
${code(`from qiskit import QuantumCircuit

def oraculo_fase(marcado: str) -> QuantumCircuit:
    """Invierte el signo del estado |marcado⟩ (cadena tipo '101', q0 a la derecha)."""
    n = len(marcado)
    qc = QuantumCircuit(n, name=f"O({marcado})")
    ceros = [i for i, b in enumerate(reversed(marcado)) if b == '0']
    if ceros: qc.x(ceros)
    qc.h(n - 1); qc.mcx(list(range(n - 1)), n - 1); qc.h(n - 1)   # Z multi-controlada
    if ceros: qc.x(ceros)
    return qc`)}`,
        check: { q: 'Un oráculo de fase aplicado a |x⟩ con f(x)=1 produce…', o: ['|x⟩', '−|x⟩', '|0⟩', '|x ⊕ 1⟩'], a: 1, e: '(−1)^f(x) = −1 cuando f(x)=1.' },
      },
      {
        id: '6-2', title: 'Deutsch y Deutsch-Jozsa', en: 'Deutsch–Jozsa algorithm', minutes: 13, tags: 'deutsch jozsa constante balanceada',
        html: () => `
<h2>El problema</h2>
<p>Te dan <span class="math">f: {0,1}ⁿ → {0,1}</span> con la promesa de que es <b>constante</b> (todo 0 o todo 1) o <b>balanceada</b> (mitad 0, mitad 1). ¿Cuál es?</p>
<ul><li><b>Clásicamente</b>, en el peor caso necesitas <span class="math">2ⁿ⁻¹ + 1</span> consultas.</li><li><b>Cuánticamente</b>: <b>1 sola consulta</b>. (David Deutsch, 1985 para n=1; con Richard Jozsa, 1992 para n general.)</li></ul>
<h2>El circuito</h2>
<ol><li>Entradas en |0…0⟩, auxiliar en |1⟩.</li><li>H a todos → superposición uniforme y auxiliar en |−⟩.</li><li>Oráculo (phase kickback).</li><li>H a las entradas y medir.</li></ol>
<p>Si sale <b>000…0</b> → constante. Cualquier otra cosa → balanceada.</p>
${circ('qreg q[4]; x q[3]; h q; cx q[0],q[3]; cx q[1],q[3]; cx q[2],q[3]; h q;', { caption: 'f(x) = x₀ ⊕ x₁ ⊕ x₂ (balanceada). Las entradas q0–q2 dan 111 ≠ 000 → ¡balanceada! (q3 es el auxiliar).' })}
${circ('qreg q[4]; x q[3]; h q; h q;', { caption: 'f(x) = 0 (constante, el oráculo no hace nada). Las entradas dan 000 → constante.' })}
<h2>¿Por qué funciona?</h2>
<p>La amplitud final de <span class="math">|00…0⟩</span> es <span class="math">(1/2ⁿ) Σₓ (−1)<sup>f(x)</sup></span>. Si f es constante, todos los términos tienen el mismo signo: amplitud ±1. Si es balanceada, la mitad son + y la mitad −: se cancelan a 0. ¡Interferencia pura!</p>
${box('info', 'Su importancia real', 'No resuelve un problema útil (y un algoritmo clásico probabilístico lo resuelve con pocas consultas y error pequeño). Pero fue la primera demostración de que una computadora cuántica puede ser <i>exponencialmente</i> mejor que una clásica determinista. Abrió el camino a Simon y Shor.')}`,
        check: { q: 'En Deutsch-Jozsa, al medir las entradas obtienes 000. ¿Qué concluyes?', o: ['f es balanceada', 'f es constante', 'Hubo un error', 'No se puede saber'], a: 1, e: 'La amplitud de |0…0⟩ es ±1 solo si f es constante.' },
      },
      {
        id: '6-3', title: 'Bernstein-Vazirani', en: 'Bernstein–Vazirani algorithm', minutes: 10, tags: 'bernstein vazirani cadena secreta',
        html: () => `
<p>Hay una cadena secreta <span class="math">s</span> de n bits y una función <span class="math">f(x) = s·x mod 2</span> (producto punto binario). Encuentra s.</p>
<ul><li><b>Clásicamente</b>: n consultas (preguntas con x = 100…, 010…, …).</li><li><b>Cuánticamente</b>: <b>1 consulta</b>. El mismo circuito que Deutsch-Jozsa ¡devuelve s directamente!</li></ul>
<p>El oráculo es simplemente una CNOT desde cada qubit i donde <span class="math">sᵢ = 1</span> hacia el auxiliar.</p>
${circ('qreg q[4]; x q[3]; h q; cx q[0],q[3]; cx q[2],q[3]; h q;', { caption: 's = 101 (q2=1, q1=0, q0=1). Las entradas q2q1q0 dan exactamente 101. El primer bit (q3=1) es el auxiliar.' })}
${code(`from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

s = "1011"                      # cadena secreta (q0 a la derecha)
n = len(s)
qc = QuantumCircuit(n + 1, n)
qc.x(n); qc.h(range(n + 1))
for i, bit in enumerate(reversed(s)):
    if bit == "1":
        qc.cx(i, n)             # oráculo
qc.h(range(n))
qc.measure(range(n), range(n))
print(AerSimulator().run(qc, shots=100).result().get_counts())   # {'1011': 100}`)}
${box('tip', 'Reto', 'Cambia la cadena secreta en el compositor moviendo las CNOT y comprueba que el resultado siempre revela s.')}`,
        check: { q: '¿Cuántas consultas al oráculo necesita Bernstein-Vazirani para una cadena de 50 bits?', o: ['50', '25', '1', '2⁵⁰'], a: 2, e: 'Una sola consulta en superposición basta.' },
      },
      {
        id: '6-4', title: 'Simon: el precursor de Shor', en: "Simon's algorithm", minutes: 9, tags: 'simon periodo xor',
        html: () => `
<p>En 1994, <b>Daniel Simon</b> planteó: dada <span class="math">f</span> tal que <span class="math">f(x) = f(y) ⇔ y = x ⊕ s</span>, encontrar el "periodo XOR" s.</p>
<ul><li><b>Clásicamente</b>: ~2<sup>n/2</sup> consultas (hay que encontrar una colisión, paradoja del cumpleaños).</li><li><b>Cuánticamente</b>: ~n consultas + álgebra lineal clásica.</li></ul>
<p>Fue la primera separación <b>exponencial</b> frente a algoritmos clásicos <i>probabilísticos</i>. Peter Shor leyó el artículo de Simon y se preguntó: ¿y si en vez de un periodo XOR busco un periodo normal (módulo N)? Semanas después nació el algoritmo de factorización.</p>
<h2>Esquema</h2>
<ol><li>Superposición en el registro de entrada, oráculo que escribe f(x) en un segundo registro.</li><li>Medir el segundo registro deja la entrada en (|x₀⟩ + |x₀⊕s⟩)/√2.</li><li>H a la entrada y medir: obtienes un y con <span class="math">y·s = 0 mod 2</span>.</li><li>Repite ~n veces y resuelve el sistema lineal para s.</li></ol>
${box('key', 'Patrón general', 'Superposición → oráculo → medir/interferir → post-procesar clásicamente. Este patrón de "búsqueda de periodo" es el corazón de Shor y del problema del subgrupo oculto.')}`,
        check: { q: '¿Qué algoritmo inspiró directamente a Peter Shor?', o: ['Grover', 'Simon', 'BB84', 'VQE'], a: 1, e: 'El algoritmo de Simon (búsqueda de periodo XOR) inspiró la búsqueda de periodo modular de Shor.' },
      },
      {
        id: '6-5', title: 'Teleportación cuántica', en: 'Quantum teleportation', minutes: 14, tags: 'teleportación bell medición',
        html: () => `
<p>Alice tiene un qubit en un estado desconocido <span class="math">|ψ⟩</span> y quiere enviárselo a Bob. No puede copiarlo (no-clonación) ni medirlo (lo destruiría). Solución (Bennett et al., 1993): ${T('teleportación', 'teleportation')}.</p>
<h2>Ingredientes</h2>
<ul><li>Un par de Bell compartido de antemano (q1 para Alice, q2 para Bob).</li><li>Un canal clásico para enviar 2 bits.</li></ul>
<h2>Protocolo</h2>
<ol><li>Alice entrelaza su qubit q0 con su mitad del par: CNOT q0→q1, luego H q0.</li><li>Alice mide q0 y q1 → obtiene 2 bits (m0, m1).</li><li>Envía los 2 bits a Bob por teléfono/internet.</li><li>Bob corrige: si m1 = 1 aplica X; si m0 = 1 aplica Z. ¡Ahora q2 = |ψ⟩!</li></ol>
${code(`OPENQASM 2.0;
include "qelib1.inc";
qreg q[3]; creg a[1]; creg b[1]; creg r[1];
ry(1.2) q[0];             // estado a teleportar
h q[1]; cx q[1],q[2];     // par de Bell Alice–Bob
cx q[0],q[1]; h q[0];     // Alice: base de Bell
measure q[0] -> a[0];
measure q[1] -> b[0];
if(b==1) x q[2];          // correcciones de Bob
if(a==1) z q[2];
measure q[2] -> r[0];`, 'qasm')}
<p>Versión sin medición intermedia (correcciones como compuertas controladas, "principio de medición diferida"):</p>
${circ('qreg q[3]; ry(1.2) q[0]; h q[1]; cx q[1],q[2]; cx q[0],q[1]; h q[0]; cx q[1],q[2]; cz q[0],q[2];', { caption: 'q2 termina en RY(1.2)|0⟩ (≈ 0.825|0⟩ + 0.565|1⟩). Abre el laboratorio de teleportación para verlo paso a paso.' })}
${box('warn', 'Lo que NO es', 'No transporta materia ni viaja más rápido que la luz: sin los 2 bits clásicos, Bob tiene ruido aleatorio. Y el estado original de Alice se destruye (no hay copia).')}
${box('info', 'En el mundo real', 'Se ha teleportado entre islas canarias (143 km, 2012), desde tierra al satélite chino Micius (1 400 km, 2017) y es la base de las redes cuánticas y de la comunicación entre módulos de futuras computadoras cuánticas.')}`,
        check: { q: '¿Cuántos bits clásicos debe enviar Alice a Bob en la teleportación?', o: ['0', '1', '2', 'Infinitos'], a: 2, e: 'Los resultados de medir sus dos qubits (2 bits) indican a Bob qué corrección aplicar.' },
      },
      {
        id: '6-6', title: 'Codificación superdensa', en: 'Superdense coding', minutes: 9, tags: 'superdensa 2 bits',
        html: () => `
<p>Lo inverso a la teleportación: enviar <b>2 bits clásicos</b> transmitiendo <b>1 solo qubit</b> (Bennett y Wiesner, 1992).</p>
<ol><li>Alice y Bob comparten un par de Bell |Φ⁺⟩.</li><li>Alice codifica 2 bits aplicando a su qubit: 00 → I, 10 → X, 01 → Z, 11 → X y Z.</li><li>Alice envía su qubit a Bob.</li><li>Bob aplica CNOT + H y mide: obtiene los 2 bits.</li></ol>
${circ('qreg q[2]; h q[0]; cx q[0],q[1]; x q[0]; z q[0]; cx q[0],q[1]; h q[0];', { caption: 'Alice envía "11" (aplica X y Z). Bob decodifica y obtiene |11⟩ con 100 %.' })}
${box('key', 'Teleportación vs. superdensa', '<b>Teleportación</b>: 1 par de Bell + 2 bits clásicos → 1 qubit.<br><b>Superdensa</b>: 1 par de Bell + 1 qubit → 2 bits clásicos.<br>El entrelazamiento compartido es la "moneda" que se gasta en ambos.')}`,
        check: { q: 'En la codificación superdensa, ¿cuántos qubits viajan de Alice a Bob para enviar 2 bits?', o: ['1', '2', '4', '0'], a: 0, e: 'Solo viaja el qubit de Alice; el otro ya estaba con Bob desde antes.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 7, icon: '🚀', level: 3,
    title: 'Algoritmos avanzados', en: 'Advanced algorithms',
    desc: 'Transformada cuántica de Fourier, estimación de fase, el algoritmo de Shor, Grover y la amplificación de amplitud.',
    goals: ['Construir la QFT.', 'Entender cómo Shor reduce factorizar a encontrar un periodo.', 'Implementar Grover y calcular el número óptimo de iteraciones.'],
    lessons: [
      {
        id: '7-1', title: 'Transformada cuántica de Fourier (QFT)', en: 'Quantum Fourier Transform', minutes: 14, tags: 'qft fourier',
        html: () => `
<p>La transformada de Fourier descompone una señal en frecuencias. La ${T('QFT', 'Quantum Fourier Transform')} hace lo mismo con las amplitudes de un estado:</p>
${eq('QFT|x⟩ = (1/√N) Σ<sub>k</sub> e<sup>2πi·xk/N</sup> |k⟩, &nbsp; N = 2ⁿ')}
<p>Convierte información codificada en la <b>base computacional</b> en información codificada en <b>fases</b> (y viceversa con la QFT inversa).</p>
<h2>Eficiencia asombrosa</h2>
<ul><li>FFT clásica: <span class="math">O(n·2ⁿ)</span> operaciones.</li><li>QFT: <span class="math">O(n²)</span> compuertas (H + fases controladas + SWAPs).</li></ul>
<p>Ojo: no puedes leer todas las amplitudes del resultado. La QFT sirve como <b>pieza</b> dentro de otros algoritmos (estimación de fase, Shor).</p>
<h2>Circuito de 3 qubits</h2>
${circ('qreg q[3]; x q[0]; x q[2]; h q[2]; cp(pi/2) q[1],q[2]; cp(pi/4) q[0],q[2]; h q[1]; cp(pi/2) q[0],q[1]; h q[0]; swap q[0],q[2];', { caption: 'QFT de |5⟩ = |101⟩: todas las amplitudes tienen la misma magnitud; la información está en las fases (míralas en el compositor, columna "fase").' })}
${code(`from qiskit.circuit.library import QFTGate
from qiskit import QuantumCircuit

qc = QuantumCircuit(3)
qc.x([0, 2])                    # |5⟩
qc.append(QFTGate(3), range(3)) # QFTGate(3).inverse() = QFT inversa
print(qc.decompose().draw())`)}
${box('info', 'Patrón de la QFT', 'Para cada qubit (del más significativo al menos): H y luego fases controladas P(π/2), P(π/4), P(π/8)… desde los qubits siguientes. Al final, SWAPs para invertir el orden.')}`,
        check: { q: '¿Cuántas compuertas necesita la QFT sobre n qubits?', o: ['O(2ⁿ)', 'O(n²)', 'O(n·2ⁿ)', 'O(1)'], a: 1, e: 'n Hadamards + n(n−1)/2 fases controladas + swaps: O(n²).' },
      },
      {
        id: '7-2', title: 'Estimación de fase (QPE)', en: 'Quantum Phase Estimation', minutes: 13, tags: 'qpe estimación de fase autovalor',
        html: () => `
<p>Si <span class="math">U|u⟩ = e<sup>2πiφ</sup>|u⟩</span>, la ${T('estimación de fase', 'phase estimation')} calcula φ con t bits de precisión. Es una subrutina de Shor, de la química cuántica y de HHL.</p>
<h2>Cómo funciona</h2>
<ol><li>t qubits "contadores" en superposición (H) y el registro objetivo en |u⟩.</li><li>El contador k controla <span class="math">U<sup>2ᵏ</sup></span> → por phase kickback cada contador acumula fase <span class="math">2π·2ᵏφ</span>.</li><li>El registro contador queda en la QFT de φ. Aplicamos QFT inversa.</li><li>Medimos: obtenemos φ·2ᵗ en binario.</li></ol>
${circ('qreg q[4]; h q[0]; h q[1]; h q[2]; x q[3]; cp(pi/4) q[0],q[3]; cp(pi/2) q[1],q[3]; cp(pi) q[2],q[3]; swap q[0],q[2]; h q[0]; cp(-pi/2) q[0],q[1]; h q[1]; cp(-pi/4) q[0],q[2]; cp(-pi/2) q[1],q[2]; h q[2];', { caption: 'Estimamos la fase de T (φ = 1/8) con 3 contadores. Los contadores q2q1q0 dan 001 = 1 → φ = 1/2³ = 1/8 ✔. (q3 = autoestado |1⟩).' })}
${box('key', 'Por qué es tan importante', 'Encontrar autovalores es encontrar energías (química), periodos (Shor) o resolver sistemas lineales (HHL). Muchos algoritmos con ventaja exponencial son "QPE disfrazada".')}`,
        check: { q: 'En la QPE con 3 qubits contadores mides 110. ¿Qué fase estimaste?', o: ['6', '0.75 (6/8)', '0.110', '1/6'], a: 1, e: 'φ ≈ resultado/2ᵗ = 6/8 = 0.75.' },
      },
      {
        id: '7-3', title: 'El algoritmo de Shor', en: "Shor's algorithm", minutes: 16, tags: 'shor factorización rsa periodo',
        html: () => `
<p>En 1994, <b>Peter Shor</b> (Bell Labs) demostró que una computadora cuántica puede ${T('factorizar', 'factor')} enteros en tiempo polinomial. Toda la seguridad de RSA se basa en que eso es difícil.</p>
<h2>La idea: factorizar = encontrar un periodo</h2>
<ol><li>Elige un número aleatorio <i>a</i> < N con gcd(a, N) = 1.</li><li>La función <span class="math">f(x) = aˣ mod N</span> es periódica. Encuentra su periodo <i>r</i> (<b>paso cuántico</b>).</li><li>Si r es par, los factores son <span class="math">gcd(a<sup>r/2</sup> ± 1, N)</span> (paso clásico).</li></ol>
<h2>Ejemplo: N = 15, a = 7</h2>
<table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>7ˣ mod 15</th><td>1</td><td>7</td><td>4</td><td>13</td><td>1</td><td>7</td><td>4</td><td>13</td></tr></table>
<p>Periodo r = 4. Entonces <span class="math">7² = 49</span>: gcd(48, 15) = <b>3</b> y gcd(50, 15) = <b>5</b>. ¡15 = 3 × 5!</p>
<h2>¿Dónde entra lo cuántico?</h2>
<p>Encontrar r clásicamente para N de 2048 bits es intratable. La parte cuántica es una <b>estimación de fase</b> del operador <span class="math">U|y⟩ = |a·y mod N⟩</span>, cuyos autovalores son <span class="math">e<sup>2πi·s/r</sup></span>. La QPE da s/r, y con fracciones continuas se obtiene r.</p>
${box('tip', 'Pruébalo', 'En el <a href="#/lab/cripto">laboratorio de criptografía</a> puedes elegir N y a, ver la función periódica y obtener los factores como lo haría Shor. Y con Qiskit: <code>python ejemplos/12_shor_15.py</code> ejecuta el algoritmo completo (QPE + fracciones continuas) para N = 15 y N = 21.')}
<h2>¿Cuándo romperá RSA?</h2>
<p>Factorizar RSA-2048 requiere miles de <b>qubits lógicos</b> (con corrección de errores). Las estimaciones han bajado de ~20 millones de qubits físicos (Gidney y Ekerå, 2019) a menos de 1 millón (Gidney, 2025) durante aproximadamente una semana. El hardware actual tiene del orden de cientos a miles de qubits físicos ruidosos. Las estimaciones de cuándo llegará ("Q-Day") varían, pero gobiernos y empresas ya están migrando (módulo 8).</p>
${box('warn', 'El récord "real"', 'Las demostraciones de Shor en hardware solo han factorizado números diminutos (15, 21, 35) y a menudo con "trampas" que usan la respuesta conocida para simplificar el circuito. Desconfía de titulares que digan "computadora cuántica rompe RSA".')}`,
        check: { q: 'Con N = 15 y a = 2, el periodo de 2ˣ mod 15 es 4 (1, 2, 4, 8, 1…). ¿Qué factores obtienes?', o: ['3 y 5', '2 y 7', '1 y 15', 'No funciona'], a: 0, e: '2² = 4: gcd(3, 15) = 3 y gcd(5, 15) = 5.' },
      },
      {
        id: '7-4', title: 'El algoritmo de Grover', en: "Grover's algorithm", minutes: 15, tags: 'grover búsqueda amplificación',
        html: () => `
<p><b>Lov Grover</b> (1996): buscar un elemento marcado entre N sin estructura.</p>
<ul><li>Clásicamente: ~N/2 consultas en promedio.</li><li>Cuánticamente: ~<span class="math">(π/4)√N</span> consultas. Para N = 1 000 000: ~785 en lugar de ~500 000.</li></ul>
<h2>Dos pasos repetidos</h2>
<ol><li><b>Oráculo</b>: invierte el signo de la amplitud del elemento marcado.</li><li><b>Difusión</b> (inversión sobre la media): cada amplitud a → 2·media − a. La amplitud marcada (negativa) queda muy por encima de la media y crece; las demás bajan.</li></ol>
${circ('qreg q[2]; h q; cz q[0],q[1]; h q; x q; cz q[0],q[1]; x q; h q;', { caption: 'Grover con 2 qubits buscando |11⟩: una sola iteración da 100 %. Oráculo = CZ; difusión = H·X·CZ·X·H.' })}
<h2>Geometría</h2>
<p>Grover es una <b>rotación</b> en un plano 2D formado por "el estado buscado" y "todo lo demás". Cada iteración gira el estado un ángulo 2θ con <span class="math">sen θ = 1/√N</span>. ¡Por eso, si te pasas de iteraciones, la probabilidad <b>vuelve a bajar</b>!</p>
${box('tip', 'Visualízalo', 'El <a href="#/lab/grover">laboratorio de Grover</a> muestra las barras de amplitud, la media y cómo se amplifica la respuesta iteración a iteración.')}
${box('warn', 'Límites', 'La aceleración es cuadrática, no exponencial, y está demostrado que es óptima (BBBV, 1997). Además, cargar una base de datos clásica en la computadora cuántica cuesta O(N), así que Grover sirve sobre todo cuando el oráculo es una <i>función</i> que se calcula, no una tabla.')}`,
        check: { q: 'Para N = 16 elementos, ¿cuántas iteraciones de Grover son óptimas aproximadamente?', o: ['1', '3', '8', '16'], a: 1, e: '(π/4)·√16 = π ≈ 3.14 → 3 iteraciones.' },
      },
      {
        id: '7-5', title: 'Más allá: amplificación, simulación y HHL', en: 'Beyond: amplitude amplification, simulation, HHL', minutes: 11, tags: 'hhl simulación hamiltoniana caminatas',
        html: () => `
<table><tr><th>Algoritmo</th><th>Qué hace</th><th>Ventaja</th></tr>
<tr><td>Amplificación de amplitud</td><td>Generaliza Grover a cualquier algoritmo con probabilidad de éxito p</td><td>1/√p repeticiones en vez de 1/p</td></tr>
<tr><td>Estimación de amplitud</td><td>Estima p con precisión ε</td><td>O(1/ε) vs O(1/ε²): Monte Carlo cuadráticamente más rápido (finanzas)</td></tr>
<tr><td>Simulación hamiltoniana</td><td>Evoluciona e<sup>−iHt</sup> (Trotter, qubitization)</td><td>Exponencial para química y materiales</td></tr>
<tr><td>HHL (2009)</td><td>Resuelve sistemas lineales Ax = b</td><td>Exponencial con muchas condiciones (matriz dispersa, bien condicionada, solo se necesitan propiedades de x)</td></tr>
<tr><td>Caminatas cuánticas</td><td>Versión cuántica de los paseos aleatorios</td><td>Polinomial/exponencial en problemas de grafos</td></tr>
<tr><td>Algoritmos variacionales</td><td>VQE, QAOA (módulo 10)</td><td>Heurística, pensada para hardware NISQ</td></tr></table>
${box('key', 'Regla práctica para evaluar "ventaja cuántica"', 'Pregunta siempre: (1) ¿cuál es el mejor algoritmo clásico conocido?, (2) ¿cuánto cuesta cargar los datos?, (3) ¿cuánto cuesta leer el resultado?, (4) ¿cuántos qubits lógicos y compuertas T necesita? Muchas propuestas "exponenciales" se desinflan con estas preguntas (por ejemplo, la "decuantización" de Ewin Tang en 2018 para sistemas de recomendación).')}
<p>Para profundizar, el <i>Quantum Algorithm Zoo</i> (quantumalgorithmzoo.org) de Stephen Jordan cataloga cientos de algoritmos cuánticos.</p>`,
        check: { q: '¿Qué ventaja ofrece la estimación de amplitud sobre Monte Carlo clásico?', o: ['Exponencial', 'Cuadrática', 'Ninguna', 'Lineal'], a: 1, e: 'Error ε con O(1/ε) consultas frente a O(1/ε²) del muestreo clásico.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 8, icon: '🔐', level: 2,
    title: 'Criptografía y comunicaciones cuánticas', en: 'Quantum cryptography & communication',
    desc: 'Qué rompe la cuántica, "cosechar ahora, descifrar después", criptografía post-cuántica (ML-KEM, ML-DSA), BB84, E91, QRNG, internet cuántico y hashes.',
    goals: ['Saber qué algoritmos criptográficos están en riesgo y cuáles no.', 'Planificar una migración post-cuántica.', 'Explicar BB84 y por qué detecta espías.'],
    lessons: [
      {
        id: '8-1', title: 'Criptografía actual vs. computación cuántica', en: 'Today\'s crypto vs quantum', minutes: 12, tags: 'rsa ecc aes sha shor grover',
        html: () => `
<table><tr><th>Algoritmo</th><th>Uso</th><th>Ataque cuántico</th><th>Impacto</th></tr>
<tr><td>RSA</td><td>Firmas, intercambio de claves</td><td>Shor</td><td>🔴 <b>Roto</b></td></tr>
<tr><td>ECC (ECDH, ECDSA, Ed25519)</td><td>TLS, Bitcoin, SSH</td><td>Shor (logaritmo discreto)</td><td>🔴 <b>Roto</b> (incluso antes que RSA)</td></tr>
<tr><td>Diffie-Hellman</td><td>Intercambio de claves</td><td>Shor</td><td>🔴 <b>Roto</b></td></tr>
<tr><td>AES-128</td><td>Cifrado simétrico</td><td>Grover</td><td>🟡 Seguridad efectiva 64 bits → usar AES-256</td></tr>
<tr><td>AES-256</td><td>Cifrado simétrico</td><td>Grover</td><td>🟢 Seguro (128 bits efectivos)</td></tr>
<tr><td>SHA-256 / SHA-3</td><td>Hashes</td><td>Grover / BHT</td><td>🟢 Seguro (preimagen 2¹²⁸)</td></tr></table>
${box('key', 'Resumen', 'La criptografía de <b>clave pública</b> actual (RSA, ECC) cae ante Shor. La <b>simétrica</b> y los <b>hashes</b> sobreviven duplicando el tamaño de clave/salida.')}
<h2>¿Por qué Shor rompe ECC?</h2>
<p>ECC se basa en el problema del logaritmo discreto en curvas elípticas. Shor también lo resuelve (es otro problema de "subgrupo oculto"). Una clave ECC de 256 bits requiere menos qubits lógicos que RSA-2048, por lo que podría caer antes.</p>
${box('info', 'Bitcoin y blockchains', 'Las firmas ECDSA/Schnorr de Bitcoin serían vulnerables: con la clave pública expuesta, Shor obtiene la clave privada. Las direcciones que nunca han revelado su clave pública (solo el hash) tienen más margen. La minería (SHA-256) solo se acelera cuadráticamente con Grover.')}`,
        check: { q: '¿Qué ocurre con AES-256 frente a una computadora cuántica?', o: ['Se rompe con Shor', 'Sigue siendo seguro (≈128 bits efectivos por Grover)', 'Se rompe en segundos', 'Pasa a 32 bits'], a: 1, e: 'Grover reduce a la mitad los bits de seguridad: 256 → 128, que sigue siendo inalcanzable.' },
      },
      {
        id: '8-2', title: '"Cosechar ahora, descifrar después" y la migración', en: 'Harvest now, decrypt later', minutes: 10, tags: 'hndl migración nist cronograma',
        html: () => `
<p>Un atacante puede <b>grabar hoy</b> tráfico cifrado (TLS, VPN) y guardarlo hasta tener una computadora cuántica suficiente. Esto se llama ${T('cosechar ahora, descifrar después', 'harvest now, decrypt later — HNDL')}.</p>
<h2>Teorema de Mosca</h2>
${eq('Si &nbsp; X + Y > Z &nbsp; → &nbsp; tienes un problema')}
<ul><li><b>X</b>: cuántos años deben seguir secretos tus datos (historiales médicos: décadas).</li><li><b>Y</b>: cuántos años tardarás en migrar tus sistemas.</li><li><b>Z</b>: años hasta que exista una computadora cuántica criptográficamente relevante (CRQC).</li></ul>
<h2>Cronograma oficial</h2>
<table><tr><th>Año</th><th>Hito</th></tr>
<tr><td>2016</td><td>NIST abre la convocatoria de criptografía post-cuántica (PQC)</td></tr>
<tr><td>2022</td><td>NIST selecciona Kyber, Dilithium, Falcon y SPHINCS+</td></tr>
<tr><td>Ago 2024</td><td>Se publican los estándares FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) y FIPS 205 (SLH-DSA)</td></tr>
<tr><td>Mar 2025</td><td>NIST selecciona HQC como KEM de respaldo (basado en códigos)</td></tr>
<tr><td>2030</td><td>Propuesta de NIST (IR 8547): RSA/ECC de 112 bits en desuso</td></tr>
<tr><td>2035</td><td>Propuesta de NIST: RSA/ECC prohibidos en sistemas federales de EE. UU.</td></tr></table>
<h2>Plan de migración para una empresa</h2>
<ol><li><b>Inventario criptográfico</b>: ¿dónde se usa RSA/ECC? (TLS, VPN, firmas de código, PKI, bases de datos, IoT).</li><li><b>Prioriza</b> datos con larga vida y sistemas difíciles de actualizar.</li><li><b>Cripto-agilidad</b>: diseña para poder cambiar algoritmos sin reescribir todo.</li><li><b>Híbrido</b>: combina clásico + PQC (ej. X25519 + ML-KEM-768) durante la transición.</li><li>Prueba rendimiento: las claves y firmas PQC son más grandes.</li></ol>`,
        check: { q: 'Tus datos deben ser secretos 15 años, migrar te toma 5 y crees que una CRQC llegará en 12. ¿Qué dice Mosca?', o: ['Estás a salvo', 'Tienes un problema: 15 + 5 > 12', 'No aplica', 'Debes esperar'], a: 1, e: 'X + Y = 20 > Z = 12: los datos cosechados hoy serán descifrables mientras aún deberían ser secretos.' },
      },
      {
        id: '8-3', title: 'Criptografía post-cuántica (PQC)', en: 'Post-quantum cryptography', minutes: 14, tags: 'pqc ml-kem kyber dilithium lattice retículos',
        html: () => `
<p>La ${T('criptografía post-cuántica', 'post-quantum cryptography')} es criptografía <b>clásica</b> (corre en tu laptop) basada en problemas que se cree difíciles incluso para computadoras cuánticas. <b>No</b> necesita hardware cuántico.</p>
<h2>Los estándares del NIST</h2>
<table><tr><th>Estándar</th><th>Nombre original</th><th>Tipo</th><th>Base matemática</th></tr>
<tr><td>FIPS 203 · <b>ML-KEM</b></td><td>CRYSTALS-Kyber</td><td>Encapsulación de claves</td><td>Retículos (Module-LWE)</td></tr>
<tr><td>FIPS 204 · <b>ML-DSA</b></td><td>CRYSTALS-Dilithium</td><td>Firma digital</td><td>Retículos</td></tr>
<tr><td>FIPS 205 · <b>SLH-DSA</b></td><td>SPHINCS+</td><td>Firma digital</td><td>Solo funciones hash</td></tr>
<tr><td>FIPS 206 (borrador) · <b>FN-DSA</b></td><td>Falcon</td><td>Firma compacta</td><td>Retículos NTRU</td></tr>
<tr><td>Por estandarizar · <b>HQC</b></td><td>HQC</td><td>Encapsulación</td><td>Códigos correctores</td></tr></table>
<h2>¿Qué es un problema de retículos?</h2>
<p>Imagina una malla de puntos en 500 dimensiones. <b>Learning With Errors (LWE)</b>: te dan ecuaciones lineales con un pequeño error aleatorio añadido; recuperar la solución es muy difícil. Sin el error sería álgebra de secundaria; con el error, nadie conoce un algoritmo eficiente, ni clásico ni cuántico.</p>
<h2>Tamaños (aprox.)</h2>
<table><tr><th>Algoritmo</th><th>Clave pública</th><th>Firma / texto cifrado</th></tr>
<tr><td>ECDH X25519</td><td>32 B</td><td>32 B</td></tr><tr><td>ML-KEM-768</td><td>1 184 B</td><td>1 088 B</td></tr>
<tr><td>Ed25519</td><td>32 B</td><td>64 B</td></tr><tr><td>ML-DSA-65</td><td>1 952 B</td><td>3 309 B</td></tr><tr><td>SLH-DSA-128s</td><td>32 B</td><td>7 856 B</td></tr></table>
<h2>Ya lo estás usando</h2>
<p>Chrome, Firefox, Cloudflare y otros ya negocian por defecto el intercambio híbrido <b>X25519MLKEM768</b> en TLS 1.3. Signal usa PQXDH y Apple iMessage usa PQ3. OpenSSL 3.5 incluye ML-KEM, ML-DSA y SLH-DSA.</p>
${code(`# pip install kyber-py   (Python puro: ideal para aprender, NO para producción)
from kyber_py.ml_kem import ML_KEM_768

clave_publica, clave_privada = ML_KEM_768.keygen()            # Bob publica su clave
secreto_alice, texto_cifrado = ML_KEM_768.encaps(clave_publica)  # Alice encapsula un secreto
secreto_bob = ML_KEM_768.decaps(clave_privada, texto_cifrado)    # Bob lo recupera
print(secreto_alice == secreto_bob)                           # True -> clave compartida
print(len(clave_publica), len(texto_cifrado))                 # 1184 1088 bytes`)}
${box('tip', 'Ejemplo completo', 'Ejecuta <code>python ejemplos/09_pqc_mlkem.py</code>: intercambio de claves ML-KEM-768, derivación de claves de sesión, detección de manipulación y firma digital con ML-DSA-65. En producción usa implementaciones auditadas y en tiempo constante: <b>OpenSSL 3.5+</b>, <b>liboqs</b> (Open Quantum Safe), BoringSSL o AWS-LC.')}
${code(`# Con OpenSSL 3.5+
openssl genpkey -algorithm ML-KEM-768 -out kem.key
openssl genpkey -algorithm ML-DSA-65 -out firma.key
openssl list -kem-algorithms`, 'bash')}`,
        check: { q: '¿La criptografía post-cuántica necesita una computadora cuántica para funcionar?', o: ['Sí, siempre', 'No, corre en computadoras clásicas', 'Solo para descifrar', 'Solo en satélites'], a: 1, e: 'PQC son algoritmos clásicos resistentes a ataques cuánticos. QKD es lo que sí usa física cuántica.' },
      },
      {
        id: '8-4', title: 'Distribución cuántica de claves: BB84', en: 'Quantum Key Distribution: BB84', minutes: 14, tags: 'bb84 qkd bennett brassard',
        html: () => `
<p>${T('QKD', 'Quantum Key Distribution')} usa la física (no la matemática) para que Alice y Bob compartan una clave secreta. Si alguien espía, las leyes cuánticas lo delatan. <b>BB84</b> fue propuesto por <b>Charles Bennett</b> y <b>Gilles Brassard</b> en 1984.</p>
<h2>Protocolo</h2>
<ol><li>Alice genera bits aleatorios y, para cada uno, elige al azar una base: <b>+</b> (Z: 0 = ↑, 1 = →) o <b>×</b> (X: 0 = ↗, 1 = ↖).</li>
<li>Envía un fotón por bit.</li>
<li>Bob mide cada fotón en una base aleatoria.</li>
<li>Por un canal público comparan <b>solo las bases</b> (no los bits) y se quedan con los bits donde coincidieron (~50 %). Esto es el "sifting".</li>
<li>Sacrifican una parte para estimar la tasa de error (QBER).</li></ol>
<h2>¿Y si Eve espía?</h2>
<p>Eve no sabe la base. Si mide en la base equivocada (50 % de las veces), altera el fotón, y Bob obtiene un error con probabilidad 50 % en esos casos. Resultado: <b>~25 % de errores</b> en la clave filtrada. Sin Eve, los errores son solo los del ruido del canal (típicamente < 5 %).</p>
${box('key', 'La seguridad viene de dos leyes', '1) Medir en una base perturba los estados de la otra base. 2) No-clonación: Eve no puede copiar el fotón para medirlo después con calma.')}
${box('tip', 'Simúlalo', 'En el <a href="#/lab/bb84">laboratorio BB84</a> puedes activar a Eve y ver cómo el QBER salta al ~25 %.')}
${code(`from qiskit import QuantumCircuit

def enviar_bit(bit: int, base_alice: str, base_bob: str) -> QuantumCircuit:
    qc = QuantumCircuit(1, 1)
    if bit: qc.x(0)
    if base_alice == "X": qc.h(0)       # Alice codifica en base X
    if base_bob == "X": qc.h(0)         # Bob mide en base X
    qc.measure(0, 0)
    return qc`)}
<h2>Limitaciones prácticas</h2>
<ul><li>Distancia limitada por pérdidas en fibra (~100–400 km) sin repetidores cuánticos.</li><li>Necesita un canal clásico <b>autenticado</b> (con… criptografía clásica o PQC).</li><li>Hardware caro y ataques a implementaciones (detectores cegados).</li><li>Agencias como la NSA (EE. UU.) y el NCSC (Reino Unido) recomiendan priorizar PQC sobre QKD.</li></ul>`,
        check: { q: 'En BB84, si Eve intercepta y reenvía todos los fotones, ¿qué tasa de error aparece en la clave filtrada?', o: ['0 %', '~25 %', '~50 %', '100 %'], a: 1, e: 'Eve elige mal la base el 50 % de las veces y, en esos casos, Bob falla el 50 %: 0.5 × 0.5 = 25 %.' },
      },
      {
        id: '8-5', title: 'E91, QRNG y el internet cuántico', en: 'E91, QRNG & quantum internet', minutes: 11, tags: 'e91 ekert qrng internet cuántico repetidor micius',
        html: () => `
<h2>E91 (Artur Ekert, 1991)</h2>
<p>QKD basado en <b>entrelazamiento</b>: una fuente envía pares de Bell a Alice y Bob. Miden en bases aleatorias. Parte de los resultados se usa para comprobar la <b>desigualdad de Bell</b>: si se viola, no hay espía (ni un fabricante tramposo). Esto lleva a la QKD "independiente del dispositivo".</p>
<h2>QRNG: números realmente aleatorios</h2>
<p>Los generadores de software son pseudoaleatorios (deterministas). Un ${T('QRNG', 'Quantum Random Number Generator')} mide un proceso cuántico (H + medida, o un fotón en un divisor de haz) y obtiene aleatoriedad fundamental. Ya hay chips QRNG en algunos teléfonos y servicios en la nube.</p>
${circ('qreg q[4]; h q;', { caption: 'Un QRNG de 4 bits: cada shot da un número del 0 al 15 con probabilidad uniforme.' })}
<h2>El internet cuántico</h2>
<table><tr><th>Etapa</th><th>Capacidad</th></tr>
<tr><td>1. Nodos de confianza</td><td>QKD punto a punto con relés que conocen la clave (redes en China, Europa: EuroQCI)</td></tr>
<tr><td>2. Preparar y medir</td><td>QKD de extremo a extremo</td></tr>
<tr><td>3. Distribución de entrelazamiento</td><td>Requiere <b>repetidores cuánticos</b> (memorias cuánticas + intercambio de entrelazamiento)</td></tr>
<tr><td>4. Computación distribuida</td><td>Conectar computadoras cuánticas, computación ciega en la nube</td></tr></table>
${box('info', 'Hitos', '2016: lanzamiento del satélite chino <b>Micius</b>. 2017: distribución de entrelazamiento a 1 200 km y videollamada con clave cuántica Pekín–Viena. Desde entonces: redes metropolitanas en varias ciudades y pruebas de memorias cuánticas en fibra.')}`,
        check: { q: '¿Qué diferencia a E91 de BB84?', o: ['E91 no usa fotones', 'E91 usa pares entrelazados y verifica la desigualdad de Bell', 'E91 es clásico', 'No hay diferencia'], a: 1, e: 'E91 distribuye pares de Bell y usa la violación de Bell como prueba de seguridad.' },
      },
      {
        id: '8-6', title: 'Hashes y Grover: ¿está en riesgo SHA-256?', en: 'Hashes vs Grover', minutes: 9, tags: 'hash sha256 grover colisión',
        html: () => `
<p>Una ${T('función hash', 'hash function')} convierte cualquier dato en una "huella" de tamaño fijo (SHA-256: 256 bits). Debe ser resistente a:</p>
<table><tr><th>Propiedad</th><th>Ataque clásico</th><th>Ataque cuántico</th><th>SHA-256</th></tr>
<tr><td>Preimagen (dado h, encontrar m)</td><td>2²⁵⁶</td><td>Grover: 2¹²⁸</td><td>🟢 Seguro</td></tr>
<tr><td>Colisión (m₁ ≠ m₂ con mismo hash)</td><td>2¹²⁸ (cumpleaños)</td><td>BHT teórico: 2⁸⁵, pero con enorme memoria cuántica</td><td>🟢 Seguro en la práctica</td></tr></table>
<p>Por eso SLH-DSA (SPHINCS+), basado solo en hashes, es la apuesta "conservadora" de la PQC: su seguridad depende únicamente de que los hashes sean buenos.</p>
${box('tip', 'Experimenta', 'En el <a href="#/lab/cripto">laboratorio de criptografía</a> calcula SHA-256 de cualquier texto, observa el efecto avalancha (un carácter cambia ~50 % de los bits) y compara el costo de fuerza bruta clásica vs. Grover.')}
${box('info', 'Grover es difícil de paralelizar', 'Grover necesita ejecutar ~2¹²⁸ iteraciones <b>en serie</b>. Repartirlo en M máquinas solo acelera √M. Incluso con hardware perfecto, romper AES-128 con Grover tardaría muchísimo más que la vida del universo con relojes realistas, lo que hace que AES-128 siga siendo razonable a corto plazo, aunque se recomienda AES-256.')}`,
        check: { q: '¿Qué familia de firmas post-cuánticas se basa únicamente en funciones hash?', o: ['ML-KEM', 'SLH-DSA (SPHINCS+)', 'RSA', 'ECDSA'], a: 1, e: 'SLH-DSA es una firma basada en hashes, considerada muy conservadora.' },
      },
    ],
  });
})();
