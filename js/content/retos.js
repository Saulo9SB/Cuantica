/* =====================================================================
 * Retos: construir un circuito que produzca el estado objetivo (se compara hasta fase global).
 * Tipos:
 *   estado    construye el estado desde cero
 *   optimiza  el circuito inicial ya funciona: consigue lo mismo con menos compuertas (maxPuertas)
 *   depura    el circuito inicial tiene un error: arréglalo para que haga lo que dice la descripción
 *   hardware  como en un chip real: solo compuertas nativas (permitidas) y/o conectividad lineal
 * Campos: id, tipo, level (1-3), n, title, desc, hint, sol, inicio?, maxPuertas?, permitidas?, conectividad?
 * ===================================================================== */
(function () {
  const R = [
    // ------------------------------------------------------------ Construye el estado
    { id: 'r1', level: 1, n: 1, title: 'Voltea el bit', desc: 'Lleva el qubit de |0⟩ a |1⟩.', hint: 'El NOT cuántico es la compuerta X.', sol: 'x q[0];' },
    { id: 'r2', level: 1, n: 1, title: 'Moneda cuántica', desc: 'Crea el estado |+⟩: 50 % de probabilidad de 0 y 1, con fase positiva.', hint: 'Una sola compuerta rosa.', sol: 'h q[0];' },
    { id: 'r3', level: 1, n: 1, title: 'El estado menos', desc: 'Crea |−⟩ = (|0⟩ − |1⟩)/√2.', hint: 'H|1⟩ = |−⟩. También sirve H y luego Z.', sol: 'x q[0]; h q[0];' },
    { id: 'r4', level: 1, n: 1, title: 'Fase imaginaria', desc: 'Crea |+i⟩ = (|0⟩ + i|1⟩)/√2, el polo +Y de la esfera de Bloch.', hint: 'Superposición y luego una fase de 90°.', sol: 'h q[0]; s q[0];' },
    { id: 'r5', level: 1, n: 1, title: 'Hacia el −Y', desc: 'Crea |−i⟩ = (|0⟩ − i|1⟩)/√2.', hint: 'Como el anterior pero con la fase inversa (S†).', sol: 'h q[0]; sdg q[0];' },
    { id: 'r6', level: 2, n: 1, title: 'Moneda trucada 25/75', desc: 'Prepara cos(π/3)|0⟩ + sen(π/3)|1⟩: 25 % de 0 y 75 % de 1, con amplitudes reales.', hint: 'Usa RY con el ángulo 2π/3 (escribe 2*pi/3).', sol: 'ry(2*pi/3) q[0];' },
    { id: 'r7', level: 1, n: 2, title: 'Dos unos', desc: 'Prepara |11⟩.', hint: 'Una X en cada qubit.', sol: 'x q[0]; x q[1];' },
    { id: 'r8', level: 2, n: 2, title: 'Estado de Bell Φ⁺', desc: 'Entrelaza dos qubits: (|00⟩ + |11⟩)/√2.', hint: 'H en q0 y después una CNOT con control en q0.', sol: 'h q[0]; cx q[0],q[1];' },
    { id: 'r9', level: 2, n: 2, title: 'El singlete Ψ⁻', desc: 'Prepara (|01⟩ − |10⟩)/√2: los qubits siempre dan resultados opuestos.', hint: 'Parte de |11⟩, aplica H a q0 y luego CNOT.', sol: 'x q[0]; x q[1]; h q[0]; cx q[0],q[1];' },
    { id: 'r10', level: 2, n: 2, title: 'Signo en |11⟩', desc: 'Prepara (|00⟩ + |01⟩ + |10⟩ − |11⟩)/2 (un "estado clúster" de 2 qubits).', hint: 'Superposición en ambos y luego una Z controlada (CZ).', sol: 'h q[0]; h q[1]; cz q[0],q[1];' },
    { id: 'r11', level: 2, n: 3, title: 'Los 8 números', desc: 'Superposición uniforme de los 8 estados de 3 qubits.', hint: 'Una H en cada qubit.', sol: 'h q;' },
    { id: 'r12', level: 2, n: 3, title: 'GHZ de 3 qubits', desc: 'Prepara (|000⟩ + |111⟩)/√2.', hint: 'H en q0 y una cadena de CNOT: q0→q1, q1→q2.', sol: 'h q[0]; cx q[0],q[1]; cx q[1],q[2];' },
    { id: 'r13', level: 3, n: 2, title: 'La QFT de |1⟩', desc: 'Prepara (|00⟩ + i|01⟩ − |10⟩ − i|11⟩)/2, que es la transformada de Fourier cuántica de |1⟩. Pista: es un estado separable.', hint: 'q0 debe quedar en |+i⟩ y q1 en |−⟩.', sol: 'h q[0]; s q[0]; x q[1]; h q[1];' },
    { id: 'r14', level: 3, n: 3, title: 'GHZ con fase i', desc: 'Prepara (|000⟩ + i|111⟩)/√2.', hint: 'Añade una fase S en el momento adecuado antes de propagar el entrelazamiento.', sol: 'h q[0]; s q[0]; cx q[0],q[1]; cx q[1],q[2];' },
    { id: 'r15', level: 3, n: 4, title: 'GHZ negativo de 4 qubits', desc: 'Prepara (|0000⟩ − |1111⟩)/√2.', hint: 'Empieza en |1⟩ antes de la H, o usa una Z.', sol: 'x q[0]; h q[0]; cx q[0],q[1]; cx q[1],q[2]; cx q[2],q[3];' },
    { id: 'r16', level: 3, n: 3, title: 'Toffoli en superposición', desc: 'Prepara (|000⟩ + |001⟩ + |010⟩ + |111⟩)/2: q2 guarda el AND de q0 y q1 para todas las entradas a la vez.', hint: 'H en q0 y q1, luego una X con dos controles sobre q2.', sol: 'h q[0]; h q[1]; ccx q[0],q[1],q[2];' },

    // ------------------------------------------------------------ Optimiza
    { id: 'o1', tipo: 'optimiza', level: 1, n: 1, title: 'Tres en una', maxPuertas: 1, inicio: 'h q[0]; z q[0]; h q[0];',
      desc: 'Este circuito (H, Z, H) usa 3 compuertas. Consigue exactamente el mismo estado con <b>una sola</b>.', hint: 'H·Z·H es una compuerta de Pauli muy conocida.', sol: 'x q[0];' },
    { id: 'o2', tipo: 'optimiza', level: 1, n: 1, title: 'Fases que se anulan', maxPuertas: 1, inicio: 'x q[0]; h q[0]; s q[0]; s q[0];',
      desc: 'X, H, S, S: cuatro compuertas para llegar a un estado muy sencillo. Hazlo con <b>una</b>.', hint: 'S·S = Z, y Z convierte |−⟩ en |+⟩.', sol: 'h q[0];' },
    { id: 'o3', tipo: 'optimiza', level: 2, n: 2, title: 'Bell disfrazado', maxPuertas: 2, inicio: 'h q[0]; h q[1]; cz q[0],q[1]; h q[1];',
      desc: 'Este circuito prepara un estado de Bell de forma enrevesada (4 compuertas). Hazlo con <b>2</b>.', hint: 'H – CZ – H sobre el mismo qubit objetivo equivale a una CNOT.', sol: 'h q[0]; cx q[0],q[1];' },
    { id: 'o4', tipo: 'optimiza', level: 2, n: 2, title: 'SWAP innecesario', maxPuertas: 1, inicio: 'x q[0]; cx q[0],q[1]; cx q[1],q[0]; cx q[0],q[1];',
      desc: 'Se pone q0 a 1 y luego tres CNOT lo intercambian con q1. Consigue el mismo resultado con <b>una</b> compuerta.', hint: 'Tres CNOT alternadas = SWAP. ¿Dónde acaba el 1?', sol: 'x q[1];' },
    { id: 'o5', tipo: 'optimiza', level: 2, n: 3, title: 'Compuertas dormidas', maxPuertas: 1, inicio: 'cx q[0],q[1]; ccx q[0],q[1],q[2]; swap q[1],q[2]; h q[0]; cz q[0],q[1];',
      desc: 'Cinco compuertas, pero casi todas actúan sobre qubits en |0⟩. Deja solo la que hace algo (<b>máximo 1</b>).', hint: 'Un control en |0⟩ nunca se activa, y SWAP de dos |0⟩ no cambia nada.', sol: 'h q[0];' },
    { id: 'o6', tipo: 'optimiza', level: 3, n: 3, title: 'Limpieza de un GHZ', maxPuertas: 3, inicio: 'h q[0]; cx q[0],q[1]; t q[1]; tdg q[1]; cx q[0],q[2]; x q[2]; x q[2]; h q[1]; h q[1];',
      desc: 'Un GHZ de 3 qubits con 9 compuertas, muchas de ellas inútiles. Déjalo en <b>3</b>.', hint: 'T·T† = I, X·X = I y H·H = I.', sol: 'h q[0]; cx q[0],q[1]; cx q[0],q[2];' },

    // ------------------------------------------------------------ Encuentra el error
    { id: 'd1', tipo: 'depura', level: 1, n: 1, title: 'El |−⟩ que no sale', inicio: 'h q[0]; x q[0];',
      desc: 'Este circuito debería preparar <b>|−⟩ = (|0⟩ − |1⟩)/√2</b>, pero da |+⟩. Encuentra el fallo y arréglalo.', hint: 'El orden importa: X aplicada sobre |+⟩ no cambia nada.', sol: 'x q[0]; h q[0];' },
    { id: 'd2', tipo: 'depura', level: 1, n: 2, title: 'Bell al revés', inicio: 'h q[0]; cx q[1],q[0];',
      desc: 'Debería crear el estado de Bell <b>(|00⟩ + |11⟩)/√2</b>, pero los qubits no se entrelazan.', hint: 'Mira quién es el control: debe ser el qubit que está en superposición.', sol: 'h q[0]; cx q[0],q[1];' },
    { id: 'd3', tipo: 'depura', level: 2, n: 3, title: 'GHZ con un intruso', inicio: 'h q[0]; cx q[0],q[1]; h q[2]; cx q[1],q[2];',
      desc: 'Debería preparar el GHZ <b>(|000⟩ + |111⟩)/√2</b>, pero aparecen 4 resultados.', hint: 'Sobra una compuerta: la H pone q2 en |+⟩, y una CNOT sobre |+⟩ no cambia nada (voltear |+⟩ deja |+⟩), así que la CNOT final ya no "copia".', sol: 'h q[0]; cx q[0],q[1]; cx q[1],q[2];' },
    { id: 'd4', tipo: 'depura', level: 2, n: 2, title: 'Signo equivocado', inicio: 'h q[0]; cx q[0],q[1]; s q[0];',
      desc: 'Debería preparar <b>|Φ⁻⟩ = (|00⟩ − |11⟩)/√2</b>, pero sale una fase i en lugar del signo menos.', hint: 'S solo gira 90°; para un signo menos hacen falta 180°.', sol: 'h q[0]; cx q[0],q[1]; z q[0];' },
    { id: 'd5', tipo: 'depura', level: 3, n: 2, title: 'Superdensa mal decodificada', inicio: 'h q[0]; cx q[0],q[1]; x q[0]; z q[0]; h q[0]; cx q[0],q[1];',
      desc: 'Alice envía "11" (X y Z) con codificación superdensa. Bob debería obtener <b>|11⟩</b> con certeza, pero no es así.', hint: 'Bob debe deshacer el par de Bell en orden inverso a como se creó: primero CNOT, luego H.', sol: 'h q[0]; cx q[0],q[1]; x q[0]; z q[0]; cx q[0],q[1]; h q[0];' },
    { id: 'd6', tipo: 'depura', level: 3, n: 3, title: 'Toffoli que no calcula', inicio: 'h q[0]; h q[1]; ccx q[0],q[2],q[1];',
      desc: 'Debería guardar en q2 el AND de q0 y q1 para todas las entradas: <b>(|000⟩ + |001⟩ + |010⟩ + |111⟩)/2</b>.', hint: 'Revisa qué qubits son controles y cuál es el objetivo de la Toffoli.', sol: 'h q[0]; h q[1]; ccx q[0],q[1],q[2];' },

    // ------------------------------------------------------------ Hardware real
    { id: 'h1', tipo: 'hardware', level: 2, n: 1, title: 'Hadamard nativa', permitidas: ['rz', 'sx', 'x'],
      desc: 'Los chips de IBM no tienen H: solo <b>RZ, √X (sx) y X</b>. Prepara |+⟩ usando únicamente esas.', hint: 'H = RZ(π/2) · √X · RZ(π/2), salvo una fase global. Doble clic en RZ para poner el ángulo.', sol: 'rz(pi/2) q[0]; sx q[0]; rz(pi/2) q[0];' },
    { id: 'h2', tipo: 'hardware', level: 2, n: 2, title: 'Bell en un chip de IBM', permitidas: ['rz', 'sx', 'x', 'cx'],
      desc: 'Prepara el estado de Bell (|00⟩ + |11⟩)/√2 usando solo las compuertas nativas: <b>RZ, √X, X y CNOT</b>.', hint: 'Sustituye la H del circuito de Bell por su versión nativa.', sol: 'rz(pi/2) q[0]; sx q[0]; rz(pi/2) q[0]; cx q[0],q[1];' },
    { id: 'h3', tipo: 'hardware', level: 2, n: 2, title: 'CZ sin CZ', permitidas: ['h', 'cx'],
      desc: 'Prepara (|00⟩ + |01⟩ + |10⟩ − |11⟩)/2 sin usar CZ: solo tienes <b>H y CNOT</b>.', hint: 'CZ = H · CNOT · H sobre el qubit objetivo.', sol: 'h q[0]; cx q[0],q[1]; h q[1];' },
    { id: 'h4', tipo: 'hardware', level: 3, n: 3, title: 'Entrelaza los extremos', permitidas: ['h', 'x', 'cx'], conectividad: 'lineal',
      desc: 'En este chip los qubits están en fila (q0–q1–q2): <b>solo hay CNOT entre vecinos</b>. Prepara (|000⟩ + |101⟩)/√2, que entrelaza q0 con q2 dejando q1 en 0.', hint: 'Usa q1 como intermediario: lleva la información de q0 a q2 y después "limpia" q1.', sol: 'h q[0]; cx q[0],q[1]; cx q[1],q[2]; cx q[0],q[1];' },
    { id: 'h5', tipo: 'hardware', level: 3, n: 3, title: 'Toffoli prohibida', permitidas: ['h', 't', 'tdg', 'cx'],
      desc: 'Prepara (|000⟩ + |001⟩ + |010⟩ + |111⟩)/2 sin Toffoli: solo <b>H, T, T† y CNOT</b> (la descomposición estándar usa 6 CNOT y 7 T/T†).', hint: 'Mira la descomposición de la Toffoli en el manual de compuertas (ficha CCX, nivel profesional).', sol: 'h q[0]; h q[1]; h q[2]; cx q[1],q[2]; tdg q[2]; cx q[0],q[2]; t q[2]; cx q[1],q[2]; tdg q[2]; cx q[0],q[2]; t q[1]; t q[2]; h q[2]; cx q[0],q[1]; t q[0]; tdg q[1]; cx q[0],q[1];' },
  ];
  R.forEach((r) => {
    r.tipo = r.tipo || 'estado';
    const sv = Q.statevector(Q.parseQASM(`qreg q[${r.n}]; ${r.sol}`));
    r.target = sv.amplitudes();
    r.targetText = '|ψ⟩ = ' + sv.ket(3);
  });
  QC.retos = R;
  QC.retoTipos = {
    estado: ['🎯', 'Construye el estado', 'Parte de |0…0⟩ y consigue el estado objetivo.'],
    optimiza: ['✂️', 'Optimiza', 'El circuito ya funciona: consigue lo mismo con menos compuertas. En hardware real, cada compuerta añade error.'],
    depura: ['🐞', 'Encuentra el error', 'El circuito tiene un fallo: descúbrelo y arréglalo. Así se depura un programa cuántico.'],
    hardware: ['🔧', 'Hardware real', 'Como en un chip de verdad: solo compuertas nativas o qubits conectados en fila.'],
  };
})();
