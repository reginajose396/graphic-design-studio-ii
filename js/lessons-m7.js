/* Module 7 — Symbols & Iconography: two full lessons */
'use strict';

LESSONS['7-1'] = {
  id: '7-1', module: 7, title: 'Signs & Ideation: From Concept to Symbol',
  sub: 'How pictures carry meaning, how to generate many ideas before choosing one, and who “universal” symbols are for',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Classify signs as icon, index or symbol (Peirce) and explain why most interface “icons” are learned symbols.</li>
<li>Generate at least 30 visual approaches to one concept using named ideation strategies.</li>
<li>Choose and refine one concept into a clean vector symbol.</li>
<li>Show quantities with repeated pictograms, as Isotype did, and avoid scaled-icon distortion.</li>
<li>Question “universal” pictograms: whose body, culture and experience are the default?</li></ul>
<div class="callout"><p><b>Bridge from Module 2.</b> The abstraction ladder (Lesson 2.2) and negative space are your main tools here. See the Theory section on the <a href="#/m/7">module page</a> (Peirce, Saussure, Isotype, public symbol systems).</p></div>` },

    { id: 'lec1', title: 'Lecture 1 · Icon, index, symbol', stage: 'demonstrate', html: `
<p>Charles Sanders Peirce described three ways a sign can relate to what it means:</p>
<ul><li><b>Icon:</b> resembles its object (a drawing of a house).</li>
<li><b>Index:</b> is physically or causally connected to it (smoke and fire, footprints and a walker, a thermometer reading and heat).</li>
<li><b>Symbol:</b> works by convention you must learn (a heart for love, $ for money, most arrows).</li></ul>
<p>Real signs mix these, and meanings drift over time. Try sorting:</p>
<div data-demo="signsort"></div>
<p>Why it matters: if an icon is really a <b>symbol</b>, it only works for people who learned that convention. That is why public and interface icons need testing and, very often, a text label.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Thirty ideas before one', stage: 'explain', html: `
<p>The first idea for a symbol is usually the most common one. Professional identity and icon designers sketch dozens of approaches quickly, then choose. Use strategies to push past the obvious:</p>
<div class="tablewrap"><table><tr><th>Strategy</th><th>How it works</th><th>For “repair”</th></tr>
<tr><td><b>Literal</b></td><td>Draw the thing or action</td><td>A wrench, a needle and thread</td></tr>
<tr><td><b>Part for whole</b> (synecdoche)</td><td>Show a detail that stands for the whole</td><td>A single bolt; a patch with stitches</td></tr>
<tr><td><b>Associated object</b> (metonymy)</td><td>Show something linked to the idea</td><td>A toolbox; a workbench</td></tr>
<tr><td><b>Metaphor</b></td><td>Show something else that shares a quality</td><td>A bandage on an object; a heart with a seam</td></tr>
<tr><td><b>Combination</b></td><td>Merge two ideas into one form</td><td>A wrench that forms a house roof</td></tr>
<tr><td><b>Letterform</b></td><td>Build the symbol from a letter</td><td>An R made of a hand and a tool</td></tr>
<tr><td><b>Negative space</b></td><td>Hide a second image in the background</td><td>A hand whose gap forms a wrench (Module 2)</td></tr>
<tr><td><b>Abstraction</b></td><td>Reduce to essential geometry</td><td>Two broken lines rejoined</td></tr></table></div>
<ul><li><b>Sketch small</b> (about 1 inch): small sketches can’t hold detail, so they test whether the idea reads.</li>
<li><b>Sketch fast:</b> 30 in 30–45 minutes. Don’t erase; draw another.</li>
<li><b>Sort afterward:</b> label each sketch by strategy and sign type, then pick 3 to develop.</li></ul>
<div class="callout warn"><p><b>Watch for clichés:</b> lightbulbs for ideas, handshakes for partnership, globes for “international,” puzzle pieces for autism (a symbol many autistic people reject). If your first ten sketches look like stock icons, keep going.</p></div>` },

    { id: 'lec3', title: 'Lecture 3 · Counting with pictures: Isotype', stage: 'demonstrate', html: `
<p>In 1920s Vienna, Otto Neurath, Marie Reidemeister (later Marie Neurath) and the artist Gerd Arntz developed <b>Isotype</b> (International System of Typographic Picture Education). Its goal was political and educational: to make social and economic statistics understandable to working people without specialist training. Their motto is usually given as “words divide, pictures unite” (Pater discusses it in “Words Divide, Pictures Unite”).</p>
<div data-demo="isotype"></div>
<h3>Isotype rules that still work</h3>
<ul><li><b>One figure = one fixed quantity.</b> Show more by repeating, never by enlarging.</li>
<li><b>Consistent style</b> across all figures: same weight, same level of detail.</li>
<li><b>Simplify, then add a single distinguishing feature</b> (a hat, a tool) to show categories.</li>
<li><b>The “transformer”</b> (Marie Neurath’s role) turns data and expert knowledge into a visual argument. Designers still do this job.</li></ul>
<p>Limits: Isotype’s “universal” figures reflected its makers’ assumptions about whose body and work was standard. Universality is a goal to test, not a property you can draw in.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Whose universal?', stage: 'critique', html: `
<ul><li><b>Public symbol systems.</b> The AIGA/U.S. Department of Transportation symbol signs (1974, extended 1979 to 50 symbols; drawn by Roger Cook and Don Shanosky) are public-domain and used worldwide. ISO 7001 standardizes many public-information symbols, and ISO 9186 describes how to test whether people actually understand them.</li>
<li><b>The International Symbol of Access</b> (1968; <i>Extra Bold</i>, p. 104) shows a static figure in a wheelchair. Activists Sara Hendren and Brian Glenney’s Accessible Icon Project (2010s) redrew it in motion to show agency; New York State adopted a version in 2014. Others argue that any wheelchair symbol represents only some disabled people. There is no neutral answer, only choices with consequences.</li>
<li><b>Default bodies.</b> Pater’s “Icons of Inequality” and “Able or Disabled” show how “person” pictograms often default to a male, able-bodied, Western figure. Restroom signs, family icons and job pictograms carry assumptions about gender and roles.</li>
<li><b>Culture.</b> Mailboxes, hand gestures, religious symbols, food, even the direction of reading change what a picture means.</li></ul>
<div class="callout"><p><b>Practice:</b> test icons with the people who will use them. Ask “What does this mean?” <i>without</i> showing labels, write down answers word for word, and redesign what fails. Keep text labels wherever space allows.</p></div>
<div class="callout"><p><b>Critique vocabulary:</b> “this reads as a learned symbol, not an icon,” “the metaphor is a cliché,” “the default figure excludes…,” “one figure, one unit,” “the scaled pictogram exaggerates.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find examples. Note the sign type (icon, index, symbol), the level of abstraction, and the shared rules that make the set consistent.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Isotype · Austria/UK</p><h3>Gerd Arntz, Otto &amp; Marie Neurath</h3><p>Thousands of pictograms for social statistics; consistent, reduced figures used as countable units.</p></div>
<div class="card"><p class="eyebrow">Public signage · USA</p><h3>Roger Cook &amp; Don Shanosky</h3><p>The AIGA/DOT symbol signs: public-domain pictograms for transport and public buildings.</p></div>
<div class="card"><p class="eyebrow">Interface · USA</p><h3>Susan Kare</h3><p>Icons for the original Apple Macintosh (1984), drawn on tiny pixel grids: metaphors (trash can, document) that taught millions a new visual language.</p></div>
<div class="card"><p class="eyebrow">Event pictograms · Japan</p><h3>Tokyo 1964 Olympics design team</h3><p>Art director Masaru Katsumie’s team, including Yoshiro Yamashita, made sport and facility pictograms for visitors who didn’t read Japanese, often cited as the first systematic Olympic set.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M07_L01_Symbols</code> · Letter · 4 artboards. Layers: <code>sketches</code> (template), <code>vector</code>, <code>notes</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Sketch sheet to template', yt: 'sketch to vector template layer', steps: [
          'On paper, draw a grid of 30 one-inch squares and fill them (Lecture 2 strategies). Photograph or scan the sheet.',
          'Place it (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>P</kbd>) on the <code>sketches</code> layer; Layer Options → Template.',
          'On the <code>notes</code> layer, label each sketch with its strategy and sign type (icon / index / symbol). Circle your best three.'] },
        { id: 'B', title: 'Lab B · Build the symbol from geometry', yt: 'shape builder tool logo symbol geometry', steps: [
          'Rebuild your chosen sketch with basic shapes (Ellipse <kbd>L</kbd>, Rectangle <kbd>M</kbd>, Polygon) before using the Pen.',
          'Combine and cut with Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>): drag to merge, <kbd>Alt</kbd>-drag to remove.',
          'Round corners with Live Corners: Direct Selection (<kbd>A</kbd>), drag a corner widget. Keep radii consistent.',
          'Use the Pen (<kbd>P</kbd>) only for curves the shapes can’t make. Anchor points on extremes (Module 4).',
          'Check in Outline mode (<kbd>Ctrl</kbd>+<kbd>Y</kbd>) for stray points and overlaps.'] },
        { id: 'C', title: 'Lab C · Isotype chart with your own symbol', yt: 'illustrator symbols panel create symbol', steps: [
          'Make a simple figure (person, house, tool) as one compound shape. Drag it into the Symbols panel (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>F11</kbd>) → Graphic.',
          'Choose a unit (e.g. 1 figure = 5 households). Drag instances in rows; use Align and Distribute for exact spacing, or Effect &gt; Distort &amp; Transform &gt; Transform with Copies.',
          'For remainders, cut a partial figure with a clipping mask (<kbd>Ctrl</kbd>+<kbd>7</kbd>).',
          'Edit the symbol once (double-click it in the panel): every instance updates.',
          'Label rows directly and add a key (“each figure = 5 households”) and the data source.'] },
        { id: 'D', title: 'Lab D · A quick comprehension test', yt: 'icon usability testing', steps: [
          'Put your three developed symbols on a page with no labels.',
          'Show 5 people (ideally from the intended audience). Ask: “What do you think this means?” Write down exact words.',
          'Count how many matched your intended meaning. Note surprising readings, which are often the most useful.',
          'Revise the weakest symbol and test it with 2 new people.'] }
      ] },

    { id: 'assign', title: 'Main assignment 7.1 · 30 Sketches, One Symbol, One Isotype Chart', stage: 'independent', type: 'assignment', assignment: {
      id: 'a71',
      brief: `<p>This assignment extends Week 7 core exercise 1.</p>
<p><b>Part A: 30 sketches.</b> One concept (“repair,” “shelter,” “community,” or your own), 30 different visual approaches in pencil, using at least five of the eight strategies. Label each with its strategy and sign type.</p>
<p><b>Part B: one symbol.</b> Develop three sketches into rough vectors, test them with five people (Lab D), and refine one into a final symbol. Show it at 1 in, 0.5 in and 0.25 in, in black, reversed and one color.</p>
<p><b>Part C: one Isotype chart.</b> Use a version of your symbol as a unit to show a small real dataset (cite the source; public data such as census or city open data is fine) or clearly labeled fictional data. Follow the one-figure-one-unit rule.</p>`,
      checklist: ['30 labeled sketches, 5+ strategies', 'Three developed roughs', 'Comprehension test with 5 people, answers recorded', 'Final symbol at three sizes, black/reversed/one color', 'Isotype chart: one figure = one unit, key, source', 'Note on the default body or culture your symbol assumes', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Breadth of ideation', pts: 20, desc: 'Genuinely different approaches, not 30 versions of one idea.' },
        { name: 'Concept clarity', pts: 20, desc: 'The final symbol reads as intended (test evidence).' },
        { name: 'Form quality', pts: 20, desc: 'Clean geometry, consistent curves and weights, works small.' },
        { name: 'Isotype chart accuracy', pts: 15, desc: 'Units honest; key and source present.' },
        { name: 'Critical reflection', pts: 15, desc: 'Addresses default bodies, culture and testing results.' },
        { name: 'Presentation', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): what did your five testers see that you didn’t intend? How did you respond?', min: 150, max: 250 },
      hints: `<ul><li>Sketches 20–30 are usually more interesting than 1–10. Push through the slump.</li>
<li>Squint at your symbol, or view it at 0.25 in: details that vanish weren’t doing work.</li>
<li>For the chart, pick a unit that keeps rows short enough to count.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q71', questions: [
      { q: 'Footprints as a sign that someone walked by are…', options: ['An icon', 'An index', 'A symbol', 'A logotype'], answer: 1, why: 'They are physically caused by the walker.' },
      { q: 'Most interface “icons” (save, share, settings gear) function mainly as…', options: ['Indexes', 'Learned symbols', 'Pure resemblance', 'Photographs'], answer: 1, why: 'Their meanings are conventions users learn; hence the need for labels and testing.' },
      { q: 'Synecdoche in symbol design means…', options: ['Showing a part to stand for the whole', 'Using two colors', 'Rotating a letter', 'Copying a logo'], answer: 0, why: 'A bolt for “repair,” a key for “home.”' },
      { q: 'Isotype shows larger quantities by…', options: ['Enlarging one figure', 'Repeating identical figures', 'Changing color only', 'Using 3D'], answer: 1, why: 'One figure = one unit keeps comparisons honest.' },
      { q: 'A single pictogram scaled to 2× height to show 2× the data looks about…', options: ['2× bigger', '4× bigger, because area grows with the square', 'The same', 'Half as big'], answer: 1, why: 'Readers judge area, so scaled icons exaggerate differences.' },
      { q: 'The Accessible Icon Project redesigned the access symbol to…', options: ['Make it cheaper to print', 'Show the figure in motion, emphasizing agency', 'Remove the wheelchair', 'Add color'], answer: 1, why: 'It reflects a debate about how disability is represented.' },
      { q: 'A good comprehension test asks people…', options: ['“Do you like this icon?”', '“What do you think this means?” without showing labels', 'To redraw it', 'To pick a color'], answer: 1, why: 'Record exact answers; compare with the intended meaning.' },
      { q: 'Which Illustrator feature lets you edit one master and update all repeated figures?', options: ['Clipping mask', 'Symbols panel', 'Image Trace', 'Envelope Distort'], answer: 1, why: 'Your own artwork as a symbol: edit once, update every instance.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> “Pictographs” (p. 18), “Words Divide, Pictures Unite” (~p. 130), “Able or Disabled” (~p. 138), “Icons of Inequality” (~p. 139).</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “International Symbol of Access” (p. 104).</li>
<li><b>Web resource:</b> the AIGA symbol signs are published by AIGA as public-domain files; compare them with your sketches.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Which icon or symbol in your daily life did you once have to learn? Do you remember learning it?', min: 80, max: 250 } }
  ]
};

LESSONS['7-2'] = {
  id: '7-2', module: 7, title: 'Icon Families: Grids, Rules & Scale',
  sub: 'Designing eight icons that look like one family, work at 16 px and at billboard size, and serve every user',
  time: 'about 7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Set up an icon grid with padding and keyline shapes.</li>
<li>Define and document family rules: stroke, corners, caps, angles, fill style, perspective, visual weight.</li>
<li>Balance different shapes optically so they look the same size.</li>
<li>Fit icons to the pixel grid and simplify them for small sizes.</li>
<li>Export clean SVG and PNG assets at multiple sizes.</li>
<li>Pair icons with labels and test comprehension.</li></ul>` },

    { id: 'lec1', title: 'Lecture 1 · A family is a set of rules', stage: 'demonstrate', html: `
<p>Icons look related when they share rules, not when they share a theme. A typical spec:</p>
<div class="tablewrap"><table><tr><th>Rule</th><th>Example</th></tr>
<tr><td>Canvas and padding</td><td>24 × 24 px, 2 px padding (20 px live area)</td></tr>
<tr><td>Keyline shapes</td><td>Circle 20 px diameter; square 16–18 px; portrait and landscape rectangles. Different shapes reach the edges differently so they look equally big.</td></tr>
<tr><td>Stroke</td><td>2 px, centered, no exceptions</td></tr>
<tr><td>Corners and joins</td><td>2 px outer radius; round joins</td></tr>
<tr><td>Caps</td><td>Round</td></tr>
<tr><td>Angles</td><td>0°, 45°, 90° only</td></tr>
<tr><td>Style</td><td>Outline, or filled, or duotone; not mixed</td></tr>
<tr><td>Perspective</td><td>Flat front view only</td></tr>
<tr><td>Detail level</td><td>No element smaller than 2 px; gaps at least 2 px</td></tr></table></div>
<div data-demo="iconfamily"></div>` },

    { id: 'lec2', title: 'Lecture 2 · Optical balance', stage: 'explain', html: `
<p>Icons in a row should look equally large and equally dark. Measurements alone don’t achieve that:</p>
<ul><li><b>Circles look smaller</b> than squares of the same width, so they extend a little further (the keyline circle is larger than the keyline square). This is the overshoot principle from Module 3, applied to shapes.</li>
<li><b>Triangles and pointed shapes</b> need even more extension; their points carry little area.</li>
<li><b>Dense icons look darker.</b> An icon with many lines needs simplification or more open space to match a simple one.</li>
<li><b>Center optically,</b> not mathematically: a play triangle is shifted right of center so it looks centered.</li></ul>
<p>Check: blur or squint at the whole family on one row. Any icon that jumps out as bigger, smaller, darker or lighter needs adjusting.</p>` },

    { id: 'lec3', title: 'Lecture 3 · Small sizes and pixels', stage: 'demonstrate', html: `
<p>On screens, icons are drawn onto a pixel grid. A line that falls between pixels turns into two rows of gray. At 16 px, a 2 px stroke designed at 24 px shrinks to about 1.3 px and blurs.</p>
<div data-demo="pixelfit"></div>
<ul><li><b>Design on the grid:</b> horizontal and vertical edges on whole pixels; with odd stroke widths (1 px, 3 px), center them on half pixels instead.</li>
<li><b>Optical sizes:</b> many icon systems draw separate versions for 16, 24 and 48 px, removing detail as size drops, just as type families have optical sizes.</li>
<li><b>Large sizes reveal flaws:</b> at 128 px and on signs, uneven curves and sloppy joins show. Check both extremes.</li>
<li><b>Vector (SVG) on the web</b> scales cleanly, but the pixel grid still matters at small sizes.</li></ul>` },

    { id: 'lec4', title: 'Lecture 4 · Icons with words, icons for everyone', stage: 'critique', html: `
<ul><li><b>Label icons</b> wherever space allows. Icon-only buttons need accessible names in code (an <code>aria-label</code>) and tooltips; in print, captions.</li>
<li><b>Don’t rely on icons alone</b> for critical information (emergency, legal, medical). Words, in the languages your audience reads, come first.</li>
<li><b>People pictograms:</b> decide deliberately whether figures are gendered, what bodies they show, and whether one figure can stand for everyone. Restroom signs that describe facilities (“toilet,” “accessible stall,” “baby changing”) can be clearer than gendered figures.</li>
<li><b>Test comprehension</b> with the actual audience (Lesson 7.1, Lab D), and include people who read different first languages and people with low vision.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “inconsistent stroke weight,” “this icon is optically too large,” “detail below 2 px disappears at 16 px,” “mixed outline and filled styles,” “the icon needs a label,” “the figure defaults to…”</p></div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M07_L02_Icons</code> · Web profile · 8 artboards of 24 × 24 px · units: pixels.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Icon grid and keylines', yt: 'icon design pixel perfect grid keyline', steps: [
          'Edit &gt; Preferences &gt; Guides &amp; Grid: Gridline every 1 px, Subdivisions 1. View &gt; Show Grid (<kbd>Ctrl</kbd>+<kbd>"</kbd>) and View &gt; Snap to Pixel.',
          'On a locked <code>keylines</code> layer, draw: a 20 px padding square, a 20 px circle, a 16 px square, an 18 × 20 portrait rectangle and a 20 × 18 landscape rectangle, all centered. Use thin colored strokes.',
          'Copy the keyline layer to every artboard (Edit &gt; Paste on All Artboards, <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>V</kbd>).',
          'Write the family spec (Lecture 1) in a text box outside the artboards.'] },
        { id: 'B', title: 'Lab B · Draw eight icons with live strokes', yt: 'icon set illustrator stroke panel', steps: [
          'Stroke panel (<kbd>Ctrl</kbd>+<kbd>F10</kbd>): weight 2 px, Round Cap, Round Join, Align Stroke to Center.',
          'Build each icon from basic shapes and lines on the keylines. Use Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>) and Live Corners for radii.',
          'Object &gt; Path &gt; Offset Path makes parallel inner or outer shapes with even spacing.',
          'Line all eight up at 100% and at 400%. Squint. Adjust any icon that looks bigger or darker.'] },
        { id: 'C', title: 'Lab C · Pixel check and finalizing', yt: 'pixel preview outline stroke expand icon', steps: [
          'View &gt; Pixel Preview (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>Y</kbd>). Zoom to 800%: look for blurry edges and fix by moving anchor points to whole pixels.',
          'Make a 16 px copy of each icon on new artboards; simplify where details merge.',
          'On a duplicate layer (keep the live version): Object &gt; Path &gt; Outline Stroke, then Pathfinder Unite so each icon is one clean compound shape.',
          'Check direction and holes: View in Outline mode; counters should be real holes (compound paths), not white shapes.'] },
        { id: 'D', title: 'Lab D · Export assets', yt: 'export for screens svg png multiple sizes', steps: [
          'Name each artboard (icon-repair, icon-rent…). File &gt; Export &gt; Export for Screens (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>E</kbd>).',
          'Formats: SVG, plus PNG at 1x, 2x and 3x for the 24 px artboards; also export the 16 px artboards.',
          'SVG options (gear icon): Styling = Presentation Attributes, Decimal = 2, Minify on. Open one SVG in a text editor to check it is clean.',
          'Alternatively, drag icons into the Asset Export panel to export individual objects without artboards.'] }
      ] },

    { id: 'assign', title: 'Main assignment 7.2 · Eight-Icon Family + Scale Test', stage: 'independent', type: 'assignment', assignment: {
      id: 'a72',
      brief: `<p>This assignment combines Week 7 core exercises 2 and 3.</p>
<p>Client (fictional, continuing): the <b>Maple Street Tenants Association</b> needs icons for its bulletin, door signs and a simple website. Members read English, Spanish and other languages; several have low vision.</p>
<p><b>Part A: family spec.</b> A one-page rules sheet (grid, padding, keylines, stroke, corners, caps, angles, style, minimum detail).</p>
<p><b>Part B: eight icons.</b> Repair request, rent / payment, meeting, contact, calendar, language / translation, accessibility information, urgent / emergency. Show the set on one row at 24 px and 128 px.</p>
<p><b>Part C: scale test.</b> Exports at 16, 24, 48 and 128 px; a before/after of whatever broke at 16 px.</p>
<p><b>Part D: comprehension test.</b> Five people, no labels, exact answers recorded; at least two icons revised in response. Final presentation shows icons with bilingual labels.</p>`,
      checklist: ['Written family spec', 'Eight icons on one grid', 'Optical balance checked on one row', 'Pixel-fitted; 16 px versions simplified', 'Exports: SVG + PNG at 16/24/48/128', 'Comprehension test (5 people) recorded', 'At least two icons revised from testing', 'Shown with bilingual labels', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Family consistency', pts: 25, desc: 'Rules followed; set reads as one family.' },
        { name: 'Clarity & concept', pts: 20, desc: 'Each icon’s meaning is supported by test results.' },
        { name: 'Optical balance', pts: 15 },
        { name: 'Small-size performance', pts: 15 },
        { name: 'Testing & inclusive reasoning', pts: 15 },
        { name: 'Production & export', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which rule in your spec was hardest to keep, and which icon taught you the most when you tested it?', min: 150, max: 250 },
      hints: `<ul><li>Design the hardest icon first (often “language” or “accessibility information”); it will set the rules for the rest.</li>
<li>“Urgent” must not rely on red alone. Use shape (a triangle or burst) and a word.</li>
<li>For accessibility information, read <i>Extra Bold</i> p. 104 before choosing a wheelchair symbol; consider whether a broader symbol (an “i” for information, or words) serves more people.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q72', questions: [
      { q: 'Why does a keyline circle extend further than the keyline square?', options: ['Circles print larger', 'Circles look smaller at the same width, so they need extra size to look equal', 'It is a mistake', 'To save space'], answer: 1, why: 'Optical balance, like overshoot in type.' },
      { q: 'Which change most quickly makes one icon look like it belongs to another set?', options: ['A different stroke weight or corner style', 'A different meaning', 'A different file name', 'Being on another artboard'], answer: 0, why: 'Families are defined by shared rules.' },
      { q: 'A 2 px stroke designed at 24 px renders at 16 px as about…', options: ['2 px', '1.3 px, likely blurry', '3 px', '0 px'], answer: 1, why: '2 × 16/24 ≈ 1.33 px; simplify or redraw for small sizes.' },
      { q: 'Half-pixel offsets on straight edges cause…', options: ['Sharper icons', 'Blurred, two-pixel gray edges', 'Color shifts', 'Larger files'], answer: 1, why: 'Snap horizontal and vertical edges to whole pixels.' },
      { q: 'What should you do before Outline Stroke?', options: ['Nothing', 'Keep a live copy, since outlined strokes can no longer be changed globally', 'Rasterize', 'Delete the keylines'], answer: 1, why: 'Live strokes let you change the family weight later.' },
      { q: 'An icon-only button on a website needs…', options: ['Nothing else', 'An accessible name (e.g. aria-label) and ideally a visible label or tooltip', 'A red color', 'To be 128 px'], answer: 1, why: 'Screen readers and new users need the meaning in words.' },
      { q: 'Which shortcut opens Export for Screens?', options: ['Alt+Ctrl+E', 'Ctrl+E', 'Shift+Ctrl+S', 'Alt+Shift+Ctrl+W'], answer: 0, why: 'File > Export > Export for Screens.' },
      { q: 'Optical sizes for icons means…', options: ['Different colors per size', 'Separate, simplified drawings for small sizes', 'Only exporting SVG', 'Using bigger strokes everywhere'], answer: 1, why: 'Like type, icons may need different drawings at 16 and 48 px.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> “Icons of Inequality” (~p. 139); “UNHCR Logo” (~p. 136).</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “International Symbol of Access” (p. 104); “Disability Theory” (p. 36).</li>
<li><b>Web resource:</b> browse an open-source icon set’s published guidelines (for example, Google’s Material Symbols guidelines) and compare their rules to yours.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Which of your icons would you still not trust without a label? Why?', min: 80, max: 250 } }
  ]
};
