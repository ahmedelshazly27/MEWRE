import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp01-l03",
  title: "Fillers, silent pauses and what listeners actually hear",
  summary:
    "Everyone pauses and everyone says uh. What makes speech sound disfluent is where the pauses fall, how long and how many they are, and the filler chains around them. Move pauses to the boundaries between ideas, keep them silent and short, and a pause starts to read as control rather than struggle.",
  minutes: 40,
  objectives: [
    "You can distinguish filled pauses, silent pauses, repetitions and restarts, and say what each signals to a listener.",
    "You can explain why pause location (between clauses vs mid-clause) matters for how fluent you sound.",
    "You can state what the research says predicts listeners' fluency judgements.",
    "You can explain why the 7-38-55 rule is a misreading of Mehrabian's experiments.",
    "You can count your fillers per minute from a recording and set a target.",
  ],
  concepts: [
    { id: "sp01.filled-vs-silent-pause", name: "Filled vs silent pauses", description: "A filled pause is a vocalised hesitation (uh, um, and verbal fillers such as basically, you know, like); a silent pause is a stretch of silence. Clark and Fox Tree (2002) argue uh and um are words speakers use to signal a minor or a major upcoming delay.", competency: "sp-fluency", related: ["sp01.pause-location", "sp01.perceived-fluency"] },
    { id: "sp01.pause-location", name: "Pause location", description: "Pauses at clause or sentence boundaries sound natural and are typical of skilled first-language speech; pauses in the middle of a clause, before a word, are typical of second-language speakers and sound like struggle (Tavakoli, 2011).", competency: "sp-fluency", related: ["sp01.filled-vs-silent-pause"] },
    { id: "sp01.perceived-fluency", name: "Perceived fluency", description: "The listener's judgement of how fluent you are. Bosker and colleagues (2013) found that pause and speed measures predicted listeners' fluency ratings well, while repair measures added little.", competency: "sp-fluency", related: ["sp01.fluency-dimensions", "sp01.pause-location"] },
    { id: "sp01.strategic-pause", name: "The strategic silent pause", description: "A short, deliberate silence at a boundary (before an answer, after a key point, between sections) used instead of a filler. It gives you planning time and sounds deliberate rather than stuck.", competency: "sp-fluency", related: ["sp01.filled-vs-silent-pause", "sp01.pause-location"] },
    { id: "sp01.mehrabian-myth", name: "The 7-38-55 misreading", description: "The claim that communication is 7 % words, 38 % tone and 55 % body language over-generalises two small 1967 experiments by Albert Mehrabian on judging feelings from single words when tone and face conflicted. Mehrabian himself says it does not apply to communication in general.", competency: "sp-fluency" },
  ],
  sections: [
    {
      layer: "theory",
      title: "Not all pauses are equal",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You probably believe every pause makes you sound bad, so you fill silence with "uhm", "so", "basically" and restarts. That is the trap: the fillers and restarts are what make you sound unsure, not the pauses themselves. The same silence placed in a different spot sounds like someone choosing words carefully. This lesson tells you which pauses to remove, which to keep and which to move.`,
        },
        {
          kind: "md",
          md: md`### The types of disfluency

| Type | Example | What the listener tends to hear |
|---|---|---|
| **Filled pause** | "uh", "um", "erm" | A delay is coming (normal in small doses) |
| **Verbal filler** | "basically", "you know", "like", "so", "actually" at every sentence start | A habit; in chains, uncertainty |
| **Silent pause at a boundary** | "We are four weeks behind. [pause] There are two reasons." | Thinking, emphasis, control |
| **Silent pause mid-clause** | "We need the [pause] approval from the [pause] planning team." | Searching for words |
| **Repetition** | "the, the, the study" | Stalling |
| **Restart / self-correction** | "It is not... it will not be..." | Lost thread, if frequent |

### Everyone does it, including native speakers

Disfluency is a normal part of spontaneous speech. Heather Bortfeld and colleagues (2001) analysed recorded conversations between native English speakers and found disfluencies (fillers, repeats and restarts together) at a rate of roughly six per 100 words. So the goal is not zero. The goal is to bring your rate down to a normal level and remove the patterns that signal struggle.

**Herbert Clark and Jean Fox Tree** (2002) argued that *uh* and *um* are not noise but words: speakers use *uh* to announce a minor delay and *um* to announce a major one. A single *um* before a hard answer is a normal signal. A chain of them in every sentence is a different thing.`,
        },
        {
          kind: "md",
          md: md`### Where the pause falls matters most

**Parvaneh Tavakoli** (2011, *ELT Journal*) compared pausing patterns of L2 learners and native speakers on the same tasks. Native speakers paused mainly at **clause boundaries** (between ideas). L2 learners paused much more **in the middle of clauses** (in the middle of an idea, usually before a word they were retrieving).

That fits Levelt's model (lesson 1). A boundary pause is the conceptualiser planning the next idea, which everyone does. A mid-clause pause is the formulator searching for a word, which signals the language itself is hard.

**Hans Rutger Bosker and colleagues** (2013, *Language Testing*) asked untrained listeners to rate the fluency of L2 Dutch speech and compared the ratings with measured features. **Pause measures** (how many and how long) and **speed** explained listeners' ratings well. **Repairs** added little. In other words, listeners mostly hear pausing and pace.

### The practical rule

1. **Cut filler chains** ("so, uhm, basically, the thing is"). Replace with one chunk or with silence.
2. **Move pauses to boundaries.** Decide the idea first (conceptualiser), then say the whole clause in one run. If you must pause, pause before the clause, not inside it.
3. **Keep boundary pauses short and silent.** About a breath. Long silences still read as being stuck.
4. **Use a deliberate pause** before a key answer and after a key number. It gives you planning time and gives the listener time to absorb.

A caution on honesty: "a silent pause sounds confident" is a speaking-coach principle, consistent with the research above (listeners penalise many, long and mid-clause pauses, not short boundary ones), but no study gives a precise "confidence" effect. Treat it as a well-founded working rule, not a law.`,
        },
        { kind: "equation", formula: "sp01-filler-rate" },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Myth: \"only 7 % of communication is words\"",
          md: md`You will hear in training courses that communication is **7 % words, 38 % tone of voice and 55 % body language**. This comes from two small experiments by **Albert Mehrabian** and colleagues in 1967. Participants heard single words (such as "dear" or "terrible") said in different tones, or saw photographs of faces, and judged the speaker's **feeling or attitude** when words, tone and face **conflicted**. Mehrabian combined the results in *Silent Messages* (1971) and has stated that the formula applies only to communicating feelings and attitudes in those conditions, not to communication in general.

For you, the useful lesson is the opposite of the myth: in a briefing, a pitch or a panel, **your words and their structure carry the content**. Voice and body matter (sp03 and sp07), mainly when they contradict what you say. If you hear someone quote 7-38-55 as a general rule, they have misread the research.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Cleaning up a filler-heavy answer",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "An investor asks: \"How big is the market?\"",
          given: md`Illustrative. A video call with an investor. Your answer, transcribed (... = silent pause over one second, mid-clause pauses marked [mid]):

"So, uhm, basically, the market, it is... it is quite big, actually, because, you know, the... [mid] the PV plants in the, uh, [mid] the Gulf, they are... like, growing a lot, and, uhm, so the... [mid] the cleaning and the, the soiling, it is, uh, a big cost, so, yeah, it is big. Basically."

The answer took about 25 seconds and contains no number.`,
          steps: [
            { md: md`**Count.** Filled pauses and verbal fillers: so, uhm, basically, actually, you know, uh, like, uhm, so, uh, so, yeah, basically = **13**. Mid-clause pauses: **3**. Repetitions: "it is... it is", "the, the" = **2**. In 25 seconds that is $13 / (25/60) \approx 31$ fillers per minute, far above normal.` },
            { md: md`**Find the cause.** Most fillers sit at the start ("So, uhm, basically") and around nouns you were retrieving ("the PV plants in the, uh, the Gulf"). The start is a conceptualiser stall (no decided point); the nouns are formulator stalls.` },
            { md: md`**Decide the point first.** The investor wants a size and a reason. Decide: one number (or an honest range with its source), one reason it is growing, one implication for you.` },
            { md: md`**Replace fillers with a boundary pause and a chunk.** Instead of "So, uhm, basically": a one-breath silence, then "The short answer is...". Instead of "and, uhm, so the": a full stop, a short silence, then "The second point is...".` },
            { md: md`**The rewrite (said in about 25 seconds):** "The short answer is: it is large and growing. [pause] Gulf countries have committed to many gigawatts of new solar over this decade. [pause] In desert conditions, dust on the panels is one of the largest controllable losses, so every operator spends real money on cleaning. [pause] Our wedge is to make that spend smarter. I can send you the sizing with sources after the call."` },
          ],
          result: md`Same time, about the same number of words, near zero fillers, and every pause now sits at a boundary. Note the honest close: the investor asked for a number you did not have at hand, so you offered to send a sourced figure instead of inventing one. That is better than filling the gap with "it is big. Basically."`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: fillers per minute from your own recording",
          given: md`Illustrative. You record a 90-second answer and count 21 filled pauses and verbal fillers. A week later, after drilling, a 120-second answer has 12.`,
          steps: [
            { md: md`Week 1 rate: $21 / 1.5$.` },
            { md: md`$= 14$ fillers per minute.`, hidden: true, check: { prompt: "Fillers per minute, week 1", answer: 14, unit: "per min", tolerance: { abs: 0.1 } } },
            { md: md`Week 2 rate: $12 / 2$.` },
            { md: md`$= 6$ fillers per minute.`, hidden: true, check: { prompt: "Fillers per minute, week 2", answer: 6, unit: "per min", tolerance: { abs: 0.1 } } },
          ],
          result: md`Always compare **rates**, not raw counts: the second answer was longer. A drop from 14 to 6 per minute is a large, audible change. Set your next target as a rate (for example, under 5 per minute on prepared topics) and track it weekly; lesson 4 builds this into your baseline.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "An investor asks: 'How big is your market?' Answer with one honest number or range, one reason, one implication.",
              "A minister asks in a meeting: 'Why should Kuwait invest more in solar now?'",
              "A panel moderator asks: 'What is the biggest barrier to renewables in the Gulf?'",
              "Your director asks: 'What did you learn from your time in the Netherlands that is useful here?'",
              "Silent pause drill: describe your morning, but replace every 'uhm' or 'so' with a full stop and one breath of silence.",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "Use the filler counter. Your aim in this drill is not zero fillers: it is moving every pause to the end of a sentence and keeping it silent. Listen back and mark each pause as boundary or mid-clause.",
        },
      ],
    },
    {
      layer: "field",
      title: "Replacing fillers in real conversations",
      blocks: [
        {
          kind: "md",
          md: md`### Your filler replacement table

| Instead of... | Do or say... | Why it works |
|---|---|---|
| "So, uhm, basically..." (start) | One breath of silence, then "The short answer is..." | Moves the pause to the boundary and starts with a chunk |
| "...and, uhm, also..." (between points) | Full stop. Silence. "The second point is..." | Boundary pause plus signpost |
| "the, the, uh, the..." (before a noun) | Paraphrase: "the team that approves connections" | Avoids a mid-clause search |
| "you know" / "like" (throughout) | Nothing. Just stop saying it. | Pure habit; usually unnoticed until recorded |
| "...so, yeah." (end) | "That is the main point." or simply stop | A clear ending stops the trailing filler |
| "Uhm... uhm..." (hard question) | "Let me think about that for a second." then silence | Turns a struggle into a visible, deliberate pause |
| "Sorry, sorry, I mean..." (after an error) | Carry on, or "Let me put that differently." | Avoids a repair chain |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Swapping one filler for another.** Removing "uhm" and replacing it with "basically" or "actually" changes nothing. Replace fillers with silence or with a meaningful chunk.
- **Fighting fillers mid-speech.** Monitoring for fillers while speaking adds load and can make you freeze. Count them afterwards, from a recording.
- **Over-correcting into robot mode.** A completely filler-free delivery can sound scripted. A few natural *uh*s are fine.
- **Long silences.** A boundary pause is about a breath. Five seconds of silence while searching still reads as stuck: use a buying-time chunk.
- **Believing 7-38-55.** It leads people to obsess over posture while their message has no structure. Fix the words and the structure first.`,
        },
        {
          kind: "checklist",
          title: "Weekly filler audit (10 minutes)",
          items: [
            "Record one real or practice answer of 60 to 120 seconds.",
            "Count filled pauses and verbal fillers; divide by minutes.",
            "Mark every pause as boundary or mid-clause.",
            "Identify your top two verbal fillers (your personal habits).",
            "Write the replacement for each and drill it ten times aloud.",
            "Log the rate and compare with last week.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp01-l03-p1",
            type: "short",
            prompt: md`Here is a transcript of an answer to a deputy minister who asked, "Is the project on track for commissioning next summer?":

"Uhm, so, yes, basically, I think so, but, you know, the, the, uh, the inverters, the delivery, it is... it is a bit late, like, two months, and, uhm, so the testing, the... the commissioning tests, they might, uh, move, so, yeah, maybe it is a bit... uh, at risk. Basically."

(1) Count the filled pauses and verbal fillers. (2) Identify where the main stalls are and what kind they are. (3) Rewrite the answer so it can be said in about 25 seconds, with a clear bottom line, pauses only at boundaries, and a next step.`,
            rubric: [
              "The filler count is close to correct (about 13 fillers, plus repetitions noted separately).",
              "Stalls are correctly located: the start (no decided point, conceptualiser) and before nouns (formulator), with the vague ending noted.",
              "The rewrite opens with a clear, honest bottom line (at risk, not \"I think so\").",
              "The rewrite uses short sentences with pauses only at boundaries and no verbal fillers.",
              "The rewrite gives the reason, the size of the risk and a concrete next step or mitigation.",
              "Tone suits a deputy minister: direct, respectful, no apology for English, no over-hedging.",
            ],
            modelAnswer: md`**Count:** uhm, so, basically, you know, uh, like, uhm, so, uh, so, yeah, uh, basically: 13 fillers, plus "I think so" as a weak hedge; repetitions "the, the", "it is... it is", "the... the".

**Stalls:** the opening ("Uhm, so, yes, basically, I think so") is a conceptualiser stall: the bottom line was not decided, so the answer started with yes and ended with at risk. "the, the, uh, the inverters" and "the... the commissioning tests" are formulator stalls before nouns. The ending trails off ("so, yeah... Basically").

**Rewrite:** "The short answer is: it is at risk, by up to two months. [pause] The inverters are arriving two months late, which pushes the commissioning tests. [pause] We are working with the contractor to test the first blocks as soon as their inverters arrive, which could recover about half of that. I will send you a revised date by the end of next week."`,
            explanation: md`The biggest fix is honesty in the first sentence: decide the bottom line before speaking, so you do not start with "yes" and end with "at risk". The filler count falls on its own once the point is decided.`,
            concepts: ["sp01.filled-vs-silent-pause", "sp01.pause-location", "sp01.strategic-pause"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp01-r5", "sp01-r6", "sp01-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp01-l03-q1",
      type: "mcq",
      prompt: "Which pause pattern most makes a second-language speaker sound like they are struggling?",
      options: [
        "Short silent pauses between sentences",
        "Frequent pauses in the middle of clauses, before words",
        "A one-second pause before answering a hard question",
        "A pause after stating a key number",
      ],
      answer: 1,
      explanation: md`Tavakoli (2011) found L2 speakers pause much more mid-clause than native speakers, who pause mainly at boundaries. Mid-clause pauses signal word searching.`,
      concepts: ["sp01.pause-location"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp01-l03-q2",
      type: "numeric",
      prompt: md`A 75-second recorded answer contains 15 filled pauses and verbal fillers. How many fillers per minute is that?`,
      answer: 12,
      tolerance: { abs: 0.1 },
      unit: "per min",
      explanation: md`$15 / (75/60) = 15 / 1.25 = 12$ per minute.`,
      concepts: ["sp01.filled-vs-silent-pause"],
      difficulty: 1,
    },
    {
      id: "sp01-l03-q3",
      type: "multi",
      prompt: "Which statements are supported by the research in this lesson? (Select all that apply.)",
      options: [
        "Native speakers also produce fillers and restarts in conversation",
        "Pause and speed measures predicted listeners' fluency ratings well (Bosker and colleagues, 2013)",
        "The goal is zero fillers",
        "Clark and Fox Tree argued uh and um signal upcoming delays",
        "Communication is 7 % words in all situations",
      ],
      answer: [0, 1, 3],
      explanation: md`Disfluency is normal (Bortfeld and colleagues, 2001); listeners mostly hear pausing and pace (Bosker and colleagues, 2013); uh and um are signals (Clark and Fox Tree, 2002). Zero fillers is not the goal, and 7-38-55 is a misreading.`,
      concepts: ["sp01.filled-vs-silent-pause", "sp01.perceived-fluency", "sp01.mehrabian-myth"],
      difficulty: 2,
    },
    {
      id: "sp01-l03-q4",
      type: "mcq",
      prompt: "What did Mehrabian's 1967 experiments actually study?",
      options: [
        "Persuasiveness of business presentations",
        "How listeners judged a speaker's feeling or attitude from single words when words, tone and facial expression conflicted",
        "How much of a lecture students remembered",
        "The effect of posture on confidence hormones",
      ],
      answer: 1,
      explanation: md`The experiments used single words and conflicting cues to measure judgements of feelings and attitudes. Mehrabian says the formula does not apply to communication in general.`,
      concepts: ["sp01.mehrabian-myth"],
      difficulty: 1,
    },
    {
      id: "sp01-l03-q5",
      type: "decision",
      prompt: md`A minister asks a question you need a moment to think about. What is the best move?`,
      options: [
        { text: "Start immediately with \"So, uhm, basically...\" to avoid silence.", score: 0.1, feedback: "Filler chains at the start are the clearest sign of an undecided answer." },
        { text: "Say \"That is a good question, let me think about the best way to put it,\" pause briefly in silence, then give your bottom line.", score: 1, feedback: "A buying-time chunk plus a short silent pause at a boundary reads as deliberate and gives your conceptualiser time." },
        { text: "Stay silent for ten seconds until you have the full answer.", score: 0.3, feedback: "A long silence without a signal reads as being stuck. Keep it to a breath or two, or signal it with a chunk." },
        { text: "Apologise for your English first.", score: 0.1, feedback: "This is not a language problem, and the apology lowers how you are perceived." },
      ],
      explanation: md`Signal the pause, keep it short, place it before the answer, then lead with the bottom line.`,
      concepts: ["sp01.strategic-pause"],
      difficulty: 1,
    },
    {
      id: "sp01-l03-q6",
      type: "mcq",
      prompt: "You stop saying \"uhm\" but now start every sentence with \"basically\". What has changed for the listener?",
      options: [
        "A lot: verbal fillers are less noticeable",
        "Very little: it is still a filler habit; replace it with silence or a meaningful chunk",
        "Your speech now sounds more fluent",
        "It makes you sound more expert",
      ],
      answer: 1,
      explanation: md`Swapping one filler for another does not reduce disfluency. Replace with a boundary pause or with a chunk that does a job ("The second point is...").`,
      concepts: ["sp01.filled-vs-silent-pause"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp01-l03-f1", front: "Filled pause vs silent pause", back: "Filled: uh, um, and verbal fillers (basically, you know, like). Silent: a stretch of silence.", concepts: ["sp01.filled-vs-silent-pause"] },
    { id: "sp01-l03-f2", front: "Uh vs um (Clark and Fox Tree, 2002)", back: "Uh signals a minor upcoming delay, um a major one. They are signals, not noise.", concepts: ["sp01.filled-vs-silent-pause"] },
    { id: "sp01-l03-f3", front: "Do native speakers use fillers?", back: "Yes. Bortfeld and colleagues (2001) found disfluencies at roughly six per 100 words in conversation.", concepts: ["sp01.filled-vs-silent-pause"] },
    { id: "sp01-l03-f4", front: "Boundary vs mid-clause pauses", back: "Boundary (between ideas): natural, typical of native speakers. Mid-clause (before a word): typical of L2 speakers, sounds like searching (Tavakoli, 2011).", concepts: ["sp01.pause-location"] },
    { id: "sp01-l03-f5", front: "What predicts listeners' fluency ratings?", back: "Mainly pauses (number and length) and speed. Repairs add little (Bosker and colleagues, 2013).", concepts: ["sp01.perceived-fluency"] },
    { id: "sp01-l03-f6", front: "Filler rate formula", back: md`Fillers per minute $= N_f / t$, with $t$ in minutes. Compare rates, not counts.`, concepts: ["sp01.filled-vs-silent-pause"] },
    { id: "sp01-l03-f7", front: "Say instead of \"Uhm... uhm...\" on a hard question", back: "\"Let me think about that for a second.\" Then a brief silence.", concepts: ["sp01.strategic-pause"] },
    { id: "sp01-l03-f8", front: "Say instead of \"...and, uhm, also...\"", back: "Full stop. Silence. \"The second point is...\"", concepts: ["sp01.strategic-pause"] },
    { id: "sp01-l03-f9", front: "7-38-55: what is true?", back: "Mehrabian (1967) studied judgements of feelings from single words with conflicting tone and face. It does not apply to communication in general.", concepts: ["sp01.mehrabian-myth"] },
    { id: "sp01-l03-f10", front: "How long is a good boundary pause?", back: "About a breath. Longer silences without a signal read as being stuck.", concepts: ["sp01.strategic-pause"] },
  ],
};

export default lesson;
