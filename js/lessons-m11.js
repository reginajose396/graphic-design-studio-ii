/* Module 11 — Inclusive & Accessible Design: two full lessons */
'use strict';

LESSONS['11-1'] = {
  id: '11-1', module: 11, title: 'Access, Readability & Bilingual Design',
  sub: 'Contrast, type that more people can read, and materials where every language has equal standing',
  time: 'about 6–7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Explain the social model of disability and what it asks of designers.</li>
<li>Apply WCAG contrast thresholds, and never rely on color alone.</li>
<li>Set type for a wide range of readers: size, leading, measure, spacing, case.</li>
<li>Design bilingual materials in which both languages have equal standing.</li>
<li>Test work with tools and, more importantly, with people.</li>
<li>Export a tagged, accessible PDF from InDesign.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Who is “the user”?', stage: 'explain', html: `
<p>Every design assumes a reader. When that imagined reader is young, sighted, fluent in English, unhurried and holding a new phone, everyone else is excluded by default, usually without anyone intending it.</p>
<ul><li><b>The social model of disability</b> (from the disability rights movement) locates disability in barriers, not bodies. Stairs disable; ramps enable. Gray 10 pt text disables; clear type enables.</li>
<li><b>The “mythical norm.”</b> <i>Extra Bold</i> (“Meet Mythical Norm,” p. 30) borrows Audre Lorde’s phrase for the imagined default person that design is built around.</li>
<li><b>Equality vs. equity.</b> <i>Extra Bold</i> (p. 21): the same flyer for everyone is equal; a flyer in the languages and formats people actually use is equitable.</li>
<li><b>Situational limits.</b> Bright sun on a phone, a cracked screen, a broken arm, a noisy bus, a second language. Accessible design helps people in all of these.</li>
<li><b>Nothing about us without us.</b> Costanza-Chock’s <i>Design Justice</i> (ch. 2) takes this disability-rights slogan as a design principle: involve the people affected from the start, not just as testers at the end.</li></ul>
<p class="muted">Standards (WCAG) are a floor, not a goal. Passing every check doesn’t mean a design works for the people who need it.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Contrast and color', stage: 'demonstrate', html: `
<p>WCAG 2.x measures contrast between text and its background as a ratio from 1:1 (none) to 21:1 (black on white).</p>
<div class="tablewrap"><table><tr><th>What</th><th>AA (minimum)</th><th>AAA (enhanced)</th></tr>
<tr><td>Normal text</td><td>4.5:1</td><td>7:1</td></tr>
<tr><td>Large text (≥ 24 px, or ≥ 18.66 px bold)</td><td>3:1</td><td>4.5:1</td></tr>
<tr><td>Icons, input borders, chart parts that carry meaning</td><td>3:1</td><td>—</td></tr></table></div>
<div data-demo="contrast"></div>
<h3>Never color alone</h3>
<p>Color can reinforce meaning, but something else must carry it too: a label, an icon, a pattern, a position, a line style. This helps color-blind readers (Module 5’s simulator), people printing in grayscale, and anyone glancing quickly.</p>
<p class="muted">WCAG’s formula is a useful approximation. It can over-rate some pairs (bright red with black, for instance) and under-rate others; newer methods such as APCA are being developed. Check with your eyes and with real readers, too.</p>` },

    { id: 'lec3', title: 'Lecture 3 · Type for more readers', stage: 'demonstrate', html: `
<p>Readable typography helps everyone and matters most for people with low vision, dyslexia, cognitive disabilities or less reading practice, and for anyone reading in a second language.</p>
<div data-demo="lowvision"></div>
<h3>Working guidelines (tendencies, not laws)</h3>
<ul><li><b>Size:</b> print body text around 11–12 pt for general audiences, larger (14 pt+) for older readers or large-print versions.</li>
<li><b>Leading:</b> about 1.4–1.6× the size for body text.</li>
<li><b>Measure:</b> about 45–75 characters per line.</li>
<li><b>Alignment:</b> flush left, ragged right avoids the uneven word gaps of justified text.</li>
<li><b>Case and style:</b> sentence case for anything longer than a label; avoid long passages of italics or all caps.</li>
<li><b>Typeface:</b> clear letter shapes (open counters, distinct I/l/1 and O/0), regular or medium weight for body text. No single “dyslexia font” has been shown to help everyone; spacing, size and clarity matter more.</li>
<li><b>Layout:</b> clear headings, short paragraphs, lists for steps, and generous space.</li></ul>` },

    { id: 'lec4', title: 'Lecture 4 · Bilingual and multilingual design', stage: 'demonstrate', html: `
<p>For community work in many U.S. cities, a flyer in English only reaches part of the neighborhood. But a translation squeezed into small type at the bottom tells readers of that language they come second.</p>
<div data-demo="bilingual"></div>
<h3>Principles</h3>
<ul><li><b>Equal hierarchy:</b> the same size, weight and position logic for each language.</li>
<li><b>Plan for length:</b> Spanish, French and German often run longer than English; some languages run shorter. Design the space for the longest version.</li>
<li><b>Separate clearly:</b> position, labels or rules, not color alone.</li>
<li><b>Share what’s shared:</b> dates, times, addresses, logos and icons can be set once.</li>
<li><b>Language settings:</b> set the language in your software (Lab E) for correct hyphenation and screen readers.</li>
<li><b>Real translators:</b> machine translation is a draft. Ask a fluent speaker from the community to write or review the text; the community’s own words matter more than a literal translation.</li>
<li><b>Fonts:</b> check that your typeface has every accent (ñ, á, ü, ¿, ¡), and the full script for languages like Chinese, Arabic or Vietnamese.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “one language reads as an afterthought,” “the languages are separated by color alone,” “this fails contrast in a photocopy,” “the measure is too long,” “who reviewed the translation?”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>Look at how each makes access part of the design rather than a correction afterward.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Universal design · USA</p><h3>Ronald Mace</h3><p>An architect and wheelchair user who coined “universal design” and helped write its seven principles at NC State’s Center for Universal Design (1997).</p></div>
<div class="card"><p class="eyebrow">Inclusive design · Canada</p><h3>Inclusive Design Research Centre (OCAD University)</h3><p>Founded by Jutta Treviranus; frames inclusive design as designing for the full range of human difference, with people at the margins involved.</p></div>
<div class="card"><p class="eyebrow">Government design · UK</p><h3>GOV.UK design system</h3><p>Public, documented patterns for plain-language, accessible forms and pages, tested with users including disabled people. Read its published guidance on form questions and error messages.</p></div>
<div class="card"><p class="eyebrow">Community design · USA</p><h3>Your own neighborhood</h3><p>Collect three bilingual or multilingual notices near you (clinic, school, laundromat, transit). Which treats both languages equally? Which doesn’t?</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M11_L01_Flyer</code> · Letter · 3 artboards: <code>flyer</code>, <code>grayscale-test</code>, <code>large-print</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Contrast checks in practice', yt: 'check color contrast accessibility', steps: [
          'List every text/background pair in your design, including text on photos and on patterns.',
          'Check each with a contrast checker (the one in this app’s Critique Studio works offline; WebAIM’s online checker is another).',
          'For text over images, check the lightest area behind dark text (or the darkest behind light text). Add a solid panel or a darker overlay if needed.',
          'Record the results in a small table on the artboard: pair, ratio, pass/fail, fix.'] },
        { id: 'B', title: 'Lab B · Color-blindness and grayscale proofs', yt: 'proof setup color blindness', steps: [
          'View &gt; Proof Setup &gt; Color blindness – Protanopia-type. Then View &gt; Proof Colors to switch the preview on and off.',
          'Repeat with Deuteranopia-type. Note anything that becomes indistinguishable.',
          'Copy the flyer to the <code>grayscale-test</code> artboard, select all, Edit &gt; Edit Colors &gt; Convert to Grayscale. Print it on an ordinary printer.',
          'Fix anything that relies on color alone: add labels, icons, positions or line styles.'] },
        { id: 'C', title: 'Lab C · Accessible type styles', yt: 'paragraph styles character styles', steps: [
          'Create paragraph styles (Window &gt; Type &gt; Paragraph Styles) for Headline, Subhead, Body and Detail, in both languages if bilingual.',
          'Body: 11–12 pt, leading about 1.4–1.5×, flush left. Set the measure by the text frame width (aim for 45–75 characters).',
          'Check accents: type ñ á é í ó ú ü ¿ ¡ in your chosen fonts. Glyph missing? Choose another font.',
          'On <code>large-print</code>, make a version with body at 16 pt or more, reflowed (not just scaled up).'] },
        { id: 'D', title: 'Lab D · Test with people', yt: 'usability testing simple guerrilla', steps: [
          'Show the printed flyer to three people, ideally from the community it’s for, including at least one reader of each language.',
          'Ask them, without explaining it first: what is this about? When and where is it? What should you bring? What would stop you from going?',
          'Note where they hesitate or misread. Don’t defend the design; write it down.',
          'Revise and keep a short change log.'] }
      ] },

    { id: 'assign', title: 'Main assignment 11.1 · Accessible Bilingual Flyer', stage: 'independent', type: 'assignment', assignment: {
      id: 'a111',
      brief: `<p>This assignment is Week 11 core exercise 1, and a direct rehearsal for Project 4.</p>
<p>Design a community flyer (Letter or Tabloid) in two languages with <b>equal hierarchy</b>. Use a real community need if you can (a tenants’ meeting, a food distribution, a clinic day, a voter registration drive), or the fictional Maple Street Tenants Association. Ask a fluent speaker to write or review the second language.</p>
<p><b>Deliver:</b> the flyer; a grayscale print test; a large-print version; a contrast table; a tagged accessible PDF (InDesign Lab E, or Illustrator with notes on its limits); and a change log from testing with at least three people.</p>`,
      checklist: ['Both languages with equal hierarchy', 'Second language written or reviewed by a fluent speaker', 'All text pairs pass WCAG AA (table included)', 'Nothing relies on color alone', 'Grayscale print test', 'Large-print version (16 pt+ body, reflowed)', 'Tagged PDF with language, reading order and alt text', 'Tested with 3 people; change log', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Equal standing of languages', pts: 20 },
        { name: 'Contrast and color independence', pts: 15 },
        { name: 'Readable typography', pts: 15 },
        { name: 'Clarity of information', pts: 15, desc: 'What, when, where, cost, access info found at a glance.' },
        { name: 'Testing and revision', pts: 20, desc: 'Real feedback, real changes.' },
        { name: 'Accessible file output', pts: 15 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): what did your testers notice that the contrast checker didn’t? Whose input changed the flyer most?', min: 150, max: 250 },
      hints: `<ul><li>Write the information hierarchy as a list before designing: what must someone know in three seconds? In thirty?</li>
<li>Include access information people need to decide whether to come: step-free entry, childcare, food, interpretation, cost.</li>
<li>If space is tight, cut words in both languages, not the size of one.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q111', questions: [
      { q: 'WCAG AA requires normal-size body text to have a contrast ratio of at least…', options: ['3:1', '4.5:1', '7:1', '21:1'], answer: 1, why: '4.5:1 for normal text; 3:1 for large text.' },
      { q: 'Text counts as “large” in WCAG when it is at least…', options: ['14 px', '24 px, or 18.66 px bold', '36 px', '12 pt bold'], answer: 1, why: '24 px regular (18 pt) or about 18.66 px (14 pt) bold.' },
      { q: 'The social model of disability says designers should…', options: ['Treat disability as a medical problem', 'Remove the barriers their designs create', 'Design for the average user', 'Add accessibility at the end'], answer: 1, why: 'Barriers disable; design can remove them.' },
      { q: 'Which is the best way to tell two languages apart on a flyer?', options: ['Color only', 'Position and labels, with color as reinforcement', 'Making one smaller', 'Italics for one whole language'], answer: 1, why: 'Never rely on color alone; keep equal hierarchy.' },
      { q: 'A comfortable measure for body text is roughly…', options: ['10–20 characters', '45–75 characters', '120–150 characters', 'As wide as the page'], answer: 1, why: 'A long-standing guideline, not a law.' },
      { q: 'Long passages in all caps are harder to read because…', options: ['They use more ink', 'They remove the word shapes made by ascenders and descenders', 'Screen readers skip them', 'They are always too small'], answer: 1, why: 'Uniform letter heights slow word recognition.' },
      { q: 'For translation on a community flyer, the best practice is…', options: ['Machine translation only', 'A fluent community member writes or reviews it', 'Skip translation to save space', 'Translate only the headline'], answer: 1, why: 'Machine output is a draft; community language matters.' },
      { q: 'In a tagged PDF, the Articles panel in InDesign controls…', options: ['Colors', 'Reading order for screen readers', 'Page size', 'Font licensing'], answer: 1, why: 'It sets the order in which content is read.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Costanza-Chock, <i>Design Justice</i>:</b> Introduction; ch. 1 “Design Values: Hard-Coding Liberation?”; ch. 2 “Design Practices: ‘Nothing about Us without Us’.”</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “Disability Theory” (p. 36), “Equality vs. Equity” (p. 21), “Meet Mythical Norm” (p. 30).</li>
<li><b>Optional, online:</b> W3C’s WCAG 2.2 “Understanding” pages for Contrast (Minimum) and Use of Color.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'When did a design last exclude you, even briefly (tiny print, a language, a form, a hard-to-reach button)? What would have fixed it?', min: 80, max: 250 } }
  ]
};

LESSONS['11-2'] = {
  id: '11-2', module: 11, title: 'Forms, Data & Interfaces',
  sub: 'Plain language, forms that don’t decide who gets help, honest charts and accessible components',
  time: 'about 7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Write and test plain-language text.</li>
<li>Redesign a public form for clarity, grouping, labels and error prevention.</li>
<li>Build an infographic that represents data honestly and cites its source.</li>
<li>Design interface components whose states don’t rely on color alone, with visible focus and adequate target size.</li>
<li>Use Figma components, variants and auto layout.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Plain language', stage: 'demonstrate', html: `
<p>Plain language means that the intended readers can find what they need, understand it and use it the first time they read it. It isn’t “dumbing down”: experts prefer it too, especially when they’re busy or stressed.</p>
<div data-demo="plainlang"></div>
<h3>Techniques</h3>
<ul><li>Write to “you,” and say “we” for the organization.</li>
<li>Use active voice: who does what.</li>
<li>Put the most important thing first.</li>
<li>Use short sentences (aim for under 20–25 words), common words, and lists for steps.</li>
<li>Use headings that are questions or tasks (“How to apply”).</li>
<li>Define a necessary technical term the first time you use it.</li></ul>` },

    { id: 'lec2', title: 'Lecture 2 · Forms decide who gets help', stage: 'demonstrate', html: `
<p>Benefits, permits, housing and school forms are where design meets people’s lives directly. Pater’s “Form Fail” and “Architecture of Choice” (<i>The Politics of Design</i>, ~pp. 170–173) show how layout, wording and defaults steer people and can quietly exclude them.</p>
<div data-demo="formfix"></div>
<h3>Form principles</h3>
<ul><li><b>Ask only what you need.</b> Every question is a barrier; justify it.</li>
<li><b>One thing per question</b>, with a visible label above the field and hints where needed.</li>
<li><b>Group related questions</b> under headings; long forms can be split into steps with a progress indicator.</li>
<li><b>Mark optional fields in words</b> rather than starring required ones.</li>
<li><b>Prevent errors</b> with clear formats and sensible field widths; when errors happen, say what’s wrong and how to fix it, next to the field and in a summary.</li>
<li><b>Respect people</b> in sensitive questions: allow “prefer not to say,” use inclusive options for gender and names, and explain why you ask.</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · Honest data graphics', stage: 'demonstrate', html: `
<p>A chart can mislead without a single false number. Edward Tufte (<i>The Visual Display of Quantitative Information</i>, 1983) proposed the <b>lie factor</b>: the size of an effect shown in the graphic divided by the size of the effect in the data.</p>
<div data-demo="honestchart"></div>
<h3>Checklist for an honest infographic</h3>
<ul><li>Bars and areas start at zero. Scale pictograms by count, not by size.</li>
<li>Label axes and units; label data directly where you can.</li>
<li>Cite the source on the graphic (dataset, publisher, year).</li>
<li>Show the denominator: “1 in 4 households,” not just “2,000 households.”</li>
<li>Compare like with like (same time spans, adjusted for inflation if needed).</li>
<li>Don’t rely on color alone; patterns and labels help readers and photocopiers.</li>
<li>Ask what the chart leaves out (Pater, “Misinformation Graphics,” ~p. 164).</li></ul>` },

    { id: 'lec4', title: 'Lecture 4 · Accessible components', stage: 'demonstrate', html: `
<p>Interfaces are built from components (buttons, inputs, cards) reused hundreds of times, so an accessibility mistake in one component repeats everywhere, and so does a fix.</p>
<div data-demo="buttons"></div>
<h3>Component checklist</h3>
<ul><li>Each state (default, hover, focus, pressed, disabled, error) differs by more than color.</li>
<li>A visible focus indicator with at least 3:1 contrast against its surroundings.</li>
<li>Targets at least 24 × 24 px (WCAG 2.2 AA); 44 × 44 px is kinder for touch.</li>
<li>Labels that make sense out of context (“Download the flyer (PDF, 1 MB),” not “Click here”).</li>
<li>Text that can grow to 200% without breaking the layout; auto layout in Figma helps you test this.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “the form asks more than it needs,” “the error doesn’t say how to fix it,” “the axis is truncated,” “the pictogram scales by area,” “the state change is color-only,” “where is the focus?”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find one example and note one technique you could use in your own work.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Civic design · USA</p><h3>Sylvia Harris</h3><p>Citizen-centered information design, including work on forms and communication for the 2000 U.S. Census (Module 8).</p></div>
<div class="card"><p class="eyebrow">Information design · Austria</p><h3>Otto Neurath &amp; Marie Neurath (Isotype)</h3><p>Pictorial statistics that use repeated units, not scaled pictures, to show quantity honestly (Module 7).</p></div>
<div class="card"><p class="eyebrow">Data graphics · USA</p><h3>W.E.B. Du Bois and his students</h3><p>Hand-drawn data portraits of Black American life made for the 1900 Paris Exposition: bold, inventive and grounded in data.</p></div>
<div class="card"><p class="eyebrow">Government design · USA</p><h3>U.S. Web Design System</h3><p>A public, documented component library for U.S. government sites, with accessibility guidance for each component.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator & Figma laboratory', stage: 'guided', type: 'labs', html: `<p>Illustrator file <code>GD2_M11_L02_Infographic.ai</code> · Tabloid. Figma file <code>GD2 M11 Components</code> (free Figma account).</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Charts with Illustrator’s Graph tools', yt: 'column graph tool graph data', steps: [
          'Press <kbd>J</kbd> for the Column Graph tool (other graph types are in the same group). Click on the artboard and enter a size, or drag.',
          'In the Graph Data window, enter labels in the first column and values beside them. Click the check mark to apply.',
          'Object &gt; Graph &gt; Type: set the value axis to start at 0 (Value Axis → Override Calculated Values: Min 0).',
          'Graphs stay editable only while grouped. Restyle bars with the Direct Selection tool or Group Selection tool rather than ungrouping.',
          'For pictograms: draw a unit icon, Object &gt; Graph &gt; Design → New Design, then Object &gt; Graph &gt; Column and choose “Repeating” (not “Vertically Scaled”). Set units per design.',
          'Add a source line in small type directly under the chart.'] },
        { id: 'B', title: 'Lab B · Form redesign in Illustrator', yt: 'form design layout ui', steps: [
          'Place a screenshot or scan of the original form on a locked layer. Annotate problems with numbered callouts.',
          'Rewrite every question in plain language on a separate artboard before designing.',
          'Build the new form on a 4-column grid (Module 6): labels above fields, field widths matching answers, headings for groups.',
          'Design the error state for at least two fields, and an error summary.'] },
        { id: 'C', title: 'Lab C · Figma components and auto layout', app: 'Figma', yt: 'components variants auto layout beginners', steps: [
          'Draw a text layer “RSVP”. Select it and press <kbd>Shift</kbd>+<kbd>A</kbd> to wrap it in an auto layout frame. Set padding (e.g. 12 / 24) and a corner radius.',
          'Create a component: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>K</kbd>.',
          'Add variants (right panel → Add variant). Name the property “State”: Default, Hover, Focus, Pressed, Disabled.',
          'Make every state differ by more than color: underline, outline, inset shadow, icon, text.',
          'Change the label to “RSVP for the meeting” and confirm the button grows with auto layout. Set the minimum height to 44 px.',
          'Check text contrast with a contrast plugin from the Figma Community (search “contrast”).'] },
        { id: 'D', title: 'Lab D · Test the web version', app: 'WebAIM WAVE', yt: 'accessibility evaluation tool how to use', steps: [
          'If your work has a web version (Project 4’s landing page will), run the WAVE extension and the Firefox Accessibility tab (<kbd>F12</kbd> → Accessibility → Check for issues).',
          'Unplug the mouse: complete the main task with only <kbd>Tab</kbd>, <kbd>Shift</kbd>+<kbd>Tab</kbd>, <kbd>Enter</kbd> and <kbd>Space</kbd>.',
          'Zoom the browser to 200% (<kbd>Ctrl</kbd>+<kbd>+</kbd>). Does anything overlap or disappear?',
          'Log each issue, the fix and the retest result.'] }
      ] },

    { id: 'assign', title: 'Main assignment 11.2 · Form Redesign + Honest Infographic', stage: 'independent', type: 'assignment', assignment: {
      id: 'a112',
      brief: `<p>This assignment combines Week 11 core exercises 2 and 3.</p>
<p><b>Part 1 · Form redesign:</b> find a real, confusing public form (benefits, permits, library card, school enrollment). Annotate its problems, rewrite it in plain language, and redesign it (print or screen), including error states. If you can, test it with two people who would actually fill it in.</p>
<p><b>Part 2 · Honest infographic:</b> make an infographic from public data (census, city open data, a public agency report) on a topic you care about. Cite the source on the graphic. Check your lie factor for every comparison. Include a version that passes a grayscale print test.</p>`,
      checklist: ['Original form annotated with numbered problems', 'Plain-language rewrite of every question', 'Redesigned form with grouping, labels and widths', 'Error states and error summary designed', 'Infographic from cited public data', 'Source cited on the graphic', 'Bars/areas start at zero; pictograms by count', 'Grayscale-safe; no color-only meaning', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Form analysis', pts: 15 },
        { name: 'Plain language', pts: 15 },
        { name: 'Form design and error handling', pts: 20 },
        { name: 'Data accuracy and honesty', pts: 25, desc: 'Correct values, lie factor near 1, denominators shown.' },
        { name: 'Infographic clarity and craft', pts: 15 },
        { name: 'Testing / evidence', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): who did the original form make life harder for? In your infographic, what did you choose to leave out, and how might that frame the story?', min: 150, max: 250 },
      hints: `<ul><li>Download the data yourself; don’t copy numbers from a news article without checking the original.</li>
<li>For the form, read every question aloud. If you stumble, rewrite it.</li>
<li>Your infographic topic can feed directly into Project 4.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q112', questions: [
      { q: 'Why are placeholder-only labels a problem?', options: ['They are too large', 'They disappear once someone types, and light placeholder text often fails contrast', 'Screen readers read them twice', 'They print badly'], answer: 1, why: 'Use visible labels above fields.' },
      { q: 'A good error message…', options: ['Says “Error: invalid input” in red', 'Says what’s wrong and how to fix it, next to the field, not by color alone', 'Appears only after a page reload', 'Uses a sound only'], answer: 1, why: 'Specific, adjacent, and not color-only.' },
      { q: 'Tufte’s lie factor compares…', options: ['Two fonts', 'The size of an effect in the graphic with its size in the data', 'Colors to contrast ratios', 'Sources to citations'], answer: 1, why: 'Around 1 means the graphic is proportional.' },
      { q: 'If a pictogram house is drawn 20% taller and 20% wider, its area grows by about…', options: ['20%', '44%', '10%', '0%'], answer: 1, why: '1.2 × 1.2 = 1.44.' },
      { q: 'A bar chart’s value axis should usually…', options: ['Start at the lowest value', 'Start at zero', 'Have no labels', 'Use 3D'], answer: 1, why: 'Bars encode amount by length.' },
      { q: 'WCAG 2.2’s minimum target size (AA) is…', options: ['12 × 12 px', '24 × 24 px', '100 × 100 px', 'No minimum'], answer: 1, why: '24 × 24 px at AA; 44 × 44 px is a stricter guideline.' },
      { q: 'Plain-language writing tends to use…', options: ['Passive voice and long sentences', '“You” and “we,” active voice, short sentences and common words', 'Legal terms for precision', 'All caps for emphasis'], answer: 1, why: 'Readers find, understand and use it the first time.' },
      { q: 'In Figma, auto layout helps accessibility because…', options: ['It adds alt text', 'Components resize with their content, so longer labels and larger text don’t break', 'It checks contrast', 'It exports PDFs'], answer: 1, why: 'Content can grow without manual fixes.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> “Misinformation Graphics” (~p. 164), “Architecture of Choice” (~p. 170), “Form Fail” (~p. 173).</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> revisit ch. 2 with your form redesign in mind.</li>
<li><b>Further reading:</b> Edward Tufte, <i>The Visual Display of Quantitative Information</i> (1983); the GOV.UK Design System’s guidance on question pages and error messages (online, free).</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Find a chart in the news this week. Is it honest? Calculate or estimate its lie factor, and say what it leaves out.', min: 80, max: 250 } }
  ]
};
