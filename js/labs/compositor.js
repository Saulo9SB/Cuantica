/* =====================================================================
 * Laboratorio: Compositor de circuitos (arrastrar y soltar)
 * ===================================================================== */
(function () {
  const { esc, $, $$ } = UI;
  const MAXQ = 5, MINCOLS = 12, MAXCOLS = 40;

  const EXTRA = {
    ctrl: { label: '●', cat: 'ctrl', name: 'Control', desc: 'Pon uno o más controles en la misma columna que otra compuerta: esta solo actúa si todos los controles valen |1⟩. Control + X = CNOT.' },
    swap: { label: '✕', cat: 'swapg', name: 'SWAP', desc: 'Coloca dos ✕ en la misma columna para intercambiar esos dos qubits.' },
    measure: { label: 'M', cat: 'meas', name: 'Medición', desc: 'Mide el qubit en la base Z. Los "shots" mostrarán solo los qubits medidos (si no mides ninguno, se muestran todos).' },
    eraser: { label: '⌫', cat: 'eraser', name: 'Borrador', desc: 'Haz clic en una compuerta para quitarla. (También: clic derecho sobre cualquier compuerta.)' },
  };
  const meta = (g) => Q.GATES[g] || EXTRA[g];
  const PALETTE = [
    ['Pauli', ['x', 'y', 'z', 'sx']],
    ['Superposición', ['h']],
    ['Fase', ['s', 'sdg', 't', 'tdg', 'p']],
    ['Rotaciones', ['rx', 'ry', 'rz']],
    ['Multi-qubit', ['ctrl', 'swap']],
    ['Medir / borrar', ['measure', 'eraser']],
  ];
  const EXAMPLES = {
    'Superposición (H)': 'qreg q[1]; h q[0];',
    'Estado de Bell': 'qreg q[2]; h q[0]; cx q[0],q[1];',
    'GHZ de 3 qubits': 'qreg q[3]; h q[0]; cx q[0],q[1]; cx q[1],q[2];',
    'Phase kickback': 'qreg q[2]; h q[0]; x q[1]; h q[1]; cx q[0],q[1]; h q[0];',
    'Toffoli (AND reversible)': 'qreg q[3]; x q[0]; x q[1]; ccx q[0],q[1],q[2];',
    'SWAP con 3 CNOT': 'qreg q[2]; x q[0]; cx q[0],q[1]; cx q[1],q[0]; cx q[0],q[1];',
    'Deutsch-Jozsa (balanceada)': 'qreg q[4]; x q[3]; h q; cx q[0],q[3]; cx q[1],q[3]; cx q[2],q[3]; h q;',
    'Bernstein-Vazirani (s=101)': 'qreg q[4]; x q[3]; h q; cx q[0],q[3]; cx q[2],q[3]; h q;',
    'Teleportación (diferida)': 'qreg q[3]; ry(1.2) q[0]; h q[1]; cx q[1],q[2]; cx q[0],q[1]; h q[0]; cx q[1],q[2]; cz q[0],q[2];',
    'Codificación superdensa "11"': 'qreg q[2]; h q[0]; cx q[0],q[1]; x q[0]; z q[0]; cx q[0],q[1]; h q[0];',
    'Grover 2 qubits (busca |11⟩)': 'qreg q[2]; h q; cz q[0],q[1]; h q; x q; cz q[0],q[1]; x q; h q;',
    'QFT de |5⟩ (3 qubits)': 'qreg q[3]; x q[0]; x q[2]; h q[2]; cp(pi/2) q[1],q[2]; cp(pi/4) q[0],q[2]; h q[1]; cp(pi/2) q[0],q[1]; h q[0]; swap q[0],q[2];',
    'Código de repetición + error': 'qreg q[5]; ry(1.0) q[0]; cx q[0],q[1]; cx q[0],q[2]; x q[1]; cx q[0],q[3]; cx q[1],q[3]; cx q[1],q[4]; cx q[2],q[4]; ccx q[3],q[4],q[1];',
  };

  function emptyCols(n, k = MINCOLS) { return Array.from({ length: k }, () => new Array(n).fill(null)); }
  function fromCompact(obj) {
    const n = Math.min(MAXQ, Math.max(1, obj.n | 0));
    const cols = emptyCols(n, Math.max(MINCOLS, obj.cols.length + 2));
    obj.cols.forEach((col, ci) => col.forEach(([q, g, p]) => { if (q < n) cols[ci][q] = p ? { g, p } : { g }; }));
    return { n, cols };
  }
  function toCompact(st) {
    let last = -1;
    st.cols.forEach((c, i) => { if (c.some(Boolean)) last = i; });
    return { n: st.n, cols: st.cols.slice(0, last + 1).map((c) => c.map((cell, q) => cell ? (cell.p ? [q, cell.g, cell.p] : [q, cell.g]) : null).filter(Boolean)) };
  }

  QC.labs.compositor = {
    title: 'Compositor de circuitos', icon: '⚛️',
    desc: 'Arrastra compuertas a los qubits y observa en tiempo real el vector de estado, las probabilidades, las fases y las esferas de Bloch. Exporta a Qiskit u OpenQASM.',
    render(root, params) {
      const reto = params.get('reto') ? (QC.retos || []).find((r) => r.id === params.get('reto')) : null;
      let st = { n: reto ? reto.n : 2, cols: emptyCols(reto ? reto.n : 2) };
      const c = params.get('c');
      if (c && !reto) { const d = UI.decodeCircuit(c); if (d && d.cols) st = fromCompact(d); }
      let tool = 'h';
      const undo = [];
      let blochs = [];
      let codeLang = 'qiskit';
      let tab = 'estado';

      root.innerHTML = `
        ${reto ? `<div class="card" id="retoBox" style="margin-bottom:16px;background:var(--grad-soft)">
          <div class="row"><h3 style="margin:0">🏆 Reto: ${esc(reto.title)}</h3><div class="spacer"></div>${UI.helpBtn('reto:' + reto.id)}<a class="btn btn-sm" href="#/retos">Todos los retos</a></div>
          <p style="margin:8px 0">${reto.desc}</p><div class="ket-out">Objetivo: ${esc(reto.targetText)}</div>
          <div class="row" style="margin-top:10px"><button class="btn btn-sm" id="hintBtn">💡 Pista</button><button class="btn btn-sm" id="solBtn">👀 Ver solución</button><span id="retoStatus" class="small"></span></div>
          <div id="hintTxt" class="small muted" style="margin-top:8px"></div></div>` : ''}
        <div class="lab-layout">
          <div>
            <div class="card" style="padding:14px 16px">
              <div class="row" style="margin-bottom:10px">
                <span class="small muted">Qubits:</span>
                <button class="btn btn-sm" id="qMinus" ${reto ? 'disabled' : ''}>−</button><b id="qNum">${st.n}</b><button class="btn btn-sm" id="qPlus" ${reto ? 'disabled' : ''}>+</button>
                <span class="spacer"></span>
                <select id="exSel" ${reto ? 'disabled' : ''}><option value="">📂 Ejemplos…</option>${Object.keys(EXAMPLES).map((k) => `<option>${esc(k)}</option>`).join('')}</select>
                <button class="btn btn-sm" id="undoBtn" title="Ctrl+Z">↶ Deshacer</button>
                <button class="btn btn-sm" id="clearBtn">🗑 Limpiar</button>
                <button class="btn btn-sm" id="shareBtn">🔗 Compartir</button>
              </div>
              <div class="palette" id="palette">${PALETTE.map(([name, gs]) => `<div class="palette-group"><span class="small muted">${name}</span><div class="palette">${gs.map((g) => {
                const m = meta(g);
                return `<div class="gate ${m.cat}" draggable="true" data-tool="${g}" title="${esc(m.name)}: ${esc(m.desc)}">${g === 'ctrl' || g === 'swap' ? (g === 'swap' ? '✕' : '') : esc(m.label)}</div>`;
              }).join('')}</div></div>`).join('')}</div>
              <div id="gateInfo" class="small" style="margin-top:6px;padding:10px 12px;border-radius:10px;background:var(--panel-2)"></div>
            </div>
            <div class="card" style="margin-top:14px;padding:12px 16px">
              <div class="circuit-wrap"><div id="circuit" style="display:flex"></div></div>
              <div id="warn" class="small" style="color:var(--amber)"></div>
              <p class="small muted" style="margin:6px 0 0">Clic = colocar la compuerta seleccionada · Arrastrar = mover · Clic derecho = borrar · Doble clic en una rotación = cambiar ángulo · Esc = soltar herramienta</p>
            </div>
            <div class="card" style="margin-top:14px">
              <div class="row"><h3 style="margin:0">📊 Probabilidades</h3><span class="spacer"></span><button class="btn btn-sm btn-primary" id="shotsBtn">▶ Simular 1024 shots</button></div>
              <div id="probs"></div>
              <div id="shotsOut"></div>
            </div>
          </div>
          <div>
            <div class="card">
              <div class="tabs">${[['estado', 'Estado'], ['pasos', 'Paso a paso'], ['bloch', 'Bloch'], ['matriz', 'Matriz U'], ['codigo', 'Código']].map(([k, l]) => `<button class="tab" data-tab="${k}">${l}</button>`).join('')}</div>
              <div id="tabBody"></div>
            </div>
          </div>
        </div>`;

      // ---------- Paleta ----------
      function setTool(g) {
        tool = g;
        $$('#palette [data-tool]').forEach((x) => x.classList.toggle('sel', x.dataset.tool === g));
        const m = g && meta(g);
        let html = m ? `<b>${esc(m.name)}</b> — ${esc(m.desc)}` : 'Ninguna herramienta seleccionada. Elige una compuerta de la paleta.';
        if (g && Q.GATES[g]) {
          const np = Q.GATES[g].np;
          const mtx = Q.matrixFor(g, new Array(np).fill(Math.PI / 2));
          html += `<div style="margin-top:6px">Matriz${np ? ' (con θ = π/2)' : ''}: <span class="math">${UI.mat(mtx.map((r) => r.map((z) => Q.C.fmt(z, 3))))}</span></div>`;
        }
        $('#gateInfo').innerHTML = html;
      }
      $$('#palette [data-tool]').forEach((el) => {
        el.onclick = () => setTool(tool === el.dataset.tool ? null : el.dataset.tool);
        el.ondragstart = (e) => { e.dataTransfer.setData('text/plain', JSON.stringify({ tool: el.dataset.tool })); };
      });

      // ---------- Edición ----------
      const snapshot = () => JSON.stringify(st);
      function push() { undo.push(snapshot()); if (undo.length > 80) undo.shift(); }
      function askParam(g, current) {
        const v = prompt(`Ángulo para ${meta(g).label} (ej.: pi/2, pi/4, -pi/3, 1.2):`, current != null ? Q.fmtP(current) : 'pi/2');
        if (v === null) return null;
        try { return Q.evalExpr(v); } catch (e) { UI.toast('❌ ' + e.message); return null; }
      }
      function place(ci, q, g, p) {
        if (g === 'eraser') { if (st.cols[ci][q]) { push(); st.cols[ci][q] = null; } render(); return; }
        const np = Q.GATES[g] ? Q.GATES[g].np : 0;
        let params = p;
        if (np && !params) {
          if (np === 1) { const v = askParam(g); if (v === null) return; params = [v]; }
          else params = [Math.PI / 2, 0, Math.PI];
        }
        push();
        st.cols[ci][q] = params ? { g, p: params } : { g };
        ensureCols();
        render();
      }
      function ensureCols() {
        const used = st.cols.reduce((m, c, i) => (c.some(Boolean) ? i : m), -1);
        while (st.cols.length < Math.min(MAXCOLS, used + 3)) st.cols.push(new Array(st.n).fill(null));
      }
      function setN(n) {
        n = Math.max(1, Math.min(MAXQ, n));
        if (n === st.n) return;
        push();
        st.cols = st.cols.map((c) => { const k = c.slice(0, n); while (k.length < n) k.push(null); return k; });
        st.n = n;
        blochs = [];
        render();
      }
      function loadQASM(src) {
        const circ = Q.parseQASM(src);
        push();
        st = fromCompact(UI.opsToComposer(circ.n, circ.ops));
        blochs = [];
        render();
      }

      $('#qMinus').onclick = () => setN(st.n - 1);
      $('#qPlus').onclick = () => setN(st.n + 1);
      $('#clearBtn').onclick = () => { push(); st.cols = emptyCols(st.n); $('#shotsOut').innerHTML = ''; render(); };
      $('#undoBtn').onclick = doUndo;
      function doUndo() { if (!undo.length) return; st = JSON.parse(undo.pop()); blochs = []; render(); }
      $('#exSel').onchange = (e) => { if (e.target.value) { loadQASM(EXAMPLES[e.target.value]); e.target.value = ''; } };
      $('#shareBtn').onclick = () => {
        const url = location.href.split('#')[0] + '#/lab/compositor?c=' + UI.encodeCircuit(toCompact(st));
        navigator.clipboard?.writeText(url);
        UI.toast('🔗 Enlace copiado: cualquiera que lo abra verá este circuito');
      };
      const keyH = (e) => {
        if (!document.body.contains(root)) { document.removeEventListener('keydown', keyH); return; }
        if (e.key === 'Escape') setTool(null);
        if ((e.ctrlKey || e.metaKey) && e.key === 'z' && document.activeElement.tagName !== 'TEXTAREA') { e.preventDefault(); doUndo(); }
      };
      document.addEventListener('keydown', keyH);
      $$('[data-tab]', root).forEach((b) => (b.onclick = () => { tab = b.dataset.tab; renderTab(); }));
      if (reto) {
        $('#hintBtn').onclick = () => ($('#hintTxt').innerHTML = '💡 ' + esc(reto.hint));
        $('#solBtn').onclick = () => { $('#hintTxt').innerHTML = `Solución: <code>${esc(reto.sol)}</code> (cargada en el circuito)`; loadQASM(`qreg q[${reto.n}]; ${reto.sol}`); };
      }

      // ---------- Dibujo del circuito ----------
      function cellHTML(cell, colHasCtrl) {
        if (!cell) return '';
        const g = cell.g, m = meta(g);
        if (g === 'ctrl') return `<div class="gate ctrl" draggable="true" title="Control"></div>`;
        if (g === 'x' && colHasCtrl) return `<div class="gate target" draggable="true" title="Objetivo (NOT controlado)"></div>`;
        if (g === 'swap') return `<div class="gate swapg" draggable="true" title="SWAP">✕</div>`;
        if (g === 'measure') return `<div class="gate meas" draggable="true" title="Medición"><svg width="26" height="20" viewBox="0 0 26 20"><path d="M3 17A10 10 0 0 1 23 17" stroke="#fff" fill="none" stroke-width="2"/><path d="M13 17L20 5" stroke="#fff" stroke-width="2"/></svg></div>`;
        const param = cell.p && cell.p.length === 1 ? `<small>${esc(Q.fmtP(cell.p[0]).replace('pi', 'π').replace('*', ''))}</small>` : '';
        return `<div class="gate ${m.cat}" draggable="true" title="${esc(m.name)}${cell.p ? ' (' + cell.p.map(Q.fmtP).join(', ') + ')' : ''}" style="${param ? 'padding-bottom:8px' : ''}">${esc(m.label)}${param}</div>`;
      }

      function renderCircuit(sv) {
        const n = st.n, CELL = 56;
        let html = `<div><div class="col-head"></div>${Array.from({ length: n }, (_, q) => `<div class="qlabel">q${q} <span style="opacity:.6;margin-left:4px">|0⟩</span></div>`).join('')}</div>`;
        const warns = [];
        st.cols.forEach((col, ci) => {
          const ctrls = [], others = [], swaps = [];
          col.forEach((cell, q) => { if (!cell) return; if (cell.g === 'ctrl') ctrls.push(q); else if (cell.g === 'swap') swaps.push(q); else if (cell.g !== 'measure') others.push(q); });
          if (ctrls.length && !others.length && swaps.length !== 2) warns.push(`Columna ${ci + 1}: hay controles sin compuerta objetivo.`);
          if (swaps.length && swaps.length !== 2) warns.push(`Columna ${ci + 1}: SWAP necesita exactamente dos ✕.`);
          const involved = ctrls.length ? [...ctrls, ...others, ...(swaps.length === 2 ? swaps : [])] : (swaps.length === 2 ? swaps : []);
          let line = '';
          if (involved.length > 1) {
            const lo = Math.min(...involved), hi = Math.max(...involved);
            line = `<div class="vline" style="left:${CELL / 2 - 1}px;top:${16 + lo * CELL + CELL / 2}px;height:${(hi - lo) * CELL}px"></div>`;
          }
          html += `<div style="position:relative"><div class="col-head">${col.some(Boolean) ? ci + 1 : ''}</div>${line}${col.map((cell, q) => `<div class="cell" data-c="${ci}" data-q="${q}">${cellHTML(cell, ctrls.length > 0)}</div>`).join('')}</div>`;
        });
        // probabilidades por qubit al final del cable
        html += `<div><div class="col-head"></div>${Array.from({ length: n }, (_, q) => {
          const p1 = sv.probOne(q);
          return `<div class="qlabel" style="justify-content:flex-start;padding-left:10px;gap:6px" title="Probabilidad de medir 1 en q${q}">
            <span style="display:inline-block;width:42px;height:8px;border-radius:4px;background:var(--panel-2);overflow:hidden"><i style="display:block;height:100%;width:${p1 * 100}%;background:var(--grad)"></i></span>${(p1 * 100).toFixed(0)}%</div>`;
        }).join('')}</div>`;
        $('#circuit').innerHTML = html;
        $('#warn').innerHTML = warns.map((w) => '⚠ ' + esc(w)).join('<br>');

        $$('#circuit .cell').forEach((el) => {
          const ci = +el.dataset.c, q = +el.dataset.q;
          el.onclick = (e) => {
            const cell = st.cols[ci][q];
            if (e.shiftKey && cell) return place(ci, q, 'eraser');
            if (tool) return place(ci, q, tool);
            if (cell && Q.GATES[cell.g] && Q.GATES[cell.g].np === 1) editParam(ci, q);
          };
          el.ondblclick = () => { const cell = st.cols[ci][q]; if (cell && Q.GATES[cell.g] && Q.GATES[cell.g].np === 1) editParam(ci, q); };
          el.oncontextmenu = (e) => { e.preventDefault(); if (st.cols[ci][q]) place(ci, q, 'eraser'); };
          el.ondragover = (e) => { e.preventDefault(); el.classList.add('drop'); };
          el.ondragleave = () => el.classList.remove('drop');
          el.ondrop = (e) => {
            e.preventDefault(); el.classList.remove('drop');
            let data; try { data = JSON.parse(e.dataTransfer.getData('text/plain')); } catch { return; }
            if (data.tool) place(ci, q, data.tool);
            else if (data.move) {
              const [fc, fq] = data.move;
              if (fc === ci && fq === q) return;
              push();
              const cell = st.cols[fc][fq];
              st.cols[fc][fq] = null; st.cols[ci][q] = cell;
              ensureCols(); render();
            }
          };
          const g = el.querySelector('.gate');
          if (g) g.ondragstart = (e) => { e.stopPropagation(); e.dataTransfer.setData('text/plain', JSON.stringify({ move: [ci, q] })); };
        });
      }
      function editParam(ci, q) {
        const cell = st.cols[ci][q];
        const v = askParam(cell.g, cell.p[0]);
        if (v === null) return;
        push(); cell.p = [v]; render();
      }

      // ---------- Resultados ----------
      let lastSV = null, lastOps = [];
      function renderTab() {
        $$('[data-tab]', root).forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
        const body = $('#tabBody'), sv = lastSV, n = st.n;
        if (tab === 'estado') {
          const amps = sv.amplitudes();
          const rows = amps.map((a, i) => ({ a, i, p: Q.C.abs2(a) })).filter((r) => r.p > 1e-9);
          body.innerHTML = `<div class="ket-out">|ψ⟩ = ${esc(sv.ket(3))}</div>
            <p class="small muted">Orden de bits estilo Qiskit: |q${n - 1}…q0⟩ (q0 a la derecha). Se muestra el estado <b>antes</b> de las mediciones.</p>
            <div class="table-wrap"><table class="amp-table"><tr><th>Estado</th><th>Amplitud</th><th>Prob.</th><th>Fase</th></tr>
            ${rows.map((r) => {
              const deg = Math.round((Math.atan2(r.a[1], r.a[0]) * 180) / Math.PI);
              return `<tr><td>|${Q.bits(r.i, n)}⟩</td><td>${esc(Q.C.fmt(r.a, 3))}</td><td>${(r.p * 100).toFixed(1)}%</td><td><span class="phase-dot" style="background:${UI.phaseColor(r.a[0], r.a[1])}"></span> ${deg}°</td></tr>`;
            }).join('')}</table></div>
            <p class="small muted">${amps.length - rows.length} estados con amplitud 0 ocultos. El color de la fase sigue la rueda de colores (0° rojo, 90° verde-amarillo, 180° cian, 270° violeta).</p>`;
          blochs = [];
        } else if (tab === 'bloch') {
          if (blochs.length !== n || !body.querySelector('canvas')) {
            body.innerHTML = `<div class="bloch-grid">${Array.from({ length: n }, (_, q) => `<figure><canvas width="150" height="150" data-b="${q}"></canvas><figcaption id="bcap${q}">q${q}</figcaption></figure>`).join('')}</div>
              <p class="small muted">Cada esfera muestra el estado <i>reducido</i> de un qubit. Si la flecha se acorta (o desaparece al centro), el qubit está entrelazado con otros: su estado no puede describirse por sí solo.</p>`;
            blochs = $$('canvas[data-b]', body).map((cv) => UI.bloch(cv, { small: true }));
          }
          blochs.forEach((b, q) => {
            const v = sv.bloch(q); b.set(v);
            $('#bcap' + q).textContent = `q${q} · |r|=${v.purity.toFixed(2)}`;
          });
        } else if (tab === 'pasos') {
          body.innerHTML = stepsHTML(n);
          blochs = [];
        } else if (tab === 'matriz') {
          body.innerHTML = matrixHTML(n);
          blochs = [];
        } else {
          const circ = { n, nc: n, ops: lastOps };
          const src = codeLang === 'qiskit' ? Q.toQiskit(circ) : Q.toQASM(circ);
          body.innerHTML = `<div class="row" style="margin-bottom:6px"><button class="btn btn-sm ${codeLang === 'qiskit' ? 'btn-primary' : ''}" data-lang="qiskit">Qiskit (Python)</button><button class="btn btn-sm ${codeLang === 'qasm' ? 'btn-primary' : ''}" data-lang="qasm">OpenQASM 2.0</button></div>
            ${UI.code(src, codeLang === 'qiskit' ? 'python' : 'qasm')}
            <a class="btn btn-sm" href="#/lab/qasm?code=${encodeURIComponent(btoa(unescape(encodeURIComponent(Q.toQASM(circ)))))}">⌨ Abrir en el editor OpenQASM</a>`;
          $$('[data-lang]', body).forEach((b) => (b.onclick = () => { codeLang = b.dataset.lang; renderTab(); }));
          blochs = [];
        }
      }

      // ---------- Paso a paso: estado tras cada columna ----------
      function describeCol(col, n) {
        const ctr = [], sw = [], parts = [];
        col.forEach((cell, q) => { if (cell && cell.g === 'ctrl') ctr.push(q); if (cell && cell.g === 'swap') sw.push(q); });
        const cs = ctr.map((q) => 'q' + q).join(',');
        col.forEach((cell, q) => {
          if (!cell || cell.g === 'ctrl' || cell.g === 'swap') return;
          if (cell.g === 'measure') { parts.push(`Medir q${q}`); return; }
          const m = meta(cell.g);
          const lab = m.label + (cell.p && cell.p.length ? `(${Q.fmtP(cell.p[0]).replace(/pi/g, 'π')})` : '');
          parts.push(ctr.length ? `${'C'.repeat(ctr.length)}-${lab} ${cs}→q${q}` : `${lab} en q${q}`);
        });
        if (sw.length === 2) parts.push(`${ctr.length ? 'C-' : ''}SWAP q${sw[0]}↔q${sw[1]}${ctr.length ? ' (control ' + cs + ')' : ''}`);
        if (sw.length === 1) parts.push('✕ incompleto (falta el segundo SWAP)');
        if (!parts.length && ctr.length) parts.push('● sin compuerta: no hace nada');
        return parts.join(' · ');
      }
      function entangledNote(sv, n) {
        if (n < 2) return '';
        const mixed = [];
        for (let q = 0; q < n; q++) if (sv.bloch(q).purity < 0.99) mixed.push('q' + q);
        return mixed.length ? `<span class="tag lv3">🔗 entrelazados: ${mixed.join(', ')}</span>` : '';
      }
      function stepsHTML(n) {
        const used = [];
        st.cols.forEach((c, i) => { if (c.some(Boolean)) used.push(i); });
        const zero = Q.statevector({ n, ops: [] });
        let html = `<p class="small muted" style="margin-top:0">Así "conversan" las compuertas: cada fila es el estado completo <b>después</b> de esa columna. Observa cuándo aparece la superposición y cuándo se entrelazan los qubits.</p>
          <ol class="steps"><li><div class="step-h"><b>Inicio</b><span class="small muted">todos los qubits en |0⟩</span></div><div class="ket-out">|ψ₀⟩ = ${esc(zero.ket(3))}</div></li>`;
        used.forEach((ci, k) => {
          const sv = Q.statevector({ n, ops: Q.columnsToOps(st.cols.slice(0, ci + 1), n) });
          const hasM = st.cols[ci].some((c) => c && c.g === 'measure');
          html += `<li><div class="step-h"><b>Columna ${ci + 1}</b><span class="small">${esc(describeCol(st.cols[ci], n))}</span>${entangledNote(sv, n)}</div>
            <div class="ket-out">|ψ${k + 1}⟩ = ${esc(sv.ket(3))}</div>${hasM ? '<p class="small muted" style="margin:4px 0 0">La medición colapsaría el estado; aquí se muestra el estado justo antes de medir.</p>' : ''}</li>`;
        });
        if (!used.length) html += '<li><p class="muted">Coloca compuertas en el circuito para ver la evolución paso a paso.</p></li>';
        return html + '</ol>';
      }

      // ---------- Matriz unitaria del circuito ----------
      function matrixHTML(n) {
        if (n > 3) return `<p class="muted">Con ${n} qubits la matriz tiene ${2 ** n}×${2 ** n} = ${4 ** n} entradas: demasiado para leerla. Reduce a 3 qubits o menos para verla.</p>
          <div class="callout tip"><b>Dato</b>Por eso los simuladores no guardan la matriz completa: aplican cada compuerta directamente al vector de estado (2ⁿ números en vez de 4ⁿ).</div>`;
        const N = 2 ** n, gates = lastOps.filter((o) => o.g !== 'measure');
        const cols = [];
        for (let j = 0; j < N; j++) {
          const prep = [];
          for (let q = 0; q < n; q++) if ((j >> q) & 1) prep.push({ g: 'x', t: [q], c: [], p: [] });
          cols.push(Q.statevector({ n, ops: prep.concat(gates) }).amplitudes());
        }
        const lab = (i) => '|' + Q.bits(i, n) + '⟩';
        const cell = (a) => {
          const p = Q.C.abs2(a);
          if (p < 1e-9) return '<td class="mz">0</td>';
          return `<td style="background:${UI.phaseColor(a[0], a[1]).replace('hsl(', 'hsla(').replace(')', `, ${(0.12 + p * 0.38).toFixed(2)})`)}" title="|a|²=${p.toFixed(3)}">${esc(Q.C.fmt(a, 3))}</td>`;
        };
        const hasM = lastOps.some((o) => o.g === 'measure');
        const isPerm = cols.every((c) => c.filter((a) => Q.C.abs2(a) > 1e-9).length === 1);
        return `<p class="small muted" style="margin-top:0">La columna <b>j</b> es U|j⟩: lo que sale si entra el estado básico |j⟩. Todo el circuito equivale a esta única matriz ${N}×${N} (orden Qiskit, q0 a la derecha).</p>
          <div class="table-wrap"><table class="amp-table umat"><tr><th></th>${cols.map((_, j) => `<th>${lab(j)}</th>`).join('')}</tr>
          ${cols.map((_, i) => `<tr><th>${lab(i)}</th>${cols.map((c) => cell(c[i])).join('')}</tr>`).join('')}</table></div>
          ${isPerm ? '<p class="small"><span class="tag lv1">♻ Permutación (con fases)</span> Cada entrada básica va a una sola salida: el circuito es "clásico" salvo fases (como X, CNOT, Toffoli, SWAP).</p>' : ''}
          ${hasM ? '<p class="small muted">Las mediciones no son unitarias: se ignoran en esta matriz.</p>' : ''}
          <p class="small muted">Comprueba que U es unitaria: cada columna tiene norma 1 y las columnas son ortogonales (U†U = I).</p>`;
      }

      function render() {
        $('#qNum').textContent = st.n;
        let sv;
        try {
          lastOps = Q.columnsToOps(st.cols, st.n);
          sv = Q.statevector({ n: st.n, ops: lastOps });
        } catch (e) { $('#warn').textContent = '⚠ ' + e.message; return; }
        lastSV = sv;
        renderCircuit(sv);
        const probs = sv.probabilities();
        UI.bars($('#probs'), [...probs].map((p, i) => ({ label: (st.n <= 3 ? '|' : '') + Q.bits(i, st.n) + (st.n <= 3 ? '⟩' : ''), value: p })), { max: 1 });
        renderTab();
        UI.setHashQuiet('#/lab/compositor?' + (reto ? 'reto=' + reto.id : 'c=' + UI.encodeCircuit(toCompact(st))));
        if (reto) {
          const f = Q.fidelity(sv.amplitudes(), reto.target);
          const ok = f > 0.999;
          $('#retoStatus').innerHTML = ok ? '<span class="success" style="padding:4px 10px">✅ ¡Reto superado!</span>' : `<span class="muted">Similitud con el objetivo (fidelidad): <b>${(f * 100).toFixed(1)}%</b></span>`;
          if (ok) QC.award('retos', reto.id, `Reto "${reto.title}" superado`);
        }
      }

      $('#shotsBtn').onclick = () => {
        const ops = lastOps;
        const measured = [...new Set(ops.filter((o) => o.g === 'measure').flatMap((o) => o.t))].sort((a, b) => b - a);
        const res = Q.run({ n: st.n, nc: st.n, ops }, 1024);
        let counts = res.counts;
        if (measured.length) {
          const proj = {};
          for (const [k, v] of Object.entries(counts)) {
            const kk = measured.map((q) => k[st.n - 1 - q]).join('');
            proj[kk] = (proj[kk] || 0) + v;
          }
          counts = proj;
        }
        const keys = Object.keys(counts).sort();
        $('#shotsOut').innerHTML = `<h4 style="margin:18px 0 0">🎯 Resultado de 1024 shots ${measured.length ? `(qubits medidos: ${measured.map((q) => 'q' + q).join(' ')})` : '(todos los qubits)'}</h4><div id="shotBars"></div>
          <p class="small muted">Cada ejecución da resultados ligeramente distintos: es el azar cuántico. Pulsa otra vez para comprobarlo.</p>`;
        UI.bars($('#shotBars'), keys.map((k) => ({ label: k, value: counts[k] / 1024, text: counts[k] })), { color: 'linear-gradient(180deg,#f472b6,#8b5cf6)' });
      };

      const themeH = () => { if (!document.body.contains(root)) return removeEventListener('themechange', themeH); blochs.forEach((b) => b.draw()); };
      addEventListener('themechange', themeH);
      setTool('h');
      tab = 'estado';
      render();
    },
  };
})();
