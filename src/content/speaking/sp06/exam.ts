import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "sp06-x1",
    type: "decision",
    prompt: md`You are asked to give a 15-minute talk at a Gulf energy conference. You open PowerPoint and start making slides on every topic you know about solar in Kuwait. A colleague asks what your message is, and you say "solar in Kuwait". What is the best next step?`,
    options: [
      { text: "Close PowerPoint; analyse the audience, write a one-sentence message with a point of view and a stake, then choose a structure with three points, and build slides last.", score: 1, feedback: "Design order: audience, message, structure, evidence, edges, slides." },
      { text: "Keep building slides; the message will emerge from the material.", score: 0.1, feedback: "This is how talks become tours of slides. The message must steer the material, not the reverse." },
      { text: "Reduce the font size so more topics fit.", score: 0, feedback: "More content, less retained. Working memory holds about four chunks." },
    ],
    explanation: md`"Solar in Kuwait" is a topic. A message would be something like "Kuwait's next gains in solar will come from operations, not from building more plants", which a listener could repeat and someone could disagree with.`,
    concepts: ["sp06.one-message", "sp06.talk-structure"],
    difficulty: 2,
  },
  {
    id: "sp06-x2",
    type: "numeric",
    prompt: md`Your investor pitch slot is 10 minutes of speaking followed by questions. You want to finish in 8 minutes to leave a margin. Your recorded rate is 140 words per minute. Opening and close take 120 words each. How many words remain for each of three main points? (round to the nearest word)`,
    answer: 293,
    tolerance: { abs: 2 },
    unit: "words",
    explanation: md`$8 \times 140 = 1{,}120$ words. Minus $2 \times 120 = 240$ gives $880$. Divided by 3: $\approx 293$ words per point, a little over 2 minutes each.`,
    concepts: ["sp06.time-budget"],
    difficulty: 2,
  },
  {
    id: "sp06-x3",
    type: "mcq",
    prompt: "Which statement correctly links a research finding to a presentation habit?",
    options: [
      "The serial position effect shows that the middle of a talk is remembered best, so put the message in the middle",
      "Mayer's redundancy principle explains why reading bullet text aloud while it is on screen tends to reduce understanding",
      "Mehrabian showed that 55 % of a presentation's meaning comes from body language",
      "Power posing research shows two minutes of an expansive pose reliably reduces cortisol before a talk",
    ],
    answer: 1,
    explanation: md`Identical words on screen and in speech compete. The serial position effect favours the edges, not the middle; the 7-38-55 claim misreads Mehrabian; the hormonal power-pose claim failed to replicate.`,
    concepts: ["sp06.redundancy-principle", "sp06.primacy-recency"],
    difficulty: 2,
  },
  {
    id: "sp06-x4",
    type: "order",
    prompt: "Order the parts of the edges of a well-designed ministry briefing.",
    items: ["One-sentence greeting to the most senior person", "Hook: the problem in their terms", "The one-sentence message and three-part roadmap", "Body with one story", "Close: summary, call to action with a date, final line", "After questions: 20-second second close"],
    explanation: md`Protocol, attention, message, substance, ask, and the last word returned to your message.`,
    concepts: ["sp06.opening", "sp06.closing"],
    difficulty: 1,
  },
  {
    id: "sp06-x5",
    type: "multi",
    prompt: "A slide titled \"Q3 Update\" has eight bullets, a logo, a stock photo and a legend with five colours. Which changes would improve it? (Select all that apply.)",
    options: [
      "Replace the title with a full-sentence claim",
      "Replace the bullets with one chart that proves the claim",
      "Remove the stock photo and the repeated logo",
      "Label the lines directly instead of using a legend",
      "Read every bullet aloud so nobody misses anything",
    ],
    answer: [0, 1, 2, 3],
    explanation: md`Assertion-evidence headline, coherence (cut decoration), spatial contiguity (direct labels). Reading the bullets aloud is the redundancy problem.`,
    concepts: ["sp06.assertion-evidence", "sp06.coherence-signalling", "sp06.redundancy-principle"],
    difficulty: 1,
  },
  {
    id: "sp06-x6",
    type: "decision",
    prompt: md`Ten minutes before a conference talk your heart is racing and your hands are cold. A fellow speaker suggests standing in a "power pose" in the corridor. What do you do?`,
    options: [
      { text: "Do a few rounds of slow breathing with a long exhale, say the memorised opening once quietly, and tell yourself \"I am excited\".", score: 1, feedback: "Slow exhalation and reappraisal have better evidence, and the memorised opening removes the biggest load." },
      { text: "Do the power pose for two minutes; it will lower your cortisol.", score: 0.3, feedback: "Harmless, but the hormonal effect failed to replicate. Do not rely on it instead of the techniques that work." },
      { text: "Tell yourself to calm down and stop thinking about the talk.", score: 0.3, feedback: "Trying to suppress arousal is hard; Brooks (2014) found relabelling it as excitement worked better than calm." },
    ],
    explanation: md`Work with arousal, not against it, and lean on preparation.`,
    concepts: ["sp06.arousal-reappraisal", "sp06.slow-exhalation"],
    difficulty: 2,
  },
  {
    id: "sp06-x7",
    type: "decision",
    prompt: md`You will present the same project to (a) the undersecretary for a funding decision and (b) a regional conference. Which adaptation is best?`,
    options: [
      { text: "Same deck and opening for both, to save time.", score: 0.1, feedback: "The undersecretary wants the decision first; the conference wants an idea it can use. One talk cannot serve both." },
      { text: "For (a): BLUF with the decision, cost and risk, a 5-minute version, a one-page note. For (b): a story opening, one transferable idea in three points, rehearsed to the minute.", score: 1, feedback: "Same core content, cut for each room's question." },
      { text: "For (a): a story opening to build interest; for (b): the funding request first.", score: 0.2, feedback: "Reversed: the official needs the decision early, and a conference audience is not deciding your funding." },
    ],
    explanation: md`Audience adaptation changes the lead, the ask and the length, not just the wording.`,
    concepts: ["sp06.audience-adaptation", "sp06.audience-analysis"],
    difficulty: 2,
  },
  {
    id: "sp06-x8",
    type: "numeric",
    prompt: md`Across three recorded rehearsals of a 6-minute talk you count 30, 21 and 12 fillers. By how many fillers per minute did you improve from the first to the third rehearsal?`,
    answer: 3,
    tolerance: { abs: 0.05 },
    unit: "per minute",
    explanation: md`First: $30/6 = 5.0$ per minute. Third: $12/6 = 2.0$ per minute. Improvement: $3.0$ per minute. Spaced, recorded repetition with targeted fixes is how the number moves.`,
    concepts: ["sp06.rehearsal-method"],
    difficulty: 1,
  },
  {
    id: "sp06-x9",
    type: "short",
    prompt: md`You have been invited to give a 10-minute talk to a mixed audience of ministry engineers and private-sector partners on one lesson from your work in renewable energy. Write: (1) the one-sentence message; (2) the opening, word for word (under 70 words); (3) the three points in one line each; (4) one 60-second story in situation, complication, resolution, point form; (5) the headline and visual of your single most important slide; (6) the close with a call to action.`,
    rubric: [
      "The message is a single full sentence with a point of view and a stake.",
      "The opening hooks and states the message and roadmap without apology or filler.",
      "The three points serve the message and follow a named or recognisable structure.",
      "The story has all four parts, a concrete detail and a point linked to the message, with no invented facts presented as real.",
      "The key slide has a full-sentence headline and a single visual that proves it.",
      "The close summarises and gives a specific call to action, then a final line.",
    ],
    modelAnswer: md`**(1) Message:** "Most delays on our solar projects start at the grid interface, so the connection should be planned first, not last."

**(2) Opening:** "Good morning. On most solar projects I have seen, the panels are the easy part. The hard part is the last few hundred metres: the connection to the grid. My message today: plan the connection first, not last. Three parts: where the delays come from, what planning first looks like, and one thing you can change next month."

**(3) Points:** (a) delays cluster at the grid interface: substation works, protection studies, approvals; (b) planning first means grid studies and substation scope fixed before the EPC award; (c) next month: add a grid-interface review to every project start.

**(4) Story:** *Situation:* "On one project, the PV works finished ahead of plan." *Complication:* "Then we discovered the substation bay had been scoped late, and the plant sat ready for weeks with nowhere to send its power." *Resolution:* "We added a temporary arrangement and a weekly grid-interface meeting, and recovered part of the time." *Point:* "Every week we lost was decided a year earlier, when the connection was planned last." (Details illustrative: use a real case you can stand behind.)

**(5) Slide:** headline "The plant was ready weeks before the grid was"; visual: two timeline bars, the gap shaded and labelled.

**(6) Close:** "So: the grid connection is where projects wait. Plan it first. At your next project start, add one meeting: the grid-interface review, before the EPC award. If you remember one thing: the panels are the easy part. Thank you."`,
    explanation: md`This integrates the module: message, edges, story, slide design and close for one real room.`,
    concepts: ["sp06.one-message", "sp06.opening", "sp06.story-scr", "sp06.assertion-evidence", "sp06.closing"],
    difficulty: 3,
  },
];

export default exam;
