/* Module 6 — Grids & Editorial Layout: two full lessons */
'use strict';

LESSONS['6-1'] = {
  id: '6-1', module: 6, title: 'Building the Grid: Margins, Columns, Modules & Baseline',
  sub: 'Constructing a page structure from the content up, and keeping text and images in vertical rhythm',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Name and construct every part of an editorial grid: format, margins, columns, gutters, rows, modules, flowlines, baseline.</li>
<li>Choose among manuscript, column, modular and hierarchical grids based on content.</li>
<li>Calculate column widths that give comfortable line lengths (connecting to Module 3).</li>
<li>Keep text and images aligned across columns with a baseline grid.</li>
<li>Rebuild the grid of an existing layout by measurement.</li>
<li>Discuss the grid as a modernist ideal and a tool of standardization.</li></ul>
<div class="callout"><p><b>Bridge from Lesson 1.2.</b> You met margins, columns and gutters in Week 1 and aligned with Align and Smart Guides. Now the grid becomes a <i>multi-page system</i> that holds type, images and captions consistently. See the Theory section on the <a href="#/m/6">module page</a> (Müller-Brockmann, Tschichold, cognitive load, the critique of universality).</p></div>` },

    { id: 'lec1', title: 'Lecture 1 · Anatomy of an editorial grid', stage: 'demonstrate', html: `
<div class="tablewrap"><table><tr><th>Part</th><th>What it does</th></tr>
<tr><td><b>Format</b></td><td>Page size and proportion, decided first (Letter, A4, tabloid, a 5.5 × 8.5 in zine).</td></tr>
<tr><td><b>Margins</b></td><td>Frame the content; give hands a place to hold the page; the inside (gutter) margin must survive the binding.</td></tr>
<tr><td><b>Columns and gutters</b></td><td>Vertical divisions for text and images; gutters separate columns.</td></tr>
<tr><td><b>Rows / fields</b></td><td>Horizontal divisions; columns × rows = <b>modules</b>.</td></tr>
<tr><td><b>Flowlines</b></td><td>Strong horizontal lines where headlines or images start, giving the page a shared “hang line.”</td></tr>
<tr><td><b>Baseline grid</b></td><td>The leading of the body text repeated down the page; every line of text sits on it.</td></tr>
<tr><td><b>Spatial zones</b></td><td>Groups of modules with a job: image zone, text zone, caption zone.</td></tr></table></div>
<div data-demo="pagegrid"></div>
<h3>Margins with intention</h3>
<p>Book designers have long used proportional page canons, such as the Van de Graaf canon that Jan Tschichold documented, to place a text block with a narrow inside margin and wider outside and bottom margins. You don’t need a canon, but you need reasons: larger outside margins give thumbs room; a larger bottom margin keeps the text block from looking like it is sliding off the page; the inside margin must account for binding.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Choose the grid from the content', stage: 'explain', html: `
<p>Timothy Samara (<i>Making and Breaking the Grid</i>, 2002) describes four broad grid types. Choose from the content’s structure, not from habit:</p>
<div class="tablewrap"><table><tr><th>Type</th><th>Structure</th><th>Suits</th></tr>
<tr><td><b>Manuscript</b></td><td>One large text block</td><td>Novels, essays, letters, long continuous reading</td></tr>
<tr><td><b>Column</b></td><td>Several vertical columns</td><td>Newsletters, magazines, mixing text and images</td></tr>
<tr><td><b>Modular</b></td><td>Columns and rows forming modules</td><td>Complex material: listings, catalogs, timetables, image-heavy spreads</td></tr>
<tr><td><b>Hierarchical</b></td><td>Zones sized by importance, often irregular</td><td>Posters, web pages, single complex pages</td></tr></table></div>
<h3>Practical recipes</h3>
<ul><li><b>Work from the measure.</b> Decide body size and a comfortable line length (Module 3), then derive column width and count.</li>
<li><b>More columns = more options.</b> A 6- or 12-column grid can hold 1, 2, 3 or 4 text columns. Many designers draw a fine grid and use it coarsely.</li>
<li><b>Gutters relate to leading.</b> A gutter about one line of leading (or a little more) keeps columns distinct without opening holes.</li>
<li><b>Captions and sidebars</b> can use narrower columns than the body, or a separate margin column.</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · Vertical rhythm and the baseline grid', stage: 'demonstrate', html: `
<p>Horizontal structure is easy to see; vertical structure is easy to lose. If a subhead adds “1.5 lines” of space, every line after it is off the lines in the next column. The fix is to make every vertical measurement a multiple of the body leading.</p>
<div data-demo="baseline"></div>
<ul><li><b>Space above and below subheads</b> adds up to whole lines (for example, 1 line above, 0 below; or a 2-line subhead).</li>
<li><b>Images</b> start at the top of a line’s x-height or cap height and end on a baseline; their heights are multiples of the leading.</li>
<li><b>Rows in the grid</b> are whole numbers of lines, with gutters equal to one line (the “Snap rows to baseline” button in the grid builder does this).</li>
<li><b>Display type</b> doesn’t need to sit on every baseline, but its block should start and end on one.</li></ul>
<div class="callout"><p><b>Tool note.</b> Illustrator has no true baseline-grid feature. You can approximate one with View &gt; Show Grid set to your leading (Preferences &gt; Guides &amp; Grid) or with guides. InDesign has a real baseline grid (Preferences &gt; Grids, and “Align to Baseline Grid” in the Paragraph panel). This is one reason multi-page work moves to InDesign; the InDesign laboratory below sets one up.</p></div>` },

    { id: 'lec4', title: 'Lecture 4 · What a grid believes', stage: 'critique', html: `
<p>Josef Müller-Brockmann presented the grid as an ethical tool: objective, rational and clear, serving everyone equally. There is real evidence behind part of that claim. Consistent structure reduces unnecessary mental work (cognitive load theory), so readers can attend to content.</p>
<p>But a grid also <b>standardizes</b>. It favors content that fits modules, voices that can be made uniform, and the authority of institutions that publish in tidy columns. Pater’s “Modernist Men” asks who got credited as the authors of a supposedly universal style. <i>CAPS LOCK</i>’s chapter on “The Designer as Engineer” (p. 75) ties standardization to industry and market efficiency.</p>
<div class="callout warn"><p><b>Questions for your own grid:</b> What content does it make easy? What content would it squeeze or exclude: a long name, a second language, a hand-drawn contribution, a reader’s letter? Could the grid flex to hold them?</p></div>
<div class="callout"><p><b>Critique vocabulary:</b> “the measure is too long for this column,” “the subhead breaks the vertical rhythm,” “the image doesn’t hang from the flowline,” “the inside margin is too tight for binding,” “the grid fights the content.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find a layout and draw its grid over a printout or screenshot: margins, columns, gutters, flowlines. Is the grid visible or felt?</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Posters · Switzerland</p><h3>Josef Müller-Brockmann</h3><p>Concert posters for the Zurich Tonhalle: mathematical grids made musical.</p></div>
<div class="card"><p class="eyebrow">Information design · Italy/USA</p><h3>Massimo Vignelli</h3><p>The Unigrid system for US National Park Service brochures (1977): one grid for hundreds of publications.</p></div>
<div class="card"><p class="eyebrow">Magazines · USA</p><h3>Cipe Pineles</h3><p>Art director of <i>Seventeen</i> and <i>Charm</i>; the first woman admitted to the Art Directors Club of New York. Editorial layouts that took young women readers seriously.</p></div>
<div class="card"><p class="eyebrow">Movement press · USA</p><h3>Emory Douglas</h3><p>Art director of <i>The Black Panther</i> newspaper: a weekly grid carrying bold illustration and community news.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M06_L01_Grids</code> · Letter · 4 artboards arranged as two spreads (Artboards panel → Rearrange All Artboards, 2 columns, spacing 0). Units: points (Edit &gt; Preferences &gt; Units).</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Build a grid with Split Into Grid', yt: 'split into grid guides illustrator', steps: [
          'Draw a rectangle the size of the page minus margins (e.g. 612 × 792 pt page, margins 36 outside, 54 inside, 45 top, 54 bottom).',
          'Object &gt; Path &gt; Split Into Grid: set Rows, Columns and Gutters; check <b>Add Guides</b>. Click OK.',
          'Select the module rectangles and turn them into guides (View &gt; Guides &gt; Make Guides, <kbd>Ctrl</kbd>+<kbd>5</kbd>). Lock guides (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>;</kbd>).',
          'Mirror the grid for the facing page (Reflect tool <kbd>O</kbd> with <kbd>Alt</kbd>-click on the spine).'] },
        { id: 'B', title: 'Lab B · Approximate a baseline grid', yt: 'illustrator document grid preferences baseline', steps: [
          'Edit &gt; Preferences &gt; Guides &amp; Grid: Gridline every = your leading (e.g. 13 pt), Subdivisions = 1.',
          'View &gt; Show Grid (<kbd>Ctrl</kbd>+<kbd>"</kbd>). Ruler origin: drag from the ruler corner to the top margin so the grid starts there.',
          'Set body text at 9.5/13 pt. Check that lines sit on the grid; nudge the text frame so the first baseline does.',
          'Set a subhead with space that adds up to whole lines. Compare with a version using 1.5 lines.'] },
        { id: 'C', title: 'Lab C · Area type in columns and threading', yt: 'area type options columns threading text', steps: [
          'Type tool: drag a text frame spanning three columns. Type &gt; Area Type Options → Columns: 3, Gutter: 12 pt.',
          'Or thread separate frames: click the out-port (bottom-right square) and click or drag a new frame.',
          'Type &gt; Threaded Text &gt; Show Thread to see the flow.',
          'Paragraph Styles: create Body, Subhead and Caption. Use them for every block; never style by hand.'] },
        { id: 'D', title: 'Lab D · Rebuild a real layout', yt: 'magazine grid analysis', steps: [
          'Place a scan or screenshot of a magazine or newsletter spread (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>P</kbd>) on a locked template layer. Scale it to the true page size.',
          'Measure the margins, columns and gutters with guides. Look for flowlines where headlines and images start.',
          'Rebuild the layout on a new layer with placeholder blocks.',
          'Save the clean grid as a template: File &gt; Save as Template (.ait).'] }
      ] },

    { id: 'assign', title: 'Main assignment 6.1 · Rebuild + One Article, Three Grids', stage: 'independent', type: 'assignment', assignment: {
      id: 'a61',
      brief: `<p>This assignment combines Week 6 core exercises 1 and 2.</p>
<p><b>Part A: rebuild three layouts.</b> Choose three spreads from different publications (one newspaper or newsletter, one magazine, one of your choice). Draw each grid over a reference image, then rebuild it with placeholder content. Label margins, columns, gutters and flowlines in points.</p>
<p><b>Part B: one article, three grids.</b> Use a real ~400-word text (your own writing, or the Fix-It Saturday copy from Lesson 1.2 expanded), with headline, deck, byline, one image, a caption and a pull quote. Lay it out as a Letter spread in a <b>one-column</b>, a <b>two-column</b> and a <b>three-column</b> (or modular) grid. Use a baseline grid in each.</p>
<p><b>Part C: comparison note (150 words).</b> How did the voice and pace change between versions? Which suits the content, and why?</p>`,
      checklist: ['Three real layouts analyzed with labeled measurements', 'Three rebuilds with placeholder content', 'One article in 1-, 2- and 3-column/modular grids', 'Comfortable measure in each body column', 'Baseline grid: lines align across columns', 'Paragraph styles used throughout', 'Comparison note', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Grid analysis accuracy', pts: 20 },
        { name: 'Grid construction', pts: 20, desc: 'Margins, columns, rows and gutters chosen for reasons; baseline respected.' },
        { name: 'Typographic quality', pts: 20, desc: 'Measure, leading, hierarchy; consistent styles.' },
        { name: 'Image and caption integration', pts: 15 },
        { name: 'Comparison reasoning', pts: 15 },
        { name: 'Technical execution', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which of your three grids did you expect to like best, and which did you actually prefer after seeing the article in it?', min: 150, max: 250 },
      hints: `<ul><li>Pick the body size and measure first; let the grid follow.</li>
<li>In the one-column version, a wide outside margin can hold captions and the pull quote.</li>
<li>Print the spreads at 100%. Grids that look fine on screen often feel cramped on paper.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q61', questions: [
      { q: 'A module is…', options: ['A text style', 'A cell formed by the intersection of columns and rows', 'A margin', 'A type of image'], answer: 1, why: 'Columns × rows = modules; groups of modules form spatial zones.' },
      { q: 'Which grid type best suits a long essay meant for continuous reading?', options: ['Modular', 'Manuscript', 'Hierarchical', 'Twelve-column'], answer: 1, why: 'One comfortable text block; Samara’s manuscript grid.' },
      { q: 'Why make subhead spacing a whole number of lines?', options: ['To save ink', 'So lines stay aligned with the baseline grid across columns', 'It is required by Illustrator', 'To make subheads bigger'], answer: 1, why: 'Fractional spacing pushes every following line off the shared baseline.' },
      { q: 'The inside margin of a bound publication should usually…', options: ['Be zero', 'Allow for the binding so text isn’t lost in the fold', 'Equal the column width', 'Be the largest margin always'], answer: 1, why: 'Binding swallows space; check with your printer.' },
      { q: 'A 6-column grid is useful because it…', options: ['Forces 6 text columns', 'Can hold 1, 2, 3 or 6 text columns and many image sizes', 'Prevents images', 'Is the only legal grid'], answer: 1, why: 'Fine grids, used coarsely, give flexibility with consistency.' },
      { q: 'Which Illustrator command divides a rectangle into rows and columns and can add guides?', options: ['Object > Path > Split Into Grid', 'Effect > Distort', 'Object > Blend', 'Type > Area Type Options'], answer: 0, why: 'Split Into Grid with “Add Guides” checked.' },
      { q: 'Cognitive load theory supports grids because…', options: ['Grids look modern', 'Predictable structure reduces unnecessary mental work for readers', 'Grids use fewer fonts', 'They are faster to print'], answer: 1, why: 'Attention goes to content instead of figuring out the layout.' },
      { q: 'A critical view of the grid (e.g. Pater’s “Modernist Men”) asks…', options: ['Which grid is mathematically correct', 'Whose perspective counted as “universal,” and what content the grid excludes', 'How to set gutters', 'Whether to use InDesign'], answer: 1, why: 'Universality claims often hid a narrow perspective.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> “Modernist Men” (~p. 50).</li>
<li><b><i>CAPS LOCK</i>:</b> “The Designer as Engineer” (p. 75), on standardization.</li>
<li><b>Further reading:</b> Josef Müller-Brockmann, <i>Grid Systems in Graphic Design</i>; Timothy Samara, <i>Making and Breaking the Grid</i>.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Did building grids feel freeing or restricting this week? Describe one moment where the grid made a decision easier.', min: 80, max: 250 } }
  ]
};

LESSONS['6-2'] = {
  id: '6-2', module: 6, title: 'Editorial Layout: Pages, Images, Pacing & the Break',
  sub: 'How readers enter a page, how crops tell stories, how a publication breathes, and when to break the grid',
  time: 'about 7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Use the parts of an editorial page (headline, deck, byline, subheads, pull quotes, captions, folios) to create entry points.</li>
<li>Crop and scale images as editorial decisions, and caption them honestly.</li>
<li>Plan pacing across a publication with thumbnails and a flatplan.</li>
<li>Mask and wrap images in Illustrator with clipping masks, Draw Inside and text wrap.</li>
<li>Break the grid deliberately and justify the break.</li>
<li>Consider reading order and accessibility in print and PDF layouts.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · The parts of an editorial page', stage: 'explain', html: `
<div class="tablewrap"><table><tr><th>Element</th><th>Job</th></tr>
<tr><td><b>Headline</b></td><td>Stop the reader; state or tease the story</td></tr>
<tr><td><b>Deck / standfirst</b></td><td>One or two sentences that explain the story and invite reading</td></tr>
<tr><td><b>Byline, credits</b></td><td>Who wrote, photographed, illustrated: credit people</td></tr>
<tr><td><b>Body, subheads</b></td><td>The reading; subheads break long text into steps</td></tr>
<tr><td><b>Pull quote</b></td><td>A second entry point for skimmers; must quote the text accurately</td></tr>
<tr><td><b>Captions</b></td><td>Often the most-read text after headlines; say what the image shows and who took it</td></tr>
<tr><td><b>Folios, running heads</b></td><td>Page numbers and section names for navigation</td></tr>
<tr><td><b>Sidebars, boxes</b></td><td>Related information (how to join, dates, definitions)</td></tr></table></div>
<p>Readers rarely start at the top-left and read straight through. They scan headline → image → caption → deck → pull quote, then decide. Design several <b>entry points</b> so each kind of reader finds a way in, and make the hierarchy (Lesson 1.2) tell them what matters most.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Images: crop, scale, honesty', stage: 'demonstrate', html: `
<p>Cropping is not only fitting an image into a module. It decides what the reader believes happened. This scene is an original illustration; try the presets:</p>
<div data-demo="crop"></div>
<ul><li><b>Scale creates hierarchy.</b> One large image and several small ones reads clearly; many equal images read as a catalog.</li>
<li><b>Bleed</b> (running off the page edge) makes an image feel expansive and immersive. Extend images 0.125 in past the trim.</li>
<li><b>Direction:</b> faces and movement pointing into the page keep the eye in the spread (Module 1 directional forces).</li>
<li><b>Honest captions:</b> what, who, where, when, credit. If a crop dramatizes, the caption should not add to the distortion. Pater’s “Misinformation Graphics” (~p. 164) shows how layout choices mislead.</li>
<li><b>Consent and dignity:</b> in community publications, ask people before publishing their photos, and avoid crops that make people look like props.</li></ul>` },

    { id: 'lec3', title: 'Lecture 3 · Pacing a publication', stage: 'demonstrate', html: `
<p>A publication is read in time, like a film. Editors plan the sequence of spreads before anyone designs a page, using <b>thumbnails</b> (tiny sketches) and a <b>flatplan</b> (a map of every page).</p>
<div data-demo="flatplan"></div>
<ul><li><b>Alternate intensity:</b> loud spreads (big images, openers) feel louder next to quiet ones.</li>
<li><b>Mark the start of the main story</b> with an opener that breaks the rhythm.</li>
<li><b>Give pauses:</b> a full-page quote, white space, or one image.</li>
<li><b>Keep a system:</b> folios, running heads and the grid stay consistent so variety reads as intent, not chaos.</li></ul>` },

    { id: 'lec4', title: 'Lecture 4 · Breaking the grid, and reading order', stage: 'critique', html: `
<h3>A break is only visible against order</h3>
<p>Breaking the grid works when the rest of the layout is consistent. A good break has a reason tied to content: an image that bursts across the gutter because the story is about crossing a boundary; a headline that runs over the image because the speaker is interrupting. Postmodern editorial design (<i>Ray Gun</i>, 1990s) broke everything; that worked as a statement about one culture, and it is hard to read for most purposes.</p>
<ul><li><b>Break one thing</b>, strongly, and keep everything else on the grid.</li>
<li><b>Justify it in one sentence</b> that refers to the content. If you can’t, it’s decoration.</li></ul>
<h3>Reading order and access</h3>
<ul><li>Complex layouts can confuse screen readers when exported to PDF. Keep a logical reading order, tag PDFs (InDesign handles this better than Illustrator), and write alt text for images.</li>
<li>In print, avoid body text below about 9 pt, very light text on tinted backgrounds, and text set over busy images.</li>
<li>Pater’s “Form Fail” (~p. 173) shows how layout can make information or forms hard to use. The same principles apply to newsletters and flyers.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “too few entry points,” “the crop changes the story,” “the caption overclaims,” “the pacing is flat,” “the break is justified by the content,” “the reading order breaks after the image.”</p></div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>Continue in <code>GD2_M06_L01_Grids</code> or start <code>GD2_M06_L02_Editorial</code> from your .ait template. Use only images you made or have rights to use (your own photos, public-domain or openly licensed images, credited).</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Crops with clipping masks and Draw Inside', yt: 'clipping mask draw inside illustrator', steps: [
          'File &gt; Place (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>P</kbd>) an image. Keep it Linked (check the Links panel) to keep the file small.',
          'Draw a rectangle exactly on a grid module, above the image. Select both → Object &gt; Clipping Mask &gt; Make (<kbd>Ctrl</kbd>+<kbd>7</kbd>).',
          'Double-click to enter isolation mode and move or scale the image inside the frame. Try three crops: context, detail, tight.',
          'Draw Inside: select a shape, press <kbd>Shift</kbd>+<kbd>D</kbd> until Draw Inside is active, then place or paste into it.',
          'Release a mask with <kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>7</kbd>. Avoid Object &gt; Crop Image for editorial work; it discards pixels permanently.'] },
        { id: 'B', title: 'Lab B · Text wrap and pull quotes', yt: 'text wrap illustrator pull quote', steps: [
          'Put an image above a text frame in stacking order. Object &gt; Text Wrap &gt; Make, then Text Wrap Options: Offset = one line of leading.',
          'Check the wrapped lines: no single words stranded beside the image.',
          'Make a pull quote: copy an exact sentence from the text, set it in a contrasting size or weight, span two columns, and wrap text around it.',
          'Credit line: set image credits in the Caption style, close to the image.'] },
        { id: 'C', title: 'Lab C · Thumbnails and flatplan', yt: 'magazine flatplan thumbnail sketches', steps: [
          'New document with 16 small artboards (e.g. 1.7 × 2.2 in). Artboards panel → Rearrange All: 2 columns per row to show spreads.',
          'Sketch each page with gray blocks: images, headline, text.',
          'Label each spread: cover, opener, text, image-led, breather, listings.',
          'Check pacing: no three quiet spreads in a row unless the content demands it.'] },
        { id: 'D', title: 'Lab D · Break one thing, then export', yt: 'illustrator export pdf multiple artboards', steps: [
          'Duplicate your best spread. Make one deliberate break: an image crossing the gutter, a headline crossing a column, a rotated element.',
          'Write the one-sentence justification on a note layer.',
          'File &gt; Save a Copy as PDF: Adobe PDF preset “High Quality Print,” all artboards, marks and bleeds as needed.',
          'Open the PDF and check reading order for text frames (the order you created them often controls it). Note anything a screen reader might read out of order.'] }
      ] },

    { id: 'assign', title: 'Main assignment 6.2 · The Maple Street Bulletin', stage: 'independent', type: 'assignment', assignment: {
      id: 'a62',
      brief: `<p>This assignment includes Week 6 core exercise 3 (Part D).</p>
<p>Client (fictional, continuing from Modules 4 and 5): the <b>Maple Street Tenants Association</b> wants a 16-page printed bulletin (5.5 × 8.5 in pages) for members, many of whom don’t use social media.</p>
<p><b>Part A: flatplan.</b> Thumbnails of all 16 pages with content labels: cover; welcome; feature story; repair-request how-to; Fix-It Saturday listings; member voices; calendar; back cover with contacts.</p>
<p><b>Part B: designed pages.</b> The cover and two spreads: the feature opener spread and one information spread (how-to or listings). Use your grid, baseline, paragraph styles and the Module 5 palette.</p>
<p><b>Part C: images and captions.</b> At least three images (your own, or properly licensed and credited). Show two different crops of one image with a caption for each, and explain which you chose and why.</p>
<p><b>Part D: one break.</b> One deliberate grid break with a 50-word justification (core exercise 3).</p>`,
      checklist: ['Flatplan of 16 pages with varied pacing', 'Cover + feature spread + information spread', 'Grid and baseline consistent across pages', 'Paragraph styles for every text level', 'Images credited; two crops compared with captions', 'One justified grid break (50 words)', 'Folios and running heads', 'Body text at least 9 pt with sufficient contrast', 'PDF exported with bleed', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Grid system & consistency', pts: 20 },
        { name: 'Hierarchy & entry points', pts: 20 },
        { name: 'Image use, cropping & captions', pts: 15, desc: 'Crops serve the story; captions are honest and credited.' },
        { name: 'Pacing (flatplan)', pts: 10 },
        { name: 'Typography & readability', pts: 15 },
        { name: 'Grid break justification', pts: 10 },
        { name: 'Production', pts: 10, desc: 'Bleed, PDF, linked images, styles.' }
      ],
      reflect: { prompt: 'Reflection (150–250 words): how did designing for members who don’t use social media change your choices about type size, density and pacing?', min: 150, max: 250 },
      hints: `<ul><li>Build the bulletin in InDesign (see the InDesign laboratory in Lessons 6.1 and 6.2); make artwork in Illustrator and place it.</li>
<li>A 5.5 × 8.5 in page is small: two columns at most for body text; one is often better.</li>
<li>Information pages (how-to, listings) need the most structure and the least decoration.</li>
<li>Write real headlines and captions. Placeholder text hides hierarchy problems.</li>
<li>Print and fold a dummy to check page order and the inside margin.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q62', questions: [
      { q: 'A deck (standfirst) is…', options: ['The page number', 'A short summary under the headline that invites reading', 'A sidebar', 'The image credit'], answer: 1, why: 'It explains the story in one or two sentences.' },
      { q: 'Why design several entry points on a page?', options: ['To fill space', 'Readers scan and enter at different points: headline, image, caption, pull quote', 'Printers require it', 'To reduce text'], answer: 1, why: 'Different readers need different ways in.' },
      { q: 'A tight crop on a small group can make it look like a huge crowd. The designer’s responsibility is to…', options: ['Use the most dramatic crop', 'Keep headline and caption true to the whole scene, or show context', 'Never crop', 'Add more people'], answer: 1, why: 'Crops are editorial decisions with ethical weight.' },
      { q: 'A flatplan is…', options: ['A paper size', 'A map of every page in a publication used to plan content and pacing', 'A type of grid', 'An export setting'], answer: 1, why: 'Plan the sequence before designing pages.' },
      { q: 'Which shortcut makes a clipping mask?', options: ['Ctrl+7', 'Ctrl+8', 'Ctrl+G', 'Shift+Ctrl+O'], answer: 0, why: 'Object > Clipping Mask > Make (Ctrl+7); release with Alt+Ctrl+7.' },
      { q: 'For text wrap to work in Illustrator, the image must be…', options: ['Embedded', 'Above the text in stacking order', 'Grayscale', 'A clipping mask'], answer: 1, why: 'Object > Text Wrap > Make applies to objects above the text.' },
      { q: 'A strong grid break…', options: ['Happens on every page', 'Is one deliberate break, justified by the content, against an otherwise consistent grid', 'Removes the grid entirely', 'Is random'], answer: 1, why: 'A break is only legible against order.' },
      { q: 'Images that bleed should extend past the trim by about…', options: ['0 in', '0.125 in', '1 in', 'Half the margin'], answer: 1, why: 'A standard 0.125 in (1/8 in, about 3 mm) bleed covers trimming variation.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> Information Graphics section: “Misinformation Graphics” (~p. 164), “Architecture of Choice” (~p. 170), “Form Fail” (~p. 173).</li>
<li><b><i>Signs of Change</i>:</b> look for movement newspapers and bulletins; note how they handle dense text, images and calls to action.</li>
<li><b>Costanza-Chock, <i>Design Justice</i>:</b> revisit the principles on community-led design as you plan a members’ bulletin.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Describe one crop or caption decision this week where you chose honesty over drama, or drama over honesty. Would you make the same choice again?', min: 80, max: 250 } }
  ]
};
