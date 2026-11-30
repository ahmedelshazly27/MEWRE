import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp03-l01",
  title: "Pace and the deliberate pause",
  summary:
    "Measure your speaking rate, slow down to a pace your brain can plan at, speak in thought groups and replace filled, mid-sentence hesitations with short silent pauses at the boundaries between ideas.",
  minutes: 40,
  objectives: [
    "You can measure your speech rate (words per minute) and fillers per minute from a one-minute recording.",
    "You can explain why pausing at clause boundaries sounds fluent while pausing mid-clause sounds lost.",
    "You can mark a short answer into thought groups and deliver it with deliberate pauses.",
    "You can use a set of phrases that buy planning time without filler sounds.",
  ],
  concepts: [
    { id: "sp03.speech-rate", name: "Speech rate", description: "How fast you speak, usually measured in words per minute including pauses; articulation rate excludes pauses. Rate alone does not make speech fluent: where you pause matters more.", competency: "sp-voice", related: ["sp03.deliberate-pause"] },
    { id: "sp03.deliberate-pause", name: "Deliberate pause", description: "A chosen silent pause at the end of a thought group or before a key point, used to plan, to let a point land and to signal control; the opposite of a filled or mid-clause hesitation.", competency: "sp-voice", related: ["sp03.thought-groups", "sp03.speech-rate"] },
    { id: "sp03.thought-groups", name: "Thought groups", description: "Short chunks of speech (often a clause or phrase) said as one unit with one main stressed word, separated by brief pauses; the basic unit of clear spoken English.", competency: "sp-voice", related: ["sp03.deliberate-pause", "sp03.sentence-stress"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why pace and pause decide how fluent you sound",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`When a director asks you for a status update, the listener does not count your grammar mistakes. They notice rhythm: whether you speak in calm, complete chunks or in bursts broken by "eh" and restarts. You already know the English. Controlling pace and pauses is the fastest way to make that knowledge audible, because a slower pace gives your brain time to plan the next chunk while you speak the current one.`,
        },
        {
          kind: "md",
          md: md`### Rate: how fast is normal?

Speaking happens in stages: you **conceptualise** the idea, **formulate** words and grammar, then **articulate** (Levelt's model, covered in sp01). In a second language the formulating stage costs more working memory. If you speak fast, articulation overtakes formulation and you run out of planned words mid-sentence. That is the moment the "eh" appears.

**Speech rate** is words divided by total time, pauses included. A useful reference is Tauroza and Allison (1990), who measured British English speech in different settings:

| Setting (Tauroza and Allison, 1990) | Approximate rate |
|---|---|
| Lectures to native speakers | about 140 wpm |
| Radio monologues | about 160 wpm |
| Interviews | about 190 wpm |
| Casual conversation | about 210 wpm |

Two lessons follow. First, there is no single correct rate: conversation is naturally faster than a formal briefing. Second, for a structured briefing or presentation, the range of roughly **130 to 160 wpm** is comfortable for listeners and gives you planning time. Fast is not the same as fluent.

**Articulation rate** is syllables per second of actual speaking time (pauses removed). Researchers on fluency, such as de Jong and colleagues, separate the two because a speaker can articulate quickly and still sound hesitant if the pauses are badly placed.`,
        },
        { kind: "equation", formula: "sp03-speech-rate" },
        { kind: "equation", formula: "sp03-articulation-rate" },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check the exact figures",
          md: md`The rates in the table are the values usually quoted from Tauroza and Allison (1990), *Applied Linguistics* 11(1). They are rounded. If you quote them in a talk, check the paper for the exact numbers and the sample.`,
        },
        {
          kind: "md",
          md: md`### Pause: where, not how many

Silence is not the enemy. Frieda Goldman-Eisler's studies of spontaneous speech in the 1950s and 1960s showed that pauses are where speakers plan, and that they cluster before less predictable, high-information words. Everyone pauses.

What differs is **where**. Tavakoli (2011, *ELT Journal*) compared second-language learners with native speakers on the same tasks and found that learners paused much more often **in the middle of clauses**, while native speakers paused mainly **at clause boundaries**. A pause between two ideas sounds like thinking. A pause between "the" and "contractor" sounds like searching.

So the goal is not "never pause". It is:

1. Speak in **thought groups**: short chunks, each a complete phrase or clause.
2. Put your pauses **between** chunks, where they sound deliberate.
3. Keep pauses **silent**. A silent pause of a second reads as control; "eh, umm" reads as struggle (sp01 covers the evidence on fillers).

Judy Gilbert's *Clear Speech* (Cambridge University Press) teaches exactly this: thought groups separated by pauses, each with one focus word.`,
        },
        {
          kind: "flow",
          title: "One thought group at a time",
          steps: [
            { label: "Plan the chunk", detail: "During the pause, decide the next 4 to 8 words" },
            { label: "Say it in one breath", detail: "One idea, one main stressed word" },
            { label: "Stop at the boundary", detail: "Silent pause, half a second to a second" },
            { label: "Plan the next chunk", detail: "The pause is your planning time" },
          ],
          caption: "The pause is not lost time. It is when formulation happens, so the next chunk comes out whole.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "The 7-38-55 myth",
          md: md`You may hear that "only 7 % of communication is words, 38 % is tone of voice and 55 % is body language". This comes from Albert Mehrabian's 1967 experiments, which used single recorded words expressing like or dislike, with the tone or face sometimes contradicting the word. Mehrabian himself has said the figures do not apply to communication in general. Your voice matters a lot, but your words still carry the content. Do not quote the 7-38-55 rule.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drills: measure, mark, slow down",
      blocks: [
        {
          kind: "worked",
          title: "Rewriting a rushed status answer into thought groups",
          mode: "worked",
          given: md`Illustrative. Your director asks in the corridor: "Where are we on the PV plant interconnection?" Your first, stressed answer (transcribed, 22 seconds):

"Yes, so eh, the, the interconnection, we are, actually the contractor they sent eh the, the study, the grid study, last week, and eh, there is, there are some, eh, comments from the, from transmission, so we are, we will, eh, meet them, I think next week, Tuesday maybe, to, to close them."`,
          steps: [
            { md: md`**Find the bottom line first.** What does the director need? Status plus next step: "The grid study is in, transmission has comments, we meet Tuesday to close them."` },
            { md: md`**Cut it into thought groups.** Each chunk one idea: (1) The grid study came in last week. (2) Transmission has three comments, (3) mainly on protection settings. (4) We meet them on Tuesday (5) to close them out.` },
            { md: md`**Mark the pauses** with a slash at each boundary: "The grid study came in last week. / Transmission has three comments, / mainly on protection settings. / We meet them on Tuesday / to close them out."` },
            { md: md`**Mark one focus word per chunk** (bold when you practise): "The grid **study** came in last week. / Transmission has **three** comments, / mainly on **protection** settings. / We meet them on **Tuesday** / to close them **out**."` },
            { md: md`**Say it at about 140 wpm.** The new answer is 24 words. At 140 wpm it takes about 10 seconds, less than half the time of the rushed version, with four silent pauses instead of a string of fillers and restarts.` },
          ],
          result: md`Shorter, slower per chunk and faster overall. The pauses now sit between ideas, so they sound like control. The trick was deciding the bottom line before speaking, then speaking one chunk at a time.`,
        },
        {
          kind: "worked",
          title: "Score your own one-minute recording",
          mode: "faded",
          given: md`You record a 60-second answer to "Tell me about the project you are working on." You transcribe it: 132 words, 9 filled pauses ("eh", "umm", "you know"), 3 restarts. Total silent pause time measured on the recording is 12 seconds. The 132 words contain about 190 syllables.`,
          steps: [
            { md: md`Speech rate $= 132 / 1$ min.`, hidden: true, check: { prompt: "Speech rate (words per minute)", answer: 132, tolerance: { abs: 1 }, unit: "wpm" } },
            { md: md`Fillers per minute $= 9 / 1$ min.`, hidden: true, check: { prompt: "Fillers per minute", answer: 9, tolerance: { abs: 0 }, unit: "per min" } },
            { md: md`Speaking time $= 60 - 12 = 48$ s, so articulation rate $= 190 / 48$.`, hidden: true, check: { prompt: "Articulation rate (syllables per second)", answer: 3.96, tolerance: { abs: 0.05 }, unit: "syll/s" } },
          ],
          result: md`The pace (132 wpm) is fine. The problem is the 9 fillers per minute. The fix is not speaking faster or slower overall, but turning those 9 filled hesitations into silent pauses at boundaries. Track the filler count weekly; a realistic first target is to halve it.`,
        },
        {
          kind: "md",
          md: md`### Phrases that buy time without fillers

Memorise these. Each gives you one or two seconds of planning while sounding composed.

| Instead of... | Say... |
|---|---|
| "Eh, umm, so..." | "Good question. (pause)" |
| "The, the, the contractor..." | (silence) "The contractor..." |
| "How to say, eh..." | "Let me put it simply." |
| "Eh, what was I saying..." | "So, the main point is this." |
| "Yes, yes, so, actually..." | "In short: (pause) we are on track." |
| "And, and, and also..." | "There are two things. (pause) First..." |`,
        },
        {
          kind: "md",
          md: md`### Drills (10 minutes)

1. **Rate check (2 min).** Read a 150-word news paragraph aloud while timing yourself. Calculate wpm. Repeat, aiming for 140.
2. **Slash reading (3 min).** Print a paragraph, mark thought groups with slashes, read it aloud with a silent pause at every slash and nowhere else.
3. **Pause before the point (2 min).** Say "The main risk is (pause, count one) the grid connection date." Repeat with five different endings.
4. **4/3/2 for pace (3 min).** Nation's 4/3/2 technique: give the same talk in 4, then 3, then 2 minutes. Repetition frees working memory, so pace improves without rushing (see sp01).`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director asks: where are we on the project you are managing? Answer in thought groups, with one deliberate pause before the key point.",
              "Explain to a visiting engineer what your department does. Aim for about 140 words per minute.",
              "A contractor asks why the payment is late. Give the reason and the next step, pausing only between ideas.",
              "Tell a friend at the diwaniya about a recent trip. Keep it slow and silent between chunks, no fillers.",
              "Introduce a 300 MW solar project to a conference audience in one minute.",
            ],
            frame: "BLUF",
            prep: 15,
            seconds: 60,
          },
          caption: "Record, then count fillers and mid-sentence pauses. Repeat the same prompt until the pauses sit only between ideas.",
        },
      ],
    },
    {
      layer: "field",
      title: "Pace and pause at work and in the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Where it shows up

- **Briefing a director:** slow down the first sentence most. It sets the pace for everything after it. "The short answer is: (pause) yes, we can meet the date."
- **Answering a minister's question:** a one-second silence before answering looks considered, not weak. Rushing to fill it is what sounds nervous.
- **Contractor meetings:** pause after numbers and dates so they register. "Commissioning is now planned for **March**. (pause) That is six weeks later than the baseline."
- **Video calls:** latency eats the ends of your sentences. Slow down slightly and pause longer after questions.
- **Diwaniya and social settings:** conversation is faster, and that is fine. Pace matters most when you hold the floor for a story or an opinion.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Speeding up when nervous.** Stress pushes many speakers faster, which drains planning time and produces more hesitation. Slow the first sentence on purpose.
- **Pausing mid-phrase to search for a word.** If a word does not come, finish the chunk with a simpler word and move on. Precision can come in the next sentence.
- **Filling every silence.** "Eh" and "you know" feel safer than silence to the speaker; to the listener they sound less sure.
- **Overcorrecting into slowness.** Robotically slow speech with pauses after every word is as distracting as rushing. Pause at boundaries, not everywhere.`,
        },
        {
          kind: "checklist",
          title: "Before any briefing or meeting",
          items: [
            "Decide your first sentence (the bottom line) before you speak.",
            "Say the first sentence slowly; let the rest follow at that pace.",
            "Pause silently after the key number, date or decision.",
            "If you lose a word, finish the chunk with a simpler word.",
            "Once a week, record one minute and count wpm and fillers per minute.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp03-l01-p1",
            type: "short",
            prompt: md`Your undersecretary asks in a meeting: "Why is the tender evaluation taking so long?" Write the answer you would say (about 40 to 60 words), marked into thought groups with slashes, one **bold** focus word per group, and one deliberate pause marked "(pause)" before the key point. Then state your target pace and how long the answer would take at that pace.`,
            rubric: [
              "Opens with the bottom line (the main reason or the status), not background.",
              "Marked into 4 to 8 thought groups, each a complete phrase or clause, with slashes only at boundaries.",
              "One focus word per group, on the new or important information (a number, date, cause or action).",
              "A deliberate pause placed before the key point or after a key number.",
              "States a sensible pace (about 130 to 160 wpm) and a correct duration for the word count.",
              "Ends with a next step or date; contains no filler phrases.",
            ],
            modelAnswer: md`"The short answer: / (pause) **clarifications**. / Two bidders submitted **incomplete** technical files, / and the committee asked them for **documents**. / The deadline for their reply is **Thursday**. / If both reply on time, / we finish the evaluation by the **end** of the month / and send the recommendation **next** week."

About 45 words at 140 wpm: roughly 19 seconds. The pause before "clarifications" makes the cause land; the number, the deadline and the next step are all focus words.`,
            explanation: md`A strong answer gives the reason first, chunks it so each pause sits between ideas, and makes the date and next step stand out.`,
            concepts: ["sp03.thought-groups", "sp03.deliberate-pause", "sp03.speech-rate"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp03-r1", "sp03-r2", "sp03-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp03-l01-q1",
      type: "mcq",
      prompt: "Tavakoli (2011) compared pausing in second-language learners and native speakers. What was the key difference?",
      options: [
        "Learners paused less often than native speakers",
        "Learners paused more often in the middle of clauses; native speakers paused mainly at clause boundaries",
        "Native speakers never paused",
        "Learners used longer pauses but only at the end of sentences",
      ],
      answer: 1,
      explanation: md`Position is what separates fluent-sounding speech: pauses between clauses sound like planning, pauses inside them sound like searching.`,
      concepts: ["sp03.deliberate-pause"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp03-l01-q2",
      type: "numeric",
      prompt: "You speak 168 words in 80 seconds. What is your speech rate in words per minute?",
      answer: 126,
      tolerance: { abs: 1 },
      unit: "wpm",
      explanation: md`$168 / (80/60) = 168 / 1.333 = 126$ wpm.`,
      concepts: ["sp03.speech-rate"],
      difficulty: 1,
    },
    {
      id: "sp03-l01-q3",
      type: "decision",
      prompt: "Mid-sentence in a briefing, the English word you wanted (\"commissioning\") does not come. What do you do?",
      options: [
        { text: "Say \"eh, eh, how do you say\" until it comes back.", score: 0.1, feedback: "Draws attention to the gap and breaks the chunk." },
        { text: "Finish the chunk with a simpler phrase (\"when the plant starts running\") and continue.", score: 1, feedback: "Keeps the thought group whole. Clarity beats the perfect word." },
        { text: "Stop and switch to Arabic for that word.", score: 0.4, feedback: "Can work with Arabic-speaking colleagues, but with a mixed audience it loses some of them." },
      ],
      explanation: md`Fluency is keeping the thread. A simpler word said smoothly is better than the exact word found after a long search.`,
      concepts: ["sp03.thought-groups"],
      difficulty: 1,
    },
    {
      id: "sp03-l01-q4",
      type: "multi",
      prompt: "Which statements are accurate? (Select all that apply.)",
      options: [
        "Casual conversation is typically faster than a lecture",
        "Speaking faster always sounds more fluent",
        "Articulation rate excludes pause time",
        "A silent pause before a key point can make it more noticeable",
        "Mehrabian showed 55 % of all communication is body language",
      ],
      answer: [0, 2, 3],
      explanation: md`Conversation is faster than lectures (Tauroza and Allison). Articulation rate removes pauses. A pause before a point gives it weight. Mehrabian's figures came from narrow experiments with single words and do not generalise.`,
      concepts: ["sp03.speech-rate", "sp03.deliberate-pause"],
      difficulty: 2,
    },
    {
      id: "sp03-l01-q5",
      type: "order",
      prompt: "Order the steps for turning a rushed answer into a clear one.",
      items: ["Decide the bottom line", "Cut it into thought groups", "Mark pauses at the boundaries", "Choose one focus word per group", "Say it aloud at about 140 wpm"],
      explanation: md`Content first (bottom line), then chunking, pauses and stress, then delivery.`,
      concepts: ["sp03.thought-groups", "sp03.deliberate-pause"],
      difficulty: 1,
    },
    {
      id: "sp03-l01-q6",
      type: "numeric",
      prompt: "In a 90-second recording you speak 210 syllables, and silent pauses add up to 20 seconds. What is your articulation rate (syllables per second)?",
      answer: 3,
      tolerance: { abs: 0.05 },
      unit: "syll/s",
      explanation: md`Speaking time $= 90 - 20 = 70$ s, so $210/70 = 3.0$ syllables per second.`,
      concepts: ["sp03.speech-rate"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp03-l01-f1", front: "Speech rate", back: "Words per minute, pauses included. A briefing is comfortable at roughly 130 to 160 wpm.", concepts: ["sp03.speech-rate"] },
    { id: "sp03-l01-f2", front: "Articulation rate", back: "Syllables per second of actual speaking time (pauses removed).", concepts: ["sp03.speech-rate"] },
    { id: "sp03-l01-f3", front: "Tauroza and Allison (1990): lecture vs conversation", back: "Lectures about 140 wpm; casual conversation about 210 wpm. No single correct rate.", concepts: ["sp03.speech-rate"] },
    { id: "sp03-l01-f4", front: "Where fluent speakers pause", back: "At clause boundaries, between ideas (Tavakoli 2011). Learners pause more mid-clause.", concepts: ["sp03.deliberate-pause"] },
    { id: "sp03-l01-f5", front: "Thought group", back: "A short chunk said as one unit with one focus word, followed by a brief pause.", concepts: ["sp03.thought-groups"] },
    { id: "sp03-l01-f6", front: "Instead of \"Eh, umm, so...\" say", back: "\"Good question.\" (silent pause)", concepts: ["sp03.deliberate-pause"] },
    { id: "sp03-l01-f7", front: "Instead of \"How to say, eh...\" say", back: "\"Let me put it simply.\"", concepts: ["sp03.deliberate-pause"] },
    { id: "sp03-l01-f8", front: "What the pause is for", back: "Planning the next chunk (Goldman-Eisler: pauses are where speakers plan).", concepts: ["sp03.deliberate-pause"] },
    { id: "sp03-l01-f9", front: "Which sentence to slow down most", back: "The first one. It sets the pace for the rest.", concepts: ["sp03.speech-rate"] },
    { id: "sp03-l01-f10", front: "The 7-38-55 rule", back: "A misreading of Mehrabian's narrow single-word experiments; he says it does not apply to communication in general.", concepts: ["sp03.speech-rate"] },
  ],
};

export default lesson;
