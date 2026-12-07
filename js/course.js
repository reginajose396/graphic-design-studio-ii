/* Course data: modules, projects, library, glossary, shortcuts */
'use strict';

const LIB = {
  pater16: '<i>The Politics of Design</i> (Pater, 2016)',
  pater21: '<i>CAPS LOCK</i> (Pater, 2021)',
  lupton: '<i>Extra Bold</i> (Lupton et al., 2021)',
  dj: '<i>Design Justice</i> (Costanza-Chock, 2020)',
  soc: '<i>Signs of Change</i> (Greenwald & MacPhee, eds., 2010)',
  lodder: '<i>Russian Constructivism</i> (Lodder, 1983)',
  mosco: '<i>The Political Economy of Communication</i> (Mosco, 2nd ed., 2009)',
  fuchs: '<i>Communication and Capitalism</i> (Fuchs, 2020)'
};

const MODULES = [
  { n: 1, title: 'Composition & Visual Weight', focus: 'Align, Pathfinder, Transform, artboards', lessons: ['1-1', '1-2'],
    summary: 'Composition as intentional relationships; visual weight; balance; negative space; tension; hierarchy, alignment and grids.',
    exercises: [
      { t: 'Six compositions', d: 'Six artboards using only black squares and circles: stable, unstable, crowded, empty, rising, falling.' },
      { t: 'Three balances', d: 'One set of shapes arranged as symmetrical, asymmetrical and radial versions.' },
      { t: 'Flyer rescue', d: 'Redesign an unbalanced flyer (find a real one or make a deliberately bad one) without changing any content. Before/after side by side, with a 100-word diagnosis.' }] },

  { n: 2, title: 'Gestalt & Negative Space', focus: 'Shape Builder, compound paths, Pen', lessons: ['2-1', '2-2'],
    summary: 'The mind completes, groups and separates. Gestalt principles explain why a few marks can read as a whole, and why negative space can carry meaning.',
    objectives: ['Demonstrate closure, proximity, similarity, continuity, figure-ground and common region with original diagrams.', 'Build clean negative-space symbols as compound paths.', 'Simplify a complex image into an icon through deliberate reduction.', 'Draw efficient Bézier paths with the fewest anchor points.'],
    lecture: `<p><b>Gestalt</b> (German: “form, whole”) describes perceptual tendencies to organize parts into wholes. They are tendencies, not laws, and they compete with each other:</p>
<ul><li><b>Closure:</b> we complete incomplete forms (the WWF panda is a classic example).</li><li><b>Proximity:</b> close items group together.</li><li><b>Similarity:</b> items sharing shape, color, size or orientation group together, even when apart.</li><li><b>Continuity:</b> the eye follows smooth paths over abrupt changes.</li><li><b>Figure-ground:</b> we separate a figure from its background, sometimes reversibly.</li><li><b>Common region:</b> items inside a shared boundary group, and this overrides proximity.</li></ul>
<p>Design decisions often come down to which principle wins when two conflict. Example: a colored row inside a box (common region) beats spacing (proximity).</p>
<div data-demo="figureground"></div>`,
    exercises: [
      { t: 'Gestalt diagrams', d: 'One original diagram each for closure, similarity, proximity and continuity, plus figure-ground and common region. Then analyze two commercial marks that rely on Gestalt.' },
      { t: 'Five negative-space symbols', d: 'Original symbols where the meaning lives in the cut-out. They must be true compound paths that pass the colored-background test.' },
      { t: 'Photo to icon in five steps', d: 'Trace a photo (Pen) and simplify it across five progressively simpler versions. The last must read at 24 px.' }],
    lab: { title: 'Pen, Shape Builder and compound paths', yt: 'pen tool curvature tool beginners', steps: [
      'Place a photo (File &gt; Place), lower its opacity to 50% in the Transparency panel, and lock its layer.',
      'Pen tool (<kbd>P</kbd>): click for corners, click-drag for curves. Put anchors at extremes (top, bottom, left, right of each curve), not in the middle of curves.',
      'Hold <kbd>Alt</kbd> while dragging a handle to break it (a corner between curves). Hold <kbd>Ctrl</kbd> to switch temporarily to Direct Selection.',
      'Alternative: Curvature tool (<kbd>Shift</kbd>+<kbd>~</kbd>). Click points and it curves automatically; double-click a point for a corner.',
      'Overlap simple shapes and use Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>): drag across regions to merge, <kbd>Alt</kbd>-click to delete.',
      'Make a compound path from separate shapes: select them → Object &gt; Compound Path &gt; Make (<kbd>Ctrl</kbd>+<kbd>8</kbd>).',
      'Check with Outline mode (<kbd>Ctrl</kbd>+<kbd>Y</kbd>): count anchor points. Fewer, well-placed anchors give smoother curves.'] },
    readings: [`${LIB.pater16}: “Words Divide, Pictures Unite” and “Icons of Inequality” (Pictograms section). Are pictograms really universal?`, `${LIB.lupton}: “International Symbol of Access” (p. 104). How did a symbol change disability politics?`] },

  { n: 3, title: 'Typography Fundamentals', focus: 'Character panel, kerning, tracking, leading', lessons: ['3-1', '3-2'],
    summary: 'Type anatomy, classification, and the three spacing controls: kerning, tracking and leading. Now applied with precision.',
    objectives: ['Label 20 parts of type anatomy.', 'Choose typefaces by structure, not just mood.', 'Kern display type optically; set tracking and leading for purpose.', 'Diagnose spacing problems in wordmarks.'],
    lecture: `<p>Start with the essentials: <b>kerning</b> is space between two characters, <b>tracking</b> is space across a range, <b>leading</b> is space between lines. You can see why kerning matters in a wordmark by rebuilding FedEx. At this level:</p>
<ul><li><b>Kern by area, not distance.</b> Aim for equal <i>volumes</i> of white between letters. Straight-straight pairs (HI) need the most space, round-round (OO) the least, and diagonal pairs (AV, LT, To) need negative kerning.</li>
<li><b>Metrics vs Optical kerning.</b> In the Character panel, “Metrics” uses the font’s built-in pairs, while “Optical” lets Illustrator calculate from shapes. Optical often helps with mixed fonts or poorly kerned fonts. Display type still needs manual kerning.</li>
<li><b>Tracking</b>: all caps and small text usually benefit from a little positive tracking; large headlines often from slight negative tracking. Never track lowercase body text widely.</li>
<li><b>Leading</b>: body text commonly sits at 120–145% of the type size. Display type can go tighter (90–110%), but watch ascenders and descenders colliding.</li>
<li><b>Classification</b>: humanist, transitional and modern (Didone) serifs; slab; grotesque, neo-grotesque, geometric and humanist sans; script; display. Introductory courses often frame serif as “classic” and sans as “modern.” <i>Extra Bold</i>’s “typographic binaries” section questions such gendered and cultural readings of type.</li></ul>
<div data-demo="typehier"></div>`,
    exercises: [
      { t: 'Type anatomy sheet', d: 'Set “Hamburgefonstiv” in a serif and a sans. Label baseline, x-height, cap height, ascender, descender, counter, bowl, stem, serif, terminal, aperture, crossbar, spine, ear, link, loop, shoulder, apex, vertex and tail.' },
      { t: 'Five treatments of one paragraph', d: 'One 80-word paragraph set five ways (classic book, editorial, signage, technical, expressive), varying face, size, leading, measure and alignment.' },
      { t: 'Fix five wordmarks', d: 'Type five fictional brand names and deliberately leave them unkerned. Then kern each optically. Show before/after at large size.' }],
    lab: { title: 'Kerning and spacing in the Character panel', yt: 'kerning tracking leading character panel', steps: [
      'Open Window &gt; Type &gt; Character (<kbd>Ctrl</kbd>+<kbd>T</kbd>). Show options from the panel menu for full controls.',
      'Type a wordmark at 120 pt. Set kerning to <b>0</b>, then click between two letters with the Type tool.',
      'Kern with <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> (each press moves 20/1000 em by default, set in Preferences &gt; Type). Add <kbd>Ctrl</kbd> for ×5.',
      'Select a range and use the same keys to <b>track</b>.',
      'Leading: <kbd>Alt</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd> with lines selected.',
      'Turn the word upside down (Rotate 180°) and check spacing again. Reading stops and you see shapes.',
      'When final, duplicate the type, hide the original, and Type &gt; Create Outlines (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>O</kbd>) for logo use.'] },
    readings: [`${LIB.lupton}: “Typographic Binaries” (p. 64).`, `${LIB.pater16}: Language & Typography section, e.g. “Modernist Men” (~p. 50) and “Ethnic Typography” (~p. 42).`] },

  { n: 4, title: 'Advanced & Expressive Typography', focus: 'Envelope Distort, Touch Type, custom lettering', lessons: ['4-1', '4-2'],
    summary: 'Type as image and voice. When letterforms carry emotion, distortion and scale become meaning, and they can also become stereotype.',
    objectives: ['Use scale, weight, width, baseline and rotation to express emotion.', 'Distort and modify letterforms non-destructively.', 'Recognize typographic stereotypes (“ethnic” fonts) and avoid them.', 'Study the Constructivist roots of type-as-structure.'],
    lecture: `<p>Expressive typography makes the <i>form</i> of the words part of the message. Precedents include Russian Constructivist posters and books (diagonal type, photomontage, bold sans and rules), Dada, psychedelic posters, punk zines, Paula Scher’s Public Theater work, and protest graphics in <i>Signs of Change</i>.</p>
<div class="callout warn"><p><b>Stereotype check.</b> “Chop-suey” or “Mexican” display faces turn cultures into costume. Pater’s “Ethnic Typography” chapter examines this. Ask: whose voice is this typeface pretending to be?</p></div>`,
    exercises: [
      { t: 'Six type-only posters', d: 'Black and white, one word or short phrase each, no images. Explore scale, crop, overlap, rotation and repetition.' },
      { t: 'One word, four emotions', d: 'Pick one neutral word (e.g. “NOW”). Make it express anger, joy, urgency and elegance using only type properties and distortion.' },
      { t: 'Word into object', d: 'Transform a word into a recognizable object while staying legible (e.g. “umbrella” forming an umbrella).' }],
    lab: { title: 'Envelope Distort and Touch Type', yt: 'envelope distort touch type tool', steps: [
      'Touch Type tool (<kbd>Shift</kbd>+<kbd>T</kbd>): click a single letter and scale, rotate or move it while it stays live, editable type.',
      'Object &gt; Envelope Distort &gt; Make with Warp (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>W</kbd>): try Arc, Flag and Bulge with low bend values.',
      'Make with Mesh (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>M</kbd>): drag mesh points with Direct Selection for organic shaping.',
      'Make with Top Object (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>C</kbd>): draw a shape on top of the text, select both, and the text fills the shape.',
      'Edit contents later: Object &gt; Envelope Distort &gt; Edit Contents. Expand only when final.',
      'Custom lettering: outline a word, then modify individual letters with Direct Selection, Width tool (<kbd>Shift</kbd>+<kbd>W</kbd>) on strokes, and Shape Builder.'] },
    readings: [`${LIB.lodder}: Constructivism’s move from art to “production.” Look at the typographic and poster work of Rodchenko, Stepanova and Klutsis as type-as-structure.`, `${LIB.pater16}: “Ethnic Typography” (~p. 42).`, `${LIB.soc}: survey the poster lettering, much of it hand-made under time pressure.`] },

  { n: 5, title: 'Color Theory & Perception', focus: 'Recolor Artwork, global swatches, blending', lessons: ['5-1', '5-2'],
    summary: 'Color relationships, simultaneous contrast and accessibility, plus a practical method for mixing brand-tinted neutrals.',
    objectives: ['Explain hue, saturation and brightness (HSB), and RGB/CMYK/hex conversion limits.', 'Build complementary neutral matrices with Blend.', 'Recolor artwork systematically with global swatches.', 'Test and fix low-contrast combinations.', 'Discuss color meaning as cultural, not universal.'],
    lecture: `<p>You likely know the color wheel, complements, advancing warm and receding cool colors, and the four color systems (CMYK for print, RGB for screens, hex for browsers, Pantone for brand matching). This module adds a specific <b>neutral-mixing method</b>, described below.</p>
<div data-demo="neutrals"></div>
<ul><li><b>Perfect gray:</b> make the brand color a <b>global</b> swatch, set a square to 10% tint, set another to 30% black, blend with 1 specified step, then Object &gt; Blend &gt; Expand and ungroup.</li>
<li><b>Perfect brown:</b> blend a color with its complement (1 step), expand, then blend that result with 20% gray.</li>
<li><b>Matrix:</b> four corner squares, rows blended with 5 steps, each row expanded, then the top row blended with the bottom row.</li></ul>
<p><b>Simultaneous contrast:</b> the same color looks different on different grounds. <b>Color meaning</b> is learned: white means mourning in parts of East Asia, and red is luck, danger or revolution depending on context. Pater’s color section (“Colour and Culture,” “National Colours”) documents examples.</p>
<div data-demo="contrast"></div>`,
    exercises: [
      { t: 'Complementary neutral matrix', d: 'From a four-color palette, build the perfect gray, the perfect brown and a 7×4 matrix using the Blend neutral method from Lesson 5.1. Label every swatch with hex and CMYK.' },
      { t: 'Four emotional recolorings', d: 'One abstract composition recolored for luxury, playful, organic and technology (use the example palettes in the brief as a starting point, then make your own). Note that these are associations, not rules.' },
      { t: 'Fix five low-contrast pairs', d: 'Find or make five failing text/background pairs. Fix each with the smallest change that passes WCAG AA, and keep the hue family.' }],
    lab: { title: 'Global swatches and Recolor Artwork', yt: 'recolor artwork global swatches', steps: [
      'Swatches panel → New Swatch → check <b>Global</b> and name it meaningfully (“Harbor Blue,” not “Blue 1”). Global swatches update everywhere when edited.',
      'Tint a global swatch in the Color panel with the T slider.',
      'Build the perfect gray, perfect brown and matrix (demo above). Object &gt; Blend &gt; Blend Options → Specified Steps; Object &gt; Blend &gt; Make (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>B</kbd>); Object &gt; Blend &gt; Expand.',
      'Select artwork → Edit &gt; Edit Colors &gt; Recolor Artwork. Use the color wheel, linked harmony handles, or “Color Library” to remap.',
      'Save each palette as a Color Group (folder icon in Swatches).',
      'Gradient Mesh / Freeform gradients for nuanced color: Mesh tool (<kbd>U</kbd>); Gradient panel → Freeform.'] },
    readings: [`${LIB.pater16}: Colour section, incl. “Colour and Culture,” “National Colours,” “The History of Colour in B&W,” “Shirley and the China Girls” (on skin-tone calibration in photography). Your earlier notes cite pp. 63–77; verify.`] },

  { n: 6, title: 'Grids & Editorial Layout', focus: 'Guides, area type, clipping masks', lessons: ['6-1', '6-2'],
    summary: 'Multi-column editorial structure: type in columns, images in modules, and the deliberate grid break.',
    objectives: ['Analyze and rebuild existing magazine grids.', 'Set threaded area type in columns.', 'Crop images with clipping masks inside grid modules.', 'Break a grid intentionally.'],
    lecture: `<p>Lesson 1.2 introduced grids. Editorial design adds pacing across spreads, typographic color (the gray value of a text block), captions and pull quotes, and image cropping as storytelling. InDesign is the industry tool for multi-page layout. Here you use Illustrator for single spreads, then move the system to InDesign for Project 2.</p><div data-demo="grid"></div>`,
    exercises: [
      { t: 'Rebuild three layouts', d: 'Choose three magazine spreads. Draw their grids over them (margins, columns, gutters, baseline), then rebuild each with placeholder content.' },
      { t: 'One article, three grids', d: 'The same 400-word article with headline, image and pull quote in one-, two- and three-column versions.' },
      { t: 'Break the grid', d: 'From the three-column version, make one deliberate, meaningful break. Write a 50-word justification.' }],
    lab: { title: 'Area type, threading and clipping masks', yt: 'area type options columns threading text clipping mask', steps: [
      'Type tool: drag a box to create area type. Type &gt; Area Type Options → Columns: 3, Gutter: 1p6 (0.25 in).',
      'Or thread separate boxes: click the out-port (small square at the bottom right) and click/drag a new box.',
      'Text wrap around an image: select the image → Object &gt; Text Wrap &gt; Make. The image must be above the text in stacking order.',
      'Clipping mask: draw a frame shape on top of a placed image, select both → Object &gt; Clipping Mask &gt; Make (<kbd>Ctrl</kbd>+<kbd>7</kbd>).',
      'Alternative: Draw Inside mode (bottom of toolbar, or <kbd>Shift</kbd>+<kbd>D</kbd> to cycle drawing modes) to draw directly into a shape.',
      'Paragraph and character styles keep editorial type consistent across pages.'] },
    readings: [`${LIB.pater16}: Information Graphics section, “Form Fail” and “Guidelines for Election Design.”`] },

  { n: 7, title: 'Symbols & Iconography', focus: 'Pen, offset paths, expand strokes', lessons: ['7-1', '7-2'],
    summary: 'From ideation to consistent icon families that work from 16 px to billboards, without assuming universality.',
    objectives: ['Generate 30+ concepts before refining one.', 'Define icon-family rules (grid, stroke, corners, terminals).', 'Test legibility at 16, 24, 48, 128 px.', 'Question “universal” pictograms.'],
    lecture: `<p>An icon family is a <b>system of rules</b>: a pixel grid (e.g. 24×24 with 2 px padding), one stroke weight, one corner radius, consistent terminals, consistent perspective (flat vs angled), and a shared visual weight. Rules make eight icons look like one family.</p>
<p>Illustrator’s built-in symbol libraries work like clip art, and they don’t belong in final work. <b>your own artwork saved as symbols</b> is useful: edit once, update every instance.</p>
<p>Pater documents pictograms that assume a default body or culture (“Icons of Inequality,” “Able or Disabled”). Test icons with real users.</p>`,
    exercises: [
      { t: '30 symbol sketches', d: 'One concept (e.g. “community,” “repair,” “shelter”), 30 different visual approaches in pencil: literal, metaphor, abstract, letter-based, negative space.' },
      { t: 'Eight-icon family', d: 'Eight icons for a fictional service (library, transit, clinic…), built on one grid with documented rules.' },
      { t: 'Scale test', d: 'Export at 16, 24, 48 and 128 px (Export for Screens). Fix what breaks: thin strokes, closed counters, tiny details.' }],
    lab: { title: 'Icon grid, Offset Path and Outline Stroke', yt: 'icon design pixel perfect grid', steps: [
      'New document 24 × 24 px artboards. Edit &gt; Preferences &gt; Guides & Grid → gridline every 1 px, subdivisions 1. View &gt; Show Grid (<kbd>Ctrl</kbd>+<kbd>"</kbd>), Snap to Pixel (or View &gt; Pixel Preview, <kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>Y</kbd>).',
      'Draw with 2 px strokes; set caps/corners in the Stroke panel (<kbd>Ctrl</kbd>+<kbd>F10</kbd>).',
      'Object &gt; Path &gt; Offset Path for even outlines or inner shapes.',
      'When final: Object &gt; Path &gt; Outline Stroke, then Pathfinder Unite so each icon is one clean shape.',
      'Save your own reusable pieces in the Symbols panel (drag artwork in, choose Graphic).',
      'File &gt; Export &gt; Export for Screens (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>E</kbd>) with scales 16/24/48/128 px.'] },
    readings: [`${LIB.pater16}: Pictograms section, “Icons of Inequality” (~p. 139), “Able or Disabled” (~p. 138), “UNHCR Logo” (~p. 136).`, `${LIB.lupton}: “International Symbol of Access” (p. 104).`] },

  { n: 8, title: 'Logo & Identity', focus: 'Pathfinder, optical alignment, vector refinement', lessons: ['8-1', '8-2'],
    summary: 'A complete identity process, from research and positioning to primary, secondary and monochrome marks.',
    objectives: ['Run a six-step design process: define, collect, brainstorm, develop, feedback, improve.', 'Write a positioning statement from a competitive audit.', 'Develop three distinct concepts with 20 thumbnails each.', 'Refine marks optically and test them at small sizes and in one color.'],
    lecture: `<p>A useful framing: <b>brand</b> is the audience’s perception, <b>identity</b> is the designed visual system, and the <b>logo</b> is the identifier. Research comes first. Sketch before you open the software. Do not ask clients their favorite color. Do not fall in love with your ideas.</p>
<p>Redesign considerations: cost, existing brand equity, and above all <b>purpose</b>. Is the change evolutionary or revolutionary?</p>
<p>Studio II adds a critical lens. Pater’s <i>CAPS LOCK</i> (“The Designer as Brander”: “Making Marks / Corporate Identity,” “Contrabrand / Stealth Branding,” “Selling the City”) asks what branding does socially. Mosco’s idea of <b>commodification</b> (of content, audiences and labor) describes the economy branding operates in. You can make strong commercial identities and still see this clearly.</p>`,
    exercises: [
      { t: 'Three concepts, one client', d: 'Fictional client brief, competitive audit of 6–8 competitors, positioning statement (“Our ___ is the only ___ that ___”), mood board.' },
      { t: '20 thumbnails per concept', d: 'Sixty thumbnails total, small and fast. Circle the strongest three per concept.' },
      { t: 'Mark system', d: 'For the chosen concept: primary lockup, secondary (stacked or icon-only), and a monochrome version. Test at 16 px and on dark and photographic backgrounds.' }],
    lab: { title: 'Vector refinement and optical correction', yt: 'logo design pathfinder optical alignment', steps: [
      'Place the scanned sketch on a locked template layer (Layer options → Template dims it).',
      'Build the mark from geometric primitives plus Pathfinder (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>F9</kbd>): Unite, Minus Front, Intersect, Exclude.',
      'Refine curves with Direct Selection (<kbd>A</kbd>). Remove unnecessary anchors (Object &gt; Path &gt; Simplify, or the Delete Anchor tool <kbd>-</kbd>).',
      'Optically correct: overshoot round forms about 1–3% beyond flat ones; nudge triangles toward their point; thin horizontal strokes slightly compared with vertical ones.',
      'Make all variants on separate artboards. Test in one color (black) and reversed (white on black) before adding color.',
      'Package: File &gt; Export &gt; Export for Screens (PNG, SVG) and Save As PDF/AI for print.'] },
    readings: [`${LIB.pater21}: “The Designer as Brander” (from p. 131).`, `${LIB.mosco}: ch. 1, “Commodifying content, audiences, and labor.”`] },

  { n: 9, title: 'Patterns & Graphic Systems', focus: 'Pattern, Blend, Repeat, Appearance', lessons: ['9-1', '9-2'],
    summary: 'Extending an identity beyond the logo through patterns, motifs and rules that generate new layouts.',
    objectives: ['Build seamless patterns with Pattern Options.', 'Derive a motif from a logo.', 'Use Repeat (radial/grid/mirror) and the Appearance panel for editable systems.', 'Apply a system across three formats.'],
    lecture: `<p>Brand guidelines work like a company’s constitution: logo families, minimum sizes, clear space, color breakdowns and named colors. A <b>graphic system</b> is the generative part: patterns, crops, shapes and rules that let many people make consistent new work.</p>
<p>Patterns carry cultural histories (textiles, tiling, Islamic geometric art). Study them, credit them, and don’t lift sacred or community-specific motifs as decoration.</p>`,
    exercises: [
      { t: 'Three seamless patterns', d: 'Geometric, organic and typographic. Each must tile without visible seams at two scales.' },
      { t: 'Logo-derived motif', d: 'Extract a motif from your Module 8 mark (a curve, a counter, an angle) and build a pattern and two supporting graphic elements.' },
      { t: 'System in three formats', d: 'Apply the system to a business card, a social post and a tote bag or banner mockup.' }],
    lab: { title: 'Pattern Options, Repeat and Appearance', yt: 'pattern options make pattern repeat', steps: [
      'Select artwork → Object &gt; Pattern &gt; Make. Name the pattern.',
      'Tile Type: Grid, Brick by Row, Brick by Column, Hex by Column/Row. Adjust width/height and spacing; enable “Size Tile to Art” to start.',
      'Edit art inside the pattern-editing mode. The preview updates live. Click Done.',
      'Scale a pattern fill without scaling the object: double-click the Scale tool → uncheck Transform Objects, check Transform Patterns.',
      'Object &gt; Repeat &gt; Radial / Grid / Mirror for live, editable repeats.',
      'Appearance panel (<kbd>Shift</kbd>+<kbd>F6</kbd>): stack multiple fills and strokes on one object; save as a Graphic Style.'] },
    readings: [`${LIB.lodder}: Popova and Stepanova’s textile designs, where Constructivist geometry met mass production.`, `${LIB.pater16}: “Cultural Thievery” (~p. 126).`] },

  { n: 10, title: 'Photography & Storytelling', focus: 'Photoshop masks, adjustments, compositing', lessons: ['10-1', '10-2'],
    summary: 'Cropping, treatment and selection shape narrative. Images are never neutral evidence.',
    objectives: ['Use cropping to change meaning.', 'Composite non-destructively with masks and adjustment layers.', 'Audit representation in image sets.', 'Use Image Trace when (and only when) appropriate.'],
    lecture: `<p>Pater’s “Shirley and the China Girls” and “The Face of Image Technology” show that even camera calibration encoded a default skin tone. Crop, angle, light and selection all construct the story. A <b>representation audit</b> asks: who is shown, doing what, from whose point of view, and who is missing?</p>
<p>Image Trace (Properties → Quick Actions → Image Trace → Expand) is for turning raster art into vectors. It is useful for textures and hand-made marks. It is not a substitute for drawing logos.</p>`,
    exercises: [
      { t: 'Five crops of one image', d: 'One photograph, five crops telling five different stories. Caption each.' },
      { t: 'Three image-treatment posters', d: 'The same image as duotone, high-contrast threshold/trace, and cut-paper collage (Saul Bass-inspired, original).' },
      { t: 'Representation audit', d: 'Audit 20 images from one organization’s website or campaign. Tally who appears and in what roles. Write 300 words with recommendations.' }],
    lab: { title: 'Photoshop masks and adjustments; Illustrator Image Trace', yt: 'photoshop layer mask adjustment layers', steps: [
      'Photoshop: select the subject (Select &gt; Subject), refine (Select &gt; Select and Mask), then add a layer mask (mask icon at the bottom of the Layers panel). Paint black/white on the mask to hide/reveal.',
      'Add adjustment layers (Curves, Hue/Saturation, Gradient Map for duotone) instead of editing pixels.',
      'Clip an adjustment to one layer: <kbd>Alt</kbd>-click between layers (creates a clipping mask).',
      'Illustrator: place a high-contrast image → Properties → Image Trace → choose a preset (Black and White Logo, Sketched Art, 3/6/16 Colors). Open Window &gt; Image Trace to adjust Threshold/Paths/Noise.',
      'Expand to get editable vectors; clean up with the Smooth tool and Simplify.'] },
    readings: [`${LIB.pater16}: Photography section, “Shirley and the China Girls” (~p. 90), “The Face of Image Technology” (~p. 92), “Matters of Perspective,” “Painting History” (~p. 98).`, `${LIB.pater16}: “Fake Diversity” (~p. 120), “The Family of Man” (~p. 124).`] },

  { n: 11, title: 'Inclusive & Accessible Design', focus: 'Contrast testing, accessible typography, Figma components', lessons: ['11-1', '11-2'],
    summary: 'Design for the full range of people: accessibility standards, plain language, bilingual design and honest data.',
    objectives: ['Apply WCAG contrast thresholds and test with real tools.', 'Set accessible typography (size, measure, spacing, hierarchy).', 'Design bilingual materials with equal standing for both languages.', 'Build accurate infographics from public data.', 'Use Figma components and auto layout.'],
    lecture: `<p>Key thresholds (WCAG 2.x): 4.5:1 for normal text, 3:1 for large text (≥ 24 px, or ≥ 18.66 px bold) and for non-text UI parts. Never rely on color alone. Pair color with icons, labels or patterns.</p>
<p>Testing tools: the <b>WAVE</b> extension (wave.webaim.org) and Firefox DevTools’ Accessibility tab (<kbd>F12</kbd> → Accessibility → Check for issues). They calculate differently, so run both.</p>
<p><i>Design Justice</i> adds: “Nothing about us without us.” Accessibility is not a final checklist but a question of who designs. Costanza-Chock’s chapters “Design Values” and “Design Practices” are central here.</p>
<div data-demo="contrast"></div>`,
    exercises: [
      { t: 'Accessible bilingual flyer', d: 'A community flyer in two languages with equal hierarchy (not a “translation footnote”). Passes AA. Test it printed in grayscale.' },
      { t: 'Redesign a public form', d: 'A real, confusing public form (benefits, permits, library card). Redesign it for clarity: grouping, labels, plain language, error prevention.' },
      { t: 'Honest infographic', d: 'An infographic from public data (census, city open data). Cite the source on the graphic; avoid truncated axes and misleading area scaling.' }],
    lab: { title: 'Accessibility testing and Figma components', yt: 'figma components auto layout beginners', steps: [
      'Check every text/background pair with a contrast checker (the one in this app’s Critique Studio works offline).',
      'In Illustrator, View &gt; Proof Setup &gt; Color blindness (Protanopia/Deuteranopia), then View &gt; Proof Colors to preview.',
      'Figma: build a button. Select → Auto layout (<kbd>Shift</kbd>+<kbd>A</kbd>) → set padding on your 8 px system.',
      'Create component (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>K</kbd>). Add variants (default/hover/disabled) with visible, not color-only, differences.',
      'For web output: run WAVE and the Firefox accessibility checker; fix errors and log what changed.'] },
    readings: [`${LIB.dj}: Introduction; ch. 1 “Design Values: Hard-Coding Liberation?”; ch. 2 “Design Practices: ‘Nothing about Us without Us’.”`, `${LIB.lupton}: “Disability Theory” (p. 36), “Equality vs. Equity” (p. 21), “Meet Mythical Norm” (p. 30).`, `${LIB.pater16}: “Misinformation Graphics” (~p. 164), “Architecture of Choice” (~p. 170), “Form Fail” (~p. 173).`] },

  { n: 12, title: 'Art Direction & Design Systems', focus: 'Brand systems, mockups, export', lessons: ['12-1', '12-2'],
    summary: 'Directing a campaign across print and digital, presenting it, taking critique and revising.',
    objectives: ['Write a creative brief.', 'Art-direct a unified campaign across formats.', 'Document a system in a style guide.', 'Present, receive critique and revise.'],
    lecture: `<p>Art direction is deciding what the work should <i>feel</i> like and keeping every piece consistent with that decision. Style guides document logo usage, clear space, minimum sizes, named colors with print and screen values, typography, imagery and voice.</p>
<p>For public-interest work, the hard questions come from <i>Signs of Change</i>, <i>CAPS LOCK</i> (“The Designer as Activist,” and the six design collectives) and Fuchs’ <i>Communication and Capitalism</i>: who owns the message, who benefits, and how communities speak for themselves.</p>`,
    exercises: [
      { t: 'Creative brief + mood board', d: 'One-page brief (problem, audience, insight, message, tone, deliverables, constraints) and a mood board that defines a visual vocabulary.' },
      { t: 'Unified campaign', d: 'Poster, two social formats and a web hero, all clearly one campaign.' },
      { t: 'Present · critique · revise', d: 'Record a 5-minute presentation. Collect critique (peers, community members, or the Critique Studio rubric). Revise and document the changes.' }],
    lab: { title: 'Mockups and export', yt: 'export for screens asset export artboards', steps: [
      'Artboards for every format, named clearly (Artboards panel).',
      'File &gt; Export &gt; Export for Screens (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>E</kbd>): choose artboards, formats (PNG, JPG, SVG, PDF) and scales/suffixes.',
      'Asset Export panel for individual elements (drag artwork in).',
      'Print: File &gt; Save As → Adobe PDF (Press Quality / PDF/X-4), add bleed in Document Setup when needed.',
      'Mockups: place flat exports into Photoshop mockup templates via Smart Objects (double-click the Smart Object layer, paste or place art, save). Use mockups you have the rights to.'] },
    readings: [`${LIB.pater21}: “The Designer as Activist” and the six collectives (Brave New Alps, Common Knowledge, Cooperativa de Diseño, Mídia NINJA, Open Source Publishing, The Public).`, `${LIB.soc}: social movement graphics, 1960s to now.`, `${LIB.fuchs}: on communication, ownership and the commons.`, `${LIB.dj}: ch. 3 “Design Narratives,” ch. 5 “Design Pedagogies.”`] }
];

/* Where each module's three core exercises are done: a lesson id (inside that lesson's main assignment) or null (optional extra practice). */
const EX_COVERED = {
  1: [null, null, null], 2: ['2-1', '2-2', '2-2'], 3: ['3-1', '3-2', '3-2'], 4: ['4-1', '4-1', null],
  5: ['5-1', null, '5-2'], 6: ['6-1', '6-1', '6-2'], 7: ['7-1', '7-2', '7-2'], 8: ['8-1', '8-1', '8-2'],
  9: ['9-1', '9-2', '9-2'], 10: ['10-1', '10-2', '10-1'], 11: ['11-1', '11-2', '11-2'], 12: ['12-1', '12-2', '12-2']
};
MODULES.forEach(m => { m.exCovered = EX_COVERED[m.n] || []; });

const PROJECTS = [
  { id: 'p1', weeks: '1–3', title: 'Six Experimental Posters', brief: 'Six coordinated 11 × 17 in black-and-white posters exploring composition, Gestalt, hierarchy and typography. They must work as a series: shared system, six distinct ideas.',
    milestones: ['Theme and series concept chosen', '36 thumbnails (6 per poster)', 'Grid and type system defined', 'Six first drafts', 'Critique round (Critique Studio)', 'Revisions + final export (PDF at 11 × 17 in)', 'Process book / rationale (300–500 words)'] },
  { id: 'p2', weeks: '4–6', title: 'Eight-Page Magazine', brief: 'Eight pages including cover: editorial grid, type hierarchy, color palette and visual style. Original content or public-domain text with credit.',
    milestones: ['Topic and audience defined', 'Flatplan (page-by-page plan)', 'Grid + paragraph/character styles', 'Cover concepts (3)', 'Full draft of all 8 pages', 'Critique + revision', 'Print-ready PDF + spreads mockup'] },
  { id: 'p3', weeks: '7–9', title: 'Commercial Brand Identity', brief: 'A complete identity for a fictional (or real, with permission) business: research, positioning, sketches, logo variants, typography, icons, patterns, applications and a style guide.',
    milestones: ['Client brief + competitive audit', 'Positioning statement + mood board', '60 thumbnails, 3 concepts', 'Logo system (primary/secondary/mono)', 'Icons + pattern + palette (neutral matrix)', 'Applications (5+)', 'Style guide (12+ pages)'] },
  { id: 'p4', weeks: '10–12', title: 'Public-Interest Campaign', brief: 'A campaign addressing a real community need, ideally co-designed with people affected: poster, social graphics, bilingual flyer, infographic and landing page.',
    milestones: ['Community need identified; conversation with at least 2 affected people', 'Creative brief', 'Concepts + mood board', 'Poster + social set', 'Bilingual flyer (AA contrast)', 'Infographic with cited source', 'Landing page (Figma) + accessibility test', 'Presentation + revision log'] }
];

const GENERAL_RUBRIC = [
  { name: 'Composition / balance', pts: 20 }, { name: 'Typography / hierarchy', pts: 20 }, { name: 'Color / contrast', pts: 15 },
  { name: 'Concept / originality', pts: 15 }, { name: 'Technical execution', pts: 15 }, { name: 'Communication / accessibility', pts: 10 }, { name: 'Presentation / rationale', pts: 5 }
];

const PROJECT_SHEET_FIELDS = [
  ['overview', 'Project overview'], ['concept', 'Concept'], ['message', 'Message (what must the audience understand?)'], ['objective', 'Objective (what should change?)'],
  ['audience', 'Target audience'], ['techniques', 'Design techniques (illustration, sketching, photo, 3D, textures, typography, lettering…)'],
  ['tools', 'Software / tools'], ['soft', 'Soft skills used (communication, research, collaboration…)'], ['deliverables', 'Deliverables & formats'], ['statement', 'Statement: what you learned, applied, and recommend']
];

/* Supplemental labs */
const EXTRA_LABS = [
  { t: 'Liquify tools', d: 'Warp (<kbd>Shift</kbd>+<kbd>R</kbd>), Twirl, Pucker, Bloat, Scallop, Crystallize, Wrinkle. They share a flyout with the Width tool. Double-click a tool to set brush size and intensity. Use on organic forms; avoid for logos (they add many anchors).', yt: 'warp twirl pucker bloat crystallize wrinkle tools' },
  { t: 'Live Paint', d: 'Select overlapping paths → Object &gt; Live Paint &gt; Make (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>X</kbd>), then fill regions with the Live Paint Bucket (<kbd>K</kbd>) like a coloring book. Expand when done.', yt: 'live paint bucket' },
  { t: 'Brushes', d: 'Create Calligraphic, Scatter, Art, Pattern and Bristle brushes (Brushes panel <kbd>F5</kbd> → New Brush). Art brushes stretch artwork along a path; Pattern brushes need corner and side tiles.', yt: 'create art brush pattern brush' },
  { t: 'Symbol Sprayer', d: 'Symbol Sprayer (<kbd>Shift</kbd>+<kbd>S</kbd>) scatters symbol instances; companion tools shift, scrunch, size, spin, stain, screen and style them. Use with your own symbols, not stock clip art.', yt: 'symbol sprayer tool' },
  { t: 'Graphic styles & 3D', d: 'Save Appearance stacks as Graphic Styles (<kbd>Shift</kbd>+<kbd>F5</kbd>). Effect &gt; 3D and Materials (newer versions; older: Effect &gt; 3D &gt; Extrude & Bevel / Revolve).', yt: '3d and materials effect' },
  { t: 'Character styles, glyphs, outlines', d: 'Window &gt; Type &gt; Character/Paragraph Styles; Glyphs panel (Type &gt; Glyphs) for alternates and ligatures; Create Outlines (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>O</kbd>).', yt: 'glyphs panel opentype alternates' },
  { t: 'Shear, Reshape, Flare, Spiral', d: 'Shear (under Rotate/Scale group) slants objects; Reshape adjusts paths while keeping their overall form; Flare creates lens flares (rarely appropriate); Spiral (under Line Segment group) draws spirals; press arrow keys while dragging to change winds.', yt: 'shear tool reshape tool spiral tool' },
  { t: 'Manual vs auto tracing', d: 'Compare Image Trace (B&W, grayscale, color presets) with manual Pen tracing of the same image. Count anchors and judge edge quality.', yt: 'image trace vs pen tool tracing' }
];

/* “Name that tool” drill */
const TOOL_DRILL = [
  { tool: 'Scissors', opts: ['Scissors', 'Knife', 'Slice'], why: 'Scissors (<kbd>C</kbd>) cuts a path at a point, producing open paths. Knife cuts through shapes along a freehand line, producing closed shapes. Slice is for web export regions.', draw: 'scissors' },
  { tool: 'Knife', opts: ['Scissors', 'Knife', 'Reshape'], why: 'The Knife cuts filled shapes along a drawn line, producing separate closed shapes.', draw: 'knife' },
  { tool: 'Reflect', opts: ['Rotate', 'Reflect', 'Shear'], why: 'Reflect (<kbd>O</kbd>) mirrors across an axis.', draw: 'reflect' },
  { tool: 'Shear', opts: ['Shear', 'Rotate', 'Scale'], why: 'Shear slants an object along an axis.', draw: 'shear' },
  { tool: 'Pucker', opts: ['Bloat', 'Pucker', 'Scallop'], why: 'Pucker pulls edges toward the cursor; Bloat pushes outward.', draw: 'pucker' },
  { tool: 'Crystallize', opts: ['Scallop', 'Crystallize', 'Wrinkle'], why: 'Crystallize adds spiky, outward points to an outline; Scallop adds curved inward details.', draw: 'crystallize' },
  { tool: 'Twirl', opts: ['Twirl', 'Spiral', 'Warp'], why: 'Twirl rotates and smears paths around the cursor; Spiral draws a new spiral path.', draw: 'twirl' },
  { tool: 'Live Paint Bucket', opts: ['Live Paint Bucket', 'Mesh', 'Shape Builder'], why: 'Live Paint fills the regions created by overlapping paths, even where no closed shape exists.', draw: 'livepaint' },
  { tool: 'Width', opts: ['Warp', 'Width', 'Pen'], why: 'The Width tool (<kbd>Shift</kbd>+<kbd>W</kbd>) varies stroke thickness along a path.', draw: 'width' },
  { tool: 'Convert Anchor Point', opts: ['Pen', 'Convert Anchor Point', 'Direct Selection'], why: 'Convert Anchor Point (<kbd>Shift</kbd>+<kbd>C</kbd>) toggles a point between corner and smooth.', draw: 'convert' }
];

const READING_LIBRARY = [
  { b: LIB.pater16, use: 'Modules 2–7, 10–11', note: 'Sections: Language & Typography; Colour; Photography; Pictograms; Information Graphics. Section and chapter titles here come from the book’s contents page; page numbers marked ~ are approximate.' },
  { b: LIB.pater21, use: 'Modules 8, 12', note: 'Part 1: Designer as Scribe (p. 21), Engineer (p. 75), Brander (p. 131), Salesperson (p. 181). Part 2: Worker, Entrepreneur, Amateur, Educator. Part 3: Hacker, Futurist, Philanthropist, Activist; six design collectives.' },
  { b: LIB.lupton, use: 'Modules 1, 3, 11', note: 'Theory (feminism p. 10, systemic racism p. 12, anti-racism p. 14, intersectionality p. 16, equality vs. equity p. 21, disability theory p. 36, typographic binaries p. 64); History (International Symbol of Access p. 104); Work (internships, wage gaps, salary transparency…).' },
  { b: LIB.dj, use: 'Modules 1, 11, 12, Project 4', note: 'Introduction; 1 Design Values; 2 Design Practices (“Nothing about Us without Us”); 3 Design Narratives; 4 Design Sites; 5 Design Pedagogies; Directions for Future Work.' },
  { b: LIB.soc, use: 'Modules 1, 4, 12, Project 4', note: 'Exhibition catalog of social-movement graphics. Your file appears to be a scan without searchable text, so no page references are given.' },
  { b: LIB.lodder, use: 'Modules 4, 6, 9', note: 'The standard scholarly account of Constructivism’s shift from art to production. Your file appears to be a scan without searchable text, so no page references are given.' },
  { b: LIB.mosco, use: 'Module 8 (critical lens)', note: 'Ch. 1 Overview (incl. “Commodifying content, audiences, and labor,” “Structuration”); ch. 2–3 What is political economy?' },
  { b: LIB.fuchs, use: 'Module 12, Project 4', note: 'Critical theory of communication under capitalism (University of Westminster Press). Your copy is a .mobi file, which couldn’t be read here, so no chapters are cited.' }
];

const GLOSSARY = [
  ['Active space', 'Negative space that creates emphasis, movement or meaning.'], ['Alignment', 'Relationships created through shared edges, axes and baselines.'],
  ['Asymmetrical balance', 'Unequal, non-mirrored elements that counterbalance.'], ['Balance', 'Distribution of perceived visual weight; symmetrical, asymmetrical, radial or all-over.'],
  ['Baseline', 'The line letters sit on.'], ['Bleed', 'Artwork extending past the trim edge so no white edge appears after cutting.'],
  ['Brand / identity / logo', 'Perception / designed visual system / identifier.'], ['Closure', 'Gestalt tendency to complete incomplete forms.'],
  ['CMYK / RGB / hex', 'Print inks / screen light / web notation of RGB.'], ['Common region', 'Gestalt: items within a shared boundary group together.'],
  ['Compound path', 'Multiple paths acting as one object, with holes where they overlap.'], ['Continuity', 'Gestalt: the eye follows smooth paths.'],
  ['Contrast', 'Difference in size, value, color, weight, shape, texture or direction.'], ['Counter', 'Enclosed or partly enclosed space within a letter.'],
  ['Emphasis', 'Creation of a focal point.'], ['Figure-ground', 'Perceptual separation of subject from background.'],
  ['Global swatch', 'A swatch whose edits update everywhere it is used, including tints.'], ['Grid', 'A system of margins, columns, gutters and rows organizing a layout.'],
  ['Gutter', 'The space between columns.'], ['Hierarchy', 'Intended order of attention and understanding.'],
  ['Kerning', 'Space between two specific characters.'], ['Leading', 'Vertical distance between baselines.'],
  ['Negative space', 'Unoccupied area around, between or within elements; not necessarily white.'], ['Optical alignment', 'Adjusting position based on perception rather than measurement.'],
  ['Overshoot', 'Round letters extending slightly past baseline and cap height to look the same size.'], ['Positioning statement', '“Our ___ is the only ___ that ___”.'],
  ['Proximity', 'Grouping by closeness.'], ['Radial balance', 'Elements organized around a center.'],
  ['Repetition', 'Recurring elements establishing consistency.'], ['Rhythm', 'Visual progression and implied movement through repetition with variation.'],
  ['Scale / proportion', 'Relative sizes and relationships.'], ['Similarity', 'Gestalt: like items group together.'],
  ['Tension', 'Perceived instability, anticipation or pressure.'], ['Tracking', 'Uniform spacing across a range of characters.'],
  ['Unity / harmony', 'Coherence among elements.'], ['Visual weight', 'Perceived prominence of an element.'], ['x-height', 'Height of lowercase letters without ascenders.']
];

const SHORTCUTS = [
  ['Tools', [['V', 'Selection'], ['A', 'Direct Selection'], ['P', 'Pen'], ['Shift+~', 'Curvature'], ['T', 'Type'], ['Shift+T', 'Touch Type'], ['M', 'Rectangle'], ['L', 'Ellipse'], ['\\', 'Line Segment'], ['B', 'Paintbrush'], ['Shift+B', 'Blob Brush'], ['N', 'Pencil'], ['Shift+E', 'Eraser'], ['C', 'Scissors'], ['R', 'Rotate'], ['O', 'Reflect'], ['S', 'Scale'], ['Shift+R', 'Warp'], ['Shift+W', 'Width'], ['E', 'Free Transform'], ['Shift+M', 'Shape Builder'], ['K', 'Live Paint Bucket'], ['U', 'Mesh'], ['G', 'Gradient'], ['I', 'Eyedropper'], ['W', 'Blend'], ['Shift+S', 'Symbol Sprayer'], ['Shift+O', 'Artboard'], ['Shift+P', 'Perspective Grid'], ['Shift+C', 'Convert Anchor Point'], ['H / Space', 'Hand'], ['Z', 'Zoom']]],
  ['Edit & arrange', [['Ctrl+G', 'Group'], ['Ctrl+Shift+G', 'Ungroup'], ['Ctrl+F', 'Paste in Front'], ['Ctrl+B', 'Paste in Back'], ['Ctrl+Shift+V', 'Paste in Place'], ['Ctrl+D', 'Transform Again'], ['Ctrl+2', 'Lock'], ['Ctrl+Alt+2', 'Unlock All'], ['Ctrl+3', 'Hide'], ['Ctrl+Shift+]', 'Bring to Front'], ['Ctrl+Shift+[', 'Send to Back'], ['Ctrl+J', 'Join'], ['Ctrl+7', 'Clipping Mask'], ['Ctrl+8', 'Make Compound Path'], ['Ctrl+Alt+B', 'Blend > Make'], ['Ctrl+Alt+Shift+W', 'Envelope > Make with Warp'], ['Ctrl+Shift+O', 'Create Outlines'], ['D', 'Default fill/stroke'], ['Shift+X', 'Swap fill/stroke'], ['[ / ]', 'Eraser/brush size smaller/larger']]],
  ['View', [['Ctrl+Y', 'Outline / Preview'], ['Ctrl+R', 'Rulers'], ['Ctrl+;', 'Show/Hide Guides'], ['Ctrl+Alt+;', 'Lock Guides'], ['Ctrl+5', 'Make Guides'], ['Ctrl+U', 'Smart Guides'], ['Ctrl+"', 'Show Grid'], ['Ctrl+Alt+Y', 'Pixel Preview'], ['Ctrl+H', 'Hide Edges'], ['Ctrl+0', 'Fit Artboard'], ['Ctrl+1', 'Actual Size']]],
  ['Type', [['Ctrl+T', 'Character panel'], ['Ctrl+Alt+T', 'Paragraph panel'], ['Alt+←/→', 'Kern / track'], ['Ctrl+Alt+←/→', 'Kern / track ×5'], ['Alt+↑/↓', 'Leading'], ['Ctrl+Shift+>/<', 'Increase/decrease size']]],
  ['Panels', [['Shift+F7', 'Align'], ['Shift+F8', 'Transform'], ['Ctrl+Shift+F9', 'Pathfinder'], ['F6', 'Color'], ['F7', 'Layers'], ['F5', 'Brushes'], ['Ctrl+F9', 'Gradient'], ['Ctrl+F10', 'Stroke'], ['Ctrl+Shift+F10', 'Transparency'], ['Shift+F6', 'Appearance'], ['Shift+F5', 'Graphic Styles'], ['Ctrl+Shift+F11', 'Symbols'], ['Alt+Ctrl+E', 'Export for Screens']]]
];
