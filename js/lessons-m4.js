/* Module 4 — Advanced & Expressive Typography: two full lessons */
'use strict';

LESSONS['4-1'] = {
  id: '4-1', module: 4, title: 'Expressive Typography: Type as Voice & Image',
  sub: 'When the form of the words becomes part of the message, and what that costs in reading',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Distinguish legibility, readability and expression, and decide which a piece needs most.</li>
<li>Use scale, weight, width, tracking, baseline, rotation, crop, overlap and repetition to express a specific emotion.</li>
<li>Place your work in a lineage: Futurism, Dada, Constructivism, postmodern typography and protest lettering.</li>
<li>Explain how expressive type borrows connotations, and when that becomes stereotype.</li>
<li>Pair an expressive headline with accessible information so the piece still works for everyone.</li></ul>
<div class="callout"><p><b>Bridge from Module 3.</b> Last week you learned to make type disappear: even color, quiet spacing, nothing to trip on. This week you break those habits on purpose. Every rule you break should be one you could have kept. See the Theory section on the <a href="#/m/4">module page</a> (Constructivism, Futurist and Dada typography, postmodern typography, semiotics).</p></div>` },

    { id: 'lec1', title: 'Lecture 1 · Legibility, readability, expression', stage: 'demonstrate', html: `
<p>Three different qualities often get confused:</p>
<div class="tablewrap"><table><tr><th>Quality</th><th>Question it answers</th><th>Mostly decided by</th></tr>
<tr><td><b>Legibility</b></td><td>Can I tell the letters apart?</td><td>The typeface: x-height, apertures, distinct forms (Module 3)</td></tr>
<tr><td><b>Readability</b></td><td>Can I read the text comfortably, for a long time?</td><td>The setting: size, leading, measure, spacing, contrast</td></tr>
<tr><td><b>Expression</b></td><td>What does the text <i>feel</i> like before I read it?</td><td>Form choices: scale, weight, rhythm, direction, distortion</td></tr></table></div>
<p>A novel needs readability and almost no expression. A one-word protest poster can trade some legibility for a lot of expression, because the viewer only has to decode one word and has time to look. Most real projects sit in between: an <b>expressive headline</b> with <b>readable information</b> underneath.</p>
<div data-demo="voice"></div>
<h3>How the demo connects to theory</h3>
<p>The presets work because of <b>connotation</b>: learned associations between forms and feelings (Barthes, in the module Theory). Heavy, tight, uneven letters read as anger because we have seen shouting rendered that way in comics, protest signs and headlines. These are tendencies inside a culture, not laws of perception. A wave baseline reads as playful to many viewers, but test it with your actual audience.</p>` },

    { id: 'lec2', title: 'Lecture 2 · A short history of loud type', stage: 'explain', html: `
<p>Expressive typography has a long history of being used to <i>do</i> something: sell, agitate, organize, provoke. A few key moments:</p>
<ul><li><b>Futurism (Italy, 1910s).</b> F. T. Marinetti’s <i>Zang Tumb Tumb</i> (1914) scattered type across the page in many sizes and faces to make the sound of battle visible. Type became noise and speed.</li>
<li><b>Dada (Zurich, Berlin, 1916–).</b> Collage, mixed fonts and nonsense used to attack the logic of the culture that produced the First World War.</li>
<li><b>Russian Constructivism (1920s).</b> Lodder describes the movement’s turn from art toward “production,” designing for a new society. Graphic work by Rodchenko, Stepanova, Klutsis and Lissitzky used diagonals, bold sans letters, heavy rules, red and black, and photomontage. Lissitzky’s design for Mayakovsky’s poetry book <i>For the Voice</i> (1923) built letters from printers’ rules and blocks, and Rodchenko’s 1924 poster for the Lengiz publishing house sent its text along strong diagonals out of a shouting mouth. Type was structure, not ornament.</li>
<li><b>Postmodern and “new wave” typography (1970s–90s).</b> Wolfgang Weingart in Basel, students at Cranbrook Academy, and <i>Emigre</i> magazine layered and fragmented type. David Carson’s <i>Ray Gun</i> pushed it further. Critics called it illegible; defenders argued that readers adapt to what they see often.</li>
<li><b>Public and protest lettering.</b> Corita Kent’s 1960s serigraphs mixed hand lettering with cropped commercial type to carry messages of peace and justice. Much of the work collected in <i>Signs of Change</i> is hand-lettered, made fast and in quantity by movements. Paula Scher’s identity for the Public Theater in New York (from 1994) drew on loud wood-type posters to make theater feel public and of the street.</li></ul>
<div class="callout"><p><b>Pattern to notice:</b> each movement used expressive type to break with something: the past, war, commercial polish, institutional authority. Ask what your expressive choice is breaking with, and for whom.</p></div>` },

    { id: 'lec3', title: 'Lecture 3 · The expressive toolkit', stage: 'demonstrate', html: `
<div class="tablewrap"><table><tr><th>Tool</th><th>What it tends to do</th><th>Watch for</th></tr>
<tr><td><b>Extreme scale contrast</b></td><td>Creates a hero word and a hierarchy instantly</td><td>Small text still needs to be readable</td></tr>
<tr><td><b>Crop</b> (letters run off the edge)</td><td>Energy, intimacy, “too big for the page”</td><td>Crop from the bottom: the word survives longer (try the demo)</td></tr>
<tr><td><b>Overlap and interlock</b></td><td>Letters become one unit, a mark</td><td>Counters fill; reading order can scramble</td></tr>
<tr><td><b>Repetition</b></td><td>Rhythm, chant, insistence, echo</td><td>Make one instance the anchor</td></tr>
<tr><td><b>Direction</b> (rotation, diagonals, vertical)</td><td>Movement, tension, instability (Module 1 directional forces)</td><td>Vertical stacked Latin letters read slowly</td></tr>
<tr><td><b>Weight and width</b></td><td>Loud/quiet, fast/slow, compressed/expansive</td><td>Variable fonts let you set these precisely</td></tr>
<tr><td><b>Spacing</b> (tight or very open)</td><td>Pressure or calm</td><td>Very tight text at small sizes collides</td></tr>
<tr><td><b>Distortion</b> (Lesson 4.2)</td><td>Bending, bulging, waving</td><td>Uneven stroke weights; cliché</td></tr></table></div>
<p>Here is the cropping principle in action. Read the phrase with part of it hidden before you reveal it:</p>
<div data-demo="cropread"></div>` },

    { id: 'lec4', title: 'Lecture 4 · Expression, access and stereotype', stage: 'critique', html: `
<h3>Access: expressive does not have to mean exclusive</h3>
<ul><li><b>Split the jobs.</b> Let one element be expressive (the headline) and keep the information (date, place, how to join) in a readable setting.</li>
<li><b>Say it twice.</b> On screen, give expressive images of text real alt text or a live-text equivalent. A poster’s key details can also appear in a caption or post.</li>
<li><b>Know who is excluded.</b> Heavy distortion is harder for people with low vision, dyslexia or a different first language. Sometimes that cost is worth it; make it a decision, not an accident.</li></ul>
<h3>Stereotype: whose voice are you borrowing?</h3>
<p>Expressive type works by borrowing connotations. Some borrowed voices belong to real communities. “Chop-suey” lettering for anything Chinese, faux-“tribal” letters, or brush scripts used as a costume for “Asian” or “African” turn cultures into decoration. Pater’s “Ethnic Typography” chapter examines how this happens; <i>Extra Bold</i>’s “Typographic Binaries” looks at gendered type stereotypes (“feminine” scripts, “masculine” slabs).</p>
<div class="callout warn"><p><b>Three questions before you use a culturally coded style:</b> (1) Is this style from a community connected to the content and audience? (2) Am I quoting it with understanding, or using it as a shortcut for “foreign”? (3) Could I work with, credit or pay someone from that tradition?</p></div>
<div class="callout"><p><b>Critique vocabulary:</b> “the expression overwhelms the information,” “borrowed connotation,” “the crop keeps the word readable,” “the distortion reads as cliché,” “typographic stereotype,” “separate the expressive and informational layers.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find one work (museum collections and design archives are good sources). Note: the emotion or message, the three type properties doing most of the work, and what convention the work is breaking.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Constructivism · USSR</p><h3>El Lissitzky &amp; Aleksandr Rodchenko</h3><p><i>For the Voice</i> (1923) and the Lengiz poster (1924): type as structure, diagonals, red and black.</p></div>
<div class="card"><p class="eyebrow">Activist art · USA</p><h3>Corita Kent</h3><p>1960s serigraphs that crop, flip and hand-letter text to carry joyful political messages.</p></div>
<div class="card"><p class="eyebrow">Identity &amp; posters · USA</p><h3>Paula Scher (Pentagram)</h3><p>The Public Theater identity and posters: wood-type energy, scale contrast and crop.</p></div>
<div class="card"><p class="eyebrow">Editorial · USA</p><h3>David Carson</h3><p><i>Ray Gun</i> (1990s): the legibility debate in practice. Decide where you stand.</p></div>
</div>
<p class="muted">Look at the actual works rather than relying on these summaries. Reproductions vary, so note your source.</p>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M04_L01_Expressive</code> · Tabloid (11 × 17 in) portrait · 6 artboards. Panels: Character (<kbd>Ctrl</kbd>+<kbd>T</kbd>) with “Show Options” on, Appearance (<kbd>Shift</kbd>+<kbd>F6</kbd>), Align (<kbd>Shift</kbd>+<kbd>F7</kbd>).</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Every expressive property in the Character panel', yt: 'character panel baseline shift horizontal scale', steps: [
          'Type one word at 200 pt. Character panel menu → Show Options to reveal all fields.',
          'Try each property alone on a copy: Horizontal Scale and Vertical Scale, Baseline Shift (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd> on selected letters), Character Rotation, Tracking (<kbd>Alt</kbd>+<kbd>→</kbd>/<kbd>←</kbd>).',
          'If you have a variable font (Adobe Fonts filter: Variable), click the variable-font icon in the Character panel and drag the Weight, Width or Slant sliders. This is cleaner than faking width with Horizontal Scale, which distorts stroke weights.',
          'Label each copy with the property and the feeling it produced. Keep these as your reference sheet.'] },
        { id: 'B', title: 'Lab B · Type on a path', yt: 'type on a path options rainbow skew', steps: [
          'Draw a curve with the Pen (<kbd>P</kbd>) or Curvature tool (<kbd>Shift</kbd>+<kbd>~</kbd>).',
          'Type on a Path tool (in the Type tool group): click the path and type.',
          'Drag the center bracket to flip the text to the other side; drag the end brackets to set start and end.',
          'Type &gt; Type on a Path &gt; Type on a Path Options: compare Rainbow, Skew, 3D Ribbon, Stair Step and Gravity. Note which keeps letters upright.',
          'Kern the gaps that open on curves (Module 3): outside curves spread letters, inside curves crowd them.'] },
        { id: 'C', title: 'Lab C · A constructed poster', yt: 'constructivist poster tutorial', steps: [
          'Set up a 12-column grid (View &gt; Rulers, guides; or Object &gt; Path &gt; Split Into Grid on a rectangle).',
          'Pick one diagonal angle (e.g. 30°) and use it for everything: select and press <kbd>R</kbd>, or Object &gt; Transform &gt; Rotate. Consistency of angle makes it look built, not random.',
          'Use heavy rules (Rectangle tool, black and one red) as structural beams that the type rests on or crosses.',
          'Use one bold sans in two or three sizes. Let the biggest word run off the edge, cropped from the bottom.',
          'Snap alignment: Smart Guides (<kbd>Ctrl</kbd>+<kbd>U</kbd>) help align rotated objects.'] },
        { id: 'D', title: 'Lab D · Live effects instead of permanent ones', yt: 'effect warp appearance panel text', steps: [
          'Select live text. Effect &gt; Warp &gt; Arc. Set a small bend (15–20%).',
          'Open the Appearance panel: the warp is listed as an effect. Click it to edit, toggle its eye to hide it, or drag it to the trash.',
          'Edit the text itself. It stays live under the effect.',
          'Effect &gt; Distort &amp; Transform &gt; Transform: set Copies to 4 with a small move and rotation to build repetition from a single word.',
          'Only when the design is final: Object &gt; Expand Appearance, on a copy. Keep the live version on a hidden layer.'] }
      ] },

    { id: 'supp', title: 'Supplementary exercises', stage: 'guided', type: 'exercises', exercises: [
      { t: 'Ten-minute sprint', d: 'Set the same word ten ways in ten minutes, one property per version. Speed stops you from overthinking.' },
      { t: 'Copy a convention, then break it', d: 'Recreate the structure of a Constructivist layout (angle, rules, type sizes) with your own content, then make one deliberate break and explain it.' },
      { t: 'Crop test', d: 'Take a headline and crop it in three ways: top, bottom, side. Show them to someone and time how long they take to read each.' }] },

    { id: 'assign', title: 'Main assignment 4.1 · One Word, Four Voices + a Constructed Poster', stage: 'independent', type: 'assignment', assignment: {
      id: 'a41',
      brief: `<p>This assignment combines Week 4 core exercises 1 and 2.</p>
<p><b>Part A: one word, four voices (4 artboards, 8 × 8 in).</b> Choose one neutral word (“NOW,” “HERE,” “OPEN”). Make it express <b>anger, joy, urgency and elegance</b> using only type properties: no images, no color, black on white. Under each, list the three properties that do the most work and the connotation each borrows.</p>
<p><b>Part B: a constructed poster (11 × 17 in).</b> For a fictional community event of your choice (a tenants’ meeting, a mutual-aid fair, a teach-in), design a type-only poster in the spirit of Constructivism: one diagonal angle, structural rules, at most two colors. Split the jobs: an expressive headline, and readable information (what, when, where, how to join) that passes a squint test and stays legible at arm’s length.</p>`,
      checklist: ['Part A: four voices, black and white, type only', 'Property and connotation notes for each voice', 'Part B: one consistent diagonal angle', 'Expressive headline + readable information layer', 'Information legible at arm’s length (printed test)', 'Stereotype questions answered in a short note', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Expressive clarity', pts: 25, desc: 'Each voice is distinct and recognizable without labels.' },
        { name: 'Control of type properties', pts: 20, desc: 'Deliberate choices; one property at a time; spacing still considered.' },
        { name: 'Composition & structure', pts: 20, desc: 'Poster uses angle, rules and grid as structure.' },
        { name: 'Access & information layer', pts: 15, desc: 'Key information readable; expression doesn’t block it.' },
        { name: 'Reasoning & reflection', pts: 10, desc: 'Notes connect choices to connotation and history.' },
        { name: 'Technical execution', pts: 10, desc: 'Live type kept; clean files; organized layers.' }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which emotion was hardest to express with type alone, and why? What convention did your poster break?', min: 150, max: 250 },
      hints: `<ul><li>Test each voice on someone without telling them the four emotions. If they can sort them, you succeeded.</li>
<li>Elegance usually comes from <i>removing</i> things: light weight, open tracking, generous space.</li>
<li>Urgency often comes from condensed, heavy type and a forward lean, not from size alone.</li>
<li>For Part B, design the information layer first, then make the headline as loud as the poster can hold.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q41', questions: [
      { q: 'Legibility is mainly about…', options: ['How the text feels', 'Whether individual letters can be told apart', 'How long someone can comfortably read', 'Color'], answer: 1, why: 'Legibility is the letters; readability is the setting; expression is the feeling.' },
      { q: 'A one-word protest poster can usually accept lower legibility than a lease agreement because…', options: ['Protest posters are not important', 'The viewer decodes one word and has time to look, while the lease must be read in full', 'Leases use serif type', 'Posters are larger'], answer: 1, why: 'The reading task decides how much legibility can be traded for expression.' },
      { q: 'When you crop a lowercase word, it usually stays readable longer if you remove…', options: ['The top part', 'The bottom part', 'The middle', 'It makes no difference'], answer: 1, why: 'The tops of lowercase letters carry more distinguishing features. A tendency, varying by typeface.' },
      { q: 'Constructivist typography is characterized by…', options: ['Ornamental scripts and soft pastels', 'Diagonals, bold sans, structural rules, red and black, photomontage', 'Centered serif text only', 'Hand-drawn botanical borders'], answer: 1, why: 'Type as structure for a new society (Lodder; Lissitzky, Rodchenko, Klutsis).' },
      { q: 'Faking a condensed font with Horizontal Scale at 70% tends to…', options: ['Look identical to a real condensed font', 'Thin vertical strokes while horizontals stay thick, distorting the design', 'Improve kerning', 'Convert to outlines'], answer: 1, why: 'A real condensed or variable-width font is drawn to keep stroke weights balanced.' },
      { q: 'Why might a heavily expressive headline still be acceptable for access?', options: ['Access doesn’t matter for posters', 'The essential information is repeated in a readable setting (and as live text or alt text on screen)', 'It uses black ink', 'It is centered'], answer: 1, why: 'Split the jobs: expressive layer plus readable information layer.' },
      { q: 'Using “chop-suey” lettering for a Chinese restaurant menu is an example of…', options: ['Constructivism', 'Typographic stereotype: a culture used as costume', 'Legibility improvement', 'Kerning'], answer: 1, why: 'See Pater, “Ethnic Typography.” Ask whose voice the type is imitating.' },
      { q: 'Which Illustrator approach keeps a distortion editable later?', options: ['Object > Expand right away', 'Effect > Warp, edited in the Appearance panel', 'Create Outlines first', 'Rasterize'], answer: 1, why: 'Effects are live; expand only a final copy.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Lodder, <i>Russian Constructivism</i>:</b> the chapters on the move from laboratory work to “production” and on graphic and agitational design. Look for the concepts of <i>tektonika</i>, <i>faktura</i> and construction (see the module Theory).</li>
<li><b>Pater, <i>The Politics of Design</i>:</b> “Ethnic Typography” (~p. 42); “Please Don’t Read Me” (~p. 56).</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “Typographic Binaries” (p. 64).</li>
<li><b><i>Signs of Change</i>:</b> browse the posters and note which are hand-lettered, and why speed and collective production might favor lettering over typesetting.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Where do you stand in the legibility debate? Describe one piece of expressive typography you love and one you think fails its audience.', min: 80, max: 250 } }
  ]
};

LESSONS['4-2'] = {
  id: '4-2', module: 4, title: 'Distortion, Custom Lettering & the Wordmark',
  sub: 'Bending type deliberately, moving letters one at a time, and drawing letters of your own',
  time: 'about 7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Use Envelope Distort (Warp, Mesh, Top Object) and live Warp effects, and judge when distortion helps or harms.</li>
<li>Transform individual characters with Touch Type while keeping text live.</li>
<li>Explain the difference between lettering, type and calligraphy.</li>
<li>Take hand lettering from sketch to clean vector with sound Bézier technique.</li>
<li>Modify an existing font into a wordmark, legally and with optical corrections.</li>
<li>Work with lettering traditions respectfully: credit, collaboration and consent.</li></ul>
<div class="callout"><p><b>Bridge to Module 8 (Logo &amp; Identity).</b> Wordmarks are the most common logo type. Here you learn to make the letters themselves distinctive instead of only choosing a font.</p></div>` },

    { id: 'lec1', title: 'Lecture 1 · Distortion as a decision', stage: 'demonstrate', html: `
<p>Illustrator offers three envelope methods (Object &gt; Envelope Distort):</p>
<ul><li><b>Make with Warp</b> (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>W</kbd>): 15 preset shapes (Arc, Arc Lower, Arc Upper, Arch, Bulge, Shell, Flag, Wave, Fish, Rise, Fisheye, Inflate, Squeeze, Twist), each with Bend and Horizontal/Vertical Distortion.</li>
<li><b>Make with Mesh</b> (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>M</kbd>): a grid you push and pull point by point.</li>
<li><b>Make with Top Object</b> (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>C</kbd>): your own shape becomes the envelope.</li></ul>
<div data-demo="warp"></div>
<h3>When distortion helps</h3>
<ul><li>The shape <i>means</i> something: a word rising for growth, arching like a doorway, waving like a flag at a march.</li>
<li>The word must fit a specific container: a badge, a banner, a curved storefront.</li>
<li>The distortion is <b>small and consistent</b> with the rest of the system.</li></ul>
<h3>When it harms</h3>
<ul><li><b>Uneven strokes.</b> Warps stretch outlines, so some strokes become fat and others thin. Professionals often use a warp as a guide and then redraw or correct the letters.</li>
<li><b>Cliché.</b> Default Arc and Flag are instantly recognizable as default effects. If a viewer can name the preset, it is decoration, not design.</li>
<li><b>Legibility at size.</b> Test at the final size: distorted counters close up quickly when small.</li></ul>` },

    { id: 'lec2', title: 'Lecture 2 · One letter at a time', stage: 'demonstrate', html: `
<p>The <b>Touch Type tool</b> (<kbd>Shift</kbd>+<kbd>T</kbd>, or the Touch Type button in the Character panel) lets you select a single character and move, scale or rotate it with handles. The text stays live: you can still edit the words, change the font or check spelling. This is the cleanest way to explore playful or interlocking arrangements before committing to outlines.</p>
<div data-demo="touchtype"></div>
<h3>Guidelines for letter-by-letter work</h3>
<ul><li><b>Change few letters, strongly,</b> rather than every letter a little. One oversized O says more than eight slightly varied letters.</li>
<li><b>Keep a structure.</b> Align moved letters to a shared baseline, cap line or angle, so the result looks intended.</li>
<li><b>Re-kern after moving.</b> Changing size and position changes the spaces around a letter (Module 3).</li>
<li><b>Mind reading order.</b> Overlapping and stacking can make people read letters in the wrong order.</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · Lettering, type and calligraphy', stage: 'explain', html: `
<div class="tablewrap"><table><tr><th></th><th>What it is</th><th>Made for</th></tr>
<tr><td><b>Type</b></td><td>A system of reusable glyphs that can set any text</td><td>Repeated use, any words</td></tr>
<tr><td><b>Lettering</b></td><td>Letters drawn for one specific word or phrase in one specific place</td><td>Logos, signs, banners, book covers</td></tr>
<tr><td><b>Calligraphy</b></td><td>Letters written directly with a tool, stroke by stroke</td><td>The trace of the hand is the point</td></tr></table></div>
<p>Because lettering is drawn for <i>these</i> letters only, every pair can interlock, every letter can respond to its neighbor, and the whole word can fill a shape. That is why wordmarks and signs are so often lettered.</p>
<h3>From sketch to vector</h3>
<ol><li><b>Sketch small and fast</b> (thumbnails), then large and careful on tracing paper. Draw the skeleton first, then add weight.</li>
<li><b>Decide the logic:</b> where is the stress (Module 3)? What is the contrast? Are terminals round or cut? Write it down and keep it consistent.</li>
<li><b>Scan or photograph</b> flat and square-on. Place it in Illustrator on a template layer.</li>
<li><b>Draw with the Pen,</b> not Image Trace, for final work. Put anchor points on <b>extremes</b> (top, bottom, left, right of curves) and keep handles horizontal or vertical. Fewer points make smoother curves.</li>
<li><b>Correct optically:</b> round letters overshoot, horizontal strokes are slightly thinner than vertical ones, and joins are thinned so they don’t look blobby.</li></ol>
<p>Image Trace is useful for capturing the texture of brush lettering or for a quick reference, but it produces many uneven points. For a logo that must scale cleanly, redraw.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Wordmarks, licenses and lettering ethics', stage: 'critique', html: `
<h3>Modifying a font into a wordmark</h3>
<ul><li><b>Start with structure.</b> Choose a typeface whose skeleton fits the voice, then customize: join two letters into a ligature, cut a counter, extend a stroke, swap a terminal.</li>
<li><b>One or two distinctive moves</b> are usually enough. The rest of the letters should be refined (kerned, weight-balanced) but not decorated.</li>
<li><b>Licensing.</b> A font license governs what you can do with the font software. Using outlined letters in a logo is allowed by many licenses, but not all, and some restrict modifications or require a separate logo license. Check the specific license (including Adobe Fonts terms) and note it in your project file. Open-licensed fonts (SIL Open Font License) allow modification under their terms.</li></ul>
<h3>Lettering as community history</h3>
<p>Many lettering traditions belong to communities: sign painters’ alphabets, protest placards, neighborhood murals, vernacular shop signs. Type designers such as Tré Seals (Vocal Type; <i>Extra Bold</i>, p. 76) have built typefaces from the lettering of civil rights and protest movements, telling the history behind each one. This can honor a history or flatten it, depending on how it is done.</p>
<div class="callout warn"><p><b>Before you build on someone else’s lettering:</b> research where it comes from; credit it; where the tradition is living, talk to the people who practice it and, if the work is commercial, consider commissioning them. Design justice principles ask designers to center the people most affected by a design and to share credit and benefit with the communities whose knowledge they draw on (see Costanza-Chock, <i>Design Justice</i>).</p></div>
<div class="callout"><p><b>Critique vocabulary:</b> “the warp distorts stroke weight,” “the preset is recognizable,” “one distinctive move,” “the ligature locks the word,” “optically corrected,” “the anchor points are off the extremes,” “credited source.”</p></div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M04_L02_Lettering</code> · Letter landscape · 8 artboards. Layers: <code>sketch</code> (template), <code>guides</code>, <code>live type</code>, <code>outlines</code>. Keep the live type layer hidden but never delete it.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Three envelopes, compared', yt: 'envelope distort make with warp mesh top object', steps: [
          'Type a short word in a bold sans at 120 pt. Make three copies.',
          'Copy 1: Object &gt; Envelope Distort &gt; Make with Warp (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>W</kbd>). Try Arc at 20%, then Rise and Flag. Turn on Preview.',
          'Copy 2: Make with Mesh (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>M</kbd>), 2 rows × 4 columns. Drag mesh points with Direct Selection (<kbd>A</kbd>) to make the middle swell.',
          'Copy 3: draw a shape (e.g. a rounded banner) on top, select both, Make with Top Object (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>C</kbd>).',
          'On each: Object &gt; Envelope Distort &gt; Edit Contents to change the word. Then Edit Envelope to return. Note which kept stroke weights most even.',
          'Envelope Options: raise Fidelity for smoother curves.'] },
        { id: 'B', title: 'Lab B · Touch Type composition', yt: 'touch type tool illustrator', steps: [
          'Type a two-word phrase at 150 pt.',
          'Touch Type tool (<kbd>Shift</kbd>+<kbd>T</kbd>): click one letter. Drag the corner dot to scale, the top dot to rotate, the center to move.',
          'Make three versions: (1) one letter dramatically larger; (2) letters stepping up a baseline staircase; (3) two letters overlapping into one unit.',
          'Re-kern each version (<kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> with the cursor between letters).',
          'Check that the text is still editable: change one word with the Type tool.'] },
        { id: 'C', title: 'Lab C · Hand lettering to vector', yt: 'hand lettering to vector pen tool', steps: [
          'Sketch your word on paper, large. Photograph it flat.',
          'File &gt; Place (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>P</kbd>) on the <code>sketch</code> layer. Double-click the layer → Template (dims and locks it).',
          'Pen tool (<kbd>P</kbd>): trace each letter, placing anchors at the extremes of curves. Hold <kbd>Shift</kbd> while dragging handles to keep them horizontal or vertical.',
          'View in Outline mode (<kbd>Ctrl</kbd>+<kbd>Y</kbd>) and remove extra points (Delete Anchor Point tool <kbd>-</kbd>).',
          'Unite overlapping shapes with Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>) or Pathfinder Unite.',
          'Compare with a copy made by Image Trace (Window &gt; Image Trace). Select each with Direct Selection (<kbd>A</kbd>) in Outline mode and compare how many anchor points you see. Which would you hand a client?'] },
        { id: 'D', title: 'Lab D · Font to wordmark', yt: 'custom wordmark logo from font', steps: [
          'Set the name in a chosen font. Kern it carefully first (Module 3).',
          'Duplicate the artboard. On the copy, Create Outlines (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>O</kbd>) and ungroup (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>G</kbd>).',
          'Make one distinctive move: join two letters (Shape Builder), cut a notch (Minus Front), extend a stroke (Direct Selection), or adjust a terminal.',
          'Use the Width tool (<kbd>Shift</kbd>+<kbd>W</kbd>) only on stroked paths; on outlines, adjust anchor points directly.',
          'Test at 16 px and at 3 inches wide. Test in one color, reversed (white on black) and upside down.',
          'Record the font name and license in a text box off the artboard.'] }
      ] },

    { id: 'assign', title: 'Main assignment 4.2 · Rally Banner Lettering + Wordmark', stage: 'independent', type: 'assignment', assignment: {
      id: 'a42',
      brief: `<p>This assignment builds on Lesson 4.1. Week 4 core exercise 3 (word into object) is optional extra practice on the module page.</p>
<p>Client (fictional): <b>Maple Street Tenants Association</b>, a volunteer group in a mid-size city organizing for repairs and fair rent. They have a march in six weeks.</p>
<p><b>Part A: banner lettering (artboard 36 × 12 in, scaled).</b> Hand-letter the phrase <b>HOME IS HERE</b> (or a short phrase of your own with the same spirit) for a cloth banner carried by several people. It must be readable from across a street. Show sketches, the vector version, and a mockup at scale next to a human figure for size.</p>
<p><b>Part B: wordmark.</b> Create a wordmark for the association, starting from a font or from your own lettering. Make one or two distinctive moves. Deliver it in black, reversed, and one color, and at 16 px and 3 in.</p>
<p><b>Part C: one-page rationale.</b> The voice you aimed for and why; how distortion or Touch Type was used (or rejected); the font license; and the source of any lettering tradition you referenced, with credit.</p>`,
      checklist: ['Sketches shown (at least 12 thumbnails)', 'Banner lettering redrawn with the Pen (not only Image Trace)', 'Banner mockup at human scale', 'Wordmark: black, reversed, one color; 16 px and 3 in', 'One or two distinctive moves, not more', 'Font license noted; lettering sources credited', 'Live type layer kept in the file', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Concept & voice', pts: 20, desc: 'The lettering suits a tenants’ group: confident, collective, not corporate.' },
        { name: 'Letterform quality', pts: 25, desc: 'Consistent stress, contrast and weight; optical corrections; clean curves.' },
        { name: 'Legibility at distance and size', pts: 15 },
        { name: 'Wordmark distinctiveness & restraint', pts: 15 },
        { name: 'Process & sketches', pts: 10 },
        { name: 'Ethics, credit & licensing', pts: 10 },
        { name: 'Technical execution', pts: 5, desc: 'Anchor points on extremes; organized layers.' }
      ],
      reflect: { prompt: 'Reflection (150–250 words): how is designing for a volunteer organizing group different from designing for a business? What did you change because of that?', min: 150, max: 250 },
      hints: `<ul><li>A banner is read in motion, at a distance, often at an angle. Heavy, simple letters with open counters survive.</li>
<li>Look at real march banners in <i>Signs of Change</i>: notice letter heights, spacing and how many words fit.</li>
<li>If you start from a font, kern it before changing anything.</li>
<li>Ask: could a volunteer repaint this banner by hand next year? That is a good test of simplicity.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q42', questions: [
      { q: 'Which envelope method uses your own drawn shape as the container?', options: ['Make with Warp', 'Make with Mesh', 'Make with Top Object', 'Effect > Warp'], answer: 2, why: 'Make with Top Object (Alt+Ctrl+C) uses the topmost shape as the envelope.' },
      { q: 'A main technical problem with heavy warps on text is…', options: ['They change the font name', 'They stretch outlines so stroke weights become uneven', 'They delete kerning', 'They only work on serif fonts'], answer: 1, why: 'Professionals often correct or redraw warped letters.' },
      { q: 'What is the main advantage of the Touch Type tool?', options: ['It converts text to outlines', 'It transforms individual characters while the text stays live and editable', 'It applies a warp', 'It adds kerning automatically'], answer: 1, why: 'You keep spelling, font changes and editing.' },
      { q: 'Lettering differs from type because lettering is…', options: ['Always handwritten with a pen', 'Drawn for a specific word in a specific place, not a reusable set of glyphs', 'Always script', 'Illegal to use in logos'], answer: 1, why: 'Type is a reusable system; lettering is one-off; calligraphy is written stroke by stroke.' },
      { q: 'Where should anchor points go when drawing letter curves with the Pen?', options: ['As many as possible', 'At the extremes of curves, with horizontal or vertical handles', 'Only at corners', 'Randomly'], answer: 1, why: 'Fewer, well-placed points give smoother, more controllable curves.' },
      { q: 'Before outlining a font for a client logo you should…', options: ['Nothing; outlined letters are not fonts', 'Check the license, including any restrictions on modification or logo use', 'Rename the font', 'Use Image Trace on it'], answer: 1, why: 'License terms still apply to logos made from fonts.' },
      { q: 'A respectful way to build on a living lettering tradition is to…', options: ['Copy it closely and say nothing', 'Research its source, credit it and, where possible, collaborate with or commission its practitioners', 'Distort it so no one recognizes it', 'Avoid all historical references'], answer: 1, why: 'Credit, collaboration and shared benefit (design justice).' },
      { q: 'Why test a wordmark upside down?', options: ['To check printing', 'To see shapes and spacing without reading the word', 'It is required by Illustrator', 'To find the baseline'], answer: 1, why: 'Upside down, you stop reading and see the letterforms and gaps (as in Module 3’s kerning bench).' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Lupton et al., <i>Extra Bold</i>:</b> Tré Seals (p. 76); “Typographic Binaries” (p. 64).</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> the introduction and the Design Justice Network principles, on who benefits and who gets credit in design.</li>
<li><b><i>Signs of Change</i>:</b> banners and placards; note scale, weight and how lettering is adapted to fabric and movement.</li>
<li><b>Pater, <i>The Politics of Design</i>:</b> “Cultural Thievery” (~p. 126).</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Did you use distortion this week, or reject it? Describe one moment where you chose restraint, and what it made possible.', min: 80, max: 250 } }
  ]
};
