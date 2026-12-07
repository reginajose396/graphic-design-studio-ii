/* Module 8 demos: positioning map, positioning statement builder, optical size matching, lockups & versions.
   The client “Ember & Oat Bakery” and its competitors are fictional. */
'use strict';

/* 1 · Competitive positioning map */
DEMOS.posmap = root => {
  const F = frame(root, 'Competitive positioning map', { w: 420, hgt: 420, hint: 'Drag the orange dot, or focus the map and use the arrow keys (Shift for bigger steps). Competitors are fictional.' });
  const axes = {
    tf: ['Traditional', 'Contemporary', 'Formal', 'Friendly'],
    pa: ['Premium price', 'Everyday price', 'Chain / mass', 'Local / independent']
  };
  const comps = {
    tf: [['Golden Crust (chain)', .55, .35], ['Le Petit Four', .2, .15], ['Mama Rosa’s', .15, .8], ['Daily Grind Café', .75, .75], ['SuperMart Bakery', .45, .5], ['Sourdough Lab', .85, .3]],
    pa: [['Golden Crust (chain)', .7, .15], ['Le Petit Four', .1, .7], ['Mama Rosa’s', .7, .8], ['Daily Grind Café', .55, .6], ['SuperMart Bakery', .95, .05], ['Sourdough Lab', .15, .85]]
  };
  const st = { ax: 'tf', me: { tf: [.5, .5], pa: [.5, .5] } };
  seg(F.controls, 'Axes', [['tf', 'Traditional–contemporary × formal–friendly'], ['pa', 'Price × chain–independent']], 'tf', v => { st.ax = v; draw(); });
  F.controls.append(h('p', { class: 'muted', style: 'font-size:.85rem' }, 'Place Ember & Oat where you want it to be perceived. Look for open space that customers would actually value.'));
  const P = 40, W = 340;
  const toXY = ([u, v]) => [P + u * W, P + v * W];
  let drag = false;
  const setFromEvt = e => { const r = F.svg.getBoundingClientRect(), sx = 420 / r.width; st.me[st.ax] = [clamp(((e.clientX - r.left) * sx - P) / W, 0, 1), clamp(((e.clientY - r.top) * sx - P) / W, 0, 1)]; draw(); };
  F.svg.addEventListener('pointerdown', e => { drag = true; F.svg.setPointerCapture(e.pointerId); setFromEvt(e); });
  F.svg.addEventListener('pointermove', e => { if (drag) setFromEvt(e); });
  F.svg.addEventListener('pointerup', () => { drag = false; });
  F.svg.addEventListener('keydown', e => { const d = e.shiftKey ? .1 : .02, m = st.me[st.ax]; const k = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[e.key]; if (!k) return; e.preventDefault(); st.me[st.ax] = [clamp(m[0] + k[0], 0, 1), clamp(m[1] + k[1], 0, 1)]; draw(); });
  F.svg.style.touchAction = 'none';
  function draw() {
    F.clear(); const s = F.svg, [l, r, t, b] = axes[st.ax];
    S('rect', { x: P, y: P, width: W, height: W, fill: '#fff', stroke: '#ccc' }, s);
    S('line', { x1: P + W / 2, x2: P + W / 2, y1: P, y2: P + W, stroke: '#999', 'stroke-dasharray': '4 4' }, s);
    S('line', { y1: P + W / 2, y2: P + W / 2, x1: P, x2: P + W, stroke: '#999', 'stroke-dasharray': '4 4' }, s);
    const lab = (x, y, tx, a = 'middle') => { const e = S('text', { x, y, 'text-anchor': a, 'font-size': 11, 'font-weight': 700, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); e.textContent = tx; };
    lab(P, P + W + 18, '← ' + l, 'start'); lab(P + W, P + W + 18, r + ' →', 'end'); lab(P + W / 2, P - 10, '↑ ' + t); lab(P + W / 2, P + W + 34, '↓ ' + b);
    let near = null;
    comps[st.ax].forEach(([n, u, v]) => {
      const [x, y] = toXY([u, v]); S('rect', { x: x - 6, y: y - 6, width: 12, height: 12, fill: '#3B2A20' }, s);
      const e = S('text', { x: x + 9, y: y + 4, 'font-size': 10, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); e.textContent = n;
      const d = Math.hypot(u - st.me[st.ax][0], v - st.me[st.ax][1]); if (!near || d < near[1]) near = [n, d];
    });
    const [mx, my] = toXY(st.me[st.ax]);
    S('circle', { cx: mx, cy: my, r: 9, fill: '#D9622B', stroke: '#111', 'stroke-width': 2 }, s);
    const e = S('text', { x: mx + 12, y: my - 10, 'font-size': 11, 'font-weight': 700, fill: '#111', 'font-family': 'Segoe UI,Arial' }, s); e.textContent = 'Ember & Oat';
    const [u, v] = st.me[st.ax], horiz = u < .4 ? l.toLowerCase() : u > .6 ? r.toLowerCase() : 'between ' + l.toLowerCase() + ' and ' + r.toLowerCase(), vert = v < .4 ? t.toLowerCase() : v > .6 ? b.toLowerCase() : 'between ' + t.toLowerCase() + ' and ' + b.toLowerCase();
    F.say(`<b>Ember & Oat: ${horiz}; ${vert}.</b> Nearest competitor: <b>${near[0]}</b> (${near[1] < .15 ? 'very close: customers may confuse you, so the identity must work hard to differ' : near[1] < .3 ? 'nearby: find one clear point of difference' : 'well separated: a distinct position, if customers actually want it'}). <span class="muted">A map simplifies. Choose axes that matter to customers (found through research), not just to designers, and test the position before designing to it.</span>`,
      'Positioning map with six fictional competitors and Ember & Oat.');
  }
  draw();
};

/* 2 · Positioning statement builder */
DEMOS.statement = root => {
  root.classList.add('demo');
  const fields = [['what', 'Offering (what you are)', 'neighborhood bakery'], ['how', 'Category / how you differ', 'bakery'], ['diff', 'The one difference that matters', 'bakes with grain from farms within 100 miles and teaches baking to neighbors'], ['who', 'For whom', 'families and workers in the Eastside'], ['why', 'Why it matters to them', 'who want good bread that keeps money in the area']];
  const key = k => `L:8-1:pos:${k}`;
  const vague = ['best', 'quality', 'innovative', 'unique', 'leading', 'solutions', 'passionate', 'world-class', 'premium', 'excellence', 'excellent', 'amazing', 'great', 'top', 'cutting-edge', 'synergy'];
  const form = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Positioning statement builder'));
  const out = h('div', { class: 'caption', 'aria-live': 'polite' });
  const inputs = {};
  fields.forEach(([k, l, ph]) => { const id = 'pos-' + k; const i = h('input', { type: 'text', id, placeholder: ph, value: Store.note(key(k)) || '', style: 'width:100%' }); i.oninput = () => { Store.setNote(key(k), i.value); draw(); }; inputs[k] = i; form.append(h('label', { for: id, style: 'display:block;margin-top:8px;font-size:.85rem' }, l), i); });
  form.append(h('button', { class: 'btn small', type: 'button', style: 'margin-top:10px', onclick: () => { fields.forEach(([k, , ph]) => { inputs[k].value = ph; Store.setNote(key(k), ph); }); draw(); } }, 'Fill with the Ember & Oat example'));
  const preview = h('blockquote', { style: 'margin:0;font-size:1.15rem;line-height:1.5' });
  root.append(h('div', { class: 'stage', style: 'display:block;padding:18px' }, preview), h('div', null, form, out, h('p', { class: 'hint' }, 'Saved in this browser. Based on the “onliness” statement format popularized by Marty Neumeier.')));
  function draw() {
    const v = k => inputs[k].value.trim() || `<span class="muted">[${fields.find(f => f[0] === k)[1].toLowerCase()}]</span>`;
    preview.innerHTML = `Our ${v('what')} is the only ${v('how')} that ${v('diff')}, for ${v('who')} ${v('why')}.`;
    const all = fields.map(([k]) => inputs[k].value).join(' ').toLowerCase();
    const found = vague.filter(w => new RegExp('\\b' + w + '\\b').test(all));
    const diffWords = inputs.diff.value.trim().split(/\s+/).filter(Boolean).length;
    const notes = [];
    if (found.length) notes.push(`✗ <b>Vague words:</b> ${found.join(', ')}. Every competitor claims these. Replace them with something you could prove.`);
    if (diffWords && diffWords < 4) notes.push('✗ <b>The difference is very short.</b> Can you say what makes it true?');
    if (!found.length && diffWords >= 4) notes.push('✓ Specific and checkable so far.');
    notes.push('<b>The real test:</b> could a competitor on your map say the same sentence truthfully? If yes, it isn’t a position yet. <span class="muted">A good statement guides design decisions (Lesson 8.1, Lecture 2); it is not a tagline to print.</span>');
    out.innerHTML = notes.join(' ');
  }
  draw();
};

/* 3 · Optical size matching */
DEMOS.sizematch = root => {
  const F = frame(root, 'Make them look the same size', { w: 520, hgt: 240, wide: true, hint: 'All three start at exactly the same height. Adjust until they look equal, then compare with a typical correction.' });
  const st = { c: 0, t: 0, guides: true };
  const rc = range(F.controls, { label: 'Circle extra size', min: 0, max: 12, step: .5, value: 0, fmt: v => '+' + v + '%', oninput: v => { st.c = v; draw(); } });
  const rt = range(F.controls, { label: 'Triangle extra size', min: 0, max: 30, step: 1, value: 0, fmt: v => '+' + v + '%', oninput: v => { st.t = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { st.c = 3; st.t = 12; rc.set(3); rt.set(12); draw(); } }, 'Show a typical correction'));
  row.append(h('button', { class: 'btn small', type: 'button', onclick: () => { st.c = 0; st.t = 0; rc.set(0); rt.set(0); draw(); } }, 'Reset'));
  toggle(row, 'Guides', true, v => { st.guides = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, H = 120, base = 180, top = base - H, cy = base - H / 2;
    S('rect', { x: 40, y: top, width: H, height: H, fill: '#111' }, s);
    const rC = H / 2 * (1 + st.c / 100); S('circle', { cx: 260, cy, r: rC, fill: '#111' }, s);
    const hT = H * (1 + st.t / 100), wT = hT * 1.1547 / 1.0; // equilateral-ish
    S('path', { d: `M${400} ${base + (hT - H) * .35 - hT} L${400 + wT / 2} ${base + (hT - H) * .35} L${400 - wT / 2} ${base + (hT - H) * .35} Z`, fill: '#111' }, s);
    if (st.guides) { [top, base].forEach(y => S('line', { x1: 20, x2: 500, y1: y, y2: y, stroke: '#2F7DE1', 'stroke-dasharray': '4 4' }, s)); }
    F.say(`Circle +${st.c}%, triangle +${st.t}%. Flat-edged shapes touch the guides along their whole edge; circles touch at one point and triangles at a point and an edge, so at equal measured size they look smaller. Designers enlarge them until they <i>look</i> equal: circles typically a few percent, pointed shapes more. <span class="muted">The “typical” values are a starting point, not a rule; the right amount depends on size, weight and context. The same principle gives round letters their overshoot (Module 3) and icon keylines their sizes (Module 7).</span>`,
      'A square, circle and triangle for optical size comparison.');
  }
  draw();
};

/* 4 · Lockups, versions and backgrounds */
function emberMark(g, x, y, size, { simple = false, fg = null } = {}) {
  const k = size / 100, c = fg || { sun: '#D9622B', ink: '#3B2A20' };
  const sun = fg || c.sun, ink = fg || c.ink;
  const m = S('g', { transform: `translate(${x} ${y}) scale(${k})` }, g);
  S('path', { d: 'M20 66A30 30 0 0 1 80 66Z', fill: sun }, m);
  S('rect', { x: 10, y: 70, width: 80, height: simple ? 9 : 6, fill: ink }, m);
  S('path', { d: 'M50 92V24', stroke: ink, 'stroke-width': simple ? 8 : 5, 'stroke-linecap': 'round', fill: 'none' }, m);
  const grains = simple ? [[30, 1]] : [[28, 1], [40, 1], [52, 1]];
  grains.forEach(([gy]) => [-1, 1].forEach(sd => S('ellipse', { cx: 50 + sd * (simple ? 10 : 8), cy: gy, rx: simple ? 9 : 7, ry: simple ? 5 : 4, transform: `rotate(${sd * -35} ${50 + sd * (simple ? 10 : 8)} ${gy})`, fill: ink }, m)));
}
DEMOS.lockup = root => {
  const F = frame(root, 'Lockups, versions and backgrounds', { w: 560, hgt: 300, wide: true, hint: 'Ember & Oat Bakery is a fictional client. Try every background with every color version.' });
  const st = { arr: 'horiz', ver: 'full', bg: 'paper', clear: true, resp: true };
  seg(F.controls, 'Lockup', [['horiz', 'Horizontal'], ['stack', 'Stacked'], ['mark', 'Mark only'], ['word', 'Wordmark only']], 'horiz', v => { st.arr = v; draw(); });
  seg(F.controls, 'Version', [['full', 'Full color'], ['one', 'One color'], ['rev', 'Reversed (white)']], 'full', v => { st.ver = v; draw(); });
  seg(F.controls, 'Background', [['paper', 'White'], ['cream', 'Brand cream'], ['dark', 'Dark brown'], ['orange', 'Brand orange'], ['busy', 'Busy photo-like']], 'paper', v => { st.bg = v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Clear space', true, v => { st.clear = v; draw(); });
  toggle(row, 'Simplify at small sizes', true, v => { st.resp = v; draw(); });
  const BG = { paper: '#FFFFFF', cream: '#F3E6C8', dark: '#3B2A20', orange: '#D9622B' };
  function draw() {
    F.clear(); const s = F.svg, id = 'bz' + Math.random().toString(36).slice(2, 6);
    if (st.bg === 'busy') { const p = S('pattern', { id, width: 26, height: 26, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(30)' }, S('defs', null, s)); S('rect', { width: 26, height: 26, fill: '#8C6F55' }, p); S('rect', { width: 13, height: 26, fill: '#C9A27A' }, p); S('circle', { cx: 6, cy: 6, r: 4, fill: '#E9D9BC' }, p); }
    S('rect', { width: 560, height: 300, fill: st.bg === 'busy' ? `url(#${id})` : BG[st.bg] }, s);
    const fg = st.ver === 'full' ? null : st.ver === 'one' ? '#3B2A20' : '#FFFFFF';
    const ink = fg || '#3B2A20';
    const word = (x, y, sz, anchor = 'start') => { const t = S('text', { x, y, 'text-anchor': anchor, 'font-size': sz, 'font-weight': 700, 'letter-spacing': sz * .06, fill: ink, 'font-family': 'Georgia, serif' }, s); t.textContent = 'EMBER & OAT'; const t2 = S('text', { x: anchor === 'middle' ? x : x + 2, y: y + sz * .62, 'text-anchor': anchor, 'font-size': sz * .36, 'letter-spacing': sz * .2, fill: ink, 'font-family': 'Segoe UI, Arial, sans-serif' }, s); t2.textContent = 'BAKERY'; };
    const M = 120, xUnit = M * .22; let box;
    if (st.arr === 'horiz') { emberMark(s, 40, 60, M, { fg }); word(175, 128, 40); box = [40, 64, 470, M - 8]; }
    if (st.arr === 'stack') { emberMark(s, 160, 22, M, { fg }); word(220, 172, 34, 'middle'); box = [100, 26, 240, 172]; }
    if (st.arr === 'mark') { emberMark(s, 160, 30, 160, { fg }); box = [170, 52, 140, 140]; }
    if (st.arr === 'word') { word(70, 130, 48); box = [70, 90, 350, 60]; }
    if (st.clear) S('rect', { x: box[0] - xUnit, y: box[1] - xUnit, width: box[2] + 2 * xUnit, height: box[3] + 2 * xUnit, fill: 'none', stroke: '#2F7DE1', 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }, s);
    // small-size strip
    const strip = S('g', null, s); S('rect', { x: 380, y: 222, width: 170, height: 70, fill: '#fff', stroke: '#ccc' }, strip);
    [[16, 392], [24, 420], [40, 456], [56, 494]].forEach(([px, x]) => emberMark(strip, x, 282 - px, px, { simple: st.resp && px <= 24 }));
    S('text', { x: 386, y: 236, 'font-size': 9, fill: '#555', 'font-family': 'Segoe UI,Arial' }, strip).textContent = '16 · 24 · 40 · 56 px';
    const notes = [];
    if (st.bg === 'busy') notes.push(st.ver === 'full' ? '✗ <b>Busy background:</b> full color gets lost. Use a one-color or reversed version, or place the logo on a solid panel.' : 'On a busy background, a single solid color holds up better, but check it at the real size.');
    else { const fgc = st.ver === 'full' ? '#3B2A20' : fg, r = ratio(fgc, BG[st.bg]); if (r < 3) notes.push(`✗ <b>Low contrast (${r.toFixed(1)}:1)</b> between the main ink and this background. ${st.ver === 'rev' ? 'Reversed versions are for dark grounds.' : 'Switch to the reversed version or a different ground.'}`); else notes.push(`✓ Main ink contrast ${r.toFixed(1)}:1 on this background.`); if (st.ver === 'full' && st.bg === 'orange') notes.push('✗ The orange sun disappears on the orange ground. Full-color marks need a rule about which backgrounds they may sit on.'); }
    notes.push(st.clear ? '<b>Clear space</b> (dashed) is measured with a unit from the mark itself, here about the height of the sun’s arc, so it scales with the logo.' : '');
    notes.push(st.resp ? 'At 16 and 24 px the simplified mark (one pair of grains, thicker strokes) stays readable.' : 'Without simplification, the three pairs of grains blur together at 16 and 24 px.');
    F.say(notes.join(' '), 'Ember & Oat logo lockup on a chosen background, with small-size tests.');
  }
  draw();
};
