/* Module 7 demos: sign sorting (Peirce), Isotype vs scaled icons, icon-family rules, pixel fitting */
'use strict';

/* Shared icon family on a 24-unit grid. Returns SVG markup (string) so it can be used in SVG and canvas. */
const ICON7 = {
  home: o => `<path d="M4 11.5L12 4.5L20 11.5" ${o.st}/><path d="M6 10V20H18V10" ${o.st} ${o.fillA}/><path d="M10 20V15H14V20" ${o.st}/>`,
  calendar: o => `<rect x="4" y="5.5" width="16" height="14.5" rx="${o.r}" ${o.st} ${o.fillA}/><path d="M4 10H20M8.5 3.5V7.5M15.5 3.5V7.5" ${o.st}/>`,
  chat: o => `<path d="M${3 + o.r} 5H${21 - o.r}Q21 5 21 ${5 + o.r}V${16 - o.r}Q21 16 ${21 - o.r} 16H11L6.5 20V16H${3 + o.r}Q3 16 3 ${16 - o.r}V${5 + o.r}Q3 5 ${3 + o.r} 5Z" ${o.st} ${o.fillA}/>`,
  pin: o => `<path d="M12 21C12 21 5 14.5 5 9.5A7 7 0 0 1 19 9.5C19 14.5 12 21 12 21Z" ${o.st} ${o.fillA}/><circle cx="12" cy="9.5" r="2.5" ${o.st}/>`,
  person: o => `<circle cx="12" cy="8" r="3.5" ${o.st} ${o.fillA}/><path d="M5 20C5 16 8 13.5 12 13.5S19 16 19 20" ${o.st}/>`,
  search: o => `<circle cx="10.5" cy="10.5" r="6" ${o.st} ${o.fillA}/><path d="M15 15L20 20" ${o.st}/>`
};
const ICON7_NAMES = { home: 'Home', calendar: 'Calendar', chat: 'Message', pin: 'Location', person: 'Person', search: 'Search' };
function icon7(name, { sw = 2, r = 2, cap = 'round', duo = false, color = '#111' } = {}) {
  const join = r > 0 ? 'round' : 'miter';
  const st = `fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="${cap}" stroke-linejoin="${join}"`;
  const fillA = duo ? `style="fill:${color};fill-opacity:.22"` : '';
  return ICON7[name]({ st, fillA, r: Math.min(r, 4) });
}

/* 1 · Sign sorting: icon, index or symbol? */
DEMOS.signsort = root => {
  root.classList.add('demo');
  const items = [
    { n: 'A house drawing meaning “home”', svg: icon7('home'), ok: ['icon'], why: 'It resembles a house: an icon in Peirce’s sense. (Used to mean a home <i>page</i>, it also becomes a learned convention.)' },
    { n: 'Footprints in mud', svg: '<path d="M7 18c-1.5 0-2-2-1.5-3.5S8 13 8.5 14.5 8.5 18 7 18ZM15 11c-1.5 0-2-2-1.5-3.5S16 6 16.5 7.5 16.5 11 15 11Z" fill="#111"/><circle cx="5.5" cy="12" r=".8" fill="#111"/><circle cx="7" cy="11.4" r=".8" fill="#111"/><circle cx="8.6" cy="12" r=".8" fill="#111"/><circle cx="13.5" cy="5" r=".8" fill="#111"/><circle cx="15" cy="4.4" r=".8" fill="#111"/><circle cx="16.6" cy="5" r=".8" fill="#111"/>', ok: ['index'], why: 'Footprints are physically caused by someone walking: an index.' },
    { n: 'A heart meaning “love”', svg: '<path d="M12 20S4 14.5 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11Z" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/>', ok: ['symbol'], why: 'The shape doesn’t look like an anatomical heart or like love; the meaning is a cultural convention: a symbol.' },
    { n: 'Smoke rising, meaning “fire”', svg: '<path d="M9 21c-2-3 2-4 0-7s2-4 0-7M15 21c-2-3 2-4 0-7s2-4 0-7" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/>', ok: ['index'], why: 'Smoke is caused by fire: an index. (A drawing of smoke is an icon of smoke, used as an index of fire.)' },
    { n: 'The $ sign meaning “money”', svg: '<text x="12" y="19" text-anchor="middle" font-size="18" font-weight="700" font-family="Segoe UI,Arial" fill="#111">$</text>', ok: ['symbol'], why: 'Nothing about $ resembles money; it is purely conventional: a symbol.' },
    { n: 'A floppy disk meaning “save”', svg: '<path d="M5 4H16L20 8V20H4V5Z" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M8 4V9H15V4M7 20V14H17V20" fill="none" stroke="#111" stroke-width="2"/>', ok: ['symbol', 'icon'], why: 'It was once an icon of the storage medium. For people who never used floppy disks, it now works as a learned symbol. Both answers are defensible; the meaning has shifted over time.' },
    { n: 'A magnifying glass meaning “search”', svg: icon7('search'), ok: ['symbol', 'icon'], why: 'It resembles a lens (icon), but “search” is a metaphor you learn on screens: in practice a symbol. Many interface “icons” are like this.' },
    { n: 'An arrow meaning “go this way”', svg: '<path d="M4 12H19M13 6L19 12L13 18" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>', ok: ['symbol'], why: 'Arrows are so common they feel natural, but they are a learned convention, and not one shared by every culture or every person: a symbol.' }
  ];
  const ans = items.map(() => null); let checked = false;
  const list = h('div', { class: 'grid two', style: 'gap:10px' });
  const out = h('div', { class: 'caption', 'aria-live': 'polite' });
  const controls = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Icon, index or symbol?'), h('p', { class: 'muted', style: 'font-size:.85rem' }, 'Classify each sign, then check. Some have more than one defensible answer.'));
  items.forEach((it, i) => {
    const card = h('div', { class: 'card', style: 'display:flex;gap:10px;align-items:flex-start' });
    const art = S('svg', { viewBox: '0 0 24 24', width: 48, height: 48, role: 'img', 'aria-label': it.n }); art.innerHTML = it.svg;
    const fb = h('div', { class: 'fb', style: 'font-size:.85rem;display:none' });
    const body = h('div', null, h('p', { style: 'margin:0 0 6px;font-weight:600' }, it.n));
    const g = h('div', { class: 'seg', role: 'group', 'aria-label': it.n });
    ['icon', 'index', 'symbol'].forEach(k => { const b = h('button', { type: 'button', 'aria-pressed': false }, k[0].toUpperCase() + k.slice(1)); b.onclick = () => { ans[i] = k; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (checked) show(); }; g.append(b); });
    body.append(g, fb); card.append(art, body); list.append(card); it.fb = fb;
  });
  const btn = h('button', { class: 'btn primary small', type: 'button', onclick: () => { checked = true; show(); } }, 'Check my answers');
  controls.append(btn);
  function show() {
    let score = 0;
    items.forEach((it, i) => { const good = ans[i] && it.ok.includes(ans[i]); if (good) score++; it.fb.className = 'fb ' + (good ? 'ok' : 'bad'); it.fb.style.display = ''; it.fb.innerHTML = (ans[i] ? (good ? '✓ ' : '✗ ') : '– Not answered. ') + it.why; });
    out.innerHTML = `<b>${score} of ${items.length}.</b> The lesson isn’t the score: most things we call “icons” on screens are really symbols that someone had to learn. That is why icon families need testing with real users and, usually, text labels.`;
  }
  root.append(h('div', { class: 'stage', style: 'display:block' }, list), h('div', null, controls, out));
};

/* 2 · Isotype vs scaled icon */
DEMOS.isotype = root => {
  const F = frame(root, 'Counting with pictures', { w: 540, hgt: 300, wide: true, hint: 'Fictional data: households attending a monthly repair café.' });
  const data = [['Jan', 12], ['Feb', 18], ['Mar', 30], ['Apr', 24]];
  const st = { mode: 'iso', unit: 3 };
  seg(F.controls, 'Chart type', [['iso', 'Isotype (repeat a unit)'], ['scaled', 'One scaled icon'], ['bar', 'Bar chart']], 'iso', v => { st.mode = v; draw(); });
  range(F.controls, { label: 'One figure equals…', min: 1, max: 6, value: 3, fmt: v => v + (v === 1 ? ' household' : ' households'), oninput: v => { st.unit = v; draw(); } });
  const fig = (g, x, y, sc, frac = 1, id) => {
    const grp = S('g', { transform: `translate(${x} ${y}) scale(${sc})` }, g);
    if (frac < 1) { const cp = S('clipPath', { id }, S('defs', null, grp)); S('rect', { x: 0, y: 0, width: 24 * frac, height: 24 }, cp); grp.setAttribute('clip-path', `url(#${id})`); }
    S('circle', { cx: 12, cy: 6, r: 4, fill: '#2F5DA8' }, grp); S('path', { d: 'M5 24V15Q5 11 9 11H15Q19 11 19 15V24Z', fill: '#2F5DA8' }, grp);
  };
  function draw() {
    F.clear(); const s = F.svg, rid = Math.random().toString(36).slice(2, 6);
    data.forEach(([m, v], i) => { const t = S('text', { x: 10, y: 60 + i * 62, 'font-size': 13, 'font-weight': 700, fill: '#111', 'font-family': 'Segoe UI,Arial' }, s); t.textContent = m; const n = S('text', { x: 50, y: 60 + i * 62, 'font-size': 12, fill: '#555', 'font-family': 'Segoe UI,Arial' }, s); n.textContent = v; });
    if (st.mode === 'iso') {
      const maxN = Math.max(...data.map(([, v]) => Math.ceil(v / st.unit))), sc = Math.min(1.3, 440 / (maxN * 26));
      data.forEach(([, v], i) => { const full = Math.floor(v / st.unit), rem = v / st.unit - full; for (let k = 0; k < full; k++) fig(s, 80 + k * 26 * sc, 38 + i * 62, sc); if (rem > .01) fig(s, 80 + full * 26 * sc, 38 + i * 62, sc, rem, 'p' + rid + i); });
      F.say(`<b>One figure = ${st.unit} household${st.unit > 1 ? 's' : ''}.</b> Quantity is shown by <i>counting</i>, the way Otto and Marie Neurath and Gerd Arntz designed Isotype: every figure is the same size, so comparisons stay honest. Partial figures show remainders. Too small a unit makes long, hard-to-count rows; too large loses detail.`, 'Isotype chart of attendance by month.');
    } else if (st.mode === 'scaled') {
      const max = 30; data.forEach(([, v], i) => fig(s, 80, 70 + i * 62 - 52 * v / max, 2.2 * v / max));
      const r = data[2][1] / data[0][1];
      F.say(`<b>Misleading.</b> Each figure’s <i>height</i> matches the data, but readers judge <i>area</i>. March is ${r.toFixed(1)}× January in the data, yet its figure covers about ${(r * r).toFixed(1)}× the area. Scaled pictograms exaggerate differences; this is one of the most common chart distortions (see Pater, “Misinformation Graphics”).`, 'Scaled pictogram chart of attendance by month.');
    } else {
      data.forEach(([, v], i) => S('rect', { x: 80, y: 44 + i * 62, width: v * 13, height: 22, fill: '#2F5DA8' }, s));
      F.say('<b>A plain bar chart</b> is the most precise for comparison. Isotype trades a little precision for warmth and memorability: people are counted as people. Choose by audience and purpose.', 'Bar chart of attendance by month.');
    }
  }
  draw();
};

/* 3 · Icon family rules */
DEMOS.iconfamily = root => {
  const F = frame(root, 'Icon family rules', { w: 540, hgt: 260, wide: true, hint: 'Change one rule at a time. Then turn on “Break the rules” and find the icons that don’t belong.' });
  const st = { sw: 2, r: 2, cap: 'round', duo: false, keys: false, broken: false };
  range(F.controls, { label: 'Stroke weight (on a 24-unit grid)', min: 1, max: 3, step: .5, value: 2, fmt: v => v + ' px', oninput: v => { st.sw = v; draw(); } });
  range(F.controls, { label: 'Corner radius', min: 0, max: 4, step: .5, value: 2, fmt: v => v + ' px', oninput: v => { st.r = v; draw(); } });
  seg(F.controls, 'Stroke ends (caps)', [['round', 'Round'], ['butt', 'Flat'], ['square', 'Projecting']], 'round', v => { st.cap = v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Duotone fill', false, v => { st.duo = v; draw(); });
  toggle(row, 'Keyline grid', false, v => { st.keys = v; draw(); });
  toggle(row, 'Break the rules', false, v => { st.broken = v; draw(); });
  function draw() {
    F.clear(); const s = F.svg, names = Object.keys(ICON7);
    names.forEach((n, i) => {
      const x = 14 + (i % 3) * 178, y = 14 + Math.floor(i / 3) * 122, sc = 4;
      const g = S('g', { transform: `translate(${x + 40} ${y}) scale(${sc})` }, s);
      S('rect', { width: 24, height: 24, fill: '#fff', stroke: '#ddd', 'stroke-width': .25 }, g);
      if (st.keys) {
        const k = S('g', { fill: 'none', stroke: '#E1302F', 'stroke-width': .15, opacity: .8 }, g);
        S('rect', { x: 2, y: 2, width: 20, height: 20 }, k); S('rect', { x: 4, y: 4, width: 16, height: 16 }, k); S('circle', { cx: 12, cy: 12, r: 10 }, k);
        for (let j = 1; j < 24; j++) { S('line', { x1: j, x2: j, y1: 0, y2: 24, stroke: '#2F7DE1', 'stroke-width': .04 }, k); S('line', { y1: j, y2: j, x1: 0, x2: 24, stroke: '#2F7DE1', 'stroke-width': .04 }, k); }
      }
      let o = { sw: st.sw, r: st.r, cap: st.cap, duo: st.duo }, extra = '';
      if (st.broken && n === 'chat') { o = { ...o, sw: st.sw + 1, r: 0, cap: 'butt' }; }
      if (st.broken && n === 'person') extra = 'scale(1.18) translate(-1.8 -1.8)';
      if (st.broken && n === 'search') o = { ...o, duo: !st.duo };
      const ig = S('g', extra ? { transform: extra } : null, g); ig.innerHTML = icon7(n, o);
      const t = S('text', { x: x + 88, y: y + 112, 'text-anchor': 'middle', 'font-size': 12, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s); t.textContent = ICON7_NAMES[n];
    });
    const spec = `Grid 24 × 24, 2 px padding · stroke ${st.sw} px · corner radius ${st.r} px · ${st.cap === 'butt' ? 'flat' : st.cap === 'square' ? 'projecting' : 'round'} caps · ${st.r > 0 ? 'round' : 'mitered'} joins · ${st.duo ? 'duotone 22% fill' : 'outline only'}`;
    F.say(`<b>Family spec:</b> ${spec}. ${st.broken ? '<b>Rule breaks:</b> Message uses a heavier stroke, sharp corners and flat caps; Person is drawn larger than the others; Search switches fill style. Did you spot all three? Each one makes the icon look like it came from a different set.' : 'Write rules like these down; they let several designers draw icons that look like one family.'} ${st.sw < 1.5 ? '<span class="muted">Thin strokes look elegant large but may disappear at 16 px (next demo).</span>' : ''}`,
      'Six icons drawn with shared family rules.');
  }
  draw();
};

/* 4 · Pixel fitting at small sizes */
DEMOS.pixelfit = root => {
  root.classList.add('demo');
  const st = { icon: 'calendar', sw: 2, offset: false };
  const stage = h('div', { class: 'stage', style: 'display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end;justify-content:center;padding:14px' });
  const controls = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Pixel fitting at real sizes'));
  const caption = h('div', { class: 'caption', 'aria-live': 'polite' });
  seg(controls, 'Icon', Object.keys(ICON7).map(k => [k, ICON7_NAMES[k]]), 'calendar', v => { st.icon = v; draw(); });
  range(controls, { label: 'Stroke weight at 24 px', min: 1, max: 3, step: .5, value: 2, fmt: v => v + ' px', oninput: v => { st.sw = v; draw(); } });
  toggle(controls, 'Shift artwork half a pixel', false, v => { st.offset = v; draw(); });
  root.append(stage, h('div', null, controls, caption, h('p', { class: 'hint' }, 'Each icon is rendered at its true pixel size, then enlarged so you can see the pixels. The small copy beside it is actual size.')));
  const sizes = [16, 24, 48];
  function draw() {
    stage.innerHTML = '';
    let blurScore = 0, pending = sizes.length;
    sizes.forEach(px => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 24 24"><g transform="translate(${st.offset ? .5 * 24 / px : 0} ${st.offset ? .5 * 24 / px : 0})">${icon7(st.icon, { sw: st.sw, r: 2 })}</g></svg>`;
      const img = new Image(), cv = h('canvas', { width: px, height: px, style: `width:${px * (px === 48 ? 2 : px === 24 ? 4 : 6)}px;height:auto;image-rendering:pixelated;background:#fff;border:1px solid #ccc` });
      const actual = h('canvas', { width: px, height: px, style: 'background:#fff;border:1px solid #eee', 'aria-hidden': 'true' });
      img.onload = () => {
        [cv, actual].forEach(c => c.getContext('2d').drawImage(img, 0, 0));
        const d = cv.getContext('2d').getImageData(0, 0, px, px).data; let partial = 0, ink = 0;
        for (let i = 3; i < d.length; i += 4) { if (d[i] > 10) { ink++; if (d[i] < 230) partial++; } }
        blurScore += ink ? partial / ink : 0;
        if (--pending === 0) report(blurScore / sizes.length);
      };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      stage.append(h('figure', { style: 'margin:0;text-align:center' }, cv, h('figcaption', { style: 'font-size:.8rem' }, h('span', null, `${px} px `), actual)));
    });
  }
  function report(blur) {
    const strokeAt16 = st.sw * 16 / 24;
    caption.innerHTML = `<b>${Math.round(blur * 100)}% of the inked pixels are partly transparent</b> (soft gray edges). ${st.offset ? 'Shifting by half a pixel puts straight edges between pixels, so they blur into two gray rows. Snap shapes to whole pixels (Illustrator: View &gt; Pixel Preview and “Align to Pixel Grid”).' : 'Straight edges that land on whole pixels stay crisp; curves and diagonals always soften a little (anti-aliasing).'} At 16 px a ${st.sw} px stroke becomes about ${strokeAt16.toFixed(2)} px${strokeAt16 < 1.2 ? ', too thin to render solidly. Many icon sets draw a separate, simplified 16 px version.' : '.'} <span class="muted">Test every icon at the sizes it will really be used.</span>`;
  }
  draw();
};
