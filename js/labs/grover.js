/* Laboratorio: Algoritmo de Grover paso a paso */
(function () {
  const { $, $$ } = UI;
  QC.labs.grover = {
    title: 'Algoritmo de Grover', icon: '🔎',
    desc: 'Visualiza la amplificación de amplitud: el oráculo invierte el signo de la respuesta y la difusión la amplifica, iteración a iteración.',
    render(root) {
      let n = 3, target = 5, amps = [], it = 0, phase = 'init';
      const hist = [];
      root.innerHTML = `<div class="lab-layout">
        <div>
          <div class="card">
            <div class="row"><label>Qubits <select id="gn">${[2, 3, 4, 5, 6].map((k) => `<option ${k === n ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
            <label>Elemento buscado <select id="gt"></select></label><span class="spacer"></span>
            <span class="tag" id="nInfo"></span></div>
            <div class="row" style="margin-top:12px">
              <button class="btn" id="bOr">1️⃣ Oráculo</button><button class="btn" id="bDi">2️⃣ Difusión</button>
              <button class="btn btn-primary" id="bIt">⟳ Iteración completa</button><button class="btn" id="bRe">↺ Reiniciar</button></div>
          </div>
          <div class="card" style="margin-top:14px"><div class="row"><h3 style="margin:0">Amplitudes</h3><span class="spacer"></span><span class="small muted">— línea discontinua = media</span></div>
            <svg id="gsvg" viewBox="0 0 800 300" style="width:100%;height:auto"></svg>
            <div id="gmsg" class="callout info" style="margin-bottom:0"></div></div>
        </div>
        <div>
          <div class="card"><h3 style="margin-top:0">📈 Probabilidad de éxito</h3>
            <div style="font-size:2.4rem;font-weight:800" class="grad-text" id="pOk"></div>
            <div class="small muted" id="itInfo"></div>
            <svg id="curve" viewBox="0 0 320 140" style="width:100%;margin-top:10px"></svg>
            <p class="small muted">La curva muestra P(éxito) = sen²((2k+1)·θ) para k iteraciones. ¡Si te pasas del óptimo, baja!</p></div>
          <div class="callout key"><b>Cómo funciona</b><ol style="margin:4px 0;padding-left:18px"><li><b>Oráculo</b>: multiplica por −1 la amplitud del elemento buscado.</li><li><b>Difusión</b>: refleja cada amplitud respecto a la media (a → 2·media − a). Como la buscada es negativa, queda muy por encima.</li><li>Repetir ≈ (π/4)·√N veces.</li></ol></div>
        </div></div>`;
      const N = () => 1 << n;
      const opt = () => Math.floor((Math.PI / 4) * Math.sqrt(N()));
      function fillTargets() {
        $('#gt', root).innerHTML = Array.from({ length: N() }, (_, i) => `<option value="${i}" ${i === target ? 'selected' : ''}>|${Q.bits(i, n)}⟩ (${i})</option>`).join('');
      }
      function reset() {
        if (target >= N()) target = N() - 1;
        amps = new Array(N()).fill(1 / Math.sqrt(N()));
        it = 0; phase = 'init'; hist.length = 0;
        fillTargets(); draw('Superposición uniforme creada con H en todos los qubits. Todas las amplitudes valen 1/√N.');
      }
      function oracle() { amps[target] *= -1; phase = 'oracle'; draw('🔮 El oráculo invirtió el signo del elemento buscado. Las probabilidades aún no cambian (|−a|² = |a|²), pero la fase sí.'); }
      function diffuse() {
        const m = amps.reduce((a, b) => a + b, 0) / amps.length;
        amps = amps.map((a) => 2 * m - a);
        if (phase === 'oracle') { it++; hist.push(amps[target] ** 2); }
        phase = 'diff';
        draw(`🔁 Difusión: inversión sobre la media (${m.toFixed(3)}). La amplitud buscada creció. Iteraciones: ${it}.`);
      }
      function draw(msg) {
        const W = 800, Hh = 300, mid = 150, Nn = N(), bw = Math.min(60, (W - 40) / Nn - 2);
        const scale = 130;
        const mean = amps.reduce((a, b) => a + b, 0) / Nn;
        let s = `<line x1="20" x2="${W - 10}" y1="${mid}" y2="${mid}" stroke="currentColor" opacity=".35"/>`;
        amps.forEach((a, i) => {
          const x = 24 + i * ((W - 40) / Nn), h = a * scale;
          const col = i === target ? '#f472b6' : '#8b5cf6';
          s += `<rect x="${x}" y="${h >= 0 ? mid - h : mid}" width="${bw}" height="${Math.max(1, Math.abs(h))}" rx="3" fill="${col}"><title>|${Q.bits(i, n)}⟩: ${a.toFixed(3)}</title></rect>`;
          if (Nn <= 16) s += `<text x="${x + bw / 2}" y="${Hh - 6}" text-anchor="middle" font-size="11" fill="currentColor" opacity=".7" font-family="monospace">${Q.bits(i, n)}</text>`;
        });
        s += `<line x1="20" x2="${W - 10}" y1="${mid - mean * scale}" y2="${mid - mean * scale}" stroke="#22d3ee" stroke-dasharray="6 5" stroke-width="2"/>`;
        $('#gsvg', root).innerHTML = s;
        $('#gmsg', root).innerHTML = msg;
        const p = amps[target] ** 2;
        $('#pOk', root).textContent = (p * 100).toFixed(1) + '%';
        $('#itInfo', root).textContent = `Iteraciones: ${it} · Óptimo para N = ${Nn}: ${opt()} · Búsqueda clásica: ~${Nn / 2} consultas de media`;
        $('#nInfo', root).textContent = `N = ${Nn} elementos`;
        // curva teórica
        const th = Math.asin(1 / Math.sqrt(Nn)), K = Math.max(opt() * 2 + 2, 6);
        let path = '';
        for (let k = 0; k <= K * 10; k++) { const kk = k / 10, y = Math.sin((2 * kk + 1) * th) ** 2; path += (k ? 'L' : 'M') + (10 + (kk / K) * 300).toFixed(1) + ' ' + (125 - y * 110).toFixed(1); }
        let dots = '';
        for (let k = 0; k <= K; k++) { const y = Math.sin((2 * k + 1) * th) ** 2; dots += `<circle cx="${10 + (k / K) * 300}" cy="${125 - y * 110}" r="${k === it ? 6 : 3}" fill="${k === it ? '#f472b6' : '#8b5cf6'}"/>`; }
        $('#curve', root).innerHTML = `<line x1="10" x2="310" y1="125" y2="125" stroke="currentColor" opacity=".3"/><path d="${path}" fill="none" stroke="#22d3ee" stroke-width="2"/>${dots}<text x="10" y="138" font-size="10" fill="currentColor" opacity=".6">0</text><text x="290" y="138" font-size="10" fill="currentColor" opacity=".6">k=${K}</text>`;
      }
      $('#gn', root).onchange = (e) => { n = +e.target.value; reset(); };
      $('#gt', root).onchange = (e) => { target = +e.target.value; reset(); };
      $('#bOr', root).onclick = oracle;
      $('#bDi', root).onclick = diffuse;
      $('#bIt', root).onclick = () => { oracle(); diffuse(); };
      $('#bRe', root).onclick = reset;
      reset();
    },
  };
})();
