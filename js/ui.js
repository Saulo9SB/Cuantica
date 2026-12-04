/* =====================================================================
 * ui.js — Utilidades de interfaz reutilizables
 * ===================================================================== */
(function () {
  'use strict';
  window.QC = window.QC || { modules: [], quizzes: {}, labs: {} };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Resaltado de sintaxis mínimo ----------
  const LANGS = {
    python: {
      re: /(#.*$)|("""[\s\S]*?"""|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|\b(from|import|def|return|for|in|if|else|elif|while|class|as|with|lambda|and|or|not|pass|None|True|False|range|print|len|yield|try|except)\b|(\b\d+\.?\d*\b)|([a-zA-Z_]\w*)(?=\()/gm,
      cls: ['tk-c', 'tk-s', 'tk-k', 'tk-n', 'tk-f'],
    },
    qasm: {
      re: /(\/\/.*$)|("[^"]*")|\b(OPENQASM|include|qreg|creg|measure|barrier|reset|if|gate|pi)\b|(\b\d+\.?\d*\b)|\b(h|x|y|z|s|sdg|t|tdg|sx|rx|ry|rz|p|u|u1|u2|u3|cx|cy|cz|ch|cp|crz|ccx|swap|cswap|id)\b/gm,
      cls: ['tk-c', 'tk-s', 'tk-k', 'tk-n', 'tk-f'],
    },
    bash: { re: /(#.*$)|("[^"]*"|'[^']*')|\b(pip|python|npm|git|cd|conda)\b/gm, cls: ['tk-c', 'tk-s', 'tk-k'] },
  };
  function highlight(src, lang) {
    const L = LANGS[lang];
    if (!L) return esc(src);
    let out = '', last = 0;
    src.replace(L.re, (m, ...g) => {
      const idx = g[g.length - 2];
      out += esc(src.slice(last, idx));
      const k = g.slice(0, L.cls.length).findIndex((x) => x !== undefined);
      out += k >= 0 ? `<span class="${L.cls[k]}">${esc(m)}</span>` : esc(m);
      last = idx + m.length;
      return m;
    });
    return out + esc(src.slice(last));
  }

  let codeId = 0;
  function code(src, lang = 'python', title) {
    const id = 'code' + (++codeId);
    const t = title || { python: 'Python · Qiskit', qasm: 'OpenQASM 2.0', bash: 'Terminal' }[lang] || lang;
    const clean = src.replace(/^\n+|\s+$/g, '');
    return `<div class="codebox"><div class="code-head"><span>${esc(t)}</span><button class="copy" data-copy="${id}">Copiar</button></div><pre id="${id}" tabindex="0" aria-label="Código: ${esc(t)}">${highlight(clean, lang)}</pre></div>`;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const pre = document.getElementById(b.dataset.copy);
    navigator.clipboard?.writeText(pre.innerText).then(() => { b.textContent = '¡Copiado!'; setTimeout(() => (b.textContent = 'Copiar'), 1300); });
  });

  // ---------- Matemáticas ----------
  const mat = (rows) => `<span class="mat" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.flat().map((x) => `<span>${x}</span>`).join('')}</span>`;
  const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const s2 = frac('1', '√2');
  const ket = (s) => `|${s}⟩`;
  const bra = (s) => `⟨${s}|`;

  // ---------- Colores de fase ----------
  function phaseColor(re, im) {
    const ang = Math.atan2(im, re);
    const deg = ((ang * 180) / Math.PI + 360) % 360;
    return `hsl(${deg}, 85%, 60%)`;
  }

  // ---------- Toast ----------
  function toast(msg, ms = 2400) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.innerHTML = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }

  // ---------- Histograma ----------
  /** data: [{label, value (0..1), text?}] */
  function bars(el, data, { max = null, color = null } = {}) {
    const m = max ?? Math.max(1e-9, ...data.map((d) => d.value));
    const rot = data.length > 8;
    el.innerHTML = `<div class="bars">${data.map((d) => `<div class="bar" title="${esc(d.label)}: ${(d.value * 100).toFixed(1)}%"><b>${d.text ?? (d.value > 0.0005 ? (d.value * 100).toFixed(d.value < 0.1 ? 1 : 0) + '%' : '')}</b><i style="height:${(d.value / m) * 100}%;${color ? `background:${color}` : ''}"></i></div>`).join('')}</div>
      <div class="bar-labels ${rot ? 'rot' : ''}">${data.map((d) => `<span>${esc(d.label)}</span>`).join('')}</div>`;
  }

  // ---------- Esfera de Bloch (canvas 3D) ----------
  function bloch(canvas, opts = {}) {
    const ctx = canvas.getContext('2d');
    const st = { vec: { x: 0, y: 0, z: 1 }, yaw: opts.yaw ?? -0.6, pitch: opts.pitch ?? 0.35, trail: [] };
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.width, H = canvas.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.scale(dpr, dpr);
    const R = Math.min(W, H) * 0.36, cx = W / 2, cy = H / 2 + 4;

    function proj(p) {
      const x1 = p.x * Math.cos(st.yaw) - p.y * Math.sin(st.yaw);
      const y1 = p.x * Math.sin(st.yaw) + p.y * Math.cos(st.yaw);
      const sy = p.z * Math.cos(st.pitch) - x1 * Math.sin(st.pitch);
      const depth = x1 * Math.cos(st.pitch) + p.z * Math.sin(st.pitch);
      return { X: cx + y1 * R, Y: cy - sy * R, d: depth };
    }
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

    function circle(fn, color, width = 1) {
      // dibuja un círculo paramétrico, la parte trasera punteada
      for (const back of [true, false]) {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 96; i++) {
          const p = proj(fn((i / 96) * Math.PI * 2));
          const isBack = p.d < 0;
          if (isBack !== back) { started = false; continue; }
          if (!started) { ctx.moveTo(p.X, p.Y); started = true; } else ctx.lineTo(p.X, p.Y);
        }
        ctx.setLineDash(back ? [3, 4] : []);
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.globalAlpha = back ? 0.35 : 0.8;
        ctx.stroke();
      }
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }

    function draw() {
      const text = css('--text') || '#fff', muted = css('--muted') || '#999', acc = css('--accent') || '#8b5cf6', acc2 = css('--accent-2') || '#22d3ee';
      ctx.clearRect(0, 0, W, H);
      // silueta
      const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.4, R * 0.1, cx, cy, R);
      g.addColorStop(0, 'rgba(139,92,246,0.16)'); g.addColorStop(1, 'rgba(34,211,238,0.04)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = muted; ctx.globalAlpha = 0.5; ctx.lineWidth = 1; ctx.stroke(); ctx.globalAlpha = 1;
      circle((t) => ({ x: Math.cos(t), y: Math.sin(t), z: 0 }), muted, 1.2);
      circle((t) => ({ x: Math.cos(t), y: 0, z: Math.sin(t) }), muted, 0.8);
      circle((t) => ({ x: 0, y: Math.cos(t), z: Math.sin(t) }), muted, 0.8);
      // ejes
      const axes = [
        [{ x: 0, y: 0, z: 1.18 }, '|0⟩'], [{ x: 0, y: 0, z: -1.18 }, '|1⟩'],
        [{ x: 1.25, y: 0, z: 0 }, '|+⟩'], [{ x: -1.22, y: 0, z: 0 }, '|−⟩'],
        [{ x: 0, y: 1.2, z: 0 }, '|+i⟩'], [{ x: 0, y: -1.22, z: 0 }, '|−i⟩'],
      ];
      ctx.font = `${opts.small ? 10 : 13}px Cambria Math, Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const o = proj({ x: 0, y: 0, z: 0 });
      for (const [p, lab] of axes) {
        const a = proj({ x: p.x * 0.85, y: p.y * 0.85, z: p.z * 0.85 }), b = proj(p);
        ctx.strokeStyle = muted; ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(o.X, o.Y); ctx.lineTo(a.X, a.Y); ctx.stroke();
        ctx.globalAlpha = b.d < -0.2 ? 0.45 : 1; ctx.fillStyle = text;
        if (!opts.small || lab === '|0⟩' || lab === '|1⟩' || opts.labels) ctx.fillText(lab, b.X, b.Y);
      }
      ctx.globalAlpha = 1;
      // estela
      if (st.trail.length > 1) {
        ctx.beginPath(); st.trail.forEach((v, i) => { const p = proj(v); i ? ctx.lineTo(p.X, p.Y) : ctx.moveTo(p.X, p.Y); });
        ctx.strokeStyle = acc2; ctx.globalAlpha = 0.6; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
      }
      // vector
      const v = st.vec, len = Math.hypot(v.x, v.y, v.z);
      const tip = proj(v), shadow = proj({ x: v.x, y: v.y, z: 0 });
      ctx.setLineDash([3, 3]); ctx.strokeStyle = acc2; ctx.globalAlpha = 0.6;
      ctx.beginPath(); ctx.moveTo(o.X, o.Y); ctx.lineTo(shadow.X, shadow.Y); ctx.lineTo(tip.X, tip.Y); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
      ctx.strokeStyle = acc; ctx.lineWidth = opts.small ? 2.5 : 3.5;
      ctx.beginPath(); ctx.moveTo(o.X, o.Y); ctx.lineTo(tip.X, tip.Y); ctx.stroke();
      ctx.fillStyle = len < 0.05 ? muted : acc;
      ctx.beginPath(); ctx.arc(tip.X, tip.Y, opts.small ? 4 : 7, 0, Math.PI * 2); ctx.fill();
      if (len < 0.98 && !opts.small) {
        ctx.fillStyle = muted; ctx.font = '11px sans-serif';
        ctx.fillText(`|r| = ${len.toFixed(2)} (estado mixto: entrelazado)`, cx, H - 8);
      }
    }

    if (opts.interactive !== false) {
      let drag = null;
      canvas.style.cursor = 'grab';
      canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: st.yaw, pitch: st.pitch }; canvas.setPointerCapture(e.pointerId); });
      canvas.addEventListener('pointermove', (e) => {
        if (!drag) return;
        st.yaw = drag.yaw - (e.clientX - drag.x) * 0.01;
        st.pitch = Math.max(-1.4, Math.min(1.4, drag.pitch + (e.clientY - drag.y) * 0.01));
        draw();
      });
      canvas.addEventListener('pointerup', () => (drag = null));
    }
    draw();
    return {
      set(vec, trail = false) { st.vec = vec; if (trail) st.trail.push(vec); draw(); },
      clearTrail() { st.trail = []; draw(); },
      draw,
      state: st,
    };
  }

  // ---------- Empaquetado de operaciones en columnas ----------
  function packOps(ops, n) {
    const level = new Array(n).fill(0);
    const cols = [];
    for (const op of ops) {
      const qs = [...(op.t || []), ...(op.c || [])];
      if (!qs.length) continue;
      let lo = Math.min(...qs), hi = Math.max(...qs);
      if (op.g === 'barrier') { lo = 0; hi = n - 1; }
      let col = 0;
      for (let q = lo; q <= hi; q++) col = Math.max(col, level[q]);
      for (let q = lo; q <= hi; q++) level[q] = col + 1;
      (cols[col] = cols[col] || []).push(op);
    }
    return cols;
  }

  // ---------- Dibujo de circuitos en SVG ----------
  const CAT = (g) => ({ x: 'pauli', y: 'pauli', z: 'pauli', id: 'pauli', sx: 'pauli', sxdg: 'pauli', h: 'h', s: 'phase', sdg: 'phase', t: 'phase', tdg: 'phase', p: 'phase', rx: 'rot', ry: 'rot', rz: 'rot', u: 'rot', u1: 'phase', u2: 'rot', u3: 'rot', measure: 'meas', reset: 'meas' }[g] || 'rot');
  const CATCOLOR = { pauli: '#047857', h: '#ec4899', phase: '#0e7490', rot: '#b45309', meas: '#64748b' };

  function circuitSVG(n, ops, { labels = null } = {}) {
    const cols = packOps(ops, n);
    const CW = 54, RH = 48, LX = 46, TOP = 14;
    const W = LX + Math.max(cols.length, 1) * CW + 20, H = TOP + n * RH;
    const y = (q) => TOP + q * RH + RH / 2;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" style="font-family:Consolas,monospace">`;
    for (let q = 0; q < n; q++) {
      s += `<text x="${LX - 8}" y="${y(q) + 4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">${labels ? labels[q] : 'q' + q}</text>`;
      s += `<line x1="${LX}" x2="${W - 8}" y1="${y(q)}" y2="${y(q)}" stroke="currentColor" opacity=".35" stroke-width="1.5"/>`;
    }
    cols.forEach((col, ci) => {
      const X = LX + ci * CW + CW / 2;
      for (const op of col) {
        const c = op.c || [], t = op.t || [];
        if (op.g === 'barrier') {
          s += `<line x1="${X}" x2="${X}" y1="${TOP}" y2="${H}" stroke="currentColor" opacity=".3" stroke-dasharray="4 4"/>`;
          continue;
        }
        const all = [...c, ...t];
        if (all.length > 1) {
          s += `<line x1="${X}" x2="${X}" y1="${y(Math.min(...all))}" y2="${y(Math.max(...all))}" stroke="currentColor" stroke-width="2"/>`;
        }
        c.forEach((q) => (s += `<circle cx="${X}" cy="${y(q)}" r="6" fill="currentColor"/>`));
        if (op.g === 'swap') {
          t.forEach((q) => (s += `<path d="M${X - 7} ${y(q) - 7}L${X + 7} ${y(q) + 7}M${X + 7} ${y(q) - 7}L${X - 7} ${y(q) + 7}" stroke="currentColor" stroke-width="2.5"/>`));
          continue;
        }
        if (op.g === 'x' && c.length) {
          const q = t[0];
          s += `<circle cx="${X}" cy="${y(q)}" r="13" fill="none" stroke="currentColor" stroke-width="2"/><path d="M${X - 13} ${y(q)}H${X + 13}M${X} ${y(q) - 13}V${y(q) + 13}" stroke="currentColor" stroke-width="2"/>`;
          continue;
        }
        if (op.g === 'measure') {
          t.forEach((q) => {
            s += `<rect x="${X - 17}" y="${y(q) - 17}" width="34" height="34" rx="6" fill="${CATCOLOR.meas}"/><path d="M${X - 10} ${y(q) + 6}A10 10 0 0 1 ${X + 10} ${y(q) + 6}M${X} ${y(q) + 6}L${X + 7} ${y(q) - 7}" stroke="#fff" fill="none" stroke-width="2"/>`;
          });
          continue;
        }
        t.forEach((q) => {
          const lab = op.g === 'reset' ? '|0⟩' : (Q.GATES[op.g]?.label || op.g.toUpperCase());
          const param = op.p && op.p.length && op.p.length < 2 ? Q.fmtP(op.p[0]).replace('pi', 'π').replace('*', '') : '';
          s += `<rect x="${X - 18}" y="${y(q) - 18}" width="36" height="36" rx="7" fill="${CATCOLOR[CAT(op.g)]}"/>`;
          s += `<text x="${X}" y="${y(q) + (param ? 1 : 5)}" text-anchor="middle" font-size="${lab.length > 2 ? 11 : 14}" font-weight="700" fill="#fff">${esc(lab)}</text>`;
          if (param) s += `<text x="${X}" y="${y(q) + 13}" text-anchor="middle" font-size="8" fill="#fff">${esc(param)}</text>`;
        });
      }
    });
    return s + '</svg>';
  }

  // ---------- Codificación de circuitos del compositor en la URL ----------
  function encodeCircuit(obj) { return btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).replace(/=+$/, ''); }
  function decodeCircuit(str) { try { return JSON.parse(decodeURIComponent(escape(atob(str)))); } catch { return null; } }

  /** Ops → formato compacto del compositor {n, cols:[[[q,g,p?],...]]} */
  function opsToComposer(n, ops) {
    const out = [];
    for (const col of packOps(ops.filter((o) => o.g !== 'barrier'), n)) {
      // un op por columna del compositor si comparten controles distintos
      for (const op of col) {
        const cells = [];
        (op.c || []).forEach((q) => cells.push([q, 'ctrl']));
        if (op.g === 'swap') op.t.forEach((q) => cells.push([q, 'swap']));
        else if (op.g === 'measure') op.t.forEach((q) => cells.push([q, 'measure']));
        else op.t.forEach((q) => cells.push(op.p && op.p.length ? [q, op.g, op.p] : [q, op.g]));
        // fusiona con la columna anterior si es de 1 qubit sin controles y no hay choque
        const prev = out[out.length - 1];
        const simple = !(op.c && op.c.length) && op.g !== 'swap';
        if (prev && simple && prev._simple && !prev.some((c) => cells.some((d) => d[0] === c[0])) && prev._col === col) { prev.push(...cells); }
        else { cells._simple = simple; cells._col = col; out.push(cells); }
      }
    }
    return { n, cols: out.map((c) => c.slice()) };
  }

  /** Circuito incrustado en una lección: diagrama + resultado + botón */
  let miniId = 0;
  function miniCircuit(qasmBody, { caption = '', showState = true } = {}) {
    const id = 'mini' + (++miniId);
    let circ;
    try { circ = Q.parseQASM(qasmBody); } catch (e) { return `<div class="error">${esc(e.message)}</div>`; }
    const sv = Q.statevector(circ);
    const comp = encodeCircuit(opsToComposer(circ.n, circ.ops));
    const probs = sv.probabilities();
    const top = [...probs].map((p, i) => [i, p]).filter(([, p]) => p > 1e-6);
    return `<figure class="figure card" id="${id}" style="padding:16px">
      <div class="circuit-wrap" style="color:var(--text)">${circuitSVG(circ.n, circ.ops)}</div>
      ${showState ? `<div class="ket-out" style="margin:8px 0">|ψ⟩ = ${esc(sv.ket())}</div>
      <div class="small muted">Probabilidades: ${top.map(([i, p]) => `<b>|${Q.bits(i, circ.n)}⟩</b> ${(p * 100).toFixed(1)}%`).join(' · ')}</div>` : ''}
      <div class="row" style="justify-content:center;margin-top:10px">
        <a class="btn btn-sm btn-primary" href="#/lab/compositor?c=${comp}">▶ Abrir en el compositor</a>
        <a class="btn btn-sm" href="#/lab/qasm?code=${encodeURIComponent(btoa(unescape(encodeURIComponent(qasmBody))))}">⌨ Ver como OpenQASM</a>
      </div>
      ${caption ? `<figcaption>${caption}</figcaption>` : ''}
    </figure>`;
  }

  // ---------- Actualizar el hash sin volver a renderizar la página ----------
  // history.replaceState falla en file:// en algunos navegadores; en ese caso usamos
  // location.replace y pedimos al enrutador que ignore ese cambio de hash.
  function setHashQuiet(hash) {
    if (location.hash === hash) return;
    try { history.replaceState(null, '', hash); }
    catch {
      window.QC._skipHash = hash;
      location.replace(hash);
    }
  }

  // ---------- Tooltips (para cualquier elemento con data-tip o title) ----------
  // data-tip = texto principal · data-tip-title = encabezado · data-tip-more = detalle técnico
  let tipEl = null, tipFor = null;
  function tipBox() {
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.className = 'tooltip'; tipEl.id = 'qtip'; tipEl.setAttribute('role', 'tooltip');
      document.body.appendChild(tipEl);
    }
    return tipEl;
  }
  function showTip(target) {
    const ttl = target.getAttribute('title');
    if (ttl) { target.dataset.tip = ttl; target.removeAttribute('title'); } // evita el tooltip nativo duplicado
    const text = target.dataset.tip;
    if (!text) return;
    const t = tipBox();
    t.innerHTML = (target.dataset.tipTitle ? `<b>${esc(target.dataset.tipTitle)}</b>` : '') + `<span>${esc(text)}</span>` +
      (target.dataset.tipMore ? `<em>${esc(target.dataset.tipMore)}</em>` : '');
    t.classList.add('show');
    tipFor = target;
    target.setAttribute('aria-describedby', 'qtip');
    const r = target.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight, vw = window.innerWidth;
    const above = r.top > h + 14;
    const left = Math.max(8, Math.min(vw - w - 8, r.left + r.width / 2 - w / 2));
    t.style.left = left + 'px';
    t.style.top = (above ? r.top - h - 10 : r.bottom + 10) + 'px';
    t.style.setProperty('--ax', Math.max(12, Math.min(w - 12, r.left + r.width / 2 - left)) + 'px');
    t.classList.toggle('below', !above);
  }
  function hideTip() {
    if (tipEl) tipEl.classList.remove('show');
    if (tipFor) tipFor.removeAttribute('aria-describedby');
    tipFor = null;
  }
  const TIP_SEL = '[data-tip], [title]';
  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest && e.target.closest(TIP_SEL);
    if (t && t !== tipFor && !t.closest('svg')) showTip(t);
  });
  document.addEventListener('mouseout', (e) => {
    if (tipFor && !(e.relatedTarget && tipFor.contains(e.relatedTarget))) hideTip();
  });
  document.addEventListener('focusin', (e) => { const t = e.target.closest && e.target.closest(TIP_SEL); if (t) showTip(t); });
  document.addEventListener('focusout', hideTip);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTip(); });
  window.addEventListener('scroll', hideTip, { passive: true });
  window.addEventListener('resize', hideTip);
  window.addEventListener('hashchange', hideTip);

  /** Texto con tooltip: UI.tt('qubit', 'Bit cuántico…', 'Qubit') */
  function tt(label, tip, title = '') {
    return `<span class="tt" tabindex="0" data-tip="${esc(tip)}"${title ? ` data-tip-title="${esc(title)}"` : ''}>${label}</span>`;
  }

  // ---------- Glosario automático: subraya términos y les añade su definición ----------
  const normTxt = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  let gloss = null;
  function buildGloss() {
    const forms = [];
    (window.QC && QC.glossary || []).forEach((g) => [g.es, ...(g.alias || [])].forEach((f) => forms.push([f, g])));
    if (!forms.length) return null;
    forms.sort((a, b) => b[0].length - a[0].length);
    const map = new Map(forms.map(([f, g]) => [normTxt(f), g]));
    const pat = forms.map(([f]) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    return { map, re: new RegExp(`(?<![\\p{L}\\p{N}_])(${pat})(?:s|es)?(?![\\p{L}\\p{N}_])`, 'giu') };
  }
  const SKIP = 'a, button, code, pre, h1, h2, h3, h4, .codebox, .gate, svg, .mat, .ket-out, .eq, .term, .tt, input, textarea, select, label, .tag, th, .breadcrumb, .opt, .quick, figure, .no-gloss, .math, .en, .ficha-head';
  /** Recorre el texto de root y envuelve la primera aparición de cada término del glosario. */
  function glossify(root, { max = 45 } = {}) {
    if (!root) return 0;
    gloss = gloss || buildGloss();
    if (!gloss) return 0;
    const used = new Set();
    let count = 0;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeValue.trim().length > 2 && !(n.parentElement && n.parentElement.closest(SKIP)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (count >= max) break;
      const text = node.nodeValue;
      gloss.re.lastIndex = 0;
      let m, last = 0;
      const frag = document.createDocumentFragment();
      while ((m = gloss.re.exec(text)) && count < max) {
        const g = gloss.map.get(normTxt(m[1]));
        if (!g || used.has(g)) continue;
        used.add(g); count++;
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const span = document.createElement('span');
        span.className = 'term'; span.tabIndex = 0; span.textContent = m[0];
        span.dataset.tipTitle = `${g.es} · ${g.en}`;
        span.dataset.tip = g.simple || g.def;
        if (g.simple) span.dataset.tipMore = 'Técnico: ' + g.def;
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      if (last > 0) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
    }
    return count;
  }

  // ---------- Ventana modal accesible ----------
  let modalClose = null;
  /** Abre un diálogo. Se cierra con Esc, ✕, clic fuera o al cambiar de página. Devuelve el elemento .modal. */
  function modal(title, html, { cls = '' } = {}) {
    if (modalClose) modalClose();
    hideTip();
    const prev = document.activeElement;
    const back = document.createElement('div');
    back.className = 'modal-back';
    back.innerHTML = `<div class="modal ${cls}" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabindex="-1">
      <div class="modal-head"><h2 id="modalTitle">${title}</h2><button type="button" class="modal-x" aria-label="Cerrar" title="Cerrar (Esc)">✕</button></div>
      <div class="modal-body">${html}</div>
      <div class="modal-foot"><button type="button" class="btn btn-primary" data-close>Entendido</button></div></div>`;
    document.body.appendChild(back);
    document.body.classList.add('modal-open');
    const box = back.querySelector('.modal');
    const focusables = () => [...box.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex="0"]')].filter((x) => !x.disabled);
    function onKey(e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      else if (e.key === 'Tab') {
        const f = focusables(); if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    let closed = false;
    function close() {
      if (closed) return; closed = true;
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('hashchange', close);
      back.classList.add('closing');
      document.body.classList.remove('modal-open');
      setTimeout(() => back.remove(), 160);
      modalClose = null;
      hideTip();
      if (prev && prev.focus && document.contains(prev)) prev.focus();
    }
    back.addEventListener('click', (e) => {
      if (e.target === back || e.target.closest('.modal-x, [data-close]')) close();
      else if (e.target.closest('a[href^="#"]')) close(); // un enlace interno cierra el diálogo
    });
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('hashchange', close);
    modalClose = close;
    requestAnimationFrame(() => back.classList.add('show'));
    (box.querySelector('[data-close]') || box).focus();
    return box;
  }

  // ---------- Botones de ayuda "ℹ️ ¿Qué tengo que hacer?" ----------
  function helpBtn(key, label = '¿Qué tengo que hacer?', cls = '') {
    return `<button type="button" class="btn btn-sm help-btn ${cls}" data-help="${esc(key)}" aria-haspopup="dialog" title="Instrucciones paso a paso">ℹ️<span>${esc(label)}</span></button>`;
  }
  function helpHTML(h) {
    const list = (a, tag = 'ul') => `<${tag}>${a.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
    const meta = [h.nivel && `<span class="tag">📶 ${h.nivel}</span>`, h.tiempo && `<span class="tag">⏱ ${h.tiempo}</span>`, h.xp && h.xp !== '—' && `<span class="tag lv1">⭐ ${h.xp}</span>`].filter(Boolean).join('');
    return `<div class="help-panel">
      ${h.intro ? `<p class="help-intro">${h.intro}</p>` : ''}
      ${meta ? `<div class="help-meta">${meta}</div>` : ''}
      ${h.obj ? `<section class="help-sec obj"><h4>🎯 Objetivo</h4><p>${h.obj}</p></section>` : ''}
      ${h.pasos ? `<section class="help-sec"><h4>👣 Pasos</h4>${list(h.pasos, 'ol')}</section>` : ''}
      ${h.ok ? `<section class="help-sec ok"><h4>✅ ¿Cómo sé que lo hice bien?</h4><p>${h.ok}</p></section>` : ''}
      ${h.tips && h.tips.length ? `<section class="help-sec tips"><h4>💡 Consejos</h4>${list(h.tips)}</section>` : ''}
      ${h.extra ? `<section class="help-sec">${h.extra}</section>` : ''}
    </div>`;
  }
  function showHelp(key) {
    const h = window.QC && QC.helpFor ? QC.helpFor(key) : null;
    if (!h) { toast('No hay ayuda para esta sección todavía.'); return; }
    const box = modal('ℹ️ ' + esc(h.t), helpHTML(h), { cls: 'help-modal' });
    glossify(box.querySelector('.modal-body'), { max: 12 });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-help]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    showHelp(b.dataset.help);
  });

  // ---------- Pequeño helper DOM ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  window.UI = { esc, highlight, code, mat, frac, s2, ket, bra, phaseColor, toast, bars, bloch, circuitSVG, packOps, encodeCircuit, decodeCircuit, opsToComposer, miniCircuit, setHashQuiet, tt, glossify, normTxt, modal, helpBtn, showHelp, $, $$ };
})();
