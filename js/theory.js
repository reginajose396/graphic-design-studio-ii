/* Theory strand: every module gets frameworks, history, a critical lens, theory→practice links,
   discussion questions and a short theory quiz. Ideas are paraphrased; no invented quotations.
   Dates and titles are for orientation; consult the sources before citing. */
'use strict';

const THEORY = {
1: {
  thesis: 'Seeing is active, not passive: the eye organizes a field into forces, weights and relationships, and those habits are partly shared and partly learned.',
  frameworks: [
    { name: 'Perceptual forces', who: 'Rudolf Arnheim, <i>Art and Visual Perception</i> (1954)', idea: 'Arnheim argued that a frame is not empty. It has an invisible “structural skeleton” (center, axes, diagonals), and any shape placed in it is pulled by those forces. Balance is when the forces cancel; tension is when they don’t. This is the theory behind the picture-plane demo.', apply: 'The 12 Squares Challenge: for “Tension,” place squares where the frame’s forces disagree.' },
    { name: 'Gestalt psychology', who: 'Max Wertheimer, Wolfgang Köhler, Kurt Koffka (Berlin, 1910s–20s)', idea: 'The whole is perceived differently from the sum of its parts. Perception tends toward the simplest stable organization (the principle of <i>Prägnanz</i>). Grouping principles (proximity, similarity, closure) come from this research.', apply: 'Isolation, Community and Unity in the 12 Squares Challenge are Gestalt problems.' },
    { name: 'Elements & principles as a teaching system', who: 'Bauhaus foundation courses (1919–33) and the postwar design curricula they influenced', idea: 'The idea that design can be broken into elements (point, line, shape…) and principles (balance, contrast…) is itself a historical invention, shaped by modernist pedagogy such as Kandinsky’s <i>Point and Line to Plane</i> (1926). It is useful, but it is one way of describing visual form, not the only one.', apply: 'When you critique, name the principle and also ask what the vocabulary leaves out (meaning, culture, audience).' },
    { name: 'Ways of seeing', who: 'John Berger, <i>Ways of Seeing</i> (1972)', idea: 'What we see is shaped by what we know and believe. Images are never just “there”: who made them, for whom, and where they are seen all change their meaning.', apply: 'Reflection prompts ask not only “does it balance?” but “for whom does this read as balanced, calm or powerful?”' }
  ],
  critical: `<p>“Good composition” has usually been taught through a narrow European modernist canon. <b>${'<i>The Politics of Design</i>'}</b> (Pater) argues that no design position is neutral, including the taste for clean minimalism. <b><i>Extra Bold</i></b> (Lupton et al.) shows how the “mythical norm” (a term from Audre Lorde) quietly defines who design is for. Hold both truths: perceptual tendencies are real and useful, and the meanings we attach to them are cultural.</p>`,
  questions: ['Which of the eight weight factors seem most universal, and which most learned? Give an example of each.', 'If symmetry reads as “formal” to you, where did you learn that association?', 'Arnheim treats the frame as a force field. Does that change how you see an Instagram post vs a poster?'],
  quiz: [
    { q: 'Arnheim’s “structural skeleton” refers to…', options: ['The grid you draw in Illustrator', 'Invisible axes and centers in a frame that exert perceptual pull', 'The bones in figure drawing', 'Outline mode'], answer: 1, why: 'For Arnheim, the frame has a perceptual structure (center, axes, diagonals) that acts on anything placed in it.' },
    { q: 'The Gestalt principle of Prägnanz says perception tends toward…', options: ['The most colorful reading', 'The simplest stable organization', 'Left-to-right order', 'The largest element'], answer: 1, why: 'Prägnanz: we resolve a field into the simplest, most stable form available.' },
    { q: 'Why does this course call meanings like “centered = stable” tendencies rather than rules?', options: ['Because they are wrong', 'Because perception is partly shared and partly learned through culture and context', 'Because Illustrator cannot center', 'Because rules are old-fashioned'], answer: 1, why: 'Some effects are broadly perceptual; their meanings are shaped by culture, context and use.' }
  ]
},
2: {
  thesis: 'Gestalt principles describe how we organize parts into wholes. Negative space works because perception actively constructs figures.',
  frameworks: [
    { name: 'Laws of perceptual organization', who: 'Max Wertheimer (1923)', idea: 'Wertheimer’s dot-pattern experiments described grouping by proximity, similarity, common fate, good continuation and closure. Later researchers added common region and connectedness (Stephen Palmer, 1990s).', apply: 'Exercise 2.1 asks you to build your own diagrams for each, and then show two principles <i>competing</i>.' },
    { name: 'Figure-ground', who: 'Edgar Rubin (1915)', idea: 'Rubin studied how the visual field splits into figure (shape-like, in front) and ground (shapeless, behind), and how ambiguous images make that split reverse. The vase/profiles diagram is named after him.', apply: 'Negative-space symbols (Exercise 2.2, in Assignment 2.2) work only if the viewer assigns figure to the cut-out.' },
    { name: 'Closure & implied contour', who: 'Gaetano Kanizsa (1950s)', idea: 'Kanizsa’s illusory triangle shows the mind drawing edges that do not exist. Logos like the WWF panda rely on this: less information, more participation.', apply: 'The photo-to-icon sequence (Exercise 2.3, in Assignment 2.2): at each step, ask which contours the viewer will supply.' },
    { name: 'Simplicity and information', who: 'Information theory applied to perception (e.g. Fred Attneave, 1954)', idea: 'Attneave showed that information concentrates where contours change direction (corners, curvature peaks). This is why good Bézier drawing puts anchors at extremes and why simplified icons keep the bends that carry identity.', apply: 'Pen lab: place anchors where curvature changes, not along straight runs.' }
  ],
  critical: `<p>Gestalt is often taught as universal law. It is better described as a set of robust tendencies studied mainly in Western laboratories. Pater’s “Words Divide, Pictures Unite” questions the related belief that pictures are universally understood. A negative-space mark only works if the viewer already knows the shape that is hidden.</p>`,
  questions: ['Find a mark where two Gestalt principles compete. Which one wins, and why?', 'Is a “clever” hidden symbol inclusive? Who might not see it?', 'Why does reduction (fewer anchors, fewer details) often increase recognition, until it suddenly doesn’t?'],
  quiz: [
    { q: 'Who is the figure-ground (vase/profiles) image associated with?', options: ['Edgar Rubin', 'Paul Rand', 'Josef Albers', 'Otto Neurath'], answer: 0, why: 'Edgar Rubin’s 1915 work on figure and ground.' },
    { q: 'The Kanizsa triangle demonstrates…', options: ['Simultaneous contrast', 'Illusory contours (closure)', 'Kerning', 'Radial balance'], answer: 1, why: 'Viewers perceive a triangle whose edges are not drawn.' },
    { q: 'Attneave’s finding about where information concentrates suggests anchor points belong…', options: ['Evenly spaced along every path', 'Where contours change direction or curvature', 'Only at the top of shapes', 'Nowhere; use Image Trace'], answer: 1, why: 'Corners and curvature extremes carry the most shape information.' }
  ]
},
3: {
  thesis: 'Typography is a technology of reading with a history and an ideology. Spacing decisions are decisions about the reader.',
  frameworks: [
    { name: 'The “crystal goblet”', who: 'Beatrice Warde (lecture 1930, published 1932)', idea: 'Warde argued that good book typography should be like a clear glass: invisible, letting the content (the wine) be seen. This is the classic case for typographic restraint and readability.', apply: 'Exercise 3.2: one of your five treatments should aim for “invisibility.” Ask what that requires.' },
    { name: 'Legibility vs readability', who: 'Typographic and reading research tradition', idea: '<b>Legibility</b> is whether individual characters can be distinguished (letterform design). <b>Readability</b> is how comfortably text can be read in sequence (size, leading, measure, spacing). A legible face can be set unreadably.', apply: 'Exercise 3.2: keep the face constant in two versions and change only readability factors.' },
    { name: 'Classification', who: 'Maximilien Vox (1954), later adopted by ATypI', idea: 'Classification systems (humanist, garalde, transitional, didone, slab, grotesque…) group typefaces by historical construction. They help you choose by <i>structure</i>, but any classification simplifies and is Latin-script-centric.', apply: 'Type anatomy sheet (Exercise 3.1, in Assignment 3.1): note which structural features place your two faces in their class.' },
    { name: 'The New Typography', who: 'Jan Tschichold, <i>Die neue Typographie</i> (1928)', idea: 'Tschichold argued for asymmetric layout, sans serif type and function over ornament. This became a foundation of modernist typography. He later moved back toward classical symmetry and criticized the dogmatism of his own earlier position.', apply: 'Compare a centered classical treatment and an asymmetric modernist one in 3.2. Both are ideologies, not neutral defaults.' }
  ],
  critical: `<p><i>Extra Bold</i>’s “Typographic Binaries” and Pater’s Language & Typography section challenge the habit of reading typefaces as “masculine/feminine,” “modern/traditional” or “Western/exotic.” Pater’s chapters on scripts (“Tales of the Scripts,” “Arabic-Latin Type Design”) remind us that most of the world doesn’t read Latin, and that type tools have often treated other scripts as afterthoughts.</p>`,
  questions: ['Is “invisible” typography ever really invisible? To whom?', 'Kerning is an act of care for the reader. What does a carelessly spaced public sign communicate?', 'Which typefaces are usually called “classic” or “modern,” and who decided that?'],
  quiz: [
    { q: 'Beatrice Warde’s “crystal goblet” metaphor argues that typography should…', options: ['Be as expressive as possible', 'Serve the text without calling attention to itself', 'Always use serif fonts', 'Use colored type'], answer: 1, why: 'The clear goblet shows the wine: type serving content.' },
    { q: 'Legibility differs from readability because legibility concerns…', options: ['Line length', 'Distinguishing individual letterforms', 'Paper choice', 'Leading only'], answer: 1, why: 'Legibility is letterform-level; readability is about text in sequence (size, leading, measure).' },
    { q: 'Tschichold’s <i>Die neue Typographie</i> (1928) championed…', options: ['Centered classical layouts', 'Asymmetric layout and sans serif type', 'Blackletter for everything', 'Handwritten posters'], answer: 1, why: 'Asymmetry and function were central to the New Typography; he later revised his position.' }
  ]
},
4: {
  thesis: 'When type becomes image, form carries meaning. Avant-garde movements turned letters into structure, noise and protest.',
  frameworks: [
    { name: 'Constructivism: art into production', who: '<i>Russian Constructivism</i> (Lodder, 1983); Rodchenko, Stepanova, Popova, Gan, Lissitzky, Klutsis', idea: 'After 1917, Constructivists rejected “art for art’s sake” in favor of construction: designing useful things for a new society. Lodder traces key concepts (often translated as <i>tektonika</i>, the social-political purpose of a work; <i>faktura</i>, the working of material; and <i>construction</i>, organizing elements toward a goal). In graphic design this produced diagonal compositions, bold sans and rules, and photomontage.', apply: 'Exercise 4.1: make one poster that is <i>constructed</i>, with type as structural beams, not decoration.' },
    { name: 'Futurist & Dada typography', who: 'F. T. Marinetti’s <i>parole in libertà</i> (1910s); Dada (Zurich, Berlin, 1916–)', idea: 'Futurists and Dadaists broke the line of type to make sound, speed and chaos visible. Typography could shout, stutter and collide.', apply: 'Exercise 4.2 (“anger,” “urgency”): you are working in this tradition.' },
    { name: 'Postmodern & deconstructive typography', who: 'Cranbrook Academy, <i>Emigre</i> magazine (1980s–90s); Ellen Lupton & J. Abbott Miller’s writing on deconstruction', idea: 'Designers questioned the modernist ideal of clarity, layering type and making reading itself a subject. Critics argued about legibility, and defenders replied that we read best what we read most.', apply: 'Exercise 4.3 (word into object) sits between image and text. Where does it stop being readable?' },
    { name: 'Semiotics of letterforms', who: 'Roland Barthes on connotation (1960s)', idea: 'Every typeface <i>denotes</i> letters and <i>connotes</i> associations (old, luxury, technical, folk). Expressive typography works by manipulating connotation.', apply: 'For each emotion in 4.2, list the connotations you are borrowing.' }
  ],
  critical: `<p>Protest graphics in <i>Signs of Change</i> are often hand-lettered, fast and collective. They show expressive typography as a tool of social movements, not just style. Pater’s “Ethnic Typography” warns about the opposite: expressive faces used to costume cultures as stereotype.</p>`,
  questions: ['Constructivists wanted art to serve a new society. What does your expressive type serve?', 'When does expressive distortion become an accessibility problem? Is that always bad?', 'What is the difference between a type style rooted in a community and one that imitates it?'],
  quiz: [
    { q: 'In Constructivist theory (as discussed by Lodder), <i>faktura</i> refers roughly to…', options: ['The working and qualities of material', 'Color theory', 'The client’s budget', 'Kerning'], answer: 0, why: 'Faktura concerns how material is worked and its surface qualities.' },
    { q: 'Futurist “parole in libertà” (words in freedom) typography aimed to…', options: ['Make type invisible', 'Express sound, speed and energy by breaking typographic convention', 'Standardize forms', 'Imitate calligraphy'], answer: 1, why: 'Futurists broke the line to make noise and motion visible.' },
    { q: 'In Barthes’ terms, the “luxury” feel of a high-contrast serif is a…', options: ['Denotation', 'Connotation', 'Ligature', 'Kerning pair'], answer: 1, why: 'Denotation is the literal sign (letters); connotation is the cultural association.' }
  ]
},
5: {
  thesis: 'Color is relational and cultural. It changes with its neighbors, the viewer’s physiology and the meanings a society assigns.',
  frameworks: [
    { name: 'Relativity of color', who: 'Josef Albers, <i>Interaction of Color</i> (1963)', idea: 'Albers taught through experiment that color is the most relative medium in art: one color can look like two, and two colors can look like one. You learn color by observing interactions, not memorizing rules.', apply: 'Four emotional recolorings (Exercise 5.2, extra practice): place the same swatch on two grounds and record how it shifts.' },
    { name: 'Simultaneous contrast', who: 'Michel-Eugène Chevreul (1839)', idea: 'Chevreul, a chemist at the Gobelins tapestry works, documented how adjacent colors alter each other’s appearance. This is the scientific root of Albers’ exercises.', apply: 'Neutral matrix (Exercise 5.1, in Assignment 5.1): neutrals look warmer or cooler depending on the brand color beside them.' },
    { name: 'Itten’s seven contrasts', who: 'Johannes Itten, Bauhaus (1920s); <i>The Art of Color</i> (1961)', idea: 'Itten organized color relationships into contrasts: hue, light-dark, cold-warm, complementary, simultaneous, saturation and extension (proportion). The rule of thumb “warm advances, cool recedes” is Itten’s cold-warm contrast.', apply: 'Label each of your four recolorings with the main Itten contrast it uses.' },
    { name: 'How vision works', who: 'Trichromacy (Young–Helmholtz, 19th c.) and opponent-process theory (Ewald Hering)', idea: 'Three cone types explain RGB mixing on screens. Opponent channels (red–green, blue–yellow, light–dark) explain afterimages and why red–green color-vision deficiency is common. Luminance contrast matters more for reading than hue.', apply: 'Low-contrast fixes (Exercise 5.3, in Assignment 5.2): adjust lightness first, hue second.' },
    { name: 'Color as culture', who: 'Pater, <i>The Politics of Design</i>, Colour section', idea: 'Color meanings are learned and contested, from national colors to mourning colors. Pater’s chapter on “Shirley” calibration cards shows that even “neutral” photographic color was calibrated to one skin tone.', apply: 'Mood palettes are labeled “associations, not universal rules” for this reason.' }
  ],
  critical: `<p>Introductory courses often frame color through branding and psychology charts. Studio II treats color-psychology claims with caution: much popular “color psychology” is anecdotal. Context, culture and contrast are stronger explanations.</p>`,
  questions: ['Find a color whose meaning flips between two cultures or contexts you know.', 'Why might a brand color fail for color-blind users even if it “passes” contrast?', 'Albers said experience beats theory in color. Do you agree after this week?'],
  quiz: [
    { q: 'Albers’ <i>Interaction of Color</i> teaches that color is…', options: ['Fixed and measurable only', 'Relative: it changes with context', 'Only meaningful in print', 'Determined by Pantone'], answer: 1, why: 'Albers demonstrated how surrounding colors change perception.' },
    { q: 'Simultaneous contrast was systematically described by…', options: ['Chevreul', 'Tschichold', 'Neurath', 'Barthes'], answer: 0, why: 'Michel-Eugène Chevreul, 1839.' },
    { q: 'Which matters most for text legibility?', options: ['Hue difference', 'Luminance (lightness) contrast', 'Saturation', 'Color name'], answer: 1, why: 'Reading depends mainly on luminance contrast; hue alone is unreliable.' },
    { q: '“Warm colors advance, cool recede” corresponds to which of Itten’s contrasts?', options: ['Extension', 'Cold-warm', 'Saturation', 'Light-dark'], answer: 1, why: 'Itten’s cold-warm contrast.' }
  ]
},
6: {
  thesis: 'The grid is both a practical tool and an ideology: modernism’s promise of objective, universal order.',
  frameworks: [
    { name: 'Swiss / International Typographic Style', who: 'Josef Müller-Brockmann, <i>Grid Systems in Graphic Design</i> (1981); Emil Ruder; Armin Hofmann', idea: 'Swiss designers presented the grid as a way to make design objective, rational and socially responsible: clear information for everyone. The grid organizes; the designer recedes.', apply: 'Exercise 6.1: rebuilding real layouts reveals that grids are decisions, not natural facts.' },
    { name: 'Tschichold & asymmetry', who: 'Jan Tschichold (1928)', idea: 'Asymmetric, functional layout was meant to suit the machine age. The grid became modernism’s moral structure.', apply: 'Exercise 6.2: notice how column count changes the “voice” of the same article.' },
    { name: 'Breaking the grid', who: 'Postmodern editorial design (e.g. <i>Ray Gun</i>, 1990s); Paula Scher', idea: 'Disrupting the grid was a reaction against corporate modernism’s sameness. A break is only legible against order.', apply: 'Exercise 6.3: your break must be justified in 50 words. That justification <i>is</i> the theory.' },
    { name: 'Cognitive load', who: 'John Sweller, cognitive load theory (1988)', idea: 'Readers have limited working memory. Consistent structure reduces “extraneous” load, so attention goes to content. This is a modern, evidence-based reason grids help reading.', apply: 'When you add a pull quote or sidebar, ask whether it adds meaning or only load.' }
  ],
  critical: `<p>Pater’s “Modernist Men” questions who was celebrated as the author of “universal” modernist design, and whose labor and cultures were left out. <i>CAPS LOCK</i>’s “The Designer as Engineer” (“One Size Fits All”) connects standardization to markets and bureaucracy. A grid serves readers, and it also serves systems of control.</p>`,
  questions: ['Is a grid neutral? What kind of content does a strict grid favor?', 'Müller-Brockmann saw the grid as socially responsible. Make the strongest case for and against that idea.', 'What is the difference between a break that communicates and one that just decorates?'],
  quiz: [
    { q: 'Who wrote <i>Grid Systems in Graphic Design</i> (1981)?', options: ['Paula Scher', 'Josef Müller-Brockmann', 'Saul Bass', 'Beatrice Warde'], answer: 1, why: 'Müller-Brockmann, a central figure of Swiss style.' },
    { q: 'Cognitive load theory suggests consistent layout helps because…', options: ['It looks modern', 'It reduces unnecessary demands on working memory', 'It uses less ink', 'It is required by law'], answer: 1, why: 'Predictable structure frees attention for content.' },
    { q: 'Pater’s critique of modernist “universality” mainly asks…', options: ['Which font is best', 'Whose perspective and labor counted as “universal”', 'How to set a baseline grid', 'Whether to use InDesign'], answer: 1, why: 'Universality claims often hid a narrow perspective.' }
  ]
},
7: {
  thesis: 'Icons are signs. Whether they work depends on shared codes, and “universal” pictograms are always someone’s universal.',
  frameworks: [
    { name: 'Peirce’s sign types', who: 'Charles Sanders Peirce (late 19th c.)', idea: 'An <b>icon</b> resembles what it means (a drawing of a house). An <b>index</b> is connected to it causally (smoke → fire, footprints). A <b>symbol</b> works by convention (a heart for love, $ for money). Most “icons” in UI are actually symbols you have to learn.', apply: '30 sketches (Exercise 7.1, in Assignment 7.1): sort your sketches into icon, index and symbol. Which family is strongest?' },
    { name: 'Saussure: signifier & signified', who: 'Ferdinand de Saussure (published 1916)', idea: 'A sign pairs a form (signifier) with a concept (signified), and the link is largely arbitrary, fixed by social convention.', apply: 'If the link is conventional, test your icons with the actual audience.' },
    { name: 'Isotype', who: 'Otto Neurath, Marie Neurath (Reidemeister), Gerd Arntz (Vienna, 1920s–30s)', idea: 'Isotype aimed to make social and economic statistics understandable to everyone through standardized pictograms, repeated to show quantity. It was a political, educational project.', apply: 'Icon family (Exercise 7.2, in Assignment 7.2): Isotype’s consistency rules (one figure = one unit, consistent style) still apply.' },
    { name: 'Symbols for public space', who: 'AIGA/U.S. DOT symbol signs (1974); International Symbol of Access (1968); Accessible Icon Project (2010s)', idea: 'Public symbol systems standardized wayfinding. The access symbol has been redesigned by activists to show active agency. Symbols carry politics.', apply: 'Read <i>Extra Bold</i> on the International Symbol of Access before finalizing your family.' }
  ],
  critical: `<p>Pater’s Pictograms section (“Icons of Inequality,” “Able or Disabled,” “UNHCR Logo”) shows default bodies and genders built into “neutral” icons. Isotype’s dream of a universal picture language was progressive and also limited by its makers’ perspective.</p>`,
  questions: ['Which icons on your phone are really symbols you had to learn?', 'Who is the default person in your icon family? Is that a choice?', 'Neurath wanted statistics for everyone. What would a contemporary Isotype need to change?'],
  quiz: [
    { q: 'In Peirce’s terms, smoke as a sign of fire is…', options: ['An icon', 'An index', 'A symbol', 'A glyph'], answer: 1, why: 'An index has a causal or physical connection to its object.' },
    { q: 'Isotype was developed primarily to…', options: ['Sell products', 'Make social and economic information widely understandable', 'Decorate textiles', 'Replace alphabets'], answer: 1, why: 'Neurath’s project was educational and social.' },
    { q: 'A floppy-disk “save” icon for people who never used floppy disks functions mainly as a…', options: ['Symbol (learned convention)', 'Icon (resemblance)', 'Index', 'Gestalt'], answer: 0, why: 'Without the referent, it works by learned convention.' }
  ]
},
8: {
  thesis: 'Brand identity creates meaning and value for organizations. It is a creative craft and an economic practice worth seeing clearly.',
  frameworks: [
    { name: 'Brand as meaning system', who: 'Semiotic approaches to branding (building on Barthes)', idea: 'A common framing defines brand as perception, identity as visual system and logo as identifier. Semiotically, an identity attaches connotations (trust, innovation, warmth) to signs a company controls. Consistency is how those connotations accumulate.', apply: 'Positioning statement (Assignment 8.1): name the connotation you want the mark to carry.' },
    { name: 'Corporate identity tradition', who: 'Paul Rand (IBM, ABC, UPS marks), Chermayeff & Geismar, Wally Olins (<i>Corporate Identity</i>, 1989)', idea: 'Mid-century identity designers made the logo a reduced, scalable sign and the identity a system managed through guidelines. This tradition shaped the process you learned.', apply: 'Mark system (Exercise 8.3, in Assignment 8.2): primary, secondary and monochrome versions are this tradition’s toolkit.' },
    { name: 'Commodification', who: 'Vincent Mosco, <i>The Political Economy of Communication</i> (2009), ch. 1', idea: 'Mosco describes communication industries as turning content, audiences and labor into commodities. Branding helps turn attention and loyalty into value.', apply: 'In your competitive audit, ask what each brand is really selling: product, identity, belonging?' },
    { name: 'The designer as brander', who: 'Ruben Pater, <i>CAPS LOCK</i> (2021), “The Designer as Brander”', idea: 'Pater traces how marks, corporate identity, “contrabranding” and city branding serve capital, including how rebellion itself gets branded.', apply: 'Reflection: where does your fictional client’s identity sit on this spectrum?' },
    { name: 'Critiques of branding culture', who: 'Naomi Klein, <i>No Logo</i> (1999)', idea: 'Klein documented how brands moved from products to lifestyles, and the labor and public-space costs of that shift.', apply: 'Use it as a counter-voice in your style-guide rationale.' }
  ],
  critical: `<p>You can do excellent commercial work and still think critically about it. The goal is a designer who understands what identities <i>do</i> in the world: for clients, for audiences, and for the people who make the products.</p>`,
  questions: ['Pick a logo you have designed or admire. What does it connote, and which signs carry that connotation?', 'Is a city brand a public service or a sales tool? Can it be both?', 'What would an identity designed for a cooperative or community group do differently?'],
  quiz: [
    { q: 'In the perception / system / identifier framing, the brand is…', options: ['The logo', 'The audience’s perception of the organization', 'The style guide', 'The color palette'], answer: 1, why: 'Brand = perception; identity = visual system; logo = identifier.' },
    { q: 'Mosco’s concept of commodification describes…', options: ['Making vector shapes', 'Turning content, audiences and labor into things exchanged for value', 'Kerning', 'Color blending'], answer: 1, why: 'Mosco: commodifying content, audiences and labor.' },
    { q: 'In semiotic terms, a brand identity tries to attach consistent ___ to signs it controls.', options: ['Pixels', 'Connotations', 'Anchor points', 'Margins'], answer: 1, why: 'Identities build up associations (connotations) through consistent use.' }
  ]
},
9: {
  thesis: 'Pattern and ornament have been both celebrated and condemned. Systems thinking lets a visual language grow beyond one designer.',
  frameworks: [
    { name: 'Ornament as grammar', who: 'Owen Jones, <i>The Grammar of Ornament</i> (1856)', idea: 'Jones catalogued ornament from many cultures and derived principles (geometry, conventionalized nature). It was influential, and also a colonial-era project of collecting other cultures’ forms.', apply: 'Three seamless patterns (Exercise 9.1, in Assignment 9.1): derive principles, don’t copy motifs.' },
    { name: 'Ornament and crime', who: 'Adolf Loos (lecture c. 1910)', idea: 'Loos attacked ornament as wasteful and backward, a stance that fed modernist minimalism. The argument was also loaded with cultural and racial hierarchy.', apply: 'Ask whether your pattern adds meaning, joy, identity or only decoration, and whether that distinction is fair.' },
    { name: 'Constructivist textiles', who: 'Lyubov Popova & Varvara Stepanova (1920s); see Lodder', idea: 'Popova and Stepanova designed geometric textiles for mass production, bringing avant-garde form into everyday life rather than galleries.', apply: 'Logo-derived motif (Exercise 9.2, in Assignment 9.2): your pattern is the identity entering everyday objects.' },
    { name: 'Geometric traditions', who: 'Islamic geometric design (and many textile traditions)', idea: 'Complex patterns can grow from simple constructions (circles, grids, rotations).', apply: 'Use Repeat > Radial and grid constructions to understand the geometry, with credit and without lifting sacred motifs.' },
    { name: 'Design systems', who: 'Brad Frost, <i>Atomic Design</i> (2016); brand-system practice', idea: 'Systems break design into reusable parts (atoms → molecules → organisms) and rules, so many people can make consistent new work.', apply: 'System in three formats (Exercise 9.3, in Assignment 9.2): document your rules, not just your outputs.' }
  ],
  critical: `<p>Pater’s “Cultural Thievery” asks when borrowing becomes taking. Patterns travel easily as decoration, so credit, context and permission matter.</p>`,
  questions: ['Loos called ornament a crime. Make the case that it can be a form of care or identity.', 'When does a pattern borrowed from another culture become appropriation?', 'What is the smallest set of rules that would let someone else extend your system?'],
  quiz: [
    { q: 'Adolf Loos’ “Ornament and Crime” argued…', options: ['For more ornament', 'That ornament was wasteful and backward', 'For Islamic patterns', 'For brand guidelines'], answer: 1, why: 'Loos’ attack on ornament fed modernist minimalism, and carried cultural prejudice.' },
    { q: 'Popova and Stepanova are known in design history for…', options: ['Swiss posters', 'Constructivist textile designs for mass production', 'The FedEx logo', 'Isotype'], answer: 1, why: 'Their textiles brought Constructivist geometry into everyday production.' },
    { q: 'A design system mainly documents…', options: ['Finished files only', 'Reusable parts and the rules for combining them', 'The client’s budget', 'Font licenses only'], answer: 1, why: 'Systems are rules plus components.' }
  ]
},
10: {
  thesis: 'Photographs are constructed. Framing, selection and technology shape what an image seems to prove.',
  frameworks: [
    { name: 'Rhetoric of the image', who: 'Roland Barthes, “Rhetoric of the Image” (1964)', idea: 'Barthes analyzed an advertising photo’s literal (denoted) and cultural (connoted) messages, and showed how captions <b>anchor</b> meaning, choosing one reading among many.', apply: 'Five crops (Exercise 10.1, in Assignment 10.1): write captions that anchor each crop to a different story.' },
    { name: 'Studium & punctum', who: 'Roland Barthes, <i>Camera Lucida</i> (1980)', idea: '<i>Studium</i> is the general, cultural interest of a photo. <i>Punctum</i> is the detail that personally “pierces” a viewer.', apply: 'In your treatment posters (Exercise 10.2, in Assignment 10.2), decide whether you’re designing for studium or punctum.' },
    { name: 'Photography and power', who: 'Susan Sontag, <i>On Photography</i> (1977); John Berger, <i>Ways of Seeing</i> (1972)', idea: 'To photograph is to frame and possess. Images of others can inform, exploit or aestheticize suffering.', apply: 'Representation audit (Exercise 10.3, in Assignment 10.1): who holds the camera, and who is looked at?' },
    { name: 'The gaze', who: 'Laura Mulvey, “Visual Pleasure and Narrative Cinema” (1975)', idea: 'Mulvey described how film positioned women as objects of a male gaze. The idea extends to advertising and editorial imagery.', apply: 'Audit roles: who acts, who is displayed?' },
    { name: 'Calibrated bias', who: 'Pater, “Shirley and the China Girls” and “The Face of Image Technology”', idea: 'Photo and film technology was historically calibrated to lighter skin, so “neutral” technology carried bias.', apply: 'When you adjust images (Curves, color), check skin tones across your whole set.' }
  ],
  critical: `<p><i>Extra Bold</i> includes Susan Sontag among its profiled lives (p. 116). Pater’s “Fake Diversity” and “The Family of Man” show how images can perform inclusion without sharing power.</p>`,
  questions: ['Show how a caption can reverse a photo’s meaning.', 'Is stock photography of “diverse teams” a step forward or a performance?', 'What would a community-controlled photo shoot change?'],
  quiz: [
    { q: 'In Barthes’ “Rhetoric of the Image,” anchorage refers to…', options: ['Locking layers', 'Text (e.g. a caption) fixing one meaning of an image', 'Grid alignment', 'Clipping masks'], answer: 1, why: 'Captions anchor an image to a chosen reading.' },
    { q: 'Barthes’ <i>punctum</i> is…', options: ['The general cultural interest of a photo', 'A detail that personally pierces the viewer', 'The focal point of a grid', 'A camera setting'], answer: 1, why: 'Studium is general interest; punctum is the personal sting.' },
    { q: 'The “Shirley card” history shows that…', options: ['Cameras are neutral', 'Technical standards can encode bias', 'Color is not cultural', 'Film is obsolete'], answer: 1, why: 'Calibration to one skin tone disadvantaged others.' }
  ]
},
11: {
  thesis: 'Accessibility is not a checklist added at the end. It is a question of who designs, for whom, and who is assumed to be “normal.”',
  frameworks: [
    { name: 'Social model of disability', who: 'Disability rights movement (UK, 1970s–80s; e.g. Mike Oliver)', idea: 'The medical model locates disability in the body. The social model locates it in environments and designs that exclude. Stairs disable; ramps enable.', apply: 'Form redesign (Exercise 11.2, in Assignment 11.2): find the barriers the form creates.' },
    { name: 'Universal design', who: 'Ronald Mace and colleagues (Center for Universal Design, NC State; principles 1997)', idea: 'Design usable by as many people as possible without adaptation: equitable use, flexibility, simple and intuitive, perceptible information, tolerance for error, low effort, appropriate size and space.', apply: 'Use the principles as a checklist for your bilingual flyer.' },
    { name: 'Intersectionality', who: 'Kimberlé Crenshaw (1989); <i>Extra Bold</i> (p. 16)', idea: 'Systems of disadvantage overlap: race, gender, class, disability and language combine in specific ways a single-issue view misses.', apply: 'Bilingual flyer: who is excluded by language <i>and</i> literacy <i>and</i> access to the internet?' },
    { name: 'Design justice', who: 'Sasha Costanza-Chock, <i>Design Justice</i> (2020)', idea: 'Costanza-Chock uses Patricia Hill Collins’ “matrix of domination” to show how design distributes benefits and burdens, and argues for community-led design (“Nothing about Us without Us”).', apply: 'Project 4: involve affected people before you design.' },
    { name: 'Graphical integrity', who: 'Edward Tufte, <i>The Visual Display of Quantitative Information</i> (1983)', idea: 'Tufte argued that graphics should represent data proportionally and avoid decoration that distorts (“chartjunk”) and his “lie factor.”', apply: 'Honest infographic (Exercise 11.3, in Assignment 11.2): check that areas and lengths match the numbers.' }
  ],
  critical: `<p><i>Extra Bold</i> (“Disability Theory,” “Meet Mythical Norm,” “Equality vs. Equity”) and Pater (“Misinformation Graphics,” “Architecture of Choice,” “Form Fail”) both argue that exclusion is usually designed in by default rather than intended. WCAG ratios are a floor, not a goal.</p>`,
  questions: ['Using the social model, what in your city “disables” people?', 'What is the difference between designing <i>for</i> and designing <i>with</i> a community?', 'Find a chart that misleads without containing false numbers. How does it do it?'],
  quiz: [
    { q: 'The social model of disability locates disability primarily in…', options: ['Individual bodies', 'Environments and designs that exclude', 'Medical diagnoses', 'Fonts'], answer: 1, why: 'Barriers in the environment disable; design can remove them.' },
    { q: '“Nothing about Us without Us” is central to…', options: ['Swiss style', 'Design justice and disability rights', 'Isotype', 'Atomic design'], answer: 1, why: 'Costanza-Chock’s ch. 2 title uses this disability-rights slogan.' },
    { q: 'Intersectionality was named by…', options: ['Kimberlé Crenshaw', 'Edward Tufte', 'Josef Albers', 'Otto Neurath'], answer: 0, why: 'Crenshaw, 1989.' },
    { q: 'Tufte’s “lie factor” measures…', options: ['Contrast ratio', 'Mismatch between the size of an effect in a graphic and in the data', 'Kerning errors', 'Brand dishonesty'], answer: 1, why: 'It compares graphical change to data change.' }
  ]
},
12: {
  thesis: 'Art direction and campaigns operate inside economies of attention and ownership, and social movements have long built their own visual cultures.',
  frameworks: [
    { name: 'Political economy of communication', who: 'Vincent Mosco (2009)', idea: 'Mosco analyzes communication through commodification (turning things into exchange value), spatialization (overcoming distance, corporate concentration) and structuration (how structures and human agency shape each other).', apply: 'Creative brief (Exercise 12.1, in Assignment 12.1): add a line on who owns the channels your campaign depends on.' },
    { name: 'Communication and capitalism', who: 'Christian Fuchs, <i>Communication and Capitalism</i> (2020)', idea: 'Fuchs develops a critical theory of communication: how communication is shaped by capitalism and how it could support a more democratic, commons-based society.', apply: 'Public-interest campaign: compare platform-dependent and community-owned distribution.' },
    { name: 'Social movement visual culture', who: '<i>Signs of Change</i> (Greenwald & MacPhee, eds., 2010)', idea: 'Movements from the 1960s to now produced posters, banners, zines and actions as collective cultural production, often anonymous, fast and participatory.', apply: 'Unified campaign (Exercise 12.2, in Assignment 12.2): borrow the logic (repeatable, reproducible, shareable), not just the look.' },
    { name: 'Design as commons and collective practice', who: 'Ruben Pater, <i>CAPS LOCK</i> (2021), Part 3 and the six collectives', idea: 'Pater examines designer-as-activist rhetoric critically and profiles collectives (e.g. Brave New Alps, Common Knowledge, Cooperativa de Diseño, Open Source Publishing) that work without bosses or toward the commons.', apply: 'Present/critique/revise (Exercise 12.3, in Assignment 12.2): reflect on how your process distributes credit and power.' },
    { name: 'Design narratives & pedagogies', who: 'Costanza-Chock, <i>Design Justice</i>, ch. 3 & 5', idea: 'Who gets credited with design stories, and how design is taught, both shape who becomes a designer.', apply: 'Credit collaborators and community contributors in your final presentation.' }
  ],
  critical: `<p>Art direction is power over how a message looks and who it addresses. In public-interest work, ask how the campaign could be <i>owned</i> by the community after you leave.</p>`,
  questions: ['Which parts of your campaign would still work if one platform disappeared?', 'Pater is skeptical of “designer as activist” rhetoric. What would make your work activism rather than its image?', 'How should credit be shared in co-designed work?'],
  quiz: [
    { q: 'Mosco’s three entry points for political economy are commodification, spatialization and…', options: ['Kerning', 'Structuration', 'Gamification', 'Minimalism'], answer: 1, why: 'Ch. 1 includes “Structuration: Social structure and human agency.”' },
    { q: '<i>Signs of Change</i> documents…', options: ['Corporate logos', 'Social movement visual cultures from the 1960s to now', 'Swiss grids', 'Font technology'], answer: 1, why: 'It is a catalog of social-movement graphics and culture.' },
    { q: 'Pater’s CAPS LOCK profiles design collectives mainly to show…', options: ['How to win awards', 'Practical alternatives to competitive, exploitative design work', 'New software', 'Branding trends'], answer: 1, why: 'The collectives show non-capitalist ways of organizing design work.' }
  ]
}
};

/* Theory foundations inserted into Module 1 lessons */
LESSONS['1-1'].sections.splice(1, 0, { id: 'theory', title: 'Theory foundations', stage: 'explain', html: `
<p>Before the lectures, here are the ideas underneath them. You will meet these thinkers again across the course.</p>
<div class="grid two">
<div class="card"><p class="eyebrow">Perception</p><h3>Arnheim’s perceptual forces</h3><p>Rudolf Arnheim (<i>Art and Visual Perception</i>, 1954) treated the frame as a field of forces with an invisible structure of center, axes and diagonals. Shapes are pulled by that structure; balance is forces in equilibrium. The picture-plane and tension demos are experiments in his theory.</p></div>
<div class="card"><p class="eyebrow">Perception</p><h3>Gestalt psychology</h3><p>Wertheimer, Köhler and Koffka (1910s–20s) showed that we perceive wholes, not just parts, and that we organize the field into the simplest stable reading (<i>Prägnanz</i>). Isolation, grouping and unity are Gestalt effects. Module 2 goes deeper.</p></div>
<div class="card"><p class="eyebrow">History of pedagogy</p><h3>Elements & principles</h3><p>The list of “elements and principles” is a teaching system from Bauhaus foundation courses (Itten, Kandinsky’s <i>Point and Line to Plane</i>, 1926, Klee) and their postwar descendants. It is powerful and also partial: it describes form well and meaning poorly.</p></div>
<div class="card"><p class="eyebrow">Critical lens</p><h3>No neutral eye</h3><p>John Berger (<i>Ways of Seeing</i>, 1972) argued that seeing is shaped by knowledge and belief. Pater (<i>The Politics of Design</i>) applies this to design: there is no neutral position, including minimalism. Lupton et al. (<i>Extra Bold</i>) ask who the “mythical norm” viewer is.</p></div>
</div>
<div class="callout"><p><b>How to use theory in this course.</b> Each module has a <i>theory → practice</i> link: a named idea, and an exercise where you test it. In critiques, cite the idea (“this is a Prägnanz problem: the viewer resolves it as one shape”) rather than taste (“I like it”).</p></div>
<h3>Discuss</h3><ol><li>Which effects in this lesson feel universal to you, and which feel learned?</li><li>What does the elements-and-principles vocabulary leave out?</li></ol>` });

LESSONS['1-2'].sections.splice(1, 0, { id: 'theory', title: 'Theory foundations', stage: 'explain', html: `
<div class="grid two">
<div class="card"><p class="eyebrow">Modernism</p><h3>Order as ethics</h3><p>Tschichold (<i>Die neue Typographie</i>, 1928) and the Swiss designers who followed (Müller-Brockmann, Ruder, Hofmann) treated clear hierarchy and grids as social responsibility: information made accessible to all. Lesson 1.2’s methods come from this tradition.</p></div>
<div class="card"><p class="eyebrow">Cognition</p><h3>Cognitive load</h3><p>John Sweller’s cognitive load theory (1988) explains why consistent structure helps: working memory is limited, so predictable hierarchy and spacing leave attention for content.</p></div>
<div class="card"><p class="eyebrow">Perception</p><h3>Grouping</h3><p>Proximity, similarity and common region (Wertheimer; Palmer) are the perceptual basis of spacing systems. Internal &lt; external spacing is applied Gestalt.</p></div>
<div class="card"><p class="eyebrow">Critical lens</p><h3>Whose order?</h3><p>Pater’s “Modernist Men” questions whose design got called universal. <i>CAPS LOCK</i>’s “Designer as Engineer” links standardized forms and documents to bureaucracy and markets. Hierarchy decides what matters first, and that is a value judgment.</p></div>
</div>
<h3>Discuss</h3><ol><li>In the Fix-It Saturday assignment, who decides what the audience needs first?</li><li>Is a perfectly organized page ever inhospitable?</li></ol>` });

LESSONS['1-1'].sections.find(s => s.type === 'quiz').questions.push(
  { q: 'Rudolf Arnheim described the frame as…', options: ['An empty container', 'A field of perceptual forces with an implied structure', 'A printing term', 'A Gestalt law'], answer: 1, why: 'Arnheim’s “structural skeleton”: center, axes and diagonals that act on shapes.' },
  { q: 'Why does this course treat the elements-and-principles list critically?', options: ['It is wrong', 'It is a historical teaching system (Bauhaus-derived) that describes form well but meaning and culture less well', 'It is too new', 'It is only for logos'], answer: 1, why: 'Useful vocabulary, partial view.' });
LESSONS['1-2'].sections.find(s => s.type === 'quiz').questions.push(
  { q: 'Cognitive load theory supports consistent hierarchy because…', options: ['It is fashionable', 'Working memory is limited; predictable structure frees attention', 'Grids save paper', 'It is a Gestalt law'], answer: 1, why: 'Sweller: reduce extraneous load.' });
