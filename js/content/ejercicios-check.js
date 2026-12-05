/* =====================================================================
 * ejercicios-check.js — Autocorrección de los 67 ejercicios.
 * Cada entrada describe cómo se responde y qué se acepta:
 *   campos:    [[etiqueta, valor | [valores], { tol, prob, ang: 'rad' }]]   respuesta numérica
 *              (acepta 1/2, 0.5, 50%, √3/2, pi/3, 60°…)
 *   textos:    [[etiqueta, [respuestas válidas]]]                             texto corto (p. ej. bits)
 *   preguntas: [{ p, o: [opciones], a: índice | [índices], multi }]          opción múltiple
 *   estado:    { n, sol, maxPuertas, permitidas, requiere, medirTodos, qasm } construir un circuito
 *              (se resuelve en un mini editor QASM o en el compositor; se compara el vector de estado)
 *   rubrica:   [criterios]                                                    autoevaluación guiada
 * ===================================================================== */
(function () {
  const QC = window.QC;
  const P = { prob: true };
  const SI_NO = (a) => ({ o: ['Sí', 'No'], a });

  const C = {
    // ---------------- Módulo 1
    'e1-1': { campos: [['Parte real', 5], ['Parte imaginaria (el número que acompaña a i)', 1]] },
    'e1-2': { campos: [['|a|²', 0.5, P]] },
    'e1-3': { campos: [['P(0)', 0.2, P], ['P(1)', 0.8, P]] },
    'e1-4': { preguntas: [
      { p: 'X·(α, β) =', o: ['(α, β)', '(β, α)', '(α, −β)', '(−β, α)'], a: 1 },
      { p: 'X·X =', o: ['X', 'I (la identidad)', 'Z', '−I'], a: 1 }] },
    'e1-5': { campos: [['Probabilidad cuántica', 0, P], ['Probabilidad clásica', 0.5, P]] },
    'e1-6': { campos: [['Valor de ⟨+|−⟩', 0]], preguntas: [
      { p: '¿Qué significa?', o: ['Que |+⟩ y |−⟩ son el mismo estado', 'Que son ortogonales: se distinguen perfectamente midiendo en la base X', 'Que están entrelazados', 'Que no están normalizados'], a: 1 }] },

    // ---------------- Módulo 2
    'e2-1': { campos: [['P(0)', 0.75, P], ['P(1)', 0.25, P]] },
    'e2-2': { preguntas: [
      { p: '¿Es un estado válido?', o: ['Sí', 'No: las probabilidades suman 1/2, no 1'], a: 1 },
      { p: 'Versión corregida con P(0) = P(1):', o: ['(|0⟩ + |1⟩)/2', '(|0⟩ + |1⟩)/√2', '|0⟩ + |1⟩', '(|0⟩ − |1⟩)/4'], a: 1 }] },
    'e2-3': { campos: [['x', 0], ['y', 1], ['z', 0]] },
    'e2-4': { preguntas: [
      { p: '(a) ¿Se distinguen |0⟩ y −|0⟩?', o: ['Sí', 'No: −1 es una fase global'], a: 1 },
      { p: '(b) ¿Se distinguen |+⟩ y |−⟩?', o: ['Sí: midiendo en la base X', 'No: dan 50/50 en cualquier base'], a: 0 }] },
    'e2-5': { preguntas: [
      { p: '¿Qué resultado sale al medir en la base X?', o: ['0 con 100 %', '1 con 100 %', '0 o 1 con 50 % cada uno'], a: 0 }] },
    'e2-6': { campos: [['θ (en radianes; puedes escribir pi/3 o 60°)', Math.PI / 3, { ang: 'rad', tol: 0.01 }]] },

    // ---------------- Módulo 3
    'e3-1': { preguntas: [{ p: 'H·Z·H =', o: ['Z', 'X', 'Y', 'I'], a: 1 }] },
    'e3-2': { preguntas: [
      { p: 'S·S =', o: ['T', 'Z', 'I', 'X'], a: 1 },
      { p: 'T⁴ =', o: ['S', 'Z', 'I', 'T²'], a: 1 }], campos: [['¿Cuántas T seguidas vuelven a la identidad?', 8]] },
    'e3-3': { estado: { n: 1, sol: 'h q[0]; sdg q[0];', maxPuertas: 2 } },
    'e3-4': { preguntas: [
      { p: 'X·Z =', o: ['iY', '−iY', 'Y', '−Y'], a: 1 },
      { p: 'X·Z aplicado a |1⟩ da…', o: ['|0⟩', '−|0⟩', '|1⟩', 'i|0⟩'], a: 1 }] },
    'e3-5': { preguntas: [
      { p: 'RY(π)|0⟩ =', o: ['|1⟩', '−i|1⟩', '|0⟩', '|+⟩'], a: 0 },
      { p: 'RX(π)|0⟩ =', o: ['|1⟩', '−i|1⟩', 'i|0⟩', '|−⟩'], a: 1 },
      { p: '¿Son el mismo estado físico?', o: ['Sí: solo difieren en una fase global', 'No: la fase −i se puede medir'], a: 0 }] },
    'e3-6': { preguntas: [{ p: '¿Qué imprimen las dos comparaciones?', o: ['True y True', 'True y False', 'False y True', 'Un error'], a: 0 }] },

    // ---------------- Módulo 4
    'e4-1': { preguntas: [{ p: '|1⟩ ⊗ |+⟩ =', o: ['(|10⟩ + |11⟩)/√2', '(|01⟩ + |11⟩)/√2', '(|00⟩ + |10⟩)/√2', '(|10⟩ − |11⟩)/√2'], a: 0 }] },
    'e4-2': { preguntas: [
      { p: '(a) (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 es…', o: ['Separable', 'Entrelazado'], a: 0 },
      { p: '(b) (|00⟩ + |11⟩)/√2 es…', o: ['Separable', 'Entrelazado'], a: 1 }] },
    'e4-3': { estado: { n: 2, sol: 'h q[0]; z q[0]; cx q[0],q[1];', maxPuertas: 3 } },
    'e4-4': { preguntas: [{ p: '¿En qué estado queda el control?', o: ['|+⟩ (no cambia)', '|−⟩', '|0⟩', 'Entrelazado con el objetivo'], a: 1 }] },
    'e4-5': { preguntas: [
      { p: 'Estado final |q1 q0⟩:', o: ['|01⟩', '|10⟩', '|11⟩', '|00⟩'], a: 1 },
      { p: 'Las tres CNOT equivalen a…', o: ['Una CNOT', 'Un SWAP', 'Una Toffoli', 'La identidad'], a: 1 }] },
    'e4-6': { preguntas: [
      { p: '¿Cómo colocas la Toffoli?', o: ['a y b como controles y el objetivo en |0⟩', 'a como control y b como objetivo', 'a y b como objetivos', 'Objetivo en |1⟩'], a: 0 }],
      textos: [['Estado final |q2 q1 q0⟩ con a = b = 1 (escribe los 3 bits)', ['111']]] },
    'e4-7': { preguntas: [
      { p: 'CNOT(|+⟩|0⟩) da…', o: ['|+⟩|+⟩', '(|00⟩ + |11⟩)/√2, un estado de Bell', '|+⟩|0⟩', '|0⟩|+⟩'], a: 1 },
      { p: 'Por eso…', o: ['La CNOT solo copia los estados de la base, no las superposiciones', 'La CNOT no es reversible', 'Hay que medir antes de copiar', 'Con dos CNOT sí se puede copiar'], a: 0 }] },

    // ---------------- Módulo 5
    'e5-1': { estado: { n: 3, sol: 'h q[0]; cx q[0],q[1]; cx q[1],q[2];', medirTodos: 3, qasm: true,
      intro: 'Escribe el programa completo (con <code>measure</code>). Se comprueba el estado antes de medir y que midas los 3 qubits.' } },
    'e5-2': { preguntas: [
      { p: '¿Qué conteos esperas aproximadamente?', o: ["{'00': ~500, '11': ~500}", "{'00': ~250, '01': ~250, '10': ~250, '11': ~250}", "{'00': 1000}", "{'01': ~500, '10': ~500}"], a: 0 },
      { p: 'Si lo ejecutas otra vez, ¿salen las mismas cifras exactas?', o: ['Sí, siempre', 'No: cambian un poco cada vez (es estadística)'], a: 1 }] },
    'e5-3': { textos: [['Cadena que imprime Qiskit', ['001']]] },
    'e5-4': { campos: [['Desviación típica σ (aprox.)', 15.8, { tol: 0.3 }]], preguntas: [
      { p: '¿Indica un error en el hardware?', o: ['Sí', 'No: está a unas 1.9 σ, es normal'], a: 1 }] },
    'e5-5': { estado: { n: 1, sol: 'rz(pi/2) q[0]; sx q[0]; rz(pi/2) q[0];', permitidas: ['rz', 'sx', 'x'], qasm: true,
      intro: 'Escribe la H usando <b>solo</b> <code>rz</code>, <code>sx</code> y <code>x</code> (el resultado debe ser |+⟩; la fase global no importa).' } },
    'e5-6': { preguntas: [
      { p: '¿Por qué falla?', o: ['Statevector solo admite operaciones unitarias y la medición no lo es', 'Falta importar Aer', 'measure_all necesita un registro clásico previo', 'El circuito es demasiado grande'], a: 0 },
      { p: '¿Cómo se arregla?', o: ['Calculando el estado antes de medir (o quitando las mediciones finales)', 'Aumentando los shots', 'Usando measure en vez de measure_all', 'No tiene arreglo'], a: 0 }] },

    // ---------------- Módulo 6
    'e6-1': { preguntas: [
      { p: 'f(x) = NOT x es…', o: ['Constante', 'Balanceada'], a: 1 },
      { p: 'El qubit de consulta da…', o: ['0 con certeza', '1 con certeza', '0 o 1 al 50 %'], a: 1 }] },
    'e6-2': { estado: { n: 4, sol: 'x q[3]; h q; cx q[1],q[3]; cx q[2],q[3]; h q;', requiere: { cx: 2 },
      intro: 'Construye el circuito completo (el oráculo debe usar CNOT hacia la ancilla q3).' } },
    'e6-3': { campos: [['Consultas clásicas', 10], ['Consultas con Bernstein-Vazirani', 1]] },
    'e6-4': { preguntas: [{ p: 'Marca todos los y posibles (y·s = 0 mod 2):', o: ['000', '001', '010', '011', '100', '101', '110', '111'], a: [0, 2, 5, 7], multi: true }] },
    'e6-5': { preguntas: [{ p: '¿Qué corrección aplica Bob?', o: ['Ninguna', 'Solo X', 'Solo Z', 'X y Z'], a: 2 }] },
    'e6-6': { preguntas: [{ p: '¿Qué compuerta aplica Alice para enviar "01"?', o: ['I', 'X', 'Z', 'X y Z'], a: 2 }],
      estado: { n: 2, sol: 'h q[0]; cx q[0],q[1]; z q[0]; cx q[0],q[1]; h q[0];', requiere: { cx: 2 },
        intro: 'Compruébalo: construye el protocolo completo (par de Bell, codificación de Alice y decodificación de Bob).' } },

    // ---------------- Módulo 7
    'e7-1': { preguntas: [{ p: 'QFT|00⟩ =', o: ['|00⟩', '(|00⟩ + |01⟩ + |10⟩ + |11⟩)/2', '(|00⟩ + |11⟩)/√2', '|11⟩'], a: 1 }] },
    'e7-2': { campos: [['φ', 1 / 8]], textos: [['Cadena que mide QPE (3 bits)', ['001']]] },
    'e7-3': { campos: [['Periodo r', 6], ['Factor menor', 3], ['Factor mayor', 7]] },
    'e7-4': { campos: [['Iteraciones óptimas', 25, { tol: 0.5 }], ['Consultas clásicas de media', 512, { tol: 1 }]] },
    'e7-5': { campos: [['θ inicial (en grados)', 30, { tol: 0.5 }], ['Ángulo tras 1 iteración (en grados)', 90, { tol: 0.5 }], ['Probabilidad de éxito', 1, P]] },
    'e7-6': { estado: { n: 2, sol: 'h q; x q[0]; cz q[0],q[1]; x q[0]; h q; x q; cz q[0],q[1]; x q; h q;', requiere: { cz: 2 },
      intro: 'Modifica el oráculo del circuito de partida (debe seguir habiendo dos CZ: oráculo y difusión).' } },

    // ---------------- Módulo 8
    'e8-1': { preguntas: ['RSA-2048', 'ECDH P-256', 'AES-128', 'AES-256', 'SHA-256 (preimagen)'].map((alg, i) => ({ p: alg, o: ['Roto por Shor', 'Debilitado por Grover', 'Seguro'], a: [0, 0, 1, 2, 2][i] })) },
    'e8-2': { preguntas: [{ p: '¿Estás en riesgo?', o: ['No: 12 años es más que 10', 'Sí: x + y = 15 > 12'], a: 1 }] },
    'e8-3': { preguntas: [
      { p: '¿Qué obtiene Bob?', o: ['Siempre 1', 'Siempre 0', '0 o 1 con 50 % cada uno'], a: 2 },
      { p: '¿Qué pasa con ese bit?', o: ['Se usa en la clave', 'Se descarta al comparar las bases', 'Delata a Eve'], a: 1 }] },
    'e8-4': { campos: [['Bits tras el tamizado (aprox.)', 500, { tol: 25 }]], preguntas: [
      { p: 'Con un QBER del 24 %…', o: ['Seguimos: es ruido normal', 'Abortamos: es lo que produce un espía'], a: 1 }] },
    'e8-5': { preguntas: [
      { p: 'En Python puro, una encapsulación ML-KEM tarda del orden de…', o: ['Nanosegundos', 'Milisegundos', 'Minutos'], a: 1 },
      { p: 'El coste real de la criptografía post-cuántica es…', o: ['La velocidad', 'El tamaño de claves y mensajes'], a: 1 }] },
    'e8-6': { preguntas: [
      { p: '(a) Intercambio de claves:', o: ['ML-KEM', 'ML-DSA', 'SLH-DSA', 'AES-256'], a: 0 },
      { p: '(b) Firmas:', o: ['ML-KEM', 'ML-DSA (o SLH-DSA)', 'RSA-4096', 'SHA-3'], a: 1 },
      { p: 'X25519MLKEM768 es…', o: ['Un algoritmo de firma', 'Un intercambio de claves híbrido (clásico + post-cuántico)', 'Una función hash', 'Un tipo de qubit'], a: 1 }] },

    // ---------------- Módulo 9
    'e9-1': { campos: [['Número de compuertas', 333, { tol: 2 }]] },
    'e9-2': { campos: [['Fidelidad con 100 compuertas', 0.61, { tol: 0.01 }], ['Fidelidad con 1000 compuertas', 0.0067, { tol: 0.001 }]] },
    'e9-3': { campos: [['Probabilidad de error lógico', 0.028, { tol: 0.001 }]] },
    'e9-4': { campos: [['q3 con el error en q2', 0], ['q4 con el error en q2', 1], ['q3 con el error en q0', 1], ['q4 con el error en q0', 0]] },
    'e9-5': { campos: [['Errores que corrige', 2], ['Qubits físicos', 49]] },
    'e9-6': { preguntas: ['(1) Superconductores', '(2) Iones atrapados', '(3) Átomos neutros', '(4) Fotónica'].map((pl, i) => ({ p: pl,
      o: ['(a) Temperatura ambiente, ideal para redes', '(b) Conectividad total, fidelidades récord, compuertas lentas', '(c) Compuertas muy rápidas a ~10 mK', '(d) Miles de átomos reorganizables con pinzas ópticas'], a: [2, 1, 3, 0][i] })) },

    // ---------------- Módulo 10
    'e10-1': { preguntas: [{ p: '⟨Z⟩ =', o: ['cos θ', 'sen θ', 'cos² θ', '1'], a: 0 }], campos: [['θ que lo minimiza (radianes)', Math.PI, { ang: 'rad', tol: 0.02 }]] },
    'e10-2': { preguntas: [{ p: 'El resultado de la regla es…', o: ['−sen θ: coincide con la derivada exacta', 'sen θ', '−cos θ', 'No coincide con la derivada'], a: 0 }] },
    'e10-3': { campos: [['Corte máximo', 2], ['Asignaciones que lo alcanzan', 6]] },
    'e10-4': { campos: [['θ final (aprox., radianes)', Math.PI, { ang: 'rad', tol: 0.1 }], ['Coste final (aprox.)', -1, { tol: 0.05 }]] },
    'e10-5': { campos: [['⟨H⟩ en |Φ⁺⟩', 1], ['⟨H⟩ en |Ψ⁺⟩', -1]], preguntas: [
      { p: '¿Cuál es el estado fundamental?', o: ['|Φ⁺⟩', '|Ψ⁺⟩ (bits opuestos)', '|00⟩'], a: 1 }] },
    'e10-6': { preguntas: [
      { p: 'Un barren plateau es…', o: ['Una región donde el gradiente es casi cero', 'Un tipo de error de lectura', 'Un qubit defectuoso', 'El mínimo global'], a: 0 },
      { p: '¿Qué ayuda a evitarlo?', o: ['Más qubits y más capas', 'Ansatz con estructura del problema y funciones de coste locales', 'Una tasa de aprendizaje enorme', 'Más shots'], a: 1 }] },

    // ---------------- Módulo 11
    'e11-1': { preguntas: ['(1) Peter Shor', '(2) Lov Grover', '(3) Bennett y Brassard', '(4) Richard Feynman', '(5) David Deutsch'].map((n, i) => ({ p: n,
      o: ['(a) BB84 (1984)', '(b) Búsqueda cuadrática (1996)', '(c) Simular la naturaleza (1981)', '(d) Factorización (1994)', '(e) Computadora cuántica universal (1985)'], a: [3, 1, 0, 2, 4][i] })) },
    'e11-2': { preguntas: ['Teorema de Bell', 'Propuesta de Feynman', 'Algoritmo de Shor', '"Supremacía" de Google', 'Nobel a Aspect, Clauser y Zeilinger'].map((ev, i) => ({ p: ev,
      o: ['1964', '1981', '1994', '2019', '2022'], a: i })) },
    'e11-3': { preguntas: [
      { p: '¿Por qué se dio el Nobel de 2022?', o: ['Por demostrar que el entrelazamiento viola las desigualdades de Bell', 'Por construir el primer ordenador cuántico', 'Por inventar el qubit superconductor', 'Por descubrir el fotón'], a: 0 },
      { p: '¿Qué laboratorio del curso reproduce la idea?', o: ['Juego CHSH', 'Grover', 'Esfera de Bloch', 'Editor OpenQASM'], a: 0 }] },

    // ---------------- Módulo 12
    'e12-1': { preguntas: [
      { p: 'En hardware real verás…', o: ['Solo 00 y 11, exactamente 50/50', 'Sobre todo 00 y 11, más un pequeño % de 01 y 10', 'Los 4 resultados por igual'], a: 1 },
      { p: 'Los 01 y 10 aparecen por…', o: ['Un error en tu código', 'El ruido real del hardware (compuertas y lectura)', 'Que el entrelazamiento no funciona en chips reales'], a: 1 }] },
    'e12-2': { preguntas: [
      { p: '¿Qué dos roles encajan mejor?', o: ['Ingeniero/a de software cuántico y especialista en criptografía post-cuántica', 'Físico/a experimental y técnico/a de criogenia', 'Diseñador/a de chips y químico/a computacional'], a: 0 },
      { p: '¿Qué estudiarías primero?', o: ['Qiskit y álgebra lineal', 'Física de bajas temperaturas', 'Fabricación de semiconductores'], a: 0 }] },
    'e12-3': { rubrica: ['(1) Qué hace el proyecto, en una frase', '(2) Por qué es interesante o qué pregunta responde', '(3) Cómo lo hiciste: herramientas, hardware, parámetros', '(4) Resultados con una gráfica o tabla', '(5) Siguientes pasos o limitaciones'] },

    // ---------------- Módulo 13
    'e13-1': { preguntas: [
      ['VPN con Diffie-Hellman clásico que transporta historiales médicos', 0], ['Web de citas con TLS que solo usa X25519', 0],
      ['Firma del firmware de los equipos médicos con ECDSA', 1], ['Copias de seguridad cifradas con AES-256', 2], ['Contraseñas de los pacientes guardadas con Argon2id', 2],
    ].map(([p, a]) => ({ p, o: ['Urgente (se puede cosechar hoy)', 'Planificar (firmas, con calendario)', 'No hace falta cambiarlo'], a })) },
    'e13-2': { campos: [['X + Y (años)', 16], ['Años de exposición (X + Y − Z)', 4]],
      preguntas: [{ p: '¿Tiene un problema el banco?', o: ['No: X es menor que Z', 'Sí: X + Y es mayor que Z', 'No se puede saber'], a: 1 }] },
    'e13-3': { campos: [['Bytes que envía el cliente', 1216], ['Bytes que envía el servidor', 1120], ['Veces más que solo con X25519 (cliente)', 38]] },
    'e13-4': { preguntas: [
      { p: '¿Qué archivo es más urgente?', o: ['backup.sh: usa AES-256', 'vpn.conf: intercambio de claves clásico que se puede cosechar', 'nginx.conf: menciona X25519'], a: 1 },
      { p: '¿Por qué nginx.conf sale como OK?', o: ['Porque nginx no cifra nada', 'Porque el escáner no lee archivos .conf', 'Porque X25519MLKEM768 es híbrido: hay que romper los dos'], a: 2 },
      { p: '¿Hace falta un ordenador cuántico para romper MD5 (legacy.js)?', o: ['No: MD5 ya está roto con ordenadores normales', 'Sí: solo Shor lo rompe', 'MD5 es post-cuántico'], a: 0 }] },
    'e13-6': { preguntas: [
      ['RSA-2048', 0], ['ECDSA P-256', 0], ['AES-128', 1], ['AES-256', 2], ['SHA-256', 2],
    ].map(([p, a]) => ({ p, o: ['Roto (Shor)', 'Debilitado (Grover)', 'Sigue seguro'], a })) },
    'e13-7': { preguntas: [
      { p: '(a) App de iPhone con iOS 26 y URLSession', o: ['Nada: ya lo hace por defecto', 'Reescribir la capa de red', 'Instalar una VPN'], a: 0 },
      { p: '(b) nginx con OpenSSL 3.0', o: ['Actualizar a OpenSSL 3.5 y configurar X25519MLKEM768', 'Volver a TLS 1.2', 'No se puede'], a: 0 },
      { p: '(c) Firma de los instaladores', o: ['Clave ML-DSA en un HSM o KMS', 'Cifrarlos con AES-128', 'Firmarlos con RSA-1024'], a: 0 },
      { p: '(d) Servidor con OpenSSH 8', o: ['Actualizar a OpenSSH 10', 'Desactivar SSH', 'Usar contraseñas más largas'], a: 0 }] },
    'e13-8': { campos: [['Bytes con ML-DSA-65', 13831], ['Bytes con ECDSA P-256', 320], ['Veces más (redondeado)', 43, { tol: 1 }]] },
    'e13-5': { rubrica: ['(1) Tu punto de partida: perfil y lo que ya sabes', '(2) Qué estudiarás en cada trimestre', '(3) Al menos dos proyectos públicos para el portafolio', '(4) Los puestos a los que apuntarás', '(5) Cuántas horas por semana y cómo medirás tu avance'] },
  };

  QC.exerciseChecks = C;
  // Une la autocorrección con cada ejercicio y precalcula el estado objetivo de los de circuito
  (QC.exercises || []).forEach((g) => g.items.forEach((e) => {
    e.check = C[e.id] || null;
    if (e.check && e.check.estado) {
      const s = e.check.estado;
      Object.assign(s, QC.learn.targetOf(s.n, s.sol)); // target + targetText (sin fase global)
    }
  }));
})();
