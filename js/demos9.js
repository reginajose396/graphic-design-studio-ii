/* Module 9 demos: pattern tiles & repeat types, symmetry operations, logo-derived motifs, one system across three formats.
   Ember & Oat Bakery (from Module 8) is a fictional client. */
'use strict';

const E9 = { orange: '#D9622B', brown: '#3B2A20', cream: '#F3E6C8', white: '#FFFFFF' };
const _uid9 = p => p + Math.random().toString(36).slice(2, 7);

/* Motifs for the tile demo, drawn centred on 0,0 in a ~100-unit box */
function motif9(g, kind, fill, accent) {
  if (kind === 'geo') {
    S('path', { d: 'M-40 30 L0 -40 L40 30 Z', fill }, g);
    S('circle', { cx: 0, cy: 10, r: 14, fill: accent }, g);
  } else if (kind === 'organic') {
    S('path', { d: 'M0 46 C-4 10 4 -14 -2 -46', stroke: fill, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, g);
    S('path', { d: 'M-1 8 C-30 0 -42 -22 -40 -36 C-20 -34 -4 -18 -1 8 Z', fill }, g);
    S('path', { d: 'M1 -10 C26 -16 40 -36 38 -48 C18 -46 4 -32 1 -10 Z', fill: accent }, g);
    S('circle', { cx: 18, cy: 26, r: 7, fill: accent }, g);
  } else {
    const t = S('text', { x: 0, y: 30, 'text-anchor': 'middle', 'font-size': 96, 'font-family': 'Georgia, serif', 'font-style': 'italic', fill }, g); t.textContent = '&';
  }
}

/* 1 · Pattern tile & repeat types */
DEMOS.tile = root => {
  const F = frame(root, 'Pattern tile and repeat type', { w: 560, hgt: 300, wide: true, hint: 'Left: one tile (dashed) as Illustrator’s Pattern Options shows it. Right: the repeated fill.' });
  const st = { kind: 'organic', type: 'grid', tile: 70, size: 55, rot: 0, ox: 0, clip: false, squint: false };
  seg(F.controls, 'Motif', [['geo', 'Geometric'], ['organic', 'Organic'], ['type', 'Typographic']], 'organic', v => { st.kind = v; draw(); });
  seg(F.controls, 'Tile Type', [['grid', 'Grid'], ['brickR', 'Brick by Row'], ['brickC', 'Brick by Column'], ['hex', 'Hex by Row']], 'grid', v => { st.type = v; draw(); });
  range(F.controls, { label: 'Tile size (spacing)', min: 40, max: 110, value: 70, fmt: v => v + ' px', oninput: v => { st.tile = v; draw(); } });
  range(F.controls, { label: 'Motif size', min: 20, max: 110, value: 55, fmt: v => v + ' px', oninput: v => { st.size = v; draw(); } });
  range(F.controls, { label: 'Rotation', min: -90, max: 90, step: 5, value: 0, fmt: v => v + '°', oninput: v => { st.rot = v; draw(); } });
  range(F.controls, { label: 'Move motif toward the edge', min: 0, max: 50, value: 0, fmt: v => v + ' px', oninput: v => { st.ox = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Clip each tile (hand-made tile)', false, v => { st.clip = v; draw(); });
  toggle(row, 'Squint test', false, v => { st.squint = v; draw(); });

  function lattice() {
    const T = st.tile, out = [];
    const rowH = st.type === 'hex' ? T * .866 : T;
    for (let j = -1; j * rowH < 300; j++) for (let i = -1; i * T < 340; i++) {
      let x = i * T, y = j * rowH;
      if ((st.type === 'brickR' || st.type === 'hex') && (j & 1)) x += T / 2;
      if (st.type === 'brickC' && (i & 1)) y += T / 2;
      out.push([x, y, T, rowH]);
    }
    return out;
  }
  function place(g, cx, cy) {
    const k = st.size / 100;
    const m = S('g', { transform: `translate(${cx} ${cy}) rotate(${st.rot}) scale(${k})` }, g);
    motif9(m, st.kind, E9.brown, E9.orange);
  }
  function draw() {
    F.clear(); const s = F.svg, defs = S('defs', null, s);
    // left: single tile
    S('rect', { x: 0, y: 0, width: 190, height: 300, fill: '#fafafa' }, s);
    const T = st.tile, rowH = st.type === 'hex' ? T * .866 : T, cx = 95, cy = 150;
    S('rect', { x: cx - T / 2, y: cy - rowH / 2, width: T, height: rowH, fill: E9.cream }, s);
    const lg = S('g', { opacity: .9 }, s); place(lg, cx + st.ox, cy);
    S('rect', { x: cx - T / 2, y: cy - rowH / 2, width: T, height: rowH, fill: 'none', stroke: '#2F7DE1', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, s);
    S('text', { x: 95, y: 22, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s).textContent = 'One tile';
    // right: field
    const clipF = _uid9('cf'), blur = _uid9('bl');
    S('rect', { x: 0, y: 0, width: 360, height: 300 }, S('clipPath', { id: clipF }, defs));
    const fl = S('filter', { id: blur, x: '-5%', y: '-5%', width: '110%', height: '110%' }, defs); S('feGaussianBlur', { stdDeviation: 5 }, fl);
    const field = S('g', { transform: 'translate(200 0)', 'clip-path': `url(#${clipF})` }, s);
    const inner = S('g', st.squint ? { filter: `url(#${blur})` } : null, field);
    S('rect', { x: 0, y: 0, width: 360, height: 300, fill: E9.cream }, inner);
    let tc = null;
    if (st.clip) { tc = _uid9('tc'); S('rect', { x: 0, y: 0, width: T, height: rowH }, S('clipPath', { id: tc }, defs)); }
    lattice().forEach(([x, y]) => {
      const g = S('g', { transform: `translate(${x} ${y})` }, inner);
      const target = tc ? S('g', { 'clip-path': `url(#${tc})` }, g) : g;
      place(target, T / 2 + st.ox, rowH / 2);
    });
    // overflow / seam analysis
    const ext = st.size * .5 * (st.kind === 'type' ? .8 : .95) + st.ox, overflow = ext > T / 2, overflowY = st.size * .48 > rowH / 2;
    const density = (st.size * st.size * .45) / (T * rowH);
    const notes = [];
    notes.push({
      grid: '<b>Grid:</b> straight rows and columns. Calm and orderly, but rows and columns can read as stripes or a checklist.',
      brickR: '<b>Brick by Row:</b> each row shifts half a tile, so the eye stops tracking straight columns. A common way to make a pattern feel more even.',
      brickC: '<b>Brick by Column</b> (a “half-drop” in textile terms): each column drops half a tile, which softens horizontal rows.',
      hex: '<b>Hex by Row:</b> rows sit closer and offset, so each motif has six near neighbors at similar distances. Often the most even coverage for round motifs.'
    }[st.type]);
    if (overflow || overflowY) notes.push(st.clip
      ? '✗ <b>Visible seams:</b> the motif crosses the tile edge and is cut off. In a hand-made or raster tile, anything that leaves one edge must re-enter on the opposite edge (Photoshop’s Filter &gt; Other &gt; Offset helps you check).'
      : '✓ The motif crosses the tile edge, but neighbors overlap cleanly. Illustrator’s Pattern Options handles this overlap for you; crossing the edge is how you avoid a boxed-in look.');
    notes.push(density < .12 ? 'Coverage is <b>sparse</b>: reads as scattered spots; good as a quiet background.' : density > .6 ? 'Coverage is <b>dense</b>: reads as texture or a solid field from a distance.' : 'Coverage is <b>balanced</b>: motif and ground share the surface.');
    if (st.squint) notes.push('<b>Squint test:</b> blurring shows the pattern as a viewer sees it across a room. Look for unintended stripes, clumps or holes; those are what to fix, not the motif’s details.');
    notes.push('<span class="muted">These are tendencies of each repeat, not rules; the motif’s shape changes how each one reads.</span>');
    F.say(notes.join(' '), `A ${st.kind} motif repeated as a ${st.type} pattern.`);
  }
  draw();
};

/* 2 · Symmetry operations (and Repeat > Radial) */
DEMOS.symmetry = root => {
  const F = frame(root, 'Symmetry: the moves behind every repeat', { w: 560, hgt: 300, wide: true, hint: 'The leaf is deliberately lopsided so you can see each move. Pick an operation, then rebuild it in Illustrator.' });
  const st = { op: 'translate', n: 8, r: 70, alt: false };
  seg(F.controls, 'Operation', [['translate', 'Translate'], ['mirror', 'Mirror'], ['glide', 'Glide reflection'], ['rot2', 'Rotate 180°'], ['rot4', 'Rotate 90° (pinwheel)'], ['radial', 'Radial']], 'translate', v => { st.op = v; sync(); draw(); });
  const rn = range(F.controls, { label: 'Radial: instances', min: 3, max: 16, value: 8, oninput: v => { st.n = v; draw(); } });
  const rr = range(F.controls, { label: 'Radial: radius', min: 30, max: 110, value: 70, fmt: v => v + ' px', oninput: v => { st.r = v; draw(); } });
  const altRow = h('div', { class: 'row' }); F.controls.append(altRow);
  toggle(altRow, 'Radial: mirror every other copy', false, v => { st.alt = v; draw(); });
  function sync() { const on = st.op === 'radial'; [rn, rr].forEach(i => i.closest('.ctrl').style.display = on ? '' : 'none'); altRow.style.display = on ? '' : 'none'; }
  const leaf = (g, tf) => {
    const m = S('g', { transform: tf }, g);
    S('path', { d: 'M-18 18 C-18 -6 0 -20 20 -20 C18 0 4 16 -18 18 Z', fill: E9.orange }, m);
    S('path', { d: 'M-18 18 L10 -10', stroke: E9.brown, 'stroke-width': 2 }, m);
    S('circle', { cx: 14, cy: 14, r: 5, fill: E9.brown }, m);
  };
  function draw() {
    F.clear(); const s = F.svg; S('rect', { width: 560, height: 300, fill: '#fff' }, s);
    const C = 70;
    if (st.op === 'radial') {
      const cx = 280, cy = 150;
      S('circle', { cx, cy, r: st.r, fill: 'none', stroke: '#2F7DE1', 'stroke-dasharray': '4 4' }, s);
      for (let k = 0; k < st.n; k++) {
        const a = k * 360 / st.n, flip = st.alt && (k & 1) ? ' scale(-1 1)' : '';
        leaf(s, `translate(${cx} ${cy}) rotate(${a}) translate(0 ${-st.r}) rotate(45)${flip}`);
      }
      S('circle', { cx, cy, r: 4, fill: '#2F7DE1' }, s);
    } else {
      for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) {
        const x = 0 + i * C, y = -10 + j * C, cx = x + C / 2, cy = y + C / 2;
        let tf = `translate(${cx} ${cy})`;
        if (st.op === 'mirror' && (i & 1)) tf += ' scale(-1 1)';
        if (st.op === 'glide' && (j & 1)) tf = `translate(${cx + C / 2} ${cy}) scale(1 -1)`;
        if (st.op === 'rot2' && ((i + j) & 1)) tf += ' rotate(180)';
        if (st.op === 'rot4') {
          const bx = Math.floor(i / 2) * 2 * C + C, by = -10 + Math.floor(j / 2) * 2 * C + C;
          const a = [[0, 90], [270, 180]][j & 1][i & 1];
          tf = `rotate(${a} ${bx} ${by}) translate(${bx - C / 2 + 6} ${by - C / 2 + 6})`;
        }
        leaf(s, tf);
      }
      S('rect', { x: 0, y: -10, width: st.op === 'translate' ? C : 2 * C, height: st.op === 'translate' || st.op === 'mirror' ? C : 2 * C, fill: 'none', stroke: '#2F7DE1', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, s);
    }
    const txt = {
      translate: '<b>Translation:</b> the same motif slides, unchanged, to every cell. The dashed box is the smallest unit that repeats. <i>In Illustrator:</i> Pattern Options (Grid) or Object &gt; Repeat &gt; Grid.',
      mirror: '<b>Reflection:</b> every other column is flipped, so pairs face each other and the pattern gains vertical axes of symmetry. The repeating unit doubles (dashed). <i>In Illustrator:</i> Object &gt; Repeat &gt; Grid, then flip columns in the Properties panel; or Reflect (<kbd>O</kbd>) + Alt-click to copy.',
      glide: '<b>Glide reflection:</b> flip and slide half a step at the same time, like footprints. Rows feel like they move. <i>In Illustrator:</i> Repeat Grid with Brick by Row and flipped rows, or build two rows by hand and make a pattern from them.',
      rot2: '<b>Half-turn rotation:</b> neighbors are turned 180°, creating a checkerboard rhythm without mirroring. <i>In Illustrator:</i> Rotate (<kbd>R</kbd>) 180°, Copy, then make the pattern from the pair.',
      rot4: '<b>Quarter-turn rotation:</b> four copies around a shared corner make a pinwheel, the basis of many tile and quilt designs. <i>In Illustrator:</i> Rotate tool, <kbd>Alt</kbd>-click the corner, 90°, Copy, then <kbd>Ctrl</kbd>+<kbd>D</kbd> twice.',
      radial: `<b>Radial repeat:</b> ${st.n} copies around a center${st.alt ? ', alternately mirrored, which gives a kaleidoscope (mirror lines as well as rotation)' : ''}. <i>In Illustrator:</i> Object &gt; Repeat &gt; Radial; set instances and radius in the Properties panel, and edit one copy to update all.`
    }[st.op];
    F.say(txt + ' <span class="muted">Mathematicians have shown that every flat, endlessly repeating pattern uses one of exactly 17 combinations of these moves (the wallpaper groups). That one is a fact; which combination feels calm or lively is a tendency.</span>',
      `Leaf motif arranged by ${st.op} symmetry.`);
  }
  sync(); draw();
};

/* Ember & Oat mark parts (share geometry with emberMark in demos8.js), drawn in a 100-unit box */
const PARTS9 = {
  sun: { c: [50, 51], span: 60, draw: (g, col) => S('path', { d: 'M20 66A30 30 0 0 1 80 66Z', fill: col }, g) },
  grain: { c: [50, 50], span: 38, draw: (g, col) => [-1, 1].forEach(sd => S('ellipse', { cx: 50 + sd * 9, cy: 50, rx: 9, ry: 5, transform: `rotate(${sd * -35} ${50 + sd * 9} 50)`, fill: col }, g)) },
  stalk: { c: [50, 56], span: 72, draw: (g, col) => { S('path', { d: 'M50 90V22', stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' }, g); [28, 40, 52].forEach(y => [-1, 1].forEach(sd => S('ellipse', { cx: 50 + sd * 8, cy: y, rx: 7, ry: 4, transform: `rotate(${sd * -35} ${50 + sd * 8} ${y})`, fill: col }, g))); } },
  whole: { c: [50, 58], span: 90, draw: (g, col) => emberMark(g, 0, 0, 100, { fg: col }) }
};
function part9(g, name, cx, cy, size, col, rot = 0) {
  const p = PARTS9[name], k = size / p.span;
  const m = S('g', { transform: `translate(${cx} ${cy}) rotate(${rot}) scale(${k}) translate(${-p.c[0]} ${-p.c[1]})` }, g);
  p.draw(m, col);
}
const COL9 = {
  brownCream: { fg: E9.brown, bg: E9.cream, name: 'brown on cream' },
  creamOrange: { fg: E9.cream, bg: E9.orange, name: 'cream on orange' },
  orangeCream: { fg: E9.orange, bg: E9.cream, name: 'orange on cream' },
  tonal: { fg: '#C4541F', bg: E9.orange, name: 'tonal orange' }
};
/* Builds an SVG <pattern> from a part; returns its id */
function pattern9(defs, { part, cell, arr, col, rot = 0 }) {
  const id = _uid9('p'), c = COL9[col], W = cell, H = cell * 2;
  const pa = { id, width: W, height: H, patternUnits: 'userSpaceOnUse' }; if (rot) pa.patternTransform = `rotate(${rot})`;
  const p = S('pattern', pa, defs);
  S('rect', { width: W, height: H, fill: c.bg }, p);
  const sz = cell * .7;
  if (arr === 'grid') { part9(p, part, W / 2, H / 4, sz, c.fg); part9(p, part, W / 2, H * .75, sz, c.fg); }
  if (arr === 'brick') { part9(p, part, W / 2, H / 4, sz, c.fg); [0, W].forEach(x => part9(p, part, x, H * .75, sz, c.fg)); }
  if (arr === 'flip') { part9(p, part, W / 2, H / 4, sz, c.fg); [0, W].forEach(x => part9(p, part, x, H * .75, sz, c.fg, 180)); }
  return id;
}

/* 3 · From mark to motif */
DEMOS.motif = root => {
  const F = frame(root, 'From mark to motif', { w: 560, hgt: 300, wide: true, hint: 'Choose a part of the Ember & Oat mark (fictional client), then build a pattern from it.' });
  const st = { part: 'grain', arr: 'brick', cell: 46, col: 'brownCream' };
  seg(F.controls, 'Part of the mark', [['sun', 'Sun arc'], ['grain', 'Grain pair'], ['stalk', 'Wheat stalk'], ['whole', 'Whole logo']], 'grain', v => { st.part = v; draw(); });
  seg(F.controls, 'Arrangement', [['grid', 'Grid'], ['brick', 'Brick'], ['flip', 'Brick + flip']], 'brick', v => { st.arr = v; draw(); });
  range(F.controls, { label: 'Scale', min: 24, max: 90, value: 46, fmt: v => v + ' px', oninput: v => { st.cell = v; draw(); } });
  seg(F.controls, 'Color', [['brownCream', 'Brown / cream'], ['orangeCream', 'Orange / cream'], ['creamOrange', 'Cream / orange'], ['tonal', 'Tonal orange']], 'brownCream', v => { st.col = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, defs = S('defs', null, s);
    S('rect', { width: 170, height: 300, fill: '#fafafa' }, s);
    emberMark(s, 25, 40, 120);
    // highlight the chosen part on the mark
    const hl = { sun: [49, 81, 80, 40], grain: [65, 59, 50, 28], stalk: [55, 61, 70, 90], whole: [33, 64, 104, 108] }[st.part];
    S('rect', { x: hl[0], y: hl[1], width: hl[2], height: hl[3], fill: 'none', stroke: '#2F7DE1', 'stroke-width': 2, 'stroke-dasharray': '5 4', rx: 4 }, s);
    S('text', { x: 85, y: 200, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s).textContent = 'Source mark';
    S('path', { d: 'M150 150 H182 M174 142 L182 150 L174 158', stroke: '#555', 'stroke-width': 2, fill: 'none' }, s);
    const pid = pattern9(defs, { part: st.part, cell: st.cell, arr: st.arr, col: st.col });
    S('rect', { x: 192, y: 10, width: 358, height: 280, fill: `url(#${pid})`, stroke: '#ccc' }, s);
    const c = COL9[st.col], r = ratio(c.fg, c.bg), notes = [];
    notes.push({
      sun: 'The <b>sun arc</b> repeated becomes rows of rising suns: clearly related to the mark, but a pattern in its own right.',
      grain: 'The <b>grain pair</b> is small and simple, so it repeats without shouting. Related to the mark, not a copy of it.',
      stalk: 'The <b>wheat stalk</b> is more detailed and directional; it reads as a field. Check it at small scale, where thin stems can fill in.',
      whole: '✗ <b>Logo wallpaper:</b> repeating the whole logo turns it into a texture and weakens it as a signature. It also tends to suggest luxury monogram prints. Most systems take a <i>part</i> of the mark instead.'
    }[st.part]);
    notes.push(r < 1.6 ? `Contrast ${r.toFixed(1)}:1, <b>a quiet texture</b>. Text can sit on top if the text itself meets 4.5:1 against the ground.` : r < 3 ? `Contrast ${r.toFixed(1)}:1, <b>a medium pattern</b>. Use it in areas without small text.` : `Contrast ${r.toFixed(1)}:1, <b>a loud pattern</b>. Use it as a band, border or packaging surface; keep text on a solid panel.`);
    if (st.cell < 32 && st.part !== 'sun') notes.push('At this scale the detail starts to fill in. Test printed at real size.');
    if (st.arr === 'flip') notes.push('Flipping alternate rows (a half-turn) makes a direction-free pattern, useful for fabric and wrapping, which have no “up.”');
    F.say(notes.join(' '), `Pattern built from the ${st.part} of the Ember & Oat mark.`);
  }
  draw();
};

/* 4 · One system, three formats */
DEMOS.system = root => {
  const F = frame(root, 'One system, three formats', { w: 560, hgt: 300, wide: true, hint: 'Set the system rules once; every format follows them. Then break them and compare.' });
  const R = { part: 'grain', cell: 30, cover: 'band', col: 'brownCream', logo: 'tl' };
  let broken = false;
  const ctl = {};
  ctl.part = seg(F.controls, 'Motif', [['sun', 'Sun arc'], ['grain', 'Grain pair'], ['stalk', 'Wheat stalk']], 'grain', v => { R.part = v; draw(); });
  ctl.cover = seg(F.controls, 'Pattern placement', [['band', 'Band along the bottom'], ['edge', 'Strip on the left'], ['panel', 'Full bleed + solid panel']], 'band', v => { R.cover = v; draw(); });
  ctl.col = seg(F.controls, 'Pattern color', [['brownCream', 'Brown / cream'], ['orangeCream', 'Orange / cream'], ['tonal', 'Tonal orange']], 'brownCream', v => { R.col = v; draw(); });
  ctl.cell = range(F.controls, { label: 'Pattern scale (one size for every format)', min: 20, max: 50, value: 30, fmt: v => v + ' px', oninput: v => { R.cell = v; draw(); } });
  ctl.logo = seg(F.controls, 'Logo position', [['tl', 'Top left'], ['c', 'Centered']], 'tl', v => { R.logo = v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  const bb = toggle(row, 'Break the rules', false, v => { broken = v; draw(); });
  const sheet = h('div', { class: 'card', style: 'margin-top:10px;font-size:.85rem' });
  F.controls.append(sheet);

  const BROKEN = [
    { part: 'grain', cell: 18, cover: 'band', col: 'orangeCream', logo: 'tl', font: 'Segoe UI, Arial, sans-serif' },
    { part: 'whole', cell: 48, cover: 'panel', col: 'tonal', logo: 'c', font: 'Georgia, serif' },
    { part: 'stalk', cell: 40, cover: 'edge', col: 'brownCream', logo: 'tl', font: 'Impact, Arial Black, sans-serif' }
  ];
  function format(s, defs, x, y, w, hh, r, kind) {
    const g = S('g', { transform: `translate(${x} ${y})` }, s), cid = _uid9('c');
    S('rect', { width: w, height: hh }, S('clipPath', { id: cid }, defs));
    const in_ = S('g', { 'clip-path': `url(#${cid})` }, g);
    S('rect', { width: w, height: hh, fill: E9.cream }, in_);
    const pid = pattern9(defs, { part: r.part, cell: r.cell, arr: 'brick', col: r.col });
    let area = [0, 0, w, hh];
    if (r.cover === 'band') { S('rect', { x: 0, y: hh * .7, width: w, height: hh * .3, fill: `url(#${pid})` }, in_); area = [0, 0, w, hh * .7]; }
    if (r.cover === 'edge') { S('rect', { x: 0, y: 0, width: w * .22, height: hh, fill: `url(#${pid})` }, in_); area = [w * .22, 0, w * .78, hh]; }
    if (r.cover === 'panel') { S('rect', { width: w, height: hh, fill: `url(#${pid})` }, in_); const m = Math.min(w, hh) * .12; S('rect', { x: m, y: m, width: w - 2 * m, height: hh - 2 * m, fill: E9.cream }, in_); area = [m, m, w - 2 * m, hh - 2 * m]; }
    const [ax, ay, aw, ah] = area, pad = 8, font = r.font || 'Georgia, serif';
    const lx = r.logo === 'c' ? ax + aw / 2 : ax + pad, anchor = r.logo === 'c' ? 'middle' : 'start';
    const ms = Math.min(34, ah * .38);
    emberMark(in_, r.logo === 'c' ? lx - ms / 2 : lx, ay + pad, ms);
    const ty = ay + pad + ms + 12;
    const t = S('text', { x: lx, y: ty, 'text-anchor': anchor, 'font-size': 11, 'font-weight': 700, 'letter-spacing': .8, fill: E9.brown, 'font-family': font }, in_); t.textContent = 'EMBER & OAT';
    if (kind === 'card') [0, 1].forEach(i => S('rect', { x: r.logo === 'c' ? lx - 30 : lx, y: ty + 8 + i * 8, width: 60 - i * 14, height: 3, fill: '#8a7a6a' }, in_));
    if (kind === 'post') { const t2 = S('text', { x: lx, y: ty + 18, 'text-anchor': anchor, 'font-size': 12, fill: E9.brown, 'font-family': font }, in_); t2.textContent = 'Bake with us · Sat 10 am'; }
    S('rect', { width: w, height: hh, fill: 'none', stroke: '#bbb' }, g);
    if (kind === 'tote') { S('path', { d: `M${w * .3} 0 C${w * .3} -40 ${w * .7} -40 ${w * .7} 0`, stroke: '#9a8a76', 'stroke-width': 5, fill: 'none' }, g); }
    S('text', { x: w / 2, y: hh + 16, 'text-anchor': 'middle', 'font-size': 10, fill: '#555', 'font-family': 'Segoe UI,Arial' }, g).textContent = { card: 'Business card', post: 'Social post', tote: 'Tote bag' }[kind];
  }
  function draw() {
    F.clear(); const s = F.svg, defs = S('defs', null, s);
    S('rect', { width: 560, height: 300, fill: '#f4f4f4' }, s);
    const rs = broken ? BROKEN : [R, R, R];
    format(s, defs, 16, 70, 175, 100, rs[0], 'card');
    format(s, defs, 210, 40, 160, 160, rs[1], 'post');
    format(s, defs, 392, 70, 150, 170, rs[2], 'tote');
    const partName = { sun: 'sun arc', grain: 'grain pair', stalk: 'wheat stalk' }[R.part];
    sheet.innerHTML = broken ? '<b>Rule sheet:</b> <span class="muted">none. Each piece was made separately.</span>' :
      `<b>Rule sheet (draft)</b><ol style="margin:.3em 0 0 1.2em;padding:0"><li>Pattern: ${partName}, brick repeat, ${R.cell} px module, ${COL9[R.col].name}.</li><li>Placement: ${{ band: 'a band along the bottom, 30% of the height', edge: 'a strip on the left, 22% of the width', panel: 'full bleed, with a solid cream panel inset 12% for content' }[R.cover]}.</li><li>Logo: ${R.logo === 'tl' ? 'top left of the content area' : 'centered in the content area'}, never on the pattern.</li><li>Type: Georgia-style serif, brown, letterspaced caps for the name.</li></ol>`;
    F.say(broken
      ? '✗ <b>Rules broken:</b> different scales, colors, motifs (including logo wallpaper), placements and typefaces. Each piece might be fine alone, but the three no longer read as one organization. <span class="muted">Consistency isn’t sameness; good systems leave room to vary, but along stated rules.</span>'
      : '✓ <b>One system:</b> the formats differ in size and shape, yet the same motif, scale, placement, color and type make them a family. The rule sheet is what lets someone else make the fourth piece. <span class="muted">Note that the pattern keeps the same physical scale across formats rather than being scaled to fit each one; that is a common rule, not the only one.</span>',
      broken ? 'Three formats made without shared rules.' : 'Three formats following one set of system rules.');
  }
  draw();
};
