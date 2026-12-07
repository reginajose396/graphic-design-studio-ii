/* Module 3 demos: live type metrics, stress & contrast classifier, kerning bench, paragraph lab */
'use strict';

const FONT_CHOICES = [
  ['Georgia, serif', 'Georgia (serif, screen-era transitional)'],
  ['"Times New Roman", serif', 'Times New Roman (serif)'],
  ['"Palatino Linotype", Palatino, serif', 'Palatino Linotype (humanist serif)'],
  ['"Segoe UI", sans-serif', 'Segoe UI (humanist sans)'],
  ['Arial, sans-serif', 'Arial (neo-grotesque style)'],
  ['Verdana, sans-serif', 'Verdana (humanist sans, large x-height)'],
  ['Consolas, monospace', 'Consolas (monospace)']
];
const _mctx = document.createElement('canvas').getContext('2d');
function metrics(fam, size = 100) {
  _mctx.font = `${size}px ${fam}`;
  const g = ch => _mctx.measureText(ch);
  return { x: g('x').actualBoundingBoxAscent, cap: g('H').actualBoundingBoxAscent, asc: g('d').actualBoundingBoxAscent, desc: g('p').actualBoundingBoxDescent, overshoot: g('o').actualBoundingBoxAscent - g('x').actualBoundingBoxAscent };
}

/* Anatomy with live metric lines */
DEMOS.anatomy = root => {
  const F = frame(root, 'Type anatomy: live metrics', { w: 520, hgt: 260, wide: true, hint: 'Lines are measured from the actual font on your computer, so they change when you switch typefaces.' });
  const st = { fam: FONT_CHOICES[0][0], word: 'Hxdpgo', labels: true };
  const sel = h('select', { 'aria-label': 'Typeface', style: 'width:100%' }, FONT_CHOICES.map(([v, l]) => h('option', { value: v }, l)));
  sel.onchange = () => { st.fam = sel.value; draw(); };
  const inp = h('input', { type: 'text', value: st.word, 'aria-label': 'Sample text', maxlength: 12 });
  inp.oninput = () => { st.word = inp.value || 'Hxdpgo'; draw(); };
  F.controls.append(h('label', null, 'Typeface'), sel, h('label', { style: 'display:block;margin-top:8px' }, 'Sample (try “Hamburg”)'), inp);
  toggle(F.controls, 'Labels', true, v => { st.labels = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, size = 120, base = 180, m = metrics(st.fam, size);
    const t = S('text', { x: 30, y: base, 'font-size': size, 'font-family': st.fam, fill: '#111' }, s); t.textContent = st.word;
    const lines = [['ascender', base - m.asc, '#E1302F'], ['cap height', base - m.cap, '#2F7DE1'], ['x-height', base - m.x, '#1E8A4C'], ['baseline', base, '#111'], ['descender', base + m.desc, '#8A5A00']];
    lines.forEach(([n, y, c]) => {
      S('line', { x1: 10, x2: 510, y1: y, y2: y, stroke: c, 'stroke-width': 1, 'stroke-dasharray': n === 'baseline' ? '' : '5 3' }, s);
      if (st.labels) { const l = S('text', { x: 508, y: y - 3, 'text-anchor': 'end', 'font-size': 11, fill: c, 'font-family': 'Segoe UI,Arial' }, s); l.textContent = n; }
    });
    const ratio = m.x / m.cap;
    F.say(`<b>x-height ÷ cap height = ${ratio.toFixed(2)}.</b> ${ratio > .7 ? 'A large x-height: reads bigger at the same point size and holds up on screens and at small sizes (Verdana and Georgia were designed for this).' : ratio < .62 ? 'A small x-height: more elegant and bookish, but smaller-looking at the same point size.' : 'A moderate x-height.'} Round letters like “o” overshoot the x-height by about ${Math.max(0, m.overshoot).toFixed(1)} px here, an optical correction so they look the same size as flat letters.`,
      `Sample “${st.word}” with ascender, cap height, x-height, baseline and descender lines.`);
  }
  draw();
};

/* Stress & contrast: build an “o”, see where it sits in classification */
DEMOS.stress = root => {
  const F = frame(root, 'Stress and contrast: build an “o”');
  const st = { angle: 20, c: .45, w: 20 };
  range(F.controls, { label: 'Stress angle (tilt of the thin-to-thin axis)', min: 0, max: 40, value: 20, fmt: v => v + '°', oninput: v => { st.angle = v; draw(); } });
  range(F.controls, { label: 'Contrast (thick vs thin)', min: 0, max: 100, value: 45, fmt: v => v + '%', oninput: v => { st.c = v / 100; draw(); } });
  range(F.controls, { label: 'Weight', min: 8, max: 40, value: 20, fmt: v => v, oninput: v => { st.w = v; draw(); } });
  const pr = h('div', { class: 'seg', role: 'group', 'aria-label': 'Presets' });
  [['Humanist / Garalde', 25, 40, 20], ['Transitional', 4, 45, 20], ['Didone', 0, 88, 22], ['Geometric sans', 0, 0, 16], ['Humanist sans', 12, 18, 18]].forEach(([n, a, c, w]) => pr.append(h('button', { type: 'button', onclick: () => { Object.assign(st, { angle: a, c: c / 100, w }); F.controls.querySelectorAll('input[type=range]').forEach((r, i) => r.set([a, c, w][i])); draw(); } }, n)));
  F.controls.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Presets'), pr);
  const ell = (rx, ry, rot) => { const a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); const p = t => [200 + rx * Math.cos(t) * c - ry * Math.sin(t) * s, 200 + rx * Math.cos(t) * s + ry * Math.sin(t) * c]; let d = ''; for (let i = 0; i <= 64; i++) { const [x, y] = p(i / 64 * Math.PI * 2); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d + 'Z'; };
  function draw() {
    F.clear(); const s = F.svg;
    const thin = Math.max(2, st.w * (1 - st.c * .88)), thick = st.w * (1 + st.c * .9);
    S('path', { d: ell(110, 135, 0) + ell(110 - thick * 1.6, 135 - thin * 1.6, -st.angle), fill: '#111', 'fill-rule': 'evenodd' }, s);
    const g = S('g', { stroke: '#2F7DE1', 'stroke-dasharray': '4 4' }, s);
    const a = -st.angle * Math.PI / 180; S('line', { x1: 200 - 170 * Math.sin(-a), y1: 200 - 170 * Math.cos(a), x2: 200 + 170 * Math.sin(-a), y2: 200 + 170 * Math.cos(a) }, g);
    let cls;
    if (st.c < .15) cls = '<b>Low contrast (monoline).</b> Sans serif or slab territory. A near-perfect circle suggests a <i>geometric</i> sans (Futura-like); slight modulation and a tilt suggest a <i>humanist</i> sans (Gill Sans, Frutiger-like).';
    else if (st.angle > 10 && st.c <= .65) cls = '<b>Diagonal stress, moderate contrast.</b> <i>Humanist / Garalde (old style)</i>: the trace of a broad-nib pen held at an angle (Jenson, Garamond, Bembo-like).';
    else if (st.angle <= 10 && st.c <= .6) cls = '<b>Near-vertical stress, medium contrast.</b> <i>Transitional</i> (Baskerville-like), between the pen and the engraved line. 18th century.';
    else if (st.angle <= 10) cls = '<b>Vertical stress, high contrast.</b> <i>Didone / Modern</i> (Bodoni, Didot-like). Dramatic at display sizes, fragile at small sizes and on screens.';
    else cls = '<b>High contrast with strong diagonal.</b> Calligraphic or display territory; uncommon for text faces.';
    F.say(cls + ' <span class="muted">The dashed line is the stress axis through the thinnest parts. Classification describes construction, and it is a simplification.</span>', 'A constructed letter o showing stress and contrast.');
  }
  draw();
};

/* Kerning bench */
DEMOS.kerning = root => {
  const F = frame(root, 'Kerning bench: TAVERN', { w: 560, hgt: 220, wide: true, hint: 'Click a pair, then use the slider or click the artboard and press ← / → (Shift for ×5). Units are thousandths of an em, as in Illustrator.' });
  const word = 'TAVERN', fam = '"Segoe UI", Arial, sans-serif', size = 120;
  const kern = new Array(word.length - 1).fill(0);
  const suggested = [-70, -90, -40, 0, 10];
  let cur = 0, flip = false, ghost = false;
  const pairSeg = seg(F.controls, 'Pair', kern.map((_, i) => [i, word[i] + word[i + 1]]), 0, v => { cur = v; slider.set(kern[cur]); draw(); });
  const slider = range(F.controls, { label: 'Kerning for selected pair', min: -200, max: 120, step: 5, value: 0, oninput: v => { kern[cur] = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Upside down', false, v => { flip = v; draw(); });
  toggle(row, 'Compare with one solution', false, v => { ghost = v; draw(); });
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { kern.fill(0); slider.set(0); draw(); } }, 'Reset to 0'));
  F.svg.addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); kern[cur] = clamp(kern[cur] + (e.key === 'ArrowLeft' ? -1 : 1) * (e.shiftKey ? 50 : 10), -200, 120); slider.set(kern[cur]); draw(); });
  function place(values) {
    _mctx.font = `700 ${size}px ${fam}`;
    const xs = []; let x = 0;
    for (let i = 0; i < word.length; i++) { xs.push(x); x += _mctx.measureText(word[i]).width + (i < values.length ? values[i] / 1000 * size : 0); }
    return { xs, total: x };
  }
  function draw() {
    F.clear(); const s = F.svg;
    const g = S('g', flip ? { transform: 'rotate(180 280 110)' } : null, s);
    const drawWord = (values, fill, op) => { const { xs, total } = place(values); const ox = 280 - total / 2; word.split('').forEach((ch, i) => { const t = S('text', { x: ox + xs[i], y: 152, 'font-size': size, 'font-weight': 700, 'font-family': fam, fill, opacity: op }, g); t.textContent = ch; }); return { xs, ox }; };
    if (ghost) drawWord(suggested, '#E1302F', .35);
    const { xs, ox } = drawWord(kern, '#111', 1);
    if (!flip) { const x = ox + xs[cur + 1] - 2; S('rect', { x: x - 3, y: 188, width: 6, height: 6, fill: '#2F7DE1' }, s); }
    const filled = kern.map((k, i) => `${word[i]}${word[i + 1]} ${k > 0 ? '+' : ''}${k}`).join(' · ');
    F.say(`${filled}<br>${flip ? 'Upside down, you stop reading and start seeing the shapes of the spaces: look for any gap that seems larger than the others. ' : ''}Aim for equal <i>areas</i> of white between letters, not equal distances. Diagonal pairs (TA, AV) usually need the most negative kerning; straight-sided pairs (RN) may need none or a little positive.` + (ghost ? ' <span class="muted">Red ghost = one reasonable solution, not the answer.</span>' : ''),
      'The word TAVERN with adjustable kerning between letter pairs.');
  }
  draw();
};

/* Paragraph lab: size, leading, tracking, measure, alignment */
DEMOS.paragraph = root => {
  root.classList.add('demo');
  const text = 'Every second Saturday, the community room fills with broken things: a lamp that flickers, a bicycle with a slipping chain, a coat missing three buttons. Volunteers sit beside the owners and fix them together, explaining each step. Nothing is sold and nobody is rushed. The point is not only to repair objects but to share skills, keep useful things out of landfill, and meet the neighbors you usually pass without a word. Bring what is broken; leave with something that works and a little more confidence.';
  const st = { size: 16, lead: 145, track: 0, measure: 62, align: 'left', hyph: false, caps: false, fam: FONT_CHOICES[0][0] };
  const p = h('p', { lang: 'en', style: 'margin:0;color:#111;background:#fff;padding:18px' }, text);
  const stage = h('div', { class: 'stage', style: 'display:block;overflow:auto' }, h('div', { style: 'background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.15)' }, p));
  const controls = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Paragraph lab'));
  const caption = h('div', { class: 'caption', 'aria-live': 'polite' });
  const sel = h('select', { 'aria-label': 'Typeface', style: 'width:100%' }, FONT_CHOICES.map(([v, l]) => h('option', { value: v }, l)));
  sel.onchange = () => { st.fam = sel.value; draw(); };
  controls.append(sel);
  range(controls, { label: 'Size', min: 10, max: 26, value: 16, fmt: v => v + ' px', oninput: v => { st.size = v; draw(); } });
  range(controls, { label: 'Leading (% of size)', min: 90, max: 220, step: 5, value: 145, fmt: v => v + '%', oninput: v => { st.lead = v; draw(); } });
  range(controls, { label: 'Tracking (thousandths of an em)', min: -60, max: 200, step: 10, value: 0, oninput: v => { st.track = v; draw(); } });
  range(controls, { label: 'Measure (characters per line)', min: 20, max: 110, value: 62, oninput: v => { st.measure = v; draw(); } });
  seg(controls, 'Alignment', [['left', 'Flush left'], ['justify', 'Justified'], ['center', 'Centered'], ['right', 'Flush right']], 'left', v => { st.align = v; draw(); });
  const row = h('div', { class: 'row', style: 'margin-top:8px' }); controls.append(row);
  toggle(row, 'Hyphenation', false, v => { st.hyph = v; draw(); });
  toggle(row, 'All caps', false, v => { st.caps = v; draw(); });
  root.append(stage, h('div', null, controls, caption));
  function draw() {
    Object.assign(p.style, { fontFamily: st.fam, fontSize: st.size + 'px', lineHeight: st.lead / 100, letterSpacing: st.track / 1000 + 'em', maxWidth: st.measure + 'ch', textAlign: st.align, hyphens: st.hyph ? 'auto' : 'manual', textTransform: st.caps ? 'uppercase' : 'none' });
    const n = [];
    if (st.measure < 40) n.push(`<b>Short measure (${st.measure} ch).</b> Frequent line breaks make reading choppy${st.align === 'justify' && !st.hyph ? ', and justified text this narrow opens large gaps' : ''}.`);
    else if (st.measure > 80) n.push(`<b>Long measure (${st.measure} ch).</b> The eye struggles to find the start of the next line. Longer measures need more leading.`);
    else n.push(`Measure ${st.measure} ch: within the commonly recommended 45–75 character range for continuous reading.`);
    if (st.lead < 115) n.push('<b>Tight leading.</b> Ascenders and descenders crowd; texture darkens.');
    else if (st.lead > 175) n.push('<b>Loose leading.</b> Lines start to float apart and read as separate items.');
    if (st.align === 'justify' && !st.hyph) n.push('<b>Justified without hyphenation:</b> watch for uneven word spaces and “rivers” of white running down the block.');
    if (st.align === 'center' || st.align === 'right') n.push('Every line starts at a new position, so long passages get harder to scan.');
    if (st.track > 60 && !st.caps) n.push('<b>Wide tracking on lowercase text</b> breaks words into letters. Save it for caps and small labels.');
    if (st.caps) n.push('<b>All caps</b> removes word shapes (ascenders/descenders) and slows reading of long text. If you use caps, add some tracking.');
    if (st.track < -20 && st.size < 18) n.push('Negative tracking at text sizes makes letters collide.');
    if (st.size < 12) n.push('Very small for continuous reading on screens.');
    caption.innerHTML = n.join(' ') + ' <span class="muted">Squint at the block: you are judging its “typographic color,” the evenness of its gray.</span>';
  }
  draw();
};
