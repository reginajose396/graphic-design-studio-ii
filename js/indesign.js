/* InDesign labs: where multi-page layout, fine typesetting and accessible PDF export belong.
   Illustrator stays the core tool; these sections are added to Modules 3, 6 and 11 and to Project 2. */
'use strict';

const ID_NOTE = `<div class="callout"><p><b>InDesign, not Illustrator.</b> Shortcuts are for InDesign on Windows. Illustrator stays the drawing tool: make logos, icons and illustrations there and <i>place</i> them in InDesign as linked files.</p></div>`;
function addAfterLabs(lid, section) {
  const secs = LESSONS[lid].sections, i = secs.findIndex(s => s.id === 'labs');
  secs.splice(i + 1, 0, section);
}

/* Module 3 · Lesson 3.2 (optional): InDesign’s typesetting controls */
addAfterLabs('3-2', {
  id: 'indesign', title: 'InDesign laboratory (optional) · Fine typesetting', stage: 'guided', type: 'labs', optional: true,
  html: `<p>Optional this week; you will use InDesign properly in Module 6. It is worth seeing now because InDesign’s paragraph engine does things Illustrator can’t, and it makes the Module 3 ideas about typographic color concrete.</p>${ID_NOTE}`,
  labs: [
    { id: 'E', app: 'InDesign', title: 'Lab E · InDesign: the paragraph engine', yt: 'paragraph composer justification hyphenation settings', steps: [
      'New document (<kbd>Ctrl</kbd>+<kbd>N</kbd>): Letter, 1 page, uncheck Facing Pages. Draw a text frame with the Type tool (<kbd>T</kbd>) and fill it with your own text, or Type &gt; Fill with Placeholder Text for testing only.',
      'Set body text 10/14 pt in a serif. Justify it (Paragraph panel, <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>).',
      'Paragraph panel menu: compare <b>Adobe Single-line Composer</b> with <b>Adobe Paragraph Composer</b>. The Paragraph Composer considers the whole paragraph when breaking lines, so word spacing evens out.',
      'Paragraph panel menu → Justification (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>J</kbd>): set Word Spacing min/desired/max to 85/100/120% and Letter Spacing to −2/0/2%. Edit &gt; Preferences &gt; Composition → check <b>H&amp;J Violations</b> to highlight loose lines.',
      'Paragraph panel menu → Hyphenation: words longer than 6 letters, after first 3 / before last 3, limit 2 hyphens in a row. Compare with hyphenation off.',
      'Select the frame → Type &gt; Story → <b>Optical Margin Alignment</b> (set to your text size). Punctuation hangs slightly outside the edge so the margin looks straight.',
      'Squint at the block in each version. Which has the most even typographic color (Lesson 3.2, Lecture 4)?'] }
  ]
});

/* Module 6 · Lesson 6.1: document setup, parent pages, baseline grid, styles */
addAfterLabs('6-1', {
  id: 'indesign', title: 'InDesign laboratory · Multi-page grid system', stage: 'guided', type: 'labs',
  html: `<p>This is where your grid becomes a real multi-page system. You will rebuild the Lesson 6.1 grid in InDesign with a true baseline grid, parent pages and styles. You will use this file in Lesson 6.2, Project 2 and the Maple Street Bulletin.</p>${ID_NOTE}`,
  labs: [
    { id: 'E', app: 'InDesign', title: 'Lab E · InDesign: document, margins, columns and baseline grid', yt: 'new document margins columns baseline grid', steps: [
      'File &gt; New &gt; Document (<kbd>Ctrl</kbd>+<kbd>N</kbd>): Letter, 8 pages, <b>Facing Pages</b> on, <b>Primary Text Frame</b> on. Set Columns and Gutter, and Margins (Inside/Outside/Top/Bottom) to your Lesson 6.1 values. Bleed: 0.125 in on all sides.',
      'Change them later with Layout &gt; Margins and Columns (applies to selected pages or parent pages).',
      'Edit &gt; Preferences &gt; Grids: Baseline Grid Start = your top margin (Relative to: Top Margin), Increment Every = your body leading (e.g. 13 pt).',
      'View &gt; Grids &amp; Guides &gt; Show Baseline Grid (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>\'</kbd>).',
      'Add rows if you want modules: Layout &gt; Create Guides → Rows, gutter = one line, Fit Guides to Margins.',
      'Save as <code>GD2_M06_Bulletin.indd</code>.'] },
    { id: 'F', app: 'InDesign', title: 'Lab F · InDesign: parent pages, styles and threading', yt: 'parent pages page numbers paragraph styles threading', steps: [
      'Pages panel (<kbd>F12</kbd>): double-click the A-Parent spread. Add a folio: draw a text frame at the bottom outside corner, then Type &gt; Insert Special Character &gt; Markers &gt; Current Page Number (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>N</kbd>). Add a running head.',
      'Paragraph Styles panel (<kbd>F11</kbd>): create Body (10/13 pt, Align to Baseline Grid on in Indents and Spacing), Subhead (space above = one line), Caption, Pull Quote, Headline. Use “Based On” so Body changes cascade.',
      'Character Styles (<kbd>Shift</kbd>+<kbd>F11</kbd>): Emphasis, Small Caps label.',
      'Place text (<kbd>Ctrl</kbd>+<kbd>D</kbd>). With the loaded cursor, <kbd>Shift</kbd>-click in the primary text frame to autoflow and add pages as needed. Use the out port to thread frames manually.',
      'Text Frame Options (<kbd>Ctrl</kbd>+<kbd>B</kbd>): set columns, Balance Columns, and First Baseline Offset = Leading so the first line sits on the grid.',
      'Edit text without layout distraction in the Story Editor (<kbd>Ctrl</kbd>+<kbd>Y</kbd>).'] },
    { id: 'G', app: 'InDesign', title: 'Lab G · InDesign: placing Illustrator artwork', yt: 'place illustrator file linked edit original', steps: [
      'File &gt; Place (<kbd>Ctrl</kbd>+<kbd>D</kbd>) an .ai file from Modules 4–5 with Show Import Options checked; choose the artboard and Crop to Art or Bounding Box.',
      'Links panel (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>D</kbd>): the file is linked, not embedded. <kbd>Alt</kbd>-double-click it to Edit Original in Illustrator; save there and InDesign updates.',
      'Object &gt; Object Layer Options lets you show or hide layers of a placed .ai file (e.g. a version without notes).',
      'Never paste Illustrator artwork as editable shapes into InDesign for final work; linked files stay editable and sharp.'] }
  ]
});

/* Module 6 · Lesson 6.2: images, wrap, object styles, preflight, package, PDF */
addAfterLabs('6-2', {
  id: 'indesign', title: 'InDesign laboratory · Building and outputting the publication', stage: 'guided', type: 'labs',
  html: `<p>Build the Maple Street Bulletin (assignment 6.2) in InDesign using your Lesson 6.1 file. InDesign is the recommended tool for the assignment and required for Project 2.</p>${ID_NOTE}`,
  labs: [
    { id: 'E', app: 'InDesign', title: 'Lab E · InDesign: image frames, fitting and text wrap', yt: 'frame fitting text wrap object styles', steps: [
      'Draw a frame on your grid with the Rectangle Frame tool (<kbd>F</kbd>), then Place (<kbd>Ctrl</kbd>+<kbd>D</kbd>) an image into it.',
      'Fitting: Fill Frame Proportionally (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>C</kbd>) or Fit Content Proportionally (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>E</kbd>). Click the content grabber (circle) to move the image inside the frame: this is your crop.',
      'Make the frame’s height a whole number of baseline units so text after it stays on the grid.',
      'Text Wrap panel (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>W</kbd>): Wrap around bounding box, offset = one line.',
      'Object Styles (<kbd>Ctrl</kbd>+<kbd>F7</kbd>): save “Photo + wrap” and “Pull quote box” so every instance matches.',
      'Span a headline across columns: Paragraph panel menu → Span Columns.'] },
    { id: 'F', app: 'InDesign', title: 'Lab F · InDesign: preflight, package and PDF', yt: 'preflight package export pdf bleed', steps: [
      'Watch the Preflight indicator at the bottom of the window (green/red). Window &gt; Output &gt; Preflight lists missing fonts, missing links and overset text.',
      'File &gt; Package (<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>P</kbd>): collects the .indd, fonts (where licenses allow) and linked images into one folder. This is how you hand files to a printer or another designer.',
      'File &gt; Export (<kbd>Ctrl</kbd>+<kbd>E</kbd>) → Adobe PDF (Print), preset “High Quality Print” or your printer’s preset. Marks and Bleeds: Crop Marks and Use Document Bleed Settings.',
      'Export a second PDF as Spreads for screen review.',
      'Print a dummy at 100%, fold it, and check the page order and inside margins.'] }
  ]
});

/* Module 11 · Lesson 11.1: accessible PDFs and bilingual setup in InDesign */
addAfterLabs('11-1', {
  id: 'indesign', title: 'InDesign laboratory · Tagged PDFs and bilingual typesetting', stage: 'guided', type: 'labs',
  html: `<p>Many community materials end up as PDFs on websites and in email. A PDF exported without structure is hard or impossible to use with a screen reader. InDesign can build that structure in. Use your bilingual flyer from Assignment 11.1.</p>${ID_NOTE}`,
  labs: [
    { id: 'E', app: 'InDesign', title: 'Lab E · InDesign: language styles, tags, alt text and reading order', yt: 'accessible pdf export tags alt text articles panel', steps: [
      'Language: in each paragraph style, Advanced Character Formats → Language (e.g. English: USA, Spanish). This sets correct hyphenation and tells screen readers which language to speak. Make separate styles for each language of a bilingual flyer.',
      'Tags from styles: Paragraph Style Options → Export Tagging. Map Headline to H1, Subhead to H2, Body to P, so the PDF has real headings.',
      'Alt text: select an image → Object &gt; Object Export Options → Alt Text. Write what the image communicates, not just “photo.” Mark purely decorative items as Artifact (Tagged PDF tab).',
      'Reading order: Window &gt; Articles. Drag frames into the Articles panel in the order they should be read, and check “Use for Reading Order in Tagged PDF.”',
      'Document title: File &gt; File Info → Title. In the PDF export dialog, Advanced → Display Title: Document Title.',
      'Export: File &gt; Export → Adobe PDF (Interactive or Print) with <b>Create Tagged PDF</b> checked, and Bookmarks on if you have headings.',
      'Check: if you have Acrobat Pro, run Tools → Accessibility → Accessibility Check, and fix what it reports. Otherwise, open the PDF, select all text and paste it into a plain text editor: the order you see is roughly the order a screen reader will read.'] }
  ]
});

/* Project 2: Illustrator-to-InDesign workflow */
(() => {
  const p = PROJECTS.find(x => x.id === 'p2');
  p.indesign = {
    title: 'Workflow: Illustrator + InDesign',
    yt: 'magazine layout workflow package',
    intro: `<p>Use each program for what it does best. <b>Illustrator:</b> cover lettering, illustrations, icons, infographics, logo. <b>InDesign:</b> pages, grid, text, styles, images, page numbers and output. Build from the Lesson 6.1 and 6.2 InDesign labs.</p>`,
    steps: [
      'Folder structure: <code>/Links</code> (images and .ai files), <code>/Fonts</code> (licensed only), <code>/Exports</code>, one .indd file.',
      'Set up the InDesign document from your Module 6 file: facing pages, margins, columns, baseline grid, parent pages with folios and running heads.',
      'Define all paragraph, character and object styles before laying out pages. No local overrides in the final file (a “+” beside a style name means an override).',
      'Make artwork in Illustrator on named artboards; place it in InDesign as linked files. Edit with Edit Original.',
      'Flatplan the 8 pages first (Lesson 6.2), then build pages in order of difficulty: the cover and opener spread first.',
      'Check Preflight for errors, overset text and missing links; check images are at least 300 ppi at their placed size for print (Links panel → Effective PPI).',
      'File &gt; Package for submission. Export a print PDF with bleed and crop marks, and a spreads PDF for screen review.',
      'Optional: export a tagged, accessible PDF (Lesson 11.1, InDesign Lab E) for the online version.']
  };
})();
