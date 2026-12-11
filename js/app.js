/* =====================================================================
 * app.js — Enrutador, progreso, páginas y motor de tests
 * ===================================================================== */
(function () {
  'use strict';
  const { esc, $, $$ } = UI;
  const QC = window.QC;

  // ---------------- Progreso (localStorage, con respaldo en memoria) ----------------
  const store = (() => {
    try { const ls = window.localStorage; ls.setItem('__qlab', '1'); ls.removeItem('__qlab'); return ls; }
    catch { const m = {}; return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: (k) => { delete m[k]; } }; }
  })();
  const KEY = 'qlab-progress-v1';
  // srs: tarjetas de repaso espaciado · srsLog: repasos por día (racha) · placement: resultado de la prueba de nivel
  const P = Object.assign({ lessons: {}, checks: {}, quizzes: {}, labs: {}, retos: {}, ex: {}, srs: {}, srsLog: {}, placement: null }, safeParse(store.getItem(KEY)));
  function safeParse(s) { try { return JSON.parse(s) || {}; } catch { return {}; } }
  function save() { store.setItem(KEY, JSON.stringify(P)); renderLevel(); }

  // ---------------- Repaso espaciado ----------------
  // Claves: q:<test>:<índice> (pregunta de test) · c:<lección> (pregunta rápida) · g:<término> (glosario)
  const SRS = () => QC.learn.srs;
  function srsAdd(key) { SRS().add(P.srs, key); save(); }
  function srsGrade(key, ok) {
    SRS().grade(P.srs, key, ok);
    const d = SRS().dayKey();
    P.srsLog[d] = (P.srsLog[d] || 0) + 1;
    save();
  }
  const srsDue = () => SRS().due(P.srs);

  const allLessons = () => QC.modules.flatMap((m) => m.lessons.map((l, i) => ({ ...l, m, idx: i })));
  const XP = { lesson: 10, check: 5, quizMax: 50, lab: 15, reto: 20, ex: 5 };
  const allExercises = () => (QC.exercises || []).flatMap((g) => g.items.map((e) => ({ ...e, m: g.m })));
  function xpNow() {
    const quizXp = Object.values(P.quizzes).reduce((a, v) => a + Math.round((v / 100) * XP.quizMax), 0);
    return Object.keys(P.lessons).length * XP.lesson + Object.keys(P.checks).length * XP.check + quizXp +
      Object.keys(P.labs).length * XP.lab + Object.keys(P.retos).length * XP.reto + Object.keys(P.ex).length * XP.ex;
  }
  function xpMax() {
    const L = allLessons();
    return L.length * XP.lesson + L.filter((l) => l.check).length * XP.check +
      (Object.keys(QC.quizzes).length + 1) * XP.quizMax + Object.keys(QC.labs).length * XP.lab + (QC.retos || []).length * XP.reto + allExercises().length * XP.ex;
  }
  function level() { return Math.min(100, 1 + Math.floor((99 * xpNow()) / Math.max(1, xpMax()))); }
  const RANKS = [[1, 'Observador/a clásico'], [10, 'Aprendiz de qubits'], [25, 'Domador/a de superposiciones'], [40, 'Tejedor/a de entrelazamientos'], [55, 'Programador/a cuántico'], [70, 'Arquitecto/a de algoritmos'], [85, 'Ingeniero/a cuántico'], [100, 'Maestro/a cuántico']];
  const rank = (lv) => RANKS.filter(([l]) => lv >= l).pop()[1];

  function award(kind, id, msg) {
    const bag = P[kind];
    if (bag[id]) return false;
    bag[id] = true; save();
    const pts = { lessons: XP.lesson, checks: XP.check, labs: XP.lab, retos: XP.reto, ex: XP.ex }[kind] || 0;
    UI.toast(`✨ +${pts} XP · ${msg || 'Progreso guardado'}`);
    return true;
  }
  QC.award = award;
  QC.progress = P;

  function renderLevel() {
    const lv = level();
    $('#levelNum').textContent = lv;
    $('#levelBar').style.width = `${lv}%`;
    $('#levelText').textContent = `Nivel ${lv}`;
    $('#levelChip').title = `${rank(lv)} · ${xpNow()} / ${xpMax()} XP`;
    // contador de tarjetas pendientes en el menú
    const b = $('#srsCount');
    if (b && QC.learn) { const n = srsDue().length; b.textContent = n; b.hidden = !n; b.title = `${n} tarjeta${n === 1 ? '' : 's'} para repasar hoy`; }
  }

  // ---------------- Navegación ----------------
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, qs] = h.split('?');
    return { parts: path.split('/').filter(Boolean), params: new URLSearchParams(qs || '') };
  }
  const view = () => $('#view');

  // Título de la pestaña según la página (historial, marcadores y pestañas más claros)
  const BASE_TITLE = 'QuantumLab ES';
  function updateTitle() {
    const h = $('#view h1') || $('#view h2');
    const t = h ? h.textContent.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim() : '';
    document.title = t && location.hash.replace(/^#\/?/, '') ? `${t} · ${BASE_TITLE}` : `${BASE_TITLE} · Curso de Computación Cuántica del 1 al 100`;
  }

  // Menú lateral en móvil: botón, fondo oscuro y tecla Escape
  function setSidebar(open) {
    const sb = $('#sidebar'), bd = $('#sidebarBackdrop'), btn = $('#menuBtn');
    sb.classList.toggle('open', open);
    if (bd) bd.hidden = !open;
    if (btn) { btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); }
  }

  function route() {
    if (QC._skipHash && location.hash === QC._skipHash) { QC._skipHash = null; return; }
    QC._skipHash = null;
    const { parts, params } = parseHash();
    const [a, b, c, d] = parts;
    const el = view();
    el.className = 'content fade-in';
    window.scrollTo(0, 0);
    // Marca en el menú la entrada más específica: la ruta exacta (#/lab/compositor), su sección (#/glosario)
    // o la página padre (una lección → Ruta de aprendizaje, un laboratorio → Laboratorios, un test → Tests)
    const PARENT = { m: '#/modulos', lab: '#/labs', test: '#/tests' };
    const hrefs = $$('.nav a').map((x) => x.getAttribute('href'));
    const current = [`#/${parts.slice(0, 2).join('/')}`, `#/${a || ''}`, PARENT[a]].find((h) => h && hrefs.includes(h)) || (!a ? '#/' : null);
    $$('.nav a').forEach((x) => {
      const on = x.getAttribute('href') === current;
      x.classList.toggle('active', on);
      if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
    });
    setSidebar(false);
    setTimeout(updateTitle, 0);
    try {
      if (!a) return pageHome(el);
      if (a === 'modulos') return pageModules(el);
      if (a === 'm' && b && c === 'l' && d) return pageLesson(el, +b, +d);
      if (a === 'm' && b) return pageModule(el, +b);
      if (a === 'labs') return pageLabs(el);
      if (a === 'lab' && b) return pageLab(el, b, params);
      if (a === 'retos') return pageRetos(el, params);
      if (a === 'tests') return pageTests(el);
      if (a === 'test' && b) return pageQuiz(el, b);
      if (a === 'chuleta') return QC.pages.chuleta(el, params);
      if (QC.pages && QC.pages[a]) return QC.pages[a](el, params);
      el.innerHTML = `<h1>Página no encontrada</h1><p><a href="#/">Volver al inicio</a></p>`;
    } catch (err) {
      console.error(err);
      el.innerHTML = `<h1>Ups…</h1><div class="error">${esc(err.stack || err.message)}</div>`;
    }
  }

  // ---------------- Páginas ----------------
  function nextLesson() {
    return allLessons().find((l) => !P.lessons[l.id]) || allLessons()[0];
  }

  function pageHome(el) {
    const L = allLessons(), done = L.filter((l) => P.lessons[l.id]).length, lv = level(), nx = nextLesson();
    const totalQ = Object.values(QC.quizzes).reduce((a, q) => a + q.length, 0);
    el.innerHTML = `
      <section class="hero">
        <svg class="hero-art" viewBox="0 0 200 200">${atomArt()}</svg>
        <span class="tag">Curso completo · Del nivel 1 al 100 · En español</span>
        <h1>Aprende <span class="grad-text">computación cuántica</span><br>programando</h1>
        <p>Desde qué es un qubit hasta el algoritmo de Shor, la criptografía post-cuántica y cómo ejecutar tus circuitos en computadoras cuánticas reales. Sencillo, visual y práctico.</p>
        <div class="row" style="margin-top:20px">
          <a class="btn btn-primary" href="#/m/${nx.m.id}/l/${nx.idx + 1}">${done ? '▶ Continuar' : '🚀 Empezar el curso'}: ${esc(nx.title)}</a>
          <a class="btn" href="#/lab/compositor">⚛ Abrir el compositor</a>
        </div>
      </section>
      ${learnCTAs(done)}
      ${QC.novedades ? `<div class="card pq-news">
        <div class="pq-news-tag">📰 Novedades · actualizado el ${esc(QC.novedades.updated)}</div>
        <h3>Lo que pasó en computación cuántica en 2026, explicado con el curso</h3>
        <p class="muted" style="margin:0 0 10px">Ventaja cuántica "verificable", qubits lógicos récord, Shor cada vez más barato y nuevos plazos para la criptografía post-cuántica.</p>
        <div class="row"><a class="btn btn-sm btn-primary" href="#/novedades">Ver las ${QC.novedades.items.length} novedades</a><a class="btn btn-sm" href="#/postcuantica">🛡️ La noticia de diciembre</a></div></div>` : ''}

      <div class="grid g4" style="margin-top:20px">
        <div class="card stat"><b class="grad-text">${lv}</b><span>Nivel · ${rank(lv)}</span></div>
        <div class="card stat"><b>${done}/${L.length}</b><span>Lecciones completadas</span></div>
        <div class="card stat"><b>${Object.keys(QC.labs).length}</b><span>Laboratorios interactivos</span></div>
        <div class="card stat"><b>${totalQ}+</b><span>Preguntas de test</span></div>
      </div>

      <h2>¿Cómo usar este curso?</h2>
      <div class="grid g4">
        ${[
          ['📖', 'Lee', 'Cada lección explica una idea con analogías, matemáticas mínimas y código.'],
          ['🧪', 'Experimenta', 'Abre los circuitos de cada lección en el compositor y cámbialos.'],
          ['✅', 'Comprueba', 'Pregunta rápida, ejercicios que se corrigen solos y test de cada módulo. Lo que falles vuelve en el repaso.'],
          ['🏆', 'Supera retos', 'Construye circuitos que produzcan un estado objetivo y sube de nivel.'],
        ].map(([i, t, d]) => `<div class="card"><div style="font-size:1.8rem">${i}</div><h3 style="margin:6px 0">${t}</h3><p class="muted small">${d}</p></div>`).join('')}
      </div>

      <h2>Ruta de aprendizaje</h2>
      <div class="grid g3">${QC.modules.map(moduleCard).join('')}</div>

      <h2>Laboratorios destacados</h2>
      <div class="grid g3">${Object.entries(QC.labs).slice(0, 6).map(([id, l]) => labCard(id, l)).join('')}</div>

      <div class="callout key" style="margin-top:30px"><b>Consejo de estudio</b>
      Dedica 30–45 minutos diarios. Primero lee la lección, después reproduce el circuito en el compositor <i>sin mirar</i>, y por último explícalo en voz alta como si se lo enseñaras a otra persona (técnica Feynman).</div>`;
  }

  /** Avisos de inicio: repaso pendiente y prueba de nivel */
  function learnCTAs(done) {
    const out = [], due = QC.learn ? srsDue().length : 0;
    if (due) out.push(`<a class="card cta-card" href="#/repaso"><span class="cta-ico">🔁</span><span><b>Tienes ${due} tarjeta${due === 1 ? '' : 's'} para repasar hoy</b><br><span class="small muted">Unos ${Math.max(1, Math.round(due / 2))} min. Repasar justo antes de olvidar es lo que fija la memoria.</span></span><span class="spacer"></span><span class="btn btn-sm btn-primary">Repasar</span></a>`);
    const pl = P.placement, pm = pl && QC.modules.find((m) => m.id === pl.start);
    if (!pl && done < 3) out.push(`<a class="card cta-card" href="#/nivel"><span class="cta-ico">🧭</span><span><b>¿Ya sabes algo de cuántica?</b><br><span class="small muted">Haz la prueba de nivel (${(QC.placement || []).length} preguntas, unos 4 min) y te diremos por qué módulo empezar.</span></span><span class="spacer"></span><span class="btn btn-sm">Hacer la prueba</span></a>`);
    else if (pm && !pm.lessons.every((l) => P.lessons[l.id])) out.push(`<div class="card cta-card"><span class="cta-ico">🧭</span><span><b>Tu prueba de nivel recomienda: módulo ${pm.id}, ${esc(pm.title)}</b><br><span class="small muted">Acertaste ${pl.score} de ${pl.total}.</span></span><span class="spacer"></span><a class="btn btn-sm" href="#/nivel">Repetir prueba</a><a class="btn btn-sm btn-primary" href="#/m/${pm.id}">Ir al módulo</a></div>`);
    return out.length ? `<div class="cta-list">${out.join('')}</div>` : '';
  }

  function moduleCard(m) {
    const done = m.lessons.filter((l) => P.lessons[l.id]).length;
    const pct = Math.round((done / m.lessons.length) * 100);
    const lvl = m.levelLabel || ['', 'Básico', 'Intermedio', 'Avanzado'][m.level];
    const rec = P.placement && P.placement.start === m.id;
    return `<a class="card module-card${rec ? ' recommended' : ''}" href="#/m/${m.id}">
      <div class="row"><div class="module-num">${m.icon || m.id}</div><div class="spacer"></div>${rec ? '<span class="tag rec-tag">🧭 Empieza aquí</span>' : ''}<span class="tag lv${m.level}">${lvl}</span></div>
      <h3 style="margin:6px 0 0">${m.id}. ${esc(m.title)}</h3>
      <div class="en">${esc(m.en)}</div>
      <p class="muted small" style="flex:1">${esc(m.desc)}</p>
      <div class="row small muted"><span>${m.lessons.length} lecciones</span><div class="spacer"></div><span>${pct}%</span></div>
      <div class="progress"><i style="width:${pct}%"></i></div>
    </a>`;
  }
  function labCard(id, l) {
    return `<a class="card" href="#/lab/${id}"><div class="row"><span style="font-size:1.8rem">${l.icon}</span><div class="spacer"></div>${P.labs[id] ? '<span class="tag lv1">✓ Visitado</span>' : ''}</div>
      <h3 style="margin:8px 0 4px">${esc(l.title)}</h3><p class="muted small">${esc(l.desc)}</p></a>`;
  }

  function pageModules(el) {
    if (QC.renderRuta && QC.ruta) return QC.renderRuta(el, moduleCard);
    el.innerHTML = `<h1>Ruta de aprendizaje</h1>
      <p class="muted">${QC.modules.length} módulos que van de lo más básico a lo más avanzado. Puedes seguirlos en orden (recomendado) o saltar al tema que te interese.</p>
      <div class="card cta-card" style="margin-bottom:16px"><span class="cta-ico">🧭</span><span>${P.placement
        ? `<b>Tu prueba de nivel recomienda empezar por el módulo ${P.placement.start}.</b><br><span class="small muted">Acertaste ${P.placement.score} de ${P.placement.total}. El módulo recomendado está marcado abajo.</span>`
        : '<b>¿No sabes por dónde empezar?</b><br><span class="small muted">La prueba de nivel (unos 4 min) mira qué sabes ya y te recomienda un módulo.</span>'}</span><span class="spacer"></span><a class="btn btn-sm" href="#/nivel">${P.placement ? 'Repetir la prueba' : 'Hacer la prueba de nivel'}</a></div>
      <div class="grid g3">${QC.modules.map(moduleCard).join('')}</div>`;
  }

  function pageModule(el, id) {
    const m = QC.modules.find((x) => x.id === id);
    if (!m) { el.innerHTML = '<h1>Módulo no encontrado</h1>'; return; }
    const quiz = QC.quizzes[id];
    el.innerHTML = `<div class="breadcrumb"><a href="#/modulos">Ruta</a> › Módulo ${m.id}</div>
      <div class="row"><div class="module-num" style="width:60px;height:60px;font-size:1.5rem">${m.icon || m.id}</div>
      <div><h1 style="margin:0">${esc(m.title)}</h1><div class="en">${esc(m.en)}</div></div></div>
      <p class="muted" style="font-size:1.05rem">${esc(m.desc)}</p>
      ${m.goals ? `<div class="callout key"><b>Al terminar este módulo podrás…</b><ul style="margin:4px 0">${m.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div>` : ''}
      <div class="card" style="padding:10px"><ul class="lesson-list">${m.lessons.map((l, i) => `
        <li><a href="#/m/${m.id}/l/${i + 1}"><span class="check ${P.lessons[l.id] ? 'done' : ''}">${P.lessons[l.id] ? '✓' : i + 1}</span>
        <span style="flex:1"><b>${esc(l.title)}</b> <span class="en">${esc(l.en || '')}</span></span><span class="small muted">${l.minutes || 10} min</span></a></li>`).join('')}
      </ul></div>
      ${(() => { const ex = allExercises().filter((e) => e.m === id); return ex.length ? `<div class="card" style="margin-top:16px"><div class="row"><div><h3 style="margin:0">✏️ Ejercicios resueltos</h3><p class="muted small" style="margin:4px 0 0">${ex.length} ejercicios con pista y solución · Resueltos: ${ex.filter((e) => P.ex[e.id]).length}/${ex.length}</p></div><div class="spacer"></div><a class="btn" href="#/ejercicios?m=${id}">Practicar</a></div></div>` : ''; })()}
      ${quiz ? `<div class="card" style="margin-top:16px"><div class="row"><div><h3 style="margin:0">📝 Test del módulo</h3><p class="muted small" style="margin:4px 0 0">${quiz.length} preguntas · Mejor puntuación: ${P.quizzes[id] != null ? P.quizzes[id] + '%' : '—'}</p></div><div class="spacer"></div><a class="btn btn-primary" href="#/test/${id}">Hacer el test</a></div></div>` : ''}`;
  }

  function pageLesson(el, mid, lnum) {
    const m = QC.modules.find((x) => x.id === mid);
    const l = m && m.lessons[lnum - 1];
    if (!l) { el.innerHTML = '<h1>Lección no encontrada</h1>'; return; }
    const L = allLessons(), gi = L.findIndex((x) => x.id === l.id), prev = L[gi - 1], next = L[gi + 1];
    const html = typeof l.html === 'function' ? l.html() : l.html;
    el.innerHTML = `<div class="breadcrumb"><a href="#/modulos">Ruta</a> › <a href="#/m/${m.id}">Módulo ${m.id}: ${esc(m.title)}</a> › Lección ${lnum}</div>
      <h1>${esc(l.title)}</h1>
      <div class="row muted small" style="margin-bottom:16px"><span class="en" style="font-size:1rem">${esc(l.en || '')}</span><span>·</span><span>⏱ ${l.minutes || 10} min</span><span>·</span><span>Lección ${lnum} de ${m.lessons.length}</span><span class="spacer"></span>${UI.helpBtn('lesson', '¿Cómo estudiar esta lección?')}</div>
      ${summaryHTML(l)}
      <article class="lesson-body">${html}</article>
      ${l.check ? quickHTML(l) : ''}
      <div class="row" style="margin-top:24px"><button class="btn ${P.lessons[l.id] ? '' : 'btn-primary'}" id="markDone">${P.lessons[l.id] ? '✓ Lección completada' : 'Marcar como completada (+10 XP)'}</button></div>
      ${(() => { const s = QC.rutaSiguiente && QC.rutaSiguiente(l.id); return s ? `<a class="card ruta-next" style="margin-top:20px" href="${s.href}"><span class="ruta-next-ico">${s.ico}</span><span><span class="small muted">🧭 ${s.etapa ? `¡Pasas a la siguiente etapa! ${esc(s.etapa)}` : 'Siguiente paso en la ruta'}</span><br><b>${esc(s.t)}</b><br><span class="small muted">${esc(s.por)}</span></span></a>` : ''; })()}
      <nav class="lesson-nav">
        ${prev ? `<a class="btn" href="#/m/${prev.m.id}/l/${prev.idx + 1}">← ${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="btn btn-primary" href="#/m/${next.m.id}/l/${next.idx + 1}">${esc(next.title)} →</a>` : `<a class="btn btn-primary" href="#/test/${m.id}">Hacer el test →</a>`}
      </nav>`;
    $('#markDone').onclick = () => { award('lessons', l.id, `Lección "${l.title}" completada`); $('#markDone').textContent = '✓ Lección completada'; $('#markDone').classList.remove('btn-primary'); };
    if (l.check) bindQuick(el, l);
    UI.glossify($('.lesson-body', el), { max: 25 });
    if (l.init) l.init(el);
  }

  // Resumen "En 30 segundos" (js/content/resumenes.js)
  function summaryHTML(l) {
    const sm = QC.summaries && QC.summaries[l.id];
    if (!sm) return '';
    return `<div class="tldr"><div class="tldr-h">⚡ En 30 segundos</div><p>${sm.simple}</p>
      ${sm.ideas && sm.ideas.length ? `<ul>${sm.ideas.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
      ${sm.analogia ? `<p class="small"><b>🧩 Imagínalo así:</b> ${sm.analogia}</p>` : ''}</div>`;
  }

  function quickHTML(l) {
    const c = l.check;
    return `<div class="quick"><div class="row" style="margin-bottom:6px"><h4 style="margin:0">🧠 Comprueba lo aprendido</h4><span class="spacer"></span>${UI.helpBtn('quick', '¿Cómo funciona?')}</div><div class="quiz-q" style="font-size:1.02rem">${c.q}</div>
      <div id="quickOpts">${c.o.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><div id="quickExp"></div></div>`;
  }
  function bindQuick(el, l) {
    $$('#quickOpts .opt', el).forEach((b) => (b.onclick = () => {
      const i = +b.dataset.i, ok = i === l.check.a;
      $$('#quickOpts .opt', el).forEach((x, k) => { x.disabled = true; if (k === l.check.a) x.classList.add('correct'); });
      if (!ok) b.classList.add('wrong');
      $('#quickExp', el).innerHTML = `<div class="explain">${ok ? '✅ <b>¡Correcto!</b> ' : '❌ <b>No exactamente.</b> '}${l.check.e || ''}</div>`;
      if (ok) award('checks', l.id, 'Pregunta rápida acertada');
      else { srsAdd('c:' + l.id); $('#quickExp', el).insertAdjacentHTML('beforeend', '<p class="small muted" style="margin:6px 0 0">🔁 La añadimos a tu <a href="#/repaso">repaso</a>: te la volveremos a preguntar.</p>'); }
    }));
  }

  function pageLabs(el) {
    el.innerHTML = `<div class="page-head"><h1>Laboratorios</h1>${UI.helpBtn('labs', '¿Por cuál empiezo?')}</div><p class="muted">Herramientas interactivas para experimentar. Todo se ejecuta en tu navegador con un simulador cuántico real (vector de estado).</p>
      <div class="grid g3">${Object.entries(QC.labs).map(([id, l]) => labCard(id, l)).join('')}</div>`;
  }

  function pageLab(el, id, params) {
    const lab = QC.labs[id];
    if (!lab) { el.innerHTML = '<h1>Laboratorio no encontrado</h1>'; return; }
    el.className = 'content wide fade-in';
    el.innerHTML = `<div class="breadcrumb"><a href="#/labs">Laboratorios</a> › ${esc(lab.title)}</div>
      <div class="page-head"><h1 style="margin-bottom:4px">${lab.icon} ${esc(lab.title)}</h1>${UI.helpBtn('lab:' + id)}</div><p class="muted" style="margin-top:0">${esc(lab.desc)}</p><div id="labRoot"></div>`;
    lab.render($('#labRoot'), params);
    setTimeout(() => award('labs', id, `Laboratorio "${lab.title}" explorado`), 4000);
  }

  function pageRetos(el, params) {
    const R = QC.retos || [], TIPOS = QC.retoTipos || { estado: ['🎯', 'Retos', ''] };
    const sel = params && params.get('tipo');
    const done = R.filter((r) => P.retos[r.id]).length;
    const L = QC.learn;
    const rules = (r) => [
      r.maxPuertas != null ? `✂️ máx. ${r.maxPuertas}` : '',
      r.permitidas ? `🔧 ${r.permitidas.map(L.gateLabel).join(' ')}` : '',
      r.conectividad === 'lineal' ? '🔗 lineal' : '',
    ].filter(Boolean).map((t) => `<span class="tag rule-tag">${esc(t)}</span>`).join('');
    const card = (r, i) => `<div class="card reto-card" data-tipo="${r.tipo}">
        <div class="row"><span class="tag lv${r.level}">${['', 'Fácil', 'Medio', 'Difícil'][r.level]}</span><span class="tag">${r.n} qubit${r.n > 1 ? 's' : ''}</span>${rules(r)}<div class="spacer"></div>${P.retos[r.id] ? '<span class="tag lv1">✓ Superado</span>' : ''}</div>
        <h3 style="margin:8px 0 4px">${i + 1}. ${esc(r.title)}</h3><p class="muted small">${r.desc}</p>
        <div class="ket-out small">${esc(r.targetText)}</div>
        <div class="card-actions"><a class="btn btn-sm ${P.retos[r.id] ? '' : 'btn-primary'}" href="#/lab/compositor?reto=${r.id}">${P.retos[r.id] ? '↻ Repetir' : '▶ Resolver'}</a>${UI.helpBtn('reto:' + r.id, 'Instrucciones')}</div></div>`;
    const tipos = Object.keys(TIPOS).filter((t) => R.some((r) => r.tipo === t));
    el.innerHTML = `<div class="page-head"><h1>🏆 Retos de circuitos</h1>${UI.helpBtn('retos', '¿Cómo funcionan los retos?')}</div>
      <p class="muted">Resuelve cada reto en el compositor: el sistema lo verifica solo comparando vectores de estado (la fase global no importa) y comprobando las reglas del reto. Completados: <b>${done}/${R.length}</b></p>
      <div class="row reto-tabs"><a class="btn btn-sm ${!sel ? 'btn-primary' : ''}" href="#/retos">Todos <span class="muted">${R.length}</span></a>${tipos.map((t) => {
        const n = R.filter((r) => r.tipo === t), d = n.filter((r) => P.retos[r.id]).length;
        return `<a class="btn btn-sm ${sel === t ? 'btn-primary' : ''}" href="#/retos?tipo=${t}">${TIPOS[t][0]} ${esc(TIPOS[t][1])} <span class="muted">${d}/${n.length}</span></a>`;
      }).join('')}</div>
      ${tipos.filter((t) => !sel || sel === t).map((t) => {
        const list = R.filter((r) => r.tipo === t);
        return `<section class="reto-sec" id="retos-${t}"><h2>${TIPOS[t][0]} ${esc(TIPOS[t][1])} <span class="muted small">${list.filter((r) => P.retos[r.id]).length}/${list.length}</span></h2>
          <p class="muted small" style="margin-top:-6px">${TIPOS[t][2] || ''}</p>
          <div class="grid g3">${list.map(card).join('')}</div></section>`;
      }).join('')}`;
  }

  // ---------------- Tests ----------------
  function pageTests(el) {
    el.innerHTML = `<div class="page-head"><h1>📝 Tests</h1>${UI.helpBtn('tests', '¿Cómo funcionan?')}</div><p class="muted">Cada test muestra la explicación de cada respuesta. Se guarda tu mejor puntuación y suma XP.</p>
      <div class="card" style="background:var(--grad-soft)"><div class="row"><div><h3 style="margin:0">🎓 Examen final</h3><p class="muted small" style="margin:4px 0 0">30 preguntas aleatorias de todos los módulos · Mejor: ${P.quizzes.final != null ? P.quizzes.final + '%' : '—'}</p></div><div class="spacer"></div><a class="btn btn-primary" href="#/test/final">Empezar examen</a></div></div>
      <div class="grid g3" style="margin-top:16px">${QC.modules.filter((m) => QC.quizzes[m.id]).map((m) => `<a class="card" href="#/test/${m.id}">
        <div class="row"><div class="module-num">${m.icon || m.id}</div><div class="spacer"></div><b>${P.quizzes[m.id] != null ? P.quizzes[m.id] + '%' : ''}</b></div>
        <h3 style="margin:8px 0 2px">${m.id}. ${esc(m.title)}</h3><p class="muted small">${QC.quizzes[m.id].length} preguntas</p>
        <div class="progress"><i style="width:${P.quizzes[m.id] || 0}%"></i></div></a>`).join('')}</div>`;
  }

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function pageQuiz(el, id) {
    let qs, title;
    // cada pregunta lleva su clave de repaso (q:<test>:<índice>) antes de barajar
    const withKeys = (mid) => QC.quizzes[mid].map((q, i) => ({ ...q, key: `q:${mid}:${i}` }));
    if (id === 'final') {
      qs = shuffle(Object.keys(QC.quizzes).flatMap(withKeys)).slice(0, 30);
      title = 'Examen final';
    } else {
      qs = QC.quizzes[id] ? withKeys(id) : null; title = `Test · Módulo ${id}: ${QC.modules.find((m) => m.id === +id)?.title || ''}`;
    }
    if (!qs) { el.innerHTML = '<h1>Test no encontrado</h1>'; return; }
    // barajar opciones manteniendo la respuesta correcta
    qs = qs.map((q) => { const idx = shuffle(q.o.map((_, i) => i)); return { ...q, o: idx.map((i) => q.o[i]), a: idx.indexOf(q.a) }; });
    let cur = 0, score = 0;
    const answers = [];
    function show() {
      const q = qs[cur];
      el.innerHTML = `<div class="breadcrumb"><a href="#/tests">Tests</a> › ${esc(title)}</div>
        <div class="quiz-head"><h2 style="margin:0">${esc(title)}</h2><div class="spacer"></div>${UI.helpBtn('test', 'Ayuda', 'icon-only')}<span class="tag">Pregunta ${cur + 1} / ${qs.length}</span><span class="tag lv1">✓ ${score}</span></div>
        <div class="progress"><i style="width:${(cur / qs.length) * 100}%"></i></div>
        <div class="card" style="margin-top:18px"><div class="quiz-q">${q.q}</div>
          <div>${q.o.map((o, i) => `<button class="opt" data-i="${i}"><b style="opacity:.6;margin-right:8px">${'ABCDEF'[i]}</b>${o}</button>`).join('')}</div>
          <div id="exp"></div>
          <div class="row" style="margin-top:14px"><div class="spacer"></div><button class="btn btn-primary" id="nextQ" style="display:none">${cur + 1 < qs.length ? 'Siguiente →' : 'Ver resultado'}</button></div>
        </div>`;
      $$('.opt', el).forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i, ok = i === q.a;
        if (ok) score++;
        else srsAdd(q.key);
        answers.push({ q, chosen: i, ok });
        $$('.opt', el).forEach((x, k) => { x.disabled = true; if (k === q.a) x.classList.add('correct'); });
        if (!ok) b.classList.add('wrong');
        $('#exp', el).innerHTML = `<div class="explain">${ok ? '✅ <b>¡Correcto!</b> ' : '❌ <b>Incorrecto.</b> '}${q.e || ''}</div>`;
        $('#nextQ', el).style.display = '';
      }));
      $('#nextQ', el).onclick = () => { cur++; cur < qs.length ? show() : finish(); };
    }
    function finish() {
      const pct = Math.round((score / qs.length) * 100);
      const prevBest = P.quizzes[id];
      if (prevBest == null || pct > prevBest) { P.quizzes[id] = pct; save(); UI.toast(`🏅 Nueva mejor puntuación: ${pct}%`); }
      const msg = pct >= 90 ? '¡Excelente! Dominas este tema. 🚀' : pct >= 70 ? '¡Muy bien! Repasa los fallos y sigue adelante.' : pct >= 50 ? 'Vas por buen camino. Repasa las lecciones del módulo.' : 'Te recomiendo releer las lecciones y volver a intentarlo. ¡Tú puedes!';
      const C = 2 * Math.PI * 60;
      el.innerHTML = `<div class="breadcrumb"><a href="#/tests">Tests</a> › ${esc(title)}</div>
        <div class="card" style="text-align:center">
          <svg class="score-ring" viewBox="0 0 150 150"><circle cx="75" cy="75" r="60" fill="none" stroke="var(--panel-2)" stroke-width="12"/>
          <circle cx="75" cy="75" r="60" fill="none" stroke="url(#gr)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}" transform="rotate(-90 75 75)"/>
          <defs><linearGradient id="gr"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
          <text x="75" y="84" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor">${pct}%</text></svg>
          <h2 style="margin:10px 0 4px">${score} de ${qs.length} correctas</h2><p class="muted">${msg}</p>
          <div class="row" style="justify-content:center"><a class="btn" href="#/test/${id}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')),0)">↻ Repetir</a>
          ${id !== 'final' ? `<a class="btn" href="#/m/${id}">Repasar módulo</a>` : ''}<a class="btn btn-primary" href="#/tests">Más tests</a></div>
          ${score < qs.length ? `<p class="small" style="margin-top:14px">🔁 Las <b>${qs.length - score}</b> preguntas falladas se han añadido a tu <a href="#/repaso">repaso espaciado</a>: volverán hoy y, cuando las aciertes, cada vez más espaciadas.</p>` : ''}
        </div>
        <h2>Revisión</h2>${answers.map((a, i) => `<div class="card" style="margin-bottom:10px;border-left:4px solid ${a.ok ? 'var(--green)' : 'var(--red)'}">
          <b>${i + 1}. ${a.q.q}</b><p class="small" style="margin:6px 0">${a.ok ? '✅' : `❌ Elegiste: <i>${a.q.o[a.chosen]}</i><br>✔`} Correcta: <b>${a.q.o[a.q.a]}</b></p><p class="small muted" style="margin:0">${a.q.e || ''}</p></div>`).join('')}`;
    }
    show();
  }

  // ---------------- Búsqueda ----------------
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function buildIndex() {
    const idx = [];
    QC.modules.forEach((m) => {
      idx.push({ t: `Módulo ${m.id}: ${m.title}`, h: `#/m/${m.id}`, k: norm(m.title + ' ' + m.en + ' ' + m.desc) });
      m.lessons.forEach((l, i) => idx.push({ t: `📖 ${l.title}`, h: `#/m/${m.id}/l/${i + 1}`, k: norm(l.title + ' ' + (l.en || '') + ' ' + (l.tags || '')) }));
    });
    Object.entries(QC.labs).forEach(([id, l]) => idx.push({ t: `${l.icon} ${l.title}`, h: `#/lab/${id}`, k: norm(l.title + ' ' + l.desc) }));
    allExercises().forEach((e) => idx.push({ t: `✏️ Ejercicio: ${e.t}`, h: `#/ejercicios?m=${e.m}&e=${e.id}`, k: norm(e.t + ' ' + e.q.replace(/<[^>]+>/g, '')) }));
    (QC.glossary || []).forEach((g) => idx.push({ t: `📚 ${g.es} (${g.en})`, h: `#/glosario?q=${encodeURIComponent(g.es)}`, k: norm(g.es + ' ' + g.en) }));
    if (QC.pqc) idx.push({ t: '🛡️ Criptografía post-cuántica, explicada (noticia de diciembre de 2026)', h: '#/postcuantica',
      k: norm('criptografia post-cuantica pqc noticia anthropic nsa contraseñas descifrar ml-kem ml-dsa x25519mlkem768 tls https signal imessage ssh lwe reticulos retículos hibrido seguridad cifrado encriptacion') });
    if (QC.mathPlan) {
      idx.push({ t: '🧮 Plan de matemáticas para la cuántica', h: '#/matematicas', k: norm('plan matematicas algebra lineal complejos estudiar profundidad calculo probabilidad') });
      QC.mathPlan.fases.forEach((f) => f.temas.forEach(([t]) => idx.push({ t: `🧮 ${t}`, h: '#/matematicas', k: norm('matematicas ' + t) })));
    }
    if (QC.novedades) {
      idx.push({ t: '📰 Novedades 2026: lo más importante del año', h: '#/novedades', k: norm('novedades noticias 2026 actualidad ultimas recientes hoy') });
      QC.novedades.items.forEach((n) => idx.push({ t: `📰 ${n.titulo}`, h: '#/novedades', k: norm(n.titulo + ' ' + n.que.replace(/<[^>]+>/g, '')) }));
    }
    return idx;
  }
  function setupSearch() {
    let idx = null;
    const input = $('#searchInput'), box = $('#searchResults');
    input.addEventListener('input', () => {
      idx = idx || buildIndex();
      const q = norm(input.value.trim());
      if (q.length < 2) { box.classList.remove('open'); return; }
      const res = idx.filter((x) => x.k.includes(q) || norm(x.t).includes(q)).slice(0, 12);
      box.innerHTML = res.length ? res.map((r) => `<a href="${r.h}">${esc(r.t)}</a>`).join('') : '<a class="muted">Sin resultados</a>';
      box.classList.add('open');
    });
    // Enter abre el primer resultado; Escape cierra la lista
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { box.classList.remove('open'); input.value = ''; input.blur(); }
      if (e.key === 'Enter') { const first = box.querySelector('a[href]'); if (first && box.classList.contains('open')) { location.hash = first.getAttribute('href'); box.classList.remove('open'); input.value = ''; input.blur(); } }
    });
    box.addEventListener('click', () => { box.classList.remove('open'); input.value = ''; });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search')) box.classList.remove('open'); });
  }

  // ---------------- Arte ----------------
  function atomArt() {
    return `<defs><linearGradient id="ag" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
      <g fill="none" stroke="url(#ag)" stroke-width="2.2" opacity=".85">
      <ellipse cx="100" cy="100" rx="85" ry="30"/><ellipse cx="100" cy="100" rx="85" ry="30" transform="rotate(60 100 100)"/>
      <ellipse cx="100" cy="100" rx="85" ry="30" transform="rotate(120 100 100)"/></g>
      <circle cx="100" cy="100" r="12" fill="url(#ag)"/>
      <circle r="6" fill="#22d3ee"><animateMotion dur="5s" repeatCount="indefinite" path="M15,100 a85,30 0 1,0 170,0 a85,30 0 1,0 -170,0"/></circle>
      <circle r="6" fill="#f472b6"><animateMotion dur="7s" repeatCount="indefinite" path="M15,100 a85,30 0 1,0 170,0 a85,30 0 1,0 -170,0" transform="rotate(60 100 100)"/></circle>`;
  }
  QC.atomArt = atomArt;

  // ---------------- Arranque ----------------
  QC.srsAdd = srsAdd; QC.srsGrade = srsGrade; QC.srsDue = srsDue; QC.shuffle = shuffle;
  QC.XP = XP; QC.allExercises = allExercises; QC.level = level; QC.xpNow = xpNow; QC.xpMax = xpMax; QC.rank = rank; QC.save = save; QC.allLessons = allLessons;
  QC.resetProgress = () => { store.removeItem(KEY); location.hash = '#/'; location.reload(); };

  function init() {
    const theme = store.getItem('qlab-theme') || 'dark';
    document.documentElement.dataset.theme = theme;
    $('#themeBtn').onclick = () => {
      const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = t; store.setItem('qlab-theme', t);
      dispatchEvent(new Event('themechange'));
    };
    $('#menuBtn').onclick = () => setSidebar(!$('#sidebar').classList.contains('open'));
    const bd = $('#sidebarBackdrop'); if (bd) bd.onclick = () => setSidebar(false);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#sidebar').classList.contains('open')) { setSidebar(false); $('#menuBtn').focus(); } });
    // Atajo: "/" enfoca el buscador (salvo si ya estás escribiendo)
    document.addEventListener('keydown', (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault(); $('#searchInput').focus();
    });
    $('#modCount').textContent = QC.modules.length;
    $('#labCount').textContent = Object.keys(QC.labs).length;
    $('#exCount').textContent = allExercises().length;
    // pulsar en el menú la página en la que ya estás la vuelve a cargar (p. ej. salir de una sesión de repaso)
    $$('.nav a').forEach((a) => a.addEventListener('click', () => { if (a.getAttribute('href') === location.hash) setTimeout(route, 0); }));
    setupSearch();
    renderLevel();
    window.addEventListener('hashchange', route);
    route();
    registerSW();
  }

  // App instalable y disponible sin conexión (solo cuando se sirve por http/https, p. ej. GitHub Pages)
  function registerSW() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
  document.addEventListener('DOMContentLoaded', init);
})();
