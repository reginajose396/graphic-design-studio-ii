/* Check-your-work examples for the core exercises, Modules 7–12. Uses EXP from previews-ex1.js. */
'use strict';
(() => {
  const { T, grid, box, SERIF, SANS } = EXP;
  const STK = (w = 8) => ({ fill: 'none', stroke: PV_INK, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const ORANGE = '#D9622B', CREAM = '#F6EFE2', BROWN = '#5A3B24', NAVY = '#1F3A5F', GOLD = '#F2B544';

  /* ── Module 7 ── */
  const shelter = [
    /* literal */ [g => pvPath(g, 'M30 100L100 40L170 100V170H30Z', 'none', STK(5)), g => pvPath(g, 'M20 170L100 40L180 170Z M100 40V170', 'none', STK(5)), g => { pvPath(g, 'M30 90L100 50L170 90V170H30Z', 'none', STK(5)); pvPath(g, 'M130 70V40H150V82', 'none', STK(5)); }, g => pvPath(g, 'M20 170A80 80 0 0 1 180 170Z M80 170V135A20 20 0 0 1 120 135V170', 'none', STK(5)), g => pvPath(g, 'M20 60H180 M40 60V170 M160 60V170 M40 130H160', 'none', STK(5)), g => pvPath(g, 'M20 110L100 30L180 110 M45 90V170H155V90', 'none', STK(5))],
    /* metaphor */ [g => pvPath(g, 'M20 100A80 70 0 0 1 180 100Q160 85 140 100Q120 85 100 100Q80 85 60 100Q40 85 20 100Z M100 100V165Q100 180 85 175', 'none', STK(5)), g => pvPath(g, 'M30 80Q30 170 100 170Q170 170 170 80 M60 80Q60 140 100 140Q140 140 140 80', 'none', STK(5)), g => { pvPath(g, 'M30 120Q100 180 170 120Q100 150 30 120Z', 'none', STK(5)); [70, 100, 130].forEach(x => pvCirc(g, x, 110, 12, 'none', STK(4))); }, g => pvPath(g, 'M100 100m0 0a10 10 0 0 1 20 0a30 30 0 0 1-60 0a50 50 0 0 1 100 0a70 70 0 0 1-140 0', 'none', STK(5)), g => { pvCirc(g, 100, 80, 60, 'none', STK(5)); pvPath(g, 'M100 140V180 M70 180H130', 'none', STK(5)); }, g => pvPath(g, 'M20 60Q60 40 100 60T180 60V150Q140 130 100 150T20 150Z', 'none', STK(5))],
    /* abstract */ [g => { pvPath(g, 'M30 130A70 70 0 0 1 170 130', 'none', STK(6)); pvCirc(g, 100, 130, 14); }, g => { pvPath(g, 'M30 110L100 40L170 110', 'none', STK(6)); pvCirc(g, 100, 130, 22); }, g => { [0, 1, 2].forEach(i => pvPath(g, `M${30 + i * 20} 160A${70 - i * 20} ${70 - i * 20} 0 0 1 ${170 - i * 20} 160`, 'none', STK(5))); }, g => { pvPath(g, 'M30 40V160H170V40', 'none', STK(6)); pvCirc(g, 100, 110, 16); }, g => { pvRect(g, 40, 40, 120, 120, 'none', STK(5)); pvRect(g, 80, 90, 40, 40); }, g => { pvPath(g, 'M20 100L100 30L180 100', 'none', STK(6)); pvPath(g, 'M50 130L100 90L150 130', 'none', STK(6)); pvCirc(g, 100, 160, 10); }],
    /* letter */ [g => T(g, 100, 170, 'S', 150, { 'text-anchor': 'middle', 'font-weight': 700 }), g => { pvPath(g, 'M30 80L100 30L170 80', 'none', STK(6)); T(g, 100, 180, 's', 130, { 'text-anchor': 'middle', 'font-family': SERIF }); }, g => { T(g, 100, 175, 'H', 140, { 'text-anchor': 'middle', 'font-weight': 700 }); pvPath(g, 'M30 60L100 15L170 60', 'none', STK(6)); }, g => T(g, 100, 150, 'shelter', 46, { 'text-anchor': 'middle', 'font-family': SERIF, 'font-style': 'italic' }), g => { T(g, 100, 170, 'A', 170, { 'text-anchor': 'middle', 'font-weight': 300 }); pvCirc(g, 100, 145, 10, ORANGE); }, g => { T(g, 100, 170, 'n', 170, { 'text-anchor': 'middle', 'font-weight': 700 }); pvCirc(g, 100, 145, 10, ORANGE); }],
    /* negative space */ [g => pvRect(g, 30, 30, 140, 140, PV_INK, { mask: pvMask(g, c => pvPath(c, 'M60 110L100 70L140 110V150H60Z')) }), g => pvCirc(g, 100, 100, 75, PV_INK, { mask: pvMask(g, c => pvPath(c, 'M55 120L100 75L145 120Z')) }), g => pvPath(g, 'M100 20L180 100L100 180L20 100Z', PV_INK, { mask: pvMask(g, c => pvRect(c, 80, 100, 40, 50)) }), g => pvPath(g, 'M30 170V100Q30 40 100 40Q170 40 170 100V170Z', PV_INK, { mask: pvMask(g, c => pvCirc(c, 100, 120, 25)) }), g => { pvRect(g, 30, 30, 65, 140); pvRect(g, 105, 30, 65, 140); }, g => pvRect(g, 30, 50, 140, 120, PV_INK, { mask: pvMask(g, c => pvPath(c, 'M100 70A45 45 0 0 1 100 160A45 45 0 0 1 100 70Z M100 90A25 25 0 0 0 100 140Z')) })]
  ];
  LAB_PREVIEWS['ex:7:0'] = [{
    label: '30 sketches', raw: true, w: 1640, h: 1160,
    note: 'The concept here is “shelter”: six sketches for each approach (literal, metaphor, abstract, letter-based, negative space), drawn fast and rough. The orange rings mark three favorites. Real pencil sketches will be messier, and that’s fine.',
    draw: s => {
      pvRect(s, 0, 0, 1640, 1160, '#FBFAF6');
      ['Literal', 'Metaphor', 'Abstract', 'Letter', 'Negative'].forEach((r, ri) => {
        T(s, 20, 120 + ri * 220, r, 34, { fill: '#77777D', 'font-weight': 600 });
        shelter[ri].forEach((fn, ci) => { const x = 220 + ci * 230, y = 30 + ri * 220; pvRect(s, x, y, 200, 200, '#fff', { stroke: PV_LINE, 'stroke-width': 2 }); fn(pvG(s, `translate(${x} ${y})`)); });
      });
      [[1, 0], [2, 3], [4, 1]].forEach(([r, c]) => pvCirc(s, 320 + c * 230, 130 + r * 220, 118, 'none', { stroke: ORANGE, 'stroke-width': 8 }));
    }
  }];

  const icons = {
    book: g => pvPath(g, 'M24 12C18 8 10 8 5 10V38C10 36 18 36 24 40C30 36 38 36 43 38V10C38 8 30 8 24 12Z M24 12V40', 'none', STK(2)),
    clock: g => { pvCirc(g, 24, 24, 18, 'none', STK(2)); pvPath(g, 'M24 14V24L31 29', 'none', STK(2)); },
    search: g => { pvCirc(g, 21, 21, 13, 'none', STK(2)); pvPath(g, 'M30.5 30.5L41 41', 'none', STK(2)); },
    calendar: g => { pvRect(g, 7, 10, 34, 31, 'none', Object.assign(STK(2), { rx: 4 })); pvPath(g, 'M7 19H41 M16 6V13 M32 6V13', 'none', STK(2)); },
    wifi: g => { pvPath(g, 'M6 18Q24 2 42 18 M12 25Q24 14 36 25 M18 32Q24 27 30 32', 'none', STK(2)); pvCirc(g, 24, 38, 2.5); },
    person: g => { pvCirc(g, 24, 15, 8, 'none', STK(2)); pvPath(g, 'M9 41Q9 27 24 27Q39 27 39 41', 'none', STK(2)); },
    pin: g => { pvPath(g, 'M24 43C24 43 10 29 10 19A14 14 0 0 1 38 19C38 29 24 43 24 43Z', 'none', STK(2)); pvCirc(g, 24, 19, 5, 'none', STK(2)); },
    laptop: g => { pvRect(g, 10, 10, 28, 20, 'none', Object.assign(STK(2), { rx: 3 })); pvPath(g, 'M4 37H44', 'none', STK(2)); }
  };
  const iconAt = (s, name, x, y, size) => icons[name](pvG(s, `translate(${x} ${y}) scale(${size / 48})`));
  LAB_PREVIEWS['ex:7:1'] = [
    { label: 'The family', raw: true, w: 1680, h: 760, note: 'Eight icons for a fictional library service. Shared rules make them a family: a 48-unit grid, 2-unit strokes, round ends and joins, outline only, similar visual size. If one looks heavier or bigger than the rest, fix it.', draw: s => { pvRect(s, 0, 0, 1680, 760, '#fff'); Object.keys(icons).forEach((k, i) => { const x = 60 + (i % 4) * 410, y = 40 + Math.floor(i / 4) * 360; iconAt(s, k, x + 60, y, 240); T(s, x + 180, y + 310, k, 32, { fill: '#77777D', 'text-anchor': 'middle' }); }); } },
    { label: 'Rules sheet', raw: true, w: 1600, h: 900, note: 'Document the rules so someone else could draw a ninth icon: the grid with a 2-unit safe margin, the keylines (circle and square) that keep sizes even, stroke weight, corners, caps.', draw: s => {
      pvRect(s, 0, 0, 1600, 900, '#fff'); const k = 16, ox = 60, oy = 60;
      for (let i = 0; i <= 48; i += 2) { pvLine(s, ox + i * k, oy, ox + i * k, oy + 768, i % 8 ? '#EEE' : '#DDD', 1); pvLine(s, ox, oy + i * k, ox + 768, oy + i * k, i % 8 ? '#EEE' : '#DDD', 1); }
      pvRect(s, ox + 2 * k, oy + 2 * k, 44 * k, 44 * k, 'none', { stroke: PV_GUIDE, 'stroke-width': 2, 'stroke-dasharray': '10 8' });
      pvCirc(s, ox + 24 * k, oy + 24 * k, 20 * k, 'none', { stroke: '#2F6FED', 'stroke-width': 2 }); pvRect(s, ox + 6 * k, oy + 6 * k, 36 * k, 36 * k, 'none', { stroke: '#2F6FED', 'stroke-width': 2 });
      iconAt(s, 'pin', ox, oy, 768);
      ['Grid: 48 × 48 units', 'Safe area: 2 units in from each edge', 'Stroke: 2 units, round caps and joins', 'Corners: 3–4 unit radius', 'Style: outline only, no fills', 'Keylines: circle Ø40, square 36'].forEach((t, i) => T(s, 900, 140 + i * 70, t, 34));
    } }
  ];

  const bookDetail = g => { icons.book(g); [16, 20, 24, 28].forEach(y => { pvPath(g, `M9 ${y}Q15 ${y - 2} 20 ${y + 1}`, 'none', STK(0.7)); pvPath(g, `M28 ${y + 1}Q33 ${y - 2} 39 ${y}`, 'none', STK(0.7)); }); pvPath(g, 'M24 40V45L26 43L28 45V40', 'none', STK(0.7)); };
  const bookSimple16 = g => pvPath(g, 'M24 13C18 9 11 9 6 11V38C11 36 18 36 24 40C30 36 37 36 42 38V11C37 9 30 9 24 13Z M24 13V40', 'none', STK(4));
  LAB_PREVIEWS['ex:7:2'] = [{
    label: 'Before and after', raw: true, w: 1500, h: 860,
    note: 'Shown at the true size ratios (128, 48, 24, 16 px), enlarged together. Top: the detailed version: page lines and the bookmark turn to gray fuzz at 24 and 16 px. Bottom: the fix: details removed and the stroke thickened for the small sizes, so it stays crisp.',
    draw: s => {
      pvRect(s, 0, 0, 1500, 860, '#fff'); const k = 2.4;
      [[40, 'Before', bookDetail, bookDetail], [450, 'After', icons.book, bookSimple16]].forEach(([y, l, big, small]) => {
        T(s, 30, y + 40, l, 34, { fill: '#77777D', 'font-weight': 600 });
        let x = 220; [128, 48, 24, 16].forEach(px => { const sz = px * k; (px <= 24 ? small : big)(pvG(s, `translate(${x} ${y + (128 * k - sz) / 3}) scale(${sz / 48})`)); T(s, x + sz / 2, y + 350, px + ' px', 26, { fill: '#77777D', 'text-anchor': 'middle' }); x += sz + 70; });
      });
    }
  }];

  /* ── Module 8 ── Ember & Oat (fictional bakery) */
  const grain = (c, cx, cy, s = 1, rot = -30) => S('ellipse', { cx, cy, rx: 34 * s, ry: 88 * s, transform: `rotate(${rot} ${cx} ${cy})` }, c);
  const mark = (g, cx, cy, r, fill = ORANGE, cut = true) => pvCirc(g, cx, cy, r, fill, cut ? { mask: pvMask(g, c => grain(c, cx, cy, r / 160)) } : {});
  const word = (g, x, y, size, fill = PV_INK, anchor = 'start') => pvText(g, x, y, 'Ember & Oat', size, { 'font-family': SERIF, 'font-weight': 700, fill, 'text-anchor': anchor });
  LAB_PREVIEWS['ex:8:0'] = [{
    label: 'Research board', raw: true, w: 2000, h: 1150,
    note: 'Client: Ember & Oat, a fictional neighborhood bakery. Left: the competitor table (names made up here; yours will list real businesses). The pattern jumps out: almost everyone uses brown, script type and a wheat stalk. Right: the positioning statement and a mood board of textures, colors and type, with no logos.',
    draw: s => {
      pvRect(s, 0, 0, 2000, 1150, '#fff');
      T(s, 40, 70, 'Competitor audit', 40, { 'font-weight': 700 });
      const cols = ['Name', 'Colors', 'Type', 'Symbol'], X = [40, 330, 560, 780];
      cols.forEach((c, i) => T(s, X[i], 140, c, 28, { fill: '#77777D', 'font-weight': 600 }));
      const rows = [['Bakery A', ['#6B4226', '#E9D8B4'], 'script', 'wheat'], ['Bakery B', ['#7A4B2A', '#F3E6C8'], 'script', 'wheat'], ['Bakery C', ['#2E2E2E', '#C9A227'], 'serif', 'rolling pin'], ['Bakery D', ['#5C3A1E', '#EADBC8'], 'script', 'wheat'], ['Bakery E', ['#8B5A2B', '#FFF4E0'], 'script', 'none'], ['Bakery F', ['#A0522D', '#F5DEB3'], 'sans', 'wheat'], ['Bakery G', ['#4E342E', '#D7CCC8'], 'script', 'chef hat']];
      rows.forEach((r, i) => { const y = 200 + i * 90; pvLine(s, 40, y - 45, 1000, y - 45, '#E5E1DA', 2); T(s, X[0], y, r[0], 30); r[1].forEach((c, j) => pvRect(s, X[1] + j * 70, y - 34, 56, 44, c, { stroke: '#ccc', 'stroke-width': 1 })); T(s, X[2], y, r[2], 30, { fill: r[2] === 'script' ? '#B3261E' : PV_INK }); T(s, X[3], y, r[3], 30, { fill: r[3] === 'wheat' ? '#B3261E' : PV_INK }); });
      T(s, 40, 880, 'Pattern: brown + script + wheat. Avoid, or break on purpose.', 30, { 'font-style': 'italic', fill: '#B3261E' });
      T(s, 40, 980, 'Positioning:', 30, { 'font-weight': 700 });
      pvText(s, 40, 1040, '“Ember & Oat is the only bakery on the east side', 34, { 'font-family': SERIF }); pvText(s, 40, 1090, 'that bakes in a wood-fired oven before dawn.”', 34, { 'font-family': SERIF });
      T(s, 1100, 70, 'Mood board', 40, { 'font-weight': 700 });
      const mb = [[ORANGE], ['#2B2522'], [CREAM], ['#8C5A3C']];
      mb.forEach(([c], i) => pvRect(s, 1100 + i * 215, 110, 195, 195, c));
      pvRect(s, 1100, 330, 410, 300, '#3A2A22'); for (let i = 0; i < 14; i++) pvCirc(s, 1160 + (i * 97) % 340, 380 + (i * 53) % 220, 10 + (i % 4) * 8, ['#F28C38', '#FFB347', ORANGE][i % 3], { opacity: 0.85 });
      pvRect(s, 1530, 330, 425, 300, '#E9DDC6'); for (let i = 0; i < 40; i++) S('ellipse', { cx: 1560 + (i * 41) % 380, cy: 360 + (i * 29) % 250, rx: 6, ry: 14, fill: '#B89B6A', transform: `rotate(${i * 37} ${1560 + (i * 41) % 380} ${360 + (i * 29) % 250})` }, s);
      T(s, 1110, 600, 'fire', 26, { fill: '#fff' }); T(s, 1540, 600, 'grain', 26, { fill: '#5A3B24' });
      pvRect(s, 1100, 660, 855, 440, '#FBFAF6', { stroke: '#E5E1DA', 'stroke-width': 2 });
      pvText(s, 1140, 790, 'Aa  Bold serif', 76, { 'font-family': SERIF, 'font-weight': 700 }); T(s, 1140, 890, 'Aa  Plain sans for details', 52); T(s, 1140, 1000, 'warm · early · hand-made · not fussy', 34, { fill: '#77777D', 'font-style': 'italic' });
    }
  }];

  const thumbs = [
    (g, v) => mark(g, 60, 60, 40 + v * 3), (g, v) => { pvRect(g, 15, 50, 90, 12 + v * 2); pvRect(g, 15, 72 + v * 2, 60, 6, '#999'); },
    (g, v) => T(g, 60, 85, v % 2 ? 'EO' : 'E&O', v % 2 ? 60 : 44, { 'text-anchor': 'middle', 'font-family': SERIF, 'font-weight': 700 }),
    (g, v) => { pvCirc(g, 60, 60, 48, 'none', STK(4)); pvCirc(g, 60, 60, 36, 'none', STK(2)); pvRect(g, 35, 55, 50, 10); },
    (g, v) => { pvPath(g, `M15 95Q60 ${20 + v * 6} 105 95Z`); grain(pvG(g), 60, 50, 0.25, v * 15); },
    (g, v) => { for (let i = 0; i < 3; i++) pvPath(g, `M${30 + i * 25} 100Q${20 + i * 25} 60 ${40 + i * 25} ${30 + v * 3}`, 'none', STK(4)); }
  ];
  LAB_PREVIEWS['ex:8:1'] = [{
    label: 'Three sheets', raw: true, w: 2000, h: 900,
    note: 'Twenty quick thumbnails per concept direction, mixing symbols, wordmarks, monograms and badges. Speed beats polish here. Orange rings: the three strongest per sheet, the ones that still read from across the room.',
    draw: s => ['Concept: fire', 'Concept: grain', 'Concept: dawn'].forEach((l, si) => {
      const ox = si * 680; T(s, ox + 10, 50, l, 34, { 'font-weight': 600, fill: '#55535A' }); pvRect(s, ox, 70, 640, 810, '#FBFAF6', { stroke: PV_LINE, 'stroke-width': 3 });
      for (let i = 0; i < 20; i++) { const x = ox + 20 + (i % 4) * 155, y = 90 + Math.floor(i / 4) * 155; pvRect(s, x, y, 140, 140, '#fff', { stroke: '#D8D4CC', 'stroke-width': 2 }); thumbs[(i + si * 2) % thumbs.length](pvG(s, `translate(${x + 10} ${y + 10})`), i % 5); }
      [2, 9, 15].forEach(i => pvCirc(s, ox + 90 + (i % 4) * 155, 160 + Math.floor(i / 4) * 155, 80, 'none', { stroke: ORANGE, 'stroke-width': 6 }));
    })
  }];

  LAB_PREVIEWS['ex:8:2'] = [
    { label: 'Lockups', raw: true, w: 1800, h: 700, note: 'Primary lockup (symbol beside the name) and secondary (stacked). The gap between symbol and name is measured in a unit from the logo itself, here the width of the grain cut-out, so it can be rebuilt exactly.', draw: s => {
      pvRect(s, 0, 0, 1800, 700, '#fff'); T(s, 40, 60, 'Primary', 30, { fill: '#77777D' }); mark(s, 200, 330, 150); word(s, 400, 370, 120);
      pvRect(s, 350, 240, 50, 180, 'none', { stroke: PV_GUIDE, 'stroke-width': 2, 'stroke-dasharray': '8 6' }); T(s, 340, 460, 'gap = grain width', 22, { fill: PV_GUIDE });
      T(s, 1360, 60, 'Secondary (stacked)', 30, { fill: '#77777D' }); mark(s, 1560, 270, 140); word(s, 1560, 530, 66, PV_INK, 'middle');
    } },
    { label: 'Tests', raw: true, w: 1800, h: 760, note: 'One-color black, reversed white on near-black, on top of a busy photo, and at 16 px. The grain cut-out is a real hole, so it works on any background. At 16 px only the symbol is used; the name would be unreadable.', draw: s => {
      const cell = (x, l, bg, f) => { T(s, x, 50, l, 28, { fill: '#77777D' }); f(pvG(s, `translate(${x} 80)`), bg); };
      cell(0, 'One color', '#fff', g => { pvRect(g, 0, 0, 420, 420, '#fff', { stroke: PV_LINE, 'stroke-width': 3 }); mark(g, 210, 170, 110, PV_INK); word(g, 210, 360, 46, PV_INK, 'middle'); });
      cell(460, 'Reversed', '#000', g => { pvRect(g, 0, 0, 420, 420, '#1E1B19'); mark(g, 210, 170, 110, '#fff'); word(g, 210, 360, 46, '#fff', 'middle'); });
      cell(920, 'On a photo', '', g => { g.setAttribute('clip-path', pvClip(g, 0, 0, 420, 420)); pvRect(g, 0, 0, 420, 420, '#7A5236'); for (let i = 0; i < 18; i++) pvCirc(g, (i * 83) % 420, (i * 59) % 420, 30 + (i % 5) * 14, ['#A8743F', '#5E3B22', '#C99A5C', '#3E2716'][i % 4]); mark(g, 210, 170, 110, CREAM); pvRect(g, 0, 315, 420, 70, 'rgba(30,20,10,.6)'); word(g, 210, 360, 46, CREAM, 'middle'); });
      cell(1380, 'At 16 px', '', g => { pvRect(g, 0, 0, 420, 420, '#fff', { stroke: PV_LINE, 'stroke-width': 3 }); mark(g, 120, 210, 8); mark(g, 280, 210, 48); T(g, 120, 300, '16 px', 22, { fill: '#77777D', 'text-anchor': 'middle' }); T(g, 280, 300, 'zoomed', 22, { fill: '#77777D', 'text-anchor': 'middle' }); });
      T(s, 0, 620, 'Fix anything that breaks: here the grain was made wider so the hole doesn’t close up at small sizes.', 30, { fill: '#55535A' });
    } }
  ];

  /* ── Module 9 ── */
  const pat = (svg, w, hh, fn, scale = 1) => { const id = pvId('pvp'), d = S('defs', {}, svg), p = S('pattern', { id, width: w, height: hh, patternUnits: 'userSpaceOnUse', patternTransform: `scale(${scale})` }, d); fn(p); return `url(#${id})`; };
  const geo = p => { pvRect(p, 0, 0, 160, 160, CREAM); pvPath(p, 'M0 160L80 80L160 160Z', NAVY); pvCirc(p, 80, 30, 18, ORANGE); pvCirc(p, 0, 30, 8, NAVY); pvCirc(p, 160, 30, 8, NAVY); };
  const org = p => { pvRect(p, 0, 0, 240, 240, '#EEF3E6'); [[60, 60, 20], [180, 150, -40], [-60, 60, 20], [300, 60, 20], [60, 300, 20], [180, -90, -40], [180, 390 - 240, -40]].forEach(([x, y, r]) => pvPath(p, `M${x} ${y - 55}Q${x + 40} ${y} ${x} ${y + 55}Q${x - 40} ${y} ${x} ${y - 55}Z`, '#5D8F42', { transform: `rotate(${r} ${x} ${y})` })); [[120, 210], [0, 120], [240, 120]].forEach(([x, y]) => pvCirc(p, x, y, 14, '#C2A878')); };
  const typo = p => { pvRect(p, 0, 0, 200, 200, '#fff'); T(p, 30, 90, 'a', 90, { 'font-family': SERIF, fill: NAVY }); T(p, 120, 190, '&', 80, { 'font-family': SERIF, fill: ORANGE, transform: 'rotate(-15 140 160)' }); };
  const fill = (g, url, w = 1080, hh = 1080) => pvRect(g, 0, 0, w, hh, url);
  LAB_PREVIEWS['ex:9:0'] = [
    { label: 'Three patterns', ...box(3, 3), note: 'Geometric (triangles and dots on a grid), organic (leaves crossing the tile edges), typographic (letters as motifs). None of them shows a visible seam where one tile meets the next.', draw: s => grid(s, [['Geometric', g => fill(g, pat(s, 160, 160, geo))], ['Organic', g => fill(g, pat(s, 240, 240, org))], ['Typographic', g => fill(g, pat(s, 200, 200, typo))]], 3) },
    { label: 'Tile edges', ...box(3, 3), note: 'The dashed pink square is one tile. In the organic pattern, leaves cross the edge and continue on the opposite side; that’s what hides the seam. A shape cut off at the edge and not continued is the classic mistake.', draw: s => grid(s, [['Geometric', g => { fill(g, pat(s, 160, 160, geo)); pvRect(g, 320, 320, 160, 160, 'none', { stroke: PV_GUIDE, 'stroke-width': 6, 'stroke-dasharray': '16 10' }); }], ['Organic', g => { fill(g, pat(s, 240, 240, org)); pvRect(g, 240, 240, 240, 240, 'none', { stroke: PV_GUIDE, 'stroke-width': 6, 'stroke-dasharray': '16 10' }); }], ['Typographic', g => { fill(g, pat(s, 200, 200, typo)); pvRect(g, 400, 400, 200, 200, 'none', { stroke: PV_GUIDE, 'stroke-width': 6, 'stroke-dasharray': '16 10' }); }]], 3) },
    { label: 'Two scales', ...box(2, 2), note: 'The organic pattern at 50% and 200%. Check both: some patterns look great large but turn to noise when small, or look sparse and obviously repeated when large.', draw: s => grid(s, [['50%', g => fill(g, pat(s, 240, 240, org, 0.5))], ['200%', g => fill(g, pat(s, 240, 240, org, 2))]], 2) }
  ];

  const grainPat = p => { pvRect(p, 0, 0, 200, 200, CREAM); [[50, 50, -30], [150, 150, 30], [150, 50, 60], [50, 150, -60]].forEach(([x, y, r]) => grain(p, x, y, 0.28, r)); p.querySelectorAll('ellipse').forEach(e => e.setAttribute('fill', ORANGE)); };
  LAB_PREVIEWS['ex:9:1'] = [{
    label: 'From the mark', raw: true, w: 2000, h: 900,
    note: 'The grain-shaped cut-out from the Ember & Oat mark becomes the motif: a pattern, a divider (a row of grains) and a corner frame. Everything feels related to the logo without repeating the whole logo.',
    draw: s => {
      pvRect(s, 0, 0, 2000, 900, '#fff');
      T(s, 40, 60, '1 Extract', 30, { fill: '#77777D' }); mark(s, 220, 300, 160); pvPath(s, 'M400 300H480', 'none', STK(4)); pvPath(s, 'M465 285L485 300L465 315', 'none', STK(4)); const gg = pvG(s); grain(gg, 580, 300, 1, -30).setAttribute('fill', ORANGE);
      T(s, 740, 60, '2 Pattern', 30, { fill: '#77777D' }); pvRect(s, 740, 90, 560, 420, pat(s, 200, 200, grainPat));
      T(s, 1360, 60, '3 Divider', 30, { fill: '#77777D' }); for (let i = 0; i < 9; i++) { const e = grain(pvG(s), 1390 + i * 65, 200, 0.2, 90); e.setAttribute('fill', ORANGE); }
      T(s, 1360, 340, '4 Corner frame', 30, { fill: '#77777D' }); pvRect(s, 1380, 380, 560, 420, CREAM); [[1400, 400, 45], [1920, 400, -45], [1400, 780, -45], [1920, 780, 45]].forEach(([x, y, r]) => { const e = grain(pvG(s), x, y, 0.3, r); e.setAttribute('fill', ORANGE); }); word(s, 1660, 610, 54, BROWN, 'middle');
    }
  }];

  LAB_PREVIEWS['ex:9:2'] = [{
    label: 'Three formats', raw: true, w: 2100, h: 1100,
    note: 'Business card (front and back), a square social post and a tote bag. Same logo, colors, type and grain pattern, adapted to each: the card is small and quiet, the post is bold for a phone screen, the tote is one strong graphic seen from a distance. Cover the logo: they still look like one brand.',
    draw: s => {
      pvRect(s, 0, 0, 2100, 1100, '#EFECE6');
      const card = pvG(s, 'translate(60 120)'); T(s, 60, 90, 'Business card', 30, { fill: '#77777D' });
      pvRect(card, 0, 0, 525, 300, '#fff', { stroke: '#ccc', 'stroke-width': 2 }); mark(card, 70, 70, 36); word(card, 120, 84, 34, BROWN); T(card, 30, 210, 'Rosa Diaz, head baker', 24, { 'font-weight': 600 }); T(card, 30, 245, '12 Ash St · opens 6 am', 22, { fill: '#555' }); T(card, 30, 275, 'hello@emberandoat.example', 22, { fill: '#555' });
      pvRect(card, 0, 340, 525, 300, pat(s, 200, 200, grainPat, 0.6));
      T(s, 700, 90, 'Social post', 30, { fill: '#77777D' }); const post = pvG(s, 'translate(700 120)'); pvRect(post, 0, 0, 640, 640, ORANGE); pvRect(post, 0, 440, 640, 200, pat(s, 200, 200, p => { pvRect(p, 0, 0, 200, 200, ORANGE); [[50, 50, -30], [150, 150, 30]].forEach(([x, y, r]) => grain(p, x, y, 0.28, r).setAttribute('fill', CREAM)); }, 0.7)); pvText(post, 50, 170, 'First loaves', 76, { 'font-family': SERIF, 'font-weight': 700, fill: '#fff' }); pvText(post, 50, 260, 'out at 6 am.', 76, { 'font-family': SERIF, 'font-weight': 700, fill: '#fff' }); mark(post, 560, 380, 40, '#fff');
      T(s, 1450, 90, 'Tote bag', 30, { fill: '#77777D' }); const tote = pvG(s, 'translate(1450 120)'); pvPath(tote, 'M180 140Q180 20 300 20Q420 20 420 140', 'none', { stroke: '#CDBE9F', 'stroke-width': 26 }); pvRect(tote, 60, 140, 480, 560, '#E9DDC6'); mark(tote, 300, 380, 140); word(tote, 300, 620, 52, BROWN, 'middle');
    }
  }];

  /* ── Module 10 ── a drawn stand-in "photo": a market stall, 1600 × 1000 */
  const scene = g => {
    pvRect(g, 0, 0, 1600, 1000, '#CFE3EE'); pvRect(g, 0, 560, 1600, 440, '#B9A68E');
    pvPath(g, 'M0 0H1600V200Q1500 260 1400 200Q1300 260 1200 200Q1100 260 1000 200Q900 260 800 200Q700 260 600 200Q500 260 400 200Q300 260 200 200Q100 260 0 200Z', '#C8553D');
    pvRect(g, 100, 560, 1000, 60, '#7A4E2D'); pvRect(g, 120, 620, 40, 300, '#6B4226'); pvRect(g, 1040, 620, 40, 300, '#6B4226');
    for (let i = 0; i < 5; i++) { pvRect(g, 140 + i * 190, 470, 170, 100, '#A0703F'); for (let j = 0; j < 6; j++) pvCirc(g, 165 + i * 190 + j * 25, 470, 16, ['#E8A33D', '#C0392B', '#7FB241', '#F2D04A', '#8E44AD'][i]); }
    pvCirc(g, 640, 300, 50, '#8A5A3C'); pvPath(g, 'M560 560Q560 370 640 370Q720 370 720 560Z', '#2A7F7A'); pvPath(g, 'M690 420L800 470', 'none', { stroke: '#8A5A3C', 'stroke-width': 22, 'stroke-linecap': 'round' }); pvCirc(g, 812, 474, 20, '#C0392B');
    pvCirc(g, 1340, 380, 46, '#E0B48E'); pvPath(g, 'M1270 720Q1270 450 1340 450Q1410 450 1410 720Z', '#E8C547'); pvRect(g, 1280, 715, 120, 230, '#3E5A3A'); pvPath(g, 'M1280 520L1210 600', 'none', { stroke: '#E0B48E', 'stroke-width': 22, 'stroke-linecap': 'round' }); pvRect(g, 1150, 590, 90, 70, '#D9C9A8');
    pvPath(g, 'M1460 900Q1470 840 1520 840Q1570 840 1580 900Z', '#5A4030'); pvCirc(g, 1560, 830, 22, '#5A4030');
    pvRect(g, 820, 330, 200, 110, '#fff'); T(g, 920, 400, 'FRESH', 44, { 'text-anchor': 'middle', 'font-weight': 800, fill: '#C8553D' });
  };
  const crop = (s, x, y, w, hh, vb) => { const n = S('svg', { x, y, width: w, height: hh, viewBox: vb.join(' '), preserveAspectRatio: 'xMidYMid slice' }, s); scene(n); return n; };
  LAB_PREVIEWS['ex:10:0'] = [
    { label: 'The photo', w: 1600, h: 1000, note: 'A stand-in for your photo: a market stall with a seller, a customer, a sign, fruit and a dog.', draw: s => scene(s) },
    { label: 'Five crops', raw: true, w: 2000, h: 1300, note: 'Same photo, five stories. Whole scene: a busy market. The seller: a portrait of work. The handoff: a moment of trade. The dog: someone waiting. The sign: “fresh” as a promise. Write a caption that only fits its own crop.', draw: s => {
      const C = [[0, 0, 900, 560, [0, 0, 1600, 1000], 'A morning at the market'], [960, 0, 420, 560, [520, 220, 360, 480], 'The seller'], [1440, 0, 560, 560, [1080, 420, 360, 360], 'The handoff'], [0, 680, 760, 560, [1380, 760, 220, 160], 'Waiting'], [820, 680, 1180, 560, [800, 300, 260, 160], 'Picked this morning']];
      C.forEach(([x, y, w, hh, vb, cap]) => { crop(s, x, y, w, hh, vb); pvRect(s, x, y, w, hh, 'none', { stroke: PV_LINE, 'stroke-width': 3 }); T(s, x, y + hh + 44, cap, 34, { 'font-style': 'italic' }); });
    } }
  ];

  const filt = (svg, build) => { const id = pvId('pvf'), d = S('defs', {}, svg), f = S('filter', { id, 'color-interpolation-filters': 'sRGB' }, d); build(f); return `url(#${id})`; };
  const lumM = '0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0';
  const poster = (s, x, label, body, dark) => { T(s, x, 50, label, 30, { fill: '#77777D' }); const g = pvG(s, `translate(${x} 80)`); g.setAttribute('clip-path', pvClip(s, 0, 0, 640, 990)); body(g); pvText(s, x + 40, 80 + 920, 'MARKET DAY', 88, { 'font-family': SANS, 'font-weight': 900, fill: dark ? '#fff' : PV_INK }); };
  LAB_PREVIEWS['ex:10:1'] = [{
    label: 'Three treatments', raw: true, w: 2080, h: 1080,
    note: 'Duotone: the photo mapped to navy shadows and gold highlights. Threshold: every pixel pure black or white, stark and graphic. Cut-paper: the main shapes redrawn flat with rough edges, in a few colors. Same image and title, three different moods.',
    draw: s => {
      poster(s, 0, 'Duotone', g => { const n = crop(g, 0, 0, 640, 990, [420, 10, 640, 990]); n.setAttribute('filter', filt(s, f => { S('feColorMatrix', { type: 'matrix', values: lumM }, f); const c = S('feComponentTransfer', {}, f); S('feFuncR', { type: 'table', tableValues: '0.12 0.95' }, c); S('feFuncG', { type: 'table', tableValues: '0.23 0.71' }, c); S('feFuncB', { type: 'table', tableValues: '0.37 0.27' }, c); })); }, true);
      poster(s, 720, 'Threshold', g => { const n = crop(g, 0, 0, 640, 990, [420, 10, 640, 990]); n.setAttribute('filter', filt(s, f => { S('feColorMatrix', { type: 'matrix', values: lumM }, f); const c = S('feComponentTransfer', {}, f); ['feFuncR', 'feFuncG', 'feFuncB'].forEach(k => S(k, { type: 'discrete', tableValues: '0 1' }, c)); })); });
      poster(s, 1440, 'Cut paper', g => {
        pvRect(g, 0, 0, 640, 990, '#F3E9D2'); const R = EXP.rnd(4); const rough = (pts, c) => pvPath(g, 'M' + pts.map(([x, y]) => `${x + R() * 14 - 7} ${y + R() * 14 - 7}`).join('L') + 'Z', c);
        rough([[0, 0], [640, 0], [640, 120], [0, 160]], '#C8553D'); rough([[200, 150], [360, 150], [380, 300], [180, 300]], '#2B2522'); rough([[120, 330], [420, 330], [470, 990], [70, 990]], '#2A7F7A');
        rough([[360, 400], [600, 520], [580, 560], [350, 450]], '#2B2522'); rough([[560, 500], [640, 500], [640, 620], [560, 620]], '#C0392B'); rough([[0, 640], [640, 600], [640, 700], [0, 720]], '#7A4E2D');
      });
    }
  }];

  LAB_PREVIEWS['ex:10:2'] = [{
    label: 'Audit summary', raw: true, w: 1900, h: 1000,
    note: 'Made-up example data for the format only. Left: part of the 20-row table, recording only what each image shows. Right: the tally. Here the people being helped are rarely shown leading, which is the kind of pattern your 300-word write-up should name, with specific recommendations.',
    draw: s => {
      pvRect(s, 0, 0, 1900, 1000, '#fff'); T(s, 40, 60, 'Image log (first 8 of 20)', 34, { 'font-weight': 700 });
      const H = ['#', 'Source', 'People', 'Doing', 'Role'], X = [40, 110, 360, 520, 840];
      H.forEach((t, i) => T(s, X[i], 130, t, 26, { fill: '#77777D', 'font-weight': 600 }));
      [['1', 'Home page', '3', 'shaking hands', 'leading'], ['2', 'About', '1', 'at a desk', 'leading'], ['3', 'Programs', '4', 'receiving food', 'being helped'], ['4', 'Programs', '2', 'handing out boxes', 'helping'], ['5', 'Donate', '1', 'looking at camera', 'being helped'], ['6', 'Events', '12', 'audience', 'background'], ['7', 'Team', '1', 'portrait', 'leading'], ['8', 'News', '2', 'receiving keys', 'being helped']]
        .forEach((r, i) => { const y = 190 + i * 70; pvLine(s, 40, y - 45, 1080, y - 45, '#EEE', 2); r.forEach((c, j) => T(s, X[j], y, c, 26)); });
      T(s, 1180, 60, 'Roles across 20 images', 34, { 'font-weight': 700 });
      [['Leading', 7, NAVY], ['Helping', 5, '#2A7F7A'], ['Being helped', 6, ORANGE], ['Background', 2, '#999']].forEach(([l, n, c], i) => { const y = 120 + i * 130; T(s, 1180, y + 30, l, 28); pvRect(s, 1180, y + 50, n * 80, 50, c); T(s, 1190 + n * 80, y + 88, String(n), 28, { 'font-weight': 700 }); });
      T(s, 1180, 720, 'Note: describe what is shown;', 26, { fill: '#77777D', 'font-style': 'italic' }); T(s, 1180, 760, 'don’t guess people’s identities.', 26, { fill: '#77777D', 'font-style': 'italic' });
      T(s, 40, 820, 'Example data, made up to show the format.', 26, { fill: '#B3261E' });
    }
  }];

  /* ── Module 11 ── */
  const flyer = g => {
    pvRect(g, 0, 0, 850, 1100, '#fff'); pvRect(g, 0, 0, 850, 120, '#1F6F5C');
    T(g, 425, 78, 'Eastside Library · Biblioteca Eastside', 34, { fill: '#fff', 'text-anchor': 'middle', 'font-weight': 600 });
    pvLine(g, 425, 170, 425, 1040, '#D8D4CC', 3);
    [[40, 'Free flu shots', 'Saturday, October 4', '10 am – 2 pm', 'No appointment needed.', 'Bring your ID if you have one.'], [455, 'Vacunas gratis', 'Sábado 4 de octubre', '10 am – 2 pm', 'No necesita cita.', 'Traiga su identificación si tiene.']]
      .forEach(([x, h1, d, t, l1, l2]) => { T(g, x, 260, h1.split(' ').slice(0, -1).join(' '), 62, { 'font-weight': 800 }); T(g, x, 330, h1.split(' ').slice(-1)[0], 62, { 'font-weight': 800 }); T(g, x, 460, d, 34, { 'font-weight': 700, fill: '#1F6F5C' }); T(g, x, 510, t, 34); T(g, x, 640, l1, 28); T(g, x, 680, l2, 26); });
    pvRect(g, 40, 900, 770, 140, '#F2F7F5'); T(g, 425, 985, '210 Grove St  ·  (555) 010-0199', 32, { 'text-anchor': 'middle', 'font-weight': 600 });
  };
  LAB_PREVIEWS['ex:11:0'] = [
    { label: 'Flyer', w: 850, h: 1100, note: 'Both languages side by side, with identical sizes and positions: neither is a footnote. Shared information (time, address) is written once where it’s the same in both. Dark text on white passes AA easily.', draw: s => flyer(s) },
    { label: 'Grayscale test', w: 850, h: 1100, note: 'The same flyer in grayscale. Nothing relied on color alone: the two languages are separated by position and a rule, not by color, so it still works when photocopied.', draw: s => { const g = pvG(s); g.setAttribute('filter', filt(s, f => S('feColorMatrix', { type: 'saturate', values: 0 }, f))); flyer(g); } }
  ];

  const field = (s, x, y, w, label, help) => { T(s, x, y, label, 28, { 'font-weight': 600 }); if (help) T(s, x, y + 34, help, 22, { fill: '#666' }); pvRect(s, x, y + (help ? 50 : 16), w, 62, '#fff', { stroke: '#777', 'stroke-width': 2, rx: 6 }); };
  LAB_PREVIEWS['ex:11:1'] = [
    { label: 'Before', w: 850, h: 1100, note: 'A typical confusing form: all-caps jargon, labels inside cramped boxes, no grouping, no examples, and a confusing double address question.', draw: s => {
      pvRect(s, 0, 0, 850, 1100, '#fff'); T(s, 30, 60, 'FORM LC-7 APPLICATION FOR ISSUANCE OF BORROWER CREDENTIAL', 22, { 'font-weight': 700 });
      const L = ['APPLICANT SURNAME / GIVEN NAME / M.I.', 'DOB', 'RES. ADDR. (IF DIFF. FROM MAILING SEE SEC. 4(b))', 'MAILING ADDR.', 'TEL', 'ID TYPE/NO.', 'GUARDIAN SIG. (IF APPLICABLE)', 'PREF. NOTIF. METHOD'];
      L.forEach((l, i) => { const y = 100 + i * 115; pvRect(s, 30, y, i % 2 ? 380 : 790, 90, '#fff', { stroke: PV_INK, 'stroke-width': 2 }); T(s, 38, y + 22, l, 16); if (i % 2) { pvRect(s, 440, y, 380, 90, '#fff', { stroke: PV_INK, 'stroke-width': 2 }); T(s, 448, y + 22, 'FOR OFFICE USE', 16); } });
    } },
    { label: 'After', w: 850, h: 1100, note: 'Grouped into sections with plain headings, labels above each field in plain language, an example where people get stuck (date format), and the confusing address rule turned into a simple yes/no question. Required fields are marked.', draw: s => {
      pvRect(s, 0, 0, 850, 1100, '#fff'); T(s, 40, 70, 'Get a library card', 46, { 'font-weight': 800 });
      T(s, 40, 140, '1  About you', 32, { 'font-weight': 700, fill: '#1F6F5C' });
      field(s, 40, 190, 360, 'First name *'); field(s, 440, 190, 370, 'Last name *'); field(s, 40, 310, 360, 'Date of birth *', 'Example: 04/27/1990');
      T(s, 40, 490, '2  Where you live', 32, { 'font-weight': 700, fill: '#1F6F5C' }); field(s, 40, 540, 770, 'Home address *');
      T(s, 40, 690, 'Do you get mail at a different address?', 26, { 'font-weight': 600 }); [['No', 40], ['Yes', 160]].forEach(([l, x]) => { pvCirc(s, x + 16, 730, 14, '#fff', { stroke: '#777', 'stroke-width': 2 }); T(s, x + 40, 740, l, 26); });
      T(s, 40, 840, '3  How to reach you', 32, { 'font-weight': 700, fill: '#1F6F5C' }); field(s, 40, 890, 360, 'Phone or email'); T(s, 40, 1060, '* Required', 22, { fill: '#666' });
    } }
  ];

  const bars = (s, x, y, w, hh, vals, min, max, label) => {
    const n = vals.length, bw = w / n * 0.6;
    pvLine(s, x, y + hh, x + w, y + hh, PV_INK, 3); pvLine(s, x, y, x, y + hh, PV_INK, 3); T(s, x - 16, y + hh + 8, String(min), 24, { 'text-anchor': 'end' }); T(s, x - 16, y + 8, String(max), 24, { 'text-anchor': 'end' });
    vals.forEach(([yr, v], i) => { const bh = (v - min) / (max - min) * hh, bx = x + i * w / n + w / n * 0.2; pvRect(s, bx, y + hh - bh, bw, bh, NAVY); T(s, bx + bw / 2, y + hh + 36, yr, 24, { 'text-anchor': 'middle' }); T(s, bx + bw / 2, y + hh - bh - 12, String(v), 24, { 'text-anchor': 'middle', 'font-weight': 700 }); });
    T(s, x, y - 40, label, 30, { 'font-weight': 700 });
  };
  const DATA = [['2019', 92], ['2020', 88], ['2021', 90], ['2022', 94], ['2023', 96]];
  LAB_PREVIEWS['ex:11:2'] = [
    { label: 'Misleading', raw: true, w: 1100, h: 800, note: 'Made-up numbers. The axis starts at 86, so a change from 88 to 96 (about 9%) looks like the last bar is several times taller. Accurate numbers, misleading picture.', draw: s => { pvRect(s, 0, 0, 1100, 800, '#fff'); bars(s, 120, 140, 880, 500, DATA, 86, 96, 'Riders soar!'); } },
    { label: 'Honest', raw: true, w: 1100, h: 800, note: 'The same numbers with the axis starting at zero: a modest, steady rise. The headline says what the chart actually shows, and the source sits on the graphic (yours will name the real dataset, agency and year).', draw: s => { pvRect(s, 0, 0, 1100, 800, '#fff'); bars(s, 120, 140, 880, 500, DATA, 0, 100, 'Weekday bus riders (thousands): a slow rise since 2020'); T(s, 120, 760, 'Source: example data for this exercise. Replace with dataset, agency, year.', 24, { fill: '#666' }); } }
  ];

  /* ── Module 12 ── Campaign “Our homes. Our voice.” */
  const house = (g, cx, cy, k) => pvPath(g, `M${cx} ${cy - 300 * k}L${cx + 300 * k} ${cy - 40 * k}V${cy + 300 * k}H${cx - 300 * k}V${cy - 40 * k}Z`, GOLD, { mask: pvMask(g, c => { pvCirc(c, cx, cy + 60 * k, 60 * k); pvPath(c, `M${cx - 30 * k} ${cy + 100 * k}H${cx + 30 * k}L${cx + 50 * k} ${cy + 230 * k}H${cx - 50 * k}Z`); }) });
  const kv = (g, w, hh, opt = {}) => {
    pvRect(g, 0, 0, w, hh, NAVY); const k = opt.k || Math.min(w, hh) / 1000, hx = opt.hx || w / 2, hy = opt.hy || hh * 0.4;
    house(g, hx, hy, k); const tx = opt.tx || w / 2, ty = opt.ty || hh * 0.8, a = opt.anchor || 'middle', ts = opt.ts || 70 * k;
    T(g, tx, ty, 'Our homes. Our voice.', ts, { fill: '#fff', 'font-weight': 800, 'text-anchor': a });
    T(g, tx, ty + ts * 0.95, 'Nuestras casas. Nuestra voz.', ts * 0.68, { fill: GOLD, 'font-weight': 600, 'text-anchor': a });
    if (opt.cta) T(g, tx, ty + ts * 1.9, opt.cta, ts * 0.42, { fill: '#DDE6F0', 'text-anchor': a });
  };
  LAB_PREVIEWS['ex:12:0'] = [{
    label: 'Brief + mood board', raw: true, w: 2000, h: 1200,
    note: 'A one-page brief for a fictional tenants’ campaign, with all seven sections kept short, next to a mood board that turns its tone words (proud, warm, collective) into colors, type and image style.',
    draw: s => {
      pvRect(s, 0, 0, 2000, 1200, '#EFECE6'); pvRect(s, 40, 40, 900, 1120, '#fff');
      T(s, 80, 110, 'Creative brief: Tenants’ meeting campaign', 34, { 'font-weight': 800 });
      [['Problem', 'Turnout at tenant meetings is low; many renters don’t know they can speak.'], ['Audience', 'Renters in two buildings, many Spanish-speaking, 25–60.'], ['Insight', 'Renters feel the rules are written for owners, not for them.'], ['Message', 'Your voice counts: come to the May 14 meeting.'], ['Tone', 'Proud · warm · collective'], ['Deliverables', 'Poster 11×17, two social sizes, web hero.'], ['Constraints', 'Bilingual, $0 print budget, two weeks.']]
        .forEach(([h1, t], i) => { const y = 200 + i * 135; T(s, 80, y, h1, 28, { 'font-weight': 700, fill: NAVY }); T(s, 80, y + 44, t, 23); });
      T(s, 1000, 110, 'Mood board', 34, { 'font-weight': 800 });
      [NAVY, GOLD, '#DDE6F0', '#C8553D', '#2B2522'].forEach((c, i) => pvRect(s, 1000 + i * 190, 150, 170, 170, c));
      pvRect(s, 1000, 350, 450, 380, '#C9B79C'); for (let i = 0; i < 6; i++) pvRect(s, 1030 + (i % 3) * 140, 380 + Math.floor(i / 3) * 170, 110, 140, ['#E7D3B0', '#8C6A4A'][i % 2]); T(s, 1010, 760, 'windows, doorways, stoops', 24, { fill: '#55535A' });
      pvRect(s, 1480, 350, 470, 380, '#F3E9D2'); [0, 1, 2, 3].forEach(i => pvCirc(s, 1560 + i * 100, 540, 50, ['#8A5A3C', '#E0B48E', '#5A3B24', '#C68B59'][i])); T(s, 1490, 760, 'people together, eye level', 24, { fill: '#55535A' });
      pvRect(s, 1000, 800, 950, 360, '#fff'); T(s, 1040, 900, 'Heavy sans for headlines', 56, { 'font-weight': 900 }); T(s, 1040, 980, 'Friendly sans for details, bilingual', 36); T(s, 1040, 1080, 'Aa Ññ Áá', 56, { 'font-weight': 700, fill: NAVY });
    }
  }];

  LAB_PREVIEWS['ex:12:1'] = [{
    label: 'Four formats', raw: true, w: 2240, h: 1240,
    note: 'Poster first, then adapted: square post (bigger type, fewer words), vertical story (stacked, important things kept away from the top and bottom where app buttons sit) and a wide web hero (headline on one side, image on the other, room for a button). Same house symbol, colors and headline throughout.',
    draw: s => {
      const at = (x, y, w, hh, l, opt) => { T(s, x, y - 20, l, 30, { fill: '#77777D' }); const g = pvG(s, `translate(${x} ${y})`); g.setAttribute('clip-path', pvClip(s, 0, 0, w, hh)); kv(g, w, hh, opt); };
      at(0, 60, 660, 1020, 'Poster 11 × 17', { k: 0.85, hy: 380, ty: 800, ts: 52, cta: 'May 14 · 14 de mayo · 6 pm' });
      at(720, 60, 600, 600, 'Square post', { k: 0.5, hy: 230, ty: 470, ts: 50 });
      at(1380, 60, 400, 711, 'Story (vertical)', { k: 0.42, hy: 280, ty: 520, ts: 33, cta: 'May 14 · 6 pm' });
      pvRect(s, 1380, 60, 400, 90, 'rgba(224,53,143,.18)'); pvRect(s, 1380, 681, 400, 90, 'rgba(224,53,143,.18)');
      at(720, 800, 1440, 400, 'Web hero', { k: 0.38, hx: 1180, hy: 190, tx: 80, ty: 170, anchor: 'start', ts: 64 });
      pvRect(s, 800, 1100, 260, 66, GOLD, { rx: 33 }); T(s, 930, 1144, 'RSVP', 30, { 'text-anchor': 'middle', 'font-weight': 800, fill: NAVY });
    }
  }];

  LAB_PREVIEWS['ex:12:2'] = [{
    label: 'Revision record', raw: true, w: 2000, h: 1200,
    note: 'Document revisions like this: before and after with a note on each change and the feedback that led to it. Here three reviewers said the date was hard to find and the Spanish line felt secondary, so the date got its own band and both languages were set at equal size.',
    draw: s => {
      pvRect(s, 0, 0, 2000, 1200, '#EFECE6');
      T(s, 40, 60, 'Before', 32, { fill: '#77777D' }); const b = pvG(s, 'translate(40 90)'); b.setAttribute('clip-path', pvClip(s, 0, 0, 600, 930)); kv(b, 600, 930, { k: 0.8, hy: 360, ty: 770, ts: 52 }); T(b, 300, 905, 'Tenant meeting May 14 6pm', 18, { fill: '#8FA3B8', 'text-anchor': 'middle' });
      T(s, 700, 60, 'After', 32, { fill: '#77777D' }); const a = pvG(s, 'translate(700 90)'); a.setAttribute('clip-path', pvClip(s, 0, 0, 600, 930));
      pvRect(a, 0, 0, 600, 930, NAVY); house(a, 300, 300, 0.7); T(a, 300, 640, 'Our homes. Our voice.', 44, { fill: '#fff', 'font-weight': 800, 'text-anchor': 'middle' }); T(a, 300, 706, 'Nuestras casas. Nuestra voz.', 38, { fill: '#fff', 'font-weight': 800, 'text-anchor': 'middle' }); pvRect(a, 0, 780, 600, 150, GOLD); T(a, 300, 870, 'May 14 · 14 de mayo · 6 pm', 40, { fill: NAVY, 'font-weight': 800, 'text-anchor': 'middle' });
      const notes = [['Feedback', 'Couldn’t find the date (3 of 3 reviewers).'], ['Change 1', 'Date moved into its own gold band, 2× bigger.'], ['Feedback', 'Spanish line felt like a footnote (2 of 3).'], ['Change 2', 'Both lines same size, weight and color.'], ['Kept', 'House symbol: everyone read it as “home”.']];
      notes.forEach(([h1, t], i) => { const y = 160 + i * 170; T(s, 1380, y, h1, 30, { 'font-weight': 700, fill: h1 === 'Feedback' ? '#B3261E' : h1 === 'Kept' ? '#55535A' : '#1B7F3A' }); T(s, 1380, y + 46, t, 26); });
    }
  }];
})();
