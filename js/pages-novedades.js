/* =====================================================================
 * pages-novedades.js — #/novedades
 *   Las noticias de 2026 explicadas para quien sigue el curso: filtro por
 *   tema, "qué pasó / por qué importa / míralo con lupa", enlace a la
 *   lección que lo explica, la gráfica de cuánto cuesta romper RSA-2048
 *   y un mini test. Datos en js/content/novedades.js.
 * ===================================================================== */
(function () {
  'use strict';
  const { esc, $, $$ } = UI;
  const QC = window.QC;
  QC.pages = QC.pages || {};

  function rsaChart(rows) {
    // Barras horizontales en escala logarítmica (10^4 … 10^9)
    const W = 640, rowH = 34, left = 150, right = 120, top = 26, H = top + rows.length * rowH + 30;
    const lo = 4, hi = 9, x = (n) => left + ((Math.log10(n) - lo) / (hi - lo)) * (W - left - right);
    const ticks = [4, 5, 6, 7, 8, 9].map((p) => `<g><line x1="${x(10 ** p)}" x2="${x(10 ** p)}" y1="${top - 6}" y2="${H - 24}" stroke="var(--border)"/><text x="${x(10 ** p)}" y="${H - 8}" text-anchor="middle" class="nv-axis">10${['⁴', '⁵', '⁶', '⁷', '⁸', '⁹'][p - 4]}</text></g>`).join('');
    const bars = rows.map((r, i) => {
      const y = top + i * rowH;
      return `<g><title>${esc(r.y)} · ${esc(r.s)}: ${esc(r.t)} qubits · ${esc(r.d)}</title>
        <text x="${left - 10}" y="${y + 15}" text-anchor="end" class="nv-lbl"><tspan font-weight="700">${esc(r.y)}</tspan> · ${esc(r.s)}</text>
        <rect x="${left}" y="${y + 3}" width="${Math.max(4, x(r.n) - left)}" height="18" rx="5" fill="url(#nvg)"/>
        <text x="${x(r.n) + 8}" y="${y + 16}" class="nv-val">${esc(r.t)}</text></g>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="nv-chart" role="img" aria-label="Qubits físicos estimados para romper RSA-2048, de 2012 a 2026, en escala logarítmica">
      <defs><linearGradient id="nvg" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
      <text x="${left}" y="14" class="nv-axis">Qubits físicos (escala logarítmica: cada marca es ×10)</text>${ticks}${bars}</svg>`;
  }

  QC.pages.novedades = (el, params) => {
    const N = QC.novedades;
    if (!N) { el.innerHTML = '<p>No hay novedades cargadas.</p>'; return; }
    const C = N.cats;
    let cat = params && params.get && C[params.get('tema')] ? params.get('tema') : '';
    el.innerHTML = `<div class="page-head"><h1>📰 Novedades 2026</h1></div>
      <p class="muted" style="font-size:1.05rem">Lo más importante que pasó este año en computación cuántica, explicado con lo que ya sabes del curso. Cada noticia dice <b>qué pasó</b>, <b>por qué importa</b>, <b>qué mirar con lupa</b> y <b>qué lección lo explica</b>. <span class="small">Revisado el ${esc(N.updated)}.</span></p>
      <div class="card nv-tldr"><h3 style="margin-top:0">⚡ 2026 en 30 segundos</h3><ul>${N.resumen.map((r) => `<li>${r}</li>`).join('')}</ul></div>
      <div class="row nv-filters" role="group" aria-label="Filtrar por tema">
        <button class="btn btn-sm" data-c="">Todas <span class="muted">${N.items.length}</span></button>
        ${Object.entries(C).map(([k, [ic, nm]]) => `<button class="btn btn-sm" data-c="${k}">${ic} ${esc(nm)} <span class="muted">${N.items.filter((n) => n.cat === k).length}</span></button>`).join('')}
      </div>
      <div class="nv-list" id="nvList"></div>
      <section class="card" style="margin-top:22px"><h2 style="margin-top:0">📉 ¿Cuántos qubits hacen falta para romper RSA-2048?</h2>
        <p>Cada año alguien encuentra una forma más eficiente de ejecutar el <a href="#/m/7/l/3">algoritmo de Shor</a>. Por eso los expertos piden migrar <b>antes</b> de que exista la máquina: el listón baja más rápido de lo que suben los chips.</p>
        <div class="nv-chart-wrap">${rsaChart(N.rsa)}</div>
        <ul class="small muted nv-legend">${N.rsa.map((r) => `<li><b>${esc(r.y)} · ${esc(r.s)}:</b> ${esc(r.t)} qubits · ${esc(r.d)}.</li>`).join('')}</ul>
        <div class="callout warn"><b>Piensa como ingeniero/a</b>El número de qubits no lo es todo: también importan su calidad y su velocidad. Por eso hoy se comparan arquitecturas con <i>qubits × tiempo</i>. Y recuerda que los chips más grandes de 2026 tienen cientos o pocos miles de qubits físicos, todavía con demasiado ruido para Shor a esta escala.</div>
      </section>
      <section class="card" style="margin-top:22px"><h2 style="margin-top:0">📝 ¿Lo entendiste? (5 preguntas)</h2><div id="nvQuiz"></div></section>
      <section class="card" style="margin-top:22px"><h2 style="margin-top:0">🧐 Cómo leer la próxima noticia</h2>
        <p>Antes de compartir un titular cuántico, hazte las preguntas de la guía de <a href="#/aplicaciones">Aplicaciones</a>: ¿contra qué método clásico se compara?, ¿lo ha replicado otro grupo?, ¿son qubits físicos o lógicos?, ¿es una demostración o un producto? Y para el detalle de la noticia de criptografía de diciembre, lee <a href="#/postcuantica">Post-cuántica, explicada</a>.</p>
      </section>`;

    function draw() {
      $$('[data-c]', el).forEach((b) => b.classList.toggle('btn-primary', b.dataset.c === cat));
      const list = N.items.filter((n) => !cat || n.cat === cat);
      $('#nvList', el).innerHTML = list.map((n) => {
        const [ic, nm] = C[n.cat];
        return `<article class="card nv-item" id="nv-${n.id}">
          <div class="nv-meta"><span class="nv-date">${esc(n.fecha)}</span><span class="nv-cat">${ic} ${esc(nm)}</span></div>
          <h3>${esc(n.titulo)}</h3>
          <p><b>📌 Qué pasó.</b> ${n.que}</p>
          <p><b>💡 Por qué importa.</b> ${n.importa}</p>
          <p class="nv-ojo"><b>🔍 Con lupa.</b> ${n.ojo}</p>
          <div class="row"><a class="btn btn-sm btn-primary" href="${n.lecc[1]}">📖 ${esc(n.lecc[0])}</a>
          <a class="btn btn-sm" href="${n.fuente[1]}" target="_blank" rel="noopener">Fuente: ${esc(n.fuente[0])} ↗</a></div>
        </article>`;
      }).join('');
      UI.glossify($('#nvList', el), { max: 25 });
    }
    $$('[data-c]', el).forEach((b) => (b.onclick = () => { cat = b.dataset.c; draw(); }));
    draw();

    // Mini test: una pregunta tras otra, con explicación
    const Q = N.quiz;
    let i = 0, ok = 0;
    const qz = $('#nvQuiz', el);
    function ask() {
      if (i >= Q.length) {
        qz.innerHTML = `<p style="font-size:1.1rem"><b>${ok} / ${Q.length}</b> ${ok === Q.length ? '🏆 ¡Perfecto! Estás al día.' : ok >= 3 ? '👍 Bien. Repasa las noticias que fallaste.' : '📖 Vuelve a leer las tarjetas de arriba y prueba otra vez.'}</p>
          <button class="btn btn-sm" id="nvAgain">↻ Repetir</button>`;
        $('#nvAgain', qz).onclick = () => { i = 0; ok = 0; ask(); };
        return;
      }
      const q = Q[i];
      qz.innerHTML = `<p class="small muted">Pregunta ${i + 1} de ${Q.length}</p><p><b>${esc(q.q)}</b></p>
        <div class="nv-opts">${q.o.map((o, k) => `<button class="btn nv-opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div id="nvFb"></div>`;
      $$('.nv-opt', qz).forEach((b) => (b.onclick = () => {
        const k = +b.dataset.k, right = k === q.a;
        if (right) ok++;
        $$('.nv-opt', qz).forEach((x) => { x.disabled = true; x.classList.toggle('nv-right', +x.dataset.k === q.a); x.classList.toggle('nv-wrong', x === b && !right); });
        $('#nvFb', qz).innerHTML = `<div class="callout ${right ? 'tip' : 'warn'}"><b>${right ? '✅ ¡Correcto!' : '❌ No exactamente.'}</b>${esc(q.e)}</div><button class="btn btn-sm btn-primary" id="nvNext">${i + 1 < Q.length ? 'Siguiente →' : 'Ver resultado'}</button>`;
        $('#nvNext', qz).onclick = () => { i++; ask(); };
      }));
    }
    ask();
  };
})();
