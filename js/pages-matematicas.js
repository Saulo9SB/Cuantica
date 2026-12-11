/* =====================================================================
 * pages-matematicas.js — #/matematicas
 *   Plan de matemáticas en profundidad: elige objetivo y horas por semana,
 *   el plan calcula el calendario; marca temas (se guardan en este
 *   navegador) y comprueba cada fase con código NumPy y autoevaluación.
 *   Datos en js/content/plan-matematicas.js.
 * ===================================================================== */
(function () {
  'use strict';
  const { esc, $, $$, code } = UI;
  const QC = window.QC;
  QC.pages = QC.pages || {};
  const KEY = 'qlab-mates';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* sin almacenamiento: el plan sigue funcionando */ } };

  QC.pages.matematicas = (el) => {
    const M = QC.mathPlan;
    if (!M) { el.innerHTML = '<p>No se encontró el plan.</p>'; return; }
    const st = Object.assign({ meta: 'algo', horas: 5, done: {} }, load());
    const HORAS = [3, 5, 8, 12];

    el.innerHTML = `<div class="page-head"><h1>🧮 Plan de matemáticas para la cuántica</h1></div>
      <p class="muted" style="font-size:1.05rem">${M.intro}</p>
      <div class="grid g2">
        <div class="card"><h3 style="margin-top:0">1. ¿Cuál es tu objetivo?</h3><div class="mp-metas" role="group" aria-label="Objetivo">
          ${M.metas.map((m) => `<button class="btn mp-meta" data-meta="${m.id}"><b>${esc(m.t)}</b><span class="small muted">${esc(m.d)}</span></button>`).join('')}</div></div>
        <div class="card"><h3 style="margin-top:0">2. ¿Cuántas horas por semana?</h3><div class="row" role="group" aria-label="Horas por semana">
          ${HORAS.map((h) => `<button class="btn btn-sm mp-h" data-h="${h}">${h} h</button>`).join('')}</div>
          <div id="mpResumen" class="mp-resumen"></div>
          <p class="small muted" style="margin:8px 0 0">¿No sabes por dónde empezar? Haz la <a href="#/nivel">prueba de nivel</a> o la autoevaluación de cada fase: si aciertas sus tres preguntas, sáltala.</p></div>
      </div>
      <details class="card mp-simb" style="margin-top:16px"><summary><b>🔤 Antes de empezar: cómo se leen los símbolos</b> <span class="small muted">(vuelve aquí cuando te atores con una fórmula)</span></summary>
        <div class="table-wrap"><table><tr><th scope="col">Símbolo</th><th scope="col">Se lee</th><th scope="col">Qué significa</th><th scope="col">Ejemplo</th></tr>
        ${(M.simbolos || []).map(([s, l, q, e]) => `<tr><td class="mp-sym">${esc(s)}</td><td>${esc(l)}</td><td>${esc(q)}</td><td><code>${esc(e)}</code></td></tr>`).join('')}</table></div></details>
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">🧭 Cómo usar este plan</h3>
        <ol class="small" style="margin:0;padding-left:20px"><li>Lee la <b>idea en una frase</b> de la fase para saber a dónde vas.</li>
        <li>Abre cada tema: primero la explicación <b>en sencillo</b>, luego el <b>ejemplo resuelto</b>; repítelo tú en papel sin mirar.</li>
        <li>Profundiza con los <b>recursos</b> y haz la <b>práctica</b> del curso.</li>
        <li>Comprueba con el <b>código de Python</b> y termina con la <b>autoevaluación</b>. Marca el tema solo cuando puedas explicarlo con tus palabras.</li></ol></div>
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">📅 Tu calendario</h3><div id="mpCal"></div>
        <div class="mp-bar" aria-hidden="true"><div id="mpBarFill"></div></div><p class="small muted" id="mpBarTxt" style="margin:6px 0 0"></p></div>
      <div id="mpFases"></div>
      <section class="card" style="margin-top:22px"><h2 style="margin-top:0">📚 Libros, de menos a más</h2>
        <table>${M.libros.map(([n, d]) => `<tr><td><b>${esc(n)}</b></td><td>${d}</td></tr>`).join('')}</table></section>
      <section class="card" style="margin-top:22px"><h2 style="margin-top:0">🧭 Cómo estudiar matemáticas sin abandonar</h2><ul>${M.consejos.map((c) => `<li>${c}</li>`).join('')}</ul></section>`;

    // Fases (se dibujan una vez; el resaltado y el calendario cambian con el objetivo y las horas)
    $('#mpFases', el).innerHTML = M.fases.map((f) => `
      <section class="card mp-fase" id="mp-${f.id}">
        <div class="mp-fase-head"><span class="mp-num">${f.n}</span><div><h2>${esc(f.t)}</h2>
          <div class="small muted"><span class="mp-sem" data-f="${f.id}"></span> · ~${f.h} h · <span class="mp-cnt" data-f="${f.id}"></span></div></div>
          <span class="mp-tag" data-f="${f.id}"></span></div>
        ${f.simple ? `<p class="mp-simple">🧸 <b>La idea en una frase:</b> ${f.simple}</p>` : ''}
        <p>${f.para}</p>
        <div class="mp-temas">${f.temas.map(([t, p, h], i) => {
          const [facil, ej] = (f.explica || [])[i] || ['', ''];
          return `<div class="mp-tema"><input type="checkbox" class="mp-chk" data-k="${f.id}-${i}" aria-label="Marcar como estudiado: ${esc(t)}">
            <details><summary><span class="mp-tnum">${f.n}.${i + 1}</span> ${esc(t)}</summary><div class="mp-exp">
              ${facil ? `<p>🧸 <b>En sencillo:</b> ${facil}</p>` : ''}
              ${ej ? `<p class="mp-ej">✏️ <b>Ejemplo resuelto:</b> ${ej}</p>` : ''}
              <p class="small">🔭 <b>Para qué sirve en cuántica:</b> ${esc(p)} · <a href="${h}">Ver la lección →</a></p>
            </div></details></div>`;
        }).join('')}</div>
        <div class="grid g2" style="margin-top:12px">
          <div><h3>📖 Recursos gratuitos</h3><ul class="small">${f.recursos.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a></li>`).join('')}</ul>
            <p class="small"><b>Practica:</b> <a href="${f.practica[0]}">${esc(f.practica[1])}</a></p></div>
          <div><h3>🎯 Sabrás que lo dominas cuando…</h3><p class="small">${esc(f.domina)}</p></div>
        </div>
        <details class="mp-det"><summary>🐍 Compruébalo con Python (NumPy)</summary>${code(f.py, 'python', `Fase ${f.n}`)}</details>
        <details class="mp-det"><summary>📝 Autoevaluación (${f.auto.length} preguntas)</summary><ol>${f.auto.map(([q, a]) => `<li><p>${esc(q)}</p><details><summary class="small">Ver respuesta</summary><p class="small">${esc(a)}</p></details></li>`).join('')}</ol></details>
      </section>`).join('');

    function draw() {
      const meta = M.metas.find((m) => m.id === st.meta) || M.metas[0];
      const fases = M.fases.filter((f) => meta.fases.includes(f.id));
      const total = fases.reduce((a, f) => a + f.h, 0);
      $$('.mp-meta', el).forEach((b) => { const on = b.dataset.meta === meta.id; b.classList.toggle('btn-primary', on); b.setAttribute('aria-pressed', String(on)); });
      $$('.mp-h', el).forEach((b) => { const on = +b.dataset.h === st.horas; b.classList.toggle('btn-primary', on); b.setAttribute('aria-pressed', String(on)); });
      const semanas = Math.ceil(total / st.horas);
      $('#mpResumen', el).innerHTML = `<b>${total} horas</b> en total → unas <b>${semanas} semanas</b> (${semanas >= 8 ? `~${Math.round(semanas / 4.3)} meses` : 'menos de 2 meses'}).`;

      // Calendario por fases
      // Semanas según las horas acumuladas: una fase puede empezar en la misma semana en que termina la anterior
      let acum = 0;
      const filas = fases.map((f) => {
        const ini = Math.floor(acum / st.horas) + 1;
        acum += f.h;
        const fin = Math.max(ini, Math.ceil(acum / st.horas));
        return { f, r: ini === fin ? `Semana ${ini}` : `Semanas ${ini}–${fin}` };
      });
      $('#mpCal', el).innerHTML = `<div class="table-wrap"><table><tr><th>Cuándo</th><th>Fase</th><th>Horas</th></tr>${filas.map(({ f, r }) => `<tr><td class="small">${r}</td><td><a href="#/matematicas" data-go="${f.id}">${f.n} · ${esc(f.t)}</a></td><td>${f.h} h</td></tr>`).join('')}</table></div>`;
      $$('[data-go]', el).forEach((a) => (a.onclick = (e) => { e.preventDefault(); $('#mp-' + a.dataset.go, el).scrollIntoView({ behavior: 'smooth' }); }));

      // Estado de cada fase
      const semMap = Object.fromEntries(filas.map(({ f, r }) => [f.id, r]));
      let hechos = 0, totalTemas = 0;
      M.fases.forEach((f) => {
        const en = meta.fases.includes(f.id);
        const n = f.temas.filter((_, i) => st.done[`${f.id}-${i}`]).length;
        if (en) { hechos += n; totalTemas += f.temas.length; }
        $(`#mp-${f.id}`, el).classList.toggle('mp-off', !en);
        $(`.mp-sem[data-f="${f.id}"]`, el).textContent = en ? semMap[f.id] : 'Opcional para tu objetivo';
        $(`.mp-cnt[data-f="${f.id}"]`, el).textContent = `${n}/${f.temas.length} temas`;
        $(`.mp-tag[data-f="${f.id}"]`, el).textContent = n === f.temas.length ? '✅ Completada' : en ? '' : 'Opcional';
      });
      const pct = totalTemas ? Math.round((100 * hechos) / totalTemas) : 0;
      $('#mpBarFill', el).style.width = pct + '%';
      $('#mpBarTxt', el).textContent = `Llevas ${hechos} de ${totalTemas} temas de tu plan (${pct} %). Tu avance se guarda en este navegador.`;
    }

    $$('.mp-meta', el).forEach((b) => (b.onclick = () => { st.meta = b.dataset.meta; save(st); draw(); }));
    $$('.mp-h', el).forEach((b) => (b.onclick = () => { st.horas = +b.dataset.h; save(st); draw(); }));
    $$('.mp-chk', el).forEach((c) => {
      c.checked = !!st.done[c.dataset.k];
      c.onchange = () => { if (c.checked) st.done[c.dataset.k] = 1; else delete st.done[c.dataset.k]; save(st); draw(); };
    });
    draw();
  };
})();
