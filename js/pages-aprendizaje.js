/* =====================================================================
 * pages-aprendizaje.js — Repaso espaciado (#/repaso) y prueba de nivel (#/nivel)
 * La lógica (cajas Leitner, racha) está en js/aprendizaje.js; aquí solo la interfaz.
 * ===================================================================== */
(function () {
  const { esc, $, $$ } = UI;
  const MAX_SESSION = 20;
  const BOX_LABEL = ['', 'Hoy', '1 día', '3 días', '1 semana', '16 días', '35 días'];

  /** Convierte una clave de repaso en una tarjeta que se puede mostrar (o null si ya no existe) */
  function resolveCard(key) {
    const i = key.indexOf(':'), t = key.slice(0, i), rest = key.slice(i + 1);
    if (t === 'q') {
      const j = rest.lastIndexOf(':'), mid = rest.slice(0, j), k = +rest.slice(j + 1);
      const q = QC.quizzes[mid] && QC.quizzes[mid][k];
      const m = QC.modules.find((x) => String(x.id) === mid);
      return q ? { key, type: 'mc', q: q.q, o: q.o, a: q.a, e: q.e, src: `📝 Test del módulo ${mid}${m ? ': ' + m.title : ''}`, link: `#/m/${mid}` } : null;
    }
    if (t === 'c') {
      const l = QC.allLessons().find((x) => x.id === rest);
      return l && l.check ? { key, type: 'mc', q: l.check.q, o: l.check.o, a: l.check.a, e: l.check.e, src: `🧠 Pregunta rápida · ${l.title}`, link: `#/m/${l.m.id}/l/${l.idx + 1}` } : null;
    }
    if (t === 'g') {
      const g = (QC.glossary || []).find((x) => x.es === rest);
      return g ? { key, type: 'card', g, src: `📚 Glosario${g.cat ? ' · ' + g.cat : ''}`, link: `#/glosario?q=${encodeURIComponent(g.es)}` } : null;
    }
    return null;
  }
  const fmtDate = (t) => new Date(t).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' });
  function whenTxt(t) {
    if (!t) return '—';
    const days = Math.round((t - Date.now()) / QC.learn.srs.DAY);
    return days <= 0 ? 'hoy' : days === 1 ? 'mañana' : `en ${days} días (${fmtDate(t)})`;
  }

  /* ================================================================ Repaso */
  QC.pages.repaso = (el) => {
    const P = QC.progress, S = QC.learn.srs;
    P.srs = P.srs || {}; P.srsLog = P.srsLog || {};
    // limpia tarjetas cuyo contenido ya no existe (p. ej. tras cambiar el banco de preguntas)
    Object.keys(P.srs).forEach((k) => { if (!resolveCard(k)) delete P.srs[k]; });

    function home() {
      const st = S.stats(P.srs), streak = S.streak(P.srsLog), maxBox = Math.max(1, ...st.boxes.slice(1));
      el.innerHTML = `<div class="page-head"><h1>🔁 Repaso de hoy</h1>${UI.helpBtn('repaso', '¿Cómo funciona?')}</div>
        <p class="muted">Lo que fallas vuelve a aparecer aquí <b>justo antes de que lo olvides</b>: hoy, mañana, en 3 días, en una semana… Cada acierto aleja el siguiente repaso; cada fallo lo devuelve a hoy. Es la técnica de estudio con más evidencia científica (repaso espaciado).</p>
        <div class="grid g3">
          <div class="card stat"><b class="grad-text">${st.due}</b><span>Para repasar hoy</span></div>
          <div class="card stat"><b>${st.total}</b><span>Tarjetas en total</span></div>
          <div class="card stat"><b>${streak ? '🔥 ' + streak : '0'}</b><span>Día${streak === 1 ? '' : 's'} seguido${streak === 1 ? '' : 's'} repasando</span></div>
        </div>
        <div class="card" style="margin-top:16px">
          ${st.due ? `<div class="row"><div><h3 style="margin:0">Tienes ${st.due} tarjeta${st.due === 1 ? '' : 's'} pendiente${st.due === 1 ? '' : 's'}</h3><p class="small muted" style="margin:4px 0 0">${st.due > MAX_SESSION ? `Haremos ${MAX_SESSION} ahora (sesiones cortas funcionan mejor).` : `Unos ${Math.max(1, Math.round(st.due / 2))} minutos.`}</p></div><div class="spacer"></div><button class="btn btn-primary" id="startRev">▶ Empezar repaso</button></div>`
            : st.total ? `<h3 style="margin:0">🎉 Nada pendiente por hoy</h3><p class="small muted" style="margin:4px 0 0">Próximo repaso: <b>${whenTxt(st.next)}</b>. Vuelve entonces: repasar antes de tiempo ayuda menos.</p>`
              : `<h3 style="margin:0">Tu mazo está vacío</h3><p class="small muted" style="margin:4px 0 0">Las tarjetas llegan solas cuando fallas una pregunta de un <a href="#/tests">test</a> o la pregunta rápida de una lección, o cuando marcas un término del <a href="#/glosario">glosario</a> con «No lo sabía» o «＋ Al repaso».</p>`}
          <div class="row" style="margin-top:12px"><button class="btn btn-sm" id="addTerms">＋ Añadir 10 términos básicos del glosario</button><a class="btn btn-sm" href="#/glosario">📚 Elegir términos en el glosario</a></div>
        </div>
        ${st.total ? `<h2>📦 Tus cajas</h2>
        <div class="card"><div class="srs-boxes">${st.boxes.slice(1).map((n, i) => `<div class="srs-box" title="Caja ${i + 1}: se repasa ${BOX_LABEL[i + 1] === 'Hoy' ? 'hoy' : 'cada ' + BOX_LABEL[i + 1]}">
          <div class="srs-bar"><i style="height:${(n / maxBox) * 100}%"></i></div><b>${n}</b><span class="small muted">Caja ${i + 1}</span><span class="small">${BOX_LABEL[i + 1]}</span></div>`).join('')}</div>
          <p class="small muted" style="margin-bottom:0">Cada acierto sube la tarjeta una caja (y la aleja en el tiempo); un fallo la devuelve a la caja 1. En la caja 6 ya está en tu memoria a largo plazo.</p></div>` : ''}`;
      const sb = $('#startRev', el); if (sb) sb.onclick = startSession;
      $('#addTerms', el).onclick = () => {
        const pool = (QC.glossary || []).filter((g) => g.cat === 'Fundamentos' && !P.srs['g:' + g.es]);
        const pick = (pool.length ? pool : (QC.glossary || []).filter((g) => !P.srs['g:' + g.es])).slice(0, 10);
        if (!pick.length) { UI.toast('Ya tienes todos los términos en tu repaso'); return; }
        pick.forEach((g) => S.add(P.srs, 'g:' + g.es));
        QC.save(); UI.toast(`🔁 ${pick.length} términos añadidos`); home();
      };
    }

    function startSession() {
      const queue = S.due(P.srs).map(resolveCard).filter(Boolean).slice(0, MAX_SESSION).map((c) => ({ ...c, retry: false }));
      const firstTry = { ok: 0, total: queue.length };
      let cur = 0;
      function show() {
        if (cur >= queue.length) return finish();
        const c = queue[cur];
        const head = `<div class="breadcrumb"><a href="#/repaso">Repaso</a> › Sesión</div>
          <div class="quiz-head"><h2 style="margin:0">🔁 Repaso</h2><div class="spacer"></div>${c.retry ? '<span class="tag lv2">2.º intento</span>' : ''}<span class="tag">${cur + 1} / ${queue.length}</span><button class="btn btn-sm" id="quitRev">Terminar</button></div>
          <div class="progress"><i style="width:${(cur / queue.length) * 100}%"></i></div>`;
        if (c.type === 'mc') {
          const order = QC.shuffle(c.o.map((_, i) => i));
          el.innerHTML = `${head}<div class="card" style="margin-top:18px"><p class="small muted" style="margin-top:0">${esc(c.src)}</p><div class="quiz-q">${c.q}</div>
            <div>${order.map((oi, k) => `<button class="opt" data-i="${oi}"><b style="opacity:.6;margin-right:8px">${k + 1}</b>${c.o[oi]}</button>`).join('')}</div>
            <div id="exp"></div><div class="row" style="margin-top:14px"><a class="small" href="${c.link}">Ver la lección</a><div class="spacer"></div><button class="btn btn-primary" id="nextQ" hidden>Siguiente →</button></div></div>`;
          $$('.opt', el).forEach((b) => (b.onclick = () => answer(+b.dataset.i === c.a, b)));
        } else {
          const g = c.g;
          el.innerHTML = `${head}<div class="card srs-flash" style="margin-top:18px;text-align:center"><p class="small muted" style="margin-top:0">${esc(c.src)}</p>
            <div class="small muted">¿Qué significa?</div><h2 style="margin:8px 0">${esc(g.es)}</h2><div class="en">${esc(g.en)}</div>
            <div id="back" hidden style="text-align:left;margin-top:14px">${g.simple ? `<p><b>En simple:</b> ${esc(g.simple)}</p>` : ''}<p class="small muted"><b>Técnico:</b> ${esc(g.def)}</p></div>
            <div class="row" style="justify-content:center;margin-top:14px" id="showRow"><button class="btn btn-primary" id="showBack">Mostrar respuesta</button></div>
            <div class="row" style="justify-content:center;margin-top:14px" id="gradeRow" hidden><span class="small muted">¿La sabías?</span><button class="btn" id="gNo">❌ No la sabía</button><button class="btn btn-primary" id="gYes">✅ La sabía</button></div>
            <div id="exp"></div><div class="row" style="margin-top:10px"><div class="spacer"></div><button class="btn btn-primary" id="nextQ" hidden>Siguiente →</button></div></div>`;
          $('#showBack', el).onclick = () => { $('#back', el).hidden = false; $('#showRow', el).hidden = true; $('#gradeRow', el).hidden = false; $('#gYes', el).focus(); };
          $('#gNo', el).onclick = () => answer(false);
          $('#gYes', el).onclick = () => answer(true);
        }
        $('#quitRev', el).onclick = finish;
      }
      // Teclado: 1–6 eligen opción, Espacio muestra la respuesta, Enter pasa a la siguiente
      let active = true;
      const keyH = (e) => {
        if (!active || !location.hash.startsWith('#/repaso')) { document.removeEventListener('keydown', keyH); return; }
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
        const nb = $('#nextQ', el), sb = $('#showBack', el);
        if (/^[1-6]$/.test(e.key)) { const b = $$('.opt', el)[+e.key - 1]; if (b && !b.disabled) b.click(); }
        else if (e.key === 'Enter' && nb && !nb.hidden) { e.preventDefault(); nb.click(); }
        else if (e.key === ' ' && sb && !$('#showRow', el).hidden) { e.preventDefault(); sb.click(); }
      };
      document.addEventListener('keydown', keyH);
      function answer(ok, btn) {
        const c = queue[cur];
        if (c.type === 'mc') {
          $$('.opt', el).forEach((x) => { x.disabled = true; if (+x.dataset.i === c.a) x.classList.add('correct'); });
          if (!ok && btn) btn.classList.add('wrong');
        } else { $('#gradeRow', el).hidden = true; }
        QC.srsGrade(c.key, ok);
        if (!c.retry && ok) firstTry.ok++;
        const card = P.srs[c.key];
        const again = !ok && !c.retry;
        if (again) queue.push({ ...c, retry: true });
        $('#exp', el).innerHTML = `<div class="explain">${ok ? `✅ <b>¡Bien!</b> Volverá ${whenTxt(card.due)} (caja ${card.b}).` : `❌ <b>Vuelve a la caja 1.</b> ${again ? 'Te la preguntamos otra vez al final de esta sesión.' : 'Saldrá de nuevo en tu próximo repaso.'}`} ${c.type === 'mc' ? (c.e || '') : ''}</div>`;
        const nb = $('#nextQ', el); nb.hidden = false; nb.textContent = cur + 1 < queue.length ? 'Siguiente →' : 'Ver resumen'; nb.focus();
        nb.onclick = () => { cur++; show(); };
      }
      function finish() {
        active = false;
        document.removeEventListener('keydown', keyH);
        const st = S.stats(P.srs), streak = S.streak(P.srsLog);
        const pct = firstTry.total ? Math.round((firstTry.ok / firstTry.total) * 100) : 0;
        el.innerHTML = `<div class="breadcrumb"><a href="#/repaso">Repaso</a> › Resumen</div>
          <div class="card" style="text-align:center"><div style="font-size:3rem">${pct >= 80 ? '🌟' : pct >= 50 ? '💪' : '🌱'}</div>
            <h2 style="margin:6px 0">Sesión terminada</h2>
            <p>Acertaste a la primera <b>${firstTry.ok} de ${firstTry.total}</b> (${pct} %).</p>
            <p class="muted">${streak ? `🔥 Llevas <b>${streak}</b> día${streak === 1 ? '' : 's'} seguido${streak === 1 ? '' : 's'} repasando.` : ''} ${st.due ? `Quedan <b>${st.due}</b> pendientes.` : `Próximo repaso: <b>${whenTxt(st.next)}</b>.`}</p>
            <div class="row" style="justify-content:center">${st.due ? '<button class="btn btn-primary" id="moreRev">▶ Seguir repasando</button>' : ''}<a class="btn" href="#/repaso" id="backRev">Volver al repaso</a><a class="btn" href="#/">Inicio</a></div></div>`;
        const mb = $('#moreRev', el); if (mb) mb.onclick = startSession;
        $('#backRev', el).onclick = (e) => { e.preventDefault(); home(); };
      }
      show();
    }
    home();
  };

  /* ================================================================ Prueba de nivel */
  QC.pages.nivel = (el) => {
    const P = QC.progress, Qs = QC.placement || [];
    const answers = [];   // índice elegido, -1 = "No lo sé"
    let cur = 0;
    const modTitle = (id) => { const m = QC.modules.find((x) => x.id === id); return m ? `${m.icon || ''} ${m.id}. ${m.title}` : `Módulo ${id}`; };

    function intro() {
      const prev = P.placement;
      el.innerHTML = `<div class="page-head"><h1>🧭 Prueba de nivel</h1>${UI.helpBtn('nivel', '¿Cómo funciona?')}</div>
        <div class="card" style="max-width:720px">
          <p style="margin-top:0">¿Ya sabes algo de computación cuántica? Responde <b>${Qs.length} preguntas cortas</b> (una o dos por módulo) y te diremos <b>por qué módulo empezar</b>.</p>
          <ul class="small"><li>Unos 4 minutos. No da XP ni cuenta para tu nivel.</li><li>Si no sabes una, pulsa <b>🤷 No lo sé</b>: adivinar solo te haría empezar demasiado adelante.</li><li>Puedes terminar cuando quieras.</li></ul>
          ${prev ? `<p class="small muted">Tu última prueba (${new Date(prev.date).toLocaleDateString('es')}): ${prev.score}/${prev.total} aciertos · recomendado el módulo ${prev.start}.</p>` : ''}
          <div class="row"><button class="btn btn-primary" id="startPl">Empezar</button><a class="btn" href="#/modulos">Prefiero elegir yo</a></div></div>`;
      $('#startPl', el).onclick = () => { cur = 0; answers.length = 0; show(); };
    }
    function show() {
      if (cur >= Qs.length) return finish();
      const q = Qs[cur];
      el.innerHTML = `<div class="breadcrumb"><a href="#/nivel">Prueba de nivel</a> › Pregunta ${cur + 1}</div>
        <div class="quiz-head"><h2 style="margin:0">🧭 Prueba de nivel</h2><div class="spacer"></div><span class="tag">${cur + 1} / ${Qs.length}</span><button class="btn btn-sm" id="endPl">Terminar ya</button></div>
        <div class="progress"><i style="width:${(cur / Qs.length) * 100}%"></i></div>
        <div class="card" style="margin-top:18px"><p class="small muted" style="margin-top:0">Tema: ${esc(modTitle(q.m))}</p><div class="quiz-q">${esc(q.q)}</div>
          <div>${q.o.map((o, i) => `<button class="opt" data-i="${i}"><b style="opacity:.6;margin-right:8px">${'ABCD'[i]}</b>${esc(o)}</button>`).join('')}
          <button class="opt opt-idk" data-i="-1">🤷 No lo sé</button></div></div>`;
      $$('.opt', el).forEach((b) => (b.onclick = () => { answers[cur] = +b.dataset.i; cur++; show(); }));
      $('#endPl', el).onclick = finish;
    }
    function finish() {
      const res = Qs.map((q, i) => ({ q, i, a: answers[i], state: answers[i] == null ? 'skip' : answers[i] === q.a ? 'ok' : answers[i] === -1 ? 'idk' : 'bad' }));
      const score = res.filter((r) => r.state === 'ok').length;
      const firstGap = res.find((r) => r.state !== 'ok');
      const lastMod = Math.max(...QC.modules.map((m) => m.id));
      const start = firstGap ? firstGap.q.m : Math.min(lastMod, Math.max(...Qs.map((q) => q.m)) + 1);
      P.placement = { date: Date.now(), start, score, total: Qs.length };
      QC.save();
      const mods = [...new Set(Qs.map((q) => q.m))];
      const ICON = { ok: '✅', bad: '❌', idk: '🤷', skip: '⬜' };
      el.innerHTML = `<div class="page-head"><h1>🧭 Tu resultado</h1></div>
        <div class="card cta-card recommended-box"><span class="cta-ico">🎯</span><span><b>Te recomendamos empezar por el módulo ${start}: ${esc(QC.modules.find((m) => m.id === start)?.title || '')}</b><br>
          <span class="small muted">${firstGap ? `Es el primer tema donde ${firstGap.state === 'bad' ? 'fallaste' : firstGap.state === 'idk' ? 'dijiste «No lo sé»' : 'no llegaste a responder'}. Los módulos anteriores los puedes repasar rápido o saltar.` : '¡Acertaste todo! Dominas las bases: ve a por los temas finales, los retos difíciles y el examen final.'}</span></span>
          <span class="spacer"></span><a class="btn btn-primary" href="#/m/${start}">Ir al módulo ${start}</a></div>
        <p>Acertaste <b>${score} de ${Qs.length}</b>.</p>
        <div class="card"><div class="table-wrap"><table class="pl-table"><tr><th>Módulo</th><th>Resultado</th><th></th></tr>
          ${mods.map((m) => { const rs = res.filter((r) => r.q.m === m); const all = rs.every((r) => r.state === 'ok');
            return `<tr class="${m === start ? 'pl-start' : ''}"><td>${esc(modTitle(m))}</td><td>${rs.map((r) => `<span title="${esc(r.q.q)}">${ICON[r.state]}</span>`).join(' ')}</td><td class="small">${m === start ? '🧭 <b>Empieza aquí</b>' : all ? '<span class="muted">Ya lo dominas</span>' : m < start ? '' : '<span class="muted">Pendiente</span>'}</td></tr>`; }).join('')}
        </table></div></div>
        <details class="ex-d" style="margin-top:14px"><summary>Ver las respuestas correctas</summary><div class="ex-body">${res.map((r) => `<p class="small"><b>${r.i + 1}. ${esc(r.q.q)}</b><br>${ICON[r.state]} Correcta: <b>${esc(r.q.o[r.q.a])}</b>${r.state === 'bad' ? ` · elegiste: <i>${esc(r.q.o[r.a])}</i>` : ''}</p>`).join('')}</div></details>
        <div class="row" style="margin-top:14px">${!firstGap ? '<a class="btn" href="#/retos?tipo=hardware">🔧 Retos de hardware real</a><a class="btn" href="#/test/final">🎓 Examen final</a>' : ''}<a class="btn" href="#/modulos">🗺️ Ver la ruta completa</a><button class="btn" id="againPl">↻ Repetir la prueba</button></div>`;
      $('#againPl', el).onclick = () => { cur = 0; answers.length = 0; show(); };
    }
    intro();
  };

  QC.resolveCard = resolveCard;
})();
