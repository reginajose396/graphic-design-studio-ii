/* Check-your-work previews: Lesson 1.2 and Module 2 */
(() => {
  const GRAY = '#D9D9D9', PINK = 'rgba(232,62,140,.5)', CYAN = '#22A7D8';
  const EVENT = ['Maple Street Block Party', 'Saturday, June 14 · 2–7 pm', 'Maple Street between 3rd and 5th', 'Food, music and a kids’ corner', 'Free · all neighbors welcome'];

  /* 1-2 helpers */
  const cols6 = (s, show) => { const m = 60, w = 960, g = 16, cw = (w - g * 5) / 6; for (let i = 0; i < 6; i++) { const x = m + i * (cw + g); if (show === 'rect') pvRect(s, x, m, cw, 1350 - 2 * m, '#CFE4F2', { stroke: CYAN, 'stroke-width': 2 }); else { pvLine(s, x, 0, x, 1350, CYAN, 2); pvLine(s, x + cw, 0, x + cw, 1350, CYAN, 2); } } if (show !== 'rect') { pvLine(s, 0, m, 1080, m, CYAN, 2); pvLine(s, 0, 1350 - m, 1080, 1350 - m, CYAN, 2); } };
  const poster = (s, f) => {
    pvBoard(s, 0, 0, 1080, 1350);
    const g = pvG(s); if (f) g.setAttribute('filter', f);
    pvText(g, 90, 330, 'Block', 230, { 'font-weight': 800 }); pvText(g, 90, 540, 'Party', 230, { 'font-weight': 800 });
    pvText(g, 96, 660, 'MAPLE STREET · SAT JUNE 14 · 2–7 PM', 38, { 'font-weight': 600, 'letter-spacing': 5 });
    ['Between 3rd and 5th.', 'Food, music and a kids’ corner.', 'Free · all neighbors welcome.'].forEach((t, i) => pvText(g, 96, 1060 + i * 56, t, 40, { fill: '#555' }));
  };
  const stack = (s, spacers) => {
    pvBoard(s, 0, 0, 600, 750);
    const items = [[48], ['Block Party', 64, 800], [16], ['Saturday, June 14 · 2–7 pm', 28, 600], [8], ['Maple Street, 3rd to 5th', 28, 400], [48], ['Food and live music', 24, 400], [8], ['Kids’ corner', 24, 400], [8], ['Bring a chair', 24, 400], [32], ['FREE', 28, 800]];
    let y = 0;
    items.forEach(it => {
      if (it.length === 1) { if (spacers) { pvRect(s, 48, y, 504, it[0], PINK); pvText(s, 520, y + it[0] / 2 + 8, String(it[0]), 18, { fill: '#9b1c5a', 'text-anchor': 'end', 'font-weight': 700 }); } y += it[0]; }
      else { pvText(s, 48, y + it[1] * 0.78, it[0], it[1], { 'font-weight': it[2] }); y += it[1]; }
    });
  };
  const keyAlign = (s, after) => {
    pvBoard(s);
    const hx = after ? 200 : 130, cx = after ? 200 : 260;
    pvText(s, hx, 210, 'Night Market Returns', 64, { 'font-weight': 700 });
    pvRect(s, 200, after ? 258 : 270, 680, 460, '#C9C4BA'); pvLine(s, 200, after ? 258 : 270, 880, after ? 718 : 730, '#ADA79C', 4); pvLine(s, 880, after ? 258 : 270, 200, after ? 718 : 730, '#ADA79C', 4);
    pvRect(s, 196, after ? 254 : 266, 688, 468, 'none', { stroke: '#2F6FED', 'stroke-width': 8 });
    pvText(s, cx, after ? 778 : 800, 'Photo: the 2024 market on Maple Street.', 34, { fill: '#555' });
    if (after) { pvLine(s, 200, 120, 200, 900, PV_GUIDE, 3, { 'stroke-dasharray': '14 10' }); [[222, 258], [718, 742]].forEach(([a, b]) => { pvRect(s, 900, a, 60, b - a, PINK); pvText(s, 970, (a + b) / 2 + 10, '24', 28, { fill: '#9b1c5a', 'font-weight': 700 }); }); }
  };

  /* 2-1 helpers */
  const dots = (s, sx, sy, style) => { const n = 6, w = sx * (n - 1), hh = sy * (n - 1), x0 = 540 - w / 2, y0 = 540 - hh / 2; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const st = style ? style(r, c) : {}; pvCirc(s, x0 + c * sx, y0 + r * sy, 20, st.fill || PV_INK, st.stroke ? { stroke: PV_INK, 'stroke-width': 4 } : {}); } return { x0, y0 }; };
  const hollowOdd = (r, c) => c % 2 ? { fill: '#fff', stroke: 1 } : {};
  const kanizsa = (s, r, outline) => { const v = [[540, 260], [800, 710], [280, 710]]; v.forEach(([x, y]) => pvCirc(s, x, y, r)); const d = `M${v.map(p => p.join(' ')).join('L')}Z`; if (outline) pvPath(s, d, 'none', { stroke: PV_ACC, 'stroke-width': 4, 'stroke-dasharray': '12 10' }); else pvPath(s, d, '#fff'); };
  const PROF = [[140, 120], [95, 290], [60, 380], [8, 470], [70, 520], [40, 585], [72, 630], [38, 720], [110, 830], [160, 960]];
  const right = PROF.map(([x, y]) => [540 + x, y]), left = PROF.map(([x, y]) => [540 - x, y]);
  const vase = () => `${pvSmooth(left)}L${right[right.length - 1].join(' ')}${pvSmooth([...right].reverse()).replace(/^M[^C]*/, '')}Z`;

  /* 2-2 helpers */
  const LEAF = 'M540 170C770 300 820 650 540 910C260 650 310 300 540 170Z';
  const anchor = (s, x, y, sel) => pvRect(s, x - 9, y - 9, 18, 18, sel ? '#2F6FED' : '#fff', { stroke: '#2F6FED', 'stroke-width': 3 });
  const handle = (s, x1, y1, x2, y2) => { pvLine(s, x1, y1, x2, y2, '#2F6FED', 2); pvCirc(s, x2, y2, 7, '#2F6FED'); };
  const house = (s, fill = PV_INK, bg) => {
    const m = pvMask(s, g => { pvCirc(g, 540, 600, 54); pvPath(g, 'M512 630H568L590 770H490Z'); pvRect(g, 380, 460, 70, 70); pvRect(g, 630, 460, 70, 70); });
    pvPath(s, 'M540 240L800 480H760V860H320V480H280Z', fill, { mask: m });
  };

  Object.assign(LAB_PREVIEWS, {
    '1-2:A': [
      { label: 'After step 3', w: 1080, h: 1350, note: 'Six column rectangles inside a margin, with equal gutters between them. Rows: 1.', draw: s => { pvBoard(s, 0, 0, 1080, 1350); cols6(s, 'rect'); } },
      { label: 'Finished', w: 1080, h: 1350, note: 'The rectangles have become guides (Ctrl+5): six columns and the margin lines. Lock them so they don’t move while you work.', draw: s => { pvBoard(s, 0, 0, 1080, 1350); cols6(s, 'guides'); } }
    ],
    '1-2:B': [
      { label: 'Before (step 1)', w: 1080, h: 1350, note: 'Everything in one size and weight. All the information is there, but nothing tells the eye where to start.', draw: s => { pvBoard(s, 0, 0, 1080, 1350); EVENT.forEach((t, i) => pvText(s, 90, 200 + i * 64, t, 40)); } },
      { label: 'Three levels', w: 1080, h: 1350, note: 'Primary: huge and heavy. Secondary: caps, tracked out, medium weight. Tertiary: body size in gray. Each level changes at least two things.', draw: s => poster(s) } ,
      { label: 'Squint test', w: 1080, h: 1350, note: 'Blurred, the title is still obvious, the secondary line reads as one band, and the body is a soft texture. The order survives.', draw: s => poster(s, pvBlur(s, 12)) }
    ],
    '1-2:C': [
      { label: 'With spacers', w: 600, h: 750, note: 'Pink spacers show every gap: 8 inside a group, 16 between related lines, 32 and 48 between groups. Inside gaps are always smaller than outside gaps.', draw: s => stack(s, true) },
      { label: 'Spacers hidden', w: 600, h: 750, note: 'With the spacers layer hidden, the groups read clearly because the spacing is consistent.', draw: s => stack(s, false) }
    ],
    '1-2:D': [
      { label: 'Before', note: 'Headline, image and caption start at three different left edges. The image (blue outline) is the key object.', draw: s => keyAlign(s, false) },
      { label: 'Finished', note: 'Aligned left to the image, which did not move. Gaps are exactly 24 px each, set with Distribute Spacing.', draw: s => keyAlign(s, true) }
    ],
    '2-1:A': [
      { label: 'Equal', note: 'Equal spacing: you see one field, with no rows or columns winning.', draw: s => { pvBoard(s); dots(s, 120, 120); } },
      { label: 'Rows', note: 'Horizontal gap half the vertical gap: the dots group into rows (proximity).', draw: s => { pvBoard(s); dots(s, 80, 160); } },
      { label: 'Columns', note: 'Vertical gap half the horizontal gap: now you see columns.', draw: s => { pvBoard(s); dots(s, 160, 80); } },
      { label: 'Similarity', note: 'Equal spacing, every other column hollow: columns appear because similar items group.', draw: s => { pvBoard(s); dots(s, 120, 120, hollowOdd); } },
      { label: 'Conflict', note: 'Rows by proximity, columns by similarity. Which wins for you? For most people strong proximity beats a fill change, but it is a tendency, not a rule.', draw: s => { pvBoard(s); dots(s, 90, 170, hollowOdd); } }
    ],
    '2-1:B': [
      { label: 'Common region', note: 'Light gray rounded rectangles behind pairs of columns. The dots now read as three column pairs.', draw: s => { pvBoard(s); [0, 1, 2].forEach(i => pvRect(s, 200 + i * 240, 200, 200, 680, GRAY, { rx: 40 })); dots(s, 120, 120); } },
      { label: 'Connectedness', note: 'Dots joined by 4 px lines group into pairs, even though the spacing is equal. Lines are one of the strongest grouping cues.', draw: s => { pvBoard(s); const { x0, y0 } = dots(s, 120, 120); for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c += 2) pvLine(s, x0 + c * 120, y0 + r * 120, x0 + (c + 1) * 120, y0 + r * 120); dots(s, 120, 120); } },
      { label: 'Combined', note: 'Proximity says rows; the gray regions say columns. Record which reading you see first.', draw: s => { pvBoard(s); [0, 1, 2].forEach(i => pvRect(s, 275 + i * 180, 75, 170, 930, GRAY, { rx: 40 })); dots(s, 90, 170); } }
    ],
    '2-1:C': [
      { label: 'After step 2', note: 'A triangle (dashed here) with a 120 px circle centered on each corner.', draw: s => { pvBoard(s); kanizsa(s, 60, true); } },
      { label: 'Finished', note: 'Each circle has a 60° wedge cut out. No triangle is drawn, but you see a white triangle that even looks brighter than the background.', draw: s => { pvBoard(s); kanizsa(s, 60); } },
      { label: 'Size test', ...pvRowBox(3), note: '90, 120 and 160 px circles. Larger circles make the edges stronger, up to the point where the corners nearly touch and the illusion turns into plain shapes.', draw: s => pvRow(s, [g => kanizsa(g, 45), g => kanizsa(g, 60), g => kanizsa(g, 80)], ['90 px', '120 px', '160 px']) }
    ],
    '2-1:D': [
      { label: 'After step 2', note: 'One face profile and its reflected copy, mirrored across the vertical center.', draw: s => { pvBoard(s); pvPath(s, pvSmooth(left), 'none', { stroke: PV_INK, 'stroke-width': 6 }); pvPath(s, pvSmooth(right), 'none', { stroke: PV_INK, 'stroke-width': 6 }); pvGuides(s, 540, -999); } },
      { label: 'Black center', note: 'With the center black, most people see a vase first: it is enclosed, centered and symmetrical. Then the two faces appear in the white.', draw: s => { pvBoard(s); pvPath(s, vase()); } },
      { label: 'Inverted', note: 'Invert it and the faces, now dark, come forward more easily. The shapes are identical; only the value changed.', draw: s => { pvBoard(s); pvRect(s, 0, 0, 1080, 1080); pvPath(s, vase(), '#fff'); } }
    ],
    '2-2:A': [
      { label: 'Tracing (step 4)', note: 'The dimmed photo sits on a template layer. Your closed path follows its edge on the layer above.', draw: s => { pvBoard(s); const f = pvBlur(s, 18); pvPath(s, LEAF, '#9CC79A', { filter: f, transform: 'translate(10 6)' }); pvPath(s, LEAF, 'none', { stroke: '#2F6FED', 'stroke-width': 4 }); } },
      { label: 'Clean (Ctrl+Y)', note: 'Outline view of a disciplined path: two corner anchors and two smooth curves with horizontal and vertical handles. Fewer anchors give smoother curves.', draw: s => { pvBoard(s); pvPath(s, LEAF, 'none', { stroke: PV_INK, 'stroke-width': 3 }); handle(s, 540, 170, 770, 300); handle(s, 540, 170, 310, 300); handle(s, 540, 910, 820, 650); handle(s, 540, 910, 260, 650); anchor(s, 540, 170); anchor(s, 540, 910); } },
      { label: 'Too many anchors', note: 'The same shape with 18 anchors. Every extra point is a place where the curve can wobble. Delete points until the shape starts to change.', draw: s => { pvBoard(s); const bz = (a, b, c, d, t) => a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3, pts = []; [[[540, 170], [770, 300], [820, 650], [540, 910]], [[540, 910], [260, 650], [310, 300], [540, 170]]].forEach(q => { for (let i = 0; i < 9; i++) { const t = i / 9; pts.push([Math.round(bz(q[0][0], q[1][0], q[2][0], q[3][0], t) + (i % 2 ? 7 : -5)), Math.round(bz(q[0][1], q[1][1], q[2][1], q[3][1], t))]); } }); pvPath(s, pvSmooth(pts, true), 'none', { stroke: PV_INK, 'stroke-width': 3 }); pts.forEach(([x, y]) => anchor(s, x, y)); } }
    ],
    '2-2:B': [
      { label: 'Before cutting', note: 'The positive form (a house) with the shapes you want to remove drawn on top, shown in gray.', draw: s => { pvBoard(s); pvPath(s, 'M540 240L800 480H760V860H320V480H280Z'); pvCirc(s, 540, 600, 54, '#9A968F'); pvPath(s, 'M512 630H568L590 770H490Z', '#9A968F'); pvRect(s, 380, 460, 70, 70, '#9A968F'); pvRect(s, 630, 460, 70, 70, '#9A968F'); } },
      { label: 'Color test', note: 'A bright rectangle behind shows through every hole: the keyhole and both windows. If any hole shows white, it is a white shape, not a cut.', draw: s => { pvBoard(s); pvRect(s, 220, 300, 640, 500, PV_ACC); house(s); } },
      { label: 'Outline view', note: 'In Outline view you should see only the paths of one compound shape, with no hidden white objects.', draw: s => { pvBoard(s); pvPath(s, 'M540 240L800 480H760V860H320V480H280Z M540 546a54 54 0 1 0 .01 0Z M512 630H568L590 770H490Z M380 460h70v70h-70Z M630 460h70v70h-70Z', 'none', { stroke: PV_INK, 'stroke-width': 3 }); } }
    ],
    '2-2:C': [
      { label: 'The ladder', ...pvRowBox(5), note: 'Level 1 traced detail, 2 outline only, 3 silhouette with one meaningful cut, 4 rebuilt from geometry, 5 only what carries identity, exaggerated.', draw: s => pvRow(s, [
        g => { pvPath(g, LEAF, '#3E7D3A'); pvPath(g, 'M540 200V900', 'none', { stroke: '#CFE6C9', 'stroke-width': 8 }); [300, 420, 540, 660].forEach(y => { pvPath(g, `M540 ${y + 60}Q620 ${y} 700 ${y - 20}`, 'none', { stroke: '#CFE6C9', 'stroke-width': 6 }); pvPath(g, `M540 ${y + 60}Q460 ${y} 380 ${y - 20}`, 'none', { stroke: '#CFE6C9', 'stroke-width': 6 }); }); pvPath(g, 'M540 900Q545 960 520 1010', 'none', { stroke: '#3E7D3A', 'stroke-width': 14 }); },
        g => { pvPath(g, LEAF, 'none', { stroke: PV_INK, 'stroke-width': 12 }); pvPath(g, 'M540 910Q545 960 520 1010', 'none', { stroke: PV_INK, 'stroke-width': 12 }); },
        g => { pvPath(g, LEAF, PV_INK, { mask: pvMask(g, m => pvPath(m, 'M540 250Q560 600 540 860', 'none', { stroke: '#000', 'stroke-width': 26 })) }); },
        g => { pvPath(g, 'M540 170A400 400 0 0 1 540 910A400 400 0 0 1 540 170Z', PV_INK); pvRect(g, 528, 900, 24, 110, PV_INK, { rx: 12 }); },
        g => { pvPath(g, 'M540 140A330 330 0 0 1 540 860A330 330 0 0 1 540 140Z', PV_INK, { transform: 'rotate(-20 540 500)' }); pvPath(g, 'M600 840Q640 960 520 990', 'none', { stroke: PV_INK, 'stroke-width': 48, 'stroke-linecap': 'round' }); }
      ], ['1', '2', '3', '4', '5']) }
    ],
    '2-2:D': [
      { label: 'Sizes', raw: true, w: 1300, h: 700, note: 'The same mark at 128, 48, 24 and 16 px (shown at true relative size). At 16 px the windows close up and the keyhole is a speck: that is what you fix.', draw: s => { S('rect', { x: 0, y: 0, width: 1300, height: 700, fill: '#fff' }, s); [[128, 40], [48, 560], [24, 820], [16, 1000]].forEach(([px, x]) => { const k = px * 4 / 1080 * 1.0; house(pvG(s, `translate(${x} ${350 - 540 * k}) scale(${k})`)); pvText(s, x + 540 * k, 660, px + ' px', 34, { 'text-anchor': 'middle', fill: '#77777D' }); }); } },
      { label: 'Inverted', note: 'White on black. Check that the cut-outs still read and that thin parts don’t disappear. Light shapes on dark tend to look thinner, so thin parts may need thickening.', draw: s => { pvBoard(s); pvRect(s, 0, 0, 1080, 1080); house(s, '#fff'); } }
    ]
  });
})();
