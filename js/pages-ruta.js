/* =====================================================================
 * pages-ruta.js — Dibuja la "Ruta de aprendizaje" (#/modulos) por etapas
 * (datos en js/content/ruta.js) con el avance real de cada paso, el
 * "siguiente paso" recomendado y, al final, todos los módulos por número.
 * También expone QC.rutaSiguiente(lessonId) para que la última lección de
 * cada paso enlace al siguiente paso de la ruta (no al módulo siguiente
 * por número).
 * ===================================================================== */
(function () {
  'use strict';
  const { esc } = UI;
  const QC = window.QC;
  const UMBRAL = 70; // % para dar por superado un test

  const modOf = (id) => QC.modules.find((m) => m.id === id);
  const mates = () => { try { return (JSON.parse(localStorage.getItem('qlab-mates')) || {}).done || {}; } catch (e) { return {}; } };

  // Información y avance de un paso: { t, href, ico, done, frac, min }
  function info(p) {
    const P = QC.progress;
    if (p.tipo === 'mod' || p.tipo === 'lecc') {
      const m = modOf(p.m);
      const ls = p.tipo === 'mod' ? m.lessons : m.lessons.slice(p.de - 1, p.a);
      const d = ls.filter((l) => P.lessons[l.id]).length;
      const min = ls.reduce((a, l) => a + (l.minutes || 10), 0);
      return {
        t: p.t || `Módulo ${m.id}: ${m.title}`, sub: p.tipo === 'lecc' ? `Módulo ${m.id}, lecciones ${p.de}–${p.a}` : `${ls.length} lecciones`,
        href: `#/m/${m.id}/l/${p.tipo === 'lecc' ? p.de : 1}`, ico: m.icon || '📘', frac: d / ls.length, done: d === ls.length, min, lessons: ls.map((l) => l.id),
        mod: p.tipo === 'mod' ? `#/m/${m.id}` : null,
      };
    }
    if (p.tipo === 'mates') {
      const plan = QC.mathPlan, done = mates();
      const fs = plan ? plan.fases.filter((f) => p.fases.includes(f.id)) : [];
      const tot = fs.reduce((a, f) => a + f.temas.length, 0);
      const d = fs.reduce((a, f) => a + f.temas.filter((_, i) => done[`${f.id}-${i}`]).length, 0);
      return { t: p.t, sub: `Plan de matemáticas · fase${fs.length > 1 ? 's' : ''} ${fs.map((f) => f.n).join(' y ')}`, href: '#/matematicas', ico: '🧮', frac: tot ? d / tot : 0, done: tot > 0 && d === tot, min: fs.reduce((a, f) => a + f.h * 60, 0) };
    }
    if (p.tipo === 'lab') {
      const l = (QC.labs || {})[p.id] || { title: p.id, icon: '🧪' };
      return { t: `Laboratorio: ${l.title}`, sub: 'Práctica interactiva', href: `#/lab/${p.id}`, ico: l.icon || '🧪', frac: P.labs[p.id] ? 1 : 0, done: !!P.labs[p.id], min: 20 };
    }
    if (p.tipo === 'test') {
      const ok = p.ms.filter((m) => (P.quizzes[m] || 0) >= UMBRAL).length;
      return { t: p.t, sub: p.ms.map((m) => `M${m}: ${P.quizzes[m] != null ? P.quizzes[m] + ' %' : '—'}`).join(' · '), href: p.ms.length === 1 ? `#/test/${p.ms[0]}` : '#/tests', ico: '📝', frac: ok / p.ms.length, done: ok === p.ms.length, min: p.ms.length * 10 };
    }
    return { t: p.t, sub: '', href: p.h, ico: '🔗', frac: 0, done: false, min: 15 };
  }

  // El primer paso obligatorio sin terminar es el "siguiente paso"
  function actual() {
    for (const e of QC.ruta) for (const p of e.pasos) if (!p.opc && !info(p).done) return { e, p };
    return null;
  }

  QC.renderRuta = (el, moduleCard) => {
    const sig = actual();
    const hrs = (min) => (min >= 90 ? `~${Math.round(min / 60)} h` : `~${min} min`);
    el.innerHTML = `<h1>Ruta de aprendizaje</h1>
      <p class="muted" style="font-size:1.05rem">El curso en el orden recomendado: primero <b>lo básico</b>, luego lo <b>intermedio</b>, después lo <b>avanzado</b> y al final lo <b>profesional</b>. Los módulos conservan su número, pero aquí aparecen en el orden en que conviene estudiarlos, con las matemáticas, los laboratorios y los tests en el momento justo.</p>
      ${sig ? (() => { const i = info(sig.p); return `<a class="card ruta-next" href="${i.href}"><span class="ruta-next-ico">${i.ico}</span><span><span class="small muted">▶️ Tu siguiente paso · ${esc(sig.e.nivel)}</span><br><b>${esc(i.t)}</b><br><span class="small muted">${esc(sig.p.por)}</span></span></a>`; })()
        : '<div class="card ruta-next"><span class="ruta-next-ico">🏆</span><span><b>¡Terminaste la ruta!</b><br><span class="small muted">Sigue con proyectos propios y las novedades.</span></span></div>'}
      <p class="small muted">¿Ya sabes algo? Haz la <a href="#/nivel">prueba de nivel</a> y salta a tu etapa. Los pasos marcados como <b>opcional</b> no bloquean el avance.</p>
      <ol class="ruta-mapa" aria-label="Etapas">${QC.ruta.map((e) => `<li><a href="#/modulos" data-go="${e.id}">${e.ico} ${esc(e.nivel)}</a></li>`).join('')}</ol>
      ${QC.ruta.map((e) => {
        const ps = e.pasos.map((p) => ({ p, i: info(p) }));
        const obl = ps.filter((x) => !x.p.opc), hechos = obl.filter((x) => x.i.done).length;
        const pct = Math.round((100 * hechos) / obl.length);
        const min = obl.reduce((a, x) => a + x.i.min, 0);
        return `<section class="card ruta-etapa ruta-${e.id}" id="ruta-${e.id}">
          <div class="ruta-head"><h2>${e.ico} ${esc(e.t)}</h2><span class="small muted">${hrs(min)} · ${hechos}/${obl.length} pasos · ${pct} %</span></div>
          <div class="progress" aria-hidden="true"><i style="width:${pct}%"></i></div>
          <div class="grid g3 ruta-meta small">
            <div><b>🎯 Objetivo</b><br>${esc(e.meta)}</div>
            <div><b>🔑 Necesitas</b><br>${esc(e.req)}</div>
            <div><b>🏁 Al terminar podrás</b><br>${esc(e.logro)}</div></div>
          <ol class="ruta-pasos">${ps.map(({ p, i }, k) => {
            const cur = sig && sig.p === p;
            return `<li class="ruta-paso${i.done ? ' hecho' : ''}${cur ? ' actual' : ''}${p.opc ? ' opc' : ''}">
              <span class="ruta-estado" aria-hidden="true">${i.done ? '✓' : k + 1}</span>
              <a href="${i.href}" class="ruta-paso-main"><span class="ruta-ico">${i.ico}</span><span>
                <span class="ruta-tit"><b>${esc(i.t)}</b>${p.opc ? ' <span class="tag">opcional</span>' : ''}${cur ? ' <span class="tag rec-tag">▶️ Siguiente</span>' : ''}</span>
                <span class="small muted ruta-por">${esc(p.por)}</span>
                <span class="small muted">${esc(i.sub)} · ${hrs(i.min)}${i.done ? ' · ✅ hecho' : i.frac > 0 ? ` · ${Math.round(i.frac * 100)} %` : ''}</span></span></a>
              ${i.mod ? `<a class="small ruta-idx" href="${i.mod}" aria-label="Ver el índice del ${esc(i.t)}">Índice</a>` : ''}
            </li>`;
          }).join('')}</ol>
        </section>`;
      }).join('')}
      <details class="card" style="margin-top:20px"><summary><b>📚 Todos los módulos por número</b> <span class="small muted">(acceso directo)</span></summary>
        <div class="grid g3" style="margin-top:12px">${QC.modules.map(moduleCard).join('')}</div></details>`;
    el.querySelectorAll('[data-go]').forEach((a) => (a.onclick = (ev) => { ev.preventDefault(); el.querySelector('#ruta-' + a.dataset.go).scrollIntoView({ behavior: 'smooth' }); }));
  };

  // Para la última lección de un paso de la ruta: ¿cuál es el siguiente paso?
  QC.rutaSiguiente = (lessonId) => {
    const flat = [];
    QC.ruta.forEach((e) => e.pasos.forEach((p) => flat.push({ e, p })));
    for (let k = 0; k < flat.length; k++) {
      const i = info(flat[k].p);
      if (i.lessons && i.lessons[i.lessons.length - 1] === lessonId) {
        const n = flat.slice(k + 1).find((x) => !x.p.opc) || flat[k + 1];
        if (!n) return null;
        const ni = info(n.p);
        return { t: ni.t, href: ni.href, por: n.p.por, ico: ni.ico, etapa: n.e !== flat[k].e ? n.e.t : null };
      }
    }
    return null;
  };
})();
