/* "Check your work" flip cards for Illustrator labs.
   LAB_PREVIEWS['<lessonId>:<labId>'] = [stage, ...]
   stage = { label, note, w?, h?, draw(svg) }  (artboard coordinates, default 1080 × 1080) */

const PV_INK = '#141414', PV_ACC = '#D9622B', PV_GUIDE = '#E0358F', PV_LINE = '#B9B4AA';

function pvBoard(svg, x = 0, y = 0, w = 1080, hh = 1080, label) {
  S('rect', { x, y, width: w, height: hh, fill: '#FFFFFF', stroke: PV_LINE, 'stroke-width': 4 }, svg);
  if (label) { const t = S('text', { x: x + 14, y: y - 18, 'font-size': 34, fill: '#77777D', 'font-family': 'Segoe UI, system-ui, sans-serif' }, svg); t.textContent = label; }
}
function pvRect(svg, x, y, w, hh, fill = PV_INK, extra = {}) { return S('rect', Object.assign({ x, y, width: w, height: hh, fill }, extra), svg); }
function pvCirc(svg, cx, cy, r, fill = PV_INK, extra = {}) { return S('circle', Object.assign({ cx, cy, r, fill }, extra), svg); }
let PV_N = 0; const pvId = p => `${p}${++PV_N}`;
const PV_FONT = 'Segoe UI, system-ui, sans-serif';
function pvText(svg, x, y, str, size = 40, extra = {}) { const t = S('text', Object.assign({ x, y, 'font-size': size, fill: PV_INK, 'font-family': PV_FONT }, extra), svg); t.textContent = str; return t; }
function pvLine(svg, x1, y1, x2, y2, stroke = PV_INK, w = 4, extra = {}) { return S('line', Object.assign({ x1, y1, x2, y2, stroke, 'stroke-width': w }, extra), svg); }
function pvPath(svg, d, fill = PV_INK, extra = {}) { return S('path', Object.assign({ d, fill }, extra), svg); }
function pvG(svg, transform) { return S('g', transform ? { transform } : {}, svg); }
/* mask: keep `keep(g)` shapes, cut `cut(g)` shapes (drawn white/black inside a mask) */
function pvMask(svg, cut) {
  const id = pvId('pvm'), defs = S('defs', {}, svg), m = S('mask', { id, maskUnits: 'userSpaceOnUse', x: -5000, y: -5000, width: 10000, height: 10000 }, defs);
  S('rect', { x: -5000, y: -5000, width: 10000, height: 10000, fill: '#fff' }, m);
  const g = S('g', { fill: '#000' }, m); cut(g); return `url(#${id})`;
}
function pvClip(svg, x, y, w, hh) { const id = pvId('pvc'), defs = S('defs', {}, svg), c = S('clipPath', { id }, defs); S('rect', { x, y, width: w, height: hh }, c); return `url(#${id})`; }
/* greeked text: rows of word bars. mode: 'rag' | 'just' | 'hyph' */
function pvGreek(svg, x, y, width, lines, { lead = 30, bar = 12, seed = 7, mode = 'rag', fill = '#55534F', gap = 10, minW = 20, maxW = 90, loose } = {}) {
  let r = seed; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let l = 0; l < lines; l++) {
    const words = []; let w = 0;
    for (;;) { const ww = minW + rnd() * (maxW - minW); if (w + ww > width) { if (mode === 'hyph' && width - w > 30) words.push(width - w - 4); break; } words.push(ww); w += ww + gap; }
    const last = l === lines - 1, sum = words.reduce((a, b) => a + b, 0);
    const g = mode === 'rag' || last ? gap : (width - sum) / Math.max(1, words.length - 1);
    if (loose && g > gap * 2.2 && !last) pvRect(svg, x - 6, y + l * lead - 4, width + 12, bar + 8, '#FBE38E');
    let cx = x; words.forEach(ww => { pvRect(svg, cx, y + l * lead, ww, bar, fill, { rx: 2 }); cx += ww + g; });
  }
}
function pvBlur(svg, sd = 14) { const id = pvId('pvb'), defs = S('defs', {}, svg), f = S('filter', { id, x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs); S('feGaussianBlur', { stdDeviation: sd }, f); return `url(#${id})`; }
/* smooth path through points (Catmull-Rom → cubic Bézier) */
function pvSmooth(pts, close = false) {
  const P = close ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${P[1][0]} ${P[1][1]}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + (close ? 'Z' : '');
}
/* a row of small artboards, each drawn by fns[i](g) in 1080 space; returns nothing */
function pvRow(svg, fns, labels, gap = 120) {
  fns.forEach((fn, i) => { const x = i * (1080 + gap); pvBoard(svg, x, 80, 1080, 1080, labels && labels[i]); fn(pvG(svg, `translate(${x} 80)`)); });
}
const pvRowBox = (n, gap = 120) => ({ raw: true, w: n * 1080 + (n - 1) * gap, h: 1200 });
function pvGuides(svg, cx = 540, cy = 540, x0 = 0, y0 = 0, w = 1080, hh = 1080) {
  const a = { stroke: PV_GUIDE, 'stroke-width': 3, 'stroke-dasharray': '14 10' };
  S('line', Object.assign({ x1: cx, y1: y0, x2: cx, y2: y0 + hh }, a), svg);
  S('line', Object.assign({ x1: x0, y1: cy, x2: x0 + w, y2: cy }, a), svg);
}

/* ---------- Lesson 1.1 ---------- */
const PV_A_SQ = (svg, dx, dy, n) => [[0, 0], [330, 0], [0, 330], [330, 330]].slice(0, n).forEach(([x, y]) => pvRect(svg, dx + x, dy + y, 250, 250));
const PV_C_BARS = (svg, n, step, fill = PV_INK) => { for (let i = 0; i < n; i++) pvRect(svg, 495, 300, 90, 240, fill, { transform: `rotate(${i * step} 540 540)` }); };
const PV_D_HOLE = 'M240 240H840V840H240Z M540 300a120 120 0 1 0 0.01 0Z';

const LAB_PREVIEWS = {
  '1-1:A': [
    { label: 'After step 2', note: 'Two 250 px squares side by side near the top left. The gap between them is up to you.', draw: s => { pvBoard(s); PV_A_SQ(s, 80, 80, 2); } },
    { label: 'After step 4', note: 'Four squares in a 2 × 2 block, still sitting in the upper left.', draw: s => { pvBoard(s); PV_A_SQ(s, 80, 80, 4); } },
    { label: 'After step 5', note: 'The grouped block is centered on the artboard. The pink lines are the artboard’s center, the way Smart Guides show it.', draw: s => { pvBoard(s); PV_A_SQ(s, 250, 250, 4); pvGuides(s); } },
    { label: 'Finished', note: 'A circle centered on top of the block. It is shown in orange so you can see it; yours may be black like the squares. Scale it up and notice the point where the circle, not the squares, becomes the subject.', draw: s => { pvBoard(s); PV_A_SQ(s, 250, 250, 4); pvCirc(s, 540, 540, 190, PV_ACC); } }
  ],
  '1-1:B': [
    { label: 'After step 3', note: 'One large square at the top left. Four small squares stacked in a column with equal space between them.', draw: s => { pvBoard(s); pvRect(s, 80, 80, 500, 500); [0, 1, 2, 3].forEach(i => pvRect(s, 700, 80 + i * 140, 100, 100)); } },
    { label: 'Finished', note: 'The small group sits on the opposite diagonal. Four small, spread-out shapes balance one large, compact one. Yours will differ: balance is judged by eye.', draw: s => { pvBoard(s); pvRect(s, 80, 80, 500, 500); [0, 1, 2, 3].forEach(i => pvRect(s, 860, 480 + i * 140, 100, 100)); } },
    { label: 'Balanced vs unbalanced', raw: true, w: 2340, note: 'Left: balanced. Right: deliberately unbalanced, with all the weight crowded into the top left and the rest of the artboard empty.', draw: s => { pvBoard(s, 60, 80, 1080, 1080, 'Balanced'); pvRect(s, 140, 160, 500, 500); [0, 1, 2, 3].forEach(i => pvRect(s, 920, 560 + i * 140, 100, 100)); pvBoard(s, 1200, 80, 1080, 1080, 'Unbalanced'); pvRect(s, 1280, 160, 500, 500); [0, 1, 2, 3].forEach(i => pvRect(s, 1820, 160 + i * 125, 100, 100)); } }
  ],
  '1-1:C': [
    { label: 'After step 1', note: 'A tall rectangle standing just above the center point. Its bottom edge touches the center.', draw: s => { pvBoard(s); pvGuides(s); PV_C_BARS(s, 1, 30); } },
    { label: 'After step 3', note: 'One rotated copy at 30°, pivoting around the artboard center (not the rectangle’s own center).', draw: s => { pvBoard(s); pvGuides(s); PV_C_BARS(s, 1, 30); PV_C_BARS(s, 2, 30, PV_ACC); pvRect(s, 495, 300, 90, 240); } },
    { label: 'Finished (30°)', note: 'Twelve rectangles in a full circle: 360 ÷ 30 = 12. If your copies drift off-center, the pivot was not on the artboard center.', draw: s => { pvBoard(s); PV_C_BARS(s, 12, 30); } },
    { label: 'Variation (15°)', note: 'At 15° you get 24 rectangles. The form gets denser and reads more like a single sunburst than a ring of separate parts.', draw: s => { pvBoard(s); PV_C_BARS(s, 24, 15); } }
  ],
  '1-1:D': [
    { label: 'After step 2', note: 'A black square with a circle overlapping its upper part, centered horizontally. The circle is shown in gray so you can see it.', draw: s => { pvBoard(s); pvRect(s, 240, 240, 600, 600); pvCirc(s, 540, 420, 120, '#9A968F'); } },
    { label: 'After Minus Front', note: 'The circle is gone and has left a hole. On a white artboard the hole looks white, but it is empty.', draw: s => { pvBoard(s); S('path', { d: PV_D_HOLE, fill: PV_INK, 'fill-rule': 'evenodd' }, s); } },
    { label: 'Outline view (Ctrl+Y)', note: 'In Outline mode you should see two paths: the square and the circle inside it. That is a compound path with a real hole.', draw: s => { pvBoard(s); S('path', { d: PV_D_HOLE, fill: 'none', stroke: PV_INK, 'stroke-width': 3 }, s); } },
    { label: 'Finished', note: 'A colored rectangle behind shows through the hole. If yours shows white here, you placed a white circle on top instead of cutting a hole.', draw: s => { pvBoard(s); pvRect(s, 140, 140, 800, 800, PV_ACC); S('path', { d: PV_D_HOLE, fill: PV_INK, 'fill-rule': 'evenodd' }, s); } }
  ]
};

/* ---------- Flip card ---------- */
function labPreview(lid, lab) {
  const stages = LAB_PREVIEWS[`${lid}:${lab.id}`];
  if (!stages) return null;
  const card = h('div', { class: 'flip' });
  const inner = h('div', { class: 'flip-inner' });
  const svg = S('svg', { class: 'flip-art', role: 'img' });
  const note = h('p', { class: 'flip-note' });
  const tabs = h('div', { class: 'flip-tabs', role: 'group', 'aria-label': 'Stages' });
  const show = i => {
    const st = stages[i], w = st.w || 1080, hh = st.h || (st.raw ? 1240 : 1080);
    while (svg.firstChild) svg.firstChild.remove();
    svg.setAttribute('viewBox', st.raw ? `0 0 ${w} ${hh}` : `-20 -20 ${w + 40} ${hh + 40}`);
    svg.setAttribute('aria-label', `${lab.title}, ${st.label}: ${st.note}`);
    st.draw(svg);
    note.textContent = st.note;
    [...tabs.children].forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
  };
  stages.forEach((st, i) => tabs.append(h('button', { class: 'btn small', type: 'button', onclick: () => show(i) }, st.label)));
  const front = h('div', { class: 'flip-face flip-front' },
    h('div', { class: 'flip-blank', 'aria-hidden': 'true' }, '?'),
    h('div', null, h('p', { class: 'flip-title' }, 'Check your work'),
      h('p', null, `Do the steps ${lid === 'ex' ? '' : `in ${lab.app || 'Illustrator'} `}first. Then flip the card to see what your artboard should look like at each stage.`),
      h('button', { class: 'btn primary', type: 'button', onclick: () => flip(true) }, 'Flip to check ↻')));
  const back = h('div', { class: 'flip-face flip-back' },
    h('div', { class: 'row', style: 'justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
      h('p', { class: 'flip-title', style: 'margin:0' }, 'What it should look like'),
      h('button', { class: 'btn small', type: 'button', onclick: () => flip(false) }, '↺ Flip back')),
    tabs, svg, note);
  const flip = on => {
    card.classList.toggle('on', on);
    front.inert = on; back.inert = !on;
    front.setAttribute('aria-hidden', String(on)); back.setAttribute('aria-hidden', String(!on));
    (on ? back : front).querySelector('button').focus({ preventScroll: true });
  };
  back.inert = true; back.setAttribute('aria-hidden', 'true');
  inner.append(front, back); card.append(inner);
  show(stages.length - 1);
  return card;
}
