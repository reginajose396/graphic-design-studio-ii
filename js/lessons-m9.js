/* Module 9 — Patterns & Graphic Systems: two full lessons */
'use strict';

LESSONS['9-1'] = {
  id: '9-1', module: 9, title: 'Pattern, Repetition & Symmetry',
  sub: 'How a single motif becomes a surface: tiles, repeat types, symmetry and the history patterns carry',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Explain what patterns do in design: rhythm, texture, identity and meaning.</li>
<li>Name the parts of a repeat: motif, tile, repeat type, spacing and scale.</li>
<li>Build seamless patterns with Illustrator’s Pattern Options, and test them at two scales.</li>
<li>Identify the basic symmetry operations and build each one in Illustrator.</li>
<li>Use Object &gt; Repeat (Radial, Grid, Mirror) and Blend for live, editable repetition.</li>
<li>Study pattern traditions with credit, and tell borrowing a principle from taking a motif.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · What patterns do', stage: 'explain', html: `
<p>A pattern is a motif repeated by a rule. That makes it different from a single image: the viewer reads the <b>rule</b> as much as the motif. Patterns do four main jobs:</p>
<div class="tablewrap"><table><tr><th>Job</th><th>What it means</th><th>Example</th></tr>
<tr><td><b>Rhythm</b></td><td>Regular intervals the eye can predict (Module 1’s repetition and rhythm)</td><td>A border of evenly spaced marks on a menu</td></tr>
<tr><td><b>Texture</b></td><td>From a distance, the motif disappears into a surface quality</td><td>A quiet tonal pattern behind text</td></tr>
<tr><td><b>Identity</b></td><td>A recognizable surface that signals an organization without its logo</td><td>A bakery’s wrapping paper or bag</td></tr>
<tr><td><b>Meaning</b></td><td>Patterns can carry place, community, belief and history</td><td>Regional textiles; protest banners</td></tr></table></div>
<h3>Three families for the exercises</h3>
<ul><li><b>Geometric:</b> built from circles, polygons and grids. Tends to read as ordered, technical or modern.</li>
<li><b>Organic:</b> plants, water, hand-drawn forms. Tends to read as warm, natural or crafted.</li>
<li><b>Typographic:</b> letters, glyphs or words as the motif. The reader may try to read it, so choose characters whose shapes are worth looking at.</li></ul>
<p class="muted">These are tendencies, not rules. A loose hand-drawn grid can feel organic; a perfectly symmetric flower can feel cold.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Anatomy of a repeat', stage: 'demonstrate', html: `
<p>Every pattern has five decisions: the <b>motif</b>, the <b>tile</b> (the rectangle or hexagon that repeats), the <b>repeat type</b> (how tiles are offset), the <b>spacing</b> and the <b>scale</b>. Illustrator’s Pattern Options panel exposes all five.</p>
<div data-demo="tile"></div>
<h3>Seamless, on purpose</h3>
<p>A pattern is <b>seamless</b> when you can’t see where one tile ends and the next begins. In Illustrator’s Pattern Options, motifs may cross the tile edge and neighbors overlap correctly. In hand-made, scanned or raster tiles, anything that leaves one edge must come back in on the opposite edge, or you get a visible seam. Crossing the edge is also what stops a pattern from looking like a grid of boxed stickers.</p>
<h3>The squint test</h3>
<p>Most patterns are seen from a distance before they are seen up close. Squint, or step back from a print, and look for accidental stripes, diagonal lines, clumps and holes. They come from the rule, not the motif, so fix them by changing the offset, spacing or rotation.</p>
<h3>Test at two scales</h3>
<p>A pattern used on a business card and on a tote bag is the same pattern at different physical sizes. Print it at both. Small: does detail fill in? Large: does the repeat become obvious and mechanical?</p>` },

    { id: 'lec3', title: 'Lecture 3 · Symmetry: the moves behind every repeat', stage: 'demonstrate', html: `
<p>Repeating patterns are built from four moves: <b>translation</b> (slide), <b>reflection</b> (flip), <b>rotation</b> (turn) and <b>glide reflection</b> (flip and slide). Knowing them lets you plan a pattern instead of nudging copies until it looks right.</p>
<div data-demo="symmetry"></div>
<h3>Geometric traditions</h3>
<p>Many traditions build complex patterns from simple constructions: a circle divided into equal parts, a grid, a rotation. Islamic geometric design is one of the best known: star and polygon patterns are constructed with compass and straightedge from a few rules. Quilt blocks, Japanese <i>kumiko</i> lattices and many textile traditions use the same moves.</p>
<div class="callout warn"><p><b>Study principles; don’t lift motifs.</b> Learning how a pattern is constructed (division of a circle, rotation, interlacing) is a design education. Copying a specific community’s sacred or identifying motif onto a product is taking. Credit the tradition you studied, and leave its specific symbols where they belong.</p></div>` },

    { id: 'lec4', title: 'Lecture 4 · Ornament, history and credit', stage: 'critique', html: `
<p>Pattern has been both celebrated and condemned in design history, and the arguments still shape taste.</p>
<ul><li><b>Collecting ornament.</b> Owen Jones’ <i>The Grammar of Ornament</i> (1856) gathered ornament from many cultures and drew general principles from it. It was a huge influence, and it was also a colonial-era project of collecting other people’s forms.</li>
<li><b>Rejecting ornament.</b> Adolf Loos’ lecture “Ornament and Crime” (c. 1910) called ornament wasteful and primitive. His argument helped shape modernist minimalism, and it relied on a ranking of cultures that we should question.</li>
<li><b>Pattern for everyone.</b> Lyubov Popova and Varvara Stepanova designed geometric textiles for Soviet mass production in the 1920s (Lodder, <i>Russian Constructivism</i>), bringing avant-garde form into everyday clothing.</li>
<li><b>Borrowing and taking.</b> Pater’s “Cultural Thievery” (<i>The Politics of Design</i>, ~p. 126) asks when borrowing becomes taking. Patterns travel easily as decoration, so credit, context and permission matter.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “the repeat is visible,” “it reads as stripes when I squint,” “the tile edge cuts the motif,” “the motif is too detailed for this scale,” “where does this motif come from, and did we credit it?”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find two examples. Identify the motif, the repeat type and the symmetry moves. Then squint: what does the pattern look like from across a room?</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Textiles &amp; wallpaper · England</p><h3>William Morris</h3><p>Wallpapers and fabrics such as “Strawberry Thief” (1883). Dense organic repeats that hide the tile through mirrored and interlocking forms.</p></div>
<div class="card"><p class="eyebrow">Constructivist textiles · USSR</p><h3>Lyubov Popova &amp; Varvara Stepanova</h3><p>Geometric textile designs for factory printing in the 1920s: simple motifs, strong rhythm, made for mass production.</p></div>
<div class="card"><p class="eyebrow">Printed textiles · Finland</p><h3>Maija Isola for Marimekko</h3><p>“Unikko” (1964): a huge, simplified poppy whose scale changes how a repeat feels on a dress or a curtain.</p></div>
<div class="card"><p class="eyebrow">Architecture &amp; tilework · Spain</p><h3>The Alhambra, Granada</h3><p>Islamic geometric tile and plaster work, long studied by artists and mathematicians for its range of symmetries. Study the construction, not the motifs.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M09_L01_Patterns</code> · Letter · 6 artboards: <code>geometric</code>, <code>organic</code>, <code>typographic</code>, <code>scale-test</code>, <code>symmetry</code>, <code>radial</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Pattern Options', yt: 'pattern options make pattern', steps: [
          'Draw a motif about 1 in wide. Select it → Object &gt; Pattern &gt; Make. Name the pattern in the Pattern Options panel.',
          'Try each Tile Type: Grid, Brick by Row, Brick by Column, Hex by Column, Hex by Row. For brick types, try the Brick Offset menu (1/2, 1/3…).',
          'Turn on “Size Tile to Art” and change H Spacing and V Spacing; turn it off and drag the tile with the Pattern Tile tool (top-left icon in Pattern Options).',
          'Set Copies to 5 × 5 and Dim Copies to 50% so you can see the repeat. Move the motif across the tile edge and watch the overlap.',
          'Click Done. The pattern is now a swatch. Fill a large rectangle with it.'] },
        { id: 'B', title: 'Lab B · Scale, move and edit a pattern fill', yt: 'transform pattern only scale pattern fill', steps: [
          'Scale only the pattern: double-click the Scale tool (<kbd>S</kbd>), uncheck Transform Objects, check Transform Patterns.',
          'Move or rotate only the pattern: hold <kbd>~</kbd> (tilde) while dragging with the Selection or Rotate tool.',
          'Edit: double-click the swatch to re-enter Pattern Options. Every object using the swatch updates.',
          'Duplicate the swatch before making a variation (drag it to the New Swatch icon), so you keep the original.',
          'On the <code>scale-test</code> artboard, fill a 2 × 3.5 in rectangle and a 14 × 16 in rectangle (scaled down) with the same pattern. Print both at 100%.'] },
        { id: 'C', title: 'Lab C · Symmetry moves and Repeat', yt: 'repeat radial grid mirror', steps: [
          'Reflection: select the motif, press <kbd>O</kbd> (Reflect), <kbd>Alt</kbd>-click where the axis should be, choose Vertical, click Copy.',
          'Rotation: press <kbd>R</kbd>, <kbd>Alt</kbd>-click the shared corner, enter 90°, Copy, then <kbd>Ctrl</kbd>+<kbd>D</kbd> twice for a pinwheel.',
          'Radial: select a motif → Object &gt; Repeat &gt; Radial. Set Number of Instances and Radius in the Properties panel. Double-click into a copy to edit them all.',
          'Grid: Object &gt; Repeat &gt; Grid. Drag the handles for spacing; in Properties, choose Grid Type (Grid, Brick by Row, Brick by Column) and flip rows or columns to make reflection and glide patterns.',
          'Mirror: Object &gt; Repeat &gt; Mirror for live bilateral symmetry. Object &gt; Expand when the design is final.'] },
        { id: 'D', title: 'Lab D · Blends for rhythm', yt: 'blend tool specified steps replace spine', steps: [
          'Draw two shapes of different size and color. Object &gt; Blend &gt; Make (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>B</kbd>).',
          'Object &gt; Blend &gt; Blend Options: Specified Steps (try 6, 12, 30) to control rhythm.',
          'Draw a curved path, select it and the blend → Object &gt; Blend &gt; Replace Spine. The rhythm now follows the curve.',
          'Use a blend as a border or a stripe motif, then make it a pattern (Object &gt; Pattern &gt; Make works on blends).'] }
      ] },

    { id: 'assign', title: 'Main assignment 9.1 · Three Seamless Patterns', stage: 'independent', type: 'assignment', assignment: {
      id: 'a91',
      brief: `<p>This assignment is Week 9 core exercise 1, plus a symmetry study.</p>
<p><b>Part 1:</b> design three original seamless patterns: one <b>geometric</b>, one <b>organic</b> and one <b>typographic</b>. Use one shared palette of 2–4 colors so they could belong to the same client. Each must tile with no visible seams, and be shown at two scales (as on a business card and as on a tote bag).</p>
<p><b>Part 2:</b> a symmetry sheet. Take one lopsided motif of your own and show it under the six operations from the demo (translate, mirror, glide, half-turn, quarter-turn, radial). Label each.</p>
<p><b>Part 3:</b> a short source note for each pattern: what traditions, designers or objects you studied, and what principle (not motif) you took from them.</p>`,
      checklist: ['Three original patterns: geometric, organic, typographic', 'Shared palette of 2–4 colors', 'No visible seams at 5 × 5 copies', 'Each pattern shown at two scales, printed at 100%', 'Squint test done; accidental stripes or clumps fixed', 'Symmetry sheet with six labeled operations', 'Source note for each pattern (principle studied, credited)', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Seamless construction', pts: 20, desc: 'No visible tile edges; motif crosses edges cleanly.' },
        { name: 'Rhythm and coverage', pts: 20, desc: 'Even or deliberately uneven; passes the squint test.' },
        { name: 'Range across three families', pts: 15 },
        { name: 'Scale testing', pts: 15, desc: 'Works small and large, or adjusted for each.' },
        { name: 'Symmetry sheet accuracy', pts: 15 },
        { name: 'Sources and credit', pts: 15, desc: 'Principles credited; no lifted sacred or identifying motifs.' }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which pattern changed most when you scaled it, and why? What did the squint test reveal that you couldn’t see up close?', min: 150, max: 250 },
      hints: `<ul><li>Start the typographic pattern with characters that have interesting counters (&amp;, g, a, @), not whole words.</li>
<li>If a pattern looks like stripes, try Brick by Row or a slight rotation of every other motif.</li>
<li>Keep these files: you’ll choose one direction to connect to your Module 8 mark in Lesson 9.2.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q91', questions: [
      { q: 'A pattern is “seamless” when…', options: ['It uses one color', 'You can’t see where one tile ends and the next begins', 'It has no motif', 'It is made in Photoshop'], answer: 1, why: 'The repeat hides its own edges.' },
      { q: 'In a hand-made or raster tile, a motif that leaves the right edge must…', options: ['Be deleted', 'Re-enter on the left edge', 'Be made larger', 'Change color'], answer: 1, why: 'Otherwise the edge cuts it and a seam appears. Illustrator’s Pattern Options handles this overlap for you.' },
      { q: 'Brick by Row differs from Grid because…', options: ['Tiles are hexagons', 'Every other row is offset, which breaks up straight columns', 'It only works with text', 'It rotates every motif'], answer: 1, why: 'The offset stops the eye tracking straight columns.' },
      { q: 'The squint test mainly checks…', options: ['Spelling', 'How the overall rhythm reads from a distance', 'File size', 'Print bleed'], answer: 1, why: 'Accidental stripes, clumps and holes show up when detail blurs.' },
      { q: 'Flipping and sliding half a step at once is…', options: ['Translation', 'Glide reflection', 'Rotation', 'Scaling'], answer: 1, why: 'Like a trail of footprints.' },
      { q: 'How many ways (wallpaper groups) can a flat, endlessly repeating pattern combine symmetry moves?', options: ['4', '7', '17', 'Unlimited'], answer: 2, why: 'There are exactly 17, a mathematical result.' },
      { q: 'To scale a pattern fill without scaling the object you…', options: ['Use Effect > Scale', 'Double-click the Scale tool and check only Transform Patterns', 'Change the swatch color', 'Expand the object'], answer: 1, why: 'Transform Patterns on, Transform Objects off.' },
      { q: 'Which is the most responsible use of a pattern tradition you studied?', options: ['Copy a sacred motif onto merchandise', 'Learn and credit its construction principles, and design your own motif', 'Trace a photo of it', 'Use it without mentioning the source'], answer: 1, why: 'Borrow principles with credit; don’t take specific identifying motifs.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Lodder, <i>Russian Constructivism</i>:</b> the sections on Popova and Stepanova’s textile and clothing design.</li>
<li><b>Pater, <i>The Politics of Design</i>:</b> “Cultural Thievery” (~p. 126).</li>
<li><b>Further reading:</b> Owen Jones, <i>The Grammar of Ornament</i> (1856; public domain scans are widely available); Adolf Loos, “Ornament and Crime.”</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Find a pattern in your home or neighborhood (fabric, tile, wallpaper, a fence). Describe its motif, repeat and symmetry. Where do you think it comes from?', min: 80, max: 250 } }
  ]
};

LESSONS['9-2'] = {
  id: '9-2', module: 9, title: 'From Motif to Graphic System',
  sub: 'Extending an identity beyond the logo with motifs, styles and rules other people can follow',
  time: 'about 7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Define a graphic system and explain how it differs from a logo and from brand guidelines.</li>
<li>Derive a motif from a logo without turning the logo into wallpaper.</li>
<li>Use global swatches, the Appearance panel and Graphic Styles to keep a system editable.</li>
<li>Apply one system across three formats of different shapes and sizes.</li>
<li>Write rules clear enough that someone else could make the next piece.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · What a graphic system is', stage: 'explain', html: `
<p>A logo identifies. A <b>graphic system</b> is everything else that makes an organization recognizable when the logo is small, absent or cropped off: patterns, shapes, crops, color ratios, type rules, image treatments and layouts.</p>
<div class="tablewrap"><table><tr><th>Part</th><th>Question it answers</th><th>Ember &amp; Oat example</th></tr>
<tr><td><b>Elements</b></td><td>What are the pieces?</td><td>Mark, grain motif, sun-arc shape, two typefaces, three colors</td></tr>
<tr><td><b>Rules</b></td><td>How do they combine?</td><td>Pattern only in a bottom band; logo never on pattern</td></tr>
<tr><td><b>Templates</b></td><td>Where do people start?</td><td>Card, social post, flyer and sign files with styles set up</td></tr>
<tr><td><b>Examples</b></td><td>What does good use look like?</td><td>Five finished applications, with one “don’t” for each rule</td></tr></table></div>
<p>Brad Frost’s <i>Atomic Design</i> (2016), written for interfaces, describes the same logic: small parts (atoms) combine into larger ones (molecules, organisms) by rules. Brand systems work the same way.</p>
<h3>Consistent, not identical</h3>
<p>A strong system lets pieces vary (different formats, messages, seasons) while staying recognizable. Too few rules and the pieces drift apart; too many and every piece looks the same and the system feels rigid. Where to sit between those depends on who will use it: a large team of strangers usually needs tighter rules than one designer.</p>` },

    { id: 'lec2', title: 'Lecture 2 · From mark to motif', stage: 'demonstrate', html: `
<p>The most useful motifs are <b>parts</b> of the mark: a curve, a counter, an angle, a stroke ending. They connect the system to the logo without repeating the logo itself.</p>
<div data-demo="motif"></div>
<h3>Ways to derive a motif</h3>
<ul><li><b>Extract</b> a part (the sun arc, one grain).</li>
<li><b>Abstract</b> a quality: the mark’s angle or stroke weight becomes a stripe or a shape language.</li>
<li><b>Crop</b> the mark heavily, so it becomes a large graphic shape at the edge of a layout.</li>
<li><b>Echo</b> the construction: if the mark is built on a 30° grid, build the pattern on it too.</li></ul>
<div class="callout warn"><p><b>Logo wallpaper</b> (repeating the whole logo) tends to weaken it as a signature and can look like a luxury monogram print. It is a valid choice for some brands, but make it on purpose.</p></div>` },

    { id: 'lec3', title: 'Lecture 3 · Rules across formats', stage: 'demonstrate', html: `
<p>Apply the system to three formats that differ in shape, size and use. If it holds up on a small card, a square screen and a large bag, it will probably hold up elsewhere.</p>
<div data-demo="system"></div>
<h3>Tools that keep a system editable in Illustrator</h3>
<ul><li><b>Global swatches</b> (Module 5): change a brand color once and every object updates.</li>
<li><b>Pattern swatches</b>: one source for every application. Recolor Artwork can make colorways of a pattern swatch.</li>
<li><b>The Appearance panel</b> (<kbd>Shift</kbd>+<kbd>F6</kbd>): stack several fills, strokes and effects on one object, such as a cream fill, a pattern fill on top, and an offset stroke.</li>
<li><b>Graphic Styles</b> (<kbd>Shift</kbd>+<kbd>F5</kbd>): save an appearance stack and apply it with one click, so “brand band” always looks the same.</li>
<li><b>Symbols</b> (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>F11</kbd>, Module 7) for repeated elements like the mark.</li></ul>` },

    { id: 'lec4', title: 'Lecture 4 · Writing the rules, and who they serve', stage: 'critique', html: `
<p>A rule is useful when someone who wasn’t in the room can follow it. Compare:</p>
<div class="tablewrap"><table><tr><th>Vague</th><th>Usable</th></tr>
<tr><td>“Use the pattern tastefully.”</td><td>“Pattern appears only in a bottom band, 30% of the format’s height, at a 30 px module.”</td></tr>
<tr><td>“Keep it on brand.”</td><td>“Brown for text; orange for one accent per piece; cream for grounds.”</td></tr>
<tr><td>“Give the logo room.”</td><td>“Clear space equals the height of the sun arc on all sides.”</td></tr></table></div>
<p>Pair each rule with a correct example and an incorrect one. Show why it exists (“so text stays readable on the pattern”), so people can make good decisions in cases the rule didn’t predict.</p>
<h3>Systems for communities</h3>
<p>Tenants’ associations, mutual-aid networks and campaigns often rely on volunteers using free tools. Their systems work best with fewer, simpler rules, free or widely available typefaces, templates in tools people already have (Canva, Google Slides, a word processor), and patterns that photocopy well. A system that only a trained designer can use doesn’t serve them (<i>Design Justice</i>).</p>
<div class="callout"><p><b>Critique vocabulary:</b> “these pieces don’t read as one family,” “the rule is too vague to follow,” “the motif is too close to the logo,” “the system can’t flex for this format,” “who will actually make the next piece?”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find at least three applications. List the elements and write down three rules you can infer.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Event identity · Germany</p><h3>Otl Aicher, Munich 1972 Olympics</h3><p>A light, cool color palette, a strict grid and a family of pictograms applied to everything from posters to signs.</p></div>
<div class="card"><p class="eyebrow">Event identity · Mexico</p><h3>Lance Wyman, Mexico 68</h3><p>The parallel lines of the “68” logotype expanded into patterns on posters, clothing and streets.</p></div>
<div class="card"><p class="eyebrow">Cultural identity · USA</p><h3>Paula Scher, The Public Theater</h3><p>A typographic system (from 1994) using mixed wood-type-style letterforms that bends to every season while staying recognizable.</p></div>
<div class="card"><p class="eyebrow">Generative identity · USA</p><h3>MIT Media Lab (2011)</h3><p>An algorithmically generated identity that gave individuals their own variation of the mark: a system of rules rather than one fixed image.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M09_L02_System</code> · Letter · artboards: <code>motif</code>, <code>pattern</code>, <code>styles</code>, <code>card</code> (3.5 × 2 in, 0.125 in bleed), <code>social</code> (1080 × 1080 px), <code>tote</code>, <code>rules</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Extract the motif', yt: 'shape builder pathfinder divide extract shape', steps: [
          'Paste your Module 8 mark on the <code>motif</code> artboard. Lock the original on its own layer and work on a copy.',
          'Select the copy → Pathfinder &gt; Divide, then ungroup (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>G</kbd>). Each piece is now separate.',
          'Pull out candidate parts. Or use the Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>) to merge pieces into a new shape.',
          'Make 6–10 candidate motifs. Test each in black at 0.25 in, and keep 2–3.'] },
        { id: 'B', title: 'Lab B · Pattern swatch and colorways', yt: 'recolor artwork pattern swatch colorways', steps: [
          'Make a pattern from your best motif (Object &gt; Pattern &gt; Make), using your global brand swatches.',
          'Fill a rectangle with it. With the rectangle selected, open Recolor Artwork (Edit &gt; Edit Colors &gt; Recolor Artwork).',
          'Make three colorways: a loud one, a medium one and a quiet tonal one. Recolor saves each as a new pattern swatch.',
          'Check the contrast of each colorway (Module 5 contrast tool) and note where text may sit.'] },
        { id: 'C', title: 'Lab C · Appearance stacks and Graphic Styles', yt: 'appearance panel multiple fills graphic styles', steps: [
          'Draw a rectangle. Open Appearance (<kbd>Shift</kbd>+<kbd>F6</kbd>). Set the fill to cream.',
          'Click Add New Fill. Set it to your pattern swatch; drag it above the cream fill. Set it to 60% opacity if you want a quieter texture.',
          'Add New Stroke, 2 pt brown. Then Effect &gt; Path &gt; Offset Path (−4 pt) on the stroke only, for an inset border.',
          'Open Graphic Styles (<kbd>Shift</kbd>+<kbd>F5</kbd>) and click New Graphic Style. Name it “Brand band.” Apply it to another shape with one click.',
          'Change the pattern swatch, and watch every “Brand band” update.'] },
        { id: 'D', title: 'Lab D · Three formats and mockups', yt: 'business card social post mockup artboards', steps: [
          'Card artboard: set bleed to 0.125 in (File &gt; Document Setup). Extend background and pattern to the bleed line; keep text 0.125 in inside the trim.',
          'Social artboard: 1080 × 1080 px. Use the same pattern at the same printed-looking scale; check it on your phone.',
          'Tote: draw a simple bag outline or place your own photo of a bag. Put the artwork on top and set its blending mode to Multiply (Transparency panel) so the fabric shows through.',
          'Line up all three on one artboard to compare. Apply your rules; fix anything that breaks them.'] }
      ] },

    { id: 'assign', title: 'Main assignment 9.2 · Graphic System in Three Formats', stage: 'independent', type: 'assignment', assignment: {
      id: 'a92',
      brief: `<p>This assignment combines Week 9 core exercises 2 and 3, and becomes the pattern and applications part of Project 3.</p>
<p><b>Client:</b> the same one you developed in Module 8 (Ember &amp; Oat, your fictional business, or your logo redesign).</p>
<p><b>Deliver:</b> (1) a motif sheet: 6–10 candidate motifs derived from your mark, with the 2–3 you kept circled; (2) one logo-derived pattern in three colorways; (3) two supporting graphic elements (for example a cropped shape, a border, a divider or a frame); (4) the system applied to a business card, a square social post and a tote bag or banner mockup; (5) a one-page rule sheet with 5–8 rules, each with a do and a don’t.</p>`,
      checklist: ['Motif sheet: 6–10 candidates derived from the mark', 'Pattern in three colorways, contrast noted', 'Two supporting graphic elements', 'Business card with bleed', 'Square social post', 'Tote bag or banner mockup', 'Rule sheet: 5–8 specific rules, each with do / don’t', 'Global swatches and a saved Graphic Style in the file', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Motif derivation', pts: 20, desc: 'Clearly related to the mark, without becoming logo wallpaper.' },
        { name: 'Pattern craft', pts: 15, desc: 'Seamless, tested at scale, colorways usable.' },
        { name: 'Consistency across formats', pts: 20, desc: 'The three read as one family.' },
        { name: 'Flexibility', pts: 10, desc: 'The system adapts to different shapes without breaking.' },
        { name: 'Rule clarity', pts: 20, desc: 'Someone else could follow the rules.' },
        { name: 'File setup', pts: 15, desc: 'Global swatches, Graphic Styles, bleed, named artboards.' }
      ],
      reflect: { prompt: 'Reflection (150–250 words): give your rule sheet to someone else and ask them to sketch a fourth piece (a flyer or sign). What did they get right, and which rule did they misread?', min: 150, max: 250 },
      hints: `<ul><li>Write the rules while you design the three formats, not after. Each time you make a decision twice, it’s a rule.</li>
<li>If the tote looks like a different brand from the card, compare pattern scale first. It’s the usual culprit.</li>
<li>If you’re designing for a community group, test whether a volunteer could make a flyer from your rules in a free tool.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q92', questions: [
      { q: 'A graphic system differs from a logo because it…', options: ['Is always more colorful', 'Makes an organization recognizable even when the logo is small or absent', 'Replaces the logo', 'Only applies to websites'], answer: 1, why: 'Patterns, shapes, type and rules carry the identity beyond the mark.' },
      { q: 'The usual weakness of repeating the whole logo as a pattern is that it…', options: ['Is hard to make', 'Turns the signature into texture and can read as a monogram print', 'Needs more colors', 'Can’t be printed'], answer: 1, why: 'Most systems take a part of the mark instead, unless the monogram effect is intended.' },
      { q: 'Which rule is most usable?', options: ['Keep it on brand', 'Use the pattern tastefully', 'Pattern appears only in a bottom band, 30% of the height, at a 30 px module', 'Make it pop'], answer: 2, why: 'Specific, measurable and followable by someone else.' },
      { q: 'In Illustrator, saving a stack of fills, strokes and effects for reuse is done with…', options: ['Symbols', 'Graphic Styles', 'Artboards', 'Layers'], answer: 1, why: 'Graphic Styles (Shift+F5) store an Appearance stack.' },
      { q: 'If a pattern looks right on a card but like a different brand on a tote, check first…', options: ['The file name', 'Pattern scale', 'The printer', 'The font license'], answer: 1, why: 'Scale changes how a repeat reads more than almost anything else.' },
      { q: 'Lance Wyman’s Mexico 68 identity is known for…', options: ['A single fixed logo used nowhere else', 'Logotype lines that expanded into patterns across many surfaces', 'Photographic posters only', 'A monochrome sans serif only'], answer: 1, why: 'The logo’s lines became a pattern language.' },
      { q: 'A system for a volunteer-run group should usually have…', options: ['Many complex rules', 'Fewer, simpler rules and templates in tools volunteers already use', 'Only custom typefaces', 'No rules'], answer: 1, why: 'It must work for the people who will actually make the pieces.' },
      { q: 'Each rule in a guideline is strongest when paired with…', options: ['A longer paragraph', 'A correct example, an incorrect example and the reason', 'A different font', 'A price'], answer: 1, why: 'Reasons let people decide well in cases the rule didn’t predict.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Lodder, <i>Russian Constructivism</i>:</b> revisit Popova and Stepanova as designers of systems for production, not single images.</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> on designing with communities, applied here to who a system’s rules are written for.</li>
<li><b>Further reading:</b> Brad Frost, <i>Atomic Design</i> (2016, free online); the <i>NASA Graphics Standards Manual</i> (1975, reissued) as a classic example of written rules.</li></ul>
<p class="muted">Page numbers are left out where they could not be confirmed.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Think of an organization you can recognize without seeing its logo. What exactly gives it away: color, pattern, type, photography, tone? What would its rule sheet say?', min: 80, max: 250 } }
  ]
};
