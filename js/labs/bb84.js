/* Laboratorio: Protocolo BB84 de distribución cuántica de claves */
(function () {
  const { $ } = UI;
  const rb = () => (Math.random() < 0.5 ? 0 : 1);
  const SYM = { Z: ['↑', '→'], X: ['↗', '↖'] };

  /** Simula el envío de un fotón con el simulador de vector de estado. */
  function sendPhoton(bit, baseA, eve, baseE, baseB, noise) {
    const s = new Q.Simulator(1);
    if (bit) s.gate('x', 0);
    if (baseA === 'X') s.gate('h', 0);
    let eveBit = null;
    if (eve) {
      if (baseE === 'X') s.gate('h', 0);
      eveBit = s.measure(0);
      // Eve reenvía un fotón nuevo preparado según lo que midió
      const s2 = new Q.Simulator(1);
      if (eveBit) s2.gate('x', 0);
      if (baseE === 'X') s2.gate('h', 0);
      s.re.set(s2.re); s.im.set(s2.im);
    }
    if (Math.random() < noise) s.gate('x', 0); // ruido del canal (bit flip)
    if (baseB === 'X') s.gate('h', 0);
    return { bobBit: s.measure(0), eveBit };
  }

  function protocol(N, eve, noise) {
    const rows = [];
    for (let i = 0; i < N; i++) {
      const bit = rb(), baseA = rb() ? 'X' : 'Z', baseE = rb() ? 'X' : 'Z', baseB = rb() ? 'X' : 'Z';
      const { bobBit, eveBit } = sendPhoton(bit, baseA, eve, baseE, baseB, noise);
      rows.push({ bit, baseA, baseE, eveBit, baseB, bobBit, keep: baseA === baseB, err: baseA === baseB && bit !== bobBit });
    }
    const kept = rows.filter((r) => r.keep);
    const errs = kept.filter((r) => r.err).length;
    return { rows, kept, errs, qber: kept.length ? errs / kept.length : 0 };
  }

  QC.labs.bb84 = {
    title: 'BB84: criptografía cuántica', icon: '🔑',
    desc: 'Alice y Bob generan una clave secreta con fotones polarizados. Activa a Eve (la espía) y observa cómo la física la delata.',
    render(root) {
      root.innerHTML = `<div class="card"><div class="row">
          <label>Fotones <select id="bn"><option>16</option><option selected>24</option><option>32</option><option>64</option><option>256</option></select></label>
          <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="eve"> 🕵️ Activar a Eve (intercepta y reenvía)</label>
          <label>Ruido del canal: <b id="nv">0%</b> <input type="range" id="noise" min="0" max="0.15" step="0.01" value="0" style="width:140px"></label>
          <span class="spacer"></span><button class="btn btn-primary" id="go">▶ Enviar fotones</button><button class="btn" id="stats">📊 Repetir 200 veces</button></div></div>
        <div class="grid g4" style="margin-top:14px">
          <div class="card stat"><b id="sN">–</b><span>Fotones enviados</span></div>
          <div class="card stat"><b id="sK">–</b><span>Bits tras comparar bases</span></div>
          <div class="card stat"><b id="sE">–</b><span>Errores detectados</span></div>
          <div class="card stat"><b id="sQ">–</b><span>QBER (tasa de error)</span></div></div>
        <div id="verdict" style="margin-top:14px"></div>
        <div class="card" style="margin-top:14px;overflow-x:auto"><h3 style="margin-top:0">Fotón a fotón</h3><div id="tbl"></div>
          <p class="small muted">Base Z (+): 0 = ↑, 1 = → · Base X (×): 0 = ↗, 1 = ↖. Verde = bases coinciden (se conserva el bit). Rojo = error en un bit conservado.</p></div>
        <div id="statsOut"></div>
        <div class="grid g2" style="margin-top:14px">
          <div class="callout key"><b>¿Por qué ~25 % con Eve?</b>Eve adivina mal la base la mitad de las veces. Cuando falla, reenvía un fotón en la base equivocada y Bob (que sí usó la base correcta de Alice) obtiene un resultado aleatorio: 50 % de error. Total: ½ × ½ = 25 %.</div>
          <div class="callout info"><b>En la vida real</b>Alice y Bob sacrifican una muestra de bits para estimar el QBER. Si supera ~11 %, abortan. Si no, aplican <i>corrección de errores</i> y <i>amplificación de privacidad</i> (hashing) para eliminar cualquier información que Eve pudiera tener.</div></div>`;
      $('#noise', root).oninput = (e) => ($('#nv', root).textContent = Math.round(e.target.value * 100) + '%');

      function go() {
        const N = +$('#bn', root).value, eve = $('#eve', root).checked, noise = +$('#noise', root).value;
        const r = protocol(N, eve, noise);
        $('#sN', root).textContent = N; $('#sK', root).textContent = r.kept.length; $('#sE', root).textContent = r.errs;
        $('#sQ', root).textContent = (r.qber * 100).toFixed(1) + '%';
        const abort = r.qber > 0.11;
        const key = r.kept.filter((x) => !x.err).map((x) => x.bit).join('');
        $('#verdict', root).innerHTML = abort
          ? `<div class="error" style="font-family:inherit;font-size:1rem">🚨 <b>QBER = ${(r.qber * 100).toFixed(1)}% &gt; 11%</b>: hay un espía (o el canal es demasiado ruidoso). Alice y Bob <b>abortan</b> y descartan la clave.</div>`
          : `<div class="success">✅ <b>QBER = ${(r.qber * 100).toFixed(1)}%</b>: canal seguro. Clave compartida (tras corregir errores): <code style="word-break:break-all">${key || '(vacía)'}</code></div>`;
        const show = r.rows.slice(0, 64);
        const cell = (v, cls = '') => `<div class="${cls}">${v}</div>`;
        const line = (label, fn) => `<div class="rh">${label}</div>` + show.map((x) => fn(x)).join('');
        let html = `<div class="photons" style="--n:${show.length}">`;
        html += line('Bit de Alice', (x) => cell(x.bit));
        html += line('Base de Alice', (x) => cell(x.baseA === 'Z' ? '+' : '×'));
        html += line('Fotón enviado', (x) => cell(SYM[x.baseA][x.bit]));
        if (eve) {
          html += line('🕵️ Base de Eve', (x) => cell(x.baseE === 'Z' ? '+' : '×', x.baseE !== x.baseA ? 'err' : ''));
          html += line('🕵️ Bit de Eve', (x) => cell(x.eveBit));
        }
        html += line('Base de Bob', (x) => cell(x.baseB === 'Z' ? '+' : '×'));
        html += line('Bit de Bob', (x) => cell(x.bobBit, x.err ? 'err' : ''));
        html += line('¿Misma base?', (x) => cell(x.keep ? '✔' : '✗', x.keep ? 'keep' : 'drop'));
        html += line('Clave', (x) => cell(x.keep ? (x.err ? '⚠' : x.bit) : '', x.keep ? (x.err ? 'err' : 'keep') : 'drop'));
        html += '</div>';
        if (r.rows.length > 64) html += `<p class="small muted">Mostrando los primeros 64 de ${r.rows.length} fotones.</p>`;
        $('#tbl', root).innerHTML = html;
      }
      $('#go', root).onclick = go;
      $('#eve', root).onchange = go;
      $('#stats', root).onclick = () => {
        const noise = +$('#noise', root).value;
        const avg = (eve) => { let s = 0; for (let k = 0; k < 200; k++) s += protocol(64, eve, noise).qber; return s / 200; };
        const a = avg(false), b = avg(true);
        $('#statsOut', root).innerHTML = `<div class="card" style="margin-top:14px"><h3 style="margin-top:0">📊 200 ejecuciones de 64 fotones</h3><div id="sb"></div>
          <p class="small muted">QBER medio sin Eve: <b>${(a * 100).toFixed(1)}%</b> · con Eve: <b>${(b * 100).toFixed(1)}%</b> (teórico: ruido y 25 % + ruido)</p></div>`;
        UI.bars($('#sb', root), [{ label: 'Sin Eve', value: a }, { label: 'Con Eve', value: b }, { label: 'Umbral 11%', value: 0.11 }], { max: 0.4 });
      };
      go();
    },
  };
})();
