import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "sp03-x1",
    type: "numeric",
    prompt: md`Your one-minute recording last week had 11 fillers in 60 seconds. This week you speak for 90 seconds with 6 fillers. By what percentage has your fillers-per-minute rate fallen? (round to the nearest whole number)`,
    answer: 64,
    tolerance: { abs: 1 },
    unit: "%",
    explanation: md`This week: $6/1.5 = 4$ per minute. Fall $= (11-4)/11 = 0.636 \approx 64$ %. Normalise by time before comparing recordings of different lengths.`,
    concepts: ["sp03.deliberate-pause", "sp03.speech-rate"],
    difficulty: 2,
  },
  {
    id: "sp03-x2",
    type: "numeric",
    prompt: md`You plan a 3-minute opening for a ministry presentation at 140 words per minute. How many words should the script have?`,
    answer: 420,
    tolerance: { abs: 5 },
    unit: "words",
    explanation: md`$140 \times 3 = 420$ words. Scripts written longer than this push you into rushing.`,
    concepts: ["sp03.speech-rate"],
    difficulty: 1,
  },
  {
    id: "sp03-x3",
    type: "decision",
    prompt: md`A minister asks you directly in a meeting: "Will the plant be ready before summer?" You are fairly confident but not certain. Which delivery is best?`,
    options: [
      { text: "\"Eh, I think, yes? Maybe? The contractor says so?\" (rising)", score: 0, feedback: "Rising tunes and stacked hedges make every fact sound uncertain." },
      { text: "(one-second pause) \"Very likely, yes. (fall) The one risk is the **transformer**. (fall) We'll know by **Thursday**.\" (fall)", score: 1, feedback: "Pause, bottom line, uncertainty carried by words, falls on key statements, focus words on risk and date." },
      { text: "\"Yes, definitely.\" (fall)", score: 0.4, feedback: "Good delivery, but it claims more certainty than you have; it costs credibility if the date slips." },
    ],
    explanation: md`Pace, stress and tune combine: a deliberate pause, a falling bottom line, and honest uncertainty in words rather than in a rising voice.`,
    concepts: ["sp03.intonation", "sp03.deliberate-pause", "sp03.sentence-stress"],
    difficulty: 2,
  },
  {
    id: "sp03-x4",
    type: "multi",
    prompt: "Which statements are supported by the research cited in this module? (Select all that apply.)",
    options: [
      "Second-language learners tend to pause more mid-clause than native speakers (Tavakoli)",
      "Mehrabian showed that 93 % of all communication is non-verbal",
      "Strong accents can be fully intelligible (Munro and Derwing)",
      "Listeners in one study rated voices with vocal fry as less hireable (Anderson et al.)",
      "Shadowing has been shown to make spontaneous speech fluent on its own",
    ],
    answer: [0, 2, 3],
    explanation: md`Mehrabian's figures came from narrow single-word experiments and he rejects the generalisation. Shadowing's evidence is strongest for listening and perception.`,
    concepts: ["sp03.deliberate-pause", "sp03.intelligibility", "sp03.vocal-habits", "sp03.shadowing"],
    difficulty: 2,
  },
  {
    id: "sp03-x5",
    type: "mcq",
    prompt: "In \"We need the permit, the land and the grid study\", which tune pattern is natural?",
    options: ["Fall, fall, fall", "Rise, rise, fall", "Rise, rise, rise", "Fall, rise, rise"],
    answer: 1,
    explanation: md`Items in an unfinished list rise; the last item falls to show the list is complete.`,
    concepts: ["sp03.intonation"],
    difficulty: 1,
  },
  {
    id: "sp03-x6",
    type: "order",
    prompt: "Order these priorities for a Kuwaiti engineer working on English clarity, from most to least urgent for intelligibility.",
    items: ["Main stress on the focus word and word stress in key terms", "p versus b in frequent work words", "Keeping initial consonant clusters intact", "The exact quality of the r sound"],
    explanation: md`Stress and frequent consonant contrasts block understanding most often; clusters come next; r quality rarely causes misunderstanding. (Kuwaiti speakers usually already have th, g and ch.)`,
    concepts: ["sp03.intelligibility", "sp03.arabic-l1-features"],
    difficulty: 3,
  },
  {
    id: "sp03-x7",
    type: "decision",
    prompt: "At a networking event with loud music, an investor keeps leaning in to hear you. What do you do?",
    options: [
      { text: "Shout over the music from the throat.", score: 0.2, feedback: "Strains the voice and still blurs your words." },
      { text: "Suggest moving somewhere quieter; meanwhile slow down, open the mouth more, use short breath groups and hold volume to the last word.", score: 1, feedback: "Change the environment if you can; otherwise breath, articulation and pace carry further than strain." },
      { text: "Keep talking normally and hope he catches most of it.", score: 0, feedback: "He will catch little and remember less." },
    ],
    explanation: md`The Lombard effect will push you to shout; channel it into breath, pace and articulation instead.`,
    concepts: ["sp03.projection", "sp03.articulation"],
    difficulty: 1,
  },
  {
    id: "sp03-x8",
    type: "short",
    prompt: md`Design your own 15-minute daily voice and delivery routine for the next two weeks, using what you learned in this module. Say what you do, for how long, and how you will measure progress at the end of week two.`,
    rubric: [
      "Includes a breath and articulation warm-up (slow exhalation, release, consonant drills).",
      "Includes pace and pause work (thought groups, slash reading or the speak-drill) and stress and tune work (focus words, falls).",
      "Includes one targeted pronunciation feature with minimal pairs and work words.",
      "Includes reading aloud or shadowing with recording and comparison.",
      "Defines measurable progress: wpm, fillers per minute, mid-clause pauses, misheard words, before and after recordings.",
      "Fits realistically into 15 minutes.",
    ],
    modelAnswer: md`**Daily (15 min):**
1. **Warm-up (3 min):** four slow breaths, shoulder and jaw release, humming, pa-ta-ka.
2. **Pronunciation target (3 min):** this fortnight p/b: tissue test with park/bark, pill/bill, then "project plan approved by the procurement committee".
3. **Shadowing (3 min):** the same two-minute interview clip all week, with transcript then without; record one pass and compare two sentences.
4. **Speak-drill (6 min):** two prompts from my week (a director update, an investor intro), 15 s prep, 60 s answer, BLUF frame; mark focus words in my prep notes and end key statements with a fall.

**Measures:** a one-minute baseline recording on day 1 and day 14: wpm (target 130 to 150), fillers per minute (target: half of baseline), number of mid-clause pauses, number of p-words that sound like b, and whether the last word of each sentence is at full voice.`,
    explanation: md`A good routine covers breath, pace, stress, one pronunciation target and recorded practice, and measures with numbers.`,
    concepts: ["sp03.projection", "sp03.thought-groups", "sp03.minimal-pairs", "sp03.shadowing", "sp03.speech-rate"],
    difficulty: 2,
  },
  {
    id: "sp03-x9",
    type: "mcq",
    prompt: "A colleague says: \"Your accent is the problem; you need to sound British.\" Which response reflects the evidence?",
    options: [
      "Agree: only a native accent is fully understood",
      "Intelligibility, not nativeness, is the goal; fix the few features that cause misunderstanding and keep the accent",
      "Accent never matters at all",
      "Switch to speaking only Arabic in meetings",
    ],
    answer: 1,
    explanation: md`Munro and Derwing found accent and intelligibility partly independent; Levis argues for the intelligibility principle.`,
    concepts: ["sp03.intelligibility"],
    difficulty: 1,
  },
];

export default exam;
