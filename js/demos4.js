/* Module 4 demos: one word / many voices, the crop-to-read test, envelope warp preview, Touch Type simulator */
'use strict';

/* deterministic pseudo-random in [-1, 1] for letter i and channel k */
const _rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
const SANS4 = '"Segoe UI", Arial, sans-serif', SERIF4 = 'Georgia, "Times New Roman", serif';
function glyphW(ch, size, weight, fam) { _mctx.font = `${weight} ${size}px ${fam}`; return _mctx.measureText(ch).width; }

/* 1 · One word, many voices */
DEMOS.voice = root => {
  const F = frame(root, 'One word, many voices', { w: 560, hgt: 280, wide: true, hint: 'Pick a preset, then change one slider at a time and watch which property carries the emotion.' });
  const st = { word: 'NOW', fam: 'sans', weight: 700, scale: 0, rot: 0, base: 0, rhythm: 'random', track: 0, width: 100, skew: 0 };
  const inp = h('input', { type: 'text', value: st.word, maxlength: 14, 'aria-label': 'Word' });
  inp.oninput = () => { st.word = inp.value.trim() || 'NOW'; draw(); };
  F.controls.append(h('label', null, 'Word'), inp);
  const famSeg = seg(F.controls, 'Typeface', [['sans', 'Sans (Segoe UI)'], ['serif', 'Serif (Georgia)']], 'sans', v => { st.fam = v; draw(); });
  const R = {};
  const add = (key, label, min, max, step, fmt) => { R[key] = range(F.controls, { label, min, max, step, value: st[key], fmt, oninput: v => { st[key] = v; draw(); } }); };
  add('weight', 'Weight', 300, 900, 100, v => v);
  add('scale', 'Size variation between letters', 0, 60, 5, v => v + '%');
  add('rot', 'Rotation jitter', 0, 30, 1, v => '±' + v + '°');
  add('base', 'Baseline movement', 0, 40, 1, v => '±' + v + ' px');
  const rhySeg = seg(F.controls, 'Rhythm of the movement', [['random', 'Jagged'], ['wave', 'Wave']], 'random', v => { st.rhythm = v; draw(); });
  add('track', 'Tracking', -80, 400, 10, v => v);
  add('width', 'Horizontal scale', 60, 140, 5, v => v + '%');
  add('skew', 'Slant', -20, 20, 1, v => v + '°');
  const P = {
    Anger: { fam: 'sans', weight: 900, scale: 35, rot: 14, base: 14, rhythm: 'random', track: -40, width: 110, skew: -6 },
    Joy: { fam: 'sans', weight: 700, scale: 20, rot: 8, base: 22, rhythm: 'wave', track: 60, width: 100, skew: 0 },
    Urgency: { fam: 'sans', weight: 900, scale: 0, rot: 0, base: 0, rhythm: 'random', track: -20, width: 75, skew: -12 },
    Elegance: { fam: 'serif', weight: 400, scale: 0, rot: 0, base: 0, rhythm: 'random', track: 300, width: 100, skew: 0 },
    Calm: { fam: 'sans', weight: 300, scale: 0, rot: 0, base: 0, rhythm: 'wave', track: 120, width: 110, skew: 0 },
    Neutral: { fam: 'sans', weight: 700, scale: 0, rot: 0, base: 0, rhythm: 'random', track: 0, width: 100, skew: 0 }
  };
  const pr = h('div', { class: 'seg', role: 'group', 'aria-label': 'Emotion presets' });
  Object.entries(P).forEach(([n, v]) => pr.append(h('button', { type: 'button', onclick: () => {
    Object.assign(st, v); Object.keys(R).forEach(k => R[k].set(st[k]));
    famSeg.select ? famSeg.select(st.fam) : null; rhySeg.select ? rhySeg.select(st.rhythm) : null; draw();
  } }, n)));
  F.controls.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Presets'), pr);

  function draw() {
    F.clear(); const s = F.svg, fam = st.fam === 'serif' ? SERIF4 : SANS4, base = 150, chars = [...st.word];
    const n = chars.length;
    const L = chars.map((ch, i) => {
      const r1 = _rnd(i, 1), r2 = _rnd(i, 2), r3 = st.rhythm === 'wave' ? Math.sin((i + .5) / n * Math.PI * 2) : _rnd(i, 3);
      const size = base * (1 + st.scale / 100 * r1);
      return { ch, size, rot: st.rot * r2, dy: st.base * r3, w: glyphW(ch, size, st.weight, fam) * st.width / 100 };
    });
    let x = 0; L.forEach((l, i) => { l.x = x; x += l.w + (i < n - 1 ? st.track / 1000 * base : 0); });
    const total = x, fit = Math.min(1, 500 / Math.max(1, total));
    const g = S('g', { transform: `translate(${280 - total * fit / 2} ${190}) scale(${fit})` }, s);
    L.forEach(l => {
      const t = S('text', { x: 0, y: 0, 'font-size': l.size.toFixed(1), 'font-weight': st.weight, 'font-family': fam, fill: '#111',
        transform: `translate(${(l.x + l.w / 2).toFixed(1)} ${l.dy.toFixed(1)}) rotate(${l.rot.toFixed(1)}) skewX(${st.skew}) scale(${st.width / 100} 1)`, 'text-anchor': 'middle' }, g);
      t.textContent = l.ch;
    });
    S('line', { x1: 20, x2: 540, y1: 190, y2: 190, stroke: '#2F7DE1', 'stroke-dasharray': '4 4' }, s);
    const risk = st.scale / 60 * 1.2 + st.rot / 30 + st.base / 40 + Math.abs(st.skew) / 30 + (st.track < -40 ? .6 : 0) + (st.track > 250 ? .3 : 0) + (st.width < 70 || st.width > 130 ? .3 : 0);
    const level = risk < .6 ? 'Low' : risk < 1.6 ? 'Medium' : 'High';
    const notes = [];
    if (st.weight >= 800) notes.push('heavy weight reads as loud or forceful');
    if (st.weight <= 300) notes.push('light weight reads as quiet or refined');
    if (st.scale >= 20) notes.push('uneven sizes feel unstable or excited');
    if (st.rot >= 8 && st.rhythm === 'random') notes.push('jagged rotation reads as agitation');
    if (st.base >= 10 && st.rhythm === 'wave') notes.push('a wave baseline reads as bounce or play');
    if (st.track >= 200) notes.push('very open tracking slows the word down and feels formal or airy');
    if (st.track <= -30) notes.push('tight tracking makes letters crowd and push against each other');
    if (st.width <= 85) notes.push('condensed letters feel compressed, fast or urgent');
    if (st.skew <= -6) notes.push('a forward slant suggests motion');
    if (st.skew >= 6) notes.push('a backward slant feels like resistance or recoil');
    F.say(`<b>What carries the voice:</b> ${notes.length ? notes.join('; ') + '.' : 'nothing yet; this is a neutral setting.'} <b>Legibility risk: ${level}.</b> ${level === 'High' ? 'Fine for a one-word poster someone can stop and look at; a problem for signage, body text or a low-vision reader.' : ''} <span class="muted">These are learned associations (connotations), not universal laws. Test them on your audience.</span>`,
      `The word ${st.word} set with expressive type properties.`);
  }
  draw();
};

/* 2 · Crop-to-read test */
DEMOS.cropread = root => {
  const F = frame(root, 'How much can you remove?', { w: 560, hgt: 220, wide: true, hint: 'Pick a phrase you haven’t seen yet, then hide part of it and try to read it before you press Reveal.' });
  const phrases = ['the neighbors you pass', 'bring what is broken', 'open every saturday'];
  const st = { p: 0, hide: 40, from: 'bottom', caps: false, reveal: false };
  seg(F.controls, 'Phrase', phrases.map((_, i) => [i, 'Phrase ' + (i + 1)]), 0, v => { st.p = v; revealBtn.setAttribute('aria-pressed', false); st.reveal = false; draw(); });
  seg(F.controls, 'Hide', [['bottom', 'Bottom part'], ['top', 'Top part']], 'bottom', v => { st.from = v; draw(); });
  range(F.controls, { label: 'Amount hidden', min: 0, max: 70, step: 5, value: 40, fmt: v => v + '%', oninput: v => { st.hide = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'All caps', false, v => { st.caps = v; draw(); });
  const revealBtn = toggle(row, 'Reveal the hidden part', false, v => { st.reveal = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, fam = SERIF4, base = 130;
    const txt = st.caps ? phrases[st.p].toUpperCase() : phrases[st.p];
    _mctx.font = `60px ${fam}`; const size = Math.min(60, 60 * 510 / _mctx.measureText(txt).width), m = metrics(fam, size);
    const top = base - (st.caps ? m.cap : m.asc), bot = base + (st.caps ? 2 : m.desc), H = bot - top, cut = H * st.hide / 100;
    const vis = st.from === 'bottom' ? [top, H - cut] : [top + cut, H - cut];
    const id = 'cr' + Math.random().toString(36).slice(2, 7);
    const cp = S('clipPath', { id }, S('defs', null, s)); S('rect', { x: 0, y: vis[0], width: 560, height: Math.max(0, vis[1]) }, cp);
    const mk = (attrs) => { const t = S('text', Object.assign({ x: 280, y: base, 'text-anchor': 'middle', 'font-size': size, 'font-family': fam }, attrs), s); t.textContent = txt; return t; };
    if (st.reveal) mk({ fill: '#999', opacity: .35 });
    mk({ fill: '#111', 'clip-path': `url(#${id})` });
    const hy = st.from === 'bottom' ? top + H - cut : top;
    if (cut > 0) S('rect', { x: 10, y: hy, width: 540, height: cut, fill: 'none', stroke: '#8A5A00', 'stroke-dasharray': '3 3' }, s);
    const why = st.caps
      ? 'In all caps every letter is the same height, so there are no ascenders or descenders to help, and both halves carry similar information. That is one reason long passages in caps read more slowly.'
      : (st.from === 'bottom'
        ? 'With the <b>bottom</b> hidden, lowercase usually stays readable for longer: the tops of letters (ascenders, the shapes of a, e, s, the dots) carry most of the distinguishing features.'
        : 'With the <b>top</b> hidden, lowercase usually becomes hard to read sooner: the bottoms of many letters look alike (n, h, m, u, r all end in similar stems).');
    F.say(`${why} <span class="muted">This is a tendency readers show, not a rule, and it depends on the typeface. Expressive work that crops or overlaps type can use it: cut from the bottom and the word can survive.</span>`,
      `A phrase with ${st.hide}% of its ${st.from} hidden.`);
  }
  draw();
};

/* 3 · Envelope warp preview */
DEMOS.warp = root => {
  const F = frame(root, 'Envelope warp preview', { w: 560, hgt: 300, wide: true, hint: 'Settings mirror Object > Envelope Distort > Make with Warp. Bend and distortion are percentages, as in Illustrator.' });
  const st = { word: 'SPEAK UP', style: 'arc', bend: 30, hd: 0, mesh: true, fam: 'sans' };
  const inp = h('input', { type: 'text', value: st.word, maxlength: 16, 'aria-label': 'Word' });
  inp.oninput = () => { st.word = inp.value || 'SPEAK UP'; draw(); };
  F.controls.append(h('label', null, 'Text (caps work best)'), inp);
  seg(F.controls, 'Style', [['arc', 'Arc'], ['upper', 'Arc Upper'], ['bulge', 'Bulge'], ['flag', 'Flag'], ['rise', 'Rise']], 'arc', v => { st.style = v; draw(); });
  range(F.controls, { label: 'Bend', min: -100, max: 100, step: 5, value: 30, fmt: v => v + '%', oninput: v => { st.bend = v; draw(); } });
  range(F.controls, { label: 'Horizontal distortion', min: -100, max: 100, step: 5, value: 0, fmt: v => v + '%', oninput: v => { st.hd = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Show envelope', true, v => { st.mesh = v; draw(); });
  toggle(row, 'Serif', false, v => { st.fam = v ? 'serif' : 'sans'; draw(); });
  const tips = {
    arc: 'Arc bends the whole word along a curve, like a badge or a banner. Small bends (10–25%) look deliberate; large ones squeeze the letters at the ends.',
    upper: 'Arc Upper keeps the baseline straight and lifts the top in the middle, so central letters grow. It gives emphasis to the middle of the word.',
    bulge: 'Bulge swells the middle both up and down, like an inflated balloon. A negative bend pinches the middle instead.',
    flag: 'Flag waves the word. It suggests wind, motion or celebration, and it quickly hurts reading at high bends.',
    rise: 'Rise shears the word upward without rotating the letters, so verticals stay vertical. It suggests ascent or growth.'
  };
  function map(u, v, W, Hh, cx, cy) {
    const b = st.bend / 100, K = 90, sc = 1 + st.hd / 100 * .6 * u;
    let x = cx + u * W / 2, y = cy + v * Hh / 2 * sc;
    if (st.style === 'arc') y -= b * K * (1 - u * u);
    if (st.style === 'upper') y -= b * K * (1 - u * u) * (1 - v) / 2;
    if (st.style === 'bulge') y += v * b * K * .6 * (1 - u * u);
    if (st.style === 'flag') y += b * K * .45 * Math.sin(Math.PI * u);
    if (st.style === 'rise') y -= b * K * .6 * u;
    return [x, y];
  }
  function draw() {
    F.clear(); const s = F.svg, fam = st.fam === 'serif' ? SERIF4 : SANS4, size = 84, m = metrics(fam, size), chars = [...st.word];
    _mctx.font = `800 ${size}px ${fam}`;
    let x = 0; const L = chars.map(ch => { const w = _mctx.measureText(ch).width; const l = { ch, c: x + w / 2 }; x += w; return l; });
    const W = Math.min(x, 440), fit = W / Math.max(1, x), cap = m.cap * fit, cx = 280, cy = 160;
    const M = (u, v) => map(u, v, W, cap, cx, cy);
    if (st.mesh) {
      const g = S('g', { fill: 'none', stroke: '#2F7DE1', 'stroke-width': 1.5 }, s);
      for (let j = 0; j <= 4; j++) { let d = ''; for (let i = 0; i <= 40; i++) { const [px, py] = M(-1.1 + i / 40 * 2.2, -1.4 + j / 4 * 2.8); d += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); } S('path', { d, 'stroke-dasharray': j % 4 ? '3 3' : '' }, g); }
      for (let i = 0; i <= 8; i++) { const u = -1.1 + i / 8 * 2.2; let d = ''; for (let j = 0; j <= 10; j++) { const [px, py] = M(u, -1.4 + j / 10 * 2.8); d += (j ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1); } S('path', { d, 'stroke-dasharray': '3 3' }, g); }
    }
    L.forEach(l => {
      const u = (l.c * fit - W / 2) / (W / 2), e = .01;
      const P = M(u, 1), T = M(u, -1), A = M(u - e, 1), B = M(u + e, 1);
      let tx = B[0] - A[0], ty = B[1] - A[1]; const tl = Math.hypot(tx, ty); tx /= tl; ty /= tl;
      const a = tx * fit, b = ty * fit, c = -(T[0] - P[0]) / m.cap, d = -(T[1] - P[1]) / m.cap;
      const t = S('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-size': size, 'font-weight': 800, 'font-family': fam, fill: '#111', transform: `matrix(${a.toFixed(4)} ${b.toFixed(4)} ${c.toFixed(4)} ${d.toFixed(4)} ${P[0].toFixed(1)} ${P[1].toFixed(1)})` }, s);
      t.textContent = l.ch;
    });
    const sev = Math.abs(st.bend) + Math.abs(st.hd) * .5;
    F.say(`${tips[st.style]} ${sev > 60 ? '<b>Strong distortion:</b> check that counters stay open and the word still reads at its final size.' : ''} <span class="muted">This preview moves, scales and shears whole letters. Illustrator bends the outlines themselves, so strokes also thicken and thin unevenly; that is why designers often redraw a warped word by hand.</span>`,
      `The text ${st.word} distorted with a ${st.style} warp at ${st.bend}% bend.`);
  }
  draw();
};

/* 4 · Touch Type simulator */
DEMOS.touchtype = root => {
  const F = frame(root, 'Touch Type: one letter at a time', { w: 560, hgt: 260, wide: true, hint: 'Click a letter (or focus the artboard and press , and . to step between letters). Arrows move it (Shift ×5), + and − scale it, R and Shift+R rotate it. Esc resets the letter.' });
  const word = 'TOGETHER', fam = SANS4, size = 80, n = word.length;
  const T = Array.from({ length: n }, () => ({ dx: 0, dy: 0, s: 100, r: 0 }));
  let cur = 0;
  const letSeg = seg(F.controls, 'Letter', [...word].map((c, i) => [i, c + (word.indexOf(c) !== i ? '²' : '')]), 0, v => select(v));
  const R = {
    s: range(F.controls, { label: 'Scale', min: 40, max: 250, step: 5, value: 100, fmt: v => v + '%', oninput: v => { T[cur].s = v; draw(); } }),
    r: range(F.controls, { label: 'Rotation', min: -90, max: 90, step: 1, value: 0, fmt: v => v + '°', oninput: v => { T[cur].r = v; draw(); } }),
    dy: range(F.controls, { label: 'Baseline shift', min: -80, max: 80, step: 1, value: 0, fmt: v => -v + ' pt', oninput: v => { T[cur].dy = v; draw(); } }),
    dx: range(F.controls, { label: 'Horizontal move', min: -80, max: 80, step: 1, value: 0, fmt: v => v + ' pt', oninput: v => { T[cur].dx = v; draw(); } })
  };
  const row = h('div', { class: 'row' }); F.controls.append(row);
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { T.forEach(t => Object.assign(t, { dx: 0, dy: 0, s: 100, r: 0 })); sync(); draw(); } }, 'Reset all'));
  function sync() { Object.keys(R).forEach(k => R[k].set(T[cur][k])); }
  function select(i) { cur = (i + n) % n; if (letSeg.select) letSeg.select(cur); sync(); draw(); }
  F.svg.addEventListener('keydown', e => {
    const t = T[cur], k = e.shiftKey ? 5 : 1; let used = true;
    if (e.key === ',' || e.key === '<') select(cur - 1);
    else if (e.key === '.' || e.key === '>') select(cur + 1);
    else if (e.key === 'ArrowLeft') t.dx = clamp(t.dx - 2 * k, -80, 80);
    else if (e.key === 'ArrowRight') t.dx = clamp(t.dx + 2 * k, -80, 80);
    else if (e.key === 'ArrowUp') t.dy = clamp(t.dy - 2 * k, -80, 80);
    else if (e.key === 'ArrowDown') t.dy = clamp(t.dy + 2 * k, -80, 80);
    else if (e.key === '+' || e.key === '=') t.s = clamp(t.s + 5 * k, 40, 250);
    else if (e.key === '-' || e.key === '_') t.s = clamp(t.s - 5 * k, 40, 250);
    else if (e.key === 'r' || e.key === 'R') t.r = clamp(t.r + (e.shiftKey ? -5 : 5), -90, 90);
    else if (e.key === 'Escape') Object.assign(t, { dx: 0, dy: 0, s: 100, r: 0 });
    else used = false;
    if (used) { e.preventDefault(); sync(); draw(); }
  });
  function draw() {
    F.clear(); const s = F.svg;
    _mctx.font = `700 ${size}px ${fam}`;
    let x = 0; const base = [...word].map(ch => { const w = _mctx.measureText(ch).width; const o = { ch, x, w }; x += w; return o; });
    const ox = 280 - x / 2, by = 160, capH = metrics(fam, size).cap;
    S('line', { x1: 20, x2: 540, y1: by, y2: by, stroke: '#2F7DE1', 'stroke-dasharray': '4 4' }, s);
    const boxes = [];
    base.forEach((l, i) => {
      const t = T[i], sc = t.s / 100, cx = ox + l.x + l.w / 2 + t.dx, cy = by + t.dy;
      const tr = `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${-t.r}) scale(${sc})`;
      const el = S('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-size': size, 'font-weight': 700, 'font-family': fam, fill: '#111', transform: tr, style: 'cursor:pointer' }, s);
      el.textContent = l.ch; el.addEventListener('click', () => { select(i); F.svg.focus(); });
      boxes.push({ x1: cx - l.w * sc / 2, x2: cx + l.w * sc / 2, y1: cy - capH * sc, y2: cy });
      if (i === cur) S('rect', { x: -l.w / 2 - 4, y: -capH - 6, width: l.w + 8, height: capH + 12, fill: 'none', stroke: '#2F7DE1', 'stroke-width': 1.5 / sc, transform: tr }, s);
    });
    const ov = [];
    for (let i = 0; i < n - 1; i++) { const a = boxes[i], b = boxes[i + 1]; if (a.x2 - b.x1 > 6 && a.y1 < b.y2 && b.y1 < a.y2) ov.push(word[i] + word[i + 1]); }
    const t = T[cur];
    F.say(`<b>Letter ${cur + 1} (“${word[cur]}”):</b> scale ${t.s}%, rotation ${t.r}°, baseline shift ${-t.dy} pt. In Illustrator the word stays live, editable type: you could still fix a typo or change the font. ${ov.length ? `<b>Overlapping pairs: ${ov.join(', ')}.</b> Overlap can lock letters into one unit; check that counters stay open and the order still reads.` : ''} <span class="muted">Ask of every change: what does moving this letter <i>say</i>?</span>`,
      `The word ${word} with individually transformed letters; letter ${cur + 1} selected.`);
  }
  draw();
};
