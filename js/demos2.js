/* Module 2 demos: Gestalt grouping, closure, continuity, figure-ground factors, anchor economy, reduction ladder */
'use strict';

/* Grouping: proximity vs similarity vs common region vs connectedness */
DEMOS.gestaltgroup = root => {
  const F = frame(root, 'Grouping cues: which wins?', { hint: 'Turn on two cues that pull in different directions and notice which grouping you actually see.' });
  const st = { hgap: 44, vgap: 44, sim: 'none', region: false, connect: false };
  range(F.controls, { label: 'Horizontal spacing (between columns)', min: 26, max: 70, value: 44, fmt: v => v + ' px', oninput: v => { st.hgap = v; draw(); } });
  range(F.controls, { label: 'Vertical spacing (between rows)', min: 26, max: 70, value: 44, fmt: v => v + ' px', oninput: v => { st.vgap = v; draw(); } });
  seg(F.controls, 'Similarity', [['none', 'None'], ['colcolor', 'Value by column'], ['rowshape', 'Shape by row']], 'none', v => { st.sim = v; draw(); });
  const row = h('div', { class: 'row', style: 'margin-top:8px' }); F.controls.append(row);
  toggle(row, 'Common region (column pairs)', false, v => { st.region = v; draw(); });
  toggle(row, 'Connectedness (vertical pairs)', false, v => { st.connect = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, N = 6;
    const ox = 200 - st.hgap * (N - 1) / 2, oy = 200 - st.vgap * (N - 1) / 2;
    const X = c => ox + c * st.hgap, Y = r => oy + r * st.vgap;
    if (st.region) for (let c = 0; c < N; c += 2) S('rect', { x: X(c) - 15, y: Y(0) - 15, width: st.hgap + 30, height: st.vgap * (N - 1) + 30, rx: 12, fill: '#e4e4e4' }, s);
    if (st.connect) for (let r = 0; r < N; r += 2) for (let c = 0; c < N; c++) S('line', { x1: X(c), y1: Y(r), x2: X(c), y2: Y(r + 1), stroke: '#111', 'stroke-width': 3 }, s);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const fill = st.sim === 'colcolor' && c % 2 ? '#fff' : '#111', stroke = '#111';
      if (st.sim === 'rowshape' && r % 2) S('rect', { x: X(c) - 8, y: Y(r) - 8, width: 16, height: 16, fill, stroke, 'stroke-width': 2 }, s);
      else S('circle', { cx: X(c), cy: Y(r), r: 8, fill, stroke, 'stroke-width': 2 }, s);
    }
    const cues = [];
    const d = st.vgap - st.hgap;
    if (Math.abs(d) >= 6) cues.push([`Proximity → ${d > 0 ? 'rows' : 'columns'}`, d > 0 ? 'rows' : 'cols']);
    if (st.sim === 'colcolor') cues.push(['Similarity of value → columns', 'cols']);
    if (st.sim === 'rowshape') cues.push(['Similarity of shape → rows', 'rows']);
    if (st.region) cues.push(['Common region → column pairs', 'cols']);
    if (st.connect) cues.push(['Connectedness → vertical pairs (two dots joined across rows)', 'cols']);
    const dirs = new Set(cues.map(c => c[1]));
    let msg = cues.length ? cues.map(c => '• ' + c[0]).join('<br>') : 'No cue active: an even field. You can see rows, columns or a whole square at will.';
    if (dirs.size > 1) msg += '<br><b>Conflict.</b> Cues pull in different directions. In Stephen Palmer’s experiments, common region and connectedness often overrode proximity and similarity, but strength matters: make the spacing extreme and proximity can win back.';
    else if (cues.length > 1) msg += '<br><b>Reinforcing cues.</b> Several cues agree, so the grouping is very stable. This is what good layout does.';
    F.say(msg, 'Six by six dot field with adjustable grouping cues.');
  }
  draw();
};

/* Closure: Kanizsa-style illusory triangle (original construction) */
DEMOS.closure = root => {
  const F = frame(root, 'Closure: illusory contours');
  const st = { r: 48, spread: 110, mouth: 60, outline: false };
  range(F.controls, { label: 'Inducer (disc) radius', min: 10, max: 60, value: 48, fmt: v => v + ' px', oninput: v => { st.r = v; draw(); } });
  range(F.controls, { label: 'Distance from center', min: 70, max: 160, value: 110, fmt: v => v + ' px', oninput: v => { st.spread = v; draw(); } });
  range(F.controls, { label: 'Mouth angle', min: 0, max: 90, value: 60, fmt: v => v + '°', oninput: v => { st.mouth = v; draw(); } });
  toggle(F.controls, 'Show the edges that are NOT drawn', false, v => { st.outline = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, cx = 200, cy = 215;
    const pts = [0, 1, 2].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 3; return [cx + st.spread * Math.cos(a), cy + st.spread * Math.sin(a)]; });
    pts.forEach(([x, y], i) => {
      const toC = Math.atan2(cy - y, cx - x), half = st.mouth * Math.PI / 360;
      if (st.mouth === 0) { S('circle', { cx: x, cy: y, r: st.r, fill: '#111' }, s); return; }
      const a1 = toC - half, a2 = toC + half;
      S('path', { d: `M${x} ${y} L${x + st.r * Math.cos(a2)} ${y + st.r * Math.sin(a2)} A${st.r} ${st.r} 0 1 1 ${x + st.r * Math.cos(a1)} ${y + st.r * Math.sin(a1)} Z`, fill: '#111' }, s);
    });
    if (st.outline) S('path', { d: `M${pts.map(p => p.join(' ')).join(' L')} Z`, fill: 'none', stroke: '#2F7DE1', 'stroke-dasharray': '4 4' }, s);
    const ratio = (2 * st.r) / (st.spread * Math.sqrt(3));
    let m;
    if (st.mouth === 0) m = 'Closed discs: no wedge, no implied edge. Just three dots, grouped by proximity.';
    else if (Math.abs(st.mouth - 60) > 20) m = `The wedges are ${st.mouth}°, but a triangle’s corners are 60°. The cut edges no longer line up, so the implied triangle weakens or bends.`;
    else m = `Most viewers see a white triangle on top, often brighter than the background, though no edge is drawn. About ${Math.round(ratio * 100)}% of each edge is supported by the discs; ` + (ratio > .35 ? 'that strong support makes the illusion vivid.' : 'with weak support the illusion fades. Try larger discs.');
    F.say(m + ' <span class="muted">This construction follows Gaetano Kanizsa’s 1950s demonstrations.</span>', 'Three wedge-cut discs that imply a triangle.');
  }
  draw();
};

/* Continuity vs similarity */
DEMOS.continuity = root => {
  const F = frame(root, 'Good continuation');
  let mode = 'plain';
  seg(F.controls, 'Coloring', [['plain', 'All black'], ['curve', 'Color follows each curve'], ['swap', 'Color swaps at the crossing']], mode, v => { mode = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, n = 21;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), x = 40 + u * 320;
      const yA = 200 + Math.sin(u * Math.PI) * -120 + (u - .5) * 60, yB = 200 + Math.sin(u * Math.PI) * 120 + (u - .5) * -60;
      const left = u < .5;
      const fillA = mode === 'plain' ? '#111' : mode === 'curve' ? '#111' : (left ? '#111' : '#9a9a9a');
      const fillB = mode === 'plain' ? '#111' : mode === 'curve' ? '#9a9a9a' : (left ? '#9a9a9a' : '#111');
      S('circle', { cx: x, cy: yA, r: 7, fill: fillA }, s);
      S('rect', { x: x - 6, y: yB - 6, width: 12, height: 12, fill: fillB }, s);
    }
    F.say({
      plain: 'Two smooth paths that cross. Viewers almost always see two curves passing through each other, not two “V” shapes touching. The eye prefers the smoothest continuation.',
      curve: 'Value reinforces continuity: each path has one value. The reading is very stable.',
      swap: '<b>Conflict.</b> Value now changes at the crossing, so similarity suggests two V shapes. Many viewers still follow the smooth curves; notice whether your reading flips. Continuity is a strong cue.'
    }[mode], 'Two dotted curves crossing.');
  }
  draw();
};

/* What makes a region “figure”? */
DEMOS.figfactors = root => {
  const F = frame(root, 'What becomes figure?');
  let f = 'small';
  const info = {
    small: 'Smaller area: smaller enclosed regions tend to be seen as figure, larger ones as ground.',
    convex: 'Convexity: in alternating stripes, regions with outward-bulging edges tend to read as figure.',
    symmetric: 'Symmetry: symmetrical regions are more often seen as figure than asymmetrical ones.',
    lower: 'Lower region: below a horizon-like edge, the lower region tends to look like solid ground or figure (a “landscape” reading).',
    enclosed: 'Enclosure: a region surrounded by another usually reads as a figure on top of it.'
  };
  seg(F.controls, 'Factor', [['small', 'Small area'], ['convex', 'Convexity'], ['symmetric', 'Symmetry'], ['lower', 'Lower region'], ['enclosed', 'Enclosure']], f, v => { f = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg;
    switch (f) {
      case 'small': S('rect', { width: 400, height: 400, fill: '#111' }, s); S('circle', { cx: 200, cy: 200, r: 60, fill: '#fff' }, s); break;
      case 'convex': for (let i = 0; i < 6; i++) { const x0 = 20 + i * 60; S('path', { d: i % 2 ? `M${x0} 60 C${x0 + 30} 140 ${x0 + 30} 260 ${x0} 340 L${x0 + 60} 340 C${x0 + 30} 260 ${x0 + 30} 140 ${x0 + 60} 60 Z` : `M${x0} 60 C${x0 - 30} 140 ${x0 - 30} 260 ${x0} 340 L${x0 + 60} 340 C${x0 + 90} 260 ${x0 + 90} 140 ${x0 + 60} 60 Z`, fill: i % 2 ? '#fff' : '#111', stroke: '#111' }, s); } break;
      case 'symmetric': S('rect', { width: 400, height: 400, fill: '#fff' }, s); S('path', { d: smooth([[90, 60], [140, 140], [110, 240], [140, 340]]) + ' L60 340 L60 60 Z', fill: '#111' }, s); S('path', { d: 'M200 60 C260 120 260 280 200 340 C140 280 140 120 200 60 Z', fill: '#111' }, s); S('path', { d: smooth([[310, 60], [270, 170], [330, 250], [290, 340]]) + ' L340 340 L340 60 Z', fill: '#111' }, s); break;
      case 'lower': S('path', { d: 'M0 230 C80 190 140 260 220 220 C290 185 340 240 400 210 L400 400 L0 400 Z', fill: '#111' }, s); break;
      case 'enclosed': S('rect', { x: 60, y: 60, width: 280, height: 280, fill: '#111' }, s); S('rect', { x: 140, y: 140, width: 120, height: 120, fill: '#fff' }, s); break;
    }
    F.say(info[f] + ' <span class="muted">These are tendencies measured in studies, and they can be overridden. Designers use them to make sure a cut-out reads as intended.</span>');
  }
  draw();
};

/* Anchor economy: same imprecision, different anchor counts */
DEMOS.anchors = root => {
  const F = frame(root, 'Anchor economy: fewer, better-placed points', { w: 460, hgt: 260, wide: true });
  const st = { n: 6, jitter: 2, show: true };
  range(F.controls, { label: 'Anchors on the right shape', min: 4, max: 32, value: 6, oninput: v => { st.n = v; draw(); } });
  range(F.controls, { label: 'Hand imprecision per anchor', min: 0, max: 5, step: .5, value: 2, fmt: v => v + ' px', oninput: v => { st.jitter = v; draw(); } });
  toggle(F.controls, 'Show anchors', true, v => { st.show = v; draw(); });
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shape = (cx, cy, t) => { const r = 80 * (1 + .16 * Math.sin(3 * t) + .07 * Math.cos(5 * t + 1)); return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
  function blob(cx, n, jit) {
    seed = 7;
    const pts = [];
    for (let i = 0; i < n; i++) { const [x, y] = shape(cx, 130, i / n * Math.PI * 2); pts.push([x + (rnd() - .5) * 2 * jit, y + (rnd() - .5) * 2 * jit]); }
    const closed = [pts[n - 1], ...pts, pts[0], pts[1]];
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i <= n; i++) {
      const p0 = closed[i - 1], p1 = closed[i], p2 = closed[i + 1], p3 = closed[i + 2];
      d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return { d: d + 'Z', pts };
  }
  function draw() {
    F.clear(); const s = F.svg;
    const A = blob(120, 8, st.jitter), B = blob(340, st.n, st.jitter);
    [A, B].forEach(b => { S('path', { d: b.d, fill: '#111' }, s); if (st.show) b.pts.forEach(([x, y]) => S('rect', { x: x - 2.5, y: y - 2.5, width: 5, height: 5, fill: '#fff', stroke: '#2F7DE1', 'stroke-width': 1.5 }, s)); });
    const lbl = (x, t) => { const e = S('text', { x, y: 250, 'text-anchor': 'middle', 'font-size': 12, fill: '#555', 'font-family': 'Segoe UI,Arial' }, s); e.textContent = t; };
    lbl(120, '8 anchors (reference)'); lbl(340, `${st.n} anchors`);
    let m = st.jitter === 0 ? 'With perfect placement, many anchors and few anchors both look smooth, but many anchors are harder to edit later.' :
      st.n > 14 ? `<b>Wobble.</b> Every anchor carries the same ${st.jitter} px imprecision, so ${st.n} anchors mean ${st.n} chances for a bump. Hand-drawn paths with too many anchors look lumpy, especially at large sizes.` :
        st.n < 6 ? '<b>Too few.</b> The contour loses its character: the curves the shape needs can’t be described.' :
          'A small number of anchors, placed near where the curve changes direction, carries the shape smoothly.';
    F.say(m + ' Rule of thumb: put anchors at the <i>extremes</i> of curves (top, bottom, left, right of each bulge) and let the handles do the work. <span class="muted">Check yours with Ctrl+Y (Outline).</span>');
  }
  draw();
};

/* Reduction ladder: an original bird, five levels, tested at four sizes */
function bird(svg, level) {
  const k = '#111', W = '#fff', P = (d, a = {}) => S('path', { d, fill: k, ...a }, svg);
  if (level <= 3) {
    P('M26 55 L6 46 L9 63 L28 64 Z');
    S('ellipse', { cx: 50, cy: 58, rx: 27, ry: 19, fill: k }, svg);
    S('circle', { cx: 72, cy: 40, r: 12, fill: k }, svg);
    P('M82 36 L97 41 L82 46 Z');
    S('circle', { cx: 75, cy: 38, r: level === 1 ? 2.2 : 3, fill: W }, svg);
    if (level === 1) { ['M36 52 Q50 46 62 54', 'M36 58 Q50 52 64 60', 'M38 64 Q50 59 62 66'].forEach(d => P(d, { fill: 'none', stroke: W, 'stroke-width': 1.2 })); }
    if (level === 3) P('M34 56 Q50 44 66 56 Q50 54 34 56 Z', { fill: W });
    if (level <= 2) { const sw = level === 1 ? 1.5 : 3; [['M45 75 L43 88', 'M40 88 L47 88'], ['M55 76 L57 88', 'M54 88 L61 88']].forEach(([a, b]) => { P(a, { fill: 'none', stroke: k, 'stroke-width': sw }); if (level === 1) P(b, { fill: 'none', stroke: k, 'stroke-width': 1.2 }); }); }
  } else if (level === 4) {
    P('M30 58 L8 46 L12 70 Z');
    S('circle', { cx: 46, cy: 60, r: 22, fill: k }, svg); S('circle', { cx: 70, cy: 40, r: 13, fill: k }, svg);
    P('M81 34 L98 42 L81 48 Z'); S('circle', { cx: 73, cy: 38, r: 3.5, fill: W }, svg);
  } else {
    S('circle', { cx: 50, cy: 54, r: 30, fill: k }, svg); P('M78 44 L96 52 L78 60 Z'); S('circle', { cx: 62, cy: 44, r: 5, fill: W }, svg);
    P('M20 70 L4 78 L22 82 Z');
  }
}
DEMOS.reduction = root => {
  root.classList.add('demo');
  let level = 1;
  const big = S('svg', { viewBox: '0 0 100 100', class: 'art', role: 'img', tabindex: 0 });
  const sizes = [128, 48, 24, 16], smalls = sizes.map(sz => S('svg', { viewBox: '0 0 100 100', width: sz, height: sz, 'aria-hidden': 'true' }));
  const strip = h('div', { class: 'row', style: 'align-items:flex-end;background:#fff;padding:10px;border-radius:6px;margin-top:10px' }, smalls.map((s, i) => h('figure', { style: 'margin:0 6px;text-align:center' }, s, h('figcaption', { style: 'font:11px Consolas,monospace;color:#555' }, sizes[i] + ' px'))));
  const stage = h('div', { class: 'stage', style: 'flex-direction:column;align-items:center' }, big, strip);
  const controls = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Reduction ladder: five levels, four sizes'));
  const caption = h('div', { class: 'caption', 'aria-live': 'polite' });
  const notes = ['', '<b>Level 1: illustrative.</b> Feather lines, feet, a small eye. Beautiful at 128 px; at 16 px the details become noise and the thin legs disappear.',
    '<b>Level 2:</b> feather lines removed, legs thickened. Survives to 24 px; at 16 px the legs still muddy the silhouette.',
    '<b>Level 3: silhouette + one cut-out.</b> The wing is now negative space. A strong icon down to 24 px.',
    '<b>Level 4: geometric.</b> Circles and triangles; the eye is enlarged so it stays open at small sizes. Reads at 16 px.',
    '<b>Level 5: essential.</b> Body, beak, eye, tail. Maximum scalability, minimum character. Is it still <i>this</i> bird, or just “bird”?'];
  range(controls, { label: 'Reduction level', min: 1, max: 5, value: 1, oninput: v => { level = v; draw(); } });
  root.append(stage, h('div', null, controls, caption, h('p', { class: 'hint' }, 'The small previews are rendered at true pixel size. Notice where details vanish, merge or clog.')));
  function draw() {
    [big, ...smalls].forEach(s => { while (s.firstChild) s.firstChild.remove(); bird(s, level); });
    caption.innerHTML = notes[level] + ' <span class="muted">Reduction is a trade-off between recognition and character, not a race to minimal.</span>';
    big.setAttribute('aria-label', `Original bird drawing at reduction level ${level} of 5.`);
  }
  draw();
};
