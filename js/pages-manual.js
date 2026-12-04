/* =====================================================================
 * Manual de compuertas: de cero a profesional
 * Pestañas: empieza aquí · 1 qubit · varios qubits · medir y controlar ·
 *           nivel profesional · chuleta rápida
 * Todo lo numérico (tablas, propiedades, identidades) se calcula con el
 * simulador, así que no puede tener erratas.
 * ===================================================================== */
(function () {
  const { esc, $, $$, mat, code, tt } = UI;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const NIVEL = ['', 'Básico', 'Intermedio', 'Avanzado'];
  const DOCS = () => QC.gateDocs || [];
  const doc = (id) => DOCS().find((d) => d.id === id);

  // ---------------------------------------------------------------- álgebra mínima
  const C = Q.C;
  const cmul = C.mul, cadd = C.add, conj = (a) => [a[0], -a[1]], cabs = (a) => Math.hypot(a[0], a[1]);
  /** Unitaria (columnas en orden Qiskit) de un cuerpo QASM con n qubits: U[i][j] */
  function unitary(n, body) {
    const N = 2 ** n, U = Array.from({ length: N }, () => new Array(N));
    for (let j = 0; j < N; j++) {
      let prep = '';
      for (let q = 0; q < n; q++) if ((j >> q) & 1) prep += `x q[${q}];`;
      const a = Q.statevector(Q.parseQASM(`qreg q[${n}];${prep}${body}`)).amplitudes();
      for (let i = 0; i < N; i++) U[i][j] = a[i];
    }
    return U;
  }
  const mmul = (A, B) => A.map((row, i) => B[0].map((_, j) => row.reduce((s, _, k) => cadd(s, cmul(A[i][k], B[k][j])), [0, 0])));
  const dag = (A) => A[0].map((_, j) => A.map((row) => conj(row[j])));
  /** ¿A = e^{iφ}·B? Devuelve la fase o null */
  function equalUpToPhase(A, B, tol = 1e-7) {
    let ph = null;
    for (let i = 0; i < A.length && !ph; i++) for (let j = 0; j < A.length && !ph; j++) {
      if (cabs(B[i][j]) > 1e-6) { const d = cabs(B[i][j]) ** 2, x = cmul(A[i][j], conj(B[i][j])); ph = [x[0] / d, x[1] / d]; }
    }
    if (!ph || Math.abs(cabs(ph) - 1) > 1e-6) return null;
    for (let i = 0; i < A.length; i++) for (let j = 0; j < A.length; j++) {
      const r = cmul(B[i][j], ph);
      if (Math.hypot(A[i][j][0] - r[0], A[i][j][1] - r[1]) > tol) return null;
    }
    return ph;
  }
  const ident = (N) => Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => (i === j ? [1, 0] : [0, 0])));
  const PAULI = { X: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]], Y: [[[0, 0], [0, -1]], [[0, 1], [0, 0]]], Z: [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]] };

  /** Propiedades calculadas de una compuerta de 1 qubit */
  function props1(U) {
    const isDiag = cabs(U[0][1]) < 1e-9 && cabs(U[1][0]) < 1e-9;
    const selfInv = !!equalUpToPhase(mmul(U, U), ident(2));
    const herm = U.every((row, i) => row.every((v, j) => Math.hypot(v[0] - U[j][i][0], v[1] + U[j][i][1]) < 1e-9));
    const toPauli = (P) => ['X', 'Y', 'Z'].some((k) => equalUpToPhase(mmul(mmul(U, P), dag(U)), PAULI[k]));
    const clifford = toPauli(PAULI.X) && toPauli(PAULI.Z);
    const superpos = cabs(U[0][0]) > 1e-6 && cabs(U[1][0]) > 1e-6;
    return { isDiag, selfInv, herm, clifford, superpos };
  }

  // ---------------------------------------------------------------- estados con nombre
  const S = Math.SQRT1_2;
  const NAMED = [
    ['|0⟩', [[1, 0], [0, 0]], ''], ['|1⟩', [[0, 0], [1, 0]], 'x q[0];'],
    ['|+⟩', [[S, 0], [S, 0]], 'h q[0];'], ['|−⟩', [[S, 0], [-S, 0]], 'x q[0]; h q[0];'],
    ['|+i⟩', [[S, 0], [0, S]], 'h q[0]; s q[0];'], ['|−i⟩', [[S, 0], [0, -S]], 'h q[0]; sdg q[0];'],
  ];
  const fmtPhase = (ph) => {
    const deg = Math.round((Math.atan2(ph[1], ph[0]) * 180) / Math.PI);
    if (deg === 0) return '';
    if (deg === 180 || deg === -180) return '−';
    if (deg === 90) return 'i';
    if (deg === -90) return '−i';
    return `e^{i·${deg}°}`;
  };
  /** Nombre de un estado de 1 qubit si coincide con uno de referencia (salvo fase global) */
  function nameState(a) {
    for (const [n, v] of NAMED) {
      const ip = cadd(cmul(conj(v[0]), a[0]), cmul(conj(v[1]), a[1]));
      if (Math.abs(cabs(ip) - 1) < 1e-6) return { name: n, phase: fmtPhase(ip) };
    }
    return null;
  }
  const ketHTML = (s) => esc(s).replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');
  /** "−|−⟩", "i|1⟩" o "|−i⟩ (con fase global de 45°)": lo más legible para principiantes */
  const nameHTML = (nm) => {
    if (!nm) return '<span class="muted">estado nuevo</span>';
    if (!nm.phase || ['−', 'i', '−i'].includes(nm.phase)) return `<b>${esc(nm.phase + nm.name)}</b>`;
    const deg = nm.phase.replace(/[^0-9−-]/g, '').replace('−', '-');
    return `<b>${esc(nm.name)}</b> <span class="small muted tt" tabindex="0" data-tip="Sale multiplicado por un número de módulo 1 (una fase global de ${deg}°). No cambia nada que puedas medir: físicamente es ${esc(nm.name)}.">con fase global</span>`;
  };
  const entry = (s) => s.replace(/-/g, '−').replace(/e\^\{([^}]*)\}/g, 'e<sup>$1</sup>');
  const matHTML = (d) => (d.matPre ? `<span class="math">${d.matPre === '1/√2' ? '<span class="frac"><span>1</span><span>√2</span></span>' : d.matPre}</span>` : '') + mat(d.mat.map((r) => r.map(entry)));
  const gateQASM = (d, params) => `${d.qasm}${params && params.length ? `(${params.map((v) => +v.toFixed(6)).join(',')})` : ''} ${Array.from({ length: d.q }, (_, k) => `q[${k}]`).join(',')};`;
  const defParams = (d) => (d.params || []).map((p) => p.def);
  const composerLink = (n, body) => { try { const c = Q.parseQASM(`qreg q[${n}];${body}`); return '#/lab/compositor?c=' + UI.encodeCircuit(UI.opsToComposer(c.n, c.ops)); } catch { return '#/lab/compositor'; } };
  const ROLES = { cx: ['control', 'objetivo'], cz: ['qubit A', 'qubit B'], swap: ['qubit A', 'qubit B'], cp: ['control', 'objetivo'], crz: ['control', 'objetivo'], rzz: ['qubit A', 'qubit B'], iswap: ['qubit A', 'qubit B'], ecr: ['q0', 'q1'], ccx: ['control 1', 'control 2', 'objetivo'], cswap: ['control', 'qubit A', 'qubit B'] };
  const chip = (d, active) => `<a class="gchip ${active ? 'active' : ''}" href="#/chuleta?t=${d.q === 1 ? '1q' : 'nq'}&g=${d.id}" data-tip="${esc(d.simple)}" data-tip-title="${esc(d.nombre)}"><span class="gate ${d.cls}">${esc(d.sym)}</span><span>${esc(d.nombre)}</span></a>`;
  const propTag = (ok, label, tip) => `<span class="tag ${ok ? 'lv1' : ''}" tabindex="0" data-tip="${esc(tip)}">${ok ? '✔' : '✗'} ${label}</span>`;

  // ---------------------------------------------------------------- probador interactivo
  const INPUTS = [['|0⟩', ''], ['|1⟩', 'x'], ['|+⟩', 'h'], ['|−⟩', 'xh'], ['|+i⟩', 'hs'], ['|−i⟩', 'hsdg']];
  const prepQASM = (code, q) => ({ '': '', x: `x q[${q}];`, h: `h q[${q}];`, xh: `x q[${q}]; h q[${q}];`, hs: `h q[${q}]; s q[${q}];`, hsdg: `h q[${q}]; sdg q[${q}];` }[code]);

  function testerHTML(d) {
    const sliders = (d.params || []).map((p, k) => `<label class="row" style="gap:8px">${p.n} = <b id="pv${k}"></b>
      <input type="range" data-p="${k}" min="${p.min}" max="${p.max}" step="${Math.PI / 24}" value="${p.def}" style="flex:1;min-width:140px"></label>`).join('');
    const sel = (q) => `<div class="row" style="gap:6px"><span class="small muted" style="min-width:86px">${d.q === 1 ? 'Estado de entrada' : `q${q} (${(ROLES[d.id] || [])[q] || ''})`}</span>${INPUTS.slice(0, d.q === 1 ? 6 : 4).map(([l, c], i) => `<button class="btn btn-sm ${i === 0 ? 'btn-primary' : ''}" data-in="${q}" data-c="${c}">${l}</button>`).join('')}</div>`;
    return `<div class="card tester">
      <div class="row"><h3 style="margin:0">🧪 Pruébala tú</h3><span class="spacer"></span><span class="small muted">Elige la entrada${d.params ? ' y mueve el ángulo' : ''}: el resultado se calcula al instante.</span></div>
      <div style="margin-top:10px;display:grid;gap:8px">${Array.from({ length: d.q }, (_, q) => sel(q)).join('')}${sliders}</div>
      <div class="tester-out">
        <div class="bloch-grid" id="tBloch"></div>
        <div style="flex:1;min-width:240px"><div class="small muted">Entrada</div><div class="ket-out" id="tIn"></div>
          <div class="small muted" style="margin-top:8px">Salida (después de ${esc(d.sym)})</div><div class="ket-out" id="tOut"></div>
          <div id="tNote" class="small" style="margin-top:6px"></div><div id="tBars"></div></div>
      </div></div>`;
  }
  function bindTester(root, d) {
    const inp = new Array(d.q).fill('');
    const params = defParams(d);
    const n = d.q;
    let spheres = [];
    const grid = $('#tBloch', root);
    const caps = n === 1 ? ['Antes', 'Después'] : Array.from({ length: n }, (_, q) => `q${q} después`);
    grid.innerHTML = caps.map((c, k) => `<figure><canvas width="140" height="140" data-tb="${k}"></canvas><figcaption id="tbc${k}">${c}</figcaption></figure>`).join('');
    spheres = $$('canvas[data-tb]', grid).map((cv) => UI.bloch(cv, { small: true }));
    function update() {
      (d.params || []).forEach((p, k) => { $('#pv' + k, root).textContent = Q.fmtP(params[k]).replace(/pi/g, 'π').replace(/\*/g, '') + (Q.fmtP(params[k]).includes('pi') || params[k] === 0 ? '' : ' rad'); });
      const prep = inp.map((c, q) => prepQASM(c, q)).join('');
      const before = Q.statevector(Q.parseQASM(`qreg q[${n}];${prep}`));
      const after = Q.statevector(Q.parseQASM(`qreg q[${n}];${prep}${gateQASM(d, params)}`));
      $('#tIn', root).textContent = '|ψ⟩ = ' + before.ket(3);
      $('#tOut', root).textContent = '|ψ′⟩ = ' + after.ket(3);
      if (n === 1) {
        spheres[0].set(before.bloch(0)); spheres[1].set(after.bloch(0));
        const nm = nameState(after.amplitudes());
        $('#tNote', root).innerHTML = nm ? `Es decir: ${nameHTML(nm)}` : 'Un estado intermedio: mira las probabilidades y la flecha en la esfera.';
      } else {
        const ent = [];
        for (let q = 0; q < n; q++) { const v = after.bloch(q); spheres[q].set(v); $('#tbc' + q, root).textContent = `q${q} · |r| = ${v.purity.toFixed(2)}`; if (v.purity < 0.99) ent.push('q' + q); }
        $('#tNote', root).innerHTML = ent.length ? `<span class="tag lv3">🔗 Entrelazados: ${ent.join(', ')}</span> las flechas se acortan: ya no tienen estado propio.` : '<span class="muted">Sin entrelazamiento: cada qubit conserva su propio estado.</span>';
      }
      const pr = after.probabilities();
      UI.bars($('#tBars', root), [...pr].map((p, i) => ({ label: '|' + Q.bits(i, n) + '⟩', value: p })), { max: 1 });
    }
    $$('[data-in]', root).forEach((b) => (b.onclick = () => {
      const q = +b.dataset.in; inp[q] = b.dataset.c;
      $$(`[data-in="${q}"]`, root).forEach((x) => x.classList.toggle('btn-primary', x === b));
      update();
    }));
    $$('[data-p]', root).forEach((s) => (s.oninput = () => { params[+s.dataset.p] = +s.value; update(); }));
    update();
  }

  // ---------------------------------------------------------------- tablas calculadas
  function table1(d) {
    const params = defParams(d);
    return `<div class="table-wrap"><table class="small"><tr><th>Entra</th><th>Sale</th><th>Es decir</th><th>P(0) · P(1)</th></tr>${NAMED.map(([n, , prep]) => {
      const sv = Q.statevector(Q.parseQASM(`qreg q[1];${prep}${gateQASM(d, params)}`));
      const nm = nameState(sv.amplitudes()), p = sv.probabilities();
      return `<tr><td><b>${n}</b></td><td class="math">${esc(sv.ket(3))}</td><td>${nameHTML(nm)}</td><td>${(p[0] * 100).toFixed(0)} % · ${(p[1] * 100).toFixed(0)} %</td></tr>`;
    }).join('')}</table></div>`;
  }
  function tableN(d) {
    const params = defParams(d), n = d.q, roles = ROLES[d.id] || [];
    const rows = [];
    for (let j = 0; j < 2 ** n; j++) {
      let prep = '';
      for (let q = 0; q < n; q++) if ((j >> q) & 1) prep += `x q[${q}];`;
      const sv = Q.statevector(Q.parseQASM(`qreg q[${n}];${prep}${gateQASM(d, params)}`));
      const a = sv.amplitudes(), nz = a.map((v, i) => [i, v]).filter(([, v]) => cabs(v) > 1e-9);
      const single = nz.length === 1 ? nz[0] : null;
      const outBits = single ? Array.from({ length: n }, (_, q) => (single[0] >> q) & 1) : null;
      rows.push(`<tr>${Array.from({ length: n }, (_, q) => `<td>${(j >> q) & 1}</td>`).join('')}<td class="arrow">→</td>
        ${outBits ? outBits.map((b, q) => `<td class="${b !== ((j >> q) & 1) ? 'chg' : ''}">${b}</td>`).join('') + `<td>${single && fmtPhase(single[1]) ? `fase ${ketHTML(fmtPhase(single[1]))}` : ''}</td>` : `<td colspan="${n + 1}" class="math small">${esc(sv.ket(3))}</td>`}</tr>`);
    }
    return `<div class="table-wrap"><table class="small truth"><tr>${roles.map((r, q) => `<th>${esc(r)}<br><span class="muted">q${q}</span></th>`).join('')}<th></th>${roles.map((r, q) => `<th>${esc(r)}<br><span class="muted">q${q}</span></th>`).join('')}<th>Fase</th></tr>${rows.join('')}</table></div>
      <p class="small muted">Las celdas resaltadas son los bits que cambian. "Fase" indica si la combinación sale multiplicada por −1, i… (no cambia la probabilidad, pero sí la interferencia).</p>`;
  }
  function entangleDemo(d) {
    const params = defParams(d);
    const prep = d.q === 2 ? 'h q[0];' : 'h q[0]; h q[1];';
    const sv = Q.statevector(Q.parseQASM(`qreg q[${d.q}];${prep}${gateQASM(d, params)}`));
    const ent = Array.from({ length: d.q }, (_, q) => sv.bloch(q).purity < 0.99);
    return `<p class="small">Con ${d.q === 2 ? 'q0 en superposición |+⟩ y q1 en |0⟩' : 'q0 y q1 en |+⟩ y q2 en |0⟩'}: <span class="math">${esc(sv.ket(3))}</span> → ${ent.some(Boolean) ? '<span class="tag lv3">🔗 crea entrelazamiento</span>' : '<span class="tag">sin entrelazamiento con esta entrada</span>'}</p>`;
  }

  // ---------------------------------------------------------------- ficha de una compuerta
  function ficha(d) {
    const list = DOCS().filter((x) => (x.q === 1) === (d.q === 1));
    const i = list.indexOf(d), prev = list[i - 1], next = list[i + 1];
    const tab = d.q === 1 ? '1q' : 'nq';
    let propsHTML = '';
    if (d.q === 1) {
      const pr = props1(Q.matrixFor(d.id, defParams(d)));
      propsHTML = [
        propTag(pr.selfInv, 'Su propia inversa', 'Aplicarla dos veces seguidas devuelve el estado original (U·U = I, salvo fase global).'),
        propTag(pr.herm, 'Hermítica', 'La matriz es igual a su conjugada traspuesta. Las Paulis y H lo son: también son observables medibles.'),
        propTag(pr.clifford, 'Clifford', 'Pertenece al grupo de Clifford: convierte Paulis en Paulis. Un circuito solo con Clifford se simula rápido en un PC (Gottesman-Knill).'),
        propTag(pr.isDiag, 'Solo cambia fases', 'Matriz diagonal: no modifica las probabilidades de 0 y 1, solo las fases. Es "invisible" si mides justo después.'),
        propTag(pr.superpos, 'Crea superposición desde |0⟩', 'Aplicada a |0⟩ deja el qubit con probabilidad de 0 y de 1 a la vez.'),
      ].join(' ') + (d.params ? ' <span class="small muted">(propiedades con los ángulos por defecto)</span>' : '');
    }
    const demo = `${d.q === 1 ? '' : d.q === 2 ? 'h q[0];' : 'h q[0]; h q[1];'}${gateQASM(d, defParams(d))}`;
    return `<div class="card ficha">
      <div class="ficha-head"><div class="gate ${d.cls} big">${esc(d.sym)}</div>
        <div style="flex:1;min-width:220px"><h2 style="margin:0">${esc(d.nombre)}</h2><div class="en">${esc(d.en)}</div>
          <div class="row" style="margin-top:6px"><span class="tag lv${d.nivel}">${NIVEL[d.nivel]}</span><span class="tag">${d.q} qubit${d.q > 1 ? 's' : ''}</span>${d.params ? `<span class="tag">${d.params.length} parámetro${d.params.length > 1 ? 's' : ''}: ${d.params.map((p) => p.n).join(', ')}</span>` : ''}<span class="tag" data-tip="Nombre que tiene en OpenQASM y en el editor de este curso.">QASM: ${esc(d.qasm)}</span></div></div>
        <div class="row" style="align-self:start"><a class="btn btn-sm btn-primary" href="${composerLink(d.q, demo)}">⚛️ Abrir en el compositor</a></div></div>
      ${box('key', 'En palabras simples', `${d.simple}<br><span class="muted">🎯 ${d.analogia}</span>`)}
      <div class="grid g2" style="align-items:start">
        <div><h3>📐 Su matriz</h3><div class="eq" style="text-align:center">${matHTML(d)}</div>
          ${d.q === 1 ? `<p class="small muted">Cómo leerla: la <b>columna 1</b> es lo que sale si entra |0⟩ y la <b>columna 2</b> lo que sale si entra |1⟩ (arriba la parte de |0⟩, abajo la de |1⟩).</p>` : `<p class="small muted">${d.matQiskit ? 'Matriz en la convención de Qiskit (q0 a la derecha).' : 'Orden de libro: filas y columnas |00⟩, |01⟩, |10⟩, |11⟩ con el primer qubit (control) a la izquierda. En Qiskit el qubit 0 se escribe a la derecha, por eso <code>Operator</code> la muestra con filas permutadas: es la misma operación.'}</p>`}
          <h3>🌐 En la esfera de Bloch</h3><p class="small">${d.bloch}</p></div>
        <div><h3>📋 ${d.q === 1 ? 'Qué le hace a los 6 estados clave' : 'Tabla de verdad'}</h3>${d.q === 1 ? table1(d) : tableN(d)}
          ${d.q > 1 ? entangleDemo(d) : ''}${d.params ? `<p class="small muted">Tabla calculada con ${d.params.map((p, k) => `${p.n} = ${Q.fmtP(defParams(d)[k]).replace(/pi/g, 'π')}`).join(', ')}.</p>` : ''}</div>
      </div>
      ${testerHTML(d)}
      <h3>🔍 Qué hace en detalle</h3><div class="ficha-detalle">${d.detalle}</div>
      ${propsHTML ? `<h3>🏷️ Propiedades (calculadas)</h3><div class="row">${propsHTML}</div>` : ''}
      <p class="small"><b>Inversa:</b> <code>${esc(d.inversa)}</code>${d.inversa === d.id ? ' (ella misma)' : ''} · <b>¿Nativa en hardware?</b> ${esc(d.nativa || '—')}</p>
      <div class="grid g2" style="align-items:start">
        <div><h3>🛠️ Dónde se usa</h3><ul class="small">${d.usos.map(([t, h]) => `<li>${h ? `<a href="${h}">${t}</a>` : t}</li>`).join('')}</ul></div>
        <div><h3>⚠️ Errores comunes</h3><ul class="small">${d.errores.map((e) => `<li>${e}</li>`).join('')}</ul></div>
      </div>
      <h3>💻 Código en los 4 frameworks principales</h3>
      <div class="table-wrap"><table class="small code-table"><tr><th>Qiskit (IBM)</th><td><code>${esc(d.codigo.qiskit)}</code></td></tr><tr><th>OpenQASM</th><td><code>${esc(d.codigo.qasm)}</code></td></tr>
        <tr><th>Cirq (Google)</th><td><code>${esc(d.codigo.cirq)}</code></td></tr><tr><th>PennyLane (Xanadu)</th><td><code>${esc(d.codigo.pennylane)}</code></td></tr></table></div>
      <nav class="lesson-nav">${prev ? `<a class="btn" href="#/chuleta?t=${tab}&g=${prev.id}">← ${esc(prev.nombre)}</a>` : '<span></span>'}${next ? `<a class="btn btn-primary" href="#/chuleta?t=${tab}&g=${next.id}">${esc(next.nombre)} →</a>` : '<span></span>'}</nav>
    </div>`;
  }

  // ---------------------------------------------------------------- pestañas
  const TABS = [
    ['inicio', '🌱 Empieza aquí', 'Qué es una compuerta, cómo leer circuitos y matrices. Sin conocimientos previos.'],
    ['1q', '1️⃣ Un qubit', 'Fichas detalladas de las 15 compuertas de un qubit, con probador interactivo.'],
    ['nq', '🔗 Varios qubits', 'Cómo se "hablan" los qubits: CNOT, CZ, SWAP, Toffoli y compañía.'],
    ['medir', '📏 Medir y controlar', 'Operaciones que no son compuertas: medición, reset, barreras y condicionales.'],
    ['pro', '🎓 Nivel profesional', 'Identidades verificadas, Clifford + T, costes, compuertas nativas y transpilación.'],
    ['chuleta', '📋 Chuleta rápida', 'Todo en una tabla para consultar o imprimir.'],
  ];

  function tabInicio() {
    const circ = Q.parseQASM('qreg q[2]; creg c[2]; h q[0]; cx q[0],q[1]; measure q -> c;');
    const ruta = [
      ['1', 'Las básicas', ['x', 'h', 'z'], 'Voltear, superponer y cambiar el signo. Con estas tres ya entiendes la mitad del curso.'],
      ['2', 'La comunicación', ['cx', 'swap'], 'Cómo un qubit influye en otro. Aquí nace el entrelazamiento.'],
      ['3', 'Las fases', ['s', 't', 'sdg', 'p'], 'Giros "invisibles" que deciden la interferencia. Imprescindibles para los algoritmos.'],
      ['4', 'Las perillas', ['rx', 'ry', 'rz', 'u'], 'Rotaciones con el ángulo que quieras: la base de los algoritmos variacionales.'],
      ['5', 'Nivel experto', ['cz', 'cp', 'ccx', 'rzz', 'ecr'], 'Las compuertas de los algoritmos avanzados y las nativas del hardware real.'],
    ];
    return `
      <div class="grid g2" style="align-items:start">
        <div>${box('analogy', '¿Qué es una compuerta cuántica?', `Es una <b>instrucción</b> que cambia el estado de uno o varios qubits, igual que una línea de código cambia una variable. Si imaginas el qubit como una flecha dentro de una esfera (la ${tt('esfera de Bloch', 'Un globo donde cada punto es un estado posible del qubit: polo norte = 0, polo sur = 1, ecuador = mezclas 50/50.', 'Esfera de Bloch')}), cada compuerta es un <b>giro</b> de esa flecha.`)}
          <h3>Las 3 reglas que cumplen todas</h3>
          <ol class="steps-list">
            <li><b>Se pueden deshacer.</b> Toda compuerta tiene una inversa: no se pierde información. (Un AND clásico no: si sale 0, no sabes qué entró.)</li>
            <li><b>Conservan el 100 %.</b> Las probabilidades de todos los resultados siempre suman 1. Por eso se llaman ${tt('unitarias', 'Matrices U con U†U = I. Es la forma matemática de decir “reversible y que conserva las probabilidades”.', 'Unitaria')}.</li>
            <li><b>Se describen con una matriz.</b> Una tabla de números de 2×2 para un qubit, 4×4 para dos, 2ⁿ×2ⁿ para n qubits.</li>
          </ol></div>
        <div><h3>Clásico frente a cuántico</h3>
          <div class="table-wrap"><table class="small"><tr><th>Compuerta clásica</th><th>Equivalente cuántico</th><th>Diferencia clave</th></tr>
            <tr><td>NOT</td><td><a href="#/chuleta?t=1q&g=x">X</a></td><td>Igual con bits; con superposiciones intercambia probabilidades</td></tr>
            <tr><td>— (no existe)</td><td><a href="#/chuleta?t=1q&g=h">H</a></td><td>Crea superposición: no tiene análogo clásico</td></tr>
            <tr><td>— (no existe)</td><td><a href="#/chuleta?t=1q&g=z">Z</a>, <a href="#/chuleta?t=1q&g=s">S</a>, <a href="#/chuleta?t=1q&g=t">T</a></td><td>Cambian la fase: algo que los bits no tienen</td></tr>
            <tr><td>XOR</td><td><a href="#/chuleta?t=nq&g=cx">CNOT</a></td><td>Guarda una de las entradas para ser reversible; puede entrelazar</td></tr>
            <tr><td>AND</td><td><a href="#/chuleta?t=nq&g=ccx">Toffoli</a></td><td>Necesita un tercer bit para no perder información</td></tr>
            <tr><td>COPIAR (fan-out)</td><td>Imposible</td><td>Teorema de no-clonación: no se puede copiar un qubit desconocido</td></tr>
            <tr><td>Leer un bit</td><td>Medición</td><td>Leer cambia el estado (colapso)</td></tr></table></div></div>
      </div>
      <h2>Cómo leer un circuito</h2>
      <div class="grid g2" style="align-items:center">
        <div class="card"><div class="circuit-wrap" style="color:var(--text)">${UI.circuitSVG(circ.n, circ.ops)}</div></div>
        <ol class="small steps-list">
          <li><b>Cada línea horizontal es un qubit</b> (q0 arriba). Todos empiezan en |0⟩.</li>
          <li><b>El tiempo avanza de izquierda a derecha</b>, como una partitura.</li>
          <li><b>Cada caja es una compuerta</b> que actúa sobre la línea donde está (aquí, H sobre q0).</li>
          <li><b>El punto ● es un control</b> y el <b>⊕ es el objetivo</b>: la línea vertical los une en una compuerta de dos qubits (CNOT).</li>
          <li><b>El medidor</b> lee el qubit y guarda el 0 o 1 en un bit clásico (las líneas dobles de abajo).</li>
          <li>Resultado de este circuito: <b>00 o 11, mitad y mitad</b> (un estado de Bell). <a href="${composerLink(2, 'h q[0]; cx q[0],q[1];')}">Ábrelo en el compositor</a>.</li>
        </ol>
      </div>
      <h2>Cómo leer una matriz en 3 pasos</h2>
      <div class="grid g3">
        <div class="card"><b>1. El estado es una lista</b><p class="small">|0⟩ = ${mat([['1'], ['0']])} y |1⟩ = ${mat([['0'], ['1']])}. Arriba va la amplitud de 0, abajo la de 1.</p></div>
        <div class="card"><b>2. Cada columna es una respuesta</b><p class="small">En X = ${mat([['0', '1'], ['1', '0']])} la columna 1 es (0, 1) = |1⟩: <b>X|0⟩ = |1⟩</b>. La columna 2 es (1, 0) = |0⟩: <b>X|1⟩ = |0⟩</b>.</p></div>
        <div class="card"><b>3. Para superposiciones, suma</b><p class="small">X(α|0⟩ + β|1⟩) = α·X|0⟩ + β·X|1⟩ = α|1⟩ + β|0⟩. Esta "linealidad" es lo que permite procesar todas las opciones a la vez.</p></div>
      </div>
      <h2>Los 6 estados que conviene reconocer</h2>
      <div class="grid g3">${[
        ['|0⟩', 'Polo norte', 'Inicio de todo qubit', 'nada'], ['|1⟩', 'Polo sur', 'El "1" clásico', 'X'], ['|+⟩', 'Ecuador, +X', '50/50 con signo +', 'H'],
        ['|−⟩', 'Ecuador, −X', '50/50 con signo −', 'X, luego H'], ['|+i⟩', 'Ecuador, +Y', '50/50 con fase i', 'H, luego S'], ['|−i⟩', 'Ecuador, −Y', '50/50 con fase −i', 'H, luego S†'],
      ].map(([k, w, s, how]) => `<div class="card state-card"><div class="ket-big">${k}</div><div><b>${w}</b><div class="small muted">${s}</div><div class="small">Desde |0⟩: <b>${how}</b></div></div></div>`).join('')}</div>
      <h2>Tu ruta por las compuertas</h2>
      <div class="ruta">${ruta.map(([n, t, ids, d]) => `<div class="card ruta-step"><div class="ruta-n">${n}</div><div style="flex:1"><b>${t}</b><p class="small muted" style="margin:2px 0 8px">${d}</p>
        <div class="gchips">${ids.map((id) => doc(id)).filter(Boolean).map((x) => chip(x)).join('')}</div></div></div>`).join('')}</div>
      ${box('tip', 'Consejo', 'Abre cada ficha, usa el probador con los 6 estados de entrada y anota qué pasa. Después intenta predecir el resultado <i>antes</i> de pulsar. Cuando aciertes siempre, dominas esa compuerta.')}`;
  }

  function tabGates(oneQ, gid) {
    const list = DOCS().filter((d) => (d.q === 1) === oneQ);
    const d = doc(gid) && list.includes(doc(gid)) ? doc(gid) : list[0];
    const intro = oneQ
      ? '<p class="muted">Elige una compuerta. Cada ficha tiene una explicación sencilla, su matriz, lo que hace con los 6 estados clave (calculado en vivo), un probador interactivo, sus usos y su código.</p>'
      : `<p class="muted">Aquí está la parte clave de la computación cuántica: <b>cómo se comunican los qubits</b>. Sin estas compuertas, cada qubit iría por su cuenta y no habría entrelazamiento ni ventaja cuántica.</p>
        <div class="grid g2">${[
          ['key', 'Control → objetivo', 'Una compuerta controlada actúa sobre el objetivo solo en las "ramas" donde el control vale 1. Si el control está en superposición, el resultado es entrelazamiento.'],
          ['key', 'Objetivo → control (kickback)', 'Si el objetivo está en un estado especial de la compuerta (como |−⟩ para X), el signo "rebota" al control. Así leen los algoritmos la respuesta de un oráculo.'],
          ['info', 'Linealidad', 'Toda compuerta actúa sobre cada término de la superposición por separado. Por eso un oráculo evalúa f en todas las entradas a la vez.'],
          ['info', 'Interferencia', 'Después de marcar fases, compuertas como H o la QFT hacen que las amplitudes se sumen o se cancelen para que la medición revele la respuesta.'],
        ].map(([t, a, b]) => box(t, a, b)).join('')}</div>`;
    return `${intro}<div class="gchips" style="margin:14px 0">${list.map((x) => chip(x, x === d)).join('')}</div>${ficha(d)}`;
  }

  function tabMedir() {
    return `<p class="muted">Estas operaciones no son compuertas unitarias: no se pueden deshacer. Pero son imprescindibles para obtener resultados y para los circuitos dinámicos.</p>
      ${QC.gateOps.map((o) => `<div class="card" style="margin-bottom:14px"><div class="row"><div class="gate meas big" style="font-size:1rem">${esc(o.sym)}</div><div><h3 style="margin:0">${esc(o.nombre)}</h3><div class="en">${esc(o.en)}</div></div></div>
        ${box('key', 'En palabras simples', o.simple)}<p class="small">${o.detalle}</p>
        <div class="grid g2">${UI.code(o.codigo.qiskit, 'python')}${UI.code(o.codigo.qasm, 'qasm')}</div>
        <p class="small muted">Cirq: <code>${esc(o.codigo.cirq)}</code> · PennyLane: <code>${esc(o.codigo.pennylane)}</code></p></div>`).join('')}
      ${box('warn', 'Medición diferida', 'Una medición seguida de una compuerta condicionada al resultado equivale a una compuerta <i>controlada</i> seguida de la medición al final. Por eso el compositor puede simular la teleportación sin circuitos dinámicos.')}`;
  }

  const IDENT = [
    ['H·H = I', 1, 'h q[0]; h q[0];', '', 'Aplicar H dos veces no hace nada (interferencia).'],
    ['H·X·H = Z', 1, 'h q[0]; x q[0]; h q[0];', 'z q[0];', 'H cambia de base: un X "visto desde la base X" es un Z.'],
    ['H·Z·H = X', 1, 'h q[0]; z q[0]; h q[0];', 'x q[0];', 'La misma idea al revés.'],
    ['S·S = Z', 1, 's q[0]; s q[0];', 'z q[0];', 'Dos giros de 90° hacen uno de 180°.'],
    ['T·T = S', 1, 't q[0]; t q[0];', 's q[0];', 'Dos giros de 45° hacen uno de 90°.'],
    ['√X·√X = X', 1, 'sx q[0]; sx q[0];', 'x q[0];', 'Dos medias NOT hacen una NOT.'],
    ['S·X·S† = Y', 1, 'sdg q[0]; x q[0]; s q[0];', 'y q[0];', 'Girar 90° el eje X lo convierte en el eje Y (salvo fase).'],
    ['RZ(a)·RZ(b) = RZ(a+b)', 1, 'rz(0.4) q[0]; rz(0.9) q[0];', 'rz(1.3) q[0];', 'Las rotaciones sobre el mismo eje se suman: el transpilador las fusiona.'],
    ['H = RZ(π/2)·√X·RZ(π/2)', 1, 'h q[0];', 'rz(pi/2) q[0]; sx q[0]; rz(pi/2) q[0];', 'Así se ejecuta una H en un chip de IBM.'],
    ['U(π/2, 0, π) = H', 1, 'u(pi/2,0,pi) q[0];', 'h q[0];', 'La U general contiene a todas las demás.'],
    ['CX·CX = I', 2, 'cx q[0],q[1]; cx q[0],q[1];', '', 'La CNOT es su propia inversa.'],
    ['(H⊗H)·CX·(H⊗H) = CX invertida', 2, 'h q[0]; h q[1]; cx q[0],q[1]; h q[0]; h q[1];', 'cx q[1],q[0];', 'Cambiando de base, control y objetivo intercambian sus papeles.'],
    ['CX = (I⊗H)·CZ·(I⊗H)', 2, 'cx q[0],q[1];', 'h q[1]; cz q[0],q[1]; h q[1];', 'CNOT a partir de la CZ nativa.'],
    ['CZ es simétrica', 2, 'cz q[0],q[1];', 'cz q[1],q[0];', 'No importa cuál es el control.'],
    ['3 CNOT = SWAP', 2, 'cx q[0],q[1]; cx q[1],q[0]; cx q[0],q[1];', 'swap q[0],q[1];', 'Por eso cada SWAP cuesta 3 CNOT.'],
    ['RZZ(θ) = CX·RZ(θ)·CX', 2, 'rzz(0.8) q[0],q[1];', 'cx q[0],q[1]; rz(0.8) q[1]; cx q[0],q[1];', 'La capa de coste de QAOA con compuertas básicas.'],
    ['Toffoli = 6 CNOT + T', 3, 'ccx q[0],q[1],q[2];', 'h q[2]; cx q[1],q[2]; tdg q[2]; cx q[0],q[2]; t q[2]; cx q[1],q[2]; tdg q[2]; cx q[0],q[2]; t q[1]; t q[2]; h q[2]; cx q[0],q[1]; t q[0]; tdg q[1]; cx q[0],q[1];', 'La descomposición estándar (Nielsen y Chuang, fig. 4.9).'],
  ];
  QC.gateIdentities = IDENT; // los tests de contenido también las verifican

  function tabPro() {
    const ver = IDENT.map(([name, n, a, b, why]) => {
      let ok = false;
      try { ok = !!equalUpToPhase(unitary(n, a), unitary(n, b)); } catch { ok = false; }
      return `<tr><td class="math"><b>${esc(name)}</b></td><td class="small">${why}</td><td>${ok ? '<span class="tag lv1" data-tip="El simulador calculó las dos matrices y coinciden (salvo una fase global, que no se puede medir).">✔ verificada</span>' : '<span class="tag lv3">✗</span>'}</td>
        <td class="small"><a href="${composerLink(n, a)}">izq.</a> · ${b ? `<a href="${composerLink(n, b)}">der.</a>` : 'I'}</td></tr>`;
    }).join('');
    return `<p class="muted">Lo que necesitas para leer artículos, optimizar circuitos y trabajar con hardware real.</p>
      <h2>Identidades verificadas en vivo</h2>
      <p class="small muted">Cada fila se comprueba ahora mismo calculando las dos matrices con el simulador de este sitio. Puedes abrir cada lado en el compositor.</p>
      <div class="table-wrap"><table><tr><th>Identidad</th><th>Para qué sirve</th><th>Estado</th><th>Abrir</th></tr>${ver}</table></div>
      <h2>Cómo viajan los errores por una CNOT (propagación de Paulis)</h2>
      <div class="grid g2" style="align-items:start"><div class="table-wrap"><table class="small"><tr><th>Antes (control ⊗ objetivo)</th><th>Después de la CNOT</th></tr>
        <tr><td>X ⊗ I</td><td><b>X ⊗ X</b> (un bit flip en el control se copia al objetivo)</td></tr><tr><td>I ⊗ X</td><td>I ⊗ X</td></tr>
        <tr><td>Z ⊗ I</td><td>Z ⊗ I</td></tr><tr><td>I ⊗ Z</td><td><b>Z ⊗ Z</b> (un error de fase en el objetivo "sube" al control)</td></tr></table></div>
        ${box('info', '¿Por qué importa?', 'Es la base del formalismo de estabilizadores y de la corrección de errores: los errores X fluyen del control al objetivo y los Z del objetivo al control. Un solo error puede multiplicarse si el circuito no está diseñado para ser tolerante a fallos.')}</div>
      <h2>Clifford, T y universalidad</h2>
      <div class="grid g3">
        ${box('key', 'Grupo de Clifford', 'Generado por <b>H, S y CNOT</b>. Convierte Paulis en Paulis. <b>Teorema de Gottesman-Knill</b>: un circuito solo con Clifford (más medidas en Z) se simula eficientemente en una computadora clásica. ¡El entrelazamiento por sí solo no da ventaja!')}
        ${box('key', 'Clifford + T es universal', 'Añadiendo la T se puede aproximar cualquier unitaria con la precisión que quieras. El <b>teorema de Solovay-Kitaev</b> garantiza que basta un número de compuertas que crece solo como log<sup>c</sup>(1/ε).')}
        ${box('warn', 'El coste real: T-count', 'En el código de superficie, las Clifford son "baratas" y la T necesita destilar estados mágicos (muchos qubits y tiempo). Por eso los recursos de un algoritmo tolerante a fallos se miden en <b>número de T</b> y <b>profundidad T</b>.')}
      </div>
      <h2>Cuánto cuesta cada compuerta (en CNOT)</h2>
      <div class="table-wrap"><table class="small"><tr><th>Compuerta</th><th>CNOT necesarias</th><th>Comentario</th></tr>
        ${[['Cualquier compuerta de 1 qubit', '0', 'Se fusionan en una sola U; RZ es virtual'], ['CZ, ECR, iSWAP', '1 (equivalentes)', 'Una suele ser la nativa del chip'], ['CP(λ), CRZ(θ), RZZ(θ)', '2', '+ rotaciones RZ'], ['Controlada de cualquier U', '2', 'Construcción de Barenco et al. (1995)'], ['SWAP', '3', '+ coste de enrutado en chips con poca conectividad'], ['Cualquier unitaria de 2 qubits', '≤ 3', 'Descomposición KAK (Cartan)'], ['Toffoli (CCX)', '6', '+ 7 T y 2 H'], ['Fredkin (CSWAP)', '7–8', 'Toffoli + 2 CNOT'], ['X con n controles', '~O(n)', 'Con qubits auxiliares; sin ellos crece más']]
          .map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>
      <h2>Compuertas nativas por fabricante</h2>
      <div class="table-wrap"><table class="small"><tr><th>Plataforma</th><th>1 qubit</th><th>2 qubits</th><th>Notas</th></tr>
        ${[['IBM Eagle (superconductor)', 'rz (virtual), sx, x', 'ecr', 'Conectividad heavy-hex: cada qubit tiene 2–3 vecinos'], ['IBM Heron (superconductor)', 'rz, sx, x', 'cz (+ rzz fraccional)', 'Menos errores y más velocidad que Eagle'], ['Google (superconductor)', 'PhasedXZ, Z virtual', 'CZ / √iSWAP', 'Rejilla 2D; base del experimento Willow'], ['Quantinuum (iones)', 'Rz, U1q', 'ZZ (RZZ)', 'Conectividad total y fidelidades récord'], ['IonQ (iones)', 'GPi, GPi2', 'MS / ZZ', 'Conectividad total'], ['QuEra / Pasqal (átomos neutros)', 'Rotaciones globales y locales', 'CZ por Rydberg', 'Átomos reorganizables durante el cálculo']]
          .map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>
      <p class="small muted">Las bases nativas cambian con cada generación de hardware: consulta la documentación del proveedor (en Qiskit: <code>backend.target.operation_names</code>).</p>
      <h2>Tiempos y errores típicos (orden de magnitud)</h2>
      <div class="table-wrap"><table class="small"><tr><th>Plataforma</th><th>Compuerta de 1 qubit</th><th>Compuerta de 2 qubits</th><th>Error típico de 2 qubits</th><th>Coherencia</th></tr>
        <tr><td>Superconductores</td><td>~20–50 ns</td><td>~50–500 ns</td><td>~0.1–1 %</td><td>T1, T2 ~ 100–300 µs</td></tr>
        <tr><td>Iones atrapados</td><td>~1–10 µs</td><td>~10–200 µs</td><td>~0.1 % (mejores &lt; 0.1 %)</td><td>Segundos o más</td></tr>
        <tr><td>Átomos neutros</td><td>~µs</td><td>~0.2–1 µs</td><td>~0.5 %</td><td>~1 s</td></tr></table></div>
      ${box('tip', 'Regla práctica', 'Lo que limita un circuito en hardware actual es casi siempre el <b>número y la profundidad de compuertas de 2 qubits</b>. Optimiza eso primero.')}
      <h2>Qué hace el transpilador con tus compuertas</h2>
      <ol class="small steps-list"><li><b>Layout</b>: elige qué qubit físico hace de cada qubit lógico (los de menos error, bien conectados).</li>
        <li><b>Routing</b>: inserta SWAP cuando dos qubits que deben interactuar no son vecinos.</li>
        <li><b>Traducción a la base nativa</b>: H → rz·sx·rz, CNOT → ecr/cz + rotaciones…</li>
        <li><b>Optimización</b>: cancela pares inversos (X·X, CX·CX), fusiona rotaciones, conmuta compuertas para acortar el circuito.</li></ol>
      ${code(`from qiskit import QuantumCircuit
from qiskit.quantum_info import Operator
from qiskit.synthesis import OneQubitEulerDecomposer
from qiskit.circuit.library import HGate

# 1) ¿Son equivalentes dos circuitos? (ignora la fase global)
a = QuantumCircuit(2); a.cx(0, 1); a.cx(1, 0); a.cx(0, 1)
b = QuantumCircuit(2); b.swap(0, 1)
print(Operator(a).equiv(Operator(b)))            # True

# 2) Descomponer cualquier compuerta de 1 qubit en rotaciones (Euler ZYZ)
print(OneQubitEulerDecomposer(basis="ZYZ")(Operator(HGate()).data))

# 3) Controlar cualquier compuerta
ch2 = HGate().control(2, annotated=False)        # H con 2 controles
qc = QuantumCircuit(3); qc.append(ch2, [0, 1, 2])
print(dict(qc.decompose().count_ops()))`)}`;
  }

  function tabChuleta() {
    const one = DOCS().filter((d) => d.q === 1), multi = DOCS().filter((d) => d.q > 1);
    const row = (d) => `<tr><td><a href="#/chuleta?t=${d.q === 1 ? '1q' : 'nq'}&g=${d.id}" class="gate ${d.cls}" style="text-decoration:none">${esc(d.sym)}</a></td><td><b>${esc(d.nombre)}</b><div class="small muted">${esc(d.en)}</div></td>
      <td class="math">${d.q < 3 ? matHTML(d) : '<span class="small muted">8×8 (ver ficha)</span>'}</td><td class="small">${d.simple}</td><td><code>${esc(d.codigo.qiskit.split('#')[0].trim())}</code></td><td><code>${esc(d.codigo.qasm.split('//')[0].trim())}</code></td></tr>`;
    return `<div class="row no-print" style="margin-bottom:10px"><button class="btn btn-sm" onclick="window.print()">🖨️ Imprimir o guardar como PDF</button><span class="small muted">Consejo: imprime solo esta pestaña.</span></div>
      <h2>Compuertas de 1 qubit</h2><div class="table-wrap"><table class="cheat"><tr><th></th><th>Nombre</th><th>Matriz</th><th>Qué hace</th><th>Qiskit</th><th>QASM</th></tr>${one.map(row).join('')}</table></div>
      <h2>Compuertas de varios qubits</h2><div class="table-wrap"><table class="cheat"><tr><th></th><th>Nombre</th><th>Matriz</th><th>Qué hace</th><th>Qiskit</th><th>QASM</th></tr>${multi.map(row).join('')}</table></div>
      <h2>Estados de referencia</h2>
      <div class="table-wrap"><table><tr><th>Estado</th><th>Ket</th><th>Cómo prepararlo desde |0⟩</th><th>Bloch</th></tr>
      ${[['|1⟩', '|1⟩', 'X', 'Polo sur'], ['|+⟩', '(|0⟩+|1⟩)/√2', 'H', '+X'], ['|−⟩', '(|0⟩−|1⟩)/√2', 'X, H', '−X'], ['|+i⟩', '(|0⟩+i|1⟩)/√2', 'H, S', '+Y'], ['|−i⟩', '(|0⟩−i|1⟩)/√2', 'H, S†', '−Y'],
        ['|Φ⁺⟩', '(|00⟩+|11⟩)/√2', 'H q0, CX q0→q1', 'Centro (entrelazado)'], ['|Ψ⁻⟩', '(|01⟩−|10⟩)/√2', 'X q0, X q1, H q0, CX', 'Centro'], ['GHZ₃', '(|000⟩+|111⟩)/√2', 'H q0, CX q0→q1, CX q1→q2', 'Centro']]
        .map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>
      <h2>Chuleta de Qiskit</h2>
      ${code(`from qiskit import QuantumCircuit, transpile
from qiskit.quantum_info import Statevector, Operator, SparsePauliOp
from qiskit.circuit import Parameter
from qiskit_aer import AerSimulator

# --- Construir ---
u = QuantumCircuit(3)              # parte unitaria (sin medidas)
u.h(0); u.cx(0, 1); u.ccx(0, 1, 2)
theta = Parameter("θ")
u.ry(theta, 2)                     # compuerta parametrizada
u = u.assign_parameters({theta: 0.5})

# --- Inspeccionar ---
print(u.draw("text"))              # "mpl" para dibujo con matplotlib
print(u.depth(), u.count_ops(), u.num_qubits)
print(Statevector(u).probabilities_dict())
print(Operator(u).data.shape)      # matriz unitaria 8×8

# --- Componer y reutilizar ---
inversa = u.inverse()              # U† (solo circuitos sin medidas)
mi_gate = u.to_gate(label="MiBloque")
grande = QuantumCircuit(4)
grande.append(mi_gate, [1, 2, 3])  # usar el bloque como una compuerta
doble = u.compose(inversa)         # U·U† = identidad

# --- Medir y simular ---
qc = u.copy()
qc.measure_all()                   # añade registro clásico "meas"
sim = AerSimulator()
print(sim.run(transpile(qc, sim), shots=1024).result().get_counts())

# --- Observables ---
obs = SparsePauliOp.from_list([("ZZI", 1.0), ("IIX", 0.5)])
print(Statevector(u).expectation_value(obs).real)`)}`;
  }

  // ---------------------------------------------------------------- página
  QC.pages.chuleta = (el, params) => {
    const get = (k) => (params && params.get ? params.get(k) : null);
    let t = get('t') || 'inicio';
    const g = get('g');
    if (g && !get('t')) t = doc(g) && doc(g).q > 1 ? 'nq' : '1q';
    if (!TABS.some(([k]) => k === t)) t = 'inicio';
    const cur = TABS.find(([k]) => k === t);
    el.innerHTML = `<div class="page-head"><h1>📐 Manual de compuertas</h1>${UI.helpBtn('manual', '¿Cómo usar el manual?')}</div>
      <p class="muted">De cero a profesional: qué hace cada compuerta explicado con palabras simples, su matemática, cómo probarla y cómo se usa en código y en hardware real. Pasa el ratón (o toca) sobre las palabras subrayadas para ver su significado.</p>
      <div class="tabs manual-tabs">${TABS.map(([k, l, d]) => `<a class="tab ${k === t ? 'active' : ''}" href="#/chuleta?t=${k}" data-tip="${esc(d)}">${l}</a>`).join('')}</div>
      <p class="small muted" style="margin-top:-4px">${cur[2]}</p>
      <div id="manualBody">${t === 'inicio' ? tabInicio() : t === '1q' ? tabGates(true, g) : t === 'nq' ? tabGates(false, g) : t === 'medir' ? tabMedir() : t === 'pro' ? tabPro() : tabChuleta()}</div>`;
    const tester = $('.tester', el);
    if (tester) {
      const list = DOCS().filter((d) => (d.q === 1) === (t === '1q'));
      const d = doc(g) && list.includes(doc(g)) ? doc(g) : list[0];
      bindTester(tester, d);
    }
    UI.glossify($('#manualBody', el), { max: 30 });
  };
  QC.manual = { unitary, equalUpToPhase, props1, nameState };
})();
