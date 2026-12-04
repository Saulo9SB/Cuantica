/* Laboratorio: Juego CHSH — el entrelazamiento vence a cualquier estrategia clásica */
(function () {
  const { $ } = UI;
  const rb = () => (Math.random() < 0.5 ? 0 : 1);
  const ANG_A = [0, Math.PI / 4], ANG_B = [Math.PI / 8, -Math.PI / 8];

  function quantumRound(x, y) {
    const s = new Q.Simulator(2).gate('h', 0).gate('x', 1, [], [0]); // |Φ+⟩
    s.gate('ry', 0, [-2 * ANG_A[x]]); // medir en la base girada θ
    s.gate('ry', 1, [-2 * ANG_B[y]]);
    return [s.measure(0), s.measure(1)];
  }
  const STRATS = {
    q: { short: 'Cuántica', name: '⚛️ Cuántica (par de Bell)', play: quantumRound },
    c0: { short: 'Siempre 0', name: '🎲 Clásica óptima (siempre 0)', play: () => [0, 0] },
    cr: { short: 'Aleatoria', name: '🎰 Clásica aleatoria', play: () => [rb(), rb()] },
    cx: { short: 'a = x', name: '🧠 Clásica: a = x, b = 0', play: (x) => [x, 0] },
  };

  QC.labs.chsh = {
    title: 'Juego CHSH (desigualdad de Bell)', icon: '🎲',
    desc: 'Alice y Bob no pueden comunicarse. Con estrategias clásicas ganan como máximo el 75 %. Con entrelazamiento, ~85 %. ¡Compruébalo!',
    render(root) {
      const stats = {}; Object.keys(STRATS).forEach((k) => (stats[k] = { w: 0, n: 0, cell: [[[0, 0], [0, 0]], [[0, 0], [0, 0]]] }));
      root.innerHTML = `<div class="grid g2" style="align-items:start">
        <div class="card"><h3 style="margin-top:0">Reglas</h3>
          <ol><li>Un árbitro envía un bit aleatorio <b>x</b> a Alice y otro <b>y</b> a Bob.</li><li>Sin comunicarse, cada uno responde un bit: <b>a</b> y <b>b</b>.</li><li>Ganan si <b>a ⊕ b = x · y</b>: deben dar respuestas <i>distintas</i> solo cuando x = y = 1, e iguales en los demás casos.</li></ol>
          <p class="small muted">Antes de empezar pueden acordar una estrategia y, en la versión cuántica, compartir un par de qubits entrelazados.</p>
          <div class="row"><select id="st">${Object.entries(STRATS).map(([k, s]) => `<option value="${k}">${s.name}</option>`).join('')}</select></div>
          <div class="row" style="margin-top:10px"><button class="btn" id="one">▶ 1 ronda</button><button class="btn btn-primary" id="many">⏩ 1 000 rondas</button><button class="btn" id="all">Comparar todas</button><button class="btn btn-ghost" id="rst">↺</button></div>
          <div id="last" style="margin-top:12px"></div></div>
        <div class="card"><h3 style="margin-top:0">Porcentaje de victorias</h3><div id="bars"></div>
          <p class="small muted">Límite clásico: 75 % (desigualdad CHSH, S ≤ 2). Máximo cuántico: cos²(π/8) ≈ 85.4 % (cota de Tsirelson, S = 2√2).</p>
          <div id="cells"></div></div></div>
        <div class="callout key"><b>¿Cuál es la estrategia cuántica?</b>Alice mide su qubit en un ángulo 0° (si x = 0) o 45° (si x = 1); Bob en 22.5° (y = 0) o −22.5° (y = 1). Para un par |Φ⁺⟩, la probabilidad de obtener el mismo resultado es cos²(θ<sub>A</sub> − θ<sub>B</sub>). En los tres casos "iguales" la diferencia es 22.5° → ganan el 85.4 %; en el caso x = y = 1 la diferencia es 67.5° → resultados distintos el 85.4 %. Ninguna información viaja entre ellos: la correlación ya estaba en el entrelazamiento.</div>
        <div class="callout info"><b>Por qué importa</b>Esta es la prueba experimental de que la naturaleza no funciona con "instrucciones ocultas" locales (Nobel 2022). Además es la base de la criptografía E91 y de la certificación de aleatoriedad independiente del dispositivo.</div>`;

      function play(k, N) {
        let last;
        for (let i = 0; i < N; i++) {
          const x = rb(), y = rb(), [a, b] = STRATS[k].play(x, y), win = (a ^ b) === (x & y);
          const s = stats[k]; s.n++; if (win) s.w++; s.cell[x][y][0] += win ? 1 : 0; s.cell[x][y][1]++;
          last = { x, y, a, b, win };
        }
        return last;
      }
      function draw() {
        const ks = Object.keys(STRATS).filter((k) => stats[k].n);
        UI.bars($('#bars', root), [...ks.map((k) => ({ label: STRATS[k].short, value: stats[k].w / stats[k].n })), { label: 'Límite clásico', value: 0.75 }, { label: 'Tsirelson', value: Math.cos(Math.PI / 8) ** 2 }], { max: 1 });
        const k = $('#st', root).value, c = stats[k].cell;
        $('#cells', root).innerHTML = stats[k].n ? `<table class="amp-table"><tr><th>${STRATS[k].name}</th><th>y = 0</th><th>y = 1</th></tr>${[0, 1].map((x) => `<tr><th>x = ${x}</th>${[0, 1].map((y) => `<td>${c[x][y][1] ? ((c[x][y][0] / c[x][y][1]) * 100).toFixed(1) + '%' : '—'}</td>`).join('')}</tr>`).join('')}</table>` : '';
      }
      $('#one', root).onclick = () => {
        const k = $('#st', root).value, r = play(k, 1);
        $('#last', root).innerHTML = `<div class="${r.win ? 'success' : 'error'}" style="font-family:inherit">x = ${r.x}, y = ${r.y} → Alice responde a = ${r.a}, Bob b = ${r.b}. a ⊕ b = ${r.a ^ r.b}, x · y = ${r.x & r.y} → <b>${r.win ? '¡Ganan!' : 'Pierden'}</b></div>`;
        draw();
      };
      $('#many', root).onclick = () => { const k = $('#st', root).value; play(k, 1000); $('#last', root).innerHTML = `<p class="small">${STRATS[k].name}: ${stats[k].w} victorias en ${stats[k].n} rondas.</p>`; draw(); };
      $('#all', root).onclick = () => { Object.keys(STRATS).forEach((k) => play(k, 2000)); draw(); };
      $('#rst', root).onclick = () => { Object.keys(stats).forEach((k) => (stats[k] = { w: 0, n: 0, cell: [[[0, 0], [0, 0]], [[0, 0], [0, 0]]] })); $('#last', root).innerHTML = ''; draw(); };
      $('#st', root).onchange = draw;
      draw();
    },
  };
})();
