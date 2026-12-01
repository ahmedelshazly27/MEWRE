import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl21-l03",
  title: "How to look at art: perspective, Islamic geometry and calligraphy, Impressionism and modernism",
  summary:
    "Four ways artists have answered the question 'what is a picture for?': Renaissance linear perspective (a window on one viewpoint), Islamic geometric art and calligraphy (order and the word, not the illusion), Impressionism (light and the passing moment) and modernism (many viewpoints, pure form, and the question 'what is art?'). Plus a four-step method for looking at anything.",
  minutes: 35,
  takeaway:
    "Before judging a work of art, ask what it is trying to do: a Renaissance painting builds a window from one viewpoint, Islamic art builds infinite order, Impressionism catches light, and modernism questions the picture itself.",
  apply:
    "This week, spend ten minutes in front of one work (a calligraphy panel in a mosque, an object at Dar al-Athar al-Islamiyyah, or a painting online) and write one line for each of Feldman's four steps: describe, analyse, interpret, judge.",
  objectives: [
    "You can explain how linear perspective works (vanishing point, horizon line, size falling with distance) and who developed it, when and where.",
    "You can describe the three main elements of Islamic art (calligraphy, geometry, vegetal ornament), the reason figures are avoided in religious settings, and the main calligraphic scripts.",
    "You can explain what the Impressionists changed and why (the Salon, paint tubes, photography), and how Cubism and Duchamp broke with the Renaissance picture.",
    "You can apply Feldman's four steps (describe, analyse, interpret, judge) to any artwork.",
  ],
  concepts: [
    { id: "pl21.linear-perspective", name: "Linear perspective", description: "The Renaissance system for drawing depth from one fixed viewpoint: parallel lines going away from the viewer meet at a vanishing point on the horizon line, and apparent size falls in proportion to distance (Brunelleschi about 1415 to 1420; Alberti, On Painting, 1435).", competency: "pl-culture", related: ["pl21.modernism", "pl21.islamic-geometry"] },
    { id: "pl21.islamic-geometry", name: "Islamic geometric art", description: "Ornament built with compass and straightedge from circles and grids into repeating star patterns that can extend without end; with calligraphy and vegetal ornament (the arabesque), the core vocabulary of Islamic art, especially in religious settings where images of living beings are avoided.", competency: "pl-culture", related: ["pl21.calligraphy", "pl21.linear-perspective"] },
    { id: "pl21.calligraphy", name: "Arabic calligraphy", description: "The art of beautiful writing, the most honoured art form in Islamic culture because it carries the Qur'an; main scripts include Kufic, Naskh, Thuluth and Nasta'liq; Ibn Muqla (died 940) gave it a proportional system based on the rhombic dot and the alif.", competency: "pl-culture", related: ["pl21.islamic-geometry", "pl21.arabic-script-reform"] },
    { id: "pl21.impressionism", name: "Impressionism", description: "A movement of painters in 1870s Paris (Monet, Renoir, Pissarro, Morisot, Degas and others) who painted modern life and changing light with visible brushstrokes, often outdoors, and exhibited independently of the official Salon from 1874.", competency: "pl-culture", related: ["pl21.modernism"] },
    { id: "pl21.modernism", name: "Modernism in art", description: "Early twentieth-century art that rejected the window-on-the-world picture: Cubism showed several viewpoints at once (Picasso and Braque, from 1907), abstraction removed recognisable subjects, and Duchamp's Fountain (1917) asked whether choosing an object can make it art.", competency: "pl-culture", related: ["pl21.impressionism", "pl21.linear-perspective"] },
    { id: "pl21.feldman-method", name: "Feldman's four steps of looking", description: "The art educator Edmund Feldman's method: describe what you see, analyse how it is put together, interpret what it means, and only then judge it.", competency: "pl-culture", related: ["pl21.linear-perspective"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four answers to 'what is a picture for?'",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Abroad, at a museum with a delegation, or at a dinner where someone mentions Monet or Picasso, most people either go quiet or say "I don't get modern art". One question changes that: **what is this work trying to do?** This lesson gives you four big answers, the story behind each, and a simple method you can use on a Renaissance painting, a Qur'an page in Dar al-Athar al-Islamiyyah or a sculpture in a hotel lobby.`,
        },
        {
          kind: "timeline",
          title: "The four traditions on one line",
          events: [
            { year: 940, label: "Death of Ibn Muqla, who set Arabic calligraphy's proportions", detail: "Abbasid vizier in Baghdad." },
            { year: 1021, label: "Ibn al-Haytham completes his Book of Optics in Cairo (approximate)", detail: "Later read in Latin in Europe." },
            { year: 1415, label: "Brunelleschi's perspective demonstration in Florence (about 1415 to 1420)" },
            { year: 1435, label: "Alberti's On Painting explains perspective in writing" },
            { year: 1453, label: "Darb-i Imam shrine, Isfahan: complex girih tile patterns" },
            { year: 1839, label: "Photography announced in Paris (the daguerreotype)" },
            { year: 1874, label: "First Impressionist exhibition, Paris" },
            { year: 1907, label: "Picasso's Les Demoiselles d'Avignon" },
            { year: 1917, label: "Duchamp's Fountain, New York" },
          ],
          caption: "Anchor dates: 1435 (perspective written down), 1874 (Impressionism), 1907 (the modernist break).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Renaissance, and who was Brunelleschi?",
          md: md`The **Renaissance** ("rebirth") was a movement in Italy from roughly 1400 to 1550 that revived the art and learning of ancient Greece and Rome. It began in **Florence**, a rich merchant republic whose wealth came from wool, cloth and banking (the Medici family were its leading bankers), and which competed with other Italian cities through buildings and art. Europe was recovering from the Black Death of 1348, which had killed perhaps a third or more of its people. **Filippo Brunelleschi** (1377 to 1446) was a Florentine goldsmith turned architect, famous for engineering the huge dome of Florence Cathedral (built 1420 to 1436). Around 1415 to 1420 he painted a small panel of Florence's Baptistery and showed, using a mirror and a peephole, that his painting matched the real building exactly from one viewpoint. The panel is lost; we know the story from his biographer. In 1435 the scholar **Leon Battista Alberti** wrote the method down in *On Painting*.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: linear perspective, the picture as a window

| | |
|---|---|
| **Statement** | "Draw the world as seen from one fixed eye: lines that go straight away from you meet at a **vanishing point** on the **horizon line** (your eye level), and things shrink in proportion to their distance." |
| **Mechanism** | Light travels in straight lines to one eye. Put a glass window between the eye and the world and trace what you see on it: that is the picture. An object twice as far away appears half as tall. Railway tracks look as if they meet at the horizon. |
| **Evidence** | **Solid** as geometry: it is the same projection a camera makes. As art history, it was one choice among many, not the discovery of "correct" painting. |
| **Limits** | It works for one eye that does not move. Wide views distort at the edges, and it cannot show what is behind or inside things. |
| **Canonical example** | Leonardo da Vinci's *Last Supper* (Milan, 1495 to 1498): all the ceiling and wall lines run to a vanishing point at Christ's head, so your eye goes where the painter wants. Masaccio's *Holy Trinity* fresco in Florence (about 1427) is one of the earliest full uses. |
| **Your world** | A 3D render of a PV plant or a substation is linear perspective done by computer. Notice where the vanishing point sits: the designer is directing your eye. |
| **Non-example** | A Persian miniature that shows a palace from above, the side and the front at once, with distant figures as large as near ones. It is not "wrong" perspective; it is a different aim: to show everything clearly and in order of importance. |
| **Say it well** | "Perspective turned the picture into a window from one eye. Brunelleschi showed it in Florence, Alberti wrote it down in 1435." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Did Ibn al-Haytham influence Renaissance perspective?",
          md: md`Ibn al-Haytham's *Book of Optics* (Cairo, completed around 1021), which argued that we see by light entering the eye, was translated into Latin around 1200 and widely read in Europe. The Florentine sculptor Lorenzo Ghiberti drew on it in his writings around 1450, and the art historian Hans Belting (*Florence and Baghdad*, 2008) argued for a deep connection. How much it shaped the painters' method is **debated**: say "an influence on the optics behind perspective", not "the inventor of perspective".`,
        },
        { kind: "xref", to: "pl08.experimental-method", note: "Ibn al-Haytham's experimental method is covered in pl08; here he matters for the optics of vision." },
        {
          kind: "explain",
          prompt: "Why do parallel railway tracks appear to meet at a point on the horizon in a perspective drawing?",
          answer: "Apparent size falls in proportion to distance, so the fixed gap between the rails looks smaller and smaller the further away it is. At an infinite distance the gap shrinks to nothing, which happens at the viewer's eye level: the horizon line. Every set of parallel lines going in the same direction converges to its own vanishing point; lines going straight away from the viewer converge at the point directly opposite the eye.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Why does Islamic art avoid images in religious settings?",
          md: md`Several hadith (reports of the Prophet Muhammad's sayings) express disapproval of making images of living beings, and most Muslim scholars concluded that they should not appear in mosques or copies of the Qur'an, partly to avoid anything that could become an object of worship. Interpretations varied by time, place and school. Outside religious settings, figurative art existed and sometimes flourished: the Umayyad bathhouse of **Qusayr Amra** in today's Jordan (early eighth century) has wall paintings of hunters, musicians and bathers, and Persian, Mughal and Ottoman courts produced illustrated manuscripts full of people. So the accurate statement is: **religious Islamic art is largely aniconic** (without images of living beings), and it developed geometry, plant ornament and calligraphy to a level rarely matched anywhere.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Islamic geometric art and calligraphy, order instead of illusion

| | |
|---|---|
| **Statement** | "Islamic art in religious settings builds beauty from three elements: **calligraphy** (the word), **geometry** (order) and **vegetal ornament** (the arabesque, endless scrolling plants)." |
| **Mechanism** | Geometric patterns are built with a **compass and straightedge** from a circle divided into equal parts, then repeated on a grid. The pattern has no edge and no single viewpoint: it could go on for ever, which many writers read as a sign of the infinite (an interpretation, not a rule written by the makers). **Calligraphy** is the most honoured art because it carries the Qur'an. The vizier **Ibn Muqla** (died 940) in Baghdad gave the scripts a proportional system: letters measured in **rhombic dots** made by the pen, and the **alif** as the basic unit of height. |
| **Main scripts** | **Kufic** (angular, early Qur'ans and buildings); **Naskh** (rounded, clear: the basis of most printed Arabic); **Thuluth** (large, flowing, for monuments and mosque inscriptions); **Nasta'liq** (sloping, Persian); **Diwani** (Ottoman chancery). |
| **Evidence and limits** | The construction methods are well documented. In 2007 the physicists Peter Lu and Paul Steinhardt showed that tile patterns at the **Darb-i Imam shrine** in Isfahan, Iran (1453) come close to **quasicrystalline** order, a kind of never-repeating pattern described in Western mathematics only in the 1970s (Penrose tilings). Whether the craftsmen understood it in those terms is **unknown**. |
| **Canonical example** | The Alhambra palace in Granada, Spain (mainly fourteenth century), with its tiled star patterns and walls of carved inscriptions. |
| **Your world** | The Grand Mosque of Kuwait, and the collection of **Dar al-Athar al-Islamiyyah** (the al-Sabah Collection) in Kuwait City: look for which of the three elements dominates each object. |
| **Non-example** | A random decorative pattern printed on a carpet in a hotel is not geometric art in this sense: there is no construction from a divided circle and no underlying symmetry you can find. |
| **Say it well** | "Islamic art made beauty from geometry, plants and the written word. Some of the tile patterns in Isfahan are close to mathematics the West only described in the 1970s." |`,
        },
        {
          kind: "explain",
          prompt: "Why did calligraphy, rather than painting, become the highest art form in the Islamic world?",
          answer: "The Qur'an is believed to be the word of God in Arabic, so writing it beautifully was an act of devotion and honour. At the same time, images of living beings were avoided in religious settings, which channelled artistic ambition into writing, geometry and ornament. Calligraphy also served power: inscriptions on buildings, coins and textiles announced faith and authority. Religious meaning, the absence of figures and political use all point the same way.",
        },
      ],
    },
    {
      layer: "theory",
      title: "From Impressionism to modernism",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "What was going on in Paris in the 1870s?",
          md: md`Paris was the capital of the art world. The emperor Napoleon III had rebuilt it with wide boulevards in the 1850s and 1860s; railways took Parisians to the coast and the countryside on weekends. France had just lost the Franco-Prussian War (1870 to 1871) and lived through the Paris Commune, a short-lived revolutionary government crushed in 1871. Success for a painter meant acceptance at the **Salon**, the official annual exhibition run by the Academy of Fine Arts, whose juries preferred polished history and mythology paintings. Two technologies mattered: **photography** (announced in 1839), which made exact copying less special, and **paint in collapsible metal tubes** (patented in 1841 by the American painter John Goffe Rand), which let painters work outdoors.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Impressionism, painting light and the moment

| | |
|---|---|
| **Statement** | "The Impressionists painted the passing effect of light on modern life, quickly and with visible brushstrokes, instead of polished scenes from history." |
| **Origin** | Rejected or ignored by the Salon, a group including **Claude Monet**, Pierre-Auguste Renoir, Camille Pissarro, Berthe Morisot and Edgar Degas held their own exhibition in April **1874**, in the former studio of the photographer Nadar. A critic, Louis Leroy, mocked Monet's *Impression, Sunrise* (1872, the harbour of Le Havre) and called them all "Impressionists"; the name stuck. |
| **Mechanism** | Paint outdoors (*en plein air*) and fast, because light changes in minutes. Put colours side by side rather than mixing them smooth. Shadows are coloured, not grey. Subjects are cafés, railway stations, boating parties: the modern city. |
| **Canonical example** | Monet's series of the same haystacks, or the façade of Rouen Cathedral, painted again and again at different times of day: the subject is the light, not the object. |
| **Your world** | Look at the corniche or the Kuwait Towers at 6 am, noon and sunset: same object, three completely different colours. That is what Monet was painting. |
| **Non-example** | A sketchy, quick painting is not automatically Impressionist: the aim (catching light and modern life) matters, not just the loose brushwork. |
| **Say it well** | "The Impressionists stopped painting what things are and painted what light does to them, and the name started as an insult." |

### Idea 4: modernism, the picture questions itself

| | |
|---|---|
| **Statement** | "Early twentieth-century artists abandoned the single-viewpoint window: they showed many viewpoints at once, removed recognisable subjects, or asked what counts as art at all." |
| **Origin** | **Pablo Picasso**, a Spanish painter in Paris, painted *Les Demoiselles d'Avignon* in **1907**; with Georges Braque he developed **Cubism**, showing objects from several sides at once on a flat surface. Around 1910 to 1913 Wassily Kandinsky, a Russian painter in Munich, made paintings with no recognisable subject (abstraction). In **1917** in New York, Marcel Duchamp submitted a factory-made urinal signed "R. Mutt", titled *Fountain*, to an exhibition; it was not shown, but the idea that choosing and naming an object can make it art became one of the most influential moves of the century. |
| **Mechanism** | Photography had taken over the job of recording appearances. Science and ideas (relativity, Freud's unconscious, new physics) suggested that the world was not as it looked. Artists asked: if a picture does not need to copy, what else can it do? |
| **Canonical example** | A Cubist portrait showing a face from the front and the side at once: a direct reply to Brunelleschi's one fixed eye. |
| **Your world** | Modern logos and much Gulf contemporary art work by reduction: a few shapes or strokes that stand for a whole idea. That is a modernist habit. |
| **Non-example** | "My child could do that." Children make loose marks, but they are not answering the question the work is answering (for example, what is left of a picture without a subject?). The test is the question, not the skill on display. |
| **Say it well** | "Cubism is the end of the Renaissance window: instead of one eye, many viewpoints at once." |`,
        },
        {
          kind: "explain",
          prompt: "Give two reasons why painters in the late nineteenth and early twentieth centuries moved away from accurate, single-viewpoint pictures.",
          answer: "First, photography could now record appearances faster and more exactly than any painter, so copying the visible world lost much of its value as a job for painting. Second, the institutions that rewarded polished realism (the Salon and the academies) were challenged by painters who exhibited independently and found buyers and critics of their own. New ideas about perception and reality, and new tools such as paint tubes, pushed in the same direction.",
        },
        {
          kind: "md",
          md: md`### What is each tradition trying to do?

| Tradition | Main question | Viewpoint | Look for |
|---|---|---|---|
| **Renaissance perspective** | How do I make a convincing window on the world? | One fixed eye | The vanishing point and where it leads your eye |
| **Islamic geometry and calligraphy** | How do I express order, the word and the infinite without images? | None: the pattern has no edge | The construction (circle, grid, star) and the script |
| **Impressionism** | How does light look at this moment? | One eye, one instant | Coloured shadows, broken brushwork, time of day |
| **Modernism** | What is a picture, once it no longer needs to copy? | Many, or none | What has been removed or combined, and why |`,
        },
        { kind: "sources", refs: ["pl21-r5", "pl21-r6", "pl21-r7"] },
      ],
    },
    {
      layer: "applied",
      title: "Looking with a method",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was Edmund Feldman?",
          md: md`Edmund Burke Feldman was an American professor of art education at the University of Georgia. From the 1960s his books taught a simple four-step method for talking about art, designed so that students would look carefully before giving an opinion. It is still widely used in schools and museum education because it works on any work from any culture.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Feldman's four steps on Monet's Impression, Sunrise (1872)",
          given: md`Look up an image of Monet's *Impression, Sunrise* and keep it open. Do each step before reading the next one.`,
          steps: [
            { md: md`**1. Describe (only what is there).** A harbour in grey-blue mist; a small orange sun and its reflection; two or three dark rowing boats in front; faint masts and smoke behind. No details, no people's faces.` },
            { md: md`**2. Analyse (how it is made).** Loose, visible brushstrokes; almost no drawing; the orange sun is a small spot of strong colour on a blue-grey field, so the eye goes straight to it. Depth comes from boats getting fainter, not from careful perspective lines.` },
            { md: md`**3. Interpret (what it means).** It is about a moment: a few minutes of light at dawn, the haze of an industrial port. The title says so: an impression, not a description.` },
            { md: md`**4. Judge (with reasons).** It succeeds at what it tries to do: you feel the time of day. It would fail as a record of the harbour's ships, but that was not its aim. Its historical importance is that it gave the movement its name in 1874.` },
          ],
          result: md`Judging last is the point: by the time you give an opinion, you know what the work was trying to do and whether it did it. "I don't get it" becomes "it is about light, not boats".`,
        },
        {
          kind: "question",
          question: {
            id: "pl21-l03-p1",
            type: "numeric",
            prompt: md`In a perspective drawing, a 10 m light pole 20 m from the viewer is drawn 6 cm tall. How tall (cm) should an identical pole 60 m away be drawn?`,
            answer: 2,
            tolerance: { abs: 0.05 },
            unit: "cm",
            explanation: md`Apparent size falls in proportion to distance: three times as far, one third the size. $6 \times 20/60 = 2$ cm.`,
            concepts: ["pl21.linear-perspective"],
            difficulty: 1,
          },
        },
        {
          kind: "md",
          md: md`### Discrimination drill: which tradition is this?

| What you see | Tradition |
|---|---|
| A ceiling of interlocking ten-pointed stars that seem to continue past the edge | Islamic geometric art |
| A street at dusk with blue shadows and dabs of yellow light, painted quickly | Impressionism |
| A guitar shown from the front and the side at once, broken into flat planes | Cubism (modernism) |
| A room whose floor tiles and ceiling beams all lead to a figure in the centre | Renaissance linear perspective |
| A shovel hung in a gallery with a title | Duchamp's readymade idea (modernism) |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using it in a museum, a meeting or a majlis",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"Islam bans all images."** In religious settings figures are avoided; elsewhere there is a long tradition of figurative art. Say it accurately.
- **"Medieval and Persian painters could not do perspective."** They chose different aims. Perspective is a convention, not the truth of seeing.
- **Judging first.** "I don't like it" before describing and analysing tells people more about you than about the work.
- **Name-dropping without looking.** One observation of your own ("notice how everything leads to the sun") beats three artists' names.`,
        },
        {
          kind: "question",
          question: {
            id: "pl21-l03-p2",
            type: "short",
            prompt: md`You are hosting a foreign delegation at Dar al-Athar al-Islamiyyah. A visitor stops at a tiled panel with a star pattern and a band of Thuluth inscription and asks: "Why are there no people or animals in this art?" Write your answer (about 100 to 150 words): accurate, respectful, mentioning the reason in religious settings, the exception, and one thing to look for in the panel.`,
            rubric: [
              "Explains that in religious settings images of living beings were avoided, based on hadith and scholarly interpretation, to avoid anything that could be worshipped.",
              "States the exception accurately: figurative art existed in palaces, bathhouses and court manuscripts (for example Qusayr Amra or Persian miniatures).",
              "Names the three elements that took the place of images: calligraphy, geometry and vegetal ornament.",
              "Points the visitor to something concrete to look for (the circle construction of the star, the endless repeat, the script).",
              "Respectful, neutral tone; about 100 to 150 words.",
            ],
            modelAnswer: md`"Good question. In mosques and in copies of the Qur'an, Muslims traditionally avoided images of people and animals. Several sayings of the Prophet disapprove of making such images, and scholars wanted nothing that could become an object of worship. That was never a total ban: Umayyad palaces in Jordan had wall paintings of hunters and musicians, and Persian and Ottoman courts produced beautifully illustrated books. But in religious art, three things took the place of pictures: the written word, geometry and plant ornament. Look at this panel: the star is built from a circle divided into equal parts, and the pattern is designed so that it could keep going past the edge of the tile. And the band above is Thuluth, the large, flowing script used for monuments. Here, the words are the picture."`,
            explanation: md`An accurate answer avoids both extremes ("Islam bans images" and "there is no such tradition") and turns the visitor's attention back to the object.`,
            concepts: ["pl21.islamic-geometry", "pl21.calligraphy"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend who says 'modern art is a joke' why Cubism is a reply to Renaissance perspective, and what question Duchamp's Fountain asked.",
          keyPoints: [
            "Renaissance perspective (from about 1415 to 1435 in Florence) made the picture a window seen from one fixed eye.",
            "Photography (1839) took over the job of recording appearances exactly.",
            "Cubism (Picasso and Braque, from 1907) shows several viewpoints at once on a flat surface: it rejects the single eye.",
            "Duchamp's Fountain (1917) asked whether an artist choosing and naming an object can make it art.",
            "You can dislike the answers while seeing that they answer a real question.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl21-l03-q1",
      type: "mcq",
      prompt: "Who first wrote down the method of linear perspective, and when?",
      options: [
        "Leonardo da Vinci, in 1498",
        "Leon Battista Alberti, in On Painting, 1435",
        "Ibn al-Haytham, in the Book of Optics, about 1021",
        "Claude Monet, in 1874",
      ],
      answer: 1,
      explanation: md`Brunelleschi demonstrated it around 1415 to 1420; Alberti wrote the method down in 1435. Ibn al-Haytham wrote on optics, which may have influenced the theory, but not a painting method.`,
      concepts: ["pl21.linear-perspective"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl21-l03-q2",
      type: "multi",
      prompt: "Which statements about Islamic art are accurate? (Select all that apply.)",
      options: [
        "Images of living beings are generally avoided in mosques and Qur'ans.",
        "No figurative art was ever produced in Islamic societies.",
        "Calligraphy, geometry and vegetal ornament are its core elements in religious settings.",
        "Geometric patterns are typically constructed with compass and straightedge from a divided circle.",
        "It has been proven that the Isfahan craftsmen understood quasicrystal mathematics.",
      ],
      answer: [0, 2, 3],
      explanation: md`Figurative art existed outside religious settings (Qusayr Amra, Persian miniatures). Lu and Steinhardt showed near-quasicrystalline patterns; what the craftsmen understood is unknown.`,
      concepts: ["pl21.islamic-geometry", "pl21.calligraphy"],
      difficulty: 2,
    },
    {
      id: "pl21-l03-q3",
      type: "mcq",
      prompt: "Which Arabic script is rounded and clear and became the basis of most printed Arabic?",
      options: ["Kufic", "Naskh", "Thuluth", "Diwani"],
      answer: 1,
      explanation: md`Naskh. Kufic is angular and early; Thuluth is large and monumental; Diwani is the Ottoman chancery hand.`,
      concepts: ["pl21.calligraphy"],
      difficulty: 1,
    },
    {
      id: "pl21-l03-q4",
      type: "mcq",
      prompt: "Where did the name 'Impressionism' come from?",
      options: [
        "The painters' own manifesto of 1874",
        "A critic, Louis Leroy, mocking Monet's Impression, Sunrise at the 1874 exhibition",
        "The Salon jury's official category",
        "A photography term of the 1840s",
      ],
      answer: 1,
      explanation: md`Leroy meant it as an insult; the painters adopted it.`,
      concepts: ["pl21.impressionism"],
      difficulty: 1,
    },
    {
      id: "pl21-l03-q5",
      type: "order",
      prompt: "Order these, oldest first.",
      items: [
        "Alberti's On Painting",
        "Darb-i Imam shrine tile patterns in Isfahan",
        "Photography announced in Paris",
        "First Impressionist exhibition",
        "Picasso's Les Demoiselles d'Avignon",
        "Duchamp's Fountain",
      ],
      explanation: md`1435, 1453, 1839, 1874, 1907, 1917.`,
      concepts: ["pl21.linear-perspective", "pl21.islamic-geometry", "pl21.impressionism", "pl21.modernism"],
      difficulty: 2,
    },
    {
      id: "pl21-l03-q6",
      type: "mcq",
      prompt: "In Feldman's method, why does 'judge' come last?",
      options: [
        "Because judging is the least important step",
        "So that the opinion rests on careful description, analysis and interpretation of what the work is trying to do",
        "Because museums require it",
        "So that you can skip it if short of time",
      ],
      answer: 1,
      explanation: md`Describe, analyse, interpret, judge: opinion after evidence.`,
      concepts: ["pl21.feldman-method"],
      difficulty: 1,
    },
    {
      id: "pl21-l03-q7",
      type: "mcq",
      prompt: "A painting shows a face from the front and in profile at the same time, in flat, broken planes. Which idea does it answer most directly?",
      options: [
        "Impressionism's interest in light",
        "The single fixed viewpoint of Renaissance linear perspective",
        "The aniconism of religious Islamic art",
        "Ibn Muqla's proportional script",
      ],
      answer: 1,
      explanation: md`Cubism replaces the one fixed eye with several viewpoints at once.`,
      concepts: ["pl21.modernism", "pl21.linear-perspective"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl21-l03-f1", front: "Linear perspective, in one sentence", back: "Drawing from one fixed eye: receding parallel lines meet at a vanishing point on the horizon, and size falls with distance.", concepts: ["pl21.linear-perspective"] },
    { id: "pl21-l03-f2", front: "Who demonstrated linear perspective, and where?", back: "Filippo Brunelleschi, in Florence, around 1415 to 1420 (Alberti wrote it down in 1435).", concepts: ["pl21.linear-perspective"] },
    { id: "pl21-l03-f3", front: "In a perspective picture, an identical object three times as far away is drawn how big?", back: "One third the size: apparent size falls in proportion to distance.", concepts: ["pl21.linear-perspective"] },
    { id: "pl21-l03-f4", front: "Why is a Persian miniature without single-point perspective not 'wrong'?", back: "It has a different aim: to show everything clearly and by importance, not a window from one eye.", concepts: ["pl21.linear-perspective"] },
    { id: "pl21-l03-f5", front: "The three core elements of religious Islamic art", back: "Calligraphy, geometry and vegetal ornament (the arabesque).", concepts: ["pl21.islamic-geometry"] },
    { id: "pl21-l03-f6", front: "Why are images of living beings avoided in mosques and Qur'ans?", back: "Hadith disapproving of image-making, read by scholars as guarding against anything that could be worshipped.", concepts: ["pl21.islamic-geometry"] },
    { id: "pl21-l03-f7", front: "What did Ibn Muqla (died 940) do for Arabic calligraphy?", back: "Gave the scripts a proportional system, measuring letters in rhombic dots against the alif.", concepts: ["pl21.calligraphy"] },
    { id: "pl21-l03-f8", front: "Darb-i Imam, Isfahan (1453): why do mathematicians care?", back: "Its girih tile patterns come close to quasicrystalline order, described in the West only in the 1970s (Lu and Steinhardt, 2007).", concepts: ["pl21.islamic-geometry"] },
    { id: "pl21-l03-f9", front: "Two technologies that pushed painters towards Impressionism", back: "Paint in metal tubes (1841: outdoor painting) and photography (1839: exact copying no longer special).", concepts: ["pl21.impressionism"] },
    { id: "pl21-l03-f10", front: "What question did Duchamp's Fountain (1917) ask?", back: "Can an artist make an ordinary object art by choosing and naming it?", concepts: ["pl21.modernism"] },
    { id: "pl21-l03-f11", front: "Feldman's four steps, in order", back: "Describe, analyse, interpret, judge.", concepts: ["pl21.feldman-method"] },
    { id: "pl21-l03-f12", front: "Hosting visitors at Dar al-Athar al-Islamiyyah: the one question to ask of any object", back: "What is it trying to do? (Then: which of calligraphy, geometry or plant ornament dominates?)", concepts: ["pl21.islamic-geometry", "pl21.feldman-method"] },
  ],
};

export default lesson;
