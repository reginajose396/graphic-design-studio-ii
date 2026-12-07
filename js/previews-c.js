/* Check-your-work previews: Modules 5 and 6 (color, grids, layout) */
(() => {
  const SANS = 'Segoe UI, Arial, sans-serif', SERIF = 'Georgia, serif';
  const T = (s, x, y, str, size, ex = {}) => pvText(s, x, y, str, size, Object.assign({ 'font-family': SANS }, ex));
  const lbl = (s, x, y, str, ex = {}) => T(s, x, y, str, 26, Object.assign({ fill: '#77777D' }, ex));
  const rgb = hx => [1, 3, 5].map(i => parseInt(hx.slice(i, i + 2), 16));
  const hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
  const mixc = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
  const lum = hx => { const [r, g, b] = rgb(hx).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const grayF = s => { const id = pvId('pvg'), d = S('defs', {}, s), f = S('filter', { id }, d); S('feColorMatrix', { type: 'saturate', values: 0 }, f); return `url(#${id})`; };
  const BRAND = '#D9622B', COMP = '#2B9ED9', CREAM = '#F3E6C8', BROWN = '#3B2A20';
  const chip = (s, x, y, w, c, name) => { pvRect(s, x, y, w, w, c, { stroke: '#00000022', 'stroke-width': 2 }); if (name) lbl(s, x, y + w + 34, name, { 'font-size': 24 }); };

  /* simple "photo" scene in a 1000 × 700 box */
  const scene = (g, palette = ['#9FD3F0', '#F2C14E', '#5E9C4A', '#3E7D3A', '#C84B31', '#2B2B2B']) => {
    const [sky, sun, hill1, hill2, roof, door] = palette;
    pvRect(g, 0, 0, 1000, 700, sky); pvCirc(g, 760, 170, 80, sun);
    pvPath(g, 'M0 470Q260 340 520 450T1000 420V700H0Z', hill1); pvPath(g, 'M0 560Q330 470 640 560T1000 540V700H0Z', hill2);
    pvRect(g, 300, 400, 170, 140, '#F3E6C8'); pvPath(g, 'M280 405L385 320L490 405Z', roof); pvRect(g, 365, 460, 40, 80, door);
    pvCirc(g, 640, 520, 16, door); pvRect(g, 628, 536, 24, 54, door, { rx: 8 });
  };
  const sceneAt = (s, x, y, w, hh, view = [0, 0, 1000, 700]) => { const g = pvG(s); g.setAttribute('clip-path', pvClip(s, x, y, w, hh)); const k = w / view[2]; scene(pvG(g, `translate(${x - view[0] * k} ${y - view[1] * k}) scale(${k})`)); };

  /* layout helpers */
  const page = (s, x, y, w = 612, hh = 792) => pvRect(s, x, y, w, hh, '#fff', { stroke: '#B9B4AA', 'stroke-width': 2 });
  const MAG = '#E0358F', VIO = '#8A63D2', BLEED = '#E23B3B', BL = '#9ED4EE';
  const facingGrid = (s, ox, oy, mirror, rows = 4) => {
    const m = { t: 45, b: 54, in: 54, out: 36 }, L = mirror ? m.in : m.out, R = mirror ? m.out : m.in;
    const w = 612 - L - R, hh = 792 - m.t - m.b, g = 12, cw = (w - 2 * g) / 3, rh = (hh - (rows - 1) * g) / rows;
    for (let c = 0; c < 3; c++) for (let r = 0; r < rows; r++) pvRect(s, ox + L + c * (cw + g), oy + m.t + r * (rh + g), cw, rh, '#E6F2FA', { stroke: '#22A7D8', 'stroke-width': 1.5 });
  };
  const SPREAD = { raw: true, w: 1324, h: 892 };
  const spread = s => { page(s, 50, 50); page(s, 662, 50); pvLine(s, 662, 50, 662, 842, '#77777D', 2, { 'stroke-dasharray': '6 6' }); };

  Object.assign(LAB_PREVIEWS, {
    '5-1:A': [
      { label: 'Global swatch', note: 'One global swatch, “Harbor Blue,” applied to five shapes, plus tints of the same swatch (100, 75, 50 and 25%).', draw: s => { pvBoard(s); const c = '#1F6F8B'; [[120, 160], [420, 160], [720, 160]].forEach(([x, y]) => pvRect(s, x, y, 240, 240, c)); pvCirc(s, 300, 600, 120, c); pvPath(s, 'M640 480L840 720H440Z', c); [1, .75, .5, .25].forEach((t, i) => chip(s, 120 + i * 220, 830, 140, mixc('#FFFFFF', c, t), `${t * 100}%`)); T(s, 120, 120, 'Harbor Blue (global)', 40, { 'font-weight': 600 }); } },
      { label: 'After editing the swatch', note: 'Edit the swatch once and every shape and tint updates. This is why you build with global swatches.', draw: s => { pvBoard(s); const c = '#8B3A1F'; [[120, 160], [420, 160], [720, 160]].forEach(([x, y]) => pvRect(s, x, y, 240, 240, c)); pvCirc(s, 300, 600, 120, c); pvPath(s, 'M640 480L840 720H440Z', c); [1, .75, .5, .25].forEach((t, i) => chip(s, 120 + i * 220, 830, 140, mixc('#FFFFFF', c, t), `${t * 100}%`)); T(s, 120, 120, 'Brick (same swatch, edited)', 40, { 'font-weight': 600 }); } }
    ],
    '5-1:B': [
      { label: 'Study 1: one color looks like two', note: 'Both small squares are the same gray, #8C8C8C. On dark blue it looks lighter and warmer; on yellow it looks darker and cooler.', draw: s => { pvBoard(s); pvRect(s, 60, 240, 460, 460, '#262A6B'); pvRect(s, 560, 240, 460, 460, '#F2C75C'); pvRect(s, 215, 395, 150, 150, '#8C8C8C'); pvRect(s, 715, 395, 150, 150, '#8C8C8C'); lbl(s, 60, 760, 'small: #8C8C8C · ground #262A6B'); lbl(s, 560, 760, 'small: #8C8C8C · ground #F2C75C'); } },
      { label: 'Study 2: two colors look like one', note: 'The small squares differ (#A08670 and #86705C), but the grounds push them toward each other. Check with the Eyedropper. Results vary by screen and viewer.', draw: s => { pvBoard(s); pvRect(s, 60, 240, 460, 460, '#3A2E48'); pvRect(s, 560, 240, 460, 460, '#EADCC0'); pvRect(s, 215, 395, 150, 150, '#86705C'); pvRect(s, 715, 395, 150, 150, '#A08670'); lbl(s, 60, 760, 'small: #86705C · ground #3A2E48'); lbl(s, 560, 760, 'small: #A08670 · ground #EADCC0'); } }
    ],
    '5-1:C': [
      { label: 'Perfect gray and brown', note: 'Top: a 10% tint of the brand color blended one step with 30% black gives a gray tinted by the brand. Bottom: brand + complement cancel into a muddy midpoint; blending that with 20% black gives a soft neutral. On screen it can look grayish; it reads browner in CMYK and next to the brand color.', draw: s => {
        pvBoard(s); const t10 = mixc('#FFFFFF', BRAND, 0.1), k30 = '#B3B3B3', k20 = '#CCCCCC', mid = mixc(BRAND, COMP, 0.5), brown = mixc(mid, k20, 0.5);
        T(s, 80, 150, 'Perfect gray', 36, { 'font-weight': 600 }); [[t10, '10% brand'], [mixc(t10, k30, 0.5), 'gray ✓'], [k30, '30% K']].forEach(([c, n], i) => chip(s, 80 + i * 320, 190, 220, c, n + ' ' + c));
        T(s, 80, 590, 'Perfect brown', 36, { 'font-weight': 600 }); [[BRAND, 'brand'], [mid, 'midpoint'], [COMP, 'complement']].forEach(([c, n], i) => chip(s, 80 + i * 200, 630, 140, c, n)); [[mid, ''], [brown, 'neutral ✓'], [k20, '20% K']].forEach(([c, n], i) => chip(s, 700 + i * 120, 630, 100, c, n));
      } },
      { label: '7 × 4 matrix', note: 'Four corner colors. Each row blends left to right in 5 steps; the middle rows blend the top row into the bottom row. Every chip belongs to the same family.', draw: s => {
        pvBoard(s); const tl = BRAND, tr = COMP, bl = CREAM, br = BROWN;
        for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const top = mixc(tl, tr, c / 6), bot = mixc(bl, br, c / 6); pvRect(s, 80 + c * 132, 200 + r * 170, 120, 150, mixc(top, bot, r / 3)); }
        lbl(s, 80, 900, 'corners: brand · complement · cream · dark brown');
      } }
    ],
    '5-1:D': [
      { label: 'Color version', note: 'A triad used in proportion: one dominant color, one secondary, a small accent. The accent marks the focal point.', draw: s => { pvBoard(s); pvRect(s, 0, 0, 1080, 1080, '#24577A'); pvRect(s, 0, 640, 1080, 440, '#6E9F3D'); pvCirc(s, 720, 360, 150, '#E3B23C'); pvRect(s, 200, 520, 120, 240, '#6E9F3D'); pvCirc(s, 260, 480, 90, '#E3B23C', { 'fill-opacity': 0.6 }); pvRect(s, 640, 700, 60, 60, '#C7432E'); } },
      { label: 'Grayscale check', note: 'Converted to grayscale, does the hierarchy survive? Here the yellow sun still pops but the green hill and blue sky are close. Adjust values in the color version until they separate.', draw: s => { pvBoard(s); const g = pvG(s); g.setAttribute('filter', grayF(s)); pvRect(g, 0, 0, 1080, 1080, '#24577A'); pvRect(g, 0, 640, 1080, 440, '#6E9F3D'); pvCirc(g, 720, 360, 150, '#E3B23C'); pvRect(g, 200, 520, 120, 240, '#6E9F3D'); pvCirc(g, 260, 480, 90, '#E3B23C', { 'fill-opacity': 0.6 }); pvRect(g, 640, 700, 60, 60, '#C7432E'); } }
    ],
    '5-2:A': [
      { label: 'Four recolorings', note: 'The same artwork recolored for four audiences. Label each with the Itten contrast it relies on: light–dark, cold–warm, complementary, saturation.', draw: s => {
        pvBoard(s); const P = [['#9FD3F0', '#F2C14E', '#5E9C4A', '#3E7D3A', '#C84B31', '#2B2B2B'], ['#1B1F3B', '#F5E663', '#2E3A6B', '#1F2752', '#F5E663', '#0B0D1E'], ['#F7D9C4', '#E86A33', '#F2A65A', '#D9822B', '#7A3E1D', '#3B1E0E'], ['#E8F0F2', '#BFD1D6', '#9DB7BD', '#7B9AA1', '#56747C', '#34484D']];
        const names = ['Original', 'Light–dark', 'Warm analogous', 'Low saturation'];
        P.forEach((p, i) => { const x = 60 + (i % 2) * 500, y = 80 + Math.floor(i / 2) * 500; const g = pvG(s); g.setAttribute('clip-path', pvClip(s, x, y, 460, 322)); scene(pvG(g, `translate(${x} ${y}) scale(0.46)`), p); lbl(s, x, y + 360, names[i]); });
      } }
    ],
    '5-2:B': [
      { label: 'Palette sheet', note: 'Swatches named by role, not by color. Each chip lists hex and a usage rule, so others can use the palette without guessing.', draw: s => {
        pvBoard(s); const R = [['Primary', '#1F4E79', 'Headers, buttons'], ['Secondary', '#2E8B57', 'Highlights'], ['Accent', '#D9622B', 'One focal point'], ['Neutral-90', '#1E1E1E', 'Body text'], ['Neutral-60', '#6B6B6B', 'Captions'], ['Neutral-20', '#D6D6D6', 'Rules, borders'], ['Success', '#1E6B3A', 'With ✓ icon'], ['Warning', '#9A6700', 'With ! icon'], ['Error', '#B3261E', 'With × icon']];
        R.forEach(([n, c, u], i) => { const x = 60 + (i % 3) * 330, y = 70 + Math.floor(i / 3) * 330; pvRect(s, x, y, 300, 170, c); T(s, x, y + 210, n, 32, { 'font-weight': 700 }); T(s, x, y + 248, c, 26, { fill: '#555' }); T(s, x, y + 282, u, 24, { fill: '#777' }); });
      } }
    ],
    '5-2:C': [
      { label: 'Contrast matrix', note: 'Each text color on each background, with its WCAG contrast ratio. ✓ passes 4.5:1 for body text; ✗ fails. Large bold text can pass at 3:1.', draw: s => {
        pvBoard(s); const fg = ['#1E1E1E', '#6B6B6B', '#D9622B', '#FFFFFF'], bg = ['#FFFFFF', '#F3E6C8', '#1F4E79', '#D9622B'];
        bg.forEach((b, j) => { lbl(s, 300 + j * 190, 130, b, { 'font-size': 22 }); }); fg.forEach((f, i) => lbl(s, 60, 250 + i * 190, f, { 'font-size': 22 }));
        fg.forEach((f, i) => bg.forEach((b, j) => { const x = 290 + j * 190, y = 160 + i * 190, r = ratio(f, b); pvRect(s, x, y, 170, 170, b, { stroke: '#ccc', 'stroke-width': 2 }); T(s, x + 85, y + 70, 'Aa', 46, { fill: f, 'text-anchor': 'middle', 'font-weight': 600 }); T(s, x + 85, y + 140, `${r.toFixed(1)} ${r >= 4.5 ? '✓' : '✗'}`, 30, { fill: f === b ? '#000' : (lum(b) > 0.4 ? '#000' : '#fff'), 'text-anchor': 'middle', 'font-weight': 700 }); }));
      } },
      { label: 'Status set in grayscale', note: 'Success, warning and error still differ in grayscale because each has its own icon shape and word, not just its own hue.', draw: s => {
        pvBoard(s); const row = (g, y) => [['#1E6B3A', '✓', 'Saved'], ['#9A6700', '!', 'Check date'], ['#B3261E', '×', 'Not sent']].forEach(([c, ic, w], i) => { const x = 80 + i * 320; pvRect(g, x, y, 290, 110, c, { rx: 14 }); pvCirc(g, x + 55, y + 55, 32, '#fff'); T(g, x + 55, y + 70, ic, 44, { 'text-anchor': 'middle', 'font-weight': 800, fill: c }); T(g, x + 100, y + 68, w, 32, { fill: '#fff', 'font-weight': 600 }); });
        lbl(s, 80, 230, 'Color'); row(s, 260); lbl(s, 80, 560, 'Grayscale'); const g = pvG(s); g.setAttribute('filter', grayF(s)); row(g, 590);
      } }
    ],
    '5-2:D': [
      { label: 'Rich black vs 100% K', note: 'A large rich-black area (C60 M40 Y40 K100) looks deep in print; small text stays 100% K only, so four inks never have to line up on thin strokes. Screens can’t show the difference well.', draw: s => { pvBoard(s); pvRect(s, 80, 120, 920, 520, '#0B0B0B'); T(s, 120, 600, 'Rich black · C60 M40 Y40 K100', 36, { fill: '#ddd' }); pvRect(s, 80, 700, 920, 260, '#fff', { stroke: '#ccc', 'stroke-width': 2 }); T(s, 120, 800, 'Small text: 100% K only', 40, { fill: '#231F20' }); T(s, 120, 880, 'C0 M0 Y0 K100', 30, { fill: '#77777D' }); } }
    ],
    '6-1:A': [
      { label: 'Facing pages', ...SPREAD, note: 'Two pages with mirrored margins (wider inside), three columns and four rows. Inside margins sit at the spine (dashed).', draw: s => { spread(s); facingGrid(s, 50, 50, false); facingGrid(s, 662, 50, true); } }
    ],
    '6-1:B': [
      { label: 'On the grid', w: 612, h: 792, note: 'Body 9.5/13 pt: every baseline sits on a 13 pt grid line. The subhead’s space above adds up to exactly one line, so the text after it stays on the grid.', draw: s => { page(s, 0, 0); for (let y = 45; y < 740; y += 13) pvLine(s, 36, y, 576, y, BL, 1); [0, 1].forEach(b => { const y0 = 45 + b * 26 * 13; pvGreek(s, 54, y0 + 13 * 1 - 8, 504, 12, { lead: 13, bar: 6, seed: 3 + b, minW: 15, maxW: 60, gap: 5 }); }); pvRect(s, 54, 45 + 13 * 14 - 12, 220, 11, PV_INK); } },
      { label: '1.5 lines (off grid)', w: 612, h: 792, note: 'With 1.5 lines of space above the subhead, everything after it falls between the grid lines (orange). Across columns, lines no longer match up.', draw: s => { page(s, 0, 0); for (let y = 45; y < 740; y += 13) pvLine(s, 36, y, 576, y, BL, 1); pvGreek(s, 54, 45 + 13 - 8, 504, 12, { lead: 13, bar: 6, seed: 3, minW: 15, maxW: 60, gap: 5 }); pvRect(s, 54, 45 + 13 * 14.5 - 12, 220, 11, PV_INK); pvGreek(s, 54, 45 + 13 * 15.5 - 8 + 6.5, 504, 12, { lead: 13, bar: 6, seed: 4, minW: 15, maxW: 60, gap: 5, fill: '#D9622B' }); } }
    ],
    '6-1:C': [
      { label: 'Three columns, threaded', w: 612, h: 792, note: 'One area-type frame with three columns, then a second threaded frame. The blue line shows the thread: text flows from column to column and frame to frame.', draw: s => { page(s, 0, 0); T(s, 54, 110, 'Neighborhood News', 40, { 'font-family': SERIF, 'font-weight': 700 }); [0, 1, 2].forEach(c => pvGreek(s, 54 + c * 176, 150, 160, 20, { lead: 14, bar: 6, seed: c + 2, minW: 15, maxW: 50, gap: 5 })); [0, 1, 2].forEach(c => pvGreek(s, 54 + c * 176, 500, 160, 16, { lead: 14, bar: 6, seed: c + 8, minW: 15, maxW: 50, gap: 5 })); pvPath(s, 'M214 430L230 150M390 430L406 150M566 430Q300 470 60 500', 'none', { stroke: '#2F6FED', 'stroke-width': 2.5 }); [[214, 430], [390, 430], [566, 430]].forEach(([x, y]) => pvRect(s, x - 6, y - 6, 12, 12, '#fff', { stroke: '#2F6FED', 'stroke-width': 2 })); } }
    ],
    '6-1:D': [
      { label: 'Measured template', ...SPREAD, note: 'The scanned spread on a dimmed template layer, with guides marking margins, columns and the flowline where headlines and images start.', draw: s => { spread(s); const g = pvG(s); g.setAttribute('opacity', 0.35); pvRect(g, 90, 140, 520, 330, '#8C8C8C'); pvRect(g, 90, 500, 160, 300, '#999'); pvRect(g, 270, 500, 160, 300, '#999'); pvRect(g, 450, 500, 160, 300, '#999'); pvRect(g, 700, 140, 520, 80, '#555'); pvRect(g, 700, 250, 250, 550, '#999'); pvRect(g, 970, 250, 250, 550, '#999'); [90, 610, 700, 1222].forEach(x => pvLine(s, x, 30, x, 862, PV_GUIDE, 2)); pvLine(s, 30, 140, 1294, 140, '#22A7D8', 3); pvLine(s, 30, 500, 662, 500, '#22A7D8', 3); lbl(s, 1294, 132, 'flowline', { 'text-anchor': 'end', fill: '#1478A8' }); } },
      { label: 'Rebuilt', ...SPREAD, note: 'Rebuilt on a new layer with placeholder blocks (an X marks image areas). Save this clean grid as a template.', draw: s => { spread(s); const img = (x, y, w, hh) => { pvRect(s, x, y, w, hh, '#E5E1DA', { stroke: '#9A968F', 'stroke-width': 2 }); pvLine(s, x, y, x + w, y + hh, '#9A968F', 2); pvLine(s, x + w, y, x, y + hh, '#9A968F', 2); }; img(90, 140, 520, 330); [90, 270, 450].forEach(x => pvGreek(s, x, 505, 160, 20, { lead: 14, bar: 6, seed: x, minW: 15, maxW: 50, gap: 5 })); pvRect(s, 700, 140, 520, 70, PV_INK); [700, 970].forEach(x => pvGreek(s, x, 255, 250, 38, { lead: 14, bar: 6, seed: x, minW: 15, maxW: 60, gap: 5 })); } }
    ],
    '6-1:E': [
      { label: 'Document setup', ...SPREAD, note: 'InDesign colors: margins in magenta, columns in violet, bleed in red outside the trim, baseline grid in light blue.', draw: s => { [50, 662].forEach((x, i) => { pvRect(s, x - (i ? 0 : 9), 41, 621, 810, 'none', { stroke: BLEED, 'stroke-width': 1.5 }); page(s, x, 50); for (let y = 95; y < 790; y += 13) pvLine(s, x + 10, y, x + 602, y, BL, 1); const L = i ? 54 : 36, R = i ? 36 : 54; pvRect(s, x + L, 95, 612 - L - R, 792 - 99, 'none', { stroke: MAG, 'stroke-width': 2.5 }); const w = 612 - L - R, cw = (w - 24) / 3; [1, 2].forEach(c => { pvLine(s, x + L + c * cw + (c - 1) * 12, 95, x + L + c * cw + (c - 1) * 12, 788, VIO, 2); pvLine(s, x + L + c * cw + c * 12, 95, x + L + c * cw + c * 12, 788, VIO, 2); }); }); } }
    ],
    '6-1:F': [
      { label: 'A-Parent', ...SPREAD, note: 'On the parent spread: a running head at the top and a current page number marker (shows as “A”) in each outside corner.', draw: s => { spread(s); T(s, 86, 90, 'MAPLE STREET BULLETIN', 16, { 'letter-spacing': 2, 'font-weight': 600 }); T(s, 1238, 90, 'SPRING ISSUE', 16, { 'letter-spacing': 2, 'font-weight': 600, 'text-anchor': 'end' }); T(s, 86, 820, 'A', 20, { 'font-weight': 700 }); T(s, 1238, 820, 'A', 20, { 'font-weight': 700, 'text-anchor': 'end' }); [[80, 805, 40, 24], [1204, 805, 40, 24]].forEach(([x, y, w, hh]) => pvRect(s, x, y, w, hh, 'none', { stroke: '#2F6FED', 'stroke-width': 1.5 })); } },
      { label: 'Pages 2–3', ...SPREAD, note: 'Document pages pick up the parent items automatically and show real page numbers. Body text autoflowed into the primary frames, Body style on the baseline grid.', draw: s => { spread(s); T(s, 86, 90, 'MAPLE STREET BULLETIN', 16, { 'letter-spacing': 2, 'font-weight': 600 }); T(s, 1238, 90, 'SPRING ISSUE', 16, { 'letter-spacing': 2, 'font-weight': 600, 'text-anchor': 'end' }); T(s, 86, 820, '2', 20, { 'font-weight': 700 }); T(s, 1238, 820, '3', 20, { 'font-weight': 700, 'text-anchor': 'end' }); T(s, 86, 160, 'Garden plots open', 34, { 'font-family': SERIF, 'font-weight': 700 }); [86, 262, 438, 698, 874, 1050].forEach((x, i) => pvGreek(s, x, i < 3 ? 200 : 120, 160, i < 3 ? 40 : 46, { lead: 13, bar: 6, seed: i + 1, minW: 15, maxW: 50, gap: 5 })); } }
    ],
    '6-1:G': [
      { label: 'Linked artwork', w: 612, h: 792, note: 'The .ai file sits in a frame, linked (the chain icon), not pasted. Edit Original opens it in Illustrator; save there and the page updates.', draw: s => { page(s, 0, 0); T(s, 54, 100, 'Our new mark', 34, { 'font-family': SERIF, 'font-weight': 700 }); pvRect(s, 54, 130, 504, 330, '#fff', { stroke: '#2F6FED', 'stroke-width': 2 }); T(s, 306, 330, 'ember', 110, { 'font-family': SERIF, 'text-anchor': 'middle' }); pvPath(s, 'M460 262C487 290 496 318 480 340C468 357 444 355 439 337C434 320 449 306 460 262Z', PV_ACC); pvCirc(s, 534, 154, 15, '#fff', { stroke: '#2F6FED', 'stroke-width': 2 }); T(s, 534, 160, '⛓', 16, { 'text-anchor': 'middle', fill: '#2F6FED' }); pvRect(s, 330, 520, 228, 120, '#F2F2F2', { stroke: '#BBB', 'stroke-width': 1.5 }); T(s, 342, 548, 'Links', 18, { 'font-weight': 700 }); T(s, 342, 580, 'ember-wordmark.ai   1', 16); T(s, 342, 610, 'Status: OK · linked', 14, { fill: '#1E6B3A' }); pvGreek(s, 54, 520, 250, 14, { lead: 14, bar: 6, minW: 15, maxW: 50, gap: 5 }); } }
    ],
    '6-2:A': [
      { label: 'Three crops', raw: true, w: 1700, h: 640, note: 'Same image, three frames: context (the whole scene), detail (the house) and tight (the figure). Each crop changes what the story is about.', draw: s => { [[40, [0, 0, 1000, 700], 'Context'], [600, [250, 280, 300, 210], 'Detail'], [1160, [590, 470, 110, 77], 'Tight']].forEach(([x, v, n]) => { sceneAt(s, x, 80, 500, 350, v); lbl(s, x, 480, n, { 'font-size': 34 }); }); } }
    ],
    '6-2:B': [
      { label: 'Wrap and pull quote', w: 612, h: 792, note: 'Text wraps around the image with one line of offset. The pull quote spans both columns in a larger italic, and the credit sits right under the image.', draw: s => { page(s, 0, 0); sceneAt(s, 54, 70, 300, 210); T(s, 54, 300, 'Photo: M. Ortiz', 11, { fill: '#777' }); pvGreek(s, 370, 74, 188, 16, { lead: 14, bar: 6, minW: 15, maxW: 50, gap: 5 }); pvGreek(s, 54, 318, 504, 8, { lead: 14, bar: 6, minW: 15, maxW: 60, gap: 5, seed: 2 }); pvLine(s, 54, 440, 558, 440, PV_INK, 2); T(s, 306, 490, '“We grew more than tomatoes.”', 30, { 'font-family': SERIF, 'font-style': 'italic', 'text-anchor': 'middle' }); pvLine(s, 54, 520, 558, 520, PV_INK, 2); [54, 316].forEach((x, i) => pvGreek(s, x, 545, 242, 14, { lead: 14, bar: 6, minW: 15, maxW: 50, gap: 5, seed: 5 + i })); } }
    ],
    '6-2:C': [
      { label: 'Flatplan', raw: true, w: 1720, h: 820, note: 'Sixteen pages as eight spreads, sketched in gray blocks and labeled. Quiet text spreads alternate with image-led ones, so the pacing never goes flat.', draw: s => { const kinds = [['Cover', 'img'], ['Opener', 'img'], ['Text', 'txt'], ['Image-led', 'img'], ['Text', 'txt'], ['Breather', 'air'], ['Text', 'txt'], ['Listings', 'list']]; kinds.forEach(([n, k], i) => { const x = 40 + (i % 4) * 420, y = 60 + Math.floor(i / 4) * 390; [0, 1].forEach(p => { const px = x + p * 180; page(s, px, y, 180, 233); if (k === 'img') pvRect(s, px + 14, y + 16, 152, p ? 110 : 200, '#9A968F'); if (k === 'txt' || (k === 'img' && p)) pvGreek(s, px + 14, y + (k === 'img' ? 140 : 30), 152, k === 'img' ? 6 : 14, { lead: 13, bar: 5, minW: 12, maxW: 40, gap: 4, seed: i * 3 + p }); if (k === 'air' && p) pvCirc(s, px + 90, y + 120, 40, '#9A968F'); if (k === 'list') for (let r = 0; r < 9; r++) pvRect(s, px + 14, y + 22 + r * 23, 152, 4, '#777'); }); lbl(s, x, y + 270, `Spread ${i + 1} · ${n}`, { 'font-size': 26 }); }); } }
    ],
    '6-2:D': [
      { label: 'One deliberate break', ...SPREAD, note: 'Everything sits on the grid except one thing: the image crosses the gutter into the right page. The note layer says why.', draw: s => { spread(s); sceneAt(s, 90, 120, 900, 420); T(s, 1010, 180, 'Room', 52, { 'font-family': SERIF, 'font-weight': 700 }); T(s, 1010, 240, 'to grow', 52, { 'font-family': SERIF, 'font-weight': 700 }); [90, 270, 450].forEach(x => pvGreek(s, x, 580, 160, 16, { lead: 14, bar: 6, seed: x, minW: 15, maxW: 50, gap: 5 })); [700, 880, 1060].forEach(x => pvGreek(s, x, 580, 160, 16, { lead: 14, bar: 6, seed: x + 1, minW: 15, maxW: 50, gap: 5 })); pvRect(s, 1010, 300, 220, 90, '#FFF6B3'); T(s, 1020, 330, 'Note: the image crosses the', 14); T(s, 1020, 352, 'gutter to show the open land', 14); T(s, 1020, 374, 'spreading between pages.', 14); } }
    ],
    '6-2:E': [
      { label: 'Fill vs fit', raw: true, w: 1300, h: 640, note: 'Fill Frame Proportionally (left) crops the image to fill the frame. Fit Content Proportionally (right) shows all of it and leaves empty space. The circle is the content grabber for moving the image inside the frame.', draw: s => { pvRect(s, 40, 80, 560, 420, '#fff', { stroke: '#2F6FED', 'stroke-width': 3 }); sceneAt(s, 40, 80, 560, 420, [125, 0, 750, 562]); pvCirc(s, 320, 290, 18, 'none', { stroke: '#fff', 'stroke-width': 4 }); pvRect(s, 700, 80, 560, 420, '#fff', { stroke: '#2F6FED', 'stroke-width': 3 }); sceneAt(s, 700, 94, 560, 392); lbl(s, 40, 560, 'Fill Frame Proportionally', { 'font-size': 32 }); lbl(s, 700, 560, 'Fit Content Proportionally', { 'font-size': 32 }); } }
    ]
  });
})();
