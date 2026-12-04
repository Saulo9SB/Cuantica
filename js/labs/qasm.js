/* Laboratorio: Editor y ejecutor de OpenQASM 2.0 */
(function () {
  const { esc, $ } = UI;
  const H = 'OPENQASM 2.0;\ninclude "qelib1.inc";\n';
  const EX = {
    'Estado de Bell': H + `qreg q[2];
creg c[2];

h q[0];          // superposición
cx q[0], q[1];   // entrelazamiento
measure q -> c;`,
    'GHZ de 5 qubits': H + `qreg q[5];
creg c[5];
h q[0];
cx q[0], q[1];
cx q[1], q[2];
cx q[2], q[3];
cx q[3], q[4];
measure q -> c;`,
    'Teleportación con if()': H + `// Teleporta el estado RY(1.2)|0> de q0 a q2
qreg q[3];
creg a[1]; creg b[1]; creg r[1];

ry(1.2) q[0];            // estado a teleportar: P(1) = sen²(0.6) ≈ 31.9 %
h q[1]; cx q[1], q[2];   // par de Bell compartido
cx q[0], q[1]; h q[0];   // Alice mide en la base de Bell
measure q[0] -> a[0];
measure q[1] -> b[0];
if(b==1) x q[2];         // correcciones de Bob
if(a==1) z q[2];
measure q[2] -> r[0];
// Mira el primer bit de cada resultado (registro r): ~31.9 % de unos`,
    'Grover 3 qubits (busca |101⟩)': H + `qreg q[3];
creg c[3];
h q;
// ---- 2 iteraciones ----
// Oráculo: marca |101> (q2=1, q1=0, q0=1)
x q[1]; h q[2]; ccx q[0], q[1], q[2]; h q[2]; x q[1];
// Difusión
h q; x q; h q[2]; ccx q[0], q[1], q[2]; h q[2]; x q; h q;
// Oráculo
x q[1]; h q[2]; ccx q[0], q[1], q[2]; h q[2]; x q[1];
// Difusión
h q; x q; h q[2]; ccx q[0], q[1], q[2]; h q[2]; x q; h q;
measure q -> c;`,
    'Deutsch-Jozsa': H + `qreg q[4];   // q0..q2 entradas, q3 auxiliar
creg c[3];
x q[3];
h q;
// Oráculo balanceado: f(x) = x0 XOR x2
cx q[0], q[3];
cx q[2], q[3];
h q[0]; h q[1]; h q[2];
measure q[0] -> c[0];
measure q[1] -> c[1];
measure q[2] -> c[2];
// 000 = constante; cualquier otra cosa = balanceada`,
    'QRNG (8 bits aleatorios)': H + `qreg q[8];
creg c[8];
h q;
measure q -> c;`,
    'Reset y medición intermedia': H + `qreg q[1];
creg c[2];
h q[0];
measure q[0] -> c[0];   // primer resultado aleatorio
reset q[0];             // vuelve a |0>
x q[0];
measure q[0] -> c[1];   // siempre 1`,
    'Código de repetición (bit flip)': H + `qreg d[3];     // qubits de datos
qreg s[2];     // síndrome
creg c[3];
ry(0.8) d[0];                 // estado lógico a proteger
cx d[0], d[1]; cx d[0], d[2]; // codificar
x d[2];                       // ¡error!
cx d[0], s[0]; cx d[1], s[0]; // paridad d0,d1
cx d[1], s[1]; cx d[2], s[1]; // paridad d1,d2
// síndrome 01 -> error en d2 (s0=0, s1=1)
x s[0]; ccx s[0], s[1], d[2]; x s[0];
cx d[0], d[2]; cx d[0], d[1]; // decodificar
measure d -> c;               // d1 y d2 vuelven a 0`,
  };

  QC.labs.qasm = {
    title: 'Editor OpenQASM', icon: '⌨️',
    desc: 'Escribe código OpenQASM 2.0 real y ejecútalo en el simulador del navegador. Soporta medición, reset, if, broadcast y parámetros con pi.',
    render(root, params) {
      let initial = EX['Estado de Bell'];
      const p = params.get('code');
      if (p) { try { initial = decodeURIComponent(escape(atob(p))); if (!/OPENQASM/.test(initial)) initial = H + initial; } catch { /* ignorar */ } }
      root.innerHTML = `<div class="grid g2" style="align-items:start">
        <div class="card">
          <div class="row" style="margin-bottom:10px"><select id="ex" aria-label="Cargar un programa de ejemplo"><option value="">📂 Ejemplos…</option>${Object.keys(EX).map((k) => `<option>${esc(k)}</option>`).join('')}</select>
          <span class="spacer"></span><label>Shots <input type="number" id="shots" value="1024" min="1" max="20000" style="width:90px"></label>
          <button class="btn btn-primary" id="run">▶ Ejecutar <span class="small" style="opacity:.8">(Ctrl+Enter)</span></button></div>
          <textarea class="editor" id="src" spellcheck="false" aria-label="Código OpenQASM 2.0">${esc(initial)}</textarea>
          <details style="margin-top:10px"><summary class="small muted" style="cursor:pointer">📘 Referencia rápida de OpenQASM 2.0</summary>
          <table class="small"><tr><td><code>qreg q[n]; creg c[n];</code></td><td>Registros (puedes declarar varios)</td></tr>
          <tr><td><code>h, x, y, z, s, sdg, t, tdg, sx, id</code></td><td>Compuertas de 1 qubit</td></tr>
          <tr><td><code>rx(θ), ry(θ), rz(θ), p(λ), u(θ,φ,λ), u1, u2, u3</code></td><td>Parametrizadas (admiten pi, +, −, *, /)</td></tr>
          <tr><td><code>cx, cy, cz, ch, cp(λ), crx, cry, crz, swap</code></td><td>2 qubits</td></tr>
          <tr><td><code>ccx, cswap, ccz</code></td><td>3 qubits</td></tr>
          <tr><td><code>measure q -> c; reset q[0]; barrier q;</code></td><td>Medición, reinicio, separador</td></tr>
          <tr><td><code>if(c==1) x q[0];</code></td><td>Condicional clásico</td></tr></table></details>
        </div>
        <div>
          <div id="out"></div>
        </div></div>`;
      const src = $('#src', root), out = $('#out', root);
      $('#ex', root).onchange = (e) => { if (e.target.value) { src.value = EX[e.target.value]; e.target.value = ''; run(); } };
      src.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
        if (e.key === 'Tab') { e.preventDefault(); const s = src.selectionStart; src.value = src.value.slice(0, s) + '  ' + src.value.slice(src.selectionEnd); src.selectionStart = src.selectionEnd = s + 2; }
      });
      $('#run', root).onclick = run;

      function run() {
        let circ;
        try { circ = Q.parseQASM(src.value); } catch (e) { out.innerHTML = `<div class="card"><h3 style="margin-top:0">❌ Error</h3><div class="error">${esc(e.message)}</div></div>`; return; }
        const shots = Math.max(1, Math.min(20000, +$('#shots', root).value || 1024));
        const t0 = performance.now();
        const res = Q.run(circ, shots);
        const ms = (performance.now() - t0).toFixed(1);
        const keys = Object.keys(res.counts).sort();
        const sv = Q.statevector(circ);
        const regs = Object.entries(circ.cregs).map(([k, r]) => ({ k, ...r })).sort((a, b) => b.off - a.off);
        out.innerHTML = `<div class="card"><h3 style="margin-top:0">🧩 Circuito</h3><div class="circuit-wrap" style="color:var(--text)">${UI.circuitSVG(circ.n, circ.ops)}</div>
          <p class="small muted">${circ.n} qubits · ${circ.nc} bits clásicos · ${circ.ops.length} operaciones · ${ms} ms ${res.deterministic ? '' : '· simulado disparo a disparo (mediciones intermedias)'}</p></div>
          <div class="card" style="margin-top:14px"><h3 style="margin-top:0">🎯 Resultados (${shots} shots)</h3><div id="hist"></div>
          ${regs.length > 1 ? `<p class="small muted">Las cadenas se leen ${regs.map((r) => `<b>${esc(r.k)}</b>`).join(' ')} (izquierda = bits más altos, como en Qiskit).</p>` : ''}
          <div class="table-wrap"><table class="amp-table"><tr><th>Resultado</th><th>Cuentas</th><th>%</th></tr>${keys.map((k) => `<tr><td>${k}</td><td>${res.counts[k]}</td><td>${((res.counts[k] / shots) * 100).toFixed(1)}%</td></tr>`).join('')}</table></div></div>
          ${circ.n <= 6 ? `<div class="card" style="margin-top:14px"><h3 style="margin-top:0">🧮 Vector de estado (ignorando medidas, reset e if)</h3><div class="ket-out">${esc(sv.ket(3))}</div></div>` : ''}`;
        UI.bars($('#hist', root), keys.map((k) => ({ label: k, value: res.counts[k] / shots, text: res.counts[k] })));
      }
      run();
    },
  };
})();
