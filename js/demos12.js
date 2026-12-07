/* Module 12 demos: creative brief builder, tone dials, one campaign across formats, export & handoff planner,
   feedback triage + revision log. The Maple Street Tenants Association campaign is fictional. */
'use strict';

/* 1 · Creative brief builder (saved in this browser; printable) */
DEMOS.brief = root => {
  root.classList.add('demo');
  const F = [
    ['problem', 'Problem: what needs to change?', 'Many Maple Street tenants don’t know the city’s new rent rules, so they accept illegal increases.'],
    ['audience', 'Audience: who, specifically?', 'Renters in the 40 buildings on and around Maple Street, many of them Spanish-speaking families and older residents.'],
    ['insight', 'Insight: what do they believe or feel that we can work with?', 'Tenants fear that complaining will get them evicted, because they’ve seen it happen to neighbors.'],
    ['message', 'Single-minded message: one sentence', 'You have rights, and you don’t have to use them alone.'],
    ['tone', 'Tone: three words', 'Warm, direct, collective'],
    ['deliver', 'Deliverables', 'Poster, two social formats, a web hero, a bilingual flyer, editable templates for volunteers.'],
    ['constraints', 'Constraints: budget, time, rules', 'No budget for paid ads; must photocopy well; English and Spanish; ready in three weeks.'],
    ['channels', 'Channels & ownership: where will it live, and who controls those channels?', 'Building lobbies, the library, a group text list, and the association’s own website; social platforms as a bonus, not the base.']
  ];
  const key = k => `L:12-1:brief:${k}`, inputs = {};
  const VAGUE = ['everyone', 'all people', 'the public', 'awareness', 'engaging', 'modern', 'clean', 'impactful', 'innovative', 'pop', 'edgy', 'best', 'quality'];
  const form = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Creative brief builder'));
  F.forEach(([k, l, ph]) => { const id = 'cb-' + k; const i = h('textarea', { id, rows: 2, placeholder: ph, style: 'width:100%' }); i.value = Store.note(key(k)) || ''; i.oninput = () => { Store.setNote(key(k), i.value); draw(); }; inputs[k] = i; form.append(h('label', { for: id, style: 'display:block;margin-top:8px;font-size:.85rem' }, l), i); });
  form.append(h('div', { class: 'row', style: 'margin-top:10px' },
    h('button', { class: 'btn small', type: 'button', onclick: () => { F.forEach(([k, , ph]) => { inputs[k].value = ph; Store.setNote(key(k), ph); }); draw(); } }, 'Fill with the Maple Street example'),
    h('button', { class: 'btn small', type: 'button', onclick: () => printBrief('Creative brief', `<h1>Creative brief</h1>${F.map(([k, l]) => `<h2>${esc(l)}</h2><p>${esc(inputs[k].value) || '—'}</p>`).join('')}`) }, '🖨 Print the brief')));
  const preview = h('div', { class: 'stage', style: 'display:block;padding:18px;background:#fff;color:#222;font-size:.92rem' });
  const out = h('div', { class: 'caption', 'aria-live': 'polite' });
  root.append(preview, h('div', null, form, out, h('p', { class: 'hint' }, 'Saved in this browser. The example is fictional.')));
  function draw() {
    const v = k => inputs[k].value.trim();
    preview.innerHTML = `<div style="font:700 1.2rem Georgia,serif;margin-bottom:6px">Creative brief</div>` + F.map(([k, l]) => `<div style="margin:6px 0"><div style="font:700 .72rem Segoe UI,Arial;letter-spacing:.06em;text-transform:uppercase;color:#7A5A44">${esc(l.split(':')[0])}</div><div>${esc(v(k)) || '<span style="color:#999">—</span>'}</div></div>`).join('');
    const n = [], all = F.map(([k]) => v(k)).join(' ').toLowerCase();
    const filled = F.filter(([k]) => v(k)).length;
    n.push(`<b>${filled} of ${F.length} sections filled.</b>`);
    const msgW = v('message').split(/\s+/).filter(Boolean).length;
    if (msgW > 15) n.push(`✗ The message is ${msgW} words. A single-minded message usually fits in one breath; if it needs “and also,” it’s two messages.`);
    else if (msgW) n.push('✓ The message is short enough to be single-minded.');
    if (v('message') && /\b(and|also|plus)\b/i.test(v('message')) && msgW > 10) n.push('Check whether “and” is joining two separate messages.');
    const vg = VAGUE.filter(w => new RegExp('\\b' + w + '\\b').test(all));
    if (vg.length) n.push(`✗ <b>Vague words:</b> ${vg.join(', ')}. Replace them with something you could see or test.`);
    if (v('audience') && /\b(everyone|all|anyone)\b/i.test(v('audience'))) n.push('✗ “Everyone” is not an audience. Who first?');
    if (v('insight') && !/\b(because|but|so|fear|believe|feel|think|worry|want)\b/i.test(v('insight'))) n.push('An insight usually says what people believe or feel, and why. Is this a fact about them, or a truth they’d recognize?');
    const tw = v('tone').split(/[,;]+|\s+and\s+/).map(s => s.trim()).filter(Boolean);
    if (v('tone') && tw.length !== 3) n.push(`Tone has ${tw.length} word${tw.length === 1 ? '' : 's'}; three gives enough direction without blurring.`);
    if (!v('channels')) n.push('Add <b>channels and ownership</b>: a campaign that lives only on one platform disappears if the platform changes its rules (Mosco, Fuchs).');
    n.push('<span class="muted">A brief is an agreement. Write it with the client or community, and judge every design against it, not against taste.</span>');
    out.innerHTML = n.join(' ');
  }
  draw();
};

/* 2 · Tone dials: turning adjectives into visual decisions */
DEMOS.tonedial = root => {
  const F = frame(root, 'Tone dials: from words to visual decisions', { w: 300, hgt: 420, hint: 'One poster for a fictional tenants’ campaign. Every dial changes several decisions at once, as art direction does.' });
  const st = { urgent: 30, friendly: 60, hand: 20, loud: 50 };
  range(F.controls, { label: 'Calm ↔ Urgent', min: 0, max: 100, value: 30, oninput: v => { st.urgent = v; draw(); } });
  range(F.controls, { label: 'Formal ↔ Friendly', min: 0, max: 100, value: 60, oninput: v => { st.friendly = v; draw(); } });
  range(F.controls, { label: 'Polished ↔ Handmade', min: 0, max: 100, value: 20, oninput: v => { st.hand = v; draw(); } });
  range(F.controls, { label: 'Quiet ↔ Loud', min: 0, max: 100, value: 50, oninput: v => { st.loud = v; draw(); } });
  const uid = 'td' + Math.random().toString(36).slice(2, 6);
  function draw() {
    F.clear(); const s = F.svg, u = st.urgent / 100, f = st.friendly / 100, hm = st.hand / 100, l = st.loud / 100;
    const defs = S('defs', null, s);
    const flt = S('filter', { id: uid }, defs); S('feTurbulence', { type: 'fractalNoise', baseFrequency: .05, numOctaves: 2, result: 'n' }, flt); S('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: hm * 5 }, flt);
    const bg = u > .6 ? '#1E1A17' : mix('#F3E6C8', '#FFFFFF', 1 - u * .6), ink = u > .6 ? '#FFFFFF' : '#3B2A20', acc = u > .6 ? '#FF6A2A' : mix('#7FA38A', '#D9622B', u / .6);
    S('rect', { width: 300, height: 420, fill: bg }, s);
    const g = S('g', hm > .05 ? { filter: `url(#${uid})` } : null, s);
    const margin = 34 - l * 18; let R = 40 + l * 70, hsz = 26 + l * 18 + u * 6;
    const dsz = 11 - l * 1.5;
    for (let k = 0; k < 20; k++) { const y0t = Math.max(margin + 2 * R + 4 + hsz + 10, 210); if (y0t + 2.2 * hsz + 26 + dsz + 5 + 4 <= 388) break; R *= .92; hsz *= .97; }
    // motif: house in a circle (shape language follows formal/friendly)
    const cx = f > .5 ? 300 - margin - R * .7 : 150, cy = margin + R + 4;
    if (f > .5) S('circle', { cx, cy, r: R, fill: acc }, g); else S('rect', { x: cx - R, y: cy - R, width: R * 2, height: R * 2, fill: acc }, g);
    const hs = R * .9;
    S('path', { d: `M${cx - hs / 2} ${cy + hs * .05} L${cx} ${cy - hs * .45} L${cx + hs / 2} ${cy + hs * .05} V${cy + hs * .45} H${cx - hs / 2} Z`, fill: u > .6 ? '#1E1A17' : bg, 'stroke-linejoin': f > .5 ? 'round' : 'miter', stroke: u > .6 ? '#1E1A17' : bg, 'stroke-width': f > .5 ? 6 : 0 }, g);
    // headline
    const serif = f < .45, fam = serif ? 'Georgia, serif' : 'Segoe UI, Arial, sans-serif', caps = f < .45 || u > .7;
    const words = caps ? ['KNOW', 'YOUR', 'RIGHTS' + (u > .8 ? '!' : '')] : ['Know', 'your', 'rights' + (u > .8 ? '!' : '')];
    const anchor = f < .45 ? 'middle' : 'start', hx = anchor === 'middle' ? 150 : margin, y0 = Math.max(cy + R + hsz + 10, 210);
    const ht = S('g', u > .5 ? { transform: `rotate(${-(u - .5) * 8} ${hx} ${y0})` } : null, g);
    words.forEach((w, i) => { const t = S('text', { x: hx, y: y0 + i * hsz * .95, 'text-anchor': anchor, 'font-size': hsz, 'font-weight': u > .4 || l > .6 ? 800 : 600, fill: ink, 'font-family': fam, 'letter-spacing': caps ? hsz * .02 : 0 }, ht); t.textContent = w; });
    if (hm > .4) S('path', { d: `M${hx - (anchor === 'middle' ? 70 : 0)} ${y0 + 2.2 * hsz + 4} q40 ${-6 * hm} 80 0 t70 2`, stroke: acc, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, g);
    // details
    const dy = y0 + 2.2 * hsz + 26;
    ['Free tenant clinic · Saturdays 10–1', 'Maple Street Library'].forEach((t, i) => { const e = S('text', { x: hx, y: dy + i * (dsz + 5), 'text-anchor': anchor, 'font-size': dsz, fill: ink, 'font-family': 'Segoe UI, Arial, sans-serif', opacity: .9 }, g); e.textContent = t; });
    S('rect', { x: 0, y: 392, width: 300, height: 28, fill: u > .6 ? acc : '#3B2A20' }, s);
    S('text', { x: 150, y: 410, 'text-anchor': 'middle', 'font-size': 9, 'letter-spacing': 2, fill: '#fff', 'font-family': 'Segoe UI,Arial', 'font-weight': 700 }, s).textContent = 'MAPLE STREET TENANTS ASSOCIATION';
    const words3 = [u < .35 ? 'calm' : u > .65 ? 'urgent' : 'steady', f < .35 ? 'formal' : f > .65 ? 'friendly' : 'approachable', hm > .6 ? 'handmade' : hm < .3 ? 'polished' : 'crafted', l > .65 ? 'loud' : l < .35 ? 'quiet' : 'confident'];
    const n = [`<b>This poster reads as:</b> ${words3.join(', ')}.`];
    n.push(`Decisions changed: ${u > .6 ? 'dark ground and hot accent, tilted headline' : 'light ground and softer accent'}; ${serif ? 'serif capitals, centered, square motif' : 'sans serif, sentence case, flush left, round motif'}; ${hm > .05 ? 'rough edges' + (hm > .4 ? ' and a hand-drawn underline' : '') : 'clean edges'}; margins ${Math.round(margin)} px and a ${Math.round(R * 2)} px motif.`);
    if (u > .7 && l < .3) n.push('✗ <b>Mixed signals:</b> urgent but quiet. Tension can be deliberate, but say so in the brief.');
    if (u > .8) n.push('Urgency can motivate, and it can also feed the fear the brief identified. Does it serve these tenants?');
    n.push('<span class="muted">Mood boards and tone words only help when they turn into decisions like these that the whole team can apply. The mappings here are common tendencies, not rules.</span>');
    F.say(n.join(' '), `Campaign poster reading as ${words3.join(', ')}.`);
  }
  draw();
};

/* 3 · One campaign across formats */
DEMOS.campaign = root => {
  const F = frame(root, 'One campaign, five formats', { w: 760, hgt: 430, wide: true, hint: 'Same key visual, five formats. Proportions are true; sizes are scaled to fit.' });
  const st = { mode: 'scale', safe: true, thumb: true };
  seg(F.controls, 'Adaptation', [['scale', 'Scale and crop the poster'], ['recompose', 'Recompose for each format']], 'scale', v => { st.mode = v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Show safe zones', true, v => { st.safe = v; draw(); });
  toggle(row, 'Feed thumbnail test', true, v => { st.thumb = v; draw(); });
  const FMT = [['poster', 'Poster 11 × 17 in', 11, 17], ['square', 'Social post 1:1', 1, 1], ['story', 'Story 9:16', 9, 16], ['hero', 'Web hero 12:5', 12, 5], ['flyer', 'Flyer 8.5 × 11 in', 8.5, 11]];
  const BASE = [264, 408];
  function poster(g) { // the original key visual, designed at 264 × 408
    S('rect', { width: 264, height: 408, fill: '#F3E6C8' }, g);
    S('circle', { cx: 186, cy: 118, r: 86, fill: '#D9622B' }, g);
    S('path', { d: 'M150 125 L186 85 L222 125 V160 H150 Z', fill: '#F3E6C8' }, g);
    ['Know', 'your', 'rights'].forEach((w, i) => S('text', { x: 20, y: 250 + i * 42, 'font-size': 44, 'font-weight': 800, fill: '#3B2A20', 'font-family': 'Segoe UI,Arial' }, g).textContent = w);
    S('text', { x: 20, y: 358, 'font-size': 12, fill: '#3B2A20', 'font-family': 'Segoe UI,Arial' }, g).textContent = 'Free tenant clinic · Saturdays 10–1';
    S('rect', { y: 380, width: 264, height: 28, fill: '#3B2A20' }, g);
    S('text', { x: 132, y: 398, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700, 'letter-spacing': 2, fill: '#fff', 'font-family': 'Segoe UI,Arial' }, g).textContent = 'MAPLE STREET TENANTS';
  }
  function recompose(g, w, hh, kind) {
    S('rect', { width: w, height: hh, fill: '#F3E6C8' }, g);
    const m = Math.min(w, hh) * .07, land = w / hh > 1.6, tall = hh / w > 1.5;
    const top = kind === 'story' ? hh * .14 : m, bot = kind === 'story' ? hh * .2 : m;
    let R, cx, cy, hs, hx, hy, ss;
    if (land) { R = hh * .36; cx = w - m - R; cy = hh / 2; hs = hh * .2; hx = m * 1.4; hy = hh * .36; ss = Math.max(hh * .065, 8); }
    else if (tall) { R = w * .32; cx = w / 2 + w * .12; cy = top + R; hs = w * .17; hx = m; hy = cy + R + hs * 1.1; ss = w * .055; }
    else { R = Math.min(w, hh) * .3; cx = w - m - R; cy = m + R; hs = Math.min(w, hh) * .14; hx = m; hy = hh * .62; ss = Math.min(w, hh) * .045; }
    S('circle', { cx, cy, r: R, fill: '#D9622B' }, g);
    const k = R / 86; S('path', { d: `M${cx - 36 * k} ${cy + 7 * k} L${cx} ${cy - 33 * k} L${cx + 36 * k} ${cy + 7 * k} V${cy + 42 * k} H${cx - 36 * k} Z`, fill: '#F3E6C8' }, g);
    const lines = land ? ['Know your', 'rights'] : ['Know', 'your', 'rights'];
    lines.forEach((t, i) => S('text', { x: hx, y: hy + i * hs * .98, 'font-size': hs, 'font-weight': 800, fill: '#3B2A20', 'font-family': 'Segoe UI,Arial' }, g).textContent = t);
    S('text', { x: hx, y: hy + lines.length * hs * .98 + ss * .6, 'font-size': ss, fill: '#3B2A20', 'font-family': 'Segoe UI,Arial' }, g).textContent = 'Free tenant clinic · Sat 10–1';
    const fh = Math.max(hh * .06, 10); S('rect', { y: hh - (kind === 'story' ? bot : 0) - fh, width: w, height: fh, fill: '#3B2A20' }, g);
    S('text', { x: w / 2, y: hh - (kind === 'story' ? bot : 0) - fh * .32, 'text-anchor': 'middle', 'font-size': fh * .45, 'font-weight': 700, 'letter-spacing': 1, fill: '#fff', 'font-family': 'Segoe UI,Arial' }, g).textContent = 'MAPLE STREET TENANTS';
  }
  function draw() {
    F.clear(); const s = F.svg, defs = S('defs', null, s); S('rect', { width: 760, height: 430, fill: '#EDEAE5' }, s);
    const slots = { poster: [14, 30, 150], square: [180, 30, 170], story: [366, 30, 165], hero: [482, 30, 264], flyer: [180, 240, 140] };
    const issues = [];
    FMT.forEach(([k, label, aw, ah]) => {
      const [x, y, size] = slots[k], w = aw >= ah ? size : size * aw / ah, hh = aw >= ah ? size * ah / aw : size;
      const cid = 'cp' + Math.random().toString(36).slice(2, 7); S('rect', { width: w, height: hh }, S('clipPath', { id: cid }, defs));
      const g = S('g', { transform: `translate(${x} ${y})` }, s), inner = S('g', { 'clip-path': `url(#${cid})` }, g);
      if (st.mode === 'scale' || k === 'poster') {
        const sc = Math.max(w / BASE[0], hh / BASE[1]), ox = (w - BASE[0] * sc) / 2, oy = (hh - BASE[1] * sc) / 2;
        poster(S('g', { transform: `translate(${ox} ${oy}) scale(${sc})` }, inner));
        const vis = (bx, by, bw, bh) => ox + bx * sc >= -1 && oy + by * sc >= -1 && ox + (bx + bw) * sc <= w + 1 && oy + (by + bh) * sc <= hh + 1;
        if (k !== 'poster') {
          if (!vis(18, 212, 140, 132)) issues.push(`${label}: headline cut off`);
          if (!vis(130, 40, 120, 150)) issues.push(`${label}: motif cropped`);
          if (!vis(62, 380, 140, 28)) issues.push(`${label}: organization name lost`);
          if (k === 'story' && st.safe && oy + 250 * sc < hh * .14) issues.push(`${label}: text under the top UI`);
        }
      } else recompose(inner, w, hh, k);
      S('rect', { width: w, height: hh, fill: 'none', stroke: '#999' }, g);
      if (st.safe && k === 'story') { S('rect', { width: w, height: hh * .14, fill: '#2F7DE1', opacity: .18 }, g); S('rect', { y: hh * .8, width: w, height: hh * .2, fill: '#2F7DE1', opacity: .18 }, g); S('text', { x: w / 2, y: hh * .08, 'text-anchor': 'middle', 'font-size': 8, fill: '#1d4f91', 'font-family': 'Segoe UI,Arial' }, g).textContent = 'app interface'; }
      S('text', { x: 0, y: hh + 13, 'font-size': 10, fill: '#333', 'font-family': 'Segoe UI,Arial' }, g).textContent = label;
    });
    if (st.thumb) {
      const g = S('g', { transform: 'translate(366 340)' }, s), cid = 'ct' + Math.random().toString(36).slice(2, 7), T = 56;
      S('rect', { width: T, height: T }, S('clipPath', { id: cid }, defs));
      const inner = S('g', { 'clip-path': `url(#${cid})` }, g);
      if (st.mode === 'scale') { const sc = Math.max(T / 264, T / 408); poster(S('g', { transform: `translate(0 ${(T - 408 * sc) / 2}) scale(${sc})` }, inner)); } else recompose(inner, T, T, 'square');
      S('rect', { width: T, height: T, fill: 'none', stroke: '#999' }, g);
      S('text', { x: T + 8, y: 18, 'font-size': 10, fill: '#333', 'font-family': 'Segoe UI,Arial' }, g).textContent = 'Feed thumbnail (about as small as it appears in a grid)';
      S('text', { x: T + 8, y: 32, 'font-size': 10, fill: '#555', 'font-family': 'Segoe UI,Arial' }, g).textContent = 'Can you still read the headline?';
    }
    const n = [];
    if (st.mode === 'scale') n.push(`✗ <b>Scale and crop:</b> ${issues.length ? issues.join('; ') + '.' : 'nothing lost.'} The detail line also shrinks to a size nobody can read on a phone.`);
    else n.push('✓ <b>Recomposed:</b> the same parts (circle-and-house motif, three-word headline, color, footer) are rearranged for each shape. The headline gets bigger relative to the format as formats get smaller, and the story keeps text out of the zones covered by the app’s interface.');
    n.push('<b>What stays fixed</b> is what makes it one campaign: motif, colors, headline wording and type, footer. <b>What flexes</b>: layout, crop and scale. Write both lists into the style guide.');
    n.push('<span class="muted">Safe zones vary by platform and change over time; check current guidance before exporting.</span>');
    F.say(n.join(' '), st.mode === 'scale' ? 'Poster scaled and cropped into five formats.' : 'Campaign recomposed for five formats.');
  }
  draw();
};

/* 4 · Export & handoff planner */
DEMOS.handoff = root => {
  root.classList.add('demo');
  const D = [
    ['poster', 'Poster, 11 × 17 in (print shop)', '11 × 17 in + 0.125 in bleed', 'CMYK (or as the printer asks)', 'PDF/X-4, images 300 ppi', 'pdf', 'Ask the printer for their specs first. Outline or embed fonts; include crop marks.'],
    ['flyer', 'Flyer, Letter (home/office printers)', '8.5 × 11 in, no bleed, 0.25 in margins', 'RGB or grayscale', 'Tagged PDF + a black-and-white version', 'pdf', 'Most office printers can’t print to the edge. Test a photocopy.'],
    ['post', 'Social post', '1080 × 1080 px (or 1080 × 1350 portrait)', 'sRGB', 'PNG for flat graphics, JPG for photos', 'png', 'Write alt text and put key information in the caption too.'],
    ['story', 'Story / vertical video frame', '1080 × 1920 px', 'sRGB', 'PNG or JPG', 'png', 'Keep text out of roughly the top 14% and bottom 20%.'],
    ['hero', 'Website hero image', '1920 × 800 px (and 960 × 400 for small screens)', 'sRGB', 'WebP or JPG for photos; SVG for flat vector art', 'webp', 'Put headlines in live HTML text, not in the image, so they can be read, translated and resized.'],
    ['email', 'Email header', '600 px wide (export 1200 px for sharp screens)', 'sRGB', 'JPG or PNG under about 200 KB', 'jpg', 'Many email apps block images: the email must make sense without it.'],
    ['template', 'Editable template for volunteers', 'Same formats as above', '—', 'IDML / Canva / Google Slides, with free fonts', 'zip', 'Lock the parts that shouldn’t change; label the parts that should. Include a one-page “how to use.”']
  ];
  const st = { sel: new Set(['poster', 'post', 'story', 'template']), slug: 'mst-rights', ver: 1 };
  const form = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Export & handoff planner'));
  D.forEach(([k, l]) => { const id = 'ho-' + k; const c = h('input', { type: 'checkbox', id }); c.checked = st.sel.has(k); c.onchange = () => { c.checked ? st.sel.add(k) : st.sel.delete(k); draw(); }; form.append(h('div', null, c, h('label', { for: id, style: 'margin-left:6px;font-size:.88rem' }, l))); });
  const slug = h('input', { type: 'text', id: 'ho-slug', value: st.slug, style: 'width:100%' }); slug.oninput = () => { st.slug = slug.value; draw(); };
  const ver = h('input', { type: 'number', id: 'ho-ver', value: 1, min: 1, max: 99, style: 'width:5em' }); ver.oninput = () => { st.ver = +ver.value || 1; draw(); };
  form.append(h('label', { for: 'ho-slug', style: 'display:block;margin-top:10px;font-size:.85rem' }, 'Project short name (for file names)'), slug, h('label', { for: 'ho-ver', style: 'display:block;margin-top:6px;font-size:.85rem' }, 'Version'), ver);
  const out = h('div', { class: 'stage', style: 'display:block;padding:14px;background:var(--surface)' });
  const note = h('div', { class: 'caption', 'aria-live': 'polite' });
  root.append(out, h('div', null, form, note, h('p', { class: 'hint' }, 'Common sizes at the time of writing. Platforms change their specs, so check before exporting. Not saved.')));
  function draw() {
    const clean = st.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'project', vv = String(st.ver).padStart(2, '0');
    const rows = D.filter(([k]) => st.sel.has(k));
    out.innerHTML = rows.length ? `<div class="tablewrap"><table style="width:100%;font-size:.8rem"><tr><th>Deliverable</th><th>Size</th><th>Color</th><th>Format</th><th>File name</th></tr>${rows.map(([k, l, sz, col, fmt, ext, tip]) => `<tr><td><b>${esc(l)}</b><br><span class="muted">${esc(tip)}</span></td><td>${esc(sz)}</td><td>${esc(col)}</td><td>${esc(fmt)}</td><td><code>${clean}_${k}_v${vv}.${ext}</code></td></tr>`).join('')}</table></div>` : '<p class="muted">Choose deliverables.</p>';
    const n = [];
    if (clean !== st.slug.trim()) n.push(`File names use <code>${clean}</code>: lowercase, hyphens, no spaces, which works on every system and website.`);
    n.push('Name files by project, format and version, never “final_FINAL2.” Keep one handoff folder: <code>/print</code>, <code>/digital</code>, <code>/source</code>, <code>/fonts-and-licenses</code>, <code>/templates</code>.');
    if (st.sel.has('template')) n.push('✓ <b>Templates</b> let the community keep the campaign going after you leave. Say clearly what license the work is under (for example a Creative Commons license) and who may change it.');
    else n.push('Without editable templates, every new flyer needs you. Is that what the organization wants?');
    note.innerHTML = n.join(' ');
  }
  draw();
};

/* 5 · Feedback triage and revision log (saved in this browser) */
DEMOS.revlog = root => {
  root.classList.add('demo');
  const KEY = 'L:12-2:revlog', SRC = ['Community member', 'Client / organizer', 'Peer designer', 'Self-critique'], TYPE = ['Observed problem', 'Preference', 'Question', 'Out of scope'], ACT = ['Change it', 'Test with more people', 'Keep, and explain why'];
  let data; try { data = JSON.parse(Store.note(KEY) || '') } catch (e) { data = null; } data = data || [];
  const save = () => Store.setNote(KEY, JSON.stringify(data));
  const txt = h('textarea', { id: 'rl-t', rows: 2, style: 'width:100%', placeholder: 'e.g. “I didn’t see the date until you pointed to it.”' });
  const sel = (id, arr) => h('select', { id, style: 'width:100%' }, arr.map((a, i) => h('option', { value: i }, a)));
  const sS = sel('rl-s', SRC), sT = sel('rl-y', TYPE), sA = sel('rl-a', ACT), why = h('input', { type: 'text', id: 'rl-w', style: 'width:100%', placeholder: 'What will you change, or why not?' });
  const form = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Feedback triage & revision log'),
    h('label', { for: 'rl-t', style: 'display:block;font-size:.85rem' }, 'Feedback (in their words)'), txt,
    h('label', { for: 'rl-s', style: 'display:block;font-size:.85rem;margin-top:6px' }, 'From'), sS,
    h('label', { for: 'rl-y', style: 'display:block;font-size:.85rem;margin-top:6px' }, 'Kind of feedback'), sT,
    h('label', { for: 'rl-a', style: 'display:block;font-size:.85rem;margin-top:6px' }, 'Decision'), sA,
    h('label', { for: 'rl-w', style: 'display:block;font-size:.85rem;margin-top:6px' }, 'Change made / reason'), why,
    h('div', { class: 'row', style: 'margin-top:10px' },
      h('button', { class: 'btn small', type: 'button', onclick: () => { if (!txt.value.trim()) { txt.focus(); return; } data.push({ t: txt.value.trim(), s: +sS.value, y: +sT.value, a: +sA.value, w: why.value.trim() }); txt.value = ''; why.value = ''; save(); draw(); } }, 'Add to log'),
      h('button', { class: 'btn small', type: 'button', onclick: () => { data = [{ t: 'I didn’t see the date until you pointed to it.', s: 0, y: 0, a: 0, w: 'Moved date up under the headline, 2× larger.' }, { t: 'Can it be blue? I like blue.', s: 1, y: 1, a: 2, w: 'Kept orange: it is the association’s color and stands out in lobbies.' }, { t: 'Is the clinic free for people without papers?', s: 0, y: 2, a: 0, w: 'Added “Free for all tenants. No ID needed.” in both languages.' }, { t: 'Headline kerning between “K” and “n” is loose.', s: 2, y: 0, a: 0, w: 'Kerned −20.' }, { t: 'Spanish text looks like an afterthought.', s: 0, y: 0, a: 0, w: 'Switched to side-by-side layout with equal sizes.' }, { t: 'Could we also promote the summer picnic?', s: 1, y: 3, a: 2, w: 'Separate piece; one message per poster.' }]; save(); draw(); } }, 'Load a fictional example'),
      h('button', { class: 'btn small', type: 'button', onclick: () => { data = []; save(); draw(); } }, 'Clear log')));
  const out = h('div', { class: 'stage', style: 'display:block;padding:14px;background:var(--surface)' }), note = h('div', { class: 'caption', 'aria-live': 'polite' });
  root.append(out, h('div', null, form, note, h('p', { class: 'hint' }, 'Saved in this browser. Copy the table into your process book.')));
  function draw() {
    out.innerHTML = data.length ? `<div class="tablewrap"><table style="width:100%;font-size:.8rem"><tr><th>#</th><th>Feedback</th><th>From</th><th>Kind</th><th>Decision</th><th>Change / reason</th><th></th></tr>${data.map((d, i) => `<tr><td>${i + 1}</td><td>“${esc(d.t)}”</td><td>${SRC[d.s]}</td><td>${TYPE[d.y]}</td><td>${ACT[d.a]}</td><td>${esc(d.w) || '<span class="muted">—</span>'}</td><td><button class="btn small" type="button" data-del="${i}" aria-label="Delete item ${i + 1}">✕</button></td></tr>`).join('')}</table></div>` : '<p class="muted">No feedback logged yet.</p>';
    out.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { data.splice(+b.dataset.del, 1); save(); draw(); });
    const n = [], cnt = f => data.filter(f).length;
    if (data.length) {
      n.push(`<b>${data.length} items:</b> ${cnt(d => d.a === 0)} changes, ${cnt(d => d.a === 1)} to test, ${cnt(d => d.a === 2)} kept with reasons.`);
      const obsComm = cnt(d => d.s === 0 && d.y === 0), obsChanged = cnt(d => d.s === 0 && d.y === 0 && d.a === 0);
      if (obsComm) n.push(`${obsChanged} of ${obsComm} problems observed by community members were acted on.${obsChanged < obsComm ? ' The people the campaign is for usually deserve the most weight on whether it works.' : ''}`);
      if (cnt(d => d.y === 1 && d.a === 0) > cnt(d => d.y === 0 && d.a === 0)) n.push('✗ More preferences than observed problems led to changes. Check that you’re fixing what doesn’t work, not just what someone dislikes.');
      if (cnt(d => d.a === 2 && !d.w)) n.push('✗ Some “keep” decisions have no reason. Explain each one: it’s how you’ll present them back.');
    } else n.push('Log every piece of feedback, in the person’s words, then decide what to do with it.');
    n.push('<span class="muted">Observed problems (“I couldn’t find the date”) are evidence. Preferences (“make it blue”) are data about taste. Questions often reveal missing information.</span>');
    note.innerHTML = n.join(' ');
  }
  draw();
};
