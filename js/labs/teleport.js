/* Laboratorio: Teleportación cuántica paso a paso */
(function () {
  const { $, $$, esc } = UI;
  QC.labs.teleport = {
    title: 'Teleportación paso a paso', icon: '📡',
    desc: 'Ejecuta el protocolo de teleportación etapa por etapa y comprueba que el estado de Alice aparece en el qubit de Bob.',
    render(root) {
      let k = 0, m0 = null, m1 = null, th = 1.2, ph = 0.8;
      const STEPS = [
        { t: 'Preparar el estado a enviar', d: 'Alice tiene en q0 un estado |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}sen(θ/2)|1⟩ que <b>no conoce</b> (elígelo con los sliders). q1 y q2 están en |0⟩.', op: (s) => { s.gate('ry', 0, [th]); s.gate('p', 0, [ph]); }, ops: () => [{ g: 'ry', t: [0], p: [th] }, { g: 'p', t: [0], p: [ph] }] },
        { t: 'Hadamard en q1', d: 'Comenzamos a crear el par entrelazado que compartirán Alice (q1) y Bob (q2).', op: (s) => s.gate('h', 1), ops: () => [{ g: 'h', t: [1] }] },
        { t: 'CNOT q1 → q2: par de Bell', d: 'Ahora q1 y q2 forman |Φ⁺⟩. Imagina que Bob se lleva q2 muy lejos. Fíjate: las esferas de q1 y q2 tienen la flecha en el centro (entrelazados).', op: (s) => s.gate('x', 2, [], [1]), ops: () => [{ g: 'x', t: [2], c: [1] }] },
        { t: 'CNOT q0 → q1', d: 'Alice entrelaza su estado desconocido con su mitad del par.', op: (s) => s.gate('x', 1, [], [0]), ops: () => [{ g: 'x', t: [1], c: [0] }] },
        { t: 'Hadamard en q0', d: 'Junto con el paso anterior, esto equivale a que Alice mida en la <b>base de Bell</b>. Mira el ket: cada combinación de q0q1 aparece con una versión "girada" de |ψ⟩ en q2.', op: (s) => s.gate('h', 0), ops: () => [{ g: 'h', t: [0] }] },
        { t: 'Alice mide q0 y q1', d: () => `Resultado: <b>m0 = ${m0}</b>, <b>m1 = ${m1}</b>. Alice envía estos 2 bits a Bob por un canal clásico (teléfono, internet). Sin ellos, Bob solo tiene ruido.`, op: (s) => { s.collapse(0, m0); s.collapse(1, m1); }, ops: () => [{ g: 'measure', t: [0, 1], cb: [0, 1] }] },
        { t: 'Bob corrige con X si m1 = 1', d: () => (m1 ? 'm1 = 1 → Bob aplica X a q2.' : 'm1 = 0 → Bob no hace nada en este paso.'), op: (s) => { if (m1) s.gate('x', 2); }, ops: () => (m1 ? [{ g: 'x', t: [2] }] : []) },
        { t: 'Bob corrige con Z si m0 = 1', d: () => (m0 ? 'm0 = 1 → Bob aplica Z a q2.' : 'm0 = 0 → Bob no hace nada.') + ' <b>¡q2 está ahora exactamente en |ψ⟩!</b> Compara la esfera de q2 con la del estado original.', op: (s) => { if (m0) s.gate('z', 2); }, ops: () => (m0 ? [{ g: 'z', t: [2] }] : []) },
      ];
      root.innerHTML = `<div class="lab-layout">
        <div>
          <div class="card"><div class="row"><label>θ = <b id="thv"></b></label><input type="range" id="th" min="0" max="3.1416" step="0.01" value="${th}" style="width:160px">
            <label>φ = <b id="phv"></b></label><input type="range" id="ph" min="0" max="6.2832" step="0.01" value="${ph}" style="width:160px"></div>
            <div class="row" style="margin-top:12px"><button class="btn" id="prev">← Anterior</button><button class="btn btn-primary" id="next">Siguiente paso →</button><button class="btn" id="redo">🎲 Repetir con nuevas mediciones</button><span class="spacer"></span><span class="tag" id="stepTag"></span></div></div>
          <div class="card" style="margin-top:14px"><h3 id="stTitle" style="margin-top:0"></h3><p id="stDesc"></p>
            <div class="circuit-wrap" id="circ" style="color:var(--text)"></div>
            <div class="ket-out" id="ket"></div><p class="small muted">Orden |q2 q1 q0⟩ · q0, q1 = Alice · q2 = Bob</p></div>
        </div>
        <div class="card"><h3 style="margin-top:0">Esferas de Bloch</h3>
          <div class="bloch-grid" style="justify-content:center">
            <figure><canvas width="150" height="150" id="b0"></canvas><figcaption>Original |ψ⟩</figcaption></figure>
            <figure><canvas width="150" height="150" id="b1"></canvas><figcaption>q0 (Alice)</figcaption></figure>
            <figure><canvas width="150" height="150" id="b2"></canvas><figcaption>q1 (Alice)</figcaption></figure>
            <figure><canvas width="150" height="150" id="b3"></canvas><figcaption>q2 (Bob)</figcaption></figure></div>
          <div id="fid" style="margin-top:10px"></div>
          <div class="callout warn"><b>Recuerda</b>No viaja materia ni información más rápido que la luz: Bob necesita los 2 bits clásicos. Y el estado de Alice se destruye al medir (no-clonación).</div></div></div>`;
      const B = [0, 1, 2, 3].map((i) => UI.bloch($('#b' + i, root), { small: true }));
      function roll() {
        // probabilidades reales de m0, m1 tras el paso 4 (siempre 1/4 cada combinación)
        m0 = Math.random() < 0.5 ? 1 : 0; m1 = Math.random() < 0.5 ? 1 : 0;
      }
      function draw() {
        $('#thv', root).textContent = (th / Math.PI).toFixed(2) + 'π';
        $('#phv', root).textContent = (ph / Math.PI).toFixed(2) + 'π';
        const s = new Q.Simulator(3);
        let ops = [];
        for (let i = 0; i <= k; i++) { STEPS[i].op(s); ops = ops.concat(STEPS[i].ops()); }
        const st = STEPS[k];
        $('#stTitle', root).textContent = `Paso ${k + 1}: ${st.t}`;
        $('#stDesc', root).innerHTML = typeof st.d === 'function' ? st.d() : st.d;
        $('#stepTag', root).textContent = `${k + 1} / ${STEPS.length}`;
        $('#circ', root).innerHTML = UI.circuitSVG(3, ops, { labels: ['q0 A', 'q1 A', 'q2 B'] });
        $('#ket', root).textContent = '|ψ⟩ = ' + s.ket(3);
        const orig = { x: Math.sin(th) * Math.cos(ph), y: Math.sin(th) * Math.sin(ph), z: Math.cos(th) };
        B[0].set(orig); B[1].set(s.bloch(0)); B[2].set(s.bloch(1)); B[3].set(s.bloch(2));
        const bb = s.bloch(2), f = (1 + orig.x * bb.x + orig.y * bb.y + orig.z * bb.z) / 2;
        $('#fid', root).innerHTML = `<div class="${f > 0.999 ? 'success' : 'small muted'}">Fidelidad entre q2 (Bob) y el estado original: <b>${(f * 100).toFixed(1)}%</b>${f > 0.999 ? ' — ¡teleportación completada! 🎉' : ''}</div>`;
        $('#prev', root).disabled = k === 0; $('#next', root).disabled = k === STEPS.length - 1;
      }
      $('#th', root).oninput = (e) => { th = +e.target.value; draw(); };
      $('#ph', root).oninput = (e) => { ph = +e.target.value; draw(); };
      $('#next', root).onclick = () => { if (k < STEPS.length - 1) { k++; draw(); } };
      $('#prev', root).onclick = () => { if (k > 0) { k--; draw(); } };
      $('#redo', root).onclick = () => { roll(); k = Math.min(k, STEPS.length - 1); draw(); UI.toast(`Nuevas mediciones: m0 = ${m0}, m1 = ${m1}`); };
      roll(); draw();
    },
  };
})();
