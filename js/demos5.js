/* Module 5 demos: HSB explorer, harmony wheel, Albers interaction, color-vision simulator, contrast fixer */
'use strict';

/* ---- color helpers ---- */
function hsv2hex(h, s, v) { s /= 100; v /= 100; const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return rgb2hex([f(5), f(3), f(1)].map(x => x * 255)); }
function hex2hsl(hex) { const [r, g, b] = hex2rgb(hex).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return [h, s * 100, l * 100]; }
function hsl2hex(h, s, l) { s /= 100; l /= 100; const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return rgb2hex([f(0), f(8), f(4)].map(x => x * 255)); }
const _lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
const _gam = v => 255 * (v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055);
function hex2lab(hex) {
  const [r, g, b] = hex2rgb(hex).map(_lin);
  const X = (r * .4124 + g * .3576 + b * .1805) / .95047, Y = r * .2126 + g * .7152 + b * .0722, Z = (r * .0193 + g * .1192 + b * .9505) / 1.08883;
  const f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}
const dE = (a, b) => { const A = hex2lab(a), B = hex2lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const CVD = { /* Machado, Oliveira & Fernandes (2009), severity 1.0, linear RGB */
  protan: [[.152286, 1.052583, -.204868], [.114503, .786281, .099216], [-.003882, -.048116, 1.051998]],
  deutan: [[.367322, .860646, -.227968], [.280085, .672501, .047413], [-.011820, .042940, .968881]],
  tritan: [[1.255528, -.076749, -.178779], [-.078411, .930809, .147602], [.004733, .691367, .303900]]
};
function simulate(hex, type) {
  if (type === 'none') return hex;
  const c = hex2rgb(hex).map(_lin);
  if (type === 'achro') { const y = .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; return rgb2hex([y, y, y].map(_gam)); }
  const M = CVD[type]; return rgb2hex(M.map(r => _gam(clamp(r[0] * c[0] + r[1] * c[1] + r[2] * c[2], 0, 1))));
}
const textOn = hex => lum(hex) > .23 ? '#111111' : '#FFFFFF';

/* 1 · HSB explorer */
DEMOS.hsb = root => {
  const F = frame(root, 'Hue, saturation, brightness', { w: 460, hgt: 260, wide: true, hint: 'Turn on the value check to see what your color looks like with the hue removed.' });
  const st = { h: 205, s: 70, b: 65, gray: false };
  range(F.controls, { label: 'Hue (position on the wheel)', min: 0, max: 359, value: st.h, fmt: v => v + '°', oninput: v => { st.h = v; draw(); } });
  range(F.controls, { label: 'Saturation (intensity)', min: 0, max: 100, value: st.s, fmt: v => v + '%', oninput: v => { st.s = v; draw(); } });
  range(F.controls, { label: 'Brightness (HSB “B”)', min: 0, max: 100, value: st.b, fmt: v => v + '%', oninput: v => { st.b = v; draw(); } });
  toggle(F.controls, 'Value check (grayscale)', false, v => { st.gray = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, hex = hsv2hex(st.h, st.s, st.b), show = c => st.gray ? simulate(c, 'achro') : c;
    S('rect', { x: 20, y: 20, width: 200, height: 160, fill: show(hex), stroke: '#0002' }, s);
    for (let i = 0; i < 9; i++) { const c = hsv2hex(st.h, st.s, (i + 1) * 11); S('rect', { x: 240 + i * 22, y: 20, width: 22, height: 50, fill: show(c), stroke: i === Math.round(st.b / 11) - 1 ? '#2F7DE1' : 'none', 'stroke-width': 2 }, s); }
    for (let i = 0; i < 9; i++) { const c = hsv2hex(st.h, i * 12.5, st.b); S('rect', { x: 240 + i * 22, y: 90, width: 22, height: 50, fill: show(c) }, s); }
    const lbl = (x, y, t) => { const e = S('text', { x, y, 'font-size': 11, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); e.textContent = t; };
    lbl(240, 84, 'Brightness steps →'); lbl(240, 154, 'Saturation steps →');
    const [r, g, b] = hex2rgb(hex), k = 1 - Math.max(r, g, b) / 255, cm = v => k >= 1 ? 0 : Math.round((1 - v / 255 - k) / (1 - k) * 100);
    lbl(20, 202, `HEX ${hex}   RGB ${r}, ${g}, ${b}`);
    lbl(20, 220, `Naive CMYK ≈ ${cm(r)} / ${cm(g)} / ${cm(b)} / ${Math.round(k * 100)}`);
    lbl(20, 238, `Relative luminance ${lum(hex).toFixed(3)}   ·   contrast vs white ${ratio(hex, '#FFFFFF').toFixed(2)}:1`);
    const L = hex2lab(hex)[0];
    F.say(`<b>Perceived lightness (CIE L*) ≈ ${L.toFixed(0)} of 100.</b> HSB brightness is not the same as perceived lightness: set brightness to 100% and slide hue from yellow (60°) to blue (240°). Yellow stays light; blue looks dark. That is why the value check matters. <span class="muted">The CMYK shown is a formula, not a press result. Real conversions use color profiles (Edit &gt; Color Settings), and some bright RGB colors cannot be printed at all.</span>`,
      `Color ${hex} with brightness and saturation scales.`);
  }
  draw();
};

/* 2 · Harmony wheel + proportion */
DEMOS.harmony = root => {
  const F = frame(root, 'Harmony wheel and proportion', { w: 520, hgt: 300, wide: true, hint: 'Harmonies are starting points, not guarantees. Proportion (how much of each) changes the result as much as the hues do.' });
  const st = { h: 20, scheme: 'comp', dom: 60, s: 75, b: 80 };
  const schemes = { comp: ['Complementary', [0, 180]], split: ['Split complementary', [0, 150, 210]], analog: ['Analogous', [0, -30, 30]], triad: ['Triadic', [0, 120, 240]], tetrad: ['Tetradic (square)', [0, 90, 180, 270]] };
  range(F.controls, { label: 'Base hue', min: 0, max: 359, value: st.h, fmt: v => v + '°', oninput: v => { st.h = v; draw(); } });
  seg(F.controls, 'Relationship', Object.entries(schemes).map(([k, v]) => [k, v[0]]), 'comp', v => { st.scheme = v; draw(); });
  range(F.controls, { label: 'Saturation', min: 10, max: 100, value: st.s, fmt: v => v + '%', oninput: v => { st.s = v; draw(); } });
  range(F.controls, { label: 'Share of the dominant color', min: 34, max: 90, value: st.dom, fmt: v => v + '%', oninput: v => { st.dom = v; draw(); } });
  function draw() {
    F.clear(); const s = F.svg, cx = 120, cy = 140, R = 100, r = 55;
    for (let i = 0; i < 24; i++) {
      const a0 = (i * 15 - 7.5 - 90) * Math.PI / 180, a1 = (i * 15 + 7.5 - 90) * Math.PI / 180;
      const p = (a, rad) => `${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
      S('path', { d: `M${p(a0, R)} A${R} ${R} 0 0 1 ${p(a1, R)} L${p(a1, r)} A${r} ${r} 0 0 0 ${p(a0, r)}Z`, fill: hsv2hex(i * 15, st.s, st.b) }, s);
    }
    const hues = schemes[st.scheme][1].map(o => (st.h + o + 360) % 360), cols = hues.map(hh => hsv2hex(hh, st.s, st.b));
    hues.forEach((hh, i) => {
      const a = (hh - 90) * Math.PI / 180, x = cx + (R + 12) * Math.cos(a), y = cy + (R + 12) * Math.sin(a);
      S('line', { x1: cx, y1: cy, x2: x, y2: y, stroke: '#111', 'stroke-width': 1.5 }, s);
      S('circle', { cx: x, cy: y, r: 10, fill: '#fff', stroke: '#111', 'stroke-width': 1.5 }, s);
      const t = S('text', { x, y: y + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#111', 'font-family': 'Segoe UI,Arial' }, s); t.textContent = i + 1;
    });
    const rest = (100 - st.dom), shares = cols.length === 2 ? [st.dom, rest] : [st.dom, ...cols.slice(1).map((_, i, a) => i === a.length - 1 ? rest * .3 : rest * .7 / Math.max(1, a.length - 1))];
    const norm = shares.reduce((a, b) => a + b, 0);
    let x = 270; shares.forEach((sh, i) => { const w = 230 * sh / norm; S('rect', { x, y: 40, width: w, height: 150, fill: cols[i] }, s); if (w > 18) { const t = S('text', { x: x + w / 2, y: 120, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: textOn(cols[i]), 'font-family': 'Segoe UI,Arial' }, s); t.textContent = i + 1; } x += w; });
    cols.forEach((c, i) => { const t = S('text', { x: 270, y: 215 + i * 16, 'font-size': 11, fill: '#333', 'font-family': 'Consolas,monospace' }, s); t.textContent = `${i + 1}  ${c}  ${Math.round(shares[i] / norm * 100)}%`; });
    const tip = { comp: 'Opposites give maximum hue contrast. Used in equal amounts they compete; let one dominate and use the other as an accent.', split: 'The base plus the two neighbors of its complement: contrast with less tension than a straight complement.', analog: 'Neighbors on the wheel feel calm and unified. Add value contrast or the composition goes flat.', triad: 'Three evenly spaced hues are lively. Mute two of them or let one lead.', tetrad: 'Four hues are hard to balance. Make one dominant and the others small.' }[st.scheme];
    F.say(`<b>${schemes[st.scheme][0]}.</b> ${tip} <b>Proportion:</b> Itten called this the contrast of extension. A dominant share around 60% with smaller supporting areas is a common rule of thumb (the “60-30-10” guideline from interior design), not a law. <span class="muted">Numbers on the wheel match the numbered swatches, so you don’t need to tell colors apart to follow along.</span>`,
      `${schemes[st.scheme][0]} palette from base hue ${st.h} degrees.`);
  }
  draw();
};

/* 3 · Albers interaction */
DEMOS.albers = root => {
  const F = frame(root, 'Interaction of color', { w: 520, hgt: 260, wide: true, hint: 'Study 1: one color looks like two. Study 2: try to make two different colors look the same, then reveal.' });
  const st = { mode: 'one', inner: '#8C8C6E', g1: '#E6C619', g2: '#4A2E7A', bridge: false, h2: 200, l2: 70, reveal: false };
  const modeSeg = seg(F.controls, 'Study', [['one', '1 · One looks like two'], ['two', '2 · Two look like one']], 'one', v => { st.mode = v; st.reveal = false; build(); draw(); });
  const box = h('div'); F.controls.append(box);
  function build() {
    box.innerHTML = '';
    const row = h('div', { class: 'row' }); box.append(row);
    const ci = (k, l) => { const i = h('input', { type: 'color', value: st[k], 'aria-label': l }); i.oninput = () => { st[k] = i.value.toUpperCase(); draw(); }; row.append(h('label', { style: 'font-size:.8rem' }, l), i); };
    ci('g1', 'Left ground'); ci('g2', 'Right ground');
    if (st.mode === 'one') { ci('inner', 'Small square'); toggle(box, 'Connect the two squares', st.bridge, v => { st.bridge = v; draw(); }); }
    else {
      ci('inner', 'Left small square (fixed target)');
      range(box, { label: 'Right square hue', min: 0, max: 359, value: st.h2, fmt: v => v + '°', oninput: v => { st.h2 = v; draw(); } });
      range(box, { label: 'Right square lightness', min: 10, max: 90, value: st.l2, fmt: v => v + '%', oninput: v => { st.l2 = v; draw(); } });
      toggle(box, 'Reveal on neutral gray', false, v => { st.reveal = v; draw(); });
    }
    const pr = h('div', { class: 'seg', role: 'group', 'aria-label': 'Ground presets' });
    [['Yellow / violet', '#E6C619', '#4A2E7A'], ['Light / dark', '#EDEDED', '#262626'], ['Orange / blue', '#E87A1E', '#1E5AA8'], ['Red / green', '#C8322D', '#2E8B57']].forEach(([n, a, b]) => pr.append(h('button', { type: 'button', onclick: () => { st.g1 = a; st.g2 = b; build(); draw(); } }, n)));
    box.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Ground presets'), pr);
  }
  function draw() {
    F.clear(); const s = F.svg, right = st.mode === 'one' ? st.inner : hsl2hex(st.h2, hex2hsl(st.inner)[1], st.l2);
    const g1 = st.reveal ? '#808080' : st.g1, g2 = st.reveal ? '#808080' : st.g2;
    S('rect', { x: 20, y: 30, width: 230, height: 200, fill: g1 }, s); S('rect', { x: 270, y: 30, width: 230, height: 200, fill: g2 }, s);
    if (st.mode === 'one' && st.bridge) S('rect', { x: 135, y: 122, width: 250, height: 16, fill: st.inner }, s);
    S('rect', { x: 105, y: 100, width: 60, height: 60, fill: st.inner }, s); S('rect', { x: 355, y: 100, width: 60, height: 60, fill: right }, s);
    const lb = (x, t) => { const e = S('text', { x, y: 20, 'text-anchor': 'middle', 'font-size': 11, fill: '#333', 'font-family': 'Consolas,monospace' }, s); e.textContent = t; };
    lb(135, 'A ' + st.inner); lb(385, 'B ' + (st.mode === 'one' || st.reveal ? right : '??????'));
    if (st.mode === 'one') F.say(`Both small squares are exactly <b>${st.inner}</b>. ${st.bridge ? 'Connected, the strip shows they are one color.' : 'Most viewers see them as two different colors: each ground pushes the small square toward its own opposite (lighter on dark, darker on light, and shifted away from the ground’s hue).'} <span class="muted">This is simultaneous contrast (Chevreul, 1839), the subject of Albers’ <i>Interaction of Color</i>. It is why a brand color looks different on a white website and a dark sign.</span>`, 'Two identical small squares on different grounds.');
    else { const d = dE(st.inner, right); F.say(`${st.reveal ? `<b>Revealed:</b> the colors differ by ΔE ≈ ${d.toFixed(0)} (about 2 is a just-noticeable difference; above 10 is clearly different). ${d > 10 ? 'If they looked alike on their grounds, the grounds did the work.' : ''}` : 'Adjust B until it looks the same as A, each on its own ground. Then reveal.'} <span class="muted">Albers’ point: you learn color by observing, and you can design with this effect, not only fight it.</span>`, 'Matching two colors on different grounds.'); }
  }
  build(); draw();
};

/* 4 · Color-vision simulator */
DEMOS.cvd = root => {
  const F = frame(root, 'Color-vision check', { w: 520, hgt: 280, wide: true, hint: 'Simulations are approximations of common types at full severity; real experience varies. Use them as a check, then ask real users.' });
  const pals = { problem: ['#D62728', '#2CA02C', '#FF7F0E', '#8C564B'], safe: ['#0072B2', '#D55E00', '#56B4E9', '#F0E442'] };
  const names = ['Rent', 'Repairs', 'Utilities', 'Other'];
  const st = { vision: 'none', pal: 'problem', redund: false };
  seg(F.controls, 'Vision', [['none', 'Typical'], ['protan', 'Protanopia'], ['deutan', 'Deuteranopia'], ['tritan', 'Tritanopia'], ['achro', 'No color (grayscale)']], 'none', v => { st.vision = v; draw(); });
  seg(F.controls, 'Palette', [['problem', 'Common default (red/green)'], ['safe', 'Okabe–Ito (color-blind safe)']], 'problem', v => { st.pal = v; draw(); });
  toggle(F.controls, 'Add direct labels and patterns', false, v => { st.redund = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, cols = pals[st.pal].map(c => simulate(c, st.vision));
    const defs = S('defs', null, s);
    ['M0 8L8 0', 'M0 0L8 8', 'M4 0V8', 'M0 4H8'].forEach((d, i) => { const p = S('pattern', { id: 'cvdp' + i, width: 8, height: 8, patternUnits: 'userSpaceOnUse' }, defs); S('path', { d, stroke: '#fff', 'stroke-width': 2, opacity: .8 }, p); });
    const data = [[38, 22, 14, 9], [42, 18, 20, 8], [45, 25, 16, 10]], months = ['Jan', 'Feb', 'Mar'];
    data.forEach((row, m) => { let y = 240; row.forEach((v, i) => { const hgt = v * 2.2; y -= hgt; S('rect', { x: 40 + m * 80, y, width: 56, height: hgt, fill: cols[i] }, s); if (st.redund) S('rect', { x: 40 + m * 80, y, width: 56, height: hgt, fill: `url(#cvdp${i})` }, s); }); const t = S('text', { x: 68 + m * 80, y: 258, 'text-anchor': 'middle', 'font-size': 12, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); t.textContent = months[m]; });
    if (st.redund) { let y = 240; data[2].forEach((v, i) => { const hgt = v * 2.2; y -= hgt; const t = S('text', { x: 262, y: y + hgt / 2 + 4, 'font-size': 12, fill: '#111', 'font-family': 'Segoe UI,Arial' }, s); t.textContent = '← ' + names[i]; }); }
    else names.forEach((n, i) => { S('rect', { x: 350, y: 60 + i * 26, width: 16, height: 16, fill: cols[i] }, s); const t = S('text', { x: 374, y: 73 + i * 26, 'font-size': 12, fill: '#111', 'font-family': 'Segoe UI,Arial' }, s); t.textContent = n; });
    S('circle', { cx: 380, cy: 210, r: 12, fill: simulate('#2CA02C', st.vision) }, s); S('circle', { cx: 440, cy: 210, r: 12, fill: simulate('#D62728', st.vision) }, s);
    const tl = (x, t) => { const e = S('text', { x, y: 238, 'text-anchor': 'middle', 'font-size': 11, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); e.textContent = t; };
    tl(380, st.redund ? '✓ Open' : 'Open'); tl(440, st.redund ? '✗ Closed' : 'Closed');
    let min = 1e9, pair = ''; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const d = dE(cols[i], cols[j]); if (d < min) { min = d; pair = `${names[i]} and ${names[j]}`; } }
    const okd = min > 20;
    F.say(`<b>Closest pair as seen now: ${pair}</b> (ΔE ≈ ${min.toFixed(0)}; ${okd ? 'distinguishable' : min > 10 ? 'hard to tell apart in a small legend' : 'nearly identical'}). ${st.redund ? 'With direct labels, patterns and symbols, the chart works even when colors merge: color is no longer the only carrier of meaning.' : 'With a legend only, readers must match colors by memory, which fails first.'} <span class="muted">Red–green color-vision deficiency is the most common type, affecting a notable share of men (often cited as about 1 in 12 among people of Northern European descent) and fewer women.</span>`,
      'Stacked bar chart and status dots under simulated color vision.');
  }
  draw();
};

/* 5 · Contrast fixer: smallest lightness change that passes */
DEMOS.contrastfix = root => {
  const F = frame(root, 'Fix it with the smallest change', { w: 460, hgt: 220, wide: true, hint: 'The fixer keeps hue and saturation and only moves lightness, the change that matters most for reading.' });
  const st = { fg: '#F08A5D', bg: '#FFFFFF', size: 'normal', target: 4.5, fixed: null, which: 'fg' };
  const fg = h('input', { type: 'color', value: st.fg, 'aria-label': 'Text color' }), bg = h('input', { type: 'color', value: st.bg, 'aria-label': 'Background color' });
  fg.oninput = () => { st.fg = fg.value.toUpperCase(); st.fixed = null; draw(); }; bg.oninput = () => { st.bg = bg.value.toUpperCase(); st.fixed = null; draw(); };
  F.controls.append(h('div', { class: 'row' }, h('label', null, 'Text '), fg, h('label', null, ' Background '), bg));
  seg(F.controls, 'Text size', [['normal', 'Normal text'], ['large', 'Large / bold display']], 'normal', v => { st.size = v; st.fixed = null; draw(); });
  seg(F.controls, 'Target', [[4.5, 'AA'], [7, 'AAA']], 4.5, v => { st.target = v; st.fixed = null; draw(); });
  seg(F.controls, 'Change', [['fg', 'Text color'], ['bg', 'Background']], 'fg', v => { st.which = v; st.fixed = null; draw(); });
  const pr = h('div', { class: 'seg', role: 'group', 'aria-label': 'Failing presets' });
  [['Coral on white', '#F08A5D', '#FFFFFF'], ['Gray on cream', '#9A9A9A', '#F5F1EA'], ['White on yellow', '#FFFFFF', '#F2C230'], ['Teal on navy', '#2C7A7B', '#1A2A4A']].forEach(([n, a, b]) => pr.append(h('button', { type: 'button', onclick: () => { st.fg = fg.value = a; st.bg = bg.value = b; st.fg = a; st.fixed = null; draw(); } }, n)));
  F.controls.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Failing presets'), pr);
  F.controls.append(h('button', { class: 'btn small primary', type: 'button', style: 'margin-top:10px', onclick: () => { st.fixed = solve() || 'none'; draw(); } }, 'Find smallest fix'));
  const need = () => st.size === 'large' ? (st.target === 4.5 ? 3 : 4.5) : st.target;
  function solve() {
    const move = st.which === 'fg' ? st.fg : st.bg, other = st.which === 'fg' ? st.bg : st.fg, [hh, ss, ll] = hex2hsl(move), n = need();
    if (ratio(move, other) >= n) return move;
    let best = null;
    for (let d = 1; d <= 100; d++) { for (const sgn of [-1, 1]) { const L = ll + sgn * d; if (L < 0 || L > 100) continue; const c = hsl2hex(hh, ss, L); if (ratio(c, other) >= n) { best = c; break; } } if (best) break; }
    return best;
  }
  function draw() {
    F.clear(); const s = F.svg, n = need();
    const panel = (x, f, b, title) => {
      S('rect', { x, y: 30, width: 210, height: 150, fill: b, stroke: '#0002' }, s);
      const t1 = S('text', { x: x + 14, y: 72, 'font-size': st.size === 'large' ? 26 : 18, 'font-weight': 700, fill: f, 'font-family': 'Segoe UI,Arial' }, s); t1.textContent = 'Meeting tonight';
      const t2 = S('text', { x: x + 14, y: 100, 'font-size': 13, fill: f, 'font-family': 'Segoe UI,Arial' }, s); t2.textContent = '7 pm · Community room';
      const r = ratio(f, b), t3 = S('text', { x: x + 14, y: 160, 'font-size': 12, 'font-weight': 700, fill: textOn(b), 'font-family': 'Segoe UI,Arial' }, s); t3.textContent = `${r >= n ? '✓' : '✗'} ${r.toFixed(2)}:1`;
      const t4 = S('text', { x, y: 20, 'font-size': 11, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); t4.textContent = title;
    };
    panel(15, st.fg, st.bg, 'Before');
    if (st.fixed && st.fixed !== 'none') panel(235, st.which === 'fg' ? st.fixed : st.fg, st.which === 'bg' ? st.fixed : st.bg, 'After');
    const r = ratio(st.fg, st.bg);
    F.say(`Needed: <b>${n}:1</b> (${st.target === 4.5 ? 'AA' : 'AAA'}, ${st.size === 'large' ? 'large text: at least 24 px, or about 18.7 px bold' : 'normal text'}). Current: ${r.toFixed(2)}:1, ${r >= n ? '✓ passes' : '✗ fails'}. ${st.fixed === 'none' ? '<b>No lightness of this hue reaches the target against this color.</b> Change the other color too, or choose a different hue.' : st.fixed ? (st.fixed === (st.which === 'fg' ? st.fg : st.bg) ? 'Already passing, no change needed.' : `<b>Fix:</b> change the ${st.which === 'fg' ? 'text' : 'background'} from ${st.which === 'fg' ? st.fg : st.bg} to <b>${st.fixed}</b>, same hue and saturation, new lightness.`) : st.fixed === null && r < n ? 'Press “Find smallest fix.”' : ''} <span class="muted">Brand teams often keep the bright color for large shapes and backgrounds, and add a darker “text” version of it for type.</span>`,
      `Contrast before and after fixing: ${r.toFixed(2)} to 1.`);
  }
  draw();
};
