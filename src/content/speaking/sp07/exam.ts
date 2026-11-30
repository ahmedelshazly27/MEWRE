import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "sp07-x1",
    type: "mcq",
    prompt: md`What links a memorised 30-second introduction and memorised meeting entry phrases?`,
    options: [
      "Both make you sound more native",
      "Both are retrieved as chunks, so live conceptualising and formulating are skipped and working memory stays free",
      "Both increase testosterone",
      "Both are required by business etiquette",
    ],
    answer: 1,
    explanation: md`In Levelt's terms, a prepared chunk leaves only articulation. That is why preparation fixes stalls in exactly the moments stress is highest.`,
    concepts: ["sp07.prepared-chunk", "sp07.entry-phrases"],
    difficulty: 2,
  },
  {
    id: "sp07-x2",
    type: "numeric",
    prompt: md`Your introduction draft has 126 words. At 140 words per minute, how many seconds does it take?`,
    answer: 54,
    tolerance: { abs: 1 },
    unit: "s",
    explanation: md`$126 / 140 \times 60 = 54$ s. Nearly twice the target: cut to about 70 words.`,
    concepts: ["sp07.thirty-second-intro"],
    difficulty: 1,
  },
  {
    id: "sp07-x3",
    type: "decision",
    prompt: md`At a reception, a European developer says: "We've just opened an office in Kuwait, and I'm still learning how things work here." You work at the ministry. Best response?`,
    options: [
      { text: "'Welcome. What's been the biggest surprise so far?' and, when tenders come up, 'I can't discuss live tenders, but happy to talk about how the sector works in general.'", score: 1, feedback: "A follow-up on her thread, and a graceful line that protects confidential procurement information." },
      { text: "'Which projects are you bidding on?'", score: 0.3, feedback: "An interview question, and it steers towards topics a ministry official should avoid at a reception." },
      { text: "Give your full introduction with your venture first.", score: 0.1, feedback: "Ignores her thread and mixes your public role with private business." },
    ],
    explanation: md`Follow up on threads, and keep the ministry role's boundaries clear in social settings.`,
    concepts: ["sp07.follow-up-questions", "sp07.audience-version"],
    difficulty: 2,
  },
  {
    id: "sp07-x4",
    type: "multi",
    prompt: md`Which claims are supported by the evidence discussed in this module? (Select all that apply.)`,
    options: [
      "Follow-up questions increase how much people like you.",
      "93 % of the meaning of a business briefing is non-verbal.",
      "Two minutes of power posing raises testosterone.",
      "People tend to underestimate how much a new conversation partner liked them.",
      "Briefly looking away while thinking is normal and can help on hard questions.",
    ],
    answer: [0, 3, 4],
    explanation: md`Huang (2017), Boothby (2018) and Glenberg (1998) support the correct options. The 93 % figure misreads Mehrabian, and the hormone effect of power posing failed to replicate.`,
    concepts: ["sp07.follow-up-questions", "sp07.mehrabian-myth", "sp07.power-pose-replication", "sp07.composed-stillness"],
    difficulty: 2,
  },
  {
    id: "sp07-x5",
    type: "order",
    prompt: md`Order your preparation for a high-stakes ministry coordination meeting, from earliest to latest.`,
    items: [
      "Decide which concerns to raise in the room and which privately",
      "Write three headlines, one sentence each",
      "Choose entry and closing phrases",
      "Make a short contribution in the first ten minutes",
      "Summarise decisions and next steps at the end",
    ],
    explanation: md`Strategy before wording, wording before the meeting, an early turn to break the silence, and a summary to close.`,
    concepts: ["sp07.directness-calibration", "sp07.headline-first", "sp07.entry-phrases"],
    difficulty: 2,
  },
  {
    id: "sp07-x6",
    type: "decision",
    prompt: md`On a video call with a Dutch adviser and an American investor, you are interrupted by audio lag twice. What do you do?`,
    options: [
      { text: "Finish each point with an explicit handover: 'Let me pause there. Pieter, your view?', and look at the lens for your main point.", score: 1, feedback: "Explicit turn-taking makes up for lost cues and delay." },
      { text: "Speak faster so you finish before anyone interrupts.", score: 0.1, feedback: "Faster speech is harder to follow and makes you lose the thread." },
      { text: "Stop talking and wait for others to fill the space.", score: 0.3, feedback: "You lose the floor and your point." },
    ],
    explanation: md`On video, turn-taking cues are weak and delay breaks the 200 ms rhythm, so make handovers explicit.`,
    concepts: ["sp07.video-presence", "sp07.turn-taking-gap"],
    difficulty: 2,
  },
  {
    id: "sp07-x7",
    type: "mcq",
    prompt: md`A Dutch colleague says in a meeting: "This proposal is not good enough." In the Dutch context this most likely means:`,
    options: [
      "A personal attack",
      "Direct, impersonal feedback on the work, inviting an equally direct response",
      "That the project is cancelled",
      "That he wants a private meeting",
    ],
    answer: 1,
    explanation: md`The Netherlands sits at the direct end of Meyer's evaluating scale. Respond to the content: "Which part, and what would make it good enough?"`,
    concepts: ["sp07.directness-calibration"],
    difficulty: 1,
  },
  {
    id: "sp07-x8",
    type: "decision",
    prompt: md`You are asked to introduce yourself first in a round-table of 12 people at a ministry workshop, 20 seconds each. Your heart is racing. Best approach?`,
    options: [
      { text: "Breathe out slowly, then deliver your prepared ministry version (Present, Past, Future) shortened to about 45 words, pausing after your name, eyes on the room.", score: 1, feedback: "A prepared chunk, cut to time, with a composed pause: the anxiety has nothing to work on." },
      { text: "Start with 'Sorry, I'm not good at speaking' to lower expectations.", score: 0, feedback: "It draws attention to the problem and sets a low bar for everything you say next." },
      { text: "Improvise something new so it sounds natural.", score: 0.2, feedback: "Improvising under stress is exactly when you pause and lose the thread." },
    ],
    explanation: md`20 seconds at 140 words per minute is about 47 words: your prepared core minus the hook.`,
    concepts: ["sp07.thirty-second-intro", "sp07.composed-stillness"],
    difficulty: 1,
  },
  {
    id: "sp07-x9",
    type: "short",
    prompt: md`Plan one week of practice for this module. For each of the four skills (introduction, small talk, composed pause and body language, meeting turns), name one specific drill, how often you will do it, and one measurable sign that it is working.`,
    rubric: [
      "Covers all four skills with a concrete drill each (for example 4/3/2 introductions, the three-thread game, sound-off video review, headline-first speak-drill).",
      "Frequency is realistic for a busy schedule (minutes per day, not hours).",
      "Each skill has a measurable sign (fillers per minute, words in 30 seconds, number of follow-up questions, turns taken in a real meeting).",
      "Uses at least one real situation in the week (a meeting, an event, a call) as a test.",
      "Avoids myths (no power posing for hormones, no 7-38-55).",
    ],
    modelAnswer: md`**Introduction:** 4/3/2 (60, 45, 30 seconds) on the ministry and investor versions, 5 minutes daily, recorded. Sign: 30-second version at 65 to 75 words with zero fillers by day 4.

**Small talk:** the three-thread game on 10 sentences from a podcast, 5 minutes daily; at Thursday's event, ask at least three follow-up questions per conversation. Sign: two follow-up messages sent within 48 hours.

**Composed pause and body language:** two speak-drill prompts a day on video, reviewed once with sound off. Sign: self-rated stillness 4 out of 5 or better, no 'ehh' at the start of answers.

**Meeting turns:** BLUF speak-drill on two prompts daily; in Tuesday's coordination meeting, one contribution in the first ten minutes and one headline-first turn. Sign: both turns under 30 seconds, and the chair recorded an action from my point.`,
    explanation: md`A good plan is short, daily, measured and tested in a real setting.`,
    concepts: ["sp07.prepared-chunk", "sp07.follow-up-questions", "sp07.composed-stillness", "sp07.headline-first"],
    difficulty: 2,
  },
];

export default exam;
