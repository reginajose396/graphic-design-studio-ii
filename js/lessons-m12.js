/* Module 12 — Art Direction & Design Systems: two full lessons */
'use strict';

LESSONS['12-1'] = {
  id: '12-1', module: 12, title: 'Briefs, Tone & Art Direction',
  sub: 'Turning a problem and an audience into a single message, a tone, and a visual vocabulary a team can share',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Write a one-page creative brief with a real insight and a single-minded message.</li>
<li>Translate tone words into specific visual decisions.</li>
<li>Build a mood board and a style tile that define a visual vocabulary.</li>
<li>Design a key visual that can anchor a whole campaign.</li>
<li>Plan co-design with the community a campaign is for.</li>
<li>Ask who owns the channels a campaign depends on.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · What art direction is', stage: 'explain', html: `
<p>Art direction is deciding what the work should <i>feel</i> like, then making sure every piece, by everyone on the team, carries that decision. An art director may never touch the final files; their job is the idea, the tone and the consistency.</p>
<div class="tablewrap"><table><tr><th>Decision</th><th>Questions</th></tr>
<tr><td><b>Message</b></td><td>What is the one thing people should take away?</td></tr>
<tr><td><b>Tone</b></td><td>How should it feel: calm or urgent, formal or friendly, polished or handmade?</td></tr>
<tr><td><b>Visual vocabulary</b></td><td>Which type, color, imagery, shapes and textures, and which are off limits?</td></tr>
<tr><td><b>Voice</b></td><td>How do the words sound? Who is speaking?</td></tr>
<tr><td><b>System</b></td><td>What stays fixed across formats, and what flexes?</td></tr></table></div>
<p>Published brand style guides are the end product of these decisions. This lesson is about making them.</p>` },

    { id: 'lec2', title: 'Lecture 2 · The creative brief', stage: 'demonstrate', html: `
<p>A brief is a short agreement between designer and client (or community) about what the work must do. It prevents the most expensive mistake: designing something beautiful that solves the wrong problem.</p>
<div data-demo="brief"></div>
<h3>The parts that matter most</h3>
<ul><li><b>Insight:</b> a truth about the audience that they would recognize, usually a belief or feeling, and why. “Tenants fear complaining will get them evicted” is an insight; “tenants are 25–65” is a fact.</li>
<li><b>Single-minded message:</b> one idea. If it needs “and also,” you have two campaigns.</li>
<li><b>Channels and ownership:</b> where the campaign lives, and who controls those places. Mosco (<i>The Political Economy of Communication</i>, ch. 1) and Fuchs (<i>Communication and Capitalism</i>) show how a few companies own the main channels of communication. A campaign built only on one platform can be throttled, buried or lost when its rules change.</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · From tone words to visual decisions', stage: 'demonstrate', html: `
<p>Tone words like “warm” and “bold” mean different things to different people. Art direction turns them into decisions everyone can apply.</p>
<div data-demo="tonedial"></div>
<h3>Mood boards and style tiles</h3>
<ul><li>A <b>mood board</b> collects references to agree on a feeling: photography, textures, type, color, objects, other people’s work. It is for discussion, not for copying. Label sources, and replace borrowed images with your own in the final work.</li>
<li>A <b>style tile</b> (a term popularized by designer Samantha Warren) is one page that fixes the vocabulary: type samples, color swatches, a few interface or graphic elements, an image treatment and adjectives. It’s faster to agree on than a finished design.</li>
<li>A <b>key visual</b> is the image that anchors the campaign: everything else extends from it.</li></ul>
<p class="muted">The mappings in the demo are tendencies. “Urgent” can be quiet and devastating; “friendly” can be formal. Test with the audience.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Designing with, not for', stage: 'critique', html: `
<p>Public-interest campaigns are often designed <i>for</i> communities by outsiders. <i>Design Justice</i> (ch. 3 “Design Narratives” and ch. 5 “Design Pedagogies”) asks whose stories and whose knowledge count, and argues for designing <i>with</i> the people affected.</p>
<ul><li><b>Co-design workshops:</b> bring printed options, sticky notes and markers to a community meeting. Ask people to sort, mark up and rewrite. They are the experts on their lives; you are the expert on form.</li>
<li><b>Movement graphics:</b> <i>Signs of Change</i> (Greenwald &amp; MacPhee, eds.) shows how social movements built visual cultures that were fast, cheap, reproducible and often collective. Borrow that logic (anyone can print it, copy it, adapt it), not just the look.</li>
<li><b>The designer as activist?</b> Pater’s <i>CAPS LOCK</i> is skeptical of design that adopts activist imagery without changing anything. Ask what your campaign actually makes possible.</li>
<li><b>Credit:</b> name community contributors, translators and photographers.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “the brief has no insight,” “two messages are competing,” “the tone words don’t show up in the work,” “this borrows a movement’s look without its purpose,” “who was in the room?”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find two works. Name the message, the tone and the visual vocabulary, and how the work was produced and distributed.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Printmaking collective · Mexico</p><h3>Taller de Gráfica Popular</h3><p>A print workshop founded in 1937 that made linocut posters and prints for unions and popular causes: cheap to reproduce, made collectively.</p></div>
<div class="card"><p class="eyebrow">Movement art direction · USA</p><h3>Emory Douglas</h3><p>As the Black Panther Party’s Minister of Culture, he art-directed the party newspaper’s graphics: bold line, flat color and images of the community itself.</p></div>
<div class="card"><p class="eyebrow">Screenprint · USA</p><h3>Corita Kent</h3><p>Joyful 1960s serigraphs mixing advertising slogans, scripture and protest in bright, handmade type.</p></div>
<div class="card"><p class="eyebrow">Activist graphics · USA</p><h3>SILENCE = DEATH (1987)</h3><p>A poster by a six-person collective, adopted by ACT UP: a pink triangle on black and a two-word equation, fixed into a whole campaign.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M12_L01_Direction</code> · Tabloid · artboards: <code>brief</code>, <code>moodboard</code>, <code>styletile</code>, <code>keyvisual</code>.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Brief and mood board', yt: 'mood board layout libraries', steps: [
          'Paste your printed brief (or a summary) on the <code>brief</code> artboard, with the single-minded message large.',
          'Collect 15–25 references in a Creative Cloud Library. Label each with its source.',
          'Arrange them on <code>moodboard</code> in three clusters, one per tone word. Remove anything that doesn’t fit a cluster.'] },
        { id: 'B', title: 'Lab B · Style tile', yt: 'style tile design', steps: [
          'On <code>styletile</code>, set type samples: headline, subhead, body, label, in both languages if bilingual.',
          'Make global swatches (Module 5) for the palette, and show each with its contrast ratio on the background colors you plan to use.',
          'Add a pattern or motif (Module 9), one icon (Module 7), one image treatment (Module 10) and three tone words.',
          'Save the swatches, type and graphics to the Library so the whole campaign uses the same assets.'] },
        { id: 'C', title: 'Lab C · Key visual', yt: 'poster design key visual', steps: [
          'Sketch 12 thumbnails of the key visual (poster format) before opening Illustrator.',
          'Build the best one on <code>keyvisual</code> using only Library assets: global swatches, paragraph styles, symbols.',
          'Test it at three sizes: full poster, 2 in wide, and a 1 in square crop. Revise until the message reads at all three.'] },
        { id: 'D', title: 'Lab D · Co-design kit', yt: 'printable workshop cards layout', steps: [
          'Make a printable sheet with three key-visual options, each with space to write “what this says to me.”',
          'Make a sheet of headline options in both languages, with blanks for people to write their own.',
          'Print enough copies for a small group, bring markers and dots for voting, and plan 20 minutes at a community meeting.'] }
      ] },

    { id: 'assign', title: 'Main assignment 12.1 · Brief, Style Tile and Key Visual', stage: 'independent', type: 'assignment', assignment: {
      id: 'a121',
      brief: `<p>This assignment is Week 12 core exercise 1, and the start of Project 4.</p>
<p>Choose a real community need (ideally the one for Project 4) or the fictional Maple Street “Know your rights” campaign. Deliver: a one-page creative brief; a mood board; a style tile; a key visual; and notes from at least one conversation or co-design session with people affected.</p>`,
      checklist: ['One-page brief with insight, single message and channels/ownership', 'Brief reviewed with the client or community', 'Mood board in three labeled clusters, sources credited', 'Style tile: type, palette with contrast, motif, icon, image treatment, tone words', 'Key visual tested at three sizes', 'Notes from a conversation or co-design session', 'Self-assessed with rubric; revised once after feedback'],
      rubric: [
        { name: 'Brief quality', pts: 25, desc: 'Real insight, single-minded message, clear audience.' },
        { name: 'Tone to decisions', pts: 20, desc: 'Tone words are visible in the style tile and key visual.' },
        { name: 'Style tile completeness', pts: 15 },
        { name: 'Key visual strength', pts: 20, desc: 'Message reads at every size.' },
        { name: 'Community involvement', pts: 20 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): what did the people you talked with change about your brief? What did you assume that turned out to be wrong?', min: 150, max: 250 },
      hints: `<ul><li>Write the brief before the mood board; the mood board should answer the brief.</li>
<li>If your key visual needs its paragraph of text to make sense, it isn’t the key visual yet.</li>
<li>Co-design can be small: three people at a laundromat, with permission, counts.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q121', questions: [
      { q: 'Which is an insight rather than a fact?', options: ['Tenants are aged 25–65', 'Tenants fear complaining will get them evicted, because they’ve seen it happen', 'There are 40 buildings', 'The library opens at 10'], answer: 1, why: 'Insights describe beliefs or feelings, and why.' },
      { q: 'A single-minded message is…', options: ['A list of every benefit', 'One idea, short enough to say in one breath', 'The tagline font', 'The client’s name'], answer: 1, why: 'More than one idea splits attention.' },
      { q: 'A style tile mainly…', options: ['Replaces the logo', 'Fixes a visual vocabulary on one page before full designs', 'Is a final poster', 'Is a print proof'], answer: 1, why: 'Faster to agree on than finished layouts.' },
      { q: 'Why add “channels and ownership” to a brief?', options: ['For billing', 'Campaigns built on platforms others control can be lost or throttled when rules change', 'Printers ask for it', 'It is legally required'], answer: 1, why: 'Mosco and Fuchs on ownership of communication.' },
      { q: 'Mood board images should…', options: ['Be used directly in the final work', 'Guide discussion, with sources labeled and replaced by your own work later', 'Be kept secret from the client', 'Come only from one designer'], answer: 1, why: 'References, not raw material.' },
      { q: 'Designing “with” a community means…', options: ['Showing them the final design', 'Involving affected people in defining the problem and shaping options', 'Using their photos', 'Translating at the end'], answer: 1, why: 'Design Justice: nothing about us without us.' },
      { q: '<i>Signs of Change</i> suggests movement graphics succeed partly because they are…', options: ['Expensive and exclusive', 'Fast, cheap, reproducible and often collective', 'Always digital', 'Made by one famous designer'], answer: 1, why: 'Borrow the logic, not just the look.' },
      { q: 'A key visual is…', options: ['Any photo', 'The image that anchors the campaign, from which other pieces extend', 'The logo', 'The color palette'], answer: 1, why: 'Every format extends from it.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Greenwald &amp; MacPhee (eds.), <i>Signs of Change</i>:</b> browse at least three movements; note how their graphics were made and distributed.</li>
<li><b>Mosco, <i>The Political Economy of Communication</i>:</b> ch. 1, on commodification, spatialization and structuration.</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> ch. 3 “Design Narratives” and ch. 5 “Design Pedagogies.”</li></ul>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Pick a campaign you’ve seen recently. Reverse-engineer its brief: audience, insight, single message, tone. Did it work on you?', min: 80, max: 250 } }
  ]
};

LESSONS['12-2'] = {
  id: '12-2', module: 12, title: 'Campaigns, Style Guides & Presentation',
  sub: 'One campaign across formats, the guide that keeps it consistent, and the critique and revision that make it better',
  time: 'about 7–8 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Adapt a key visual across print and digital formats by recomposing, not just scaling.</li>
<li>Document a campaign system in a style guide.</li>
<li>Export correctly for print, screen and editable handoff.</li>
<li>Present work clearly, collect critique, and revise with a documented log.</li>
<li>Plan how a community can own and continue a campaign after you leave.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · One campaign, many formats', stage: 'demonstrate', html: `
<p>A campaign is recognizable across formats because a few things stay fixed while layouts flex. Simply scaling a poster into every shape is the most common failure.</p>
<div data-demo="campaign"></div>
<h3>Fixed vs. flexible</h3>
<div class="tablewrap"><table><tr><th>Usually fixed</th><th>Usually flexible</th></tr>
<tr><td>Message and headline wording</td><td>Layout and crop</td></tr>
<tr><td>Motif or key image</td><td>Relative scale of elements</td></tr>
<tr><td>Palette and type</td><td>Amount of detail text</td></tr>
<tr><td>Sign-off (organization, logo, URL)</td><td>Image choice within the treatment rules</td></tr></table></div>
<p>Small formats need <i>larger</i> headlines relative to their size and fewer words. Test every format at the size people will actually see it: a feed thumbnail, a poster across the street.</p>` },

    { id: 'lec2', title: 'Lecture 2 · The style guide', stage: 'explain', html: `
<p>A style guide lets other people make new pieces without you. Think of it as the brand’s constitution.</p>
<h3>Contents of a campaign style guide (8–12 pages)</h3>
<ol><li>The brief in brief: audience, message, tone.</li>
<li>Logo or sign-off: versions, clear space, minimum size (Module 8).</li>
<li>Color: named swatches with CMYK, RGB and hex values, and approved text/background pairs with contrast ratios (Modules 5, 11).</li>
<li>Typography: typefaces (with licenses and free alternatives), styles, sizes, both languages.</li>
<li>Graphic elements: motif, pattern, icons and their rules (Modules 7, 9).</li>
<li>Imagery: treatment, crop rules, consent and credit rules (Module 10).</li>
<li>Voice: how the words sound, with examples.</li>
<li>Layouts: templates for each format, with fixed and flexible parts marked.</li>
<li>Do’s and don’ts, with examples.</li>
<li>Files and contacts: where things are, who to ask.</li></ol>
<p>Build it in InDesign (Lab D), with the Module 6 parent pages and styles.</p>` },

    { id: 'lec3', title: 'Lecture 3 · Export and handoff', stage: 'demonstrate', html: `
<p>Good handoff is where a lot of design work quietly fails: wrong color mode, no bleed, text baked into images, files named “final2.”</p>
<div data-demo="handoff"></div>
<h3>Who owns it afterward?</h3>
<p>For public-interest work, think about what happens when you leave. Pater’s <i>CAPS LOCK</i> profiles six collectives (Brave New Alps, Common Knowledge, Cooperativa de Diseño, Mídia NINJA, Open Source Publishing, The Public) that organize design work differently: without bosses, toward the commons, or with free and open-source tools. Ideas to borrow:</p>
<ul><li>Hand over editable source files and templates, not just finished exports.</li>
<li>Use typefaces the organization can legally use and afford (free and open-source fonts make this easier).</li>
<li>Choose a license and state it (for example a Creative Commons license that lets the community adapt the work).</li>
<li>Teach someone in the organization to use the templates.</li></ul>` },

    { id: 'lec4', title: 'Lecture 4 · Present, critique, revise', stage: 'critique', html: `
<h3>A presentation structure (about 5 minutes)</h3>
<ol><li><b>Problem and audience</b> (30 s): who, what needs to change.</li>
<li><b>Insight</b> (30 s): what you learned, and from whom.</li>
<li><b>Idea</b> (45 s): the single message and the key visual.</li>
<li><b>System</b> (60 s): what’s fixed, what flexes; the style tile.</li>
<li><b>Applications</b> (90 s): each format, shown at real size or in context.</li>
<li><b>Evidence</b> (30 s): what testing showed, what you changed.</li>
<li><b>Ask</b> (15 s): what you need from the audience: approval, feedback, volunteers.</li></ol>
<h3>Taking critique</h3>
<p>Listen, write it down in the person’s words, ask clarifying questions, and don’t defend in the moment. Then sort it: an observed problem is evidence; a preference is information about taste; a question often reveals something missing.</p>
<div data-demo="revlog"></div>
<p>The <a href="#/critique">Critique Studio</a> in this app gives you structural overlays and saved self-critiques to add to the log.</p>
<div class="callout"><p><b>Critique vocabulary:</b> “the formats don’t read as one campaign,” “the headline disappears at thumbnail size,” “the guide doesn’t say what can change,” “the handoff depends on you,” “this change answers a preference, not a problem.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>Read about at least two of the six collectives in <i>CAPS LOCK</i>. For each, note how they organize work, who owns what they make, and one practice you could adopt.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Design collective · Belgium</p><h3>Open Source Publishing</h3><p>A Brussels collective that designs using only free and open-source software, and publishes its source files.</p></div>
<div class="card"><p class="eyebrow">Worker cooperative · Argentina</p><h3>Cooperativa de Diseño</h3><p>A Buenos Aires design studio run as a cooperative, with members sharing ownership and decisions.</p></div>
<div class="card"><p class="eyebrow">Independent media · Brazil</p><h3>Mídia NINJA</h3><p>A decentralized network of media makers covering social movements and protests.</p></div>
<div class="card"><p class="eyebrow">Activist studio · Canada</p><h3>The Public</h3><p>A Toronto design studio that works with community groups and social-justice organizations on campaigns.</p></div>
</div>
<p class="muted">Also in <i>CAPS LOCK</i>: Brave New Alps and Common Knowledge.</p>` },

    { id: 'labs', title: 'Illustrator, Photoshop & InDesign laboratory', stage: 'guided', type: 'labs', html: `<p>Illustrator file <code>GD2_M12_L02_Campaign.ai</code> with one artboard per format, named for the format.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Artboards and Export for Screens', yt: 'export for screens asset export artboards', steps: [
          'Create one artboard per format in the Artboards panel, named clearly (<code>poster</code>, <code>post</code>, <code>story</code>, <code>hero</code>). Use pixel dimensions for screen formats.',
          'Recompose each format from Library assets; don’t just scale the poster.',
          'File &gt; Export &gt; Export for Screens (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>E</kbd>): select the artboards, then choose formats and scales (1x, 2x) with suffixes.',
          'Use the Asset Export panel (Window &gt; Asset Export) for single elements like the motif or icons: drag artwork in and export as SVG and PNG.'] },
        { id: 'B', title: 'Lab B · Print-ready PDF', yt: 'print ready pdf bleed crop marks', steps: [
          'File &gt; Document Setup: set bleed to 0.125 in. Extend backgrounds and images to the red bleed line.',
          'File &gt; Save As → Adobe PDF. Preset: PDF/X-4 (or Press Quality, or whatever your printer asks for).',
          'Marks and Bleeds: Trim Marks on, Use Document Bleed Settings on.',
          'Open the PDF and check fonts, images and the bleed before sending.'] },
        { id: 'C', title: 'Lab C · Mockups with Smart Objects', app: 'Photoshop', yt: 'mockup smart object replace contents', steps: [
          'Use a mockup template you have the rights to (free mockups usually require credit or have license limits; read them), or photograph the real object yourself.',
          'Double-click the Smart Object layer thumbnail. Place your exported artwork, fit it, save (<kbd>Ctrl</kbd>+<kbd>S</kbd>) and close: the mockup updates.',
          'Present mockups as mockups. In your presentation, also show the flat artwork.'] },
        { id: 'D', title: 'Lab D · Style guide in InDesign', app: 'InDesign', yt: 'brand guidelines layout parent pages', steps: [
          'New document: Letter landscape, facing pages off, 10–12 pages. Set up parent pages with a running header and page numbers (Lesson 6.1, InDesign Lab F).',
          'Paragraph styles for section titles, body, captions and “Do / Don’t” labels.',
          'Place artwork from Illustrator as linked files (Lesson 6.1, InDesign Lab G). Build pages for each section of the guide.',
          'Mark do’s and don’ts with words and icons (✓ / ✗), not color alone.',
          'Export a tagged PDF (Lesson 11.1, InDesign Lab E) and package the file (File &gt; Package) with fonts and links.'] },
        { id: 'E', title: 'Lab E · Record a presentation', app: 'Windows', yt: 'record screen presentation snipping tool', steps: [
          'Build a 10–14 slide deck following the structure in Lecture 4 (any presentation software).',
          'Record a 5-minute walkthrough with your voice (the Windows Snipping Tool can record the screen; PowerPoint can record slide shows).',
          'Watch it once; note where you rushed or lost the thread.',
          'Share it with your reviewers along with the feedback form or questions.'] }
      ] },

    { id: 'assign', title: 'Main assignment 12.2 · Campaign, Guide and Revision', stage: 'independent', type: 'assignment', assignment: {
      id: 'a122',
      brief: `<p>This assignment combines Week 12 core exercises 2 and 3, and is the core of Project 4.</p>
<p><b>Part 1 · Unified campaign:</b> from your Lesson 12.1 key visual, design a poster, two social formats and a web hero, all clearly one campaign. Recompose for each format.</p>
<p><b>Part 2 · Style guide:</b> 8–12 pages covering the sections in Lecture 2, plus a handoff folder with templates.</p>
<p><b>Part 3 · Present, critique, revise:</b> record a 5-minute presentation. Collect critique from peers and, ideally, community members. Keep a revision log with decisions and reasons, then revise.</p>`,
      checklist: ['Poster, two social formats and a web hero', 'Each format recomposed, not just scaled', 'Thumbnail and real-size tests', 'Style guide 8–12 pages, do’s and don’ts not color-only', 'Handoff folder: print, digital, source, fonts/licenses, templates', 'License stated', '5-minute recorded presentation', 'Revision log with at least 8 items, including community feedback', 'Revised version and before/after comparison'],
      rubric: [
        { name: 'Campaign unity', pts: 20, desc: 'Formats read as one campaign.' },
        { name: 'Format craft', pts: 15, desc: 'Each format works at its real size.' },
        { name: 'Style guide usefulness', pts: 20, desc: 'Someone else could make a new piece.' },
        { name: 'Handoff and ownership', pts: 10 },
        { name: 'Presentation clarity', pts: 15 },
        { name: 'Critique and revision', pts: 20, desc: 'Feedback sorted, decisions explained, meaningful changes.' }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which piece of critique was hardest to hear, and what did you do with it? If the organization ran this campaign without you next year, what would they need?', min: 150, max: 250 },
      hints: `<ul><li>Design the smallest format early. If the idea works as a thumbnail, the poster is easy.</li>
<li>Write the style guide while you design, not after: every rule you follow twice belongs in it.</li>
<li>In your revision log, it’s fine (and honest) to keep things. Explain why.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q122', questions: [
      { q: 'The most common failure when adapting a campaign across formats is…', options: ['Changing the palette', 'Scaling and cropping one layout into every shape', 'Using too many artboards', 'Exporting PNGs'], answer: 1, why: 'Headlines get cut and text becomes unreadable. Recompose instead.' },
      { q: 'Which usually stays fixed across a campaign’s formats?', options: ['Layout', 'Crop', 'Message, motif, palette and type', 'Amount of body text'], answer: 2, why: 'The fixed elements make it recognizable; layouts flex.' },
      { q: 'A print poster for a print shop usually needs…', options: ['RGB PNG at 72 ppi', 'A PDF with bleed (often PDF/X-4), images around 300 ppi, in the printer’s requested color mode', 'An SVG', 'A Word file'], answer: 1, why: 'Ask the printer, then deliver to spec.' },
      { q: 'Why put a web hero’s headline in live HTML text rather than in the image?', options: ['It looks better', 'It can be read by screen readers, translated, resized and searched', 'Images are not allowed', 'It loads slower'], answer: 1, why: 'Text in images is inaccessible and inflexible.' },
      { q: '“Can it be blue? I like blue.” is best classified as…', options: ['An observed problem', 'A preference', 'A question', 'A legal requirement'], answer: 1, why: 'Useful to know, but not evidence that the design fails.' },
      { q: 'Handing a community editable templates and stating a license helps…', options: ['The designer keep control', 'The community continue and adapt the campaign without the designer', 'Printing costs', 'Search rankings'], answer: 1, why: 'Ownership after handoff.' },
      { q: 'Open Source Publishing is known for…', options: ['Luxury branding', 'Designing only with free and open-source software and sharing source files', 'Stock photography', 'Billboard advertising'], answer: 1, why: 'One of the collectives Pater profiles in CAPS LOCK.' },
      { q: 'When presenting a mockup, you should…', options: ['Present it as a real photo', 'Show it as a mockup, use one you have rights to, and show the flat art too', 'Hide the flat art', 'Use any image you find online'], answer: 1, why: 'Honesty and licensing.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>CAPS LOCK</i>:</b> “The Designer as Activist” and the profiles of the six collectives (Brave New Alps, Common Knowledge, Cooperativa de Diseño, Mídia NINJA, Open Source Publishing, The Public).</li>
<li><b>Fuchs, <i>Communication and Capitalism</i>:</b> on communication, ownership and the commons; read with your handoff plan in mind.</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> revisit ch. 3 on whose stories get credited.</li></ul>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Look back across the twelve weeks. Which piece of your work best shows how you’ve changed as a designer, and what would you tell yourself at the start of Module 1?', min: 80, max: 250 } }
  ]
};
