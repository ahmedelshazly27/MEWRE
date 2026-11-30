import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "sp01-x1",
    type: "mcq",
    prompt: md`Why can a highly educated second-language speaker write a flawless report but pause constantly when a director asks about it?`,
    options: [
      "Writing uses different vocabulary from speaking",
      "In speech, non-automatic formulation competes in real time with planning the message for limited working memory; writing allows the stages to happen one after another",
      "The director speaks too fast",
      "Reports are memorised, answers are not",
    ],
    answer: 1,
    explanation: md`Levelt's model plus working memory: in an L2 the formulator still needs attention, so speaking under time pressure overloads the desk. Writing removes the time pressure. Knowledge is the same; access speed is not.`,
    concepts: ["sp01.l2-formulation-load", "sp01.working-memory", "sp01.knowing-vs-fluency"],
    difficulty: 2,
  },
  {
    id: "sp01-x2",
    type: "decision",
    prompt: md`On a panel, the moderator asks you a question outside your prepared topics. Your heart rate jumps. Which response best combines what this module teaches?`,
    options: [
      { text: "Exhale slowly, say \"That is a good question, let me think about the best way to put it,\" decide your bottom line and a number of points, then answer in short sentences.", score: 1, feedback: "Breathing cuts arousal, the chunk buys time with no formulation cost, the decided structure removes conceptualiser stalls, short sentences prevent repairs." },
      { text: "Answer immediately to avoid silence, and correct yourself whenever you notice an error.", score: 0.1, feedback: "Talking before deciding and over-monitoring are the two main sources of stalls." },
      { text: "Say \"Sorry, my English is not perfect\" and then answer.", score: 0.2, feedback: "Frames a processing problem as a language problem and lowers how the audience perceives you." },
      { text: "Strike a power pose before answering.", score: 0.1, feedback: "Hormonal effects failed to replicate; it does nothing for the conceptualiser." },
    ],
    explanation: md`Cut the loop (exhale), lower the load (chunk and structure), and prevent repairs (short sentences).`,
    concepts: ["sp01.anxiety-loop", "sp01.formulaic-sequences", "sp01.strategic-pause", "sp01.levelt-model"],
    difficulty: 2,
  },
  {
    id: "sp01-x3",
    type: "numeric",
    prompt: md`Baseline: three answers totalling 4 minutes with 52 fillers. Four weeks later, the same protocol gives 5 minutes with 30 fillers. By what percentage has your filler rate fallen? (round to the nearest whole percent)`,
    answer: 54,
    tolerance: { abs: 1 },
    unit: "%",
    explanation: md`Baseline rate $= 52/4 = 13$ per minute. New rate $= 30/5 = 6$ per minute. Fall $= (13 - 6)/13 \approx 0.538$, about **54 %**. Compare rates, not counts: the raw count fell only from 52 to 30.`,
    concepts: ["sp01.baseline", "sp01.filled-vs-silent-pause"],
    difficulty: 2,
  },
  {
    id: "sp01-x4",
    type: "multi",
    prompt: "Which claims in this module are myths or misreadings? (Select all that apply.)",
    options: [
      "Communication is 7 % words, 38 % tone and 55 % body language in general",
      "Two minutes of power posing reliably raises testosterone and lowers cortisol",
      "Native speakers also produce fillers and restarts",
      "Pauses at clause boundaries sound more natural than pauses mid-clause",
      "Saying \"I am excited\" before speaking can improve performance compared with \"I am calm\"",
    ],
    answer: [0, 1],
    explanation: md`7-38-55 over-generalises Mehrabian's narrow 1967 experiments; the hormonal power pose effects failed to replicate (Ranehill and colleagues, 2015). The other three are supported (Bortfeld and colleagues; Tavakoli; Brooks).`,
    concepts: ["sp01.mehrabian-myth", "sp01.power-pose-myth"],
    difficulty: 1,
  },
  {
    id: "sp01-x5",
    type: "order",
    prompt: "Order the steps for rewriting a rambling, pause-filled answer into a clear one.",
    items: [
      "Count the symptoms: fillers, mid-clause pauses, restarts",
      "Locate each stall: conceptualiser, formulator or monitor",
      "Decide the one-sentence bottom line and the number of points",
      "Choose chunks for opening, transitions and closing",
      "Rewrite in short sentences, paraphrasing missing words",
      "Rehearse aloud and re-record",
    ],
    explanation: md`Diagnose first, then fix the message (conceptualiser), then the language (chunks, short sentences, paraphrase), then make it automatic by spoken repetition.`,
    concepts: ["sp01.levelt-model", "sp01.formulaic-sequences", "sp01.deliberate-practice"],
    difficulty: 2,
  },
  {
    id: "sp01-x6",
    type: "mcq",
    prompt: md`Your recordings show few fillers but many pauses in the middle of clauses, usually before technical nouns. What is the most targeted drill?`,
    options: [
      "Breathing exercises only",
      "Say the key technical terms and the chunks around them aloud repeatedly before meetings, and practise paraphrasing when a word does not come",
      "Slow down your speech rate",
      "Practise power poses",
    ],
    answer: 1,
    explanation: md`Mid-clause pauses before nouns are formulator (lexical retrieval) stalls. Spoken retrieval practice makes those words automatic; paraphrase is the fallback in the moment.`,
    concepts: ["sp01.pause-location", "sp01.l2-formulation-load", "sp01.deliberate-practice"],
    difficulty: 2,
  },
  {
    id: "sp01-x7",
    type: "numeric",
    prompt: md`In a 4/3/2 drill you say 380 words in the 4-minute round and 250 words in the 2-minute round. By how many words per minute did your speech rate rise?`,
    answer: 30,
    tolerance: { abs: 0.5 },
    unit: "wpm",
    explanation: md`Round 1: $380/4 = 95$ wpm. Round 3: $250/2 = 125$ wpm. Rise $= 30$ wpm. Check that fillers did not rise with it.`,
    concepts: ["sp01.four-three-two"],
    difficulty: 1,
  },
  {
    id: "sp01-x8",
    type: "decision",
    prompt: md`You have a big investor call in three days and a habit of starting answers with "So, uhm, basically". What is the best plan?`,
    options: [
      { text: "During the call, concentrate hard on not saying \"basically\".", score: 0.2, feedback: "Monitoring for fillers live adds load and can make you freeze. Fix it in practice, not on the call." },
      { text: "Prepare openings and bottom lines for the five questions you expect, drill them aloud with recording over three days (repeating each answer with shrinking time), count fillers each time, and on the day use breathing and reappraisal before the call.", score: 1, feedback: "Deliberate practice with feedback, task repetition, prepared openings and arousal regulation together." },
      { text: "Read investor blogs to learn more vocabulary.", score: 0.2, feedback: "More knowledge does not change access speed or the filler habit." },
      { text: "Write full scripts for every possible question and read them on the call.", score: 0.3, feedback: "Reading sounds scripted and collapses when the investor asks something new. Prepare openings and structures." },
    ],
    explanation: md`Fluency improves through spoken, measured repetition before the event, plus a routine on the day that cuts the anxiety loop.`,
    concepts: ["sp01.deliberate-practice", "sp01.task-repetition", "sp01.prepared-openings", "sp01.reappraisal"],
    difficulty: 2,
  },
  {
    id: "sp01-x9",
    type: "short",
    prompt: md`You are walking into a meeting where the undersecretary will ask why your project's schedule slipped. Write, in under 150 words: (1) your 60-second pre-speaking routine; (2) your prepared opening (two or three sentences); (3) the chunks you will use to move between points and to recover if you lose the thread; (4) one thing you will measure afterwards.`,
    rubric: [
      "The routine uses slow-exhalation breathing and excitement reappraisal, not calming down or power posing.",
      "The opening gives a clear, honest bottom line first and commits to a structure (for example \"two reasons\").",
      "Transition and recovery chunks are natural, specific and usable aloud.",
      "Sentences are short and would be said without restarts.",
      "The measurement is concrete (fillers per minute, lost threads or self-rating) and comparable with a baseline.",
    ],
    modelAnswer: md`**Routine:** in the corridor, about one minute of cyclic sighing; then "I am excited, my body is getting ready." One slow exhale before my first sentence.

**Opening:** "The short answer is that we are five weeks behind, and we can recover three. There are two reasons."

**Chunks:** "The first reason is..." / "The second reason is..." / "To give you a concrete example..." / "So, to come back to the main point..." / "What I need from you is..."

**Measure:** immediately after, I note how many times I lost the thread and rate my clarity 1 to 5; that evening I record the same answer once and count fillers per minute against my baseline.`,
    explanation: md`This combines all four lessons: lower the threat and arousal, pre-build the start, carry the structure with chunks, and measure.`,
    concepts: ["sp01.anxiety-loop", "sp01.prepared-openings", "sp01.formulaic-sequences", "sp01.baseline"],
    difficulty: 2,
  },
];

export default exam;
