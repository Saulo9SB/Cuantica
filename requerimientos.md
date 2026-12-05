# Requerimientos — QuantumLab ES: Curso de Computación Cuántica del 1 al 100

## 1. Visión

Crear una plataforma de aprendizaje **en español** que lleve a una persona desde cero (nivel 1) hasta un nivel avanzado (nivel 100) en computación cuántica, con enfoque **tecnológico y de programación**: qué es un qubit, cómo funcionan las compuertas, cómo "se hablan" entre ellas (control, objetivo, entrelazamiento, phase kickback), cómo se programa un circuito y dónde se aplica (criptografía, comunicaciones, química, optimización, IA).

Los conceptos clave se presentan en **español con su término en inglés** (ej. *Superposición / Superposition*), porque la documentación profesional (Qiskit, Cirq, papers) está en inglés.

## 2. Público objetivo

- Programadores/as sin formación en física.
- Estudiantes de ingeniería, informática o física.
- Profesionales de ciberseguridad interesados en criptografía post-cuántica.

Prerrequisito mínimo: saber programar algo básico (cualquier lenguaje) y álgebra de secundaria. El curso enseña el resto (números complejos, vectores, matrices).

## 3. Requerimientos funcionales

### RF-01 Ruta de aprendizaje (curso)

- 13 módulos progresivos, cada uno con varias lecciones (78 lecciones en total):
  1. Fundamentos y matemáticas mínimas
  2. El qubit
  3. Compuertas de un qubit
  4. Múltiples qubits y entrelazamiento (cómo se comunican las compuertas)
  5. Programación cuántica: circuitos, OpenQASM, Qiskit, Cirq
  6. Algoritmos fundamentales (Deutsch-Jozsa, Bernstein-Vazirani, teleportación, codificación superdensa)
  7. Algoritmos avanzados (QFT, estimación de fase, Shor, Grover)
  8. Criptografía y comunicaciones cuánticas (BB84, E91, QKD, criptografía post-cuántica, hashes)
  9. Hardware, ruido y corrección de errores
  10. Algoritmos variacionales y Quantum Machine Learning (VQE, QAOA, QML)
  11. Historia y personas que crearon el campo
  12. Carrera profesional, laboratorios y siguientes pasos
  13. Ciberseguridad cuántica de cero a avanzado, por niveles (0 Desde cero, 1 Básico, 2 Intermedio, 3 Avanzado y Carrera): frentes y puestos, nuevos algoritmos, grandes empresas, recetas por tecnología, migración post-cuántica paso a paso, ataques y defensas, herramientas del oficio, arquitectura avanzada y plan de 12 meses para llegar a especialista
- Cada lección: explicación sencilla, analogías, fórmulas legibles, matrices, diagramas, código (Qiskit/QASM), "dato clave", "error común" y una **pregunta de comprobación** inmediata.
- Circuitos incrustados en las lecciones que se pueden **abrir en el laboratorio** con un clic.
- Navegación anterior/siguiente y marcado de lección completada.
- Cada lección empieza con un resumen **"⚡ En 30 segundos"**: la idea en 1–2 frases sin jerga, 3 ideas clave y, cuando ayuda, una analogía.

### RF-02 Laboratorios interactivos (práctica)

| Lab | Qué permite |
| --- | --- |
| Compositor de circuitos | Arrastrar/colocar compuertas en hasta 5 qubits, controles múltiples, ver vector de estado, probabilidades, fases, esferas de Bloch, simular *shots* y exportar a Qiskit/OpenQASM. Compartir circuito por URL (hash). Vista **paso a paso** (estado tras cada columna, detectando qué qubits quedan entrelazados) y **matriz unitaria** del circuito completo (n ≤ 3), para ver "cómo se hablan" las compuertas. |
| Esfera de Bloch | Aplicar compuertas a un qubit y ver la rotación animada en 3D; sliders θ y φ. |
| Editor OpenQASM | Escribir código OpenQASM 2.0 real y ejecutarlo en el simulador del navegador (medición, reset, if). |
| BB84 (QKD) | Simular la distribución de claves entre Alice y Bob con espía (Eve) opcional y ver la tasa de error (QBER). |
| Grover | Visualizar la amplificación de amplitud paso a paso (oráculo + difusión). |
| Teleportación | Ejecutar el protocolo paso a paso con el estado del sistema en cada etapa. |
| Criptografía y hash | SHA-256, efecto avalancha, comparación clásica vs. Grover, RSA de juguete y factorización con el método de Shor (búsqueda de periodo). |
| Juego CHSH | Demostrar que el entrelazamiento gana más que cualquier estrategia clásica (75 % vs 85 %). |

### RF-03 Retos prácticos

- Ejercicios del tipo "construye un circuito que produzca este estado" verificados automáticamente comparando vectores de estado (hasta fase global).
- Cuatro tipos de reto, en pestañas: **🎯 Construye el estado** (desde |0…0⟩), **✂️ Optimiza** (se carga un circuito que ya alcanza el objetivo con demasiadas compuertas; hay que bajar del máximo), **🐞 Encuentra el error** (se carga un circuito con un fallo; hay que arreglarlo) y **🔧 Hardware real** (solo compuertas nativas, p. ej. RZ, √X, X y CNOT, y/o conectividad lineal q0–q1–q2).
- En el compositor, el reto muestra sus reglas como etiquetas, un contador de compuertas, la paleta limitada a las compuertas permitidas, un botón para restaurar el circuito inicial y, si el estado es correcto pero se incumple una regla, cuál y por qué. Si las probabilidades ya coinciden, avisa de que solo falta un signo o una fase.
- El objetivo se muestra sin fase global (la primera amplitud real y positiva).
- Ver la solución la carga en el circuito, pero esa solución mostrada no suma XP: hay que limpiar y construirla.

### RF-03b Ejercicios resueltos

- Al menos 5 ejercicios por módulo técnico (1–10, 12) y 3 de historia, de cuatro tipos: lápiz y papel, código (Python/QASM), compositor y concepto.
- Cada ejercicio tiene nivel (básico, intermedio, avanzado), pista y solución desplegables; la solución puede incluir código ejecutable y un circuito interactivo que se abre en el compositor.
- Filtros por módulo y tipo; enlace desde la página de cada módulo y desde el buscador.
- **Autocorrección de los 75 ejercicios** (recuadro "🧪 Comprueba tu respuesta" y botón Comprobar, también con Enter):
  - respuestas numéricas que aceptan formas equivalentes (`0.5`, `0,5`, `1/2`, `50 %`, `√3/2`, `sqrt(3)/2`, `pi/3`, `60°`) con un margen de redondeo, evaluadas con una lista blanca de caracteres (nunca código arbitrario);
  - respuestas cortas de texto (p. ej. bits `001`, sin importar `|⟩` ni espacios);
  - opción múltiple, también con varias respuestas correctas;
  - circuitos: se escriben en OpenQASM en la tarjeta o se resuelven en el compositor (`#/lab/compositor?ex=ID`, que se corrige solo); se compara el vector de estado y reglas como máximo de compuertas, compuertas permitidas, "al menos 2 CNOT" o medir todos los qubits;
  - autoevaluación con criterios en el proyecto final.
- Cada parte se marca en verde o rojo; tras dos fallos aparece "Abrir la pista"; al acertar se suma el XP y se abre la solución para comparar el razonamiento.

### RF-03c Botones de ayuda "¿Qué tengo que hacer?"

- Cada laboratorio, reto, ejercicio, test, pregunta rápida, lección, el manual y las páginas de listado tienen un botón **ℹ️** que abre un panel con el mismo formato: 🎯 objetivo, 👣 pasos (con los nombres reales de los botones), ✅ cómo sé que lo hice bien, 💡 consejos, nivel, tiempo estimado y XP.
- La ayuda de cada reto se genera a partir del propio reto: desglose del estado objetivo (resultado, probabilidad y signo/fase), consejos según la dificultad y una mini-pista opcional con los tipos de compuerta de la solución.
- El panel es accesible: se cierra con Esc, con ✕, con clic fuera o al navegar; mantiene el foco dentro mientras está abierto y lo devuelve al botón al cerrarse.

### RF-03d Repaso espaciado ("Repaso de hoy")

- Las preguntas falladas de los tests y de las preguntas rápidas, y los términos del glosario marcados como "No lo sabía" (tarjetas) o "＋ Al repaso" (lista), entran en un mazo de repaso.
- Sistema de cajas de Leitner: caja 1 = hoy; cada acierto sube una caja y aleja el próximo repaso (1, 3, 7, 16 y 35 días); un fallo la devuelve a la caja 1.
- Página `#/repaso`: tarjetas pendientes, total, racha de días, gráfico de cajas, sesiones de hasta 20 tarjetas (las falladas se repiten una vez al final), atajos de teclado (1–6, Espacio, Enter) y resumen con la fecha del próximo repaso. Botón para añadir 10 términos básicos.
- Contador de pendientes en el menú y aviso en la página de inicio. El repaso no da XP.

### RF-03e Prueba de nivel inicial

- Página `#/nivel`: 14 preguntas (una o dos por módulo, del 1 al 10), una por pantalla, con opción "🤷 No lo sé" y "Terminar ya".
- Recomienda empezar por el primer módulo con un fallo o un "No lo sé"; si se acierta todo, los temas finales, los retos de hardware y el examen final.
- Muestra el resultado por módulo y las respuestas correctas; el módulo recomendado queda marcado con 🧭 en la ruta y se guarda en el progreso. Aviso en el inicio para quien aún no ha empezado.

### RF-04 Tests

- Test por módulo (opción múltiple con explicación de cada respuesta).
- Examen final aleatorio que mezcla todos los módulos.
- Guardado de la mejor puntuación.

### RF-05 Manual técnico y contexto

- **Manual de compuertas de cero a profesional**: introducción sin conocimientos previos; una ficha por compuerta (15 de un qubit y 10 de varios) con explicación simple, analogía, matriz, efecto en la esfera de Bloch, tabla de verdad o de los 6 estados clave, propiedades calculadas (autoinversa, hermítica, Clifford, diagonal), inversa, usos con enlaces, errores típicos, código en Qiskit/OpenQASM/Cirq/PennyLane y un **probador interactivo**; medición, reset, barreras y condicionales; nivel profesional (17 identidades verificadas en vivo, Clifford + T, costes, compuertas nativas, transpilación); chuleta imprimible.
- **Historia** en 6 etapas con hitos desplegables (qué pasó y por qué importa hoy, con enlace a la lección relacionada) y fichas de 44 personas filtrables por área (fundadores, entrelazamiento, teoría, algoritmos, criptografía, corrección de errores, hardware, software).
- **Aplicaciones** por área con: el problema en palabras simples, por qué lo clásico no basta, qué aporta lo cuántico, algoritmos, ejemplos reales, mito frente a realidad, madurez (1–5) y horizonte temporal; sección "¿me afecta?" por perfil y guía para leer noticias con espíritu crítico.
- **Recursos**: guía paso a paso para la primera ejecución en hardware real, comparativa de plataformas, el mismo programa (estado de Bell) en Qiskit, Cirq, PennyLane, OpenQASM y Q#, recursos por nivel, certificaciones y plan de 12 semanas.
- **Glosario** bilingüe de 120 términos, cada uno con explicación simple y definición técnica, filtros por 9 categorías, índice A–Z y tarjetas de repaso.
- **Definiciones emergentes (tooltips)**: los términos del glosario se subrayan automáticamente en lecciones, ejercicios, ayudas y páginas de Explorar; al pasar el ratón o enfocar con el teclado muestran la explicación simple y la técnica.
- **Criptografía post-cuántica, explicada** (`#/postcuantica`, en el menú Explorar):
  - la noticia de diciembre de 2026 (artículos de Anthropic, aviso de la NSA y declaración conjunta) con rumores y hechos diferenciados, y una respuesta directa: los ordenadores cuánticos **no** descifran contraseñas hoy;
  - mitos y realidad, qué significa "post-cuántico" (y la diferencia con la criptografía cuántica), qué piezas del cifrado cambian (acuerdo de claves y firmas) y cuáles no (AES-256, hashes de contraseñas);
  - estándares (ML-KEM, ML-DSA, SLH-DSA, FN-DSA, HQC) y tamaños medidos con OpenSSL 3.5;
  - cómo se ve en 10 tipos de aplicaciones y páginas, con su estado (ya funciona, en despliegue, en preparación o no hace falta cambiarlo);
  - 9 ejemplos de código ejecutados de verdad (OpenSSL, nginx, SSH, Python);
  - un cifrado de retículos de juguete (LWE de Regev, módulo 97) para cifrar y descifrar un bit, ver el papel del ruido y atacar con Gauss y con fuerza bruta, con extrapolación del tiempo hasta ML-KEM-768;
  - qué hacer según el perfil, calendario 2016–2035 y fuentes con fecha de actualización.
- La página de **Historia** muestra la noticia en una caja destacada y un hito de 2026 enlazado a la guía.
- **Novedades 2026** (`#/novedades`): las noticias del año explicadas con el curso (qué pasó, por qué importa, qué mirar con lupa y qué lección lo explica), filtrables por tema, con una gráfica de cuántos qubits hacen falta para romper RSA-2048 y un mini test. La noticia de Anthropic enlaza a la guía post-cuántica.
- Ejemplos de Python/Qiskit listos para ejecutar en la carpeta `ejemplos/` (12 scripts: de Bell a Shor, PQC, ruido/mitigación y QAOA), enlazados desde las lecciones correspondientes.

### RF-06 Progreso y gamificación

- XP por lección, pregunta rápida, ejercicio, test, laboratorio y reto. Nivel del **1 al 100** calculado a partir del XP.
- Página de progreso con desglose de XP por categoría, próximo rango y XP que falta, "tu siguiente paso" recomendado (lección, test, reto, laboratorio, ejercicio) e insignias.
- Progreso guardado en `localStorage` (sin cuentas, sin servidor). Opción de reiniciar, exportar e importar (incluye el mazo de repaso, su historial y la prueba de nivel).
- Insignias nuevas: Minimalista (todos los retos "Optimiza"), Cazabugs (todos los "Encuentra el error") y Memoria de acero (7 días seguidos de repaso).

## 4. Requerimientos no funcionales

- **RNF-01 Sin instalación**: abrir `index.html` en el navegador funciona (sin servidor, sin build, sin dependencias externas, funciona offline).
- **RNF-02 Tecnología**: HTML5 + CSS3 + JavaScript puro (sin frameworks). Simulador de vector de estado propio en JS.
- **RNF-03 UI/UX**: tema oscuro "cuántico" con modo claro, diseño responsive (móvil/escritorio), tipografía legible, colores accesibles, navegación lateral, búsqueda.
- **RNF-04 Idioma**: todo en español; términos clave también en inglés.
- **RNF-05 Corrección**: el simulador usa la convención de Qiskit (qubit 0 = bit menos significativo) y tiene pruebas automáticas (`node tests/simulador.test.js`). El contenido también se prueba (`node tests/contenido.test.js`): las matrices escritas a mano en el manual se comparan con las calculadas, igual que inversas, identidades, macros, respuestas de los tests y enlaces internos.
- **RNF-07 Accesibilidad**: foco visible en todos los controles, tooltips accesibles con teclado, diálogos con `aria-modal` y foco atrapado, botones con texto o `aria-label`.
- **RNF-06 Mantenibilidad**: contenido separado del motor (archivos de datos en `js/content/`), cada laboratorio en su propio archivo.

## 5. Arquitectura

```text
index.html              Shell de la SPA y navegación
css/styles.css          Estilos (tema oscuro/claro)
js/quantum.js           Motor: números complejos, compuertas, simulador, parser QASM, exportadores
js/ui.js                Utilidades de UI: resaltado de código, histogramas, esfera de Bloch, matrices
js/content/*.js         Contenido: módulos, tests, historia, glosario, recursos, retos, ejercicios,
                        compuertas, ayudas, resúmenes de lección, Explorar
js/labs/*.js            Laboratorios interactivos
js/aprendizaje.js       Lógica de aprendizaje sin DOM: respuestas numéricas, verificación de circuitos
                        con reglas, repaso espaciado (Leitner) y objetivos sin fase global
js/pages.js             Página de ejercicios resueltos y autocorrección
js/pages-manual.js      Manual de compuertas
js/pages-explorar.js    Glosario, historia, aplicaciones, recursos, progreso
js/pages-aprendizaje.js Repaso de hoy y prueba de nivel
js/pages-postcuantica.js Criptografía post-cuántica explicada y LWE de juguete
js/app.js               Enrutador por hash (#/...), progreso, tests
ejemplos/*.py           Scripts Qiskit reales
tests/                  Pruebas del simulador y del contenido (Node.js) y de los ejemplos (Python)
```

## 6. Criterios de aceptación (verificados)

- [x] Abrir `index.html` muestra el inicio con progreso y nivel.
- [x] Las 13 rutas de módulo y sus 78 lecciones se pueden leer y marcar.
- [x] Un estado de Bell en el compositor da 50 % |00⟩ y 50 % |11⟩.
- [x] Los 8 ejemplos de código QASM se ejecutan y muestran histograma.
- [x] BB84 con Eve activada muestra QBER ≈ 25 % (medido: 24.6 % en 200 ejecuciones).
- [x] Grover con 3 qubits alcanza >94 % de probabilidad tras 2 iteraciones (medido: 94.5 %).
- [x] Los 13 tests de módulo y el examen final funcionan y guardan puntuación (150 preguntas).
- [x] Los 33 retos (16 de construir, 6 de optimizar, 6 de encontrar el error y 5 de hardware real) se verifican automáticamente: cada solución cumple sus reglas, el circuito inicial de "Optimiza" alcanza el objetivo pero se pasa del máximo, el de "Encuentra el error" no lo alcanza, y la solución mostrada no suma XP.
- [x] Las 23 pruebas del simulador pasan en Node.js.
- [x] Los 75 ejercicios se muestran y sus 13 circuitos de solución se dibujan. Los 75 aceptan su respuesta correcta y rechazan una vacía, en la página y en la prueba de contenido; los 7 de circuito también se resuelven en el compositor.
- [x] El repaso espaciado programa bien las cajas (caja 2 → mañana, caja 3 → 3 días, fallo → hoy), la racha cuenta días seguidos y una sesión completa termina con su resumen; las 348 tarjetas posibles (preguntas de test, preguntas rápidas y términos) se resuelven.
- [x] La prueba de nivel recomienda el módulo del primer fallo o "No lo sé" y lo marca en la ruta.
- [x] Paso a paso del GHZ de 3 qubits: 4 estados (inicio + 3 columnas) con el aviso de entrelazamiento correcto; la matriz U del estado de Bell coincide con el cálculo a mano.
- [x] Los ejemplos de Python 01–07 y 09–12 se ejecutan con Qiskit 2.6.3 sin errores ni avisos de obsolescencia (el 08 requiere cuenta de IBM). Resultados: VQE = −1.857275 Ha (exacto), Shor factoriza 15 y 21, QAOA da 37 % de cortes óptimos (6 % al azar), mitigación lectura + ZNE lleva ⟨Z₀Z₁⟩ de 0.82 a 0.99.
- [x] Los fragmentos de Python de lecciones y ejercicios se ejecutan sin fallos (salvo los que necesitan cuenta en la nube o GPU).
- [x] Revisión visual en Chromium (escritorio 1440 px, móvil 390 px, tema claro y oscuro) sin errores de consola.
- [x] Los 127 paneles de ayuda (8 laboratorios, 33 retos, 75 ejercicios y 11 páginas) tienen objetivo, pasos y criterio de éxito; los botones abren el panel y se cierra con Esc.
- [x] Las 78 lecciones muestran su resumen "En 30 segundos".
- [x] Las 25 pruebas de contenido pasan: 25 matrices del manual iguales a las calculadas, 24 inversas, 17 identidades, 7 macros, 150 respuestas de test, autocorrección de los 75 ejercicios, reglas de los 33 retos, repaso espaciado, prueba de nivel y ~385 enlaces internos válidos.
- [x] Recorrido automático de los 288 enlaces internos que aparecen en las páginas renderizadas sin ninguna página rota.
- [x] Guía post-cuántica: los comandos de OpenSSL 3.5.7 (ML-KEM: mismo secreto en ambos lados; ML-DSA: firma de 3 309 bytes válida y rechazada si cambia el mensaje), `ssh -Q kex` (OpenSSH 10.3) y la consulta a servidores reales (cloudflare.com y google.com negocian X25519MLKEM768; certificados aún ECDSA) se ejecutaron el 4-dic-2026; los ejemplos de Python (kyber-py, dilithium-py, cryptography, hashlib.scrypt y el escáner de inventario del módulo 13) se ejecutan sin errores.
- [x] LWE de juguete: con ruido ±2 los 2 400 cifrados de prueba se descifran bien, sin ruido Gauss recupera siempre el secreto, con ruido falla, la fuerza bruta (n = 2) encuentra el secreto y con ruido ±8 aparecen errores de descifrado.
- [x] Los ejemplos del estado de Bell en Qiskit, Cirq y PennyLane de la página de recursos se ejecutan sin errores ni avisos de obsolescencia.
