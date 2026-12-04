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

- 12 módulos progresivos, cada uno con varias lecciones (67 lecciones en total):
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

### RF-03b Ejercicios resueltos

- Al menos 5 ejercicios por módulo técnico (1–10, 12) y 3 de historia, de cuatro tipos: lápiz y papel, código (Python/QASM), compositor y concepto.
- Cada ejercicio tiene nivel (básico, intermedio, avanzado), pista y solución desplegables; la solución puede incluir código ejecutable y un circuito interactivo que se abre en el compositor.
- Filtros por módulo y tipo; enlace desde la página de cada módulo y desde el buscador; marcar como resuelto suma XP.

### RF-03c Botones de ayuda "¿Qué tengo que hacer?"

- Cada laboratorio, reto, ejercicio, test, pregunta rápida, lección, el manual y las páginas de listado tienen un botón **ℹ️** que abre un panel con el mismo formato: 🎯 objetivo, 👣 pasos (con los nombres reales de los botones), ✅ cómo sé que lo hice bien, 💡 consejos, nivel, tiempo estimado y XP.
- La ayuda de cada reto se genera a partir del propio reto: desglose del estado objetivo (resultado, probabilidad y signo/fase), consejos según la dificultad y una mini-pista opcional con los tipos de compuerta de la solución.
- El panel es accesible: se cierra con Esc, con ✕, con clic fuera o al navegar; mantiene el foco dentro mientras está abierto y lo devuelve al botón al cerrarse.

### RF-04 Tests

- Test por módulo (opción múltiple con explicación de cada respuesta).
- Examen final aleatorio que mezcla todos los módulos.
- Guardado de la mejor puntuación.

### RF-05 Manual técnico y contexto

- **Manual de compuertas de cero a profesional**: introducción sin conocimientos previos; una ficha por compuerta (15 de un qubit y 10 de varios) con explicación simple, analogía, matriz, efecto en la esfera de Bloch, tabla de verdad o de los 6 estados clave, propiedades calculadas (autoinversa, hermítica, Clifford, diagonal), inversa, usos con enlaces, errores típicos, código en Qiskit/OpenQASM/Cirq/PennyLane y un **probador interactivo**; medición, reset, barreras y condicionales; nivel profesional (17 identidades verificadas en vivo, Clifford + T, costes, compuertas nativas, transpilación); chuleta imprimible.
- **Historia** en 6 etapas con hitos desplegables (qué pasó y por qué importa hoy, con enlace a la lección relacionada) y fichas de 44 personas filtrables por área (fundadores, entrelazamiento, teoría, algoritmos, criptografía, corrección de errores, hardware, software).
- **Aplicaciones** por área con: el problema en palabras simples, por qué lo clásico no basta, qué aporta lo cuántico, algoritmos, ejemplos reales, mito frente a realidad, madurez (1–5) y horizonte temporal; sección "¿me afecta?" por perfil y guía para leer noticias con espíritu crítico.
- **Recursos**: guía paso a paso para la primera ejecución en hardware real, comparativa de plataformas, el mismo programa (estado de Bell) en Qiskit, Cirq, PennyLane, OpenQASM y Q#, recursos por nivel, certificaciones y plan de 12 semanas.
- **Glosario** bilingüe de 112 términos, cada uno con explicación simple y definición técnica, filtros por 9 categorías, índice A–Z y tarjetas de repaso.
- **Definiciones emergentes (tooltips)**: los términos del glosario se subrayan automáticamente en lecciones, ejercicios, ayudas y páginas de Explorar; al pasar el ratón o enfocar con el teclado muestran la explicación simple y la técnica.
- Ejemplos de Python/Qiskit listos para ejecutar en la carpeta `ejemplos/` (12 scripts: de Bell a Shor, PQC, ruido/mitigación y QAOA), enlazados desde las lecciones correspondientes.

### RF-06 Progreso y gamificación

- XP por lección, pregunta rápida, ejercicio, test, laboratorio y reto. Nivel del **1 al 100** calculado a partir del XP.
- Página de progreso con desglose de XP por categoría, próximo rango y XP que falta, "tu siguiente paso" recomendado (lección, test, reto, laboratorio, ejercicio) e insignias.
- Progreso guardado en `localStorage` (sin cuentas, sin servidor). Opción de reiniciar, exportar e importar.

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
js/pages.js             Página de ejercicios resueltos
js/pages-manual.js      Manual de compuertas
js/pages-explorar.js    Glosario, historia, aplicaciones, recursos, progreso
js/app.js               Enrutador por hash (#/...), progreso, tests
ejemplos/*.py           Scripts Qiskit reales
tests/                  Pruebas del simulador y del contenido (Node.js) y de los ejemplos (Python)
```

## 6. Criterios de aceptación (verificados)

- [x] Abrir `index.html` muestra el inicio con progreso y nivel.
- [x] Las 12 rutas de módulo y sus 67 lecciones se pueden leer y marcar.
- [x] Un estado de Bell en el compositor da 50 % |00⟩ y 50 % |11⟩.
- [x] Los 8 ejemplos de código QASM se ejecutan y muestran histograma.
- [x] BB84 con Eve activada muestra QBER ≈ 25 % (medido: 24.6 % en 200 ejecuciones).
- [x] Grover con 3 qubits alcanza >94 % de probabilidad tras 2 iteraciones (medido: 94.5 %).
- [x] Los 12 tests de módulo y el examen final funcionan y guardan puntuación (133 preguntas).
- [x] Los 16 retos se verifican automáticamente.
- [x] Las 23 pruebas del simulador pasan en Node.js.
- [x] Los 67 ejercicios se muestran, sus 13 circuitos de solución se dibujan y todos se pueden marcar como resueltos.
- [x] Paso a paso del GHZ de 3 qubits: 4 estados (inicio + 3 columnas) con el aviso de entrelazamiento correcto; la matriz U del estado de Bell coincide con el cálculo a mano.
- [x] Los ejemplos de Python 01–07 y 09–12 se ejecutan con Qiskit 2.6.3 sin errores ni avisos de obsolescencia (el 08 requiere cuenta de IBM). Resultados: VQE = −1.857275 Ha (exacto), Shor factoriza 15 y 21, QAOA da 37 % de cortes óptimos (6 % al azar), mitigación lectura + ZNE lleva ⟨Z₀Z₁⟩ de 0.82 a 0.99.
- [x] Los fragmentos de Python de lecciones y ejercicios se ejecutan sin fallos (salvo los que necesitan cuenta en la nube o GPU).
- [x] Revisión visual en Chromium (escritorio 1440 px, móvil 390 px, tema claro y oscuro) sin errores de consola.
- [x] Los 99 paneles de ayuda (8 laboratorios, 16 retos, 67 ejercicios y 8 páginas) tienen objetivo, pasos y criterio de éxito; los botones abren el panel y se cierra con Esc.
- [x] Las 67 lecciones muestran su resumen "En 30 segundos".
- [x] Las 16 pruebas de contenido pasan: 25 matrices del manual iguales a las calculadas, 24 inversas, 17 identidades, 7 macros, 133 respuestas de test y ~300 enlaces internos válidos.
- [x] Recorrido automático de los 236 enlaces internos que aparecen en las páginas renderizadas sin ninguna página rota.
- [x] Los ejemplos del estado de Bell en Qiskit, Cirq y PennyLane de la página de recursos se ejecutan sin errores ni avisos de obsolescencia.
