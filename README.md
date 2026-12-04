# QuantumLab ES ⚛️ — Curso de Computación Cuántica del 1 al 100

Plataforma de aprendizaje **en español** que lleva desde cero hasta nivel avanzado en computación cuántica, con enfoque en **programación**: qubits, compuertas, cómo se comunican entre sí, algoritmos, criptografía, hardware y carrera profesional.

## Cómo usarlo

**No necesita instalación.** Abre `index.html` con doble clic en Chrome, Edge o Firefox. Funciona sin internet.

Si prefieres servirlo (por ejemplo, para compartir circuitos por enlace en tu red):

```bash
python -m http.server 8000
# luego abre http://localhost:8000
```

## Qué incluye

| Sección | Contenido |
| --- | --- |
| 🗺️ Ruta de aprendizaje | 12 módulos, 67 lecciones con analogías, fórmulas, diagramas, código Qiskit/QASM y una pregunta de comprobación en cada lección. Cada lección empieza con un resumen **⚡ En 30 segundos** (idea en lenguaje simple + 3 ideas clave) |
| ⚛️ Compositor de circuitos | Arrastrar y soltar hasta 5 qubits, controles múltiples, SWAP, medición, vector de estado, fases, esferas de Bloch, *shots*, exportar a Qiskit/OpenQASM y compartir por URL. Pestaña **Paso a paso** (estado tras cada columna, con aviso de entrelazamiento) y pestaña **Matriz U** (matriz unitaria del circuito completo, hasta 3 qubits) |
| ⌨️ Editor OpenQASM | Ejecuta OpenQASM 2.0 real (measure, reset, if, broadcast, parámetros con `pi`) |
| 🌐 Esfera de Bloch | Rotaciones animadas en 3D |
| 🔎 Grover | Amplitudes, media e iteración óptima |
| 🔑 BB84 | Distribución cuántica de claves con espía (QBER ≈ 25 %) |
| 📡 Teleportación | Protocolo paso a paso con fidelidad |
| 🔐 Criptografía | SHA-256 propio, efecto avalancha, fuerza bruta vs Grover, Shor de juguete y RSA |
| 🎲 CHSH | Desigualdad de Bell: 75 % clásico vs 85 % cuántico |
| ✏️ Ejercicios resueltos | 67 ejercicios por módulo (lápiz y papel, código, compositor y concepto) con pista, solución desplegable, circuito interactivo y filtros |
| 🏆 Retos | 16 retos verificados automáticamente por vector de estado |
| 📝 Tests | 133 preguntas con explicación + examen final aleatorio |
| 📐 Manual de compuertas | De cero a profesional en 6 pestañas: qué es una compuerta, 15 fichas de 1 qubit y 10 de varios qubits (explicación simple, analogía, matriz, Bloch, tabla de verdad, probador interactivo, errores típicos, código en Qiskit/QASM/Cirq/PennyLane), medición y control, 17 identidades verificadas en vivo, Clifford + T, compuertas nativas y chuleta imprimible |
| 📚 Glosario | 112 términos español/inglés, cada uno explicado **en simple** y **técnico**, 9 categorías, índice A–Z y tarjetas de repaso |
| 🕰️ Historia | 6 etapas y 42 hitos desplegables (qué pasó y por qué importa hoy) y 44 personas filtrables por área |
| 🌐 Aplicaciones | 9 áreas explicadas a fondo: el problema, por qué lo clásico no basta, qué aporta lo cuántico, ejemplos reales, mito frente a realidad y madurez; "¿me afecta?" según tu perfil y cómo leer noticias |
| 🔬 Recursos | Guía paso a paso para tu primera ejecución en hardware real, comparativa de plataformas, el mismo programa en Qiskit, Cirq, PennyLane, OpenQASM y Q#, recursos por nivel y plan de 12 semanas |
| 📈 Progreso | XP y nivel del 1 al 100 guardados en el navegador (exportables), desglose de XP por categoría, "tu siguiente paso" recomendado e insignias |
| ℹ️ Ayuda en cada tarea | Botón **¿Qué tengo que hacer?** en cada laboratorio, reto, ejercicio, test, lección y en el manual: objetivo, pasos con los nombres reales de los botones, cómo saber si lo hiciste bien, consejos, tiempo y XP. Los retos incluyen el desglose del estado objetivo |
| 💬 Definiciones al pasar el ratón | Las palabras del glosario se subrayan automáticamente en lecciones, ejercicios, ayudas y páginas de Explorar, con una explicación simple y otra técnica |

## Ejemplos de Python (Qiskit)

La carpeta [ejemplos/](ejemplos/) tiene scripts listos para ejecutar:

```bash
python -m venv .venv
.venv\Scripts\activate         # Windows  (source .venv/bin/activate en Linux/Mac)
pip install -r ejemplos/requirements.txt
python ejemplos/01_bell.py
```

> En este equipo el entorno `.venv` (Python 3.12, Qiskit 2.6) ya está creado con todo instalado, y VS Code lo usa por defecto (`.vscode/settings.json`).

| Script | Qué hace | Resultado esperado |
| --- | --- | --- |
| `01_bell.py` | Estado de Bell: vector de estado y *shots* | Solo `00` y `11`, ~50 % cada uno |
| `02_deutsch_jozsa.py` | Deutsch-Jozsa y Bernstein-Vazirani | Constante → `0000`; BV recupera la cadena secreta en 1 consulta |
| `03_grover.py` | Grover con 4 qubits (N = 16) | 3 iteraciones, ~96 % de éxito |
| `04_teleportacion.py` | Teleportación con circuitos dinámicos (`if_test`) | P(1) en Bob ≈ sen²(θ/2) |
| `05_bb84.py` | BB84 con y sin espía | QBER 0 % sin Eve; ~20–25 % con Eve → abortar |
| `06_qft_qpe.py` | Estimación de fase con QFT inversa | φ = 5/16 → `0101` |
| `07_vqe_h2.py` | VQE de la molécula H₂ | −1.857275 Ha, igual a la energía exacta |
| `08_hardware_real.py` | Ejecución en IBM Quantum (plan Open) | Requiere `IBM_QUANTUM_TOKEN` e `IBM_QUANTUM_INSTANCE` |
| `09_pqc_mlkem.py` | ML-KEM-768 y ML-DSA-65 (kyber-py / dilithium-py) | Mismo secreto compartido; la firma solo valida el documento original |
| `10_ruido_mitigacion.py` | Modelo de ruido, mitigación de lectura y ZNE | ⟨Z₀Z₁⟩: 0.82 sin mitigar → 0.99 con lectura + ZNE |
| `11_qaoa_maxcut.py` | QAOA (p = 2) para MaxCut en un grafo de 5 nodos | ~37 % de cortes óptimos frente al 6 % al azar |
| `12_shor_15.py` | Shor completo: QPE + fracciones continuas | 15 = 3 × 5 y 21 = 7 × 3 |

Probados con Qiskit 2.6.3, qiskit-aer 0.17 y PennyLane, sin avisos de obsolescencia. El 08 necesita una cuenta de IBM Quantum.

## Arquitectura

```text
index.html            Shell de la aplicación (SPA con rutas por hash: #/m/1/l/2, #/lab/compositor…)
css/styles.css        Tema oscuro/claro, responsive
js/quantum.js         Motor: simulador de vector de estado, parser OpenQASM, exportadores
js/ui.js              Resaltado de código, matrices, histogramas, esfera de Bloch, circuitos SVG
js/app.js             Enrutador, progreso/XP, tests, búsqueda
js/pages.js           Ejercicios resueltos
js/pages-manual.js    Manual de compuertas (fichas, probador, identidades)
js/pages-explorar.js  Glosario, historia, aplicaciones, recursos y progreso
js/content/           Módulos, preguntas, glosario, personas, retos, ejercicios, compuertas,
                      ayudas (ayuda.js), resúmenes de lección (resumenes.js), Explorar (explorar.js)
js/labs/              Un archivo por laboratorio
ejemplos/             Scripts Qiskit
tests/                Pruebas del simulador, del contenido y de los ejemplos
```

Convención de bits igual que Qiskit: **q0 es el bit menos significativo** (`|q2 q1 q0⟩`).

## Pruebas

```bash
node tests/simulador.test.js
```

23 pruebas: compuertas, Bell, GHZ, Toffoli, SWAP, phase kickback, parser QASM, teleportación con `if`, Grover y exportadores.

```bash
node tests/contenido.test.js
```

16 pruebas sobre el contenido (sin dependencias): IDs únicos, respuestas de los tests dentro de rango, retos resolubles, glosario completo, **las 25 matrices escritas del manual comparadas con las calculadas por el simulador** (incluidas las paramétricas), inversas e identidades verdaderas, macros de 2 qubits frente a las matrices de Qiskit, ayudas completas para cada tarea y ~300 enlaces internos que apuntan a páginas existentes.

```bash
python tests/ejemplos.py
```

Ejecuta los 12 ejemplos de Python y comprueba su salida (≈ 1 minuto; el 08 se omite si no hay `IBM_QUANTUM_TOKEN`).
