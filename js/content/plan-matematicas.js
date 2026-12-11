/* =====================================================================
 * plan-matematicas.js — Plan de estudio de las matemáticas que hacen falta
 * para entender la computación cuántica EN PROFUNDIDAD (más allá de las
 * "matemáticas mínimas" del módulo 1).
 *   QC.mathPlan.fases     fases ordenadas: horas, temas (para qué sirve en
 *                         cuántica + lección del curso), recursos, práctica,
 *                         código NumPy de comprobación y autoevaluación
 *   QC.mathPlan.metas     qué fases necesita cada objetivo
 *   QC.mathPlan.ramas     profundización por especialidad
 * Los fragmentos de Python se probaron con NumPy 2 el 11-dic-2026.
 * ===================================================================== */
(function () {
  const QC = window.QC;
  const R = {
    khanLA: ['Khan Academy · Álgebra lineal (español)', 'https://es.khanacademy.org/math/linear-algebra'],
    khanPre: ['Khan Academy · Precálculo: trigonometría y números complejos (español)', 'https://es.khanacademy.org/math/precalculus'],
    khanTrig: ['Khan Academy · Trigonometría (español)', 'https://es.khanacademy.org/math/trigonometry'],
    khanProb: ['Khan Academy · Estadística y probabilidad (español)', 'https://es.khanacademy.org/math/statistics-probability'],
    khanCripto: ['Khan Academy · Criptografía y aritmética modular (español)', 'https://es.khanacademy.org/computing/computer-science/cryptography'],
    b3LA: ['3Blue1Brown · Esencia del álgebra lineal (videos con subtítulos)', 'https://www.3blue1brown.com/topics/linear-algebra'],
    b3Calc: ['3Blue1Brown · Esencia del cálculo', 'https://www.3blue1brown.com/topics/calculus'],
    edx: ['edX · Fundamentos de Álgebra Lineal, Universidad del Rosario (español)', 'https://www.edx.org/es/learn/linear-algebra/universidad-del-rosario-fundamentos-de-algebra-lineal'],
    libre: ['LibreTexts · Un primer curso de álgebra lineal, Kuttler (libro libre en español)', 'https://espanol.libretexts.org/Bookshelves/Matematicas/Algebra_lineal/Un_Primer_Curso_de_%C3%81lgebra_Lineal_(Kuttler)'],
    mit: ['MIT 18.06SC · Álgebra lineal con Gilbert Strang (inglés)', 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/'],
    ibm1: ['IBM · Basics of Quantum Information, John Watrous (inglés)', 'https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information'],
    ibmAll: ['IBM · Los 4 cursos de Watrous (información, algoritmos, formulación general, corrección de errores)', 'https://quantum.cloud.ibm.com/learning/courses'],
    watrous: ['Watrous · Understanding Quantum Information and Computation (libro completo gratis, arXiv)', 'https://arxiv.org/abs/2507.11536'],
    penny: ['PennyLane Codebook (ejercicios interactivos)', 'https://pennylane.ai/codebook'],
    peikert: ['Peikert · A Decade of Lattice Cryptography (retículos, gratis)', 'https://eprint.iacr.org/2015/939'],
  };

  QC.mathPlan = {
    intro: 'Las lecciones del módulo 1 te dan las <b>matemáticas mínimas</b> para seguir el curso. Este plan es para ir <b>en profundidad</b>: entender por qué funcionan los algoritmos, leer artículos y libros de referencia y poder demostrar o derivar resultados por tu cuenta.',
    metas: [
      { id: 'usar', t: '🧩 Programar circuitos', d: 'Usar Qiskit o PennyLane entendiendo lo que haces', fases: ['f0', 'f1', 'f2', 'f4'] },
      { id: 'algo', t: '🧠 Entender los algoritmos', d: 'Deutsch-Jozsa, QFT, Shor y Grover con sus demostraciones', fases: ['f0', 'f1', 'f2', 'f3', 'f4', 'f5'] },
      { id: 'inv', t: '🔬 Investigación o posgrado', d: 'Leer a Nielsen & Chuang y artículos científicos', fases: ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6'] },
      { id: 'ciber', t: '🛡️ Ciberseguridad cuántica', d: 'Shor, criptografía post-cuántica y retículos', fases: ['f0', 'f1', 'f2', 'f5', 'f6'] },
    ],
    fases: [
      {
        id: 'f0', n: 0, t: 'Bases que se dan por supuestas', h: 8,
        para: 'Sin esto, las fórmulas de las lecciones parecen jeroglíficos. Casi todo es de preparatoria; repásalo rápido si ya lo dominas.',
        temas: [
          ['Funciones, exponentes y logaritmos (sobre todo log₂)', 'n qubits describen 2ⁿ amplitudes; la complejidad se mide en log N', '#/m/1/l/2'],
          ['Trigonometría: seno, coseno, radianes, identidades del ángulo doble', 'Ángulos θ y φ de la esfera de Bloch y compuertas de rotación', '#/m/2/l/4'],
          ['Sumatorias Σ y productos Π', 'Así se escriben los estados de muchos qubits y la QFT', '#/m/4/l/1'],
          ['Binario, XOR y producto punto módulo 2', 'Oráculos, Bernstein-Vazirani y Simon', '#/m/6/l/3'],
          ['Notación O grande (complejidad)', 'Comparar O(√N) de Grover con O(N) clásico', '#/m/7/l/4'],
        ],
        recursos: [R.khanTrig, R.khanPre],
        practica: ['#/ejercicios?m=1', 'Ejercicios del módulo 1'],
        py: `import numpy as np
n = 10
print("amplitudes de", n, "qubits:", 2 ** n)              # 1024
print("θ = π/2 en grados:", np.degrees(np.pi / 2))         # 90.0
print("cos²(θ/2) con θ = π/2:", np.cos(np.pi / 4) ** 2)    # 0.5: P(0) en el ecuador de Bloch
s, a = 0b1011, 0b0110
print("s·a mod 2 =", bin(s & a).count("1") % 2)            # 1: el producto punto de Bernstein-Vazirani`,
        auto: [
          ['¿Cuántos números complejos describen el estado general de 20 qubits?', '2²⁰ = 1 048 576 amplitudes.'],
          ['Si θ = 60° en la esfera de Bloch, ¿cuánto vale P(0) = cos²(θ/2)?', 'cos²(30°) = (√3/2)² = 3/4 = 75 %.'],
          ['Calcula 1011 · 0110 módulo 2.', '1·0 + 0·1 + 1·1 + 1·0 = 1 → resultado 1.'],
        ],
        domina: 'Lees una fórmula con Σ y logaritmos sin detenerte y pasas de grados a radianes de memoria.',
      },
      {
        id: 'f1', n: 1, t: 'Números complejos a fondo', h: 8,
        para: 'Las amplitudes son números complejos. La fase (el ángulo) es lo que produce la interferencia, el "superpoder" cuántico.',
        temas: [
          ['Forma binómica a + bi, suma, producto y conjugado', 'Calcular amplitudes y probabilidades |α|² = α·ᾱ', '#/m/1/l/3'],
          ['Módulo, argumento y forma polar r·e^{iφ}', 'Separar probabilidad (módulo) y fase (argumento)', '#/m/2/l/5'],
          ['Fórmula de Euler e^{iφ} = cos φ + i sen φ', 'Compuertas de fase S, T y P(λ); fase global vs. relativa', '#/m/3/l/4'],
          ['Raíces n-ésimas de la unidad', 'La base de la transformada cuántica de Fourier', '#/m/7/l/1'],
        ],
        recursos: [R.khanPre, R.b3LA],
        practica: ['#/ejercicios?m=1', 'Ejercicios 1.1 y 1.2 (complejos y módulo)'],
        py: `import numpy as np
z = 1 + 1j
print("módulo:", abs(z), "| fase (rad):", np.angle(z))          # √2 y π/4
print("Euler e^{iπ/4}:", np.exp(1j * np.pi / 4))               # = (1+i)/√2: la fase de la compuerta T
print("|z|² = z·z̄:", (z * np.conj(z)).real)                   # 2
raices = np.exp(2j * np.pi * np.arange(4) / 4)                 # raíces 4-ésimas de la unidad (QFT)
print("suman 0:", np.isclose(raices.sum(), 0))               # True: interferencia destructiva (base de la QFT)`,
        auto: [
          ['Calcula (2 + i)(1 − 3i) y su módulo al cuadrado.', '2 − 6i + i − 3i² = 5 − 5i; |5 − 5i|² = 25 + 25 = 50.'],
          ['¿Por qué e^{iφ}|ψ⟩ es físicamente el mismo estado que |ψ⟩?', 'Porque |e^{iφ}| = 1: multiplica todas las amplitudes por un número de módulo 1 y no cambia ninguna probabilidad (fase global).'],
          ['¿Cuánto suman las 8 raíces octavas de la unidad?', '0: se reparten simétricamente en el círculo y se cancelan.'],
        ],
        domina: 'Pasas de forma binómica a polar sin pensar y ves e^{iπ/4} como "girar 45°".',
      },
      {
        id: 'f2', n: 2, t: 'Álgebra lineal I: vectores, matrices y notación de Dirac', h: 20,
        para: 'Es el idioma de la computación cuántica: los estados son vectores y las compuertas son matrices. Es la fase más importante; dedícale tiempo.',
        temas: [
          ['Vectores, combinación lineal, base y dimensión', 'Un estado es una combinación lineal de |0⟩ y |1⟩', '#/m/1/l/4'],
          ['Producto interno complejo, norma y ortogonalidad', 'Normalización y estados distinguibles (⟨0|1⟩ = 0)', '#/m/2/l/6'],
          ['Matrices: producto, inversa, transpuesta conjugada (†)', 'Componer compuertas y deshacerlas (U† = U⁻¹)', '#/m/1/l/5'],
          ['Matrices unitarias y hermíticas', 'Toda compuerta es unitaria; todo observable es hermítico', '#/m/3/l/1'],
          ['Notación bra-ket, producto exterior |ψ⟩⟨φ| y proyectores', 'Medición, regla de Born y operadores', '#/m/2/l/3'],
          ['Cambio de base', 'Medir en las bases X e Y; Hadamard como cambio de base', '#/m/3/l/3'],
        ],
        recursos: [R.b3LA, R.khanLA, R.edx, R.libre, R.mit],
        practica: ['#/ejercicios?m=2', 'Ejercicios de los módulos 2 y 3'],
        py: `import numpy as np
ket0, ket1 = np.array([1, 0]), np.array([0, 1])
psi = (ket0 + 1j * ket1) / np.sqrt(2)
print("⟨ψ|ψ⟩ =", round(np.vdot(psi, psi).real, 6))              # 1.0: normalizado (vdot conjuga el primero)
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
print("H es unitaria:", np.allclose(H.conj().T @ H, np.eye(2)))
print("H|0⟩ =", H @ ket0)                                       # |+⟩
P0 = np.outer(ket0, ket0.conj())                                # proyector |0⟩⟨0|
print("P(0) =", round(np.vdot(psi, P0 @ psi).real, 6))          # regla de Born: 0.5`,
        auto: [
          ['Demuestra que H·H = I. ¿Qué significa para un circuito?', 'H² = ½[[1,1],[1,−1]]² = ½[[2,0],[0,2]] = I. Aplicar Hadamard dos veces deja el qubit como estaba.'],
          ['¿Es unitaria la matriz [[1, 0], [0, i]] (la compuerta S)? Comprueba S†S.', 'S† = [[1,0],[0,−i]]; S†S = [[1,0],[0,−i·i]] = [[1,0],[0,1]] = I. Sí.'],
          ['Escribe |+⟩⟨+| como matriz.', '½[[1,1],[1,1]].'],
        ],
        domina: 'Multiplicas matrices 2×2 y 4×4 a mano, compruebas si una matriz es unitaria y traduces entre kets y vectores columna con soltura.',
      },
      {
        id: 'f3', n: 3, t: 'Álgebra lineal II: valores propios y funciones de matrices', h: 14,
        para: 'Los valores propios son los resultados posibles de una medición, y la exponencial de matrices explica de dónde salen las rotaciones y la evolución en el tiempo.',
        temas: [
          ['Valores y vectores propios, polinomio característico', 'Resultados de medir un observable; estimación de fase (QPE)', '#/m/7/l/2'],
          ['Descomposición espectral y diagonalización', 'Escribir un observable como suma de proyectores', '#/m/2/l/6'],
          ['Exponencial de una matriz e^{−iθA/2}', 'Compuertas RX, RY, RZ y simulación hamiltoniana', '#/m/3/l/5'],
          ['Traza, determinante, conmutador [A, B]', 'Identidades de compuertas, valores esperados y si dos medidas son compatibles', '#/m/3/l/6'],
          ['Matrices de Pauli como base de las matrices 2×2', 'Cualquier operador de un qubit es combinación de I, X, Y, Z', '#/m/3/l/2'],
        ],
        recursos: [R.b3LA, R.mit, R.ibm1],
        practica: ['#/ejercicios?m=3', 'Ejercicios del módulo 3'],
        py: `import numpy as np
from numpy.linalg import eigh
X = np.array([[0, 1], [1, 0]])
vals, vecs = eigh(X)
print("valores propios de X:", vals)                            # -1 y +1
print("vector propio de +1:", np.round(vecs[:, 1], 3))          # |+⟩
# Exponencial de matriz: RX(θ) = e^{-iθX/2} = cos(θ/2) I - i sin(θ/2) X
theta = np.pi
RX = np.cos(theta / 2) * np.eye(2) - 1j * np.sin(theta / 2) * X
D = vecs @ np.diag(np.exp(-1j * theta / 2 * vals)) @ vecs.conj().T   # misma matriz vía descomposición espectral
print("RX(π) coincide:", np.allclose(RX, D), "| traza de X:", np.trace(X))`,
        auto: [
          ['¿Cuáles son los valores y vectores propios de Z?', '+1 con |0⟩ y −1 con |1⟩: por eso medir en la base Z da 0 o 1.'],
          ['Calcula el conmutador [X, Z] = XZ − ZX.', 'XZ = [[0,−1],[1,0]], ZX = [[0,1],[−1,0]] → [X, Z] = [[0,−2],[2,0]] = −2iY. No conmutan: no se pueden medir a la vez con precisión.'],
          ['¿Por qué e^{−iθA/2} es unitaria si A es hermítica?', 'Su adjunta es e^{+iθA/2} (A† = A) y el producto de ambas es e⁰ = I.'],
        ],
        domina: 'Diagonalizas una matriz 2×2 hermítica a mano y sabes por qué RZ(θ) = e^{−iθZ/2}.',
      },
      {
        id: 'f4', n: 4, t: 'Producto tensorial y probabilidad', h: 12,
        para: 'El producto tensorial explica cómo se combinan varios qubits y qué es el entrelazamiento; la probabilidad explica qué significan los resultados (shots) de un ordenador real.',
        temas: [
          ['Producto tensorial (Kronecker) de vectores y matrices', 'Estados de n qubits y compuertas que actúan en uno solo (I ⊗ H)', '#/m/4/l/1'],
          ['Estados separables vs. entrelazados', 'Estados de Bell y GHZ; por qué no se pueden "factorizar"', '#/m/4/l/3'],
          ['Matrices de compuertas de 2 qubits (CNOT, CZ, SWAP)', 'Escribirlas como 4×4 y con proyectores: |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X', '#/m/4/l/2'],
          ['Probabilidad discreta, valor esperado y varianza', 'Regla de Born y ⟨Z⟩ = P(0) − P(1)', '#/m/2/l/3'],
          ['Distribución binomial y error estadístico ~1/√shots', 'Cuántos shots necesitas para estimar una probabilidad', '#/m/5/l/6'],
        ],
        recursos: [R.khanProb, R.ibm1, R.penny],
        practica: ['#/ejercicios?m=4', 'Ejercicios del módulo 4'],
        py: `import numpy as np
ket0 = np.array([1, 0]); H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
bell = CNOT @ np.kron(H @ ket0, ket0)                           # (|00⟩ + |11⟩)/√2
print("Bell:", np.round(bell, 3))
# ¿Separable? Un estado de 2 qubits es producto si su matriz 2×2 de amplitudes tiene rango 1
print("rango (1 = separable, 2 = entrelazado):", np.linalg.matrix_rank(bell.reshape(2, 2)))
# Estadística de shots: el error de estimar p=0.5 baja como 1/√shots
rng = np.random.default_rng(7)
for shots in (100, 10_000):
    est = rng.binomial(shots, 0.5, size=2000) / shots
    print(f"{shots:>6} shots → desviación ≈ {est.std():.4f} (teoría {np.sqrt(0.25 / shots):.4f})")`,
        auto: [
          ['Calcula |0⟩ ⊗ |+⟩ como vector de 4 componentes.', '(1/√2)(1, 1, 0, 0) = (|00⟩ + |01⟩)/√2. Es separable.'],
          ['¿Es separable (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2?', 'Sí: es |+⟩ ⊗ |+⟩ (su matriz de amplitudes ½[[1,1],[1,1]] tiene rango 1).'],
          ['Quieres estimar una probabilidad con un error de ±1 %. ¿Cuántos shots necesitas aproximadamente?', 'Error ≈ √(p(1−p)/shots) ≤ 0,5/√shots = 0,01 → shots ≈ 2 500.'],
        ],
        domina: 'Escribes la matriz 4×4 de cualquier compuerta de dos qubits y sabes decidir si un estado está entrelazado.',
      },
      {
        id: 'f5', n: 5, t: 'Las matemáticas de los algoritmos', h: 16,
        para: 'Aquí está la "magia" de Shor y Grover: teoría de números, la transformada de Fourier y un poco de geometría.',
        temas: [
          ['Aritmética modular, máximo común divisor y algoritmo de Euclides', 'La reducción de factorizar a encontrar un periodo (Shor)', '#/m/7/l/3'],
          ['Orden de un número módulo N y exponenciación modular', 'La función a^x mod N que Shor ejecuta en superposición', '#/m/7/l/3'],
          ['Fracciones continuas', 'Recuperar el periodo r a partir de la medición de la QFT', '#/m/7/l/3'],
          ['Transformada discreta de Fourier y de Walsh-Hadamard', 'QFT, estimación de fase y H⊗ⁿ en Deutsch-Jozsa', '#/m/7/l/1'],
          ['Álgebra lineal sobre bits (módulo 2)', 'Resolver el sistema de ecuaciones del algoritmo de Simon', '#/m/6/l/4'],
          ['Geometría de reflexiones y rotaciones en un plano', 'Por qué Grover necesita ~(π/4)√N iteraciones', '#/m/7/l/4'],
        ],
        recursos: [R.khanCripto, R.ibmAll, R.watrous],
        practica: ['#/ejercicios?m=7', 'Ejercicios de los módulos 6 y 7'],
        py: `import numpy as np
from fractions import Fraction
from math import gcd
# Shor para N = 15 con a = 7: buscar el periodo r de 7^x mod 15
N, a = 15, 7
r = next(x for x in range(1, N) if pow(a, x, N) == 1)
print("periodo r =", r)                                          # 4
print("factores:", gcd(a ** (r // 2) - 1, N), gcd(a ** (r // 2) + 1, N))   # 3 y 5
# La QFT devuelve aproximaciones de k/r; las fracciones continuas recuperan r
print("0.75 →", Fraction(0.75).limit_denominator(N))            # 3/4 → r = 4
# La QFT es la DFT (con signo +) normalizada: es unitaria
n = 8; w = np.exp(2j * np.pi / n)
F = np.array([[w ** (j * k) for k in range(n)] for j in range(n)]) / np.sqrt(n)
print("QFT unitaria:", np.allclose(F.conj().T @ F, np.eye(n)))
# Grover: con N elementos, ~ (π/4)·√N iteraciones
N2 = 1_000_000; print("iteraciones de Grover para 10^6:", round(np.pi / 4 * np.sqrt(N2)))`,
        auto: [
          ['Encuentra el periodo de 2^x mod 15 y úsalo para factorizar 15.', '2, 4, 8, 1 → r = 4. mcd(2² − 1, 15) = 3 y mcd(2² + 1, 15) = 5.'],
          ['¿Por qué Grover hace ~(π/4)√N iteraciones y no más?', 'Cada iteración gira el estado un ángulo 2θ con sen θ = 1/√N; tras ~(π/4)√N giros llega a la solución, y si sigues, se pasa y la probabilidad baja.'],
          ['¿Qué da H⊗ⁿ aplicado a |0…0⟩?', 'La superposición uniforme de los 2ⁿ estados, cada uno con amplitud 1/√2ⁿ.'],
        ],
        domina: 'Puedes explicar en una pizarra por qué Shor factoriza en tiempo polinómico y por qué Grover solo da una ventaja cuadrática.',
      },
      {
        id: 'f6', n: 6, t: 'Profundización: elige tu rama', h: 20,
        para: 'Con las fases 0–5 ya entiendes el curso a fondo. Para investigar o especializarte, elige una o más ramas (unas 25 horas cada una).',
        temas: [
          ['Información cuántica: matriz densidad, traza parcial, canales de Kraus, fidelidad y entropía de von Neumann', 'Ruido, decoherencia y entrelazamiento de estados mixtos', '#/m/9/l/3'],
          ['Corrección de errores: grupo de Pauli, formalismo de estabilizadores, códigos lineales binarios', 'Código de superficie, qubits lógicos y decodificadores', '#/m/9/l/5'],
          ['Optimización y QML: cálculo multivariable, gradientes, regla de desplazamiento de parámetro', 'VQE, QAOA y redes cuánticas entrenables', '#/m/10/l/1'],
          ['Criptografía post-cuántica: retículos, polinomios módulo q, problema LWE', 'Por qué ML-KEM y ML-DSA resisten a Shor (y sus posibles atajos)', '#/m/8/l/3'],
          ['Complejidad computacional: P, NP, BQP y oráculos', 'Qué puede y qué no puede acelerar un ordenador cuántico', '#/m/1/l/2'],
        ],
        recursos: [R.ibmAll, R.watrous, R.b3Calc, R.peikert],
        practica: ['#/ejercicios?m=9', 'Ejercicios de los módulos 8, 9 y 10'],
        py: `import numpy as np
bell = np.array([1, 0, 0, 1]) / np.sqrt(2)
rho = np.outer(bell, bell.conj())                               # matriz densidad del par de Bell
# Traza parcial sobre el qubit B: lo que "ve" Alice si no tiene acceso a Bob
rhoA = rho.reshape(2, 2, 2, 2).trace(axis1=1, axis2=3)
print("ρ_A =", np.round(rhoA.real, 3).tolist())                # I/2: completamente mezclado
print("pureza Tr(ρ_A²) =", round(np.trace(rhoA @ rhoA).real, 3))  # 0.5 < 1 → entrelazado
p = np.linalg.eigvalsh(rhoA)
print("entropía de von Neumann =", round(-sum(x * np.log2(x) for x in p if x > 0), 3), "bit")  # 1 bit`,
        auto: [
          ['¿Qué matriz densidad tiene |0⟩? ¿Y una moneda cuántica 50/50 "clásica" (mezcla)?', '|0⟩⟨0| = [[1,0],[0,0]] (pura). La mezcla es I/2 = [[½,0],[0,½]] (pureza ½).'],
          ['¿Qué significa que XX y ZZ conmuten y estabilicen a (|00⟩ + |11⟩)/√2?', 'Que el estado es vector propio +1 de ambos: medirlos detecta errores sin destruir la información (base de los códigos de estabilizadores).'],
          ['En la regla de desplazamiento de parámetro, ¿cómo se calcula ∂⟨H⟩/∂θ para una rotación?', '[⟨H⟩(θ + π/2) − ⟨H⟩(θ − π/2)] / 2: dos ejecuciones del mismo circuito con el ángulo desplazado.'],
        ],
        domina: 'Lees el capítulo correspondiente de Nielsen & Chuang o un artículo de arXiv de tu rama y reproduces sus cálculos.',
      },
    ],
    libros: [
      ['Para empezar (sin miedo)', 'Yanofsky y Mannucci, <i>Quantum Computing for Computer Scientists</i>: los dos primeros capítulos son un curso de complejos y álgebra lineal pensado para informáticos.'],
      ['Álgebra lineal de verdad', 'Gilbert Strang, <i>Introduction to Linear Algebra</i> (acompaña al curso 18.06 del MIT). En español: el libro libre de Kuttler en LibreTexts.'],
      ['Puente a la cuántica', 'John Watrous, <i>Understanding Quantum Information and Computation</i> (gratis en arXiv y como cursos de IBM). N. David Mermin, <i>Quantum Computer Science</i>.'],
      ['La referencia', 'Nielsen y Chuang, <i>Quantum Computation and Quantum Information</i>: el capítulo 2 resume todas las matemáticas; léelo después de la fase 3.'],
    ],
    consejos: [
      'Haz los cálculos <b>a mano</b> primero y comprueba después con NumPy: el objetivo es entender, no solo obtener el número.',
      'Estudia en bloques cortos y frecuentes; el <a href="#/repaso">repaso espaciado</a> del curso te devuelve las tarjetas justo antes de olvidarlas.',
      'Explica cada tema en voz alta como si se lo contaras a un compañero (técnica de Feynman). Si te atoras, ahí está la laguna.',
      'Alterna teoría y práctica: después de cada fase, vuelve a las lecciones que la usan; las entenderás de otra forma.',
      'Si una fase ya la dominas, haz su autoevaluación: si aciertas las tres preguntas, sáltala sin culpa.',
    ],
  };

  // ------------------------------------------------------------------ Explicaciones fáciles (una por tema, en el mismo orden)
  // [en sencillo, ejemplo resuelto]. Pensadas para quien empieza desde cero: la curva es más larga, pero sin saltos.
  const EXP = {
    f0: [
      ['Un exponente cuenta cuántas veces multiplicas: 2³ = 2·2·2 = 8. El logaritmo es la pregunta al revés: "¿cuántas veces tuve que multiplicar 2 para llegar a 8?" → log₂ 8 = 3.', '¿Cuántos qubits necesitas para tener al menos un millón de estados? 2¹⁰ = 1 024 y 2²⁰ = 1 048 576. Como log₂(1 000 000) ≈ 19,9, necesitas <b>20 qubits</b>.'],
      ['Imagina un reloj de radio 1. El coseno dice cuánto se mueve la manecilla hacia la derecha y el seno cuánto sube. Los radianes miden una vuelta completa como 2π (≈ 6,28) en lugar de 360°. Siempre se cumple cos²θ + sen²θ = 1.', 'Un qubit en el ecuador de la esfera de Bloch tiene θ = 90° = π/2. Entonces P(0) = cos²(θ/2) = cos²(45°) = (0,707)² = <b>0,5</b>: sale 0 o 1 la mitad de las veces.'],
      ['Σ es la instrucción "suma todo esto". El número de abajo dice dónde empiezas y el de arriba dónde terminas. Π es lo mismo, pero multiplicando.', 'Σ (de k = 1 a 3) de k² = 1 + 4 + 9 = <b>14</b>. En cuántica, |ψ⟩ = Σₓ αₓ|x⟩ se lee "una amplitud αₓ por cada cadena de bits x".'],
      ['XOR (⊕) es "uno u otro, pero no los dos": 0⊕0 = 0, 0⊕1 = 1, 1⊕0 = 1, 1⊕1 = 0. Es como sumar y quedarte solo con si el resultado es par (0) o impar (1).', '101 ⊕ 011 = <b>110</b> (bit a bit). Producto punto módulo 2 de 101 y 111: 1·1 + 0·1 + 1·1 = 2 → par → <b>0</b>.'],
      ['La notación O grande no mide segundos: mide cómo crece el trabajo cuando el problema crece. O(N) crece al mismo ritmo que N; O(√N) mucho más despacio.', 'Buscar entre 1 000 000 de cajas sin pistas: O(N) ≈ 1 000 000 revisiones. Con Grover, O(√N) ≈ 1 000 (en realidad unas <b>785</b>).'],
    ],
    f1: [
      ['Un número complejo es un punto en un mapa: a pasos a la derecha y b pasos hacia arriba. La i es "un paso hacia arriba" y cumple i² = −1. El conjugado es el reflejo en un espejo horizontal: cambias el signo de b.', '(1 + 2i)(3 − i) = 3 − i + 6i − 2i² = 3 + 5i + 2 = <b>5 + 5i</b>. Su conjugado es 5 − 5i.'],
      ['En vez de "derecha y arriba", describes el punto con "qué tan lejos está" (módulo r) y "hacia dónde apunta" (ángulo φ): z = r·e^{iφ}.', '1 + i: módulo √(1² + 1²) = √2 y ángulo 45° = π/4, así que 1 + i = √2·e^{iπ/4}. En cuántica, el módulo al cuadrado es la <b>probabilidad</b> y el ángulo es la <b>fase</b>.'],
      ['e^{iφ} es una flecha de largo 1 que apunta al ángulo φ. Multiplicar por ella es <b>girar</b> sin estirar.', 'e^{iπ/2} = i (cuarto de vuelta) y e^{iπ} = −1 (media vuelta). La compuerta T multiplica la parte |1⟩ por e^{iπ/4}: la gira <b>45°</b> sin cambiar ninguna probabilidad.'],
      ['Las raíces n-ésimas de la unidad son n flechas que reparten el círculo en partes iguales, como rebanadas de pizza.', 'Las raíces cuartas son 1, i, −1 y −i. Suman <b>0</b> porque se cancelan por parejas. La QFT usa estas flechas para que las amplitudes se cancelen o se refuercen.'],
    ],
    f2: [
      ['Un vector es una lista de números. Una combinación lineal es una receta: "tanto de este ingrediente + tanto de este otro". Una base es un juego de ingredientes con el que puedes preparar cualquier receta.', '(3, 4) = 3·(1, 0) + 4·(0, 1). Un qubit es lo mismo: α|0⟩ + β|1⟩ = α·(1, 0) + β·(0, 1) = <b>(α, β)</b>.'],
      ['El producto interno mide cuánto se parecen dos vectores: si da 0, son perpendiculares (ortogonales) y no se parecen en nada. La norma es el largo del vector. Con números complejos, el primer vector se conjuga.', '⟨0|1⟩ = 1·0 + 0·1 = <b>0</b>: |0⟩ y |1⟩ son ortogonales. Para un qubit, ⟨ψ|ψ⟩ = |α|² + |β|² debe valer <b>1</b> (las probabilidades suman 100 %).'],
      ['Una matriz es una máquina: entra un vector y sale otro. Multiplicar matrices es encadenar máquinas, y el orden importa. La daga † es "voltear y reflejar": transponer (filas por columnas) y conjugar.', 'X = [[0, 1], [1, 0]] aplicada a (1, 0) da (0, 1): convierte |0⟩ en <b>|1⟩</b>. La daga de [[1, 2i], [0, 3]] es <b>[[1, 0], [−2i, 3]]</b>.'],
      ['Unitaria: máquina que no pierde ni crea probabilidad y que siempre se puede deshacer (U†U = I). Hermítica: igual a su propia daga (A† = A); son las que sirven para describir mediciones.', 'H·H = ½[[2, 0], [0, 2]] = I, así que H es <b>unitaria</b> (y su propia inversa). Z = [[1, 0], [0, −1]] es <b>hermítica</b>: sus resultados posibles son +1 y −1.'],
      ['|ψ⟩ (ket) es un vector columna. ⟨ψ| (bra) es el mismo vector acostado y conjugado. ⟨a|b⟩ (bra por ket) es un número; |a⟩⟨b| (ket por bra) es una matriz.', '|0⟩⟨0| = [[1, 0], [0, 0]]: es un proyector que "se queda solo con la parte 0". La probabilidad de medir 0 es ⟨ψ|0⟩⟨0|ψ⟩ = <b>|α|²</b>.'],
      ['Cambiar de base es describir lo mismo con otros ingredientes, como dar una dirección con "norte y este" o con "noreste y noroeste".', '|0⟩ = (|+⟩ + |−⟩)/√2. Por eso, si mides |0⟩ en la base X, sale + o − al <b>50 %</b>. La compuerta H es la máquina que traduce entre las bases Z y X.'],
    ],
    f3: [
      ['Un vector propio es una dirección que la máquina no gira: solo la estira, la encoge o la voltea. El valor propio dice cuánto.', 'X|+⟩ = |+⟩ (valor propio <b>+1</b>) y X|−⟩ = −|−⟩ (valor propio <b>−1</b>). Para encontrarlos a mano: det(X − λI) = λ² − 1 = 0 → λ = ±1.'],
      ['Cualquier observable se puede escribir como una suma de "resultado × proyector", una por cada resultado posible. Así se ve de un vistazo qué puede salir y en qué estado queda el qubit.', 'Z = (+1)|0⟩⟨0| + (−1)|1⟩⟨1|. Del mismo modo, X = |+⟩⟨+| − |−⟩⟨−|.'],
      ['Igual que e^{iφ} gira un número, e^{−iθA/2} gira un qubit alrededor del eje A. Si A² = I (como en X, Y, Z) hay un atajo: e^{−iθA/2} = cos(θ/2)·I − i·sen(θ/2)·A.', 'RX(π) = cos(π/2)·I − i·sen(π/2)·X = <b>−iX</b>: es una compuerta X con una fase global que no se nota.'],
      ['La traza suma la diagonal. El determinante dice si la máquina se puede deshacer (≠ 0). El conmutador [A, B] = AB − BA pregunta "¿importa el orden?": si da 0, no importa.', 'Tr(Z) = 1 + (−1) = <b>0</b>. [X, Z] = −2iY ≠ 0: medir X y luego Z no es lo mismo que al revés.'],
      ['I, X, Y y Z son como los colores primarios: mezclándolos sale cualquier matriz 2×2. Por eso se habla de "cadenas de Pauli" para describir operadores de muchos qubits.', '[[a, b], [b, d]] = ((a + d)/2)·I + b·X + ((a − d)/2)·Z. Por ejemplo, [[3, 1], [1, 1]] = <b>2I + X + Z</b>. Así se escriben los hamiltonianos en VQE.'],
    ],
    f4: [
      ['Para juntar dos qubits multiplicas "cada número del primero por cada número del segundo": de 2 + 2 números salen 2 × 2 = 4. Con n qubits salen 2ⁿ.', '|0⟩ ⊗ |1⟩ = (1, 0) ⊗ (0, 1) = (1·0, 1·1, 0·0, 0·1) = <b>(0, 1, 0, 0) = |01⟩</b>. Con matrices, I ⊗ H aplica H solo al segundo qubit.'],
      ['Separable: puedes describir cada qubit por su cuenta. Entrelazado: solo tiene sentido describirlos juntos; lo que le pasa a uno está ligado al otro.', 'Pon las 4 amplitudes en un cuadrito [[a₀₀, a₀₁], [a₁₀, a₁₁]]. Es separable solo si a₀₀·a₁₁ = a₀₁·a₁₀. En el estado de Bell: (1/√2)(1/√2) = ½ ≠ 0·0 → <b>entrelazado</b>.'],
      ['CNOT significa "si el primero es 1, voltea el segundo". Como matriz 4×4, deja igual |00⟩ y |01⟩ e intercambia |10⟩ con |11⟩.', 'CNOT = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X. Aplicada a (|0⟩ + |1⟩)/√2 ⊗ |0⟩ da <b>(|00⟩ + |11⟩)/√2</b>: el estado de Bell.'],
      ['El valor esperado es el promedio que verías si repitieras el experimento muchísimas veces. La varianza dice cuánto se alejan los resultados de ese promedio.', 'Si P(0) = 0,8 y P(1) = 0,2, el valor esperado de Z es (+1)(0,8) + (−1)(0,2) = <b>0,6</b>.'],
      ['Con pocas repeticiones (shots) el resultado "baila" mucho. Para reducir el error a la mitad necesitas cuatro veces más shots (el error baja como 1/√shots).', 'Con p = 0,5: 100 shots dan un error típico de √(0,25/100) = <b>0,05</b> (±5 %); 10 000 shots, <b>0,005</b> (±0,5 %).'],
    ],
    f5: [
      ['"Mod" es la aritmética del reloj: en un reloj de 12 horas, 10 + 5 = 3. El máximo común divisor (mcd) es el número más grande que divide a dos números; el algoritmo de Euclides lo encuentra dividiendo y quedándose con el residuo.', 'mcd(15, 9): 15 = 1·9 + 6; 9 = 1·6 + 3; 6 = 2·3 + 0 → mcd = <b>3</b>.'],
      ['Si en un reloj de N horas vas multiplicando por a, tarde o temprano vuelves a 1. El número de pasos que tardas es el orden r: el "ritmo" que Shor busca.', '7 mod 15: 7 → 49 mod 15 = 4 → 28 mod 15 = 13 → 91 mod 15 = 1. Orden <b>r = 4</b>. Entonces mcd(7² − 1, 15) = mcd(48, 15) = 3 y mcd(7² + 1, 15) = mcd(50, 15) = 5: <b>15 = 3 × 5</b>.'],
      ['Las fracciones continuas son la mejor forma de adivinar la fracción sencilla que se esconde detrás de un número decimal.', '0,75 = 1 / (1 + 1/3) = <b>3/4</b>. Si la QFT mide un valor cercano a 0,75, el periodo probable es <b>4</b>.'],
      ['La transformada de Fourier separa una señal en sus ritmos, como el ecualizador de un estéreo que te dice qué notas suenan. La QFT hace eso con las amplitudes y revela el periodo.', 'La lista (1, 0, 0, 0, 1, 0, 0, 0) se repite cada 4 posiciones. Su transformada solo tiene picos en las posiciones múltiplo de 8/4 = 2: <b>0, 2, 4 y 6</b>.'],
      ['Es resolver ecuaciones donde 1 + 1 = 0 (solo existen 0 y 1). El algoritmo de Simon te da ecuaciones de este tipo y con ellas descubres el secreto s.', 'Simon devuelve y = 110 e y = 011 (con 3 bits). s = 111 cumple ambas: 1+1+0 = 0 y 0+1+1 = 0 (módulo 2). Secreto: <b>s = 111</b>.'],
      ['Cada paso de Grover son dos reflejos en un espejo, y dos reflejos equivalen a un giro. Vas girando poco a poco hacia la respuesta correcta; si giras de más, te pasas.', 'Con N = 4: sen θ = 1/√4 = ½ → θ = 30°. Empiezas a 30° y cada paso gira 60°: tras <b>un solo paso</b> estás a 90°, sobre la respuesta, con 100 % de probabilidad.'],
    ],
    f6: [
      ['La matriz densidad describe un qubit cuando no sabes del todo cómo está (por ruido, o porque está entrelazado con otro). La traza parcial es "mirar solo tu parte" de un sistema compartido.', 'La mitad de un par de Bell es ρ = I/2: para Alice parece una moneda al aire, aunque el par completo está en un estado perfecto. Su entropía es <b>1 bit</b>.'],
      ['En vez de describir el estado, describes las preguntas a las que siempre responde "sí" (+1). Si una de esas preguntas empieza a responder "no", detectas un error sin mirar los datos.', 'Código de repetición |000⟩/|111⟩: Z₁Z₂ y Z₂Z₃ valen +1. Si un error voltea el qubit 2, <b>ambos dan −1</b> → sabes que fue el qubit 2 y lo corriges.'],
      ['Entrenar un circuito es ajustar perillas (ángulos) para que una cuenta baje, como bajar una montaña con los ojos vendados siguiendo la pendiente. El gradiente es esa pendiente.', 'Si ⟨Z⟩(θ) = cos θ, la regla de desplazamiento da [cos(θ + π/2) − cos(θ − π/2)]/2 = (−sen θ − sen θ)/2 = <b>−sen θ</b>: justo la derivada.'],
      ['Un retículo es una cuadrícula infinita de puntos en muchas dimensiones. Si a un punto le sumas un poco de ruido, encontrar el punto original es dificilísimo, incluso para un ordenador cuántico (hasta donde se sabe).', 'LWE de juguete: te doy b = a·s + e (mod 17) con un ruido e pequeño (−1, 0 o 1). Sin ruido, despejar s sería fácil; con ruido y cientos de dimensiones, nadie sabe hacerlo rápido. Es la base de <b>ML-KEM</b>.'],
      ['Las clases de complejidad son "cajones" de problemas según lo difíciles que son. BQP es el cajón de lo que un ordenador cuántico resuelve rápido.', 'Factorizar está en BQP (gracias a Shor), pero no se cree que sea de los problemas más difíciles de NP. Por eso un ordenador cuántico <b>no</b> resuelve "todo" rápido.'],
    ],
  };
  const SIMPLE = {
    f0: 'Aprender a contar, dar vueltas y entender por qué cada qubit nuevo <b>duplica</b> lo que puedes describir.',
    f1: 'Números con flechita: no solo dicen "cuánto", también "hacia dónde". Cuando dos flechas apuntan al revés, se borran: eso es la <b>interferencia</b>.',
    f2: 'Un qubit es una <b>cajita</b> con dos compartimentos y las compuertas son <b>máquinas</b> que reacomodan lo de adentro (y siempre se pueden deshacer).',
    f3: 'Lo que una máquina deja "en su sitio" (los vectores propios) te dice <b>qué puede salir</b> al medir.',
    f4: 'Juntar cajitas: a veces quedan unidas con <b>pegamento mágico</b> (entrelazadas). Y como medir es azar, hay que repetir muchas veces.',
    f5: 'Los trucos de magia: Shor encuentra el <b>ritmo</b> de una canción para romper candados y Grover encuentra lo escondido <b>girando</b> poco a poco.',
    f6: 'Elegir tu especialidad: ruido, corrección de errores, inteligencia artificial cuántica, candados post-cuánticos o los límites de lo posible.',
  };
  const HORAS = { f0: 12, f1: 10, f2: 28, f3: 18, f4: 16, f5: 22, f6: 25 };
  QC.mathPlan.fases.forEach((f) => { f.explica = EXP[f.id] || []; f.simple = SIMPLE[f.id] || ''; f.h = HORAS[f.id] || f.h; });

  // Cómo se leen los símbolos (para no atascarse en la notación)
  QC.mathPlan.simbolos = [
    ['|ψ⟩', '"ket psi"', 'Un estado: un vector columna', '|0⟩ = (1, 0)'],
    ['⟨ψ|', '"bra psi"', 'El mismo vector, acostado y conjugado', '⟨0| = (1  0)'],
    ['⟨φ|ψ⟩', '"bra-ket" o producto interno', 'Cuánto se parecen: da un número', '⟨0|1⟩ = 0'],
    ['|φ⟩⟨ψ|', 'producto exterior', 'Da una matriz (p. ej. un proyector)', '|0⟩⟨0| = [[1,0],[0,0]]'],
    ['|α|²', '"módulo de alfa al cuadrado"', 'Probabilidad de un resultado', '|1/√2|² = ½'],
    ['z̄ o z*', '"conjugado de z"', 'Cambia el signo de la parte imaginaria', '3 + 2i → 3 − 2i'],
    ['U†', '"U daga"', 'Transpuesta conjugada; deshace una compuerta unitaria', 'U†U = I'],
    ['⊗', '"tensor" o "producto tensorial"', 'Juntar sistemas (qubits)', '|0⟩ ⊗ |1⟩ = |01⟩'],
    ['⊕', '"XOR" o "suma módulo 2"', 'Uno u otro, pero no los dos', '1 ⊕ 1 = 0'],
    ['Σ', '"sumatoria"', 'Suma todos los términos', 'Σ k (k = 1..3) = 6'],
    ['e^{iφ}', '"e a la i fi"', 'Un giro de ángulo φ', 'e^{iπ} = −1'],
    ['a mod N', '"a módulo N"', 'El residuo de dividir a entre N', '17 mod 5 = 2'],
    ['mcd(a, b)', '"máximo común divisor"', 'El mayor número que divide a ambos', 'mcd(12, 18) = 6'],
    ['Tr(A)', '"traza de A"', 'Suma de la diagonal', 'Tr(Z) = 0'],
    ['[A, B]', '"conmutador de A y B"', 'AB − BA: ¿importa el orden?', '[X, Z] = −2iY'],
    ['O(f(N))', '"del orden de"', 'Cómo crece el trabajo con N', 'Grover: O(√N)'],
  ];

  // Enlace al plan al final de las lecciones de "matemáticas mínimas" del módulo 1
  const m1 = (QC.modules || []).find((m) => m.id === 1);
  if (m1) {
    m1.lessons.filter((l) => ['1-3', '1-4', '1-5'].includes(l.id)).forEach((l) => {
      const orig = l.html;
      l.html = (...a) => orig(...a) + '<div class="callout tip"><b>🧮 ¿Quieres dominar esto a fondo?</b>Esta lección te da lo justo para seguir el curso. El <a href="#/matematicas">plan de matemáticas para la cuántica</a> te lleva paso a paso hasta el nivel de los libros de referencia, con calendario, recursos gratuitos y autoevaluación.</div>';
    });
  }
})();
