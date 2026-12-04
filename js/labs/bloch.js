/* Laboratorio: Esfera de Bloch interactiva con rotaciones animadas */
(function () {
  const { esc, $, $$ } = UI;
  const S = Math.SQRT1_2;
  // Cada compuerta = rotación de ángulo `a` alrededor del eje `ax` (salvo fase global)
  const ROT = {
    x: { ax: [1, 0, 0], a: Math.PI }, y: { ax: [0, 1, 0], a: Math.PI }, z: { ax: [0, 0, 1], a: Math.PI },
    h: { ax: [S, 0, S], a: Math.PI }, s: { ax: [0, 0, 1], a: Math.PI / 2 }, sdg: { ax: [0, 0, 1], a: -Math.PI / 2 },
    t: { ax: [0, 0, 1], a: Math.PI / 4 }, tdg: { ax: [0, 0, 1], a: -Math.PI / 4 }, sx: { ax: [1, 0, 0], a: Math.PI / 2 },
  };
  function rotate(v, ax, a) { // Rodrigues
    const [kx, ky, kz] = ax, c = Math.cos(a), s = Math.sin(a);
    const dot = kx * v.x + ky * v.y + kz * v.z;
    const cx = ky * v.z - kz * v.y, cy = kz * v.x - kx * v.z, cz = kx * v.y - ky * v.x;
    return { x: v.x * c + cx * s + kx * dot * (1 - c), y: v.y * c + cy * s + ky * dot * (1 - c), z: v.z * c + cz * s + kz * dot * (1 - c) };
  }

  QC.labs.bloch = {
    title: 'Esfera de Bloch', icon: '🌐',
    desc: 'Aplica compuertas a un qubit y mira cómo gira el vector de estado en 3D. Entiende cada compuerta como una rotación.',
    render(root) {
      let v = { x: 0, y: 0, z: 1 }, busy = false;
      const hist = [];
      root.innerHTML = `<div class="lab-layout">
        <div class="card" style="text-align:center"><canvas id="bc" width="460" height="460"></canvas><p class="small muted">Arrastra para girar la vista · La estela muestra el camino recorrido</p></div>
        <div>
          <div class="card"><h3 style="margin-top:0">Compuertas</h3>
            <div class="palette">${['x', 'y', 'z', 'h', 's', 'sdg', 't', 'tdg', 'sx'].map((g) => `<div class="gate ${Q.GATES[g].cat}" data-g="${g}" title="${esc(Q.GATES[g].name)}: ${esc(Q.GATES[g].desc)}">${Q.GATES[g].label}</div>`).join('')}</div>
            <h4>Rotación libre</h4>
            <div class="row"><select id="rax" aria-label="Eje de rotación"><option value="x">RX</option><option value="y">RY</option><option value="z">RZ</option></select>
            <input type="text" id="rang" aria-label="Ángulo de rotación (por ejemplo pi/4)" value="pi/4" style="width:90px"><button class="btn btn-sm" id="rgo">Aplicar</button></div>
            <div class="row" style="margin-top:12px"><button class="btn btn-sm" id="reset">↺ Volver a |0⟩</button><button class="btn btn-sm" id="clrTrail">Borrar estela</button><button class="btn btn-sm" id="meas">📏 Medir</button></div>
          </div>
          <div class="card" style="margin-top:14px"><h3 style="margin-top:0">Estado actual</h3>
            <div class="ket-out" id="ket"></div>
            <table class="amp-table" style="margin-top:10px"><tr><td>θ</td><td id="th"></td><td>φ</td><td id="ph"></td></tr><tr><td>x</td><td id="vx"></td><td>y</td><td id="vy"></td></tr><tr><td>z</td><td id="vz"></td><td>P(0) / P(1)</td><td id="pp"></td></tr></table>
            <div class="small muted" id="hist" style="margin-top:8px"></div>
          </div>
          <div class="callout tip"><b>Experimentos sugeridos</b><ul style="margin:4px 0;padding-left:18px">
            <li>H, H → vuelves a |0⟩.</li><li>H, Z, H → equivale a X.</li><li>H, S → llegas a |+i⟩. ¿Cuántas S para dar la vuelta completa?</li><li>T aplicada 8 veces sobre |+⟩ da una vuelta entera.</li><li>√X dos veces = X.</li></ul></div>
        </div></div>`;
      const b = UI.bloch($('#bc', root), { labels: true });
      function update() {
        const th = Math.acos(Math.max(-1, Math.min(1, v.z))), ph = Math.atan2(v.y, v.x);
        const amps = [[Math.cos(th / 2), 0], [Math.cos(ph) * Math.sin(th / 2), Math.sin(ph) * Math.sin(th / 2)]];
        $('#ket', root).textContent = '|ψ⟩ = ' + Q.ketString(amps, 1, 3);
        $('#th', root).textContent = (th / Math.PI).toFixed(3) + 'π';
        $('#ph', root).textContent = (((ph + 2 * Math.PI) % (2 * Math.PI)) / Math.PI).toFixed(3) + 'π';
        $('#vx', root).textContent = v.x.toFixed(3); $('#vy', root).textContent = v.y.toFixed(3); $('#vz', root).textContent = v.z.toFixed(3);
        $('#pp', root).textContent = `${(((1 + v.z) / 2) * 100).toFixed(1)}% / ${(((1 - v.z) / 2) * 100).toFixed(1)}%`;
        $('#hist', root).textContent = hist.length ? 'Secuencia: ' + hist.join(' → ') : 'Aún no has aplicado compuertas.';
      }
      function animate(ax, a, label) {
        if (busy) return;
        busy = true; hist.push(label);
        const start = v, N = 40;
        let k = 0;
        (function step() {
          k++;
          v = rotate(start, ax, (a * k) / N);
          b.set(v, true);
          if (k < N) requestAnimationFrame(step);
          else { busy = false; update(); }
        })();
      }
      $$('[data-g]', root).forEach((el) => (el.onclick = () => { const r = ROT[el.dataset.g]; animate(r.ax, r.a, Q.GATES[el.dataset.g].label); }));
      $('#rgo', root).onclick = () => {
        let a; try { a = Q.evalExpr($('#rang', root).value); } catch (e) { return UI.toast('❌ ' + e.message); }
        const axis = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[$('#rax', root).value];
        animate(axis, a, `R${$('#rax', root).value.toUpperCase()}(${Q.fmtP(a).replace('pi', 'π')})`);
      };
      $('#reset', root).onclick = () => { v = { x: 0, y: 0, z: 1 }; hist.length = 0; b.clearTrail(); b.set(v); update(); };
      $('#clrTrail', root).onclick = () => b.clearTrail();
      $('#meas', root).onclick = () => {
        const one = Math.random() < (1 - v.z) / 2;
        v = { x: 0, y: 0, z: one ? -1 : 1 };
        hist.push(`📏=${one ? 1 : 0}`);
        b.clearTrail(); b.set(v); update();
        UI.toast(`Resultado de la medición: <b>${one ? 1 : 0}</b>. El estado colapsó a |${one ? 1 : 0}⟩.`);
      };
      addEventListener('themechange', () => b.draw());
      update();
    },
  };
})();
