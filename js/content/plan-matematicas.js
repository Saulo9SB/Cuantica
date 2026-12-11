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
        para: 'Con las fases 0–5 ya entiendes el curso a fondo. Para investigar o especializarte, elige una o más ramas (unas 20 horas cada una).',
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

  // Enlace al plan al final de las lecciones de "matemáticas mínimas" del módulo 1
  const m1 = (QC.modules || []).find((m) => m.id === 1);
  if (m1) {
    m1.lessons.filter((l) => ['1-3', '1-4', '1-5'].includes(l.id)).forEach((l) => {
      const orig = l.html;
      l.html = (...a) => orig(...a) + '<div class="callout tip"><b>🧮 ¿Quieres dominar esto a fondo?</b>Esta lección te da lo justo para seguir el curso. El <a href="#/matematicas">plan de matemáticas para la cuántica</a> te lleva paso a paso hasta el nivel de los libros de referencia, con calendario, recursos gratuitos y autoevaluación.</div>';
    });
  }
})();
