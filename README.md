# QuantumLab ES ⚛️ — Curso de Computación Cuántica del 1 al 100

Plataforma de aprendizaje **en español** que lleva desde cero hasta nivel avanzado en computación cuántica, con enfoque en **programación**: qubits, compuertas, cómo se comunican entre sí, algoritmos, criptografía, hardware y carrera profesional.

**🌐 Pruébalo en línea:** <https://saulo9sb.github.io/Cuantica/>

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
| 🗺️ Ruta de aprendizaje | Ordenada por etapas: **Básico → Intermedio → Avanzado → Profesional**, con las fases del plan de matemáticas, los laboratorios y los tests intercalados en el momento justo, el avance de cada paso, "tu siguiente paso" y un aviso al terminar cada tramo de lecciones. 13 módulos, 78 lecciones con analogías, fórmulas, diagramas, código Qiskit/QASM y una pregunta de comprobación en cada lección. Cada lección empieza con un resumen **⚡ En 30 segundos** (idea en lenguaje simple + 3 ideas clave) |
| ⚛️ Compositor de circuitos | Arrastrar y soltar hasta 5 qubits, controles múltiples, SWAP, medición, vector de estado, fases, esferas de Bloch, *shots*, exportar a Qiskit/OpenQASM y compartir por URL. Pestaña **Paso a paso** (estado tras cada columna, con aviso de entrelazamiento) y pestaña **Matriz U** (matriz unitaria del circuito completo, hasta 3 qubits) |
| 🛡️ Ciberseguridad cuántica (módulo 13) | Ruta por niveles, solo sobre lo que cambia por la computación cuántica: **Nivel 0** desde cero (qué rompen Shor y Grover), **Nivel 1** los nuevos algoritmos (ML-KEM, ML-DSA, SLH-DSA, híbridos), **Nivel 2** cómo lo hicieron Google, Cloudflare, Apple, Signal, AWS, Microsoft, Meta, OpenSSH y la banca + recetas para agregarlo a sistemas modernos (nginx/OpenSSL 3.5, .NET 10, Java, Go, Python, JavaScript, SSH, AWS KMS, VPN), **Nivel 3** agilidad criptográfica, PKI post-cuántica (Merkle Tree Certificates), firmware y rendimiento, y **Carrera**. Código de Python, Go, Java y JavaScript probado |
| ⌨️ Editor OpenQASM | Ejecuta OpenQASM 2.0 real (measure, reset, if, broadcast, parámetros con `pi`) |
| 🌐 Esfera de Bloch | Rotaciones animadas en 3D |
| 🔎 Grover | Amplitudes, media e iteración óptima |
| 🔑 BB84 | Distribución cuántica de claves con espía (QBER ≈ 25 %) |
| 📡 Teleportación | Protocolo paso a paso con fidelidad |
| 🔐 Criptografía | SHA-256 propio, efecto avalancha, fuerza bruta vs Grover, Shor de juguete y RSA |
| 🎲 CHSH | Desigualdad de Bell: 75 % clásico vs 85 % cuántico |
| ✏️ Ejercicios resueltos | 75 ejercicios por módulo (lápiz y papel, código, compositor y concepto) con pista, solución desplegable, circuito interactivo y filtros. **Todos se corrigen solos**: casillas numéricas que aceptan `0,5`, `1/2`, `50 %`, `√2/2` o `pi/4`; bits; opción múltiple; circuitos (en OpenQASM dentro de la tarjeta o en el compositor, comparando el vector de estado y reglas como "al menos 2 CNOT"); y autoevaluación guiada en el proyecto final. Tras dos fallos ofrece la pista; al acertar abre la solución |
| 🏆 Retos | 33 retos en 4 tipos, verificados automáticamente: **🎯 Construye el estado** (16), **✂️ Optimiza** (6: el circuito ya funciona, consíguelo con menos compuertas), **🐞 Encuentra el error** (6: arregla un circuito que falla) y **🔧 Hardware real** (5: solo compuertas nativas RZ/√X/X/CNOT o conectividad lineal). El compositor muestra las reglas, cuenta compuertas, limita la paleta y explica qué regla falla |
| 🔁 Repaso de hoy | Repaso espaciado (cajas de Leitner: hoy, 1, 3, 7, 16 y 35 días). Las preguntas falladas de tests y lecciones, y los términos del glosario marcados como "No lo sabía", vuelven justo antes de olvidarse. Sesiones de 20 tarjetas, racha de días y contador en el menú |
| 🧭 Prueba de nivel | 14 preguntas (una o dos por módulo, con "No lo sé") que recomiendan por qué módulo empezar; el módulo queda marcado en la ruta |
| 📝 Tests | 150 preguntas con explicación + examen final aleatorio |
| 🛡️ Módulo 13: Ciberseguridad cuántica | Ruta de **cero a avanzado** en 11 lecciones por niveles (0 Desde cero, 1 Básico, 2 Intermedio, 3 Avanzado y Carrera): los cuatro frentes y los puestos de trabajo, los nuevos algoritmos, cómo lo hacen las grandes empresas, recetas por tecnología, una migración post-cuántica paso a paso (inventario CBOM, teorema de Mosca, prioridades) con un escáner de inventario en Python, ataques que hay que conocer (canales laterales como KyberSlash, hackeo de QKD, la IA), herramientas del oficio con comandos probados (OpenSSL 3.5, OpenSSH 10, Wireshark), arquitectura avanzada y un plan de 12 meses con proyectos de portafolio para llegar a especialista |
| 🛡️ Criptografía post-cuántica, explicada | Página `#/postcuantica`: la noticia de diciembre de 2026 (artículos de Anthropic, aviso de la NSA y declaración conjunta de ocho empresas) separando rumores de hechos, por qué **no** significa que hoy se descifren contraseñas, mitos y realidad, qué es "post-cuántico", qué pieza del cifrado cambia y cuál no, estándares y tamaños medidos, cómo se ve en 10 tipos de apps y páginas (HTTPS, mensajería, SSH, banca, certificados, contraseñas, passkeys, firmware, VPN, discos), código probado (OpenSSL, nginx, SSH y Python con ML-KEM, ML-DSA, híbrido X25519 + ML-KEM + AES y hash de contraseñas), un **cifrado de retículos de juguete (LWE)** para cifrar, descifrar y atacar (Gauss y fuerza bruta), qué hacer según tu perfil, calendario y fuentes |
| 📐 Manual de compuertas | De cero a profesional en 6 pestañas: qué es una compuerta, 15 fichas de 1 qubit y 10 de varios qubits (explicación simple, analogía, matriz, Bloch, tabla de verdad, probador interactivo, errores típicos, código en Qiskit/QASM/Cirq/PennyLane), medición y control, 17 identidades verificadas en vivo, Clifford + T, compuertas nativas y chuleta imprimible |
| 📚 Glosario | 120 términos español/inglés, cada uno explicado **en simple** y **técnico**, 9 categorías, índice A–Z y tarjetas de repaso |
| 🧮 Plan de matemáticas | Ruta para dominar las matemáticas de la cuántica **en profundidad** (más allá del módulo 1): 7 fases (bases, complejos, álgebra lineal I y II, producto tensorial y probabilidad, matemáticas de los algoritmos y ramas de especialización) pensadas para empezar desde cero: cada fase con su idea en una frase y cada uno de los 36 temas con explicación sencilla, ejemplo resuelto paso a paso, para qué sirve en cuántica y la lección que lo usa, recursos gratuitos (Khan Academy, 3Blue1Brown, MIT 18.06, cursos de Watrous/IBM…), código NumPy probado, autoevaluación y una guía para leer los símbolos (|ψ⟩, †, ⊗, Σ…). Calendario según tu objetivo y horas por semana; el avance se guarda en el navegador |
| 📰 Novedades 2026 | 12 noticias del año explicadas con el curso (qué pasó, por qué importa, qué mirar con lupa y qué lección lo explica), filtrables por tema; gráfica de cuántos qubits hacen falta para romper RSA-2048 (2012→2026) y mini test de 5 preguntas. Revisado el 4-dic-2026 |
| 🕰️ Historia | 6 etapas y 44 hitos desplegables (qué pasó y por qué importa hoy) y 44 personas filtrables por área. Caja "En las noticias" con la alarma post-cuántica de diciembre de 2026 y su hito en la línea de tiempo |
| 🌐 Aplicaciones | 9 áreas explicadas a fondo: el problema, por qué lo clásico no basta, qué aporta lo cuántico, ejemplos reales, mito frente a realidad y madurez; "¿me afecta?" según tu perfil y cómo leer noticias |
| 🔬 Recursos | Guía paso a paso para tu primera ejecución en hardware real, comparativa de plataformas, el mismo programa en Qiskit, Cirq, PennyLane, OpenQASM y Q#, recursos por nivel y plan de 12 semanas |
| 📈 Progreso | XP y nivel del 1 al 100 guardados en el navegador (exportables), desglose de XP por categoría, "tu siguiente paso" recomendado e insignias |
| ℹ️ Ayuda en cada tarea | Botón **¿Qué tengo que hacer?** en cada laboratorio, reto, ejercicio, test, lección y en el manual: objetivo, pasos con los nombres reales de los botones, cómo saber si lo hiciste bien, consejos, tiempo y XP. Los retos incluyen el desglose del estado objetivo |
| 💬 Definiciones al pasar el ratón | Las palabras del glosario se subrayan automáticamente en lecciones, ejercicios, ayudas y páginas de Explorar, con una explicación simple y otra técnica |

| 📲 App instalable y sin conexión | En la versión publicada se puede **instalar** como app (menú del navegador → *Instalar*/*Agregar a pantalla de inicio*) y sigue funcionando **sin internet** tras la primera visita |
| ♿ Accesibilidad | Enlace "Saltar al contenido", menú lateral con fondo y cierre con <kbd>Esc</kbd> en móvil, entrada actual marcada (`aria-current`), foco visible y respeto a "reducir movimiento" |
| ⌨️ Atajos | <kbd>/</kbd> enfoca el buscador, <kbd>Enter</kbd> abre el primer resultado y <kbd>Esc</kbd> lo cierra. La pestaña del navegador muestra el título de cada página |

## Ejemplos de Python (Qiskit)

> Las carpetas `ejemplos/` y `tests/` están en `.gitignore`, así que no se publican en este repositorio.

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
js/content/ruta.js    Orden de la ruta por etapas (básico → intermedio → avanzado → profesional)
js/content/plan-matematicas.js  Fases, temas y recursos del plan de matemáticas (#/matematicas)
sw.js                 Service worker: caché sin conexión (stale-while-revalidate). Si agregas archivos,
                      añádelos a ASSETS y sube la versión de CACHE
manifest.webmanifest  Datos de la app instalable · icon.svg: icono
css/styles.css        Tema oscuro/claro, responsive
js/quantum.js         Motor: simulador de vector de estado, parser OpenQASM, exportadores
js/ui.js              Resaltado de código, matrices, histogramas, esfera de Bloch, circuitos SVG
js/app.js             Enrutador, progreso/XP, tests, búsqueda
js/aprendizaje.js     Lógica pura de aprendizaje: respuestas numéricas, verificación de circuitos
                      con reglas, repaso espaciado (Leitner) y objetivos sin fase global
js/pages.js           Ejercicios resueltos y su autocorrección
js/pages-manual.js    Manual de compuertas (fichas, probador, identidades)
js/pages-explorar.js  Glosario, historia, aplicaciones, recursos y progreso
js/pages-aprendizaje.js  Repaso de hoy (#/repaso) y prueba de nivel (#/nivel)
js/pages-postcuantica.js Criptografía post-cuántica explicada (#/postcuantica) y LWE de juguete
js/content/           Módulos, preguntas, glosario, personas, retos, ejercicios, compuertas,
                      ayudas (ayuda.js), resúmenes de lección (resumenes.js), Explorar (explorar.js),
                      autocorrección de ejercicios (ejercicios-check.js), prueba de nivel (nivel.js),
                      módulo 13 (modulos-4.js), datos de la guía post-cuántica (postcuantica.js)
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

25 pruebas sobre el contenido (sin dependencias): IDs únicos, respuestas de los tests dentro de rango, retos resolubles, glosario completo, **las 25 matrices escritas del manual comparadas con las calculadas por el simulador** (incluidas las paramétricas), inversas e identidades verdaderas, macros de 2 qubits frente a las matrices de Qiskit, ayudas completas para cada tarea y ~500 enlaces internos que apuntan a páginas existentes. También comprueba las mejoras de aprendizaje: que la respuesta correcta de **cada uno de los 75 ejercicios** pasa su autocorrección y una vacía no; que cada reto cumple sus reglas (en "Optimiza" el circuito inicial alcanza el objetivo pero se pasa del máximo; en "Encuentra el error" no lo alcanza); los formatos numéricos admitidos (y que no se evalúa código arbitrario); las cajas e intervalos del repaso espaciado y la racha; que todas las tarjetas de repaso se resuelven; y que la prueba de nivel cubre los módulos 1–10. Además, que cada módulo tiene test y ejercicios, que la guía post-cuántica está completa (noticia, mitos, apps, código, fuentes y tamaños medidos) y que el cifrado LWE de juguete descifra bien con ruido pequeño, cae ante Gauss sin ruido, resiste con ruido y falla al descifrar con demasiado ruido.

```bash
python tests/ejemplos.py
```

Ejecuta los 12 ejemplos de Python y comprueba su salida (≈ 1 minuto; el 08 se omite si no hay `IBM_QUANTUM_TOKEN`).
