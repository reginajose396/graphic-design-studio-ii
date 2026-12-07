/* Core: storage, DOM helpers, shared components (checklists, quiz, rubric, reflection). */
'use strict';

/* ---------- Storage (this browser only; nothing is sent anywhere) ---------- */
const Store = (() => {
  const KEY = 'gd2.progress.v1';
  let s;
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
  for (const k of ['done', 'quiz', 'notes', 'rubric', 'routine', 'reveal']) s[k] = s[k] || {};
  s.critiques = s.critiques || [];
  let failed = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(s)); failed = false; }
    catch (e) { if (!failed) toast('Could not save progress: browser storage is full or blocked.'); failed = true; }
    window.dispatchEvent(new CustomEvent('progress'));
  }
  return {
    state: () => s,
    isDone: id => !!s.done[id],
    setDone(id, v) { if (v) s.done[id] = Date.now(); else delete s.done[id]; save(); },
    note: id => s.notes[id] || '',
    setNote(id, v) { s.notes[id] = v; save(); },
    quiz: id => s.quiz[id],
    setQuiz(id, score, total) {
      const q = s.quiz[id] || { best: 0, attempts: 0 };
      q.attempts++; q.last = score; q.total = total; q.best = Math.max(q.best, score);
      s.quiz[id] = q;
      if (score / total >= 0.7) s.done[id] = s.done[id] || Date.now();
      save();
    },
    rubric: id => s.rubric[id] || {},
    setRubric(id, obj) { s.rubric[id] = obj; save(); },
    routine: wk => s.routine[wk] || {},
    setRoutine(wk, obj) { s.routine[wk] = obj; save(); },
    addCritique(c) { s.critiques.unshift(c); save(); },
    deleteCritique(id) { s.critiques = s.critiques.filter(c => c.id !== id); save(); },
    exportJSON: () => JSON.stringify(s, null, 2),
    importJSON(txt) {
      const o = JSON.parse(txt);
      if (typeof o !== 'object' || !o.done) throw new Error('Not a progress file');
      localStorage.setItem(KEY, JSON.stringify(o)); location.reload();
    },
    reset() { localStorage.removeItem(KEY); location.reload(); }
  };
})();

/* ---------- DOM helpers ---------- */
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : String(kid));
  return e;
}
const NS = 'http://www.w3.org/2000/svg';
function S(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function toast(msg) {
  const t = h('div', { class: 'toast', role: 'status' }, msg);
  document.body.append(t); setTimeout(() => t.remove(), 3200);
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const words = s => (s.trim().match(/\S+/g) || []).length;

/* ---------- Checklist (each item tracked) ---------- */
function checklist(prefix, items, { numbered = false } = {}) {
  const ul = h('ul', { class: 'checklist' });
  items.forEach((txt, i) => {
    const id = `${prefix}:${i}`;
    const cb = h('input', { type: 'checkbox', id: 'cb-' + id });
    cb.checked = Store.isDone(id);
    cb.addEventListener('change', () => Store.setDone(id, cb.checked));
    ul.append(h('li', null, cb, numbered ? h('span', { class: 'step-n', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')) : null,
      h('label', { for: 'cb-' + id, html: txt })));
  });
  return ul;
}

/* ---------- Mark-complete button ---------- */
function completeBtn(id, label = 'Mark section complete') {
  const b = h('button', { class: 'btn small', type: 'button' });
  const paint = () => { const d = Store.isDone(id); b.textContent = d ? '✓ Completed — undo' : label; b.setAttribute('aria-pressed', d); };
  b.addEventListener('click', () => { Store.setDone(id, !Store.isDone(id)); paint(); });
  paint();
  return b;
}

/* ---------- Quiz: key hidden until submitted; explanations; retry ---------- */
function quiz(id, questions) {
  const wrap = h('div', { class: 'quiz' });
  const rec = Store.quiz(id);
  const status = h('p', { class: 'muted', 'aria-live': 'polite' },
    rec ? `Best score: ${rec.best}/${rec.total} · attempts: ${rec.attempts}${rec.best / rec.total >= .7 ? ' · ✓ passed' : ''}` : 'Pass mark: 70%. Answers and explanations appear after you submit.');
  const form = h('form', { novalidate: true });
  questions.forEach((q, qi) => {
    const fs = h('fieldset', null, h('legend', null, `${qi + 1}. ${q.q}`));
    q.options.forEach((o, oi) => {
      const rid = `${id}-q${qi}-o${oi}`;
      fs.append(h('label', { class: 'opt', for: rid }, h('input', { type: 'radio', name: `q${qi}`, id: rid, value: oi }), h('span', null, o)));
    });
    fs.append(h('div', { class: 'fbslot', 'aria-live': 'polite' }));
    form.append(h('div', { class: 'q' }, fs));
  });
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Submit answers');
  const retry = h('button', { class: 'btn', type: 'button', hidden: true }, 'Retry quiz');
  const result = h('p', { class: 'score', 'aria-live': 'polite' });
  form.append(h('div', { class: 'row' }, submit, retry), result);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const unanswered = questions.findIndex((q, qi) => !form.querySelector(`input[name=q${qi}]:checked`));
    if (unanswered > -1) { result.textContent = `Question ${unanswered + 1} is unanswered.`; form.querySelector(`input[name=q${unanswered}]`).focus(); return; }
    let score = 0;
    questions.forEach((q, qi) => {
      const pick = +form.querySelector(`input[name=q${qi}]:checked`).value;
      const ok = pick === q.answer; if (ok) score++;
      const slot = form.querySelectorAll('.fbslot')[qi];
      slot.innerHTML = '';
      slot.append(h('div', { class: 'fb ' + (ok ? 'ok' : 'bad') },
        h('strong', null, ok ? '✓ Correct.' : `✗ Not quite. Answer: ${q.options[q.answer]}`),
        h('span', { class: 'exp' }, q.why)));
    });
    form.querySelectorAll('input').forEach(i => i.disabled = true);
    Store.setQuiz(id, score, questions.length);
    const r = Store.quiz(id);
    result.textContent = `Score: ${score}/${questions.length}${score / questions.length >= .7 ? ' — passed ✓' : ' — review the explanations and retry'}`;
    status.textContent = `Best score: ${r.best}/${r.total} · attempts: ${r.attempts}`;
    submit.hidden = true; retry.hidden = false; retry.focus();
  });
  retry.addEventListener('click', () => {
    form.reset(); form.querySelectorAll('input').forEach(i => i.disabled = false);
    form.querySelectorAll('.fbslot').forEach(s => s.innerHTML = '');
    result.textContent = ''; submit.hidden = false; retry.hidden = true;
    form.querySelector('input').focus();
  });
  wrap.append(status, form);
  return wrap;
}

/* ---------- Rubric scoring (self-assessment). Criteria can be marked N/A. ---------- */
function rubric(id, criteria, { note } = {}) {
  const saved = Store.rubric(id);
  const tbody = h('tbody');
  const total = h('output', { class: 'score' });
  const rows = criteria.map((c, i) => {
    const key = 'c' + i;
    const num = h('input', { type: 'number', min: 0, max: c.pts, step: 1, 'aria-label': `${c.name} score out of ${c.pts}`, value: saved[key] ?? '' });
    const na = h('input', { type: 'checkbox', 'aria-label': `${c.name} not applicable` });
    na.checked = !!saved[key + 'na'];
    num.disabled = na.checked;
    const upd = () => {
      let v = num.value === '' ? '' : Math.max(0, Math.min(c.pts, Math.round(+num.value)));
      if (v !== '' && +num.value !== v) num.value = v;
      num.disabled = na.checked;
      const o = Store.rubric(id); o[key] = v; o[key + 'na'] = na.checked; Store.setRubric(id, o); calc();
    };
    num.addEventListener('input', upd); na.addEventListener('change', upd);
    tbody.append(h('tr', null, h('td', null, h('strong', null, c.name), c.desc ? h('div', { class: 'muted', style: 'font-size:.85rem' }, c.desc) : null),
      h('td', { class: 'pts' }, num, ` / ${c.pts}`), h('td', null, h('label', null, na, ' N/A'))));
    return { c, num, na };
  });
  function calc() {
    let got = 0, poss = 0, filled = 0;
    rows.forEach(r => { if (r.na.checked) return; poss += r.c.pts; if (r.num.value !== '') { got += +r.num.value; filled++; } });
    const pct = poss ? Math.round(got / poss * 100) : 0;
    total.textContent = filled ? `${got} / ${poss}  (${pct}% of applicable points)` : 'Score each criterion to see a total.';
  }
  calc();
  return h('div', { class: 'rubric' },
    note ? h('p', { class: 'muted' }, note) : null,
    h('div', { class: 'tablewrap' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Criterion'), h('th', null, 'Score'), h('th', null, 'Applies?'))), tbody)),
    h('p', null, total),
    h('p', { class: 'muted', style: 'font-size:.85rem' }, 'Self-assessment only — scores are stored in this browser and are not reviewed by anyone. N/A removes a criterion from the total (e.g. color in a black-and-white exercise).'));
}

/* ---------- Reflection box with word count ---------- */
function reflection(id, { prompt, min = 0, max = 0, rows } = {}) {
  const ta = h('textarea', { id: 'ta-' + id, 'aria-describedby': 'wc-' + id });
  if (rows) ta.style.minHeight = rows * 1.6 + 'em';
  ta.value = Store.note(id);
  const wc = h('div', { class: 'wc', id: 'wc-' + id, 'aria-live': 'polite' });
  const upd = () => {
    const n = words(ta.value);
    wc.textContent = `${n} words` + (min ? ` · target ${min}–${max}` + (n >= min && n <= max ? ' ✓' : '') : '');
  };
  let t;
  ta.addEventListener('input', () => { upd(); clearTimeout(t); t = setTimeout(() => Store.setNote(id, ta.value), 400); });
  upd();
  return h('div', null, prompt ? h('label', { for: 'ta-' + id, style: 'display:block;font-weight:600;margin-bottom:6px' }, prompt) : null, ta, wc,
    h('p', { class: 'muted', style: 'font-size:.8rem;margin:0' }, 'Saved automatically in this browser.'));
}

/* ---------- Hidden-until-requested content ---------- */
function reveal(id, summary, html) {
  const d = h('details', { class: 'reveal' }, h('summary', null, summary), h('div', { html }));
  d.addEventListener('toggle', () => { if (d.open) { const s = Store.state(); s.reveal[id] = true; } });
  return d;
}

/* ---------- Framed (shared/embedded) mode: no pop-ups, print, downloads or confirm() ---------- */
let FRAMED = false; try { FRAMED = window.self !== window.top; } catch (e) { FRAMED = true; }
function armedOK(btn, label) {
  if (btn.dataset.armed) { delete btn.dataset.armed; return true; }
  const t = btn.textContent; btn.dataset.armed = '1'; btn.textContent = label || 'Click again to confirm';
  setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = t; } }, 4000);
  return false;
}
function copyText(text, okMsg) {
  try { navigator.clipboard.writeText(text).then(() => toast(okMsg || 'Copied'), () => toast('Copy was blocked. Select the text and press Ctrl+C.')); }
  catch (e) { toast('Copy was blocked. Select the text and press Ctrl+C.'); }
}
function showBrief(title, html) {
  const body = h('div', { class: 'brief-body', html });
  const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  const ov = h('div', { class: 'brief-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
    h('div', { class: 'brief-card' },
      h('div', { class: 'row', style: 'justify-content:flex-end;margin-bottom:8px' },
        h('button', { class: 'btn small', type: 'button', onclick: () => copyText(body.innerText, 'Brief copied. Paste it into a document to print.') }, 'Copy text'),
        h('button', { class: 'btn small primary', type: 'button', onclick: close }, 'Close')),
      body));
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  document.addEventListener('keydown', onKey);
  document.body.append(ov); ov.querySelector('button').focus();
}

/* ---------- Print a brief in a clean window ---------- */
function printBrief(title, html) {
  if (FRAMED) { showBrief(title, html); return; }
  const w = window.open('', '_blank');
  if (!w) { toast('Pop-up blocked — allow pop-ups to print the brief, or use Ctrl+P on this page.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title>
  <style>body{font:11pt/1.5 Georgia,serif;max-width:7in;margin:.6in auto;color:#000}h1{font-size:20pt;margin:0 0 4pt}h2{font-size:13pt;margin:16pt 0 4pt;border-bottom:1px solid #999}
  table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4pt 6pt;text-align:left;font-size:10pt}li{margin:2pt 0}.box::before{content:"☐ ";}
  .meta{font:9pt sans-serif;color:#444}</style></head><body>${html}<p class="meta">Graphic Design Studio II · self-paced program · printed ${new Date().toLocaleDateString()}</p></body></html>`);
  w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
}

/* ---------- Range control used by demos ---------- */
function range(parent, { label, min, max, step = 1, value, fmt = v => v, oninput }) {
  const id = 'r' + Math.random().toString(36).slice(2, 8);
  const inp = h('input', { type: 'range', id, min, max, step, value });
  const out = h('output', { for: id }, fmt(+value));
  const wrap = h('div', { class: 'ctrl' }, h('label', { for: id }, label), out, inp);
  inp.addEventListener('input', () => { out.textContent = fmt(+inp.value); oninput(+inp.value); });
  parent.append(wrap);
  inp.set = v => { inp.value = v; out.textContent = fmt(+v); };
  return inp;
}
/* Segmented button group (single choice) */
function seg(parent, label, options, value, onchange) {
  const g = h('div', { class: 'seg', role: 'group', 'aria-label': label });
  const btns = options.map(([v, t]) => {
    const b = h('button', { type: 'button', 'aria-pressed': v === value }, t);
    b.addEventListener('click', () => { btns.forEach(x => x.setAttribute('aria-pressed', x === b)); onchange(v); });
    g.append(b); return b;
  });
  parent.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, label), g);
  g.select = v => btns.forEach((b, i) => b.setAttribute('aria-pressed', options[i][0] === v));
  return g;
}
function toggle(parent, label, value, onchange) {
  const b = h('button', { type: 'button', class: 'btn small', 'aria-pressed': !!value }, label);
  b.addEventListener('click', () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); onchange(v); });
  parent.append(b); return b;
}
