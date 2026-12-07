/* Interactive SVG demonstrations. Each demo mounts into <div data-demo="name">.
   Artboards are always white with black/gray marks — like an Illustrator artboard. */
'use strict';

function frame(root, title, { w = 400, hgt = 400, wide = false, hint } = {}) {
  root.classList.add('demo'); if (wide) root.classList.add('wide');
  const svg = S('svg', { viewBox: `0 0 ${w} ${hgt}`, class: 'art' + (wide ? ' wide' : ''), role: 'img', tabindex: 0 });
  const stage = h('div', { class: 'stage' }); stage.append(svg);
  const controls = h('div', { class: 'controls' }, h('p', { class: 'title' }, title));
  const caption = h('div', { class: 'caption', 'aria-live': 'polite' });
  root.append(stage, h('div', null, controls, caption, hint ? h('p', { class: 'hint' }, hint) : null));
  return {
    svg, controls, caption,
    say(text, label) { caption.innerHTML = text; svg.setAttribute('aria-label', label || caption.textContent); },
    clear() { while (svg.firstChild) svg.firstChild.remove(); }
  };
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function guidesCenter(svg, w, hh) {
  const g = S('g', { stroke: '#2F7DE1', 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
  S('line', { x1: w / 2, y1: 0, x2: w / 2, y2: hh }, g); S('line', { x1: 0, y1: hh / 2, x2: w, y2: hh / 2 }, g);
  return g;
}
function star(cx, cy, n, R, r) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / n, rad = i % 2 ? r : R;
    d += (i ? 'L' : 'M') + (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1);
  }
  return d + 'Z';
}
/* Catmull-Rom through points -> smooth cubic path */
function smooth(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

const DEMOS = {};

/* 1 — Picture plane: one square, many spatial meanings */
DEMOS.pictureplane = root => {
  const W = 400, F = frame(root, 'Picture plane: one square, many relationships', { hint: 'Click the artboard, then use the arrow keys to nudge (Shift = 20 px). Cropping past the edge is allowed.' });
  const st = { size: 110, x: 145, y: 145, guides: true };
  const sx = range(F.controls, { label: 'Horizontal position (x of left edge)', min: -80, max: 380, value: st.x, fmt: v => v + ' px', oninput: v => { st.x = v; draw(); } });
  const sy = range(F.controls, { label: 'Vertical position (y of top edge)', min: -80, max: 380, value: st.y, fmt: v => v + ' px', oninput: v => { st.y = v; draw(); } });
  const ss = range(F.controls, { label: 'Size', min: 20, max: 260, value: st.size, fmt: v => v + ' px', oninput: v => { st.size = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Center guides', true, v => { st.guides = v; draw(); });
  const reset = h('button', { class: 'btn small', type: 'button' }, 'Reset'); row.append(reset);
  reset.onclick = () => { Object.assign(st, { size: 110, x: 145, y: 145 }); sx.set(145); sy.set(145); ss.set(110); draw(); };
  const presets = [['Centered', 200, 200], ['Elevated', 200, 95], ['Grounded', 200, 330], ['Edge tension', 360, 200], ['Cropped', 395, 395]];
  const pr = h('div', { class: 'seg', role: 'group', 'aria-label': 'Presets' });
  presets.forEach(([n, cx, cy]) => { const b = h('button', { type: 'button' }, n); b.onclick = () => { st.x = Math.round(cx - st.size / 2); st.y = Math.round(cy - st.size / 2); sx.set(st.x); sy.set(st.y); draw(); }; pr.append(b); });
  F.controls.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Try a placement'), pr);
  F.svg.addEventListener('keydown', e => {
    const d = e.shiftKey ? 20 : 5, k = e.key;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)) return;
    e.preventDefault();
    if (k === 'ArrowLeft') st.x -= d; if (k === 'ArrowRight') st.x += d; if (k === 'ArrowUp') st.y -= d; if (k === 'ArrowDown') st.y += d;
    st.x = clamp(st.x, -80, 380); st.y = clamp(st.y, -80, 380); sx.set(st.x); sy.set(st.y); draw();
  });
  function draw() {
    F.clear();
    S('rect', { x: st.x, y: st.y, width: st.size, height: st.size, fill: '#111' }, F.svg);
    if (st.guides) guidesCenter(F.svg, W, W);
    const cx = st.x + st.size / 2, cy = st.y + st.size / 2;
    const gapL = st.x, gapR = W - (st.x + st.size), gapT = st.y, gapB = W - (st.y + st.size);
    const minGap = Math.min(gapL, gapR, gapT, gapB);
    const notes = [];
    if (minGap < 0) notes.push('<b>Cropped by the frame.</b> The square seems to continue beyond the artboard; the edge becomes an active participant and tension is usually high.');
    else if (minGap <= 14) notes.push(`<b>Nearly touching an edge</b> (${Math.round(minGap)} px gap). A narrow gap between form and frame often reads as pressure or tension.`);
    if (Math.abs(cx - 200) < 8 && Math.abs(cy - 200) < 8) notes.push('<b>Geometrically centered.</b> Often reads as stable, formal, static. Some viewers perceive an exactly centered form as sitting slightly low.');
    else if (Math.abs(cx - 200) < 8 && cy < 200 && cy > 165) notes.push('<b>Slightly above center.</b> Close to the “optical center” designers often use; it may feel settled rather than sinking.');
    else {
      if (cy < 140) notes.push('<b>Elevated.</b> Tends to feel light, suspended or floating.');
      if (cy > 260) notes.push('<b>Low placement.</b> Tends to feel grounded, heavy or at rest.');
      if (Math.abs(cx - 200) > 60) notes.push(`<b>Shifted ${cx < 200 ? 'left' : 'right'}.</b> Leaves an open field on the ${cx < 200 ? 'right' : 'left'}; the space itself becomes directional.`);
    }
    if (st.size > 220) notes.push('<b>Large scale.</b> The square crowds the frame; negative space becomes thin margins.');
    if (st.size < 40) notes.push('<b>Small scale.</b> The surrounding space dominates; isolation may become the subject.');
    if (!notes.length) notes.push('An off-center placement with comfortable margins: a moderate, slightly dynamic relationship.');
    F.say(notes.join(' ') + ' <span class="muted">These are tendencies, not fixed meanings.</span>',
      `Black square ${st.size} pixels, centered at x ${Math.round(cx)}, y ${Math.round(cy)} on a 400 pixel artboard.`);
  }
  draw();
};

/* 2 — Visual weight: eight factors, one variable at a time */
DEMOS.weight = root => {
  const F = frame(root, 'Visual weight: change one factor at a time', { w: 400, hgt: 240 });
  const factors = {
    size: { label: 'Size', ctrl: ['Right circle radius', 10, 90, 40, v => v + ' px'] },
    value: { label: 'Value', ctrl: ['Right circle lightness', 0, 95, 55, v => v + '%'] },
    saturation: { label: 'Saturation', ctrl: ['Right circle saturation', 0, 100, 20, v => v + '%'] },
    complexity: { label: 'Complexity', ctrl: ['Star points (3 = triangle-like)', 3, 18, 5, v => v] },
    texture: { label: 'Texture', ctrl: ['Hatch density', 0, 24, 0, v => v + ' lines'] },
    isolation: { label: 'Isolation', ctrl: ['Distance of one dot from group', 0, 150, 0, v => v + ' px'] },
    orientation: { label: 'Orientation', ctrl: ['Right square rotation', 0, 45, 0, v => v + '°'] },
    semantic: { label: 'Semantics', ctrl: ['Face features', 0, 100, 0, v => v + '%'] }
  };
  let cur = 'size', val = 40;
  seg(F.controls, 'Factor', Object.entries(factors).map(([k, f]) => [k, f.label]), cur, k => { cur = k; build(); });
  const slot = h('div'); F.controls.append(slot);
  function build() {
    slot.innerHTML = ''; const c = factors[cur].ctrl; val = c[3];
    range(slot, { label: c[0], min: c[1], max: c[2], value: c[3], fmt: c[4], oninput: v => { val = v; draw(); } });
    draw();
  }
  function draw() {
    F.clear(); const svg = F.svg; let msg = '';
    const L = 110, R = 290, Y = 120;
    switch (cur) {
      case 'size':
        S('circle', { cx: L, cy: Y, r: 40, fill: '#222' }, svg); S('circle', { cx: R, cy: Y, r: val, fill: '#222' }, svg);
        msg = val > 40 ? 'The larger circle usually dominates: more area, more ink.' : val < 40 ? 'The left circle now carries more weight.' : 'Equal sizes: neither dominates on size alone.'; break;
      case 'value':
        S('circle', { cx: L, cy: Y, r: 50, fill: 'hsl(0,0%,55%)' }, svg); S('circle', { cx: R, cy: Y, r: 50, fill: `hsl(0,0%,${val}%)` }, svg);
        msg = val < 55 ? 'The darker circle gains weight on a white ground: more contrast with the background.' : val > 55 ? 'The lighter circle recedes toward the white ground.' : 'Identical values.';
        msg += ' On a dark background the relationship reverses.'; break;
      case 'saturation':
        S('circle', { cx: L, cy: Y, r: 50, fill: 'hsl(12,15%,50%)' }, svg); S('circle', { cx: R, cy: Y, r: 50, fill: `hsl(12,${val}%,50%)` }, svg);
        msg = val > 50 ? 'Vivid color among muted color tends to stand out, even at equal lightness.' : 'Muted versus muted: little difference in pull.'; break;
      case 'complexity':
        S('circle', { cx: L, cy: Y, r: 50, fill: '#222' }, svg); S('path', { d: star(R, Y, val, 62, 62 * (val > 8 ? .72 : .5)), fill: '#222' }, svg);
        msg = 'Unusual or irregular contours ask the eye to do more work, so they can attract attention. Very many points start to read as a texture or a circle again.'; break;
      case 'texture': {
        S('rect', { x: L - 50, y: Y - 50, width: 100, height: 100, fill: '#888' }, svg);
        S('rect', { x: R - 50, y: Y - 50, width: 100, height: 100, fill: '#888' }, svg);
        const g = S('g', { stroke: '#111', 'stroke-width': 2 }, svg);
        for (let i = 1; i <= val; i++) { const y = Y - 50 + i * 100 / (val + 1); S('line', { x1: R - 50, y1: y, x2: R + 50, y2: y }, g); }
        msg = val ? 'Detail adds visual information; the textured square holds the eye longer.' : 'Two identical plain squares.'; break; }
      case 'isolation': {
        const g = S('g', { fill: '#222' }, svg);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
          let x = 60 + c * 28, y = 75 + r * 28;
          if (r === 3 && c === 3) { x += val * 1.4; y += val * 0.1; }
          S('circle', { cx: x, cy: y, r: 8 }, g);
        }
        msg = val > 30 ? 'The separated dot becomes a focal point even though it is identical to the others.' : 'Close to its group, the dot is just one member of a field.'; break; }
      case 'orientation':
        S('rect', { x: L - 45, y: Y - 45, width: 90, height: 90, fill: '#222' }, svg);
        S('rect', { x: R - 45, y: Y - 45, width: 90, height: 90, fill: '#222', transform: `rotate(${val} ${R} ${Y})` }, svg);
        msg = val ? 'A diagonal breaks the horizontal/vertical order of the frame and reads as active.' : 'Both squares align with the frame: calm, orderly.'; break;
      case 'semantic': {
        S('circle', { cx: L, cy: Y, r: 50, fill: '#bbb' }, svg); S('circle', { cx: R, cy: Y, r: 50, fill: '#bbb' }, svg);
        const g = S('g', { opacity: val / 100, fill: '#111' }, svg);
        S('circle', { cx: R - 17, cy: Y - 10, r: 6 }, g); S('circle', { cx: R + 17, cy: Y - 10, r: 6 }, g);
        S('path', { d: `M${R - 20} ${Y + 15} Q${R} ${Y + 32} ${R + 20} ${Y + 15}`, fill: 'none', stroke: '#111', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
        msg = val > 30 ? 'Faces (and words, familiar symbols) attract attention through meaning, not just form.' : 'Two plain circles.'; break; }
    }
    S('text', { x: 200, y: 228, 'text-anchor': 'middle', 'font-size': 11, fill: '#666', 'font-family': 'sans-serif' }, svg).textContent = 'Only one variable changes; everything else is held constant.';
    F.say(msg, `Visual weight demonstration: ${factors[cur].label}. ${msg}`);
  }
  build();
};

/* 3 — Typographic hierarchy: DESIGN / STUDIO */
DEMOS.typehier = root => {
  const F = frame(root, 'Typographic hierarchy: DESIGN / STUDIO', { w: 400, hgt: 260 });
  const st = { ratio: 100, weight: 800, track: 0, caps: true };
  const before = { ratio: 100, weight: 800, track: 0 }, after = { ratio: 38, weight: 400, track: 45 };
  const r1 = range(F.controls, { label: 'STUDIO size (% of DESIGN)', min: 25, max: 100, value: st.ratio, fmt: v => v + '%', oninput: v => { st.ratio = v; draw(); } });
  const r2 = range(F.controls, { label: 'STUDIO weight', min: 200, max: 900, step: 100, value: st.weight, oninput: v => { st.weight = v; draw(); } });
  const r3 = range(F.controls, { label: 'STUDIO tracking (thousandths of an em)', min: 0, max: 600, step: 10, value: st.track, oninput: v => { st.track = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  const set = o => { Object.assign(st, o); r1.set(st.ratio); r2.set(st.weight); r3.set(st.track); draw(); };
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => set(before) }, 'Before: equal'), h('button', { class: 'btn small', type: 'button', onclick: () => set(after) }, 'After: hierarchy'));
  toggle(row, 'All caps', true, v => { st.caps = v; draw(); });
  function draw() {
    F.clear();
    const fam = '"Segoe UI Variable Display","Segoe UI",Arial,sans-serif';
    const big = 74;
    const t1 = S('text', { x: 200, y: 120, 'text-anchor': 'middle', 'font-size': big, 'font-weight': 800, 'font-family': fam, fill: '#111' }, F.svg);
    t1.textContent = st.caps ? 'DESIGN' : 'Design';
    const t2 = S('text', { x: 200, y: 120 + big * st.ratio / 100 + 8, 'text-anchor': 'middle', 'font-size': big * st.ratio / 100, 'font-weight': st.weight, 'letter-spacing': (st.track / 1000) + 'em', 'font-family': fam, fill: '#111' }, F.svg);
    t2.textContent = st.caps ? 'STUDIO' : 'Studio';
    const eq = st.ratio > 85 && st.weight >= 700;
    let m = eq ? '<b>Competing dominance.</b> Both words are equally large and heavy, so neither leads; the reader gets no order of importance.'
      : st.ratio < 60 ? '<b>Clear primary/secondary order.</b> DESIGN leads; STUDIO supports. ' : '<b>Weak distinction.</b> The difference is noticeable but not decisive — this can look like an accident rather than a choice. ';
    if (!eq && st.track > 150) m += 'Wide tracking makes the small word feel airy and deliberate, and widens it to relate to the headline’s measure. ';
    if (!eq && st.weight < 500 && st.ratio < 60) m += 'Lighter weight further lowers its density.';
    F.say(m + ' <span class="muted">Both versions are legible — legibility does not guarantee hierarchy.</span>');
  }
  draw();
};

/* 4 — Contrast checker (WCAG luminance ratio) */
function lum(hex) {
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
}
function ratio(a, b) { const A = lum(a), B = lum(b); return (Math.max(A, B) + .05) / (Math.min(A, B) + .05); }
DEMOS.contrast = root => {
  const F = frame(root, 'Luminance contrast: measurable, but not the whole story', { w: 400, hgt: 220 });
  const st = { fg: '#000000', bg: '#E02020' };
  const fg = h('input', { type: 'color', value: st.fg, id: 'cfg' }), bg = h('input', { type: 'color', value: st.bg, id: 'cbg' });
  F.controls.append(h('div', { class: 'row' }, h('label', { for: 'cfg' }, 'Text '), fg, h('label', { for: 'cbg' }, ' Background '), bg));
  const pr = h('div', { class: 'seg', role: 'group', 'aria-label': 'Presets' });
  [['Black on bright red', '#000000', '#E02020'], ['Black on dark red', '#000000', '#8A1010'], ['White on bright red', '#FFFFFF', '#E02020'], ['Gray on white', '#999999', '#FFFFFF'], ['Ink on paper', '#18191B', '#F5F1EA']]
    .forEach(([n, a, b]) => pr.append(h('button', { type: 'button', onclick: () => { st.fg = fg.value = a; st.bg = bg.value = b; draw(); } }, n)));
  F.controls.append(h('div', { class: 'muted', style: 'font-size:.8rem;margin-top:8px' }, 'Presets'), pr);
  fg.oninput = () => { st.fg = fg.value; draw(); }; bg.oninput = () => { st.bg = bg.value; draw(); };
  function draw() {
    F.clear();
    S('rect', { width: 400, height: 220, fill: st.bg }, F.svg);
    S('text', { x: 24, y: 70, 'font-size': 40, 'font-weight': 700, fill: st.fg, 'font-family': 'Segoe UI,Arial,sans-serif' }, F.svg).textContent = 'Large headline';
    S('text', { x: 24, y: 110, 'font-size': 16, fill: st.fg, 'font-family': 'Segoe UI,Arial,sans-serif' }, F.svg).textContent = 'Body text at 16 px reads differently than display type.';
    S('text', { x: 24, y: 140, 'font-size': 11, fill: st.fg, 'font-family': 'Segoe UI,Arial,sans-serif' }, F.svg).textContent = 'Small caption text at 11 px is the hardest case.';
    const r = ratio(st.fg, st.bg);
    const chk = (t, need) => `${r >= need ? '✓ passes' : '✗ fails'} ${t} (${need}:1)`;
    F.say(`<b>Contrast ratio ${r.toFixed(2)}:1.</b><br>${chk('WCAG AA normal text', 4.5)}<br>${chk('AA large text ≥ 24 px, or ≥ 18.66 px bold', 3)}<br>${chk('AAA normal text', 7)}<br><span class="muted">A passing ratio says text can be distinguished; it says nothing about hierarchy, composition, or whether the color suits the message. “Black on red” depends entirely on which red.</span>`,
      `Contrast ratio ${r.toFixed(2)} to 1 between text ${st.fg} and background ${st.bg}.`);
  }
  draw();
};

/* 5 — Seesaw: a mechanical analogy for balance */
DEMOS.seesaw = root => {
  const F = frame(root, 'Seesaw model (mechanical analogy, not a perception formula)', { w: 480, hgt: 280, wide: true });
  const st = { rL: 50, dL: 40, rR: 30, dR: 111, light: false };
  const ctl = [['Left radius', 'rL', 10, 70], ['Left distance from center', 'dL', 0, 220], ['Right radius', 'rR', 10, 70], ['Right distance from center', 'dR', 0, 220]];
  ctl.forEach(([l, k, a, b]) => range(F.controls, { label: l, min: a, max: b, value: st[k], fmt: v => v + ' px', oninput: v => { st[k] = v; draw(); } }));
  toggle(F.controls, 'Make right circle light gray', false, v => { st.light = v; draw(); });
  function draw() {
    F.clear();
    const mL = st.rL * st.rL * st.dL, mR = st.rR * st.rR * st.dR, diff = (mR - mL) / Math.max(mL, mR, 1);
    const ang = clamp(diff * 12, -12, 12);
    S('path', { d: 'M240 250 L222 282 L258 282 Z', fill: '#999' }, F.svg);
    const g = S('g', { transform: `rotate(${ang} 240 250)` }, F.svg);
    S('rect', { x: 10, y: 246, width: 460, height: 8, fill: '#555' }, g);
    S('circle', { cx: 240 - st.dL, cy: 246 - st.rL, r: st.rL, fill: '#111' }, g);
    S('circle', { cx: 240 + st.dR, cy: 246 - st.rR, r: st.rR, fill: st.light ? '#cfcfcf' : '#111' }, g);
    const bal = Math.abs(diff) < 0.06;
    F.say(`Left moment r²×d = ${mL.toLocaleString()} · Right moment = ${mR.toLocaleString()}<br><b>${bal ? 'Mechanically balanced.' : (mL > mR ? 'Tips left.' : 'Tips right.')}</b> ` +
      (st.light ? ' Notice the model ignores value: a light gray circle has the same “moment” as a black one, but it looks lighter. Perception weighs value, color, isolation and meaning too.' :
        ' A small form far from the center can counter a large one near it. Use this to build intuition, then trust your eye — perceptual balance is not arithmetic.'),
      `Seesaw. Left circle radius ${st.rL} at ${st.dL}; right circle radius ${st.rR} at ${st.dR}. ${bal ? 'Balanced' : 'Unbalanced'}.`);
  }
  draw();
};

/* 6 — Balance types */
DEMOS.balance = root => {
  const F = frame(root, 'Types of balance');
  let type = 'symV', n = 12, axes = true;
  const types = [['symV', 'Vertical axis'], ['symH', 'Horizontal axis'], ['sym2', 'Two-axis'], ['asym1', 'Asym: large vs many'], ['asym2', 'Asym: light vs dark'], ['asym3', 'Asym: image vs text'], ['radS', 'Radial spokes'], ['radR', 'Radial rings'], ['radP', 'Radial petals'], ['all', 'All-over']];
  seg(F.controls, 'Arrangement', types, type, v => { type = v; draw(); });
  range(F.controls, { label: 'Count (radial / all-over)', min: 3, max: 24, value: n, oninput: v => { n = v; draw(); } });
  toggle(F.controls, 'Show axes', true, v => { axes = v; draw(); });
  const notes = {
    symV: 'Mirrored across a vertical axis — the most common symmetry. Often formal, stable, ceremonial.',
    symH: 'Mirrored across a horizontal axis. Reads like a reflection on water; the top/bottom difference makes it less “human” than left/right symmetry.',
    sym2: 'Mirrored on both axes: highly ordered, emblematic, static.',
    asym1: 'One large mass counterbalanced by a group of small forms. Their combined weight and distance from center do the work.',
    asym2: 'A large light form against a small dark one: value compensates for size.',
    asym3: 'A dense block of “text” (gray lines) balances a solid image block. Texture and density carry weight.',
    radS: 'Elements radiate from a center. Strong focal point; implies energy outward.',
    radR: 'Concentric rings: centered, targeting, sometimes hypnotic.',
    radP: 'Rotated repeating forms around a pivot — the Rotate/Repeat lab produces this.',
    all: 'Weight spread evenly across the surface (crystallographic). No single focal point; common in patterns and textiles.'
  };
  function draw() {
    F.clear(); const s = F.svg, k = '#111';
    const R = (x, y, w, hh, f = k, t) => S('rect', { x, y, width: w, height: hh, fill: f, ...(t ? { transform: t } : {}) }, s);
    switch (type) {
      case 'symV': R(70, 90, 90, 220); R(240, 90, 90, 220); S('circle', { cx: 200, cy: 60, r: 26, fill: k }, s); R(185, 330, 30, 40); break;
      case 'symH': R(60, 60, 280, 70); R(60, 270, 280, 70); R(160, 160, 80, 80); break;
      case 'sym2': R(170, 40, 60, 320); R(40, 170, 320, 60); [[80, 80], [320, 80], [80, 320], [320, 320]].forEach(([x, y]) => S('circle', { cx: x, cy: y, r: 22, fill: k }, s)); break;
      case 'asym1': R(30, 30, 210, 210); [0, 1, 2, 3].forEach(i => R(300, 120 + i * 60, 40, 40)); break;
      case 'asym2': R(30, 60, 230, 280, '#d6d6d6'); R(300, 120, 60, 60); break;
      case 'asym3': R(30, 40, 200, 320, '#222'); for (let i = 0; i < 16; i++) R(255, 60 + i * 18, i % 5 === 4 ? 70 : 115, 6, '#777'); break;
      case 'radS': for (let i = 0; i < n; i++) R(194, 60, 12, 120, k, `rotate(${i * 360 / n} 200 200)`); break;
      case 'radR': for (let i = Math.min(n, 9); i > 0; i--) S('circle', { cx: 200, cy: 200, r: i * 20, fill: i % 2 ? k : '#fff' }, s); break;
      case 'radP': for (let i = 0; i < n; i++) S('ellipse', { cx: 200, cy: 120, rx: 22, ry: 70, fill: k, opacity: .85, transform: `rotate(${i * 360 / n} 200 200)` }, s); break;
      case 'all': { const c = Math.round(Math.sqrt(n * 4)), step = 400 / c; for (let i = 0; i < c; i++) for (let j = 0; j < c; j++) R(i * step + step * .25 + (j % 2) * step * .25, j * step + step * .25, step * .3, step * .3); break; }
    }
    if (axes) {
      const g = S('g', { stroke: '#2F7DE1', 'stroke-dasharray': '5 4' }, s);
      if (['symV', 'sym2', 'radS', 'radR', 'radP'].includes(type)) S('line', { x1: 200, y1: 0, x2: 200, y2: 400 }, g);
      if (['symH', 'sym2', 'radS', 'radR', 'radP'].includes(type)) S('line', { x1: 0, y1: 200, x2: 400, y2: 200 }, g);
      if (type.startsWith('asym')) { S('line', { x1: 200, y1: 0, x2: 200, y2: 400 }, g); }
    }
    F.say(notes[type] + (type.startsWith('asym') && axes ? ' <span class="muted">The dashed center line shows that neither side mirrors the other.</span>' : ''));
  }
  draw();
};

/* 7 — Geometric vs optical alignment */
DEMOS.optical = root => {
  const F = frame(root, 'Geometric vs optical centering', { hint: 'Drag the slider until the triangle looks centered to you, then compare with the guides.' });
  let off = 0, guides = true;
  const r = range(F.controls, { label: 'Shift triangle right', min: -10, max: 40, value: 0, fmt: v => v + ' px', oninput: v => { off = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  [['Bounding-box center', 0], ['Typical optical', 14], ['Centroid', 25]].forEach(([t, v]) => row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { off = v; r.set(v); draw(); } }, t)));
  toggle(row, 'Guides', true, v => { guides = v; draw(); });
  function draw() {
    F.clear();
    S('circle', { cx: 200, cy: 200, r: 150, fill: '#111' }, F.svg);
    const x0 = 125 + off;
    S('path', { d: `M${x0} 115 L${x0} 285 L${x0 + 150} 200 Z`, fill: '#fff' }, F.svg);
    if (guides) {
      const g = S('g', { fill: 'none', stroke: '#2F7DE1', 'stroke-width': 1.5 }, F.svg);
      S('rect', { x: x0, y: 115, width: 150, height: 170, 'stroke-dasharray': '4 3' }, g);
      S('line', { x1: 200, y1: 40, x2: 200, y2: 360 }, g);
      S('circle', { cx: x0 + 75, cy: 200, r: 4, fill: '#2F7DE1' }, g);
      S('circle', { cx: x0 + 50, cy: 200, r: 4, fill: '#E1702F', stroke: '#E1702F' }, g);
    }
    const m = off === 0 ? '<b>Centered by bounding box</b> (Align panel result). Most viewers see the triangle sitting too far left: its mass is concentrated on the flat left side.'
      : off >= 22 ? '<b>Centroid centered.</b> The triangle’s mass center (orange dot) now sits on the circle’s center (blue line). Many viewers find this slightly too far right — the point creates directional push.'
        : off > 6 ? '<b>Optically compensated.</b> Shifted right of the bounding box but short of the centroid — the zone where play-button icons usually land.'
          : 'Small shift — still reads left-heavy for most viewers.';
    F.say(`${m} <span class="muted">Blue dot = bounding-box center; orange = centroid. Optical corrections are perceptual and depend on context.</span>`);
  }
  draw();
};

/* 8 — Figure-ground (original vase/profile diagram) */
DEMOS.figureground = root => {
  const F = frame(root, 'Figure-ground: one contour, two readings');
  let fig = 'vase';
  seg(F.controls, 'Which is black?', [['vase', 'Center (vase)'], ['faces', 'Sides (profiles)']], fig, v => { fig = v; draw(); });
  // half-width of the central shape from top to bottom (profile contour facing inward)
  const prof = [[40, 92], [80, 86], [118, 78], [140, 92], [162, 80], [188, 44], [205, 70], [222, 60], [236, 74], [252, 64], [270, 82], [290, 68], [315, 104], [350, 118], [385, 124]];
  function draw() {
    F.clear();
    const right = prof.map(([y, w]) => [200 + w * .95 + 12, y]);
    const left = prof.map(([y, w]) => [200 - w * .95 - 12, y]).reverse();
    const d = smooth(right) + ` L${right.at(-1)[0]} 400 L${left[0][0]} 400 L${left[0][0]} ${left[0][1]} ` + smooth(left).replace(/^M[^C]+/, '') + ` L${left.at(-1)[0]} 0 L${right[0][0]} 0 Z`;
    const on = fig === 'vase';
    S('rect', { width: 400, height: 400, fill: on ? '#fff' : '#111' }, F.svg);
    S('path', { d, fill: on ? '#111' : '#fff' }, F.svg);
    F.say(on ? 'Most viewers first see a <b>black vessel</b> in the center. The white sides are “ground”.' : 'Inverted, many viewers now see <b>two black profiles</b> facing each other. The contour is identical; only figure/ground assignment changed.',
      'An original reversible diagram: a central vase whose edges are two facing profiles.');
  }
  draw();
};

/* 9 — Density vs space */
DEMOS.density = root => {
  const F = frame(root, 'Density and space: same content system, different strategy', { w: 300, hgt: 400 });
  let sp = 20;
  range(F.controls, { label: 'Spaciousness', min: 0, max: 100, value: sp, fmt: v => v < 34 ? 'dense' : v < 67 ? 'balanced' : 'spacious', oninput: v => { sp = v; draw(); } });
  function draw() {
    F.clear(); const s = F.svg, m = 10 + sp * .5, items = Math.round(9 - sp / 15);
    const head = 26 + sp * .14;
    S('text', { x: m, y: m + head, 'font-size': head, 'font-weight': sp < 50 ? 900 : 300, 'font-family': 'Segoe UI,Arial,sans-serif', fill: '#111' }, s).textContent = sp < 50 ? 'GLOW SALE!' : 'Glow';
    S('rect', { x: m, y: m + head + 14, width: 300 - 2 * m, height: 130 - sp * .4, fill: '#bbb' }, s);
    const startY = m + head + 30 + 130 - sp * .4, cols = sp < 50 ? 3 : 1, cw = (300 - 2 * m - (cols - 1) * 8) / cols;
    for (let i = 0; i < items; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      const y = startY + r * (sp < 50 ? 44 : 58);
      if (y > 380) break;
      S('rect', { x: m + c * (cw + 8), y, width: cw, height: sp < 50 ? 34 : 6, fill: sp < 50 ? (i % 2 ? '#222' : '#666') : '#444' }, s);
    }
    if (sp < 40) S('circle', { cx: 300 - m - 30, cy: m + 30, r: 28, fill: '#111' }, s);
    F.say(sp < 34 ? 'Dense: many offers, burst shapes, little rest. Signals abundance, value and urgency — appropriate for some promotions.' :
      sp < 67 ? 'Balanced: grouped content with breathing room; a clear reading order.' :
        'Spacious: few elements, generous margins, light type. Often read as calm or premium. <span class="muted">Neither density nor minimalism is universally better — choose for audience and purpose.</span>');
  }
  draw();
};

/* 10 — Tension: gap between two squares (displayed gap = actual geometry) */
DEMOS.tension = root => {
  const F = frame(root, 'Tension: the gap between two forms', { w: 400, hgt: 240 });
  let gap = 60;
  range(F.controls, { label: 'Gap (negative = overlap)', min: -60, max: 180, value: gap, fmt: v => v + ' px', oninput: v => { gap = v; draw(); } });
  function draw() {
    F.clear();
    const size = 100, lx = 200 - size - gap / 2, rx = lx + size + gap;
    S('rect', { x: lx, y: 70, width: size, height: size, fill: '#111' }, F.svg);
    S('rect', { x: rx, y: 70, width: size, height: size, fill: '#111', opacity: gap < 0 ? .75 : 1 }, F.svg);
    const actual = rx - (lx + size);
    if (actual > 0) {
      const g = S('g', { stroke: '#2F7DE1', 'stroke-width': 1.5 }, F.svg);
      S('line', { x1: lx + size, y1: 195, x2: rx, y2: 195 }, g); S('line', { x1: lx + size, y1: 188, x2: lx + size, y2: 202 }, g); S('line', { x1: rx, y1: 188, x2: rx, y2: 202 }, g);
    }
    S('text', { x: 200, y: 222, 'text-anchor': 'middle', 'font-size': 13, fill: '#2F7DE1', 'font-family': 'Consolas,monospace' }, F.svg).textContent = actual >= 0 ? `measured gap: ${actual} px` : `overlap: ${-actual} px`;
    const m = actual < 0 ? '<b>Overlap.</b> The forms merge into one compound shape; the intersection becomes a new region.' :
      actual === 0 ? '<b>Touching (tangent).</b> Edges fuse; viewers often find exact tangency uneasy or ambiguous.' :
        actual <= 12 ? '<b>Near-touch.</b> High tension: the forms seem about to collide or are pulling apart.' :
          actual <= 70 ? '<b>Related pair.</b> Close enough to be read as a group (proximity), far enough to breathe.' : '<b>Separate.</b> The forms read as two independent units; the space between becomes a field.';
    F.say(m, `Two squares with a gap of ${actual} pixels.`);
  }
  draw();
};

/* 11 — Directional movement */
DEMOS.direction = root => {
  const F = frame(root, 'Direction and movement');
  let t = 'horizontal';
  const info = {
    horizontal: 'Horizontal: often read as rest, calm, the horizon.', vertical: 'Vertical: structure, growth, stature, formality.',
    diagonal: 'Diagonal: action, instability, speed.', curved: 'Curved: flow, softness, organic motion.',
    angular: 'Angular/zigzag: intensity, agitation, energy.', circular: 'Circular: cycles, continuity, enclosure.'
  };
  seg(F.controls, 'Arrangement', Object.keys(info).map(k => [k, k[0].toUpperCase() + k.slice(1)]), t, v => { t = v; draw(); });
  function draw() {
    F.clear(); const g = S('g', { fill: '#111' }, F.svg);
    for (let i = 0; i < 9; i++) {
      const u = i / 8; let x, y;
      switch (t) {
        case 'horizontal': x = 40 + u * 320; y = 200; break;
        case 'vertical': x = 200; y = 40 + u * 320; break;
        case 'diagonal': x = 50 + u * 300; y = 350 - u * 300; break;
        case 'curved': x = 40 + u * 320; y = 200 + Math.sin(u * Math.PI * 2) * 90; break;
        case 'angular': x = 40 + u * 320; y = i % 2 ? 110 : 290; break;
        case 'circular': x = 200 + Math.cos(u * Math.PI * 16 / 9) * 140; y = 200 + Math.sin(u * Math.PI * 16 / 9) * 140; break;
      }
      S('circle', { cx: x, cy: y, r: 10 + i * 1.6 }, g);
    }
    F.say(info[t] + ' <span class="muted">Associations vary with culture, reading direction and context.</span>');
  }
  draw();
};

/* ===== Lesson 1.2 demos ===== */

/* Hierarchy & reading order (heuristic) */
DEMOS.hierarchy = root => {
  const F = frame(root, 'Hierarchy: who speaks first?', { w: 300, hgt: 400, hint: 'The numbers are a rough heuristic (size × contrast × isolation), not a prediction of any individual viewer.' });
  const st = { head: 44, date: 18, dateVal: 10, body: 60, blur: false, nums: true };
  range(F.controls, { label: 'Headline size', min: 14, max: 64, value: st.head, fmt: v => v + ' px', oninput: v => { st.head = v; draw(); } });
  range(F.controls, { label: 'Date size', min: 12, max: 64, value: st.date, fmt: v => v + ' px', oninput: v => { st.date = v; draw(); } });
  range(F.controls, { label: 'Body text darkness', min: 20, max: 100, value: st.body, fmt: v => v + '%', oninput: v => { st.body = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Squint test (blur)', false, v => { st.blur = v; draw(); });
  toggle(row, 'Show order', true, v => { st.nums = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg;
    const defs = S('defs', null, s), fl = S('filter', { id: 'blurF' }, defs); S('feGaussianBlur', { stdDeviation: 4 }, fl);
    const g = S('g', st.blur ? { filter: 'url(#blurF)' } : null, s);
    const fam = 'Segoe UI,Arial,sans-serif';
    const T = (x, y, size, w, txt, fill = '#111') => { const t = S('text', { x, y, 'font-size': size, 'font-weight': w, 'font-family': fam, fill }, g); t.textContent = txt; return t; };
    T(24, 30 + st.head, st.head, 800, 'Repair');
    T(24, 30 + st.head * 1.9, st.head, 800, 'Café');
    S('rect', { x: 24, y: 40 + st.head * 2, width: 252, height: 110, fill: '#c8c8c8' }, g);
    const by = 70 + st.head * 2 + 110;
    for (let i = 0; i < 5; i++) S('rect', { x: 24, y: by + i * 12, width: i === 4 ? 140 : 252, height: 5, fill: `hsl(0,0%,${100 - st.body}%)` }, g);
    T(24, 384, st.date, 700, 'SAT 14 JUNE');
    const items = [
      { n: 'headline', x: 8, y: 30, score: st.head * st.head * 2 * 1 },
      { n: 'image', x: 8, y: 40 + st.head * 2 + 10, score: 252 * 110 * .25 * .3 },
      { n: 'body', x: 8, y: by + 6, score: 252 * 60 * (st.body / 100) * .12 },
      { n: 'date', x: 8, y: 384 - st.date * .7, score: st.date * st.date * 4.4 * 1.2 }
    ].sort((a, b) => b.score - a.score);
    if (st.nums) items.forEach((it, i) => { S('circle', { cx: it.x + 2, cy: it.y, r: 9, fill: '#2F7DE1' }, s); const t = S('text', { x: it.x + 2, y: it.y + 4, 'text-anchor': 'middle', 'font-size': 11, fill: '#fff', 'font-family': fam, 'font-weight': 700 }, s); t.textContent = i + 1; });
    const first = items[0].n;
    let m = `Estimated first read: <b>${first}</b>. `;
    if (Math.abs(items[0].score - items[1].score) / items[0].score < .2) m += '<b>Competing dominance</b> — the top two elements are close in pull. ';
    if (first === 'date') m += 'If the date is the most actionable fact, this may be exactly right — hierarchy should follow purpose, not habit. ';
    if (st.blur) m += 'Blurred, only the masses remain: what survives the squint is your real hierarchy.';
    F.say(m);
  }
  draw();
};

/* Alignment */
DEMOS.alignment = root => {
  const F = frame(root, 'Alignment: shared edges create relationships', { w: 300, hgt: 400 });
  let mode = 'mixed', show = true;
  seg(F.controls, 'Alignment', [['mixed', 'Mixed (before)'], ['left', 'Shared left edge'], ['center', 'Centered'], ['hang', 'Left + hanging numbers']], mode, v => { mode = v; draw(); });
  toggle(F.controls, 'Show alignment edges', true, v => { show = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg;
    const blocks = [{ w: 200, hh: 34, k: '#111' }, { w: 150, hh: 10, k: '#666' }, { w: 230, hh: 120, k: '#ccc' }, { w: 180, hh: 6, k: '#555' }, { w: 210, hh: 6, k: '#555' }, { w: 120, hh: 6, k: '#555' }, { w: 90, hh: 22, k: '#111' }];
    const ys = [30, 80, 108, 248, 262, 276, 330], mixedX = [40, 70, 22, 55, 30, 75, 160];
    const xs = [];
    blocks.forEach((b, i) => {
      let x = mode === 'mixed' ? mixedX[i] : mode === 'center' ? 150 - b.w / 2 : 40;
      if (mode === 'hang' && (i >= 3 && i <= 5)) { S('text', { x: 24, y: ys[i] + 6, 'font-size': 10, fill: '#111', 'font-family': 'Segoe UI,Arial' }, s).textContent = i - 2 + '.'; }
      S('rect', { x, y: ys[i], width: b.w, height: b.hh, fill: b.k }, s); xs.push(x);
    });
    if (show) {
      const g = S('g', { stroke: '#E1302F', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, s);
      [...new Set(mode === 'center' ? [150] : xs)].forEach(x => S('line', { x1: x, y1: 10, x2: x, y2: 390 }, g));
    }
    const edges = mode === 'center' ? 1 : new Set(xs).size;
    F.say({
      mixed: `<b>${edges} different left edges.</b> Each element relates to nothing; the eye zigzags and the page feels accidental.`,
      left: '<b>One shared left edge.</b> A strong invisible line organizes everything; ragged right edges stay lively.',
      center: '<b>Centered axis.</b> Formal and symmetrical; works for short invitations but makes long text harder to scan because every line starts in a new place.',
      hang: '<b>Hanging numbers.</b> The text edge stays clean while list numerals sit outside it — an optical refinement.'
    }[mode]);
  }
  draw();
};

/* Proximity & spacing system */
DEMOS.spacing = root => {
  const F = frame(root, 'Proximity and a spacing system', { w: 300, hgt: 400 });
  const st = { unit: 8, inner: 1, outer: 3 };
  seg(F.controls, 'Base unit', [[4, '4 px'], [8, '8 px'], [12, '12 px']], 8, v => { st.unit = v; draw(); });
  range(F.controls, { label: 'Space inside a group (label → field)', min: 0, max: 6, value: 1, fmt: v => `${v} units`, oninput: v => { st.inner = v; draw(); } });
  range(F.controls, { label: 'Space between groups', min: 0, max: 8, value: 3, fmt: v => `${v} units`, oninput: v => { st.outer = v; draw(); } });
  function draw() {
    F.clear(); const s = F.svg, u = st.unit;
    let y = 24;
    for (let i = 0; i < 4; i++) {
      S('rect', { x: 30, y, width: 70 + (i % 2) * 30, height: 8, fill: '#444' }, s); y += 8 + st.inner * u;
      S('rect', { x: 30, y, width: 240, height: 30, fill: '#fff', stroke: '#777' }, s); y += 30 + st.outer * u;
    }
    const iPx = st.inner * u, oPx = st.outer * u;
    F.say(iPx >= oPx ? `<b>Ambiguous grouping.</b> Inner space (${iPx} px) ≥ outer space (${oPx} px): labels float between fields and could belong to either.` :
      `<b>Clear groups.</b> Inner ${iPx} px < outer ${oPx} px. Rule of thumb: space inside a group should be clearly smaller than space between groups. Using multiples of a ${u} px base unit keeps decisions consistent.`);
  }
  draw();
};

/* Grid overlay */
DEMOS.grid = root => {
  const F = frame(root, 'Column grid: margins, columns, gutters', { w: 400, hgt: 300 });
  const st = { cols: 6, gut: 12, mar: 24, show: true };
  range(F.controls, { label: 'Columns', min: 1, max: 12, value: 6, oninput: v => { st.cols = v; draw(); } });
  range(F.controls, { label: 'Gutter', min: 0, max: 32, value: 12, fmt: v => v + ' px', oninput: v => { st.gut = v; draw(); } });
  range(F.controls, { label: 'Margin', min: 8, max: 60, value: 24, fmt: v => v + ' px', oninput: v => { st.mar = v; draw(); } });
  toggle(F.controls, 'Show grid', true, v => { st.show = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, W = 400, H = 300, cw = (W - 2 * st.mar - (st.cols - 1) * st.gut) / st.cols;
    const colX = i => st.mar + i * (cw + st.gut), span = (a, n) => n * cw + (n - 1) * st.gut;
    if (st.show) for (let i = 0; i < st.cols; i++) S('rect', { x: colX(i), y: 0, width: cw, height: H, fill: 'rgba(225,48,47,.10)' }, s);
    const c = st.cols, big = Math.max(1, Math.round(c * 2 / 3)), small = Math.max(1, c - big);
    S('rect', { x: colX(0), y: st.mar, width: span(0, c), height: 40, fill: '#111' }, s);
    S('rect', { x: colX(0), y: st.mar + 56, width: span(0, big), height: 150, fill: '#bbb' }, s);
    if (c > 1) for (let i = 0; i < 8; i++) S('rect', { x: colX(big), y: st.mar + 56 + i * 14, width: span(0, small), height: 5, fill: '#555' }, s);
    for (let i = 0; i < 3; i++) S('rect', { x: colX(0), y: st.mar + 222 + i * 12, width: span(0, c), height: 5, fill: '#555' }, s);
    F.say(`${st.cols} columns of ${cw.toFixed(1)} px. Image spans ${big} column${big > 1 ? 's' : ''}; text spans ${c > 1 ? small : 0}. ` +
      (st.cols === 1 ? 'A single-column (manuscript) grid: simple and linear.' : st.cols % 6 === 0 ? 'Six and twelve columns divide into halves, thirds and sixths — very flexible.' : st.cols < 4 ? 'Few columns: strong but limited options.' : 'Odd or prime column counts give less symmetrical, sometimes livelier divisions.'));
  }
  draw();
};

/* ===== Module 5: neutral mixing (approximation of Illustrator Blend in RGB) ===== */
function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rgb2hex(c) { return '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('').toUpperCase(); }
function mix(a, b, t = .5) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); }
function tint(a, pct) { return mix('#FFFFFF', a, pct / 100); }
function complement(a) { const [r, g, b] = hex2rgb(a), mx = Math.max(r, g, b), mn = Math.min(r, g, b); return rgb2hex([mx + mn - r, mx + mn - g, mx + mn - b]); }
DEMOS.neutrals = root => {
  const F = frame(root, 'Perfect gray, perfect brown, color matrix', { w: 420, hgt: 360, wide: true, hint: 'Approximation: averages RGB values like a one-step blend. Illustrator blends in your document color mode (RGB or CMYK), so its result will differ slightly — always build the final swatch in Illustrator.' });
  const st = { a: '#2F5DA8', b: '#E8822A', c: '#6A3D8F', d: '#3E8E6B' };
  const row = h('div', { class: 'row' }); F.controls.append(row);
  [['a', 'Brand color'], ['b', 'Complement / color 2'], ['c', 'Color 3'], ['d', 'Color 4']].forEach(([k, l]) => {
    const i = h('input', { type: 'color', value: st[k], id: 'nc' + k, 'aria-label': l });
    i.oninput = () => { st[k] = i.value.toUpperCase(); draw(); };
    row.append(h('label', { for: 'nc' + k, style: 'font-size:.8rem' }, l), i);
  });
  const sug = h('button', { class: 'btn small', type: 'button' }, 'Set color 2 to RGB complement of brand color');
  sug.onclick = () => { st.b = complement(st.a); document.getElementById('ncb').value = st.b; draw(); };
  F.controls.append(sug);
  function draw() {
    F.clear(); const s = F.svg;
    const sw = (x, y, c, lbl, w = 52) => { S('rect', { x, y, width: w, height: 40, fill: c, stroke: '#0002' }, s); const t = S('text', { x, y: y + 54, 'font-size': 9, fill: '#333', 'font-family': 'Consolas,monospace' }, s); t.textContent = lbl; };
    const lab = (x, y, t) => { const e = S('text', { x, y, 'font-size': 11, 'font-weight': 700, fill: '#111', 'font-family': 'Segoe UI,Arial' }, s); e.textContent = t; };
    const t10 = tint(st.a, 10), g30 = tint('#000000', 30), perfectGray = mix(t10, g30);
    lab(10, 16, 'Perfect gray = blend( 10% brand , 30% black ), 1 step');
    sw(10, 24, t10, '10% brand'); sw(70, 24, perfectGray, perfectGray); sw(130, 24, g30, '30% K');
    const ab = mix(st.a, st.b), g20 = tint('#000000', 20), brown = mix(ab, g20);
    lab(10, 110, 'Perfect brown = blend( blend(brand, complement) , 20% black )');
    sw(10, 118, st.a, 'brand'); sw(70, 118, ab, 'mid'); sw(130, 118, st.b, 'compl.'); sw(200, 118, g20, '20% K'); sw(260, 118, brown, brown);
    lab(10, 206, 'Matrix: rows blended 5 steps, then rows blended');
    const N = 7, cw = 400 / N;
    for (let r = 0; r < 4; r++) {
      const t = r / 3, L = mix(st.a, st.c, t), R = mix(st.b, st.d, t);
      for (let c = 0; c < N; c++) S('rect', { x: 10 + c * cw * .98, y: 214 + r * 34, width: cw * .98 - 2, height: 32, fill: mix(L, R, c / (N - 1)) }, s);
    }
    F.say(`Perfect gray ≈ <code>${perfectGray}</code> · perfect brown ≈ <code>${brown}</code>. Because each neutral contains your brand hue, it sits more comfortably beside the palette than a plain 30% black. The matrix corners are your four colors; every cell in between is a related mix.`);
  }
  draw();
};

/* Mount all demos inside a root */
function mountDemos(root) {
  root.querySelectorAll('[data-demo]').forEach(el => {
    if (el.dataset.mounted) return; el.dataset.mounted = 1;
    const fn = DEMOS[el.dataset.demo];
    if (fn) { try { fn(el); } catch (e) { el.textContent = 'Demo failed to load: ' + e.message; console.error(e); } }
  });
}
