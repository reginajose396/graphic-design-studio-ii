/* Module 11 demos: readable text under low-vision simulation, bilingual flyer layouts, plain-language checker,
   form redesign, honest charts (lie factor) and accessible button states.
   The Maple Street Tenants Association, its flyer and all data are fictional. */
'use strict';

function htmlStage(F, style = '') {
  const d = h('div', { style: 'width:100%;max-width:760px;' + style, role: 'img' });
  F.svg.replaceWith(d); return d;
}
const esc11 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* 1 · Readable text, and a rough low-vision simulation */
DEMOS.lowvision = root => {
  const F = frame(root, 'Readable text for more people', { wide: true, hint: 'The simulations are rough approximations. They can’t show what any one person sees; they help you find weak spots.' });
  const box = htmlStage(F, 'padding:22px 26px;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.15);transition:filter .2s');
  const PAIRS = { ink: ['#1F1F1F', '#FFFFFF', 'Near-black on white'], gray: ['#767676', '#FFFFFF', 'Mid gray on white'], light: ['#A0A0A0', '#FFFFFF', 'Light gray on white'], brand: ['#FFFFFF', '#D9622B', 'White on orange'], cream: ['#3B2A20', '#F3E6C8', 'Brown on cream'] };
  const st = { size: 16, bold: false, lh: 1.5, track: 0, measure: 65, caps: false, pair: 'ink', sim: 'none' };
  range(F.controls, { label: 'Text size', min: 10, max: 28, value: 16, fmt: v => v + ' px', oninput: v => { st.size = v; draw(); } });
  range(F.controls, { label: 'Line height', min: 1, max: 2, step: .05, value: 1.5, fmt: v => (+v).toFixed(2), oninput: v => { st.lh = v; draw(); } });
  range(F.controls, { label: 'Letter spacing', min: -.05, max: .15, step: .01, value: 0, fmt: v => (+v).toFixed(2) + ' em', oninput: v => { st.track = v; draw(); } });
  range(F.controls, { label: 'Line length (measure)', min: 25, max: 110, value: 65, fmt: v => v + ' characters', oninput: v => { st.measure = v; draw(); } });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Bold', false, v => { st.bold = v; draw(); });
  toggle(row, 'ALL CAPS', false, v => { st.caps = v; draw(); });
  seg(F.controls, 'Colors', Object.entries(PAIRS).map(([k, p]) => [k, p[2]]), 'ink', v => { st.pair = v; draw(); });
  seg(F.controls, 'Simulate', [['none', 'Off'], ['blur', 'Blurred vision'], ['haze', 'Low contrast / glare'], ['gray', 'Grayscale print']], 'none', v => { st.sim = v; draw(); });
  const TEXT = ['Rent going up?', 'The Maple Street Tenants Association meets every second Thursday at the library. Bring your lease and any letters from your landlord. Volunteers will help you understand your rights, and we will plan together what to do next. Childcare and food are free. The room is wheelchair accessible, and interpretation is available in Spanish.'];
  function draw() {
    const [fg, bg] = PAIRS[st.pair];
    box.style.background = bg; box.style.color = fg;
    box.style.filter = { none: 'none', blur: 'blur(1.6px)', haze: 'contrast(.45) brightness(1.18)', gray: 'grayscale(1)' }[st.sim];
    const tt = st.caps ? 'uppercase' : 'none';
    box.innerHTML = `<div style="font:700 ${Math.round(st.size * 1.6)}px/1.2 Segoe UI,Arial,sans-serif;margin:0 0 .5em;text-transform:${tt}">${TEXT[0]}</div>
<p style="margin:0;max-width:${st.measure}ch;font-family:Segoe UI,Arial,sans-serif;font-size:${st.size}px;line-height:${st.lh};letter-spacing:${st.track}em;font-weight:${st.bold ? 700 : 400};text-transform:${tt}">${TEXT[1]}</p>`;
    box.setAttribute('aria-label', 'Sample flyer text: ' + TEXT.join(' '));
    const r = ratio(fg, bg), large = st.size >= 24 || (st.size >= 18.66 && st.bold), need = large ? 3 : 4.5, n = [];
    n.push(`${r >= need ? '✓' : '✗'} <b>Contrast ${r.toFixed(1)}:1</b> (${large ? 'large' : 'normal'} text needs ${need}:1 for WCAG AA${r >= (large ? 4.5 : 7) ? '; this also meets AAA' : ''}).`);
    n.push(st.size < 14 ? '✗ <b>Small text.</b> WCAG sets no minimum size, but under about 14 px on screen (or 9 pt in print) many readers struggle, especially older ones.' : '✓ Comfortable size for body text.');
    n.push(st.lh < 1.3 ? '✗ <b>Tight leading:</b> lines crowd each other. Around 1.4–1.6 is common for body text; WCAG also expects layouts to survive readers setting 1.5 themselves.' : '✓ Line height leaves room between lines.');
    n.push(st.measure > 85 ? '✗ <b>Long lines:</b> the eye loses its place returning to the next line.' : st.measure < 35 ? '✗ <b>Very short lines:</b> constant returns and many hyphens break up reading.' : '✓ Line length in the comfortable 45–75 character range (a guideline, not a rule).');
    if (st.track < -.01) n.push('✗ <b>Negative letter spacing</b> merges letters, which is harder for low-vision and dyslexic readers.');
    if (st.caps) n.push('✗ <b>All caps</b> removes word shapes (ascenders and descenders). Fine for a short label; slow for paragraphs.');
    if (st.sim !== 'none') n.push(`<b>Simulation:</b> ${{ blur: 'reduced sharpness. Small, light and thin text fails first.', haze: 'reduced contrast, as with cataracts, glare or a dim room. Pairs that barely pass become hard to read.', gray: 'how the flyer photocopies. Colors that differ only in hue turn into the same gray.' }[st.sim]}`);
    F.say(n.join(' '), 'Sample flyer text with adjustable typography.');
  }
  draw();
};

/* 2 · Bilingual flyer: equal standing for both languages */
DEMOS.bilingual = root => {
  const F = frame(root, 'Bilingual flyer: equal standing', { wide: true, hint: 'Fictional flyer. The Spanish was written for this course; for a real flyer, ask a fluent speaker from the community to write or review it.' });
  const stage = htmlStage(F, 'display:flex;justify-content:center');
  const EN = { h: 'Tenants’ Meeting', s: 'Know your rights before the rent goes up', p: 'Maple Street Library, Room B', x: 'Free childcare and food · Wheelchair accessible' };
  const ES = { h: 'Reunión de inquilinos', s: 'Conozca sus derechos antes de que suba el alquiler', p: 'Biblioteca de Maple Street, Sala B', x: 'Cuidado de niños y comida gratis · Accesible en silla de ruedas' };
  const WHEN = 'May 14 · 6:30 pm', WHEN_ES = '14 de mayo · 6:30 pm';
  const st = { mode: 'side', cue: 'color', gray: false };
  seg(F.controls, 'Layout', [['foot', 'Translation as a footnote'], ['side', 'Side by side'], ['stack', 'Stacked halves'], ['pair', 'Paired lines']], 'side', v => { st.mode = v; draw(); });
  seg(F.controls, 'How the languages are told apart', [['color', 'Color only'], ['cues', 'Color + position + label']], 'color', v => { st.cue = v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Grayscale photocopy', false, v => { st.gray = v; draw(); });
  function draw() {
    const cES = '#9A3E16', ink = '#3B2A20', cues = st.cue === 'cues';
    const lab = l => cues ? `<span style="display:inline-block;font:700 10px/1 Segoe UI,Arial;letter-spacing:.08em;border:1.5px solid currentColor;border-radius:3px;padding:2px 4px;margin-bottom:4px">${l}</span><br>` : '';
    const block = (t, col, sz = 1, when) => `<div style="color:${col}">${lab(t === EN ? 'ENGLISH' : 'ESPAÑOL')}<div style="font:800 ${26 * sz}px/1.1 Georgia,serif">${t.h}</div><div style="font:600 ${14 * sz}px/1.3 Segoe UI,Arial;margin:6px 0">${t.s}</div>${when ? `<div style="font:700 ${15 * sz}px/1.3 Segoe UI,Arial">${when}</div>` : ''}<div style="font:400 ${12 * sz}px/1.4 Segoe UI,Arial">${t.p}<br>${t.x}</div></div>`;
    let body = '';
    if (st.mode === 'foot') body = block(EN, ink, 1.15, WHEN) + `<div style="margin-top:auto;border-top:1px solid #bbb;padding-top:6px;font:400 8px/1.3 Segoe UI,Arial;color:${cES}">${lab('ESPAÑOL')}${ES.h}. ${ES.s}. ${WHEN_ES}. ${ES.p}. ${ES.x}.</div>`;
    if (st.mode === 'side') body = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;${cues ? 'border-bottom:2px solid ' + ink + ';padding-bottom:10px' : ''}">${block(EN, ink, .8, WHEN)}${block(ES, cES, .8, WHEN_ES)}</div>`;
    if (st.mode === 'stack') body = block(EN, ink, .9, WHEN) + `<hr style="border:0;border-top:2px ${cues ? 'solid' : 'dotted'} ${ink};margin:12px 0;width:100%">` + block(ES, cES, .9, WHEN_ES);
    if (st.mode === 'pair') body = `<div style="color:${ink}">${cues ? lab('ENGLISH / ESPAÑOL') : ''}<div style="font:800 24px/1.1 Georgia,serif">${EN.h}</div><div style="font:800 24px/1.1 Georgia,serif;color:${cES}">${ES.h}</div>
<div style="font:600 13px/1.3 Segoe UI,Arial;margin-top:8px">${EN.s}</div><div style="font:600 13px/1.3 Segoe UI,Arial;color:${cES}">${ES.s}</div>
<div style="font:800 22px/1.2 Segoe UI,Arial;margin:12px 0;border:2px solid ${ink};padding:6px;text-align:center">May 14 · 14 de mayo<br>6:30 pm</div>
<div style="font:400 12px/1.4 Segoe UI,Arial">${EN.p}</div><div style="font:400 12px/1.4 Segoe UI,Arial;color:${cES}">${ES.p}</div>
<div style="font:400 12px/1.4 Segoe UI,Arial;margin-top:6px">${EN.x}</div><div style="font:400 12px/1.4 Segoe UI,Arial;color:${cES}">${ES.x}</div></div>`;
    stage.innerHTML = `<div style="width:340px;min-height:440px;background:#F3E6C8;padding:22px;display:flex;flex-direction:column;box-shadow:0 1px 3px rgba(0,0,0,.2);filter:${st.gray ? 'grayscale(1)' : 'none'}">${body}<div style="margin-top:auto;padding-top:10px;font:700 10px/1 Segoe UI,Arial;color:${ink};letter-spacing:.1em">MAPLE STREET TENANTS ASSOCIATION</div></div>`;
    stage.setAttribute('aria-label', `Bilingual flyer, layout: ${st.mode}.`);
    const n = [];
    n.push({ foot: '✗ <b>Unequal standing.</b> Spanish is tiny and last, so it reads as an afterthought, and the people it is for get the message that they are too.', side: '✓ <b>Equal standing:</b> same sizes and the same hierarchy in two columns. Spanish runs longer (often 15–30% more text than English), so give it the room.', stack: '✓ <b>Equal standing:</b> each language gets a full half with the same hierarchy. Works well for posters read from a distance.', pair: '✓ <b>Paired lines:</b> each English line is followed by its Spanish line at the same size. The time is set once, and the date is spelled out in both languages: “5/14” means May 14 in the U.S. but reads as day 5, month 14 in most Spanish-speaking countries.' }[st.mode]);
    n.push(cues ? '✓ Languages are distinguished by <b>position and label</b> as well as color, so they still separate in a photocopy or for color-blind readers.' : '✗ Languages are told apart by <b>color only</b>. Switch on the grayscale photocopy and see whether you can still find yours.');
    const rES = ratio(cES, '#F3E6C8');
    n.push(`${rES >= 4.5 ? '✓' : '✗'} Rust on cream: ${rES.toFixed(1)}:1; brown on cream: ${ratio(ink, '#F3E6C8').toFixed(1)}:1.${st.mode === 'foot' ? ' At 8 px, even a passing ratio doesn’t make text readable.' : ''}`);
    n.push('<span class="muted">Which language goes first is a choice too: in some communities, the majority language of the readers should lead.</span>');
    F.say(n.join(' '), 'Bilingual flyer layout analysis.');
  }
  draw();
};

/* 3 · Plain-language checker */
DEMOS.plainlang = root => {
  root.classList.add('demo');
  const BEFORE = 'Pursuant to the requirements set forth herein, all applicants shall remit the completed application, together with documentation verifying household income for the preceding twelve-month period, prior to the commencement of the review process. Applications that are deemed incomplete will be returned and may not be considered for the current funding cycle.';
  const AFTER = 'Send us your application and proof of your household income for the last 12 months. We need both before we can review your application. If something is missing, we will send it back to you, and you may miss this round of funding.';
  const JARGON = ['pursuant', 'herein', 'set forth', 'aforementioned', 'utilize', 'commence', 'commencement', 'terminate', 'remit', 'in accordance with', 'prior to', 'subsequent', 'deemed', 'shall', 'notwithstanding', 'residing', 'dwelling unit', 'applicant', 'applicants', 'documentation', 'verifying', 'preceding', 'heretofore', 'endeavor', 'facilitate'];
  const ta = h('textarea', { id: 'pl-text', rows: 7, style: 'width:100%' }); ta.value = BEFORE;
  const prev = h('div', { class: 'stage', style: 'display:block;padding:16px;background:#fff;font:1rem/1.6 Georgia,serif;color:#222' });
  const note = h('div', { class: 'caption', 'aria-live': 'polite' });
  const form = h('div', { class: 'controls' }, h('p', { class: 'title' }, 'Plain-language checker'), h('label', { for: 'pl-text', style: 'display:block;font-size:.85rem' }, 'Paste or write text (not saved)'), ta,
    h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn small', type: 'button', onclick: () => { ta.value = BEFORE; draw(); } }, 'Load the bureaucratic version'), h('button', { class: 'btn small', type: 'button', onclick: () => { ta.value = AFTER; draw(); } }, 'Load the plain version')));
  root.append(prev, h('div', null, form, note, h('p', { class: 'hint' }, 'Both sample texts were written for this course. The checker uses simple rules and a standard formula; it only measures surface features.')));
  ta.addEventListener('input', () => draw());
  const syl = w => { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (!w) return 0; if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, ''); const m = w.match(/[aeiouy]{1,2}/g); return Math.max(1, m ? m.length : 1); };
  function draw() {
    const text = ta.value.trim(), sents = text.split(/(?<=[.!?])\s+/).filter(s => /\w/.test(s)), words = text.match(/[A-Za-z0-9’']+/g) || [];
    const W = words.length, Sn = Math.max(1, sents.length), sy = words.reduce((a, w) => a + syl(w), 0), long = words.filter(w => syl(w) >= 3).length;
    const grade = W ? .39 * (W / Sn) + 11.8 * (sy / W) - 15.59 : 0;
    const passive = (text.match(/\b(?:is|are|was|were|be|been|being)\s+(?:\w+ly\s+)?\w+ed\b/gi) || []).length;
    const jfound = JARGON.filter(j => new RegExp('\\b' + j + '\\b', 'i').test(text));
    let html = esc11(text);
    jfound.forEach(j => { html = html.replace(new RegExp('\\b(' + j + ')\\b', 'gi'), '<mark title="jargon">$1</mark>'); });
    html = html.replace(/\b((?:is|are|was|were|be|been|being)\s+(?:\w+ly\s+)?\w+ed)\b/gi, '<u title="possible passive voice">$1</u>');
    prev.innerHTML = html || '<span class="muted">Type some text.</span>';
    const longS = sents.filter(s => (s.match(/[A-Za-z0-9’']+/g) || []).length > 25).length;
    const n = [];
    n.push(`<b>${W} words, ${sents.length} sentence${sents.length === 1 ? '' : 's'}</b>, average ${(W / Sn).toFixed(1)} words per sentence. Estimated reading grade (Flesch–Kincaid): <b>${Math.max(0, grade).toFixed(1)}</b>.`);
    n.push(grade > 10 ? '✗ Hard for many adults. Public materials often aim for about grade 6–8.' : '✓ Within reach of most adult readers.');
    if (longS) n.push(`✗ ${longS} sentence${longS === 1 ? ' is' : 's are'} over 25 words. Split them.`);
    if (jfound.length) n.push(`✗ <b>Jargon</b> (highlighted): ${jfound.join(', ')}.`);
    if (passive) n.push(`<b>Possible passive voice</b> (underlined): ${passive}. Passive hides who does what; “we will send it back” is clearer than “will be returned.”`);
    n.push(`${Math.round(long / Math.max(1, W) * 100)}% of words have three or more syllables. <span class="muted">Formulas count syllables and sentence length; they can’t tell whether text is clear, accurate or kind. Test with real readers from the community.</span>`);
    note.innerHTML = n.join(' ');
  }
  draw();
};

/* 4 · Form redesign: fix the form, then try to submit it */
DEMOS.formfix = root => {
  const F = frame(root, 'Fix the form', { wide: true, hint: 'A fictional rental-assistance form. Turn on each fix, then try submitting it empty.' });
  const stage = htmlStage(F, 'display:flex;justify-content:center');
  const FIX = [['labels', 'Visible labels (not placeholders)'], ['plain', 'Plain-language questions'], ['group', 'Grouped with headings'], ['req', 'Required/optional said in words'], ['width', 'Field widths match answers'], ['errors', 'Specific error messages']];
  const st = { labels: false, plain: false, group: false, req: false, width: false, errors: false, submitted: false };
  const row = h('div', { class: 'row', style: 'flex-wrap:wrap' }); F.controls.append(row);
  FIX.forEach(([k, l]) => toggle(row, l, false, v => { st[k] = v; draw(); }));
  const row2 = h('div', { class: 'row', style: 'margin-top:8px' }); F.controls.append(row2);
  row2.append(h('button', { class: 'btn small', type: 'button', onclick: () => { st.submitted = true; draw(); } }, 'Try submitting it empty'), h('button', { class: 'btn small', type: 'button', onclick: () => { st.submitted = false; draw(); } }, 'Clear errors'));
  const Q = [
    { id: 'name', sec: 'About you', jar: 'Applicant nomenclature (surname, given)', pl: 'Full name', w: '100%', req: true, err: 'Enter your full name.' },
    { id: 'dob', sec: 'About you', jar: 'DOB (MMDDYYYY)', pl: 'Date of birth', hint: 'For example, 03/15/1980', w: '9em', req: true, err: 'Enter your date of birth, for example 03/15/1980.' },
    { id: 'hh', sec: 'Your home', jar: 'Total number of persons residing within the dwelling unit', pl: 'How many people live in your home, including you?', w: '4em', req: true, err: 'Enter how many people live in your home. Count yourself.' },
    { id: 'zip', sec: 'Your home', jar: 'Postal code', pl: 'ZIP code', w: '6em', req: true, err: 'Enter a 5-digit ZIP code.' },
    { id: 'tel', sec: 'Contact', jar: 'Contact telephone', pl: 'Phone number', w: '11em', req: false }
  ];
  function draw() {
    let html = '', lastSec = '';
    const errs = st.submitted ? Q.filter(q => q.req) : [];
    if (st.submitted) html += st.errors
      ? `<div role="alert" style="border:2px solid #B3261E;border-radius:6px;padding:8px 10px;margin-bottom:12px;background:#FDECEA;color:#5c1410"><b>⚠ There are ${errs.length} problems with this form</b><ul style="margin:4px 0 0 18px;padding:0">${errs.map(q => `<li>${q.err}</li>`).join('')}</ul></div>`
      : `<div style="color:#E02020;font-size:.8rem;margin-bottom:8px">Error: invalid input</div>`;
    Q.forEach(q => {
      if (st.group && q.sec !== lastSec) { html += `<h4 style="margin:${lastSec ? 16 : 0}px 0 6px;font:700 1rem Georgia,serif;border-bottom:1px solid #ccc;padding-bottom:3px">${q.sec}</h4>`; lastSec = q.sec; }
      const text = st.plain ? q.pl : q.jar, hint = st.plain && q.hint ? q.hint : '', bad = errs.includes(q);
      const reqTxt = st.req ? (q.req ? '' : ' <span style="font-weight:400;color:#555">(optional)</span>') : (q.req ? ' <span style="color:#E02020">*</span>' : '');
      const id = 'ff-' + q.id + '-' + root.dataset.uid;
      html += `<div style="margin:0 0 ${st.group ? 10 : 6}px">`;
      if (st.labels) html += `<label for="${id}" style="display:block;font:600 .9rem Segoe UI,Arial">${text}${reqTxt}</label>${hint ? `<div style="font-size:.8rem;color:#555">${hint}</div>` : ''}`;
      if (bad && st.errors) html += `<div style="color:#B3261E;font:600 .82rem Segoe UI,Arial">⚠ ${q.err}</div>`;
      html += `<input id="${id}" ${st.labels ? '' : `placeholder="${esc11(text)}${q.req && !st.req ? ' *' : ''}" aria-label="${esc11(text)}"`} style="width:${st.width ? q.w : '100%'};max-width:100%;padding:6px 8px;font:1rem Segoe UI,Arial;border:${bad ? (st.errors ? '3px solid #B3261E' : '1px solid #E02020') : '1px solid #888'};border-radius:4px;box-sizing:border-box"></div>`;
    });
    html += `<button type="button" style="margin-top:8px;padding:8px 16px;font:600 1rem Segoe UI,Arial;background:#3B2A20;color:#fff;border:0;border-radius:4px">Submit</button>`;
    stage.innerHTML = `<form onsubmit="return false" style="width:380px;background:#fff;padding:18px;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.2);color:#222">${st.group ? '' : '<div style="font:700 1.05rem Georgia,serif;margin-bottom:8px">Rental assistance application</div>'}${st.group ? '<div style="font:700 1.15rem Georgia,serif;margin-bottom:10px">Apply for rental help</div>' : ''}${html}</form>`;
    stage.removeAttribute('role');
    const fixed = FIX.filter(([k]) => st[k]).length, n = [];
    n.push(`<b>${fixed} of ${FIX.length} fixes on.</b>`);
    if (!st.labels) n.push('✗ <b>Placeholder labels</b> vanish as soon as someone types, so people forget what the field was for; light placeholder text also tends to fail contrast.');
    if (!st.plain) n.push('✗ <b>Jargon</b> (“nomenclature,” “dwelling unit”) shuts out readers with less schooling, less English or less energy that day.');
    if (!st.req) n.push('✗ A red asterisk relies on <b>color and a convention</b>. Saying “(optional)” in words works for everyone.');
    if (!st.width) n.push('Field widths that match the answer (short for ZIP, longer for names) quietly tell people what to type.');
    if (st.submitted) n.push(st.errors ? '✓ <b>Errors</b> are listed at the top and next to each field, say how to fix them, and use an icon and border weight, not just red.' : '✗ <b>“Error: invalid input”</b> in red with a thin red border: which field? What’s wrong? Invisible to many color-blind users.');
    if (fixed === FIX.length) n.push('✓ <b>Much better.</b> Now test it with the people who will fill it in; that’s where the real problems show up.');
    n.push('<span class="muted">Pater’s “Form Fail” (<i>The Politics of Design</i>, ~p. 173) shows how forms decide who gets help. In the social model, a confusing form is the barrier, not the person.</span>');
    F.say(n.join(' '), 'Rental assistance form with adjustable fixes.');
  }
  root.dataset.uid = Math.random().toString(36).slice(2, 6);
  draw();
};

/* 5 · Honest chart: baselines, pictograms and the lie factor */
DEMOS.honestchart = root => {
  const F = frame(root, 'Honest chart: baselines, pictograms and the lie factor', { w: 560, hgt: 320, wide: true, hint: 'The rent figures are fictional, invented for this exercise.' });
  const YRS = [2020, 2021, 2022, 2023, 2024, 2025], V = [1180, 1215, 1260, 1310, 1370, 1420];
  const st = { base: 0, type: 'bar', pict: 'area', src: true };
  range(F.controls, { label: 'Vertical axis starts at', min: 0, max: 1150, step: 50, value: 0, fmt: v => '$' + v, oninput: v => { st.base = v; draw(); } });
  seg(F.controls, 'Chart', [['bar', 'Bars'], ['pict', 'Pictogram (houses)']], 'bar', v => { st.type = v; draw(); });
  seg(F.controls, 'Pictogram scaling', [['area', 'Scale height and width'], ['units', 'Count stacked units']], 'area', v => { st.pict = v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Show source line', true, v => { st.src = v; draw(); });
  const house = (g, x, y, w, hh, fill) => S('path', { d: `M${x} ${y + hh * .4} L${x + w / 2} ${y} L${x + w} ${y + hh * .4} V${y + hh} H${x} Z`, fill }, g);
  function draw() {
    F.clear(); const s = F.svg; S('rect', { width: 560, height: 320, fill: '#fff' }, s);
    S('text', { x: 20, y: 26, 'font-size': 15, 'font-weight': 700, fill: '#222', 'font-family': 'Georgia,serif' }, s).textContent = 'Average monthly rent, Maple Street (fictional)';
    const X0 = 70, Y0 = 270, Hmax = 210, top = 1500, b = st.base, sc = v => (v - b) / (top - b) * Hmax;
    // axis + ticks
    S('line', { x1: X0, x2: 540, y1: Y0, y2: Y0, stroke: '#333' }, s); S('line', { x1: X0, x2: X0, y1: Y0, y2: Y0 - Hmax, stroke: '#333' }, s);
    for (let t = Math.ceil(b / 250) * 250; t <= top; t += 250) { const y = Y0 - sc(t); S('line', { x1: X0 - 4, x2: 540, y1: y, y2: y, stroke: '#eee' }, s); S('text', { x: X0 - 8, y: y + 4, 'text-anchor': 'end', 'font-size': 10, fill: '#555', 'font-family': 'Segoe UI,Arial' }, s).textContent = '$' + t.toLocaleString(); }
    if (b > 0) { S('path', { d: `M${X0 - 6} ${Y0 - 6} l12 -4 M${X0 - 6} ${Y0 - 1} l12 -4`, stroke: '#D9622B', 'stroke-width': 2 }, s); }
    const slot = (540 - X0) / YRS.length;
    let gFirst = 0, gLast = 0;
    YRS.forEach((yr, i) => {
      const x = X0 + i * slot + slot * .2, w = slot * .6, hh = Math.max(0, sc(V[i]));
      if (st.type === 'bar') { S('rect', { x, y: Y0 - hh, width: w, height: hh, fill: i === YRS.length - 1 ? '#D9622B' : '#3B2A20' }, s); if (!i) gFirst = hh; gLast = hh; }
      else if (st.pict === 'area') { const k = hh / Hmax, sz = Math.max(2, k * 64); house(s, x + w / 2 - sz / 2, Y0 - sz, sz, sz, i === YRS.length - 1 ? '#D9622B' : '#3B2A20'); if (!i) gFirst = sz * sz; gLast = sz * sz; }
      else {
        const uH = sc(b + 100), sz = Math.min(18, uH * .86), q = Math.max(0, (V[i] - b) / 100), full = Math.floor(q), frac = q - full, col = i === YRS.length - 1 ? '#D9622B' : '#3B2A20', hx = x + w / 2 - sz / 2;
        for (let k = 0; k < full; k++) house(s, hx, Y0 - (k + 1) * uH + (uH - sz) / 2, sz, sz, col);
        if (frac > .02) { const cid = 'hc' + Math.random().toString(36).slice(2, 7); S('rect', { x: hx, y: 0, width: sz * frac, height: 320 }, S('clipPath', { id: cid }, S('defs', null, s))); const g = S('g', { 'clip-path': `url(#${cid})` }, s); house(g, hx, Y0 - (full + 1) * uH + (uH - sz) / 2, sz, sz, col); }
        if (!i) gFirst = q; gLast = q;
      }
      S('text', { x: x + w / 2, y: Y0 + 16, 'text-anchor': 'middle', 'font-size': 11, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s).textContent = yr;
      S('text', { x: x + w / 2, y: Y0 - (st.type === 'pict' && st.pict === 'area' ? Math.max(2, hh / Hmax * 64) : hh) - 5, 'text-anchor': 'middle', 'font-size': 10, fill: '#333', 'font-family': 'Segoe UI,Arial' }, s).textContent = '$' + V[i].toLocaleString();
    });
    if (st.src) S('text', { x: 20, y: 308, 'font-size': 10, fill: '#555', 'font-family': 'Segoe UI,Arial' }, s).textContent = 'Source: invented for this course. A real chart names the dataset, publisher and year.';
    if (st.type === 'pict' && st.pict === 'units') S('text', { x: 540, y: 44, 'text-anchor': 'end', 'font-size': 10, fill: '#555', 'font-family': 'Segoe UI,Arial' }, s).textContent = `1 house = $100${b ? ' above $' + b : ''} · part-houses show the remainder`;
    const dataChange = V[5] / V[0] - 1, gChange = gFirst ? gLast / gFirst - 1 : 0, lie = gChange / dataChange;
    const ok = lie > .95 && lie < 1.05, n = [];
    n.push(`Rent rose <b>${Math.round(dataChange * 100)}%</b>. The graphic shows a change of <b>${Math.round(gChange * 100)}%</b>. <b>Lie factor ${lie.toFixed(2)}</b> ${ok ? '✓ (Tufte suggested roughly 0.95–1.05 as acceptable)' : '✗ (Tufte’s acceptable range is roughly 0.95–1.05)'}.`);
    if (b > 0) n.push(st.type === 'bar' || st.pict === 'units' ? '✗ <b>Truncated axis:</b> bars and stacked units encode amounts by length or count, so they must start at zero. (On a line chart, a non-zero baseline can be fine if it’s labeled, because lines show change, not amounts.)' : '✗ The baseline is cut off as well as the shapes being scaled.');
    if (st.type === 'pict' && st.pict === 'area') n.push('✗ <b>Scaling a picture in both directions</b> squares the change: a house 20% taller is also 20% wider, so it has about 44% more area. Readers judge area.');
    if (st.type === 'pict' && st.pict === 'units' && b === 0) n.push('✓ <b>Stacked units</b> (the Isotype approach, Module 7) keep pictograms honest: more houses, not bigger houses.');
    n.push(st.src ? '✓ Source on the graphic.' : '✗ <b>No source.</b> Charts travel without their articles; the citation has to travel with them.');
    n.push('<span class="muted">This chart is true to its numbers when honest, yet it still frames them: rent alone, without wages, tells one story. Pater’s “Misinformation Graphics” (~p. 164) is about exactly this.</span>');
    F.say(n.join(' '), 'Fictional rent chart with adjustable baseline and pictogram scaling.');
  }
  draw();
};

/* 6 · Button component states (for the Figma lab) */
DEMOS.buttons = root => {
  const F = frame(root, 'One component, five states', { wide: true, hint: 'Like a Figma component with variants. Tab to the live button to see its focus state.' });
  const stage = htmlStage(F, 'background:#fff;padding:20px;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.15)');
  const st = { cues: false, ring: true, size: 44, gray: false };
  seg(F.controls, 'How states differ', [['color', 'Color only'], ['cues', 'Color + shape, text or icon']], 'color', v => { st.cues = v === 'cues'; draw(); });
  seg(F.controls, 'Target height', [[24, '24 px'], [32, '32 px'], [44, '44 px']], 44, v => { st.size = +v; draw(); });
  const row = h('div', { class: 'row' }); F.controls.append(row);
  toggle(row, 'Visible focus ring', true, v => { st.ring = v; draw(); });
  toggle(row, 'Grayscale', false, v => { st.gray = v; draw(); });
  const uid = 'b' + Math.random().toString(36).slice(2, 6);
  function draw() {
    const pad = Math.max(4, (st.size - 18) / 2), base = `display:inline-flex;align-items:center;gap:6px;height:${st.size}px;padding:0 ${Math.max(10, pad * 1.6)}px;font:600 ${st.size < 30 ? 12 : 15}px Segoe UI,Arial;border-radius:6px;box-sizing:border-box;`;
    const S_ = {
      Default: `${base}background:#3B2A20;color:#fff;border:2px solid #3B2A20`,
      Hover: `${base}background:#5A4334;color:#fff;border:2px solid #5A4334;${st.cues ? 'text-decoration:underline;' : ''}`,
      Focus: `${base}background:#3B2A20;color:#fff;border:2px solid #3B2A20;${st.ring ? 'outline:3px solid #2F7DE1;outline-offset:2px;' : ''}`,
      Pressed: `${base}background:#2A1D16;color:#fff;border:2px solid #2A1D16;${st.cues ? 'transform:translateY(1px);box-shadow:inset 0 2px 4px rgba(0,0,0,.5);' : ''}`,
      Disabled: st.cues ? `${base}background:#fff;color:#6b6b6b;border:2px dashed #8a8a8a;cursor:not-allowed` : `${base}background:#8C7F76;color:#cfc8c2;border:2px solid #8C7F76`
    };
    const label = k => (st.cues && k === 'Disabled' ? '⊘ ' : '') + 'RSVP' + (st.cues && k === 'Disabled' ? ' (closed)' : '');
    stage.innerHTML = `<style>#${uid} button:focus-visible{${st.ring ? 'outline:3px solid #2F7DE1;outline-offset:2px' : 'outline:none'}}</style><div id="${uid}" style="filter:${st.gray ? 'grayscale(1)' : 'none'}"><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end">${Object.entries(S_).map(([k, css]) => `<div style="text-align:center"><div style="${css}">${label(k)}</div><div style="font:11px Segoe UI,Arial;color:#555;margin-top:6px">${k}</div></div>`).join('')}</div>
<p style="margin:16px 0 6px;font:12px Segoe UI,Arial;color:#555">Live button (try Tab and Enter):</p><button type="button" style="${S_.Default};cursor:pointer" onclick="this.textContent='RSVP ✓ sent (demo)'">RSVP</button></div>`;
    stage.removeAttribute('role');
    const dis = ratio('#cfc8c2', '#8C7F76'), n = [];
    n.push(st.cues ? '✓ Each state differs by <b>more than color</b>: underline on hover, inset on press, a dashed outline, an icon and words when disabled.' : `✗ States differ by <b>color only</b>. Switch on grayscale: hover and pressed nearly vanish, and the disabled label has just ${dis.toFixed(1)}:1 contrast, so people can’t tell <i>why</i> it doesn’t work.`);
    n.push(st.ring ? '✓ <b>Focus ring</b> visible, so keyboard users know where they are.' : '✗ <b>No focus indicator.</b> Removing outlines strands keyboard and switch users (WCAG 2.4.7).');
    n.push(st.size >= 44 ? '✓ 44 px height: easy to hit with a finger or an unsteady hand.' : st.size >= 24 ? `Height ${st.size} px meets WCAG 2.2’s minimum target size (24 × 24 px, level AA); 44 px is the stricter AAA guideline and kinder on touch screens.` : '');
    n.push('<span class="muted">In Figma, build these as one component with a State variant property, and use auto layout so padding stays on your 8 px system when the label changes.</span>');
    F.say(n.join(' '), 'Button component states.');
  }
  draw();
};
