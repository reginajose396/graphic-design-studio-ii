/* Module 3 — Typography Fundamentals: two full lessons */
'use strict';

LESSONS['3-1'] = {
  id: '3-1', module: 3, title: 'Anatomy, Classification & Choosing Type',
  sub: 'How letters are built, how typefaces are grouped, and how to choose and pair them with reasons',
  time: 'about 6 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Name and locate at least 20 parts of letterform anatomy.</li>
<li>Read a typeface’s construction (stress, contrast, terminals, x-height) and place it in a classification.</li>
<li>Choose typefaces for a purpose using structural criteria, not mood alone.</li>
<li>Pair typefaces by contrast of role and harmony of structure.</li>
<li>Explain typographic connotation, and recognize when it becomes stereotype.</li>
<li>Understand basic font licensing and use fonts legally.</li></ul>
` },

    { id: 'lec1', title: 'Lecture 1 · Anatomy', stage: 'demonstrate', html: `
<p>Type designers draw letters on a shared set of horizontal lines. These lines are the first thing to compare when choosing type, because they decide how big a font <i>looks</i> at a given point size.</p>
<div data-demo="anatomy"></div>
<div class="tablewrap"><table><tr><th>Group</th><th>Terms</th></tr>
<tr><td>Vertical metrics</td><td>baseline, x-height, cap height, ascender, descender, overshoot</td></tr>
<tr><td>Strokes</td><td>stem (main vertical), bar / crossbar (A, H, e), arm (E, T), leg (K, R), spine (S), shoulder (n, h), diagonal (V, W)</td></tr>
<tr><td>Spaces</td><td>counter (enclosed or partly enclosed space), bowl (curved stroke enclosing a counter: b, d, o), aperture (opening of a partly closed counter: c, e, a)</td></tr>
<tr><td>Endings</td><td>serif (bracketed, unbracketed, slab, hairline), terminal (end of a stroke without serif: ball, teardrop, sheared), spur, beak</td></tr>
<tr><td>Details</td><td>ear (g, r), link and loop (double-story g), tail (Q, y), apex (top of A), vertex (bottom of V), ligature (fi, fl)</td></tr></table></div>
<h3>Why anatomy matters for decisions</h3>
<ul><li><b>Large x-height</b> → reads bigger, survives screens and small sizes. Matthew Carter’s Georgia and Verdana (1996) were drawn for low-resolution screens with large x-heights and open apertures.</li>
<li><b>Open apertures</b> (c, e, a) → better legibility at small sizes and for low-vision readers; closed apertures look tighter and more formal.</li>
<li><b>Distinct I / l / 1 and O / 0</b> → essential for signage, forms, codes and accessibility.</li>
<li><b>Hairlines and fine serifs</b> → elegant large, fragile small.</li></ul>` },

    { id: 'lec2', title: 'Lecture 2 · Classification', stage: 'demonstrate', html: `
<p>Classification systems group typefaces by historical construction. The Vox system (Maximilien Vox, 1954), later adapted by ATypI, is the basis of most current schemes. Here is a working version:</p>
<div class="tablewrap"><table><tr><th>Class</th><th>Construction clues</th><th>Origins</th></tr>
<tr><td>Humanist / Venetian</td><td>Diagonal stress, low contrast, slanted bar on e</td><td>15th-century Venice, pen-based</td></tr>
<tr><td>Garalde (old style)</td><td>Diagonal stress, moderate contrast, bracketed serifs</td><td>16th–17th c. (Garamond, Aldine)</td></tr>
<tr><td>Transitional</td><td>Near-vertical stress, higher contrast, sharper serifs</td><td>18th c. (Baskerville)</td></tr>
<tr><td>Didone (modern)</td><td>Vertical stress, extreme contrast, hairline serifs, ball terminals</td><td>Late 18th–19th c. (Bodoni, Didot)</td></tr>
<tr><td>Slab serif</td><td>Heavy, low-contrast rectangular serifs</td><td>19th-c. advertising</td></tr>
<tr><td>Grotesque</td><td>Early sans; some contrast, quirky details</td><td>19th c.</td></tr>
<tr><td>Neo-grotesque</td><td>Uniform, closed apertures, horizontal terminals</td><td>1950s (Helvetica, Univers)</td></tr>
<tr><td>Geometric sans</td><td>Built from circles and straight lines; single-story a</td><td>1920s (Futura)</td></tr>
<tr><td>Humanist sans</td><td>Pen-influenced proportions, open apertures, slight modulation</td><td>Gill Sans (1928), Frutiger (1970s)</td></tr>
<tr><td>Script, blackletter, display, monospace</td><td>Varied</td><td>Varied</td></tr></table></div>
<p>The key clues are <b>stress</b> (the axis through the thinnest parts of round letters) and <b>contrast</b> (thick vs thin). Build an “o” and watch the classification change:</p>
<div data-demo="stress"></div>
<div class="callout warn"><p><b>Classification is Latin-centric and simplified.</b> Arabic, Devanagari, Chinese and other scripts have their own structures and histories. Pater’s “Tales of the Scripts,” “Alphabets and Abjads” and “Arabic-Latin Type Design” are good introductions. Many contemporary typefaces deliberately mix categories.</p></div>` },

    { id: 'lec3', title: 'Lecture 3 · Choosing and pairing type', stage: 'explain', html: `
<h3>Start with use, not mood</h3>
<ol><li><b>Reading mode:</b> continuous reading (books, articles), scanning (forms, menus, signage), or display (posters, headlines)?</li>
<li><b>Size and medium:</b> small text on phones needs large x-height and open apertures; a 3 m banner can use a hairline Didone.</li>
<li><b>Language support:</b> accents, other scripts, numerals, symbols. A bilingual flyer (Module 11) fails if the Spanish accents are missing or mismatched.</li>
<li><b>Family depth:</b> do you need italics, multiple weights, small caps, tabular figures?</li>
<li><b>Voice:</b> only now, what should it feel like? And what associations does the face carry for <i>this</i> audience?</li></ol>
<h3>Pairing</h3>
<ul><li><b>Contrast of role, harmony of structure.</b> Pair faces that are clearly different in job (display vs text) but share something structural: similar x-height, proportions or stress.</li>
<li><b>One family can be enough.</b> A superfamily (sans + serif + mono drawn together) or a single family with many weights is often stronger than two unrelated faces.</li>
<li><b>Avoid near-misses.</b> Two similar sans serifs look like a mistake; two decorative faces fight.</li>
<li><b>Test with real copy</b>, at real sizes, in real formats.</li></ul>
<h3>Licensing (professional practice)</h3>
<p>Fonts are software with licenses. Desktop, web, app and logo use can each need different rights. Adobe Fonts included with Creative Cloud cover many uses but have conditions; check Adobe’s current terms for logos and client work. Open-licensed fonts (e.g. many on Google Fonts under the SIL Open Font License) allow broad use. Always check the specific license before handing a font-based logo to a client.</p>` },

    { id: 'lec4', title: 'Lecture 4 · Voice, connotation and stereotype', stage: 'explain', html: `
<p>Typefaces carry <b>connotations</b>, associations learned from where we’ve seen them. A Didone suggests fashion magazines because fashion magazines used Didones. That is history, not essence.</p>
<ul><li><b>Useful:</b> connotation lets you set tone quickly and align a brand with a genre.</li>
<li><b>Risky:</b> connotations can be gendered (“feminine scripts,” “masculine slabs”) or ethnic (“chop-suey” lettering for anything Chinese, faux-“tribal” type). <i>Extra Bold</i>’s “Typographic Binaries” (p. 64) and Pater’s “Ethnic Typography” examine how these stereotypes work.</li>
<li><b>Generative:</b> type designers such as Tré Seals (Vocal Type; featured in <i>Extra Bold</i>, p. 76) design typefaces based on lettering from civil rights and protest movements. Typography can recover histories, not only repeat stereotypes.</li></ul>
<div class="callout"><p><b>Critique vocabulary:</b> “structurally mismatched pairing,” “x-height mismatch,” “closed apertures compromise legibility at this size,” “the connotation contradicts the message,” “typographic stereotype.”</p></div>` },

    { id: 'studies', title: 'Professional design studies', stage: 'explain', html: `
<p>For each, find one typeface or project and note: its class, its x-height, its intended use, and one structural decision that serves that use.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Type design · Switzerland/France</p><h3>Adrian Frutiger</h3><p>Univers (1957), a systematically numbered family of weights and widths, and Frutiger (from 1970s airport signage), a humanist sans built for legibility at a distance.</p></div>
<div class="card"><p class="eyebrow">Type design · UK/USA</p><h3>Matthew Carter</h3><p>Georgia and Verdana (1996), designed for screen legibility. Compare their x-heights in the anatomy demo.</p></div>
<div class="card"><p class="eyebrow">Type design · USA</p><h3>Zuzana Licko (Emigre)</h3><p>Early digital bitmap fonts and the 1980s–90s legibility debates (see Module 4 theory).</p></div>
<div class="card"><p class="eyebrow">Type design · USA</p><h3>Tré Seals (Vocal Type)</h3><p>Typefaces drawn from the lettering of social movements, centering designers and histories of color. See <i>Extra Bold</i>, p. 76.</p></div>
</div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M03_L01_TypeAnatomy</code> · Tabloid (11 × 17 in) landscape · 3 artboards. Panels: Character (<kbd>Ctrl</kbd>+<kbd>T</kbd>), Paragraph (<kbd>Alt</kbd>+<kbd>Ctrl</kbd>+<kbd>T</kbd>), Glyphs (Type &gt; Glyphs), Character Styles.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Anatomy specimen with metric guides', yt: 'type anatomy guides baseline x-height', steps: [
          'Type tool (<kbd>T</kbd>): click once for point type and type “Hamburgefonstiv” at 200 pt in a serif.',
          'Show rulers (<kbd>Ctrl</kbd>+<kbd>R</kbd>) and drag horizontal guides to the baseline, x-height, cap height, ascender and descender. Zoom to 400%+ for accuracy.',
          'Duplicate the text, hide the original, and Type &gt; Create Outlines (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>O</kbd>). Inspect stems, bowls and serifs in Outline mode (<kbd>Ctrl</kbd>+<kbd>Y</kbd>).',
          'Add labels with 1 pt leader lines (Line tool <kbd>\\</kbd>) for 20 terms. Use a small sans at 9 pt for labels.',
          'Repeat on a second artboard with a sans serif. Compare x-height ratios.'] },
        { id: 'B', title: 'Lab B · Glyphs and OpenType features', yt: 'glyphs panel opentype features ligatures', steps: [
          'Open Type &gt; Glyphs. Set “Show” to Alternates for Selection, select a letter, and see what alternates the font offers.',
          'Window &gt; Type &gt; OpenType: toggle standard ligatures, discretionary ligatures, oldstyle vs lining figures, small caps (if available).',
          'Set “1234567890” in lining and oldstyle figures. Which suits running text, which tables?',
          'Note which of your available fonts include accented characters for Spanish (á é í ó ú ñ ¿ ¡). You’ll need this in Module 11.'] },
        { id: 'C', title: 'Lab C · Pairing tests with character styles', yt: 'character styles paragraph styles illustrator', steps: [
          'Set a headline, a subhead and two short paragraphs.',
          'Create Character Styles (Window &gt; Type &gt; Character Styles → New) named H1, H2, Body.',
          'Duplicate the artboard three times. On each, change only the style definitions to test a pairing: (1) one superfamily, (2) serif display + sans text, (3) sans display + serif text.',
          'Match x-heights visually by adjusting the text size of one face (e.g. 10 pt serif next to 9.5 pt sans).',
          'Squint test each version. Write one sentence on why one pairing works best for the content.'] }
      ] },

    { id: 'assign', title: 'Main assignment 3.1 · Type Specimen & Anatomy Sheet', stage: 'independent', type: 'assignment', assignment: {
      id: 'a31',
      brief: `<p>This assignment extends Week 3 core exercise 1.</p>
<p><b>Part A: anatomy sheet (11 × 17 in).</b> “Hamburgefonstiv” in one serif and one sans, at least 150 pt, with metric guides and 20 labeled anatomy terms.</p>
<p><b>Part B: type specimen (11 × 17 in).</b> Choose one typeface family available to you. Design a specimen poster showing: name and designer; date and foundry; classification with evidence (stress, contrast, terminals, x-height ratio); the full character set or a key subset; a waterfall of sizes (72 → 8 pt); weights and styles; three suggested uses with reasons; and a short note on its connotations and how they might differ across audiences.</p>
<p><b>Research honestly:</b> cite where your history comes from (the foundry’s site, a type history book). Don’t invent dates.</p>`,
      checklist: ['Anatomy sheet: two faces, metric guides, 20 labeled terms', 'Specimen: name, designer, foundry, date (with sources)', 'Classification argued from construction evidence', 'Waterfall 72 → 8 pt', 'Weights/styles shown', 'Three uses with reasons; connotation note', 'Font license checked and noted', 'Self-assessed with rubric; revised once after critique'],
      rubric: [
        { name: 'Anatomical accuracy', pts: 20 },
        { name: 'Classification reasoning', pts: 15, desc: 'Evidence from stress, contrast, terminals, x-height.' },
        { name: 'Typographic hierarchy & layout', pts: 25, desc: 'The specimen is itself well-designed.' },
        { name: 'Research & citation', pts: 15 },
        { name: 'Use & connotation analysis', pts: 10 },
        { name: 'Technical execution', pts: 10 },
        { name: 'Presentation', pts: 5 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): what did studying one typeface closely teach you about choosing type?', min: 150, max: 250 },
      hints: `<ul><li>Look at real foundry specimens (many foundries publish PDF specimens) for structure, but design your own.</li>
<li>A waterfall shows where a face starts to fail. Note the size where details close up.</li>
<li>Your specimen’s own layout should use a grid and a clear three-level hierarchy (Lesson 1.2).</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q31', questions: [
      { q: 'Why does a typeface with a large x-height look bigger at the same point size?', options: ['Its cap height is larger', 'Lowercase letters, which make up most text, occupy more of the em', 'It has more weight', 'It is a sans serif'], answer: 1, why: 'Point size measures the em; x-height decides how much of it lowercase letters fill.' },
      { q: 'Stress refers to…', options: ['Letter weight', 'The axis through the thinnest parts of round letters', 'Tracking', 'Serif shape'], answer: 1, why: 'Diagonal stress points to pen origins; vertical stress to later, engraved forms.' },
      { q: 'Vertical stress, extreme contrast and hairline serifs indicate…', options: ['Humanist', 'Garalde', 'Didone', 'Geometric sans'], answer: 2, why: 'Didone / modern (Bodoni, Didot).' },
      { q: 'An aperture is…', options: ['The hole in an o', 'The opening of a partly enclosed counter, as in c or e', 'The top of an A', 'A ligature'], answer: 1, why: 'Open apertures aid legibility at small sizes.' },
      { q: 'A strong pairing principle is…', options: ['Two similar sans serifs', 'Contrast of role, harmony of structure', 'Always serif + script', 'Never more than one weight'], answer: 1, why: 'Different jobs, shared proportions or x-height.' },
      { q: 'Before using a font in a client logo you should…', options: ['Nothing, fonts are free', 'Check the font license for logo/commercial use', 'Convert to outlines and ignore licensing', 'Rename the font'], answer: 1, why: 'Outlining doesn’t remove license obligations.' },
      { q: 'Why is classification described as Latin-centric?', options: ['It was invented in Latin', 'Its categories describe Latin-script history and don’t map onto other scripts', 'It only covers serifs', 'It ignores weight'], answer: 1, why: 'Other scripts have their own structural histories.' },
      { q: 'Which shortcut converts type to outlines?', options: ['Ctrl+8', 'Shift+Ctrl+O', 'Ctrl+T', 'Alt+Ctrl+T'], answer: 1, why: 'Type > Create Outlines (Shift+Ctrl+O). Keep an editable copy.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> Language & Typography section: “Tales of the Scripts” (~p. 10), “Alphabets and Abjads” (~p. 14), “Arabic-Latin Type Design” (~p. 30), “Modernist Men” (~p. 50).</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “Typographic Binaries” (p. 64); Tré Seals (p. 76).</li>
<li><b>Further reading:</b> Ellen Lupton, <i>Thinking with Type</i>; Robert Bringhurst, <i>The Elements of Typographic Style</i>.</li></ul>
<p class="muted">Page numbers are approximate. Check them against your edition.</p>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Name a typeface association you held before this week. Where did it come from? Does it still hold?', min: 80, max: 250 } }
  ]
};

LESSONS['3-2'] = {
  id: '3-2', module: 3, title: 'Spacing: Kerning, Tracking, Leading & the Text Block',
  sub: 'The invisible work: space between letters, words and lines, and the texture of a paragraph',
  time: 'about 6–7 hours',
  sections: [
    { id: 'obj', title: 'Objectives', stage: 'explain', html: `
<ul><li>Kern display type optically, using area rather than distance.</li>
<li>Choose tracking by case, size and purpose.</li>
<li>Set leading and measure for comfortable continuous reading.</li>
<li>Control alignment, rag, hyphenation, widows and orphans.</li>
<li>Judge typographic color (evenness of texture) with the squint test.</li>
<li>Diagnose and correct poorly spaced wordmarks.</li></ul>` },

    { id: 'lec1', title: 'Lecture 1 · Kerning', stage: 'demonstrate', html: `
<p>Kerning is the space between two characters. Two things to add at this level: <b>units</b> and <b>method</b>.</p>
<p><b>Units:</b> Illustrator kerning and tracking use thousandths of an em (1/1000 of the type size). −20 at 100 pt moves the letters 2 pt closer. Because the unit scales with size, a kerned wordmark stays proportionally kerned when you resize it.</p>
<p><b>Auto modes</b> (Character panel): <i>Metrics</i> uses kerning pairs built into the font by its designer. <i>Optical</i> lets Illustrator calculate spacing from letter shapes, which helps with poorly kerned fonts or mixed fonts. <i>0</i> removes all kerning. Display type almost always needs manual adjustment on top.</p>
<div data-demo="kerning"></div>
<h3>Method</h3>
<ol><li><b>Judge area, not distance.</b> Straight–straight pairs (H I, N R) need the most space; round–round (O O) the least; diagonals (A V, T A) need negative kerning because of the wedge of empty space.</li>
<li><b>Work in threes.</b> Adjust a pair while looking at its neighbors. Every change affects the rhythm of the whole word.</li>
<li><b>Set the loosest pair first,</b> then bring the others to match it.</li>
<li><b>Flip it.</b> Upside down or mirrored, you stop reading and see spaces.</li>
<li><b>Step away</b> and check at final size, both large and small.</li></ol>
<p class="muted">Type designers space whole fonts with control strings like “HHOHOO” and “nnonoo.” This is a method associated with Walter Tracy’s writing on letter spacing. It’s the same idea at a larger scale.</p>` },

    { id: 'lec2', title: 'Lecture 2 · Tracking and case', stage: 'explain', html: `
<p><b>Tracking</b> adjusts spacing uniformly across a range.</p>
<div class="tablewrap"><table><tr><th>Situation</th><th>Typical direction</th><th>Why</th></tr>
<tr><td>All caps, small caps</td><td>+ (e.g. +50 to +150)</td><td>Capitals are designed to sit next to lowercase; alone they crowd.</td></tr>
<tr><td>Small text (captions, labels)</td><td>slight +</td><td>Prevents letters from merging at low resolution.</td></tr>
<tr><td>Large display headlines</td><td>slight − (e.g. −10 to −30)</td><td>Default spacing is drawn for text sizes and looks loose when large.</td></tr>
<tr><td>Lowercase body text</td><td>0</td><td>The designer’s spacing is usually right; wide tracking breaks word shapes.</td></tr>
<tr><td>Fitting a line</td><td>avoid</td><td>A stray word alone on the last line of a paragraph. Fix it by editing or adjusting the measure; heavy tracking to pull lines is visible.</td></tr></table></div>
<p>Remember Lesson 1.1’s DESIGN / STUDIO demo: wide-tracked small caps is a classic secondary-level treatment.</p>` },

    { id: 'lec3', title: 'Lecture 3 · Leading, measure and alignment', stage: 'demonstrate', html: `
<p>For continuous reading, three settings work together: <b>size</b>, <b>leading</b> and <b>measure</b> (line length). Change one and the others usually need to follow.</p>
<div data-demo="paragraph"></div>
<ul><li><b>Measure:</b> about 45–75 characters per line is a widely used range for continuous reading (Bringhurst’s <i>Elements of Typographic Style</i> discusses this in detail).</li>
<li><b>Leading:</b> body text commonly sits around 120–150% of the size. Longer measures and larger x-heights need more; display type needs less.</li>
<li><b>Flush left, ragged right</b> is the most robust default. Shape the rag: avoid a regular staircase or deep holes.</li>
<li><b>Justified</b> text needs hyphenation and a reasonable measure, or word spaces stretch into “rivers.”</li>
<li><b>Widows and orphans:</b> a single word on the last line, or a lone line at the top or bottom of a column. Fix by rewriting, adjusting the measure or using a manual break, not by forced tracking.</li></ul>
<h3>In Illustrator</h3>
<p>Area type → Paragraph panel: alignment, indents, space before/after. Panel menu: <b>Adobe Every-line Composer</b> (considers the whole paragraph for better spacing) vs Single-line Composer; Hyphenation settings; Justification (word and letter spacing limits).</p>` },

    { id: 'lec4', title: 'Lecture 4 · Typographic color', stage: 'critique', html: `
<p><b>Typographic color</b> is the overall gray value and evenness of a block of text. It is not hue. Squint: a well-set paragraph is an even gray texture; a poorly set one shows dark clumps (tight spacing, heavy words), white holes (loose justification) or stripes (leading too open).</p>
<p>Color is also a hierarchy tool. A paragraph set lighter and more open recedes; a dense, dark one advances. This connects typography back to visual weight in Module 1.</p>
<div class="callout"><p><b>Critique vocabulary:</b> “uneven typographic color,” “rivers in the justified setting,” “the measure is too long for this leading,” “unkerned diagonal pairs open holes in the wordmark,” “tracking compensates for a copy problem.”</p></div>` },

    { id: 'labs', title: 'Illustrator laboratory', stage: 'guided', type: 'labs', html: `<p>New document <code>GD2_M03_L02_Spacing</code> · Letter portrait · 6 artboards. Check Edit &gt; Preferences &gt; Type: Tracking increment (default 20/1000 em). Set it to 5 or 10 for finer kerning.</p>`,
      labs: [
        { id: 'A', title: 'Lab A · Kern a wordmark', yt: 'kerning logo wordmark optical kerning', steps: [
          'Type a fictional brand name in caps at 150 pt. In the Character panel set Kerning to <b>0</b>, then try Metrics and Optical and note the differences.',
          'Return to 0. Click between two letters with the Type tool and use <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd>. Add <kbd>Ctrl</kbd> for ×5.',
          'Start with the loosest-looking pair; match the others to it. Work in threes.',
          'Rotate a copy 180° (<kbd>R</kbd>, enter 180) and check for holes.',
          'Record your final kerning values in a small table beside the artboard.',
          'Duplicate, hide the original, and Create Outlines for the final logo version.'] },
        { id: 'B', title: 'Lab B · Tracking by case and size', yt: 'tracking all caps letter spacing', steps: [
          'Set the same phrase as: 60 pt lowercase headline; 10 pt all-caps label; 7 pt caption.',
          'Select each line and track (<kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd>, or the Tracking field): try −20 on the headline, +100 on caps, +20 on the caption.',
          'Compare with untracked versions side by side. Write the values that worked.'] },
        { id: 'C', title: 'Lab C · A comfortable text block', yt: 'area type paragraph panel hyphenation justification', steps: [
          'Drag an area-type box and fill it with text (Type &gt; Fill with Placeholder Text, or your own).',
          'Set 10 pt text, leading 14 pt, and adjust the box width to about 60 characters per line (count one line).',
          'Paragraph panel menu → Adobe Every-line Composer. Compare with Single-line Composer on a duplicate.',
          'Make one copy justified with hyphenation off. Find the rivers. Turn hyphenation on (Paragraph panel) and adjust Justification limits.',
          'Fix any widow by adjusting the box width slightly, or with a soft return (<kbd>Shift</kbd>+<kbd>Enter</kbd>).'] },
        { id: 'D', title: 'Lab D · Five-treatment matrix', yt: 'typography layout paragraph styles', steps: [
          'Create one Paragraph Style for body text.',
          'Duplicate the text block onto five artboards.',
          'Vary only one variable group per artboard: (1) classic book, (2) editorial with a large drop-in head, (3) signage, (4) technical/data, (5) expressive.',
          'Label each with its settings (face, size/leading, measure, alignment, tracking).'] }
      ] },

    { id: 'assign', title: 'Main assignment 3.2 · Five Treatments + Five Wordmarks', stage: 'independent', type: 'assignment', assignment: {
      id: 'a32',
      brief: `<p>This assignment combines Week 3 core exercises 2 and 3.</p>
<p><b>Part A: five treatments of one paragraph.</b> Use the 80–100 word paragraph from the Paragraph lab (or your own original text). Set it five ways on 8.5 × 11 in artboards: classic book · editorial · signage · technical/data · expressive. For each, document face, size/leading, measure, alignment, tracking and one sentence of rationale.</p>
<p><b>Part B: fix five wordmarks.</b> Invent five brand names that include difficult pairs (e.g. “AVALON,” “Tryst,” “WAVELY,” “Lotte,” “KAYAK”). Set each unkerned (kerning 0) at 120 pt, then kern optically. Present before/after with your kerning value table.</p>
<p><b>Reflection (150–250 words):</b> which spacing decision had the biggest effect, and why?</p>`,
      checklist: ['Five paragraph treatments with documented settings', 'Each treatment passes the squint test for its purpose', 'Five invented wordmarks with difficult pairs', 'Before (kerning 0) and after versions', 'Kerning value table for each', 'Upside-down check done', 'Reflection written', 'Self-assessed; revised after critique'],
      rubric: [
        { name: 'Kerning quality', pts: 25, desc: 'Even rhythm; diagonal pairs resolved; no holes.' },
        { name: 'Paragraph settings', pts: 25, desc: 'Measure, leading, alignment and color suit each purpose.' },
        { name: 'Range across treatments', pts: 15 },
        { name: 'Documentation & rationale', pts: 15 },
        { name: 'Technical execution', pts: 10 },
        { name: 'Reflection', pts: 10 }
      ],
      reflect: { prompt: 'Reflection (150–250 words): which spacing decision had the biggest effect?', min: 150, max: 250 },
      hints: `<ul><li>“Ty,” “Tr,” “Wa,” “Ya” and “AV” are classic problem pairs.</li>
<li>Lowercase wordmarks often need less kerning than caps but more attention to round–straight pairs.</li>
<li>For signage, think distance: larger x-height, open spacing, short lines, flush left.</li></ul>` } },

    { id: 'quiz', title: 'Knowledge check', stage: 'critique', type: 'quiz', quizId: 'q32', questions: [
      { q: 'Illustrator’s kerning unit is…', options: ['Points', 'Pixels', 'Thousandths of an em', 'Percent of leading'], answer: 2, why: 'Kerning and tracking use 1/1000 em, so they scale with size.' },
      { q: 'Which pair usually needs the most negative kerning?', options: ['H I', 'O O', 'A V', 'n n'], answer: 2, why: 'Diagonals create large wedges of space.' },
      { q: '“Metrics” kerning means…', options: ['Illustrator calculates spacing from shapes', 'The font’s built-in kerning pairs are used', 'No kerning', 'Tracking is applied'], answer: 1, why: 'Optical is calculated; Metrics uses the font’s pair table.' },
      { q: 'All-caps text usually benefits from…', options: ['Negative tracking', 'Positive tracking', 'No change', 'Justification'], answer: 1, why: 'Capitals crowd when set alone.' },
      { q: 'A commonly recommended measure for continuous reading is about…', options: ['15–25 characters', '45–75 characters', '100–120 characters', 'Any length'], answer: 1, why: 'Too short is choppy; too long makes the return sweep hard.' },
      { q: 'Rivers are most likely in…', options: ['Flush-left text', 'Justified text without hyphenation on a short measure', 'All-caps headlines', 'Outlined type'], answer: 1, why: 'Stretched word spaces line up into white channels.' },
      { q: 'Typographic color refers to…', options: ['The hue of the text', 'The overall gray texture and evenness of a text block', 'Colored highlights', 'CMYK settings'], answer: 1, why: 'Judge it by squinting.' },
      { q: 'Best fix for a widow?', options: ['Track the paragraph to −80', 'Edit copy, adjust measure, or use a soft return', 'Make the last word bold', 'Ignore it'], answer: 1, why: 'Heavy tracking to fix copy problems shows in the texture.' }
    ] },

    { id: 'read', title: 'Readings', stage: 'explain', html: `
<ul><li><b>Pater, <i>The Politics of Design</i>:</b> “Please Don’t Read Me” (p. 56) and “Translation Fails” (p. 58), the last two chapters of the Language & Typography section. Note what they suggest about legibility, audience and translation.</li>
<li><b>Lupton et al., <i>Extra Bold</i>:</b> “Disability Theory” (p. 36). Who is a comfortable text setting comfortable <i>for</i>?</li>
<li><b>Optional:</b> Beatrice Warde, “The Crystal Goblet” (widely reprinted), the essay behind this week’s theory.</li></ul>` },

    { id: 'reflect', title: 'Weekly reflection', stage: 'revision', type: 'reflect', reflect: { prompt: 'Find a badly spaced sign or menu nearby. Diagnose it with this week’s vocabulary and sketch the fix.', min: 80, max: 250 } }
  ]
};
