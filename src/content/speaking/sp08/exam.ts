import { md, type Question } from "../../schema";

/** Track 5 capstone exam: integrates the whole Speaking & Presence track. */
const exam: Question[] = [
  {
    id: "sp08-x1",
    type: "decision",
    prompt: md`In a meeting with the minister's office, an adviser asks you without warning: "In one minute: is this project going to be ready before the summer peak?" You know the answer is "probably not, by about three weeks". What do you do?`,
    options: [
      { text: "Start explaining the background of the delay so the adviser understands the context before the answer.", score: 0.2, feedback: "Context first buries the answer. A senior listener asked a yes or no question; under stress, a long run-up is also where you lose the thread." },
      { text: "Pause, breathe out, then: \"The short answer is no, by about three weeks. There are two reasons... What we are doing about it is...\"", score: 1, feedback: "Right: a silent pause, bottom line first, signposted reasons, then the action. Structure decided before words." },
      { text: "Say \"We are doing our best and hope to finish on time.\"", score: 0.1, feedback: "Evasive and soon contradicted by events; it costs credibility you will need later." },
      { text: "Say you will check and send an answer by email.", score: 0.4, feedback: "You do know the answer. Give it, and offer the details in writing." },
    ],
    explanation: md`This combines the core of the track: pause instead of filling (sp01), BLUF and signposting (sp02), and a composed answer to a senior person's direct question (sp05). The routine exists to make this order automatic.`,
    concepts: ["sp08.integrated-challenge", "sp08.daily-routine"],
    difficulty: 2,
  },
  {
    id: "sp08-x2",
    type: "multi",
    prompt: "Which statements are supported by the evidence taught in this track? (Select all that apply.)",
    options: [
      "In a second language, formulation is less automatic and competes with the message for working memory",
      "A silent pause at a clause boundary tends to sound composed, while mid-clause pauses sound like searching",
      "Two minutes of power posing reliably changes testosterone and cortisol",
      "Only 7 % of the meaning of a briefing is carried by the words",
      "Repeating the same talk in 4, 3 and 2 minutes makes later rounds more fluent",
      "The goal is zero fillers",
    ],
    answer: [0, 1, 4],
    explanation: md`Levelt and de Bot on formulation; Tavakoli (2011) on pause location; Nation (1989) on 4/3/2. The power-pose hormonal effects failed to replicate; 7-38-55 misreads Mehrabian's narrow experiments; and some fillers are normal (Clark and Fox Tree, 2002): the goal is fewer clusters.`,
    concepts: ["sp08.four-three-two", "sp08.three-pass-review", "sp08.thirty-day-plan"],
    difficulty: 2,
  },
  {
    id: "sp08-x3",
    type: "numeric",
    prompt: "A 4.5-minute recorded briefing contains 27 fillers and a 540-word transcript. What is the filler rate per minute?",
    answer: 6,
    tolerance: { abs: 0.05 },
    unit: "per min",
    explanation: md`$F = 27/4.5 = 6$ fillers per minute. (Speech rate: $540/4.5 = 120$ wpm.)`,
    concepts: ["sp08.fillers-per-minute"],
    difficulty: 1,
  },
  {
    id: "sp08-x4",
    type: "order",
    prompt: "Order the steps of a composed answer to a hostile question (\"Why should we believe your schedule this time?\").",
    items: [
      "Silent pause and one slow exhale",
      "Acknowledge without arguing (\"That's a fair question\")",
      "Frame the answer (\"Two things are different this time\")",
      "Give the two facts",
      "Close with a commitment the listener can check",
    ],
    explanation: md`Pause gives the conceptualiser time; acknowledging lowers the heat; the frame announces a short, structured answer; facts carry it; a checkable commitment answers the real concern, which is trust.`,
    concepts: ["sp08.integrated-challenge"],
    difficulty: 2,
  },
  {
    id: "sp08-x5",
    type: "mcq",
    prompt: md`You studied in English and read technical English daily, yet under stress you pause mid-sentence and restart. In Levelt's model, where is the bottleneck most likely to be?`,
    options: [
      "Articulation: your mouth cannot produce English sounds",
      "Formulation competing with conceptualisation for limited working memory",
      "Vocabulary: you do not know enough words",
      "Hearing: you cannot understand the question",
    ],
    answer: 1,
    explanation: md`Knowledge is there; speed of formulation under load is not. That is why the fix is automating chunks and frames (routine, 4/3/2), not studying more vocabulary.`,
    concepts: ["sp08.four-three-two", "sp08.deliberate-practice"],
    difficulty: 1,
    diagnostic: true,
  },
  {
    id: "sp08-x6",
    type: "decision",
    prompt: md`In an investor meeting for one of your ventures, an investor asks for a market-size number you have not prepared. What do you say?`,
    options: [
      { text: "Give a confident round number to keep momentum.", score: 0, feedback: "Bluffing a number to an investor is the fastest way to lose trust when they check it." },
      { text: "\"I don't have a number I'd stand behind in front of you yet. What I can tell you is how we are sizing it and the first segment we are going after. I'll send you the figure with its sources by Thursday.\"", score: 1, feedback: "Right: admit, give what you do know, commit to a dated follow-up. Calm and credible." },
      { text: "Apologise several times and move on.", score: 0.3, feedback: "Honest, but long apologies read as lack of control. One clear sentence is enough." },
    ],
    explanation: md`"I don't know" said well (sp05) is a frame you drill like any other: admit, bridge to what you know, commit.`,
    concepts: ["sp08.integrated-challenge"],
    difficulty: 2,
  },
  {
    id: "sp08-x7",
    type: "mcq",
    prompt: "A conference panel moderator says: \"Tell us a little about yourself.\" Which frame fits best?",
    options: ["BLUF", "Past-Present-Future", "What-So what-Now what", "SCQA"],
    answer: 1,
    explanation: md`Where you came from, what you do now, where you are going: Past-Present-Future gives a natural, short introduction with a forward-looking close that invites follow-up questions.`,
    concepts: ["sp08.integrated-challenge"],
    difficulty: 1,
  },
  {
    id: "sp08-x8",
    type: "numeric",
    prompt: "Day 1: 4 lost threads per talk on average. Day 30, same prompts and conditions: 1.5. What is the percentage reduction?",
    answer: 62.5,
    tolerance: { abs: 0.5 },
    unit: "%",
    explanation: md`$(4 - 1.5)/4 = 0.625$, a 62.5 % reduction. Like-for-like prompts and conditions make it a fair comparison.`,
    concepts: ["sp08.pre-post"],
    difficulty: 1,
  },
  {
    id: "sp08-x9",
    type: "decision",
    prompt: md`At a networking reception, a stranger says she works on desalination. The conversation is about to die. What do you do?`,
    options: [
      { text: "Talk about your own project for two minutes so there is no silence.", score: 0.2, feedback: "Monologues end conversations. Small talk runs on questions and following threads (sp07)." },
      { text: "Follow her thread with an open question: \"What's the hardest part of that work at the moment?\" and listen for something to follow up.", score: 1, feedback: "Right: an open question on her topic, then follow what she says. It keeps the conversation going and makes you memorable." },
      { text: "Say \"Nice to meet you\" and leave.", score: 0.3, feedback: "Sometimes fine, but you lose a useful contact without trying." },
    ],
    explanation: md`Presence in small talk is curiosity, not performance: open questions and following threads.`,
    concepts: ["sp08.integrated-challenge"],
    difficulty: 1,
  },
  {
    id: "sp08-x10",
    type: "short",
    prompt: md`Your four-week log reads: fillers per minute 5.8, 5.1, 4.9, 4.7; lost threads per talk 3, 3, 4, 3; speech rate 118, 121, 135, 139 wpm; self-rated fluency 2, 3, 3, 3. The log also shows you did the full routine on 11 of 24 weekdays and the floor on 2. Diagnose what is happening and write the plan for the next 30 days: (1) your reading of each number; (2) the likely causes; (3) three concrete changes to the system (routine, weekly talk, cues); (4) the one fix for next week and how you will drill it daily.`,
    rubric: [
      "Reads the trend correctly: fillers falling slowly, lost threads flat, speech rate rising (possible rushing), self-rating flat.",
      "Identifies that adherence was low (about half of weekdays) and that the system, not just the skill, needs fixing.",
      "Links flat lost threads to structure (frames, signposts, bridges) and rising rate to rushing or nerves.",
      "Proposes concrete changes: a fixed cue with an if-then plan and the floor version; daily frames and signposts; Part C style questions; same weekly conditions.",
      "Chooses exactly one fix for next week, tied to a daily drill (4/3/2 prompt or a phrase-bank chunk), with a measurable target.",
    ],
    modelAnswer: md`**(1) Reading:** Fillers per minute are falling (5.8 to 4.7, about 19 %) but slowly. Lost threads are flat at 3 to 4: structure has not improved. Speech rate rose from 118 to 139 wpm in the last two weeks, which together with flat lost threads suggests rushing, probably nerves. Self-rated fluency is stuck at 3.

**(2) Causes:** Adherence was poor: the full routine on 11 of 24 weekdays and the floor on only 2, so about half the days had no practice. Without daily frames, the structure problem never got drilled. Rushing suggests the settle block and deliberate pauses are being skipped.

**(3) Changes:**
- Cue: "If I park at the ministry at 06:40, then I start the settle block in the car"; "If it is 22:00 and I have not practised, then I do the floor before opening my phone."
- Routine: every 4/3/2 prompt starts with an announced frame ("There are two reasons"); one bridge phrase per week into the phrase bank; three days a week add two surprise questions.
- Weekly talk: fixed conditions (standing, three keywords, one take), and pause marks written on the keyword card.

**(4) One fix:** "Announce the number of points before the first point." Daily drill: in round 3 of every 4/3/2, the second sentence is "There are two (or three) points." Target for next Saturday: lost threads 2 or fewer, speech rate back under 130 wpm.`,
    explanation: md`A capstone diagnosis reads the numbers together and checks the system (adherence, cues, conditions) before blaming the skill. One fix, drilled daily, is how the next block makes progress.`,
    concepts: ["sp08.progress-log", "sp08.three-pass-review", "sp08.thirty-day-plan", "sp08.implementation-intention"],
    difficulty: 3,
  },
];

export default exam;
