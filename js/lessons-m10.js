/* Module 10 — Photography & Storytelling: two full lessons */
'use strict';

LESSONS['10-1'] = {
  id: '10-1', module: 10, title: 'Images Are Constructed',
  sub: 'Framing, cropping, captions and selection: how designers decide what a photograph seems to prove',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Explain how framing, angle, light, crop, sequence and caption construct a photograph’s meaning.</li>
<li>Use crops and captions deliberately, and recognize when they mislead.</li>
<li>Apply Barthes’ ideas of denotation, connotation and anchorage to design work.</li>
<li>Consider consent, dignity and power when photographing or choosing images of people.</li>
<li>Run a representation audit and turn its findings into recommendations.</li>
<li>Crop non-destructively in Photoshop and Illustrator.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Every photograph is a set of choices', stage: 'explain', html: `
<p>A photograph looks like evidence, which is why its choices are easy to miss. Before a designer touches it, someone has already decided:</p>
<div class="tablewrap"><table><tr><th>Choice</th><th>What it does</th><th>Tendency</th></tr>
<tr><td><b>Framing &amp; crop</b></td><td>Decides who and what is in the story</td><td>Tight crops feel intimate or intense; wide crops give context</td></tr>
<tr><td><b>Angle</b></td><td>Places the viewer above, level with or below the subject</td><td>Looking up can make a subject seem powerful; looking down, smaller or vulnerable</td></tr>
<tr><td><b>Light</b></td><td>Models form and mood</td><td>Hard side light feels dramatic; soft, even light feels calm or clinical</td></tr>
<tr><td><b>Moment</b></td><td>Which of many frames is used</td><td>A mid-sentence frame can make anyone look angry or foolish</td></tr>
<tr><td><b>Sequence</b></td><td>What comes before and after</td><td>Images change meaning next to each other (Module 6 pacing)</td></tr>
<tr><td><b>Caption</b></td><td>Fixes one reading</td><td>See the demo below</td></tr></table></div>
<p class="muted">The tendencies are not rules. A low angle on a child might feel playful, not powerful; context decides.</p>
<h3>Denotation, connotation, anchorage</h3>
<p>Roland Barthes’ “Rhetoric of the Image” (1964) separates what a photo literally shows (<b>denotation</b>: a person kneeling by a raised bed) from what it suggests through culture (<b>connotation</b>: care, age, tradition, poverty, depending on the viewer). A caption <b>anchors</b> the image: it selects one meaning and steers the viewer away from the others.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Crop and caption', stage: 'demonstrate', html: `
<p>Designers crop and caption every day, often under deadline. The demo uses one original image of a fictional community garden. Change the crop, then the caption, and notice who disappears and what the picture now seems to prove.</p>
<div data-demo="anchor"></div>
<h3>Working rules</h3>
<ul><li>Crop for clarity, not to change what happened. If a crop removes context a reader needs (who else was there, what they were doing), don’t make it.</li>
<li>A caption should be something you could defend if the people in the photo read it.</li>
<li>In news and documentary contexts, editors usually forbid crops or captions that change the meaning; in advertising and posters there is more freedom, and with it more responsibility.</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · Consent, dignity and who holds the camera', stage: 'critique', html: `
<p>Susan Sontag (<i>On Photography</i>, 1977) and John Berger (<i>Ways of Seeing</i>, 1972) both argue that photographing someone involves power: the photographer frames, the subject is framed. That doesn’t make photography wrong, but it does create obligations.</p>
<ul><li><b>Consent.</b> Ask before photographing people for a campaign; use a release form for any commercial or organizational use. Minors need a guardian’s permission.</li>
<li><b>Dignity.</b> Would the person be comfortable seeing this image on a bus shelter? Images of people in crisis can raise money while reducing them to their need.</li>
<li><b>Voice.</b> Who chose this image, and who wrote its caption? Community-led photography (giving cameras to the people whose lives are being shown) shifts that power.</li>
<li><b>Technology isn’t neutral.</b> Pater’s “Shirley and the China Girls” and “The Face of Image Technology” describe how color film and video were calibrated to lighter skin. When you correct an image, check every face in it.</li></ul>
<div class="callout"><p><b>For community organizing work:</b> a crowd photo at a protest can expose people to retaliation. Shoot from behind, blur faces, or ask first, especially for undocumented people, tenants in disputes with landlords, and minors.</p></div>` },

    { id: 'lec4', title: 'Lecture 4 · Representation audits', stage: 'demonstrate', html: `
<p>A <b>representation audit</b> looks at a set of images, not one. Who appears? Doing what? From whose point of view? Who is missing? Patterns only show up in quantity, so collect at least 20 images from one source (a nonprofit’s website, a campaign, a city’s brochures).</p>
<div data-demo="audit"></div>
<h3>From counts to recommendations</h3>
<p>Numbers start the conversation; they don’t finish it. Pater’s “Fake Diversity” and “The Family of Man” (<i>The Politics of Design</i>) show how images can look inclusive while keeping the same people in charge. A good audit ends with specific recommendations: “show residents leading meetings, not only receiving services”; “credit community photographers”; “stop using stock images of people who aren’t part of the organization.”</p>
<div class="callout"><p><b>Critique vocabulary:</b> “the crop removes context,” “the caption claims more than the photo shows,” “this group is always shown receiving help,” “who consented to this image?”, “this is stock pretending to be community.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find two images and their original captions or context. Ask who took the picture, who is shown, and who decided how it was used.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Documentary · USA</p><h3>Dorothea Lange</h3><p>“Migrant Mother” (1936), made for a government agency. The woman photographed, Florence Owens Thompson, later spoke about having had no say in how the famous image was used.</p></div>
<div class="card"><p class="eyebrow">Photojournalism · USA</p><h3>Gordon Parks</h3><p>“American Gothic, Washington, D.C.” (1942): a staged portrait that uses a famous painting’s composition to make an argument about racism.</p></div>
<div class="card"><p class="eyebrow">Art photography · USA</p><h3>Carrie Mae Weems</h3><p><i>The Kitchen Table Series</i> (1990): one fixed camera position and one table, staged by the artist, who is also the subject. Control of the frame becomes the point.</p></div>
<div class="card"><p class="eyebrow">Documentary · USA</p><h3>LaToya Ruby Frazier</h3><p><i>The Notion of Family</i> (2014): her own family and town of Braddock, Pennsylvania, photographed from the inside, in collaboration with the people shown.</p></div>
</div>` },

    { id: 'labs', title: 'Photoshop & Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>Use a photograph <b>you</b> took (or a public-domain image with credit). Photoshop file <code>GD2_M10_L01_Crops.psd</code>; Illustrator file <code>GD2_M10_L01_Captions.ai</code> · Letter · 5 artboards.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Non-destructive cropping in Photoshop', app: 'Photoshop', yt: 'crop tool non destructive delete cropped pixels', steps: [
          'Open your photo. Right-click the layer → Convert to Smart Object, so scaling never damages pixels.',
          'Press <kbd>C</kbd> for the Crop tool. In the options bar, <b>uncheck Delete Cropped Pixels</b>, so the cropped areas stay in the file.',
          'Choose an overlay (Rule of Thirds, Golden Ratio) from the options bar to check placement; use the Straighten tool along a horizon.',
          'Make five crops: File &gt; Save As a copy after each, or use separate artboards. Name each for the story it tells.'] },
        { id: 'B', title: 'Lab B · Crops and captions in Illustrator', yt: 'clipping mask place linked image', steps: [
          'File &gt; Place (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>P</kbd>) with Link checked. Linked files keep the Illustrator document small and update when you edit the photo.',
          'Draw a rectangle over the area to keep, select both and Object &gt; Clipping Mask &gt; Make (<kbd>Ctrl</kbd>+<kbd>7</kbd>). Double-click to re-crop at any time.',
          'Under each crop, set a caption with a paragraph style (Module 3): one plain, one charged, one emotional. Keep the image identical.',
          'Add a credit line in small type: photographer, date and place.'] },
        { id: 'C', title: 'Lab C · Audit board', yt: 'contact sheet layout grid', steps: [
          'Collect 20 images from one organization (screenshots, for study only). Place them in a 5 × 4 grid (Module 6) on an Illustrator artboard.',
          'Under each, note: who is most prominent, their role, where they look, and the caption if any.',
          'Enter the tally into the audit demo above, or a spreadsheet, and export a chart.',
          'Write your recommendations beside the grid.'] }
      ] },

    { id: 'assign', title: 'Main assignment 10.1 · Five Crops and a Representation Audit', stage: 'independent', type: 'assignment', assignment: {
      id: 'a101',
      brief: `<p>This assignment combines Week 10 core exercises 1 and 3.</p>
<p><b>Part 1 · Five crops:</b> take one photograph yourself, of a public scene with several elements (with permission from anyone identifiable). Make five crops that tell five different stories, and write a caption for each. Add a one-paragraph note: which crop or caption would be unfair to the people shown, and why?</p>
<p><b>Part 2 · Representation audit:</b> audit 20 images from one organization’s website or campaign. Tally who appears and in what roles. Write 300 words with specific recommendations.</p>`,
      checklist: ['One original photograph, consent obtained from identifiable people', 'Five crops, non-destructive', 'Five captions; the image is never altered', 'Note on which crop or caption would be unfair', '20 images audited from one source', 'Tally table or chart', '300 words with specific recommendations', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Range of stories from one image', pts: 20 },
        { name: 'Caption writing', pts: 15, desc: 'Each caption anchors a distinct, defensible reading.' },
        { name: 'Ethical reflection', pts: 15, desc: 'Consent, fairness, context.' },
        { name: 'Audit method', pts: 20, desc: 'Consistent categories; no guessing identities.' },
        { name: 'Recommendations', pts: 20, desc: 'Specific and actionable.' },
        { name: 'Craft and credit', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which of your five crops was the most persuasive, and was it also the most honest? What did the audit reveal that one image never could?', min: 150, max: 250 },
      hints: `<ul><li>Shoot wide. You can always crop in; you can’t crop out.</li>
<li>For the audit, choose categories before you look at the images, so you don’t invent categories to fit a hunch.</li>
<li>Recommendations work best phrased as actions: “show…”, “credit…”, “ask…”, “stop…”.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q101', questions: [
      { q: 'In Barthes’ terms, a caption that fixes one meaning of an image is…', options: ['Denotation', 'Anchorage', 'Punctum', 'Kerning'], answer: 1, why: 'Anchorage: text selects one reading among many.' },
      { q: 'Denotation is…', options: ['What the photo literally shows', 'What it suggests through culture', 'The photographer’s name', 'The file format'], answer: 0, why: 'Connotation is the cultural layer; denotation the literal one.' },
      { q: 'A crop is misleading when it…', options: ['Improves the composition', 'Removes context a reader needs to understand what happened', 'Follows the rule of thirds', 'Is square'], answer: 1, why: 'Cropping for clarity is fine; cropping to change the story is not.' },
      { q: 'Looking up at a subject from a low angle tends to…', options: ['Always make them look small', 'Often make them seem larger or more powerful, depending on context', 'Remove color', 'Have no effect'], answer: 1, why: 'A tendency, not a rule: context changes it.' },
      { q: 'Pater’s “Shirley and the China Girls” is about…', options: ['Font licensing', 'Photo and film calibration based on lighter skin', 'Wallpaper patterns', 'Logo redesigns'], answer: 1, why: 'Technical standards can carry bias.' },
      { q: 'A representation audit needs many images because…', options: ['Clients pay per image', 'Patterns of who appears and in what roles only show in quantity', 'One image is always biased', 'It is a legal requirement'], answer: 1, why: 'Single images can mislead either way; sets reveal patterns.' },
      { q: 'When auditing images, you should categorize people by…', options: ['Guessing their identities', 'What is visible or stated, using categories chosen in advance', 'Their clothing brand', 'Your first impression'], answer: 1, why: 'Avoid guessing identities; decide categories before looking.' },
      { q: 'Before photographing people at a tenants’ protest for a campaign, you should…', options: ['Shoot faces close up', 'Ask consent and protect people who could face retaliation', 'Only use flash', 'Post immediately'], answer: 1, why: 'Visibility can carry real risk for some people.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> Photography section: “Shirley and the China Girls” (~p. 90), “The Face of Image Technology” (~p. 92), “Matters of Perspective,” “Painting History” (~p. 98); also “Fake Diversity” (~p. 120) and “The Family of Man” (~p. 124).</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> on who gets to represent a community.</li>
<li><b>Further reading:</b> Roland Barthes, “Rhetoric of the Image” (1964); Susan Sontag, <i>On Photography</i> (1977); John Berger, <i>Ways of Seeing</i> (1972).</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Find a photo of yourself that someone else chose to share. How was it framed and captioned? Would you have chosen it?', min: 80, max: 250 } }
  ]
};

LESSONS['10-2'] = {
  id: '10-2', module: 10, title: 'Treating & Compositing Images',
  sub: 'Adjustment layers, masks, duotone and Image Trace: changing images without destroying them, or the truth',
  time: 'about 7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Read a histogram and use Levels and Curves to control tone.</li>
<li>Work non-destructively with adjustment layers, layer masks, clipping and Smart Objects.</li>
<li>Make duotone, high-contrast and cut-paper treatments of one image.</li>
<li>Use Image Trace when it suits the job, and know when it doesn’t.</li>
<li>Decide when a treatment or composite needs to be disclosed.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Tone: histograms, Levels and Curves', stage: 'demonstrate', html: `
<p>A <b>histogram</b> shows how many pixels sit at each brightness, from black (left) to white (right). Levels sets the black point, white point and midtone; Curves lets you reshape any part of the tonal range. In both, an <b>adjustment layer</b> sits above the photo and can be changed or hidden at any time.</p>
<div data-demo="adjust"></div>
<h3>Reading the result</h3>
<ul><li>A histogram bunched in the middle means a flat, low-contrast image. Moving the black and white points out to the ends of the data usually helps.</li>
<li>A tall spike at either end means <b>clipping</b>: detail lost to pure black or white.</li>
<li>Steeper curve = more contrast in that tonal range; flatter = less.</li>
<li>A <b>Gradient Map</b> replaces tones with colors by brightness. Two brand colors give an instant duotone, a common way to unify mixed photos in one identity.</li></ul>` },

    { id: 'lec2', title: 'Lecture 2 · Masks and compositing', stage: 'demonstrate', html: `
<p>A <b>layer mask</b> is a grayscale image attached to a layer: white shows, black hides, gray partly shows. Unlike the Eraser, it never deletes anything.</p>
<div data-demo="mask"></div>
<h3>The non-destructive toolkit</h3>
<div class="tablewrap"><table><tr><th>Tool</th><th>Instead of</th><th>Why</th></tr>
<tr><td>Layer mask</td><td>Eraser, deleting selections</td><td>Hide and reveal as often as you like</td></tr>
<tr><td>Adjustment layer</td><td>Image &gt; Adjustments</td><td>Change or remove later</td></tr>
<tr><td>Clipping (<kbd>Alt</kbd>-click between layers)</td><td>Adjusting the whole document</td><td>Limit an adjustment to one layer</td></tr>
<tr><td>Smart Object</td><td>Scaling pixels directly</td><td>Scale and filter without losing quality</td></tr></table></div>
<h3>Honesty in compositing</h3>
<p>Photojournalism codes of ethics generally forbid adding, removing or moving content in news photos. Posters, illustrations and advertising can composite freely, but if an image could be taken as a record of a real event (a protest, a crowd, a person saying something), changing it can mislead. Label composites when there’s any doubt (“photo illustration”), and never fake a crowd or put people somewhere they weren’t.</p>` },

    { id: 'lec3', title: 'Lecture 3 · Treatments: duotone, threshold, trace, cut paper', stage: 'demonstrate', html: `
<p>Treatments turn photographs into graphic material that belongs to a system (Module 9): the same photo becomes a duotone for the website, a one-color threshold for a screen-printed poster, and cut-paper shapes for a banner.</p>
<div data-demo="trace"></div>
<h3>When to use Image Trace</h3>
<ul><li><b>Good for:</b> textures, hand-made marks (scanned ink, brush lettering), bold graphic photo treatments, screen-print looks.</li>
<li><b>Poor for:</b> logos (draw them, Module 8), small detailed photos, anything that must be edited cleanly later.</li>
<li><b>Not a loophole:</b> tracing someone else’s photograph or illustration doesn’t make it yours.</li></ul>
<h3>Cut-paper collage</h3>
<p>A flat, cut-paper treatment (simplified shapes, few colors, visible edges) is a long tradition in poster and film-title design; Saul Bass’ title sequences and posters are the best-known example. Make yours original: cut or draw your own shapes from your own photo, rather than imitating a famous poster.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Photomontage as argument', stage: 'critique', html: `
<p>Photomontage (building one image from many photographs) has a political history:</p>
<ul><li><b>Constructivist photomontage.</b> Alexander Rodchenko and Gustav Klutsis used photomontage in posters and books in the 1920s–30s. Lodder’s <i>Russian Constructivism</i> places it within the movement’s turn to mass communication (use the index to find their work).</li>
<li><b>Dada.</b> Hannah Höch’s <i>Cut with the Kitchen Knife…</i> (1919–20) cut up magazine images of politicians, crowds and machines into a satirical portrait of Weimar Germany.</li>
<li><b>Anti-fascist montage.</b> John Heartfield’s 1930s covers for the magazine <i>AIZ</i> used photomontage to attack Hitler and the Nazi party, making the construction obvious on purpose.</li>
<li><b>Text on images.</b> Barbara Kruger’s work from the 1980s sets short, direct statements over found photographs, borrowing advertising’s language to question it.</li></ul>
<p>The common thread: these artists made their construction <b>visible</b>. The montage announces itself as an argument. That’s the opposite of a seamless fake meant to be taken as a document.</p>
<div class="callout"><p><b>Critique vocabulary:</b> “the adjustment clipped the shadows,” “skin tones shifted unevenly,” “the composite could be taken for a real event,” “the trace is too detailed to use,” “the treatment unifies the set.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find two works. Identify the treatment (duotone, montage, cut paper, text over image) and whether the construction is visible.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Photomontage · Germany</p><h3>John Heartfield</h3><p>Anti-Nazi photomontages for <i>AIZ</i> in the 1930s: precise, visible construction used as political argument.</p></div>
<div class="card"><p class="eyebrow">Dada · Germany</p><h3>Hannah Höch</h3><p>Collages built from cut magazine photographs, including <i>Cut with the Kitchen Knife…</i> (1919–20).</p></div>
<div class="card"><p class="eyebrow">Constructivism · USSR</p><h3>Gustav Klutsis &amp; Alexander Rodchenko</h3><p>Photomontage posters and book covers that joined photography and bold typography for mass audiences.</p></div>
<div class="card"><p class="eyebrow">Art &amp; design · USA</p><h3>Barbara Kruger</h3><p>Found black-and-white photographs with direct red-and-white text statements, from the 1980s on.</p></div>
</div>` },

    { id: 'labs', title: 'Photoshop & Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>Use one photograph you took. Photoshop file <code>GD2_M10_L02_Treatments.psd</code>; Illustrator file <code>GD2_M10_L02_Posters.ai</code> · Tabloid · 3 artboards: <code>duotone</code>, <code>threshold</code>, <code>cutpaper</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Adjustment layers and clipping', app: 'Photoshop', yt: 'curves levels adjustment layer clipping mask', steps: [
          'Convert the photo layer to a Smart Object (right-click the layer).',
          'Add a Levels adjustment layer (half-black/half-white circle icon at the bottom of the Layers panel). Drag the black and white input sliders to the edges of the histogram.',
          'Add a Curves adjustment layer and make a gentle S-curve. Watch the histogram for clipping.',
          'To affect only one layer, <kbd>Alt</kbd>-click the line between the adjustment and the layer below (clipping).',
          'Toggle each adjustment’s eye icon to compare before and after.'] },
        { id: 'B', title: 'Lab B · Masks and selections', app: 'Photoshop', yt: 'layer mask select subject select and mask', steps: [
          'Select &gt; Subject (or Select &gt; Sky). Refine with Select &gt; Select and Mask (Refine Edge Brush on hair and leaves).',
          'Click the Add Layer Mask icon. Press <kbd>B</kbd> for the Brush; <kbd>D</kbd> sets black and white; <kbd>X</kbd> swaps them.',
          'Paint black to hide, white to reveal. Use a soft brush and lower opacity for gradual edges.',
          '<kbd>Alt</kbd>-click the mask thumbnail to view the mask; <kbd>Shift</kbd>-click to disable it; <kbd>Ctrl</kbd>+<kbd>I</kbd> inverts it.',
          'Feather the whole mask in the Properties panel instead of blurring it, so it stays adjustable.'] },
        { id: 'C', title: 'Lab C · Duotone with Gradient Map', app: 'Photoshop', yt: 'gradient map duotone effect', steps: [
          'Add a Gradient Map adjustment layer at the top of the stack.',
          'Click the gradient to edit it: set the left stop to your darkest brand color and the right stop to your lightest.',
          'Put a Curves layer below the Gradient Map to control where the colors fall.',
          'Save the gradient as a preset, so every photo in the system gets the same treatment.'] },
        { id: 'D', title: 'Lab D · Threshold and Image Trace', yt: 'image trace black and white logo threshold expand', steps: [
          'Place a high-contrast version of your photo in Illustrator. In Properties, click Image Trace and choose Black and White Logo (or 3 Colors).',
          'Open Window &gt; Image Trace. Adjust Threshold, Paths, Corners and Noise, with Preview on.',
          'Click Expand. Remove stray shapes; use the Smooth tool and Object &gt; Path &gt; Simplify to reduce anchor points.',
          'Check Document Info (Window &gt; Document Info, then Objects in its menu) to see how many paths you made.'] },
        { id: 'E', title: 'Lab E · Cut-paper collage', yt: 'cut paper collage effect illustrator', steps: [
          'Lock your photo on a template layer (double-click the layer → Template, 50% dim).',
          'With the Pen (<kbd>P</kbd>) or Pencil (<kbd>N</kbd>), draw simple, slightly irregular shapes over the main forms: 4–6 colors only.',
          'Add a subtle drop shadow (Effect &gt; Stylize &gt; Drop Shadow, small offset) to suggest stacked paper, or scan real cut paper and place it.',
          'Add the poster’s type. Keep the construction visible.'] }
      ] },

    { id: 'assign', title: 'Main assignment 10.2 · Three Image-Treatment Posters', stage: 'independent', type: 'assignment', assignment: {
      id: 'a102',
      brief: `<p>This assignment is Week 10 core exercise 2.</p>
<p>Use one photograph you took (it can be from Lesson 10.1). Make three 11 × 17 in posters for the same event or message, each with a different treatment: (1) <b>duotone</b> in two brand colors; (2) <b>high-contrast threshold or Image Trace</b>; (3) <b>cut-paper collage</b>, original and drawn from your own photo.</p>
<p>Keep the type system the same across all three, so the treatment is the only variable. Include a layered PSD or AI file showing non-destructive work, and a 200-word note on which treatment best fits the message, and why.</p>`,
      checklist: ['One original photograph', 'Duotone poster (Gradient Map, brand colors)', 'Threshold / Image Trace poster, cleaned up', 'Cut-paper collage poster, original shapes', 'Same type system on all three', 'Layered file: adjustment layers, masks, Smart Objects', 'Skin tones and faces checked across treatments', '200-word note on fit', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Treatment craft', pts: 25, desc: 'Clean tone, no unintended clipping, tidy trace.' },
        { name: 'Non-destructive workflow', pts: 15 },
        { name: 'Fit to message', pts: 20 },
        { name: 'Consistency of type system', pts: 15 },
        { name: 'Originality', pts: 15, desc: 'Own photo; cut paper not imitating a known poster.' },
        { name: 'Rationale', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which treatment changed the meaning of your photo most? Would any of them need a “photo illustration” label?', min: 150, max: 250 },
      hints: `<ul><li>Start every treatment from the same Smart Object, so a single edit updates all three.</li>
<li>If faces disappear in the threshold version, mask the face area and give it its own threshold layer.</li>
<li>Cut paper reads best with big, simple shapes. If you need more than six colors, simplify.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q102', questions: [
      { q: 'A tall spike at the far right of a histogram usually means…', options: ['Perfect exposure', 'Highlights clipped to pure white', 'Too many colors', 'A small file'], answer: 1, why: 'Pixels piled at the end have lost detail.' },
      { q: 'Painting black on a layer mask…', options: ['Deletes pixels', 'Hides that part of the layer, reversibly', 'Darkens the photo', 'Adds a shadow'], answer: 1, why: 'White reveals, black hides; nothing is deleted.' },
      { q: 'Why use an adjustment layer instead of Image > Adjustments?', options: ['It’s faster to print', 'It can be changed or removed later without damaging pixels', 'It uses less color', 'It is required for PDFs'], answer: 1, why: 'Non-destructive editing keeps your options open.' },
      { q: 'A Gradient Map with two brand colors produces…', options: ['A pattern', 'A duotone look based on brightness', 'A vector trace', 'A clipping mask'], answer: 1, why: 'Each tone is mapped to a color between the two.' },
      { q: 'Image Trace is a poor choice for…', options: ['Scanned ink textures', 'Drawing a finished logo', 'Screen-print poster looks', 'Hand-made marks'], answer: 1, why: 'Draw logos (Module 8); traces are messy and hard to refine.' },
      { q: 'Which composite most needs a disclosure?', options: ['A surreal festival poster', 'A crowd added to a real rally photo for a campaign', 'A duotone of a building', 'A pattern made from leaves'], answer: 1, why: 'It could be taken as a record of a real event.' },
      { q: 'John Heartfield’s photomontages are known for…', options: ['Hiding their construction', 'Visible construction used as anti-fascist argument', 'Stock photography', 'Wallpaper design'], answer: 1, why: 'The montage announces itself as an argument.' },
      { q: 'To limit an adjustment layer to the single layer below it, you…', options: ['Merge them', 'Alt-click between them to clip it', 'Lock the layer', 'Change blend mode to Normal'], answer: 1, why: 'Clipping restricts the adjustment.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Lodder, <i>Russian Constructivism</i>:</b> look up Rodchenko and Klutsis in the index for their photomontage and poster work.</li>
<li><b>Pater, <i>The Politics of Design</i>:</b> revisit “Matters of Perspective” and “Painting History” (~p. 98) with compositing in mind.</li>
<li><b>Further reading:</b> a photojournalism code of ethics (for example the National Press Photographers Association’s), read for its rules on altering images.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Find an image this week that you suspect was composited or heavily edited. What gave it away, and did it matter?', min: 80, max: 250 } }
  ]
};
