/* Module 8 — Logo & Identity: two full lessons */
'use strict';

LESSONS['8-1'] = {
  id: '8-1', module: 8, title: 'Research, Positioning & Concepts',
  sub: 'From a client conversation to a position worth designing for, and three genuinely different ideas',
  time: 'about 6–7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Distinguish brand, identity and logo, and explain what each is responsible for.</li>
<li>Run the design process: define, collect, brainstorm, develop, feedback, improve.</li>
<li>Interview a client and audit competitors to find a meaningful position.</li>
<li>Write a specific positioning statement and use it to judge design decisions.</li>
<li>Name the main logo types and choose one for reasons.</li>
<li>Generate 60 thumbnails across three distinct concepts.</li>
<li>Discuss branding critically: what identities do economically and socially.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Brand, identity, logo and process', stage: 'explain', html: `
<div class="tablewrap"><table><tr><th>Term</th><th>What it is</th><th>Who controls it</th></tr>
<tr><td><b>Brand</b></td><td>What people think and feel about an organization</td><td>The audience, shaped by every experience</td></tr>
<tr><td><b>Identity</b></td><td>The designed system: logo, type, color, imagery, voice, rules</td><td>The organization and its designers</td></tr>
<tr><td><b>Logo</b></td><td>The identifier: the mark that signs everything</td><td>Part of the identity</td></tr></table></div>
<p>A logo can’t fix a bad experience; it can only identify it. That’s why identity work starts with research, not drawing.</p>
<h3>The process</h3>
<ol><li><b>Define</b> the problem: what the organization needs the identity to do.</li>
<li><b>Collect</b>: interviews, audit, audience research, history, constraints.</li>
<li><b>Brainstorm</b>: words, mind maps, many thumbnails.</li>
<li><b>Develop</b> three distinct directions.</li>
<li><b>Feedback</b> from the client and, ideally, real audience members.</li>
<li><b>Improve</b>, then build the system.</li></ol>
<h3>Client interview questions that work</h3>
<ul><li>What do you do, for whom, and why did you start?</li>
<li>What do customers say about you when you’re not in the room?</li>
<li>Who do you compete with, and how are you different, honestly?</li>
<li>Where will the logo appear most often? (Sign, cup, app icon, van, invoice…)</li>
<li>What must not change? What would you like people to stop assuming about you?</li></ul>
<p class="muted">A good rule: don’t ask clients their favorite color. Ask about their audience and their goals; color follows from that.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Audit and position', stage: 'demonstrate', html: `
<p>A <b>competitive audit</b> collects 6–8 competitors’ identities side by side: logos, colors, type, imagery, tone, price, claims. Patterns jump out: if every bakery in town uses brown script on cream, that is a convention you can follow (to signal the category) or break (to stand out), on purpose.</p>
<div data-demo="posmap"></div>
<h3>The positioning statement</h3>
<p>A positioning statement says, in one sentence, what makes the organization different in a way its audience cares about. It is a decision tool for you and the client, not a tagline. The “onliness” format (popularized by Marty Neumeier in <i>Zag</i>) forces specificity:</p>
<div data-demo="statement"></div>
<p>Once agreed, use it as a test: does this sketch express <i>local grain and neighbors learning to bake</i>, or just “bakery”?</p>` },

    { id: 'lec3', title: 'Lecture 3 · Logo types and concepts', stage: 'explain', html: `
<div class="tablewrap"><table><tr><th>Type</th><th>Description</th><th>Good when</th><th>Watch for</th></tr>
<tr><td><b>Wordmark</b></td><td>The name in distinctive lettering</td><td>The name is short, distinctive, and recognition is the goal</td><td>Long names; generic fonts</td></tr>
<tr><td><b>Lettermark / monogram</b></td><td>Initials</td><td>Long names commonly shortened</td><td>Initials mean nothing until learned</td></tr>
<tr><td><b>Pictorial mark</b></td><td>A recognizable image</td><td>An image clearly linked to the offer or story</td><td>Clichés; limiting if the business changes</td></tr>
<tr><td><b>Abstract mark</b></td><td>Non-representational form</td><td>Large organizations with many offers</td><td>Needs repetition and money to become meaningful</td></tr>
<tr><td><b>Emblem / badge</b></td><td>Name inside a shape</td><td>Heritage, institutions, merchandise</td><td>Poor at small sizes</td></tr>
<tr><td><b>Combination</b></td><td>Mark + wordmark, usable together or apart</td><td>Most small organizations</td><td>Both parts must work alone</td></tr>
<tr><td><b>Dynamic / generative</b></td><td>A system that changes within rules</td><td>Cultural institutions, digital-first brands</td><td>Needs strong rules to stay recognizable</td></tr></table></div>
<h3>Three distinct concepts</h3>
<p>“Three concepts” means three <b>ideas</b>, not three drawings of one idea. For Ember &amp; Oat: (1) <i>sunrise over the field</i> (early baking, local grain), (2) <i>the shared table</i> (neighbors, teaching), (3) <i>the maker’s hand</i> (craft, lettering from the baker’s own handwriting). Each produces 20 thumbnails before any computer work. Use the Module 7 ideation strategies.</p>
<div class="callout warn"><p><b>Avoid:</b> stock icons, trendy effects that will date fast, marks that only work in color, and borrowing another culture’s symbols as decoration (Module 4).</p></div>` },

    { id: 'lec4', title: 'Lecture 4 · What branding does', stage: 'critique', html: `
<p>Identity design is a craft and an economic practice. Seeing both makes you a better designer.</p>
<ul><li><b>Commodification.</b> Mosco (<i>The Political Economy of Communication</i>, ch. 1) describes how communication industries turn content, audiences and labor into commodities. Branding helps convert attention and loyalty into value.</li>
<li><b>The designer as brander.</b> Pater’s <i>CAPS LOCK</i> (“The Designer as Brander,” from p. 131) follows marks and corporate identity, “contrabranding” (brands that present themselves as anti-brand or rebellious), and city branding, which sells places to investors and tourists, sometimes at the expense of residents.</li>
<li><b>No Logo.</b> Naomi Klein (1999) documented brands shifting from products to lifestyles, and the labor and public-space costs.</li></ul>
<h3>Identity for organizations that aren’t companies</h3>
<p>Co-ops, tenants’ unions, mutual-aid groups and clinics also need identities, but their goals differ: recognition among members, trust, easy reproduction by volunteers, openness to many voices. A good community identity might be simpler to reproduce, cheaper to print, bilingual, and designed with members rather than for them (<i>Design Justice</i>).</p>
<div class="callout"><p><b>Critique vocabulary:</b> “the position isn’t specific,” “this follows the category convention,” “this concept and that one are the same idea,” “the mark depends on color,” “the identity serves the owner but not the audience.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find the identity and one application. Note the logo type, the concept, and how the system extends beyond the logo.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Corporate identity · USA</p><h3>Paul Rand</h3><p>IBM (including the 1972 striped version), ABC, UPS. Also known for presenting a single concept in a booklet explaining his reasoning.</p></div>
<div class="card"><p class="eyebrow">Identity · USA</p><h3>Chermayeff &amp; Geismar</h3><p>Chase Manhattan Bank’s abstract octagon (1960), Mobil, the NBC peacock and PBS: abstract and pictorial marks built to last decades.</p></div>
<div class="card"><p class="eyebrow">Identity &amp; wayfinding · USA/Mexico</p><h3>Lance Wyman</h3><p>The Mexico 68 Olympics identity and the Mexico City Metro station icons, designed so riders could navigate by image, not only by reading.</p></div>
<div class="card"><p class="eyebrow">Civic design · USA</p><h3>Sylvia Harris</h3><p>Citizen-centered design for public institutions, including communication and form design work for the 2000 U.S. Census.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M08_L01_Concepts</code> · Tabloid · 4 artboards: <code>audit</code>, <code>moodboard</code>, <code>thumbnails</code>, <code>roughs</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Audit board', yt: 'brand audit board layout', steps: [
          'Collect 6–8 competitor logos and applications (screenshots for study only; don’t reuse them).',
          'Place them on the <code>audit</code> artboard in a grid (Module 6). Put each at the same height so you compare fairly.',
          'Under each, note: logo type, colors (eyedropper them into a swatch row with <kbd>I</kbd>), type style, tone in three words.',
          'Draw a positioning map with two axes from your research and place each competitor.'] },
        { id: 'B', title: 'Lab B · Mood board with Libraries', yt: 'mood board creative cloud libraries', steps: [
          'Create a Creative Cloud Library (Window &gt; Libraries) named for the client.',
          'Add your own photos, texture scans, type samples and color swatches. Credit any images you didn’t make, and keep them as reference only.',
          'Arrange the mood board on its artboard: one board per concept direction, labeled with the concept’s one-line idea.'] },
        { id: 'C', title: 'Lab C · Thumbnails to roughs', yt: 'logo sketch to vector process', steps: [
          'Scan or photograph your 60 thumbnails (20 per concept) and place them on the <code>thumbnails</code> artboard as a template layer.',
          'Circle the strongest three per concept. Write one sentence for each explaining how it expresses the position.',
          'Rough the best one per concept in black only, at about 2 in, with basic shapes and Pathfinder (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>F9</kbd>). No color, no effects.',
          'Print the three roughs at 1 in and 0.25 in. Discard any that don’t read small.'] },
        { id: 'D', title: 'Lab D · Concept presentation', yt: 'logo presentation board', steps: [
          'One artboard per concept: the idea in one line, 3 supporting thumbnails, the rough at large and small size, one quick application sketch (sign or bag).',
          'Add the positioning statement at the top of every board so feedback is judged against it.',
          'Export as a PDF (File &gt; Save a Copy &gt; Adobe PDF, all artboards) for feedback.'] }
      ] },

    { id: 'assign', title: 'Main assignment 8.1 · Research to Three Concepts', stage: 'independent', type: 'assignment', assignment: {
      id: 'a81',
      brief: `<p>This assignment combines Week 8 core exercises 1 and 2, and is the research phase for Project 3.</p>
<p><b>Client:</b> choose one. <b>(A)</b> Ember &amp; Oat Bakery (fictional): a neighborhood bakery using regional grain and running baking classes. <b>(B)</b> A fictional business of your own. <b>(C)</b> An evolution of a logo you designed earlier, treated as a redesign: decide whether it should be evolutionary or revolutionary, and why.</p>
<p><b>Deliver:</b> a short client brief (from a real or role-played interview); a competitive audit of 6–8 competitors; a positioning map and a positioning statement; three mood boards; 60 thumbnails (20 per concept); three black-only roughs; and three concept presentation boards.</p>`,
      checklist: ['Client brief (goals, audience, constraints, where the logo appears)', 'Audit of 6–8 competitors with notes', 'Positioning map with research-based axes', 'Specific positioning statement (no vague words)', 'Three mood boards, one per concept', '60 thumbnails, best 3 per concept circled', 'Three black-only roughs, tested at 0.25 in', 'Concept boards with one-line ideas', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Research depth', pts: 20 },
        { name: 'Positioning clarity', pts: 20, desc: 'Specific, credible, useful as a design test.' },
        { name: 'Concept distinctness', pts: 20, desc: 'Three different ideas, not three drawings of one.' },
        { name: 'Thumbnail breadth', pts: 15 },
        { name: 'Rough quality', pts: 10, desc: 'Reads in black at small size.' },
        { name: 'Presentation', pts: 15 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): what did the audit reveal that changed your idea of the client? If you chose option C, what did you learn about your earlier work?', min: 150, max: 250 },
      hints: `<ul><li>Write the positioning statement before the thumbnails; revise it after the audit if needed.</li>
<li>If two concepts could share a mood board, they are the same concept.</li>
<li>Feedback works best when people respond to the statement (“does this feel like local grain and neighbors?”) rather than to taste.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q81', questions: [
      { q: 'In the brand / identity / logo framing, the logo is…', options: ['The brand', 'The identifier within the identity system', 'The audience’s perception', 'The style guide'], answer: 1, why: 'Brand = perception, identity = system, logo = identifier.' },
      { q: 'Which positioning statement is strongest?', options: ['Our bakery offers quality and passion', 'Our bakery is the only one in the Eastside that bakes with grain from farms within 100 miles and teaches neighbors to bake', 'We are the best bakery', 'Innovative baking solutions'], answer: 1, why: 'Specific, checkable, and relevant to an audience.' },
      { q: 'A competitive audit helps you…', options: ['Copy competitors', 'See category conventions so you can follow or break them on purpose', 'Pick a favorite color', 'Avoid research'], answer: 1, why: 'Conventions signal the category; difference creates recognition.' },
      { q: 'An abstract mark usually needs…', options: ['No explanation', 'Time, repetition and investment to gain meaning', 'Gradient effects', 'Three colors'], answer: 1, why: 'Non-representational marks become meaningful through use.' },
      { q: '“Three concepts” means…', options: ['Three colorways of one logo', 'Three different underlying ideas', 'Three fonts', 'Three sizes'], answer: 1, why: 'Concepts differ in idea, not finish.' },
      { q: 'Why rough concepts in black only?', options: ['Color is expensive', 'A mark must work without color; color can hide weak form', 'Clients prefer black', 'Illustrator requires it'], answer: 1, why: 'Form first, color later.' },
      { q: 'Pater’s “contrabranding” refers to…', options: ['Illegal logos', 'Brands presenting themselves as anti-brand or rebellious', 'Logos without color', 'City maps'], answer: 1, why: 'Rebellion itself can be branded (CAPS LOCK, “The Designer as Brander”).' },
      { q: 'An identity for a volunteer tenants’ group should especially consider…', options: ['Expensive printing', 'Easy reproduction by volunteers, members’ input and multiple languages', 'Abstract marks only', 'Trend effects'], answer: 1, why: 'Goals and resources differ from a company’s.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>CAPS LOCK</i>:</b> “The Designer as Brander” (from p. 131): “Making Marks / Corporate Identity,” “Contrabrand / Stealth Branding,” “Selling the City.”</li>
<li><b>Mosco, <i>The Political Economy of Communication</i>:</b> ch. 1, on commodifying content, audiences and labor.</li>
<li><b>Further reading:</b> Marty Neumeier, <i>Zag</i>; Wally Olins, <i>Corporate Identity</i>; Naomi Klein, <i>No Logo</i>.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Pick a brand you feel loyal to. What exactly is it selling you: a product, an identity, belonging? How did its design help?', min: 80, max: 250 } }
  ]
};

LESSONS['8-2'] = {
  id: '8-2', module: 8, title: 'Refining the Mark & Building the System',
  sub: 'Optical correction, versions and lockups, and the rules that let an identity live without you',
  time: 'about 7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Refine a mark with optical corrections and clean vector construction.</li>
<li>Use construction grids as tools, without mythologizing them.</li>
<li>Build a mark system: primary, secondary, mark-only, one-color and reversed versions.</li>
<li>Define clear space, minimum sizes and responsive (simplified) versions.</li>
<li>Extend the identity into type, color, imagery and voice.</li>
<li>Write a concise guidelines document with do’s and don’ts.</li></ul>` },

    { id: 'lec1', title: 'Lecture 1 · Optical refinement', stage: 'demonstrate', html: `
<p>Most of the difference between an amateur and a professional mark is in refinement: dozens of small corrections the viewer never notices consciously.</p>
<div data-demo="sizematch"></div>
<ul><li><b>Overshoot</b> round and pointed forms past flat ones so they look equal.</li>
<li><b>Thin horizontals</b> slightly compared with verticals; horizontal strokes look heavier at the same weight.</li>
<li><b>Thin joins</b> where strokes meet so they don’t form dark blobs (ink traps are the extreme version).</li>
<li><b>Center optically</b> (Module 1): a mark in a circle often sits slightly above center.</li>
<li><b>Consistent geometry:</b> repeat the same radius, angle and stroke throughout. Inconsistency reads as amateur even when viewers can’t say why.</li>
<li><b>Clean construction:</b> few anchor points, on extremes; no overlapping or stray points; closed, united shapes.</li></ul>
<h3>Construction grids: tool or myth?</h3>
<p>Circles and grids help you build consistent curves. But many “golden ratio” overlays shared online were drawn on famous logos <i>after</i> the fact, and fit only loosely. Use geometry to make decisions consistent, not to claim a mark is correct because it matches a ratio. Your eye is the final judge.</p>` },

    { id: 'lec2', title: 'Lecture 2 · The mark system', stage: 'demonstrate', html: `
<p>A logo must work on a phone screen, a storefront, a stamp and a black-and-white photocopy. One drawing can’t do all of that, so identities define a set of versions:</p>
<div data-demo="lockup"></div>
<div class="tablewrap"><table><tr><th>Version</th><th>Use</th></tr>
<tr><td>Primary lockup (often horizontal)</td><td>Default: signs, website header, documents</td></tr>
<tr><td>Secondary (stacked)</td><td>Square or tall spaces: posters, bags</td></tr>
<tr><td>Mark only</td><td>App icons, social avatars, stamps, favicons</td></tr>
<tr><td>Wordmark only</td><td>Narrow spaces; when the mark is already present</td></tr>
<tr><td>One color, reversed</td><td>Single-ink printing, dark or photo backgrounds, embroidery, engraving</td></tr>
<tr><td>Simplified small version</td><td>16–32 px and tiny print (responsive logo)</td></tr></table></div>
<ul><li><b>Clear space:</b> a minimum margin around the logo, measured in a unit taken from the logo itself so it scales.</li>
<li><b>Minimum size:</b> the smallest each version may appear, in px for screens and mm or inches for print.</li>
<li><b>Backgrounds:</b> rules for which versions go on which grounds, tested for contrast (Module 5).</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · Beyond the logo', stage: 'explain', html: `
<p>Most of what people see of an identity is <i>not</i> the logo. The system includes:</p>
<ul><li><b>Typography:</b> one or two families with roles (Module 3), licensed for the uses needed.</li>
<li><b>Color:</b> the palette system from Module 5, with roles and specs.</li>
<li><b>Graphic elements:</b> patterns, shapes or textures drawn from the mark (Module 9 builds these).</li>
<li><b>Iconography:</b> an icon family that matches the mark’s geometry (Module 7).</li>
<li><b>Imagery:</b> photo or illustration direction: subjects, light, crop, who is shown (Module 10).</li>
<li><b>Voice:</b> how the organization writes: tone, vocabulary, languages.</li></ul>
<h3>Guidelines</h3>
<p>A guidelines document lets other people use the identity correctly. Keep it as short as it can be: the logo versions, clear space and minimum sizes, color specs, type, a few application examples, and a page of “don’ts” (stretching, recoloring, adding effects, placing on low-contrast backgrounds). Project 3 asks for a full style guide; this lesson’s assignment is a short version.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Presenting, protecting and handing off', stage: 'critique', html: `
<ul><li><b>Present the reasoning,</b> not just the mark: the position, the concept, how it works across applications. Show it in context (mockups made from your own photos or properly licensed templates).</li>
<li><b>Check originality.</b> Search widely for similar marks (reverse image search, the national trademark office’s search tools). Similar marks in the same industry are a legal and practical risk. Formal trademark clearance is a lawyer’s job, but early checks are yours.</li>
<li><b>Hand off cleanly:</b> named files per version and format (AI, PDF, SVG, PNG at several sizes; CMYK, RGB and one-color), fonts and their licenses noted, the guidelines PDF.</li>
<li><b>Ownership:</b> agree in writing who owns the final artwork and the rejected concepts.</li>
<li><b>Community clients:</b> leave editable templates volunteers can use (Canva or Google Slides templates, a simple flyer file) so the identity survives after you leave.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “needs optical correction,” “inconsistent radii,” “the mark doesn’t survive at 16 px,” “no reversed version,” “clear space is undefined,” “the system depends on the logo alone.”</p></div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M08_L02_System</code> · Letter landscape · artboards named: <code>primary</code>, <code>stacked</code>, <code>mark</code>, <code>wordmark</code>, <code>one-color</code>, <code>reversed</code>, <code>small</code>, <code>clearspace</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Build and refine the mark', yt: 'logo design pathfinder optical correction', steps: [
          'Rebuild your chosen rough from primitives on a construction layer (circles, rectangles at consistent sizes).',
          'Combine with Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>) or Pathfinder (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>F9</kbd>): Unite, Minus Front, Intersect.',
          'Clean points: Object &gt; Path &gt; Simplify (low setting), or delete points with the Delete Anchor Point tool (<kbd>-</kbd>). Check in Outline mode (<kbd>Ctrl</kbd>+<kbd>Y</kbd>).',
          'Apply optical corrections: overshoot round forms, thin horizontals, center optically. Compare before/after side by side at small size.',
          'Use Select &gt; Same &gt; Fill Color, or Start Global Edit (in the Properties panel) to change repeated elements together.'] },
        { id: 'B', title: 'Lab B · Lockups and versions', yt: 'logo lockup variations artboards', steps: [
          'Set the wordmark (Module 4: kern carefully, consider custom details). Combine with the mark on the <code>primary</code> artboard.',
          'Decide the relationship by a unit: e.g. wordmark cap height = 40% of mark height; gap = one “x” unit. Write it down.',
          'Build the stacked, mark-only and wordmark-only versions on their artboards.',
          'One color: Edit &gt; Edit Colors &gt; Recolor Artwork, or set all fills to one global swatch. Reversed: white on a dark rectangle; check that negative shapes still read.',
          'Small version: simplify details for 16–32 px; test with View &gt; Pixel Preview.'] },
        { id: 'C', title: 'Lab C · Clear space and minimum size diagrams', yt: 'logo clear space guidelines diagram', steps: [
          'On <code>clearspace</code>, draw the unit “x” from a part of the mark (e.g. the height of one element).',
          'Draw a dashed boundary (Stroke panel → Dashed Line) one x away from the logo on all sides; label it.',
          'Show the minimum sizes: e.g. primary 1 in / 120 px wide, mark 0.25 in / 24 px.',
          'Add a “don’ts” row: stretched, recolored, rotated, drop-shadowed, on a busy photo. Mark each with ✗ and a caption (never rely on red alone).'] },
        { id: 'D', title: 'Lab D · Export the logo package', yt: 'export logo files svg png pdf package', steps: [
          'Export for Screens (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>E</kbd>): all artboards as SVG and PNG (1x, 2x), with clear file names (<code>emberoat_primary_rgb.png</code>).',
          'Save a Copy as PDF for print versions; make CMYK copies in a CMYK document (Module 5).',
          'File &gt; Package collects fonts and linked files into a folder.',
          'Put everything in folders: /Print (CMYK, PDF, AI), /Screen (RGB, SVG, PNG), /One-color, /Guidelines.'] }
      ] },

    { id: 'assign', title: 'Main assignment 8.2 · Mark System + Short Guidelines', stage: 'independent', type: 'assignment', assignment: {
      id: 'a82',
      brief: `<p>This assignment extends Week 8 core exercise 3 and continues from 8.1.</p>
<p><b>Part A: mark system.</b> Final refined mark with primary, stacked, mark-only and wordmark-only versions; full color, one color and reversed; a simplified small version. Test at 16 px, on dark and on photographic backgrounds.</p>
<p><b>Part B: short guidelines (6–8 pages).</b> Concept and position; versions; clear space and minimum sizes; color specs (hex, RGB, CMYK); typography with roles and licenses; four applications (sign or storefront, bag or packaging label, social avatar and post, a menu, receipt or class flyer); a “don’ts” page.</p>
<p><b>Part C: presentation.</b> Three mockups in context (your own photos or licensed templates, credited), and a one-page rationale tying form to position.</p>`,
      checklist: ['Refined mark: clean points, consistent geometry, optical corrections', 'Primary, stacked, mark, wordmark versions', 'Full color, one color, reversed, small version', 'Tested at 16 px, dark and photo backgrounds', 'Clear space and minimum size defined', 'Color specs and type roles with licenses', 'Four applications and a don’ts page', 'Logo package exported and organized', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Mark quality & refinement', pts: 25 },
        { name: 'Concept-to-form fit', pts: 15, desc: 'The form expresses the position.' },
        { name: 'System completeness', pts: 20, desc: 'Versions, rules and tests cover real uses.' },
        { name: 'Applications', pts: 15 },
        { name: 'Guidelines clarity', pts: 15 },
        { name: 'Production & files', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which optical correction made the biggest difference? What did the small-size test force you to change?', min: 150, max: 250 },
      hints: `<ul><li>Refine at large size, judge at small size, and print often.</li>
<li>Make the reversed version early; it often reveals weak negative shapes.</li>
<li>If the guidelines need many rules to prevent misuse, the mark system may be too complicated.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q82', questions: [
      { q: 'Why make the circle slightly larger than the square in a logo?', options: ['To fill space', 'Round forms look smaller at the same measured size', 'Circles print smaller', 'For the golden ratio'], answer: 1, why: 'Optical correction: overshoot.' },
      { q: 'Golden-ratio overlays on famous logos are best treated as…', options: ['Proof of quality', 'Often drawn after the fact; use geometry for consistency, not as proof', 'Legal requirements', 'Mandatory'], answer: 1, why: 'Distinguish tools from myths; the eye decides.' },
      { q: 'Clear space should be measured…', options: ['In fixed pixels', 'In a unit taken from the logo so it scales', 'By eye each time', 'Only for print'], answer: 1, why: 'A logo-based unit keeps clear space proportional.' },
      { q: 'A mark-only version is mainly for…', options: ['Letterheads', 'App icons, avatars, favicons and stamps', 'Billboards only', 'Legal documents'], answer: 1, why: 'Small and square spaces.' },
      { q: 'A responsive (simplified) logo version exists because…', options: ['Clients like options', 'Fine details disappear at small sizes', 'It is cheaper', 'SVG requires it'], answer: 1, why: 'Simplify for 16–32 px.' },
      { q: 'Which belongs on a “don’ts” page?', options: ['The primary lockup', 'Stretching, recoloring, effects, low-contrast placement', 'Clear space', 'Color specs'], answer: 1, why: 'Show misuse clearly, labeled with text and symbols, not color alone.' },
      { q: 'Before presenting a final mark you should…', options: ['Trademark it yourself', 'Search for similar existing marks, especially in the same industry', 'Add gradients', 'Skip mockups'], answer: 1, why: 'Early similarity checks; formal clearance is for a lawyer.' },
      { q: 'For a volunteer-run client, a useful handoff includes…', options: ['Only an AI file', 'Organized files plus simple editable templates volunteers can use', 'Nothing', 'A trademark registration'], answer: 1, why: 'The identity must survive after the designer leaves.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>CAPS LOCK</i>:</b> re-read “Selling the City” within “The Designer as Brander” and compare city branding with community identities.</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> ch. 2 “Design Practices: ‘Nothing about Us without Us’” for co-design approaches you can use with community clients.</li>
<li><b><i>Signs of Change</i>:</b> find movement symbols that spread because they were easy to reproduce by hand. What can identity designers learn from them?</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Compare a logo you designed before this course with this week’s work. What would you now refine, and what still holds up?', min: 80, max: 250 } }
  ]
};
