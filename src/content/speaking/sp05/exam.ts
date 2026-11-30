import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "sp05-x1",
    type: "decision",
    prompt: md`In a committee, the undersecretary turns to you without warning: "Engineering view: can we connect this plant before the summer peak, yes or no?" You are not sure: it depends on a transformer delivery. Best answer?`,
    options: [
      { text: "\"Ehh, it depends on many things, the transformer, the testing, the grid, ehh...\"", score: 0, feedback: "Conceptualising mid-sentence; a list of factors with no position." },
      { text: "(One-second pause) \"The short answer is yes, if the transformer arrives by mid-April. I'll confirm the delivery date with the supplier this week and tell you on Sunday.\"", score: 1, feedback: "Pause, holding line, BLUF with the condition, and an 'I don't know yet' turned into a dated commitment." },
      { text: "\"Yes, definitely.\"", score: 0.2, feedback: "Clear, but it hides a real condition; if the transformer is late, your credibility pays." },
      { text: "\"I'd prefer not to answer without the full data.\"", score: 0.3, feedback: "Honest but unhelpful: you know enough to give a conditional answer." },
    ],
    explanation: md`This combines pause-then-frame (lesson 1) with 'I don't know' said well (lesson 2): answer what you can, state the condition, commit to when you will know.`,
    concepts: ["sp05.pause-then-frame", "sp05.dont-know"],
    difficulty: 2,
  },
  {
    id: "sp05-x2",
    type: "multi",
    prompt: "Which statements about the evidence in this module are accurate? (Select all that apply.)",
    options: [
      "Second-language formulation is less automatic and competes for working memory (de Bot 1992; Kormos 2006).",
      "Listeners often miss dodges to similar questions, but dodges become more visible when the question stays in view (Rogers and Norton 2011).",
      "Stating numerical uncertainty as a range produced only a small drop in trust in one large set of experiments (van der Bles and colleagues 2020).",
      "The ABC bridging technique has been proven in controlled trials to increase trust.",
      "Equivocation tends to arise when every direct answer would have a cost (Bavelas and colleagues 1990).",
    ],
    answer: [0, 1, 2, 4],
    explanation: md`ABC is a media-training convention, not a tested intervention; this module uses it only with the rule "answer first".`,
    concepts: ["sp05.impromptu-load", "sp05.bridging", "sp05.dont-know", "sp05.equivocation"],
    difficulty: 2,
  },
  {
    id: "sp05-x3",
    type: "decision",
    prompt: md`After your conference talk, a man says loudly: "Your ministry has missed every target. Why should anyone believe you now?" Best response?`,
    options: [
      { text: "\"We have not missed every target!\"", score: 0.1, feedback: "Repeats the loaded claim and starts a duel." },
      { text: "(Pause) \"The question is why these targets are more credible than past ones. Fair question. Past delays came mostly from land and grid readiness; projects now go to tender with those prepared first. I'd judge us by the next two awards.\" Then turn to the room.", score: 1, feedback: "Neutral paraphrase, concedes the true part, one reason, a test the audience can apply, answered to the room." },
      { text: "\"That's off-topic; let's talk after.\"", score: 0.3, feedback: "It is on-topic. Parking it looks like a dodge." },
    ],
    explanation: md`Lessons 2 to 4 together: remove the loaded words, concede what is true, answer with facts, address the room.`,
    concepts: ["sp05.hostile-questions", "sp05.qa-cycle", "sp05.question-types"],
    difficulty: 2,
  },
  {
    id: "sp05-x4",
    type: "order",
    prompt: "You disagree with your director's plan, which he will present tomorrow. Order your actions.",
    items: [
      "Ask for ten minutes with him today",
      "Support the goal and restate his plan fairly",
      "Give one fact-based concern",
      "Propose a next step that leaves him the decision",
      "Confirm the agreed point in a short, respectful email",
    ],
    explanation: md`Venue first (one-to-one), then 4R, then a written record. Respect and protection for both of you.`,
    concepts: ["sp05.disagree-senior", "sp05.restate-first"],
    difficulty: 2,
  },
  {
    id: "sp05-x5",
    type: "mcq",
    prompt: "Why is a silent pause before your first word better than starting immediately with fillers?",
    options: [
      "Because fillers are grammatically wrong",
      "Because it lets you conceptualise before formulating, and pauses at the start sound like thought, while mid-clause pauses sound like being lost",
      "Because research shows audiences cannot hear pauses under two seconds",
      "Because senior people dislike fast speakers",
    ],
    answer: 1,
    explanation: md`Lesson 1: Levelt's stages, and Tavakoli's finding that mid-clause pausing is what marks L2 speech as disfluent.`,
    concepts: ["sp05.impromptu-load", "sp05.pause-then-frame"],
    difficulty: 1,
  },
  {
    id: "sp05-x6",
    type: "decision",
    prompt: md`An investor in a pitch meeting interrupts you mid-sentence: "Wait, why would a utility ever buy from a startup?" Best move?`,
    options: [
      { text: "\"Let me just finish my slide, I'll come to it.\"", score: 0.3, feedback: "With a peer, holding the floor can be fine; with an investor testing you, it looks like avoidance." },
      { text: "Yield, pause, then: \"They usually don't, at first. That's why we start with a paid pilot through an EPC they already trust. And that connects to the slide I was on...\"", score: 1, feedback: "Concede the true part, one answer, then bridge back to your thread." },
      { text: "\"Ehh, well, utilities, ehh, they need innovation, and, umm, we are innovative...\"", score: 0.1, feedback: "Adjectives, not an argument, and no pause to find the point." },
    ],
    explanation: md`Interruption handling (lesson 3) plus investor Q&A (lesson 4): yield, answer, bridge back.`,
    concepts: ["sp05.interruptions", "sp05.bridging"],
    difficulty: 2,
  },
  {
    id: "sp05-x7",
    type: "numeric",
    prompt: md`You prepare 12 likely questions for a ministry briefing and rehearse a 45-second answer to each, out loud, twice. How many minutes of speaking practice is that?`,
    answer: 18,
    tolerance: { abs: 0.1 },
    unit: "min",
    explanation: md`$12 \times 45 \times 2 = 1{,}080$ s $= 18$ minutes. Less than twenty minutes turns most of the Q&A from formulation into retrieval.`,
    concepts: ["sp05.qa-prep"],
    difficulty: 1,
  },
  {
    id: "sp05-x8",
    type: "mcq",
    prompt: "A guest at a diwaniya, a foreign consultant, asks in English: \"Isn't it true that the ministry only builds what is politically convenient?\" Which response best fits the setting and the module?",
    options: [
      "A five-minute defence of ministry planning",
      "A short honest answer that corrects the premise without repeating the loaded wording, then a question back: \"Some decisions are political, as everywhere; the technical side is what I work on. What have you seen?\"",
      "\"I can't discuss the ministry.\"",
      "Agree, to keep the mood light",
    ],
    answer: 1,
    explanation: md`In a social setting the asker wants conversation, not a briefing. Be honest, brief and curious; keep the register warm.`,
    concepts: ["sp05.question-types", "sp05.bridging"],
    difficulty: 2,
  },
  {
    id: "sp05-x9",
    type: "short",
    prompt: md`You are on a conference panel. The moderator asks you: "Kuwait has a lot of oil and gas. Honestly, does it need renewables at all?" Then, after the panel's Q&A, she gives each panellist 30 seconds to close. Write (1) your panel answer (60 to 90 seconds, about 140 to 200 words, with your holding line and frame noted) and (2) your 30-second closing message.`,
    rubric: [
      "Opens with a short holding line and a clear position in the first sentence (not a list of factors).",
      "Uses an appropriate frame (PREP or rule of three) with at most two or three well-chosen reasons.",
      "Handles the slightly loaded 'honestly, at all' wording calmly, conceding what is true (oil and gas remain central) without becoming defensive.",
      "Any figures are general or labelled illustrative; no invented official statistics.",
      "Stays within the time and lands clearly instead of trailing off.",
      "The closing message restates one main point and a next step or invitation in about 50 to 70 words.",
    ],
    modelAnswer: md`(Holding line: "I'll give you a clear answer."; frame: PREP.)

**(1)** "I'll give you a clear answer: yes, it does, and mainly for economic reasons, not only environmental ones. The reason is simple: every barrel burned in a power plant in summer is a barrel not exported. Solar in the Gulf is now among the cheapest electricity available, so generating with sunlight during the day frees fuel for higher-value uses. For example, a large solar plant running through the summer afternoons covers part of the peak, exactly when demand from air conditioning is highest. Oil and gas will remain central for decades, so this isn't either-or. So my point is: renewables are how Kuwait gets more value from its oil, not a replacement for it."

**(2)** "If you remember one thing from me: in Kuwait, renewables are an economic decision as much as an environmental one. The hard part now is not technology, it's preparing projects so they can be tendered and connected on time. If you work on grids, land or project finance, I'd be glad to talk after the session."`,
    explanation: md`Integrates the whole module: pause-then-frame, handling a mildly loaded question honestly, panel length, and keeping the final word.`,
    concepts: ["sp05.pause-then-frame", "sp05.panel-answers", "sp05.final-word", "sp05.question-types"],
    difficulty: 3,
  },
];

export default exam;
