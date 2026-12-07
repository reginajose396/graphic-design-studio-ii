/* Check-your-work examples for the core exercises, Modules 1–6.
   Keys are "ex:<module>:<index>" so labPreview('ex', { id: 'm:i' }) finds them. */
'use strict';
const EXP = {
  SANS: 'Segoe UI, Arial, sans-serif', SERIF: 'Georgia, serif', MONO: 'Consolas, monospace',
  T(s, x, y, str, size, ex = {}) { return pvText(s, x, y, str, size, Object.assign({ 'font-family': EXP.SANS }, ex)); },
  rnd(seed) { let r = seed; return () => (r = (r * 9301 + 49297) % 233280) / 233280; },
  /* grid of boards: cells = [[label, fn(g)]], each board cw × ch */
  grid(svg, cells, cols, cw = 1080, ch = 1080, gap = 120) {
    cells.forEach(([label, fn], i) => {
      const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (ch + 160) + 80;
      pvBoard(svg, x, y, cw, ch); EXP.T(svg, x + 6, y - 24, label, Math.max(40, cw / 16), { fill: '#55535A', 'font-weight': 600 });
      const clip = pvG(svg); clip.setAttribute('clip-path', pvClip(svg, x, y, cw, ch));
      fn(pvG(clip, `translate(${x} ${y})`));
    });
  },
  box(n, cols, cw = 1080, ch = 1080, gap = 120) { const rows = Math.ceil(n / cols); return { raw: true, w: cols * cw + (cols - 1) * gap, h: rows * (ch + 160) }; },
  hex(c) { return '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase(); },
  rgb(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); },
  mix(a, b, t) { const A = EXP.rgb(a), B = EXP.rgb(b); return EXP.hex(A.map((v, i) => v + (B[i] - v) * t)); },
  lum(h) { return EXP.rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0); },
  ratio(a, b) { const [x, y] = [EXP.lum(a), EXP.lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
};

/* ── Module 1 ── */
LAB_PREVIEWS['ex:1:0'] = [{
  label: 'One possible set', ...EXP.box(6, 3),
  note: 'One way to do it. Stable: heavy shape low and centered. Unstable: a big circle perched off-center on a thin post. Crowded: no room left. Empty: one small dot in a sea of white. Rising: shapes shrink as they climb. Falling: a shape tumbles down and piles at the bottom. Yours should look different; what matters is that each one reads as its word.',
  draw: s => EXP.grid(s, [
    ['Stable', g => { pvRect(g, 290, 580, 500, 500); pvCirc(g, 540, 480, 100); }],
    ['Unstable', g => { pvRect(g, 500, 900, 80, 180); pvCirc(g, 630, 640, 260); }],
    ['Crowded', g => { const r = EXP.rnd(11); for (let i = 0; i < 80; i++) { const sz = 60 + r() * 150, x = r() * 1000, y = r() * 1000; i % 2 ? pvCirc(g, x + sz / 2, y + sz / 2, sz / 2) : pvRect(g, x, y, sz, sz); } }],
    ['Empty', g => pvCirc(g, 800, 260, 26)],
    ['Rising', g => [0, 1, 2, 3, 4, 5].forEach(i => pvCirc(g, 170 + i * 150, 900 - i * 150, 120 - i * 18))],
    ['Falling', g => { pvRect(g, 640, 40, 260, 260); pvRect(g, 430, 420, 170, 170, PV_INK, { transform: 'rotate(25 515 505)' }); pvRect(g, 250, 690, 140, 140, PV_INK, { transform: 'rotate(55 320 760)' }); pvRect(g, 70, 960, 120, 120); pvRect(g, 190, 980, 100, 100); pvCirc(g, 340, 1030, 50); }]
  ], 3)
}];

LAB_PREVIEWS['ex:1:1'] = (() => {
  const kitNote = 'The kit used here: one large circle, two squares, three small circles, one long bar. Shown in orange: the large circle, so you can follow it across the three versions.';
  const cells = [
    ['Symmetrical', g => { pvGuides(g); pvCirc(g, 540, 360, 180, PV_ACC); pvRect(g, 200, 620, 200, 200); pvRect(g, 680, 620, 200, 200); pvRect(g, 290, 900, 500, 60); pvCirc(g, 160, 360, 50); pvCirc(g, 920, 360, 50); pvCirc(g, 540, 720, 50); }],
    ['Asymmetrical', g => { pvCirc(g, 330, 640, 180, PV_ACC); pvRect(g, 880, 120, 60, 500); pvRect(g, 660, 700, 200, 200); pvRect(g, 760, 860, 200, 200, PV_INK, { opacity: 1 }); pvCirc(g, 700, 220, 50); pvCirc(g, 780, 360, 50); pvCirc(g, 640, 470, 50); }],
    ['Radial', g => { pvCirc(g, 540, 540, 180, PV_ACC); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; pvCirc(g, 540 + 300 * Math.cos(a), 540 + 300 * Math.sin(a), 50); } [45, 225].forEach(d => pvRect(g, 440, 40, 200, 200, PV_INK, { transform: `rotate(${d} 540 540)` })); [135, 315].forEach(d => pvRect(g, 510, 0, 60, 120, PV_INK, { transform: `rotate(${d} 540 540)` })); }]
  ];
  return [{ label: 'Three versions', ...EXP.box(3, 3), note: kitNote + ' Symmetrical mirrors across the pink center line; asymmetrical balances the big circle with several small shapes and space; radial repeats copies around the center (duplicates are allowed).', draw: s => EXP.grid(s, cells, 3) }];
})();

LAB_PREVIEWS['ex:1:2'] = (() => {
  const W = 850, H = 1100, S2 = EXP.SANS;
  const before = g => {
    const L = [['COMMUNITY GARDEN', 58, 'Impact, sans-serif'], ['Workday!!!', 54, 'Brush Script MT, cursive'], ['Bring gloves. Tools and lunch provided.', 30, EXP.SERIF], ['Saturday, June 7', 46, 'Courier New, monospace'], ['Elm Street Garden', 44, EXP.SERIF], ['400 Elm St', 40, 'Comic Sans MS, cursive'], ['9 am – 1 pm', 44, S2], ['Questions? garden@example.org', 30, 'Courier New, monospace']];
    L.forEach(([t, sz, f], i) => pvText(g, W / 2, 150 + i * 115, t, sz, { 'font-family': f, 'text-anchor': 'middle', fill: i % 3 === 1 ? '#3A7D2C' : PV_INK }));
    pvRect(g, 40, 40, W - 80, H - 80, 'none', { stroke: '#3A7D2C', 'stroke-width': 6, 'stroke-dasharray': '20 12' });
  };
  const after = g => {
    pvRect(g, 0, 0, W, 430, '#3A7D2C');
    EXP.T(g, 70, 200, 'Community', 80, { fill: '#fff', 'font-weight': 800 }); EXP.T(g, 70, 300, 'Garden Workday', 80, { fill: '#fff', 'font-weight': 800 });
    EXP.T(g, 70, 540, 'Saturday, June 7', 52, { 'font-weight': 700 }); EXP.T(g, 70, 605, '9 am – 1 pm', 40);
    EXP.T(g, 70, 720, 'Elm Street Garden', 40, { 'font-weight': 700 }); EXP.T(g, 70, 770, '400 Elm St', 34);
    EXP.T(g, 70, 900, 'Bring gloves. Tools and lunch provided.', 28, { fill: '#444' });
    EXP.T(g, 70, 1020, 'Questions? garden@example.org', 26, { fill: '#444' });
  };
  return [
    { label: 'Before', w: W, h: H, note: 'A deliberately bad flyer: everything centered, six typefaces, sizes too similar, and the date and address scattered apart. Your eye has nowhere to start.', draw: s => { pvBoard(s, 0, 0, W, H); before(s); } },
    { label: 'After', w: W, h: H, note: 'Same words, nothing cut. One typeface in clear size steps: the event name is unmistakable, then when, then where. Related lines are grouped, with more space between groups than inside them. Small details go last.', draw: s => { pvBoard(s, 0, 0, W, H); after(s); } },
    { label: 'Side by side', raw: true, w: W * 2 + 120, h: H + 80, note: 'Present it like this, with your 100-word diagnosis underneath.', draw: s => { pvBoard(s, 0, 70, W, H, 'Before'); before(pvG(s, 'translate(0 70)')); pvBoard(s, W + 120, 70, W, H, 'After'); after(pvG(s, `translate(${W + 120} 70)`)); } }
  ];
})();

/* ── Module 2 ── */
LAB_PREVIEWS['ex:2:0'] = [{
  label: 'Six diagrams', ...EXP.box(6, 3),
  note: 'One simple diagram per principle. Closure: broken arcs still read as a circle. Similarity: the orange columns group despite equal spacing. Proximity: spacing alone makes three groups. Continuity: you see two smooth crossing lines, not four bent ones. Figure-ground: read a black circle on white, or white on black. Common region: the box groups three dots that are spaced like all the others.',
  draw: s => EXP.grid(s, [
    ['Closure', g => pvCirc(g, 540, 540, 330, 'none', { stroke: PV_INK, 'stroke-width': 60, 'stroke-dasharray': '300 120' })],
    ['Similarity', g => { for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) pvCirc(g, 220 + c * 160, 220 + r * 160, 50, c % 2 ? PV_ACC : PV_INK); }],
    ['Proximity', g => [[200, 3], [500, 3], [800, 3]].forEach(([x]) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) pvCirc(g, x - 50 + c * 100, 300 + r * 100, 36); })],
    ['Continuity', g => { for (let i = 0; i <= 24; i++) { const t = i / 24; pvCirc(g, 120 + t * 840, 540 + Math.sin(t * Math.PI * 2) * 280, 22); pvCirc(g, 120 + t * 840, 300 + t * 480, 22, PV_ACC); } }],
    ['Figure-ground', g => { pvRect(g, 540, 0, 540, 1080); pvPath(g, 'M540 240A300 300 0 0 0 540 840Z'); pvPath(g, 'M540 240A300 300 0 0 1 540 840Z', '#fff'); }],
    ['Common region', g => { pvRect(g, 410, 430, 540, 220, '#FBE3D2', { rx: 40, stroke: PV_ACC, 'stroke-width': 6 }); for (let i = 0; i < 7; i++) pvCirc(g, 140 + i * 135, 540, 40); }]
  ], 3)
}];

LAB_PREVIEWS['ex:2:1'] = (() => {
  const house = g => pvPath(g, 'M540 170L880 470V900H200V470Z', PV_INK, { mask: pvMask(g, c => { pvCirc(c, 540, 590, 70); pvPath(c, 'M505 630H575L610 830H470Z'); }) });
  const sun = g => pvCirc(g, 540, 540, 340, PV_INK, { mask: pvMask(g, c => [0, 1, 2].forEach(i => pvPath(c, `M200 ${470 + i * 110}Q370 ${400 + i * 110} 540 ${470 + i * 110}T880 ${470 + i * 110}V${510 + i * 110}Q710 ${440 + i * 110} 540 ${510 + i * 110}T200 ${510 + i * 110}Z`))) });
  const talk = g => pvPath(g, 'M180 220H900Q940 220 940 260V720Q940 760 900 760H420L260 900V760H180Q140 760 140 720V260Q140 220 180 220Z', PV_INK, { mask: pvMask(g, c => pvPath(c, 'M540 650C420 560 360 500 360 420C360 360 410 320 460 320C500 320 530 345 540 370C550 345 580 320 620 320C670 320 720 360 720 420C720 500 660 560 540 650Z')) });
  const cells = bg => [['House + keyhole', house], ['Sun + water', sun], ['Talk + care', talk]].map(([l, f]) => [l, g => { if (bg) pvRect(g, 0, 0, 1080, 1080, PV_ACC); f(g); }]);
  return [
    { label: 'Three of the five', ...EXP.box(3, 3), note: 'Each symbol joins two ideas, and the second idea lives in the cut-out: a doorway that is a keyhole, waves cut through a sun, a heart cut from a speech bubble.', draw: s => EXP.grid(s, cells(false), 3) },
    { label: 'Colored-background test', ...EXP.box(3, 3), note: 'Put a bright rectangle behind each one. Orange should show through every hole. If you see white anywhere, that part is a white shape sitting on top, not a real hole in a compound path.', draw: s => EXP.grid(s, cells(true), 3) }
  ];
})();

LAB_PREVIEWS['ex:2:2'] = (() => {
  const mug = (g, v) => {
    const sw = { fill: 'none', stroke: PV_INK, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
    if (v === 1) {
      pvPath(g, 'M300 360H720V820Q720 900 640 900H380Q300 900 300 820Z', '#D8D3CA', { stroke: PV_INK, 'stroke-width': 4 });
      for (let i = 0; i < 9; i++) pvLine(g, 330 + i * 12, 380, 320 + i * 14, 880, '#9A958C', 2);
      pvPath(g, 'M720 450Q860 450 860 590Q860 730 720 730', 'none', { stroke: PV_INK, 'stroke-width': 4 }); pvPath(g, 'M720 500Q810 500 810 590Q810 680 720 680', 'none', { stroke: PV_INK, 'stroke-width': 3 });
      pvPath(g, 'M200 900Q510 980 820 900', 'none', { stroke: PV_INK, 'stroke-width': 4 }); pvRect(g, 300, 352, 420, 26, '#B7B1A7');
      [420, 510, 600].forEach(x => pvPath(g, `M${x} 320C${x - 40} 270 ${x + 40} 230 ${x} 170`, 'none', { stroke: '#77777D', 'stroke-width': 3 }));
      EXP.T(g, 420, 640, 'CAFÉ', 50, { 'font-family': EXP.SERIF, fill: '#77777D' });
    } else if (v === 2) {
      pvPath(g, 'M300 360H720V820Q720 900 640 900H380Q300 900 300 820Z', 'none', Object.assign({}, sw, { 'stroke-width': 10 }));
      pvPath(g, 'M720 450Q860 450 860 590Q860 730 720 730', 'none', Object.assign({}, sw, { 'stroke-width': 10 }));
      [440, 580].forEach(x => pvPath(g, `M${x} 320C${x - 40} 270 ${x + 40} 230 ${x} 170`, 'none', Object.assign({}, sw, { 'stroke-width': 8 })));
      pvPath(g, 'M220 920H800', 'none', Object.assign({}, sw, { 'stroke-width': 10 }));
    } else if (v === 3) {
      pvPath(g, 'M300 360H720V820Q720 900 640 900H380Q300 900 300 820Z', 'none', Object.assign({}, sw, { 'stroke-width': 24 }));
      pvPath(g, 'M720 450Q860 450 860 590Q860 730 720 730', 'none', Object.assign({}, sw, { 'stroke-width': 24 }));
      pvPath(g, 'M510 300C470 250 550 210 510 160', 'none', Object.assign({}, sw, { 'stroke-width': 20 }));
    } else if (v === 4) {
      pvPath(g, 'M290 380H730V800Q730 900 630 900H390Q290 900 290 800Z', 'none', Object.assign({}, sw, { 'stroke-width': 60 }));
      pvPath(g, 'M730 480H790Q870 480 870 590Q870 700 790 700H730', 'none', Object.assign({}, sw, { 'stroke-width': 60 }));
    } else {
      pvPath(g, 'M260 350H760V800Q760 930 630 930H390Q260 930 260 800Z');
      pvPath(g, 'M760 450H800Q920 450 920 590Q920 730 800 730H760V650H800Q840 650 840 590Q840 530 800 530H760Z');
    }
  };
  const labels = ['1 Trace', '2 Fewer details', '3 Outline + one feature', '4 Even strokes', '5 Icon'];
  return [
    { label: 'Five steps', ...EXP.box(5, 5), note: 'Each version drops something: texture and the label go first, then the saucer and extra steam, then the steam entirely. Version 4 makes every stroke the same weight; version 5 becomes one solid, simple shape.', draw: s => EXP.grid(s, labels.map((l, i) => [l, g => mug(g, i + 1)]), 5) },
    { label: 'At 24 px', raw: true, w: 1500, h: 420, note: 'At real icon size the detailed trace turns to mush, while version 5 still reads as a mug. This is the test that matters.', draw: s => [1, 3, 5].forEach((v, i) => { const x = 80 + i * 480; EXP.T(s, x, 60, `Version ${v}`, 34, { fill: '#77777D' }); pvRect(s, x, 90, 300, 300, '#fff', { stroke: PV_LINE, 'stroke-width': 3 }); const g = pvG(s, `translate(${x + 114} ${204}) scale(${72 / 1080})`); mug(g, v); }) }
  ];
})();

/* ── Module 3 ── */
LAB_PREVIEWS['ex:3:0'] = (() => {
  const line = (s, y, label, c = PV_GUIDE, dy = 10) => { pvLine(s, 60, y, 1640, y, c, 3, { 'stroke-dasharray': '14 10' }); EXP.T(s, 1660, y + dy, label, 28, { fill: c }); };
  const row = (s, y0, fam, xh, cap, asc, desc, name) => {
    EXP.T(s, 80, y0 - 190, name, 30, { fill: '#77777D' });
    pvText(s, 80, y0, 'Hamburgefonstiv', 150, { 'font-family': fam });
    line(s, y0, 'baseline'); line(s, y0 - xh, 'x-height', '#2F6FED', 26); line(s, y0 - cap, 'cap height', '#2A7F7A', 26); line(s, y0 - asc, 'ascender', '#8A4FBF', -8); line(s, y0 + desc, 'descender', '#B3261E');
  };
  return [{ label: 'Guides in place', raw: true, w: 1900, h: 900, note: 'Start like this: the word set large in a serif and a sans, with the five vertical measures as guides (here approximate for Georgia and Segoe UI). Then point to one example of each of the other parts (bowl, counter, terminal, ear and so on) with thin leader lines and small labels.', draw: s => { pvRect(s, 0, 0, 1900, 900, '#fff'); row(s, 330, EXP.SERIF, 72, 104, 114, 34, 'Serif (Georgia)'); row(s, 760, EXP.SANS, 75, 105, 112, 33, 'Sans (Segoe UI)'); } }];
})();

LAB_PREVIEWS['ex:3:1'] = (() => {
  const W = 1080;
  const cells = [
    ['Classic book', g => { EXP.T(g, 140, 170, 'Serif 11/15, justified, ~65 characters', 30, { fill: '#77777D' }); pvGreek(g, 140, 240, 800, 20, { mode: 'just', lead: 34, bar: 11, seed: 3 }); }],
    ['Editorial', g => { pvText(g, 120, 200, 'The quiet street', 74, { 'font-family': EXP.SERIF, 'font-weight': 700 }); pvRect(g, 120, 260, 130, 130, PV_ACC); pvGreek(g, 270, 270, 680, 4, { lead: 32, bar: 11, seed: 5 }); pvGreek(g, 120, 410, 830, 14, { lead: 32, bar: 11, seed: 6 }); }],
    ['Signage', g => { pvRect(g, 0, 300, 1080, 480, '#1F3A5F'); EXP.T(g, 90, 470, 'Library', 120, { fill: '#fff', 'font-weight': 800 }); EXP.T(g, 90, 640, 'Second floor  →', 90, { fill: '#F2B544', 'font-weight': 700 }); }],
    ['Technical', g => { for (let i = 0; i < 16; i++) { pvText(g, 120, 200 + i * 46, String(i + 1).padStart(2, '0'), 24, { 'font-family': EXP.MONO, fill: '#77777D' }); } pvGreek(g, 190, 182, 740, 16, { lead: 46, bar: 10, seed: 9, fill: '#333', minW: 30, maxW: 120 }); }],
    ['Expressive', g => { pvText(g, 60, 420, 'QUIET', 260, { 'font-family': EXP.SANS, 'font-weight': 900, fill: '#E8E4DC' }); pvText(g, 140, 600, 'street', 160, { 'font-family': EXP.SERIF, 'font-style': 'italic', transform: 'rotate(-8 140 600)' }); pvGreek(g, 520, 720, 420, 8, { lead: 30, bar: 10, seed: 12 }); }]
  ];
  return [{ label: 'Five settings', ...EXP.box(5, 5, W), note: 'Gray bars stand in for your 80 words. Notice how much more than the font changes: size, leading (line spacing), measure (line length) and alignment all shift with the reader. Label each with its numbers.', draw: s => EXP.grid(s, cells, 5, W) }];
})();

LAB_PREVIEWS['ex:3:2'] = (() => {
  const word = (s, y, label, dx) => {
    EXP.T(s, 60, y - 140, label, 30, { fill: '#77777D' });
    const t = S('text', { x: 60, y, 'font-size': 190, 'font-family': EXP.SANS, 'font-weight': 700, style: 'font-kerning:none', fill: PV_INK }, s);
    t.textContent = 'AVATAR'; if (dx) t.setAttribute('dx', dx);
  };
  return [
    { label: 'Before and after', raw: true, w: 1100, h: 700, note: 'Top: default spacing. Notice the open holes between A–V, V–A and T–A. Bottom: the same word kerned by eye, pulling those pairs together until the spaces between letters look even. Yours will be different; judge the areas between letters, not the distances.', draw: s => { pvRect(s, 0, 0, 1100, 700, '#fff'); word(s, 280, 'Before (no kerning)'); word(s, 600, 'After (kerned by eye)', '0 -30 -30 -6 -28 -4'); } }
  ];
})();

/* ── Module 4 ── */
LAB_PREVIEWS['ex:4:0'] = (() => {
  const W = 700, H = 1080, B = EXP.SANS, bold = { 'font-family': B, 'font-weight': 900 };
  const cells = [
    ['Scale', g => { pvRect(g, 0, 0, W, H); pvText(g, 30, 700, 'LOUD', 225, Object.assign({ fill: '#fff' }, bold)); EXP.T(g, 60, 980, 'a very quiet caption', 26, { fill: '#fff' }); }],
    ['Crop', g => { pvText(g, -110, 640, 'EDGE', 480, Object.assign({ transform: 'rotate(90 350 540)' }, bold)); }],
    ['Overlap', g => { ['O', 'V', 'E', 'R'].forEach((l, i) => pvText(g, 30 + i * 145, 560 + i * 70, l, 300, Object.assign({ fill: i % 2 ? PV_INK : 'none', stroke: PV_INK, 'stroke-width': 8 }, bold))); }],
    ['Rotation', g => { pvText(g, 120, 980, 'out of', 120, Object.assign({ transform: 'rotate(-90 120 980)' }, bold)); pvText(g, 330, 400, 'time', 190, { 'font-family': EXP.SERIF, 'font-style': 'italic', transform: 'rotate(24 330 400)' }); }],
    ['Repetition', g => { for (let i = 0; i < 9; i++) pvText(g, 60, 160 + i * 105, 'echo', 120, Object.assign({ opacity: 1 - i * 0.1 }, bold)); }],
    ['Free choice: space', g => { EXP.T(g, 470, 1020, 'alone', 34, { 'font-weight': 600 }); }]
  ];
  return [{ label: 'Six posters', ...EXP.box(6, 3, W, H), note: 'One main move per poster, black and white only. Even the nearly empty one is a choice: tiny type in a huge space says “alone” better than big type would.', draw: s => EXP.grid(s, cells, 3, W, H) }];
})();

LAB_PREVIEWS['ex:4:1'] = (() => {
  const cells = [
    ['Anger', g => { pvRect(g, 0, 0, 1080, 1080); pvText(g, 540, 700, 'NOW', 420, { 'font-family': 'Impact, ' + EXP.SANS, 'font-weight': 900, fill: '#fff', 'text-anchor': 'middle', 'letter-spacing': -20, transform: 'skewX(-14) translate(120 0) rotate(-6 540 540)' }); }],
    ['Joy', g => ['N', 'O', 'W'].forEach((l, i) => pvText(g, 200 + i * 260, 620 + [0, -120, 40][i], l, 300, { 'font-family': 'Segoe UI Black, ' + EXP.SANS, 'font-weight': 900, transform: `rotate(${[-14, 8, -6][i]} ${300 + i * 260} 540)` }))],
    ['Urgency', g => { for (let i = 0; i < 5; i++) pvLine(g, 30, 440 + i * 50, 250 - i * 30, 440 + i * 50, PV_INK, 10); pvText(g, 360, 680, 'NOW', 330, { 'font-family': EXP.SANS, 'font-weight': 900, 'font-style': 'italic', transform: 'scale(0.8 1.15)' }); }],
    ['Elegance', g => pvText(g, 540, 580, 'N O W', 110, { 'font-family': EXP.SERIF, 'font-weight': 300, 'letter-spacing': 30, 'text-anchor': 'middle' })]
  ];
  return [{ label: 'Same word, four moods', ...EXP.box(4, 4), note: 'Anger: heavy, tight, slanted, cramped. Joy: bouncing letters at different heights. Urgency: italic, stretched tall, with speed lines. Elegance: small, light serif with wide spacing and lots of air. Ask someone to name each one without the labels.', draw: s => EXP.grid(s, cells, 4) }];
})();

LAB_PREVIEWS['ex:4:2'] = [{
  label: 'One possible answer', note: 'The word “stairs”: each letter steps up from the last, and the letters themselves make the staircase. It still reads left to right as a word. Test both readings: legible as a word, recognizable as the object.',
  draw: s => { pvBoard(s); ['S', 'T', 'A', 'I', 'R', 'S'].forEach((l, i) => { const x = 80 + i * 160, y = 980 - i * 150; pvRect(s, x, y, 160, 1080 - y, '#E8E4DC'); pvText(s, x + 80, y - 6, l, 200, { 'font-family': EXP.SANS, 'font-weight': 900, 'text-anchor': 'middle' }); }); }
}];

/* ── Module 5 ── */
LAB_PREVIEWS['ex:5:0'] = (() => {
  const P = ['#1F5FA8', '#E07A1F', '#2E8B57', '#C2185B'];
  const rows = [[P[0], P[1]], [P[2], P[3]], [EXP.mix(P[0], '#FFFFFF', 0.45), EXP.mix(P[1], '#FFFFFF', 0.45)], [EXP.mix(P[2], '#000000', 0.35), EXP.mix(P[1], '#000000', 0.35)]];
  const cell = 200, gap = 20;
  return [
    { label: 'Palette', raw: true, w: 1000, h: 330, note: 'The four starting colors. The neutrals below are mixed only from these, so they belong with them.', draw: s => P.forEach((c, i) => { pvRect(s, 20 + i * 245, 20, 220, 220, c); EXP.T(s, 20 + i * 245, 290, c, 30); }) },
    { label: '7 × 4 matrix', raw: true, w: 7 * (cell + gap) + 20, h: 4 * (cell + 80) + 20, note: 'Each row is a 7-step blend between two palette colors (rows 3 and 4 use tinted and shaded versions). The middle steps turn into grays and browns. Label every chip; yours will be in CMYK too.', draw: s => rows.forEach(([a, b], r) => { for (let i = 0; i < 7; i++) { const c = EXP.mix(a, b, i / 6), x = 20 + i * (cell + gap), y = 20 + r * (cell + 80); pvRect(s, x, y, cell, cell, c); EXP.T(s, x, y + cell + 36, c, 26, { fill: '#555' }); } }) },
    { label: 'Gray and brown', raw: true, w: 1000, h: 420, note: 'Pick the step that reads most like a neutral gray (here from blue + orange) and mix a brown (mostly orange with a little blue, then shaded). Shown next to a plain library gray: the mixed ones carry a hint of the palette.', draw: s => { const gray = EXP.mix(P[0], P[1], 0.5), brown = EXP.mix(EXP.mix(P[1], P[0], 0.3), '#000000', 0.2); [[gray, 'Your gray'], [brown, 'Your brown'], ['#808080', 'Library gray']].forEach(([c, l], i) => { pvRect(s, 20 + i * 330, 20, 300, 300, c); EXP.T(s, 20 + i * 330, 360, l, 30, { 'font-weight': 600 }); EXP.T(s, 20 + i * 330, 400, c, 26, { fill: '#555' }); }); } }
  ];
})();

LAB_PREVIEWS['ex:5:1'] = (() => {
  const comp = (g, [bg, a, b, c]) => { pvRect(g, 0, 0, 1080, 1080, bg); pvCirc(g, 380, 420, 260, a); pvRect(g, 560, 520, 400, 400, b); pvCirc(g, 780, 260, 110, c); pvRect(g, 120, 820, 360, 80, c); };
  const sets = [['Luxury', ['#141014', '#C9A227', '#4B1D3F', '#EFE6D2']], ['Playful', ['#FFF6E5', '#FF5A5F', '#3EC1D3', '#FFC93C']], ['Organic', ['#F1EAD8', '#6B8E4E', '#8C5A3C', '#C2A878']], ['Technology', ['#0B1E3F', '#00C2FF', '#7B61FF', '#E8EEF7']]];
  return [{ label: 'Four recolorings', ...EXP.box(4, 4), note: 'Same shapes, only the colors change. Under each, note how the association could shift: gold can read as luxury in one place and as cheap in another; “tech blue” is a habit, not a law.', draw: s => EXP.grid(s, sets.map(([l, p]) => [l, g => comp(g, p)]), 4) }];
})();

LAB_PREVIEWS['ex:5:2'] = (() => {
  const pairs = [['#9E9E9E', '#FFFFFF', '#757575', '#FFFFFF'], ['#6FA8DC', '#FFFFFF', '#2B6CB0', '#FFFFFF'], ['#E0B000', '#FFFFFF', '#7A5F00', '#FFFFFF'], ['#FFFFFF', '#6FCF97', '#FFFFFF', '#23714A'], ['#E57373', '#FDECEA', '#B3261E', '#FDECEA']];
  const sw = (s, x, y, fg, bg) => { pvRect(s, x, y, 560, 130, bg, { stroke: PV_LINE, 'stroke-width': 2 }); EXP.T(s, x + 30, y + 80, 'Opening hours', 46, { fill: fg, 'font-weight': 400 }); const r = EXP.ratio(fg, bg); EXP.T(s, x + 580, y + 60, r.toFixed(2) + ':1', 34, { 'font-weight': 700, fill: r >= 4.5 ? '#1B7F3A' : '#B3261E' }); EXP.T(s, x + 580, y + 100, `${fg} on ${bg}`, 22, { fill: '#77777D' }); };
  return [{ label: 'Before → after', raw: true, w: 1900, h: 5 * 170 + 80, note: 'Left: failing pairs. Right: the smallest fix that passes AA (4.5:1 for normal text), keeping the same hue family. Usually the fix is just making the text darker, or the background darker when the text is white.', draw: s => { EXP.T(s, 0, 40, 'Before', 34, { fill: '#77777D' }); EXP.T(s, 960, 40, 'After', 34, { fill: '#77777D' }); pairs.forEach(([a, b, c, d], i) => { sw(s, 0, 70 + i * 170, a, b); sw(s, 960, 70 + i * 170, c, d); }); } }];
})();

/* ── Module 6 ── */
LAB_PREVIEWS['ex:6:0'] = (() => {
  const W = 1700, H = 1100, pg = 850, m = 90, gut = 30, cols = 3;
  const cw = (pg - 2 * m - (cols - 1) * gut) / cols;
  const colX = (p, c) => p * pg + m + c * (cw + gut);
  const spread = (s, grey) => {
    pvRect(s, 0, 0, W, H, '#fff', { stroke: PV_LINE, 'stroke-width': 4 }); pvLine(s, pg, 0, pg, H, PV_LINE, 3);
    pvRect(s, colX(0, 0), m, 2 * cw + gut, 520, grey ? '#C9C5BD' : '#7E9C6E');
    if (!grey) { pvCirc(s, 300, 330, 90, '#D9C27A'); pvPath(s, `M${colX(0, 0)} 610L360 360L560 610Z`, '#5D7F4C'); }
    pvText(s, colX(0, 0), 720, grey ? 'Headline' : 'After the rain', 64, { 'font-family': EXP.SERIF, 'font-weight': 700 });
    pvGreek(s, colX(0, 2), m, cw, 26, { lead: 30, bar: 10, seed: 2 });
    pvGreek(s, colX(0, 0), 780, cw, 8, { lead: 30, bar: 10, seed: 3 }); pvGreek(s, colX(0, 1), 780, cw, 8, { lead: 30, bar: 10, seed: 4 });
    [0, 1, 2].forEach(c => pvGreek(s, colX(1, c), m, cw, 30, { lead: 30, bar: 10, seed: 6 + c }));
    pvRect(s, colX(1, 1), 380, 2 * cw + gut, 300, grey ? '#C9C5BD' : '#B5835A');
  };
  const grid = s => { const st = { fill: 'rgba(224,53,143,.10)', stroke: PV_GUIDE, 'stroke-width': 2 }; [0, 1].forEach(p => { pvRect(s, p * pg + m, m, pg - 2 * m, H - 2 * m, 'none', { stroke: '#2F6FED', 'stroke-width': 3, 'stroke-dasharray': '12 8' }); for (let c = 0; c < cols; c++) pvRect(s, colX(p, c), m, cw, H - 2 * m, st.fill, st); }); for (let y = m; y < H - m; y += 30) pvLine(s, 0, y, W, y, 'rgba(47,111,237,.18)', 1); };
  return [
    { label: 'The spread', w: W, h: H, note: 'Start with a real spread (this one is a stand-in).', draw: s => spread(s) },
    { label: 'Grid drawn over', w: W, h: H, note: 'Blue dashed: margins. Pink: three columns per page with gutters between. Faint blue: the baseline grid the text lines sit on. Find the grid from the edges you can see; don’t invent it.', draw: s => { spread(s); grid(s); } },
    { label: 'Rebuilt', w: W, h: H, note: 'The rebuild uses only your grid: gray boxes for images, placeholder text, a placeholder headline. If it matches the original’s structure, you found the right grid.', draw: s => { spread(s, true); grid(s); } }
  ];
})();

LAB_PREVIEWS['ex:6:1'] = (() => {
  const W = 850, H = 1100, m = 80;
  const page = (g, cols) => {
    const gut = 30, cw = (W - 2 * m - (cols - 1) * gut) / cols, x = c => m + c * (cw + gut);
    pvText(g, m, 170, 'Saving the corner store', cols === 1 ? 56 : 60, { 'font-family': EXP.SERIF, 'font-weight': 700 });
    if (cols === 1) { pvRect(g, m, 220, W - 2 * m, 300, '#C9C5BD'); pvGreek(g, m + 60, 560, W - 2 * m - 120, 10, { lead: 32, bar: 11, seed: 2 }); pvText(g, m + 60, 930, '“We aren’t just a shop.”', 40, { 'font-family': EXP.SERIF, 'font-style': 'italic', fill: PV_ACC }); pvGreek(g, m + 60, 970, W - 2 * m - 120, 3, { lead: 32, bar: 11, seed: 3 }); }
    if (cols === 2) { pvRect(g, m, 220, W - 2 * m, 320, '#C9C5BD'); pvGreek(g, x(0), 580, cw, 15, { lead: 30, bar: 10, seed: 4 }); pvText(g, x(1), 620, '“We aren’t', 40, { 'font-family': EXP.SERIF, 'font-style': 'italic', fill: PV_ACC }); pvText(g, x(1), 668, 'just a shop.”', 40, { 'font-family': EXP.SERIF, 'font-style': 'italic', fill: PV_ACC }); pvGreek(g, x(1), 720, cw, 9, { lead: 30, bar: 10, seed: 5 }); }
    if (cols === 3) { pvRect(g, x(1), 220, 2 * cw + gut, 380, '#C9C5BD'); pvGreek(g, x(0), 220, cw, 26, { lead: 30, bar: 10, seed: 6 }); pvText(g, x(1), 660, '“We aren’t just a shop.”', 34, { 'font-family': EXP.SERIF, 'font-style': 'italic', fill: PV_ACC }); pvGreek(g, x(1), 700, cw, 11, { lead: 30, bar: 10, seed: 7 }); pvGreek(g, x(2), 700, cw, 11, { lead: 30, bar: 10, seed: 8 }); }
    for (let c = 0; c < cols; c++) pvRect(g, x(c), m, cw, H - 2 * m, 'none', { stroke: PV_GUIDE, 'stroke-width': 2, 'stroke-dasharray': '10 8', opacity: 0.6 });
  };
  return [{ label: 'Three grids', ...EXP.box(3, 3, W, H), note: 'Same headline, image, text and pull quote. One column feels calm and bookish; two feels like a magazine feature; three feels newsy and gives the image and quote more places to go. Pink dashes show the columns.', draw: s => EXP.grid(s, [['1 column', g => page(g, 1)], ['2 columns', g => page(g, 2)], ['3 columns', g => page(g, 3)]], 3, W, H) }];
})();

LAB_PREVIEWS['ex:6:2'] = (() => {
  const W = 850, H = 1100, m = 80, gut = 30, cw = (W - 2 * m - 2 * gut) / 3, x = c => m + c * (cw + gut);
  const base = (g, broken) => {
    pvText(g, m, 170, 'Saving the corner store', 60, { 'font-family': EXP.SERIF, 'font-weight': 700 });
    if (broken) pvRect(g, x(1), 200, W - x(1), 420, '#8A9A7B', { transform: '' }); else pvRect(g, x(1), 220, 2 * cw + gut, 380, '#C9C5BD');
    pvGreek(g, x(0), 220, cw, 26, { lead: 30, bar: 10, seed: 6 });
    pvGreek(g, x(1), 700, cw, 11, { lead: 30, bar: 10, seed: 7 }); pvGreek(g, x(2), 700, cw, 11, { lead: 30, bar: 10, seed: 8 });
    for (let c = 0; c < 3; c++) pvRect(g, x(c), m, cw, H - 2 * m, 'none', { stroke: PV_GUIDE, 'stroke-width': 2, 'stroke-dasharray': '10 8', opacity: 0.6 });
  };
  return [
    { label: 'Before', w: W, h: H, note: 'The three-column version, everything on the grid.', draw: s => { pvBoard(s, 0, 0, W, H); base(s, false); } },
    { label: 'One break', w: W, h: H, note: 'One deliberate break: the photo of the store now bleeds off the right edge and rises above the text line, as if the store is pushing out of the page. Everything else stays on the grid, so the break reads as a choice, not a mistake.', draw: s => { pvBoard(s, 0, 0, W, H); const g = pvG(s); g.setAttribute('clip-path', pvClip(s, 0, 0, W, H)); base(g, true); } }
  ];
})();
