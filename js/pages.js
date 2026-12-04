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
    const card = (e) => {
      const ok = !!P.ex[e.id], [ico, tl] = TIPOS[e.tipo] || ['📝', e.tipo];
      return `<div class="card ex-card ${ok ? 'done' : ''}" id="ex-${e.id}">
        <div class="row"><span class="tag">${ico} ${tl}</span><span class="tag lv${e.nivel}">${NIV[e.nivel] || ''}</span><span class="spacer"></span><span class="small muted">${e.id.replace('e', '')}</span>${UI.helpBtn('ex:' + e.id, '¿Qué hago?', 'icon-only')}</div>
        <h3>${ok ? '✅ ' : ''}${e.t}</h3>
        <div class="ex-q">${e.q}</div>
        ${e.abrir ? `<div class="row" style="margin:10px 0"><a class="btn btn-sm" href="${composerLink(e.abrir)}">⚛️ Empezar en el compositor</a></div>` : ''}
        ${e.pista ? `<details class="ex-d"><summary>💡 Pista</summary><div class="ex-body">${e.pista}</div></details>` : ''}
        <details class="ex-d ex-sol" data-sol="${e.id}"><summary>✅ Ver solución</summary><div class="ex-body">${e.sol}${e.code ? UI.code(e.code.src, e.code.lang) : ''}<div class="ex-circ"></div></div></details>
        <div class="row" style="margin-top:12px"><button class="btn btn-sm ${ok ? '' : 'btn-primary'}" data-done="${e.id}">${ok ? '✓ Resuelto' : `Lo resolví (+${5} XP)`}</button></div>
      </div>`;
    };
    el.innerHTML = `<div class="page-head"><h1>✏️ Ejercicios resueltos</h1>${UI.helpBtn('ejercicios', '¿Cómo practicar?')}</div>
      <p class="muted">Practica con lápiz y papel, con código y con el compositor. Intenta cada ejercicio <b>antes</b> de abrir la pista; después compara con la solución y márcalo como resuelto.</p>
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
      b.textContent = '✓ Resuelto'; b.classList.remove('btn-primary');
      const c = $('#ex-' + id, el); c.classList.add('done');
      const h = $('h3', c); if (!h.textContent.startsWith('✅')) h.textContent = '✅ ' + h.textContent;
    }));
    if (focus) {
      const c = $('#ex-' + focus, el);
      if (c) { c.classList.add('focus'); setTimeout(() => c.scrollIntoView && c.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); }
    }
  };

  // Glosario, historia, aplicaciones, recursos y progreso están en js/pages-explorar.js
})();
