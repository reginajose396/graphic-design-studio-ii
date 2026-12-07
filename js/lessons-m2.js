/* Module 2 — Gestalt & Negative Space: two full lessons */
'use strict';

LESSONS['2-1'] = {
  id: '2-1', module: 2, title: 'How Wholes Form: Gestalt in Practice',
  sub: 'Grouping, closure, continuity, figure-ground, and what happens when principles compete',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Explain the main Gestalt grouping principles and demonstrate each with an original diagram.</li>
<li>Predict which principle wins when two compete, then test the prediction.</li>
<li>Name the factors that make a region read as figure rather than ground.</li>
<li>Use grouping deliberately in layouts and marks: to unify, separate or surprise.</li>
<li>Build clean Gestalt diagrams in Illustrator with precise spacing, Shape Builder and compound paths.</li>
<li>Explain why Gestalt effects are robust tendencies, not universal laws.</li></ul>
<div class="callout"><p><b>Where you are.</b> Module 1 used proximity, isolation and unity informally. This week names the mechanisms, so you can design them on purpose and argue for them in critique. Read the Theory section on the <a href="#/m/2">module page</a> alongside these lectures.</p></div>` },

    { id: 'lec1', title: 'Lecture 1 · Grouping', stage: 'demonstrate', html: `
<p><b>Gestalt</b> (German: roughly “form” or “configuration”) psychology began in Berlin and Frankfurt in the 1910s–20s with Max Wertheimer, Wolfgang Köhler and Kurt Koffka. Their starting point was that perception organizes wholes first: we see a row of dots before we see six individual dots. Wertheimer’s dot-pattern studies (1923) described the conditions under which elements group.</p>
<div class="tablewrap"><table><tr><th>Principle</th><th>Elements group when they…</th><th>Design use</th></tr>
<tr><td>Proximity</td><td>are close together</td><td>Spacing systems, form fields, captions near images</td></tr>
<tr><td>Similarity</td><td>share value, color, shape, size, texture or orientation</td><td>Links, buttons, recurring headings, icon families</td></tr>
<tr><td>Common region</td><td>share an enclosed area</td><td>Cards, panels, tinted boxes</td></tr>
<tr><td>Connectedness</td><td>are physically linked by lines</td><td>Diagrams, timelines, step indicators</td></tr>
<tr><td>Common fate</td><td>move or change together</td><td>Animation, hover states, motion identity</td></tr>
<tr><td>Good continuation</td><td>lie along a smooth path</td><td>Reading lines, curved text, implied direction</td></tr>
<tr><td>Closure</td><td>suggest a complete shape</td><td>Logos, minimal icons, implied frames</td></tr></table></div>
<p>Common region and connectedness were formalized later by Stephen Palmer and colleagues in the 1990s. That is a useful reminder that the list is still being researched; it was not fixed in the 1920s.</p>
<h3>Cues compete</h3>
<p>Real layouts never use one cue at a time. Something can be close to one item and similar to another. The demo lets you put cues in conflict. Make a prediction before each toggle, then look.</p>
<div data-demo="gestaltgroup"></div>
<p><b>Design rule that follows:</b> when grouping matters (forms, navigation, data), make the cues <i>agree</i>. When you want tension or surprise (posters, marks), make them <i>disagree on purpose</i>.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Closure and continuation', stage: 'demonstrate', html: `
<p><b>Closure</b> is the tendency to see complete forms where only parts are given. In the 1950s Gaetano Kanizsa built figures where viewers see bright edges that do not exist: <b>illusory contours</b>. The demo below is an original construction on his model.</p>
<div data-demo="closure"></div>
<p>Two things control the illusion, and both apply directly to logo design:</p>
<ul><li><b>Support:</b> how much of the implied edge is actually given. Too little and the shape dissolves.</li>
<li><b>Alignment:</b> the given fragments must line up with the implied form. A wedge that doesn’t match the implied corner breaks it.</li></ul>
<p>The WWF panda works this way: the head and back are implied, not outlined. It is often described as positive and negative space; Gestalt explains why the viewer completes it.</p>
<h3>Good continuation</h3>
<p>The eye prefers smooth paths over abrupt turns. Where two lines cross, we see them pass through each other rather than bounce off.</p>
<div data-demo="continuity"></div>
<p>Continuation is why curved baselines guide reading, why a cropped figure implies the rest of its body beyond the edge, and why arrows and gaze direction move attention around a page.</p>` },

    { id: 'lec3', title: 'Lecture 3 · Figure and ground', stage: 'demonstrate', html: `
<p>Edgar Rubin (1915) studied how perception splits a field into <b>figure</b> (shape-like, in front, owning the edge) and <b>ground</b> (shapeless, continuing behind). The shared edge belongs to only one side at a time. That is why reversible images flip: the edge changes owner.</p>
<div data-demo="figureground"></div>
<h3>Factors that bias figure assignment</h3>
<div data-demo="figfactors"></div>
<p>These factors explain common logo failures. A cut-out that is <b>larger</b> than the remaining shape, <b>concave</b>, or <b>asymmetric</b> may read as ground, so the “hidden” symbol is never found. To make a negative shape read as figure, make it smaller, convex or symmetrical, and enclosed by the positive shape.</p>
<h3>Ambiguity as a tool</h3>
<p>Designers sometimes want the flip. Shigeo Fukuda’s posters (for example his 1975 anti-war poster <i>Victory</i>) and Noma Bar’s editorial illustrations use figure-ground reversal to say two things at once. Look these up in museum collections or the designers’ own sites and analyze which factors they exploit.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Gestalt in layout and identity', stage: 'explain', html: `
<p>Gestalt is not only for clever logos. It quietly runs every layout you make:</p>
<ul>
<li><b>Forms:</b> label-to-field proximity and common region decide whether people fill in the right box. This becomes your public-form redesign in Module 11.</li>
<li><b>Navigation:</b> similarity tells users which things are clickable. Break it and they stop trusting the interface.</li>
<li><b>Editorial:</b> captions must be closer to their image than to the next paragraph (proximity), or readers misattribute them.</li>
<li><b>Identity systems:</b> similarity of shape, weight and corner radius makes eight icons read as one family (Module 7).</li>
<li><b>Data graphics:</b> common region and connectedness group series; misuse them and you imply relationships the data doesn’t support.</li>
</ul>
<h3>Not universal laws</h3>
<p>Gestalt findings are robust, but most of the classic studies were done with small groups of Western participants in laboratories. Cross-cultural research suggests attention to context vs focal objects varies between cultures. Familiarity matters too: closure only works if the viewer already knows the shape being completed. Pater’s point in <i>The Politics of Design</i> that pictures are not universally understood applies here.</p>
<div class="callout"><p><b>Critique vocabulary from this lecture:</b> “ambiguous grouping,” “conflicting cues,” “insufficient support for closure,” “figure-ground instability (unintended),” “the caption is captured by the wrong group.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each designer, research one work and draw a <b>structural diagram</b> (not a copy): mark which Gestalt principles it uses, and where two compete.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Japan · posters</p><h3>Shigeo Fukuda</h3><p>Figure-ground reversals and visual paradox, often with political messages, e.g. <i>Victory</i> (1975).</p></div>
<div class="card"><p class="eyebrow">Illustration · editorial</p><h3>Noma Bar</h3><p>Negative-space portraits and editorial images where one contour says two things.</p></div>
<div class="card"><p class="eyebrow">Identity · USA</p><h3>Chermayeff & Geismar</h3><p>Marks for clients including Chase, NBC and the Smithsonian. Look for reduction, closure and strong figure-ground.</p></div>
<div class="card"><p class="eyebrow">Information design · Vienna</p><h3>Isotype (Neurath, Arntz)</h3><p>Repetition and similarity to make quantities readable. A political use of grouping that leads into Module 7.</p></div>
</div>
<p class="muted">Credit any work you analyze with designer, title, year and source.</p>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `
<p>New document <code>GD2_M02_L01_Gestalt</code> · 1080 × 1080 px · 8 artboards · RGB. Turn on Smart Guides (<kbd>Ctrl</kbd>+<kbd>U</kbd>). Set Edit &gt; Preferences &gt; General &gt; Keyboard Increment to 1 px.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Precise dot fields (proximity & similarity)', yt: 'transform each repeat grid', steps: [
          'Draw a 40 px circle (<kbd>L</kbd>, click once and type the size). Black fill, no stroke.',
          'Select it → Object &gt; Repeat &gt; Grid. Drag the side handles to set horizontal and vertical spacing separately.',
          'Make three versions: equal spacing; horizontal gap half the vertical gap (rows); vertical gap half the horizontal gap (columns).',
          'Expand a copy (Object &gt; Expand) to edit individual dots. Change every other column to white with a black 4 px stroke (similarity).',
          'Duplicate the artboard and combine conflicting cues: rows by proximity, columns by similarity. Note which wins for you.'] },
        { id: 'B', title: 'Lab B · Common region and connectedness', yt: 'rounded rectangle send to back', steps: [
          'On a dot field with equal spacing, draw rounded rectangles (Rectangle tool, then drag the corner widgets) behind pairs of columns. Fill them 15% black.',
          'Send them to the back (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>[</kbd>) and lock them (<kbd>Ctrl</kbd>+<kbd>2</kbd>).',
          'On a second artboard, connect dots with 4 px lines using the Line tool (<kbd>\\</kbd>) and Smart Guides snapping to centers.',
          'Combine: proximity says rows, common region says columns. Record what you see in your notes.'] },
        { id: 'C', title: 'Lab C · Illusory contour construction', yt: 'pathfinder minus front pie wedge', steps: [
          'Draw a triangle with the Polygon tool (click, Sides: 3, radius 300 px). Center it on the artboard.',
          'Draw a 120 px circle on each corner: Smart Guides will snap the circle center to the anchor.',
          'Copy the triangle and Paste in Front (<kbd>Ctrl</kbd>+<kbd>F</kbd>) so the copy sits above the circles. Select one circle plus that triangle copy → Pathfinder → <b>Minus Front</b>. The triangle is subtracted, leaving a 60° wedge cut from the circle.',
          'Repeat with a fresh pasted triangle for each of the other two circles, then hide or delete the original triangle. You should see the implied triangle.',
          'Try 90 px and 160 px circles. At what size does the illusion appear or weaken?'] },
        { id: 'D', title: 'Lab D · Figure-ground reversible mark', yt: 'shape builder tool reflect', steps: [
          'Draw half of a reversible shape with the Pen or Curvature tool: one profile contour from top to bottom.',
          'Reflect a copy (<kbd>O</kbd>, <kbd>Alt</kbd>-click the vertical center, Vertical axis, Copy).',
          'Close the region between them with a rectangle and use Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>) to merge the center region.',
          'Make two versions: center black on white, and inverted. Which reading wins in each, and why (use the figure factors)?'] }
      ] },

    { id: 'supp', title: 'Supplemental studio exercises', stage: 'independent', type: 'exercises',
      exercises: [
        { t: 'Gestalt in the wild (20 min)', d: 'Photograph six examples of grouping in your neighborhood: signage, shelves, sidewalks, flyers. Label the principle and whether it helps or hurts communication.' },
        { t: 'Break a form (20 min)', d: 'Take a simple sign-up form and redesign the spacing so labels are captured by the wrong fields. Then fix it. This is a before/after for your portfolio notes.' },
        { t: 'One shape, three readings (25 min)', d: 'Using only one black shape and the artboard edge, make a composition that can be read as figure, as ground, and as ambiguous.' }
      ] },

    { id: 'assign', title: 'Main assignment 2.1 · Gestalt Specimen Book', stage: 'independent', type: 'assignment', assignment: {
      id: 'a21',
      brief: `<p>This assignment includes Week 2 core exercise 1 (Gestalt diagrams).</p>
<p><b>Format:</b> eight square plates, 1080 × 1080 px, black and white only, no type on the plates.</p>
<p><b>Plates 1–6:</b> one original diagram each for proximity, similarity, common region, connectedness, closure, and good continuation. Each must make its principle obvious <i>without</i> other cues helping.</p>
<p><b>Plates 7–8 (conflict plates):</b> two compositions where principles compete. State in your notes which you intended to win, and test with two people who haven’t seen your notes.</p>
<p><b>Annotation sheet:</b> a separate page with each plate small, its principle named, and one sentence connecting it to a real design use (form, navigation, logo, chart).</p>
<p><b>Reflection (200–300 words):</b> What did your two viewers see in the conflict plates? Did it match your intent? Cite at least one framework (Wertheimer, Rubin, Kanizsa, Palmer).</p>`,
      checklist: ['Thumbnail sketches for all 8 plates', 'Plates 1–6 each isolate one principle', 'Two conflict plates', 'Tested conflict plates with two viewers and recorded what they saw', 'Annotation sheet with real-world uses', 'Black and white only; exact spacing checked in the Transform panel', 'Reflection written', 'Self-assessed with rubric; one plate revised after critique'],
      rubric: [
        { name: 'Clarity of each principle', pts: 25, desc: 'Each plate demonstrates its principle unambiguously.' },
        { name: 'Conflict plates', pts: 20, desc: 'Intentional, tested competition between cues.' },
        { name: 'Composition & negative space', pts: 15 },
        { name: 'Annotation: theory → practice', pts: 15, desc: 'Accurate naming and real-world connections.' },
        { name: 'Originality', pts: 10 },
        { name: 'Technical execution', pts: 10, desc: 'Precise spacing, clean geometry.' },
        { name: 'Reflection', pts: 5 }
      ],
      reflect: { prompt: 'Reflection (200–300 words): what did viewers see in your conflict plates, and why?', min: 200, max: 300 },
      hints: `<ul><li><b>Similarity without proximity:</b> use perfectly even spacing so only value or shape can group.</li>
<li><b>Closure:</b> start with too much information and remove pieces until the shape <i>just</i> holds. That threshold is the interesting place.</li>
<li><b>Conflict plates:</b> strong common region usually beats weak proximity. Try making one cue very strong and the other subtle, then reverse.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q21', questions: [
      { q: 'Evenly spaced dots in which every other column is white will most likely group into…', options: ['Rows', 'Columns', 'Diagonals', 'Nothing'], answer: 1, why: 'With proximity neutral, similarity of value groups the columns.' },
      { q: 'Which principle is at work when a tinted box makes items inside it read as a group?', options: ['Closure', 'Common region', 'Continuity', 'Figure-ground'], answer: 1, why: 'A shared enclosed area creates common region (Palmer).' },
      { q: 'An illusory contour weakens when…', options: ['The inducing fragments are aligned with the implied shape', 'Little of the edge is supported and fragments don’t align', 'The image is black and white', 'The shape is a triangle'], answer: 1, why: 'Support and alignment drive the Kanizsa effect.' },
      { q: 'Which region is more likely to read as figure?', options: ['A large, concave, asymmetrical region', 'A small, convex, symmetrical, enclosed region', 'Whichever is white', 'The background'], answer: 1, why: 'Small area, convexity, symmetry and enclosure all bias toward figure.' },
      { q: 'Two crossing curved lines are usually seen as two curves rather than two touching V shapes because of…', options: ['Good continuation', 'Similarity', 'Common fate', 'Proximity'], answer: 0, why: 'The eye prefers the smoothest path through the crossing.' },
      { q: 'In a form, a label sits exactly between two input fields. This is a problem of…', options: ['Closure', 'Ambiguous proximity', 'Common fate', 'Figure-ground'], answer: 1, why: 'Equal distances make grouping ambiguous; the label needs to be clearly closer to its own field.' },
      { q: 'Why does this course call Gestalt principles tendencies rather than laws?', options: ['They are false', 'They are robust but studied mostly in limited populations, and they depend on familiarity and context', 'They only apply to logos', 'They were disproved in the 1990s'], answer: 1, why: 'Strong, replicable effects whose strength and meaning still vary with viewer and context.' },
      { q: 'In Illustrator, which tool merges or deletes overlapping regions directly on the artboard?', options: ['Shape Builder', 'Blend', 'Width', 'Perspective Grid'], answer: 0, why: 'Shape Builder (Shift+M): drag to merge, Alt-click to delete.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> “Words Divide, Pictures Unite” (~p. 130). Does Gestalt make pictures universal? Who is assumed to recognize the shape?</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “Meet Mythical Norm” (p. 30). Apply it to perception research: who was the default test subject?</li>
<li><b>Further reading:</b> Rudolf Arnheim, <i>Art and Visual Perception</i>, the chapters on shape and figure-ground.</li></ul>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Where did you notice grouping working against someone this week (a sign, form, menu)? How would you fix it?', min: 80, max: 250 } }
  ]
};

LESSONS['2-2'] = {
  id: '2-2', module: 2, title: 'Negative Space, the Pen & Reduction',
  sub: 'Designing with what is left out: cut-outs, anchor economy, simplification and scale',
  time: 'about 6–7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Design symbols whose meaning lives in negative space, built as true compound paths.</li>
<li>Draw clean Bézier paths with few, well-placed anchors (Pen and Curvature tools).</li>
<li>Simplify a photographic subject into an icon through a deliberate reduction ladder.</li>
<li>Test marks at 16, 24, 48 and 128 px, inverted, and in one color.</li>
<li>Explain the trade-off between recognition and character.</li></ul>` },

    { id: 'lec1', title: 'Lecture 1 · Kinds of negative space in marks', stage: 'explain', html: `
<div class="tablewrap"><table><tr><th>Type</th><th>How it works</th><th>Risk</th></tr>
<tr><td><b>Counter / cut-out</b></td><td>A hole inside the positive form carries meaning (an arrow, an eye, a window).</td><td>Too small and it clogs at small sizes.</td></tr>
<tr><td><b>Shared contour</b></td><td>One edge defines two things (vase/profiles; a letter that is also an object).</td><td>Only one reading may be noticed.</td></tr>
<tr><td><b>Implied shape</b></td><td>Fragments suggest a whole (closure).</td><td>Too little support and the form dissolves.</td></tr>
<tr><td><b>Interval</b></td><td>The gap <i>between</i> forms becomes a shape (FedEx arrow between E and x).</td><td>Depends on precise spacing; easily lost if someone re-sets the type.</td></tr>
<tr><td><b>Frame-edge</b></td><td>The artboard or container edge completes the figure.</td><td>Breaks when the mark is placed without its frame.</td></tr></table></div>
<p>Recall the figure factors from Lesson 2.1: make the intended negative figure <b>smaller, convex, symmetrical and enclosed</b> if you want it noticed.</p>
<div class="callout warn"><p><b>A hidden symbol is not automatically a good mark.</b> It has to work for people who never notice the trick. The FedEx arrow is a bonus on top of a wordmark that already works.</p></div>` },

    { id: 'lec2', title: 'Lecture 2 · Drawing with the Pen: anchor economy', stage: 'demonstrate', html: `
<p>You already know the Pen and Curvature tools. This lecture is about drawing <i>well</i> with them. Clean paths are not only tidy: they look smoother, scale better and are easier to edit.</p>
<div data-demo="anchors"></div>
<h3>Principles</h3>
<ul><li><b>Anchors at extremes.</b> Place points where a curve reaches its furthest point horizontally or vertically. Attneave’s research found that shape information concentrates at curvature changes. That is the theory behind the habit.</li>
<li><b>Handles horizontal or vertical at extremes</b> (hold <kbd>Shift</kbd> while dragging). This gives predictable, smooth curves.</li>
<li><b>The one-third rule:</b> a handle is usually about a third of the way to the next anchor. Much longer and curves bulge; much shorter and they flatten into corners.</li>
<li><b>Corners are decisions.</b> Break a handle with <kbd>Alt</kbd> only where the form really turns.</li>
<li><b>Fewer anchors, same shape.</b> If removing an anchor doesn’t change the shape, it shouldn’t be there.</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · Reduction and scale', stage: 'demonstrate', html: `
<p>Simplification is not just deleting detail. It is deciding which features carry identity: the beak, the eye, the tail angle. Then you exaggerate them while removing everything else.</p>
<div data-demo="reduction"></div>
<h3>What breaks at small sizes</h3>
<ul><li><b>Thin strokes</b> (below about 1.5 px at final size) disappear or flicker.</li>
<li><b>Small counters</b> fill in. Enlarge them beyond what looks “correct” at large size.</li>
<li><b>Near-touching edges</b> merge into blobs. Open the gaps.</li>
<li><b>Interior detail</b> becomes noise. Remove it or move it to a larger version.</li></ul>
<p>Professional identity systems often keep <b>several versions</b> of a mark (detailed for large use, simplified for favicons and app icons).</p>` },

    { id: 'lec4', title: 'Lecture 4 · Testing marks', stage: 'critique', html: `
<p>Every mark you make this week goes through the same five tests before it is “done”:</p>
<ol><li><b>Scale:</b> 16, 24, 48, 128 px (Export for Screens, or View &gt; Pixel Preview at those sizes).</li>
<li><b>Inversion:</b> white on black. Do the cut-outs still read, or do they flip figure-ground?</li>
<li><b>One color:</b> no gradients, no tints. Pure black.</li>
<li><b>Genuine cut-out:</b> place it on a colored or photographic background. The background must show <i>through</i> the holes.</li>
<li><b>Cold viewer:</b> show it to someone for three seconds and ask what they saw. Don’t explain first.</li></ol>
<p>Record results in a simple table: test, pass/fail, fix made. That table belongs in your process documentation for Project 3.</p>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `
<p>New document <code>GD2_M02_L02_NegativeSpace</code> · 1080 × 1080 px · 12 artboards.</p>
<div class="callout"><p><b>Mac → Windows reminder:</b> in Mac-recorded tutorials, “Option” = <kbd>Alt</kbd>, “Command” = <kbd>Ctrl</kbd>.</p></div>`,
      labs: [
        { id: 'A', title: 'Lab A · Pen tracing with anchor discipline', yt: 'pen tool tips anchor points handles', steps: [
          'File &gt; Place a photo of a simple object (cup, leaf, bird). In the Layers panel, double-click the layer → Template (dims and locks it).',
          'New layer above. Pen (<kbd>P</kbd>): click-drag at each curve extreme, holding <kbd>Shift</kbd> to keep handles horizontal or vertical.',
          '<kbd>Alt</kbd>-drag a handle to break it where the contour has a real corner. Hold <kbd>Ctrl</kbd> to adjust with Direct Selection without leaving the Pen.',
          'Close the path by clicking the first anchor (a small circle appears by the cursor).',
          'Ctrl+Y: count anchors. Try to remove one with the Delete Anchor Point tool (<kbd>-</kbd>) without changing the shape. Repeat until you can’t.',
          'Compare with the Curvature tool (<kbd>Shift</kbd>+<kbd>~</kbd>) on a second layer. Which gave cleaner results for this object?'] },
        { id: 'B', title: 'Lab B · Negative-space symbol as a compound path', yt: 'compound path shape builder negative space logo', steps: [
          'Build the positive form from primitives (circles, rectangles, your Pen shapes).',
          'Draw the shape you want as a cut-out on top.',
          'Select both → Pathfinder → Minus Front. Or use Shape Builder and <kbd>Alt</kbd>-click the region to remove.',
          'If you have separate pieces with holes, select them → Object &gt; Compound Path &gt; Make (<kbd>Ctrl</kbd>+<kbd>8</kbd>).',
          'Test: put a bright rectangle behind (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>[</kbd>). The color must show through every hole.',
          'Inspect in Outline (<kbd>Ctrl</kbd>+<kbd>Y</kbd>): there should be no hidden white shapes and no stray points (Object &gt; Path &gt; Clean Up).'] },
        { id: 'C', title: 'Lab C · Reduction ladder', yt: 'simplify path icon design', steps: [
          'Duplicate your Lab A tracing onto five artboards.',
          'Level 2: remove interior detail. Level 3: convert to a silhouette with one meaningful cut-out.',
          'Level 4: rebuild from geometric primitives (circles, triangles, rounded rectangles) using Shape Builder.',
          'Level 5: keep only the two or three features that carry identity. Exaggerate them.',
          'Try Object &gt; Path &gt; Simplify on Level 2 as a comparison. Note what the automatic result loses compared with your decisions.'] },
        { id: 'D', title: 'Lab D · Scale and inversion tests', yt: 'export for screens multiple sizes pixel preview', steps: [
          'View &gt; Pixel Preview (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>Y</kbd>) and zoom so the mark is 24 px tall on screen.',
          'Make the artboard exactly 128 × 128 px around the mark. File &gt; Export &gt; Export for Screens (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>E</kbd>) → add PNG formats at scales 1x (128 px), 0.375x (48 px), 0.1875x (24 px) and 0.125x (16 px). Type custom scales into the Scale field if they aren’t in the list.',
          'Duplicate an artboard, add a black background rectangle, and set the mark to white. Check the cut-outs.',
          'Fix the failures: open counters, thicken thin parts, widen gaps. Export again and compare.'] }
      ] },

    { id: 'assign', title: 'Main assignment 2.2 · Five Symbols + One Ladder', stage: 'independent', type: 'assignment', assignment: {
      id: 'a22',
      brief: `<p>This assignment combines Week 2 core exercises 2 and 3.</p>
<p><b>Part A: five negative-space symbols.</b> Original symbols for: <i>shelter, listening, repair, growth, together</i>. Each must use negative space meaningfully (cut-out, shared contour, implied shape or interval). Black only. True compound paths.</p>
<p><b>Part B: photo-to-icon ladder.</b> Choose your own photograph of a subject from your neighborhood or community. Produce five progressively simpler versions; the final version must read at 24 px.</p>
<p><b>Testing:</b> run all five tests (scale, inversion, one color, genuine cut-out, cold viewer) on Part A and on the last two ladder steps. Record results in a table.</p>
<p><b>Process:</b> at least 10 thumbnail sketches per symbol before Illustrator.</p>
<p><b>Reflection (200–300 words):</b> Which symbol relies most on the viewer’s prior knowledge? Who might not see it? What did reduction cost you in character?</p>`,
      checklist: ['50+ thumbnails (10 per symbol)', 'Five negative-space symbols as compound paths', 'Colored-background test passed for all five', 'Photo chosen and traced with disciplined anchors', 'Five-step reduction ladder; final step reads at 24 px', 'Test table completed (scale, inversion, one color, cut-out, cold viewer)', 'Reflection written', 'Self-assessed; at least one symbol revised after testing'],
      rubric: [
        { name: 'Meaningful negative space', pts: 25, desc: 'The cut-out carries meaning, not decoration.' },
        { name: 'Recognition & scalability', pts: 20, desc: 'Reads at 24 px; survives inversion.' },
        { name: 'Reduction decisions', pts: 15, desc: 'Each ladder step keeps identity-carrying features.' },
        { name: 'Path quality', pts: 15, desc: 'Few, well-placed anchors; smooth curves; true compound paths.' },
        { name: 'Originality', pts: 10 },
        { name: 'Testing & documentation', pts: 10 },
        { name: 'Reflection', pts: 5 }
      ],
      reflect: { prompt: 'Reflection (200–300 words): prior knowledge, exclusion, and what reduction cost.', min: 200, max: 300 },
      hints: `<ul><li><b>Listening:</b> an ear is a literal route. A sound wave or speech bubble cut from a head is another. Which is less culturally specific?</li>
<li><b>Together:</b> intervals between forms (two shapes whose gap makes a third) are often stronger than a cut-out.</li>
<li><b>Repair:</b> a tool silhouette is the cliché. Look for a break and a join in one contour.</li>
<li>If the cold viewer misses your negative shape, apply the figure factors: make it smaller, more convex and more enclosed.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q22', questions: [
      { q: 'Where should anchors usually go on a smooth curve?', options: ['Evenly every 10 px', 'At the extremes of the curve (where it changes direction)', 'Only at corners', 'Wherever you clicked first'], answer: 1, why: 'Anchors at extremes with horizontal/vertical handles give smooth, editable curves.' },
      { q: 'Why can a path with many anchors look worse than one with few?', options: ['It uses more memory', 'Each anchor adds a chance for small placement errors that show as wobbles', 'Illustrator limits anchors', 'It cannot be filled'], answer: 1, why: 'More points mean more opportunities for bumps; few well-placed points stay smooth.' },
      { q: 'You placed a white circle on a black square to make a “hole.” What fails?', options: ['Nothing', 'On a colored background the white circle shows instead of a real hole', 'It cannot be exported', 'It becomes a gradient'], answer: 1, why: 'Use Minus Front or Shape Builder to make a genuine cut-out (compound path).' },
      { q: 'Which shortcut makes a compound path?', options: ['Ctrl+7', 'Ctrl+8', 'Ctrl+G', 'Ctrl+J'], answer: 1, why: 'Ctrl+8 = Make Compound Path; Ctrl+7 is Clipping Mask; Ctrl+J joins paths.' },
      { q: 'At 16 px, what usually fails first?', options: ['Large solid areas', 'Thin strokes and small counters', 'Black fill', 'The artboard'], answer: 1, why: 'Thin details vanish and small holes clog at small sizes.' },
      { q: 'An “interval” negative space is…', options: ['A hole inside a shape', 'The shape formed by the gap between separate forms', 'A gradient', 'A clipping mask'], answer: 1, why: 'As with FedEx’s arrow, the gap between forms becomes the figure.' },
      { q: 'The cold-viewer test means…', options: ['Viewing in a cold room', 'Showing the mark briefly to someone without explanation and asking what they saw', 'Exporting in blue', 'Testing in Outline mode'], answer: 1, why: 'It checks whether the mark communicates without your explanation.' },
      { q: 'Reduction is best described as…', options: ['Removing as much as possible', 'Keeping and exaggerating identity-carrying features while removing the rest', 'Using Image Trace', 'Making everything geometric'], answer: 1, why: 'It is a trade-off between recognition and character.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> “Icons of Inequality” (~p. 139) and “From Aliens to Ancestors” (~p. 141).</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “International Symbol of Access” (p. 104). A symbol redesigned to change meaning.</li>
<li><b>Pater, <i>CAPS LOCK</i>:</b> “Making Marks / Corporate Identity” in “The Designer as Brander” (from p. 131). What is a mark <i>for</i>?</li></ul>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'What did your hand learn this week (Pen discipline, reduction)? What did your eye learn?', min: 80, max: 250 } }
  ]
};
