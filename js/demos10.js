/* Module 10 demos: caption anchorage & cropping, representation audit, adjustments (levels/curves/duotone),
   layer masks vs eraser, and an Image Trace simulation.
   All imagery is an original illustrated "photo" of a fictional Maple Street community garden. */
'use strict';

/* ---------- The shared scene: one list of shapes, drawable as SVG or on a canvas ---------- */
const SCENE10 = (() => {
  const a = [];
  const R = (x, y, w, hh, fill, o) => a.push({ t: 'rect', x, y, w, h: hh, fill, o });
  const P = (d, fill, o) => a.push({ t: 'path', d, fill, o });
  const C = (cx, cy, r, fill, o) => a.push({ t: 'circle', cx, cy, r, fill, o });
  const E = (cx, cy, rx, ry, fill, o) => a.push({ t: 'ellipse', cx, cy, rx, ry, fill, o });
  const T = (x, y, s, size, fill, weight = 700) => a.push({ t: 'text', x, y, s, size, fill, weight });
  a.push({ t: 'rect', x: 0, y: 0, w: 600, h: 240, grad: ['#6FA3CF', '#DCE7EE'], sky: true });
  // buildings
  [[0, 90, 110, '#8E8A86'], [100, 60, 90, '#A39C93'], [180, 110, 120, '#6F6964'], [290, 70, 100, '#9A8E80'], [380, 100, 130, '#857F7A'], [500, 50, 100, '#A8A097']].forEach(([x, y, w, c]) => {
    R(x, y, w, 240 - y, c);
    for (let wy = y + 14; wy < 190; wy += 26) for (let wx = x + 12; wx < x + w - 14; wx += 24) R(wx, wy, 11, 14, '#3F4752');
  });
  R(322, 178, 30, 62, '#1E1B18'); // dark doorway: deep shadow
  R(0, 238, 600, 162, '#7C9A58'); // grass
  P('M250 400 L300 240 L340 240 L430 400 Z', '#B89E78'); // path
  for (let x = 2; x < 600; x += 18) R(x, 198, 12, 50, '#D9CBB0');
  R(0, 210, 600, 6, '#BFAE8E'); R(0, 236, 600, 6, '#BFAE8E');
  R(360, 194, 150, 34, '#F3E6C8'); T(435, 208, 'COMMUNITY GARDEN', 11, '#3B2A20'); T(435, 222, 'OPEN SATURDAYS · ALL WELCOME', 8, '#3B2A20', 400);
  // raised beds and plants
  R(60, 300, 180, 44, '#7A4E2E'); R(380, 312, 200, 44, '#7A4E2E');
  [[72, 298], [92, 294], [112, 299], [132, 293], [228, 296]].forEach(([x, y], i) => C(x, y, 9, i & 1 ? '#5E8F38' : '#3F6B26'));
  [[392, 308], [414, 303], [438, 309], [462, 302], [488, 308], [512, 303], [540, 307], [566, 304]].forEach(([x, y], i) => C(x, y, 10, i & 1 ? '#5E8F38' : '#3F6B26'));
  // shadows on the grass
  E(176, 334, 34, 6, '#4E6A34', .6); E(305, 342, 26, 6, '#4E6A34', .6); E(566, 344, 24, 6, '#4E6A34', .6); E(52, 346, 16, 5, '#4E6A34', .6);
  // A · older gardener, kneeling and planting
  C(175, 259, 11, '#D7D7D7'); C(175, 264, 10, '#8D5B3C');
  P('M158 276 Q175 270 192 276 L194 306 L158 306 Z', '#3E6E8E');
  P('M160 304 L146 332 L190 332 L192 304 Z', '#4A4038');
  P('M188 282 L208 300 L203 306 L184 290 Z', '#8D5B3C'); C(207, 300, 6, '#6BA33E');
  // B · young volunteer with a watering can
  C(302, 230, 11, '#2E2119'); C(302, 236, 10, '#E2B590');
  R(289, 247, 26, 48, '#D9622B'); R(291, 294, 9, 46, '#2E3A4A'); R(304, 294, 9, 46, '#2E3A4A');
  P('M313 252 L330 278 L325 282 L309 260 Z', '#E2B590');
  R(320, 280, 24, 18, '#7A8A95'); P('M343 286 L360 276 L362 280 L344 291 Z', '#7A8A95'); C(366, 286, 2, '#9CC7E8'); C(369, 293, 2, '#9CC7E8'); C(364, 299, 2, '#9CC7E8');
  // C · person in a dark jacket with a clipboard
  C(566, 222, 11, '#3A3A3A'); C(566, 228, 10, '#C8946E');
  P('M550 240 L582 240 L584 302 L548 302 Z', '#2B2F36'); P('M561 240 L566 254 L571 240 Z', '#EDEDED');
  R(552, 302, 11, 40, '#22252B'); R(568, 302, 11, 40, '#22252B');
  R(534, 256, 20, 26, '#E9E2D0'); R(537, 262, 14, 2, '#888'); R(537, 268, 14, 2, '#888'); R(537, 274, 10, 2, '#888');
  // D · child photographing with a phone
  C(52, 258, 9, '#1F1712'); C(52, 263, 8, '#6B4429');
  R(42, 272, 22, 34, '#F0C93C'); R(44, 306, 8, 38, '#3C4A6B'); R(54, 306, 8, 38, '#3C4A6B');
  P('M60 276 L70 266 L74 270 L64 280 Z', '#6B4429'); R(68, 256, 8, 13, '#1A1A1A');
  return a;
})();
const PEOPLE10 = [
  ['A', 'the older gardener planting', [145, 248, 66, 86]],
  ['B', 'the young volunteer with a watering can', [287, 219, 82, 122]],
  ['C', 'the person in a dark jacket with a clipboard', [532, 210, 54, 133]],
  ['D', 'the child photographing with a phone', [40, 249, 36, 96]],
  ['S', 'the garden sign', [360, 194, 150, 34]]
];
function scene10SVG(parent) {
  const defs = S('defs', null, parent);
  SCENE10.forEach(it => {
    const o = it.o != null ? { opacity: it.o } : {};
    if (it.t === 'rect') {
      let fill = it.fill;
      if (it.grad) { const id = 'g10' + Math.random().toString(36).slice(2, 7), lg = S('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); S('stop', { offset: 0, 'stop-color': it.grad[0] }, lg); S('stop', { offset: 1, 'stop-color': it.grad[1] }, lg); fill = `url(#${id})`; }
      S('rect', { x: it.x, y: it.y, width: it.w, height: it.h, fill, ...o }, parent);
    }
    if (it.t === 'path') S('path', { d: it.d, fill: it.fill, ...o }, parent);
    if (it.t === 'circle') S('circle', { cx: it.cx, cy: it.cy, r: it.r, fill: it.fill, ...o }, parent);
    if (it.t === 'ellipse') S('ellipse', { cx: it.cx, cy: it.cy, rx: it.rx, ry: it.ry, fill: it.fill, ...o }, parent);
    if (it.t === 'text') S('text', { x: it.x, y: it.y, 'text-anchor': 'middle', 'font-size': it.size, 'font-weight': it.weight, fill: it.fill, 'font-family': 'Segoe UI, Arial, sans-serif' }, parent).textContent = it.s;
  });
}
/* Draw the scene on a canvas at scale k. opts.skipSky omits the sky; opts.fill forces one color (for masks). */
function scene10Canvas(ctx, k, opts = {}) {
  ctx.save(); ctx.scale(k, k);
  SCENE10.forEach(it => {
    if (opts.skipSky && it.sky) return;
    ctx.globalAlpha = opts.fill ? 1 : (it.o != null ? it.o : 1);
    let fill = opts.fill || it.fill;
    if (it.grad && !opts.fill) { const g = ctx.createLinearGradient(0, it.y, 0, it.y + it.h); g.addColorStop(0, it.grad[0]); g.addColorStop(1, it.grad[1]); fill = g; }
    ctx.fillStyle = fill;
    if (it.t === 'rect') ctx.fillRect(it.x, it.y, it.w, it.h);
    if (it.t === 'path') ctx.fill(new Path2D(it.d));
    if (it.t === 'circle') { ctx.beginPath(); ctx.arc(it.cx, it.cy, it.r, 0, Math.PI * 2); ctx.fill(); }
    if (it.t === 'ellipse') { ctx.beginPath(); ctx.ellipse(it.cx, it.cy, it.rx, it.ry, 0, 0, Math.PI * 2); ctx.fill(); }
    if (it.t === 'text') { ctx.font = `${it.weight} ${it.size}px Segoe UI, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.fillText(it.s, it.x, it.y); }
  });
  ctx.restore(); ctx.globalAlpha = 1;
}
/* A "photographic" raster of the scene: soft light falloff and film grain, so adjustments have real tones to work on. */
function scene10Raster(W, H) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); scene10Canvas(x, W / 600);
  const v = x.createRadialGradient(W * .45, H * .35, W * .15, W * .5, H * .5, W * .75); v.addColorStop(0, 'rgba(255,240,210,0.10)'); v.addColorStop(1, 'rgba(0,0,0,0.35)');
  x.fillStyle = v; x.fillRect(0, 0, W, H);
  const id = x.getImageData(0, 0, W, H), d = id.data; let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < d.length; i += 4) { const n = (rnd() - .5) * 18; d[i] = clamp(d[i] + n, 0, 255); d[i + 1] = clamp(d[i + 1] + n, 0, 255); d[i + 2] = clamp(d[i + 2] + n, 0, 255); }
  x.putImageData(id, 0, 0);
  return c;
}
function stageCanvas(F, W, H) {
  const cv = h('canvas', { width: W, height: H, class: 'art', tabindex: 0, role: 'img', style: 'width:100%;max-width:760px;height:auto;display:block;box-shadow:0 1px 3px rgba(0,0,0,.15)' });
  F.svg.replaceWith(cv); return cv;
}

/* 1 · Crop + caption = story (Barthes’ anchorage) */
DEMOS.anchor = root => {
  const F = frame(root, 'Crop and caption: who decides the story?', { w: 600, hgt: 400, wide: true, hint: 'An original illustration standing in for a photograph. The garden, the people and every caption are fictional.' });
  const CROPS = {
    full: { label: 'Full frame', r: [0, 0, 600, 400], caps: ['Neighbors plant spring beds at the Maple Street community garden.', 'City inspector visits community garden as the lot faces sale.', 'Young and old grow food together on a once-empty lot.'] },
    elder: { label: 'Close on the gardener', r: [118, 218, 129, 86], caps: ['A longtime resident plants seedlings in a raised bed.', 'Seniors left to grow their own food as the last grocery store closes.', 'Hands that have worked this soil for forty years.'] },
    volunteer: { label: 'The volunteer', r: [252, 196, 150, 100], caps: ['A volunteer waters new plantings.', 'Youth step in as the city cuts park staff.', 'No pay, just love for the block.'] },
    official: { label: 'Jacket + sign', r: [420, 176, 180, 120], caps: ['A city staff member reviews the garden’s permit.', 'Developer’s agent surveys the lot.', 'Garden open Saturdays: all welcome.'] },
    child: { label: 'The child with a phone', r: [8, 222, 120, 80], caps: ['A young neighbor photographs planting day.', 'Kids document their neighborhood’s fight to stay.', 'Who tells the story? A neighbor with a phone.'] }
  };
  const st = { crop: 'full', cap: -1, ghost: false };
  seg(F.controls, 'Crop', Object.entries(CROPS).map(([k, c]) => [k, c.label]), 'full', v => { st.crop = v; draw(); });
  const capSeg = seg(F.controls, 'Caption', [[-1, 'No caption'], [0, 'Plain'], [1, 'Charged'], [2, 'Emotional']], -1, v => { st.cap = +v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Show what the crop removes', false, v => { st.ghost = v; draw(); });
  const stage = F.svg.parentNode; stage.style.flexDirection = 'column'; stage.style.alignItems = 'center';
  const capEl = h('p', { style: 'margin:8px 0 0;max-width:760px;width:100%;font:italic 1rem/1.4 Georgia,serif;color:var(--ink)', 'aria-live': 'polite' }); stage.append(capEl);
  function draw() {
    F.clear(); const c = CROPS[st.crop], [x, y, w, hh] = st.ghost ? [0, 0, 600, 400] : c.r;
    F.svg.setAttribute('viewBox', `${x} ${y} ${w} ${hh}`);
    scene10SVG(F.svg);
    if (st.ghost && st.crop !== 'full') { const [cx, cy, cw, ch] = c.r; S('path', { d: `M0 0H600V400H0Z M${cx} ${cy}V${cy + ch}H${cx + cw}V${cy}Z`, fill: '#000', opacity: .6, 'fill-rule': 'evenodd' }, F.svg); S('rect', { x: cx, y: cy, width: cw, height: ch, fill: 'none', stroke: '#fff', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, F.svg); }
    capEl.textContent = st.cap >= 0 ? c.caps[st.cap] : '';
    const [cx, cy, cw, ch] = c.r, inF = [], cut = [];
    PEOPLE10.forEach(([, name, [px, py, pw, ph]]) => { const ix = Math.max(0, Math.min(px + pw, cx + cw) - Math.max(px, cx)), iy = Math.max(0, Math.min(py + ph, cy + ch) - Math.max(py, cy)); const f = ix * iy / (pw * ph); (f > .35 ? inF : cut).push(f > .35 && f < .9 ? name + ' (partly)' : name); });
    const capNote = [
      'With no caption, viewers fill in their own story from the picture and from what they already believe.',
      '<b>Plain caption:</b> who, what, where. It is still a choice: notice what it leaves out.',
      '<b>Charged caption:</b> it adds a conflict the picture doesn’t show. Barthes called this <i>anchorage</i>: the text picks one meaning out of many. If the claim isn’t verified, the image now misleads.',
      '<b>Emotional caption:</b> it tells viewers how to feel about the people shown. Did those people agree to be presented this way?'
    ][st.cap + 1];
    F.say(`<b>In frame:</b> ${inF.join('; ') || 'no people'}. <b>Cropped out:</b> ${cut.join('; ') || 'nothing'}. ${capNote} <span class="muted">Try every caption on every crop: the pixels never change, but the story does.</span>`, `Community garden scene, crop: ${c.label}${st.cap >= 0 ? ', caption: ' + c.caps[st.cap] : ''}.`);
  }
  draw();
};

/* 2 · Representation audit tally (saved in this browser) */
DEMOS.audit = root => {
  root.classList.add('demo');
  const KEY = 'L:10-1:audit', ROLES = ['Leading / speaking', 'Doing / working', 'Receiving help', 'Posing / decorative', 'Background'];
  let data; try { data = JSON.parse(Store.note(KEY) || '') } catch (e) { data = null; }
  data = data || { groups: ['Group A', 'Group B', 'Group C'], items: [] };
  const save = () => Store.setNote(KEY, JSON.stringify(data));
  const out = h('div', { class: 'stage', style: 'display:block;padding:14px;background:var(--surface)' });
  const form = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Representation audit tally'));
  const gIn = h('input', { type: 'text', id: 'aud-groups', value: data.groups.join(', '), style: 'width:100%' });
  gIn.onchange = () => { data.groups = gIn.value.split(',').map(s => s.trim()).filter(Boolean).slice(0, 6); if (!data.groups.length) data.groups = ['Group A']; save(); fill(); draw(); };
  const gSel = h('select', { id: 'aud-g', style: 'width:100%' }), rSel = h('select', { id: 'aud-r', style: 'width:100%' }, ROLES.map((r, i) => h('option', { value: i }, r)));
  const fill = () => { gSel.innerHTML = ''; data.groups.forEach((g, i) => gSel.append(h('option', { value: i }, g))); };
  fill();
  form.append(
    h('label', { for: 'aud-groups', style: 'display:block;font-size:.85rem;margin-top:6px' }, 'Groups you are tracking (comma-separated, up to 6)'), gIn,
    h('p', { class: 'muted', style: 'font-size:.8rem;margin:4px 0 8px' }, 'Use categories you can see or that captions state (age group, staff vs. community member, who holds tools). Don’t guess people’s identities.'),
    h('label', { for: 'aud-g', style: 'display:block;font-size:.85rem' }, 'Most prominent person belongs to'), gSel,
    h('label', { for: 'aud-r', style: 'display:block;font-size:.85rem;margin-top:6px' }, 'Their role in the image'), rSel,
    h('div', { class: 'row', style: 'margin-top:10px' },
      h('button', { class: 'btn small', type: 'button', onclick: () => { data.items.push([+gSel.value, +rSel.value]); save(); draw(); } }, 'Add image'),
      h('button', { class: 'btn small', type: 'button', onclick: () => { data.items.pop(); save(); draw(); } }, 'Undo last'),
      h('button', { class: 'btn small', type: 'button', onclick: () => { data = { groups: ['Staff', 'Residents', 'Volunteers'], items: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 1], [0, 0], [1, 2], [1, 2], [1, 2], [1, 2], [1, 3], [1, 2], [1, 4], [2, 1], [2, 1], [2, 1], [2, 3], [1, 2], [0, 0]] }; gIn.value = data.groups.join(', '); fill(); save(); draw(); } }, 'Load a fictional sample (20)'),
      h('button', { class: 'btn small', type: 'button', onclick: () => { data.items = []; save(); draw(); } }, 'Clear tally')));
  const note = h('div', { class: 'caption', 'aria-live': 'polite' });
  root.append(out, h('div', null, form, note, h('p', { class: 'hint' }, 'Saved in this browser only. The sample is an invented organization’s website.')));
  function draw() {
    const n = data.items.length, G = data.groups;
    const tbl = h('table', { style: 'width:100%;font-size:.82rem' });
    tbl.append(h('tr', null, h('th', null, 'Group'), ...ROLES.map(r => h('th', null, r)), h('th', null, 'Total')));
    const stats = G.map((g, gi) => { const row = ROLES.map((_, ri) => data.items.filter(([a, b]) => a === gi && b === ri).length); return { g, row, tot: row.reduce((s, v) => s + v, 0) }; });
    stats.forEach(s => tbl.append(h('tr', null, h('th', null, s.g), ...s.row.map(v => h('td', null, String(v))), h('td', null, h('b', null, String(s.tot))))));
    out.innerHTML = ''; out.append(h('p', { style: 'margin:0 0 6px;font-weight:700' }, `${n} image${n === 1 ? '' : 's'} recorded`), h('div', { class: 'tablewrap' }, tbl));
    // bars: share of each group's appearances by role, labelled in text (not color alone)
    stats.forEach(s => {
      if (!s.tot) return;
      const bar = h('div', { style: 'display:flex;height:22px;margin:4px 0 10px;border:1px solid var(--line);border-radius:4px;overflow:hidden', role: 'img', 'aria-label': `${s.g}: ` + s.row.map((v, i) => `${ROLES[i]} ${Math.round(v / s.tot * 100)}%`).join(', ') });
      const shades = ['#3B2A20', '#7A5A44', '#D9622B', '#E8B27F', '#D8D2C8'], marks = ['L', 'W', 'H', 'P', 'B'];
      s.row.forEach((v, i) => { if (v) bar.append(h('div', { style: `flex:${v};background:${shades[i]};color:${i < 3 ? '#fff' : '#222'};font:700 .7rem var(--mono);display:flex;align-items:center;justify-content:center` }, v / s.tot > .08 ? marks[i] : '')); });
      out.append(h('div', { style: 'font-size:.8rem' }, s.g), bar);
    });
    out.append(h('p', { class: 'muted', style: 'font-size:.75rem;margin:0' }, 'Bar letters: L leading · W working · H receiving help · P posing · B background'));
    const msgs = [];
    if (n < 10) msgs.push(`Record at least 20 images for a pattern to mean much (${n} so far).`);
    else {
      const share = (s, ri) => s.tot ? s.row[ri] / s.tot : 0;
      const lead = [...stats].filter(s => s.tot).sort((a, b) => share(b, 0) - share(a, 0))[0], help = [...stats].filter(s => s.tot).sort((a, b) => share(b, 2) - share(a, 2))[0];
      const tot = [...stats].sort((a, b) => b.tot - a.tot);
      msgs.push(`<b>Most visible:</b> ${tot[0].g} (${Math.round(tot[0].tot / n * 100)}% of images).`);
      if (share(lead, 0) > .3) msgs.push(`<b>${lead.g}</b> are most often shown leading or speaking (${Math.round(share(lead, 0) * 100)}% of their appearances).`);
      if (share(help, 2) > .3) msgs.push(`<b>${help.g}</b> are most often shown receiving help (${Math.round(share(help, 2) * 100)}%).`);
      if (lead && help && lead !== help && share(lead, 0) > .3 && share(help, 2) > .3) msgs.push('✗ One group acts while another is acted upon: a common pattern in nonprofit and charity imagery, and worth questioning (Pater’s “Fake Diversity”; <i>Design Justice</i>).');
    }
    msgs.push('<span class="muted">Counts show patterns, not intentions. Pair them with questions: who took these photos, who chose them, and were the people shown asked?</span>');
    note.innerHTML = msgs.join(' ');
  }
  draw();
};

/* 3 · Adjustment layers: Levels, Curves, saturation, Gradient Map */
DEMOS.adjust = root => {
  const F = frame(root, 'Adjustment layers', { w: 600, hgt: 400, wide: true, hint: 'The original pixels never change: every slider is an adjustment layer on top. Toggle it off to compare.' });
  const W = 480, H = 320, cv = stageCanvas(F, W, H), ctx = cv.getContext('2d');
  const base = scene10Raster(W, H).getContext('2d').getImageData(0, 0, W, H);
  const st = { on: true, black: 0, white: 255, gamma: 1, sh: 0, mid: 0, hi: 0, sat: 100, map: 'none' };
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Adjustments visible', true, v => { st.on = v; draw(); });
  F.controls.append(h('p', { class: 'muted', style: 'font-size:.8rem;margin:8px 0 0' }, 'Levels'));
  const rb = range(F.controls, { label: 'Black point', min: 0, max: 120, value: 0, oninput: v => { st.black = v; draw(); } });
  const rw = range(F.controls, { label: 'White point', min: 135, max: 255, value: 255, oninput: v => { st.white = v; draw(); } });
  const rg = range(F.controls, { label: 'Midtones (gamma)', min: .4, max: 2.5, step: .05, value: 1, fmt: v => (+v).toFixed(2), oninput: v => { st.gamma = v; draw(); } });
  F.controls.append(h('p', { class: 'muted', style: 'font-size:.8rem;margin:8px 0 0' }, 'Curves (three points)'));
  const c1 = range(F.controls, { label: 'Shadows', min: -50, max: 50, value: 0, oninput: v => { st.sh = v; draw(); } });
  const c2 = range(F.controls, { label: 'Midtones', min: -50, max: 50, value: 0, oninput: v => { st.mid = v; draw(); } });
  const c3 = range(F.controls, { label: 'Highlights', min: -50, max: 50, value: 0, oninput: v => { st.hi = v; draw(); } });
  const rs = range(F.controls, { label: 'Saturation (Hue/Saturation)', min: 0, max: 200, value: 100, fmt: v => v + '%', oninput: v => { st.sat = v; draw(); } });
  const ms = seg(F.controls, 'Gradient Map (duotone)', [['none', 'Off'], ['brand', 'Brown → cream'], ['blue', 'Navy → orange'], ['bw', 'Black → white']], 'none', v => { st.map = v; draw(); });
  const row2 = h('div', { class: 'row' }); F.controls.append(row2);
  const preset = (o) => { Object.assign(st, { black: 0, white: 255, gamma: 1, sh: 0, mid: 0, hi: 0, sat: 100, map: 'none' }, o); rb.set(st.black); rw.set(st.white); rg.set(st.gamma); c1.set(st.sh); c2.set(st.mid); c3.set(st.hi); rs.set(st.sat); ms.select(st.map); draw(); };
  row2.append(h('button', { class: 'btn small', type: 'button', onclick: () => preset({ sh: -28, hi: 24 }) }, 'S-curve (more contrast)'));
  row2.append(h('button', { class: 'btn small', type: 'button', onclick: () => preset({ black: 30, white: 225, gamma: 1.1 }) }, 'Levels: set black & white'));
  row2.append(h('button', { class: 'btn small', type: 'button', onclick: () => preset({ map: 'brand', sh: -15, hi: 15 }) }, 'Brand duotone'));
  row2.append(h('button', { class: 'btn small', type: 'button', onclick: () => preset({}) }, 'Reset'));
  const graph = S('svg', { viewBox: '0 0 260 120', style: 'width:100%;max-width:300px;display:block;margin-top:10px;background:#fff;border:1px solid #ddd', role: 'img', 'aria-label': 'Histogram and curve' });
  F.controls.append(graph);
  const MAPS = { brand: ['#3B2A20', '#F3E6C8'], blue: ['#1D2B4F', '#F2A65A'], bw: ['#000000', '#FFFFFF'] };
  function curveLUT() {
    const pts = [[0, 0], [64, 64 + st.sh], [128, 128 + st.mid], [192, 192 + st.hi], [255, 255]], lut = new Uint8ClampedArray(256);
    for (let v = 0; v < 256; v++) {
      let l = clamp((v - st.black) / Math.max(1, st.white - st.black), 0, 1); l = Math.pow(l, 1 / st.gamma) * 255;
      let i = Math.min(3, Math.floor(l / 64)); const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(4, i + 2)], t = (l - p1[0]) / (p2[0] - p1[0]);
      const cr = (a, b, c, d) => .5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
      lut[v] = cr(p0[1], p1[1], p2[1], p3[1]);
    }
    return lut;
  }
  function draw() {
    const img = ctx.createImageData(W, H), s = base.data, d = img.data, lut = curveLUT(), hist = new Array(64).fill(0);
    const m = st.map !== 'none' ? MAPS[st.map].map(hex2rgb) : null, sat = st.sat / 100;
    let clipLo = 0, clipHi = 0;
    for (let i = 0; i < s.length; i += 4) {
      let r = s[i], g = s[i + 1], b = s[i + 2];
      if (st.on) {
        r = lut[r]; g = lut[g]; b = lut[b];
        const L = .299 * r + .587 * g + .114 * b;
        if (sat !== 1) { r = L + (r - L) * sat; g = L + (g - L) * sat; b = L + (b - L) * sat; }
        if (m) { const t = clamp(L / 255, 0, 1); r = m[0][0] + (m[1][0] - m[0][0]) * t; g = m[0][1] + (m[1][1] - m[0][1]) * t; b = m[0][2] + (m[1][2] - m[0][2]) * t; }
      }
      d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
      const L2 = (.299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]); hist[Math.min(63, L2 >> 2)]++;
      if (L2 < 3) clipLo++; else if (L2 > 252) clipHi++;
    }
    ctx.putImageData(img, 0, 0);
    while (graph.firstChild) graph.firstChild.remove();
    const mx = Math.max(...hist);
    hist.forEach((v, i) => S('rect', { x: 4 + i * 1.9, y: 116 - v / mx * 100, width: 1.6, height: v / mx * 100, fill: '#999' }, graph));
    S('text', { x: 4, y: 12, 'font-size': 9, fill: '#555', 'font-family': 'Segoe UI,Arial' }, graph).textContent = 'Histogram (result)';
    let dd = ''; for (let v = 0; v < 256; v += 4) dd += (v ? 'L' : 'M') + (140 + v / 255 * 112).toFixed(1) + ' ' + (116 - (st.on ? lut[v] : v) / 255 * 104).toFixed(1);
    S('rect', { x: 140, y: 12, width: 112, height: 104, fill: 'none', stroke: '#ccc' }, graph);
    S('path', { d: 'M140 116 L252 12', stroke: '#ddd' }, graph); S('path', { d: dd, stroke: '#D9622B', 'stroke-width': 2, fill: 'none' }, graph);
    S('text', { x: 142, y: 10, 'font-size': 9, fill: '#555', 'font-family': 'Segoe UI,Arial' }, graph).textContent = 'Curve (input → output)';
    const N = W * H, lo = clipLo / N * 100, hi = clipHi / N * 100, notes = [];
    if (!st.on) notes.push('<b>Adjustments hidden:</b> this is the original. Nothing was lost; that’s why adjustment layers beat editing pixels directly (Image &gt; Adjustments).');
    else {
      notes.push(st.map !== 'none' ? '<b>Gradient Map:</b> every tone is replaced by a color between two inks, by brightness. That is how a duotone look is made; Curves before it controls where the two colors fall.' : 'Steeper parts of the curve gain contrast; flatter parts lose it. An S-curve adds contrast in the midtones at the cost of shadow and highlight detail.');
      if (lo > 4 || hi > 4) notes.push(`✗ <b>Clipping:</b> ${lo.toFixed(1)}% of pixels are pure black and ${hi.toFixed(1)}% pure white. Detail there is gone in the result: look at the dark doorway and the sky.`);
      if (st.sat > 150) notes.push('High saturation exaggerates skin tones first. Check every person in the image, not just the overall look.');
    }
    notes.push('<span class="muted">Pater’s “Shirley and the China Girls” shows that film was once calibrated to lighter skin. When you adjust a photo of several people, check that each one still has detail in their face.</span>');
    F.say(notes.join(' '), 'Community garden image with adjustment layers applied.');
  }
  draw();
};

/* 4 · Layer mask vs. eraser (non-destructive compositing) */
DEMOS.mask = root => {
  const F = frame(root, 'Layer mask vs. eraser', { w: 600, hgt: 400, wide: true, hint: 'Paint on the image with the mouse, pen or finger. Keyboard (with the image focused): X swaps black and white, [ and ] change the brush size.' });
  const W = 480, H = 320, k = W / 600, cv = stageCanvas(F, W, H), ctx = cv.getContext('2d');
  cv.style.touchAction = 'none'; cv.style.cursor = 'crosshair';
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const top = mk(), bottom = mk(), mask = mk(), tmp = mk(), tmp2 = mk();
  const sunset = () => { const x = bottom.getContext('2d'), g = x.createLinearGradient(0, 0, 0, H * .62); g.addColorStop(0, '#3B2C6B'); g.addColorStop(.55, '#D9622B'); g.addColorStop(1, '#F7C873'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = '#FFE7A8'; x.beginPath(); x.arc(W * .72, H * .5, 22, 0, Math.PI * 2); x.fill(); };
  const resetTop = () => { const x = top.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(scene10Raster(W, H), 0, 0); };
  const whiteMask = () => { const x = mask.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); };
  sunset(); resetTop(); whiteMask();
  const st = { tool: 'black', size: 28, feather: 0, view: 'comp', erased: false };
  const toolSeg = seg(F.controls, 'Brush', [['black', 'Mask: paint black (hide)'], ['white', 'Mask: paint white (reveal)'], ['eraser', 'Eraser (destructive)']], 'black', v => { st.tool = v; draw(); });
  const rsz = range(F.controls, { label: 'Brush size', min: 6, max: 80, value: 28, fmt: v => v + ' px', oninput: v => { st.size = v; } });
  range(F.controls, { label: 'Mask feather (Properties panel)', min: 0, max: 20, value: 0, fmt: v => v + ' px', oninput: v => { st.feather = v; draw(); } });
  seg(F.controls, 'View', [['comp', 'Composite'], ['mask', 'Mask only (Alt-click)'], ['off', 'Mask disabled (Shift-click)']], 'comp', v => { st.view = v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { const x = mask.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); scene10Canvas(x, k, { skipSky: true, fill: '#fff' }); draw(); } }, 'Select Sky → mask'));
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { const x = mask.getContext('2d'); x.globalCompositeOperation = 'xor'; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; draw(); } }, 'Invert mask (Ctrl+I)'));
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { whiteMask(); draw(); } }, 'Reset mask'));
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { resetTop(); st.erased = false; draw(); } }, 'Re-import photo'));
  function dab(x, y) {
    const c = (st.tool === 'eraser' ? top : mask).getContext('2d');
    c.globalCompositeOperation = st.tool === 'white' ? 'source-over' : 'destination-out';
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, st.size / 2, 0, Math.PI * 2); c.fill(); c.globalCompositeOperation = 'source-over';
    if (st.tool === 'eraser') st.erased = true;
  }
  let last = null, down = false;
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  const stroke = p => { if (last) { const dx = p[0] - last[0], dy = p[1] - last[1], n = Math.ceil(Math.hypot(dx, dy) / (st.size / 4)); for (let i = 1; i <= n; i++) dab(last[0] + dx * i / n, last[1] + dy * i / n); } else dab(...p); last = p; draw(); };
  cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); last = null; stroke(pos(e)); });
  cv.addEventListener('pointermove', e => { if (down) stroke(pos(e)); });
  cv.addEventListener('pointerup', () => { down = false; last = null; });
  cv.addEventListener('keydown', e => {
    if (e.key === 'x' || e.key === 'X') { st.tool = st.tool === 'black' ? 'white' : 'black'; toolSeg.select(st.tool); draw(); e.preventDefault(); }
    if (e.key === '[' || e.key === ']') { st.size = clamp(st.size + (e.key === ']' ? 6 : -6), 6, 80); rsz.set(st.size); e.preventDefault(); }
  });
  function draw() {
    const t = tmp.getContext('2d'); t.clearRect(0, 0, W, H); t.filter = st.feather ? `blur(${st.feather}px)` : 'none'; t.drawImage(mask, 0, 0); t.filter = 'none';
    ctx.globalCompositeOperation = 'source-over';
    if (st.view === 'mask') { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.drawImage(tmp, 0, 0); }
    else {
      // transparency checkerboard under everything, then bottom layer, then masked top layer
      ctx.drawImage(bottom, 0, 0);
      const t2 = tmp2.getContext('2d'); t2.globalCompositeOperation = 'source-over'; t2.clearRect(0, 0, W, H); t2.drawImage(top, 0, 0);
      if (st.view === 'comp') { t2.globalCompositeOperation = 'destination-in'; t2.drawImage(tmp, 0, 0); t2.globalCompositeOperation = 'source-over'; }
      ctx.drawImage(tmp2, 0, 0);
    }
    const notes = [];
    notes.push({ black: '<b>Painting black on the mask</b> hides the photo layer, so the sunset layer below shows through. Nothing is deleted.', white: '<b>Painting white on the mask</b> brings hidden areas back, as many times as you like.', eraser: '<b>The Eraser</b> deletes pixels from the photo layer itself. Painting white on the mask can’t bring them back; only re-importing the photo can.' }[st.tool]);
    if (st.erased) notes.push('✗ Some photo pixels have been <b>erased</b>. In a real file, that detail is gone unless you kept the original.');
    if (st.view === 'mask') notes.push('<b>Mask only:</b> white = visible, black = hidden, grays = partly visible. Feathering makes soft gray edges.');
    if (st.view === 'off') notes.push('<b>Mask disabled:</b> the full photo layer is back, proof that the mask never destroyed anything.');
    notes.push('<span class="muted">“Select Sky” stands in for Photoshop’s Select &gt; Sky: it builds the mask from a selection. Real selections need refining (Select and Mask). Compositing a new sky into a news photo would be dishonest; in an illustration or poster, say so if it could be mistaken for a document.</span>');
    F.say(notes.join(' '), 'Garden photo layer with a layer mask over a sunset layer.');
  }
  draw();
};

/* 5 · Image Trace (simulation) */
DEMOS.trace = root => {
  const F = frame(root, 'Image Trace: from pixels to shapes', { w: 600, hgt: 400, wide: true, hint: 'A simplified simulation of Illustrator’s Image Trace, run on the garden image. It shows the trade-offs, not Illustrator’s exact algorithm.' });
  const W = 300, H = 200, cv = stageCanvas(F, W * 2, H * 2), ctx = cv.getContext('2d');
  const src = scene10Raster(W, H);
  const st = { mode: 'bw', thr: 128, detail: 60, noise: 8, show: 'trace' };
  seg(F.controls, 'Preset / mode', [['bw', 'Black and White'], ['3', '3 Colors'], ['6', '6 Colors']], 'bw', v => { st.mode = v; draw(); });
  const thr = range(F.controls, { label: 'Threshold (B&W only)', min: 20, max: 235, value: 128, oninput: v => { st.thr = v; draw(); } });
  range(F.controls, { label: 'Paths (detail)', min: 0, max: 100, value: 60, fmt: v => v + '%', oninput: v => { st.detail = v; draw(); } });
  range(F.controls, { label: 'Noise (ignore specks smaller than)', min: 1, max: 60, value: 8, fmt: v => v + ' px', oninput: v => { st.noise = v; draw(); } });
  seg(F.controls, 'Show', [['trace', 'Tracing result'], ['orig', 'Original']], 'trace', v => { st.show = v; draw(); });
  const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tx = tmp.getContext('2d');
  function draw() {
    thr.closest('.ctrl').style.opacity = st.mode === 'bw' ? 1 : .4;
    ctx.imageSmoothingEnabled = true;
    if (st.show === 'orig') { ctx.drawImage(src, 0, 0, W * 2, H * 2); F.say('The original raster image: thousands of individual pixels, with grain and soft edges. Image Trace has to decide which pixels belong together.', 'Original garden image.'); return; }
    tx.filter = `blur(${((100 - st.detail) / 25).toFixed(2)}px)`; tx.clearRect(0, 0, W, H); tx.drawImage(src, 0, 0); tx.filter = 'none';
    const id = tx.getImageData(0, 0, W, H), d = id.data, N = W * H, lab = new Int16Array(N), Lm = new Float32Array(N);
    const n = st.mode === 'bw' ? 2 : +st.mode;
    for (let p = 0; p < N; p++) { const L = .299 * d[p * 4] + .587 * d[p * 4 + 1] + .114 * d[p * 4 + 2]; Lm[p] = L; lab[p] = n === 2 ? (L >= st.thr ? 1 : 0) : Math.min(n - 1, Math.floor(L / 256 * n)); }
    if (n > 2) { // colour modes: a few rounds of k-means on colour, seeded from the tone bands
      let cen = Array.from({ length: n }, () => [0, 0, 0, 0]);
      for (let p = 0; p < N; p++) { const c = cen[lab[p]]; c[0] += d[p * 4]; c[1] += d[p * 4 + 1]; c[2] += d[p * 4 + 2]; c[3]++; }
      cen = cen.map((c, i) => c[3] ? [c[0] / c[3], c[1] / c[3], c[2] / c[3]] : [i * 255 / n, i * 255 / n, i * 255 / n]);
      for (let it = 0; it < 6; it++) {
        const acc = cen.map(() => [0, 0, 0, 0]);
        for (let p = 0; p < N; p += 3) { const r = d[p * 4], g = d[p * 4 + 1], b = d[p * 4 + 2]; let bi = 0, bd = 1e9; cen.forEach((c, i) => { const e = (r - c[0]) ** 2 + (g - c[1]) ** 2 + (b - c[2]) ** 2; if (e < bd) { bd = e; bi = i; } }); const a = acc[bi]; a[0] += r; a[1] += g; a[2] += b; a[3]++; }
        cen = cen.map((c, i) => acc[i][3] ? [acc[i][0] / acc[i][3], acc[i][1] / acc[i][3], acc[i][2] / acc[i][3]] : c);
      }
      for (let p = 0; p < N; p++) { const r = d[p * 4], g = d[p * 4 + 1], b = d[p * 4 + 2]; let bi = 0, bd = 1e9; cen.forEach((c, i) => { const e = (r - c[0]) ** 2 + (g - c[1]) ** 2 + (b - c[2]) ** 2; if (e < bd) { bd = e; bi = i; } }); lab[p] = bi; }
    }
    // connected regions; merge regions smaller than the noise setting into a neighbour
    const comp = new Int32Array(N).fill(-1), stack = new Int32Array(N); let regions = 0, specks = 0;
    for (let p0 = 0; p0 < N; p0++) {
      if (comp[p0] !== -1) continue;
      let sp = 0, cnt = 0, nb = -1; stack[sp++] = p0; comp[p0] = regions; const members = [];
      while (sp) {
        const p = stack[--sp]; members.push(p); cnt++;
        const x = p % W, y = (p / W) | 0;
        for (const q of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
          if (q < 0) continue;
          if (lab[q] === lab[p]) { if (comp[q] === -1) { comp[q] = regions; stack[sp++] = q; } } else nb = q;
        }
      }
      if (cnt < st.noise && nb >= 0) { specks++; const L = lab[nb]; members.forEach(m => { lab[m] = L; comp[m] = -3; }); }
      else regions++;
    }
    // colour each label: B&W uses black/white; colour modes use the average colour of that tone band
    const sum = Array.from({ length: n }, () => [0, 0, 0, 0]);
    for (let p = 0; p < N; p++) { const s = sum[lab[p]]; s[0] += d[p * 4]; s[1] += d[p * 4 + 1]; s[2] += d[p * 4 + 2]; s[3]++; }
    const pal = n === 2 ? [[17, 17, 17], [255, 255, 255]] : sum.map(s => s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : [0, 0, 0]);
    const o = tx.createImageData(W, H);
    for (let p = 0; p < N; p++) { const c = pal[lab[p]]; o.data[p * 4] = c[0]; o.data[p * 4 + 1] = c[1]; o.data[p * 4 + 2] = c[2]; o.data[p * 4 + 3] = 255; }
    tx.putImageData(o, 0, 0); ctx.drawImage(tmp, 0, 0, W * 2, H * 2);
    const verdict = regions > 900 ? '✗ <b>Very complex.</b> Thousands of anchor points: heavy files, rough edges, and nothing you could call a logo.' : regions > 250 ? '<b>Complex.</b> Good for a texture or an illustrated look; expect to clean up stray shapes.' : '✓ <b>Simple enough to edit.</b> Bold shapes with a graphic, cut-paper quality.';
    F.say(`About <b>${regions}</b> separate shapes (${specks} specks dropped by the Noise setting). ${verdict} ${st.mode === 'bw' ? 'Move the Threshold to decide which mid-tones become black: faces and shadows change first.' : 'Fewer colors means fewer, bigger shapes, like a screen print.'} <span class="muted">Image Trace is useful for textures, hand-made marks and graphic photo treatments. It doesn’t replace drawing a logo, and tracing someone else’s photo doesn’t make it yours.</span>`,
      `Image Trace simulation, ${st.mode === 'bw' ? 'black and white' : st.mode + ' colors'}.`);
  }
  draw();
};
