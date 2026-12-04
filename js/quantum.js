/* =====================================================================
 * quantum.js — Motor de simulación cuántica (vector de estado)
 * ---------------------------------------------------------------------
 * Convención (igual que Qiskit): el qubit 0 es el bit MENOS significativo.
 * Un estado de 3 qubits |q2 q1 q0⟩ se guarda en el índice q2·4 + q1·2 + q0.
 * Funciona en el navegador (window.Q) y en Node.js (module.exports).
 * ===================================================================== */
(function (root) {
  'use strict';

  const SQ = Math.SQRT1_2; // 1/√2
  const PI = Math.PI;

  // ---------- Números complejos mínimos: [re, im] ----------
  const C = {
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    exp: (theta) => [Math.cos(theta), Math.sin(theta)], // e^{iθ}
    abs2: (a) => a[0] * a[0] + a[1] * a[1],
    fmt(a, d = 3) {
      const r = +a[0].toFixed(d), i = +a[1].toFixed(d);
      if (Math.abs(i) < 1e-9) return `${r}`;
      if (Math.abs(r) < 1e-9) return `${i === 1 ? '' : i === -1 ? '-' : i}i`;
      return `${r} ${i < 0 ? '−' : '+'} ${Math.abs(i)}i`;
    },
  };

  // ---------- Matrices de compuertas de 1 qubit ----------
  // Cada matriz: [[m00, m01], [m10, m11]] con entradas complejas [re, im]
  const M = {
    id: () => [[[1, 0], [0, 0]], [[0, 0], [1, 0]]],
    x: () => [[[0, 0], [1, 0]], [[1, 0], [0, 0]]],
    y: () => [[[0, 0], [0, -1]], [[0, 1], [0, 0]]],
    z: () => [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]],
    h: () => [[[SQ, 0], [SQ, 0]], [[SQ, 0], [-SQ, 0]]],
    s: () => [[[1, 0], [0, 0]], [[0, 0], [0, 1]]],
    sdg: () => [[[1, 0], [0, 0]], [[0, 0], [0, -1]]],
    t: () => [[[1, 0], [0, 0]], [[0, 0], C.exp(PI / 4)]],
    tdg: () => [[[1, 0], [0, 0]], [[0, 0], C.exp(-PI / 4)]],
    sx: () => [[[0.5, 0.5], [0.5, -0.5]], [[0.5, -0.5], [0.5, 0.5]]],
    sxdg: () => [[[0.5, -0.5], [0.5, 0.5]], [[0.5, 0.5], [0.5, -0.5]]],
    rx: (t) => { const c = Math.cos(t / 2), s = Math.sin(t / 2); return [[[c, 0], [0, -s]], [[0, -s], [c, 0]]]; },
    ry: (t) => { const c = Math.cos(t / 2), s = Math.sin(t / 2); return [[[c, 0], [-s, 0]], [[s, 0], [c, 0]]]; },
    rz: (t) => [[C.exp(-t / 2), [0, 0]], [[0, 0], C.exp(t / 2)]],
    p: (l) => [[[1, 0], [0, 0]], [[0, 0], C.exp(l)]],
    u: (th, ph, la) => {
      const c = Math.cos(th / 2), s = Math.sin(th / 2);
      return [
        [[c, 0], C.mul([-s, 0], C.exp(la))],
        [C.mul([s, 0], C.exp(ph)), C.mul([c, 0], C.exp(ph + la))],
      ];
    },
  };
  M.u3 = M.u;
  M.u1 = M.p;
  M.u2 = (ph, la) => M.u(PI / 2, ph, la);

  // ---------- Catálogo de compuertas (metadatos para la UI) ----------
  // base: compuerta de 1 qubit que se aplica; nc: nº de controles; np: nº de parámetros
  const GATES = {
    id:  { label: 'I',  np: 0, cat: 'pauli', name: 'Identidad', desc: 'No hace nada. Útil como "espera".' },
    x:   { label: 'X',  np: 0, cat: 'pauli', name: 'Pauli-X (NOT)', desc: 'Invierte |0⟩ ↔ |1⟩. Rotación de 180° sobre el eje X.' },
    y:   { label: 'Y',  np: 0, cat: 'pauli', name: 'Pauli-Y', desc: 'Invierte el bit y añade fase i. Rotación de 180° sobre Y.' },
    z:   { label: 'Z',  np: 0, cat: 'pauli', name: 'Pauli-Z', desc: 'Cambia el signo de |1⟩ (fase π). Rotación de 180° sobre Z.' },
    h:   { label: 'H',  np: 0, cat: 'h', name: 'Hadamard', desc: 'Crea superposición: |0⟩→|+⟩, |1⟩→|−⟩.' },
    s:   { label: 'S',  np: 0, cat: 'phase', name: 'S (√Z)', desc: 'Fase de 90° (i) sobre |1⟩.' },
    sdg: { label: 'S†', np: 0, cat: 'phase', name: 'S-daga', desc: 'Inversa de S: fase −90°.' },
    t:   { label: 'T',  np: 0, cat: 'phase', name: 'T (π/8)', desc: 'Fase de 45° sobre |1⟩. Clave para la universalidad.' },
    tdg: { label: 'T†', np: 0, cat: 'phase', name: 'T-daga', desc: 'Inversa de T: fase −45°.' },
    sx:  { label: '√X', np: 0, cat: 'pauli', name: 'Raíz de X', desc: 'Media NOT. Dos seguidas = X. Nativa en IBM.' },
    sxdg:{ label: '√X†', np: 0, cat: 'pauli', name: 'Raíz de X daga', desc: 'Inversa de √X.' },
    rx:  { label: 'RX', np: 1, cat: 'rot', name: 'Rotación X', desc: 'Gira θ radianes alrededor del eje X.' },
    ry:  { label: 'RY', np: 1, cat: 'rot', name: 'Rotación Y', desc: 'Gira θ alrededor de Y. Solo amplitudes reales.' },
    rz:  { label: 'RZ', np: 1, cat: 'rot', name: 'Rotación Z', desc: 'Gira θ alrededor de Z (cambia la fase relativa).' },
    p:   { label: 'P',  np: 1, cat: 'phase', name: 'Fase P(λ)', desc: 'Añade fase e^{iλ} a |1⟩.' },
    u:   { label: 'U',  np: 3, cat: 'rot', name: 'U(θ,φ,λ)', desc: 'Compuerta general de 1 qubit.' },
  };
  // Alias multi-qubit de OpenQASM → (base, nº controles)
  const MULTI = {
    cx: ['x', 1], cnot: ['x', 1], cy: ['y', 1], cz: ['z', 1], ch: ['h', 1],
    cp: ['p', 1], cu1: ['p', 1], crx: ['rx', 1], cry: ['ry', 1], crz: ['rz', 1], cu3: ['u', 1], cu: ['u', 1],
    csx: ['sx', 1], ccx: ['x', 2], toffoli: ['x', 2], ccz: ['z', 2], c3x: ['x', 3],
    swap: ['swap', 0], cswap: ['swap', 1], fredkin: ['swap', 1],
  };

  // Compuertas de 2 qubits que se expanden en compuertas básicas (macro → lista de ops)
  // Cada entrada: [nº parámetros, (p, a, b) => [[g, targets, controls, params], …]]
  const rzzOps = (t, a, b) => [['x', [b], [a], []], ['rz', [b], [], [t]], ['x', [b], [a], []]];
  const MACROS = {
    rzz: [1, ([t], a, b) => rzzOps(t, a, b)],
    rxx: [1, ([t], a, b) => [['h', [a], [], []], ['h', [b], [], []], ...rzzOps(t, a, b), ['h', [a], [], []], ['h', [b], [], []]]],
    ryy: [1, ([t], a, b) => [['rx', [a], [], [PI / 2]], ['rx', [b], [], [PI / 2]], ...rzzOps(t, a, b), ['rx', [a], [], [-PI / 2]], ['rx', [b], [], [-PI / 2]]]],
    rzx: [1, ([t], a, b) => [['h', [b], [], []], ...rzzOps(t, a, b), ['h', [b], [], []]]],
    iswap: [0, (_, a, b) => [['s', [a], [], []], ['s', [b], [], []], ['h', [a], [], []], ['x', [b], [a], []], ['x', [a], [b], []], ['h', [b], [], []]]],
    dcx: [0, (_, a, b) => [['x', [b], [a], []], ['x', [a], [b], []]]],
    // ECR (echoed cross-resonance, nativa en IBM) = RZX(π/4) · X(a) · RZX(−π/4)
    ecr: [0, (_, a, b) => [['h', [b], [], []], ...rzzOps(PI / 4, a, b), ['h', [b], [], []], ['x', [a], [], []], ['h', [b], [], []], ...rzzOps(-PI / 4, a, b), ['h', [b], [], []]]],
  };

  function matrixFor(g, params = []) {
    const f = M[g];
    if (!f) throw new Error(`Compuerta desconocida: "${g}"`);
    return f(...params);
  }

  // ---------- Simulador ----------
  class Simulator {
    constructor(n) {
      if (n < 1 || n > 14) throw new Error('El simulador admite entre 1 y 14 qubits.');
      this.n = n;
      this.dim = 1 << n;
      this.re = new Float64Array(this.dim);
      this.im = new Float64Array(this.dim);
      this.re[0] = 1; // |00…0⟩
    }
    clone() {
      const s = new Simulator(this.n);
      s.re.set(this.re); s.im.set(this.im);
      return s;
    }
    setAmplitudes(amps) { // amps: array de [re, im]
      for (let i = 0; i < this.dim; i++) { this.re[i] = amps[i][0]; this.im[i] = amps[i][1]; }
      return this;
    }
    amplitudes() {
      const out = [];
      for (let i = 0; i < this.dim; i++) out.push([this.re[i], this.im[i]]);
      return out;
    }
    probabilities() {
      const p = new Float64Array(this.dim);
      for (let i = 0; i < this.dim; i++) p[i] = this.re[i] ** 2 + this.im[i] ** 2;
      return p;
    }

    /** Aplica una matriz 2×2 al qubit `t`, condicionada a que todos los `controls` estén en |1⟩. */
    apply(m, t, controls = []) {
      let cmask = 0;
      for (const c of controls) {
        if (c === t) throw new Error('Un qubit no puede ser control y objetivo a la vez.');
        cmask |= 1 << c;
      }
      const bit = 1 << t;
      const [a, b] = m[0], [c, d] = m[1];
      const re = this.re, im = this.im;
      for (let i = 0; i < this.dim; i++) {
        if (i & bit) continue;
        if ((i & cmask) !== cmask) continue;
        const j = i | bit;
        const xr = re[i], xi = im[i], yr = re[j], yi = im[j];
        re[i] = a[0] * xr - a[1] * xi + b[0] * yr - b[1] * yi;
        im[i] = a[0] * xi + a[1] * xr + b[0] * yi + b[1] * yr;
        re[j] = c[0] * xr - c[1] * xi + d[0] * yr - d[1] * yi;
        im[j] = c[0] * xi + c[1] * xr + d[0] * yi + d[1] * yr;
      }
      return this;
    }
    gate(name, t, params = [], controls = []) { return this.apply(matrixFor(name, params), t, controls); }

    swap(a, b, controls = []) {
      let cmask = 0;
      for (const c of controls) cmask |= 1 << c;
      const ba = 1 << a, bb = 1 << b;
      for (let i = 0; i < this.dim; i++) {
        // recorre los pares con a=1, b=0 e intercambia con a=0, b=1
        if ((i & ba) && !(i & bb) && (i & cmask) === cmask) {
          const j = (i & ~ba) | bb;
          [this.re[i], this.re[j]] = [this.re[j], this.re[i]];
          [this.im[i], this.im[j]] = [this.im[j], this.im[i]];
        }
      }
      return this;
    }

    /** Probabilidad de medir 1 en el qubit q. */
    probOne(q) {
      let p = 0; const bit = 1 << q;
      for (let i = 0; i < this.dim; i++) if (i & bit) p += this.re[i] ** 2 + this.im[i] ** 2;
      return p;
    }

    /** Mide el qubit q (colapsa el estado). Devuelve 0 o 1. */
    measure(q, rng = Math.random) {
      const p1 = this.probOne(q);
      const r = rng() < p1 ? 1 : 0;
      this.collapse(q, r);
      return r;
    }
    /** Fuerza el resultado `r` en el qubit q y renormaliza. */
    collapse(q, r) {
      const bit = 1 << q;
      let norm = 0;
      for (let i = 0; i < this.dim; i++) {
        const isOne = (i & bit) ? 1 : 0;
        if (isOne !== r) { this.re[i] = 0; this.im[i] = 0; }
        else norm += this.re[i] ** 2 + this.im[i] ** 2;
      }
      const k = norm > 0 ? 1 / Math.sqrt(norm) : 0;
      for (let i = 0; i < this.dim; i++) { this.re[i] *= k; this.im[i] *= k; }
      return this;
    }
    reset(q) {
      const r = this.measure(q);
      if (r === 1) this.gate('x', q);
      return this;
    }

    /** Vector de Bloch del qubit q (traza parcial). Devuelve {x, y, z, purity}. */
    bloch(q) {
      const bit = 1 << q;
      let r00 = 0, r11 = 0, r01r = 0, r01i = 0;
      for (let i = 0; i < this.dim; i++) {
        if (i & bit) continue;
        const j = i | bit;
        const ar = this.re[i], ai = this.im[i], br = this.re[j], bi = this.im[j];
        r00 += ar * ar + ai * ai;
        r11 += br * br + bi * bi;
        // ρ01 += a · conj(b)
        r01r += ar * br + ai * bi;
        r01i += ai * br - ar * bi;
      }
      const x = 2 * r01r, y = -2 * r01i, z = r00 - r11;
      return { x, y, z, purity: Math.sqrt(x * x + y * y + z * z) };
    }

    /** Cadena tipo "0.707|00⟩ + 0.707|11⟩". */
    ket(d = 3) { return ketString(this.amplitudes(), this.n, d); }
  }

  function bits(i, n) { return i.toString(2).padStart(n, '0'); }

  function ketString(amps, n, d = 3) {
    const parts = [];
    amps.forEach((a, i) => {
      if (C.abs2(a) < 1e-8) return;
      parts.push({ a, k: bits(i, n) });
    });
    if (!parts.length) return '0';
    return parts.map(({ a, k }, idx) => {
      let coef = C.fmt(a, d);
      const isComplex = Math.abs(a[0]) > 1e-9 && Math.abs(a[1]) > 1e-9;
      if (isComplex) coef = `(${coef})`;
      let sign = '';
      if (idx === 0 && !isComplex && coef.startsWith('-')) coef = '−' + coef.slice(1);
      if (idx > 0) {
        if (!isComplex && coef.startsWith('-')) { sign = ' − '; coef = coef.slice(1); }
        else sign = ' + ';
      }
      if (coef === '1') coef = ''; else if (coef === '-1' || coef === '−1') coef = '−';
      return `${sign}${coef}|${k}⟩`;
    }).join('');
  }

  /** |⟨a|b⟩|² — fidelidad entre dos vectores (ignora la fase global). */
  function fidelity(a, b) {
    let r = 0, i = 0;
    for (let k = 0; k < a.length; k++) {
      // conj(a)·b
      r += a[k][0] * b[k][0] + a[k][1] * b[k][1];
      i += a[k][0] * b[k][1] - a[k][1] * b[k][0];
    }
    return r * r + i * i;
  }

  // ---------- Circuitos ----------
  // op: { g, t:[objetivos], c:[controles], p:[parámetros], cb:[bits clásicos], cond:{bits:[...], val} }
  function applyOp(sim, op, cbits, rng) {
    if (op.cond) {
      let v = 0;
      op.cond.bits.forEach((b, k) => { if (cbits[b]) v |= 1 << k; });
      if (v !== op.cond.val) return;
    }
    const c = op.c || [];
    switch (op.g) {
      case 'barrier': return;
      case 'measure': op.t.forEach((q, k) => { cbits[op.cb[k]] = sim.measure(q, rng); }); return;
      case 'reset': op.t.forEach((q) => sim.reset(q)); return;
      case 'swap': sim.swap(op.t[0], op.t[1], c); return;
      default: sim.gate(op.g, op.t[0], op.p || [], c);
    }
  }

  function needsPerShot(ops) {
    const measured = new Set();
    for (const op of ops) {
      if (op.g === 'reset' || op.cond) return true;
      const touched = [...(op.t || []), ...(op.c || [])];
      if (op.g === 'measure') { op.t.forEach((q) => measured.add(q)); continue; }
      if (op.g === 'barrier') continue;
      if (touched.some((q) => measured.has(q))) return true;
    }
    return false;
  }

  /**
   * Ejecuta un circuito.
   * circuit = { n, nc, ops }
   * Devuelve { state (Simulator antes de medir, si es determinista), counts, shots }
   */
  function run(circuit, shots = 1024, rng = Math.random) {
    const { n, ops } = circuit;
    const nc = circuit.nc || 0;
    const measureOps = ops.filter((o) => o.g === 'measure');
    const counts = {};
    const key = (cb) => cb.slice().reverse().map((b) => b ? '1' : '0').join('');

    if (!needsPerShot(ops)) {
      // Camino rápido: un único vector de estado + muestreo
      const sim = new Simulator(n);
      for (const op of ops) if (op.g !== 'measure') applyOp(sim, op, [], rng);
      const probs = sim.probabilities();
      const cdf = []; let acc = 0;
      for (let i = 0; i < probs.length; i++) { acc += probs[i]; cdf.push(acc); }
      for (let s = 0; s < shots; s++) {
        const r = rng() * acc;
        let lo = 0, hi = cdf.length - 1;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (cdf[mid] < r) lo = mid + 1; else hi = mid; }
        let k;
        if (measureOps.length && nc > 0) {
          const cb = new Array(nc).fill(0);
          measureOps.forEach((o) => o.t.forEach((q, j) => { cb[o.cb[j]] = (lo >> q) & 1; }));
          k = key(cb);
        } else k = bits(lo, n);
        counts[k] = (counts[k] || 0) + 1;
      }
      return { state: sim, counts, shots, deterministic: true };
    }

    // Camino general: se simula cada disparo (medidas a mitad de circuito, reset, if)
    let last = null;
    for (let s = 0; s < shots; s++) {
      const sim = new Simulator(n);
      const cb = new Array(Math.max(nc, 1)).fill(0);
      for (const op of ops) applyOp(sim, op, cb, rng);
      const k = nc > 0 ? key(cb) : bits(sampleIndex(sim, rng), n);
      counts[k] = (counts[k] || 0) + 1;
      last = sim;
    }
    return { state: last, counts, shots, deterministic: false };
  }

  function sampleIndex(sim, rng = Math.random) {
    const p = sim.probabilities(); let r = rng(), i = 0;
    for (; i < p.length - 1; i++) { r -= p[i]; if (r <= 0) break; }
    return i;
  }

  /** Vector de estado final (ignora medidas). */
  function statevector(circuit) {
    const sim = new Simulator(circuit.n);
    for (const op of circuit.ops) if (op.g !== 'measure' && op.g !== 'reset' && !op.cond) applyOp(sim, op, [], Math.random);
    return sim;
  }

  // ---------- Evaluador de expresiones (pi/2, -3*pi/4, 0.5…) ----------
  function evalExpr(src) {
    const s = String(src).replace(/\s+/g, '').replace(/π/g, 'pi');
    let i = 0;
    const peek = () => s[i];
    function num() {
      if (s.startsWith('pi', i)) { i += 2; return PI; }
      const fn = /^(sin|cos|tan|sqrt|exp|ln)\(/.exec(s.slice(i));
      if (fn) { i += fn[1].length; const v = factor(); return Math[fn[1] === 'ln' ? 'log' : fn[1]](v); }
      const m = /^\d*\.?\d+(e[+-]?\d+)?/i.exec(s.slice(i));
      if (!m) throw new Error(`Expresión inválida cerca de "${s.slice(i) || 'fin'}"`);
      i += m[0].length; return parseFloat(m[0]);
    }
    function factor() {
      if (peek() === '-') { i++; return -factor(); }
      if (peek() === '+') { i++; return factor(); }
      if (peek() === '(') { i++; const v = expr(); if (s[i] !== ')') throw new Error('Falta ")"'); i++; return v; }
      return num();
    }
    function power() { let v = factor(); while (peek() === '^') { i++; v = v ** factor(); } return v; }
    function term() {
      let v = power();
      while (peek() === '*' || peek() === '/') { const o = s[i++]; const r = power(); v = o === '*' ? v * r : v / r; }
      return v;
    }
    function expr() {
      let v = term();
      while (peek() === '+' || peek() === '-') { const o = s[i++]; const r = term(); v = o === '+' ? v + r : v - r; }
      return v;
    }
    const v = expr();
    if (i !== s.length) throw new Error(`Expresión inválida: "${src}"`);
    return v;
  }

  // ---------- Parser de OpenQASM 2.0 (subconjunto amplio) ----------
  function parseQASM(code) {
    const clean = code.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const stmts = clean.split(';').map((s) => s.trim()).filter(Boolean);
    const qregs = {}, cregs = {};
    let nq = 0, ncb = 0;
    const ops = [];

    const lineOf = (st) => {
      const idx = code.indexOf(st.split(/\s+/)[0]);
      return idx < 0 ? '?' : code.slice(0, idx).split('\n').length;
    };

    function resolve(arg, regs, kind) {
      const m = /^([a-zA-Z_]\w*)(?:\[(\d+)\])?$/.exec(arg.trim());
      if (!m) throw new Error(`Argumento inválido: "${arg}"`);
      const reg = regs[m[1]];
      if (!reg) throw new Error(`Registro ${kind} no declarado: "${m[1]}"`);
      if (m[2] === undefined) return Array.from({ length: reg.size }, (_, k) => reg.off + k);
      const k = +m[2];
      if (k >= reg.size) throw new Error(`Índice fuera de rango: ${arg} (tamaño ${reg.size})`);
      return [reg.off + k];
    }

    for (let st of stmts) {
      try {
        if (/^OPENQASM/i.test(st) || /^include/.test(st)) continue;
        let cond = null;
        const ifm = /^if\s*\(\s*([a-zA-Z_]\w*)\s*==\s*(\d+)\s*\)\s*([\s\S]*)$/.exec(st);
        if (ifm) {
          const reg = cregs[ifm[1]];
          if (!reg) throw new Error(`Registro clásico no declarado: ${ifm[1]}`);
          cond = { bits: Array.from({ length: reg.size }, (_, k) => reg.off + k), val: +ifm[2] };
          st = ifm[3].trim();
        }
        let m;
        if ((m = /^qreg\s+([a-zA-Z_]\w*)\s*\[(\d+)\]$/.exec(st))) { qregs[m[1]] = { off: nq, size: +m[2] }; nq += +m[2]; continue; }
        if ((m = /^creg\s+([a-zA-Z_]\w*)\s*\[(\d+)\]$/.exec(st))) { cregs[m[1]] = { off: ncb, size: +m[2] }; ncb += +m[2]; continue; }
        if ((m = /^measure\s+(.+?)\s*->\s*(.+)$/.exec(st))) {
          const q = resolve(m[1], qregs, 'cuántico'), c = resolve(m[2], cregs, 'clásico');
          if (q.length !== c.length) throw new Error('measure: tamaños distintos');
          ops.push({ g: 'measure', t: q, cb: c, cond });
          continue;
        }
        if (/^gate\s/.test(st) || /^opaque\s/.test(st)) throw new Error('Las definiciones "gate" personalizadas no están soportadas en este simulador.');
        if ((m = /^([a-zA-Z_]\w*)\s*(?:\(([^)]*)\))?\s*(.*)$/.exec(st))) {
          const name = m[1].toLowerCase();
          const params = m[2] !== undefined && m[2].trim() !== '' ? m[2].split(',').map(evalExpr) : [];
          const args = m[3] ? m[3].split(',').map((a) => resolve(a, qregs, 'cuántico')) : [];
          if (name === 'barrier') { ops.push({ g: 'barrier', t: args.flat() }); continue; }
          if (name === 'reset') { ops.push({ g: 'reset', t: args.flat(), cond }); continue; }
          if (MACROS[name]) {
            const [np, expand] = MACROS[name];
            if (args.length !== 2) throw new Error(`"${name}" necesita 2 argumento(s)`);
            if (params.length !== np) throw new Error(`"${name}" necesita ${np} parámetro(s)`);
            const len = Math.max(...args.map((a) => a.length));
            for (let k = 0; k < len; k++) {
              const [a, b] = args.map((x) => (x.length === 1 ? x[0] : x[k]));
              if (a === b) throw new Error(`"${name}": qubits repetidos`);
              for (const [g, t, c, p] of expand(params, a, b)) ops.push({ g, t, c, p, cond, macro: name });
            }
            continue;
          }
          let base = name, nctrl = 0;
          if (MULTI[name]) [base, nctrl] = MULTI[name];
          else if (!M[name]) throw new Error(`Compuerta desconocida: "${name}"`);
          const needT = base === 'swap' ? 2 : 1;
          if (args.length !== nctrl + needT) throw new Error(`"${name}" necesita ${nctrl + needT} argumento(s)`);
          const np = base === 'swap' ? 0 : M[base].length;
          if (params.length !== np) throw new Error(`"${name}" necesita ${np} parámetro(s)`);
          // Difusión (broadcast): h q; aplica a cada qubit del registro
          const len = Math.max(...args.map((a) => a.length));
          for (let k = 0; k < len; k++) {
            const pick = args.map((a) => a.length === 1 ? a[0] : a[k]);
            const c = pick.slice(0, nctrl), t = pick.slice(nctrl);
            if (new Set(pick).size !== pick.length) throw new Error(`"${name}": qubits repetidos`);
            ops.push({ g: base, t, c, p: params, cond });
          }
          continue;
        }
        throw new Error(`No entiendo: "${st}"`);
      } catch (e) {
        e.message = `Línea ${lineOf(st)}: ${e.message}`;
        throw e;
      }
    }
    if (nq === 0) throw new Error('Declara al menos un registro: qreg q[2];');
    if (nq > 12) throw new Error('Máximo 12 qubits en el navegador.');
    return { n: nq, nc: ncb, ops, qregs, cregs };
  }

  // ---------- Exportadores ----------
  const fmtP = (v) => {
    const r = v / PI;
    for (const d of [1, 2, 3, 4, 6, 8, 12, 16]) {
      const k = r * d;
      if (Math.abs(k - Math.round(k)) < 1e-9) {
        const num = Math.round(k);
        if (num === 0) return '0';
        const top = num === 1 ? 'pi' : num === -1 ? '-pi' : `${num}*pi`;
        return d === 1 ? top : `${top}/${d}`;
      }
    }
    return +v.toFixed(6) + '';
  };

  function toQASM(circ) {
    const L = ['OPENQASM 2.0;', 'include "qelib1.inc";', `qreg q[${circ.n}];`, `creg c[${circ.nc || circ.n}];`];
    for (const op of circ.ops) {
      const c = op.c || [];
      const par = op.p && op.p.length ? `(${op.p.map(fmtP).join(',')})` : '';
      if (op.g === 'measure') { op.t.forEach((q, k) => L.push(`measure q[${q}] -> c[${op.cb[k]}];`)); continue; }
      if (op.g === 'barrier') { L.push(`barrier ${op.t.map((q) => `q[${q}]`).join(',')};`); continue; }
      let name = op.g;
      if (c.length === 1) name = { x: 'cx', y: 'cy', z: 'cz', h: 'ch', p: 'cp', rx: 'crx', ry: 'cry', rz: 'crz', swap: 'cswap', sx: 'csx', u: 'cu3' }[op.g] || null;
      else if (c.length === 2) name = { x: 'ccx', z: 'ccz' }[op.g] || null;
      else if (c.length > 2) name = null;
      if (!name) { L.push(`// (no exportable a QASM 2: ${op.g} con ${c.length} controles)`); continue; }
      L.push(`${name}${par} ${[...c, ...op.t].map((q) => `q[${q}]`).join(',')};`);
    }
    return L.join('\n');
  }

  function toQiskit(circ) {
    const nc = circ.nc || circ.n;
    const L = [
      'from qiskit import QuantumCircuit',
      'from qiskit.quantum_info import Statevector',
      'from qiskit_aer import AerSimulator  # pip install qiskit qiskit-aer',
      'from numpy import pi',
      '',
      `qc = QuantumCircuit(${circ.n}, ${nc})`,
    ];
    let hasMeasure = false;
    for (const op of circ.ops) {
      const c = op.c || [];
      const par = op.p && op.p.length ? op.p.map(fmtP).join(', ') + ', ' : '';
      if (op.g === 'measure') { hasMeasure = true; L.push(`qc.measure(${JSON.stringify(op.t)}, ${JSON.stringify(op.cb)})`); continue; }
      if (op.g === 'barrier') { L.push('qc.barrier()'); continue; }
      if (op.g === 'swap') {
        L.push(c.length ? `qc.cswap(${c[0]}, ${op.t[0]}, ${op.t[1]})` : `qc.swap(${op.t[0]}, ${op.t[1]})`); continue;
      }
      if (c.length === 0) { L.push(`qc.${op.g}(${par}${op.t[0]})`); continue; }
      if (c.length === 1) {
        const nm = { x: 'cx', y: 'cy', z: 'cz', h: 'ch', p: 'cp', rx: 'crx', ry: 'cry', rz: 'crz', s: 'cs', sdg: 'csdg', sx: 'csx', u: 'cu' }[op.g];
        if (nm && op.g !== 'u') { L.push(`qc.${nm}(${par}${c[0]}, ${op.t[0]})`); continue; }
      }
      if (c.length === 2 && op.g === 'x') { L.push(`qc.ccx(${c[0]}, ${c[1]}, ${op.t[0]})`); continue; }
      if (op.g === 'x') { L.push(`qc.mcx(${JSON.stringify(c)}, ${op.t[0]})`); continue; }
      L.push(`# ${op.g} controlada por ${JSON.stringify(c)}: usa qc.append(Gate.control(${c.length}), ...)`);
    }
    L.push('', 'print(qc.draw())', '', '# Vector de estado (sin medidas)');
    L.push('print(Statevector.from_instruction(qc.remove_final_measurements(inplace=False)))');
    if (!hasMeasure) L.push('', 'qc.measure_all()  # medimos todos los qubits');
    L.push('', 'sim = AerSimulator()', 'counts = sim.run(qc, shots=1024).result().get_counts()', 'print(counts)');
    return L.join('\n');
  }

  // ---------- Utilidades extra ----------
  /** Convierte columnas del compositor a operaciones. columns[col][qubit] = null | {g, p} */
  function columnsToOps(columns, n) {
    const ops = [];
    for (const col of columns) {
      const controls = [], swaps = [], gates = [];
      for (let q = 0; q < n; q++) {
        const cell = col[q];
        if (!cell) continue;
        if (cell.g === 'ctrl') controls.push(q);
        else if (cell.g === 'swap') swaps.push(q);
        else if (cell.g === 'measure') ops.push({ g: 'measure', t: [q], cb: [q], _col: true });
        else gates.push({ q, cell });
      }
      for (const { q, cell } of gates) ops.push({ g: cell.g, t: [q], c: controls.slice(), p: cell.p || [] });
      if (swaps.length === 2) ops.push({ g: 'swap', t: swaps, c: controls.slice() });
    }
    // Las medidas del compositor se mueven al final para que el resultado sea determinista por columnas
    return ops;
  }

  const API = {
    C, M, GATES, MULTI, Simulator, run, statevector, parseQASM, toQASM, toQiskit,
    evalExpr, fidelity, ketString, bits, matrixFor, columnsToOps, fmtP, PI, SQ, MACROS,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.Q = API;
})(typeof window !== 'undefined' ? window : globalThis);
