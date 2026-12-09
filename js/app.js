/* App: progress model, router, views */
'use strict';
const main = () => document.getElementById('main');
const STAGES = [['explain', 'Explain'], ['demonstrate', 'Demonstrate'], ['guided', 'Guided practice'], ['independent', 'Independent'], ['critique', 'Critique'], ['revision', 'Revision']];

/* ---------- progress model ---------- */
function lessonItems(lid) {
  return LESSONS[lid].sections.filter(s => !s.optional).map(s => s.type === 'quiz' ? s.quizId : `L:${lid}:${s.id}`);
}
function moduleItems(m) {
  const ex = m.exercises.map((_, i) => `m${m.n}:ex:${i}`);
  const th = THEORY[m.n] ? [`m${m.n}:theory`, `qm${m.n}`] : [];
  if (m.lessons) return [...m.lessons.flatMap(lessonItems), ...th]; // exercises are counted through the assignments that include them; the rest are optional extra practice
  return [...th, `m${m.n}:lec`, ...ex, `m${m.n}:lab`, `m${m.n}:read`, `m${m.n}:reflect`];
}

/* Theory block shown on every module page */
function theoryBlock(m) {
  const T = THEORY[m.n]; if (!T) return [];
  const out = [h('h2', { id: 'theory' }, 'Theory'),
    h('div', { class: 'callout' }, h('p', null, h('b', null, 'Central idea: '), T.thesis)),
    h('h3', null, 'Frameworks & thinkers')];
  T.frameworks.forEach(f => out.push(h('div', { class: 'card', style: 'margin:10px 0' },
    h('p', { class: 'eyebrow', html: f.who }), h('h3', { style: 'margin-top:2px' }, f.name), h('p', { html: f.idea }),
    h('p', { style: 'font-size:.92rem;margin-bottom:0' }, h('b', null, 'Theory → practice: '), h('span', { html: f.apply })))));
  out.push(h('h3', null, 'Critical lens'), h('div', { html: T.critical }),
    h('h3', null, 'Discussion questions'), h('ol', null, T.questions.map(q => h('li', { html: q }))),
    reflection(`m${m.n}:theorynote`, { prompt: 'Theory response: answer one discussion question in 150–300 words, citing at least one framework above.', min: 150, max: 300 }),
    h('div', { class: 'sec-foot' }, completeBtn(`m${m.n}:theory`, 'Mark theory complete')),
    h('h3', null, 'Theory check'), quiz(`qm${m.n}`, T.quiz),
    h('p', { class: 'muted', style: 'font-size:.85rem' }, 'Ideas are paraphrased, not quoted. Dates and titles are for orientation; read the original sources before citing them.'));
  return out;
}
function pct(ids) { return ids.length ? Math.round(ids.filter(Store.isDone).length / ids.length * 100) : 0; }
function projItems(p) { return p.milestones.map((_, i) => `${p.id}:ms:${i}`); }
const bar = v => h('div', { class: 'bar', role: 'progressbar', 'aria-valuenow': v, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': `${v}% complete` }, h('span', { style: `width:${v}%` }));

/* ---------- nav ---------- */
function renderNav() {
  const nav = document.getElementById('nav'); nav.innerHTML = '';
  const link = (href, label, extra) => h('li', null, h('a', { href }, ...(Array.isArray(label) ? label : [label]), extra));
  nav.append(link('#/', 'Dashboard'));
  nav.append(h('li', { class: 'nav-h' }, 'Modules'));
  MODULES.forEach(m => nav.append(link(`#/m/${m.n}`, [h('span', { class: 'wk' }, String(m.n).padStart(2, '0')), m.title], h('span', { class: 'pct' }, pct(moduleItems(m)) + '%'))));
  nav.append(h('li', { class: 'nav-h' }, 'Studio'));
  [['#/projects', 'Major projects'], ['#/briefs', 'Client briefs'], ['#/critique', 'Critique Studio'], ['#/posters', 'Poster workshop'], ['#/drill', 'Name that tool'], ['#/extra-labs', 'Extra labs']].forEach(([a, b]) => nav.append(link(a, b)));
  nav.append(h('li', { class: 'nav-h' }, 'Reference'));
  [['#/theory', 'Theory map'], ['#/library', 'Reading library'], ['#/glossary', 'Glossary'], ['#/shortcuts', 'Windows shortcuts'], ['#/settings', 'Progress & data']].forEach(([a, b]) => nav.append(link(a, b)));
  markCurrent();
}
function markCurrent() {
  const hsh = location.hash || '#/';
  document.querySelectorAll('#nav a').forEach(a => {
    const href = a.getAttribute('href');
    const on = href === hsh || (href !== '#/' && (hsh.startsWith(href + '/') || hsh.startsWith(href + '?'))) || (href.startsWith('#/m/') && hsh.startsWith('#/l/') && LESSONS[hsh.slice(4)]?.module === +href.slice(4));
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}
window.addEventListener('progress', () => {
  document.querySelectorAll('#nav .pct').forEach((el, i) => el.textContent = pct(moduleItems(MODULES[i])) + '%');
  document.querySelectorAll('.toc a[data-id]').forEach(a => a.classList.toggle('done', Store.isDone(a.dataset.id)));
});

/* ---------- views ---------- */
const VIEWS = {};

VIEWS.dashboard = () => {
  const all = MODULES.flatMap(moduleItems), overall = pct(all);
  const next = MODULES.find(m => pct(moduleItems(m)) < 100) || MODULES[0];
  const out = [
    h('p', { class: 'eyebrow' }, '12 weeks · 36 core exercises · 4 major projects'),
    h('h1', null, 'Graphic Design Studio II'),
    h('p', null, 'Intermediate-to-advanced studio practice in Adobe Illustrator (Windows), with Photoshop for image-led posters and InDesign for multi-page layout, for learners who already know the Illustrator basics. Each week: explain → demonstrate → guided practice → independent work → critique → revision.'),
    h('div', { class: 'grid two' },
      h('div', { class: 'card' }, h('p', { class: 'eyebrow' }, 'Overall progress'), h('p', { class: 'score' }, overall + '%'), bar(overall),
        h('p', { class: 'muted', style: 'font-size:.85rem' }, 'Saved in this browser only. Use Progress & data to back up.')),
      h('div', { class: 'card' }, h('p', { class: 'eyebrow' }, 'Continue'), h('h3', { style: 'margin:.2em 0' }, `Week ${next.n}: ${next.title}`),
        h('p', { class: 'muted' }, next.summary), h('a', { class: 'btn primary', href: next.lessons ? `#/l/${next.lessons.find(l => pct(lessonItems(l)) < 100) || next.lessons[0]}` : `#/m/${next.n}` }, 'Open →')))
  ];
  out.push(h('h2', null, 'Modules'));
  const g = h('div', { class: 'grid' });
  MODULES.forEach(m => { const p = pct(moduleItems(m)); g.append(h('a', { class: 'card modcard', href: `#/m/${m.n}` }, h('span', { class: 'eyebrow' }, `Week ${m.n}` + (m.lessons ? ' · full lessons' : '')), h('h3', null, m.title), h('p', null, m.focus), bar(p), h('small', null, p + '% complete'))); });
  out.push(g);
  out.push(h('h2', null, 'Major projects'));
  const pg = h('div', { class: 'grid' });
  PROJECTS.forEach(p => { const v = pct(projItems(p)); pg.append(h('a', { class: 'card modcard', href: `#/p/${p.id}` }, h('span', { class: 'eyebrow' }, `Weeks ${p.weeks}`), h('h3', null, p.title), bar(v), h('small', null, v + '% of milestones'))); });
  out.push(pg);
  out.push(h('h2', null, 'Weekly routine'), routineWidget());
  return out;
};

function routineWidget() {
  const days = [['Mon', 'Theory', 45], ['Tue', 'Professional design analysis', 30], ['Wed', 'Software practice', 60], ['Thu', 'Sketching', 45], ['Fri', 'Exercise', 60], ['Sat', 'Project', 120], ['Sun', 'Critique', 30]];
  const sel = h('select', { id: 'wk-sel', style: 'width:auto' }, MODULES.map(m => h('option', { value: m.n }, `Week ${m.n}`)));
  const list = h('ul', { class: 'checklist' }), sum = h('p', { class: 'muted', 'aria-live': 'polite' });
  function draw() {
    const wk = sel.value, r = Store.routine(wk); list.innerHTML = ''; let mins = 0;
    days.forEach(([d, t, m], i) => {
      const id = `rt-${wk}-${i}`, cb = h('input', { type: 'checkbox', id }); cb.checked = !!r[i]; if (r[i]) mins += m;
      cb.onchange = () => { const o = Store.routine(wk); o[i] = cb.checked; Store.setRoutine(wk, o); draw(); };
      list.append(h('li', null, cb, h('label', { for: id }, h('b', null, d), ` · ${t} `, h('span', { class: 'muted' }, `${m} min`))));
    });
    sum.textContent = `${(mins / 60).toFixed(1)} of 6.5 hours logged for week ${wk}.`;
  }
  sel.onchange = draw; draw();
  return h('div', { class: 'card' }, h('label', { for: 'wk-sel' }, 'Week '), sel, list, sum);
}

/* Full exercise brief (data in exercise-briefs.js). Open by default for optional exercises. */
function exBriefHTML(B) {
  if (!B) return '';
  const li = a => a.map(x => `<li>${x}</li>`).join('');
  return `<h4>Why do this?</h4><p>${B.why}</p><h4>Set up</h4><p>${B.setup}</p>`
    + (B.terms ? `<h4>What the words mean</h4><dl class="ex-terms">${B.terms.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>` : '')
    + `<h4>Steps</h4><ol>${li(B.steps)}</ol><h4>You’re done when…</h4><ul class="ex-check">${li(B.check)}</ul>`
    + (B.avoid ? `<h4>Watch out for</h4><ul>${li(B.avoid)}</ul>` : '');
}
function exBrief(B, collapsed) {
  if (!B) return null;
  const d = h('details', { class: 'reveal ex-brief' }, h('summary', null, collapsed ? 'Full brief: steps and what “done” looks like' : 'Full brief'), h('div', { html: exBriefHTML(B) }));
  if (!collapsed) d.open = true;
  return d;
}

VIEWS.module = n => {
  const m = MODULES.find(x => x.n === +n); if (!m) return VIEWS.notfound();
  const p = pct(moduleItems(m));
  const out = [h('p', { class: 'eyebrow' }, `Week ${m.n} · ${m.focus}`), h('h1', null, m.title), h('p', null, m.summary), bar(p), h('small', null, p + '% complete')];
  if (m.lessons) {
    out.push(h('h2', null, 'Lessons'));
    const g = h('div', { class: 'grid two' });
    m.lessons.forEach(lid => { const L = LESSONS[lid], v = pct(lessonItems(lid)); g.append(h('a', { class: 'card modcard', href: `#/l/${lid}` }, h('span', { class: 'eyebrow' }, `Lesson ${lid.replace('-', '.')} · ${L.time}`), h('h3', null, L.title), h('p', null, L.sub), bar(v), h('small', null, v + '%'))); });
    out.push(g, ...theoryBlock(m));
  } else {
    out.push(h('div', { class: 'callout' }, h('p', null, h('b', null, 'Module guide. '), 'Core lecture, exercises and lab for this week. Full multi-lecture lessons like Module 1’s are still to be written for this module.')));
    out.push(h('h2', null, 'Objectives'), h('ul', null, m.objectives.map(o => h('li', null, o))));
    out.push(...theoryBlock(m));
    out.push(h('h2', null, 'Lecture'), h('div', { html: m.lecture }), h('div', { class: 'sec-foot' }, completeBtn(`m${m.n}:lec`, 'Mark lecture complete')));
  }
  out.push(h('h2', null, 'Three core exercises'));
  if (m.lessons) out.push(h('p', { class: 'muted' }, 'Most core exercises are built into a lesson’s main assignment, and are counted there. Any that aren’t are optional extra practice and don’t affect your progress.'));
  m.exercises.forEach((e, i) => {
    const id = `m${m.n}:ex:${i}`, cov = m.lessons ? (m.exCovered || [])[i] : undefined;
    const where = cov ? h('p', { style: 'margin:0 0 8px;font-size:.88rem' }, h('b', null, '✓ Part of '), h('a', { href: `#/l/${cov}?s=assign` }, `Assignment ${cov.replace('-', '.')}`), ` (Lesson ${cov.replace('-', '.')}: ${LESSONS[cov].title})`)
      : cov === null ? h('p', { style: 'margin:0 0 8px;font-size:.88rem' }, h('b', null, 'Optional extra practice. '), 'Not part of an assignment; not counted in progress.') : null;
    const B = (typeof EX_BRIEFS !== 'undefined') ? EX_BRIEFS[`${m.n}:${i}`] : null;
    out.push(h('div', { class: 'card', id: `ex-${m.n}-${i}`, style: 'margin:10px 0' }, h('h3', { style: 'margin-top:0' }, `Exercise ${m.n}.${i + 1} · ${e.t}`), where, h('p', { html: e.d }), programTip(`${m.n}:${i}`), clientPicker(`${m.n}:${i}`), exBrief(B, cov !== null), labPreview('ex', { id: `${m.n}:${i}`, title: e.t }),
      h('div', { class: 'row' }, cov ? null : completeBtn(id, cov === null ? 'Mark extra practice done' : 'Mark exercise done'),
        h('button', { class: 'btn small', type: 'button', onclick: () => printBrief(`Exercise ${m.n}.${i + 1}`, `<h1>Exercise ${m.n}.${i + 1} — ${esc(e.t)}</h1><p class="meta">Week ${m.n}: ${esc(m.title)}</p><h2>Brief</h2><p>${e.d}</p>${clientFor(`${m.n}:${i}`) ? clientHTML(clientFor(`${m.n}:${i}`)) : ''}${exBriefHTML(B)}<h2>Checklist</h2><ul>${(B ? B.check : ['Sketches before software', 'Exercise completed']).map(c => `<li class="box">${c}</li>`).join('')}<li class="box">Self-critique using the critique questions</li><li class="box">One revision made and noted</li></ul><h2>Notes</h2><p style="height:2.5in"></p>`) }, '🖨 Print brief'),
        h('a', { class: 'btn small', href: `#/critique?ex=${m.n}:${i}` }, 'Critique it →'))));
  });
  if (!m.lessons) {
    out.push(h('h2', null, 'Illustrator lab: ' + m.lab.title), h('p', null, h('a', { class: 'btn small', href: yt(m.lab.yt), target: '_blank', rel: 'noopener noreferrer' }, '▶ Find video tutorials on YouTube')),
      checklist(`m${m.n}:labstep`, m.lab.steps, { numbered: true }), h('div', { class: 'sec-foot' }, completeBtn(`m${m.n}:lab`, 'Mark lab complete')));
    if (m.indesign) out.push(h('h2', null, 'InDesign lab: ' + m.indesign.title), m.indesign.intro ? h('div', { html: m.indesign.intro }) : null, h('p', null, h('a', { class: 'btn small', href: yt(m.indesign.yt, 'InDesign'), target: '_blank', rel: 'noopener noreferrer' }, '▶ Find InDesign tutorials on YouTube')),
      checklist(`m${m.n}:idstep`, m.indesign.steps, { numbered: true }), h('div', { class: 'sec-foot' }, completeBtn(`m${m.n}:idlab`, 'Mark InDesign lab complete')));
    out.push(h('h2', null, 'Readings'), h('ul', null, m.readings.map(r => h('li', { html: r }))), h('p', { class: 'muted', style: 'font-size:.85rem' }, 'Read for argument, not quotation. Chapter titles come from the books’ contents pages; “~” page numbers are approximate. Verify before citing.'),
      h('div', { class: 'sec-foot' }, completeBtn(`m${m.n}:read`, 'Mark readings done')));
    out.push(h('h2', null, 'Reflection'), reflection(`m${m.n}:refl`, { prompt: 'What did this week change about how you see? Which exercise taught you the most, and what would you revise?', min: 80, max: 250 }),
      h('div', { class: 'sec-foot' }, completeBtn(`m${m.n}:reflect`, 'Mark reflection done')));
  }
  return out;
};

VIEWS.lesson = lid => {
  const L = LESSONS[lid]; if (!L) return VIEWS.notfound();
  const out = [h('div', { class: 'lesson-head' }, h('p', { class: 'eyebrow' }, `Module ${L.module} · Lesson ${lid.replace('-', '.')} · ${L.time}`), h('h1', null, L.title), h('p', null, L.sub))];
  const toc = h('nav', { class: 'toc', 'aria-label': 'Lesson sections' });
  L.sections.forEach(s => { const id = s.type === 'quiz' ? s.quizId : `L:${lid}:${s.id}`; toc.append(h('a', { href: `#/l/${lid}?s=${s.id}`, 'data-id': id, class: Store.isDone(id) ? 'done' : '', onclick: e => { e.preventDefault(); document.getElementById('s-' + s.id).scrollIntoView(); history.replaceState(null, '', `#/l/${lid}?s=${s.id}`); } }, s.title.replace(/^Lecture \d · /, ''))); });
  out.push(toc);
  L.sections.forEach(s => {
    const sec = h('section', { class: 'sec', id: 's-' + s.id, 'aria-labelledby': 'h-' + s.id });
    const stageIdx = STAGES.findIndex(x => x[0] === s.stage);
    sec.append(h('h2', { id: 'h-' + s.id }, s.title), h('ul', { class: 'seq', 'aria-label': 'Teaching stage' }, STAGES.map(([k, t], i) => h('li', { class: i === stageIdx ? 'on' : '' }, t))));
    if (s.html) sec.append(h('div', { html: s.html }));
    const sid = `L:${lid}:${s.id}`;
    if (s.type === 'labs') s.labs.forEach(lab => sec.append(h('h3', null, lab.title), h('p', null, h('a', { class: 'btn small', href: yt(lab.yt, lab.app), target: '_blank', rel: 'noopener noreferrer' }, '▶ Find video tutorials on YouTube')), checklist(`L:${lid}:lab${lab.id}`, lab.steps, { numbered: true }), labPreview(lid, lab)));
    if (s.type === 'exercises') s.exercises.forEach((e, i) => sec.append(h('div', { class: 'card', style: 'margin:10px 0' }, h('h3', { style: 'margin-top:0' }, e.t), h('p', { html: e.d }), completeBtn(`L:${lid}:sx${i}`, 'Mark done'))));
    if (s.type === 'assignment') sec.append(assignmentBlock(lid, s.assignment));
    if (s.type === 'quiz') sec.append(quiz(s.quizId, s.questions));
    if (s.type === 'reflect') sec.append(reflection(`L:${lid}:refl`, s.reflect));
    if (s.type !== 'quiz') sec.append(h('div', { class: 'sec-foot' }, completeBtn(sid)));
    out.push(sec);
  });
  const ids = Object.keys(LESSONS), i = ids.indexOf(lid);
  out.push(h('div', { class: 'row', style: 'margin-top:30px' }, i > 0 && LESSONS[ids[i - 1]].module === L.module ? h('a', { class: 'btn', href: `#/l/${ids[i - 1]}` }, '← Previous lesson') : null, h('a', { class: 'btn', href: `#/m/${L.module}` }, 'Module overview'), i < ids.length - 1 && LESSONS[ids[i + 1]].module === L.module ? h('a', { class: 'btn primary', href: `#/l/${ids[i + 1]}` }, 'Next lesson →') : (MODULES.some(m => m.n === L.module + 1) ? h('a', { class: 'btn primary', href: `#/m/${L.module + 1}` }, `On to Week ${L.module + 1} →`) : h('a', { class: 'btn primary', href: '#/projects' }, 'On to the projects →'))));
  return out;
};

function assignmentBlock(lid, a) {
  const wrap = h('div');
  wrap.append(h('div', { class: 'card', html: a.brief }), ...assignmentClients(lid));
  wrap.append(h('div', { class: 'row', style: 'margin:10px 0' }, h('button', { class: 'btn small', type: 'button', onclick: () => printBrief('Assignment', `<h1>Assignment ${lid.replace('-', '.')}</h1>${a.brief}<h2>Checklist</h2><ul>${a.checklist.map(c => `<li class="box">${esc(c)}</li>`).join('')}</ul><h2>Rubric</h2><table><tr><th>Criterion</th><th>Points</th><th>Score</th></tr>${a.rubric.map(r => `<tr><td>${esc(r.name)}</td><td>${r.pts}</td><td></td></tr>`).join('')}</table>`) }, '🖨 Print brief'), h('a', { class: 'btn small', href: '#/critique' }, 'Open Critique Studio →')));
  wrap.append(h('h3', null, 'Checklist'), checklist(`${a.id}:chk`, a.checklist));
  wrap.append(h('h3', null, 'Reflection'), reflection(`${a.id}:refl`, a.reflect));
  wrap.append(h('h3', null, 'Self-assessment rubric'), rubric(a.id, a.rubric));
  wrap.append(reveal(a.id + ':hints', 'Show possible approaches (only after you have sketched)', a.hints));
  return wrap;
}

VIEWS.projects = () => [h('h1', null, 'Major projects'), h('p', null, 'Four projects, each spanning three weeks. Each has milestones, a project sheet, and a 100-point rubric.'),
  h('div', { class: 'grid two' }, PROJECTS.map(p => h('a', { class: 'card modcard', href: `#/p/${p.id}` }, h('span', { class: 'eyebrow' }, `Weeks ${p.weeks}`), h('h3', null, p.title), h('p', null, p.brief), bar(pct(projItems(p))))))];

VIEWS.project = id => {
  const p = PROJECTS.find(x => x.id === id); if (!p) return VIEWS.notfound();
  const sheet = h('div');
  PROJECT_SHEET_FIELDS.forEach(([k, l]) => sheet.append(h('div', { style: 'margin:10px 0' }, reflection(`${p.id}:sheet:${k}`, { prompt: l, rows: 3 }))));
  const printSheet = () => printBrief(p.title, `<h1>${esc(p.title)}</h1><p class="meta">Weeks ${p.weeks}</p><p>${esc(p.brief)}</p>${clientFor(p.id) ? clientHTML(clientFor(p.id)) : ''}<h2>Project sheet</h2>${PROJECT_SHEET_FIELDS.map(([k, l]) => `<h3 style="font-size:11pt;margin:8pt 0 2pt">${esc(l)}</h3><p>${esc(Store.note(`${p.id}:sheet:${k}`)) || '<span style="color:#999">—</span>'}</p>`).join('')}<h2>Milestones</h2><ul>${p.milestones.map(m => `<li class="box">${esc(m)}</li>`).join('')}</ul>`);
  return [h('p', { class: 'eyebrow' }, `Major project · Weeks ${p.weeks}`), h('h1', null, p.title), h('p', null, p.brief), clientPicker(p.id),
    h('h2', null, 'Milestones'), checklist(`${p.id}:ms`, p.milestones),
    ...(p.indesign ? [h('h2', null, p.indesign.title), h('div', { html: p.indesign.intro }), h('p', null, h('a', { class: 'btn small', href: yt(p.indesign.yt, 'InDesign'), target: '_blank', rel: 'noopener noreferrer' }, '▶ Find InDesign tutorials on YouTube')), checklist(`${p.id}:id`, p.indesign.steps, { numbered: true })] : []),
    ...(p.photoshop ? [h('h2', null, p.photoshop.title), h('div', { html: p.photoshop.intro }), h('p', null, h('a', { class: 'btn small', href: yt(p.photoshop.yt, 'Photoshop'), target: '_blank', rel: 'noopener noreferrer' }, '▶ Find Photoshop tutorials on YouTube')), checklist(`${p.id}:ps`, p.photoshop.steps, { numbered: true })] : []),
    h('h2', null, 'Project sheet'), h('p', { class: 'muted' }, 'A planning form. Fill it in before designing, and revisit it at critique.'), sheet,
    h('button', { class: 'btn', type: 'button', onclick: printSheet }, '🖨 Print project sheet'),
    h('h2', null, 'Assessment · 100-point rubric'), rubric(`${p.id}:rub`, GENERAL_RUBRIC, { note: 'Adapt to constraints: mark criteria N/A when the brief excludes them (e.g. color in a black-and-white project).' })];
};

VIEWS.briefs = () => clientsPage();
VIEWS.posters = () => postersPage();

/* ---------- Critique Studio ---------- */
VIEWS.critique = () => {
  const st = { img: null, thirds: false, center: false, cols: 0, gray: false, blur: false, mirror: false };
  const file = h('input', { type: 'file', accept: 'image/*', id: 'cfile' });
  const img = h('img', { alt: 'Your uploaded work' });
  const ov = S('svg', { class: 'ov', 'aria-hidden': 'true' });
  const wrapImg = h('div', { class: 'crit-wrap' }, img, ov);
  const stage = h('div', { class: 'crit-stage' }, h('p', { class: 'muted' }, 'Load an image of your work to begin. It stays on this device.'));
  file.onchange = () => {
    const f = file.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { img.src = r.result; st.img = r.result; stage.innerHTML = ''; stage.append(wrapImg); img.onload = draw; }; r.readAsDataURL(f);
  };
  function draw() {
    img.style.filter = [st.gray ? 'grayscale(1)' : '', st.blur ? 'blur(6px)' : ''].join(' ');
    wrapImg.style.transform = st.mirror ? 'scaleX(-1)' : '';
    const w = img.clientWidth, hh = img.clientHeight;
    Object.assign(ov.style, { left: 0, top: 0, width: w + 'px', height: hh + 'px' }); ov.setAttribute('viewBox', `0 0 ${w} ${hh}`);
    while (ov.firstChild) ov.firstChild.remove();
    const L = (x1, y1, x2, y2, c) => S('line', { x1, y1, x2, y2, stroke: c, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, ov);
    if (st.thirds) [1, 2].forEach(i => { L(w * i / 3, 0, w * i / 3, hh, '#E1302F'); L(0, hh * i / 3, w, hh * i / 3, '#E1302F'); });
    if (st.center) { L(w / 2, 0, w / 2, hh, '#2F7DE1'); L(0, hh / 2, w, hh / 2, '#2F7DE1'); }
    if (st.cols) { const m = w * .06, g = w * .02, cw = (w - 2 * m - (st.cols - 1) * g) / st.cols; for (let i = 0; i < st.cols; i++) S('rect', { x: m + i * (cw + g), y: 0, width: cw, height: hh, fill: 'rgba(225,48,47,.12)' }, ov); }
  }
  window.addEventListener('resize', draw);
  const tools = h('div', { class: 'row noprint' });
  [['Rule of thirds', 'thirds'], ['Center lines', 'center'], ['Grayscale (value check)', 'gray'], ['Squint blur', 'blur'], ['Mirror (fresh eyes)', 'mirror']].forEach(([l, k]) => toggle(tools, l, false, v => { st[k] = v; draw(); }));
  const colSel = h('select', { style: 'width:auto', 'aria-label': 'Column overlay' }, [0, 2, 3, 4, 6, 12].map(n => h('option', { value: n }, n ? `${n}-col grid` : 'No column grid')));
  colSel.onchange = () => { st.cols = +colSel.value; draw(); }; tools.append(colSel);

  const title = h('input', { type: 'text', id: 'ctitle', placeholder: 'e.g. 12 Squares — “Tension” v2' });
  const qs = ['Where does the eye go first? Is that intended?', 'Is weight distributed intentionally?', 'Are elements aligned; are exceptions deliberate?', 'Is contrast sufficient for the purpose?', 'Does typography support the message?', 'Is negative space purposeful?', 'Is it appropriate for the audience? Who might be excluded?', 'Can anything be removed without losing meaning?', 'Can every decision be explained?'];
  const answers = qs.map((q, i) => { const ta = h('textarea', { id: 'cq' + i, style: 'min-height:56px' }); return [q, ta]; });
  const vocab = ['lacks organizational structure', 'unintended imbalance', 'competing dominance', 'negative space lacks meaningful relationships', 'visual congestion', 'geometrically centered but optically misaligned', 'insufficient variation in scale/direction/rhythm', 'detail compromises recognition/scalability', 'unclear reading path', 'inconsistent alignment/spacing/hierarchy weakens unity', 'clear focal point', 'active negative space', 'decisive hierarchy', 'intentional tension'];
  const notes = h('textarea', { id: 'cnotes', placeholder: 'Diagnosis, then the revision you will make.' });
  const chips = h('div', { class: 'seg', role: 'group', 'aria-label': 'Insert critique vocabulary' }, vocab.map(v => h('button', { type: 'button', onclick: () => { notes.value += (notes.value && !notes.value.endsWith(' ') ? ' ' : '') + v + '; '; notes.focus(); } }, v)));
  /* AI critique via the student's own Claude chat: this site only builds the prompt; nothing is sent from here. */
  const aiWhat = h('input', { type: 'text', id: 'aiwhat', placeholder: 'e.g. Poster for a tenant meeting, Exercise 1.1 “Six compositions”' });
  const aiBrief = h('textarea', { id: 'aibrief', style: 'min-height:56px', placeholder: 'Paste or describe the brief: what it had to do, size, constraints.' });
  const aiAud = h('input', { type: 'text', id: 'aiaud', placeholder: 'e.g. renters in a bilingual neighborhood; passers-by at a bus stop' });
  const aiAsk = h('input', { type: 'text', id: 'aiask', placeholder: 'e.g. Is the hierarchy clear? Does the left side feel heavy?' });
  const aiOut = h('textarea', { id: 'aiout', style: 'min-height:90px', placeholder: 'Optional: paste the feedback you got back, so it is saved with this critique.' });
  const aiClient = h('select', { id: 'aiclient', style: 'width:auto' }, h('option', { value: '' }, 'None'), Object.entries(CLIENT_CATS).map(([k, l]) => h('optgroup', { label: l }, CLIENTS.filter(c => c.cat === k).map(c => h('option', { value: c.id }, c.name)))));
  let audFilled = '';
  const setClient = id => { aiClient.value = id; const c = clientById(id); if (aiAud.value === audFilled) aiAud.value = audFilled = c ? c.audience : ''; };
  aiClient.onchange = () => setClient(aiClient.value);
  const buildPrompt = () => {
    const client = clientById(aiClient.value);
    const mine = answers.filter(([, t]) => t.value.trim()).map(([q, t]) => `- ${q} ${t.value.trim()}`).join('\n');
    const total = GENERAL_RUBRIC.reduce((a, r) => a + r.pts, 0);
    return [
      'You are an experienced graphic design instructor giving a studio critique. I have attached an image of my work.',
      '',
      `WHAT IT IS: ${aiWhat.value.trim() || title.value.trim() || '(not given)'}`,
      `THE BRIEF: ${aiBrief.value.trim() || '(not given; judge it as a self-directed piece)'}`,
      client ? `THE CLIENT (fictional):\n${clientText(client)}` : '',
      `AUDIENCE: ${aiAud.value.trim() || '(not given)'}`,
      aiAsk.value.trim() ? `I ESPECIALLY WANT FEEDBACK ON: ${aiAsk.value.trim()}` : '',
      '',
      `Grade it with this rubric (${total} points total):`,
      ...GENERAL_RUBRIC.map(r => `- ${r.name}: ${r.pts} pts`),
      '',
      mine ? `My own self-critique so far:\n${mine}` : '',
      notes.value.trim() ? `My diagnosis and revision plan: ${notes.value.trim()}` : '',
      '',
      'Please respond with:',
      '1. What you see first, second and third, and whether that reading order serves the brief.',
      '2. A score for each rubric line with one or two sentences of evidence pointing to specific parts of the image.',
      '3. What is working (be specific).',
      '4. The three revisions that would improve it most, in priority order, each with a concrete how-to (sizes, spacing, Illustrator, Photoshop or InDesign steps where useful).',
      '5. Where my self-critique agrees or disagrees with yours.',
      client ? '6. Does it solve this client’s problem? Check the supplied text word for word against what appears in the image, note anything they asked to avoid, and say how the client and their audience might react. I may have made only one of the pieces they asked for; judge the one attached.' : '',
      'Treat design principles as tendencies with reasons, not fixed rules. If something in the image is unclear or too small to judge, say so instead of guessing. Do not invent quotations, citations or references.'
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
  };
  /* Arriving from an exercise's "Critique it →": prefill what it is and its brief */
  (() => {
    const q = new URLSearchParams(location.hash.split('?')[1] || ''), ex = q.get('ex'), picked = clientById(q.get('brief')) || (ex && clientFor(ex));
    if (picked) setClient(picked.id);
    if (picked && !ex) { aiWhat.value = `Work for ${picked.name}`; title.value = picked.name; }
    if (!ex) return;
    const [mn, ei] = ex.split(':').map(Number), M = MODULES.find(x => x.n === mn), E = M && M.exercises[ei]; if (!E) return;
    const txt = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.trim(); };
    const B = typeof EX_BRIEFS !== 'undefined' ? EX_BRIEFS[ex] : null;
    aiWhat.value = `Exercise ${mn}.${ei + 1} “${E.t}” (Module ${mn}: ${M.title})`;
    title.value = `Exercise ${mn}.${ei + 1} · ${E.t}`;
    aiBrief.value = [txt(E.d), B ? 'Setup: ' + txt(B.setup) : '', B ? 'Done when: ' + B.check.map(txt).join(' ') : ''].filter(Boolean).join('\n');
  })();
  const aiPrompt = h('textarea', { id: 'aiprompt', readonly: true, style: 'min-height:140px;font-size:.85rem', 'aria-label': 'Generated critique prompt' });
  const aiBuild = h('button', { class: 'btn primary', type: 'button', onclick: () => { aiPrompt.value = buildPrompt(); copyText(aiPrompt.value, 'Prompt copied. Now open Claude, paste it and attach your image.'); } }, '📋 Build and copy prompt');
  const aiPanel = h('div', { class: 'card ai-crit' },
    h('p', null, 'Get a second opinion from an AI. This site builds a grading prompt from the rubric and your notes. You paste it into ', h('b', null, 'your own'), ' Claude chat and attach your image there. The grading happens in Claude, not on this site.'),
    h('ol', null, h('li', null, 'Fill in what you can below (it helps to answer the critique questions above first).'), h('li', null, 'Click “Build and copy prompt”.'), h('li', null, 'Open Claude, paste the prompt, and attach the image of your work (the paperclip or +).'), h('li', null, 'Read the feedback critically: it’s an opinion, not a grade from an instructor. Paste the useful parts back here to save them.')),
    h('label', { for: 'aiwhat', style: 'font-weight:600' }, 'What is the piece?'), aiWhat,
    h('label', { for: 'aibrief', style: 'font-weight:600;display:block;margin-top:8px' }, 'The brief'), aiBrief,
    h('label', { for: 'aiclient', style: 'font-weight:600;display:block;margin-top:8px' }, 'Client brief, if you used one'), aiClient,
    h('label', { for: 'aiaud', style: 'font-weight:600;display:block;margin-top:8px' }, 'Audience'), aiAud,
    h('label', { for: 'aiask', style: 'font-weight:600;display:block;margin-top:8px' }, 'What do you most want feedback on?'), aiAsk,
    h('div', { class: 'row', style: 'margin-top:10px' }, aiBuild, h('a', { class: 'btn', href: 'https://claude.ai/new', target: '_blank', rel: 'noopener noreferrer' }, 'Open Claude ↗')),
    aiPrompt,
    h('p', { class: 'muted', style: 'font-size:.85rem' }, 'Privacy: this site sends nothing anywhere. When you paste the prompt and attach your image in Claude, they go to Anthropic under your own account and its settings. You need a Claude account (the free plan works). Other AI chat apps that accept images will also understand the prompt.'),
    h('label', { for: 'aiout', style: 'font-weight:600' }, 'AI feedback to keep (optional)'), aiOut);
  const scoreSel = h('select', { style: 'width:auto', id: 'cscore' }, ['—', 1, 2, 3, 4, 5].map(v => h('option', null, v)));
  const save = h('button', { class: 'btn primary', type: 'button' }, 'Save critique');
  const list = h('div', { class: 'grid' });
  save.onclick = async () => {
    if (!title.value.trim()) { toast('Give the critique a title.'); title.focus(); return; }
    let thumb = '';
    if (st.img) { thumb = await makeThumb(img); }
    Store.addCritique({ id: Date.now(), date: new Date().toISOString(), title: title.value.trim(), thumb, score: scoreSel.value, answers: answers.map(([q, t]) => [q, t.value]).filter(a => a[1].trim()), notes: notes.value, ai: aiOut.value.trim() });
    toast('Critique saved in this browser.'); drawList();
    title.value = ''; notes.value = ''; aiOut.value = ''; aiPrompt.value = ''; answers.forEach(a => a[1].value = '');
  };
  function drawList() {
    list.innerHTML = '';
    const cs = Store.state().critiques;
    if (!cs.length) list.append(h('p', { class: 'muted' }, 'No saved critiques yet.'));
    cs.forEach(c => list.append(h('div', { class: 'card' }, c.thumb ? h('img', { class: 'thumb', src: c.thumb, alt: 'Thumbnail of ' + c.title }) : null, h('h3', { style: 'margin:.4em 0 0;font-size:1rem' }, c.title),
      h('small', null, new Date(c.date).toLocaleDateString() + (c.score !== '—' ? ` · overall ${c.score}/5` : '')),
      h('details', null, h('summary', null, 'Read'), c.answers.map(([q, a]) => h('p', null, h('b', null, q), h('br'), a)), c.notes ? h('p', null, h('b', null, 'Diagnosis & revision: '), c.notes) : null, c.ai ? h('p', { style: 'white-space:pre-wrap' }, h('b', null, 'AI feedback (from Claude): '), c.ai) : null),
      h('button', { class: 'btn small', type: 'button', onclick: (e) => { if (armedOK(e.currentTarget, 'Click again to delete')) { Store.deleteCritique(c.id); drawList(); } } }, 'Delete'))));
  }
  drawList();
  return [h('h1', null, 'Critique Studio'),
    h('p', null, 'A self-critique workflow. Load an image of your work, use the overlays to test structure, answer the critique questions, then save a record. Nothing is uploaded or analyzed by this site: the judgment is yours, and these tools help you look. If you want an AI second opinion, the AI critique section builds a prompt you can take to Claude.'),
    h('div', { class: 'card' }, h('label', { for: 'cfile', style: 'font-weight:600' }, 'Image of your work '), file, h('div', { style: 'margin-top:10px' }, tools), h('div', { style: 'margin-top:10px' }, stage)),
    h('h2', null, 'Contrast checker'), h('div', { 'data-demo': 'contrast' }),
    h('h2', null, 'Written critique'),
    h('label', { for: 'ctitle', style: 'font-weight:600' }, 'Title'), title,
    ...answers.map(([q, ta], i) => h('div', { style: 'margin-top:10px' }, h('label', { for: 'cq' + i, style: 'font-weight:600' }, q), ta)),
    h('h3', null, 'Diagnosis & revision plan'), h('p', { class: 'muted' }, 'Click a phrase to insert precise vocabulary.'), chips, notes,
    h('h2', null, 'AI critique (optional, in Claude)'), aiPanel,
    h('div', { class: 'row', style: 'margin-top:10px' }, h('label', { for: 'cscore' }, 'Overall (1–5) '), scoreSel, save),
    h('h2', null, 'Saved critiques'), list];
};
function makeThumb(img) {
  return new Promise(res => {
    const c = document.createElement('canvas'), s = 240 / Math.max(img.naturalWidth, img.naturalHeight);
    c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .75));
  });
}

/* ---------- Name that tool drill ---------- */
function drawTool(svg, kind, after) {
  const k = '#111', P = (d, a = {}) => S('path', { d, fill: k, ...a }, svg);
  switch (kind) {
    case 'scissors': after ? (P('M60 30 A40 40 0 1 1 30 60', { fill: 'none', stroke: k, 'stroke-width': 6 }), S('rect', { x: 55, y: 25, width: 10, height: 10, fill: '#2F7DE1' }, svg), S('rect', { x: 25, y: 55, width: 10, height: 10, fill: '#2F7DE1' }, svg)) : S('circle', { cx: 70, cy: 70, r: 40, fill: 'none', stroke: k, 'stroke-width': 6 }, svg); break;
    case 'knife': after ? (P('M25 25 H85 L60 70 L80 115 H25 Z'), P('M95 25 H115 V115 H90 L70 70 Z')) : S('rect', { x: 25, y: 25, width: 90, height: 90, fill: k }, svg); break;
    case 'reflect': P(after ? 'M110 25 V115 H95 V75 H60 V62 H95 V40 H45 V25 Z' : 'M30 25 V115 H45 V75 H80 V62 H45 V40 H95 V25 Z'); break;
    case 'shear': P(after ? 'M45 30 H115 L95 110 H25 Z' : 'M30 30 H110 V110 H30 Z'); break;
    case 'pucker': after ? P('M30 30 Q70 60 110 30 Q80 70 110 110 Q70 80 30 110 Q60 70 30 30 Z') : S('rect', { x: 30, y: 30, width: 80, height: 80, fill: k }, svg); break;
    case 'crystallize': after ? P(star(70, 70, 14, 52, 32)) : S('circle', { cx: 70, cy: 70, r: 42, fill: k }, svg); break;
    case 'twirl': for (let i = 0; i < 4; i++) after ? P(`M${35 + i * 22} 20 C${80 + i * 10} 50 ${10 + i * 15} 90 ${40 + i * 22} 120`, { fill: 'none', stroke: k, 'stroke-width': 8 }) : S('rect', { x: 32 + i * 22, y: 20, width: 8, height: 100, fill: k }, svg); break;
    case 'livepaint': if (after) P('M70 37 A40 40 0 0 1 70 103 A40 40 0 0 1 70 37 Z', { fill: '#E1302F' }); S('circle', { cx: 50, cy: 70, r: 40, fill: 'none', stroke: k, 'stroke-width': 3 }, svg); S('circle', { cx: 90, cy: 70, r: 40, fill: 'none', stroke: k, 'stroke-width': 3 }, svg); break;
    case 'width': after ? P('M20 100 C50 20 90 20 120 100 C90 50 50 50 20 100 Z') : P('M20 100 C50 30 90 30 120 100', { fill: 'none', stroke: k, 'stroke-width': 6 }); break;
    case 'convert': if (after) { P('M20 110 C40 10 100 10 120 110', { fill: 'none', stroke: k, 'stroke-width': 4 }); S('line', { x1: 40, y1: 35, x2: 100, y2: 35, stroke: '#2F7DE1', 'stroke-width': 2 }, svg); } else P('M20 110 L70 30 L120 110', { fill: 'none', stroke: k, 'stroke-width': 4 }); S('rect', { x: 65, y: after ? 30 : 25, width: 10, height: 10, fill: '#2F7DE1' }, svg); break;
  }
}
VIEWS.drill = () => {
  const box = h('div');
  let i = 0, score = 0, answered = false;
  const order = [...TOOL_DRILL].sort(() => Math.random() - .5);
  function show() {
    box.innerHTML = '';
    if (i >= order.length) { Store.setQuiz('drill', score, order.length); box.append(h('p', { class: 'score' }, `Score ${score}/${order.length}`), h('button', { class: 'btn primary', type: 'button', onclick: () => location.reload() }, 'Try again (new order)')); return; }
    const t = order[i]; answered = false;
    const mk = after => { const s = S('svg', { viewBox: '0 0 140 140', width: 160, height: 160, role: 'img', 'aria-label': (after ? 'After' : 'Before') + ' applying the tool' }); s.style.background = '#fff'; s.style.border = '1px solid #ccc'; drawTool(s, t.draw, after); return s; };
    const fb = h('div', { 'aria-live': 'polite' });
    box.append(h('p', { class: 'eyebrow' }, `Question ${i + 1} of ${order.length}`), h('p', null, 'Which tool turns the left image into the right one?'),
      h('div', { class: 'row' }, h('figure', { style: 'margin:0' }, mk(false), h('figcaption', { class: 'muted' }, 'Before')), h('span', { 'aria-hidden': 'true', style: 'font-size:2rem' }, '→'), h('figure', { style: 'margin:0' }, mk(true), h('figcaption', { class: 'muted' }, 'After'))),
      h('div', { class: 'row', style: 'margin:12px 0' }, t.opts.map(o => h('button', { class: 'btn', type: 'button', onclick: () => {
        if (answered) return; answered = true; const ok = o === t.tool; if (ok) score++;
        fb.append(h('div', { class: 'fb ' + (ok ? 'ok' : 'bad') }, h('strong', null, ok ? '✓ Correct.' : `✗ It was ${t.tool}.`), h('span', { class: 'exp', html: t.why })), h('button', { class: 'btn primary', type: 'button', style: 'margin-top:8px', onclick: () => { i++; show(); } }, 'Next →'));
        fb.querySelector('.btn').focus();
      } }, o))), fb);
  }
  show();
  const best = Store.quiz('drill');
  return [h('h1', null, 'Name that tool'), h('p', null, 'A before/after identification drill.'), best ? h('p', { class: 'muted' }, `Best: ${best.best}/${best.total}`) : null, h('div', { class: 'card' }, box)];
};

VIEWS.extralabs = () => [h('h1', null, 'Extra labs'), h('p', null, 'Illustrator techniques that the 12-week core does not cover in depth. Practice them whenever a project calls for one.'),
  ...EXTRA_LABS.map((l, i) => h('div', { class: 'card', style: 'margin:10px 0' }, h('h3', { style: 'margin-top:0' }, l.t), h('p', { html: l.d }), h('div', { class: 'row' }, completeBtn(`gra:${i}`, 'Mark practiced'), h('a', { class: 'btn small', href: yt(l.yt), target: '_blank', rel: 'noopener noreferrer' }, '▶ YouTube tutorials'))))];

VIEWS.library = () => [h('h1', null, 'Reading library'), h('p', null, 'Recommended books, mapped to modules. Chapter titles were taken from each book’s contents page. Read for argument and evidence; quote only from the book itself, with page numbers you have checked.'),
  h('div', { class: 'tablewrap' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Book'), h('th', null, 'Use in'), h('th', null, 'What to read'))), h('tbody', null, READING_LIBRARY.map(r => h('tr', null, h('td', { html: r.b }), h('td', null, r.use), h('td', null, r.note)))))),
  h('h2', null, 'Reading questions for every text'), h('ol', null, ['Whose perspective is the default here, and who is outside it?', 'What design decision would you make differently after reading this?', 'What evidence does the author use, and what would you want to check?', 'Where does this connect to a project you are making?'].map(q => h('li', null, q))),
  reflection('lib:notes', { prompt: 'Reading notes', rows: 8 })];

VIEWS.theory = () => {
  const strands = [
    ['Perception & cognition', [1, 2, 5, 6]], ['Signs & meaning (semiotics)', [4, 7, 8, 10]],
    ['Modernism & the avant-garde', [3, 4, 6, 9]], ['Critical, political & economic theory', [8, 11, 12]], ['Justice, access & representation', [10, 11, 12]]
  ];
  const done = MODULES.filter(m => Store.isDone(`m${m.n}:theory`)).length;
  return [h('h1', null, 'Theory map'),
    h('p', null, 'Every week pairs studio practice with theory. This map shows the thinkers and frameworks by week, and the five strands that run through the course. Each framework links to the exercise where you test it.'),
    h('p', { class: 'muted' }, `${done} of 12 theory sections marked complete.`),
    h('h2', null, 'Five strands'),
    h('div', { class: 'grid' }, strands.map(([s, ms]) => h('div', { class: 'card' }, h('h3', { style: 'margin-top:0;font-size:1.05rem' }, s), h('p', { style: 'font-size:.9rem' }, ms.map(n => h('a', { href: `#/m/${n}`, style: 'margin-right:8px' }, `Week ${n}`)))))),
    h('h2', null, 'By week'),
    ...MODULES.map(m => h('div', { class: 'card', style: 'margin:10px 0' },
      h('p', { class: 'eyebrow' }, `Week ${m.n} · ${m.title}` + (Store.isDone(`m${m.n}:theory`) ? ' · ✓ done' : '')),
      h('p', { style: 'margin:.2em 0 .5em' }, h('b', null, THEORY[m.n].thesis)),
      h('ul', { style: 'margin:0' }, THEORY[m.n].frameworks.map(f => h('li', null, h('b', null, f.name), ' — ', h('span', { html: f.who })))),
      h('a', { class: 'btn small', href: `#/m/${m.n}?s=theory`, style: 'margin-top:8px' }, 'Open theory →')))];
};

VIEWS.glossary = () => [h('h1', null, 'Glossary'), h('dl', { class: 'gloss' }, GLOSSARY.sort((a, b) => a[0].localeCompare(b[0])).flatMap(([t, d]) => [h('dt', null, t), h('dd', null, d)]))];

VIEWS.shortcuts = () => [h('h1', null, 'Shortcuts · Windows'), h('p', { class: 'muted' }, 'Illustrator first, then Photoshop and InDesign. These are the defaults in recent versions. Check or customize them under Edit > Keyboard Shortcuts (Alt+Shift+Ctrl+K); some differ by version or keyboard layout.'),
  FRAMED ? null : h('button', { class: 'btn small noprint', type: 'button', onclick: () => window.print() }, '🖨 Print this page'),
  ...SHORTCUTS.map(([g, rows]) => h('div', null, h('h2', null, g), h('div', { class: 'tablewrap' }, h('table', null, h('tbody', null, rows.map(([k, d]) => h('tr', null, h('td', { style: 'width:40%' }, ...k.split(/(\+| \/ )/).map(p => /^(\+| \/ )$/.test(p) ? p : h('kbd', null, p))), h('td', null, d))))))))];

VIEWS.settings = () => {
  const ta = h('textarea', { 'aria-label': 'Progress JSON to import', placeholder: 'Paste a backup here to restore' });
  return [h('h1', null, 'Progress & data'),
    h('p', null, 'Everything (checkmarks, quiz scores, reflections, rubric scores, critiques) is stored only in this browser’s local storage on this device. Nothing is sent to a server. Clearing browser data erases it, so back up regularly.'),
    h('div', { class: 'row' },
      FRAMED ? null : h('button', { class: 'btn primary', type: 'button', onclick: () => { const a = h('a', { href: URL.createObjectURL(new Blob([Store.exportJSON()], { type: 'application/json' })), download: `gd2-progress-${new Date().toISOString().slice(0, 10)}.json` }); document.body.append(a); a.click(); a.remove(); } }, 'Download backup'),
      h('button', { class: 'btn', type: 'button', onclick: () => copyText(Store.exportJSON(), 'Backup copied. Paste it into a text file to keep it.') }, 'Copy backup'),
      h('button', { class: 'btn', type: 'button', onclick: () => { try { Store.importJSON(ta.value); } catch (e) { toast('Could not import: ' + e.message); } } }, 'Restore from pasted backup'),
      h('button', { class: 'btn', type: 'button', onclick: (e) => { if (armedOK(e.currentTarget, 'Click again to erase everything')) Store.reset(); } }, 'Reset everything')),
    ta];
};
VIEWS.notfound = () => [h('h1', null, 'Not found'), h('a', { href: '#/' }, 'Back to dashboard')];

/* ---------- router ---------- */
function route() {
  const [path, query] = (location.hash.slice(1) || '/').split('?');
  const parts = path.split('/').filter(Boolean);
  let v;
  if (!parts.length) v = VIEWS.dashboard();
  else if (parts[0] === 'm') v = VIEWS.module(parts[1]);
  else if (parts[0] === 'l') v = VIEWS.lesson(parts[1]);
  else if (parts[0] === 'p') v = VIEWS.project(parts[1]);
  else if (parts[0] === 'extra-labs') v = VIEWS.extralabs();
  else v = (VIEWS[parts[0]] || VIEWS.notfound)();
  const m = main(); m.innerHTML = ''; m.append(...[].concat(v).filter(Boolean));
  mountDemos(m);
  markCurrent();
  document.getElementById('side').classList.remove('open');
  const s = new URLSearchParams(query || '').get('s');
  const target = s && (document.getElementById('s-' + s) || document.getElementById(s));
  if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  const h1 = m.querySelector('h1'); document.title = (h1 && h1.textContent !== 'Graphic Design Studio II' ? h1.textContent + ' · ' : '') + 'Graphic Design Studio II';
  if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
}
window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', () => {
  renderNav(); route();
  document.getElementById('menu').onclick = () => document.getElementById('side').classList.toggle('open');
});
