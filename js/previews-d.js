/* Check-your-work previews: Modules 7, 8 and 9 (symbols, identity, patterns) */
(() => {
  const SANS = 'Segoe UI, Arial, sans-serif', SERIF = 'Georgia, serif', CYAN = '#22A7D8', BLUE = '#2F6FED';
  const OR = '#D9622B', BR = '#3B2A20', CR = '#F3E6C8';
  const T = (s, x, y, str, size, ex = {}) => pvText(s, x, y, str, size, Object.assign({ 'font-family': SANS }, ex));
  const lbl = (s, x, y, str, ex = {}) => T(s, x, y, str, 26, Object.assign({ fill: '#77777D' }, ex));
  const st = (w = 4, c = PV_INK) => ({ fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const pat = (svg, w, hh, draw, transform) => { const id = pvId('pvt'), d = S('defs', {}, svg), p = S('pattern', Object.assign({ id, width: w, height: hh, patternUnits: 'userSpaceOnUse' }, transform ? { patternTransform: transform } : {}), d); draw(p); return `url(#${id})`; };
  const GRAIN = (x, y, k = 1, rot = 0) => `M${x} ${y - 150 * k}A${170 * k} ${170 * k} 0 0 1 ${x} ${y + 150 * k}A${170 * k} ${170 * k} 0 0 1 ${x} ${y - 150 * k}Z`;

  /* Ember & Oat mark: a circle with an oat-grain cut-out and a stem */
  const mark = (g, cx = 540, cy = 540, k = 1, fill = OR, cut) => {
    const m = pvMask(g, c => { pvPath(c, GRAIN(cx + 20 * k, cy - 10 * k, 0.95 * k), '#000', { transform: `rotate(28 ${cx} ${cy})` }); pvRect(c, cx - 55 * k, cy + 120 * k, 22 * k, 120 * k, '#000', { transform: `rotate(28 ${cx} ${cy})` }); });
    pvCirc(g, cx, cy, 260 * k, fill, { mask: m });
    if (cut) { pvPath(g, GRAIN(cx + 20 * k, cy - 10 * k, 0.95 * k), cut, { transform: `rotate(28 ${cx} ${cy})` }); }
  };
  const word = (g, x, y, size, fill = BR, anchor = 'start') => T(g, x, y, 'Ember & Oat', size, { 'font-family': SERIF, fill, 'text-anchor': anchor });

  /* 24 px icon grid scaled ×36 inside a 1080 board: icon box 864 at offset 108 */
  const K = 36, O = 108;
  const px = v => O + v * K;
  const pxGrid = s => { for (let i = 0; i <= 24; i++) { pvLine(s, px(i), px(0), px(i), px(24), '#E2DED6', 1.5); pvLine(s, px(0), px(i), px(24), px(i), '#E2DED6', 1.5); } };
  const ICONS = {
    home: 'M3 11L12 3L21 11M5 9.5V21H19V9.5M10 21V15H14V21',
    search: 'M10.5 4A6.5 6.5 0 1 1 10.5 17A6.5 6.5 0 1 1 10.5 4ZM15.5 15.5L21 21',
    bell: 'M6 17V11A6 6 0 0 1 18 11V17L20 19H4ZM10 21H14',
    cal: 'M4 6H20V20H4ZM4 10H20M8 3V7M16 3V7',
    chat: 'M4 5H20V16H11L6 20V16H4Z',
    user: 'M12 4A4 4 0 1 1 12 12A4 4 0 1 1 12 4ZM4 21C4 16 8 14 12 14C16 14 20 16 20 21',
    heart: 'M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0 1 12 6.5A4.5 4.5 0 0 1 21 8.5C21 12 19 15 12 20Z',
    wrench: 'M14.5 4A5 5 0 0 0 10 10.5L3.5 17A2 2 0 0 0 7 20.5L13.5 14A5 5 0 0 0 20 9.5L17 12.5L14 11.5L13 8.5L16 5.5A5 5 0 0 0 14.5 4Z'
  };
  const icon = (g, name, x, y, size, w = 2, c = PV_INK) => pvPath(pvG(g, `translate(${x} ${y}) scale(${size / 24})`), ICONS[name], 'none', { stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

  /* sprout symbol */
  const sprout = (g, fill = PV_INK) => { pvRect(g, 520, 470, 40, 330, fill, { rx: 20 }); pvPath(g, 'M540 520C540 380 650 300 800 300C800 440 690 520 540 520Z', fill); pvPath(g, 'M540 600C540 480 450 410 320 410C320 530 410 600 540 600Z', fill); pvPath(g, 'M300 800Q540 720 780 800', 'none', { stroke: fill, 'stroke-width': 40, 'stroke-linecap': 'round' }); };

  /* isotype house */
  const houseIcon = (g, x, y, k, fill = BR) => pvPath(g, `M${x} ${y + 40 * k}L${x + 40 * k} ${y}L${x + 80 * k} ${y + 40 * k}V${y + 90 * k}H${x}Z`, fill);

  /* pattern motif: grain + dot */
  const motif = (p, w, c1 = OR, c2 = BR) => { pvPath(p, GRAIN(w * 0.3, w * 0.35, w / 900), c1, { transform: `rotate(28 ${w * 0.3} ${w * 0.35})` }); pvCirc(p, w * 0.75, w * 0.78, w * 0.07, c2); };
  const patRect = (s, x, y, w, hh, size, bg = CR, colors, transform) => { pvRect(s, x, y, w, hh, bg); pvRect(s, x, y, w, hh, pat(s, size, size, p => motif(p, size, ...(colors || [])), transform)); };

  Object.assign(LAB_PREVIEWS, {
    '7-1:A': [
      { label: 'Sketch sheet', note: 'Thirty quick sketches on a template layer, each labeled with its strategy and sign type. The best three are circled.', draw: s => {
        pvBoard(s); let r = 5; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
        for (let i = 0; i < 30; i++) { const x = 90 + (i % 6) * 155, y = 110 + Math.floor(i / 6) * 175; pvRect(s, x, y, 130, 130, 'none', { stroke: '#C9C4BA', 'stroke-width': 2 }); const g = pvG(s, `translate(${x + 65} ${y + 62})`); const k = Math.floor(rnd() * 4); if (k === 0) pvCirc(g, 0, 0, 32, 'none', st(5, '#8A857C')); if (k === 1) pvPath(g, 'M-35 25L0 -30L35 25Z', 'none', st(5, '#8A857C')); if (k === 2) { pvRect(g, -6, -10, 12, 45, '#8A857C'); pvCirc(g, 0, -22, 22, 'none', st(5, '#8A857C')); } if (k === 3) pvPath(g, 'M-35 10Q0 -50 35 10M-20 30H20', 'none', st(5, '#8A857C')); T(s, x + 4, y + 152, ['icon', 'index', 'symbol'][i % 3], 17, { fill: '#77777D' }); if ([4, 13, 22].includes(i)) pvCirc(s, x + 65, y + 65, 85, 'none', st(5, OR)); }
      } }
    ],
    '7-1:B': [
      { label: 'Construction', note: 'Built from primitives first: a rounded rectangle stem, leaves from two overlapping circles each (the lens shape is their intersection), and an arc for the ground.', draw: s => { pvBoard(s); pvCirc(s, 700, 480, 200, 'none', st(3, CYAN)); pvCirc(s, 640, 340, 200, 'none', st(3, CYAN)); pvCirc(s, 420, 450, 160, 'none', st(3, CYAN)); pvCirc(s, 440, 560, 160, 'none', st(3, CYAN)); const g = pvG(s); g.setAttribute('opacity', 0.35); sprout(g); } },
      { label: 'Finished', note: 'One clean shape. Corner radii repeat (the stem and ground share the same round ends), so the parts look related.', draw: s => { pvBoard(s); sprout(s); } }
    ],
    '7-1:C': [
      { label: 'Isotype chart', note: 'Each house = 5 households. Remainders are cut figures (a clipping mask), rows are labeled directly, and the key and source sit below. Sample data.', draw: s => {
        pvBoard(s); T(s, 80, 120, 'How households on Maple Street live', 40, { 'font-weight': 700 });
        [['Rent', 23], ['Own', 12], ['Other', 4]].forEach(([n, v], r) => { const y = 220 + r * 190; T(s, 80, y + 70, n, 34, { 'font-weight': 600 }); const full = Math.floor(v / 5), part = v / 5 - full; for (let i = 0; i < Math.ceil(v / 5); i++) { const x = 260 + i * 110, g = pvG(s); if (i === full && part) g.setAttribute('clip-path', pvClip(s, x, y, 80 * part, 100)); houseIcon(g, x, y, 1); } T(s, 260 + Math.ceil(v / 5) * 110 + 10, y + 70, String(v), 30, { fill: '#555' }); });
        houseIcon(s, 80, 830, 0.5); T(s, 140, 870, '= 5 households', 28); lbl(s, 80, 960, 'Source: sample data for this exercise', { 'font-size': 24 });
      } }
    ],
    '7-2:A': [
      { label: 'Keylines', note: 'A 24 px grid (shown ×36) with the keyline shapes: 20 px circle, 20 px and 16 px squares, and portrait and landscape rectangles, all centered. Icons sit on these so they look the same size.', draw: s => { pvBoard(s); pxGrid(s); pvRect(s, px(2), px(2), 20 * K, 20 * K, 'none', st(4, '#E0358F')); pvCirc(s, px(12), px(12), 10 * K, 'none', st(4, BLUE)); pvRect(s, px(4), px(4), 16 * K, 16 * K, 'none', st(4, '#2E8B57')); pvRect(s, px(3), px(2), 18 * K, 20 * K, 'none', st(3, OR)); pvRect(s, px(2), px(3), 20 * K, 18 * K, 'none', st(3, '#8A63D2')); } }
    ],
    '7-2:B': [
      { label: 'Eight icons', note: 'One family: 2 px strokes, round caps and joins, the same corner radius, drawn on the keylines. Shown at 4× so you can see the details.', draw: s => { pvBoard(s); Object.keys(ICONS).forEach((n, i) => icon(s, n, 100 + (i % 4) * 230, 260 + Math.floor(i / 4) * 300, 170, 2)); } },
      { label: 'At 100% and squinting', note: 'At real size (24 px) and blurred, check that no icon looks bigger or darker than the others. The bell and heart usually need a small size adjustment.', draw: s => { pvBoard(s); Object.keys(ICONS).forEach((n, i) => icon(s, n, 300 + i * 60, 300, 48, 2)); const g = pvG(s); g.setAttribute('filter', pvBlur(s, 5)); Object.keys(ICONS).forEach((n, i) => icon(g, n, 100 + (i % 4) * 230, 500 + Math.floor(i / 4) * 230, 140, 2)); } }
    ],
    '7-2:C': [
      { label: 'Blurry vs crisp', raw: true, w: 1500, h: 760, note: 'Pixel Preview at 800%. Left: a line sitting between pixels renders as two gray rows. Right: anchors moved to whole pixels give one crisp black row.', draw: s => {
        const P = 36, cell = (ox, x, y, c) => pvRect(s, ox + x * P, 80 + y * P, P, P, c);
        [[40, true], [800, false]].forEach(([ox, blur]) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const on = (y === 2 || y === 14) && x > 1 && x < 14 || (x === 2 || x === 13) && y > 1 && y < 15; const mid = y === 6 && x > 1 && x < 14; cell(ox, x, y, on ? '#141414' : '#fff'); if (mid) { if (blur) { cell(ox, x, 6, '#9A9A9A'); cell(ox, x, 7, '#9A9A9A'); } else cell(ox, x, 6, '#141414'); } } for (let i = 0; i <= 16; i++) { pvLine(s, ox + i * P, 80, ox + i * P, 80 + 16 * P, '#ddd', 1); pvLine(s, ox, 80 + i * P, ox + 16 * P, 80 + i * P, '#ddd', 1); } lbl(s, ox, 60, blur ? 'Between pixels (blurry)' : 'On whole pixels (crisp)', { 'font-size': 30 }); });
      } }
    ],
    '8-1:A': [
      { label: 'Audit board', note: 'Competitors placed at the same height, each with sampled colors and notes (type, style, tone). Use neutral placeholders when sharing; the real logos are for study only.', draw: s => {
        pvBoard(s); const C = [['#7A3E1D', '#E9D8B4'], ['#1F4E79', '#F2F2F2'], ['#2E8B57', '#F3E6C8'], ['#B3261E', '#FFF'], ['#3B2A20', '#E3B23C'], ['#6B6B6B', '#E9E4F2']];
        C.forEach(([a, b], i) => { const x = 70 + (i % 3) * 330, y = 80 + Math.floor(i / 3) * 470; pvRect(s, x, y, 300, 200, b, { stroke: '#ddd', 'stroke-width': 2 }); pvCirc(s, x + 80, y + 100, 50, a); pvRect(s, x + 150, y + 85, 120, 30, a); [a, b, '#141414'].forEach((c, j) => pvRect(s, x + j * 50, y + 220, 40, 40, c, { stroke: '#ccc', 'stroke-width': 1 })); T(s, x, y + 300, `Competitor ${'ABCDEF'[i]}`, 26, { 'font-weight': 700 }); T(s, x, y + 335, ['Emblem · serif', 'Wordmark · sans', 'Mark + word', 'Script', 'Badge', 'Monogram'][i], 22, { fill: '#555' }); T(s, x, y + 365, ['rustic, warm, old', 'clean, cold, corporate', 'fresh, healthy', 'playful, sweet', 'craft, heavy', 'quiet, upscale'][i], 22, { fill: '#777' }); });
      } },
      { label: 'Positioning map', note: 'Two axes from your research. The empty quadrant (warm and modern) is where the new identity can stand apart.', draw: s => { pvBoard(s); pvLine(s, 540, 120, 540, 960, '#999', 3); pvLine(s, 120, 540, 960, 540, '#999', 3); lbl(s, 540, 100, 'Modern', { 'text-anchor': 'middle', 'font-size': 30 }); lbl(s, 540, 1000, 'Traditional', { 'text-anchor': 'middle', 'font-size': 30 }); lbl(s, 110, 530, 'Cool', { 'text-anchor': 'end', 'font-size': 30 }); lbl(s, 970, 530, 'Warm', { 'font-size': 30 }); [[300, 300, 'B'], [380, 720, 'A'], [700, 760, 'E'], [250, 640, 'F'], [640, 620, 'C'], [820, 650, 'D']].forEach(([x, y, n]) => { pvCirc(s, x, y, 26, '#9A968F'); T(s, x, y + 9, n, 24, { 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700 }); }); pvCirc(s, 760, 300, 40, OR); T(s, 760, 380, 'Ember & Oat', 30, { 'text-anchor': 'middle', 'font-weight': 700, fill: OR }); } }
    ],
    '8-1:B': [
      { label: 'Mood board', note: 'One board per concept, titled with the one-line idea. Own photos and textures, type samples and swatches; anything you didn’t make is credited and kept as reference.', draw: s => {
        pvBoard(s); T(s, 70, 110, 'Concept 1 · “The neighborhood oven”', 38, { 'font-family': SERIF, 'font-weight': 700 });
        const g1 = pvG(s); g1.setAttribute('clip-path', pvClip(s, 70, 150, 560, 400)); pvRect(g1, 70, 150, 560, 400, '#C9874A'); for (let i = 0; i < 40; i++) pvCirc(g1, 70 + (i * 137) % 560, 150 + (i * 89) % 400, 6 + (i % 5) * 4, '#A8683A');
        pvRect(s, 660, 150, 350, 190, '#3B2A20'); T(s, 680, 270, 'Aa', 110, { 'font-family': SERIF, fill: CR }); pvRect(s, 660, 360, 350, 190, CR); T(s, 680, 470, 'Warm, early, shared', 30, { fill: BR, 'font-style': 'italic', 'font-family': SERIF });
        [OR, BR, CR, '#E3B23C', '#7A8B5A'].forEach((c, i) => pvRect(s, 70 + i * 120, 590, 100, 100, c, { stroke: '#ccc', 'stroke-width': 1 }));
        pvRect(s, 680, 590, 330, 330, '#E8DCC6'); pvPath(s, 'M720 880Q845 640 970 880Z', '#C9874A'); lbl(s, 70, 760, 'Texture: own photo of a loaf crust', { 'font-size': 24 }); lbl(s, 70, 800, 'Swatches sampled from the photos', { 'font-size': 24 });
      } }
    ],
    '8-1:C': [
      { label: 'Thumbnails', note: 'Twenty quick thumbnails for one concept, the strongest three circled, each with one sentence on how it shows the position.', draw: s => { pvBoard(s); for (let i = 0; i < 20; i++) { const x = 90 + (i % 5) * 185, y = 100 + Math.floor(i / 5) * 230, g = pvG(s, `translate(${x + 70} ${y + 70}) scale(0.22) translate(-540 -540)`); [() => mark(g, 540, 540, 1, '#8A857C'), () => pvRect(g, 300, 300, 480, 480, '#8A857C', { rx: 120 }), () => pvPath(g, GRAIN(540, 540, 1.6), '#8A857C'), () => { pvCirc(g, 540, 540, 260, 'none', st(60, '#8A857C')); }][i % 4](); if ([0, 6, 13].includes(i)) pvCirc(s, x + 70, y + 70, 88, 'none', st(5, OR)); } } },
      { label: 'Roughs at size', note: 'The best rough in black only, at 2 in, 1 in and ¼ in. If it stops reading at ¼ in, discard it now.', draw: s => { pvBoard(s); mark(s, 300, 540, 0.8, PV_INK); mark(s, 700, 540, 0.38, PV_INK); mark(s, 900, 540, 0.1, PV_INK); lbl(s, 300, 840, '2 in', { 'text-anchor': 'middle' }); lbl(s, 700, 840, '1 in', { 'text-anchor': 'middle' }); lbl(s, 900, 840, '¼ in', { 'text-anchor': 'middle' }); } }
    ],
    '8-1:D': [
      { label: 'Concept board', w: 1080, h: 760, note: 'Positioning statement at the top, the idea in one line, three thumbnails, the rough large and small, and a quick application sketch.', draw: s => { pvBoard(s, 0, 0, 1080, 760); T(s, 50, 60, 'For early risers in Maple Street, Ember & Oat is the only bakery that…', 22, { fill: '#555', 'font-style': 'italic' }); T(s, 50, 130, 'The neighborhood oven', 50, { 'font-family': SERIF, 'font-weight': 700 }); [0, 1, 2].forEach(i => { pvRect(s, 50 + i * 150, 190, 130, 130, '#F4F1EB'); mark(pvG(s, `translate(${115 + i * 150} 255) scale(0.18) translate(-540 -540)`), 540, 540, 1, '#8A857C'); }); mark(s, 300, 560, 0.55, PV_INK); mark(s, 560, 640, 0.12, PV_INK); pvPath(s, 'M720 300H960L990 700H690Z', '#E8DCC6', { stroke: '#B9A88A', 'stroke-width': 3 }); pvPath(s, 'M780 300Q780 230 840 230Q900 230 900 300', 'none', st(8, '#B9A88A')); mark(s, 840, 470, 0.3, OR); word(s, 840, 600, 30, BR, 'middle'); } }
    ],
    '8-2:A': [
      { label: 'Construction', note: 'The mark on a construction layer: one circle and the two arcs of the grain, at consistent sizes.', draw: s => { pvBoard(s); mark(s, 540, 540, 1, '#F1D3C3'); pvCirc(s, 540, 540, 260, 'none', st(3, CYAN)); const g = pvG(s, 'rotate(28 540 540)'); pvCirc(g, 560 + 145, 530, 161, 'none', st(3, CYAN)); pvCirc(g, 560 - 145, 530, 161, 'none', st(3, CYAN)); } },
      { label: 'Finished mark', note: 'United and cut into one compound shape. The grain is a real hole, so any background shows through it.', draw: s => { pvBoard(s); pvRect(s, 0, 700, 1080, 380, '#E8DCC6'); mark(s); } },
      { label: 'Optical correction', raw: true, w: 1300, h: 700, note: 'A circle and a square of the same measured height: the circle looks smaller. Let round forms overshoot slightly (right) so they look equal.', draw: s => { S('rect', { x: 0, y: 0, width: 1300, height: 700, fill: '#fff' }, s); pvRect(s, 60, 200, 260, 260, PV_INK); pvCirc(s, 480, 330, 130, PV_INK); pvRect(s, 720, 200, 260, 260, PV_INK); pvCirc(s, 1140, 330, 140, PV_INK); pvLine(s, 40, 200, 1280, 200, '#E0358F', 2, { 'stroke-dasharray': '10 8' }); pvLine(s, 40, 460, 1280, 460, '#E0358F', 2, { 'stroke-dasharray': '10 8' }); lbl(s, 60, 560, 'Same measured height', { 'font-size': 32 }); lbl(s, 720, 560, 'Circle overshoots: looks equal', { 'font-size': 32 }); } }
    ],
    '8-2:B': [
      { label: 'Versions', raw: true, w: 1500, h: 1000, note: 'Primary (horizontal), stacked, mark only, wordmark only, one color and reversed. The gap and the word size come from one unit, so every lockup is consistent.', draw: s => {
        S('rect', { x: 0, y: 0, width: 1500, height: 1000, fill: '#fff' }, s); const cell = (i, lab) => { const x = 20 + (i % 3) * 490, y = 20 + Math.floor(i / 3) * 490; pvRect(s, x, y, 470, 470, i === 5 ? BR : '#FAF8F4', { stroke: '#ddd', 'stroke-width': 2 }); lbl(s, x + 16, y + 450, lab, { 'font-size': 24, fill: i === 5 ? CR : '#77777D' }); return [x, y]; };
        let [x, y] = cell(0, 'Primary'); mark(s, x + 95, y + 220, 0.25); word(s, x + 175, y + 236, 42);
        [x, y] = cell(1, 'Stacked'); mark(s, x + 235, y + 170, 0.32); word(s, x + 235, y + 330, 54, BR, 'middle');
        [x, y] = cell(2, 'Mark only'); mark(s, x + 235, y + 220, 0.5);
        [x, y] = cell(3, 'Wordmark only'); word(s, x + 235, y + 250, 66, BR, 'middle');
        [x, y] = cell(4, 'One color'); mark(s, x + 95, y + 220, 0.25, BR); word(s, x + 175, y + 236, 42, BR);
        [x, y] = cell(5, 'Reversed'); mark(s, x + 95, y + 220, 0.25, CR); word(s, x + 175, y + 236, 42, CR);
      } }
    ],
    '8-2:C': [
      { label: 'Clear space and minimum size', note: 'The unit x is the width of the grain. Keep one x of empty space on all sides (dashed). Minimum sizes are stated for print and screen.', draw: s => { pvBoard(s); pvRect(s, 150, 200, 780, 360, 'none', { stroke: '#E0358F', 'stroke-width': 3, 'stroke-dasharray': '14 10' }); mark(s, 330, 380, 0.42); word(s, 450, 410, 76); pvRect(s, 150, 200, 70, 70, '#E0358F', { 'fill-opacity': 0.25 }); T(s, 185, 245, 'x', 34, { 'text-anchor': 'middle', fill: '#9b1c5a', 'font-weight': 700 }); lbl(s, 150, 640, 'Clear space = 1 x on all sides', { 'font-size': 32, fill: PV_INK }); mark(s, 200, 820, 0.12); word(s, 245, 830, 22); lbl(s, 150, 900, 'Minimum: 1 in / 120 px wide', { 'font-size': 28 }); mark(s, 680, 820, 0.06); lbl(s, 640, 900, 'Mark: ¼ in / 24 px', { 'font-size': 28 }); } },
      { label: 'Don’ts', raw: true, w: 1500, h: 560, note: 'Each misuse is marked with ✗ and a caption, so the rule doesn’t depend on seeing red.', draw: s => {
        S('rect', { x: 0, y: 0, width: 1500, height: 560, fill: '#fff' }, s); const cap = ['Stretched', 'Recolored', 'Rotated', 'Drop shadow', 'Busy photo'];
        cap.forEach((c, i) => { const x = 20 + i * 296, g = pvG(s); pvRect(s, x, 40, 276, 276, '#FAF8F4', { stroke: '#ddd', 'stroke-width': 2 }); if (i === 4) sceneAtLocal(s, x, 40); const cx = x + 138, cy = 178; if (i === 0) mark(pvG(s, `translate(${cx} ${cy}) scale(1.6 0.8) translate(${-cx} ${-cy})`), cx, cy, 0.32); if (i === 1) mark(s, cx, cy, 0.32, '#7AC74F'); if (i === 2) mark(pvG(s, `rotate(-30 ${cx} ${cy})`), cx, cy, 0.32); if (i === 3) { pvCirc(s, cx + 14, cy + 14, 84, 'rgba(0,0,0,.35)'); mark(s, cx, cy, 0.32); } if (i === 4) mark(s, cx, cy, 0.32); T(s, x + 10, 380, '✗ ' + c, 30, { 'font-weight': 700, fill: '#B3261E' }); });
      } }
    ],
    '9-1:A': [
      { label: 'Grid', note: 'The tile (blue box) repeats straight across and down. Dimmed copies show how the motif meets its neighbors.', draw: s => { pvBoard(s); patRect(s, 0, 0, 1080, 1080, 180); pvRect(s, 360, 360, 180, 180, 'none', st(5, BLUE)); } },
      { label: 'Brick by row', note: 'Every other row shifts by half a tile. The repeat becomes less obvious, the way bricks hide their seams.', draw: s => { pvBoard(s); const cb = pvG(s); cb.setAttribute('clip-path', pvClip(s, 0, 0, 1080, 1080)); pvRect(cb, 0, 0, 1080, 1080, CR); for (let r = 0; r < 7; r++) for (let c = -1; c < 7; c++) motif(pvG(cb, `translate(${c * 180 + (r % 2) * 90} ${r * 180})`), 180); pvRect(s, 360, 360, 180, 180, 'none', st(5, BLUE)); } },
      { label: 'Hex by column', note: 'Columns step up and down by half a tile, giving a looser, honeycomb-like spread.', draw: s => { pvBoard(s); const cb = pvG(s); cb.setAttribute('clip-path', pvClip(s, 0, 0, 1080, 1080)); pvRect(cb, 0, 0, 1080, 1080, CR); for (let c = 0; c < 8; c++) for (let r = -1; r < 7; r++) motif(pvG(cb, `translate(${c * 156} ${r * 180 + (c % 2) * 90})`), 180); } }
    ],
    '9-1:B': [
      { label: 'Same pattern, two sizes', raw: true, w: 1500, h: 900, note: 'A business card and a tote panel with the pattern at the same printed scale. On the small one only a few motifs fit, so choose the scale for the smallest format first.', draw: s => { S('rect', { x: 0, y: 0, width: 1500, height: 900, fill: '#fff' }, s); patRect(s, 60, 300, 200, 350, 60); patRect(s, 420, 60, 1000, 780, 60); lbl(s, 60, 700, '2 × 3.5 in', { 'font-size': 30 }); lbl(s, 420, 880, '14 × 16 in (scaled down)', { 'font-size': 30 }); } },
      { label: 'Pattern rotated, shape not', note: 'Holding ~ while rotating turns only the pattern inside the shape. The rectangle stays square to the page.', draw: s => { pvBoard(s); patRect(s, 140, 140, 800, 800, 160, CR, null, 'rotate(30)'); } }
    ],
    '9-1:C': [
      { label: 'Four symmetry moves', note: 'Reflection (mirror copy), rotation (pinwheel of four), radial (Repeat > Radial) and a grid with alternate rows flipped (a glide).', draw: s => {
        pvBoard(s); const one = (g, x, y, k = 0.25, rot = 0, flip = 1) => motif(pvG(g, `translate(${x} ${y}) rotate(${rot}) scale(${flip * k} ${k})`), 600);
        one(s, 260, 150, 0.4, 0, 1); one(s, 260, 150, 0.4, 0, -1); lbl(s, 90, 470, 'Reflection');
        [0, 90, 180, 270].forEach(a => one(s, 800, 270, 0.3, a)); lbl(s, 620, 470, 'Rotation');
        for (let a = 0; a < 360; a += 45) one(s, 270, 780, 0.2, a); lbl(s, 90, 1020, 'Radial');
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) one(s, 620 + c * 130 + (r % 2 ? 110 : 0), 600 + r * 130, 0.18, 0, r % 2 ? -1 : 1); lbl(s, 620, 1020, 'Grid, rows flipped');
      } }
    ],
    '9-1:D': [
      { label: '6, 12 and 30 steps', raw: true, w: 1500, h: 900, note: 'The same two circles blended with 6, 12 and 30 steps. Few steps read as separate beats; many steps read as one smooth form.', draw: s => { S('rect', { x: 0, y: 0, width: 1500, height: 900, fill: '#fff' }, s); [6, 12, 30].forEach((n, r) => { const y = 160 + r * 270; for (let i = 0; i <= n + 1; i++) { const t = i / (n + 1); pvCirc(s, 160 + t * 1180, y, 30 + t * 70, `rgb(${Math.round(217 + (59 - 217) * t)},${Math.round(98 + (42 - 98) * t)},${Math.round(43 + (32 - 43) * t)})`); } lbl(s, 40, y + 120, `${n} steps`, { 'font-size': 30 }); }); } },
      { label: 'Replace Spine', note: 'The blend now follows a curved path, so the rhythm bends with it. Use this as a border or stripe motif.', draw: s => { pvBoard(s); const n = 14; for (let i = 0; i <= n; i++) { const t = i / n, x = 140 + t * 800, y = 540 - Math.sin(t * Math.PI * 1.5) * 260; pvCirc(s, x, y, 26 + t * 50, `rgb(${Math.round(217 + (59 - 217) * t)},${Math.round(98 + (42 - 98) * t)},${Math.round(43 + (32 - 43) * t)})`); } } }
    ],
    '9-2:A': [
      { label: 'Candidate motifs', note: 'The mark divided into parts, and new motifs pulled from it: the grain alone, the ring, a slice, the stem. Each is tested in black at ¼ in (small row).', draw: s => { pvBoard(s); const parts = [g => pvPath(g, GRAIN(540, 540, 1.4), PV_INK, { transform: 'rotate(28 540 540)' }), g => pvCirc(g, 540, 540, 300, 'none', st(70)), g => pvPath(g, 'M540 240A300 300 0 0 1 840 540H540Z', PV_INK), g => pvRect(g, 500, 240, 80, 600, PV_INK, { rx: 40, transform: 'rotate(28 540 540)' }), g => { pvPath(g, GRAIN(420, 540, 0.9), PV_INK); pvPath(g, GRAIN(660, 540, 0.9), PV_INK); }, g => mark(g, 540, 540, 1, PV_INK)]; parts.forEach((fn, i) => { const x = 110 + (i % 3) * 330, y = 130 + Math.floor(i / 3) * 330; pvRect(s, x, y, 260, 260, '#F4F1EB'); fn(pvG(s, `translate(${x + 130} ${y + 130}) scale(0.32) translate(-540 -540)`)); fn(pvG(s, `translate(${120 + i * 150} 900) scale(0.05) translate(-540 -540)`)); }); lbl(s, 110, 990, '¼ in test', { 'font-size': 26 }); } }
    ],
    '9-2:B': [
      { label: 'Three colorways', raw: true, w: 1500, h: 700, note: 'Loud, medium and quiet versions of the same pattern. The quiet tonal one is the only safe place for text on top; check contrast before you put type on any of them.', draw: s => { S('rect', { x: 0, y: 0, width: 1500, height: 700, fill: '#fff' }, s); [['Loud', OR, [BR, CR]], ['Medium', CR, [OR, BR]], ['Quiet', '#EFE4CF', ['#E2D2B2', '#D8C7A6']]].forEach(([n, bg, c], i) => { patRect(s, 40 + i * 480, 60, 440, 520, 110, bg, c); lbl(s, 40 + i * 480, 640, n, { 'font-size': 32 }); }); T(s, 1000, 340, 'Text sits here', 40, { 'font-weight': 700, fill: BR }); } }
    ],
    '9-2:C': [
      { label: 'Brand band', note: 'One shape, several appearances: a cream fill, the pattern fill above it at 60%, and a brown stroke inset with Offset Path. Saved as the “Brand band” graphic style.', draw: s => { pvBoard(s); const g = pvG(s); pvRect(g, 100, 150, 880, 420, CR); const p = pvRect(g, 100, 150, 880, 420, 'none'); p.setAttribute('fill', pat(s, 120, 120, q => motif(q, 120))); p.setAttribute('fill-opacity', 0.6); pvRect(g, 114, 164, 852, 392, 'none', st(6, BR)); pvRect(s, 100, 650, 520, 330, '#F2F2F2', { stroke: '#BBB', 'stroke-width': 2 }); T(s, 120, 700, 'Appearance', 30, { 'font-weight': 700 }); ['Stroke: 2 pt brown', '   Offset Path −4 pt', 'Fill: Oat pattern · 60%', 'Fill: cream'].forEach((t, i) => T(s, 120, 760 + i * 52, t, 28)); patRect(s, 700, 680, 280, 180, 60); pvRect(s, 712, 692, 256, 156, 'none', st(4, BR)); lbl(s, 700, 900, 'Style applied in one click', { 'font-size': 24 }); } }
    ],
    '9-2:D': [
      { label: 'Card, post and tote', raw: true, w: 1500, h: 900, note: 'Card with pattern to the bleed (red line) and text inside the safe area (dashed), a square social post at the same visual scale, and a tote with the artwork multiplied onto the fabric.', draw: s => {
        S('rect', { x: 0, y: 0, width: 1500, height: 900, fill: '#fff' }, s);
        patRect(s, 40, 230, 420, 260, 70); pvRect(s, 40, 230, 420, 260, 'none', st(3, '#E23B3B')); pvRect(s, 60, 250, 380, 220, '#fff', { stroke: '#BBB', 'stroke-width': 2 }); pvRect(s, 80, 270, 340, 180, 'none', { stroke: '#2F6FED', 'stroke-width': 2, 'stroke-dasharray': '8 6' }); mark(s, 150, 360, 0.15); word(s, 200, 370, 34); lbl(s, 40, 560, 'Card + bleed', { 'font-size': 28 });
        patRect(s, 520, 160, 420, 420, 90); pvRect(s, 580, 300, 300, 140, CR); word(s, 730, 385, 40, BR, 'middle'); lbl(s, 520, 640, 'Social post', { 'font-size': 28 });
        pvPath(s, 'M1020 260H1440L1460 820H1000Z', '#E8DCC6'); pvPath(s, 'M1110 260Q1110 150 1230 150Q1350 150 1350 260', 'none', st(14, '#C9B89A')); const g = pvG(s); g.setAttribute('style', 'mix-blend-mode:multiply'); patRect(g, 1080, 380, 300, 300, 80, '#fff'); lbl(s, 1000, 870, 'Tote (Multiply)', { 'font-size': 28 });
      } }
    ]
  });
  function sceneAtLocal(s, x, y) { for (let i = 0; i < 18; i++) pvRect(s, x + (i % 6) * 46, y + Math.floor(i / 6) * 92, 46, 92, ['#5E9C4A', '#C84B31', '#2B6CB0', '#E3B23C', '#7A3E1D', '#9FD3F0'][(i * 5) % 6]); }
})();
