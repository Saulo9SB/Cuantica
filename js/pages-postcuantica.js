/* =====================================================================
 * pages-postcuantica.js — #/postcuantica
 *   La noticia de diciembre de 2026 explicada, qué es la criptografía
 *   post-cuántica, cómo se ve en apps, páginas y código, y un cifrado de
 *   retículos de juguete (LWE) para tocarlo con las manos.
 * Datos en js/content/postcuantica.js. La lógica de LWE (QC.lwe) no usa el DOM
 * para poder probarla en tests/contenido.test.js.
 * ===================================================================== */
(function () {
  'use strict';
  const { esc, $, $$, code } = UI;
  const QC = window.QC;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const ESTADO = { ya: ['✅', 'Ya funciona'], curso: ['🚧', 'En despliegue'], futuro: ['🔭', 'En preparación'], ok: ['🟢', 'No hace falta cambiarlo'] };
  const estado = (k) => `<span class="pq-st pq-${k}">${ESTADO[k][0]} ${ESTADO[k][1]}</span>`;
  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

  /* ================================================================ LWE de juguete (Regev, 2005) */
  QC.lwe = (() => {
    const mod = (a, q) => ((a % q) + q) % q;
    const centered = (a, q) => { a = mod(a, q); return a > q / 2 ? a - q : a; };
    const dot = (x, y) => x.reduce((a, v, i) => a + v * y[i], 0);
    function inv(a, q) {
      let r0 = q, r1 = mod(a, q), t0 = 0, t1 = 1;
      while (r1) { const k = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - k * r1]; [t0, t1] = [t1, t0 - k * t1]; }
      return r0 === 1 ? mod(t0, q) : null;
    }
    // Claves: secreto s (n números), A aleatoria (m × n), ruido e en [−B, B], b = A·s + e (mod q)
    function keygen({ n = 3, m = 10, q = 97, B = 2, rng = Math.random } = {}) {
      const R = (k) => Math.floor(rng() * k);
      const s = Array.from({ length: n }, () => R(q));
      const A = Array.from({ length: m }, () => Array.from({ length: n }, () => R(q)));
      const e = Array.from({ length: m }, () => R(2 * B + 1) - B);
      const b = A.map((row, i) => mod(dot(row, s) + e[i], q));
      return { n, m, q, B, s, A, e, b };
    }
    // Cifrar un bit: sumar un subconjunto r de filas y añadir bit·⌊q/2⌋ a la última columna
    function encrypt(k, bit, rng = Math.random) {
      let r;
      do { r = k.A.map(() => (rng() < 0.5 ? 1 : 0)); } while (!r.some(Boolean));
      const u = Array.from({ length: k.n }, (_, j) => mod(k.A.reduce((a, row, i) => a + r[i] * row[j], 0), k.q));
      const v = mod(k.b.reduce((a, bi, i) => a + r[i] * bi, 0) + (bit ? Math.floor(k.q / 2) : 0), k.q);
      return { r, u, v, bit: bit ? 1 : 0 };
    }
    // Descifrar: d = v − u·s = (suma de ruidos) + bit·⌊q/2⌋ → cerca de 0 es 0, cerca de q/2 es 1
    function decrypt(k, ct) {
      const d = mod(ct.v - dot(ct.u, k.s), k.q);
      return { d, bit: d > k.q / 4 && d < (3 * k.q) / 4 ? 1 : 0 };
    }
    // Ataque "de instituto": eliminación de Gauss módulo q con las ecuaciones b = A·s
    function solve(A, b, q) {
      const n = A[0].length;
      const M = A.map((row, i) => [...row, b[i]]);
      let row = 0;
      const piv = [];
      for (let col = 0; col < n && row < M.length; col++) {
        const p = M.findIndex((r, i) => i >= row && mod(r[col], q) !== 0);
        if (p < 0) continue;
        [M[row], M[p]] = [M[p], M[row]];
        const iv = inv(M[row][col], q);
        M[row] = M[row].map((x) => mod(x * iv, q));
        for (let i = 0; i < M.length; i++) {
          if (i !== row && M[i][col]) { const f = M[i][col]; M[i] = M[i].map((x, c) => mod(x - f * M[row][c], q)); }
        }
        piv.push(col); row++;
      }
      if (piv.length < n) return null;
      const s = new Array(n).fill(0);
      piv.forEach((col, i) => (s[col] = M[i][n]));
      return s;
    }
    const residuals = (k, s, b = k.b) => k.A.map((row, i) => centered(b[i] - dot(row, s), k.q));
    // Fuerza bruta: prueba todos los secretos posibles (q^n) y se queda con los que dejan un ruido pequeño
    function brute(k, limit = Infinity) {
      const total = Math.pow(k.q, k.n), max = Math.min(total, limit), t0 = now(), found = [];
      const s = new Array(k.n).fill(0);
      let tried = 0;
      for (; tried < max; tried++) {
        let x = tried;
        for (let j = 0; j < k.n; j++) { s[j] = x % k.q; x = Math.floor(x / k.q); }
        let ok = true;
        for (let i = 0; i < k.m && ok; i++) if (Math.abs(centered(k.b[i] - dot(k.A[i], s), k.q)) > k.B) ok = false;
        if (ok) found.push(s.slice());
      }
      return { found, tried, total, ms: Math.max(now() - t0, 0.01) };
    }
    return { mod, centered, dot, inv, keygen, encrypt, decrypt, solve, residuals, brute };
  })();

  // Tiempo legible (en segundos o, si es astronómico, como potencia de 10)
  function human(log10s) {
    if (log10s < Math.log10(1)) return 'menos de 1 s';
    const s = Math.pow(10, log10s);
    if (log10s < 2) return s.toLocaleString('es', { maximumFractionDigits: s < 10 ? 1 : 0 }) + ' s';
    if (log10s < Math.log10(7200)) return (s / 60).toFixed(0) + ' min';
    if (log10s < Math.log10(172800)) return (s / 3600).toFixed(0) + ' h';
    if (log10s < Math.log10(31557600 * 2)) return (s / 86400).toFixed(0) + ' días';
    const y = log10s - Math.log10(31557600);
    if (y < 6) return Math.round(Math.pow(10, y)).toLocaleString('es') + ' años';
    return `≈ 10<sup>${Math.round(y)}</sup> años`;
  }

  function lweDemo(el) {
    const L = QC.lwe;
    let k, ct = null, rate = null;
    const host = $('#lwe', el);
    host.innerHTML = `
      <div class="row lwe-ctrl">
        <label>Tamaño del secreto <b>n</b> <select id="lweN">${[2, 3, 4, 5, 6].map((v) => `<option ${v === 3 ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
        <label>Ruido máximo <b>±B</b> <select id="lweB">${[[0, '0 (sin ruido)'], [1, '1'], [2, '2 (recomendado)'], [4, '4'], [8, '8 (demasiado)']].map(([v, t]) => `<option value="${v}" ${v === 2 ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <button class="btn btn-sm" id="lweNew">🎲 Nuevas claves</button>
        <label class="small"><input type="checkbox" id="lweShow"> Ver el secreto (solo Bob lo conoce)</label>
      </div>
      <div class="grid g2 lwe-grid">
        <div>
          <h4>🔓 Clave pública de Bob <span class="small muted">(la ve todo el mundo)</span></h4>
          <div class="lwe-tab-wrap"><table class="lwe-tab" id="lwePk"></table></div>
          <p class="small muted">Cada fila es una ecuación: <b>b = a₁·s₁ + a₂·s₂ + … + e</b> (mód 97). La <b>e</b> es un error pequeño que nadie publica.</p>
        </div>
        <div>
          <h4>🔑 Clave privada de Bob</h4><div id="lweSk" class="lwe-sk"></div>
          <h4 style="margin-top:14px">✉️ Alice cifra un bit con la clave pública</h4>
          <div class="row"><button class="btn btn-sm btn-primary" data-bit="0">Cifrar 0</button><button class="btn btn-sm btn-primary" data-bit="1">Cifrar 1</button></div>
          <div id="lweCt" class="small" style="margin-top:8px"></div>
          <div id="lweDec"></div>
          <div class="row" style="margin-top:8px"><button class="btn btn-sm" id="lweMany">🔁 Probar 1 000 cifrados</button><span id="lweManyOut" class="small"></span></div>
        </div>
      </div>
      <h4>🕵️ Eva, la atacante, solo ve la clave pública y el mensaje cifrado</h4>
      <div class="row"><button class="btn btn-sm" id="lweGauss">🧮 Resolver las ecuaciones (método de Gauss)</button><button class="btn btn-sm" id="lweBrute">🔨 Probar todos los secretos (fuerza bruta)</button></div>
      <div id="lweAtk" style="margin-top:8px"></div>`;

    const vec = (v) => `(${v.join(', ')})`;
    const sgn = (x) => (x > 0 ? '+' + x : String(x));
    function drawKeys() {
      const show = $('#lweShow', host).checked;
      $('#lwePk', host).innerHTML = `<tr><th>#</th>${k.s.map((_, j) => `<th>a<sub>${j + 1}</sub></th>`).join('')}<th class="lwe-b">b</th>${show ? '<th class="lwe-e">e</th>' : ''}</tr>` +
        k.A.map((row, i) => `<tr class="${ct && ct.r[i] ? 'sel' : ''}"><td class="muted">${i + 1}</td>${row.map((x) => `<td>${x}</td>`).join('')}<td class="lwe-b">${k.b[i]}</td>${show ? `<td class="lwe-e">${sgn(k.e[i])}</td>` : ''}</tr>`).join('');
      $('#lweSk', host).innerHTML = show ? `s = <b class="mono">${vec(k.s)}</b>` : `s = <span class="mono">(${k.s.map(() => '?').join(', ')})</span> <span class="small muted">— marca "Ver el secreto"</span>`;
    }
    function numberLine(d, bit) {
      const q = k.q, X = (v) => 12 + (v / (q - 1)) * 376;
      return `<svg viewBox="0 0 400 62" class="lwe-line" role="img" aria-label="d = ${d}: se descifra como ${bit}">
        <rect x="${X(0)}" y="18" width="${X(q / 4) - X(0)}" height="14" class="z0"/><rect x="${X(q / 4)}" y="18" width="${X(3 * q / 4) - X(q / 4)}" height="14" class="z1"/><rect x="${X(3 * q / 4)}" y="18" width="${X(q - 1) - X(3 * q / 4)}" height="14" class="z0"/>
        ${[0, 24, 48, 72, 96].map((v) => `<text x="${X(v)}" y="46" text-anchor="middle">${v}</text>`).join('')}
        <text x="${X(12)}" y="13" text-anchor="middle" class="lab">→ 0</text><text x="${X(48)}" y="13" text-anchor="middle" class="lab">→ 1</text><text x="${X(85)}" y="13" text-anchor="middle" class="lab">→ 0</text>
        <line x1="${X(d)}" x2="${X(d)}" y1="14" y2="36" class="mk"/><circle cx="${X(d)}" cy="25" r="5" class="mk"/><text x="${X(d)}" y="60" text-anchor="middle" class="mk-t">d = ${d}</text></svg>`;
    }
    function drawCt() {
      if (!ct) { $('#lweCt', host).innerHTML = '<span class="muted">Pulsa un botón para cifrar.</span>'; $('#lweDec', host).innerHTML = ''; return; }
      const rows = ct.r.map((x, i) => (x ? i + 1 : 0)).filter(Boolean);
      const dec = L.decrypt(k, ct);
      const noise = ct.r.reduce((a, x, i) => a + x * k.e[i], 0);
      $('#lweCt', host).innerHTML = `Alice suma, al azar, las filas <b>${rows.join(', ')}</b> (resaltadas) y a la columna b le añade <b>${ct.bit ? '48' : '0'}</b> porque quiere enviar un <b>${ct.bit}</b>.<br>
        Mensaje cifrado: <span class="mono">u = ${vec(ct.u)}</span>, <span class="mono">v = ${ct.v}</span>`;
      $('#lweDec', host).innerHTML = `<p class="small" style="margin:8px 0 2px">Bob calcula <span class="mono">d = v − u·s (mód 97) = ${dec.d}</span>. Solo queda la suma de los errores (${sgn(noise)}) más el ${ct.bit ? '48' : '0'} de Alice.</p>
        ${numberLine(dec.d, dec.bit)}
        <p class="small" style="margin:2px 0">${dec.bit === ct.bit ? `✅ Bob lee un <b>${dec.bit}</b>: cerca de ${dec.bit ? '48' : '0 (o de 97, que es lo mismo)'}.` : `<span class="bad-txt">❌ Bob lee un ${dec.bit}, pero Alice envió un ${ct.bit}: la suma de errores (${sgn(noise)}) fue demasiado grande. Por eso el ruido tiene que ser pequeño.</span>`}</p>`;
    }
    function fresh() {
      k = L.keygen({ n: +$('#lweN', host).value, B: +$('#lweB', host).value });
      ct = null; rate = null;
      $('#lweAtk', host).innerHTML = ''; $('#lweManyOut', host).textContent = '';
      drawKeys(); drawCt();
    }
    $('#lweNew', host).onclick = fresh;
    $('#lweN', host).onchange = fresh;
    $('#lweB', host).onchange = fresh;
    $('#lweShow', host).onchange = drawKeys;
    $$('[data-bit]', host).forEach((b) => (b.onclick = () => { ct = L.encrypt(k, +b.dataset.bit); drawKeys(); drawCt(); }));
    $('#lweMany', host).onclick = () => {
      let bad = 0;
      for (let i = 0; i < 1000; i++) { const bit = i % 2, c = L.encrypt(k, bit); if (L.decrypt(k, c).bit !== bit) bad++; }
      $('#lweManyOut', host).innerHTML = bad ? `<span class="bad-txt">${bad} de 1 000 se descifraron mal (${(bad / 10).toLocaleString('es', { maximumFractionDigits: 1 })} %). Con ±${k.B}, la suma de errores a veces pasa de 24.</span>`
        : `<span class="ok-txt">✅ Los 1 000 se descifraron bien${!k.B ? '' : k.B * k.m < k.q / 4 ? `: con ±${k.B} la suma de errores nunca llega a 24 (como mucho ${k.B * k.m})`
          : `, pero con suerte: los errores de esta clave salieron pequeños. Genera nuevas claves: con ±${k.B} suelen aparecer fallos`}.</span>`;
    };
    $('#lweGauss', host).onclick = () => {
      const s2 = L.solve(k.A, k.b, k.q);
      if (!s2) { $('#lweAtk', host).innerHTML = box('info', 'Mala suerte', 'Las ecuaciones de esta clave no son independientes. Genera nuevas claves.'); return; }
      const res = L.residuals(k, s2);
      const good = s2.every((x, i) => x === k.s[i]);
      const big = res.filter((x) => Math.abs(x) > k.B).length;
      $('#lweAtk', host).innerHTML = `<p class="small">Eva toma ${k.n} ecuaciones, ignora el error y despeja: <span class="mono">s' = ${vec(s2)}</span>. Comprueba el resto de ecuaciones (lo que sobra debería ser un error entre −${k.B} y ${k.B}): <span class="mono">${res.map(sgn).join(' · ')}</span></p>` +
        (k.B === 0 ? box('warn', '🔓 Secreto recuperado en microsegundos', 'Sin ruido, la clave pública es un sistema de ecuaciones normal y Gauss lo resuelve al instante. <b>El ruido es lo que hace seguro el cifrado.</b> Sube el ruido a ±2 y vuelve a atacar.')
          : good ? box('warn', 'Eva ha tenido suerte', 'Las ecuaciones que usó tenían error 0. Con cientos de ecuaciones y dimensiones (ML-KEM) eso no pasa nunca. Genera nuevas claves y vuelve a probar.')
          : box('tip', `🛡️ El ataque falla: ${big} de ${k.m} ecuaciones no cuadran`, `La solución de Eva no es el secreto${$('#lweShow', host).checked ? ` (el de verdad es ${vec(k.s)})` : ''}. El pequeño error se amplifica al despejar y la respuesta sale "desviada". Esto es <b>aprender con errores</b> (LWE): con ruido, nadie conoce una forma rápida de encontrar s, ni siquiera con un ordenador cuántico.`));
    };
    $('#lweBrute', host).onclick = () => {
      const out = $('#lweAtk', host);
      out.innerHTML = '<p class="small muted">⏳ Probando secretos…</p>';
      setTimeout(() => {
        const full = k.n <= 3;
        const r = L.brute(k, full ? Infinity : 400000);
        rate = r.tried / (r.ms / 1000);
        const ok = r.found.some((s) => s.every((x, i) => x === k.s[i]));
        const rows = [2, 3, 4, 5, 6].map((n) => [`n = ${n} (juguete)`, `97<sup>${n}</sup> = ${Math.pow(97, n).toLocaleString('es')}`, human(n * Math.log10(97) - Math.log10(rate)), n === k.n]);
        const lk = 768 * Math.log10(3329);
        rows.push(['ML-KEM-768 (real)', `3329<sup>768</sup> ≈ 10<sup>${Math.round(lk)}</sup>`, human(lk - Math.log10(rate)), false]);
        out.innerHTML = (full
          ? `<p class="small">Eva probó los <b>${r.total.toLocaleString('es')}</b> secretos posibles en ${(r.ms / 1000).toLocaleString('es', { maximumFractionDigits: 2 })} s y se quedó con los que dejan errores entre −${k.B} y ${k.B}: ${r.found.length === 1 && ok ? '<b>encontró el secreto</b>' : r.found.length ? `<b>${r.found.length} candidatos</b>${ok ? ', entre ellos el de verdad' : ''}` : 'ninguno'}. Con n tan pequeño, la fuerza bruta funciona.</p>`
          : `<p class="small">Con n = ${k.n} hay ${Math.pow(97, k.n).toLocaleString('es')} secretos posibles: Eva probó ${r.tried.toLocaleString('es')} para medir su velocidad y paró.</p>`) +
          `<div class="table-wrap"><table class="small"><tr><th>Tamaño</th><th>Secretos posibles</th><th>Tiempo a tu velocidad (${Math.round(rate).toLocaleString('es')} por segundo)</th></tr>${rows.map(([a, b, c, cur]) => `<tr${cur ? ' class="hl"' : ''}><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table></div>` +
          box('info', 'Los atacantes reales no prueban uno a uno', 'Usan <b>reducción de retículos</b> (algoritmos como BKZ), mucho mejores que la fuerza bruta. Aun así, para ML-KEM-768 el mejor ataque conocido cuesta tanto como romper AES-192 (categoría 3 del NIST). El atajo cuántico que encontró Anthropic en 2026 es teórico y solo gana con tamaños mucho mayores que los que se usan.');
      }, 30);
    };
    fresh();
  }

  /* ================================================================ Página */
  QC.pages.postcuantica = (el) => {
    const D = QC.pqc;
    const N = D.noticia;
    el.innerHTML = `<div class="page-head"><h1>🛡️ Criptografía post-cuántica, explicada</h1>${UI.helpBtn('postcuantica', '¿Cómo uso esta página?')}</div>
      <p class="muted" style="font-size:1.05rem">Qué pasó con la noticia de Anthropic, si de verdad los ordenadores cuánticos ya descifran contraseñas (no), qué significa "post-cuántico" y cómo se ve en tu navegador, tus apps y en código. <span class="small">Actualizado: ${esc(D.updated)}.</span></p>
      <nav class="toc card"><b>En esta página:</b> <a href="#pq-noticia">📰 La noticia</a> · <a href="#pq-mitos">🤔 Mitos y realidad</a> · <a href="#pq-que">🔐 ¿Qué es lo post-cuántico?</a> · <a href="#pq-lwe">🧮 Pruébalo</a> · <a href="#pq-apps">📱 En apps y páginas</a> · <a href="#pq-std">📏 Estándares</a> · <a href="#pq-code">💻 En código</a> · <a href="#pq-plan">✅ Qué hacer</a> · <a href="#pq-fuentes">🔗 Fuentes</a></nav>

      <div class="pq-answer card">
        <div class="pq-answer-q">¿Las computadoras cuánticas ya están descifrando contraseñas?</div>
        <div class="pq-answer-a">No.</div>
        <p>${N.corto.replace(/^No: n/, 'N')}</p>
      </div>

      <h2 id="pq-noticia">📰 La noticia, paso a paso</h2>
      <p class="pq-headline">${esc(N.titular)}</p>
      <div class="timeline pq-tl">${N.timeline.map((t) => `<div class="tl-item"><span class="tl-year">${esc(t.d)}</span> ${t.tipo === 'rumor' ? '<span class="pq-st pq-rumor">💬 Rumor</span>' : '<span class="pq-st pq-ya">📄 Confirmado</span>'} — <b>${esc(t.t)}</b><br>${t.x}</div>`).join('')}</div>
      <h3>Entonces, ¿por qué tanta alarma?</h3>
      <div class="grid g3">${N.porQueAlarma.map(([ic, t, x]) => `<div class="card"><div class="pq-ico">${ic}</div><h3>${esc(t)}</h3><p class="small">${x}</p></div>`).join('')}</div>
      ${box('key', 'En una frase', 'Nadie ha roto tus contraseñas. La noticia demuestra que la <b>IA ya hace investigación criptográfica seria</b> y que hay que <b>terminar antes</b> el cambio a la criptografía post-cuántica, que en tu navegador ya ha empezado.')}

      <h2 id="pq-mitos">🤔 Mitos y realidad</h2>
      <div class="pq-mitos">${D.mitos.map((m, i) => `<details class="ev"${i === 0 ? ' open' : ''}><summary><span class="ev-t">${esc(m.q)}</span><span class="pq-pill">${esc(m.a)}</span></summary><div class="ev-body"><p>${m.x}</p></div></details>`).join('')}</div>

      <h2 id="pq-que">🔐 ¿Qué es la criptografía post-cuántica?</h2>
      <p>Internet se protege con <b>candados matemáticos</b>: problemas que un ordenador normal tardaría millones de años en resolver, como <b>factorizar</b> un número enorme (RSA) o el <b>logaritmo discreto</b> (curvas elípticas). En 1994, Peter Shor demostró que un ordenador cuántico grande los resolvería en horas (lo ves en la <a href="#/m/7/l/3">lección 7.3</a>).</p>
      <p>La <b>criptografía post-cuántica</b> (PQC) cambia esos candados por otros basados en problemas que, por lo que se sabe, ni un ordenador cuántico resuelve rápido: sobre todo <b>retículos</b> (ecuaciones con un pequeño error, en cientos de dimensiones), <b>funciones hash</b> y <b>códigos correctores</b>. Son matemáticas nuevas que funcionan en tu móvil y tu ordenador de siempre.</p>
      <div class="grid g2">
        ${box('analogy', 'Analogía', 'Sabemos que en unos años alguien fabricará una llave maestra (el ordenador cuántico) que abre un tipo de cerradura. La solución no es esconderse: es cambiar ya las cerraduras por otras de un diseño que esa llave no abre. "Post" significa "preparada para después", no "hecha con física cuántica".')}
        ${box('info', 'Post-cuántica ≠ criptografía cuántica', 'La <b>criptografía cuántica</b> (QKD, como <a href="#/lab/bb84">BB84</a>) usa fotones de verdad y necesita fibra o satélites especiales. La <b>post-cuántica</b> es software: se instala con una actualización. Por eso es la que está llegando a todo el mundo.')}
      </div>
      <h3>Las piezas del cifrado de hoy y su reemplazo</h3>
      <div class="table-wrap"><table><tr><th>Pieza</th><th>Hoy se usa</th><th>Ordenador cuántico</th><th>Reemplazo</th><th>Estado</th></tr>
        ${D.piezas.map((p) => `<tr><td><b>${p.ico} ${esc(p.t)}</b><br><span class="small muted">${esc(p.ej)}</span></td><td>${esc(p.hoy)}</td><td>${esc(p.riesgo)}</td><td>${p.nuevo}</td><td>${estado(p.estado)}</td></tr>`).join('')}</table></div>

      <h2 id="pq-lwe">🧮 Pruébalo: un cifrado de retículos de juguete</h2>
      <p>ML-KEM se basa en <b>aprender con errores</b> (LWE): te doy muchas ecuaciones con un pequeño error cada una y te pido el secreto. Sin errores, se resuelve en el instituto; con errores, nadie sabe hacerlo rápido cuando hay cientos de incógnitas. Aquí tienes la versión original (Regev, 2005) con números pequeños: módulo 97, 10 ecuaciones y un secreto de 2 a 6 números.</p>
      <ol class="small"><li>Cifra un 0 o un 1 y mira cómo Bob lo descifra con su secreto.</li><li>Ataca como Eva: primero con <b>ruido 0</b> (el secreto cae al instante) y luego con <b>ruido ±2</b>.</li><li>Sube el ruido a <b>±8</b> y prueba 1 000 cifrados: aparecen errores al descifrar. El ruido tiene que ser lo bastante grande para esconder el secreto y lo bastante pequeño para poder descifrar.</li></ol>
      <div class="card lwe" id="lwe"></div>
      <p class="small muted">En el ML-KEM real, el módulo es 3 329, los números se agrupan en polinomios de 256 coeficientes y ML-KEM-768 trabaja en 768 dimensiones. La probabilidad de que un descifrado falle es menor que 2<sup>−164</sup>.</p>

      <h2 id="pq-apps">📱 Cómo se ve en aplicaciones y páginas</h2>
      <p class="muted">Leyenda: ${Object.keys(ESTADO).map(estado).join(' ')}</p>
      <div class="grid g2 pq-apps">${D.apps.map((a) => `<div class="card pq-app">
        <div class="pq-app-head"><span class="pq-ico">${a.ico}</span><h3>${esc(a.t)}</h3><span class="spacer"></span>${estado(a.estado)}</div>
        <div class="pq-swap"><span class="pq-old${a.estado === 'ok' ? ' same' : ''}">${esc(a.antes)}</span><span aria-hidden="true">${a.estado === 'ok' ? '=' : '→'}</span><span class="pq-new">${esc(a.ahora)}</span></div>
        <p class="small">${a.que}</p>
        ${a.quien !== '—' ? `<p class="small"><b>¿Quién lo usa?</b> ${a.quien}</p>` : ''}
        <p class="small muted"><b>¿Lo notas?</b> ${a.ves}</p></div>`).join('')}</div>

      <h2 id="pq-std">📏 Los estándares y su "peso"</h2>
      <div class="table-wrap"><table><tr><th>Nombre</th><th>Norma</th><th>Antes se llamaba</th><th>Sirve para</th><th>Matemática</th></tr>
        ${D.estandares.map((r) => `<tr><td><b>${esc(r[0])}</b></td>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>
      <p>El precio de la seguridad post-cuántica es el <b>tamaño</b>: las claves y las firmas son decenas de veces más grandes. Por eso migrar no es "cambiar una línea".</p>
      <div class="table-wrap"><table><tr><th>Qué se envía</th><th>Clásico</th><th>Post-cuántico</th></tr>${D.tamanos.map((r) => `<tr>${r.map((c, i) => `<td>${i ? esc(c) : `<b>${esc(c)}</b>`}</td>`).join('')}</tr>`).join('')}</table></div>
      ${box('tip', '¿Por qué híbrido?', 'X25519MLKEM768 envía las dos claves (32 + 1 184 bytes) y mezcla los dos secretos. Si mañana alguien rompe ML-KEM (como teme la noticia a largo plazo), sigue protegiendo X25519; si un ordenador cuántico rompe X25519, sigue protegiendo ML-KEM. Hay que romper <b>los dos</b>.')}

      <h2 id="pq-code">💻 Cómo se ve en código</h2>
      <p class="muted">Todo lo de abajo se ha ejecutado de verdad (OpenSSL 3.5.7, Python con kyber-py, dilithium-py y cryptography). Pruébalo en tu ordenador.</p>
      ${D.codigo.map((c) => `<div class="pq-code"><h3>${esc(c.t)}</h3><p class="small">${esc(c.d)}</p>${code(c.code.src, c.code.lang, { bash: 'Terminal', python: 'Python', nginx: 'nginx.conf', text: '~/.ssh/config' }[c.code.lang])}</div>`).join('')}
      ${box('info', 'En otros lenguajes', D.lenguajes)}

      <h2 id="pq-plan">✅ Qué hacer (según quién seas)</h2>
      <div class="grid g3">${D.plan.map(([ic, t, items]) => `<div class="card"><div class="pq-ico">${ic}</div><h3>${esc(t)}</h3><ul class="small">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
      <h3>Calendario</h3>
      <div class="timeline">${D.plazos.map(([y, x]) => `<div class="tl-item"><span class="tl-year">${esc(y)}</span> — ${esc(x)}</div>`).join('')}</div>
      <div class="card cta-card pq-cta"><span class="cta-ico">🎓</span><div><b>¿Te gustaría dedicarte a esto?</b><br><span class="small muted">El módulo 13 explica qué hace un especialista en ciberseguridad cuántica, qué estudiar, las herramientas del oficio y un plan de 12 meses con proyectos de portafolio.</span></div><a class="btn btn-primary" href="#/m/13">Módulo 13 →</a></div>
      <div class="row" style="margin-top:10px"><a class="btn btn-sm" href="#/m/8/l/3">📘 Lección 8.3: PQC en detalle</a><a class="btn btn-sm" href="#/lab/cripto">🔐 Laboratorio de criptografía</a><a class="btn btn-sm" href="#/lab/bb84">📡 Laboratorio BB84</a><a class="btn btn-sm" href="#/historia">🕰️ Historia</a></div>

      <h2 id="pq-fuentes">🔗 Fuentes</h2>
      <ul class="small">${D.fuentes.map((f) => `<li><a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.n)}</a></li>`).join('')}</ul>
      <p class="small muted">Las cifras de tamaño se han medido con OpenSSL 3.5.7 y las comprobaciones de servidores reales se hicieron el ${esc(D.updated)}. Es un tema que cambia rápido: si lees esto meses después, consulta las fuentes.</p>`;

    $$('.toc a', el).forEach((a) => (a.onclick = (e) => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); }));
    lweDemo(el);
    UI.glossify(el, { max: 40 });
  };
})();
