/* Check-your-work previews: Modules 3 and 4 (typography) */
(() => {
  const SERIF = 'Georgia, serif', SANS = 'Segoe UI, Arial, sans-serif', RED = '#C8102E', BLUE = '#2F6FED', CYAN = '#22A7D8';
  const T = (s, x, y, str, size, ex = {}) => pvText(s, x, y, str, size, Object.assign({ 'font-family': SANS }, ex));
  const lbl = (s, x, y, str, ex = {}) => T(s, x, y, str, 26, Object.assign({ fill: '#77777D' }, ex));

  /* 3-1:A anatomy guides. metrics as fractions of the em */
  const specimen = (s, family, m) => {
    const size = 210, base = 620, x = 90;
    T(s, x, base, 'Hamburg', size, { 'font-family': family });
    [['ascender', m.a, 0], ['cap height', m.c, 1], ['x-height', m.x, 1], ['baseline', 0, 1], ['descender', -m.d, 1]].forEach(([n, f, right]) => {
      const y = base - f * size; pvLine(s, 30, y, 1050, y, CYAN, 2); lbl(s, right ? 1046 : 36, y - 8, n, { fill: '#1478A8', 'text-anchor': right ? 'end' : 'start' });
    });
    lbl(s, 90, 900, `x-height ≈ ${Math.round(m.x / m.c * 100)}% of the cap height`, { 'font-size': 36, fill: PV_INK });
  };

  /* 3-2:A kerning */
  const WORD = 'TAVOLA', KERN = [0, -70, -110, -40, 0, -60]; /* thousandths of an em, applied before each letter */
  const word = (s, kerned, ex = {}) => {
    const size = 190;
    T(s, 540, 600, WORD, size, Object.assign({ 'font-family': 'Arial, sans-serif', 'font-weight': 700, 'text-anchor': 'middle', style: 'font-kerning:none', dx: kerned ? KERN.map(k => (k / 1000 * size).toFixed(1)).join(' ') : '0' }, ex));
  };

  /* 3-1:C pairing boards */
  const pairing = (g, hf, hw, bf) => {
    T(g, 80, 220, 'Community Garden', 84, { 'font-family': hf, 'font-weight': hw });
    T(g, 80, 320, 'Opens on Maple Street', 84, { 'font-family': hf, 'font-weight': hw });
    T(g, 80, 410, 'Plots, tools and Saturday workshops', 40, { 'font-family': bf, 'font-weight': 600, fill: '#444' });
    ['Twenty raised beds are ready for neighbors who want to', 'grow food or flowers. Tools are shared, water is free, and', 'Saturday workshops cover soil, seeds and composting.'].forEach((t, i) => T(g, 80, 520 + i * 50, t, 31, { 'font-family': bf }));
  };

  /* 3-2:D five treatments */
  const treat = [
    g => { T(g, 200, 200, 'Chapter One', 54, { 'font-family': SERIF, 'font-style': 'italic' }); pvGreek(g, 200, 280, 680, 18, { lead: 38, bar: 10, mode: 'just', fill: '#555', seed: 3 }); },
    g => { T(g, 80, 260, 'The Long', 150, { 'font-family': SERIF, 'font-weight': 700 }); T(g, 80, 400, 'Way Home', 150, { 'font-family': SERIF, 'font-weight': 700 }); pvGreek(g, 80, 480, 430, 14, { lead: 34, bar: 10, seed: 5 }); pvGreek(g, 570, 480, 430, 14, { lead: 34, bar: 10, seed: 9 }); },
    g => { pvRect(g, 0, 300, 1080, 480, '#1E5631'); T(g, 80, 500, 'Platform 2', 150, { fill: '#fff', 'font-weight': 700 }); T(g, 80, 660, '→ Downtown', 110, { fill: '#fff', 'font-weight': 600 }); },
    g => { T(g, 80, 160, 'SPEC SHEET 04', 40, { 'font-family': 'Consolas, monospace', 'font-weight': 700 }); for (let i = 0; i < 12; i++) { pvLine(g, 80, 210 + i * 64, 1000, 210 + i * 64, '#BBB', 2); T(g, 80, 252 + i * 64, ['Width', 'Height', 'Weight', 'Voltage', 'Output', 'Range'][i % 6], 30, { 'font-family': 'Consolas, monospace' }); T(g, 1000, 252 + i * 64, (120 + i * 37) + '.0', 30, { 'font-family': 'Consolas, monospace', 'text-anchor': 'end' }); } },
    g => { const c = pvClip(g, 0, 0, 1080, 1080); const k = pvG(g); k.setAttribute('clip-path', c); T(k, 540, 640, 'LOUD', 420, { 'font-weight': 900, 'text-anchor': 'middle', transform: 'rotate(-12 540 540)' }); T(k, 560, 900, 'quiet', 90, { 'font-family': SERIF, 'font-style': 'italic', fill: RED }); }
  ];

  /* 4-1:B type on a path */
  const onPath = (s, d, text, ex = {}) => { const id = pvId('pvp'), defs = S('defs', {}, s); S('path', { id, d }, defs); pvPath(s, d, 'none', { stroke: '#9A968F', 'stroke-width': 3, 'stroke-dasharray': '10 8' }); const t = S('text', Object.assign({ 'font-size': 92, 'font-family': SANS, 'font-weight': 700, fill: PV_INK }, ex), s); const tp = S('textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' }, t); tp.textContent = text; };
  const ARC = 'M160 700Q540 220 920 700', ARC_R = 'M920 700Q540 220 160 700';

  /* 4-1:C constructed poster */
  const constructed = (s, grid) => {
    pvBoard(s, 0, 0, 1080, 1350);
    if (grid) for (let i = 0; i <= 12; i++) pvLine(s, 60 + i * 80, 0, 60 + i * 80, 1350, CYAN, 1.5);
    const k = pvG(s); k.setAttribute('clip-path', pvClip(s, 0, 0, 1080, 1350));
    const r = 'rotate(-30 540 675)';
    pvRect(k, -200, 520, 1500, 46, PV_INK, { transform: r }); pvRect(k, -200, 760, 1500, 22, RED, { transform: r }); pvRect(k, 140, -200, 28, 1800, PV_INK);
    T(k, 210, 500, 'NEW', 120, { 'font-weight': 800, transform: r }); T(k, 260, 720, 'FORMS', 160, { 'font-weight': 800, transform: r });
    T(k, 200, 1180, 'BUILD', 330, { 'font-weight': 900 }); T(k, 210, 1290, 'GALLERY 4 · OCT 3–28', 34, { 'font-weight': 700, 'letter-spacing': 4 });
  };

  /* 4-2 helpers */
  const env = {
    warp: g => onPath(g, 'M170 640Q540 400 910 640', 'ROAD', { 'font-size': 190, 'font-weight': 900 }),
    mesh: g => { const t = S('text', { x: 540, y: 640, 'font-size': 190, 'font-weight': 900, 'font-family': SANS, 'text-anchor': 'middle', fill: PV_INK }, g); ['R', 'O', 'A', 'D'].forEach((c, i) => { const ts = S('tspan', { 'font-size': [170, 250, 250, 170][i], dy: i === 1 ? 40 : i === 3 ? -40 : 0 }, t); ts.textContent = c; }); },
    top: g => { pvPath(g, 'M150 420H930L870 540L930 660H150L210 540Z', '#E9E4F2', { stroke: '#8D7FB8', 'stroke-width': 3, 'stroke-dasharray': '10 8' }); T(g, 540, 615, 'ROAD', 190, { 'font-weight': 900, 'text-anchor': 'middle', transform: 'translate(540 540) scale(1.25 1.05) translate(-540 -540)' }); }
  };
  const HI = ['M380 250V800', 'M380 610Q380 470 500 470Q610 470 610 610V800', 'M770 520V800'];
  const hi = (g, stroke, w = 64) => { HI.forEach(d => pvPath(g, d, 'none', { stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); pvCirc(g, 770, 400, w * 0.62, stroke); };
  const ember = (g, fill = PV_INK, flame = PV_ACC) => { T(g, 520, 610, 'ember', 220, { 'font-family': SERIF, fill, 'text-anchor': 'middle', 'letter-spacing': -4 }); pvPath(g, 'M846 455C890 500 905 545 880 580C860 608 820 605 812 575C805 548 828 525 846 455Z', flame, { transform: 'translate(22 0)' }); };

  Object.assign(LAB_PREVIEWS, {
    '3-1:A': [
      { label: 'Serif (Georgia)', note: 'Guides on the five metric lines. Round letters (o, e, g) overshoot the x-height and baseline slightly so they look the same size as flat ones. Guide positions here are approximate.', draw: s => { pvBoard(s); specimen(s, SERIF, { a: 0.76, c: 0.69, x: 0.48, d: 0.22 }); } },
      { label: 'Sans (Segoe UI)', note: 'The same word in a sans. Compare the x-height ratio: a taller x-height reads larger at the same point size.', draw: s => { pvBoard(s); specimen(s, SANS, { a: 0.74, c: 0.70, x: 0.50, d: 0.21 }); } }
    ],
    '3-1:B': [
      { label: 'Figures', note: 'Oldstyle figures (top) rise and fall like lowercase and sit quietly in running text. Lining figures (bottom) are all cap height and line up in tables.', draw: s => { pvBoard(s); lbl(s, 100, 260, 'Oldstyle (Georgia default)'); T(s, 100, 400, '1234567890', 130, { 'font-family': SERIF }); lbl(s, 100, 600, 'Lining'); T(s, 100, 740, '1234567890', 130, { style: 'font-variant-numeric:lining-nums tabular-nums' }); } },
      { label: 'Spanish check', note: 'Check that your font has every accented letter and the inverted marks before you commit to it. A missing glyph shows as a box or a fallback font.', draw: s => { pvBoard(s); T(s, 100, 400, '¿Dónde está', 110, { 'font-family': SERIF }); T(s, 100, 540, 'la niña?', 110, { 'font-family': SERIF }); T(s, 100, 720, 'á é í ó ú ñ ¿ ¡', 80, { 'font-family': SERIF, fill: PV_ACC }); } }
    ],
    '3-1:C': [
      { label: 'Three pairings', ...pvRowBox(3), note: '1 one superfamily, 2 serif headline with sans text, 3 sans headline with serif text. Same content and styles; only the style definitions changed.', draw: s => pvRow(s, [g => pairing(g, SANS, 800, SANS), g => pairing(g, SERIF, 700, SANS), g => pairing(g, SANS, 900, SERIF)], ['1 · Superfamily', '2 · Serif + sans', '3 · Sans + serif']) }
    ],
    '3-2:A': [
      { label: 'Kerning 0', note: 'With kerning off, T–A and A–V leave big holes while L–A looks open. The word looks spotty.', draw: s => { pvBoard(s); word(s, false); } },
      { label: 'Kerned', note: 'Gaps evened by eye: TA −70, AV −110, VO −40, LA −60. Aim for equal area between letters, not equal distance.', draw: s => { pvBoard(s); word(s, true); lbl(s, 540, 820, 'TA −70 · AV −110 · VO −40 · OL 0 · LA −60', { 'text-anchor': 'middle', 'font-size': 34 }); } },
      { label: 'Upside-down check', note: 'Rotated 180°, you stop reading the word and see only shapes and gaps. Any hole that still jumps out needs another pass.', draw: s => { pvBoard(s); word(s, true, { transform: 'rotate(180 540 540)' }); } }
    ],
    '3-2:B': [
      { label: 'Untracked vs tracked', raw: true, w: 2280, h: 1240, note: 'Left untracked, right tracked: large lowercase tightened (−20), small caps opened (+100), tiny captions loosened a little (+20).', draw: s => { pvBoard(s, 60, 80, 1080, 1080, 'Untracked'); pvBoard(s, 1200, 80, 1080, 1080, 'Tracked'); [[60, 0], [1200, 1]].forEach(([x, t]) => { T(s, x + 70, 400, 'making space', 130, { 'letter-spacing': t ? -2.6 : 0 }); T(s, x + 70, 620, 'MAKING SPACE', 44, { 'font-weight': 600, 'letter-spacing': t ? 4.4 : 0 }); T(s, x + 70, 800, 'Making space · photo by the author', 30, { fill: '#555', 'letter-spacing': t ? 0.6 : 0 }); }); } }
    ],
    '3-2:C': [
      { label: 'Comfortable block', note: 'Ragged right, about 60 characters per line, leading about 140% of the size. The edge has a gentle, uneven rhythm and no line is very short.', draw: s => { pvBoard(s); pvGreek(s, 200, 260, 680, 16, { lead: 36, bar: 12 }); } },
      { label: 'Justified, no hyphens', note: 'Justified without hyphenation: the yellow lines have gaps much wider than the others. When wide gaps stack vertically they form rivers.', draw: s => { pvBoard(s); pvGreek(s, 200, 260, 680, 16, { lead: 36, bar: 12, mode: 'just', minW: 40, maxW: 150, loose: true }); } },
      { label: 'Hyphenation on', note: 'With hyphenation and justification limits, words can break, so the spacing evens out. Check that no more than two lines in a row end in a hyphen.', draw: s => { pvBoard(s); pvGreek(s, 200, 260, 680, 16, { lead: 36, bar: 12, mode: 'hyph', minW: 40, maxW: 150 }); } }
    ],
    '3-2:D': [
      { label: 'Five treatments', ...pvRowBox(5), note: 'Same text, five jobs: classic book, editorial, signage, technical and expressive. Label each artboard with face, size/leading, measure, alignment and tracking.', draw: s => pvRow(s, treat, ['1 · Book', '2 · Editorial', '3 · Signage', '4 · Technical', '5 · Expressive']) }
    ],
    '3-2:E': [
      { label: 'Single-line composer', w: 850, h: 1100, note: 'Each line is set on its own, so some lines get stretched. With H&J Violations on, InDesign highlights the loose ones in yellow.', draw: s => { pvBoard(s, 0, 0, 850, 1100); pvGreek(s, 110, 160, 630, 22, { lead: 36, bar: 12, mode: 'just', minW: 40, maxW: 140, loose: true, seed: 11 }); } },
      { label: 'Paragraph composer', w: 850, h: 1100, note: 'The Paragraph Composer weighs the whole paragraph, so spacing is spread more evenly. With hyphenation it is even, gray texture.', draw: s => { pvBoard(s, 0, 0, 850, 1100); pvGreek(s, 110, 160, 630, 22, { lead: 36, bar: 12, mode: 'hyph', minW: 40, maxW: 140, seed: 11 }); } },
      { label: 'Optical margin', w: 850, h: 1100, note: 'Opening quotes and hyphens hang just outside the frame edge, so the left margin looks straight to the eye.', draw: s => { pvBoard(s, 0, 0, 850, 1100); pvLine(s, 110, 120, 110, 520, PV_GUIDE, 2, { 'stroke-dasharray': '10 8' }); T(s, 78, 206, '“', 110, { 'font-family': SERIF, fill: PV_ACC }); pvGreek(s, 110, 170, 630, 9, { lead: 40, bar: 12, mode: 'hyph', minW: 40, maxW: 140, seed: 4 }); } }
    ],
    '4-1:A': [
      { label: 'Reference sheet', note: 'One word, one property each. Horizontal scale distorts strokes (verticals get thick); a variable font’s width axis keeps them even.', draw: s => {
        pvBoard(s);
        const cell = (x, y, name, fn) => { fn(x, y); lbl(s, x, y + 60, name); };
        cell(70, 220, 'Horizontal scale 150%', (x, y) => T(s, 0, 0, 'move', 110, { transform: `translate(${x} ${y}) scale(1.5 1)` }));
        cell(590, 220, 'Vertical scale 150%', (x, y) => T(s, 0, 0, 'move', 110, { transform: `translate(${x} ${y}) scale(1 1.5)` }));
        cell(70, 540, 'Baseline shift', (x, y) => { const t = T(s, x, y, '', 110); ['m', 'o', 'v', 'e'].forEach((c, i) => { const ts = S('tspan', { dy: i ? (i % 2 ? -30 : 30) : 0 }, t); ts.textContent = c; }); });
        cell(590, 540, 'Character rotation', (x, y) => T(s, x, y, 'move', 110, { rotate: '0 -15 15 -10' }));
        cell(70, 860, 'Tracking +200', (x, y) => T(s, x, y, 'move', 110, { 'letter-spacing': 22 }));
        cell(590, 860, 'Weight axis (variable)', (x, y) => T(s, x, y, 'move', 110, { 'font-weight': 900 }));
      } }
    ],
    '4-1:B': [
      { label: 'On the curve', note: 'Text follows the path (dashed). Brackets at each end set where it starts and stops; the middle bracket flips it.', draw: s => { pvBoard(s); onPath(s, ARC, 'along the hill'); } },
      { label: 'Flipped', note: 'Drag the center bracket across the path and the text flips to the other side, reading upside down. Use it for the bottom of a circular badge.', draw: s => { pvBoard(s); onPath(s, ARC_R, 'along the hill', { dy: 70 }); } }
    ],
    '4-1:C': [
      { label: 'Grid and angle', w: 1080, h: 1350, note: 'Twelve columns (blue) and one angle, 30°, used for every rotated element. Type rests on the black beam.', draw: s => constructed(s, true) },
      { label: 'Finished', w: 1080, h: 1350, note: 'Heavy black and red rules act as structure. The biggest word runs off the bottom edge. One bold sans in three sizes.', draw: s => constructed(s, false) }
    ],
    '4-1:D': [
      { label: 'Arc warp (live)', note: 'A gentle Arc warp (about 15–20%). The text stays editable and the warp shows as an effect in the Appearance panel, so you can change or remove it. Approximate rendering.', draw: s => { pvBoard(s); onPath(s, 'M170 640Q540 470 910 640', 'Saturday', { 'font-size': 160, 'font-weight': 800 }); pvPath(s, 'M170 640Q540 470 910 640', 'none'); } },
      { label: 'Transform copies', note: 'Effect > Distort & Transform > Transform with 4 copies, a small move and rotation. One live word builds the whole repetition.', draw: s => { pvBoard(s); for (let i = 4; i >= 0; i--) T(s, 220 + i * 30, 620 - i * 50, 'echo', 200, { 'font-weight': 800, fill: i ? `rgba(20,20,20,${0.18 + 0.12 * (4 - i)})` : PV_INK, transform: `rotate(${-i * 4} 540 540)` }); } }
    ],
    '4-2:A': [
      { label: 'Three envelopes', ...pvRowBox(3), note: 'Warp (Arc), Mesh (middle swells) and Top Object (fills a banner shape). Warp and mesh distort stroke weights; compare which looks most even. Approximate renderings.', draw: s => pvRow(s, [env.warp, env.mesh, env.top], ['Warp · Arc 20%', 'Mesh · 2 × 4', 'Top Object']) }
    ],
    '4-2:B': [
      { label: 'Three versions', ...pvRowBox(3), note: '1 one letter much larger, 2 letters climbing a staircase, 3 two letters overlapping into one unit. All three are still live, editable type.', draw: s => pvRow(s, [
        g => { const t = T(g, 120, 700, '', 150, { 'font-weight': 800 }); [['g', 420], ['o', 150], [' big', 150]].forEach(([c, z]) => { const ts = S('tspan', { 'font-size': z }, t); ts.textContent = c; }); },
        g => { const t = T(g, 120, 900, '', 150, { 'font-weight': 800 }); 'go big'.split('').forEach((c, i) => { const ts = S('tspan', { dy: i ? -80 : 0 }, t); ts.textContent = c; }); },
        g => { T(g, 300, 700, 'g', 420, { 'font-weight': 800 }); T(g, 470, 700, 'o', 420, { 'font-weight': 800, fill: PV_ACC, 'fill-opacity': 0.85 }); T(g, 300, 900, 'big', 150, { 'font-weight': 800 }); }
      ], ['1 · Scale', '2 · Staircase', '3 · Overlap']) }
    ],
    '4-2:C': [
      { label: 'Sketch as template', note: 'Your photographed sketch, dimmed and locked on a template layer.', draw: s => { pvBoard(s); const f = pvBlur(s, 3); const g = pvG(s); g.setAttribute('filter', f); hi(g, '#BDB8AE', 70); hi(pvG(g, 'translate(6 -4)'), '#CFCAC0', 58); } },
      { label: 'Pen tracing', note: 'Clean vector with anchors only at the ends and curve extremes. Few points, smooth curves.', draw: s => { pvBoard(s); hi(s, PV_INK); [[380, 250], [380, 800], [500, 470], [610, 800], [770, 520], [770, 800]].forEach(([x, y]) => pvRect(s, x - 9, y - 9, 18, 18, '#fff', { stroke: BLUE, 'stroke-width': 3 })); } },
      { label: 'Image Trace', note: 'The automatic trace follows every wobble in the photo: dozens of anchors and lumpy edges. Harder to edit, and it shows when enlarged.', draw: s => { pvBoard(s); hi(s, PV_INK); for (let y = 260; y <= 790; y += 32) [348, 412].forEach(x => pvRect(s, x - 6 + (y % 3), y, 12, 12, '#fff', { stroke: BLUE, 'stroke-width': 2 })); for (let a = 0; a < 14; a++) { const t = Math.PI + a / 13 * Math.PI; pvRect(s, 495 + Math.cos(t) * 145 - 6, 610 + Math.sin(t) * 150 - 6, 12, 12, '#fff', { stroke: BLUE, 'stroke-width': 2 }); } for (let y = 540; y <= 790; y += 32) [738, 802].forEach(x => pvRect(s, x - 6, y, 12, 12, '#fff', { stroke: BLUE, 'stroke-width': 2 })); } }
    ],
    '4-2:D': [
      { label: 'Set and kerned', note: 'The name set in the chosen font and kerned. It is correct, but anyone with the font could make it.', draw: s => { pvBoard(s); T(s, 520, 610, 'ember', 220, { 'font-family': SERIF, 'text-anchor': 'middle', 'letter-spacing': -4 }); } },
      { label: 'One distinctive move', note: 'Outlined, with one change: a small flame grows from the last letter. One move is enough; three would be noise.', draw: s => { pvBoard(s); ember(s); } },
      { label: 'Tests', ...pvRowBox(3), note: 'Tiny, reversed and upside down. The flame must survive at 16 px, the reversed version needs checking for thin parts, and upside down reveals uneven spacing.', draw: s => pvRow(s, [g => ember(pvG(g, 'translate(470 520) scale(0.13)')), g => { pvRect(g, 0, 0, 1080, 1080); ember(g, '#fff'); }, g => ember(pvG(g, 'rotate(180 540 540)'))], ['16 px', 'Reversed', 'Upside down']) }
    ]
  });
})();
