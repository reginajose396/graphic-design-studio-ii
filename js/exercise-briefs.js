/* Detailed briefs for the three core exercises in each module.
   Keyed "module:index" (index from 0). Fields:
   why    – what the exercise trains, and why it matters
   setup  – file, size and constraints before you start
   terms  – optional [word, plain meaning] pairs for words in the short brief
   steps  – what to do, in order
   check  – you're done when…
   avoid  – common traps */
'use strict';

const EX_BRIEFS = {
  /* ── Module 1 · Composition & Visual Weight ── */
  '1:0': {
    why: 'Shapes alone can feel calm, nervous, full or lonely. This exercise strips away color, images and words so the only thing doing the work is <b>where</b> you put things and <b>how big</b> they are. If you can make a black square feel “falling”, you can control the mood of any layout.',
    setup: 'New document with six artboards, each 6 × 6 in (or 600 × 600 px). Black fill, no stroke. Only squares and circles, any size, any number, but no rotation of the artboard and no other shapes or colors.',
    terms: [
      ['Stable', 'Feels settled and unlikely to move: heavy shapes low and centered, a wide base, things resting on the bottom edge.'],
      ['Unstable', 'Feels like it could tip or slide: a big shape balanced on a small one, weight high up, a shape perched on a corner or right at an edge.'],
      ['Crowded', 'Too much in too little room: many shapes, small gaps, touching or overlapping, almost no empty space left.'],
      ['Empty', 'Mostly space: one or two small shapes surrounded by a lot of white, so the emptiness itself becomes the subject.'],
      ['Rising', 'Suggests upward movement: shapes getting smaller or lighter toward the top, a diagonal climbing left to right, or something just leaving the top edge.'],
      ['Falling', 'Suggests downward movement: weight high up with nothing under it, a diagonal dropping, shapes piling or blurring toward the bottom edge.']],
    steps: [
      'Thumbnail first: on paper, draw three tiny (2 in) sketches for each of the six words. Pick the strongest one for each.',
      'Name each artboard after its word in the Artboards panel so you can’t mix them up.',
      'Build each one with the Rectangle (<kbd>M</kbd>) and Ellipse (<kbd>L</kbd>) tools; hold <kbd>Shift</kbd> for perfect squares and circles.',
      'Use Align (Window &gt; Align, “Align to Artboard”) when you want something exactly centered or on an edge, and break alignment on purpose when you want tension.',
      'Zoom out until the artboards are thumbnail size (<kbd>Ctrl</kbd>+<kbd>0</kbd>, then zoom out). Can you still tell which is which without reading the names?',
      'Hide the names, show the six to someone else, and ask them to match the words. Note which ones they got wrong and revise those.'],
    check: ['All six use only black squares and circles.', 'A viewer can match at least five of the six words without help.', '“Rising” and “falling” are not just the same image flipped upside down.', 'You can say in one sentence what makes each one work.'],
    avoid: ['Using arrows or shapes that spell out the idea; the feeling should come from placement and size.', 'Making every composition centered. Only “stable” really wants that.']
  },
  '1:1': {
    why: 'Balance isn’t one thing. Symmetry feels formal and still, asymmetry feels lively and modern, radial balance pulls the eye to a center. Using the <b>same</b> set of shapes three ways shows that the arrangement, not the content, sets the tone.',
    setup: 'Three artboards, 8 × 8 in. Pick a fixed kit of 5–7 shapes before you start (for example: one large circle, two medium squares, three small circles, one long thin rectangle). You may move, rotate and duplicate them, but not resize or add new kinds.',
    terms: [
      ['Symmetrical', 'Mirror image across a center line (left matches right, or top matches bottom). Calm, formal, official.'],
      ['Asymmetrical', 'Not mirrored, but still balanced: a big shape on one side is offset by several small ones, or by more empty space, on the other. Feels active.'],
      ['Radial', 'Shapes repeat around a center point like spokes, petals or a clock face. Draws the eye inward.']],
    steps: [
      'Make the kit once on a side artboard and copy it each time, so all three versions really are the same shapes.',
      'Symmetrical: drag a vertical guide to the center. Build one half, then select it and use Reflect (<kbd>O</kbd>, <kbd>Alt</kbd>-click the guide, Vertical, Copy).',
      'Asymmetrical: put the biggest shape off-center, then balance it with the smaller ones and with space. Squint: does the page feel like it would tip? Adjust until it doesn’t.',
      'Radial: place one shape above the center, Rotate tool (<kbd>R</kbd>), <kbd>Alt</kbd>-click the center, enter 360 ÷ number of copies (e.g. 60°), Copy, then <kbd>Ctrl</kbd>+<kbd>D</kbd> to repeat.',
      'Underneath each artboard, write one line: what feeling does this version give the same shapes?'],
    check: ['All three use exactly the same kit.', 'The asymmetrical one feels balanced, not lopsided.', 'The radial one has a clear center.', 'Your three one-line notes describe three different moods.'],
    avoid: ['An “asymmetrical” version that is really just messy. Asymmetry is still balanced.', 'Resizing shapes to make a version easier.']
  },
  '1:2': {
    why: 'Most real design work is fixing, not starting from scratch. A flyer with the right words can still fail because nothing leads the eye. Keeping the content fixed forces you to solve it with hierarchy, alignment, grouping and space only.',
    setup: 'Find a real flyer (a noticeboard, a café window, a local event online) or make a deliberately bad one: centered everything, five fonts, equal sizes. Write down every word on it. You must keep every word, but you can change font, size, weight, position, color and spacing.',
    steps: [
      'Diagnose before designing. Answer: What is the one thing a passer-by must learn in 3 seconds? What is second? Third? Where does the original fail to show that order?',
      'List the content in priority order (e.g. 1 event name, 2 date and time, 3 place, 4 details, 5 contact).',
      'Sketch three thumbnail layouts that make #1 unmistakable, then pick one.',
      'Rebuild at the original size. Use one or two typefaces. Make clear size steps (e.g. 72 / 24 / 12 pt) instead of many similar sizes.',
      'Group related items (date with time, address with map note) and put more space between groups than inside them.',
      'Put before and after side by side on one artboard. Write a 100-word diagnosis: what was wrong, what you changed, and why each change helps.'],
    check: ['Every word from the original is still there.', 'Someone glancing for 3 seconds can tell you what, when and where.', 'You used no more than two typefaces.', 'Your diagnosis names specific problems, not just “it looked bad”.'],
    avoid: ['Cutting or rewriting content. That’s a different job.', 'Fixing it with decoration (boxes, bursts, clip art) instead of hierarchy.']
  },

  /* ── Module 2 · Gestalt & Negative Space ── */
  '2:0': {
    why: 'Gestalt principles explain why viewers see groups, shapes and paths that aren’t literally drawn. Making your own diagram for each one is the quickest way to recognize them in other people’s work and use them on purpose.',
    setup: 'Six square artboards (5 × 5 in), black and one accent color only. One more artboard for the analysis.',
    terms: [
      ['Closure', 'The eye completes a shape that has gaps (a circle made of broken arcs still reads as a circle).'],
      ['Similarity', 'Things that look alike (color, shape, size) seem to belong together, even if apart.'],
      ['Proximity', 'Things close together seem to belong together.'],
      ['Continuity', 'The eye follows smooth lines and curves, and prefers to see one continuous path rather than broken pieces.'],
      ['Figure-ground', 'We sort an image into “thing” and “background”; some designs let both readings work.'],
      ['Common region', 'Things inside the same boundary (a box, a tinted area) seem to belong together.']],
    steps: [
      'For each principle, make the simplest possible diagram that only works because of that principle. Label it small in a corner.',
      'Test each diagram: if you removed the principle (closed the gaps, evened the spacing), would the effect disappear? If not, it’s demonstrating something else.',
      'Choose two real logos you think rely on Gestalt. Describe them in words; don’t trace or reproduce them.',
      'For each, write 75–100 words: which principle(s), where exactly, and what the mark would lose without it.'],
    check: ['Six original diagrams, each clearly one principle.', 'No diagram is a copy of a textbook or logo example.', 'Two written analyses name specific parts of the marks.'],
    avoid: ['Diagrams that mix several principles so you can’t tell which one is working.']
  },
  '2:1': {
    why: 'When the meaning sits in the cut-out, a symbol rewards a second look and stays simple. Building them as true compound paths is also a practical skill: the hole has to be a real hole, not a white shape on top.',
    setup: 'Five artboards, 4 × 4 in. One color. Each symbol should combine two ideas (for example: a house whose doorway is a keyhole, a leaf whose vein is a road).',
    steps: [
      'List 10 pairs of ideas that could share a shape. Sketch two quick versions of the best five.',
      'Draw the outer shape and the inner shape(s) in Illustrator.',
      'Use Shape Builder (<kbd>Shift</kbd>+<kbd>M</kbd>) with <kbd>Alt</kbd> to delete the inner area, or select both and use Pathfinder &gt; Minus Front.',
      'Check it’s one compound path: select it and look at the top of the Layers/Properties panel; it should say “Compound Path”.',
      'The colored-background test: put a bright colored rectangle behind each symbol. The color should show through every hole. If you see white, you have a white shape, not a hole. Fix it.'],
    check: ['Five symbols, each combining two ideas through negative space.', 'All five pass the colored-background test.', 'They still read at 1 in wide.'],
    avoid: ['White shapes faking holes.', 'Cut-outs so thin they close up when small.']
  },
  '2:2': {
    why: 'Icons are reduction: deciding which details carry the idea and dropping the rest. Doing it in five deliberate steps shows you exactly where recognition is lost.',
    setup: 'Your own photo of a simple object (a mug, a bike, a plant). Five artboards in a row, 4 × 4 in each.',
    steps: [
      'Version 1: place the photo at 50% opacity on a locked layer and trace the outline and main details with the Pen tool (<kbd>P</kbd>).',
      'Version 2: remove texture and small details; keep major parts.',
      'Version 3: reduce to the outline plus one or two defining features.',
      'Version 4: simplify curves (fewer anchor points; Object &gt; Path &gt; Simplify can help) and make line weights consistent.',
      'Version 5: the icon. Export at 24 px (File &gt; Export &gt; Export for Screens) and look at it at actual size. Can a stranger name the object?'],
    check: ['Five versions, each clearly simpler than the last.', 'Version 5 is recognizable at 24 px.', 'Version 5 has as few anchor points as it can.'],
    avoid: ['Jumping straight from the trace to a tiny icon; the middle steps are the lesson.']
  },

  /* ── Module 3 · Typography Fundamentals ── */
  '3:0': {
    why: 'You can’t talk about type, or fix it, without names for its parts. Labelling a serif and a sans side by side also shows how the same letter can be built very differently.',
    setup: 'Landscape artboard, 17 × 11 in. “Hamburgefonstiv” uses many letter shapes in one word. Set it twice at about 150 pt: once in a serif, once in a sans.',
    steps: [
      'Drag horizontal guides for baseline, x-height, cap height, ascender and descender lines.',
      'For every other term, find one clear example in either word and point to it with a thin line and a small label (8–9 pt).',
      'Where a feature exists in one face but not the other (serifs, for example), note that.',
      'Use a consistent label style: one size, one weight, lines that don’t cross.'],
    check: ['All 20 terms labelled correctly.', 'Labels are easy to read and not crossing.', 'Guides clearly show the five vertical measures.'],
    avoid: ['Guessing. If you’re unsure of a term, check the Lesson 3.1 glossary first.']
  },
  '3:1': {
    why: 'Typography is a set of choices (face, size, leading, measure, alignment) that together change what a text feels like and who it’s for. Same words, five settings, five readers.',
    setup: 'Write or choose an 80-word paragraph (your own, or public-domain text). Five text frames, each about 4 in wide, on one or more artboards.',
    terms: [
      ['Leading', 'The space from one baseline to the next.'],
      ['Measure', 'Line length, usually counted in characters. Around 45–75 is comfortable for reading.'],
      ['Alignment', 'Flush left, centered, flush right or justified.']],
    steps: [
      'Classic book: serif, 10–12 pt, leading about 120–140% of size, justified or flush left, comfortable measure.',
      'Editorial: a stronger serif or sans, a larger first line or drop cap, flush left with a clean rag.',
      'Signage: bold sans, large, short lines, generous spacing; readable from across a room.',
      'Technical: clear sans or monospace, small but open, flush left, tight but even leading.',
      'Expressive: break conventions on purpose (scale, overlap, odd measure) but keep it readable.',
      'Under each, list your settings (face, size/leading, measure, alignment) and one sentence on the reader it’s for.'],
    check: ['Same 80 words in all five.', 'Each setting is labelled with its numbers.', 'A stranger can tell which is the “signage” and which is the “book” without labels.'],
    avoid: ['Changing only the font. Vary all five properties.']
  },
  '3:2': {
    why: 'Default letter spacing is designed for running text, not big display words. Pairs like “AV”, “To” and “LT” leave holes that look like mistakes. Kerning by eye trains you to see space as shape.',
    setup: 'Five fictional names (6–10 letters, with awkward pairs: AVATAR, TOWNLY, WAVELY, FLYTRAP…). Set each at 120 pt.',
    steps: [
      'Duplicate each word. Keep the top copy untouched as the “before”.',
      'In the Character panel, set kerning to 0 / Metrics for the “after” copy.',
      'Place the cursor between two letters and press <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> to tighten or loosen.',
      'Judge the space between letters as areas, not distances. Turn the word upside down (rotate 180°) to see spacing without reading.',
      'Check at small size too: zoom out until the word is about 1 in wide.'],
    check: ['Five before/after pairs, clearly labelled.', 'No visible holes or collisions in the “after” versions.', 'The rhythm looks even upside down.'],
    avoid: ['Kerning every pair the same amount. Each gap is different.']
  },

  /* ── Module 4 · Advanced & Expressive Typography ── */
  '4:0': {
    why: 'Without images, type has to carry both message and mood. Six posters let you try the main expressive tools one at a time.',
    setup: 'Six artboards, 11 × 17 in, black and white only. Use one word or a short phrase each (up to 4 words).',
    steps: [
      'Pick the six words/phrases first. Concrete ones help (“Loud”, “Out of time”, “Echo”).',
      'Assign one main move per poster: scale (huge vs tiny), crop (letters cut by the edge), overlap, rotation, repetition, and one free choice.',
      'Use Type &gt; Create Outlines (<kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>O</kbd>) only when you need to cut or reshape letters; keep a live-text copy hidden.',
      'Print or view each one at 25% size. Does the move still read from a distance?'],
    check: ['Six posters, black and white only, no images.', 'Each one is built around one clear move.', 'The words are still readable.'],
    avoid: ['Using all five moves on every poster.']
  },
  '4:1': {
    why: 'Type has tone of voice. Showing four emotions with one neutral word makes you find the exact properties (weight, width, spacing, angle, distortion) that create each feeling.',
    setup: 'Four artboards, 8 × 8 in. One short, neutral word (for example NOW, OPEN, HERE). Black and white only.',
    steps: [
      'For each emotion, write three words describing how it moves or sounds (anger: sharp, loud, jagged; elegance: slow, light, poised).',
      'Choose a typeface that matches those words, then adjust size, tracking, weight and placement.',
      'Push it further with Effect &gt; Distort &amp; Transform, the Warp options, or by editing outlined letters.',
      'Show all four side by side to someone and ask them to name each emotion.'],
    check: ['Same word in all four.', 'Each emotion is recognizable without a label.', 'No images or color.'],
    avoid: ['Relying only on choosing a different font. Change how it’s set, too.']
  },
  '4:2': {
    why: 'Making a word into a picture of itself forces you to balance two readings at once: it must look like the object and still read as the word.',
    setup: 'One artboard, 11 × 11 in. Pick a word for a simple object with a strong silhouette (umbrella, ladder, spoon, snail).',
    steps: [
      'Sketch 10 quick ideas: which letters could become parts of the object?',
      'Set the word, outline it, and reshape letters with the Direct Selection tool (<kbd>A</kbd>) and Pen.',
      'Check legibility: cover the image idea in your mind — would someone still read the word?',
      'Check the object: blur your eyes or view tiny — would someone still see the object?'],
    check: ['Readable as the word.', 'Recognizable as the object.', 'Made from the letters themselves, not a separate drawing behind them.'],
    avoid: ['Placing the word inside a drawing of the object. The letters must become it.']
  },

  /* ── Module 5 · Color Theory & Perception ── */
  '5:0': {
    why: 'Neutrals mixed from your own palette harmonize with it in a way that a plain gray never will. Building a matrix shows the whole range of in-between colors you have available.',
    setup: 'Choose a four-color palette. One artboard, 11 × 8.5 in. Follow the Blend neutral method in Lesson 5.1.',
    steps: [
      'Pair complementary or near-complementary colors from the palette.',
      'Place one square of each color and use Object &gt; Blend &gt; Make with Specified Steps to find a mix that reads as gray, and one that reads as brown.',
      'Expand the blend (Object &gt; Blend &gt; Expand) so each step is a real swatch.',
      'Build a 7 × 4 grid of those mixes, light to dark.',
      'Label each swatch with its hex and CMYK values (Color panel).'],
    check: ['A “gray” and a “brown” made only from your palette.', 'A complete 7 × 4 matrix.', 'Every swatch labelled.'],
    avoid: ['Picking a gray from the swatch library. It must come from your colors.']
  },
  '5:1': {
    why: 'Colors have common associations, but they shift with culture and context. Recoloring one composition four ways shows how much color alone changes the message, and how much it doesn’t.',
    setup: 'Make one simple abstract composition (6–10 shapes). Duplicate it onto four artboards.',
    steps: [
      'Write down three words for each mood (luxury, playful, organic, technology).',
      'Start from the example palettes in the lesson, then change at least two colors in each so the palette is yours.',
      'Use Edit &gt; Edit Colors &gt; Recolor Artwork to swap colors quickly.',
      'Under each, note one way the association might not hold for another audience or culture.'],
    check: ['Same composition in all four.', 'Each mood is recognizable.', 'Notes acknowledge these are associations, not rules.'],
    avoid: ['Changing the shapes too. Only color should change.']
  },
  '5:2': {
    why: 'Low contrast is one of the most common reasons people can’t read a design. Fixing it with the smallest change trains you to keep a brand’s look while making it accessible.',
    setup: 'Five text/background pairs that fail WCAG AA (normal text needs a contrast ratio of at least 4.5:1). Use a free contrast checker such as WebAIM’s.',
    steps: [
      'Record each pair’s hex codes and current ratio.',
      'Adjust lightness first (darken the text or lighten the background). Keep the hue family.',
      'Re-check until it passes 4.5:1 (3:1 is enough for large text: 24 px, or 18.66 px bold).',
      'Show before and after with both ratios.'],
    check: ['All five fixed pairs pass AA.', 'Each fix stays in the same hue family.', 'Ratios shown for before and after.'],
    avoid: ['Switching everything to black and white. The point is the smallest change.']
  },

  /* ── Module 6 · Grids & Editorial Layout ── */
  '6:0': {
    why: 'Grids are easier to understand when you uncover them in finished work. Rebuilding a layout from its grid shows how much structure is underneath designs that feel free.',
    setup: 'Three magazine spreads (photos or scans). Place each on its own artboard and lock the layer.',
    steps: [
      'Draw rectangles for the outer margins.',
      'Find the columns by looking at where text and image edges line up. Mark columns and gutters with guides.',
      'Look for a baseline grid: do text lines across columns sit on the same lines?',
      'On a new artboard, rebuild each layout with gray boxes for images and placeholder text, using only your grid.'],
    check: ['Three spreads with marked margins, columns and gutters.', 'Three rebuilt layouts that match the originals’ structure.'],
    avoid: ['Inventing a grid that doesn’t fit the layout. Follow the edges you can see.']
  },
  '6:1': {
    why: 'The number of columns changes pace and tone. One column feels calm and literary; three feels newsy and flexible. Using the same content isolates the grid’s effect.',
    setup: 'A 400-word article with a headline, one image and a pull quote. Three letter-size pages.',
    steps: [
      'One column: wide margins, comfortable measure, image full width or inset.',
      'Two columns: try the image across both columns or in one.',
      'Three columns: let the headline and image span columns; try the pull quote inside one column.',
      'Write two sentences for each: what kind of publication does it feel like?'],
    check: ['Same content in all three.', 'All text and images align to the grid.', 'Short notes on tone for each.'],
    avoid: ['Text lines that are too long in one column (more than about 75 characters).']
  },
  '6:2': {
    why: 'Breaking a grid only has an effect if the grid is clear first. One meaningful break creates emphasis; many breaks create noise.',
    setup: 'Start from your three-column version from Exercise 6.2.',
    steps: [
      'Decide what deserves emphasis: the image, the quote or the headline.',
      'Break the grid for that element only (bleed, overlap, rotate, span unusually).',
      'Write a 50-word justification: what does the break say, and why there?'],
    check: ['One deliberate break.', 'The rest still follows the grid.', 'A clear 50-word reason.'],
    avoid: ['Several small breaks that look like mistakes.']
  },

  /* ── Module 7 · Symbols & Iconography ── */
  '7:0': {
    why: 'The first idea is usually the most obvious one. Thirty sketches push you past clichés into approaches no one else will think of.',
    setup: 'Pencil and paper. Pick one abstract concept (community, repair, shelter, growth). Draw 30 small boxes (about 1.5 in).',
    steps: [
      'Do 6 of each approach: literal (a picture of it), metaphor (something that stands for it), abstract (shapes and lines), letter-based (an initial or word), negative space.',
      'Work fast: no more than 2 minutes each. Don’t erase; start a new box.',
      'Circle the 3 strongest and write one line on why.'],
    check: ['30 different sketches, across all five approaches.', 'Three circled with reasons.'],
    avoid: ['Thirty versions of the same idea with small changes.']
  },
  '7:1': {
    why: 'An icon set should look like it was drawn by one hand. Shared rules (grid, stroke, corners) are what make eight separate drawings into a family.',
    setup: 'A fictional service (library, transit, clinic…). Eight artboards, 48 × 48 px, with a 2 px margin.',
    steps: [
      'Choose the eight things the service needs icons for.',
      'Write your rules first: stroke weight (e.g. 2 px), corner radius, cap/join style, fill or outline, key shapes (circle, square, wide rectangle).',
      'Draw each icon on the grid following those rules.',
      'Put all eight in a row and look for the odd one out. Fix it.',
      'Make a small rules sheet showing your grid and settings.'],
    check: ['Eight icons that clearly belong together.', 'Same stroke weight, corners and style.', 'A rules sheet someone else could follow.'],
    avoid: ['Mixing outline and filled styles.']
  },
  '7:2': {
    why: 'Icons are used at many sizes. Details that look fine at 128 px disappear or clog at 16 px.',
    setup: 'Your icon family from Exercise 7.2.',
    steps: [
      'Export each at 16, 24, 48 and 128 px (File &gt; Export &gt; Export for Screens).',
      'View the exports at actual size (100%).',
      'Find what breaks: strokes too thin, counters (holes) closing, details too small.',
      'Fix those, and if needed make a simpler version for 16 px.'],
    check: ['Exports at all four sizes.', 'Every icon recognizable at 16 px.', 'Before/after notes on what you fixed.'],
    avoid: ['Judging small sizes while zoomed in.']
  },

  /* ── Module 8 · Logo & Identity ── */
  '8:0': {
    why: 'A logo starts with research and strategy, not drawing. Knowing what competitors look like tells you what to avoid; a positioning statement tells you what the mark has to stand for. Without these, “I like it” is the only test, and that isn’t a test.',
    setup: 'Invent a small client (a bakery, a bike repair shop, a youth sports club). Write a half-page brief: what they do, who for, where, their personality in three words, and one thing that makes them different.',
    terms: [
      ['Competitive audit', 'A side-by-side look at how similar businesses present themselves: their colors, type, symbols and tone.'],
      ['Positioning statement', 'One sentence that says what makes this client different. It becomes the yardstick for every logo idea.'],
      ['Mood board', 'A collage of images, colors, textures and type samples that captures the feeling you’re aiming for, before any logo exists.']],
    steps: [
      'Find 6–8 real competitors (search the client type plus a city). Make a table with columns: name, colors, type style (serif/sans/script…), symbol type (picture, letter, none), overall tone.',
      'Look down each column for patterns. If seven out of eight bakeries use brown and script type, write that down: it’s the cliché you’ll need a reason to follow or break.',
      'Write the positioning statement: “Our ___ (client) is the only ___ (category) that ___ (difference).” Rewrite until the last blank is specific (“…that bakes only with grain from within 100 miles”, not “…that cares”).',
      'Build a mood board of 9–15 items on one artboard: photos, textures, color chips and type samples. Leave out other logos.',
      'Write three “concept directions” in one line each (e.g. “local field”, “morning ritual”, “old-world craft”). These feed Exercise 8.2.'],
    check: ['A written brief.', 'A competitor table with 6–8 rows.', 'A specific positioning statement.', 'A mood board with no logos on it.', 'Three named concept directions.'],
    avoid: ['A positioning statement that could fit any business (“quality”, “passion”, “community”).', 'Falling in love with a logo idea before the research is done.']
  },
  '8:1': {
    why: 'Your first few logo ideas are usually the ones everyone else had too. Fast, tiny thumbnails let you get those out of the way and keep going until something unexpected turns up, without getting attached to any one drawing.',
    setup: 'Paper, a dark pen or marker (not a sharp pencil; it tempts you into detail), and three sheets with 20 boxes each, about 1.5 in square. Label each sheet with one of your three concept directions.',
    steps: [
      'Set a timer: about 1 minute per thumbnail, 20 minutes per sheet.',
      'Mix the logo types as you go: a symbol, a wordmark (the name in special type), a monogram (initials), a combination (symbol + name), an emblem (everything inside a badge shape).',
      'When you run dry, use prompts: What does the client’s product look like from above? What’s their first letter shaped like? What would their name look like as a stamp?',
      'Pin the sheets up and step back 2 meters. Circle the three thumbnails per concept that still read from there.',
      'Next to each circled one, write five words on why it works.'],
    check: ['60 thumbnails (20 per concept).', 'At least three different logo types on each sheet.', 'Three circled per concept, each with a short reason.'],
    avoid: ['Drawing big and polished; that slows you down and narrows your thinking.', 'Twenty tiny variations of one idea.']
  },
  '8:2': {
    why: 'A logo appears in many places: a favicon, a sign, a black-and-white fax, a photo on Instagram. A small system of versions makes sure it always fits and always looks like itself.',
    setup: 'Your chosen concept from Exercise 8.2, redrawn in Illustrator. One artboard for each version and one test sheet.',
    terms: [
      ['Lockup', 'A fixed arrangement of the symbol and the name: their sizes, spacing and position never change.'],
      ['Primary lockup', 'The main version, used whenever there is room.'],
      ['Secondary lockup', 'An alternative for tight or awkward spaces: stacked (symbol above the name) or the symbol alone.']],
    steps: [
      'Draw the primary lockup. Decide the gap between symbol and name and measure it in a unit from the logo (e.g. “the height of the letter o”), so it can be rebuilt exactly.',
      'Build the secondary lockup using the same spacing unit.',
      'Make a one-color version: all black, then reversed (all white on black). Remove any gradients or tints.',
      'Test sheet: place each version at 16 px tall, on white, on near-black, and on top of a busy photo.',
      'Fix whatever breaks: thicken thin lines, open up small gaps, simplify details for the tiny version.'],
    check: ['Primary, secondary and one-color versions.', 'All readable at 16 px.', 'Works on white, dark and photo backgrounds.', 'The spacing rule is written down.'],
    avoid: ['Fine details or thin lines that vanish when small.', 'Different spacing in each lockup.']
  },

  /* ── Module 9 · Patterns & Graphic Systems ── */
  '9:0': {
    why: 'Patterns carry a brand or a mood across big surfaces (packaging, walls, backgrounds) without repeating the logo. Making a tile that repeats without visible seams is the technical skill that makes a pattern usable.',
    setup: 'Three artboards, 8 × 8 in. You’ll use Illustrator’s Pattern Options (Object &gt; Pattern &gt; Make).',
    terms: [
      ['Tile', 'The single rectangle of artwork that is repeated to make the pattern.'],
      ['Seamless', 'You can’t see where one tile ends and the next starts: no hard edges, gaps or cut-off shapes.'],
      ['Repeat type', 'How the tiles are arranged: grid (straight rows), brick (each row shifted) or hex.']],
    steps: [
      'Draw a few motifs for the first pattern, select them and choose Object &gt; Pattern &gt; Make. The Pattern Options panel opens and shows the repeat live.',
      'Geometric: simple shapes on a grid or brick repeat. Try changing Tile Type and spacing.',
      'Organic: leaves, pebbles, blobs. Let shapes cross the tile edges; Illustrator repeats them on the opposite side so they join up.',
      'Typographic: letters or a short word as the motif. Rotate or overlap to avoid it reading like a sentence.',
      'Click Done, fill a large rectangle with each pattern, and zoom out. Look for stripes or gaps that give away the tile edges.',
      'Test two scales: Object &gt; Transform &gt; Scale with only “Transform Patterns” ticked, at 50% and 200%.'],
    check: ['Three patterns: geometric, organic, typographic.', 'No visible seams or gaps at either scale.', 'Each fills a large area without an obvious “grid” of tiles.'],
    avoid: ['One motif that stands out and makes the repeat obvious.', 'Shapes cut off at the tile edge that don’t continue.']
  },
  '9:1': {
    why: 'When the graphics come from the logo itself, everything in the brand feels related even when the logo isn’t there. This is how identity systems stay consistent.',
    setup: 'Your Module 8 mark. One artboard for the extraction, one for the pattern, one for supporting elements.',
    steps: [
      'Enlarge the mark and look for one distinctive piece: a curve, a corner angle, the shape of a counter (the hole in a letter), a stroke ending.',
      'Copy that piece out and clean it up as a standalone shape.',
      'Build a pattern from it (Object &gt; Pattern &gt; Make), as in Exercise 9.1.',
      'Make two supporting elements from the same piece: for example, a divider line, a corner frame, a badge shape or a background texture.',
      'Place all of it next to the logo and check: could someone guess these came from that logo?'],
    check: ['One clearly extracted motif.', 'A pattern and two supporting elements built from it.', 'They feel related to the logo without repeating it.'],
    avoid: ['Using the whole logo repeated as wallpaper.', 'Making elements that could belong to any brand.']
  },
  '9:2': {
    why: 'A system only proves itself when it meets real formats with different shapes and jobs. Three very different formats show whether your rules flex or break.',
    setup: 'Three artboards: business card (3.5 × 2 in), social post (1080 × 1080 px), and a tote bag or banner. For the tote/banner, draw a simple flat outline or use a mockup you have the right to use.',
    steps: [
      'Write your system rules on a side artboard: logo version, colors (hex), typefaces and sizes, pattern, spacing.',
      'Business card: small and dense. Logo, name, contact, maybe pattern on the back. Text no smaller than 7 pt.',
      'Social post: bold and simple, readable on a phone. Big type, the pattern or motif as a background.',
      'Tote or banner: seen from a distance. One strong graphic and the logo; minimal text.',
      'Put all three side by side and ask: would someone know these are one brand if the logo were covered?'],
    check: ['Three finished formats.', 'Only the system’s colors, type and graphics are used.', 'They read as one brand even with the logo covered.'],
    avoid: ['Squeezing the same layout into every shape.', 'Adding new colors or fonts “just for this one”.']
  },

  /* ── Module 10 · Photography & Storytelling ── */
  '10:0': {
    why: 'Cropping is editing. What you leave in and leave out changes who the picture is about and what is happening. Five crops of one photo prove that the frame is a storytelling choice.',
    setup: 'One photograph you took, with several things going on (a street, a kitchen, a group of people, a market). Five artboards, all the same size.',
    steps: [
      'Place the photo (File &gt; Place) on each artboard.',
      'Draw a rectangle where you want the crop, select it and the photo, and make a clipping mask (<kbd>Ctrl</kbd>+<kbd>7</kbd>). Double-click to move the photo inside the frame.',
      'Aim for five different stories, for example: the whole scene; one person; a detail of hands or an object; a crop that makes it feel lonely; one that makes it feel busy or tense.',
      'Try different shapes too: tall, wide, square.',
      'Write a one-line caption for each that tells its story. Each caption should be wrong for the other four crops.'],
    check: ['Five crops of the same photo.', 'Each one tells a clearly different story.', 'Five captions that only fit their own crop.'],
    avoid: ['Five crops that are just bigger or smaller versions of the same view.', 'Using someone else’s photo.']
  },
  '10:1': {
    why: 'The same photo can feel documentary, dramatic or playful depending on how it’s treated. Three treatments side by side show how much tone comes from style, not subject.',
    setup: 'One photograph you took with a clear subject (a face, a hand, a building). Three poster artboards, 11 × 17 in. Add the same short title to all three.',
    terms: [
      ['Duotone', 'The photo printed in two colors: one for the shadows and one for the highlights.'],
      ['Threshold', 'Every pixel becomes either pure black or pure white, giving a stark, graphic look.'],
      ['Cut-paper collage', 'Flat, simplified shapes that look cut from colored paper, with rough or bold edges.']],
    steps: [
      'Duotone: in Illustrator, place the photo, convert it to grayscale (Edit &gt; Edit Colors &gt; Convert to Grayscale), then fill a rectangle above it with a color and set its blending mode to Multiply or Screen. (In Photoshop: Image &gt; Mode &gt; Duotone.)',
      'Threshold/trace: select the photo, Object &gt; Image Trace &gt; Make, then use the panel’s “Black and White” preset and move the Threshold slider until the subject reads clearly.',
      'Cut-paper collage: on a layer above the photo, draw the main shapes with the Pen or Pencil tool in 3–4 flat colors. Hide the photo. Let edges be a little rough.',
      'Add the same title to all three and adjust the type so it suits each treatment.'],
    check: ['Three posters from one photo.', 'Three clearly different moods.', 'The collage is your own drawing, not a copy of an existing poster.'],
    avoid: ['Copying a famous poster’s layout or imagery.', 'A threshold so extreme the subject disappears.']
  },
  '10:2': {
    why: 'Images quietly show who belongs and who leads. Counting what’s actually shown replaces gut feeling with evidence, and makes recommendations harder to dismiss.',
    setup: 'One organization’s website, brochure or campaign (a school, a city department, a company). A spreadsheet or table with 20 rows.',
    steps: [
      'Choose 20 images with people in them. Note where each one came from.',
      'For each, record what you can see: how many people, roughly what ages, what they’re doing, and their role in the picture (leading, helping, being helped, in the background).',
      'Record what you can’t know too: don’t guess a person’s identity. Note only what the image shows and how it frames people.',
      'Count: who appears most? Who is shown acting, and who is shown being acted upon?',
      'Write 300 words: what patterns you found, why they matter for this organization’s audience, and three specific recommendations.'],
    check: ['A table of 20 images with sources.', 'Counts or simple percentages.', 'A 300-word write-up with three concrete recommendations.'],
    avoid: ['Assuming people’s identities from appearance.', 'Recommendations that are vague (“be more diverse”) rather than specific.']
  },

  /* ── Module 11 · Inclusive & Accessible Design ── */
  '11:0': {
    why: 'When one language is big and the other is a small line underneath, readers of the second language are told they are an afterthought. Equal hierarchy is both more respectful and more useful.',
    setup: 'A community flyer (letter size) for a real-feeling event: a clinic day, a library workshop, a tenants’ meeting. Two languages. If you don’t speak the second language, use a text you have checked with a fluent speaker, not just machine translation.',
    steps: [
      'Choose a layout that gives both languages the same weight: side by side columns, top/bottom halves, or alternating lines in two colors or weights.',
      'Match sizes for equivalent content (both headlines the same size, both dates the same size). Allow for one language running longer.',
      'Pick a typeface that has all the characters both languages need (accents, special letters).',
      'Check text contrast passes WCAG AA (4.5:1 for normal text).',
      'Print it in grayscale, or view with a grayscale filter. Anything that relied only on color to separate the languages must still be clear.'],
    check: ['Both languages have equal size and position.', 'All text passes AA contrast.', 'Still clear in grayscale.', 'The second language was checked by a fluent reader.'],
    avoid: ['A “translation footnote” in small type.', 'Using color as the only way to tell the languages apart.']
  },
  '11:1': {
    why: 'Confusing forms cost people time, money and sometimes benefits they’re entitled to. Clear grouping, plain words and good examples are design work with real effects.',
    setup: 'A real, publicly available form (benefits application, parking permit, library card). Print or screenshot it. Letter-size artboards for the redesign.',
    steps: [
      'Fill in the original form yourself and mark every spot where you hesitated, guessed or had to reread.',
      'List every field and group them into sections with plain headings (About you, Your address, Your request).',
      'Rewrite labels in plain language and put each label right above its field.',
      'Add short examples or help text where people are likely to make mistakes (date format, ID numbers).',
      'Make required fields clear, and give enough space to write by hand.',
      'Note what you changed and why in a short before/after list.'],
    check: ['Every original field still present (or a note why it was removed).', 'Clear sections with plain-language headings.', 'Help text where you hesitated on the original.', 'A before/after list of changes.'],
    avoid: ['Removing information the agency legally needs.', 'Making it look nicer without making it easier to fill in.']
  },
  '11:2': {
    why: 'Charts can mislead even when every number is correct: a cut-off axis or a circle scaled by width makes small differences look huge. Honest design lets readers see the real proportions and check your source.',
    setup: 'A public dataset (national census, city open-data portal). One artboard, letter or tabloid size.',
    steps: [
      'Pick one clear question the data can answer (e.g. “How has bus ridership changed since 2015?”).',
      'Choose the chart type that fits: bars to compare amounts, a line for change over time, a stacked bar for parts of a whole.',
      'Use Illustrator’s graph tools (Column Graph tool, <kbd>J</kbd>) or draw from the numbers carefully.',
      'Start bar charts at zero. If you use circles or icons sized by value, scale them by area, not width.',
      'Write a headline that states what the chart shows, add short labels directly on the data, and put the source (organization, dataset name, year) on the graphic.'],
    check: ['One clear question answered.', 'Bar axes start at zero; areas scaled honestly.', 'Source printed on the graphic.'],
    avoid: ['3D charts and perspective that distort size.', 'A headline that claims more than the data shows.']
  },

  /* ── Module 12 · Art Direction & Design Systems ── */
  '12:0': {
    why: 'A creative brief makes sure everyone is solving the same problem before anyone designs anything. The mood board turns the brief’s words into a visual direction people can react to.',
    setup: 'Pick a cause or client for your final campaign. A one-page document for the brief and one large artboard for the mood board.',
    terms: [
      ['Insight', 'A true, sometimes surprising thing about the audience that the campaign can build on (e.g. “renters feel the rules are written for owners”).'],
      ['Message', 'The one thing you want the audience to think or do after seeing the work.'],
      ['Visual vocabulary', 'The set of colors, type, image style and textures that will make every piece look related.']],
    steps: [
      'Write the brief with seven short headings: Problem, Audience (be specific), Insight, Message, Tone (three adjectives), Deliverables (list each piece and size), Constraints (budget, languages, deadlines).',
      'Keep it to one page. If a section runs long, it isn’t focused yet.',
      'Build the mood board from your tone words: 12–20 items covering color, type, photography style, texture and layout examples.',
      'Pull a palette (4–6 colors) and two typefaces out of the board and show them along the bottom.',
      'Check every item on the board against the tone words. Remove anything that doesn’t fit.'],
    check: ['A one-page brief with all seven sections.', 'A specific audience (not “everyone”).', 'A mood board with a clear palette and type choice.'],
    avoid: ['A vague audience or message.', 'A mood board that’s just images you like.']
  },
  '12:1': {
    why: 'A campaign succeeds when people recognize it everywhere: on a wall, in a feed, on a website. Designing across formats tests whether your visual system holds together.',
    setup: 'Four artboards: poster (11 × 17 in), square social (1080 × 1080 px), story/vertical social (1080 × 1920 px), and web hero banner (1440 × 600 px).',
    steps: [
      'Design the poster first as the “key visual”: the main image, headline and call to action.',
      'List the elements that must appear everywhere (headline, key image or graphic, logo, colors) and those that can drop out in small formats (long text, secondary images).',
      'Adapt for square social: bigger type, fewer words, the key image cropped to fit.',
      'Adapt for vertical: stack the elements; keep important content out of the top and bottom where app buttons sit.',
      'Adapt for web hero: wide, with the headline on one side and the image on the other; leave room for a button.',
      'Line all four up and check: same campaign at a glance?'],
    check: ['Four pieces in the correct sizes.', 'The same headline, key visual, colors and type throughout.', 'Recognizable as one campaign at a glance.'],
    avoid: ['Shrinking the whole poster into each format.', 'Text too small to read on a phone.']
  },
  '12:2': {
    why: 'Designers spend a lot of time explaining work and acting on feedback. Recording a presentation and documenting revisions builds both skills and shows how your thinking improved.',
    setup: 'Your finished campaign, a phone or screen recorder, and the Critique Studio rubric or 2–3 people willing to give feedback.',
    steps: [
      'Plan 5 minutes: the problem (1 min), the audience and insight (1 min), the idea (1 min), walk through the pieces (1.5 min), what you’d do next (0.5 min).',
      'Record it in one take if you can. Watch it once and note anything unclear.',
      'Collect critique: ask specific questions (“What do you notice first?” “What would you do after seeing this?”) rather than “Do you like it?”.',
      'Sort the feedback: what most people mentioned, what you agree with, what you’ll leave and why.',
      'Make at least two revisions, then show before/after with a sentence on each change.'],
    check: ['A recording around 5 minutes.', 'Written notes of the feedback.', 'At least two revisions with before/after and reasons.'],
    avoid: ['Defending every choice instead of listening.', 'Asking only “Do you like it?”.']
  }
};
