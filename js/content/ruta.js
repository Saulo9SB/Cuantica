/* =====================================================================
 * ruta.js — La ruta del curso en orden: Básico → Intermedio → Avanzado →
 * Profesional. Los módulos conservan su número (para no romper enlaces ni
 * el progreso), pero aquí se ordenan por dificultad y se intercalan las
 * fases del plan de matemáticas, los laboratorios y los tests en el
 * momento en que hacen falta.
 *   Tipos de paso: mod (módulo completo), lecc (rango de lecciones de un
 *   módulo), mates (fases del plan de matemáticas), lab, test (tests de
 *   varios módulos), pag (otra página del curso).
 * ===================================================================== */
(function () {
  const QC = window.QC;
  QC.ruta = [
    {
      id: 'basico', ico: '🟢', t: 'Etapa 1 · Básico: lo principal', nivel: 'Básico',
      meta: 'Entender qué es un qubit, cómo se mide y cómo lo cambian las compuertas. Todo lo demás se construye sobre esto.',
      req: 'Nada: empieza aquí. Basta con saber operaciones básicas.',
      logro: 'Explicar superposición y medición, usar la esfera de Bloch y construir circuitos de un qubit.',
      pasos: [
        { tipo: 'mod', m: 1, por: 'Qué es la computación cuántica y las matemáticas mínimas (complejos, vectores, matrices).' },
        { tipo: 'mates', fases: ['f0', 'f1'], t: 'Matemáticas: bases y números complejos', por: 'Afianza lo del módulo 1 antes de seguir; si los números complejos te costaron, no te lo saltes.' },
        { tipo: 'mod', m: 2, por: 'El qubit: superposición, medición y esfera de Bloch.' },
        { tipo: 'lab', id: 'bloch', por: 'Mueve el qubit con tus manos para fijar lo del módulo 2.' },
        { tipo: 'mod', m: 3, por: 'Compuertas de un qubit: X, Y, Z, H, S, T y rotaciones.' },
        { tipo: 'lab', id: 'compositor', por: 'Arma tus primeros circuitos de un qubit.' },
        { tipo: 'lecc', m: 13, de: 1, a: 3, t: 'Ciberseguridad cuántica · niveles 0 y 1', por: 'Por qué la computación cuántica pone en riesgo la criptografía (no necesita más que lo anterior).', opc: true },
        { tipo: 'mod', m: 11, por: 'Historia y personas: lectura ligera para dar contexto. Puedes leerla en cualquier momento.', opc: true },
        { tipo: 'test', ms: [1, 2, 3], t: 'Punto de control: tests de los módulos 1, 2 y 3', por: 'Pasa a la etapa 2 cuando saques 70 % o más en los tres.' },
      ],
    },
    {
      id: 'intermedio', ico: '🟠', t: 'Etapa 2 · Intermedio: varios qubits, código y primeros algoritmos', nivel: 'Intermedio',
      meta: 'Combinar qubits (entrelazamiento), programar en Qiskit y OpenQASM y entender los primeros algoritmos y la criptografía cuántica.',
      req: 'Etapa 1 terminada (70 % en los tests de los módulos 1–3).',
      logro: 'Programar circuitos de varios qubits, explicar teleportación, Deutsch-Jozsa y BB84, y aplicar criptografía post-cuántica.',
      pasos: [
        { tipo: 'mates', fases: ['f2'], t: 'Matemáticas: álgebra lineal I (vectores, matrices, Dirac)', por: 'Es la base del resto del curso; dale el tiempo que necesite.' },
        { tipo: 'mod', m: 4, por: 'Varios qubits, CNOT y entrelazamiento.' },
        { tipo: 'mates', fases: ['f4'], t: 'Matemáticas: producto tensorial y probabilidad', por: 'Acompaña al módulo 4 y prepara el 5.' },
        { tipo: 'mod', m: 5, por: 'Programación cuántica: Qiskit, OpenQASM y transpilación.' },
        { tipo: 'lab', id: 'qasm', por: 'Escribe y ejecuta tus programas en OpenQASM.' },
        { tipo: 'mod', m: 6, por: 'Algoritmos fundamentales: oráculos, Deutsch-Jozsa, Bernstein-Vazirani, Simon y teleportación.' },
        { tipo: 'lab', id: 'teleport', por: 'Sigue la teleportación paso a paso.' },
        { tipo: 'mod', m: 8, por: 'Criptografía y comunicaciones cuánticas: BB84, E91 y post-cuántica.' },
        { tipo: 'lab', id: 'bb84', por: 'Intercambia una clave con BB84 y atrapa al espía.' },
        { tipo: 'lab', id: 'cripto', por: 'Rompe un RSA de juguete con la idea de Shor.' },
        { tipo: 'lecc', m: 13, de: 4, a: 7, t: 'Ciberseguridad cuántica · nivel 2', por: 'Cómo lo hacen las grandes empresas y cómo agregarlo a tus sistemas.', opc: true },
        { tipo: 'pag', h: '#/retos', t: 'Retos', por: 'Resuelve retos para comprobar que sabes construir circuitos sin ayuda.', opc: true },
        { tipo: 'test', ms: [4, 5, 6, 8], t: 'Punto de control: tests de los módulos 4, 5, 6 y 8', por: 'Pasa a la etapa 3 con 70 % o más.' },
      ],
    },
    {
      id: 'avanzado', ico: '🔴', t: 'Etapa 3 · Avanzado: los grandes algoritmos y el hardware real', nivel: 'Avanzado',
      meta: 'Dominar QFT, Shor y Grover, entender el ruido y la corrección de errores, y los algoritmos variacionales.',
      req: 'Etapa 2 terminada (70 % en los tests de los módulos 4, 5, 6 y 8).',
      logro: 'Explicar y simular Shor y Grover, razonar sobre ruido y qubits lógicos y diseñar un VQE o un QAOA sencillo.',
      pasos: [
        { tipo: 'mates', fases: ['f3', 'f5'], t: 'Matemáticas: álgebra lineal II y matemáticas de los algoritmos', por: 'Valores propios, exponencial de matrices, aritmética modular, Fourier y la geometría de Grover.' },
        { tipo: 'mod', m: 7, por: 'Algoritmos avanzados: QFT, estimación de fase, Shor y Grover.' },
        { tipo: 'lab', id: 'grover', por: 'Mira cómo Grover gira el estado hacia la respuesta.' },
        { tipo: 'mod', m: 9, por: 'Hardware, ruido y corrección de errores.' },
        { tipo: 'lab', id: 'chsh', por: 'Comprueba que la naturaleza viola la desigualdad de Bell (CHSH).' },
        { tipo: 'mod', m: 10, por: 'Algoritmos variacionales y Quantum Machine Learning.' },
        { tipo: 'lecc', m: 13, de: 8, a: 9, t: 'Ciberseguridad cuántica · nivel 3', por: 'Agilidad criptográfica, PKI post-cuántica, rendimiento y ataques.', opc: true },
        { tipo: 'mates', fases: ['f6'], t: 'Matemáticas: elige tu rama de profundización', por: 'Información cuántica, corrección de errores, QML, retículos o complejidad.', opc: true },
        { tipo: 'test', ms: [7, 9, 10], t: 'Punto de control: tests de los módulos 7, 9 y 10 y examen final', por: 'Cuando los superes, haz el examen final aleatorio.' },
      ],
    },
    {
      id: 'pro', ico: '🎓', t: 'Etapa 4 · Profesional: llévalo al mundo real', nivel: 'Profesional',
      meta: 'Usar ordenadores cuánticos reales, armar tu portafolio y orientar tu carrera.',
      req: 'Etapa 3 terminada (o en paralelo a ella si ya trabajas en el área).',
      logro: 'Ejecutar en hardware real, tener proyectos públicos y un plan profesional.',
      pasos: [
        { tipo: 'mod', m: 12, por: 'Carrera, laboratorios reales, libros y proyectos de portafolio.' },
        { tipo: 'pag', h: '#/recursos', t: 'Labs reales y recursos', por: 'Ejecuta tus circuitos en un ordenador cuántico real (gratis).' },
        { tipo: 'lecc', m: 13, de: 10, a: 11, t: 'Ciberseguridad cuántica · carrera', por: 'Si te interesa la seguridad: el mapa de conocimientos y un plan de 12 meses.', opc: true },
        { tipo: 'pag', h: '#/novedades', t: 'Novedades 2026', por: 'Mantente al día con lo que pasa en la industria.', opc: true },
      ],
    },
  ];

  // Etiquetas de nivel para los módulos que no encajan en uno solo
  const m12 = (QC.modules || []).find((m) => m.id === 12); if (m12) m12.levelLabel = 'Profesional';
  const m13 = (QC.modules || []).find((m) => m.id === 13); if (m13) m13.levelLabel = 'De cero a avanzado';
  const m11 = (QC.modules || []).find((m) => m.id === 11); if (m11) m11.levelLabel = 'Básico · lectura';
})();
