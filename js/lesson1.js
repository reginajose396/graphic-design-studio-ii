/* Module 1, Lesson 1 — The Architecture of Design (full lesson) */
'use strict';
const yt = (q, app = 'Illustrator') => `https://www.youtube.com/results?search_query=${encodeURIComponent((['Illustrator', 'Photoshop', 'InDesign'].includes(app) ? 'Adobe ' : '') + app + ' ' + q + ' tutorial')}`;
const ytLink = (q, label) => `<a class="btn small" href="${yt(q)}" target="_blank" rel="noopener noreferrer">▶ ${label || 'Find video tutorials: ' + q}</a>`;

const LESSONS = {};

LESSONS['1-1'] = {
  id: '1-1', module: 1, title: 'The Architecture of Design',
  sub: 'Composition, visual weight, balance, negative space, tension and movement',
  time: 'about 6–7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<p>By the end of this lesson you should be able to:</p>
<ul>
<li>Identify the structural components of a composition (point, line, shape, form, space, value, texture) and the frame they live in.</li>
<li>Explain visual weight and name at least eight factors that influence it.</li>
<li>Distinguish <b>geometric</b> balance and alignment from <b>optical</b> balance and alignment.</li>
<li>Construct symmetrical, asymmetrical and radial arrangements on purpose.</li>
<li>Use negative space as an active element, not leftover background.</li>
<li>Recognize and deliberately create tension, movement and focal points.</li>
<li>Diagnose composition problems using precise critique vocabulary.</li>
<li>Apply these principles in Illustrator with Align, Transform, Rotate and Pathfinder.</li>
</ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Composition', stage: 'explain', html: `
<p><b>Composition is the intentional arrangement of elements within a defined space.</b> The key words are <i>intentional</i> and <i>defined</i>. Composition is not filling a page. It is building relationships: element to element, and element to frame.</p>
<p>Compare two pages with identical content. In the first, items are scattered, every block starts at a different left edge, and three things are equally large. The eye does not know where to start. In the second, related items are grouped, edges line up, and one element clearly leads. Nothing new was added. Only the relationships changed.</p>
<h3>Building blocks</h3>
<div class="tablewrap"><table><tr><th>Element</th><th>What it does</th></tr>
<tr><td>Point</td><td>Marks a location; a potential focal point.</td></tr>
<tr><td>Line</td><td>Direction, connection, boundary, implied movement.</td></tr>
<tr><td>Shape</td><td>A two-dimensional area or mass: geometric or organic.</td></tr>
<tr><td>Form</td><td>Volume, or the illusion of volume.</td></tr>
<tr><td>Space</td><td>Around, between and inside elements. It is always present and always doing something.</td></tr>
<tr><td>Value</td><td>Lightness and darkness. It is the primary engine of contrast and weight.</td></tr>
<tr><td>Texture</td><td>Surface detail, actual or implied.</td></tr></table></div>
<h3>The picture plane</h3>
<p>The picture plane is the defined surface: an artboard, poster, business card or phone screen. Many designers start composition with <b>format</b> (know what the final output will be) for the same reason. A shape’s meaning changes with its relationship to the frame. Centered may feel stable. Elevated may feel suspended. Low may feel grounded. Close to an edge may feel tense. These are <i>tendencies</i>, not fixed meanings: context, culture and content can override them.</p>
<div data-demo="pictureplane"></div>
<p><b>Try this:</b> put the square at exactly 200/200 (center), then move it 25 px up. Many people find the raised version more “settled.” This is the optical-center idea, and it comes back in Lecture 3.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Visual weight', stage: 'demonstrate', html: `
<p><b>Visual weight is perceived prominence. It has nothing to do with physical mass.</b> It is the pull an element exerts on attention. Eight factors interact:</p>
<ol>
<li><b>Size.</b> Larger elements usually carry more weight.</li>
<li><b>Value.</b> Dark on light, or bright on dark, tends to dominate.</li>
<li><b>Saturation.</b> Vivid colors stand out among muted ones.</li>
<li><b>Complexity.</b> Unusual or irregular shapes attract attention.</li>
<li><b>Texture.</b> Detail adds visual information.</li>
<li><b>Isolation.</b> A separated element can become the focal point.</li>
<li><b>Orientation.</b> Diagonals or rotation disrupt a regular order.</li>
<li><b>Semantic importance.</b> Faces, words and familiar symbols pull attention through meaning.</li>
</ol>
<p>In the demo below, only one variable changes at a time. This is how you should study weight: <b>isolate a variable, then predict, then look</b>.</p>
<div data-demo="weight"></div>
<h3>Weight in typography</h3>
<p>Type has weight too: size, stroke weight, width, tracking, leading, capitalization and density. Below, DESIGN and STUDIO start out equally large and bold. Both are perfectly legible, and yet there is no hierarchy. <b>Legibility does not guarantee effective hierarchy.</b></p>
<div data-demo="typehier"></div>
<h3>Contrast vs weight</h3>
<p><b>Contrast</b> is a difference. <b>Visual weight</b> is the resulting prominence. Text-to-background luminance contrast can be measured (WCAG ratios), which is useful for accessibility. But a passing ratio does not make a design good. “Is black on red readable?” depends on <i>which</i> red and how large the text is. Assess composition separately.</p>
<div data-demo="contrast"></div>` },

    { id: 'lec3', title: 'Lecture 3 · Balance', stage: 'demonstrate', html: `
<p><b>Balance is the distribution of visual weight</b> across a composition. Think of a seesaw: a small figure far from the fulcrum can counter a large figure near it. Below is that seesaw as a working model. It multiplies area by distance (for circles, r² × d).</p>
<div class="callout warn"><p><b>Label this clearly in your mind: it is a mechanical analogy, not a formula for perception.</b> It ignores value, color, isolation, direction and meaning, and all of those change perceived weight. Use it to build intuition, then trust trained looking.</p></div>
<div data-demo="seesaw"></div>
<h3>Four kinds of balance</h3>
<ul>
<li><b>Symmetrical:</b> mirrored or near-mirrored across an axis (vertical, horizontal or both). Often reads as formal, stable, orderly, institutional. The U.S. Capitol is a classic example of vertical symmetry.</li>
<li><b>Asymmetrical:</b> unequal elements counterbalance without mirroring. For example, a large shape against several small ones, a light large shape against a dark small one, or an image mass against a block of dense text. Often reads as dynamic and contemporary.</li>
<li><b>Radial:</b> elements organized around a center, such as spokes, concentric rings or rotating petals.</li>
<li><b>Crystallographic / all-over:</b> weight spread evenly across the surface, as in patterns and textiles. There is no single focal point.</li>
</ul>
<div data-demo="balance"></div>
<h3>Geometric vs optical alignment</h3>
<p>Illustrator’s Align panel centers <b>bounding boxes</b>. Your eye centers <b>perceived mass</b>. A right-pointing triangle centered by bounding box looks too far left, because its mass piles up on the flat side. Designers nudge it right until it <i>looks</i> centered, usually somewhere between the bounding-box center and the true centroid.</p>
<div data-demo="optical"></div>
<p>The same logic explains why round letters (O, C, S) <b>overshoot</b> the baseline and cap height slightly, why diagonal letter pairs (AV, LT) need tighter kerning, and why irregular logo marks need manual nudging after alignment. Optical corrections are perceptual and context-dependent, so there is no single correct number.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Negative space', stage: 'explain', html: `
<p><b>Positive space</b> is occupied by the subject. <b>Negative space</b> is around, between or inside elements. It does not have to be white. Apple’s iPod silhouette ads are a well-known example: the colored ground is negative space.</p>
<ul><li><b>Passive space</b> supports reading: margins, line spacing, room around a logo.</li>
<li><b>Active space</b> creates emphasis, movement and relationships. The shape of the gap becomes part of the message.</li></ul>
<div data-demo="figureground"></div>
<h3>Classic marks to analyze (view them in their official sources)</h3>
<ul>
<li><b>FedEx</b> (Landor Associates, 1994): the arrow formed between the E and x.</li>
<li><b>WWF panda</b>: implied contours. The panda’s outline is completed by the viewer, not drawn.</li>
<li><b>Toblerone</b> (classic mountain mark): a bear hidden in the mountain’s negative space.</li>
</ul>
<p>Not every logo needs a hidden symbol. What matters more often is that <b>internal spaces</b> (counters, gaps, cutouts) stay open enough to survive at small sizes.</p>
<h3>Density is a strategy, not a mistake</h3>
<div data-demo="density"></div>
<p>A dense skincare promotion with bursts and many offers signals value and urgency. A spacious version with one product and generous margins signals calm and premium. <b>Neither density nor minimalism is universally superior.</b> Choose for audience and purpose. Pater’s <i>The Politics of Design</i> is a useful corrective here: “clean” minimalism is itself a culturally specific taste, not a neutral default.</p>` },

    { id: 'lec5', title: 'Lecture 5 · Tension and movement', stage: 'explain', html: `
<p><b>Tension</b> is perceived instability, anticipation or pressure. It is not automatically bad, and it is often the most interesting thing on a page. Sources include near-touching gaps, cropping, overlaps, extreme scale contrast, diagonals and unexpected alignments.</p>
<div data-demo="tension"></div>
<p>The measurement shown in the demo is calculated from the actual geometry. Get in the habit of checking real values in Illustrator’s Transform panel or with Smart Guides (<kbd>Ctrl</kbd>+<kbd>U</kbd>), so that what you <i>intend</i> and what you <i>built</i> match.</p>
<h3>Direction and movement</h3>
<div data-demo="direction"></div>
<p>Rhythm shows up in logos such as SoundCloud, Cisco and Adidas, where repetition with variation implies motion. Associations of direction (“horizontal = rest,” “diagonal = action”) are learned, and they shift with reading direction and culture. Treat them as hypotheses to test with your audience.</p>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>Study each designer below using your own research in museum collections and reputable sources. For each, sketch one thumbnail diagram of its <b>structure</b> (not a copy of the artwork) and write three sentences: Where does weight sit? How is balance achieved? What does negative space do?</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Swiss / International Style</p><h3>Josef Müller-Brockmann</h3><p>Concert posters for the Tonhalle Zürich (1950s–70s) and <i>Grid Systems in Graphic Design</i> (1981). Look for geometric relationships, mathematical spacing and asymmetric balance on strict grids.</p></div>
<div class="card"><p class="eyebrow">Expressive typography</p><h3>Paula Scher</h3><p>Identity and posters for The Public Theater (from 1994). Look for density, scale contrast and “controlled chaos” held together by type. She also designed the Citi logo.</p></div>
<div class="card"><p class="eyebrow">Abstraction & negative space</p><h3>Saul Bass</h3><p><i>Anatomy of a Murder</i> poster and title sequence (1959). Look for fragmented figures, cut-paper edges, and negative space that carries narrative.</p></div>
<div class="card"><p class="eyebrow">AfriCOBRA, Chicago</p><h3>Barbara Jones-Hogu</h3><p><i>Unite</i> (1971, screenprint). Look for repetition, collective imagery, expressive hand lettering and all-over energy. This is a model of design as community voice, and it pairs with <i>Signs of Change</i>.</p></div>
</div>
<div class="callout"><p><b>Avoid a single canon.</b> European modernism is one tradition, not the standard of “good design.” <i>Extra Bold</i> and <i>Signs of Change</i> both widen the field. Look for work made by and for communities, not only for corporations.</p></div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `
<h3>Document setup</h3>
<p>File &gt; New (<kbd>Ctrl</kbd>+<kbd>N</kbd>) → name <code>GD2_M01_L01_Composition</code> · Width/Height 1080 × 1080 px · 12 artboards · spacing 100 px · RGB · raster effects 72 ppi · bleed 0. Open: Window &gt; Align (<kbd>Shift</kbd>+<kbd>F7</kbd>), Transform (<kbd>Shift</kbd>+<kbd>F8</kbd>), Pathfinder (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>F9</kbd>), Properties, Layers (<kbd>F7</kbd>), Swatches.</p>
<div class="callout"><p><b>Mac → Windows.</b> Many tutorials are recorded on a Mac and say “Option” or “Command.” On Windows, Option = <kbd>Alt</kbd> and Command = <kbd>Ctrl</kbd>.</p></div>`,
      labs: [
        { id: 'A', title: 'Lab A · Symmetry', yt: 'align to artboard', steps: [
          'Rectangle tool (<kbd>M</kbd>): click once on the artboard and enter 250 × 250 px. Fill black, stroke none (press <kbd>D</kbd> then <kbd>Shift</kbd>+<kbd>X</kbd> and remove the stroke).',
          'Move it to the upper-left area. <kbd>Alt</kbd>-drag a duplicate to the right, holding <kbd>Shift</kbd> to stay horizontal.',
          'Select both → Align panel → Vertical Align Center.',
          'Select the pair and <kbd>Alt</kbd>+<kbd>Shift</kbd>-drag it downward to make four squares.',
          'Group them (<kbd>Ctrl</kbd>+<kbd>G</kbd>). In Align, set <b>Align To: Artboard</b>, then Horizontal Align Center and Vertical Align Center.',
          'Draw a circle (<kbd>L</kbd>, <kbd>Shift</kbd>-drag) and center it on the artboard the same way.',
          'Scale the circle (<kbd>S</kbd> or the Transform panel) from small to large. Note when it starts to dominate the squares. Write the size down.' ] },
        { id: 'B', title: 'Lab B · Asymmetry', yt: 'distribute spacing align', steps: [
          'Draw a 500 × 500 px black square in the upper-left area.',
          'Draw four 100 × 100 px squares.',
          'Select the four → Align: Horizontal Align Center, then Vertical Distribute Space (enter a value in Distribute Spacing, or use the auto option).',
          'Group the four and place them on the opposite side and diagonal from the large square.',
          'Adjust position and scale <b>by eye</b> until the composition feels balanced. Do not center everything automatically.',
          'Duplicate the artboard (Artboard tool <kbd>Shift</kbd>+<kbd>O</kbd>, <kbd>Alt</kbd>-drag) and make one version deliberately <i>unbalanced</i>. Compare.' ] },
        { id: 'C', title: 'Lab C · Radial', yt: 'rotate tool copy ctrl d repeat radial', steps: [
          'Draw a 90 × 240 px rectangle and place it directly above the artboard center (bottom edge near center).',
          'Select it, press <kbd>R</kbd> (Rotate). <kbd>Alt</kbd>-click exactly on the artboard center. Smart Guides will show “center.” This sets the pivot and opens the dialog.',
          'Enter 30° and click <b>Copy</b>.',
          'Press <kbd>Ctrl</kbd>+<kbd>D</kbd> (Transform Again) ten times, giving 12 rectangles in total (360 ÷ 30).',
          'Alternative: select one rectangle → Object &gt; Repeat &gt; Radial. Adjust instance count and radius with the on-canvas handles.',
          'Experiment: change the angle to 15° or 45°, or vary the rectangle proportions. How does density change the feeling?' ] },
        { id: 'D', title: 'Lab D · Negative space cutout', yt: 'pathfinder minus front compound path', steps: [
          'Draw a black square, then a smaller circle overlapping its upper portion.',
          'Select both → Align to selection: Horizontal Align Center.',
          'Pathfinder panel → Shape Modes → <b>Minus Front</b>.',
          'Press <kbd>Ctrl</kbd>+<kbd>Y</kbd> (Outline mode) to check that the hole is a real cutout. Press <kbd>Ctrl</kbd>+<kbd>Y</kbd> again to return.',
          'Place a colored rectangle behind it (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>[</kbd> sends to back). The color must show <i>through</i> the hole. A white circle on top would not pass this test.',
          'Alternative: Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>), <kbd>Alt</kbd>-click the region you want to remove.' ] }
      ] },

    { id: 'supp', title: 'Supplemental studio exercises', stage: 'independent', type: 'exercises',
      exercises: [
        { t: 'Single element (15 min)', d: 'Six artboards, one black square each. Express <i>stable, unstable, grounded, floating, isolated, energetic</i> using only size, rotation and placement.' },
        { t: 'Visual weight (20 min)', d: 'Six grayscale studies, each isolating one factor: size, value, texture, isolation, complexity, orientation. Keep everything else constant.' },
        { t: 'Three balances (25 min)', d: 'Use the same eight squares in a symmetrical, an asymmetrical and a radial composition. Size and orientation may change; count may not.' },
        { t: 'Negative space symbols (30 min)', d: 'Six original symbols: bird, human, house, letter A, movement, connection. They must be real cutouts (Lab D test). Check each at 24 px: View &gt; Zoom or Export for Screens at 24 px.' },
        { t: 'Vocabulary upgrade (15 min)', d: 'Take a design rationale you have written before (or write three quick sentences about a logo you admire). Rewrite the whole rationale using at least five precise terms from this lesson (e.g. <i>texture as weight, radial organization, optical center, active negative space, implied movement</i>). Then name one thing a critic could challenge.' }
      ] },

    { id: 'assign', title: 'Main assignment 1.1 · The 12 Squares Challenge', stage: 'independent', type: 'assignment', assignment: {
      id: 'a11',
      brief: `<p><b>Format:</b> 12 square artboards, 1080 × 1080 px, white.</p>
<p><b>Concepts (one per artboard):</b> Order · Chaos · Balance · Imbalance · Isolation · Community · Movement · Stillness · Power · Tension · Rhythm · Unity.</p>
<p><b>Constraints:</b> 3–12 black squares per artboard. No text, gradients, shadows, outlines, effects or other shapes. Scaling, rotation, overlap and cropping at the artboard edge are allowed.</p>
<p><b>Process:</b> two thumbnail sketches per concept <i>before</i> opening Illustrator. Pick up a pencil before you reach for the mouse.</p>
<p><b>Deliverables:</b> contact sheet (all 12 at a glance), original .ai file, scanned or photographed sketches, and a 200–300 word reflection explaining key decisions and naming your hardest concept.</p>
<p><b>Suggested time:</b> 60–90 minutes in Illustrator, plus sketching.</p>`,
      checklist: ['24 thumbnail sketches (2 per concept)', '12 artboards at 1080 × 1080 px', 'Only black squares; 3–12 per artboard', 'No text, gradients, strokes or effects (check Ctrl+Y and the Appearance panel)', 'Contact sheet exported (File > Export > Export for Screens, or place all artboards on one sheet)', 'Reflection written (200–300 words)', 'Self-assessed with the rubric below', 'Critiqued in the Critique Studio and revised at least one artboard'],
      rubric: [
        { name: 'Communication of concept', pts: 25, desc: 'Could a viewer match the artboard to its word without a label?' },
        { name: 'Visual weight', pts: 20, desc: 'Weight is controlled, not accidental.' },
        { name: 'Balance & spatial relationships', pts: 20, desc: 'Intentional imbalance can earn full marks when it serves the concept.' },
        { name: 'Negative space', pts: 15, desc: 'Space between and around squares is active.' },
        { name: 'Originality', pts: 10 },
        { name: 'Technical execution', pts: 5, desc: 'Clean geometry, exact sizes, correct artboards.' },
        { name: 'Reflection', pts: 5 }
      ],
      reflect: { prompt: 'Reflection (200–300 words): explain your key decisions and your hardest concept.', min: 200, max: 300 },
      hints: `<p>These are <b>approaches to consider</b>, not answers. Look only after you have sketched.</p>
<ul><li><b>Order vs Chaos:</b> the same squares; vary only alignment and rotation. The contrast between the pair is itself the lesson.</li>
<li><b>Isolation vs Community:</b> proximity does almost all the work. Try one square far from a tight cluster versus squares that touch or overlap.</li>
<li><b>Power:</b> scale and cropping. A square too large for the frame can feel dominant.</li>
<li><b>Tension:</b> near-touching edges (2–6 px), or a square almost leaving the frame.</li>
<li><b>Rhythm:</b> repetition with progressive variation in size, spacing or angle.</li>
<li><b>Unity</b> is hardest for many people: how can 3–12 separate squares read as one thing? Think overlap, enclosure and common edges.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q11', questions: [
      { q: 'What is composition?', options: ['Choosing attractive colors', 'The intentional arrangement of visual elements within a defined space', 'Always making a design symmetrical', 'Creating vector artwork'], answer: 1, why: 'Composition is about intentional relationships between elements and the frame. Color, symmetry and software are tools that may or may not be part of it.' },
      { q: 'Can a small element counterbalance a large one?', options: ['Never', 'Only if they are the same color', 'Yes — position, value, isolation and other factors matter', 'Only in radial layouts'], answer: 2, why: 'Distance from the center, darker value, isolation, saturation or meaning can all give a small element enough weight to counter a larger one.' },
      { q: 'Unequal, non-mirrored elements that still feel balanced are an example of…', options: ['Symmetrical balance', 'Radial balance', 'Asymmetrical balance', 'Horizontal symmetry'], answer: 2, why: 'Asymmetrical balance counterbalances unlike elements without mirroring.' },
      { q: 'In a field of identical circles, which one may draw the most attention?', options: ['The one nearest its neighbor', 'All are necessarily equal', 'The isolated one', 'The one with the smallest gap'], answer: 2, why: 'Isolation is a weight factor: separation makes an otherwise identical element a focal point.' },
      { q: 'Optical alignment means…', options: ['Aligning by numerical coordinates', 'Adjusting position based on how alignment is perceived', 'Using the Perspective Grid', 'Left-aligning everything'], answer: 1, why: 'Optical alignment corrects for perception, e.g. nudging a triangle right inside a circle, or overshooting round letters.' },
      { q: 'Must negative space be white?', options: ['Yes', 'Only in logos', 'Only in print', 'No'], answer: 3, why: 'Negative space is any unoccupied area, whatever its color: a green ground, a photo, a texture.' },
      { q: 'Which type of composition is inherently superior?', options: ['Symmetrical', 'Asymmetrical', 'Minimalist', 'None — it depends on purpose and audience'], answer: 3, why: 'Every strategy serves some purposes better than others. Judge by fit to purpose and audience.' },
      { q: 'What may occur when an element sits very close to the edge of the frame?', options: ['Spatial tension', 'Guaranteed balance', 'The element loses all visual weight', 'Symmetry'], answer: 0, why: 'A narrow gap between form and frame often reads as pressure or tension. It can be used deliberately.' },
      { q: 'Which Illustrator operation creates a genuine cutout from two overlapping shapes?', options: ['Align Center', 'Group', 'Pathfinder > Minus Front', 'Paste in Front'], answer: 2, why: 'Minus Front subtracts the top shape from the one beneath, creating a real hole (a compound path). Grouping or covering with white does not.' },
      { q: 'Does sufficient text/background contrast guarantee good design?', options: ['Yes', 'Yes, if the text is black', 'Yes, on a red background', 'No — composition and hierarchy also matter'], answer: 3, why: 'Contrast ratios measure distinguishability. Hierarchy, composition, message and audience still have to be assessed.' }
    ] },

    { id: 'crit', title: 'Critique & revision', stage: 'revision', html: `
<h3>Replace vague judgments with diagnoses</h3>
<div class="tablewrap"><table><tr><th>Instead of…</th><th>Say…</th></tr>
<tr><td>“It looks messy.”</td><td>“It lacks organizational structure.” / “There is visual congestion in the upper right.”</td></tr>
<tr><td>“It feels off.”</td><td>“There is unintended imbalance: the left side carries more weight.”</td></tr>
<tr><td>“Too much going on.”</td><td>“There is competing dominance between the headline and the image.”</td></tr>
<tr><td>“The empty space is weird.”</td><td>“The negative space lacks meaningful relationships; it reads as leftover.”</td></tr>
<tr><td>“The triangle looks wrong.”</td><td>“It is geometrically centered but optically misaligned.”</td></tr>
<tr><td>“It’s boring.”</td><td>“There is insufficient variation in scale, direction or rhythm.”</td></tr>
<tr><td>“The logo is too busy.”</td><td>“The detail compromises recognition and scalability.”</td></tr>
<tr><td>“I don’t know where to look.”</td><td>“The reading path is unclear.”</td></tr>
<tr><td>“It doesn’t hang together.”</td><td>“Inconsistent alignment, spacing or hierarchy weakens unity.”</td></tr></table></div>
<h3>Critique questions</h3>
<ol><li>Where does the eye go first? Is that intended?</li><li>Is weight distributed intentionally?</li><li>Are elements aligned, and are the exceptions deliberate?</li><li>Is contrast sufficient for the purpose?</li><li>Does typography support the message?</li><li>Is negative space purposeful?</li><li>Is it appropriate for the audience? Who might be excluded?</li><li>Can anything be removed without losing meaning?</li><li>Can every decision be explained?</li></ol>
<p>Open the <a href="#/critique">Critique Studio</a> to load an image of your work, apply overlays (grid, grayscale, squint blur, mirror), and save a written critique. Then revise at least one artboard and note what changed.</p>` },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul>
<li><b>Ruben Pater, <i>The Politics of Design</i> (2016):</b> Introduction; the chapter on color and contrast. Your earlier notes cite pp. 63–77; verify against your edition.</li>
<li><b>Ellen Lupton et al., <i>Extra Bold</i> (2021):</b> the sections on systemic racism and intersectionality (earlier notes cite pp. 12–13 and 16–20; verify). Analyze the intersectionality illustration: intersecting roads, diagonals, images and highlights. Does its density support its meaning?</li>
<li><b>Optional:</b> Sasha Costanza-Chock, <i>Design Justice</i> (2020), Introduction (“#TravelingWhileTrans, Design Justice, and Escape from the Matrix of Domination”). Ask: who is the default user that compositions are built for?</li>
</ul>
<p class="muted">Page numbers are approximate. Check your edition before citing.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'What did you notice about your own eye this week? Which principle did you understand differently after testing it?', min: 80, max: 250 } }
  ]
};
