/* Laboratorio: Criptografía — SHA-256, Grover vs fuerza bruta, Shor de juguete y RSA */
(function () {
  const { $, $$, esc } = UI;

  // ---------- SHA-256 en JS puro ----------
  const ror = (x, n) => (x >>> n) | (x << (32 - n));
  const PRIMES = (() => { const p = []; for (let i = 2; p.length < 64; i++) if (p.every((q) => i % q)) p.push(i); return p; })();
  const frac32 = (x) => Math.floor((x - Math.floor(x)) * 4294967296) >>> 0;
  const K = PRIMES.map((p) => frac32(Math.cbrt(p)));
  const H0 = PRIMES.slice(0, 8).map((p) => frac32(Math.sqrt(p)));
  function sha256(str) {
    const bytes = new TextEncoder().encode(str), l = bytes.length;
    const total = Math.ceil((l + 9) / 64) * 64;
    const buf = new Uint8Array(total); buf.set(bytes); buf[l] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(total - 4, (l * 8) >>> 0); dv.setUint32(total - 8, Math.floor((l * 8) / 4294967296));
    const H = H0.slice(), W = new Uint32Array(64);
    for (let off = 0; off < total; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const s0 = ror(W[i - 15], 7) ^ ror(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = ror(W[i - 2], 17) ^ ror(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + W[i]) >>> 0;
        const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      [a, b, c, d, e, f, g, h].forEach((v, i) => (H[i] = (H[i] + v) >>> 0));
    }
    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
  }
  const hexBits = (hex) => hex.split('').map((c) => parseInt(c, 16).toString(2).padStart(4, '0')).join('');
  QC.sha256 = sha256;

  // ---------- Aritmética ----------
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const modpow = (b, e, m) => { let r = 1; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e >>= 1; } return r; };
  function period(a, N) { let x = 1, v = a % N; while (v !== 1) { v = (v * a) % N; x++; if (x > N) return null; } return x; }
  function modinv(e, phi) { let [r0, r1, s0, s1] = [phi, e, 0, 1]; while (r1) { const q = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; } return ((s0 % phi) + phi) % phi; }
  function convergents(y, Q) { // fracciones continuas de y/Q
    const out = []; let [n, d] = [y, Q]; const cf = [];
    while (d) { cf.push(Math.floor(n / d)); [n, d] = [d, n % d]; }
    for (let i = 0; i < cf.length; i++) {
      let num = 1, den = 0;
      for (let j = i; j >= 0; j--) { [num, den] = [cf[j] * num + den, num]; }
      out.push([num, den]); // (numerador, denominador) del convergente i-ésimo de y/Q
    }
    return out;
  }
  const fmtBig = (log10) => (log10 < 6 ? Math.round(10 ** log10).toLocaleString('es') : `10^${log10.toFixed(1)}`);
  function fmtTime(seconds) {
    const l = Math.log10(Math.max(seconds, 1e-9));
    if (seconds < 1) return 'menos de 1 segundo';
    if (seconds < 3600) return `${Math.round(seconds)} s`;
    if (seconds < 86400 * 365) return `${(seconds / 86400).toFixed(1)} días`;
    const years = l - Math.log10(3.156e7);
    return years < 6 ? `${Math.round(10 ** years).toLocaleString('es')} años` : `10^${years.toFixed(1)} años`;
  }

  QC.labs.cripto = {
    title: 'Criptografía y hashes', icon: '🔐',
    desc: 'SHA-256 y efecto avalancha, fuerza bruta clásica vs. Grover, RSA de juguete y factorización con el método de Shor (búsqueda de periodo).',
    render(root) {
      root.innerHTML = `<div class="tabs">${[['hash', '#️⃣ SHA-256 y avalancha'], ['grover', '⚔️ Fuerza bruta vs Grover'], ['shor', '🧮 Shor y RSA']].map(([k, l]) => `<button class="tab" data-t="${k}">${l}</button>`).join('')}</div><div id="cbody"></div>`;
      const body = $('#cbody', root);
      $$('[data-t]', root).forEach((b) => (b.onclick = () => show(b.dataset.t)));

      function show(t) {
        $$('[data-t]', root).forEach((b) => b.classList.toggle('active', b.dataset.t === t));
        ({ hash: hashTab, grover: groverTab, shor: shorTab })[t]();
      }

      function hashTab() {
        body.innerHTML = `<div class="grid g2">
          <div class="card"><label>Texto A</label><input type="text" id="ha" value="Hola mundo cuántico" style="width:100%">
            <div class="small" style="margin-top:8px;font-family:var(--mono);word-break:break-all" id="hha"></div>
            <label style="display:block;margin-top:12px">Texto B (cambia un solo carácter)</label><input type="text" id="hb" value="Hola mundo cuántica" style="width:100%">
            <div class="small" style="margin-top:8px;font-family:var(--mono);word-break:break-all" id="hhb"></div></div>
          <div class="card"><h3 style="margin-top:0">Efecto avalancha</h3><div id="diffInfo" style="font-size:1.4rem;font-weight:800"></div>
            <svg id="grid" viewBox="0 0 320 160" style="width:100%"></svg>
            <p class="small muted">Cada cuadro es uno de los 256 bits del hash. Rosa = bit distinto entre A y B. Un buen hash cambia ~50 % de los bits ante cualquier cambio mínimo.</p></div></div>
          <div class="callout key"><b>¿Y la computación cuántica?</b>Encontrar un texto que produzca un hash dado (preimagen) cuesta 2²⁵⁶ intentos clásicos y ~2¹²⁸ con Grover: sigue siendo imposible en la práctica. Por eso SHA-256 y SHA-3 se consideran seguros frente a computadoras cuánticas, y las firmas SLH-DSA se construyen solo con hashes.</div>`;
        const upd = () => {
          const a = sha256($('#ha', body).value), b = sha256($('#hb', body).value);
          $('#hha', body).textContent = 'SHA-256: ' + a; $('#hhb', body).textContent = 'SHA-256: ' + b;
          const ba = hexBits(a), bb = hexBits(b);
          let diff = 0, s = '';
          for (let i = 0; i < 256; i++) {
            const d = ba[i] !== bb[i]; if (d) diff++;
            s += `<rect x="${(i % 32) * 10}" y="${Math.floor(i / 32) * 20}" width="9" height="19" rx="2" fill="${d ? '#f472b6' : ba[i] === '1' ? '#8b5cf6' : 'rgba(139,92,246,.18)'}"/>`;
          }
          $('#grid', body).innerHTML = s;
          $('#diffInfo', body).innerHTML = `<span class="grad-text">${diff}</span> / 256 bits distintos (${((diff / 256) * 100).toFixed(1)}%)`;
        };
        $('#ha', body).oninput = $('#hb', body).oninput = upd; upd();
      }

      function groverTab() {
        body.innerHTML = `<div class="card"><label>Tamaño de la clave: <b id="kb"></b> bits</label><input type="range" id="kr" min="20" max="512" step="4" value="128">
          <div class="grid g2" style="margin-top:14px">
            <div class="card" style="background:var(--panel-2)"><h3 style="margin-top:0">💻 Fuerza bruta clásica</h3><div id="cl"></div></div>
            <div class="card" style="background:var(--panel-2)"><h3 style="margin-top:0">⚛️ Grover</h3><div id="qu"></div></div></div>
          <p class="small muted">Supuestos optimistas para el atacante: clúster clásico de 10¹² intentos/s; computadora cuántica tolerante a fallos ideal de 10⁶ iteraciones de Grover por segundo (las reales serían mucho más lentas: cada iteración ejecuta AES completo como circuito cuántico).</p></div>
          <table><tr><th>Algoritmo</th><th>Bits clásicos</th><th>Bits frente a Grover</th><th>Veredicto</th></tr>
          <tr><td>DES</td><td>56</td><td>28</td><td>🔴 Ya roto clásicamente</td></tr><tr><td>AES-128</td><td>128</td><td>64</td><td>🟡 Aceptable hoy, migrar a 256</td></tr>
          <tr><td>AES-256</td><td>256</td><td>128</td><td>🟢 Seguro</td></tr><tr><td>SHA-256 (preimagen)</td><td>256</td><td>128</td><td>🟢 Seguro</td></tr>
          <tr><td>RSA-2048 / ECC-256</td><td>~112 / ~128</td><td>Roto por Shor (no por Grover)</td><td>🔴 Migrar a ML-KEM / ML-DSA</td></tr></table>`;
        const upd = () => {
          const k = +$('#kr', body).value; $('#kb', body).textContent = k;
          const lc = k * Math.log10(2) - Math.log10(2), lq = (k / 2) * Math.log10(2) + Math.log10(Math.PI / 4);
          $('#cl', body).innerHTML = `<p>Intentos medios: <b>${fmtBig(lc)}</b></p><p>Tiempo: <b>${fmtTime(10 ** (lc - 12))}</b></p>`;
          $('#qu', body).innerHTML = `<p>Iteraciones: <b>${fmtBig(lq)}</b> (≈ π/4·2^${k / 2})</p><p>Tiempo: <b>${fmtTime(10 ** (lq - 6))}</b></p>`;
        };
        $('#kr', body).oninput = upd; upd();
      }

      function shorTab() {
        const NS = [15, 21, 33, 35, 39, 51, 55, 57, 65, 69, 77, 85, 87, 91, 95];
        body.innerHTML = `<div class="grid g2" style="align-items:start">
          <div class="card"><h3 style="margin-top:0">1. Elige N y a</h3>
            <div class="row"><label>N = <select id="sn">${NS.map((n) => `<option>${n}</option>`).join('')}</select></label><label>a = <select id="sa"></select></label><button class="btn btn-sm" id="sr">🎲 a aleatorio</button></div>
            <h3>2. La función f(x) = aˣ mod N es periódica</h3><svg id="fx" viewBox="0 0 400 160" style="width:100%"></svg>
            <div id="per"></div></div>
          <div class="card"><h3 style="margin-top:0">3. Lo que mediría la computadora cuántica</h3>
            <p class="small muted">Con 8 qubits contadores (Q = 256), tras la QFT inversa la probabilidad se concentra en múltiplos de Q/r:</p>
            <div id="qd"></div><div class="row"><button class="btn btn-sm btn-primary" id="smp">📏 Medir (muestrear un resultado)</button></div><div id="cf" style="margin-top:10px"></div></div></div>
          <div class="card" style="margin-top:14px"><h3 style="margin-top:0">4. RSA de juguete con este N</h3><div id="rsa"></div></div>`;
        function fillA() {
          const N = +$('#sn', body).value;
          const as = []; for (let a = 2; a < N; a++) if (gcd(a, N) === 1) as.push(a);
          $('#sa', body).innerHTML = as.map((a) => `<option>${a}</option>`).join('');
          if (as.includes(7)) $('#sa', body).value = 7;
        }
        function upd() {
          const N = +$('#sn', body).value, a = +$('#sa', body).value, r = period(a, N);
          // gráfico
          const X = Math.min(40, r * 3 + 1);
          let s = `<line x1="20" y1="140" x2="395" y2="140" stroke="currentColor" opacity=".3"/>`;
          for (let x = 0; x < X; x++) {
            const v = modpow(a, x, N), px = 24 + x * (370 / X), py = 140 - (v / N) * 125;
            s += `<circle cx="${px}" cy="${py}" r="4" fill="${x % r === 0 ? '#f472b6' : '#8b5cf6'}"><title>x=${x}: ${v}</title></circle>`;
            if (x % r === 0) s += `<line x1="${px}" x2="${px}" y1="10" y2="140" stroke="#f472b6" opacity=".25" stroke-dasharray="3 3"/>`;
          }
          $('#fx', body).innerHTML = s;
          const seq = Array.from({ length: Math.min(r + 2, 14) }, (_, x) => modpow(a, x, N)).join(', ');
          let res;
          if (r % 2) res = `<div class="callout warn"><b>r = ${r} es impar</b>El método falla con este a. Shor elige otro a al azar (pasa con baja probabilidad).</div>`;
          else {
            const h = modpow(a, r / 2, N);
            if (h === N - 1) res = `<div class="callout warn"><b>a^(r/2) ≡ −1 (mod N)</b>Caso desafortunado: los gcd darían factores triviales. Se repite con otro a.</div>`;
            else {
              const f1 = gcd(h - 1, N), f2 = gcd(h + 1, N);
              res = `<div class="success">✅ a^(r/2) = ${a}^${r / 2} mod ${N} = ${h}<br>gcd(${h} − 1, ${N}) = <b>${f1}</b> · gcd(${h} + 1, ${N}) = <b>${f2}</b><br><b>${N} = ${f1} × ${f2}</b></div>`;
            }
          }
          $('#per', body).innerHTML = `<p class="small" style="font-family:var(--mono)">f(x) = ${seq}, …</p><p>Periodo <b>r = ${r}</b> (puntos rosas: f(x) = 1)</p>${res}`;
          // distribución cuántica
          const Qn = 256, M = Math.ceil(Qn / r), probs = [];
          for (let y = 0; y < Qn; y++) {
            let re = 0, im = 0; for (let j = 0; j < M; j++) { const ang = (2 * Math.PI * y * j * r) / Qn; re += Math.cos(ang); im += Math.sin(ang); }
            probs.push((re * re + im * im) / (Qn * M));
          }
          const tot = probs.reduce((x, y) => x + y, 0);
          const norm = probs.map((p) => p / tot);
          const mx = Math.max(...norm);
          $('#qd', body).innerHTML = `<svg viewBox="0 0 512 130" style="width:100%">${norm.map((p, y) => `<rect x="${y * 2}" y="${120 - (p / mx) * 110}" width="1.6" height="${(p / mx) * 110}" fill="#22d3ee"/>`).join('')}<line x1="0" x2="512" y1="120" y2="120" stroke="currentColor" opacity=".3"/></svg><p class="small muted">Picos en y ≈ k·256/${r} = k·${(256 / r).toFixed(2)}</p>`;
          $('#cf', body).innerHTML = '';
          $('#smp', body).onclick = () => {
            let u = Math.random(), y = 0; for (; y < Qn - 1; y++) { u -= norm[y]; if (u <= 0) break; }
            const conv = convergents(y, Qn);
            let found = null;
            for (const [, den] of conv) if (den > 0 && den < N && modpow(a, den, N) === 1) { found = den; break; }
            $('#cf', body).innerHTML = `<div class="ket-out small">Medido: y = <b>${y}</b> → y/Q = ${y}/${Qn} = ${(y / Qn).toFixed(4)}<br>Convergentes (fracciones continuas): ${conv.map(([n, d]) => `${n}/${d}`).join(', ')}<br>${found ? `Denominador que cumple a^d ≡ 1: <b>r = ${found}</b> ✅` : 'Ningún denominador sirve (p. ej. salió y = 0 o un múltiplo con factor común). Se repite la medición. 🔁'}</div>`;
          };
          // RSA
          const p = NS.includes(N) ? smallestFactor(N) : 0, q = N / p, phi = (p - 1) * (q - 1);
          let e = 3; while (gcd(e, phi) !== 1) e += 2;
          const d = modinv(e, phi), m = Math.min(N - 2, 12), c = modpow(m, e, N);
          $('#rsa', body).innerHTML = `<div class="grid g3">
            <div><b>Clave pública</b><div class="ket-out small">(N, e) = (${N}, ${e})</div></div>
            <div><b>Mensaje cifrado</b><div class="ket-out small">m = ${m} → c = m^e mod N = <b>${c}</b></div></div>
            <div><b>El atacante con Shor</b><div class="ket-out small">factoriza N = ${p} × ${q} → φ = ${phi} → d = e⁻¹ mod φ = <b>${d}</b> → m = c^d mod N = <b>${modpow(c, d, N)}</b> 🔓</div></div></div>
            <p class="small muted">Con N de 2048 bits (617 dígitos) factorizar es imposible clásicamente, pero Shor lo haría en tiempo polinomial con una computadora cuántica tolerante a fallos suficientemente grande.</p>`;
        }
        const smallestFactor = (n) => { for (let k = 2; k * k <= n; k++) if (n % k === 0) return k; return n; };
        $('#sn', body).onchange = () => { fillA(); upd(); };
        $('#sa', body).onchange = upd;
        $('#sr', body).onclick = () => { const o = $('#sa', body).options; $('#sa', body).selectedIndex = Math.floor(Math.random() * o.length); upd(); };
        fillA(); upd();
      }
      show('hash');
    },
  };
})();
