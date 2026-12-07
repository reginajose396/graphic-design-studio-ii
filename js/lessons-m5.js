/* Module 5 — Color Theory & Perception: two full lessons */
'use strict';

LESSONS['5-1'] = {
  id: '5-1', module: 5, title: 'Seeing Color: Properties, Relationships & Interaction',
  sub: 'Hue, saturation and value; harmonies as starting points; and why the same color never looks the same twice',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Describe any color by hue, saturation and value, and explain why HSB brightness differs from perceived lightness.</li>
<li>Explain the limits of converting between RGB, hex, CMYK and spot colors.</li>
<li>Build palettes from wheel relationships, and control them with proportion and value.</li>
<li>Demonstrate simultaneous contrast and design with it, following Albers.</li>
<li>Check a composition’s value structure in grayscale.</li>
<li>Build perfect grays, browns and a neutral matrix with a Blend-tool method.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Three properties, four systems', stage: 'demonstrate', html: `
<p>Every color can be described by three properties:</p>
<ul><li><b>Hue:</b> its position on the wheel (red, orange, blue-green…).</li>
<li><b>Saturation</b> (also chroma or intensity): how pure or how grayed it is.</li>
<li><b>Value</b> (lightness): how light or dark it is. Value is the property your eye relies on most to see edges, shapes and text.</li></ul>
<div data-demo="hsb"></div>
<h3>Color systems and their limits</h3>
<div class="tablewrap"><table><tr><th>System</th><th>Used for</th><th>Limit</th></tr>
<tr><td><b>RGB</b></td><td>Screens (light added: red, green, blue)</td><td>Looks different on every display</td></tr>
<tr><td><b>Hex</b></td><td>RGB written for the web (#RRGGBB)</td><td>Same as RGB</td></tr>
<tr><td><b>CMYK</b></td><td>Process printing (ink subtracts light)</td><td>Smaller gamut: vivid RGB blues, greens and oranges can’t be printed</td></tr>
<tr><td><b>Spot (e.g. Pantone)</b></td><td>Exact brand colors mixed as one ink</td><td>Costs a separate ink; needs a license for the libraries in recent Adobe versions</td></tr></table></div>
<p>A brand color therefore needs <b>several specified versions</b> (RGB/hex for screen, CMYK for process print, optionally a spot color), each chosen by eye to match, not converted once by formula.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Relationships and proportion', stage: 'demonstrate', html: `
<p>Color-wheel relationships (complementary, analogous, triadic and so on) are useful starting points. They don’t guarantee a good result: the same triad can look garish or refined depending on saturation, value and how much of each you use.</p>
<div data-demo="harmony"></div>
<h3>Itten’s contrasts as a working checklist</h3>
<p>Johannes Itten (Bauhaus) described seven contrasts. Use them to name what your palette is doing:</p>
<div class="tablewrap"><table><tr><th>Contrast</th><th>Question to ask</th></tr>
<tr><td>Hue</td><td>Are distinct hues doing the work?</td></tr>
<tr><td>Light–dark</td><td>Is there a clear value structure?</td></tr>
<tr><td>Cold–warm</td><td>Does temperature separate figure and ground (“warm advances”)?</td></tr>
<tr><td>Complementary</td><td>Are opposites intensifying each other?</td></tr>
<tr><td>Simultaneous</td><td>Are neighbors shifting each other’s appearance (Lecture 3)?</td></tr>
<tr><td>Saturation</td><td>Do pure colors stand out against muted ones?</td></tr>
<tr><td>Extension (proportion)</td><td>How much of each color, and is that balance deliberate?</td></tr></table></div>
<div class="callout"><p><b>Tendency, not rule.</b> “Warm colors advance” is a frequent effect, not a law: a dark warm color can recede behind a light cool one. Value often overrides temperature.</p></div>` },

    { id: 'lec3', title: 'Lecture 3 · Interaction: color is relative', stage: 'demonstrate', html: `
<p>Josef Albers taught color at the Bauhaus, Black Mountain College and Yale. His book <i>Interaction of Color</i> (1963) is a set of exercises, not a set of rules. Its central lesson is that we almost never see a color as it physically is: one color can look like two, and two different colors can look alike. Michel-Eugène Chevreul had described the underlying effect, simultaneous contrast, in 1839 while working on dyes for the Gobelins tapestry works.</p>
<div data-demo="albers"></div>
<h3>What simultaneous contrast does</h3>
<ul><li>A color on a <b>dark</b> ground looks lighter; on a <b>light</b> ground, darker.</li>
<li>A color is pushed <b>away from the ground’s hue</b>: gray on red looks slightly green.</li>
<li>Small areas are affected most; thin lines and small type can change dramatically.</li></ul>
<h3>Why designers care</h3>
<ul><li>A brand color tested on white will look different on a dark website header, a kraft paper bag or a photo.</li>
<li>Thin colored text can look duller than the same color in a large shape.</li>
<li>You can use the effect: a neutral gray beside a warm color reads as cool, which can make a limited palette look richer.</li></ul>` },

    { id: 'lec4', title: 'Lecture 4 · Value structure and neutrals', stage: 'critique', html: `
<p>Look at your work in grayscale. If the composition falls apart, the problem is value, not hue. Strong designs usually have a clear value plan: a few distinct steps (light, middle, dark) with the most important element at the strongest value contrast.</p>
<ul><li><b>Squint test</b> (Module 1) and <b>grayscale test</b> (Edit &gt; Edit Colors &gt; Convert to Grayscale on a copy) answer the same question.</li>
<li><b>Equal-value colors vibrate.</b> Red and green at the same value make edges shimmer and are hard to read.</li>
<li><b>Neutrals are the support system.</b> Most of a layout is neutral; brand colors are accents. The Blend method in Lab C makes neutrals that are tinted by the brand color, so they belong to the palette.</li></ul>
<div data-demo="neutrals"></div>
<div class="callout"><p><b>Critique vocabulary:</b> “the value structure is flat,” “these two are equal in value, so they vibrate,” “the accent is overextended,” “simultaneous contrast shifts the gray toward green,” “the neutrals are tinted by the brand color.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find one work. Note the dominant color and its share, the main Itten contrast at work, and the value structure (try a grayscale screenshot).</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Painting &amp; teaching · Germany/USA</p><h3>Josef Albers</h3><p><i>Homage to the Square</i> (from 1950): nested squares that test how colors change each other.</p></div>
<div class="card"><p class="eyebrow">Art, textiles &amp; fashion · France</p><h3>Sonia Delaunay</h3><p>“Simultaneous” color in paintings, textiles and clothing; color contrast as rhythm.</p></div>
<div class="card"><p class="eyebrow">Illustration · USA</p><h3>Charley Harper</h3><p>Flat-color wildlife prints: strict value steps and small accents.</p></div>
<div class="card"><p class="eyebrow">Architecture · Mexico</p><h3>Luis Barragán</h3><p>Saturated walls in pink, yellow and violet that change with light through the day: color as space.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M05_L01_Color</code> · Letter landscape · 6 artboards · RGB for now. Panels: Color (<kbd>F6</kbd>), Swatches, Color Guide (<kbd>Shift</kbd>+<kbd>F3</kbd>).</p>`,
      labs: [
        { id: 'A', title: 'Lab A · HSB and global swatches', yt: 'global swatches color panel hsb', steps: [
          'Color panel menu → HSB. Mix one color by HSB only; watch the sliders preview the next step.',
          'Drag it into Swatches; double-click it, name it meaningfully and check <b>Global</b>.',
          'Apply it to five shapes. Edit the swatch: all five update. Use the Color panel’s T (tint) slider for tints of the same swatch.',
          'Swatches panel menu → Swatch Options shows the color mode; set RGB and CMYK values and note the difference on screen.'] },
        { id: 'B', title: 'Lab B · Albers studies', yt: 'color interaction albers exercise illustrator', steps: [
          'Draw two large squares side by side and a small square inside each (Align panel <kbd>Shift</kbd>+<kbd>F7</kbd> to center).',
          'Study 1: fill both small squares with the same global swatch. Change the grounds until the small squares look like two different colors.',
          'Study 2: make two <i>different</i> small colors look identical by changing the grounds. Use the Eyedropper (<kbd>I</kbd>) to check that they really differ.',
          'Label each with hex values off the artboard.'] },
        { id: 'C', title: 'Lab C · Brand-tinted neutrals with Blend', yt: 'blend tool specified steps expand', steps: [
          'Perfect gray: square at 10% tint of the global brand swatch; square at 30% black. Object &gt; Blend &gt; Blend Options → Specified Steps: 1. Select both and Object &gt; Blend &gt; Make (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>B</kbd>).',
          'Object &gt; Blend &gt; Expand, then ungroup (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>G</kbd>). The middle square is your perfect gray; add it to Swatches.',
          'Perfect brown: blend the brand color with its complement (1 step), expand, then blend that result with 20% black.',
          'Matrix: four corner colors; blend each row with 5 steps, expand; then blend top row with bottom row.',
          'Save all results as a Color Group (folder icon in Swatches).'] },
        { id: 'D', title: 'Lab D · Harmonies and the grayscale check', yt: 'color guide panel harmony rules', steps: [
          'Select your base swatch and open the Color Guide (<kbd>Shift</kbd>+<kbd>F3</kbd>). Open the Harmony Rules menu and try Complementary, Triad and Analogous.',
          'Save the most promising rule as a Color Group.',
          'Build a simple composition (5–7 shapes) using it, with a deliberate dominant/secondary/accent proportion.',
          'Duplicate the artboard. Select all and Edit &gt; Edit Colors &gt; Convert to Grayscale. Does the hierarchy survive? Adjust values in the color version until it does.'] }
      ] },

    { id: 'assign', title: 'Main assignment 5.1 · Albers Studies + Neutral Matrix', stage: 'independent', type: 'assignment', assignment: {
      id: 'a51',
      brief: `<p>This assignment extends Week 5 core exercise 1.</p>
<p><b>Part A: four Albers studies (each 6 × 6 in).</b> (1) One color looks like two. (2) Two colors look like one. (3) A gray that looks warm next to one color and cool next to another. (4) The same three colors in two proportions (e.g. 70/20/10 and 10/20/70) to show the contrast of extension.</p>
<p><b>Part B: neutral system.</b> From a four-color palette of your choice, build the perfect gray, the perfect brown and a 7 × 4 neutral matrix using the Blend method from Lab C. Label every swatch with hex and CMYK.</p>
<p><b>Part C: grayscale proof.</b> One small composition using your palette, shown in color and in grayscale, with a note on its value plan.</p>`,
      checklist: ['Study 1: one looks like two', 'Study 2: two look like one (verified with Eyedropper)', 'Study 3: warm/cool gray', 'Study 4: proportion pair', 'Perfect gray, perfect brown, 7 × 4 matrix', 'Every swatch labeled hex + CMYK', 'Grayscale proof with value note', 'Global swatches and Color Groups saved', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Perceptual effect achieved', pts: 30, desc: 'Studies convincingly show interaction, not just different colors.' },
        { name: 'Neutral system accuracy', pts: 20, desc: 'Method followed; neutrals related to the palette.' },
        { name: 'Value control', pts: 15, desc: 'Grayscale proof shows a clear value plan.' },
        { name: 'Craft & labeling', pts: 15 },
        { name: 'Observation notes', pts: 10, desc: 'Notes describe what was seen and why.' },
        { name: 'File organization', pts: 10, desc: 'Global swatches, named Color Groups.' }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which Albers study was hardest, and what did it teach you about trusting your eye versus the numbers?', min: 150, max: 250 },
      hints: `<ul><li>Studies 1 and 2 work best with mid-value, low-saturation small colors and strongly contrasting grounds.</li>
<li>View studies from across the room; the effect is often stronger at a distance.</li>
<li>Screens vary. If you print, adjust on paper, not only on screen.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q51', questions: [
      { q: 'At 100% HSB brightness, which hue looks lightest?', options: ['Blue', 'Violet', 'Yellow', 'They all look equally light'], answer: 2, why: 'HSB brightness is not perceived lightness. Yellow has far higher luminance than blue at the same B.' },
      { q: 'Why can’t every RGB color be printed in CMYK?', options: ['CMYK has more colors', 'The CMYK gamut is smaller; some vivid screen colors fall outside it', 'Printers ignore color', 'Hex codes can’t be converted'], answer: 1, why: 'Specify separate RGB, CMYK (and spot) versions of key colors.' },
      { q: 'A small gray square on a red ground tends to look…', options: ['Redder', 'Slightly greenish', 'Exactly neutral', 'Larger'], answer: 1, why: 'Simultaneous contrast pushes a color away from the ground’s hue.' },
      { q: 'Itten’s “contrast of extension” is about…', options: ['Stretching type', 'The proportion of each color in a composition', 'Light and dark only', 'Print bleed'], answer: 1, why: 'How much of each color changes the balance and mood.' },
      { q: 'The grayscale test checks…', options: ['Printing cost', 'Whether the value structure carries the hierarchy', 'Pantone accuracy', 'File size'], answer: 1, why: 'If the design fails in gray, it is relying on hue alone.' },
      { q: 'Red and green at the same value placed side by side tend to…', options: ['Look calm', 'Vibrate at the edges and read poorly', 'Become gray', 'Improve contrast'], answer: 1, why: 'Equal value with strong hue contrast makes edges shimmer, and fails for many color-blind viewers.' },
      { q: 'Which Illustrator feature updates every object when you edit one color?', options: ['Process swatch', 'Global swatch', 'Eyedropper', 'Color Guide'], answer: 1, why: 'Global swatches are linked everywhere they’re used, including tints.' },
      { q: 'In the Lab C perfect-gray method, the two squares blended are…', options: ['Brand color and white', '10% tint of the brand color and 30% black', 'Brand color and its complement', '50% black and white'], answer: 1, why: 'One specified step between them, then expand.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> Colour section, especially “Colour and Culture” and “National Colours.”</li>
<li><b>Further reading:</b> Josef Albers, <i>Interaction of Color</i> (Yale University Press also publishes an interactive app edition); Johannes Itten, <i>The Elements of Color</i>.</li></ul>
<p class="muted">Check page numbers against the contents page of your copy.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Describe a moment this week when your eye and the numbers disagreed about a color. Which did you trust, and why?', min: 80, max: 250 } }
  ]
};

LESSONS['5-2'] = {
  id: '5-2', module: 5, title: 'Color in Use: Systems, Accessibility & Meaning',
  sub: 'Turning a palette into a system that works on screen and paper, for every viewer, in its cultural context',
  time: 'about 6–7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Organize a palette into roles (primary, secondary, neutrals, accent, status) with tints and specified values.</li>
<li>Test and fix text/background pairs against WCAG contrast requirements.</li>
<li>Check designs for color-vision deficiency and never rely on color alone.</li>
<li>Recolor artwork systematically with Recolor Artwork.</li>
<li>Prepare color for print: document color mode, CMYK, rich black, spot colors and overprint preview.</li>
<li>Discuss color meaning as cultural and contextual, and evaluate popular “color psychology” claims critically.</li></ul>
<div class="callout"><p><b>Bridge to Module 8 and Module 11.</b> The palette system you build here is the color half of a brand identity (Module 8), and the accessibility checks return in depth in Module 11.</p></div>` },

    { id: 'lec1', title: 'Lecture 1 · From palette to system', stage: 'explain', html: `
<p>A palette is a set of colors. A <b>system</b> says what each color is for, so different people can use it consistently.</p>
<div class="tablewrap"><table><tr><th>Role</th><th>Job</th><th>Typical share</th></tr>
<tr><td><b>Primary</b></td><td>Recognition: the color people remember</td><td>Prominent but not everywhere</td></tr>
<tr><td><b>Secondary / supporting</b></td><td>Variety without losing identity</td><td>Moderate</td></tr>
<tr><td><b>Neutrals</b></td><td>Text, backgrounds, rules: most of the surface</td><td>Large</td></tr>
<tr><td><b>Accent</b></td><td>Calls to action, highlights</td><td>Small; its power comes from rarity</td></tr>
<tr><td><b>Status</b> (success, warning, error)</td><td>Information in interfaces and signage</td><td>As needed, always with icons or words</td></tr></table></div>
<ul><li><b>Specify each color</b> as hex/RGB, CMYK and, if needed, a spot color, chosen to match by eye.</li>
<li><b>Make a text version</b> of light brand colors: a darker shade of the same hue that passes contrast for type.</li>
<li><b>Write usage rules:</b> which pairs are allowed for text, minimum sizes, and what never to do.</li></ul>` },

    { id: 'lec2', title: 'Lecture 2 · Accessible color', stage: 'demonstrate', html: `
<h3>Contrast requirements (WCAG 2.x)</h3>
<ul><li><b>AA:</b> 4.5:1 for normal text; 3:1 for large text (at least 24 px, or about 18.7 px bold); 3:1 for icons, form borders and other essential graphics.</li>
<li><b>AAA:</b> 7:1 for normal text; 4.5:1 for large text.</li>
<li>These are minimums for screens. Print has no single legal standard, but the same principle applies: more contrast for smaller type and for distance.</li></ul>
<div data-demo="contrastfix"></div>
<h3>Color-vision deficiency</h3>
<p>Many viewers distinguish colors differently, most commonly red from green. A design that encodes meaning only in hue (a red/green status, a chart legend, a transit map) can fail them completely. The rule from the brief applies everywhere in this course: <b>never rely on color alone</b>. Add labels, icons, patterns, position or text.</p>
<div data-demo="cvd"></div>
<div class="callout"><p>The Okabe–Ito palette (Masataka Okabe and Kei Ito) is a widely used set of colors chosen to stay distinguishable for common color-vision deficiencies. It is a good default for charts, but labels still matter.</p></div>` },

    { id: 'lec3', title: 'Lecture 3 · Meaning is learned', stage: 'critique', html: `
<p>Color meanings come from culture, history, politics and commerce, and they change with context:</p>
<ul><li><b>White</b> is associated with weddings in much of Europe and North America and with mourning in parts of East and South Asia.</li>
<li><b>Red</b> can mean luck and celebration, danger, love, a political left, or (in US electoral maps) the Republican Party.</li>
<li><b>National and movement colors</b> carry history: using them unknowingly can signal allegiance you didn’t intend. Pater’s “National Colours” discusses examples.</li></ul>
<h3>Color psychology: be skeptical</h3>
<p>Charts claiming “blue = trust, orange = friendly” come from marketing, not consistent evidence. Effects that research does support tend to be small and depend heavily on context, culture and the object (a blue bank vs. blue food). Present palette moods as <b>associations for a specific audience</b>, and test them, rather than as universal facts.</p>
<h3>Who was color calibrated for?</h3>
<p>Pater’s Colour section includes the history of photo-lab calibration cards (“Shirley” cards) that used light-skinned models as the standard, so film and printing were tuned to render light skin well and darker skin poorly. Supposedly neutral technical standards can carry bias. When you choose skin tones for illustrations, icons or emoji-like characters, ask whose default you are using.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Screen to print', stage: 'explain', html: `
<ul><li><b>Document color mode</b> (File &gt; Document Color Mode): CMYK for print, RGB for screens. Switching later changes colors; decide at the start or keep separate files.</li>
<li><b>Out-of-gamut warning:</b> in the Color Picker, a warning triangle means the color can’t be printed in CMYK; click it for the nearest printable color.</li>
<li><b>Black:</b> use 100% K for small text (sharp, no registration problems). For large black areas, a <b>rich black</b> (a common recipe is C60 M40 Y40 K100) looks deeper. Ask your printer for their preferred recipe and total ink limit.</li>
<li><b>Spot colors</b> print as a single premixed ink: exact and consistent, but each one adds cost. Since 2022 most Pantone libraries in Adobe apps require a Pantone Connect license.</li>
<li><b>Overprint Preview</b> (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>Y</kbd>) shows how overlapping inks will print.</li>
<li><b>Proof</b> on the actual paper. Uncoated paper absorbs ink and dulls colors; coated paper keeps them brighter.</li></ul>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M05_L02_ColorSystem</code> · Letter portrait · 6 artboards. Start in RGB; you will make a CMYK version in Lab D.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Recolor Artwork', yt: 'recolor artwork illustrator', steps: [
          'Take a finished illustration or pattern from an earlier module. Duplicate it four times.',
          'Select one copy → Edit &gt; Edit Colors &gt; Recolor Artwork. In the simplified panel, drag the color handles on the wheel; turn the link (harmony) on and off to see the difference.',
          'Open Advanced Options → Assign tab. Map each existing color to a swatch from your Color Group, and lock the neutrals so only accents change.',
          'Use the Color Theme Picker (eyedropper in the Recolor panel) to pull colors from a reference image you own.',
          'Make four recolorings for different audiences; label each with the main Itten contrast it uses.'] },
        { id: 'B', title: 'Lab B · Build the palette system', yt: 'brand color palette swatches color groups', steps: [
          'Create global swatches named by role: Primary, Primary-Text, Secondary, Accent, Neutral-90, Neutral-60, Neutral-20, Success, Warning, Error.',
          'For each, set RGB/hex in Swatch Options; on a separate CMYK artboard later, set matched CMYK values.',
          'Group them into Color Groups by role.',
          'Make a palette sheet: large chips with role, hex, RGB, CMYK and a short usage rule.'] },
        { id: 'C', title: 'Lab C · Accessibility checks', yt: 'illustrator proof setup color blindness', steps: [
          'Build a contrast matrix: each text color (rows) on each background (columns). Write the ratio in each cell with ✓ or ✗ (use any WCAG contrast checker or the demo above).',
          'View &gt; Proof Setup &gt; Color blindness – Protanopia-type, then Deuteranopia-type. View &gt; Proof Colors toggles the preview.',
          'Find any pair that merges. Add an icon, label, pattern or value change, not just a new hue.',
          'Make a status set (success, warning, error) that works in grayscale: different icons and words, not only colors.'] },
        { id: 'D', title: 'Lab D · Print preparation', yt: 'illustrator cmyk rich black overprint preview', steps: [
          'Save a copy and File &gt; Document Color Mode &gt; CMYK. Re-specify each swatch by eye using its CMYK values.',
          'Open the Color Picker on your brightest color: check for the out-of-gamut warning and choose the nearest printable color.',
          'Make a large rich-black area and small 100% K text. Check Separations Preview (Window &gt; Separations Preview) to see which inks each uses.',
          'Turn on Overprint Preview (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>Y</kbd>).',
          'Print a test page on plain paper and compare it with the screen. Note what changed.'] }
      ] },

    { id: 'assign', title: 'Main assignment 5.2 · Palette System + Access Audit', stage: 'independent', type: 'assignment', assignment: {
      id: 'a52',
      brief: `<p>This assignment includes Week 5 core exercise 3 (Part B).</p>
<p>Client (fictional, continuing from Lesson 4.2): <b>Maple Street Tenants Association</b>. Members include older residents, people who read English as a second language, and at least one member with color-vision deficiency.</p>
<p><b>Part A: palette system sheet.</b> 6–10 colors organized by role, each with hex, RGB and CMYK, a text version of any light brand color, and usage rules.</p>
<p><b>Part B: access audit.</b> A contrast matrix of all text/background pairs (✓/✗ with ratios); five failing pairs fixed with the smallest change that keeps the hue family (core exercise 3); color-vision proofs of your key pieces.</p>
<p><b>Part C: application.</b> Apply the system to three pieces: a meeting flyer (print, CMYK), a square social-media post (RGB), and a “Repair request status” door hanger whose three states (submitted, in progress, done) work without color.</p>
<p><b>Part D: rationale (one page).</b> Why these colors for this group; associations you considered and checked; what you avoided (for example, colors tied to a political party or a landlord’s branding).</p>`,
      checklist: ['Palette by role with hex, RGB, CMYK', 'Text version of light brand colors', 'Contrast matrix with ratios and ✓/✗', 'Five failing pairs fixed, hue family kept', 'Color-vision proofs (protan/deutan)', 'Flyer in CMYK, social post in RGB', 'Status door hanger works in grayscale', 'Rationale addresses meaning and context', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'System clarity', pts: 20, desc: 'Roles, specs and rules another designer could follow.' },
        { name: 'Accessibility', pts: 25, desc: 'Contrast passes where needed; meaning never relies on color alone.' },
        { name: 'Application quality', pts: 20, desc: 'Three pieces look related and use roles correctly.' },
        { name: 'Print/screen readiness', pts: 10, desc: 'Correct color modes, gamut checked, black handled.' },
        { name: 'Cultural & contextual reasoning', pts: 15 },
        { name: 'Presentation', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which accessibility fix changed your design most? Did it make the design worse, better, or just different?', min: 150, max: 250 },
      hints: `<ul><li>Start the audit early: discovering that your primary color fails as text is easier in week 1 than after the flyer is done.</li>
<li>Tenants’ groups often avoid looking like a property-management company. Look at local landlord branding and steer away from it.</li>
<li>For the door hanger, design the grayscale version first, then add color.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q52', questions: [
      { q: 'WCAG AA requires what contrast ratio for normal body text?', options: ['3:1', '4.5:1', '7:1', '2:1'], answer: 1, why: '4.5:1 for normal text; 3:1 for large text and essential non-text graphics.' },
      { q: 'A light brand yellow fails as text on white. A common system solution is…', options: ['Drop the yellow', 'Add a darker “text” version of the same hue for type, keeping yellow for shapes', 'Add a drop shadow', 'Use it anyway at small sizes'], answer: 1, why: 'Keep the recognizable color for large areas; use a darker shade for type.' },
      { q: 'A status set uses only green, amber and red dots. The best fix is…', options: ['Brighter colors', 'Add icons or words so meaning doesn’t depend on color', 'Use blue instead of green', 'Make the dots larger'], answer: 1, why: 'Never rely on color alone.' },
      { q: 'Popular “color psychology” charts are best treated as…', options: ['Scientific laws', 'Associations to test with a specific audience', 'Legal requirements', 'Pantone standards'], answer: 1, why: 'Meanings are cultural and contextual; evidence for universal effects is weak.' },
      { q: 'Why use 100% K instead of rich black for small text?', options: ['Rich black is illegal', 'Four inks must align perfectly; slight misregistration blurs small type', 'K is cheaper per page', 'Rich black can’t be printed'], answer: 1, why: 'Use rich black for large areas, plain K for text.' },
      { q: 'What does Recolor Artwork’s Assign tab let you do?', options: ['Assign layers', 'Map each existing color to a new one, and lock colors you want to keep', 'Assign fonts', 'Export swatches'], answer: 1, why: 'Systematic remapping, color by color.' },
      { q: 'Where does Illustrator simulate color-vision deficiency?', options: ['Effect > Stylize', 'View > Proof Setup > Color blindness', 'Edit > Preferences', 'Window > Info'], answer: 1, why: 'Protanopia-type and Deuteranopia-type proofs; toggle with View > Proof Colors.' },
      { q: 'Pater’s discussion of “Shirley” cards shows that…', options: ['Photography is objective', 'Technical color standards were calibrated around light skin, carrying bias', 'Pantone invented skin tones', 'Print is always accurate'], answer: 1, why: 'Supposedly neutral standards can encode a default viewer.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> Colour section: “Colour and Culture,” “National Colours,” and the chapter on “Shirley” calibration cards.</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> revisit “Disability Theory” (p. 36) with color access in mind.</li>
<li><b>Web resource:</b> W3C, <i>Understanding WCAG 2.2</i>: Success Criteria 1.4.1 (Use of Color), 1.4.3 (Contrast Minimum) and 1.4.11 (Non-text Contrast).</li></ul>
<p class="muted">Check page numbers against the contents page of your copy.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Name one color association you hold strongly. Where did you learn it? Who might read that color differently?', min: 80, max: 250 } }
  ]
};
