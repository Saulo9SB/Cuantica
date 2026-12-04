/* Páginas: ejercicios resueltos (el resto de páginas está en pages-manual.js y pages-explorar.js) */
(function () {
  const { esc, $, $$, mat, code } = UI;
  const box = (type, title, body) => `<div class="callout ${type}"><b>${title}</b>${body}</div>`;
  const r2 = '<span class="frac"><span>1</span><span>√2</span></span>';
  QC.pages = {};

  // El manual de compuertas está en js/pages-manual.js

  /* ---------------- Ejercicios resueltos ---------------- */
  QC.pages.ejercicios = (el, params) => {
    const P = QC.progress;
    P.ex = P.ex || {};
    const all = QC.allExercises();
    const get = (k) => (params && params.get ? params.get(k) : null);
    const mSel = +(get('m') || 0), tipoSel = get('tipo') || '', focus = get('e');
    const TIPOS = { lapiz: ['✏️', 'Lápiz y papel'], codigo: ['💻', 'Código'], compositor: ['⚛️', 'Compositor'], concepto: ['💬', 'Concepto'] };
    const NIV = ['', 'Básico', 'Intermedio', 'Avanzado'];
    const href = (m, tipo) => '#/ejercicios' + ((m || tipo) ? '?' + [m ? 'm=' + m : '', tipo ? 'tipo=' + tipo : ''].filter(Boolean).join('&') : '');
    const list = all.filter((e) => (!mSel || e.m === mSel) && (!tipoSel || e.tipo === tipoSel));
    const done = all.filter((e) => P.ex[e.id]).length;
    const mods = [...new Set(all.map((e) => e.m))];
    const modTitle = (id) => { const m = QC.modules.find((x) => x.id === id); return m ? `${m.icon} Módulo ${m.id}: ${esc(m.title)}` : `Módulo ${id}`; };
    const composerLink = (qasm) => {
      try { const c = Q.parseQASM(qasm); return '#/lab/compositor?c=' + UI.encodeCircuit(UI.opsToComposer(c.n, c.ops)); } catch { return '#/lab/compositor'; }
    };
    // ---------- Autocorrección ----------
    const L = QC.learn;
    const qasmStart = (e, st) => (st.qasm ? 'OPENQASM 2.0;\ninclude "qelib1.inc";\n' : '') + `qreg q[${st.n}];\n` + (st.qasm ? `creg c[${st.n}];\n` : '')
      + (e.abrir ? e.abrir.replace(/^\s*qreg\s+q\[\d+\];\s*/, '').replace(/;\s*/g, ';\n') : '');
    const exHref = (e) => '#/lab/compositor?ex=' + e.id;
    const rulesTxt = (st) => {
      const r = [];
      if (st.maxPuertas != null) r.push(`máximo ${st.maxPuertas} compuertas`);
      if (st.permitidas) r.push('solo ' + st.permitidas.map(L.gateLabel).join(', '));
      if (st.requiere) Object.entries(st.requiere).forEach(([nm, k]) => r.push(`al menos ${k} ${L.gateLabel(nm)}`));
      if (st.medirTodos) r.push(`medir los ${st.medirTodos} qubits`);
      return r.length ? `<p class="small muted" style="margin:4px 0">Reglas: ${esc(r.join(' · '))}</p>` : '';
    };
    const checkHTML = (e, ok) => {
      const k = e.check;
      if (!k) return '';
      let h = '';
      if (k.campos) h += k.campos.map(([lab, , o = {}], i) => `<label class="chk-field"><span>${esc(lab)}</span><input type="text" autocomplete="off" spellcheck="false" data-k="campos" data-i="${i}" placeholder="${o.ang === 'rad' ? 'p. ej. pi/3 o 60°' : o.prob ? 'p. ej. 0.25, 1/4 o 25%' : 'tu respuesta'}"></label>`).join('')
        + '<p class="small muted chk-fmt">Puedes escribir 0.5, 0,5, 1/2, 50 %, √2/2, sqrt(3)/2, pi/4…</p>';
      if (k.textos) h += k.textos.map(([lab], i) => `<label class="chk-field"><span>${esc(lab)}</span><input type="text" autocomplete="off" spellcheck="false" data-k="textos" data-i="${i}"></label>`).join('');
      if (k.preguntas) h += k.preguntas.map((q, i) => `<fieldset class="chk-q" data-i="${i}"><legend>${esc(q.p)}${q.multi ? ' <span class="small muted">(marca todas las correctas)</span>' : ''}</legend>
        ${q.o.map((o, j) => `<label class="chk-opt"><input type="${q.multi ? 'checkbox' : 'radio'}" name="chk-${e.id}-${i}" value="${j}"> ${esc(o)}</label>`).join('')}</fieldset>`).join('');
      if (k.estado) {
        const st = k.estado;
        h += `<div class="chk-estado">${st.intro ? `<p class="small" style="margin:0 0 6px">${st.intro}</p>` : ''}
          <div class="ket-out small">Objetivo: ${esc(st.targetText)}</div>${rulesTxt(st)}
          <textarea class="chk-qasm" rows="${st.qasm ? 7 : 4}" spellcheck="false" aria-label="Circuito en OpenQASM">${esc(qasmStart(e, st))}</textarea>
          <div class="row" style="margin-top:6px"><a class="btn btn-sm" href="${exHref(e)}">⚛️ Resolver en el compositor (se corrige solo)</a><span class="small muted">o escribe el circuito en OpenQASM aquí arriba</span></div></div>`;
      }
      if (k.rubrica) h += `<fieldset class="chk-q chk-rub"><legend>Autoevaluación: marca lo que cumple tu trabajo</legend>${k.rubrica.map((r, i) => `<label class="chk-opt"><input type="checkbox" data-rub="${i}"> ${esc(r)}</label>`).join('')}</fieldset>`;
      return `<div class="ex-check" data-chk="${e.id}"><div class="ex-check-h">🧪 Comprueba tu respuesta</div>${h}
        <div class="row" style="margin-top:10px"><button class="btn btn-sm${ok ? '' : ' btn-primary'}" data-check="${e.id}">${ok ? 'Comprobar de nuevo' : 'Comprobar'}</button><span class="chk-msg small" role="status" aria-live="polite">${ok ? '✓ Ya lo resolviste.' : ''}</span></div></div>`;
    };
    const fails = {};
    function runCheck(e, wrap) {
      const k = e.check, ans = { campos: [], textos: [], preguntas: [], rubrica: [] };
      $$('input[data-k]', wrap).forEach((i) => (ans[i.dataset.k][+i.dataset.i] = i.value));
      (k.preguntas || []).forEach((q, i) => {
        const sel = $$(`input[name="chk-${e.id}-${i}"]:checked`, wrap).map((x) => +x.value);
        ans.preguntas[i] = q.multi ? sel : (sel.length ? sel[0] : null);
      });
      $$('input[data-rub]', wrap).forEach((i) => (ans.rubrica[+i.dataset.rub] = i.checked));
      const res = L.checkAnswer(k, ans);
      let ok = res.ok, total = 0, good = 0, extra = '';
      const mark = (node, v) => { node.classList.toggle('ok', v); node.classList.toggle('bad', !v); total++; if (v) good++; };
      (res.partes.campos || []).forEach((v, i) => mark($(`input[data-k="campos"][data-i="${i}"]`, wrap), v));
      (res.partes.textos || []).forEach((v, i) => mark($(`input[data-k="textos"][data-i="${i}"]`, wrap), v));
      (res.partes.preguntas || []).forEach((v, i) => mark($(`.chk-q[data-i="${i}"]`, wrap), v));
      if (k.rubrica) mark($('.chk-rub', wrap), res.partes.rubrica);
      if (k.estado) {
        const ta = $('.chk-qasm', wrap);
        let v = { ok: false, issues: [] };
        try {
          const circ = Q.parseQASM(ta.value);
          if (circ.n !== k.estado.n) v.issues = [`El circuito debe tener ${k.estado.n} qubit${k.estado.n > 1 ? 's' : ''} (qreg q[${k.estado.n}]).`];
          else {
            v = L.verifyGoal(k.estado, circ.ops, circ.n);
            if (!v.ok && v.f < 0.999) v.issues.unshift(`El estado no coincide con el objetivo (fidelidad ${(v.f * 100).toFixed(1)} %).`
              + (v.probsOk ? ' Las probabilidades ya coinciden: solo falta corregir un signo o una fase (Z, S o S†).' : ''));
          }
        } catch (err) { v.issues = ['Error en el código: ' + err.message]; }
        mark(ta, v.ok);
        ok = ok && v.ok;
        if (!v.ok) extra = `<ul class="goal-issues">${v.issues.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
      }
      const msg = $('.chk-msg', wrap);
      if (ok) {
        fails[e.id] = 0;
        const first = QC.award('ex', e.id, `Ejercicio "${e.t}" resuelto`);
        msg.innerHTML = `<span class="success" style="padding:3px 10px">✅ ¡Correcto!${first ? ' +' + (QC.XP ? QC.XP.ex : 5) + ' XP' : ''}</span> Compara tu razonamiento con la solución.`;
        markDone(e.id);
        const sol = $(`.ex-sol[data-sol="${e.id}"]`, el); if (sol && !sol.open) sol.open = true;
      } else {
        fails[e.id] = (fails[e.id] || 0) + 1;
        msg.innerHTML = `<span class="bad-txt">❌ ${total > 1 ? `Llevas bien ${good} de ${total}: revisa lo marcado en rojo.` : 'Todavía no: revísalo e inténtalo otra vez.'}</span>`
          + (fails[e.id] >= 2 && e.pista ? ' <button class="btn btn-sm" data-openhint>💡 Abrir la pista</button>' : '') + extra;
        const hb = $('[data-openhint]', msg);
        if (hb) hb.onclick = () => { const d = $('#ex-' + e.id + ' details.ex-d:not(.ex-sol)', el); if (d) { d.open = true; if (d.scrollIntoView) d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } };
      }
    }
    function markDone(id) {
      const c = $('#ex-' + id, el); if (!c) return;
      c.classList.add('done');
      const h = $('h3', c); if (!h.textContent.startsWith('✅')) h.textContent = '✅ ' + h.textContent;
      const b = $('[data-done]', c); if (b) { b.textContent = '✓ Resuelto'; b.classList.remove('btn-primary'); }
      const ck = $('[data-check]', c); if (ck) { ck.textContent = 'Comprobar de nuevo'; ck.classList.remove('btn-primary'); }
    }

    const card = (e) => {
      const ok = !!P.ex[e.id], [ico, tl] = TIPOS[e.tipo] || ['📝', e.tipo];
      return `<div class="card ex-card ${ok ? 'done' : ''}" id="ex-${e.id}">
        <div class="row"><span class="tag">${ico} ${tl}</span><span class="tag lv${e.nivel}">${NIV[e.nivel] || ''}</span><span class="spacer"></span><span class="small muted">${e.id.replace('e', '')}</span>${UI.helpBtn('ex:' + e.id, '¿Qué hago?', 'icon-only')}</div>
        <h3>${ok ? '✅ ' : ''}${e.t}</h3>
        <div class="ex-q">${e.q}</div>
        ${e.abrir && !(e.check && e.check.estado) ? `<div class="row" style="margin:10px 0"><a class="btn btn-sm" href="${composerLink(e.abrir)}">⚛️ Empezar en el compositor</a></div>` : ''}
        ${e.pista ? `<details class="ex-d"><summary>💡 Pista</summary><div class="ex-body">${e.pista}</div></details>` : ''}
        <details class="ex-d ex-sol" data-sol="${e.id}"><summary>✅ Ver solución</summary><div class="ex-body">${e.sol}${e.code ? UI.code(e.code.src, e.code.lang) : ''}<div class="ex-circ"></div></div></details>
        ${e.check ? checkHTML(e, ok)
          : `<div class="row" style="margin-top:12px"><button class="btn btn-sm ${ok ? '' : 'btn-primary'}" data-done="${e.id}">${ok ? '✓ Resuelto' : `Lo resolví (+${QC.XP ? QC.XP.ex : 5} XP)`}</button></div>`}
      </div>`;
    };
    el.innerHTML = `<div class="page-head"><h1>✏️ Ejercicios resueltos</h1>${UI.helpBtn('ejercicios', '¿Cómo practicar?')}</div>
      <p class="muted">Practica con lápiz y papel, con código y con el compositor. Intenta cada ejercicio <b>antes</b> de abrir la pista, escribe tu respuesta y pulsa <b>Comprobar</b>: se corrige al momento. Al acertar se abre la solución para que compares tu razonamiento.</p>
      <div class="card" style="padding:14px 18px">
        <div class="row"><b>Resueltos: ${done}/${all.length}</b><div class="progress" style="flex:1;min-width:140px"><i style="width:${(done / Math.max(1, all.length)) * 100}%"></i></div></div>
        <div class="row" style="margin-top:12px"><span class="small muted" style="width:60px">Módulo</span>
          <a class="btn btn-sm ${!mSel ? 'btn-primary' : ''}" href="${href(0, tipoSel)}">Todos</a>
          ${mods.map((m) => `<a class="btn btn-sm ${mSel === m ? 'btn-primary' : ''}" href="${href(m, tipoSel)}" title="${modTitle(m).replace(/"/g, '')}">${m}</a>`).join('')}</div>
        <div class="row" style="margin-top:8px"><span class="small muted" style="width:60px">Tipo</span>
          <a class="btn btn-sm ${!tipoSel ? 'btn-primary' : ''}" href="${href(mSel, '')}">Todos</a>
          ${Object.entries(TIPOS).map(([k, [i, l]]) => `<a class="btn btn-sm ${tipoSel === k ? 'btn-primary' : ''}" href="${href(mSel, k)}">${i} ${l}</a>`).join('')}</div>
      </div>
      ${list.length ? mods.filter((m) => list.some((e) => e.m === m)).map((m) => `<h2>${modTitle(m)}</h2>
        <div class="grid g2 ex-grid">${list.filter((e) => e.m === m).map(card).join('')}</div>
        <p class="small"><a href="#/m/${m}">Repasar las lecciones del módulo ${m} →</a></p>`).join('') : '<p class="muted">No hay ejercicios con ese filtro.</p>'}`;

    // Definiciones emergentes en los enunciados (pocas por tarjeta para no saturar)
    $$('.ex-q', el).forEach((q) => UI.glossify(q, { max: 3 }));
    // La solución con circuito se dibuja la primera vez que se abre
    $$('.ex-sol', el).forEach((d) => d.addEventListener('toggle', () => {
      const e = all.find((x) => x.id === d.dataset.sol), box = $('.ex-circ', d);
      if (d.open && e && e.circ && !box.dataset.ready) { box.innerHTML = UI.miniCircuit(e.circ); box.dataset.ready = '1'; }
    }));
    $$('[data-done]', el).forEach((b) => (b.onclick = () => {
      const id = b.dataset.done, e = all.find((x) => x.id === id);
      if (P.ex[id]) return;
      QC.award('ex', id, `Ejercicio "${e.t}" resuelto`);
      markDone(id);
    }));
    $$('[data-check]', el).forEach((b) => (b.onclick = () => {
      const e = all.find((x) => x.id === b.dataset.check);
      runCheck(e, b.closest('.ex-check'));
    }));
    // Enter en un campo = comprobar
    $$('.ex-check input[type="text"]', el).forEach((i) => i.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') { ev.preventDefault(); $('[data-check]', i.closest('.ex-check')).click(); }
    }));
    // Al editar, se quita la marca roja/verde de esa parte
    $$('.ex-check', el).forEach((w) => w.addEventListener('input', (ev) => {
      const t = ev.target.closest('input[type="text"], textarea, .chk-q');
      if (t) t.classList.remove('ok', 'bad');
    }));
    if (focus) {
      const c = $('#ex-' + focus, el);
      if (c) { c.classList.add('focus'); setTimeout(() => c.scrollIntoView && c.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); }
    }
  };

  // Glosario, historia, aplicaciones, recursos y progreso están en js/pages-explorar.js
})();
