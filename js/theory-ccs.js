/* Theory strand, part 2: ideas from Armand Mattelart & Seth Siegelaub (eds.),
   Communication and Class Struggle, vol. 1 (1979) and vol. 2 (1983), International General.
   Everything here is paraphrased from the essays. "from p." is where the essay begins in the printed book.
   Adds to THEORY, READING_LIBRARY and GLOSSARY; load after course.js and theory.js. */
'use strict';
(() => {
  const V1 = p => `<i>Communication and Class Struggle</i>, vol. 1 (from p. ${p})`;
  const V2 = p => `<i>Communication and Class Struggle</i>, vol. 2 (from p. ${p})`;

  const ADD = {
    1: {
      frameworks: [
        { name: 'The trained eye', who: `Edwin Hoernle, “The Worker’s Eye” (1930), ${V2(176)}`, idea: 'Hoernle wrote for an association of worker-photographers in Germany. He argued that two people with the same eyes can look at the same street and notice different things, because position and experience decide what registers. He also thought illustrated papers, films and ads train people to see through someone else’s interests, so seeing has to be practiced deliberately.', apply: 'Flyer rescue (Exercise 1.3): before diagnosing, write down what you noticed first. Ask someone with a different job or background to do the same, and compare.' },
        { name: 'Ruling ideas look like common sense', who: `Karl Marx & Friedrich Engels, “Ruling Class and Ruling Ideas” (1845), ${V1(98)}`, idea: 'They argued that the groups who control material production also have most control over the production of ideas, and that a dominant group tends to present its own interests as everyone’s. For designers, this is a question to ask of words like “clean,” “professional” and “timeless”: whose taste is being presented as universal?', apply: 'In your next critique, replace one “it looks professional” with a reason: professional to whom, and by what standard?' }
      ],
      questions: ['Hoernle says we are trained to see. What has trained your eye: which feeds, shops, schools or jobs?'],
      quiz: [{ q: 'In “The Worker’s Eye,” Hoernle’s main claim is that…', options: ['Workers have physically different eyes', 'What we notice is shaped by social position and can be trained', 'Cameras are always neutral', 'Only professionals can take good photos'], answer: 1, why: 'He rejects the biological reading: the difference lies between the retina and what the mind registers.' }]
    },
    4: {
      frameworks: [
        { name: 'Form should intensify content', who: `El Lissitzky, “The Future of the Book” (1926), ${V2(267)}`, idea: 'Lissitzky described words as having two dimensions: sound, which unfolds in time, and display, which occupies space. He wanted the book to use both. Reading Marinetti, he stressed that typographic experiment is not a game with form for its own sake; the form should make new content act more strongly. He also admired photomontage but warned that because it looks easy, it slips into banality.', apply: 'Six type-only posters (Exercise 4.1, in Assignment 4.1): for each one, finish the sentence “the form makes the word stronger because…”. If you can’t, the effect is decoration.' }
      ],
      questions: ['Find an expressive type treatment you like. Does its form intensify the content, or would it work equally well on any other word?'],
      quiz: [{ q: 'For Lissitzky, typographic experiment is justified when…', options: ['It uses as many typefaces as possible', 'The form intensifies what the content is doing', 'It avoids photography', 'It follows a strict grid'], answer: 1, why: 'He argues against playing with form as form.' }]
    },
    5: {
      frameworks: [
        { name: 'Color as political identity', who: `David Kunzle, “Art in Chile’s Revolutionary Process: Guerrilla Muralist Brigades” (1973), ${V2(372)}`, idea: 'Kunzle reports that during Chile’s 1970 election campaign, rival parties’ wall slogans could be told apart by color: blue on white for the right, blue and red on white for the Christian Democrats, red letters outlined in black on white for Popular Unity. Painters then avoided colors linked to opponents. The meaning came from use in a particular place and moment, not from the hues themselves.', apply: 'Four emotional recolorings (Exercise 5.2): for one palette, list which parties, teams, flags or companies already “own” it where you live.' }
      ],
      questions: ['Which color combination in your area would be read politically before it was read aesthetically?'],
      quiz: [{ q: 'In Kunzle’s account of Chilean wall slogans, colors identified parties because…', options: ['Each hue has a fixed psychological effect', 'Repeated use in that campaign made the association', 'Paint was limited to two colors', 'The law required it'], answer: 1, why: 'It was a convention built through use, which is how most color meaning works.' }]
    },
    6: {
      frameworks: [
        { name: 'Page, poster, book', who: `El Lissitzky, “The Future of the Book” (1926), ${V2(267)}`, idea: 'Lissitzky described early Soviet posters as book pages pulled apart, enlarged and put up in the street, meant to be read at close range rather than glimpsed from a car. He imagined gathering such a series back into a book. The same content changes with scale, sequence and reading distance, so the format is part of the message.', apply: 'One article, three grids (Exercise 6.2, in Assignment 6.1): add a fourth version, the article as a wall series of four sheets. What has to change when people read it standing up?' }
      ],
      questions: ['What does a reader gain and lose when a multi-page layout becomes a poster or a carousel of slides?']
    },
    7: {
      frameworks: [
        { name: 'Choosing symbols people can read', who: `David Kunzle on the Ramona Parra Brigades (1973), ${V2(372)}`, idea: 'Kunzle says the brigades judged their first picture murals too abstract, then built a small vocabulary of plain symbols: hands, doves, flowers, stars, an ear of corn, a factory chimney. Simple images could be understood widely and repeated by new painters. He concludes that people without art training do respond to symbolic art, not only to realistic illustration.', apply: '30 symbol sketches (Exercise 7.1, in Assignment 7.1): show your three strongest to people outside design. Keep the one they can name <i>and</i> redraw from memory.' },
        { name: 'Are pictures really international?', who: `El Lissitzky, “The Future of the Book” (1926), ${V2(267)}`, idea: 'Lissitzky hoped picture-based writing could cross languages because a sign would stand for a concept rather than a sound. It is the same hope behind Isotype. Treat it as an ambition, not a fact: his account of Chinese writing is oversimplified, and readers still have to learn what a pictogram means.', apply: 'Eight-icon family (Exercise 7.2, in Assignment 7.2): mark which icons depend on local knowledge, and give those a text label.' }
      ],
      questions: ['When is it respectful to simplify for an audience, and when is it condescending? What did the brigades do to tell the difference?'],
      quiz: [{ q: 'Why did the Ramona Parra Brigades change their early picture murals, according to Kunzle?', options: ['They were too expensive', 'They felt the designs were too abstract to reach a wide public', 'They were asked to use photographs', 'The walls were too small'], answer: 1, why: 'They moved to a vocabulary of simple, widely understood symbols.' }]
    },
    8: {
      frameworks: [
        { name: 'Advertising produces consumers', who: `Stuart Ewen, “Advertising as Social Production” (1969), ${V1(232)}`, idea: 'Ewen argues that mass production in the 1910s–20s needed mass buyers, so US advertising set out to create habits and desires, not only to announce goods. He shows ads shifting from describing the product to making readers judge themselves (their hands, their breath, how others see them), with the product as the cure.', apply: 'Three concepts, one client (Exercise 8.1, in Assignment 8.1): check your positioning statement. Does it say something true about the client, or does it work by making the audience feel inadequate?' },
        { name: 'The commodity fetish', who: `Karl Marx, “The Mystery of the Fetishistic Character of Commodities” (1867), ${V1(80)}`, idea: '“Fetish” here means giving an object powers of its own. Marx argued that when things are made for exchange, relations between the people who made them show up as relations between products, as if value were a natural property of the object. A brand can deepen this: the mark seems to hold the value, and the labor behind it disappears from view.', apply: 'Mark system (Exercise 8.3, in Assignment 8.2): list everyone whose work stands behind the mark. Could the identity show any of them?' },
        { name: '“Modern” as a sales pitch', who: `Michèle Mattelart, “Notes on ‘Modernity’: A Way of Reading Women’s Magazines” (1971), ${V1(158)}`, idea: 'Studying magazines sold in Chile, Mattelart argued that constant novelty (new looks, new products, new lifestyles) can stand in for change while leaving the social order as it was. She also showed how the lifestyle of one comfortable group was presented as if it were every woman’s.', apply: 'When a client asks for a “modern” look, write down what is actually changing in the organization. If nothing is, say so in the brief.' }
      ],
      questions: ['Find a recent rebrand. What changed in the organization, and what changed only on the surface?'],
      quiz: [{ q: 'Ewen argues that 1920s US advertising increasingly focused on…', options: ['Technical details of the product', 'Making readers self-conscious so that products looked like solutions', 'Discouraging spending', 'Government announcements'], answer: 1, why: 'Attention moved from the product’s qualities to the reader’s anxieties.' }]
    },
    9: {
      frameworks: [
        { name: 'A system many hands can run', who: `David Kunzle on the Ramona Parra Brigades (1973), ${V2(372)}`, idea: 'Kunzle describes teams of up to twelve, mostly teenagers and students, painting huge walls quickly with clear roles: one traces the outlines, one fills the letters, one paints the background, others add contours and touch up. A shared repertory of images let new brigades join in. Work was signed with the group’s initials, and each session ended with group critique.', apply: 'System in three formats (Exercise 9.3, in Assignment 9.2): hand your rules to a classmate and have them make a fourth piece without your help. Fix whatever they had to guess.' }
      ],
      questions: ['Which parts of your system need your own eye, and which could anyone carry out? Is that a strength or a weakness?'],
      quiz: [{ q: 'What made the brigades’ murals repeatable by new teams?', options: ['Expensive spray equipment', 'Defined roles and a shared repertory of simple images', 'A single master artist at every wall', 'Printed stencils from abroad'], answer: 1, why: 'Kunzle notes they could not afford spray equipment; roles and a common vocabulary did the work.' }]
    },
    10: {
      frameworks: [
        { name: 'Captions and sequence decide meaning', who: `Willi Münzenberg, “Tasks and Aims of the International Worker-Photographer Movement” (1931), ${V2(179)}`, idea: 'Münzenberg, a publisher and political organizer, said the decisive effect of press photography comes from which pictures sit side by side and what the captions say. An editor can use those choices to turn a photograph into its opposite. He wrote this to recruit photographers to his own cause, so the warning applies to his side too.', apply: 'Five crops of one image (Exercise 10.1, in Assignment 10.1): write two opposing captions for one crop. Then decide which you could defend as fair.' },
        { name: 'Who holds the camera?', who: `Franz Höllering, “The Conquest of the Machines That Can Observe Things” (1928), ${V2(174)}`, idea: 'Höllering argued that the same recording technology can serve freedom or control, depending on who owns it, and pointed to police using photographs to identify demonstrators. He also believed machines could record objectively. Later critics such as Sontag and Pater give good reasons to doubt that part.', apply: 'Representation audit (Exercise 10.3, in Assignment 10.1): add a column for who made or commissioned each image, if you can find out.' }
      ],
      questions: ['Höllering thought a camera could be objective in the right hands. Use one of your own crops to argue for or against him.'],
      quiz: [{ q: 'For Münzenberg, the decisive political effect of press photos comes from…', options: ['Sharpness and exposure', 'Placement beside other pictures, plus captions and text', 'The brand of camera', 'Printing in color'], answer: 1, why: 'Sequence and caption can reverse what a photo seems to say.' }]
    },
    11: {
      frameworks: [
        { name: 'What a survey leaves out', who: `Pierre Bourdieu, “Public Opinion Does Not Exist” (1972), ${V1(124)}`, idea: 'Bourdieu questioned three assumptions behind opinion polls: that everyone has an opinion on the topic, that all opinions carry equal weight, and that everyone agrees the question is worth asking. He also showed how dropping the “no reply” answers changes the result. A neat percentage can hide a conflict.', apply: 'Honest infographic (Exercise 11.3, in Assignment 11.2): show the exact question, the sample size and the non-responses, not only the percentage.' },
        { name: 'Language, access and exposure', who: `Robin Murray & Tom Wengraf, “Notes on Communications Systems” (1970), ${V1(185)}`, idea: 'Murray and Wengraf ask who is able to send messages, who can receive them, and who can’t avoid them. When schools, courts and offices work only in one group’s language, that language becomes a gate. They also treat street signs and billboards as messages people can’t easily refuse.', apply: 'Accessible bilingual flyer (Exercise 11.1, in Assignment 11.1): list what a reader of each language can do after reading. If one list is shorter, the flyer isn’t equal yet.' }
      ],
      questions: ['Look at a form or survey you filled in recently. Which answer did you want to give that it had no place for?'],
      quiz: [{ q: 'Bourdieu’s point about “no reply” answers is that…', options: ['They should always be deleted', 'Leaving them out is a choice that changes what the result seems to say', 'They prove the poll was fraudulent', 'They only matter in elections'], answer: 1, why: 'Removing them creates an impression of consensus. Report them.' }]
    },
    12: {
      frameworks: [
        { name: 'From distribution to communication', who: `Bertolt Brecht, “Radio as a Means of Communication” (1930), ${V2(169)}`, idea: 'Brecht complained that radio only handed things out. He proposed turning it into a two-way system in which listeners also speak and are connected with each other. He called the idea utopian and asked why it was. The same test applies to a campaign: does it only broadcast, or can people answer?', apply: 'Unified campaign (Exercise 12.2, in Assignment 12.2): add one piece that lets people reply or contribute, such as a fill-in poster, a question wall or an open template.' },
        { name: 'Public sphere, and whose public?', who: `Jürgen Habermas, “The Public Sphere” (1964), ${V1(198)}; Oskar Negt & Alexander Kluge, “The Proletarian Public Sphere” (1972), ${V2(92)}`, idea: 'Habermas describes a space between society and the state where citizens can discuss shared concerns, in principle open to all. Negt and Kluge respond from the experience of workers: interests that the official public ignores can only develop when people organize a public form of their own. “The public” is not one audience.', apply: 'Creative brief (Exercise 12.1, in Assignment 12.1): replace “the general public” with the actual places where your audience already talks to each other.' },
        { name: 'The work as a meeting', who: `Fernando Solanas & Octavio Getino, “Towards a Third Cinema” (1969), ${V2(220)}`, idea: 'These Argentine filmmakers contrasted the commercial film industry (first cinema) and the director’s personal film (second cinema) with a third cinema tied to liberation movements. At their underground screenings they found that the discussion mattered more than the film, so they began planning the whole event and treating viewers as participants.', apply: 'Present, critique, revise (Exercise 12.3, in Assignment 12.2): design the meeting around your work (the room, the question, what people take home), not only the work.' }
      ],
      questions: ['Brecht asked why two-way media seemed utopian. Social platforms let everyone post. Did they deliver what he wanted? What is missing?'],
      quiz: [
        { q: 'Brecht wanted radio to change from…', options: ['Music to news', 'A distribution system to a two-way communication system', 'Public to private ownership', 'Live to recorded programs'], answer: 1, why: 'Listeners should be able to speak and connect, not only receive.' },
        { q: 'In Solanas and Getino’s “film act,” the audience is…', options: ['A market to be measured', 'A group of participants in a meeting', 'Expected to stay silent', 'Replaced by critics'], answer: 1, why: 'The film opens a discussion in which viewers become participants.' }
      ]
    }
  };

  Object.entries(ADD).forEach(([n, a]) => ['frameworks', 'questions', 'quiz'].forEach(k => THEORY[n][k].push(...(a[k] || []))));

  READING_LIBRARY.push(
    { b: '<i>Communication and Class Struggle</i>, vol. 1: <i>Capitalism, Imperialism</i> (A. Mattelart & Siegelaub, eds., 1979)', use: 'Modules 1, 8, 11, 12', note: 'Anthology of mostly Marxist writing on media. Start with: Marx on commodities (p. 80); Marx & Engels on ruling ideas (p. 98); Bourdieu on polls (p. 124); Michèle Mattelart on women’s magazines (p. 158); Murray & Wengraf (p. 185); Habermas (p. 198); Ewen on advertising (p. 232).' },
    { b: '<i>Communication and Class Struggle</i>, vol. 2: <i>Liberation, Socialism</i> (A. Mattelart & Siegelaub, eds., 1983)', use: 'Modules 1, 4–7, 9, 10, 12, Project 4', note: 'The more design-focused volume. Start with: Negt & Kluge (p. 92); Brecht on radio (p. 169); the worker-photographers Höllering, Hoernle and Münzenberg (pp. 174–179); Solanas & Getino on third cinema (p. 220); Lissitzky on the book (p. 267); Kunzle on Chile’s mural brigades (p. 372). Many texts were written to persuade; read them as arguments and as historical documents.' });

  GLOSSARY.push(
    ['Commodity fetish', 'Marx’s term for treating a product’s value as a natural property of the object, which hides the labor and social relations behind it.'],
    ['Public sphere', 'Habermas’s term for the space where people discuss shared concerns, between private life and the state. Others, such as Negt and Kluge, stress that there are several publics.'],
    ['Two-way communication', 'Brecht’s demand that audiences be able to answer and connect, not only receive. A useful test for campaigns.']);
})();
