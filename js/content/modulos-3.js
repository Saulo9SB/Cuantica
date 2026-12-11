/* Módulos 9–12: Hardware y errores, variacionales y QML, historia, carrera */
(function () {
  const { code, miniCircuit: circ } = UI;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const eq = (s) => `<div class="eq">${s}</div>`;
  const T = (es, en) => `<b>${es}</b> <span class="en">(${en})</span>`;
  const M = QC.modules;

  /* =============================================================== */
  M.push({
    id: 9, icon: '🔧', level: 3,
    title: 'Hardware, ruido y corrección de errores', en: 'Hardware, noise & error correction',
    desc: 'Cómo se construye un qubit, las plataformas que compiten, decoherencia, la era NISQ, códigos correctores y qubits lógicos.',
    goals: ['Comparar plataformas de hardware.', 'Interpretar T1, T2 y fidelidades.', 'Entender cómo un código protege la información cuántica.'],
    lessons: [
      {
        id: '9-1', title: '¿Cómo se construye un qubit?', en: 'Building a qubit', minutes: 10, tags: 'divincenzo criterios hardware',
        html: () => `
<p>En 2000, <b>David DiVincenzo</b> enumeró los requisitos de una computadora cuántica práctica:</p>
<ol><li>Qubits bien definidos y <b>escalables</b>.</li><li>Poder <b>inicializarlos</b> en |0⟩.</li><li>Tiempos de <b>coherencia</b> mucho mayores que el tiempo de una compuerta.</li><li>Un conjunto <b>universal</b> de compuertas.</li><li><b>Medición</b> de qubits individuales.</li><li>(Para comunicación) convertir qubits estacionarios en "voladores" (fotones) y transmitirlos.</li></ol>
<h2>El gran dilema</h2>
<p>Un qubit debe estar <b>aislado</b> del entorno (para no perder su estado) pero también <b>controlable</b> (para aplicarle compuertas y medirlo). Cada plataforma resuelve este conflicto de manera diferente.</p>
${box('analogy', 'Analogía', 'Es como intentar escribir en una pompa de jabón: necesitas tocarla para escribir, pero cada toque puede reventarla.')}
<h2>Una computadora superconductora por dentro</h2>
<ul><li><b>Refrigerador de dilución</b>: el famoso "candelabro dorado", enfría el chip a ~10–15 milikelvin (más frío que el espacio exterior).</li><li><b>Chip</b>: circuitos de aluminio/niobio con uniones Josephson (el elemento no lineal que convierte un oscilador en qubit).</li><li><b>Electrónica de control</b>: generadores de pulsos de microondas a temperatura ambiente, cables coaxiales filtrados.</li><li><b>Lectura</b>: resonadores acoplados y amplificadores cuánticos.</li></ul>`,
        check: { q: '¿Cuál es el dilema central del hardware cuántico?', o: ['Los qubits son demasiado grandes.', 'Hay que aislar los qubits del entorno y a la vez poder controlarlos.', 'No hay suficiente electricidad.', 'Los qubits no se pueden medir.'], a: 1, e: 'El aislamiento protege la coherencia; el control exige interacción. Equilibrarlos es el gran reto de ingeniería.' },
      },
      {
        id: '9-2', title: 'Plataformas de hardware', en: 'Hardware platforms', minutes: 14, tags: 'superconductores iones átomos fotónica espín topológico',
        html: () => `
<table><tr><th>Plataforma</th><th>Ventajas</th><th>Desventajas</th><th>Empresas</th></tr>
<tr><td><b>Superconductores</b></td><td>Compuertas muy rápidas (ns), fabricación tipo chip, ecosistema maduro</td><td>Necesitan ~10 mK, conectividad limitada a vecinos, coherencia de ~100–300 µs</td><td>IBM, Google, Rigetti, IQM, Alice & Bob</td></tr>
<tr><td><b>Iones atrapados</b></td><td>Fidelidades récord (>99.9 % en 2 qubits), todos-con-todos, coherencia de segundos</td><td>Compuertas lentas (µs–ms), difícil escalar a miles</td><td>Quantinuum, IonQ, AQT</td></tr>
<tr><td><b>Átomos neutros</b></td><td>Miles de átomos con pinzas ópticas, reconfigurables, buenos para corrección de errores</td><td>Compuertas más lentas, pérdida de átomos</td><td>QuEra, Pasqal, Atom Computing, Infleqtion</td></tr>
<tr><td><b>Fotónica</b></td><td>Temperatura ambiente (en parte), ideal para redes, rápida</td><td>Los fotones no interactúan fácilmente; pérdidas</td><td>PsiQuantum, Xanadu, Quandela</td></tr>
<tr><td><b>Espines en silicio</b></td><td>Diminutos, compatibles con fábricas de semiconductores</td><td>Aún pocos qubits, variabilidad</td><td>Intel, Diraq, Quantum Motion</td></tr>
<tr><td><b>Topológicos</b></td><td>Protección intrínseca contra errores (en teoría)</td><td>Aún en etapa experimental y debatida</td><td>Microsoft (Majorana 1, 2025; Majorana 2, 2026), Nokia Bell Labs</td></tr>
<tr><td><b>Annealers</b></td><td>Miles de qubits para optimización</td><td>No universales (no ejecutan Shor)</td><td>D-Wave</td></tr></table>
${box('key', 'No hay ganador todavía', 'Como en los inicios de la computación (válvulas, relés, transistores), varias tecnologías compiten. Quizá el futuro sea híbrido: procesadores de un tipo conectados por fotones.')}
${box('warn', 'El número de qubits no lo es todo', 'Un chip con 1 000 qubits ruidosos puede ser menos útil que uno con 50 de alta calidad. Mira también: fidelidad de 2 qubits, conectividad, tiempo de coherencia, velocidad y, cada vez más, el número de <b>qubits lógicos</b>.')}`,
        check: { q: '¿Qué plataforma destaca por su conectividad todos-con-todos y altísimas fidelidades, pero con compuertas lentas?', o: ['Superconductores', 'Iones atrapados', 'Fotónica', 'Annealers'], a: 1, e: 'Los iones en una misma trampa pueden interactuar todos entre sí mediante modos vibracionales compartidos.' },
      },
      {
        id: '9-3', title: 'Decoherencia y ruido: la era NISQ', en: 'Decoherence & NISQ', minutes: 12, tags: 't1 t2 decoherencia ruido nisq fidelidad',
        html: () => `
<p>La ${T('decoherencia', 'decoherence')} es la pérdida de información cuántica al interactuar con el entorno. Se caracteriza con dos tiempos:</p>
<div class="grid g2"><div class="card"><h3>T1 — relajación</h3><p class="small">Tiempo en que |1⟩ decae a |0⟩ (pierde energía). Como un péndulo que se detiene.</p></div>
<div class="card"><h3>T2 — desfase</h3><p class="small">Tiempo en que se pierde la fase relativa (la superposición se vuelve mezcla clásica). Siempre T2 ≤ 2·T1.</p></div></div>
<h2>Tipos de errores</h2>
<table><tr><th>Error</th><th>Efecto</th><th>Pauli</th></tr><tr><td>Bit flip</td><td>|0⟩ ↔ |1⟩</td><td>X</td></tr><tr><td>Phase flip</td><td>|+⟩ ↔ |−⟩</td><td>Z</td></tr><tr><td>Ambos</td><td>—</td><td>Y</td></tr>
<tr><td>Despolarizante</td><td>Con probabilidad p, el qubit se vuelve aleatorio</td><td>X, Y o Z al azar</td></tr><tr><td>Lectura</td><td>Mides 0 cuando era 1 (o viceversa)</td><td>—</td></tr><tr><td>Fuga / pérdida</td><td>El qubit sale del subespacio {0,1}</td><td>—</td></tr></table>
<h2>La era NISQ</h2>
<p>En 2018, <b>John Preskill</b> acuñó el término ${T('NISQ', 'Noisy Intermediate-Scale Quantum')}: dispositivos de 50 a unos miles de qubits, sin corrección de errores completa. Con errores de ~0.1–1 % por compuerta de 2 qubits, solo se pueden ejecutar circuitos de algunos cientos a miles de compuertas antes de que el resultado sea ruido.</p>
${eq('Fidelidad del circuito ≈ (fidelidad por compuerta)<sup>nº de compuertas</sup> &nbsp; → &nbsp; 0.99¹⁰⁰⁰ ≈ 0.00004')}
${code(`from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, depolarizing_error, ReadoutError

ruido = NoiseModel()
ruido.add_all_qubit_quantum_error(depolarizing_error(0.001, 1), ["h", "x", "sx", "rz"])
ruido.add_all_qubit_quantum_error(depolarizing_error(0.01, 2), ["cx"])
ruido.add_all_qubit_readout_error(ReadoutError([[0.98, 0.02], [0.03, 0.97]]))

sim = AerSimulator(noise_model=ruido)
print(sim.run(qc, shots=2000).result().get_counts())   # aparecen 01 y 10 en el Bell`)}
<h2>Mitigación de errores (sin corrección)</h2>
<ul><li><b>ZNE</b> (extrapolación a ruido cero): ejecutas con ruido amplificado ×1, ×3, ×5 y extrapolas a 0.</li><li><b>Mitigación de lectura</b>: calibras la matriz de confusión y la inviertes.</li><li><b>Dynamical decoupling</b>: pulsos que "refocalizan" qubits ociosos.</li><li><b>PEC</b> y "twirling": convertir el ruido en algo más predecible.</li></ul>
${box('tip', 'Pruébalo', 'Ejecuta <code>python ejemplos/10_ruido_mitigacion.py</code>: simula un chip ruidoso, corrige la lectura con la matriz de confusión y aplica ZNE. Verás que ⟨Z₀Z₁⟩ pasa de ≈0.82 (sin mitigar) a ≈0.99 combinando ambas técnicas (ideal: 1). En IBM Quantum lo activas con <code>options.resilience_level</code> del EstimatorV2.')}`,
        check: { q: 'Si cada compuerta tiene 99.9 % de fidelidad, ¿qué fidelidad aproximada tiene un circuito de 1 000 compuertas?', o: ['99.9 %', '~37 %', '~90 %', '0 %'], a: 1, e: '0.999¹⁰⁰⁰ ≈ e⁻¹ ≈ 0.37.' },
      },
      {
        id: '9-4', title: 'Corrección de errores: el código de repetición', en: 'Quantum error correction basics', minutes: 14, tags: 'corrección errores síndrome repetición',
        html: () => `
<p>Clásicamente, para proteger un bit lo copias 3 veces (000 o 111) y votas por mayoría. En cuántica no podemos copiar ni medir directamente… ¿entonces?</p>
<h2>El truco: codificar en entrelazamiento</h2>
${eq('α|0⟩ + β|1⟩ &nbsp; → &nbsp; α|000⟩ + β|111⟩')}
<p>Esto <b>no</b> es clonar (no son 3 copias de ψ): es un único estado entrelazado. Si un error X invierte un qubit, medimos ${T('síndromes', 'syndromes')}: la paridad de pares de qubits (¿q0 = q1?, ¿q1 = q2?) usando qubits auxiliares. Esa medición revela <b>dónde</b> está el error <b>sin revelar α ni β</b>.</p>
<table><tr><th>Síndrome (q0⊕q1, q1⊕q2)</th><th>Diagnóstico</th><th>Corrección</th></tr><tr><td>0, 0</td><td>Sin error</td><td>—</td></tr><tr><td>1, 0</td><td>Error en q0</td><td>X q0</td></tr><tr><td>1, 1</td><td>Error en q1</td><td>X q1</td></tr><tr><td>0, 1</td><td>Error en q2</td><td>X q2</td></tr></table>
${circ('qreg q[5]; ry(1.0) q[0]; cx q[0],q[1]; cx q[0],q[2]; barrier q; x q[1]; barrier q; cx q[0],q[3]; cx q[1],q[3]; cx q[1],q[4]; cx q[2],q[4]; ccx q[3],q[4],q[1];', { caption: 'Codificamos RY(1.0)|0⟩ en q0–q2, introducimos un error X en q1, medimos el síndrome en q3, q4 (ambos = 1 → error en q1) y lo corregimos con una Toffoli. Los qubits de datos vuelven a estar en el estado codificado.', showState: true })}
${box('info', 'El código de Shor (1995)', 'El código de repetición solo corrige bit flips. Peter Shor combinó una repetición en base Z y otra en base X para corregir <b>cualquier</b> error de un qubit, usando 9 qubits físicos. Fue la prueba de que la corrección de errores cuántica es posible. Después vinieron Steane (7 qubits) y el código perfecto de 5 qubits.')}
${box('key', 'Discretización de errores', 'Un error real puede ser una pequeña rotación arbitraria. Pero al medir el síndrome, el error "colapsa" a uno de los Pauli (I, X, Y, Z). Corregir esos 4 basta para corregir cualquier error. ¡Por eso la corrección cuántica funciona!')}`,
        check: { q: '¿Por qué medir el síndrome no destruye el estado codificado?', o: ['Porque no se mide nada.', 'Porque mide paridades que no dependen de α y β.', 'Porque se usa la base X.', 'Sí lo destruye.'], a: 1, e: 'El síndrome responde "¿estos dos qubits coinciden?", lo cual es igual para |000⟩ y |111⟩, así que no revela información lógica.' },
      },
      {
        id: '9-5', title: 'Código de superficie y qubits lógicos', en: 'Surface code & logical qubits', minutes: 13, tags: 'surface code lógico umbral tolerancia fallos willow',
        html: () => `
<p>El ${T('código de superficie', 'surface code')} es el favorito para la computación tolerante a fallos: dispone los qubits en una cuadrícula 2D donde cada uno solo interactúa con sus vecinos, ideal para chips.</p>
<ul><li>Un ${T('qubit lógico', 'logical qubit')} se codifica en una cuadrícula de d × d qubits de datos (d = distancia del código) más otros tantos de medición: ~2d² qubits físicos.</li><li>Corrige hasta ⌊(d−1)/2⌋ errores.</li></ul>
<h2>El umbral (threshold)</h2>
<p>Si el error físico p está por <b>debajo</b> de un umbral (~1 % para el código de superficie), aumentar d reduce el error lógico <b>exponencialmente</b>:</p>
${eq('p<sub>lógico</sub> ≈ A·(p / p<sub>umbral</sub>)<sup>(d+1)/2</sup>')}
<p>Si está <b>por encima</b>, añadir qubits empeora las cosas.</p>
${box('info', 'Hito: Google Willow (diciembre 2024)', 'Google demostró por primera vez operar "por debajo del umbral": al pasar de distancia 3 → 5 → 7, el error lógico se redujo a la mitad en cada paso. Otros grupos (Quantinuum, QuEra/Harvard, Microsoft + Atom Computing) han mostrado qubits lógicos que superan a los físicos en otros códigos.')}
<h2>Más allá del código de superficie</h2>
<ul><li><b>Códigos qLDPC</b> (como el "bivariate bicycle" de IBM): menos qubits físicos por lógico, pero requieren conexiones de largo alcance.</li><li><b>Qubits de gato</b> (Alice & Bob, AWS Ocelot): suprimen un tipo de error en el propio hardware.</li><li><b>Destilación de estados mágicos</b>: necesaria para las compuertas T en el régimen tolerante a fallos (cada vez más optimizada, "cultivo de estados mágicos").</li></ul>
${box('key', 'La cifra que importa', 'Para aplicaciones transformadoras (química útil, Shor) se estiman de cientos a miles de qubits lógicos con errores de ~10⁻⁸ a 10⁻¹². Eso implica de cientos de miles a millones de qubits físicos. Las hojas de ruta de IBM, Google y Quantinuum apuntan a sistemas tolerantes a fallos alrededor de 2029–2030.')}`,
        check: { q: '¿Qué ocurre si el error físico está POR ENCIMA del umbral del código?', o: ['Aumentar la distancia reduce el error.', 'Aumentar la distancia empeora el error lógico.', 'No importa.', 'El código se vuelve clásico.'], a: 1, e: 'Por encima del umbral, más qubits introducen más errores de los que se corrigen.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 10, icon: '🤖', level: 3,
    title: 'Algoritmos variacionales y Quantum ML', en: 'Variational algorithms & QML',
    desc: 'Computación híbrida, VQE para química, QAOA para optimización, machine learning cuántico, simulación y annealing.',
    goals: ['Construir un ansatz parametrizado.', 'Entender VQE y QAOA.', 'Evaluar con espíritu crítico las promesas del QML.'],
    lessons: [
      {
        id: '10-1', title: 'Algoritmos variacionales: el bucle híbrido', en: 'Variational quantum algorithms', minutes: 11, tags: 'variacional ansatz optimizador',
        html: () => `
<p>Los ${T('algoritmos variacionales', 'variational quantum algorithms — VQA')} fueron diseñados para hardware NISQ: circuitos cortos con parámetros ajustados por un optimizador clásico.</p>
<ol><li>Elige un <b>ansatz</b>: circuito con parámetros θ (rotaciones + entrelazamiento).</li><li>Ejecuta y mide una <b>función de costo</b> C(θ) (energía, error de clasificación…).</li><li>Un optimizador clásico (COBYLA, SPSA, Adam) propone nuevos θ.</li><li>Repite hasta converger.</li></ol>
${circ('qreg q[3]; ry(0.4) q[0]; ry(1.1) q[1]; ry(2.0) q[2]; cx q[0],q[1]; cx q[1],q[2]; ry(0.7) q[0]; ry(0.3) q[1]; ry(1.5) q[2];', { caption: 'Un ansatz "hardware-efficient": capas de RY + cadena de CNOT. Los ángulos son los parámetros a optimizar.' })}
<h2>Calcular gradientes: la regla de desplazamiento de parámetro</h2>
${eq('∂C/∂θ = [C(θ + π/2) − C(θ − π/2)] / 2')}
<p>¡Gradientes exactos ejecutando el mismo circuito con parámetros desplazados! PennyLane lo hace automáticamente.</p>
${box('warn', 'Mesetas estériles (barren plateaus)', 'En ansatz grandes y aleatorios, los gradientes se vuelven exponencialmente pequeños: el optimizador "se pierde en un desierto plano". Es uno de los mayores obstáculos de los VQA. Se mitiga con ansatz inspirados en el problema, buena inicialización y funciones de costo locales.')}`,
        check: { q: '¿Qué papel cumple la computadora clásica en un VQA?', o: ['Medir los qubits', 'Optimizar los parámetros θ del circuito', 'Enfriar el chip', 'Ninguno'], a: 1, e: 'El optimizador clásico ajusta θ con base en las mediciones de la función de costo.' },
      },
      {
        id: '10-2', title: 'VQE: química cuántica', en: 'Variational Quantum Eigensolver', minutes: 13, tags: 'vqe química energía molécula h2',
        html: () => `
<p>El ${T('VQE', 'Variational Quantum Eigensolver')} (Peruzzo et al., 2014) busca la energía mínima (estado fundamental) de una molécula. Se basa en el <b>principio variacional</b>: para cualquier estado de prueba, la energía medida es ≥ la energía real mínima.</p>
${eq('E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩ ≥ E<sub>0</sub>')}
<h2>Pasos</h2>
<ol><li>Escribir el hamiltoniano molecular H como suma de productos de Paulis (mapeo de Jordan-Wigner o Bravyi-Kitaev).</li><li>Preparar |ψ(θ)⟩ con un ansatz (UCCSD o hardware-efficient).</li><li>Medir ⟨H⟩ con el Estimator.</li><li>Minimizar sobre θ.</li></ol>
${code(`import numpy as np
from scipy.optimize import minimize
from qiskit.circuit.library import efficient_su2
from qiskit.quantum_info import SparsePauliOp
from qiskit.primitives import StatevectorEstimator

# Hamiltoniano de H2 (2 qubits, distancia de enlace 0.735 Å), en Hartree
H = SparsePauliOp.from_list([
    ("II", -1.052373245772859), ("IZ", 0.39793742484318045),
    ("ZI", -0.39793742484318045), ("ZZ", -0.01128010425623538),
    ("XX", 0.18093119978423156),
])
ansatz = efficient_su2(2, reps=1)
est = StatevectorEstimator()

def energia(theta):
    return est.run([(ansatz, H, theta)]).result()[0].data.evs

res = minimize(energia, np.zeros(ansatz.num_parameters), method="COBYLA")
print("Energía VQE:", res.fun)                       # ≈ -1.857 Ha
print("Exacta     :", min(np.linalg.eigvalsh(H.to_matrix())))`)}
${box('key', 'Por qué importa la química', 'Diseñar catalizadores (fertilizantes con menos energía: el proceso Haber-Bosch consume ~1–2 % de la energía mundial), baterías, fármacos y materiales. Las moléculas son sistemas cuánticos: simularlas exactamente es exponencialmente difícil para computadoras clásicas.')}`,
        check: { q: '¿Qué garantiza el principio variacional en VQE?', o: ['Que la energía medida es exactamente la real', 'Que la energía medida es siempre ≥ la energía mínima real', 'Que no hay ruido', 'Que converge en 1 paso'], a: 1, e: 'Cualquier estado de prueba da una cota superior de la energía del estado fundamental.' },
      },
      {
        id: '10-3', title: 'QAOA: optimización combinatoria', en: 'QAOA', minutes: 12, tags: 'qaoa maxcut optimización ising',
        html: () => `
<p>El ${T('QAOA', 'Quantum Approximate Optimization Algorithm')} (Farhi, Goldstone, Gutmann, 2014) ataca problemas como rutas, horarios o carteras de inversión.</p>
<h2>Ejemplo: MaxCut</h2>
<p>Dividir los nodos de un grafo en dos grupos maximizando las aristas que cruzan entre grupos. Cada nodo es un qubit (0 = grupo A, 1 = grupo B).</p>
<ol><li>Codifica el problema en un hamiltoniano de costo: <span class="math">H<sub>C</sub> = Σ<sub>(i,j)</sub> ½(1 − Z<sub>i</sub>Z<sub>j</sub>)</span>.</li><li>Alterna p capas de: <span class="math">e<sup>−iγH<sub>C</sub></sup></span> (compuertas RZZ en cada arista) y <span class="math">e<sup>−iβH<sub>M</sub></sup></span> (RX en cada qubit).</li><li>Optimiza γ y β clásicamente para maximizar el corte esperado.</li></ol>
${circ('qreg q[3]; h q; cx q[0],q[1]; rz(0.6) q[1]; cx q[0],q[1]; cx q[1],q[2]; rz(0.6) q[2]; cx q[1],q[2]; cx q[0],q[2]; rz(0.6) q[2]; cx q[0],q[2]; rx(-0.6) q;', { caption: 'Una capa de QAOA para MaxCut en un triángulo (γ = 0.6, β = −0.6): CNOT–RZ–CNOT implementa RZZ en cada arista y RX es el mezclador. Resultado: los 6 cortes óptimos (2 aristas cortadas) quedan con 16.7 % cada uno, y 000 / 111 (ningún corte) con 0 %.' })}
${code(`from qiskit.circuit.library import qaoa_ansatz
from qiskit.quantum_info import SparsePauliOp

# Triángulo: aristas (0,1), (1,2), (0,2)
costo = SparsePauliOp.from_list([("ZZI", 1), ("ZIZ", 1), ("IZZ", 1)])
ansatz = qaoa_ansatz(costo, reps=2)
print(ansatz.num_parameters)   # 4  -> (γ1, γ2, β1, β2)`)}
${box('tip', 'Ejemplo completo', '<code>python ejemplos/11_qaoa_maxcut.py</code> resuelve MaxCut en un grafo de 5 nodos: construye el hamiltoniano, optimiza γ y β con COBYLA y compara con la fuerza bruta. Resultado típico: 37 % de probabilidad de dar con un corte óptimo frente al 6 % al azar.')}
${box('warn', 'Expectativas realistas', 'No hay pruebas de que QAOA supere a los mejores algoritmos clásicos (Gurobi, recocido simulado, heurísticas) en problemas industriales actuales. Es un área de investigación muy activa.')}`,
        check: { q: 'En QAOA para MaxCut, ¿qué representa cada qubit?', o: ['Una arista', 'Un nodo del grafo (en qué grupo está)', 'Un parámetro', 'Un color'], a: 1, e: 'El valor 0/1 de cada qubit indica a qué lado del corte pertenece el nodo.' },
      },
      {
        id: '10-4', title: 'Quantum Machine Learning', en: 'Quantum machine learning', minutes: 13, tags: 'qml kernel feature map qnn',
        html: () => `
<p>El ${T('aprendizaje automático cuántico', 'quantum machine learning — QML')} explora si los circuitos cuánticos pueden aprender patrones mejor o más rápido.</p>
<h2>Tres enfoques</h2>
<div class="grid g3"><div class="card"><h3>Kernels cuánticos</h3><p class="small">Un <i>feature map</i> codifica los datos x en un estado |φ(x)⟩. El kernel k(x,y) = |⟨φ(x)|φ(y)⟩|² se usa en una SVM clásica.</p></div>
<div class="card"><h3>Redes neuronales cuánticas</h3><p class="small">Circuitos variacionales entrenados como redes: codificación → capas parametrizadas → medición → pérdida.</p></div>
<div class="card"><h3>Datos cuánticos</h3><p class="small">Aprender directamente sobre estados producidos por sensores o experimentos cuánticos: aquí la ventaja es más prometedora.</p></div></div>
${code(`import pennylane as qml
from pennylane import numpy as np

dev = qml.device("default.qubit", wires=2)

@qml.qnode(dev)
def modelo(x, pesos):
    qml.AngleEmbedding(x, wires=[0, 1])                 # codifica los datos
    qml.StronglyEntanglingLayers(pesos, wires=[0, 1])  # capas entrenables
    return qml.expval(qml.PauliZ(0))                    # salida en [-1, 1]

forma = qml.StronglyEntanglingLayers.shape(n_layers=2, n_wires=2)
pesos = np.random.random(forma, requires_grad=True)
opt = qml.GradientDescentOptimizer(0.2)

X = np.array([[0.1, 0.5], [2.8, 2.9]]); Y = np.array([1, -1])
coste = lambda w: sum((modelo(x, w) - y) ** 2 for x, y in zip(X, Y))
for paso in range(50):
    pesos = opt.step(coste, pesos)
print("Predicciones:", [float(modelo(x, pesos)) for x in X])`, 'python', 'Python · PennyLane')}
${box('warn', 'Visión crítica', 'Cargar grandes conjuntos de datos clásicos en qubits es costoso, las mesetas estériles dificultan el entrenamiento y muchos modelos QML se pueden simular clásicamente. La comunidad hoy busca ventajas en datos <b>cuánticos</b> y problemas con estructura específica, no en "reemplazar redes neuronales".')}`,
        check: { q: '¿Dónde se espera hoy una ventaja más clara del QML?', o: ['Clasificar fotos de gatos', 'Aprender sobre datos que ya son cuánticos', 'Reemplazar ChatGPT', 'Ordenar listas'], a: 1, e: 'Con datos cuánticos se evita el costo de carga y hay resultados teóricos de ventaja exponencial en ciertos casos.' },
      },
      {
        id: '10-5', title: 'Simulación cuántica y annealing', en: 'Quantum simulation & annealing', minutes: 10, tags: 'annealing dwave ising simulación analógica',
        html: () => `
<h2>Simulación cuántica</h2>
<p>La idea original de Feynman. Dos versiones:</p>
<ul><li><b>Digital</b>: aproximar la evolución <span class="math">e<sup>−iHt</sup></span> con compuertas (descomposición de Trotter). Universal pero costosa.</li><li><b>Analógica</b>: construir un sistema controlable cuyo hamiltoniano imite al que quieres estudiar (átomos fríos simulando magnetismo). Menos flexible, pero ya produce resultados científicos con cientos de qubits.</li></ul>
<h2>Recocido cuántico (quantum annealing)</h2>
<p>Las máquinas de <b>D-Wave</b> (5 000+ qubits) no ejecutan circuitos: resuelven problemas de optimización expresados como un modelo de Ising / QUBO:</p>
${eq('min<sub>x∈{0,1}ⁿ</sub> &nbsp; Σ Q<sub>ij</sub> x<sub>i</sub> x<sub>j</sub>')}
<p>El sistema empieza en el estado fundamental de un hamiltoniano sencillo y se transforma lentamente en el del problema (teorema adiabático). Si la transformación es suficientemente lenta, termina en la solución óptima.</p>
${code(`# pip install dwave-ocean-sdk   (simulador local, sin cuenta)
import dimod
Q = {("a", "a"): -1, ("b", "b"): -1, ("a", "b"): 2}   # premia a XOR b
sampler = dimod.SimulatedAnnealingSampler()
print(sampler.sample_qubo(Q, num_reads=20).first)`)}
${box('info', 'Universal vs. annealer', 'Un annealer no puede ejecutar Shor ni Grover. Es una herramienta especializada en optimización y muestreo. Para problemas industriales (logística, horarios) ya hay casos de uso piloto, aunque la ventaja frente a métodos clásicos sigue en debate.')}`,
        check: { q: '¿Qué tipo de problemas resuelve un quantum annealer como D-Wave?', o: ['Factorización con Shor', 'Optimización expresada como QUBO/Ising', 'Teleportación', 'Cualquier algoritmo cuántico'], a: 1, e: 'Los annealers están especializados en minimizar funciones QUBO/Ising.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 11, icon: '🕰️', level: 1,
    title: 'Historia y personas del campo', en: 'History & pioneers',
    desc: 'Desde Planck hasta Willow: las personas e ideas que construyeron la mecánica cuántica y la computación cuántica.',
    goals: ['Situar cada concepto en su contexto histórico.', 'Conocer a las personas clave y sus aportes.', 'Entender cómo avanzó el hardware.'],
    lessons: [
      {
        id: '11-1', title: 'Los padres de la mecánica cuántica (1900–1935)', en: 'Founders of quantum mechanics', minutes: 12, tags: 'planck einstein bohr heisenberg schrödinger dirac',
        html: () => `
<div class="timeline">
<div class="tl-item"><span class="tl-year">1900</span> — <b>Max Planck</b> propone que la energía se emite en "paquetes" (cuantos) para explicar la radiación del cuerpo negro. Nace la constante h.</div>
<div class="tl-item"><span class="tl-year">1905</span> — <b>Albert Einstein</b> explica el efecto fotoeléctrico: la luz está hecha de cuantos (fotones). Nobel 1921.</div>
<div class="tl-item"><span class="tl-year">1913</span> — <b>Niels Bohr</b>: modelo atómico con niveles de energía discretos. Su instituto en Copenhague se vuelve el centro del mundo cuántico.</div>
<div class="tl-item"><span class="tl-year">1924</span> — <b>Louis de Broglie</b>: la materia también se comporta como onda.</div>
<div class="tl-item"><span class="tl-year">1925</span> — <b>Werner Heisenberg</b> crea la mecánica matricial (¡las matrices de este curso!). <b>Wolfgang Pauli</b> formula el principio de exclusión.</div>
<div class="tl-item"><span class="tl-year">1926</span> — <b>Erwin Schrödinger</b> publica su ecuación de onda. <b>Max Born</b> interpreta |ψ|² como probabilidad (regla de Born).</div>
<div class="tl-item"><span class="tl-year">1927</span> — Principio de incertidumbre de Heisenberg. Congreso Solvay: el famoso debate Einstein–Bohr.</div>
<div class="tl-item"><span class="tl-year">1930</span> — <b>Paul Dirac</b> publica <i>Los principios de la mecánica cuántica</i>, con la notación bra-ket.</div>
<div class="tl-item"><span class="tl-year">1932</span> — <b>John von Neumann</b> formaliza la mecánica cuántica con espacios de Hilbert y operadores (también es padre de la arquitectura de las computadoras clásicas).</div>
<div class="tl-item"><span class="tl-year">1935</span> — Paradoja <b>EPR</b> (Einstein, Podolsky, Rosen) y el <b>gato de Schrödinger</b>: críticas que, irónicamente, describen el entrelazamiento y la superposición que hoy usamos como recursos.</div></div>
${box('analogy', 'Dato curioso', 'Einstein ayudó a fundar la teoría cuántica pero nunca aceptó su aleatoriedad: "Dios no juega a los dados". Bohr le respondió: "Einstein, deja de decirle a Dios qué hacer".')}
<p>Consulta las fichas completas en <a href="#/historia">Historia y personas</a>.</p>`,
        check: { q: '¿Quién interpretó |ψ|² como una probabilidad?', o: ['Schrödinger', 'Max Born', 'Einstein', 'Planck'], a: 1, e: 'Max Born propuso en 1926 la interpretación probabilística (regla de Born). Nobel 1954.' },
      },
      {
        id: '11-2', title: 'Entrelazamiento: de la paradoja al Nobel', en: 'Entanglement: from paradox to Nobel', minutes: 10, tags: 'epr bell aspect clauser zeilinger nobel 2022',
        html: () => `
<div class="timeline">
<div class="tl-item"><span class="tl-year">1935</span> — EPR argumentan que la mecánica cuántica es "incompleta": debe haber "variables ocultas". Schrödinger acuña el término <i>Verschränkung</i> (entrelazamiento).</div>
<div class="tl-item"><span class="tl-year">1964</span> — <b>John Stewart Bell</b> (CERN) demuestra que ninguna teoría de variables ocultas locales puede reproducir todas las predicciones cuánticas: hay una desigualdad que se puede medir.</div>
<div class="tl-item"><span class="tl-year">1969</span> — Clauser, Horne, Shimony y Holt proponen la desigualdad <b>CHSH</b>, más fácil de probar experimentalmente.</div>
<div class="tl-item"><span class="tl-year">1972</span> — <b>John Clauser</b> realiza el primer test con fotones: la desigualdad se viola.</div>
<div class="tl-item"><span class="tl-year">1982</span> — <b>Alain Aspect</b> cambia las bases de medición mientras los fotones vuelan, cerrando un "agujero" importante.</div>
<div class="tl-item"><span class="tl-year">1997</span> — <b>Anton Zeilinger</b> realiza la primera teleportación cuántica de fotones (Innsbruck), al mismo tiempo que el grupo de De Martini en Roma.</div>
<div class="tl-item"><span class="tl-year">2015</span> — Tests de Bell "sin agujeros" (Delft, NIST, Viena).</div>
<div class="tl-item"><span class="tl-year">2022</span> — <b>Premio Nobel de Física</b> para Aspect, Clauser y Zeilinger "por experimentos con fotones entrelazados".</div></div>
${box('tip', 'Vívelo', 'El <a href="#/lab/chsh">juego CHSH</a> reproduce el experimento: con entrelazamiento ganas ~85 % de las rondas; con cualquier estrategia clásica, como máximo 75 %.')}`,
        check: { q: '¿Qué demostró John Bell en 1964?', o: ['Que el entrelazamiento no existe', 'Que las variables ocultas locales no pueden reproducir todas las predicciones cuánticas', 'Cómo construir un qubit', 'El algoritmo de Shor'], a: 1, e: 'El teorema de Bell convirtió un debate filosófico en una pregunta experimental.' },
      },
      {
        id: '11-3', title: 'Nace la computación cuántica (1980–1993)', en: 'Birth of quantum computing', minutes: 10, tags: 'feynman deutsch benioff manin',
        html: () => `
<div class="timeline">
<div class="tl-item"><span class="tl-year">1970s</span> — <b>Stephen Wiesner</b> inventa la "codificación conjugada" (dinero cuántico), base de la criptografía cuántica. Su artículo fue rechazado y se publicó años después.</div>
<div class="tl-item"><span class="tl-year">1973</span> — <b>Charles Bennett</b> demuestra que la computación puede ser reversible. <b>Alexander Holevo</b> acota la información extraíble de qubits.</div>
<div class="tl-item"><span class="tl-year">1980</span> — <b>Paul Benioff</b> describe una máquina de Turing cuántica. <b>Yuri Manin</b> sugiere la idea de computación cuántica en la URSS.</div>
<div class="tl-item"><span class="tl-year">1981</span> — <b>Richard Feynman</b>, en la conferencia "Simulating Physics with Computers" (MIT), propone usar sistemas cuánticos para simular la naturaleza.</div>
<div class="tl-item"><span class="tl-year">1982</span> — Teorema de no-clonación (Wootters, Zurek, Dieks).</div>
<div class="tl-item"><span class="tl-year">1985</span> — <b>David Deutsch</b> (Oxford) define la computadora cuántica universal y el primer algoritmo con ventaja.</div>
<div class="tl-item"><span class="tl-year">1992</span> — Deutsch–Jozsa. Codificación superdensa (Bennett y Wiesner).</div>
<div class="tl-item"><span class="tl-year">1993</span> — Teleportación cuántica (Bennett, Brassard, Crépeau, Jozsa, Peres, Wootters). Bernstein y Vazirani formalizan la complejidad cuántica (BQP).</div></div>
${box('key', 'La idea de Deutsch', 'Deutsch se preguntó: si la física es cuántica, ¿el concepto de "computadora universal" de Turing debería ser cuántico también? Su respuesta definió todo el campo.')}`,
        check: { q: '¿Quién propuso en 1981 usar sistemas cuánticos para simular la física?', o: ['Peter Shor', 'Richard Feynman', 'Alan Turing', 'John Bell'], a: 1, e: 'Feynman, en su charla de 1981 en el MIT.' },
      },
      {
        id: '11-4', title: 'La era de los algoritmos (1994–2000)', en: 'The algorithm era', minutes: 9, tags: 'shor grover bb84 cirac zoller',
        html: () => `
<div class="timeline">
<div class="tl-item"><span class="tl-year">1984</span> — <b>Bennett y Brassard</b> publican BB84, el primer protocolo de QKD.</div>
<div class="tl-item"><span class="tl-year">1991</span> — <b>Artur Ekert</b> propone E91, basado en entrelazamiento y Bell.</div>
<div class="tl-item"><span class="tl-year">1994</span> — <b>Peter Shor</b>: factorización y logaritmo discreto en tiempo polinomial. El mundo (y las agencias de inteligencia) empiezan a tomarse en serio la computación cuántica.</div>
<div class="tl-item"><span class="tl-year">1995</span> — Shor inventa el primer código de corrección de errores cuánticos. <b>Ignacio Cirac y Peter Zoller</b> proponen cómo hacer compuertas con iones atrapados; ese mismo año Wineland y Monroe (NIST) realizan una CNOT con un ion.</div>
<div class="tl-item"><span class="tl-year">1996</span> — <b>Lov Grover</b> publica su algoritmo de búsqueda. Steane, Calderbank y Shor desarrollan los códigos CSS. Teorema del umbral (Aharonov, Ben-Or, Kitaev, Knill, Laflamme, Zurek).</div>
<div class="tl-item"><span class="tl-year">1997</span> — <b>Alexei Kitaev</b> propone la computación topológica y el toric code (precursor del código de superficie).</div>
<div class="tl-item"><span class="tl-year">1998</span> — Primeras computadoras de RMN de 2–3 qubits ejecutan Deutsch–Jozsa y Grover.</div>
<div class="tl-item"><span class="tl-year">2000</span> — Criterios de DiVincenzo. Se publica <i>Quantum Computation and Quantum Information</i> de <b>Nielsen y Chuang</b>, "la biblia" del campo.</div>
<div class="tl-item"><span class="tl-year">2001</span> — IBM factoriza 15 = 3 × 5 con Shor en una computadora de RMN de 7 qubits.</div></div>`,
        check: { q: '¿Quiénes propusieron en 1995 cómo hacer computación cuántica con iones atrapados?', o: ['Bennett y Brassard', 'Cirac y Zoller', 'Nielsen y Chuang', 'Aspect y Clauser'], a: 1, e: 'El físico español Ignacio Cirac y el austriaco Peter Zoller.' },
      },
      {
        id: '11-5', title: 'La carrera del hardware (2001–hoy)', en: 'The hardware race', minutes: 11, tags: 'ibm google sycamore willow supremacía nobel 2025 2026 helios majorana nighthawk',
        html: () => `
<div class="timeline">
<div class="tl-item"><span class="tl-year">1999</span> — Nakamura, Pashkin y Tsai demuestran el primer qubit superconductor (NEC, Japón).</div>
<div class="tl-item"><span class="tl-year">2007</span> — Se inventa el qubit <b>transmon</b> (Yale), base de IBM y Google.</div>
<div class="tl-item"><span class="tl-year">2011</span> — D-Wave vende el primer annealer comercial.</div>
<div class="tl-item"><span class="tl-year">2012</span> — Nobel de Física para <b>Serge Haroche</b> y <b>David Wineland</b> por manipular sistemas cuánticos individuales. Preskill acuña "supremacía cuántica".</div>
<div class="tl-item"><span class="tl-year">2016</span> — <b>IBM Quantum Experience</b>: cualquiera puede usar una computadora cuántica de 5 qubits desde la nube, gratis.</div>
<div class="tl-item"><span class="tl-year">2017</span> — Lanzamiento de Qiskit y OpenQASM.</div>
<div class="tl-item"><span class="tl-year">2019</span> — Google <b>Sycamore</b> (53 qubits) realiza un muestreo de circuitos aleatorios en 200 s, que estimaron llevaría 10 000 años a una supercomputadora (cifra discutida después).</div>
<div class="tl-item"><span class="tl-year">2020</span> — <b>Jiuzhang</b> (China) muestra ventaja con fotones (boson sampling).</div>
<div class="tl-item"><span class="tl-year">2023</span> — IBM Condor (1 121 qubits) y Heron (alta calidad). Harvard/QuEra ejecutan algoritmos con 48 qubits lógicos en átomos neutros. IBM muestra "utilidad cuántica" con 127 qubits y mitigación de errores.</div>
<div class="tl-item"><span class="tl-year">2024</span> — Google <b>Willow</b> (105 qubits): corrección de errores por debajo del umbral. Quantinuum y Microsoft muestran qubits lógicos con errores muy reducidos.</div>
<div class="tl-item"><span class="tl-year">2025</span> — Microsoft anuncia Majorana 1 (qubits topológicos, aún debatido). Google "Quantum Echoes": algoritmo verificable con ventaja. <b>Nobel de Física</b> para <b>John Clarke, Michel Devoret y John Martinis</b> por el efecto túnel cuántico macroscópico en circuitos eléctricos: la base de los qubits superconductores.</div>
<div class="tl-item"><span class="tl-year">2026</span> — IBM y socios publican demostraciones de <b>ventaja cuántica verificable</b>, que un rastreador público pone a prueba. Quantinuum (Helios) logra un qubit lógico con <b>5 errores por millón</b>; Google cultiva <b>estados mágicos</b> en Willow; Microsoft presenta Majorana 2 (aún debatido). Google suma los átomos neutros a sus superconductores. <a href="#/novedades">Ver todas las novedades →</a></div></div>
${box('key', 'Lección de la historia', 'Cada década, algo que parecía imposible se volvió rutina: un qubit, luego 2, luego 50, luego qubits lógicos. La siguiente frontera es la <b>tolerancia a fallos</b> a gran escala.')}`,
        check: { q: '¿Qué hito logró Google Willow en 2024?', o: ['Romper RSA', 'Corrección de errores por debajo del umbral (más qubits = menos error lógico)', 'El primer qubit', 'Teleportar a Marte'], a: 1, e: 'Al aumentar la distancia del código de superficie, el error lógico bajó exponencialmente.' },
      },
    ],
  });

  /* =============================================================== */
  M.push({
    id: 12, icon: '🎓', level: 2,
    title: 'Carrera, laboratorios y siguientes pasos', en: 'Career, labs & next steps',
    desc: 'Roles profesionales, cómo usar hardware real gratis, ruta de estudio, libros, proyectos de portafolio y cómo mantenerte al día.',
    goals: ['Ejecutar un circuito en una QPU real.', 'Elegir una especialización.', 'Construir un portafolio de proyectos.'],
    lessons: [
      {
        id: '12-1', title: 'Roles profesionales en la industria cuántica', en: 'Quantum careers', minutes: 10, tags: 'carrera trabajo roles habilidades',
        html: () => `
<table><tr><th>Rol</th><th>Qué hace</th><th>Habilidades clave</th></tr>
<tr><td><b>Ingeniero/a de software cuántico</b></td><td>Construye SDKs, compiladores, herramientas, integra QPUs con la nube</td><td>Python/C++/Rust, Qiskit/Cirq, algoritmos, DevOps</td></tr>
<tr><td><b>Investigador/a de algoritmos</b></td><td>Diseña algoritmos y estima recursos</td><td>Álgebra lineal, complejidad, física, publicaciones</td></tr>
<tr><td><b>Científico/a de aplicaciones</b></td><td>Traduce problemas de química/finanzas/logística a circuitos</td><td>Dominio del sector + programación cuántica</td></tr>
<tr><td><b>Ingeniero/a de hardware</b></td><td>Diseña chips, criogenia, electrónica de control, láseres</td><td>Física, ingeniería eléctrica/microondas, FPGA</td></tr>
<tr><td><b>Ingeniero/a de control / calibración</b></td><td>Optimiza pulsos, calibra qubits, caracteriza ruido</td><td>Python, señales, física experimental</td></tr>
<tr><td><b>Especialista en criptografía post-cuántica</b></td><td>Migra sistemas a ML-KEM/ML-DSA, auditorías</td><td>Criptografía, seguridad, PKI, TLS</td></tr>
<tr><td><b>Especialista en corrección de errores</b></td><td>Diseña códigos y decodificadores en tiempo real</td><td>Teoría de códigos, algoritmos, FPGA/ASIC</td></tr>
<tr><td><b>Divulgación, producto y negocio</b></td><td>Evangelismo, gestión de producto, consultoría</td><td>Comunicación + base técnica sólida</td></tr></table>
${box('key', 'Mi recomendación si vienes de programación', 'El camino con más demanda y menos barrera de entrada: <b>software cuántico + PQC</b>. Las empresas necesitan gente que sepa Python, buenas prácticas de ingeniería y los fundamentos de este curso. Un máster/doctorado ayuda para investigación, pero no es obligatorio para roles de software. Si te atrae la seguridad, el <a href="#/m/13">módulo 13</a> es una ruta completa para llegar a especialista en ciberseguridad cuántica.')}`,
        check: { q: 'Vienes de desarrollo web y quieres un rol con alta demanda hoy. ¿Qué combinación sugiere el curso?', o: ['Diseño de criostatos', 'Software cuántico + criptografía post-cuántica', 'Física de partículas', 'Ninguna'], a: 1, e: 'Aprovechas tus habilidades de ingeniería y hay demanda real (migración PQC, herramientas, nube).' },
      },
      {
        id: '12-2', title: 'Usa una computadora cuántica real (gratis)', en: 'Run on real hardware', minutes: 14, tags: 'ibm quantum platform hardware real nube',
        html: () => `
<h2>IBM Quantum Platform (paso a paso)</h2>
<ol><li>Crea una cuenta en <b>quantum.cloud.ibm.com</b> (plan Open: minutos gratuitos de QPU al mes).</li><li>Copia tu <b>API key</b> y el <b>CRN</b> de tu instancia.</li><li>Instala: <code>pip install qiskit qiskit-ibm-runtime</code>.</li><li>Guarda tu cuenta (una sola vez) y ejecuta:</li></ol>
${code(`from qiskit import QuantumCircuit
from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2 as Sampler
from qiskit.transpiler import generate_preset_pass_manager

QiskitRuntimeService.save_account(channel="ibm_quantum_platform",
                                  token="TU_API_KEY", instance="TU_CRN", overwrite=True)
service = QiskitRuntimeService()
backend = service.least_busy(operational=True, simulator=False)
print("Usando:", backend.name, backend.num_qubits, "qubits")

qc = QuantumCircuit(3)
qc.h(0); qc.cx(0, 1); qc.cx(1, 2)       # GHZ de 3 qubits
qc.measure_all()

isa = generate_preset_pass_manager(backend=backend, optimization_level=3).run(qc)
job = Sampler(mode=backend).run([isa], shots=2000)
print(job.result()[0].data.meas.get_counts())   # sobre todo 000 y 111 (+ ruido)`)}
<h2>Otras plataformas</h2>
<table><tr><th>Plataforma</th><th>Acceso</th><th>Hardware</th></tr>
<tr><td>IBM Quantum</td><td>Gratis (minutos/mes) + pago</td><td>Superconductores de 100+ qubits</td></tr>
<tr><td>Amazon Braket</td><td>Pago por shot/tarea (créditos para investigación)</td><td>IonQ, Rigetti, IQM, QuEra</td></tr>
<tr><td>Azure Quantum</td><td>Créditos y pago</td><td>Quantinuum, IonQ, Pasqal, Rigetti</td></tr>
<tr><td>Google Quantum AI</td><td>Programas de investigación</td><td>Superconductores (Cirq)</td></tr>
<tr><td>Quantinuum Nexus</td><td>Programas académicos y pago</td><td>Iones atrapados H-series</td></tr>
<tr><td>qBraid / Strangeworks</td><td>Entornos en la nube con varios SDKs</td><td>Varios</td></tr></table>
${box('tip', 'Antes de gastar minutos de QPU', 'Valida tu circuito en un simulador con un modelo de ruido del chip real (<code>AerSimulator.from_backend(backend)</code>) y usa <code>optimization_level=3</code> para reducir CNOTs.')}`,
        check: { q: '¿Qué debes hacer antes de enviar un circuito a una QPU real?', o: ['Nada', 'Transpilarlo para el backend (ISA circuit)', 'Convertirlo a Java', 'Medirlo dos veces'], a: 1, e: 'Las primitivas de IBM Runtime requieren circuitos expresados en las compuertas nativas y la conectividad del chip.' },
      },
      {
        id: '12-3', title: 'Ruta de estudio y libros recomendados', en: 'Study roadmap & books', minutes: 10, tags: 'libros ruta estudio cursos',
        html: () => `
${box('tip', '¿Te falta base matemática?', 'Sigue el <a href="#/matematicas">plan de matemáticas para la cuántica</a>: fases de complejos a álgebra lineal, producto tensorial, teoría de números y más, con calendario según tus horas, recursos gratuitos y autoevaluación.')}
<h2>Ruta sugerida (6–12 meses)</h2>
<table><tr><th>Fase</th><th>Duración</th><th>Objetivo</th></tr>
<tr><td>1. Fundamentos</td><td>1 mes</td><td>Módulos 1–4 de este curso + álgebra lineal (3Blue1Brown "Essence of Linear Algebra")</td></tr>
<tr><td>2. Programación</td><td>1–2 meses</td><td>Módulo 5 + documentación oficial de Qiskit + IBM Quantum Learning</td></tr>
<tr><td>3. Algoritmos</td><td>2 meses</td><td>Módulos 6–7, implementar cada algoritmo desde cero</td></tr>
<tr><td>4. Especialización</td><td>2–3 meses</td><td>Elegir: PQC/seguridad, química, optimización, QML, hardware o QEC</td></tr>
<tr><td>5. Portafolio</td><td>continuo</td><td>Proyectos, hackathons (Qiskit Global Summer School, IBM/Xanadu challenges), contribuir a open source</td></tr></table>
<h2>Libros</h2>
<ul><li>⭐ <b>Nielsen & Chuang</b> — <i>Quantum Computation and Quantum Information</i>. La referencia definitiva (exigente).</li>
<li>⭐ <b>Hidary</b> — <i>Quantum Computing: An Applied Approach</i>. Muy práctico, con código.</li>
<li><b>Sutor</b> — <i>Dancing with Qubits</i>. Excelente para programadores.</li>
<li><b>Bernhardt</b> — <i>Quantum Computing for Everyone</i>. Muy accesible, poca matemática.</li>
<li><b>Aaronson</b> — <i>Quantum Computing Since Democritus</i>. Para enamorarse de la teoría.</li>
<li><b>Mermin</b> — <i>Quantum Computer Science: An Introduction</i>. Conciso y claro.</li></ul>
<h2>Cursos y recursos gratuitos</h2>
<ul><li><b>IBM Quantum Learning</b> (cursos interactivos de John Watrous: "Basics of Quantum Information", "Fundamentals of Quantum Algorithms").</li>
<li><b>Quantum Country</b> (Matuschak y Nielsen): ensayo con repetición espaciada.</li>
<li><b>PennyLane Codebook</b>: ejercicios interactivos.</li>
<li><b>Microsoft Quantum Katas</b>: ejercicios en Q#.</li>
<li><b>MIT OpenCourseWare 8.370 / edX</b>, <b>Qiskit en YouTube</b>.</li>
<li><b>arXiv quant-ph</b> y <b>Scott Aaronson's blog</b> "Shtetl-Optimized" para estar al día con espíritu crítico.</li></ul>`,
        check: { q: '¿Qué libro es considerado la referencia definitiva ("la biblia") del campo?', o: ['Dancing with Qubits', 'Nielsen & Chuang', 'Quantum Country', 'El gato de Schrödinger'], a: 1, e: 'Quantum Computation and Quantum Information (2000), de Michael Nielsen e Isaac Chuang.' },
      },
      {
        id: '12-4', title: 'Proyectos para tu portafolio', en: 'Portfolio projects', minutes: 9, tags: 'proyectos portafolio github',
        html: () => `
<p>Diez proyectos ordenados por dificultad. Publica cada uno en GitHub con un README claro, gráficos y una explicación de lo que aprendiste.</p>
<ol>
<li>🟢 <b>QRNG</b>: generador de números aleatorios cuánticos con API REST (FastAPI + Qiskit), comparado con <code>random</code>.</li>
<li>🟢 <b>Simulador propio</b>: un simulador de vector de estado en Python/NumPy o JS (como el de este sitio) con tests.</li>
<li>🟢 <b>Visualizador de la esfera de Bloch</b> interactivo.</li>
<li>🟡 <b>Biblioteca de algoritmos</b>: Deutsch-Jozsa, BV, Grover, QFT, QPE con tests unitarios y notebooks.</li>
<li>🟡 <b>Simulación de BB84</b> con Eve y corrección de errores + amplificación de privacidad.</li>
<li>🟡 <b>Teleportación en hardware real</b> con circuitos dinámicos y análisis de fidelidad.</li>
<li>🟡 <b>Auditor PQC</b>: escáner que detecta en un repositorio o servidor el uso de RSA/ECC y propone alternativas ML-KEM/ML-DSA.</li>
<li>🔴 <b>VQE para moléculas pequeñas</b> (H₂, LiH) comparando ansatz y optimizadores, con ruido.</li>
<li>🔴 <b>QAOA para un problema real</b> (rutas de reparto en tu ciudad) vs. solver clásico.</li>
<li>🔴 <b>Decodificador del código de superficie</b> (minimum-weight matching con PyMatching + Stim).</li></ol>
${box('tip', 'Lo que buscan quienes contratan', 'Código limpio y probado, comprensión real (no solo copiar tutoriales), honestidad sobre las limitaciones y capacidad de explicar. Un blog o video explicando tu proyecto vale tanto como el código.')}`,
        check: { q: '¿Qué valoran más quienes contratan en un proyecto de portafolio?', o: ['Que use muchos qubits', 'Código probado, comprensión real y honestidad sobre limitaciones', 'Que sea secreto', 'Que no tenga documentación'], a: 1, e: 'La calidad de ingeniería y la claridad de explicación distinguen a un buen candidato.' },
      },
      {
        id: '12-5', title: 'El futuro y cómo mantenerte al día', en: 'The future & staying current', minutes: 9, tags: 'futuro hoja de ruta tendencias',
        html: () => `
<h2>Hacia dónde va el campo</h2>
<table><tr><th>Horizonte</th><th>Qué esperar (según hojas de ruta públicas)</th></tr>
<tr><td>Ahora (2026)</td><td>Mitigación de errores + primeros qubits lógicos de alta calidad (hasta 5 errores por millón), primeras afirmaciones de ventaja verificable aún en revisión, integración con supercomputadoras (HPC + QPU), migración PQC con plazos oficiales (2030–2035)</td></tr>
<tr><td>~2027–2028</td><td>Decenas a ~100 qubits lógicos, chips enlazados entre sí (p. ej. IBM Nighthawk r3, 1 040 qubits en 2027), primeras aplicaciones útiles en simulación de materiales y química</td></tr>
<tr><td>~2029–2033</td><td>Sistemas tolerantes a fallos con cientos/miles de qubits lógicos (IBM Starling, objetivos de Google, Quantinuum Apollo…): química y materiales útiles</td></tr>
<tr><td>Más adelante</td><td>Criptoanálisis (Shor a gran escala), redes cuánticas, computación distribuida</td></tr></table>
${box('warn', 'Piensa como ingeniero/a', 'Las fechas de las hojas de ruta suelen retrasarse y los anuncios de prensa exageran. Lee el artículo original, busca la comparación con el mejor método clásico y espera la réplica de otros grupos.')}
<h2>Cómo mantenerte al día</h2>
<ul><li>📰 <b>Quantum Computing Report</b>, <b>The Quantum Insider</b>.</li><li>📄 <b>arXiv quant-ph</b> (filtra por "review" al principio).</li><li>🎙️ Podcasts: <i>The New Quantum Era</i>, <i>Quantum Computing Now</i>.</li><li>💬 Comunidades: Qiskit Slack, Unitary Fund Discord, QOSF (mentorías gratuitas), Quantum Computing Stack Exchange.</li><li>🏆 Eventos: IEEE Quantum Week, Q2B, Qiskit Global Summer School, hackathons de QHack (Xanadu).</li></ul>
${box('key', '¡Felicidades por llegar hasta aquí!', 'Ya tienes las bases que muchos profesionales tardaron años en reunir. Ahora: haz el <a href="#/test/final">examen final</a>, completa los <a href="#/retos">retos</a> y ejecuta tu primer circuito en hardware real. Si quieres especializarte en seguridad, sigue con el <a href="#/m/13">módulo 13: ciberseguridad cuántica</a>. El campo necesita gente como tú. 🚀')}`,
        check: { q: '¿Cuál es la actitud correcta ante un anuncio de "ventaja cuántica" en prensa?', o: ['Creerlo inmediatamente', 'Leer el artículo original y compararlo con los mejores métodos clásicos', 'Ignorar todo', 'Vender tus acciones'], a: 1, e: 'Espíritu crítico: fuente original, baseline clásico y réplica independiente.' },
      },
    ],
  });
})();
