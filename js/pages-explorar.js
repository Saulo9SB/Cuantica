/* =====================================================================
 * pages-explorar.js — Sección "Explorar" ampliada:
 *   glosario · historia · aplicaciones · recursos · progreso
 * Reemplaza las versiones simples de pages.js (se carga después).
 * Datos en js/content/explorar.js, extras.js y glosario.js.
 * ===================================================================== */
(function () {
  'use strict';
  const { esc, $, $$, code } = UI;
  const QC = window.QC;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const initials = (n) => n.split(/[\s,]+/).filter((w) => /^[A-ZÁÉÍÓÚ]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
  const dots = (n, max = 5) => `<span class="dots" aria-label="${n} de ${max}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
  const MADUREZ = ['', 'Exploratorio: solo investigación básica', 'Primeros experimentos y pilotos', 'Prototipos que funcionan en casos reales limitados', 'Productos comerciales disponibles', 'En uso hoy en el mundo real'];

  /* ================================================================ Glosario */
  QC.pages.glosario = (el, params) => {
    const G = QC.glossary, CATS = QC.glossaryCats || [];
    let mode = 'lista', idx = 0, deck = [], cat = params.get('cat') || '';
    el.innerHTML = `<div class="page-head"><h1>📚 Glosario español / inglés</h1></div>
      <p class="muted">${G.length} términos explicados de dos formas: <b>en simple</b> (sin fórmulas) y <b>técnico</b> (como lo dirías en un examen o una entrevista). En todo el curso, las <span class="term" tabindex="0" data-tip="Así se ven las palabras del glosario dentro de las lecciones. Pasa el ratón o tócalas.">palabras subrayadas</span> muestran esta definición al pasar el ratón.</p>
      <div class="card" style="padding:14px 18px">
        <div class="row"><input type="text" id="gq" placeholder="🔍 Buscar en español, inglés o en la definición…" style="flex:1;min-width:200px" value="${esc(params.get('q') || '')}">
          <button class="btn btn-sm" data-m="lista">📃 Lista</button><button class="btn btn-sm" data-m="tarjetas">🃏 Tarjetas de repaso</button></div>
        <div class="row" style="margin-top:10px" id="gcats"><button class="btn btn-sm" data-c="">Todas</button>${CATS.map((c) => `<button class="btn btn-sm" data-c="${esc(c)}">${esc(c)} <span class="muted">${G.filter((g) => g.cat === c).length}</span></button>`).join('')}</div>
      </div>
      <div id="gbody" style="margin-top:16px"></div>`;
    const inSrs = (g) => !!(QC.progress.srs && QC.progress.srs['g:' + g.es]);
    const filtered = () => {
      const q = norm($('#gq', el).value);
      return G.filter((g) => (!cat || g.cat === cat) && (!q || norm([g.es, g.en, g.def, g.simple, ...(g.alias || [])].join(' ')).includes(q)));
    };
    function draw() {
      $$('[data-m]', el).forEach((b) => b.classList.toggle('btn-primary', b.dataset.m === mode));
      $$('[data-c]', el).forEach((b) => b.classList.toggle('btn-primary', b.dataset.c === cat));
      const list = filtered();
      if (mode === 'lista') {
        // índice alfabético
        const letters = [...new Set(list.map((g) => norm(g.es)[0].toUpperCase()))];
        $('#gbody', el).innerHTML = list.length ? `<div class="az">${letters.map((L) => `<a href="#gl-${L}" data-az="${L}">${L}</a>`).join('')}</div>
          ${letters.map((L) => `<h2 id="gl-${L}" class="az-h">${L}</h2><div class="grid g2">${list.filter((g) => norm(g.es)[0].toUpperCase() === L).map((g) => `<div class="card gl-card">
            <div class="row"><h3 style="margin:0">${esc(g.es)}</h3><span class="spacer"></span>${g.cat ? `<span class="tag">${esc(g.cat)}</span>` : ''}</div>
            <div class="en">${esc(g.en)}</div>
            ${g.simple ? `<p class="gl-simple"><b>En simple:</b> ${esc(g.simple)}</p>` : ''}
            <p class="small gl-tech"><b>Técnico:</b> ${esc(g.def)}</p>
            <div class="gl-actions">${inSrs(g) ? '<span class="small muted">🔁 En tu repaso</span>' : `<button class="btn btn-sm" data-srs="${esc(g.es)}" title="Te lo preguntaremos en el Repaso de hoy, cada vez más espaciado">＋ Al repaso</button>`}</div></div>`).join('')}</div>`).join('')}` : '<p class="muted">Sin resultados. Prueba con otra palabra o elige "Todas".</p>';
        $$('[data-srs]', el).forEach((b) => (b.onclick = () => { QC.srsAdd('g:' + b.dataset.srs); b.outerHTML = '<span class="small muted">🔁 Añadido a tu repaso</span>'; }));
        $$('[data-az]', el).forEach((a) => (a.onclick = (e) => { e.preventDefault(); const t = document.getElementById('gl-' + a.dataset.az); if (t) t.scrollIntoView({ behavior: 'smooth' }); }));
      } else {
        if (!deck.length) deck = list.slice();
        if (!deck.length) { $('#gbody', el).innerHTML = '<p class="muted">No hay tarjetas con este filtro.</p>'; return; }
        const g = deck[idx % deck.length];
        $('#gbody', el).innerHTML = `<div style="max-width:600px;margin:0 auto"><div class="flash" id="fc" tabindex="0" role="button" aria-label="Voltear tarjeta"><div class="flash-inner">
          <div class="flash-face"><div><div class="small muted">¿Qué significa?</div><h2 style="margin:8px 0">${esc(g.es)}</h2><div class="en">${esc(g.en)}</div><p class="small muted">Piensa la respuesta y haz clic (o pulsa Espacio) para voltear</p></div></div>
          <div class="flash-face flash-back"><div><h3 style="margin-top:0">${esc(g.es)}</h3>${g.simple ? `<p>${esc(g.simple)}</p>` : ''}<p class="small muted">${esc(g.def)}</p></div></div></div></div>
          <div class="row fc-grade" style="justify-content:center;margin-top:14px"><span class="small muted">¿La sabías?</span><button class="btn btn-sm" id="fNo">❌ No lo sabía</button><button class="btn btn-sm" id="fYes">✅ Lo sabía</button></div>
          <div class="row" style="justify-content:center;margin-top:8px"><button class="btn" id="fp" aria-label="Anterior">←</button><span class="muted">${(idx % deck.length) + 1} / ${deck.length}</span><button class="btn" id="fn" aria-label="Siguiente">→</button><button class="btn" id="fs">🔀 Barajar</button></div>
          <p class="small muted" style="text-align:center">Repaso activo: intentar recordar antes de ver la respuesta fija la memoria mucho mejor que releer. Las que marques con «No lo sabía» pasan a tu <a href="#/repaso">🔁 Repaso de hoy</a>.</p></div>`;
        const fc = $('#fc', el);
        fc.onclick = () => fc.classList.toggle('flipped');
        fc.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fc.classList.toggle('flipped'); } };
        $('#fNo', el).onclick = () => { QC.srsAdd('g:' + g.es); UI.toast('🔁 «' + g.es + '» añadido a tu repaso'); idx = (idx + 1) % deck.length; draw(); };
        $('#fYes', el).onclick = () => { if (inSrs(g)) QC.srsGrade('g:' + g.es, true); idx = (idx + 1) % deck.length; draw(); };
        $('#fp', el).onclick = () => { idx = (idx - 1 + deck.length) % deck.length; draw(); };
        $('#fn', el).onclick = () => { idx = (idx + 1) % deck.length; draw(); };
        $('#fs', el).onclick = () => { deck = list.slice().sort(() => Math.random() - 0.5); idx = 0; draw(); };
      }
    }
    $('#gq', el).oninput = () => { deck = []; idx = 0; draw(); };
    $$('[data-m]', el).forEach((b) => (b.onclick = () => { mode = b.dataset.m; deck = []; idx = 0; draw(); }));
    $$('[data-c]', el).forEach((b) => (b.onclick = () => { cat = b.dataset.c; deck = []; idx = 0; draw(); }));
    draw();
  };

  /* ================================================================ Historia */
  QC.pages.historia = (el) => {
    const E = QC.eras || [], P = QC.people || [], A = QC.peopleAreas || {};
    const nEv = E.reduce((a, e) => a + e.events.length, 0);
    el.innerHTML = `<div class="page-head"><h1>🕰️ Historia y personas</h1></div>
      <p class="muted" style="font-size:1.05rem">Las ideas de este curso tienen nombres y apellidos. Aquí tienes <b>${nEv} momentos clave</b> en <b>${E.length} etapas</b> y <b>${P.length} personas</b>, explicados de forma sencilla: qué pasó y por qué te importa hoy. Para la versión larga, lee el <a href="#/m/11">módulo 11</a>.</p>
      ${QC.pqc ? `<div class="card pq-news">
        <div class="pq-news-tag">📰 En las noticias · diciembre de 2026</div>
        <h3>${esc(QC.pqc.noticia.titular)}</h3>
        <p><b>¿Ya descifran contraseñas las computadoras cuánticas?</b> ${QC.pqc.noticia.corto}</p>
        <div class="row"><a class="btn btn-sm btn-primary" href="#/postcuantica">🛡️ Entiende la noticia y qué es la criptografía post-cuántica</a><button class="btn btn-sm" id="goPqc">📍 Ver el hito de 2026 en la línea de tiempo</button></div></div>` : ''}
      <div class="era-nav" role="navigation" aria-label="Etapas">${E.map((e, i) => `<a href="#era-${e.id}" data-era="${e.id}" class="era-chip"><span>${e.icon}</span><b>${esc(e.years)}</b><small>${esc(e.title)}</small></a>`).join('')}<a href="#personas" data-era="personas" class="era-chip"><span>👩‍🔬</span><b>Personas</b><small>${P.length} biografías</small></a></div>
      <div class="row" style="margin:6px 0 10px"><span class="small muted">Cada hito se despliega con un clic.</span><span class="spacer"></span><button class="btn btn-sm" id="expAll">➕ Desplegar todo</button><button class="btn btn-sm" id="colAll">➖ Plegar todo</button></div>
      ${E.map((e, i) => `<section class="era" id="era-${e.id}">
        <div class="era-head"><div class="era-ico">${e.icon}</div><div><div class="era-years">Etapa ${i + 1} · ${esc(e.years)}</div><h2>${esc(e.title)}</h2></div></div>
        <p class="era-simple">${e.simple}</p>
        <div class="era-events">${e.events.map((v) => `<details class="ev">
          <summary><span class="ev-y">${esc(v.y)}</span><span class="ev-t">${esc(v.t)}</span></summary>
          <div class="ev-body"><p><b>📌 Qué pasó.</b> ${v.que}</p><p><b>💡 Por qué importa hoy.</b> ${v.importa}</p>
          ${v.link ? `<a class="btn btn-sm" href="${v.link[1]}">→ ${esc(v.link[0])}</a>` : ''}</div></details>`).join('')}</div>
      </section>`).join('')}
      <section id="personas"><h2>👩‍🔬 Personas clave</h2>
        <p class="muted">Filtra por área o busca un nombre. Cada tarjeta explica en una frase qué aportó y dónde lo usas en este curso.</p>
        <div class="row"><input type="text" id="pq" placeholder="🔍 Buscar persona o idea (p. ej. «iones», «BB84»)…" style="flex:1;min-width:200px"></div>
        <div class="row" style="margin-top:8px" id="pareas"><button class="btn btn-sm btn-primary" data-a="">Todas <span class="muted">${P.length}</span></button>${Object.entries(A).map(([k, [ic, nm]]) => `<button class="btn btn-sm" data-a="${k}">${ic} ${esc(nm)} <span class="muted">${P.filter((p) => p.a === k).length}</span></button>`).join('')}</div>
        <div class="grid g2" id="pgrid" style="margin-top:14px"></div></section>`;
    let area = '';
    function drawPeople() {
      const q = norm($('#pq', el).value);
      const list = P.filter((p) => (!area || p.a === area) && (!q || norm([p.n, p.r, p.c, p.s, p.p].join(' ')).includes(q)));
      $('#pgrid', el).innerHTML = list.map((p) => {
        const meta = [p.y, p.p].filter(Boolean).join(' · ');
        const ar = A[p.a];
        return `<div class="card person"><div class="avatar" style="background:linear-gradient(135deg,${p.color || '#8b5cf6'},#1e1b4b)" aria-hidden="true">${initials(p.n)}</div>
          <div class="no-gloss" style="min-width:0"><b>${esc(p.n)}</b>${meta ? ` <span class="small muted">${esc(meta)}</span>` : ''}
          <div class="small" style="color:var(--accent-2)">${esc(p.r)}${ar ? ` · ${ar[0]} ${esc(ar[1])}` : ''}</div>
          ${p.s ? `<p style="margin:6px 0 2px"><b>${esc(p.s)}</b></p>` : ''}
          <p class="small" style="margin:2px 0 0">${esc(p.c)}</p>
          ${p.l ? `<a class="small" href="${p.l}">Relacionado en el curso →</a>` : ''}</div></div>`;
      }).join('') || '<p class="muted">Nadie coincide con la búsqueda.</p>';
    }
    $('#pq', el).oninput = drawPeople;
    $$('[data-a]', el).forEach((b) => (b.onclick = () => { area = b.dataset.a; $$('[data-a]', el).forEach((x) => x.classList.toggle('btn-primary', x === b)); drawPeople(); }));
    $$('[data-era]', el).forEach((a) => (a.onclick = (e) => { e.preventDefault(); const t = document.getElementById(a.dataset.era === 'personas' ? 'personas' : 'era-' + a.dataset.era); if (t) t.scrollIntoView({ behavior: 'smooth' }); }));
    const goPqc = $('#goPqc', el);
    if (goPqc) goPqc.onclick = () => {
      const d = $$('#era-ventaja details.ev', el).filter((x) => x.querySelector('.ev-y').textContent === '2026').pop();
      if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    };
    $('#expAll', el).onclick = () => $$('details.ev', el).forEach((d) => (d.open = true));
    $('#colAll', el).onclick = () => $$('details.ev', el).forEach((d) => (d.open = false));
    drawPeople();
    UI.glossify(el, { max: 30 });
  };

  /* ================================================================ Aplicaciones */
  QC.pages.aplicaciones = (el) => {
    const A = QC.appsDetail || [];
    const sorted = A.slice().sort((a, b) => b.madurez - a.madurez);
    el.innerHTML = `<div class="page-head"><h1>🌐 Aplicaciones de la computación cuántica</h1></div>
      <p class="muted" style="font-size:1.05rem">Para qué sirve (y para qué <b>no</b>) un ordenador cuántico, explicado sin tecnicismos. En cada área verás el problema, por qué los ordenadores normales no bastan, qué aporta lo cuántico, ejemplos reales y un <b>mito frente a la realidad</b>.</p>
      ${box('key', 'La idea en una frase', 'Un ordenador cuántico no es "más rápido en todo": es muchísimo mejor en unos pocos tipos de problema (simular la naturaleza, ciertos problemas matemáticos como factorizar) y no aporta nada en la mayoría de tareas del día a día.')}
      <h2>📊 ¿Qué tan cerca está cada aplicación?</h2>
      <div class="card"><div class="mat-chart">${sorted.map((a) => `<a class="mat-row" href="#app-${a.id}"><span class="mat-name">${a.icon} ${esc(a.t)}</span><span class="mat-bar"><i style="width:${a.madurez * 20}%"></i></span><span class="mat-h small muted">${esc(a.horizonte)}</span></a>`).join('')}</div>
        <p class="small muted" style="margin-bottom:0">Madurez: ${MADUREZ.slice(1).map((m, i) => `<b>${i + 1}</b> = ${m.split(':')[0]}`).join(' · ')}. Es una estimación orientativa basada en el estado público del campo.</p></div>
      <h2>🔍 Área por área</h2>
      <div class="row" style="margin-bottom:8px"><span class="small muted">Pulsa "Ver explicación completa" en cada tarjeta.</span><span class="spacer"></span><button class="btn btn-sm" id="appAll">➕ Abrir todas</button></div>
      <div class="grid g2" style="align-items:start">${A.map((a) => `<div class="card app-card" id="app-${a.id}">
        <div class="row"><span style="font-size:2rem">${a.icon}</span><div style="flex:1;min-width:0"><h3 style="margin:0">${esc(a.t)}</h3><div class="small muted">${esc(a.horizonte)}</div></div>
          <span class="tt" tabindex="0" data-tip="${esc(MADUREZ[a.madurez])}" data-tip-title="Madurez ${a.madurez}/5">${dots(a.madurez)}</span></div>
        <p style="margin:10px 0 6px"><b>🧩 El problema:</b> ${a.problema}</p>
        <details class="ex-d"><summary>Ver explicación completa</summary><div class="ex-body">
          <p><b>🐢 Por qué los ordenadores normales no bastan.</b> ${a.clasico}</p>
          <p><b>⚛️ Qué aporta lo cuántico.</b> ${a.cuantico}</p>
          <p><b>🧮 Algoritmos implicados:</b> ${a.algoritmos.map(([n, h]) => `<a class="tag" href="${h}">${esc(n)}</a>`).join(' ')}</p>
          <p><b>🌍 Ejemplos reales.</b> ${a.ejemplos}</p>
          <div class="myth"><div><span class="myth-x">❌ Mito</span> ${esc(a.mito)}</div><div><span class="myth-ok">✅ Realidad</span> ${a.realidad}</div></div>
          ${a.practica ? `<p style="margin-bottom:0"><b>🧪 Practícalo aquí:</b> ${a.practica.map(([n, h]) => `<a href="${h}">${esc(n)}</a>`).join(' · ')}</p>` : ''}
        </div></details></div>`).join('')}</div>
      <h2>🙋 ¿Y a mí cómo me afecta?</h2>
      <div class="grid g3">${(QC.profiles || []).map((p) => `<div class="card"><div style="font-size:1.8rem">${p.icon}</div><h3 style="margin:6px 0">${esc(p.t)}</h3><p class="small">${p.d}</p>
        <div class="row">${p.a.map(([n, h]) => `<a class="btn btn-sm" href="${h}">${esc(n)}</a>`).join('')}</div></div>`).join('')}</div>
      <h2 id="noticias">📰 Cómo leer una noticia sobre computación cuántica</h2>
      <div class="card"><p style="margin-top:0">Antes de creerte un titular del tipo "ordenador cuántico revoluciona X", hazte estas 5 preguntas:</p>
        <ol class="news">${(QC.newsCheck || []).map(([q, d]) => `<li><b>${q}</b> <span class="muted">${d}</span></li>`).join('')}</ol>
        ${box('warn', 'Estado actual, sin exageraciones', 'Ventaja cuántica demostrada de forma sólida hoy: ciertas tareas de muestreo y simulación científica. Riesgo real a futuro: la criptografía de clave pública (por eso la migración empieza ya). En finanzas, logística e IA todavía no hay ventaja práctica comprobada frente a los mejores métodos clásicos.')}</div>
      <h2>🧭 Conecta cada aplicación con lo que aprendiste</h2>
      <div class="table-wrap"><table><tr><th>Si te interesa…</th><th>Estudia</th><th>Practica en</th></tr>
        <tr><td>Ciberseguridad</td><td><a href="#/m/8">Módulo 8</a> + Shor (<a href="#/m/7/l/3">7.3</a>)</td><td><a href="#/lab/bb84">BB84</a>, <a href="#/lab/cripto">Criptografía</a>, <code>ejemplos/09</code> y <code>12</code></td></tr>
        <tr><td>Química / materiales</td><td>QPE (<a href="#/m/7/l/2">7.2</a>), VQE (<a href="#/m/10/l/2">10.2</a>)</td><td><code>ejemplos/07_vqe_h2.py</code></td></tr>
        <tr><td>Finanzas / optimización</td><td>Grover (<a href="#/m/7/l/4">7.4</a>), QAOA (<a href="#/m/10/l/3">10.3</a>)</td><td><a href="#/lab/grover">Grover</a>, <code>ejemplos/11_qaoa_maxcut.py</code></td></tr>
        <tr><td>IA</td><td>QML (<a href="#/m/10/l/4">10.4</a>)</td><td>PennyLane Codebook</td></tr>
        <tr><td>Redes y comunicaciones</td><td>Teleportación (<a href="#/m/6/l/5">6.5</a>), E91 (<a href="#/m/8/l/5">8.5</a>)</td><td><a href="#/lab/teleport">Teleportación</a>, <a href="#/lab/chsh">CHSH</a></td></tr>
        <tr><td>Hardware</td><td><a href="#/m/9">Módulo 9</a></td><td>IBM Quantum (hardware real), <code>ejemplos/10_ruido_mitigacion.py</code></td></tr></table></div>`;
    $$('a.mat-row', el).forEach((a) => (a.onclick = (e) => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) { t.querySelector('details').open = true; t.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }));
    $('#appAll', el).onclick = () => $$('.app-card details', el).forEach((d) => (d.open = true));
    UI.glossify(el, { max: 35 });
  };

  /* ================================================================ Recursos */
  const BELL = {
    qiskit: ['Qiskit (IBM)', 'python', `from qiskit import QuantumCircuit
from qiskit.primitives import StatevectorSampler

qc = QuantumCircuit(2)
qc.h(0)                 # superposición en q0
qc.cx(0, 1)             # entrelaza q0 con q1
qc.measure_all()

result = StatevectorSampler().run([qc], shots=1000).result()
print(result[0].data.meas.get_counts())   # {'00': ~500, '11': ~500}`],
    cirq: ['Cirq (Google)', 'python', `import cirq

q0, q1 = cirq.LineQubit.range(2)
circuit = cirq.Circuit(
    cirq.H(q0),
    cirq.CNOT(q0, q1),
    cirq.measure(q0, q1, key="m"),
)
result = cirq.Simulator().run(circuit, repetitions=1000)
print(result.histogram(key="m"))   # Counter({0: ~500, 3: ~500})  (0 = 00, 3 = 11)`],
    pennylane: ['PennyLane (Xanadu)', 'python', `import pennylane as qml

dev = qml.device("default.qubit", wires=2)

@qml.set_shots(1000)
@qml.qnode(dev)
def bell():
    qml.Hadamard(wires=0)
    qml.CNOT(wires=[0, 1])
    return qml.counts()

print(bell())   # {'00': ~500, '11': ~500}`],
    qasm: ['OpenQASM 2.0', 'qasm', `OPENQASM 2.0;
include "qelib1.inc";
qreg q[2];
creg c[2];
h q[0];
cx q[0],q[1];
measure q -> c;`],
    qsharp: ['Q# (Microsoft QDK)', 'qsharp', `operation Main() : (Result, Result) {
    use (q0, q1) = (Qubit(), Qubit());
    H(q0);
    CNOT(q0, q1);
    let r = (M(q0), M(q1));
    ResetAll([q0, q1]);
    return r;   // (Zero, Zero) o (One, One)
}`],
  };
  const PLATFORMS = [
    ['IBM Quantum Platform', 'Superconductores (100+ qubits)', '✅ 10 min/mes (plan Open)', 'Qiskit (Python)', 'Empezar con hardware real'],
    ['Amazon Braket', 'Iones, átomos neutros, superconductores', '💳 Pago por uso (simulador local gratis)', 'Braket SDK, Qiskit, PennyLane', 'Comparar varias tecnologías'],
    ['Azure Quantum', 'Iones, átomos neutros, superconductores', '💳 Créditos / pago', 'Q#, Qiskit, Cirq', 'Estimar recursos de algoritmos grandes'],
    ['Google Quantum AI', 'Superconductores', '🔬 Programas de investigación', 'Cirq, Stim', 'Investigación y corrección de errores'],
    ['Quantinuum', 'Iones atrapados (alta fidelidad)', '🎓 Acceso académico / pago', 'Qiskit, pytket, Guppy', 'Circuitos que necesitan baja tasa de error'],
    ['Simuladores locales', 'Tu ordenador (≈30 qubits)', '✅ Gratis', 'qiskit-aer, Cirq, PennyLane', 'Aprender y depurar (¡empieza aquí!)'],
  ];
  const LEVELS = [
    ['🌱 Principiante', [['Este curso (módulos 1–5)', '#/modulos'], ['Quantum Country (ensayo interactivo)', 'https://quantum.country'], ['IBM Quantum Learning: "Basics of quantum information"', 'https://quantum.cloud.ibm.com/learning'], ['Quirk: simulador visual en el navegador', 'https://algassert.com/quirk']]],
    ['🌿 Intermedio', [['Este curso (módulos 6–10)', '#/m/6'], ['PennyLane Codebook', 'https://pennylane.ai/codebook'], ['Microsoft Quantum Katas', 'https://quantum.microsoft.com/experience/quantum-katas'], ['Libro: "Quantum Computing: An Applied Approach" (Hidary)', '']]],
    ['🌳 Avanzado', [['Libro: Nielsen & Chuang, "Quantum Computation and Quantum Information"', ''], ['Apuntes de John Preskill (Caltech, Ph219)', 'http://theory.caltech.edu/~preskill/ph229/'], ['Quantum Algorithm Zoo', 'https://quantumalgorithmzoo.org'], ['arXiv quant-ph (artículos diarios)', 'https://arxiv.org/list/quant-ph/new']]],
  ];
  QC.pages.recursos = (el) => {
    const link = (r) => `<a class="card" href="${r.u}" target="_blank" rel="noopener noreferrer"><div class="row"><b>${esc(r.n)}</b><span class="spacer"></span>${r.tag ? `<span class="tag ${r.star ? 'lv1' : ''}">${esc(r.tag)}</span>` : ''}</div><p class="small muted" style="margin:6px 0 0">${esc(r.d)}</p></a>`;
    const R = QC.resources || { labs: [], sdks: [], learning: [] };
    el.innerHTML = `<div class="page-head"><h1>🔬 Laboratorios reales y recursos</h1></div>
      <p class="muted" style="font-size:1.05rem">Todo lo necesario para pasar del navegador a un <b>ordenador cuántico de verdad</b>: guía paso a paso, comparativa de plataformas, el mismo programa en 5 lenguajes, recursos por nivel y un plan de 12 semanas.</p>
      <nav class="toc card"><b>En esta página:</b> <a href="#rc-hw">🚀 Primera ejecución real</a> · <a href="#rc-plat">⚖️ Plataformas</a> · <a href="#rc-lang">🔤 5 lenguajes</a> · <a href="#rc-rec">⭐ Recomendaciones</a> · <a href="#rc-nivel">📚 Por nivel</a> · <a href="#rc-env">🛠️ Entorno local</a> · <a href="#rc-plan">📅 Plan de 12 semanas</a></nav>

      <h2 id="rc-hw">🚀 Tu primera ejecución en un ordenador cuántico real (paso a paso)</h2>
      <p>Es gratis y se hace en unos 20 minutos. Ejecutarás un estado GHZ y verás el <b>ruido real</b> del hardware comparado con la simulación ideal.</p>
      <ol class="ruta-hw">
        <li><b>Crea una cuenta</b> en <a href="https://quantum.cloud.ibm.com" target="_blank" rel="noopener noreferrer">IBM Quantum Platform</a> (plan Open, gratuito: 10 minutos de hardware al mes).</li>
        <li><b>Copia tu API key</b> desde el panel y el <b>CRN</b> de tu instancia (un identificador que empieza por <code>crn:</code>). Trátalos como una contraseña: no los subas a GitHub.</li>
        <li><b>Instala las bibliotecas</b> en tu entorno de Python:${code('pip install qiskit qiskit-ibm-runtime', 'bash')}</li>
        <li><b>Guarda tu cuenta una sola vez</b> (queda guardada en tu ordenador):${code(`from qiskit_ibm_runtime import QiskitRuntimeService

QiskitRuntimeService.save_account(
    channel="ibm_quantum_platform",
    token="TU_API_KEY",
    instance="TU_CRN",
    overwrite=True,
)`, 'python', 'Guardar la cuenta (una vez)')}</li>
        <li><b>Envía el circuito</b> al chip menos ocupado:${code(`from qiskit import QuantumCircuit
from qiskit.transpiler import generate_preset_pass_manager
from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2 as Sampler

service = QiskitRuntimeService()
backend = service.least_busy(operational=True, simulator=False)

qc = QuantumCircuit(3)
qc.h(0)
qc.cx(0, 1)
qc.cx(1, 2)            # GHZ: ideal = 50 % 000 y 50 % 111
qc.measure_all()

isa = generate_preset_pass_manager(backend=backend, optimization_level=3).run(qc)
job = Sampler(mode=backend).run([isa], shots=2000)
print("Job:", job.job_id())
print(job.result()[0].data.meas.get_counts())`, 'python', 'Ejecutar en hardware real')}</li>
        <li><b>Espera tu turno.</b> El trabajo entra en una cola (de segundos a horas). Puedes seguirlo en el panel web con el Job ID.</li>
        <li><b>Interpreta el resultado.</b> Verás sobre todo <code>000</code> y <code>111</code>, pero también algo de <code>001</code>, <code>110</code>… Eso es el ruido: decoherencia, errores de compuerta y de lectura. ¡Acabas de medirlo tú!</li>
      </ol>
      ${box('tip', 'El programa completo ya está en el curso', 'Es <code>ejemplos/08_hardware_real.py</code>. Define las variables de entorno <code>IBM_QUANTUM_TOKEN</code> e <code>IBM_QUANTUM_INSTANCE</code> y ejecútalo. Para reducir el ruido, mira <code>ejemplos/10_ruido_mitigacion.py</code> y la <a href="#/m/12/l/2">lección 12.2</a>.')}

      <h2 id="rc-plat">⚖️ Comparativa de plataformas</h2>
      <div class="table-wrap"><table><tr><th>Plataforma</th><th>Tecnología</th><th>¿Gratis?</th><th>Cómo se programa</th><th>Ideal para</th></tr>
        ${PLATFORMS.map((r) => `<tr>${r.map((x, i) => `<td${i === 0 ? ' class="no-gloss"' : ''}>${i === 0 ? `<b>${esc(x)}</b>` : esc(x)}</td>`).join('')}</tr>`).join('')}</table></div>
      <p class="small muted">Las condiciones de acceso cambian a menudo: consulta siempre la web oficial de cada plataforma.</p>
      <div class="grid g2">${R.labs.map(link).join('')}</div>

      <h2 id="rc-lang">🔤 El mismo programa en 5 lenguajes</h2>
      <p>El estado de Bell (H + CNOT + medir) escrito en los SDK más usados. Fíjate en que la <b>idea es idéntica</b>: solo cambia la forma de escribirla. Si sabes uno, aprendes los demás en una tarde.</p>
      <div class="tabs" id="langTabs">${Object.entries(BELL).map(([k, [n]], i) => `<button class="tab ${i === 0 ? 'active' : ''}" data-lang="${k}">${esc(n)}</button>`).join('')}</div>
      <div id="langBody">${Object.entries(BELL).map(([k, [n, lang, src]], i) => `<div data-langbox="${k}" ${i ? 'hidden' : ''}>${code(src, lang, n)}</div>`).join('')}</div>
      <p class="small muted">Los ejemplos de Python de esta sección se ejecutan automáticamente en las pruebas del proyecto (Qiskit 2.x, Cirq 1.x y PennyLane 0.4x).</p>
      <h3>SDKs y herramientas</h3><div class="grid g4">${R.sdks.map(link).join('')}</div>

      <h2 id="rc-rec">⭐ Mis 10 recomendaciones principales</h2>
      <div class="card"><ol style="margin:0">
        <li><b>Haz una cuenta en IBM Quantum Platform hoy mismo</b> y ejecuta tu primer estado de Bell en hardware real. Ver el ruido real enseña más que 10 lecturas.</li>
        <li><b>Aprende Qiskit primero</b>; después PennyLane (si te gusta la IA) o Cirq (investigación). Los conceptos se transfieren.</li>
        <li><b>Domina el álgebra lineal básica</b>: vectores, matrices, autovalores. Es el 80 % de la "matemática cuántica".</li>
        <li><b>Implementa cada algoritmo desde cero</b> (sin copiar), con tests. Usa el compositor de este sitio para verificar.</li>
        <li><b>Escribe tu propio simulador</b> de vector de estado (100 líneas). Es el mejor ejercicio para entender todo.</li>
        <li><b>Si trabajas en seguridad, empieza ya con PQC</b>: inventario criptográfico, OpenSSL 3.5 / liboqs, TLS híbrido. Es la aplicación con demanda inmediata.</li>
        <li><b>Usa Quirk</b> para experimentar visualmente y <b>Quantum Country</b> para memorizar conceptos.</li>
        <li><b>Lee Nielsen & Chuang poco a poco</b> (capítulos 1, 2, 4, 5, 10), con lápiz y papel.</li>
        <li><b>Únete a una comunidad</b> (Qiskit Slack, QOSF, Unitary Fund) y participa en hackathons (QHack, Qiskit Global Summer School).</li>
        <li><b>Mantén espíritu crítico</b>: pregunta siempre "¿comparado con qué algoritmo clásico?".</li></ol></div>

      <h2 id="rc-nivel">📚 Recursos según tu nivel</h2>
      <div class="grid g3">${LEVELS.map(([t, items]) => `<div class="card"><h3 style="margin-top:0">${t}</h3><ul class="small" style="padding-left:18px;margin:0">${items.map(([n, u]) => `<li>${u ? `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(n)}</a>` : esc(n)}</li>`).join('')}</ul></div>`).join('')}</div>
      <h3>Más para aprender</h3><div class="grid g2">${R.learning.map(link).join('')}</div>
      ${box('info', '🏅 Certificaciones y programas', 'IBM ofrece una certificación oficial para desarrolladores de Qiskit (busca la versión vigente en el sitio de IBM, cambia con cada versión mayor de Qiskit). También hay programas gratuitos con certificado de participación: la <b>Qiskit Global Summer School</b>, los talleres <b>QBronze/QSilver</b> de QWorld y las mentorías de <b>QOSF</b>. Para un empleo, un buen <a href="#/m/12/l/4">proyecto de portafolio</a> suele pesar más que un certificado.')}

      <h2 id="rc-env">🛠️ Configura tu entorno local (15 minutos)</h2>
      ${code(`# 1. Instala Python 3.10+ y VS Code (con la extensión "Jupyter")
python -m venv venv
venv\\Scripts\\activate            # Windows   |   source venv/bin/activate  (Linux/Mac)

# 2. Instala las bibliotecas
pip install -r ejemplos/requirements.txt

# 3. Ejecuta un ejemplo de esta carpeta
python ejemplos/01_bell.py`, 'bash')}
      <h2 id="rc-plan">📅 Plan de 12 semanas</h2>
      <div class="table-wrap"><table><tr><th>Semana</th><th>Tema</th><th>Entregable</th></tr>
        ${[['1', 'Módulos 1–2: matemáticas y el qubit', 'Calcular a mano 5 estados y verificarlos en el compositor'], ['2', 'Módulo 3: compuertas de 1 qubit', 'Retos 1–6 + chuleta memorizada'], ['3', 'Módulo 4: entrelazamiento', 'Retos 7–12 · juego CHSH'],
          ['4', 'Módulo 5: Qiskit', 'Instalar entorno · ejecutar ejemplos/01 y 02'], ['5', 'Primer circuito en hardware real', 'Comparar Bell ideal vs real (ruido)'], ['6', 'Módulo 6: algoritmos fundamentales', 'Implementar DJ y BV desde cero con tests'],
          ['7', 'Módulo 7: QFT y QPE', 'QPE de una fase arbitraria'], ['8', 'Grover y Shor', 'Grover de 3–4 qubits · Shor para N = 15 (ejemplos/12)'], ['9', 'Módulo 8: criptografía', 'Simular BB84 en Qiskit · probar ML-KEM y ML-DSA (ejemplos/09)'],
          ['10', 'Módulo 9: hardware y errores', 'Ruido simulado y mitigación (ejemplos/10) · código de repetición'], ['11', 'Módulo 10: variacionales', 'VQE de H₂ (ejemplos/07) · QAOA MaxCut (ejemplos/11)'], ['12', 'Módulo 12 + examen final', 'Proyecto de portafolio publicado en GitHub']]
          .map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
    $$('[data-lang]', el).forEach((b) => (b.onclick = () => {
      $$('[data-lang]', el).forEach((x) => x.classList.toggle('active', x === b));
      $$('[data-langbox]', el).forEach((x) => (x.hidden = x.dataset.langbox !== b.dataset.lang));
    }));
    $$('.toc a', el).forEach((a) => (a.onclick = (e) => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); }));
    UI.glossify(el, { max: 25 });
  };

  /* ================================================================ Progreso */
  QC.pages.progreso = (el) => {
    const P = QC.progress, lv = QC.level(), XP = QC.XP || { lesson: 10, check: 5, quizMax: 50, lab: 15, reto: 20, ex: 5 };
    P.ex = P.ex || {};
    const L = QC.allLessons(), EX = QC.allExercises(), labs = Object.keys(QC.labs), R = QC.retos || [];
    const quizIds = [...Object.keys(QC.quizzes), 'final'];
    const quizXp = Object.values(P.quizzes).reduce((a, v) => a + Math.round((v / 100) * XP.quizMax), 0);
    const cats = [
      ['📖 Lecciones', Object.keys(P.lessons).length * XP.lesson, L.length * XP.lesson, `${Object.keys(P.lessons).length}/${L.length}`, '#/modulos'],
      ['🧠 Preguntas rápidas', Object.keys(P.checks).length * XP.check, L.filter((l) => l.check).length * XP.check, `${Object.keys(P.checks).length}/${L.filter((l) => l.check).length}`, '#/modulos'],
      ['📝 Tests', quizXp, quizIds.length * XP.quizMax, `${Object.keys(P.quizzes).length}/${quizIds.length}`, '#/tests'],
      ['✏️ Ejercicios', Object.keys(P.ex).length * XP.ex, EX.length * XP.ex, `${Object.keys(P.ex).length}/${EX.length}`, '#/ejercicios'],
      ['🧪 Laboratorios', Object.keys(P.labs).length * XP.lab, labs.length * XP.lab, `${Object.keys(P.labs).length}/${labs.length}`, '#/labs'],
      ['🏆 Retos', Object.keys(P.retos).length * XP.reto, R.length * XP.reto, `${Object.keys(P.retos).length}/${R.length}`, '#/retos'],
    ];
    // Siguientes pasos recomendados
    const next = [];
    const nl = L.find((l) => !P.lessons[l.id]);
    if (nl) next.push(['📖', `Continúa con la lección <b>${esc(nl.title)}</b>`, `Módulo ${nl.m.id} · ${nl.minutes || 10} min`, `#/m/${nl.m.id}/l/${nl.idx + 1}`]);
    const modDone = QC.modules.find((m) => m.lessons.every((l) => P.lessons[l.id]) && QC.quizzes[m.id] && P.quizzes[m.id] == null);
    if (modDone) next.push(['📝', `Haz el test del <b>módulo ${modDone.id}</b>`, 'Ya terminaste sus lecciones', `#/test/${modDone.id}`]);
    const nr = R.find((r) => !P.retos[r.id]);
    if (nr) next.push(['🏆', `Intenta el reto <b>${esc(nr.title)}</b>`, ['', 'Fácil', 'Medio', 'Difícil'][nr.level] + ' · +20 XP', `#/lab/compositor?reto=${nr.id}`]);
    const nlab = labs.find((k) => !P.labs[k]);
    if (nlab) next.push([QC.labs[nlab].icon, `Explora el laboratorio <b>${esc(QC.labs[nlab].title)}</b>`, '+15 XP', `#/lab/${nlab}`]);
    const curM = nl ? nl.m.id : QC.modules[QC.modules.length - 1].id;
    const nex = EX.find((e) => !P.ex[e.id] && e.m <= curM);
    if (nex) next.push(['✏️', `Practica: <b>${nex.t}</b>`, `Ejercicio del módulo ${nex.m}`, `#/ejercicios?m=${nex.m}&e=${nex.id}`]);
    // Insignias
    const lessonsOf = (id) => QC.modules.find((m) => m.id === id).lessons;
    const modComplete = (id) => lessonsOf(id).every((l) => P.lessons[l.id]);
    const BADGES = [
      ['🐣', 'Primer qubit', 'Completa tu primera lección', Object.keys(P.lessons).length >= 1],
      ['📚', 'Constante', 'Completa 25 lecciones', Object.keys(P.lessons).length >= 25],
      ['🎓', 'Curso completo', `Completa las ${L.length} lecciones`, L.every((l) => P.lessons[l.id])],
      ['🌀', 'Superposición', 'Supera el reto "Moneda cuántica"', !!P.retos.r2],
      ['🔗', 'Entrelazador/a', 'Crea un estado de Bell (reto 8)', !!P.retos.r8],
      ['🏆', 'Retador/a', `Supera los ${R.length} retos`, R.every((r) => P.retos[r.id])],
      ['✂️', 'Minimalista', 'Supera todos los retos «Optimiza»', R.filter((r) => r.tipo === 'optimiza').every((r) => P.retos[r.id])],
      ['🐞', 'Cazabugs', 'Supera todos los retos «Encuentra el error»', R.filter((r) => r.tipo === 'depura').every((r) => P.retos[r.id])],
      ['🔁', 'Memoria de acero', 'Repasa 7 días seguidos', QC.learn.srs.streak(P.srsLog || {}) >= 7],
      ['🧪', 'Explorador/a', 'Visita todos los laboratorios', labs.every((k) => P.labs[k])],
      ['💯', 'Perfeccionista', 'Saca 100 % en algún test', Object.values(P.quizzes).some((v) => v === 100)],
      ['🎯', 'Examen final', 'Aprueba el examen final (≥ 70 %)', (P.quizzes.final || 0) >= 70],
      ['✏️', 'Practicante', 'Resuelve 30 ejercicios', Object.keys(P.ex).length >= 30],
      ['🔐', 'Criptógrafo/a', 'Completa el módulo 8 (criptografía)', modComplete(8)],
      ['🔧', 'Ingeniero/a de hardware', 'Completa el módulo 9 (hardware)', modComplete(9)],
    ];
    const got = BADGES.filter((b) => b[3]).length;
    const RANKS = [[1, 'Observador/a clásico'], [10, 'Aprendiz de qubits'], [25, 'Domador/a de superposiciones'], [40, 'Tejedor/a de entrelazamientos'], [55, 'Programador/a cuántico'], [70, 'Arquitecto/a de algoritmos'], [85, 'Ingeniero/a cuántico'], [100, 'Maestro/a cuántico']];
    el.innerHTML = `<div class="page-head"><h1>📈 Mi progreso</h1></div>
      <div class="grid g2" style="align-items:stretch">
        <div class="card" style="text-align:center"><div class="level-num" style="width:110px;height:110px;font-size:2.6rem;margin:0 auto">${lv}</div>
          <h2 style="margin:10px 0 0">Nivel ${lv} de 100</h2><p class="muted" style="margin:4px 0">${QC.rank(lv)}</p>
          <div class="progress" style="margin-top:10px"><i style="width:${lv}%"></i></div><p class="small muted">${QC.xpNow()} / ${QC.xpMax()} XP · Insignias: ${got}/${BADGES.length}</p>
          ${(() => { const nx = RANKS.find(([l]) => l > lv); if (!nx) return '<div class="next-rank">🏅 Has alcanzado el rango máximo.</div>'; const need = Math.ceil(((nx[0] - 1) / 99) * QC.xpMax()) - QC.xpNow(); return `<div class="next-rank"><b>Próximo rango:</b> ${nx[1]} (nivel ${nx[0]})<br><span class="small muted">Te faltan unos <b>${Math.max(1, need)} XP</b>. Lo más rápido: un reto (+20) o un laboratorio (+15).</span></div>`; })()}</div>
        <div class="card"><h3 style="margin-top:0">👣 Tu siguiente paso</h3>
          ${next.length ? `<div class="next-list">${next.slice(0, 4).map(([ic, t, s, h]) => `<a class="next-item" href="${h}"><span class="next-ico">${ic}</span><span><span>${t}</span><br><span class="small muted">${s}</span></span><span class="spacer"></span><span>→</span></a>`).join('')}</div>` : '<p>🎉 ¡Has completado todo! Repasa con el <a href="#/test/final">examen final</a> o crea un <a href="#/m/12/l/4">proyecto</a>.</p>'}</div></div>
      <h2>⭐ De dónde sale tu XP</h2>
      <div class="card"><div class="xp-cats">${cats.map(([n, v, max, cnt, h]) => `<a class="xp-row" href="${h}"><span class="xp-name">${n}</span><span class="xp-bar"><i style="width:${max ? (v / max) * 100 : 0}%"></i></span><span class="xp-val small"><b>${v}</b>/${max} XP · ${cnt}</span></a>`).join('')}</div>
        <p class="small muted" style="margin-bottom:0">Puntos: lección ${XP.lesson} · pregunta rápida ${XP.check} · ejercicio ${XP.ex} · laboratorio ${XP.lab} · reto ${XP.reto} · test hasta ${XP.quizMax} (según tu mejor %). El nivel va de 1 a 100 según el porcentaje del XP total.</p></div>
      <h2>🏅 Insignias <span class="muted small">${got}/${BADGES.length}</span></h2>
      <div class="medals">${BADGES.map(([ic, n, d, ok]) => `<div class="medal ${ok ? 'on' : ''}" tabindex="0" data-tip="${esc(d)}" data-tip-title="${ok ? '✅ Conseguida' : '🔒 Cómo conseguirla'}"><span class="medal-ico">${ok ? ic : '🔒'}</span><b>${esc(n)}</b><small>${esc(d)}</small></div>`).join('')}</div>
      <h2>🪜 Rangos</h2>
      <div class="card"><div class="ranks">${RANKS.map(([l, n]) => `<div class="row" style="opacity:${lv >= l ? 1 : 0.45}"><span class="check ${lv >= l ? 'done' : ''}">${lv >= l ? '✓' : ''}</span><span>Nivel ${l}: <b>${n}</b></span></div>`).join('')}</div></div>
      <h2>📦 Módulos</h2>
      <div class="grid g2">${QC.modules.map((m) => { const d = m.lessons.filter((l) => P.lessons[l.id]).length; return `<a class="card" href="#/m/${m.id}" style="padding:14px 18px"><div class="row"><b>${m.icon} ${m.id}. ${esc(m.title)}</b><span class="spacer"></span><span class="small">${d}/${m.lessons.length} · test ${P.quizzes[m.id] != null ? P.quizzes[m.id] + '%' : '—'}</span></div><div class="progress"><i style="width:${(d / m.lessons.length) * 100}%"></i></div></a>`; }).join('')}</div>
      <div class="grid g4" style="margin-top:16px">
        <div class="card"><h3 style="margin-top:0">🧪 Laboratorios</h3>${Object.entries(QC.labs).map(([id, l]) => `<div class="small">${P.labs[id] ? '✅' : '⬜'} <a href="#/lab/${id}">${esc(l.title)}</a></div>`).join('')}</div>
        <div class="card"><h3 style="margin-top:0">🏆 Retos</h3><div style="font-size:2rem;font-weight:800">${Object.keys(P.retos).length}/${R.length}</div><a href="#/retos">Ver retos →</a></div>
        <div class="card"><h3 style="margin-top:0">✏️ Ejercicios</h3><div style="font-size:2rem;font-weight:800">${Object.keys(P.ex).length}/${EX.length}</div><a href="#/ejercicios">Ver ejercicios →</a></div>
        <div class="card"><h3 style="margin-top:0">🎓 Examen final</h3><div style="font-size:2rem;font-weight:800">${P.quizzes.final != null ? P.quizzes.final + '%' : '—'}</div><a href="#/test/final">Hacer examen →</a></div></div>
      <h2>💾 Tus datos</h2>
      <div class="row"><button class="btn" id="exp">⬇ Exportar progreso</button><label class="btn" style="cursor:pointer">⬆ Importar<input type="file" id="imp" accept=".json" hidden></label><button class="btn" id="rst" style="border-color:var(--red)">🗑 Reiniciar progreso</button></div>
      <p class="small muted">El progreso se guarda solo en este navegador (localStorage). No se envía a ningún servidor. Exporta un archivo para llevarlo a otro equipo.</p>`;
    $('#exp', el).onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(P, null, 2)], { type: 'application/json' }));
      a.download = 'quantumlab-progreso.json'; a.click();
    };
    $('#imp', el).onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then((t) => { try { const d = JSON.parse(t); ['lessons', 'checks', 'quizzes', 'labs', 'retos', 'ex', 'srs', 'srsLog'].forEach((k) => (P[k] = d[k] && typeof d[k] === 'object' ? d[k] : {})); P.placement = d.placement && typeof d.placement === 'object' ? d.placement : null; QC.save(); QC.pages.progreso(el); UI.toast('✅ Progreso importado'); } catch { UI.toast('❌ Archivo no válido'); } });
    };
    $('#rst', el).onclick = () => { if (confirm('¿Seguro que quieres borrar todo tu progreso?')) QC.resetProgress(); };
  };
})();
