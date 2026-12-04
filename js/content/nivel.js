/* =====================================================================
 * nivel.js — Prueba de nivel inicial (unos 4 minutos).
 * Cada pregunta está asociada al módulo cuyo contenido mide (m).
 * El primer módulo con un fallo o un "No lo sé" es el recomendado para empezar.
 * ===================================================================== */
(function () {
  window.QC.placement = [
    { m: 1, q: '¿Cuánto vale i² (i es la unidad imaginaria)?', o: ['1', '−1', 'i', '0'], a: 1 },
    { m: 1, q: 'Una amplitud vale 1/√2. ¿Qué probabilidad representa?', o: ['1/√2 ≈ 71 %', '1/2 = 50 %', '1/4 = 25 %', '√2'], a: 1 },
    { m: 2, q: 'Un qubit en |+⟩ = (|0⟩ + |1⟩)/√2 se mide en la base Z. ¿Qué ocurre?', o: ['Siempre sale 0', 'Sale 0 o 1, con 50 % cada uno', 'Siempre sale 1', 'Sale 0.5'], a: 1 },
    { m: 2, q: 'En la esfera de Bloch, ¿dónde está el estado |1⟩?', o: ['En el polo norte', 'En el polo sur', 'En el ecuador', 'En el centro'], a: 1 },
    { m: 3, q: '¿Qué le hace la compuerta X al estado |0⟩?', o: ['Lo deja igual', 'Lo convierte en |1⟩', 'Lo convierte en |+⟩', 'Solo le cambia la fase'], a: 1 },
    { m: 3, q: '¿Cuál de estas compuertas NO cambia las probabilidades de medir 0 o 1?', o: ['H', 'X', 'Z', 'RY(π/2)'], a: 2 },
    { m: 4, q: 'Desde |00⟩ aplicas H en q0 y después CNOT(q0 → q1). ¿Qué estado obtienes?', o: ['|00⟩', '(|00⟩ + |11⟩)/√2', '(|00⟩ + |01⟩)/√2', '|11⟩'], a: 1 },
    { m: 4, q: '¿Se puede copiar un estado cuántico desconocido?', o: ['Sí, con una CNOT', 'No: lo prohíbe el teorema de no-clonación', 'Sí, midiéndolo primero', 'Solo si es |+⟩'], a: 1 },
    { m: 5, q: 'En Qiskit, con 3 qubits, aplicas X solo a q0 y mides. ¿Qué cadena ves?', o: ['100', '001', '010', '111'], a: 1 },
    { m: 6, q: 'Además de un par entrelazado, ¿qué necesita la teleportación cuántica?', o: ['Nada más', 'Enviar 2 bits por un canal clásico', 'Viajar más rápido que la luz', 'Copiar el qubit'], a: 1 },
    { m: 7, q: 'El algoritmo de Grover encuentra un elemento entre N con unas…', o: ['N/2 consultas', '√N consultas', 'log₂ N consultas', '1 consulta'], a: 1 },
    { m: 8, q: '¿Qué algoritmo rompería RSA con un ordenador cuántico grande?', o: ['Grover', 'Shor', 'BB84', 'VQE'], a: 1 },
    { m: 9, q: '¿Por qué hace falta la corrección de errores cuánticos?', o: ['Porque el ruido (decoherencia) destruye el estado de los qubits', 'Porque medir es lento', 'Porque los qubits son caros', 'No hace falta'], a: 0 },
    { m: 10, q: '¿Cómo funciona un algoritmo variacional como VQE?', o: ['Solo usa hardware cuántico', 'Un optimizador clásico ajusta los parámetros de un circuito cuántico', 'Aplica la QFT a los datos', 'Factoriza números'], a: 1 },
  ];
})();
