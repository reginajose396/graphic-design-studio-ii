/* Check-your-work previews for the Photoshop labs. All artwork is drawn here; nothing is a real photograph.
   The running example is the fictional "Keep It Open" library march from the client briefs. */
'use strict';
(() => {
  const T = (s, x, y, str, size, ex = {}) => pvText(s, x, y, str, size, Object.assign({ 'font-family': 'Arial, Helvetica, sans-serif', 'font-weight': 800 }, ex));
  const lbl = (s, x, y, str) => pvText(s, x, y, str, 40, { fill: '#55535A', 'font-weight': 600 });
  const RED = '#D8432E', NAVY = '#17324D', PAPER = '#F4EDDF', TEAL = '#1E8C86';
  const W = 1100, H = 1700; // 11 × 17 in at 100 units per inch
  const row = (s, cells, w = W, hh = H, gap = 120) => cells.forEach(([label, fn], i) => {
    const x = i * (w + gap) + 20; pvBoard(s, x, 90, w, hh); lbl(s, x, 66, label);
    const c = pvG(s); c.setAttribute('clip-path', pvClip(s, x, 90, w, hh)); fn(pvG(c, `translate(${x} 90)`));
  });
  const box = (n, w = W, hh = H, gap = 120) => ({ raw: true, w: n * w + (n - 1) * gap + 40, h: hh + 120 });
  const grad = (svg, type, at, stops) => { const id = pvId('pvg'), g = S(type, Object.assign({ id }, at), S('defs', {}, svg)); stops.forEach(([o, c]) => S('stop', { offset: o, 'stop-color': c }, g)); return `url(#${id})`; };

  /* a person holding up a book, shaded like a black-and-white photo; about 700 × 1150, light from the left */
  const person = (g, tint) => {
    const skin = grad(g, 'linearGradient', { x1: 0, y1: 0, x2: 1, y2: 0 }, [[0, '#D9D4CC'], [1, '#6E6A64']]), coat = grad(g, 'linearGradient', { x1: 0, y1: 0, x2: 1, y2: 0.3 }, [[0, '#6B6B6E'], [1, '#1C1C20']]), book = grad(g, 'linearGradient', { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, '#F1EEE8'], [1, '#BDB8AE']]);
    pvPath(g, 'M440 700L600 300L690 330L600 900L560 960Z', coat); pvCirc(g, 640, 296, 50, skin);
    pvPath(g, 'M90 1150Q80 660 330 640Q590 650 600 1150Z', coat);
    pvPath(g, 'M280 560H390V670Q335 710 280 670Z', skin); pvPath(g, 'M215 420Q215 270 335 270Q455 270 455 430Q450 590 335 600Q220 590 215 420Z', skin);
    pvPath(g, 'M196 450Q170 230 335 226Q500 232 474 450Q462 360 400 340Q290 360 230 345Q206 380 196 450Z', '#26241F');
    pvPath(g, 'M286 436h30M366 436h30', 'none', { stroke: '#2A2824', 'stroke-width': 10, 'stroke-linecap': 'round' }); pvPath(g, 'M300 530Q338 560 378 528Q340 540 300 530Z', '#3A3631');
    pvPath(g, 'M490 60L690 20L800 250L600 300Z', tint || book); pvPath(g, 'M490 60L470 76L582 318L600 300Z', '#8B867C'); pvPath(g, 'M540 96L680 68M556 130L700 101', 'none', { stroke: tint ? 'rgba(255,255,255,.7)' : '#77726A', 'stroke-width': 8 });
  };
  const backdrop = g => { pvRect(g, 0, 0, W, H, '#A9A69F'); for (let i = 0; i < 9; i++) pvRect(g, i * 130 - 20, 120, 90, 640, i % 2 ? '#8F8C85' : '#BCB9B2'); pvRect(g, 0, 760, W, 24, '#6F6C66'); for (let i = 0; i < 6; i++) pvRect(g, i * 200 - 10, 820, 150, 560, i % 2 ? '#9A978F' : '#84817A'); };
  const headline = (g, y, size, fill, lines = ['KEEP', 'IT', 'OPEN']) => lines.forEach((l, i) => T(g, 60, y + i * size * .88, l, size, { fill, 'letter-spacing': -size * .03 }));

  /* ---------- Lesson 4.1 ---------- */
  const worn = (svg, cut) => { // a speckled, scuffed mask: white keeps, black wears away
    const id = pvId('pvw'), fid = pvId('pvf'), d = S('defs', {}, svg), f = S('filter', { id: fid, x: 0, y: 0, width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' }, d);
    S('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.012 0.035', numOctaves: 5, seed: 8 }, f); S('feColorMatrix', { type: 'matrix', values: '1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1' }, f);
    const c = S('feComponentTransfer', {}, f); ['R', 'G', 'B'].forEach(k => S('feFunc' + k, { type: 'linear', slope: 14, intercept: cut }, c));
    const m = S('mask', { id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, d); pvRect(m, 0, 0, W, H, '#fff', { filter: `url(#${fid})` });
    return { mask: `url(#${id})`, filter: `url(#${fid})` };
  };
  const word = g => headline(g, 590, 345, PV_INK, ['NOT', 'TWO', 'DAYS']);
  LAB_PREVIEWS['4-1:P1'] = [
    { label: 'Guides', w: 1125, h: 1725, note: 'The whole file is 11.25 × 17.25 in. Red: the trim edge, 0.125 in from the edge of the file. Blue: the safe area, half an inch inside the trim. The gray strip outside the trim is bleed and gets cut off.', draw: s => { pvBoard(s, 0, 0, 1125, 1725); pvRect(s, 0, 0, 1125, 1725, '#DAD7D0'); pvRect(s, 12.5, 12.5, 1100, 1700, '#fff', { stroke: '#D8432E', 'stroke-width': 5 }); pvRect(s, 62.5, 62.5, 1000, 1600, 'none', { stroke: '#2F6FED', 'stroke-width': 4, 'stroke-dasharray': '18 12' }); } },
    { label: 'Type placed', w: 1125, h: 1725, note: 'The word arrives from Illustrator as a linked Smart Object and stays inside the safe area. The flat red background runs past the trim into the bleed, so no white sliver shows after cutting.', draw: s => { pvBoard(s, 0, 0, 1125, 1725); pvRect(s, 0, 0, 1125, 1725, RED); pvRect(s, 12.5, 12.5, 1100, 1700, 'none', { stroke: '#fff', 'stroke-width': 3, 'stroke-dasharray': '10 10' }); headline(pvG(s, 'translate(20 60)'), 420, 320, '#fff'); } }
  ];
  LAB_PREVIEWS['4-1:P2'] = [
    { label: 'Three stages', ...box(3), note: 'Left: clean type. Middle: the texture inside the layer mask, where black wears the type away. Right: the result. Every letter is still easy to recognize, and Shift-clicking the mask brings the clean type back.', draw: s => row(s, [['Clean', g => word(g)], ['The mask', g => pvRect(g, 0, 0, W, H, '#fff', { filter: worn(g, -5.2).filter })], ['Result', g => { const k = pvG(g); k.setAttribute('mask', worn(g, -5.2).mask); word(k); }]]) },
    { label: 'How much is enough?', ...box(3), note: 'Light wear suggests use. Medium suggests a photocopy passed from hand to hand. Heavy starts to cost legibility. Pick the amount that fits the message, then back off a little.', draw: s => row(s, [['Light', -4.2], ['Medium', -5.4], ['Too heavy', -6.8]].map(([l, c]) => [l, g => { const k = pvG(g); k.setAttribute('mask', worn(g, c).mask); word(k); }])) }
  ];

  /* ---------- Lesson 5.2 ---------- */
  const inks = (g, mult, dx = 0) => { pvRect(g, 0, 0, W, H, PAPER); const st = mult ? 'mix-blend-mode:multiply' : ''; const k = pvG(g); k.setAttribute('style', 'isolation:isolate'); pvRect(k, 0, 0, W, H, PAPER); pvCirc(k, 430, 640, 400, '#F0583A', { style: st }); pvPath(k, 'M300 520L980 380V1180L300 1320Z', '#2BA3A0', { style: st, transform: `translate(${dx} ${dx / 2})` }); };
  LAB_PREVIEWS['5-2:P1'] = [
    { label: 'Normal vs Multiply', ...box(3), note: 'Left: in Normal mode the top shape simply hides the one below. Middle: with both on Multiply, the overlap becomes a third color, dark enough for a headline. Right: one ink shifted, the way a real two-color print often lands. Type and thin outlines suffer most.', draw: s => row(s, [['Normal', g => inks(g, false)], ['Multiply', g => inks(g, true)], ['Misregistered', g => inks(g, true, 34)]]) }
  ];

  /* ---------- Lesson 10.2 ---------- */
  const montage = (g, color) => {
    pvRect(g, 0, 0, W, H, color ? PAPER : '#E8E4DB'); if (color) pvPath(g, `M0 ${H}L${W} 420V${H}Z`, RED);
    const k = pvG(g, 'translate(150 330) rotate(6 400 700) scale(1.18)'); person(k, color ? RED : null);
    [[90, 1490, .34], [300, 1530, .3], [760, 1500, .34], [930, 1540, .3]].forEach(([x, y, c], i) => { const m = pvG(g, `translate(${x - 110} ${y - 250}) scale(${c})`); m.setAttribute('opacity', 1); person(m); });
  };
  LAB_PREVIEWS['10-2:P1'] = [
    { label: 'Photo and cut-out', ...box(2), note: 'Left: the original, with a busy background. Right: Select Subject plus a cleaned-up mask. The checkerboard means transparent: the background is hidden, not deleted.', draw: s => row(s, [['Original', g => { backdrop(g); person(pvG(g, 'translate(200 480)')); }], ['Masked', g => { for (let y = 0; y < 34; y++) for (let x = 0; x < 22; x++) if ((x + y) % 2) pvRect(g, x * 50, y * 50, 50, 50, '#E3E1DC'); person(pvG(g, 'translate(200 480)')); }]]) },
    { label: 'Composed', w: W, h: H, note: 'One figure becomes huge, the crowd stays small, and everything leans on one diagonal. A single black-and-white treatment makes separate photos look like they belong together.', draw: s => { pvBoard(s, 0, 0, W, H); const c = pvG(s); c.setAttribute('clip-path', pvClip(s, 0, 0, W, H)); montage(c, false); } },
    { label: 'Finished poster', w: W, h: H, note: 'One flat color, one headline, one line of details. The red shape repeats the book’s color and the diagonal. The cut edges show, so nobody will take this for a photo of a real event.', draw: s => { pvBoard(s, 0, 0, W, H); const c = pvG(s); c.setAttribute('clip-path', pvClip(s, 0, 0, W, H)); montage(c, true); T(c, 56, 200, 'KEEP IT', 190, { fill: NAVY, 'letter-spacing': -6 }); T(c, 56, 365, 'OPEN', 190, { fill: NAVY, 'letter-spacing': -6 }); pvRect(c, 0, 1590, W, 110, NAVY); T(c, 56, 1662, 'March: Tuesday, April 20, 5 p.m. · Wren Street Library', 37, { fill: '#fff', 'font-weight': 700 }); } }
  ];

  /* halftone: darkness (0–1) of a simple portrait at a point in an 1100 × 1700 space */
  const dark = (x, y) => {
    const el = (cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2, sh = Math.max(0, Math.min(1, (x - 280) / 560));
    const eye = el(450, 780, 48, 22) < 1 || el(650, 780, 48, 22) < 1, mouth = el(550, 985, 95, 24) < 1, nose = el(570, 880, 22, 60) < 1;
    const face = el(550, 800, 255, 345) < 1, hair = el(550, 660, 320, 330) < 1, neck = Math.abs(x - 550) < 110 && y > 1080 && y < 1290, body = el(550, 1760, 520, 540) < 1;
    if (face && !(y < 620 + (x - 550) * .12)) return eye || mouth ? .92 : nose ? .3 + sh * .25 : .05 + sh * .34;
    if (hair) return .95; if (neck) return .45 + sh * .35; if (body) return .62 + sh * .3; return .1 + .12 * (y / 1700);
  };
  const dots = (g, step, color, x0 = -step) => { const r = Math.SQRT1_2 * step; let d = ''; for (let v = x0; v < H + step; v += r) { const o = Math.round(v / r) % 2 ? r : 0; for (let u = x0; u < W + step; u += 2 * r) { const a = dark(u + o, v), q = Math.sqrt(a) * r * 1.12; if (q > .8) d += `M${(u + o - q).toFixed(1)} ${v.toFixed(1)}a${q.toFixed(1)} ${q.toFixed(1)} 0 1 0 ${(2 * q).toFixed(1)} 0a${q.toFixed(1)} ${q.toFixed(1)} 0 1 0 ${(-2 * q).toFixed(1)} 0`; } } pvPath(g, d, color); };
  const gray = g => { const p = 10; for (let y = 0; y < H; y += p) for (let x = 0; x < W; x += p) { const v = Math.round(255 * (1 - dark(x + p / 2, y + p / 2) * .92)); pvRect(g, x, y, p, p, `rgb(${v},${v},${v})`, { 'shape-rendering': 'crispEdges' }); } };
  LAB_PREVIEWS['10-2:P2'] = [
    { label: 'Gray to dots', ...box(3), note: 'Left: the high-contrast grayscale. Middle: a fine screen keeps the detail. Right: a coarse screen looks bolder and works better from a distance. Squint, or stand back from your monitor, and the dots turn into gray again.', draw: s => row(s, [['Grayscale', gray], ['Finer dots', g => dots(g, 22, PV_INK)], ['Coarser dots', g => dots(g, 42, PV_INK)]]) },
    { label: 'In the poster', w: W, h: H, note: 'Dots colored with a clipped Solid Color layer on Screen, set to Multiply over flat paper. Only two inks, and even a low-resolution photo can work this way.', draw: s => { pvBoard(s, 0, 0, W, H); const c = pvG(s); c.setAttribute('clip-path', pvClip(s, 0, 0, W, H)); pvRect(c, 0, 0, W, H, '#F7C948'); const p = pvG(c, 'translate(150 120) scale(.86)'); p.setAttribute('clip-path', pvClip(c, -200, -160, 1500, 1640)); dots(p, 34, NAVY, -220); pvRect(c, 0, 1330, W, 370, NAVY); T(c, 56, 1490, 'SEVEN DAYS.', 136, { fill: '#F7C948', 'letter-spacing': -5 }); T(c, 56, 1640, 'NOT TWO.', 136, { fill: '#fff', 'letter-spacing': -5 }); } }
  ];

  /* ---------- Lesson 12.2 ---------- */
  const key = (g, x, y, k) => person(pvG(g, `translate(${x} ${y}) scale(${k})`), RED);
  LAB_PREVIEWS['12-2:P1'] = [
    { label: 'Recomposed, not cropped', raw: true, w: 3900, h: 2040, note: 'One KEY Smart Object on three artboards. Each layout is recomposed: the figure moves and scales, the headline keeps its style, and the colors stay the same. In the story, text avoids the top and bottom, where the app’s buttons sit.', draw: s => {
      const bd = (x, w, hh, label, fn) => { pvBoard(s, x, 90, w, hh); lbl(s, x, 66, label); const c = pvG(s); c.setAttribute('clip-path', pvClip(s, x, 90, w, hh)); const g = pvG(c, `translate(${x} 90)`); pvRect(g, 0, 0, w, hh, PAPER); fn(g); };
      bd(20, 1080, 1350, 'Feed 1080 × 1350', g => { pvPath(g, 'M0 1130L1080 520V1350H0Z', NAVY); key(g, 330, 270, .98); T(g, 60, 220, 'KEEP IT', 190, { fill: NAVY, 'letter-spacing': -6 }); T(g, 60, 385, 'OPEN', 190, { fill: NAVY, 'letter-spacing': -6 }); T(g, 60, 1290, 'Tue, April 20, 5 p.m.', 54, { fill: '#fff' }); });
      bd(1200, 1080, 1920, 'Story 1080 × 1920', g => { pvPath(g, 'M0 1920L1080 900V1920Z', NAVY); key(g, 200, 800, 1.06); T(g, 60, 450, 'KEEP IT', 220, { fill: NAVY, 'letter-spacing': -7 }); T(g, 60, 640, 'OPEN', 220, { fill: NAVY, 'letter-spacing': -7 }); pvRect(g, 0, 0, 1080, 220, 'rgba(47,111,237,.16)'); pvRect(g, 0, 1600, 1080, 320, 'rgba(47,111,237,.3)'); T(g, 60, 725, 'Tue, April 20, 5 p.m.', 54, { fill: NAVY }); });
      bd(2380, 1480, 617, 'Web hero 1920 × 800 (shown smaller)', g => { pvPath(g, 'M620 617L1480 130V617Z', NAVY); key(g, 860, 40, .8); T(g, 60, 280, 'KEEP IT', 150, { fill: NAVY, 'letter-spacing': -5 }); T(g, 60, 412, 'OPEN', 150, { fill: NAVY, 'letter-spacing': -5 }); T(g, 60, 500, 'Tue, April 20, 5 p.m.', 44, { fill: NAVY }); });
      pvText(s, 2380, 900, 'Blue bands: keep text out of these areas.', 44, { fill: '#55535A' });
    } }
  ];
})();
