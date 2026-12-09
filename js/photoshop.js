/* Photoshop: poster labs in Modules 4, 5, 10 and 12, workflows for Projects 1 and 4, the Poster workshop page,
   program tips on poster exercises, shortcuts and glossary terms.
   Added lab sections are optional, so they never lower anyone's saved progress.
   Load after indesign.js and course.js, before app.js. */
'use strict';

const PS_NOTE = `<div class="callout"><p><b>Photoshop works alongside Illustrator.</b> Shortcuts are for Photoshop on Windows. Use Photoshop for photographs, texture and compositing. Keep logos, icons and small text in Illustrator or InDesign, where edges stay sharp at any size. Menu names shift a little between versions; the search box (<kbd>Ctrl</kbd>+<kbd>F</kbd>) finds any command.</p></div>`;

/* Module 4 · Lesson 4.1: set up a poster, then make type feel printed */
addAfterLabs('4-1', {
  id: 'photoshop', title: 'Photoshop laboratory (optional) · Type with a surface', stage: 'guided', type: 'labs', optional: true,
  html: `<p>Illustrator gives you perfect edges. Sometimes perfect is wrong: a word about urgency might need to look photocopied, worn or rushed. Photoshop adds that surface without giving up the sharp original underneath. Ask first what the texture <i>means</i>. If it would suit any word, it’s decoration.</p>${PS_NOTE}`,
  labs: [
    { id: 'P1', app: 'Photoshop', title: 'Photoshop lab 1 · Set up a poster file', yt: 'poster document setup bleed guides 300 ppi', steps: [
      'File &gt; New (<kbd>Ctrl</kbd>+<kbd>N</kbd>). For an 11 × 17 in poster with bleed, enter <b>11.25 × 17.25 in</b>, <b>300</b> pixels/inch, RGB Color, 8 bit. That makes a file 3375 × 5175 px.',
      'Mark the trim edge: View &gt; Guides &gt; New Guide Layout (older versions: View &gt; New Guide Layout). Uncheck Columns, check Margin and enter 0.125 in on all sides.',
      'Open New Guide Layout again, <b>uncheck Clear Existing Guides</b>, and enter 0.625 in on all sides. This is your safe area: keep all text inside it.',
      'Make groups in the Layers panel (<kbd>F7</kbd>) before you design: <code>TYPE</code>, <code>IMAGE</code>, <code>TEXTURE</code>, <code>PAPER</code>, in that order from the top.',
      'In Illustrator, set your word and save the .ai file. In Photoshop, File &gt; Place Linked. It arrives as a <b>Smart Object</b>: double-click its thumbnail to edit it in Illustrator, save, and the poster updates.',
      'Save as <code>GD2_M04_Poster.psd</code>. Print one copy at 100% on tiled letter sheets (File &gt; Print, with Scale to Fit Media off, or tile a PDF in Acrobat) to check the real size.'] },
    { id: 'P2', app: 'Photoshop', title: 'Photoshop lab 2 · Photocopied and worn type', yt: 'distressed type texture layer mask', steps: [
      'Make your own texture: crumple paper, scuff it or run a black sheet through a copier, then photograph or scan it. Your own texture is free to use and won’t look like everyone else’s.',
      'Open the texture. Image &gt; Adjustments &gt; Levels (<kbd>Ctrl</kbd>+<kbd>L</kbd>): drag the black and white sliders inward until it is nearly pure black and white. Select all and copy.',
      'In the poster, click your type’s Smart Object and then the <b>Add Layer Mask</b> icon.',
      '<kbd>Alt</kbd>-click the mask thumbnail to view the mask itself, then paste (<kbd>Ctrl</kbd>+<kbd>V</kbd>). <kbd>Alt</kbd>-click again to return. White areas show the type, black areas wear it away.',
      'Too much damage? Click the mask and run Levels on it. Press <kbd>Ctrl</kbd>+<kbd>I</kbd> to invert it. The type itself is never harmed.',
      'Click the chain icon between the layer and its mask, then move the texture so it doesn’t eat the parts people need to recognize each letter.',
      'Compare with and without: <kbd>Shift</kbd>-click the mask. Is the word stronger, or just dirtier?'] }
  ]
});

/* Module 5 · Lesson 5.2: two-ink overprint with blend modes */
addAfterLabs('5-2', {
  id: 'photoshop', title: 'Photoshop laboratory (optional) · Two inks that make three colors', stage: 'guided', type: 'labs', optional: true,
  html: `<p>Screenprints and risographs lay transparent inks over each other, so two inks can give you three colors. You can plan that look in Photoshop with the Multiply blend mode. It’s a good discipline for posters, because it forces every color to earn its place.</p>${PS_NOTE}`,
  labs: [
    { id: 'P1', app: 'Photoshop', title: 'Photoshop lab · Overprint with Multiply', yt: 'multiply blend mode overprint risograph effect', steps: [
      'New file: 11 × 17 in, 300 ppi, RGB. Bottom layer: Layer &gt; New Fill Layer &gt; Solid Color in a warm off-white. This is the paper.',
      'Draw one large shape (<kbd>U</kbd>) in your first ink, such as a warm red. On a new layer, draw an overlapping shape in your second ink, such as a blue-green.',
      'Set <b>both</b> layers to <b>Multiply</b> in the Layers panel. Where they overlap you get a third, darker color.',
      'Change each ink by double-clicking its shape thumbnail. Look for a pair where all three colors are useful and the overlap is dark enough for text.',
      'Check the overlap against the paper with the contrast checker in the Critique Studio before you use it for small type.',
      'Nudge one ink layer about 10 px sideways (<kbd>Shift</kbd>+<kbd>→</kbd>). Real prints are rarely aligned perfectly, and this shows what will happen to your edges if yours isn’t.',
      'Multiply is a screen preview. Real inks, papers and print orders give different results, so ask the printer for a test print.'] }
  ]
});

/* Module 10 · Lesson 10.2: halftone and photomontage */
addAfterLabs('10-2', {
  id: 'photoshop', title: 'Photoshop laboratory (optional) · Building a photo poster', stage: 'guided', type: 'labs', optional: true,
  html: `<p>Labs A–C taught the parts: adjustment layers, masks and duotone. Here you put them together into a poster. Use your own photos, or openly licensed ones with credit.</p>${PS_NOTE}`,
  labs: [
    { id: 'P1', app: 'Photoshop', title: 'Photoshop lab 1 · Photomontage', yt: 'photomontage poster cut out composite', steps: [
      'Sketch first. Photomontage works through <b>relationships</b>: a big thing next to a small thing, or two things that don’t belong together. Write the relationship in one sentence.',
      'Open each photo. Object Selection tool (<kbd>W</kbd>) or Select &gt; Subject, then Select &gt; Select and Mask (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>R</kbd>). Zoom to 100% and clean the edge; Output To: New Layer with Layer Mask.',
      'Right-click → Convert to Smart Object <b>before</b> you scale, then drag it into your poster file from Module 4.',
      'Free Transform (<kbd>Ctrl</kbd>+<kbd>T</kbd>). Push the scale difference further than feels polite. Rotate everything to one shared diagonal.',
      'Unify the pieces: put a Black &amp; White adjustment layer above all the photos, then clip a Curves layer to each one (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>G</kbd>) until their darkest and lightest tones match.',
      'Check the light. If one face is lit from the left and the other from the right, flip one or make the clash obviously deliberate.',
      'Add one flat color shape behind the main figure and place your Illustrator type. Keep the cut edges visible if you want it to read as a montage and not a real scene.',
      'If anyone could mistake it for a record of a real event, label it “photo illustration.”'] },
    { id: 'P2', app: 'Photoshop', title: 'Photoshop lab 2 · Halftone dots', yt: 'halftone bitmap halftone screen poster', steps: [
      'Image &gt; Duplicate, and work on the copy, because this method flattens it. Crop to the size it will be in the poster, at 300 ppi.',
      'Image &gt; Mode &gt; Grayscale. Raise the contrast with Levels (<kbd>Ctrl</kbd>+<kbd>L</kbd>) until the face still reads when you squint.',
      'Image &gt; Mode &gt; <b>Bitmap</b>: Output 300 pixels/inch, Method: <b>Halftone Screen</b>. Then Frequency 15–25 lines/inch, Angle 45, Shape Round. A lower frequency gives bigger dots.',
      'Step back. Big dots look bold from far away and fall apart up close. Try two or three frequencies and choose for your reading distance.',
      'Image &gt; Mode &gt; Grayscale (Size Ratio 1). Select all, copy, and paste it into your poster. Set that layer to <b>Multiply</b> so the white becomes paper.',
      'To color the dots, add a Solid Color fill layer directly above, clip it (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>G</kbd>) and set it to <b>Screen</b>. Black dots take the color and white stays white.',
      'Don’t resize a halftone after making it: the dots change size and can produce moiré patterns. Go back to the copy and make it again.'] }
  ]
});

/* Module 12 · Lesson 12.2: one PSD, several formats */
addAfterLabs('12-2', {
  id: 'photoshop', title: 'Photoshop laboratory (optional) · One image, every format', stage: 'guided', type: 'labs', optional: true,
  html: `<p>A campaign poster soon needs a story, a feed post and a web banner. If you crop the finished poster, the type ends up tiny or cut off. Recompose instead, from one shared image.</p>${PS_NOTE}`,
  labs: [
    { id: 'P1', app: 'Photoshop', title: 'Photoshop lab · Campaign set with artboards', yt: 'artboards smart objects social media export', steps: [
      'Build the key image once: retouched, masked, toned. Select its layers → right-click → Convert to Smart Object, and name it <code>KEY</code>.',
      'New document with <b>Artboards</b> checked: 1080 × 1350 px (feed). Add more with the Artboard tool (in the Move tool’s group): 1080 × 1920 px (story) and 1920 × 800 px (web hero).',
      'Drag <code>KEY</code> in, then copy it onto each artboard. Copies made with <kbd>Ctrl</kbd>+<kbd>J</kbd> stay connected: open one, edit, save, and they all change.',
      'Recompose each artboard. The image can crop differently; the headline, colors and logo position rules stay the same.',
      'Keep text out of the top and bottom of the story format, where app buttons sit. Check each platform’s current safe areas.',
      'Export: File &gt; Export &gt; Artboards to Files, PNG or JPG. Then look at every one on a real phone.',
      'Keep the print poster as a separate 300 ppi file. Never enlarge a social graphic to make a poster.'] }
  ]
});

/* Projects 1 and 4 */
(() => {
  const set = (id, o) => { PROJECTS.find(p => p.id === id).photoshop = o; };
  set('p1', { title: 'Optional route: Photoshop', yt: 'black and white experimental poster', intro: '<p>Illustrator is enough for this project. Use Photoshop for one or two of the six if a photograph or a real texture would carry the idea better than a drawn shape.</p>', steps: [
    'Make one poster in Illustrator first, so the grid and type system exist before any photo does.',
    'Set up the Photoshop file at the same size, with the same margins (Lesson 4.1, Photoshop lab 1).',
    'Stay black and white: put a Black &amp; White adjustment layer at the top, or use Threshold for pure black and white.',
    'Place the type from Illustrator as a linked Smart Object, so all six posters share one source.',
    'Export all six as PDFs and view them side by side. Does the Photoshop one belong to the series?'] });
  set('p4', { title: 'Workflow: Photoshop + Illustrator + InDesign', yt: 'photoshop illustrator indesign workflow poster campaign', intro: '<p>A campaign uses all three programs. <b>Photoshop:</b> the key image, photo retouching, texture. <b>Illustrator:</b> logo, icons, headline lettering, infographic. <b>InDesign:</b> the bilingual flyer and anything with a lot of text.</p>', steps: [
    'Make one folder: <code>/01_PSD</code>, <code>/02_AI</code>, <code>/03_INDD</code>, <code>/Exports</code>. Don’t rename or move files once they are linked.',
    'Build the key image in Photoshop as a layered PSD at poster size, 300 ppi.',
    'Draw the logo, icons and headline in Illustrator.',
    'Assemble the poster where most of its work happens: image-led in Photoshop, shape- or type-led in Illustrator, text-heavy in InDesign. The Poster workshop page helps you choose.',
    'Place the PSD in InDesign for the flyer (File &gt; Place). Don’t flatten it; InDesign reads layered PSDs and updates when you edit them.',
    'Make the social formats with artboards (Lesson 12.2, Photoshop lab).',
    'Check permission for every photo of a recognizable person, and write down who gave it and for what use.'] });
})();

/* One-line program advice on exercises that often become posters or flyers */
const PROGRAM_TIPS = {
  '1:2': 'Illustrator is simplest here. If the flyer depends on a photo, prepare the photo in Photoshop and place it.',
  '4:0': 'Start in Illustrator. If a word needs a worn or photocopied surface, finish it in Photoshop (Lesson 4.1, Photoshop labs).',
  '5:1': 'Illustrator’s Recolor Artwork is fastest. To see how two transparent inks overlap, use Photoshop’s Multiply (Lesson 5.2, Photoshop lab).',
  '10:1': 'Duotone in Photoshop, threshold in either, cut paper in Illustrator. For a fourth version, try halftone or photomontage (Lesson 10.2, Photoshop labs).',
  '11:0': 'InDesign is best for two languages and tagged PDFs. Illustrator works for a short flyer. Avoid setting this much text in Photoshop.',
  '12:1': 'Make the key image in Photoshop, the logo and headline in Illustrator, and the social set with Photoshop artboards (Lesson 12.2, Photoshop lab).'
};
function programTip(slot) {
  const t = PROGRAM_TIPS[slot];
  return t ? h('p', { class: 'program-tip' }, h('b', null, 'Which program? '), t + ' ', h('a', { href: '#/posters' }, 'Compare them →')) : null;
}

/* Effective resolution: is this photo big enough for this poster? */
function photoSizeTool() {
  const SIZES = { 'Letter flyer 8.5 × 11 in': [8.5, 11], 'Poster 11 × 17 in': [11, 17], 'Poster 18 × 24 in': [18, 24], 'Poster 24 × 36 in': [24, 36], 'Banner 10 × 3 ft': [120, 36] };
  const NEED = { 'In the hand': 300, 'On a wall, a few feet away': 150, 'Across a street': 75 };
  const root = h('div', { class: 'demo photo-tool' }), stage = h('div', { class: 'stage' }), ctl = h('div', { class: 'controls' });
  const num = (id, v) => h('input', { type: 'number', id, min: 1, max: 60000, value: v, oninput: draw });
  const w = num('ph-w', 3024), hh = num('ph-h', 4032);
  const size = h('select', { id: 'ph-size', onchange: draw }, Object.keys(SIZES).map((k, i) => h('option', { selected: i === 1 }, k)));
  const view = h('select', { id: 'ph-view', onchange: draw }, Object.keys(NEED).map((k, i) => h('option', { selected: i === 1 }, k)));
  const out = h('div', { class: 'caption', 'aria-live': 'polite' });
  function draw() {
    const [W, H] = SIZES[size.value], pw = +w.value, ph = +hh.value; stage.innerHTML = '';
    if (!(pw > 0 && ph > 0)) { out.textContent = 'Enter the photo’s width and height in pixels.'; return; }
    const ppi = Math.min(pw / W, ph / H), need = NEED[view.value], iw = pw / ppi, ih = ph / ppi;
    const bw = Math.max(iw, W), bh = Math.max(ih, H), pad = Math.max(bw, bh) * .04;
    const s = S('svg', { viewBox: `${-pad} ${-pad} ${bw + 2 * pad} ${bh + 2 * pad}`, role: 'img', 'aria-label': 'The photo scaled to fill the poster, with the cropped part shown outside the poster edge', style: 'width:100%;max-width:340px;max-height:340px' }, stage);
    const st = Math.max(bw, bh) / 160;
    S('rect', { x: (bw - iw) / 2, y: (bh - ih) / 2, width: iw, height: ih, fill: '#B9B4AA', stroke: '#77777D', 'stroke-width': st / 2, 'stroke-dasharray': `${st * 2} ${st * 2}` }, s);
    S('rect', { x: (bw - W) / 2, y: (bh - H) / 2, width: W, height: H, fill: ppi >= need ? '#CFE6D5' : ppi >= need * .7 ? '#F6E3B0' : '#F2C9C4', stroke: '#141414', 'stroke-width': st }, s);
    const cut = Math.round((1 - W * H / (iw * ih)) * 100), verdict = ppi >= need ? 'Big enough.' : ppi >= need * .7 ? 'Borderline. Print a test piece at full size.' : 'Too small to fill the poster cleanly.';
    out.innerHTML = `<b>${verdict}</b> Filling the poster gives about <b>${Math.round(ppi)} ppi</b>; ${need} is a fair target for this distance. ${cut > 0 ? `About ${cut}% of the photo is cropped off.` : 'Nothing is cropped.'}${ppi < need * .7 ? ' Use it smaller, or lean into it: halftone, threshold and duotone all hide low resolution.' : ''}`;
  }
  ctl.append(h('label', { for: 'ph-w' }, 'Photo width (px)'), w, h('label', { for: 'ph-h' }, 'Photo height (px)'), hh, h('label', { for: 'ph-size' }, 'Printed size'), size, h('label', { for: 'ph-view' }, 'How close will people be?'), view, out,
    h('p', { class: 'hint' }, 'Find the pixel size in Photoshop with Image > Image Size (Ctrl+Alt+I). Targets are rules of thumb. Raising the number in Image Size with Resample on invents pixels; it doesn’t add real detail.'));
  root.append(stage, ctl); draw(); return root;
}

function postersPage() {
  const li = a => h('ul', null, a.map(x => h('li', { html: x })));
  const tbl = (head, rows) => h('div', { class: 'tablewrap' }, h('table', null, h('thead', null, h('tr', null, head.map(x => h('th', null, x)))), h('tbody', null, rows.map(r => h('tr', null, r.map((c, i) => h(i ? 'td' : 'th', i ? { html: c } : { scope: 'row', html: c })))))));
  return [h('h1', null, 'Poster workshop'),
    h('p', null, 'Photoshop, Illustrator and InDesign can all make a poster. They’re good at different things, and most professional posters pass through more than one. Choose by asking what does most of the work in your design: a photograph, a shape or the words.'),
    h('h2', null, 'Which program?'),
    tbl(['', 'Photoshop', 'Illustrator', 'InDesign'], [
      ['Made of', 'Pixels', 'Vector paths', 'Pages, frames and links'],
      ['Best for posters that are', 'Led by a photo, texture or montage', 'Led by shapes, lettering, icons or illustration', 'Full of information: schedules, programs, two languages'],
      ['Scaling up', 'Gets soft past its original size', 'Sharp at any size', 'Depends on what you place in it; type stays sharp'],
      ['Type', 'Fine for a headline; tiring for a lot of text', 'Excellent for headlines and lettering', 'Best for anything longer than a few lines'],
      ['Watch out for', 'Small text saved as pixels; photos too small to print', 'Heavy photo editing, which it can’t do', 'Drawing, which is limited']]),
    h('div', { class: 'callout' }, h('p', null, h('b', null, 'The short version. '), 'Photo in Photoshop, logo and headline in Illustrator, long text in InDesign. Link the files instead of pasting, so you can still change your mind.')),
    h('h2', null, 'A poster in Photoshop, start to finish'),
    h('p', null, 'Works for any image-led poster. If you need a subject, pick one of the ', h('a', { href: '#/briefs?for=12:1' }, 'client briefs'), '. Your checkmarks are saved.'),
    checklist('poster:ps', [
      '<b>Sketch.</b> Nine thumbnails, small and fast. For each, decide what people see first, second and third.',
      '<b>Check the photo.</b> Enough pixels for the printed size? Use the tool below. Permission to use it?',
      '<b>Set up.</b> Poster size plus 0.125 in bleed on every side, 300 ppi, RGB, with trim and safe-area guides (<a href="#/l/4-1?s=photoshop">Lesson 4.1, Photoshop lab 1</a>).',
      '<b>Place the photo</b> with File &gt; Place Embedded. It becomes a Smart Object, so you can scale it down and back up without losing detail.',
      '<b>Block in the headline</b> before you perfect the image. A gray box is fine. Type and image should be composed together.',
      '<b>Make room for type.</b> Crop, extend a plain background or darken an area with a Curves layer and a soft mask, so words never fight a busy texture.',
      '<b>Cut out and combine</b> with masks, never the Eraser (<a href="#/l/10-2?s=photoshop">Lesson 10.2, Photoshop lab 1</a>).',
      '<b>Unify the color.</b> One Gradient Map or Curves layer on top, in no more than two or three colors.',
      '<b>Add surface if it means something:</b> halftone, worn type, paper. Stop earlier than you want to.',
      '<b>Place the final type and logo</b> from Illustrator as linked Smart Objects.',
      '<b>Squint and mirror.</b> Load a JPG in the <a href="#/critique">Critique Studio</a> and check the reading order and contrast.',
      '<b>Proof.</b> View &gt; Proof Setup &gt; Working CMYK shows roughly how bright colors will dull in print. Print one at full size.',
      '<b>Export for print.</b> File &gt; Save a Copy → Photoshop PDF, High Quality Print. Keep type as live type or vector shapes, not merged into the image. Ask the printer whether they want RGB or CMYK before converting.',
      '<b>Export for screen.</b> File &gt; Export &gt; Export As → JPG or PNG, with real alt text wherever you post it.'], { numbered: true }),
    h('h2', null, 'Is my photo big enough?'), photoSizeTool(),
    h('h2', null, 'Four habits that save a poster'),
    li(['<b>Smart Objects before scaling.</b> Shrinking an ordinary layer throws pixels away for good.', '<b>Masks, not erasing.</b> You can always paint it back.', '<b>Adjustment layers, not Image &gt; Adjustments</b>, on the artwork itself. You can change them tomorrow.', '<b>Keep the layered PSD.</b> Export copies. Never flatten the only version you have.']),
    h('h2', null, 'Photoshop labs in the course'),
    h('div', { class: 'grid' }, [['4-1', 'photoshop', 'Poster setup and worn type'], ['5-2', 'photoshop', 'Two-ink overprint'], ['10-1', 'labs', 'Non-destructive cropping'], ['10-2', 'labs', 'Adjustments, masks and duotone'], ['10-2', 'photoshop', 'Photomontage and halftone'], ['12-2', 'labs', 'Mockups with Smart Objects'], ['12-2', 'photoshop', 'One image, every format']].map(([l, s, t]) => h('a', { class: 'card modcard', href: `#/l/${l}?s=${s}` }, h('span', { class: 'eyebrow' }, `Lesson ${l.replace('-', '.')}`), h('h3', null, t)))),
    h('h2', null, 'No Photoshop?'),
    h('p', null, 'Photoshop needs a paid Adobe plan; schools and public libraries sometimes provide it. Photopea runs in a browser and GIMP is a free download. Both have layers, masks and blend modes, so you can follow most of these labs, though menu names differ and Smart Object support varies.')];
}

SHORTCUTS.push(
  ['Photoshop · Tools', [['V', 'Move'], ['M', 'Marquee'], ['L', 'Lasso'], ['W', 'Object / Quick Selection'], ['C', 'Crop'], ['J', 'Healing'], ['B', 'Brush'], ['S', 'Clone Stamp'], ['G', 'Gradient / Paint Bucket'], ['T', 'Type'], ['P', 'Pen'], ['U', 'Shapes'], ['D', 'Reset to black and white'], ['X', 'Swap foreground and background'], ['[ / ]', 'Smaller / larger brush']]],
  ['Photoshop · Layers & masks', [['Ctrl+J', 'Duplicate layer or selection'], ['Ctrl+G', 'Group layers'], ['Ctrl+Alt+G', 'Clip to the layer below'], ['Ctrl+T', 'Free Transform'], ['Ctrl+I', 'Invert (works on masks)'], ['Ctrl+Alt+R', 'Select and Mask'], ['Ctrl+D', 'Deselect'], ['Ctrl+Shift+I', 'Invert selection'], ['F7', 'Layers panel']]],
  ['Photoshop · Image & output', [['Ctrl+L', 'Levels'], ['Ctrl+M', 'Curves'], ['Ctrl+U', 'Hue/Saturation'], ['Ctrl+Alt+I', 'Image Size'], ['Ctrl+Alt+C', 'Canvas Size'], ['Ctrl+Y', 'Proof Colors'], ['Ctrl+1', 'View at 100%'], ['Ctrl+0', 'Fit on screen'], ['Ctrl+Alt+Shift+W', 'Export As']]],
  ['InDesign · Essentials', [['V', 'Selection'], ['T', 'Type'], ['F', 'Rectangle Frame'], ['W', 'Preview on/off'], ['Ctrl+D', 'Place'], ['Ctrl+B', 'Text Frame Options'], ['Ctrl+Y', 'Story Editor'], ['F11', 'Paragraph Styles'], ['F12', 'Pages'], ['Ctrl+Alt+Shift+C', 'Fill Frame Proportionally'], ['Ctrl+Alt+Shift+E', 'Fit Content Proportionally'], ['Ctrl+E', 'Export']]]);

[['Smart Object', 'A Photoshop layer that keeps its original file inside (or linked), so it can be scaled and filtered without permanent damage.'],
  ['Layer mask', 'A grayscale image attached to a layer: white shows, black hides, gray is partly transparent. Nothing is deleted.'],
  ['Adjustment layer', 'A Photoshop layer that changes the tone or color of what is below it and can be edited or removed at any time.'],
  ['Blend mode', 'How a layer’s colors combine with the layers below. Multiply darkens, like overlapping inks; Screen lightens.'],
  ['Halftone', 'Dots of different sizes that look like continuous gray from a distance. Invented for printing photographs and now also a style.'],
  ['Photomontage', 'An image built from several photographs whose meaning comes from putting them together.'],
  ['Effective ppi', 'How many image pixels fall in one printed inch at the size you are using the image. Enlarging an image lowers it.'],
  ['Raster and vector', 'Raster images are grids of pixels and soften when enlarged (Photoshop). Vector images are mathematical paths and stay sharp (Illustrator).']
].forEach(([t, d]) => { if (!GLOSSARY.some(g => g[0].toLowerCase() === t.toLowerCase())) GLOSSARY.push([t, d]); });
