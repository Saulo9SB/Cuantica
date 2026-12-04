/* =====================================================================
 * aprendizaje.js — Lógica pura (sin DOM) de las herramientas de aprendizaje:
 *   · Interpretar respuestas numéricas y de texto (ejercicios autocorregidos)
 *   · Verificar circuitos con restricciones (retos y ejercicios)
 *   · Repaso espaciado tipo Leitner (cajas 1–6)
 * Se prueba con node tests/contenido.test.js
 * ===================================================================== */
(function () {
  'use strict';
  const QC = (window.QC = window.QC || { modules: [], quizzes: {}, labs: {} });

  // ------------------------------------------------------------------ Respuestas numéricas
  /**
   * Convierte lo que escribe el alumno en un número.
   * Acepta: 0.5 · 0,5 · 1/2 · 50% · √3/2 · sqrt(3)/2 · pi/3 · π/3 · 60° · 2^3 · −1
   * opts.ang = 'rad' → "60°" se convierte a radianes (si no, el símbolo ° se ignora).
   */
  function parseNum(s, opts = {}) {
    let t = String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, '');
    if (!t) return NaN;
    // coma decimal (0,5) → punto, pero sin romper listas: solo si hay un único separador
    if (/^[^,]*,[^,]*$/.test(t) && !t.includes('.')) t = t.replace(',', '.');
    let pct = false, deg = false;
    if (t.endsWith('%')) { pct = true; t = t.slice(0, -1); }
    if (/[°º]$/.test(t)) { deg = true; t = t.slice(0, -1); }
    t = t.replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi')
      .replace(/√\(/g, 'sqrt(').replace(/√([0-9.]+)/g, 'sqrt($1)').replace(/\^/g, '**');
    // lista blanca: dígitos, operadores, paréntesis, notación científica, pi y sqrt
    if (!/^[0-9+\-*/().e]*$/.test(t.replace(/pi|sqrt/g, ''))) return NaN;
    t = t.replace(/(\d|\))(pi|sqrt)/g, '$1*$2').replace(/pi/g, '(Math.PI)').replace(/sqrt/g, 'Math.sqrt');
    let v;
    try { v = Function('"use strict";return (' + t + ');')(); } catch (e) { return NaN; }
    if (typeof v !== 'number' || !isFinite(v)) return NaN;
    if (pct) v /= 100;
    if (deg && opts.ang === 'rad') v = (v * Math.PI) / 180;
    return v;
  }
  /** ¿El valor v coincide con el esperado? exp puede ser número o lista de números válidos. */
  function matchNum(v, exp, opts = {}) {
    if (!isFinite(v)) return false;
    const list = Array.isArray(exp) ? exp : [exp];
    return list.some((e) => {
      const tol = opts.tol != null ? opts.tol : Math.max(0.005, 0.01 * Math.abs(e));
      if (Math.abs(v - e) <= tol) return true;
      // probabilidades: "75" se entiende como 75 %
      if (opts.prob && v > 1 && v <= 100 && Math.abs(v / 100 - e) <= tol) return true;
      return false;
    });
  }
  /** Normaliza respuestas de texto: "|001⟩" → "001", " Sí " → "si" */
  const normText = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s|⟩⟨()"'`,.;:]/g, '');

  /**
   * Corrige la respuesta de un ejercicio.
   * check = { campos: [[etiqueta, valor, opts]], textos: [[etiqueta, [válidas]]], preguntas: [{ p, o, a, multi }], rubrica: [...] }
   * ans   = { campos: [...strings], textos: [...strings], preguntas: [índice | [índices]], rubrica: [bool] }
   * Devuelve { ok, partes: { campos: [bool], textos: [bool], preguntas: [bool], rubrica: bool } }
   */
  function checkAnswer(check, ans) {
    const partes = {};
    let ok = true;
    if (check.campos) {
      partes.campos = check.campos.map(([, val, o = {}], i) => matchNum(parseNum(ans.campos && ans.campos[i], o), val, o));
      ok = ok && partes.campos.every(Boolean);
    }
    if (check.textos) {
      partes.textos = check.textos.map(([, val], i) => val.map(normText).includes(normText(ans.textos && ans.textos[i])));
      ok = ok && partes.textos.every(Boolean);
    }
    if (check.preguntas) {
      partes.preguntas = check.preguntas.map((q, i) => {
        const a = ans.preguntas && ans.preguntas[i];
        if (q.multi) { const s = [...(a || [])].sort().join(','); return s === [...q.a].sort().join(','); }
        return a === q.a;
      });
      ok = ok && partes.preguntas.every(Boolean);
    }
    if (check.rubrica) {
      partes.rubrica = check.rubrica.every((_, i) => ans.rubrica && ans.rubrica[i]);
      ok = ok && partes.rubrica;
    }
    return { ok, partes };
  }

  // ------------------------------------------------------------------ Verificación de circuitos
  /** Nombre de una operación del simulador: x con 1 control → "cx", z con 1 control → "cz", x con 2 → "ccx" */
  const opName = (o) => (o.g === 'measure' || o.g === 'barrier' || o.g === 'reset' ? o.g : 'c'.repeat((o.c || []).length) + o.g);
  const GATE_LABEL = { cx: 'CNOT', cz: 'CZ', ccx: 'Toffoli', swap: 'SWAP', sdg: 'S†', tdg: 'T†', sx: '√X' };
  const gateLabel = (nm) => GATE_LABEL[nm] || nm.toUpperCase();
  /**
   * Comprueba un circuito (lista de operaciones) frente a un objetivo:
   * goal = { target: amplitudes, maxPuertas?, permitidas?: ['rz','sx','x','cx'], conectividad?: 'lineal', requiere?: { cx: 2 }, medirTodos?: n }
   */
  function verifyGoal(goal, ops, n) {
    const gates = ops.filter((o) => !['measure', 'barrier', 'reset'].includes(o.g));
    const issues = [];
    if (goal.maxPuertas != null && gates.length > goal.maxPuertas) issues.push(`Usas ${gates.length} compuertas y el máximo es ${goal.maxPuertas}.`);
    if (goal.permitidas) {
      const bad = [...new Set(gates.map(opName).filter((nm) => !goal.permitidas.includes(nm)))];
      if (bad.length) issues.push(`Compuertas no permitidas aquí: ${bad.map(gateLabel).join(', ')}. Solo valen: ${goal.permitidas.map(gateLabel).join(', ')}.`);
    }
    if (goal.conectividad === 'lineal') {
      gates.forEach((o) => {
        const qs = [...(o.c || []), ...o.t];
        if (qs.length > 2) issues.push(`${gateLabel(opName(o))} usa ${qs.length} qubits: en este chip solo hay compuertas de 1 y 2 qubits.`);
        else if (qs.length === 2 && Math.abs(qs[0] - qs[1]) > 1) issues.push(`${gateLabel(opName(o))} entre q${qs[0]} y q${qs[1]}: no están conectados (solo vecinos: q0–q1, q1–q2…).`);
      });
    }
    if (goal.requiere) {
      Object.entries(goal.requiere).forEach(([nm, k]) => {
        const c = gates.filter((o) => opName(o) === nm).length;
        if (c < k) issues.push(`Debe usar al menos ${k} ${gateLabel(nm)} (llevas ${c}).`);
      });
    }
    if (goal.medirTodos) {
      const measured = new Set(ops.filter((o) => o.g === 'measure').flatMap((o) => o.t));
      if (measured.size < goal.medirTodos) issues.push(`Hay que medir los ${goal.medirTodos} qubits (mides ${measured.size}).`);
    }
    const sv = Q.statevector({ n, ops });
    const same = goal.target && goal.target.length === sv.dim;
    const f = same ? Q.fidelity(sv.amplitudes(), goal.target) : 0;
    // ¿las probabilidades ya coinciden? entonces solo falta un signo o una fase relativa
    const probs = sv.probabilities();
    const probsOk = same && goal.target.every(([re, im], i) => Math.abs(re * re + im * im - probs[i]) < 1e-6);
    return { ok: f > 0.999 && !issues.length, f, probsOk, issues: [...new Set(issues)], count: gates.length, sv };
  }

  /**
   * Estado objetivo de una solución de referencia, sin fase global (la primera amplitud
   * no nula se hace real y positiva) para que el texto sea legible: |+⟩ y no (0.5 − 0.5i)|0⟩ + …
   */
  function targetOf(n, sol) {
    const amps = Q.statevector(Q.parseQASM(`qreg q[${n}]; ${sol}`)).amplitudes();
    const a0 = amps.find(([re, im]) => re * re + im * im > 1e-9) || [1, 0];
    const ph = Math.atan2(a0[1], a0[0]), c = Math.cos(ph), s = Math.sin(ph);
    const clean = (x) => (Math.abs(x) < 1e-12 ? 0 : x);
    const target = amps.map(([re, im]) => [clean(re * c + im * s), clean(im * c - re * s)]);
    return { target, targetText: '|ψ⟩ = ' + Q.ketString(target, n, 3) };
  }

  // ------------------------------------------------------------------ Repaso espaciado (Leitner)
  // Caja 1 = repasar hoy; cada acierto sube de caja y aleja el próximo repaso.
  const DAY = 86400000;
  const INTERVALS = [0, 0, 1, 3, 7, 16, 35]; // días de espera al LLEGAR a la caja k (índice 1..6)
  const srs = {
    INTERVALS, DAY,
    /** Añade (o reinicia tras un fallo) una tarjeta: vuelve a la caja 1, para repasar hoy */
    add(state, key, now = Date.now()) {
      const c = state[key];
      if (c) { c.b = 1; c.due = now; c.l = (c.l || 0) + 1; }
      else state[key] = { b: 1, due: now, n: 0, l: 0, add: now };
      return state[key];
    },
    /** Califica un repaso: acierto → sube de caja; fallo → caja 1 */
    grade(state, key, ok, now = Date.now()) {
      const c = state[key] || srs.add(state, key, now);
      c.n = (c.n || 0) + 1;
      if (ok) { c.b = Math.min(6, (c.b || 1) + 1); c.due = now + INTERVALS[c.b] * DAY; }
      else { c.b = 1; c.due = now; c.l = (c.l || 0) + 1; }
      return c;
    },
    remove(state, key) { delete state[key]; },
    /** Claves pendientes (vencidas) ordenadas: primero las de caja más baja */
    due(state, now = Date.now()) {
      return Object.entries(state).filter(([, c]) => c.due <= now).sort((a, b) => a[1].b - b[1].b || a[1].due - b[1].due).map(([k]) => k);
    },
    /** Cuántas tarjetas hay en cada caja (1..6) y cuándo vence la próxima */
    stats(state, now = Date.now()) {
      const boxes = [0, 0, 0, 0, 0, 0, 0];
      let next = null;
      Object.values(state).forEach((c) => { boxes[c.b || 1]++; if (c.due > now && (next == null || c.due < next)) next = c.due; });
      return { boxes, total: Object.keys(state).length, due: srs.due(state, now).length, next };
    },
    /** Racha: días seguidos (hasta hoy o ayer) con al menos un repaso. log = { 'AAAA-MM-DD': n } */
    streak(log, now = Date.now()) {
      const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
      let t = now, k = 0;
      if (!log[key(t)]) t -= DAY; // si hoy aún no repasaste, la racha de ayer sigue viva
      while (log[key(t)]) { k++; t -= DAY; }
      return k;
    },
    dayKey(t = Date.now()) { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; },
  };

  QC.learn = { parseNum, matchNum, normText, checkAnswer, opName, gateLabel, verifyGoal, targetOf, srs };
})();
