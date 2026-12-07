/* Module 1, Lesson 2 — Visual Hierarchy, Alignment and Spatial Organization */
'use strict';
LESSONS['1-2'] = {
  id: '1-2', module: 1, title: 'Hierarchy, Alignment & Spatial Organization',
  sub: 'Focal points, reading order, alignment, proximity, spacing systems and grids',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Define hierarchy as the <i>intended</i> order of attention and understanding.</li>
<li>Build three clear levels (primary, secondary, tertiary) using at least four different variables.</li>
<li>Use the squint test to check whether a hierarchy actually works.</li>
<li>Explain edge, center and baseline alignment, and when to break alignment on purpose.</li>
<li>Group information with proximity and a consistent spacing system.</li>
<li>Construct manuscript, column and modular grids in Illustrator.</li></ul>` },

    { id: 'lec1', title: 'Lecture 1 · Hierarchy and reading order', stage: 'explain', html: `
<p>Visual hierarchy is arguably the most important principle. Show people a row of circles and most tend to pick the largest, left-most one as most important. That is a good start. At this level we add two things: <b>hierarchy is a decision about purpose</b>, and <b>size is only one of many tools</b>.</p>
<h3>Tools of hierarchy</h3>
<p>Size · weight · value contrast · color/saturation · position (top, left, center, optical center) · isolation and surrounding space · typeface change · case · framing or enclosure · direction (an element at an angle) · motion (on screen) · semantics (faces, numbers, prices).</p>
<p>A strong hierarchy usually uses <b>several variables together</b>, with clear steps between levels. Three levels that are nearly the same size look like an accident. Three levels with decisive jumps look like a decision.</p>
<h3>Reading patterns are tendencies</h3>
<p>Eye-tracking research on left-to-right readers often shows Z-like scanning on sparse layouts and F-like scanning on text-heavy screens. These are <b>habits, not laws</b>. Right-to-left scripts (Arabic, Hebrew), vertical Japanese, and strong focal points all change the path. Pater’s <i>The Politics of Design</i> is a good reminder that “natural” reading order is cultural.</p>
<div data-demo="hierarchy"></div>
<h3>The squint test</h3>
<p>Blur your eyes, step back, or shrink the design to a thumbnail. Details vanish and only masses of value remain. <b>What survives the squint is your real hierarchy.</b> If the date is the most actionable fact for a community event, it may deserve to win, even over the title.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Alignment', stage: 'demonstrate', html: `
<p><b>Alignment creates relationships through shared edges, axes and baselines.</b> Two items on the same edge are visibly connected even when far apart. Items on random edges relate to nothing.</p>
<ul><li><b>Edge alignment:</b> flush left, flush right, top or bottom. It is the strongest organizer, because a long straight “invisible line” forms.</li>
<li><b>Center alignment:</b> formal and symmetrical. Works for short, ceremonial text, but in long passages every line starts somewhere new.</li>
<li><b>Baseline alignment:</b> text across columns sharing baselines. This is the quiet sign of a professional layout.</li>
<li><b>Optical margin alignment:</b> punctuation and round letters hang slightly outside the edge so the edge <i>looks</i> straight. In Illustrator, select area type → Type &gt; Optical Margin Alignment.</li></ul>
<div data-demo="alignment"></div>
<p><b>Breaking alignment</b> works only when the rest of the page is disciplined. One element off the grid against a strict system reads as emphasis. Everything off the grid reads as chaos.</p>
<p><b>Align To: Key Object</b> in Illustrator: select several objects, then click once more on one of them (it gets a thick outline). Everything else aligns to <i>that</i> object, which stays put.</p>` },

    { id: 'lec3', title: 'Lecture 3 · Proximity and spacing systems', stage: 'demonstrate', html: `
<p><b>Proximity:</b> things close together are read as related. It is the cheapest grouping tool you have, because it costs no lines, boxes or color.</p>
<p><b>The internal &lt; external rule:</b> space inside a group (label → field, headline → subhead) should be clearly smaller than space between groups. When they are equal, grouping becomes ambiguous.</p>
<div data-demo="spacing"></div>
<h3>Spacing systems</h3>
<p>Choose a base unit (4 or 8 px for screens; a fraction of the leading for print) and use only multiples of it: 8, 16, 24, 32, 48, 64. You make fewer arbitrary decisions, rhythm becomes consistent, and the system carries into Figma components and CSS later (Module 11).</p>
<p>Illustrator method: make spacer rectangles (e.g. 16 px and 32 px), set them in a visible color on a locked “spacers” layer, and butt objects against them with Smart Guides. Or set Preferences &gt; General &gt; Keyboard Increment to your base unit, so each arrow-key nudge moves exactly one unit.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Grids', stage: 'demonstrate', html: `
<div class="tablewrap"><table><tr><th>Grid</th><th>Structure</th><th>Good for</th></tr>
<tr><td>Manuscript</td><td>One text block inside margins</td><td>Books, essays, long reading</td></tr>
<tr><td>Column</td><td>Vertical columns separated by gutters</td><td>Magazines, websites, flexible layouts</td></tr>
<tr><td>Modular</td><td>Columns plus rows, forming modules</td><td>Complex information, posters, catalogs, dashboards</td></tr>
<tr><td>Hierarchical</td><td>Areas sized by content importance, less regular</td><td>Web pages, editorial covers</td></tr>
<tr><td>Baseline</td><td>Horizontal lines at the leading interval</td><td>Aligning text across columns</td></tr></table></div>
<div data-demo="grid"></div>
<p>A grid is an agreement, not a cage. Müller-Brockmann’s posters show how much freedom a strict grid allows. You will intentionally <b>break</b> a grid in Module 6.</p>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M01_L02_Hierarchy</code> · Letter or 11 × 17 in portrait (print) or 1080 × 1350 px (social) · 4 artboards.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Build a column grid with Split Into Grid', yt: 'split into grid make guides', steps: [
          'Draw a rectangle exactly the size of the artboard and align it to the artboard.',
          'Object &gt; Path &gt; Split Into Grid. Rows: 1 (or 6 for modular). Columns: 6. Gutter: 0.1667 in (12 pt) or 16 px. Leave “Add Guides” unchecked for now.',
          'To create margins, first shrink the original rectangle by your margin (Object &gt; Path &gt; Offset Path with a negative value, e.g. −0.5 in), then split that inner rectangle.',
          'With the grid rectangles selected, choose View &gt; Guides &gt; Make Guides (<kbd>Ctrl</kbd>+<kbd>5</kbd>).',
          'Lock guides: View &gt; Guides &gt; Lock Guides (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>;</kbd>). Show/hide them with <kbd>Ctrl</kbd>+<kbd>;</kbd>.' ] },
        { id: 'B', title: 'Lab B · Three-level hierarchy', yt: 'character panel type hierarchy', steps: [
          'Type the event content from the assignment below in one default style. This is your “before.”',
          'Primary level: change at least two variables (e.g. size ×3 and weight Bold).',
          'Secondary level: change at least two different variables (e.g. all caps + tracking +100, medium weight).',
          'Tertiary: body size, regular weight, comfortable leading (about 120–145% of the type size).',
          'Squint test: View &gt; Zoom Out until the artboard is thumbnail-sized. Is the order still clear?',
          'Save each text style as a Character Style (Window &gt; Type &gt; Character Styles) so changes stay consistent.' ] },
        { id: 'C', title: 'Lab C · Spacing tokens', yt: 'smart guides keyboard increment', steps: [
          'Edit &gt; Preferences &gt; General → Keyboard Increment = 8 px (or 0.125 in).',
          'Create spacer rectangles of 8, 16, 32 and 48 px on a new layer named “spacers.” Give them a bright fill at 50% opacity.',
          'Assemble the event info using only spacer distances between items. Smart Guides on (<kbd>Ctrl</kbd>+<kbd>U</kbd>).',
          'Check the internal &lt; external rule for each group.',
          'Hide the spacers layer before exporting.' ] },
        { id: 'D', title: 'Lab D · Align to key object', yt: 'align to key object', steps: [
          'Select a headline, an image block and a caption.',
          'Click once more on the image block: a thick outline marks it as the key object.',
          'Align panel → Horizontal Align Left. Only the other two move.',
          'Use Distribute Spacing with a value (e.g. 24 px) to set exact gaps between objects.' ] }
      ] },

    { id: 'assign', title: 'Main assignment 1.2 · One Event, Four Hierarchies', stage: 'independent', type: 'assignment', assignment: {
      id: 'a12',
      brief: `<p>Create four versions of a poster (11 × 17 in or 1080 × 1350 px) for a fictional community event, using <b>identical content</b>, black and one gray only, one type family.</p>
<p><b>Content:</b> “Fix-It Saturday” · Community Repair Café · Bring broken lamps, bikes, clothes and small electronics — volunteers repair them with you, free · Saturday, June 14 · 10 am – 2 pm · Eastside Library, Community Room · No registration needed · Spanish-language help available · Organized by neighbors with the Eastside Tool Library</p>
<p><b>Versions:</b> (1) title leads; (2) date/time leads; (3) “free” and “bring broken things” lead (benefit-first); (4) a version for a reader who scans only for 3 seconds from across the street.</p>
<p><b>Use a grid</b> (Lab A) and a spacing system (Lab C). Annotate each version with its intended reading order (1-2-3-4).</p>
<p><b>Reflection (150–250 words):</b> Which version best serves the audience, and why? What does the community need to know first?</p>`,
      checklist: ['Content identical across all four versions', 'Column or modular grid built and used', 'Spacing in multiples of one base unit', 'Annotated reading order for each version', 'Squint test performed (thumbnail view) and adjustments made', 'Reflection written', 'Self-assessed with rubric'],
      rubric: [
        { name: 'Hierarchy clarity', pts: 25, desc: 'Each version has a decisive, intended order.' },
        { name: 'Alignment & grid use', pts: 20 },
        { name: 'Proximity & spacing system', pts: 20 },
        { name: 'Typography', pts: 15, desc: 'Size steps, weight, leading, tracking.' },
        { name: 'Audience reasoning', pts: 10, desc: 'Who needs what first? Accessibility of the message.' },
        { name: 'Technical execution', pts: 5 },
        { name: 'Reflection', pts: 5 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): Which version best serves the audience, and why?', min: 150, max: 250 },
      hints: `<ul><li>Version 4 (three-second read) usually needs radical reduction: maybe only “FIX-IT SATURDAY · FREE · JUNE 14” wins, and everything else becomes texture.</li>
<li>Benefit-first versions often lead with a verb phrase in large type.</li>
<li>“Spanish-language help available” is critical access information for part of the audience. Consider where it sits, and whether a bilingual version is fairer (Module 11).</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q12', questions: [
      { q: 'Visual hierarchy is best defined as…', options: ['Making the title biggest', 'The intended order of attention and understanding', 'Using three font sizes', 'Placing the logo at the top'], answer: 1, why: 'Hierarchy is about intended order, chosen for purpose. The biggest title is one common tactic, not the definition.' },
      { q: 'What does the squint test reveal?', options: ['Typos', 'Color accuracy', 'Which masses of value dominate once detail disappears', 'Kerning problems'], answer: 2, why: 'Blurring removes detail and leaves value masses, which is what drives first attention.' },
      { q: 'Spacing inside a group should usually be…', options: ['Larger than spacing between groups', 'Equal to spacing between groups', 'Clearly smaller than spacing between groups', 'Zero'], answer: 2, why: 'Internal < external makes grouping unambiguous (proximity).' },
      { q: 'Why is long centered text harder to read?', options: ['Centered text is always illegal', 'Each line starts at a different position, so the eye must search', 'It uses more ink', 'Centered text cannot be kerned'], answer: 1, why: 'Without a shared left edge, the return sweep to each new line is unpredictable.' },
      { q: 'In Illustrator, how do you align objects to one specific object without moving it?', options: ['Align To: Artboard', 'Select all, then click the target again to make it the key object', 'Group them first', 'Use the Perspective Grid'], answer: 1, why: 'Clicking one selected object again makes it the key object; others align to it.' },
      { q: 'Which command turns rectangles into guides?', options: ['Object > Path > Outline Stroke', 'View > Guides > Make Guides (Ctrl+5)', 'Object > Clipping Mask > Make', 'Type > Create Outlines'], answer: 1, why: 'Make Guides converts selected paths into guides. Combine with Split Into Grid for fast column grids.' },
      { q: 'Z- and F-shaped reading patterns are…', options: ['Universal laws of perception', 'Tendencies observed mainly in left-to-right readers, changed by content and culture', 'Only relevant for print', 'Illustrator features'], answer: 1, why: 'They are habits, not laws. Script direction, focal points and purpose all change the path.' },
      { q: 'Breaking the grid works best when…', options: ['Nothing else follows the grid', 'The rest of the layout is disciplined, so the break reads as emphasis', 'You use more colors', 'The grid has one column'], answer: 1, why: 'A break is only visible against order.' }
    ] },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Find one real poster or flyer in your neighborhood. What is its hierarchy, and who is it built for? Who might it fail?', min: 80, max: 250 } }
  ]
};
