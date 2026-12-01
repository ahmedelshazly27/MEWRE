import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl21-l04",
  title: "Music, buildings and the power of story",
  summary:
    "Three patterns that move people: music (why simple frequency ratios sound consonant, how the Arabic maqam differs from the Western scale, and the Mozart-effect myth), architecture (Vitruvius's firmness, commodity and delight, Sullivan's 'form follows function', and building for the Gulf climate) and story (Campbell's hero's journey, its critics, Scheherazade, and how stories mislead: the narrative fallacy and the identifiable victim effect).",
  minutes: 35,
  takeaway:
    "Music, buildings and stories all work on built-in human patterns; know the pattern and you can enjoy it, use it and notice when it is being used on you.",
  apply:
    "In your next project presentation, open with one short, true story (a person, a problem, a turning point), then give the base-rate number that shows how typical it is. Afterwards, write down whether the questions were about the story or the number.",
  objectives: [
    "You can explain why the octave (2:1) and the fifth (3:2) sound consonant, compute an equal-tempered pitch, and say how the maqam differs from the Western major and minor scales.",
    "You can state Vitruvius's three qualities of architecture and Sullivan's 'form follows function', and apply them to a building in Kuwait.",
    "You can outline Campbell's hero's journey and give the three strongest criticisms of it.",
    "You can explain the narrative fallacy and the identifiable victim effect, and use a story honestly alongside numbers.",
  ],
  concepts: [
    { id: "pl21.consonance-ratios", name: "Consonance and frequency ratios", description: "Pitch is frequency; intervals with simple frequency ratios (octave 2:1, fifth 3:2, fourth 4:3) share many overtones and sound stable to most listeners; Western equal temperament divides the octave into 12 equal semitones of ratio 2 to the power 1/12.", competency: "pl-culture", related: ["pl21.maqam"] },
    { id: "pl21.maqam", name: "Maqam", description: "The Arabic (and wider Middle Eastern) system of melodic modes: each maqam has a characteristic scale, typical phrases and a mood; several use intervals between the Western semitones (often called quarter tones), such as Rast and Bayati.", competency: "pl-culture", related: ["pl21.consonance-ratios"] },
    { id: "pl21.vitruvian-triad", name: "Vitruvius's triad and form follows function", description: "Vitruvius (Rome, first century BCE): good buildings need firmness, commodity (usefulness) and delight. Louis Sullivan (1896): 'form ever follows function', the slogan of modern architecture.", competency: "pl-culture", related: ["pl21.modernism"] },
    { id: "pl21.hero-journey", name: "The hero's journey (monomyth)", description: "Joseph Campbell's claim (The Hero with a Thousand Faces, 1949) that many myths share one pattern: a hero leaves the ordinary world, faces trials, wins a prize and returns changed. Influential in film; criticised as selective and too vague to test.", competency: "pl-culture", related: ["pl21.narrative-fallacy"] },
    { id: "pl21.narrative-fallacy", name: "Narrative fallacy", description: "Nassim Taleb's name (The Black Swan, 2007) for our habit of forcing a neat causal story onto a sequence of facts, which makes the past look more predictable than it was and hides luck.", competency: "pl-culture", related: ["pl21.hero-journey", "pl21.identifiable-victim"] },
    { id: "pl21.identifiable-victim", name: "Identifiable victim effect", description: "People respond more to one named, pictured person than to statistics about many (Small, Loewenstein and Slovic, 2007); adding statistics to the story can even reduce giving.", competency: "pl-culture", related: ["pl21.narrative-fallacy"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Music: ratios, scales and a myth",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Music, buildings and stories are the three cultural forms you meet every single day: the oud at a wedding, the building you work in at 48 °C, and the stories people tell in meetings to win budget. Each has a simple underlying pattern. Knowing it makes you a better listener, a sharper critic of a design, and much harder to manipulate with a good story.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Pythagoras, and what is the hammer story?",
          md: md`Pythagoras was a Greek thinker of the sixth century BCE who founded a religious and philosophical community in southern Italy. He left no writings; most of what we "know" was written centuries later by admirers. One legend, told by the writer Nicomachus in the second century CE, says Pythagoras passed a blacksmith's workshop, heard hammers ringing in harmony and found that their weights were in simple ratios. The story is physically wrong (a hammer's pitch does not work that way), but the principle behind it is right and was tested on a single stretched string: halve the length of a string and it sounds an **octave** higher; take two thirds of it and it sounds a **fifth** higher. The idea that the universe is built on number ratios, with music as the proof, ran through Greek, Islamic and European thought for two thousand years.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: consonance and simple ratios

| | |
|---|---|
| **Statement** | "Pitch is frequency. Two notes whose frequencies are in a simple ratio (2:1 octave, 3:2 fifth, 4:3 fourth) sound stable and blended to most ears." |
| **Mechanism** | A plucked string or a voice vibrates not only at its basic frequency but also at 2, 3, 4... times it (the **harmonics** or overtones). Two notes in a simple ratio share many harmonics, so they blend; notes in complex ratios have harmonics that clash and cause a rough beating. |
| **Evidence** | **Solid** for the physics. The **preference** for consonance is partly learned: the Tsimane' people of the Bolivian Amazon, with little exposure to Western music, did not prefer consonant to dissonant chords (McDermott and colleagues, 2016). |
| **The scale problem** | You cannot build a scale where every fifth is exactly 3:2 and every octave exactly 2:1. Western music since about the eighteenth century uses **equal temperament**: 12 equal semitones per octave, each a ratio of $2^{1/12} \approx 1.0595$, so every key sounds equally (slightly) out of tune. |
| **Canonical example** | Concert A is 440 Hz; the A above is 880 Hz (2:1). |
| **Your world** | The hum of a transformer at 100 Hz in a 50 Hz grid is a "note" too, and its harmonics are what power-quality engineers measure. Same mathematics, different ears. |
| **Say it well** | "An octave is just double the frequency. The notes that sound good together share overtones, though how much we like consonance is partly culture." |`,
        },
        { kind: "equation", formula: "pl21-equal-temperament" },
        {
          kind: "md",
          md: md`### Idea 2: the maqam, a different way to organise melody

| | |
|---|---|
| **Statement** | "Arabic music is organised by **maqamat**: melodic modes, each with its own scale, typical phrases, a centre note and an emotional character." |
| **Mechanism** | A maqam is more than a scale: it tells the musician where to start, which notes to stress, how to move and where to rest. Several maqamat use intervals that fall **between** Western semitones, often called quarter tones (for example the "neutral" third in **Rast** and **Bayati**). Their exact size varies by region and by musician. Rhythm is organised in cycles called **iqa'at**. |
| **Evidence and history** | Well documented. At the **Cairo Congress of Arab Music** in 1932, musicians and scholars from the Arab world and Europe tried to describe and standardise the system. The oud, the central instrument, is the ancestor of the European lute; the word *lute* comes from Arabic *al-'ud*. |
| **Your world** | In the Gulf, the **sawt** song tradition, and the **fijiri** songs of the old pearl-diving crews of Kuwait and Bahrain, use maqam-based melody and distinctive rhythms. A piano, tuned in 12 equal semitones, cannot play a true Bayati. |
| **Non-example** | Western "major" and "minor" are not maqamat; they are two scales. A maqam is a whole way of moving through a scale. |
| **Say it well** | "A piano cannot play Rast properly: Arabic music uses notes between the piano's keys." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Myth: the Mozart effect",
          md: md`In 1993 three researchers (Rauscher, Shaw and Ky, in *Nature*) reported that college students did slightly better on a spatial-reasoning task for **about 10 to 15 minutes** after listening to a Mozart sonata. The press turned this into "Mozart makes babies smarter"; in 1998 the governor of the US state of Georgia proposed giving every newborn a classical music recording. Later reviews (Chabris, 1999; a large meta-analysis by Pietschnig and colleagues, 2010) found the effect small or absent, and explicable by mood and arousal: any enjoyable music, or an exciting story, does as much. Learning to **play** music is a different question, with mixed evidence of its own.`,
        },
        {
          kind: "explain",
          prompt: "Why do an octave and a fifth sound more blended than two notes a semitone apart?",
          answer: "Every musical note contains a set of harmonics at whole-number multiples of its base frequency. Two notes in a 2:1 or 3:2 ratio share many of those harmonics, so their sound waves reinforce each other. Two notes a semitone apart (ratio about 1.06) have harmonics that are close but not equal, which produces rapid beating that we hear as roughness. Culture then shapes how much we like or expect each sound.",
        },
      ],
    },
    {
      layer: "theory",
      title: "Buildings and stories",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who were Vitruvius and Louis Sullivan?",
          md: md`**Vitruvius** was a Roman architect and military engineer of the first century BCE, at the time Augustus became the first Roman emperor. His *Ten Books on Architecture* are the only major work on architecture to survive from the ancient world, and they were read intensely in the Renaissance. He wrote that buildings must have *firmitas, utilitas, venustas*; in 1624 the English diplomat Henry Wotton translated this as **"firmness, commodity and delight"**. **Louis Sullivan** (1856 to 1924) was an architect in Chicago, which was rebuilt after a great fire in 1871 and became the birthplace of the skyscraper, made possible by steel frames and passenger lifts. In an 1896 essay he wrote that "form ever follows function", which became the slogan of modern architecture.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: firmness, commodity, delight, and form follows function

| | |
|---|---|
| **Statement** | "A good building stands up (**firmness**), works for its users (**commodity**) and lifts the spirit (**delight**). Modernists added: its **form** should follow from its **function**." |
| **Mechanism** | The three qualities pull against each other: delight costs money, firmness adds weight, commodity changes over time. Sullivan's slogan says to start from the use and let the shape follow, rather than adding decoration. The **Bauhaus** school (founded by Walter Gropius in Germany in 1919) and the glass-and-steel towers of the mid-twentieth century took it further. |
| **Evidence and limits** | A design principle, not an empirical law. Critics point out that "function" was often defined narrowly (structure and floor space) and ignored **climate** and culture; the identical glass tower in Chicago, Dubai and Kuwait City is form following fashion. |
| **Canonical example** | The Bauhaus building in Dessau (1926): flat roof, glass walls, no ornament, each wing shaped by its use. |
| **Your world** | **Old Kuwaiti courtyard houses**, with thick walls, few outside windows and shaded inner courtyards, and the **wind towers** (barjeel) of parts of the Gulf such as Dubai's Al Fahidi district, follow function in the deepest sense: they keep people cool without electricity. A fully glazed office tower in 48 °C sun is the opposite: its form drives a huge cooling load, which you see in the summer peak on the grid. The **Kuwait National Assembly** building, designed by the Danish architect Jørn Utzon (also the architect of the Sydney Opera House) and completed in 1982, deliberately echoes the tent and the shade of the Arab tradition. |
| **Non-example** | A building covered in decorative arches that do no structural or shading work is not "form follows function", however traditional it looks. |
| **Say it well** | "Vitruvius said firmness, commodity and delight. In Kuwait, commodity has to include the sun." |`,
        },
        {
          kind: "explain",
          prompt: "Why can a glass office tower satisfy 'form follows function' in Chicago and fail it in Kuwait City?",
          answer: "Function includes keeping people comfortable in the local climate. In a cold, cloudy city, large windows bring in welcome light and some heat. In Kuwait's summer, the same glass admits intense solar heat, so the building's comfort depends on large air-conditioning loads and electricity. The form follows the function only if the function is defined fully, climate included; copying the form without the context breaks the principle.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Joseph Campbell, and what are the Thousand and One Nights?",
          md: md`**Joseph Campbell** (1904 to 1987) was an American professor of literature at Sarah Lawrence College in New York who studied myths from around the world, influenced by the Swiss psychiatrist Carl Jung's idea of shared "archetypes" (recurring images in the human mind). His book *The Hero with a Thousand Faces* (1949) appeared just after the Second World War, a time when many people were looking for what united humanity. George Lucas said it shaped *Star Wars* (1977), and a 1985 memo by the Hollywood story consultant Christopher Vogler turned it into a screenwriting formula. **The Thousand and One Nights** (*Alf Layla wa Layla*) is a collection of tales that grew over centuries from Persian, Indian and Arabic sources, gathered in Baghdad and Cairo; the frame story is **Scheherazade**, who saves her life by telling the king a story each night and stopping at the best moment. A paper fragment survives from the ninth century. The French translator Antoine Galland (1704 to 1717) added tales such as Aladdin and Ali Baba, which he had heard from a Syrian storyteller from Aleppo, Hanna Diyab; they are not in the Arabic manuscripts.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: the hero's journey, and how stories mislead

**The hero's journey (monomyth).** Campbell's pattern in three acts: **departure** (a call to adventure, often refused at first, then a mentor and a threshold), **initiation** (trials, a deepest ordeal, a reward) and **return** (coming home changed, with something for the community). Hollywood loves it; so do pitch decks ("our founder left a safe job...").

| | |
|---|---|
| **Evidence** | **Contested.** Critics, including the folklorist Alan Dundes, said Campbell picked the myths that fit and ignored the rest, and that the pattern is so loose it fits almost anything, so it cannot be tested. Others noted it centres a male hero (Maureen Murdock's *The Heroine's Journey*, 1990, was one answer). The Russian scholar Vladimir Propp's *Morphology of the Folktale* (1928), built from about a hundred Russian fairy tales, is a more grounded analysis, and a 2016 computer analysis of over a thousand novels found a handful (six) of basic emotional arcs. |
| **Use** | As a **checklist for telling** a story it is useful: a person, a call, an obstacle, a turn, a return with something learned. As a **theory of all myth**, treat it with care. |

**How stories mislead.**

- **The narrative fallacy** (Nassim Taleb, *The Black Swan*, 2007): we force a neat cause-and-effect story onto events, so the past looks inevitable and luck disappears. "The project succeeded because the manager was visionary" ignores the ten visionary managers whose projects failed.
- **The identifiable victim effect**: in a 2007 study by Deborah Small, George Loewenstein and Paul Slovic, people gave more to help one named, pictured girl (Rokia, from Mali) than in response to statistics about millions of hungry people; adding the statistics to her story **reduced** giving.

**Non-example:** a story that is told **alongside** the base rate ("this family saved this much; across 400 homes the average was lower") is not the narrative fallacy. The fallacy is letting the story replace the evidence.

**Say it well:** "Lead with the story, then give the number that tells you how typical it is."`,
        },
        { kind: "xref", to: "pl11.narrative-transportation", note: "Narrative transportation (pl11): why absorbed listeners argue back less, and why an honest number must follow a story." },
        {
          kind: "explain",
          prompt: "Why might adding statistics to a moving story about one person reduce, rather than increase, people's response?",
          answer: "A single identifiable person triggers feeling: sympathy and the sense that help will make a visible difference. Statistics push people into a calculating mode and make the problem feel vast, so one contribution seems like a drop in the ocean. The result is that the story moves people, and the numbers, though more informative, dampen that feeling. That is why honest communicators pair the story with numbers deliberately and frame the numbers around what can be achieved.",
        },
        { kind: "sources", refs: ["pl21-r8", "pl21-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Numbers in music, judgement in buildings and stories",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How far out of tune is the piano's fifth?",
          given: md`Concert A is $f_0 = 440$ Hz. A fifth above is $n = 7$ semitones. Compare the equal-tempered fifth with the pure 3:2 fifth.`,
          steps: [
            { md: md`Equal temperament: $f_7 = 440 \times 2^{7/12} = 440 \times 1.4983 = 659.26$ Hz.` },
            { md: md`Pure fifth: $440 \times 3/2 = 660.00$ Hz.` },
            { md: md`Difference: $660.00 - 659.26 = 0.74$ Hz, about 0.11 %.` },
            { md: md`Musicians measure this in **cents** (one semitone = 100 cents): $1200\log_2(1.5/1.4983) \approx 2$ cents. Most listeners cannot hear it; the compromise lets one piano play in every key.` },
          ],
          result: md`The piano's fifth is about 2 cents flat of a pure 3:2. Equal temperament trades tiny impurities everywhere for the freedom to change key. Maqam music makes a different trade: it keeps intervals that the 12 equal steps cannot reach.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: equal-tempered pitches",
          given: md`Use $f_n = f_0 \cdot 2^{n/12}$ with $f_0 = 440$ Hz.`,
          steps: [
            { md: md`One octave up is $n = 12$ semitones: $f_{12} = 440 \times 2^{12/12}$.` },
            { md: md`$f_{12} = 880$ Hz.`, hidden: true, check: { prompt: "Frequency one octave above 440 Hz (Hz)", answer: 880, unit: "Hz", tolerance: { abs: 0.5 } } },
            { md: md`One semitone up is $n = 1$: $f_1 = 440 \times 2^{1/12}$, and $2^{1/12} = 1.05946$.` },
            { md: md`$f_1 = 466.16$ Hz (the note B flat).`, hidden: true, check: { prompt: "Frequency one semitone above 440 Hz (Hz)", answer: 466.16, unit: "Hz", tolerance: { abs: 0.2 } } },
          ],
          result: md`Twelve equal steps of about 5.95 % each make exactly one doubling. A maqam's "quarter tone" sits roughly halfway between two of these steps.`,
        },
        { kind: "scenario", scenario: "pl21-s1" },
      ],
    },
    {
      layer: "field",
      title: "Using story honestly at work",
      blocks: [
        {
          kind: "checklist",
          title: "Before you use a story to persuade",
          items: [
            "Is the story true, and do I have permission to tell it?",
            "Is it typical? What is the base rate or average it belongs to?",
            "Do I give that number right after the story?",
            "Am I hiding luck behind a hero (the narrative fallacy)?",
            "Would I still be comfortable if the audience later saw the full data?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl21-l04-p1",
            type: "short",
            prompt: md`You are presenting a proposal to the undersecretary for a pilot of rooftop solar on government schools. Write a 60-second opening (about 120 to 160 words) that uses a short story in the hero's-journey shape (a person, a problem, a turn), then gives an honest number that places the story in context, and ends with the decision you are asking for. Mark any illustrative numbers as illustrative.`,
            rubric: [
              "Opens with a concrete person and problem (for example a head teacher, a hot classroom, an electricity bill), not abstractions.",
              "Has a recognisable turn or change in the story.",
              "Follows the story immediately with a number that says how typical it is (base rate, average, range), labelled illustrative if invented.",
              "Avoids the narrative fallacy: does not imply the story alone proves the case.",
              "Ends with a clear, specific decision request.",
              "About 120 to 160 words, natural spoken English suitable for a senior official.",
            ],
            modelAnswer: md`"Last July, the head teacher of a girls' school in Jahra told me her classrooms reach 30 °C by the second lesson whenever the cooling trips, and that her school's electricity use is one of the highest in the district. She asked a simple question: why is the biggest sunny roof in the area doing nothing? (Illustrative case.) That is one school. Here is the wider picture: across the 40 schools in the pilot area, our desk estimate is that rooftop panels could cover roughly 20 to 30 per cent of daytime use, with the best and worst schools differing by a factor of two (illustrative figures, to be confirmed by metering). The story shows the need; the range shows that we do not yet know the typical result. So I am asking for approval of a 12-month metered pilot on five schools, chosen to span that range, with a decision on scale-up next summer."`,
            explanation: md`A strong answer uses the story to make the problem vivid and the number to make it honest, then converts both into a bounded decision.`,
            concepts: ["pl21.hero-journey", "pl21.narrative-fallacy", "pl21.identifiable-victim"],
            difficulty: 2,
          },
        },
        {
          kind: "callout",
          tone: "tip",
          title: "Three sentences to have ready",
          md: md`- On music: "A piano cannot play a true Bayati; Arabic music uses notes between the keys."
- On buildings: "Form follows function only if the function includes the climate."
- On stories: "Great story. How typical is it?"`,
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl21-s1",
      title: "The perfect family story",
      context: md`A consultant is preparing a public campaign for residential rooftop solar. The draft video follows one family in Jabriya whose bill, they say, fell dramatically after installing panels. The director loves it and wants to launch next week. You are the project manager. (All numbers illustrative.)`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The director says: "This story is perfect. People do not read numbers. Approve it." What do you do?`,
          choices: [
            { text: "Approve it as it is: stories sell, and it is a true story.", score: 3, feedback: "True but possibly untypical. If most households save much less, the campaign sets up disappointment and complaints." },
            { text: "Support the story, but ask the consultant what the typical saving is across all the pilot homes before launch.", next: "n2", score: 9, feedback: "You keep the power of the story and check whether it is representative." },
            { text: "Reject the video: public communication should be numbers only.", score: 4, feedback: "Overcorrects. People do respond to stories (the identifiable victim effect); the problem is only a story without context." },
          ],
        },
        n2: {
          md: md`The consultant's data from 120 pilot homes show the family's saving was in the top 5 per cent; the median household saved about a third as much. The director says: "Then just do not mention the median."`,
          choices: [
            { text: "Keep the family, add one line: 'Typical homes in the pilot saved about a third of this; check your roof with our free tool.'", score: 10, feedback: "Story plus base rate plus a next step: persuasive and honest, and it protects the ministry's credibility." },
            { text: "Replace the family with a median household's story.", score: 7, feedback: "Honest and reasonable, though a less vivid story; pairing the best case with the typical number usually works better." },
            { text: "Agree to leave out the median; it is the director's call.", score: 1, feedback: "This is using the narrative fallacy on the public. When bills arrive, trust in the programme will suffer." },
          ],
        },
      },
      concepts: ["pl21.narrative-fallacy", "pl21.identifiable-victim"],
    },
  ],
  quiz: [
    {
      id: "pl21-l04-q1",
      type: "numeric",
      prompt: md`Concert A is 440 Hz. In equal temperament, what is the frequency (Hz) three semitones above it? ($2^{3/12} = 1.1892$)`,
      answer: 523.25,
      tolerance: { abs: 0.5 },
      unit: "Hz",
      explanation: md`$f_3 = 440 \times 2^{3/12} = 440 \times 1.1892 = 523.25$ Hz (the note C).`,
      concepts: ["pl21.consonance-ratios"],
      difficulty: 2,
    },
    {
      id: "pl21-l04-q2",
      type: "mcq",
      prompt: "Why do an octave and a fifth sound more blended than a semitone?",
      options: [
        "They are louder",
        "Their frequency ratios are simple (2:1, 3:2), so the two notes share many harmonics",
        "They are easier to sing",
        "Equal temperament tunes them exactly",
      ],
      answer: 1,
      explanation: md`Shared harmonics blend; near-miss harmonics beat and sound rough. (Equal temperament actually makes the fifth slightly impure.)`,
      concepts: ["pl21.consonance-ratios"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl21-l04-q3",
      type: "mcq",
      prompt: "What best describes a maqam?",
      options: [
        "A single fixed scale like Western major",
        "A melodic mode with a characteristic scale, typical phrases, centre note and mood, sometimes using intervals between Western semitones",
        "A rhythm cycle",
        "A type of Arabic poem",
      ],
      answer: 1,
      explanation: md`Rhythm cycles are iqa'at. A maqam is a whole way of moving through a scale.`,
      concepts: ["pl21.maqam"],
      difficulty: 1,
    },
    {
      id: "pl21-l04-q4",
      type: "mcq",
      prompt: "What did the 1993 'Mozart effect' study actually find?",
      options: [
        "Babies who hear Mozart have higher IQs",
        "A short-lived improvement (about 10 to 15 minutes) on a spatial task in college students, later found small or explicable by mood and arousal",
        "Learning the piano raises IQ by 10 points",
        "Classical music improves memory for life",
      ],
      answer: 1,
      explanation: md`The baby and lifelong claims were the press's, not the study's.`,
      concepts: ["pl21.consonance-ratios"],
      difficulty: 1,
    },
    {
      id: "pl21-l04-q5",
      type: "multi",
      prompt: "Which are fair criticisms of Campbell's hero's journey as a theory of all myth? (Select all that apply.)",
      options: [
        "He selected myths that fit and passed over those that did not.",
        "The pattern is so loose that almost any story can be made to fit, so it is hard to test.",
        "It centres a male hero.",
        "It has had no influence on film.",
      ],
      answer: [0, 1, 2],
      explanation: md`It has been hugely influential in film (Star Wars, Vogler's memo). Its weakness is as a scientific claim about all myths.`,
      concepts: ["pl21.hero-journey"],
      difficulty: 2,
    },
    {
      id: "pl21-l04-q6",
      type: "mcq",
      prompt: "A newspaper profile says a ministry project succeeded 'because the manager had a clear vision from day one'. Which idea warns you to be careful?",
      options: ["The identifiable victim effect", "The narrative fallacy", "Form follows function", "Equal temperament"],
      answer: 1,
      explanation: md`A neat causal story after the fact hides luck and the visionary managers whose projects failed (survivorship).`,
      concepts: ["pl21.narrative-fallacy"],
      difficulty: 1,
    },
    {
      id: "pl21-l04-q7",
      type: "mcq",
      prompt: "Which Kuwaiti example best fits 'form follows function' in the full sense, including climate?",
      options: [
        "A fully glazed office tower facing west",
        "A traditional courtyard house with thick walls, few outer windows and a shaded inner court",
        "A villa with decorative arches that do no shading",
        "Any building with no ornament",
      ],
      answer: 1,
      explanation: md`The courtyard house's form follows from keeping cool without electricity. Lack of ornament alone does not make a building functional.`,
      concepts: ["pl21.vitruvian-triad"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl21-l04-f1", front: "Frequency ratio of a perfect fifth (the interval of Pythagoras's two-thirds string)", back: "3:2.", concepts: ["pl21.consonance-ratios"] },
    { id: "pl21-l04-f2", front: "Why do simple frequency ratios sound consonant?", back: "The two notes share many harmonics, so they blend instead of beating.", concepts: ["pl21.consonance-ratios"] },
    { id: "pl21-l04-f3", front: "Equal temperament: the ratio of one semitone", back: md`$2^{1/12} \approx 1.0595$: twelve equal steps make one octave.`, concepts: ["pl21.consonance-ratios"] },
    { id: "pl21-l04-f4", front: "Is the preference for consonance universal? (one finding)", back: "Partly learned: the Tsimane' of Bolivia did not prefer consonant chords (McDermott, 2016).", concepts: ["pl21.consonance-ratios"] },
    { id: "pl21-l04-f5", front: "What is a maqam?", back: "An Arabic melodic mode: a scale plus typical phrases, a centre note and a mood.", concepts: ["pl21.maqam"] },
    { id: "pl21-l04-f6", front: "Why can a piano not play a true Bayati or Rast?", back: "They use intervals between the piano's 12 equal semitones (so-called quarter tones).", concepts: ["pl21.maqam"] },
    { id: "pl21-l04-f7", front: "The Mozart effect: what is the truth?", back: "A brief spatial boost in adults (1993), later found small or due to mood; not 'smarter babies'.", concepts: ["pl21.consonance-ratios"] },
    { id: "pl21-l04-f8", front: "Vitruvius's three qualities of architecture", back: "Firmness, commodity (usefulness), delight.", concepts: ["pl21.vitruvian-triad"] },
    { id: "pl21-l04-f9", front: "In Kuwait, when does a glass tower fail 'form follows function'?", back: "When function ignores climate: the glass admits so much solar heat that comfort depends on heavy air conditioning.", concepts: ["pl21.vitruvian-triad"] },
    { id: "pl21-l04-f10", front: "The hero's journey (Campbell, 1949) in three stages", back: "Departure, initiation, return.", concepts: ["pl21.hero-journey"] },
    { id: "pl21-l04-f11", front: "Strongest objection to the hero's journey as a theory of all myth", back: "Selective and so loose that almost anything fits, so it cannot be tested.", concepts: ["pl21.hero-journey"] },
    { id: "pl21-l04-f12", front: "Narrative fallacy vs identifiable victim effect: the difference", back: "Narrative fallacy: a neat story hides luck in explaining the past. Identifiable victim: one named person moves us more than statistics.", concepts: ["pl21.narrative-fallacy", "pl21.identifiable-victim"] },
  ],
};

export default lesson;
