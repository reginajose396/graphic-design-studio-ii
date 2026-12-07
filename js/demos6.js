/* Module 6 demos: spread grid builder, baseline rhythm, crop as storytelling, flatplan pacing */
'use strict';

/* 1 · Spread grid builder */
DEMOS.pagegrid = root => {
  const F = frame(root, 'Spread grid builder (Letter pages, values in points)', { w: 560, hgt: 360, wide: true, hint: '72 pt = 1 inch. Try “Snap rows to baseline” after changing the leading or the number of rows.' });
  const st = { cols: 3, rows: 4, inner: 54, outer: 36, top: 45, bottom: 54, gut: 12, lead: 13, base: true, mods: true, text: true };
  const R = {};
  const add = (k, label, min, max, step = 1) => { R[k] = range(F.controls, { label, min, max, step, value: st[k], fmt: v => v + (['cols', 'rows'].includes(k) ? '' : ' pt'), oninput: v => { st[k] = v; draw(); } }); };
  add('cols', 'Columns per page', 1, 6); add('rows', 'Rows (fields)', 1, 8); add('gut', 'Gutter', 6, 24);
  add('inner', 'Inside margin', 18, 90); add('outer', 'Outside margin', 18, 90); add('top', 'Top margin', 18, 90); add('bottom', 'Bottom margin', 18, 108);
  add('lead', 'Baseline / leading', 10, 18, .5);
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Baseline grid', true, v => { st.base = v; draw(); });
  toggle(row, 'Modules', true, v => { st.mods = v; draw(); });
  toggle(row, 'Sample text', true, v => { st.text = v; draw(); });
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { st.bottom = clamp(snapBottom(), 18, 108); R.bottom.set(st.bottom); draw(); } }, 'Snap rows to baseline'));
  const PW = 612, PH = 792, sc = 262 / PW;
  const geom = () => { const cw = (PW - st.inner - st.outer - (st.cols - 1) * st.gut) / st.cols, ch = PH - st.top - st.bottom, rh = (ch - (st.rows - 1) * st.gut) / st.rows; return { cw, ch, rh }; };
  function snapBottom() {
    // choose a content height so that each row+gutter is a whole number of baselines and the last row ends on a baseline
    const avail = PH - st.top - 18; let best = null;
    for (let n = 1; n * st.rows * st.lead <= avail + st.lead; n++) { const rh = n * st.lead - st.gut; if (rh <= 0) continue; const ch = st.rows * rh + (st.rows - 1) * st.gut; const b = PH - st.top - ch; if (b >= 18) best = b; }
    return best ?? st.bottom;
  }
  function draw() {
    F.clear(); const s = F.svg, { cw, ch, rh } = geom(), ox = [12, 12 + PW * sc + 12], oy = 14;
    [0, 1].forEach(p => {
      const g = S('g', { transform: `translate(${ox[p]} ${oy}) scale(${sc})` }, s);
      S('rect', { width: PW, height: PH, fill: '#fff', stroke: '#999', 'stroke-width': 2 }, g);
      const left = p === 0 ? st.outer : st.inner;
      for (let c = 0; c < st.cols; c++) for (let r = 0; r < st.rows; r++) {
        const x = left + c * (cw + st.gut), y = st.top + r * (rh + st.gut);
        S('rect', { x, y, width: cw, height: rh, fill: st.mods ? 'rgba(225,48,47,.08)' : 'none', stroke: 'rgba(225,48,47,.6)', 'stroke-width': 1.5 }, g);
      }
      if (st.base) for (let y = st.top + st.lead; y <= PH - st.bottom + .1; y += st.lead) S('line', { x1: left, x2: PW - (p === 0 ? st.inner : st.outer), y1: y, y2: y, stroke: 'rgba(47,125,225,.45)', 'stroke-width': 1 }, g);
      if (st.text) {
        const tg = S('g', { fill: '#777', opacity: .6 }, g);
        if (p === 0) { S('rect', { x: left, y: st.top + st.lead * 1, width: Math.min(cw * Math.min(2, st.cols) + st.gut, PW - left - st.inner), height: st.lead * 2.6, fill: '#111' }, tg); }
        for (let c = (p === 0 ? 0 : 0); c < st.cols; c++) {
          let y0 = st.top + st.lead * (p === 0 && c < 2 ? 5 : 1);
          if (p === 1 && c === 0) { S('rect', { x: left, y: st.top, width: cw, height: rh, fill: '#9AA5B1' }, tg); y0 = st.top + Math.ceil((rh + st.gut) / st.lead) * st.lead; }
          for (let y = y0; y <= PH - st.bottom + .1; y += st.lead) S('rect', { x: left + c * (cw + st.gut), y: y - st.lead * .42, width: cw * (((y / st.lead) % 7 === 0) ? .6 : 1), height: st.lead * .38 }, tg);
        }
      }
    });
    const cpl = Math.round(cw / 4.8), inch = (cw / 72).toFixed(2);
    const fit = (rh + st.gut) / st.lead;
    const rowsOk = Math.abs(fit - Math.round(fit)) < .02;
    F.say(`<b>Column width ${cw.toFixed(1)} pt (${inch} in)</b> ≈ ${cpl} characters per line at 10 pt body text: ${cpl < 30 ? 'short; good for captions or sidebars, choppy for long reading.' : cpl < 45 ? 'typical of multi-column magazines and newspapers; fine for short articles, a little brisk for long reading.' : cpl > 80 ? 'long; consider more columns or bigger type.' : 'within the comfortable 45–75 range for continuous reading.'} Rows: ${rowsOk ? '✓ each row plus gutter is a whole number of baselines, so images and text tops line up.' : '✗ rows don’t land on the baseline grid; image edges and text lines won’t line up. Press “Snap rows to baseline.”'} ${st.inner < st.outer ? '<span class="muted">The inside margin is smaller than the outside; text may disappear into the binding.</span>' : ''}`,
      `A two-page spread with ${st.cols} columns and ${st.rows} rows per page.`);
  }
  draw();
};

/* 2 · Baseline rhythm across columns */
DEMOS.baseline = root => {
  const F = frame(root, 'Vertical rhythm across columns', { w: 460, hgt: 300, wide: true, hint: 'Look along a horizontal line across both columns: do the text lines meet?' });
  const st = { snap: false, show: true, after: 1.5 };
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Lock to baseline grid', false, v => { st.snap = v; draw(); });
  toggle(row, 'Show baseline grid', true, v => { st.show = v; draw(); });
  range(F.controls, { label: 'Space around subhead (in lines)', min: .5, max: 3, step: .25, value: 1.5, fmt: v => v + '×', oninput: v => { st.after = v; draw(); } });
  function draw() {
    F.clear(); const s = F.svg, L = 14, top = 30, bottom = 280, colX = [30, 245], cw = 185;
    if (st.show) for (let y = top; y <= bottom; y += L) S('line', { x1: 20, x2: 440, y1: y, y2: y, stroke: 'rgba(47,125,225,.35)' }, s);
    // column 1: plain text
    for (let y = top; y <= bottom; y += L) S('rect', { x: colX[0], y: y - 6, width: cw * ((y / L) % 6 === 0 ? .55 : 1), height: 5, fill: '#555' }, s);
    // column 2: text, subhead, image, text
    let y = top, last = top;
    const lines = n => { for (let i = 0; i < n && y <= bottom; i++, y += L) { S('rect', { x: colX[1], y: y - 6, width: cw * (i === n - 1 ? .5 : 1), height: 5, fill: '#555' }, s); last = y; } };
    lines(4);
    const before = st.snap ? Math.ceil(st.after) * L : st.after * L, aft = st.snap ? Math.ceil(st.after) * L : st.after * L * .8;
    const ys = last + before; S('rect', { x: colX[1], y: ys - 10, width: cw * .7, height: 10, fill: '#111' }, s);
    y = ys + aft; lines(3);
    const imgTop = st.snap ? last + L - 10 : last + 8, imgH = st.snap ? 4 * L : 64;
    S('rect', { x: colX[1], y: imgTop, width: cw, height: imgH, fill: '#9AA5B1' }, s);
    y = st.snap ? imgTop + imgH + 10 : imgTop + imgH + L; const firstAfter = y; lines(20);
    const off = ((firstAfter - top) % L + L) % L, ok = st.snap || off < .5 || L - off < .5;
    F.say(ok ? '✓ <b>Locked:</b> the subhead and the image take up whole multiples of the baseline, so the lines of column 2 sit level with column 1. The page reads as calm and woven.' : `✗ <b>Drifting:</b> the subhead space and the image height aren’t multiples of the ${L}-unit baseline, so column 2’s lines sit about ${off.toFixed(0)} units off column 1’s. Readers sense this as unevenness, especially through thin paper where lines show from the other side.`,
      'Two text columns with and without a shared baseline grid.');
  }
  draw();
};

/* 3 · Crop as storytelling */
DEMOS.crop = root => {
  const F = frame(root, 'Crop changes the story', { w: 560, hgt: 300, wide: true, hint: 'Left: the whole scene with your crop frame. Right: what the reader sees.' });
  const st = { cx: 300, cy: 170, z: 1.6, asp: 1.5 };
  const R = {
    z: range(F.controls, { label: 'Zoom', min: 1, max: 5, step: .1, value: st.z, fmt: v => v.toFixed(1) + '×', oninput: v => { st.z = v; draw(); } }),
    cx: range(F.controls, { label: 'Frame left ↔ right', min: 0, max: 600, value: st.cx, oninput: v => { st.cx = v; draw(); } }),
    cy: range(F.controls, { label: 'Frame up ↕ down', min: 0, max: 360, value: st.cy, oninput: v => { st.cy = v; draw(); } })
  };
  seg(F.controls, 'Format', [[1.5, 'Landscape 3:2'], [1, 'Square'], [.8, 'Portrait 4:5']], 1.5, v => { st.asp = v; draw(); });
  const P = { 'Whole scene': [300, 180, 1, 1.5], 'Packed crowd': [180, 255, 4.5, 1.5], 'Speaker alone': [470, 150, 2.4, .8], 'The sign': [455, 95, 3.6, 1] };
  const pr = h('div', { class: 'seg', role: 'group', 'aria-label': 'Crop presets' });
  Object.entries(P).forEach(([n, [x, y, z, a]]) => pr.append(h('button', { type: 'button', onclick: () => { Object.assign(st, { cx: x, cy: y, z, asp: a }); R.cx.set(x); R.cy.set(y); R.z.set(z); draw(); } }, n)));
  F.controls.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Presets'), pr);
  const notes = {
    'Whole scene': 'The full context: a modest group listening to one speaker in a large, mostly empty plaza.',
    'Packed crowd': 'Cropped tight on the cluster, the same group fills the frame and reads as a large, packed crowd.',
    'Speaker alone': 'Cropped to the speaker and the empty right side, the meeting reads as poorly attended or the speaker as isolated.',
    'The sign': 'A detail crop: the message becomes the subject. Useful as a second image, misleading as the only one.'
  };
  function scene(g) {
    S('rect', { width: 600, height: 360, fill: '#E9E4D8' }, g);
    S('rect', { y: 250, width: 600, height: 110, fill: '#CFC6B4' }, g);
    for (let i = 0; i < 6; i++) S('rect', { x: 20 + i * 100, y: 40, width: 70, height: 150, fill: '#D8D0BF', stroke: '#BFB49E' }, g);
    const person = (x, y, sc, c) => { S('circle', { cx: x, cy: y - 44 * sc, r: 9 * sc, fill: '#5B4636' }, g); S('rect', { x: x - 11 * sc, y: y - 34 * sc, width: 22 * sc, height: 34 * sc, rx: 8 * sc, fill: c }, g); };
    const cols = ['#2F5DA8', '#B5482F', '#3E8E6B', '#6A3D8F', '#C9A227', '#444'];
    let k = 0; for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) person(110 + i * 26 + r * 13 + (k % 2) * 4, 290 - r * 18, 1 - r * .08, cols[k++ % cols.length]);
    S('rect', { x: 445, y: 250, width: 50, height: 22, fill: '#8B6B4A' }, g);
    person(470, 250, 1.1, '#B5482F');
    S('line', { x1: 482, y1: 205, x2: 482, y2: 120, stroke: '#5B4636', 'stroke-width': 3 }, g);
    S('rect', { x: 425, y: 78, width: 64, height: 42, fill: '#fff', stroke: '#111', 'stroke-width': 2 }, g);
    const t = S('text', { x: 457, y: 104, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#111', 'font-family': 'Segoe UI,Arial' }, g); t.textContent = 'FIX IT';
  }
  function draw() {
    F.clear(); const s = F.svg, id = 'scn' + Math.random().toString(36).slice(2, 7);
    const defs = S('defs', null, s), sym = S('g', { id }, defs); scene(sym);
    let cw = 600 / st.z, chh = cw / st.asp; if (chh > 360) { chh = 360; cw = chh * st.asp; }
    const x0 = clamp(st.cx - cw / 2, 0, 600 - cw), y0 = clamp(st.cy - chh / 2, 0, 360 - chh);
    const ov = S('svg', { x: 10, y: 20, width: 200, height: 120, viewBox: '0 0 600 360' }, s); S('use', { href: '#' + id }, ov);
    S('rect', { x: x0, y: y0, width: cw, height: chh, fill: 'none', stroke: '#2F7DE1', 'stroke-width': 8 }, ov);
    const lbl = S('text', { x: 10, y: 14, 'font-size': 11, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); lbl.textContent = 'Whole scene';
    const vh = 260, vw = Math.min(320, vh * st.asp), vH = vw / st.asp;
    const v = S('svg', { x: 230, y: 20, width: vw, height: vH, viewBox: `${x0} ${y0} ${cw} ${chh}`, preserveAspectRatio: 'xMidYMid slice' }, s); S('use', { href: '#' + id }, v);
    S('rect', { x: 230, y: 20, width: vw, height: vH, fill: 'none', stroke: '#111' }, s);
    const l2 = S('text', { x: 230, y: 14, 'font-size': 11, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); l2.textContent = 'What the reader sees';
    const preset = Object.entries(P).find(([, [x, y, z, a]]) => x === st.cx && y === st.cy && z === st.z && a === st.asp);
    F.say(`${preset ? '<b>' + preset[0] + ':</b> ' + notes[preset[0]] : 'Your crop shows about ' + Math.round(100 / (st.z * st.z)) + '% of the scene.'} <span class="muted">Every crop is an editorial decision. The caption and headline must stay true to the whole scene, not just the frame (see Pater’s “Misinformation Graphics”). If you crop for drama, say what was outside the frame or show a second image.</span>`,
      'An original illustrated street-meeting scene with an adjustable crop.');
  }
  draw();
};

/* 4 · Flatplan pacing */
DEMOS.flatplan = root => {
  root.classList.add('demo');
  const TYPES = { cover: ['Cover', 3], opener: ['Feature opener', 3], text: ['Text-heavy', 1], mixed: ['Text + images', 2], image: ['Image-led', 3], breather: ['Breather (quote / white space)', 0], info: ['Listings / info', 1] };
  const plan = ['cover', 'text', 'text', 'text', 'mixed', 'text', 'info', 'info'];
  let cur = 1;
  const stage = h('div', { class: 'stage', style: 'display:block' });
  const svg = S('svg', { viewBox: '0 0 560 220', class: 'art wide', role: 'img', tabindex: 0 }); stage.append(svg);
  const controls = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Flatplan: pacing a 16-page bulletin'));
  const caption = h('div', { class: 'caption', 'aria-live': 'polite' });
  const slotSeg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Spread' });
  const typeSeg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Spread type' });
  controls.append(h('div', { class: 'muted', style: 'font-size:.8rem' }, 'Select a spread'), slotSeg, h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Set its type'), typeSeg,
    h('button', { class: 'btn small', type: 'button', style: 'margin-top:8px', onclick: () => { plan.splice(0, 8, 'cover', 'opener', 'mixed', 'text', 'breather', 'image', 'mixed', 'info'); draw(); } }, 'Show one paced version'));
  root.append(stage, h('div', null, controls, caption, h('p', { class: 'hint' }, 'Keyboard: focus the plan, ← → choose a spread, ↑ ↓ change its type.')));
  const keys = Object.keys(TYPES);
  svg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') cur = Math.max(0, cur - 1); else if (e.key === 'ArrowRight') cur = Math.min(7, cur + 1);
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { const i = keys.indexOf(plan[cur]); plan[cur] = keys[(i + (e.key === 'ArrowUp' ? 1 : keys.length - 1)) % keys.length]; } else return;
    e.preventDefault(); draw();
  });
  function thumb(g, type) {
    const r = (x, y, w, hh, f) => S('rect', { x, y, width: w, height: hh, fill: f }, g), lines = (x, y, w, n) => { for (let i = 0; i < n; i++) r(x, y + i * 5, w, 2, '#888'); };
    const W = 60, H = 40;
    if (type === 'cover') { r(W / 2, 0, W / 2, H, '#9AA5B1'); r(W / 2 + 4, 4, 22, 6, '#111'); }
    if (type === 'opener') { r(0, 0, W / 2, H, '#9AA5B1'); r(W / 2 + 4, 6, 22, 8, '#111'); lines(W / 2 + 4, 20, 22, 4); }
    if (type === 'text') { [0, 1, 2, 3].forEach(c => lines(3 + c * 14.5, 3, 12, 7)); }
    if (type === 'mixed') { r(3, 3, 26, 16, '#9AA5B1'); lines(3, 22, 26, 3); [2, 3].forEach(c => lines(3 + c * 14.5, 3, 12, 7)); }
    if (type === 'image') { r(0, 0, W, H, '#9AA5B1'); r(4, H - 8, 20, 3, '#fff'); }
    if (type === 'breather') { r(10, 14, 40, 6, '#111'); r(16, 24, 28, 2, '#888'); }
    if (type === 'info') { for (let i = 0; i < 7; i++) { r(3, 3 + i * 5, 24, 2, '#888'); r(33, 3 + i * 5, 24, 2, '#888'); } }
  }
  function draw() {
    slotSeg.innerHTML = ''; typeSeg.innerHTML = '';
    plan.forEach((t, i) => slotSeg.append(h('button', { type: 'button', 'aria-pressed': i === cur, onclick: () => { cur = i; draw(); } }, i === 0 ? 'Cover' : `pp. ${i * 2}–${i * 2 + 1}`)));
    keys.forEach(k => typeSeg.append(h('button', { type: 'button', 'aria-pressed': plan[cur] === k, onclick: () => { plan[cur] = k; draw(); } }, TYPES[k][0])));
    while (svg.firstChild) svg.firstChild.remove();
    const pts = [];
    plan.forEach((t, i) => {
      const x = 10 + i * 68, g = S('g', { transform: `translate(${x} 120)` }, svg);
      S('rect', { x: -2, y: -2, width: 64, height: 44, fill: '#fff', stroke: i === cur ? '#2F7DE1' : '#999', 'stroke-width': i === cur ? 3 : 1 }, g);
      S('line', { x1: 30, x2: 30, y1: 0, y2: 40, stroke: '#ddd' }, g); thumb(g, t);
      const lb = S('text', { x: 30, y: 58, 'text-anchor': 'middle', 'font-size': 9, fill: '#333', 'font-family': 'Segoe UI,Arial' }, g); lb.textContent = i === 0 ? 'Cover' : `${i * 2}–${i * 2 + 1}`;
      const lt = S('text', { x: 30, y: 70, 'text-anchor': 'middle', 'font-size': 8, fill: '#666', 'font-family': 'Segoe UI,Arial' }, g); lt.textContent = TYPES[t][0].split(' ')[0];
      pts.push([x + 30, 90 - TYPES[t][1] * 22]);
    });
    S('text', { x: 10, y: 16, 'font-size': 10, fill: '#333', 'font-family': 'Segoe UI,Arial' }, svg).textContent = 'Visual intensity →';
    S('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#111', 'stroke-width': 2 }, svg);
    pts.forEach(p => S('circle', { cx: p[0], cy: p[1], r: 4, fill: '#fff', stroke: '#111', 'stroke-width': 2 }, svg));
    const issues = [];
    let run = 1; for (let i = 1; i < 8; i++) { run = TYPES[plan[i]][1] <= 1 && TYPES[plan[i - 1]][1] <= 1 ? run + 1 : 1; if (run === 3) issues.push(`three low-intensity spreads in a row ending at pp. ${i * 2}–${i * 2 + 1}`); }
    if (plan[0] !== 'cover') issues.push('the first slot isn’t a cover');
    if (!plan.includes('opener')) issues.push('no feature opener: where does the main story begin?');
    if (!plan.includes('breather')) issues.push('no breather: readers get no pause');
    const hi = plan.slice(1).filter(t => TYPES[t][1] >= 3).length; if (hi > 4) issues.push('almost every spread is loud, so nothing stands out');
    caption.innerHTML = (issues.length ? '<b>Pacing notes:</b> ' + issues.join('; ') + '.' : '✓ <b>Varied rhythm:</b> loud and quiet spreads alternate, the feature has a clear opening, and there is a pause.') + ' <span class="muted">Editors plan this before designing pages. These are tendencies: a reference booklet may rightly be steady and text-heavy.</span>';
    svg.setAttribute('aria-label', 'Flatplan: ' + plan.map((t, i) => (i === 0 ? 'cover' : 'pages ' + i * 2) + ' ' + TYPES[t][0]).join(', '));
  }
  draw();
};
