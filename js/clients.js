/* Client briefs UI: the list page, one brief, the "Choose a client" picker and the sign-readability tool.
   A choice is saved as a note, client:<slot>, where slot is an exercise ("4:0") or a project ("p3"). Load before app.js. */
'use strict';
const clientById = id => CLIENTS.find(c => c.id === id);
const clientFor = slot => clientById(Store.note(`client:${slot}`));
const slotIsProject = slot => /^p\d$/.test(slot);
function slotLabel(slot) {
  if (slotIsProject(slot)) { const i = PROJECTS.findIndex(p => p.id === slot); return `Project ${i + 1} · ${PROJECTS[i].title}`; }
  const [m, i] = slot.split(':').map(Number); return `Exercise ${m}.${i + 1} · ${MODULES[m - 1].exercises[i].t}`;
}
const slotHref = slot => slotIsProject(slot) ? `#/p/${slot}` : `#/m/${slot.split(':')[0]}?s=ex-${slot.replace(':', '-')}`;
const slotsWithClients = () => [...MODULES.flatMap(m => m.exercises.map((_, i) => `${m.n}:${i}`)), ...PROJECTS.map(p => p.id)].filter(s => CLIENTS.some(c => c.fit.includes(s)));
const clientsInUse = () => [...new Set(Object.entries(Store.state().notes).filter(([k, v]) => k.startsWith('client:') && v).map(([, v]) => v))].map(clientById).filter(Boolean);

/* Printable version. Leaves the complication out so it stays a surprise. */
function clientHTML(c) {
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  return `<h2>Client: ${c.name}</h2><p><i>${c.kind}. From ${c.from}.</i></p>${c.letter.map(p => `<p>${p}</p>`).join('')}
    <p><b>Audience:</b> ${c.audience}</p><p><b>They asked for:</b></p>${li(c.deliver)}<p><b>Exact text to use:</b></p>${li(c.copy)}
    <p><b>Size and format:</b> ${c.size}<br><b>Budget:</b> ${c.budget}<br><b>Deadline:</b> ${c.deadline}</p><p><b>Avoid:</b></p>${li(c.avoid)}`;
}
const clientText = c => [`Client: ${c.name} (${c.kind})`, `What they said: ${c.letter.join(' ')}`, `They asked for: ${c.deliver.join('; ')}`, `Exact text supplied: ${c.copy.join(' | ')}`,
  `Size and format: ${c.size}`, `Budget: ${c.budget}. Deadline: ${c.deadline}`, `Avoid: ${c.avoid.join('; ')}`].join('\n');

/* "Choose a client" on exercises, assignments and projects */
function clientPicker(slot, heading) {
  const fits = CLIENTS.filter(c => c.fit.includes(slot)); if (!fits.length) return null;
  const box = h('div', { class: 'client-pick' });
  const choose = id => { Store.setNote(`client:${slot}`, id); paint(); };
  function paint() {
    box.innerHTML = '';
    const c = clientFor(slot), used = clientsInUse().filter(x => x !== c && fits.includes(x)), sid = `client-${slot.replace(':', '-')}`;
    const opt = x => h('option', { value: x.id, selected: c === x }, x.name);
    const sel = h('select', { id: sid, onchange: e => choose(e.target.value) },
      h('option', { value: '' }, 'No client: choose my own subject'),
      used.length ? h('optgroup', { label: 'Continue with a client you’re already using' }, used.map(opt)) : null,
      Object.entries(CLIENT_CATS).map(([k, l]) => { const a = fits.filter(x => x.cat === k && !used.includes(x)); return a.length ? h('optgroup', { label: l }, a.map(opt)) : null; }),
      c && !fits.includes(c) ? h('optgroup', { label: 'Your pick' }, opt(c)) : null);
    box.append(h('div', { class: 'row' }, h('label', { for: sid }, heading || 'Choose a client (optional)'), sel,
      h('button', { class: 'btn small', type: 'button', onclick: () => { const a = fits.filter(x => x !== c); choose(a[Math.floor(Math.random() * a.length)].id); } }, 'Surprise me')));
    if (c) box.append(h('p', null, h('b', null, c.kind + '. '), `They asked for: ${c.deliver.map(d => d[0].toLowerCase() + d.slice(1)).join('; ')}. `),
      h('div', { class: 'row' }, h('a', { class: 'btn small', href: `#/briefs/${c.id}` }, `Read ${c.name}’s full brief →`)),
      h('p', { class: 'muted', style: 'font-size:.85rem' }, 'This page still decides what you make and how many. The client gives you the subject, the words and the audience.'));
  }
  paint(); return box;
}
/* One picker per core exercise that an assignment covers */
function assignmentClients(lid) {
  const m = MODULES.find(x => (x.exCovered || []).includes(lid)); if (!m) return [];
  return m.exercises.map((e, i) => m.exCovered[i] === lid ? clientPicker(`${m.n}:${i}`, `Client for “${e.t}” (optional)`) : null).filter(Boolean);
}

/* How far away can a sign be read? Letter height: about 1 in per 10 ft is comfortable, 1 in per 25 ft is near the limit. */
function signTool() {
  const root = h('div', { class: 'demo sign-tool' }), stage = h('div', { class: 'stage' }), ctl = h('div', { class: 'controls' });
  const SIZES = { 'Placard 22 × 28 in': [22, 28], 'Placard, sideways 28 × 22 in': [28, 22], 'Poster 11 × 17 in': [11, 17], 'Window sign 11 × 8.5 in': [11, 8.5], 'Banner 10 × 3 ft': [120, 36] };
  const FACE = '800 100px Arial, Helvetica, sans-serif', CAP = .716, ctx = document.createElement('canvas').getContext('2d'); ctx.font = FACE;
  const txt = h('input', { type: 'text', id: 'sign-txt', value: 'SEVEN DAYS. NOT TWO.', maxlength: 120 });
  const size = h('select', { id: 'sign-size' }, Object.keys(SIZES).map(k => h('option', null, k)));
  const out = h('div', { class: 'caption', 'aria-live': 'polite' });
  let dist = 60;
  const wrap = (words, maxW) => { const L = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width <= maxW) cur = t; else { if (cur) L.push(cur); cur = w; if (ctx.measureText(w).width > maxW) return null; } } if (cur) L.push(cur); return L; };
  function draw() {
    const [W, H] = SIZES[size.value], ws = txt.value.trim().split(/\s+/).filter(Boolean), m = Math.min(W, H) * .07;
    let cap = 0, lines = [];
    if (ws.length) for (let c = H; c >= .1; c -= .05) { const em = c / CAP, L = wrap(ws, (W - 2 * m) / em * 100); if (L && L.length * em * 1.0 - em * (1 - CAP) <= H - 2 * m) { cap = c; lines = L; break; } }
    stage.innerHTML = '';
    const s = S('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Sign reading: ${txt.value}`, style: `width:100%;max-width:${W > H ? 520 : 260}px;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.3)` }, stage);
    const em = cap / CAP, top = (H - (lines.length * em - em * (1 - CAP))) / 2;
    lines.forEach((l, i) => { S('text', { x: W / 2, y: top + cap + i * em, 'text-anchor': 'middle', 'font-family': 'Arial, Helvetica, sans-serif', 'font-weight': 800, 'font-size': em, fill: '#111' }, s).textContent = l; });
    if (!cap) { out.textContent = 'Type the words on your sign.'; return; }
    const easy = Math.round(cap * 10), far = Math.round(cap * 25);
    const verdict = dist <= easy ? 'Easy to read at your distance.' : dist <= far ? 'Readable at your distance, but people will have to work at it.' : 'Too small for your distance. Cut words or use a bigger sign.';
    out.innerHTML = `<b>${verdict}</b> At the biggest size that fits, capitals are about ${cap.toFixed(1)} in tall (roughly ${Math.round(em * 72)} pt). That’s comfortable up to about ${easy} ft and near its limit around ${far} ft.`;
  }
  ctl.append(h('label', { for: 'sign-txt' }, 'Words on the sign'), txt, h('label', { for: 'sign-size', style: 'display:block;margin-top:8px' }, 'Sign size'), size);
  range(ctl, { label: 'Distance from the reader', min: 5, max: 300, step: 5, value: dist, fmt: v => v + ' ft', oninput: v => { dist = v; draw(); } });
  ctl.append(out, h('p', { class: 'hint' }, 'A rule of thumb for bold, high-contrast capitals: 1 inch of letter height for every 10 feet is comfortable, and every 25 feet is near the limit. Light, motion, eyesight and typeface all change it, so print one letter and test it outside.'));
  txt.oninput = draw; size.onchange = draw; root.append(stage, ctl); draw();
  return root;
}

function clientsPage() {
  const [path, query] = location.hash.slice(1).split('?'), id = path.split('/').filter(Boolean)[1];
  return id ? clientDetail(id) : clientList(new URLSearchParams(query || ''));
}
function clientList(q) {
  let cat = CLIENT_CATS[q.get('cat')] ? q.get('cat') : '', slot = q.get('for') || '';
  const grid = h('div', { class: 'grid', style: 'margin-top:14px' }), count = h('p', { class: 'muted', 'aria-live': 'polite' });
  const cats = h('div', { class: 'row', role: 'group', 'aria-label': 'Kind of client' }), slots = slotsWithClients();
  const sel = h('select', { id: 'brief-for', onchange: e => { slot = e.target.value; draw(); } }, h('option', { value: '' }, 'Anything'),
    h('optgroup', { label: 'Projects' }, slots.filter(slotIsProject).map(s => h('option', { value: s, selected: s === slot }, slotLabel(s)))),
    h('optgroup', { label: 'Exercises' }, slots.filter(s => !slotIsProject(s)).map(s => h('option', { value: s, selected: s === slot }, slotLabel(s)))));
  function draw() {
    cats.innerHTML = ''; grid.innerHTML = '';
    [['', 'All'], ...Object.entries(CLIENT_CATS)].forEach(([k, l]) => cats.append(h('button', { class: 'btn small', type: 'button', 'aria-pressed': String(cat === k), onclick: () => { cat = k; draw(); cats.querySelector('[aria-pressed="true"]').focus(); } }, l)));
    const list = CLIENTS.filter(c => (!cat || c.cat === cat) && (!slot || c.fit.includes(slot))), used = clientsInUse();
    count.textContent = `${list.length} ${list.length === 1 ? 'brief' : 'briefs'}`;
    list.forEach(c => grid.append(h('a', { class: 'card modcard', href: `#/briefs/${c.id}` }, h('span', { class: 'eyebrow' }, CLIENT_CATS[c.cat] + (used.includes(c) ? ' · your client' : '')), h('h3', null, c.name), h('p', null, c.kind + '.'))));
  }
  draw();
  return [h('h1', null, 'Client briefs'),
    h('p', null, `${CLIENTS.length} fictional clients with real-feeling problems: small businesses, community groups, and rallies and campaigns. Use one when an exercise leaves the subject up to you, or carry the same client through a whole project.`),
    h('div', { class: 'callout' }, h('p', null, h('b', null, 'How to use a brief. '), 'Read the message, then write down what the client needs, which isn’t always what they ask for. Make a first draft. Then open the complication and revise. The exercise decides what you make; the client supplies the problem.')),
    cats, h('div', { class: 'row', style: 'margin-top:10px' }, h('label', { for: 'brief-for', style: 'font-weight:600' }, 'I’m working on'), sel), count, grid,
    h('h2', { id: 'signs' }, 'Making signs for rallies and marches'),
    h('p', null, 'A placard is read in motion, outdoors, from far away, and often through a camera. That changes what works.'),
    h('ul', null, ['<b>Few words.</b> About six is plenty. Put the detail (time, place, demands) on a flyer.', '<b>Big letters, strong contrast.</b> Dark on light or light on dark. Thin strokes vanish first.', '<b>Design the set, not just the sign.</b> A shared color or frame makes a crowd look like one voice, even when people write their own words.',
      '<b>Plan for the street.</b> Wind catches big boards, rain ruins ink-jet prints, and arms get tired. Light board and a comfortable grip help. Check local rules before adding sticks or poles; some places restrict them.',
      '<b>Protect people.</b> Don’t publish recognizable faces, names or workplaces without permission, and think about who could be harmed if a photo travels.',
      '<b>Leave room.</b> A template with blank space lets people speak for themselves.'].map(x => h('li', { html: x }))),
    h('h3', null, 'How far away can your sign be read?'), signTool(),
    h('p', { class: 'muted', style: 'font-size:.85rem;margin-top:18px' }, 'All clients, people, places, dates, web addresses and figures are invented. If a brief is close to something real in your area, talk to the people doing that work before you design for them. Translations are for practice; have a fluent speaker check any text you publish.')];
}
function clientDetail(id) {
  const c = clientById(id); if (!c) return VIEWS.notfound();
  const i = CLIENTS.indexOf(c), next = CLIENTS[(i + 1) % CLIENTS.length];
  const list = a => h('ul', null, a.map(x => h('li', null, x)));
  const uses = h('ul', { class: 'client-uses' });
  function drawUses() {
    uses.innerHTML = '';
    c.fit.forEach(s => { const on = clientFor(s) === c; uses.append(h('li', null, h('a', { href: slotHref(s) }, slotLabel(s)),
      h('button', { class: 'btn small', type: 'button', 'aria-pressed': String(on), 'aria-label': `${on ? 'Stop using' : 'Use'} this client for ${slotLabel(s)}`, onclick: () => { Store.setNote(`client:${s}`, on ? '' : c.id); drawUses(); toast(on ? 'Client removed.' : `${c.name} is now your client for ${slotLabel(s)}.`); } }, on ? '✓ Using' : 'Use here'))); });
  }
  drawUses();
  return [h('p', { class: 'eyebrow' }, h('a', { href: '#/briefs' }, 'Client briefs'), ` · ${CLIENT_CATS[c.cat]}`), h('h1', null, c.name), h('p', null, c.kind + '.'),
    h('blockquote', { class: 'card client-letter' }, c.letter.map(p => h('p', null, p)), h('footer', null, '— ' + c.from)),
    h('div', { class: 'row noprint' }, h('button', { class: 'btn small', type: 'button', onclick: () => printBrief(c.name, `<h1>Client brief</h1>${clientHTML(c)}`) }, '🖨 Print brief'), h('a', { class: 'btn small', href: `#/critique?brief=${c.id}` }, 'Critique work for this client →')),
    h('h2', null, 'The job'),
    h('dl', { class: 'ex-terms' }, [['Audience', c.audience], ['Size and format', c.size], ['Budget', c.budget], ['Deadline', c.deadline]].flatMap(([a, b]) => [h('dt', null, a), h('dd', null, b)])),
    h('div', { class: 'grid two' }, h('div', { class: 'card' }, h('h3', { style: 'margin-top:0' }, 'They asked for'), list(c.deliver)), h('div', { class: 'card' }, h('h3', { style: 'margin-top:0' }, 'Please avoid'), list(c.avoid))),
    h('h3', null, 'Exact text to use'), h('p', { class: 'muted' }, 'Use these words. You don’t need every line in every piece; deciding what goes where is part of the job.'), list(c.copy),
    c.copy.some(x => x.includes(' / ') && /[áéíóúñ¿¡]/i.test(x)) ? h('p', { class: 'muted', style: 'font-size:.85rem' }, 'The Spanish is for practice. Have a fluent speaker check it before any real use.') : null,
    h('h3', null, 'Before you sketch'), h('p', null, c.think), reflection(`clientq:${c.id}`, { prompt: 'What does this client need that they didn’t ask for? Write three questions you would ask them.', rows: 4 }),
    h('h2', null, 'The complication'), h('p', { class: 'muted' }, 'Real projects change halfway through. Finish a first draft before you open this.'), reveal('client:' + c.id, 'I have a first draft. What happened?', `<p>${c.twist}</p>`),
    h('h2', null, 'Use this client for'), uses,
    h('div', { class: 'row', style: 'margin-top:26px' }, h('a', { class: 'btn', href: '#/briefs' }, '← All briefs'), h('a', { class: 'btn', href: `#/briefs/${next.id}` }, `Next: ${next.name} →`)),
    h('p', { class: 'muted', style: 'font-size:.85rem' }, 'This client is fictional, including every person, place, date and figure.')];
}
