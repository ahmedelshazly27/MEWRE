import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp03-l02",
  title: "Stress and intonation: making meaning audible",
  summary:
    "English signals meaning through which word you stress and whether your voice falls or rises. Learn sentence stress, contrastive stress, falling versus rising tunes, and what uptalk and vocal fry do to how a senior listener hears you.",
  minutes: 40,
  objectives: [
    "You can tell content words from function words and stress the content words.",
    "You can move the focus word to change meaning (contrastive stress) and use it to correct a misunderstanding.",
    "You can choose a falling, rising or fall-rise tune for statements, questions, lists and reservations.",
    "You can explain what uptalk and vocal fry signal to listeners and when to avoid them.",
  ],
  concepts: [
    { id: "sp03.sentence-stress", name: "Sentence stress", description: "In English, content words (nouns, main verbs, adjectives, adverbs, numbers, negatives) are stressed and function words (articles, auxiliaries, prepositions, pronouns) are reduced; the most important new word in a thought group carries the main stress (focus word).", competency: "sp-voice", related: ["sp03.thought-groups", "sp03.intonation"] },
    { id: "sp03.intonation", name: "Intonation", description: "The rise and fall of pitch across a thought group. A fall signals a complete statement or certainty; a rise signals a yes/no question, an unfinished list or openness; a fall-rise signals reservation or 'but'.", competency: "sp-voice", related: ["sp03.sentence-stress", "sp03.vocal-habits"] },
    { id: "sp03.vocal-habits", name: "Uptalk and vocal fry", description: "Uptalk (a high rising terminal on statements) and vocal fry (a low, creaky phonation, often at the end of a breath) are normal speech features that some listeners judge as uncertain or less competent; avoid them on the key statements of a briefing.", competency: "sp-voice", related: ["sp03.intonation"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Which word is loud, and which way the voice goes",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Arabic and English mark emphasis differently, so many Arabic speakers give every word similar weight in English. The listener then has to work out what matters, and the speech sounds flat or "foreign" even when every word is correct. Putting stress on the right word and ending statements with a clear fall makes you sound decisive in front of a director and easy to follow for a European contractor, with no new vocabulary at all.`,
        },
        {
          kind: "md",
          md: md`### Sentence stress: content words up, function words down

In English, the words that carry meaning are **stressed** (longer, louder, higher) and the grammar words are **reduced**:

| Usually stressed (content) | Usually reduced (function) |
|---|---|
| Nouns: *plant, tender, delay* | Articles: *a, the* |
| Main verbs: *approve, sign, finish* | Auxiliaries: *is, have, can, will* |
| Adjectives and adverbs: *late, quickly* | Prepositions: *of, to, for, at* |
| Numbers and dates: *fifteen, March* | Pronouns: *it, we, them* |
| Negatives: *not, never, can't* | Conjunctions: *and, but, that* |

Reduced words often use a weak vowel (the schwa, as in the first sound of *about*): "a cup **of** tea" sounds like "a cup-uh-tea". English rhythm comes from this alternation of strong and weak syllables. (Linguists debate the old idea that English is strictly "stress-timed"; what is not in doubt is that unstressed syllables are shortened and reduced.)

### The focus word

Inside each thought group, one word gets the **main stress**: usually the last content word, or the word carrying new or contrasting information. Gilbert's *Clear Speech* calls it the **focus word**. Moving it changes the meaning:

| You say | You mean |
|---|---|
| "**We** didn't approve the variation." | Someone else did. |
| "We **didn't** approve the variation." | Firm denial. |
| "We didn't **approve** the variation." | We reviewed it, but did not approve it. |
| "We didn't approve the **variation**." | We approved something else. |

This is **contrastive stress**, and it is the fastest way to correct a misunderstanding without repeating the whole sentence.`,
        },
        {
          kind: "md",
          md: md`### Intonation: falling, rising, fall-rise

| Tune | Used for | Example |
|---|---|---|
| **Fall** (high to low on the focus word) | Statements, facts, decisions, wh-questions | "The contract was signed on **Monday**." (falls) "**When** is the site visit?" (falls) |
| **Rise** | Yes/no questions, checking, items in an unfinished list | "Is the report **ready**?" (rises) "Solar, wind, (rise) and storage (fall)." |
| **Fall-rise** | Reservation, partial agreement, "but..." | "The price is **fine**..." (fall-rise: but something else is not) |

Rule of thumb for briefings: **end your key statements with a clear fall.** A fall says "this is finished and I am sure of it".`,
        },
        {
          kind: "md",
          md: md`### Uptalk and vocal fry: what the evidence says

**Uptalk** (the high rising terminal) is a rise at the end of a statement: "We finished the study? It's on your desk?" Paul Warren's review (*Uptalk*, 2016) shows it is a normal feature in many varieties of English, used to check that the listener is following or to keep the floor. It is not a defect. But some listeners, especially older or more senior ones, hear rising statements as uncertainty or as asking permission.

**Vocal fry** is a low, creaky voice quality, common at the end of a sentence when breath runs out. Anderson and colleagues (2014, *PLoS ONE*) played recorded job-candidate phrases with and without fry; listeners rated the fry versions as less competent, less trustworthy and less hireable, with a stronger effect for women's voices. It is one study with recorded phrases, not a law, but the direction is clear enough to act on.

**What to do:** use falls on key statements, and keep enough breath to finish the sentence at full voice (lesson 3). Rising checks are fine when you really are checking: "Does that make sense?"`,
        },
        {
          kind: "matrix",
          title: "Tune versus what the listener hears",
          xAxis: ["Statement ends rising", "Statement ends falling"],
          yAxis: ["Flat stress (all words equal)", "Clear focus word"],
          cells: [
            { label: "Clear point, sounds unsure", detail: "Focus is right but the rise asks for approval. Fix: fall on the focus word." },
            { label: "Clear and decisive", detail: "The target for briefings: one focus word, a fall at the end." },
            { label: "Hard to follow and unsure", detail: "Listener cannot find the point and hears a question." },
            { label: "Sounds sure, hard to follow", detail: "Confident but flat; the listener has to find the key word." },
          ],
          caption: "Top-right is the target for key statements: one clear focus word and a fall.",
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague, in under a minute, how stress and intonation change the meaning of an English sentence, using one example from your work.",
          keyPoints: [
            "Content words are stressed and function words reduced.",
            "One focus word per thought group carries the main stress, usually new or contrasting information.",
            "Moving the focus word changes the meaning (contrastive stress).",
            "A fall signals a finished, certain statement; a rise signals a question or an unfinished list; a fall-rise signals reservation.",
            "Rising on key statements can sound like uncertainty to senior listeners.",
          ],
        },
      ],
    },
    {
      layer: "applied",
      title: "Drills: mark the focus, land the fall",
      blocks: [
        {
          kind: "worked",
          title: "From a flat, rising answer to a clear one",
          mode: "worked",
          given: md`Illustrative. In a project review, a director asks: "Is the contractor going to meet the commissioning date?" Your first answer, every word similar in weight and rising at the end of each sentence:

"Eh, I think, yes? Because they mobilised the second crew? But there is, eh, the transformer delivery, that is maybe late? So we are checking?"`,
          steps: [
            { md: md`**Decide the message.** Probably yes, with one risk and an action: "Probably yes. The risk is the transformer delivery. We confirm it on Thursday."` },
            { md: md`**Remove the hedges that are not information.** "I think, yes?" becomes "Probably yes": the uncertainty is now stated as content, not signalled by a rising tune.` },
            { md: md`**Chunk and mark focus words:** "**Probably** yes. / They've mobilised a **second** crew. / The one risk is the **transformer**. / The supplier confirms the delivery date on **Thursday**."` },
            { md: md`**Mark the tunes:** fall on "yes", fall on "crew", fall on "transformer", fall on "Thursday". No rises: none of these is a question.` },
            { md: md`**Add contrastive stress if challenged.** If the director says "So the transformer is late?", answer "It **might** be late. We'll **know** on Thursday." The stress on "might" corrects without arguing.` },
          ],
          result: md`The final answer gives the same uncertain facts but sounds in control: uncertainty is carried by words ("probably", "might") and the tunes fall. Flat stress and rises made the first version sound unsure of everything, including the parts that were certain.`,
        },
        {
          kind: "md",
          md: md`### Phrases: say the uncertainty, do not sing it

| Instead of (rising, hedging)... | Say (with a fall)... |
|---|---|
| "I think it's maybe ready?" | "It should be ready by **Sunday**." |
| "We are checking, so...?" | "We're checking. I'll **confirm** by tomorrow." |
| "The cost is around... ten million?" | "About **ten** million KWD. I'll send the exact figure." |
| "It's a problem, no?" | "This is a **problem**, and here's why." |
| "Yes, yes, OK, fine." | "**Agreed.**" (one word, falling) |

### Drills (10 minutes)

1. **Focus shift (3 min).** Say "We didn't approve the variation" four times, stressing a different word each time, and say the meaning aloud after each.
2. **Falls only (2 min).** Read five factual sentences about your work. Exaggerate the fall on the last content word, then repeat at normal size.
3. **List tune (2 min).** "We need the permit (rise), the land (rise) and the grid study (fall)." Make five of your own lists.
4. **Number stress (3 min).** Contrast pairs aloud: "thir**TEEN** days" vs "**THIR**ty days", "fif**TEEN**" vs "**FIF**ty". Said alone, "fifteen" is stressed on -teen. Careful: before a noun the stress often moves forward ("**FIF**teen days"), which is exactly when it sounds like fifty. When it matters, add "one-five" or "five-zero".`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "A director asks: will the contractor meet the date? Answer with one focus word per sentence and a fall on every key statement.",
              "Correct a misunderstanding: the contractor thinks you approved the variation. Use contrastive stress.",
              "An investor asks how big the market is. Give one number, stressed, with a falling tune.",
              "List three reasons your project matters to Kuwait, using a rising tune on the first two and a fall on the last.",
              "Disagree politely with a colleague using a fall-rise: 'The plan is good, but...'",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "Play back and listen only for the ends of sentences: do your key statements fall?",
        },
      ],
    },
    {
      layer: "field",
      title: "Stress and tune in real conversations",
      blocks: [
        {
          kind: "md",
          md: md`### Where it shows up

- **With a minister or undersecretary:** short, falling answers. "Yes. (fall) By March. (fall)" Rising tunes in front of a senior official can sound like asking for approval of your own facts.
- **Contractor meetings:** stress the numbers and the negatives: "We will **not** accept a **six**-week delay."
- **Investors:** the number you want remembered gets the focus and a pause after it.
- **Correcting someone:** stress the corrected word instead of repeating the whole sentence: "Not fifty. **Fif-TEEN.** One-five."
- **Social settings:** a rise on "How was your **trip**?" sounds warm and interested; a flat or falling version can sound like an interrogation.`,
        },
        { kind: "scenario", scenario: "sp03-s1" },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Stressing every word for emphasis.** If everything is stressed, nothing is. One focus word per chunk.
- **Rising at the end of statements under stress.** Nerves make many speakers seek approval with rises. Plan your first sentence with a fall.
- **Dropping the last word.** The focus word is often the last content word; trailing off or fry on it loses the key information.
- **Fifteen and fifty.** -teen and -ty numbers are a classic source of costly misunderstanding in meetings. Stress clearly, and confirm critical numbers in writing.`,
        },
        {
          kind: "checklist",
          title: "Before a briefing",
          items: [
            "Underline the focus word in each key sentence of your notes.",
            "Plan a fall on your bottom-line sentence.",
            "Carry uncertainty in words (probably, should, might), not in a rising tune.",
            "Say every critical number twice or in digits (one-five) and confirm by email.",
            "End with enough breath to say the last word at full voice.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp03-l02-p1",
            type: "short",
            prompt: md`At a conference panel on renewable energy in the Gulf, the moderator asks you: "Is Kuwait really serious about its renewable targets?" Write the 40 to 60 word answer you would say. Mark the focus word in each thought group in **bold**, mark the tune at the end of each sentence as (fall), (rise) or (fall-rise), and use contrastive stress at least once.`,
            rubric: [
              "Opens with a direct position, not background or hedging.",
              "One bold focus word per thought group, on new or contrasting information.",
              "Key statements end with (fall); rises appear only for genuine questions or unfinished list items.",
              "Contrastive stress used meaningfully (for example on a negative, a time contrast or a correction).",
              "A fall-rise used correctly for a reservation, if a reservation is expressed.",
              "Content is accurate and modest: no invented targets, figures or dates.",
            ],
            modelAnswer: md`"**Yes**. (fall) / The commitment is **real**, (fall) / and you can see it on the **ground** at Shagaya. (fall) / The challenge is **not** the ambition. (fall) / It's the **speed** of delivery: (fall) / procurement, **grid** connection, **land**. (rise, rise, fall) / That's where the **work** is now. (fall)"

Contrastive stress on "not" separates ambition from delivery. No targets or numbers are claimed, so nothing needs checking on stage.`,
            explanation: md`A good panel answer takes a position with a fall, uses one focus word per chunk and puts its single contrast exactly where the argument turns.`,
            concepts: ["sp03.sentence-stress", "sp03.intonation"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp03-r3", "sp03-r4", "sp03-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp03-l02-q1",
      type: "mcq",
      prompt: "\"We didn't approve the **variation**.\" With the stress on *variation*, what does it imply?",
      options: ["Someone else approved it", "We approved something else, not the variation", "We firmly deny it", "We reviewed but did not approve it"],
      answer: 1,
      explanation: md`Stress marks the contrast. On *variation* it contrasts with other things that were approved.`,
      concepts: ["sp03.sentence-stress"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp03-l02-q2",
      type: "multi",
      prompt: "In normal speech, which of these words are usually stressed? (Select all that apply.)",
      options: ["the", "transformer", "can't", "of", "March", "is"],
      answer: [1, 2, 4],
      explanation: md`Nouns, negatives and dates are content words. Articles, prepositions and auxiliaries are usually reduced.`,
      concepts: ["sp03.sentence-stress"],
      difficulty: 1,
    },
    {
      id: "sp03-l02-q3",
      type: "mcq",
      prompt: "Which tune fits \"The price is fine...\" when you mean that something else is not fine?",
      options: ["A clear fall", "A rise", "A fall-rise", "Flat, no pitch movement"],
      answer: 2,
      explanation: md`The fall-rise signals reservation: "fine, but...".`,
      concepts: ["sp03.intonation"],
      difficulty: 1,
    },
    {
      id: "sp03-l02-q4",
      type: "decision",
      prompt: "You said \"a fifteen-day delay\" and the contractor's engineer replies \"Fifty days is impossible.\" What do you do?",
      options: [
        { text: "Repeat the whole sentence louder.", score: 0.3, feedback: "Louder does not fix a stress problem and can sound irritated." },
        { text: "Say \"Not fifty. Fif-TEEN. One-five,\" then confirm the figure in the minutes.", score: 1, feedback: "Contrastive stress, digit spelling and a written record: fast and unambiguous." },
        { text: "Move on; he will see it in the report.", score: 0, feedback: "The misunderstanding will shape his reply and the meeting." },
      ],
      explanation: md`Correct the specific word with stress, add the digits, and fix it in writing.`,
      concepts: ["sp03.sentence-stress"],
      difficulty: 1,
    },
    {
      id: "sp03-l02-q5",
      type: "mcq",
      prompt: "What did Anderson and colleagues (2014) find about vocal fry?",
      options: [
        "It has no effect on how speakers are judged",
        "Listeners rated recorded voices with fry as less competent, trustworthy and hireable",
        "It damages the vocal folds permanently",
        "It makes speakers sound more authoritative",
      ],
      answer: 1,
      explanation: md`One study with recorded phrases; the effect was stronger for women's voices. Treat it as a signal about listener perception, not a law.`,
      concepts: ["sp03.vocal-habits"],
      difficulty: 2,
    },
    {
      id: "sp03-l02-q6",
      type: "order",
      prompt: "Order the steps for fixing a flat, rising answer.",
      items: ["Decide the message", "Turn rising hedges into words (probably, might)", "Chunk and mark one focus word per group", "Mark a fall on each key statement", "Rehearse aloud and listen to the endings"],
      explanation: md`Message first, then wording of uncertainty, then stress and tune, then rehearsal.`,
      concepts: ["sp03.intonation", "sp03.sentence-stress"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp03-l02-f1", front: "Content words (stressed)", back: "Nouns, main verbs, adjectives, adverbs, numbers, negatives.", concepts: ["sp03.sentence-stress"] },
    { id: "sp03-l02-f2", front: "Function words (reduced)", back: "Articles, auxiliaries, prepositions, pronouns, conjunctions; often said with a schwa.", concepts: ["sp03.sentence-stress"] },
    { id: "sp03-l02-f3", front: "Focus word", back: "The one word per thought group with the main stress: usually the last content word or new or contrasting information.", concepts: ["sp03.sentence-stress"] },
    { id: "sp03-l02-f4", front: "Contrastive stress", back: "Moving the focus word to change or correct meaning: \"We **didn't** approve it.\"", concepts: ["sp03.sentence-stress"] },
    { id: "sp03-l02-f5", front: "Falling tune", back: "Statements, decisions, wh-questions. Signals finished and certain.", concepts: ["sp03.intonation"] },
    { id: "sp03-l02-f6", front: "Rising tune", back: "Yes/no questions, checking, unfinished list items.", concepts: ["sp03.intonation"] },
    { id: "sp03-l02-f7", front: "Fall-rise tune", back: "Reservation or \"but...\": \"The price is fine...\"", concepts: ["sp03.intonation"] },
    { id: "sp03-l02-f8", front: "Uptalk", back: "A rise at the end of statements. Normal in many Englishes (Warren 2016), but senior listeners may hear uncertainty.", concepts: ["sp03.vocal-habits"] },
    { id: "sp03-l02-f9", front: "Vocal fry", back: "Low, creaky voice, often when breath runs out. Rated less competent and hireable in Anderson et al. (2014).", concepts: ["sp03.vocal-habits"] },
    { id: "sp03-l02-f10", front: "Instead of \"I think it's maybe ready?\" say", back: "\"It should be ready by **Sunday**.\" (fall)", concepts: ["sp03.intonation"] },
    { id: "sp03-l02-f11", front: "Fifteen vs fifty", back: "Stress fif**TEEN** vs **FIF**ty; when it matters say \"one-five\" and confirm in writing.", concepts: ["sp03.sentence-stress"] },
  ],
  scenarios: [
    {
      id: "sp03-s1",
      title: "Fifteen or fifty?",
      dayInLife: true,
      context: md`Illustrative. You chair a progress meeting with a European EPC contractor on a ministry PV project. Their project manager is on a video call, the site engineers are in the room. You report: "The substation works will cause a fifteen-day delay to the energisation date." The contractor's PM frowns and starts talking about liquidated damages for a fifty-day delay.`,
      start: "a",
      concepts: ["sp03.sentence-stress", "sp03.intonation", "sp03.deliberate-pause"],
      nodes: {
        a: {
          md: md`He has clearly heard "fifty". What do you do first?`,
          choices: [
            { text: "Interrupt politely: \"Sorry, let me correct that. Not fifty. Fif-TEEN. One-five days.\" Pause, then continue.", score: 10, feedback: "Contrastive stress on the -teen, digits, and a pause to let it land. The correction takes five seconds.", next: "b" },
            { text: "Let him finish his point, then explain at length that the number was different.", score: 4, feedback: "Polite, but he has now built an argument on the wrong number, and the room has heard it twice.", next: "b" },
            { text: "Repeat \"fifteen, fifteen\" quickly and louder.", score: 3, feedback: "Speed and volume without stress do not fix the problem; on a video call it may still sound like fifty.", next: "b" },
          ],
        },
        b: {
          md: md`He says: "Ah, fifteen. OK. But is that fifteen calendar days or working days?" You are not sure: the substation contractor's letter is not in front of you.`,
          choices: [
            { text: "\"Good question. (pause) I'll **confirm** that today in writing. My understanding is calendar days.\" (fall)", score: 10, feedback: "Uncertainty in words, action with a fall, and a written follow-up. You sound in control while being honest.", next: "c" },
            { text: "\"Eh, I think calendar? Maybe working? We'll see?\"", score: 1, feedback: "Rising tunes and three hedges make you sound unsure of the whole report, not just this detail.", next: "c" },
            { text: "\"Calendar days.\" (stated firmly, without checking)", score: 4, feedback: "Decisive but risky: if it turns out to be working days, your credibility on numbers suffers.", next: "c" },
          ],
        },
        c: {
          md: md`The meeting is ending. How do you close the point about the delay?`,
          choices: [
            { text: "Summarise slowly: \"To confirm: a **fifteen**-day delay, one-five, to energisation. I'll send the letter and confirm calendar or working days **today**.\" Then put it in the minutes.", score: 10, feedback: "Critical numbers said slowly, with stress and digits, and locked in writing." },
            { text: "Say \"OK, thank you all\" and leave the minutes to the contractor.", score: 2, feedback: "The contractor's minutes may record what they heard first: fifty." },
          ],
        },
      },
    },
  ],
};

export default lesson;
