import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp01-l01",
  title: "How speech is built: Levelt's model and where you stall",
  summary:
    "Speaking is three jobs done at once: deciding what to say, finding the words and grammar, and moving your mouth. In your first language the last two run on autopilot; in English under pressure they compete with your thinking for the same attention. Locate which stage stalls when you pause, and you know which fix to use.",
  minutes: 45,
  objectives: [
    "You can name the three stages of Levelt's speech production model and the monitor, and say which one needs conscious attention.",
    "You can explain why a well-educated second-language speaker can know English well and still not be fluent under pressure.",
    "You can diagnose a pause as a conceptualising, formulating or monitoring stall and choose the matching fix.",
    "You can distinguish speed, breakdown and repair fluency, and cognitive, utterance and perceived fluency.",
  ],
  concepts: [
    { id: "sp01.levelt-model", name: "Levelt's speech production model", description: "Speech is produced by a conceptualiser (decides the message), a formulator (chooses words and grammar, then sounds) and an articulator (moves the speech organs), with a monitor that checks the output. In a first language only the conceptualiser needs much conscious attention.", competency: "sp-fluency", related: ["sp01.l2-formulation-load", "sp01.monitor"] },
    { id: "sp01.l2-formulation-load", name: "Second-language formulation load", description: "In a second language, word retrieval and grammatical encoding are less automatic, so they draw on the same limited attention as planning the message. Under pressure the stages stop running in parallel and the speaker stalls.", competency: "sp-fluency", related: ["sp01.levelt-model", "sp01.knowing-vs-fluency"] },
    { id: "sp01.knowing-vs-fluency", name: "Knowing English vs fluency", description: "Knowledge (vocabulary, grammar, comprehension, writing) is declarative and can be used slowly; fluency is fast, automatic access to that knowledge in real time. They are trained differently: knowledge by study, fluency by repeated retrieval under time pressure.", competency: "sp-fluency", related: ["sp01.l2-formulation-load"] },
    { id: "sp01.fluency-dimensions", name: "Dimensions of fluency", description: "Utterance fluency splits into speed (rate), breakdown (pauses) and repair (restarts, corrections) fluency (Skehan; Tavakoli and Skehan). Segalowitz separates cognitive fluency (the speed of the underlying processes), utterance fluency (what can be measured in the speech) and perceived fluency (what the listener judges).", competency: "sp-fluency", related: ["sp01.knowing-vs-fluency"] },
    { id: "sp01.monitor", name: "The monitor", description: "The self-checking loop in Levelt's model: you hear your planned speech internally before saying it and your actual speech after. When anxious, the monitor over-checks and interrupts formulation, producing restarts and self-corrections.", competency: "sp-fluency", related: ["sp01.levelt-model"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Three jobs at once: conceptualise, formulate, articulate",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You studied in English, lived in the Netherlands and read technical English all day. Yet when a director, an investor or a panel moderator puts you on the spot, you pause, lose the thread and come out sounding less capable than you are. That is not a vocabulary problem. It is a **processing** problem with a known mechanism, and once you see which part of the machine jams, the fixes in this module stop being generic tips and become targeted repairs.`,
        },
        {
          kind: "md",
          md: md`### Levelt's model in one paragraph

The psycholinguist **Willem Levelt** (*Speaking: From Intention to Articulation*, MIT Press, 1989) described speech as a pipeline of specialised processors:

1. **Conceptualiser:** decides *what* to say. It picks the intention, selects the information, orders it and shapes a **preverbal message** (an idea that does not yet have words).
2. **Formulator:** turns the message into language. **Grammatical encoding** retrieves words (with their grammar) from your mental lexicon and builds the sentence frame; **phonological encoding** turns that into a sound plan.
3. **Articulator:** executes the sound plan with breath, voice and mouth.
4. **Monitor:** a self-checking loop. You listen to your inner speech before you say it and to your outer speech after, and you stop and repair when something is wrong.

The key insight for you: in a skilled first-language speaker, the stages work **incrementally and in parallel**. While you articulate the first part of a sentence, the formulator is building the next part and the conceptualiser is already planning the next idea. Levelt describes the conceptualiser as the stage that needs **controlled, conscious attention**; formulating and articulating are largely **automatic**.`,
        },
        {
          kind: "flow",
          title: "Levelt's speech production pipeline",
          steps: [
            { label: "Conceptualiser", detail: "What do I mean? Intention, selection, order: a preverbal message" },
            { label: "Formulator: grammar", detail: "Retrieve words and build the sentence" },
            { label: "Formulator: sound", detail: "Build the sound plan of the words" },
            { label: "Articulator", detail: "Breath, voice, mouth" },
            { label: "Monitor", detail: "Inner and outer loop: is this what I meant? Repair if not" },
          ],
          caption: "In your first language the middle stages run on autopilot while you think. In English under stress they compete with your thinking for the same attention.",
        },
        {
          kind: "md",
          md: md`### What changes in a second language

Researchers adapted Levelt's model for bilingual and second-language (L2) speakers, notably **Kees de Bot** (1992) and **Judit Kormos** (*Speech Production and Second Language Acquisition*, 2006). The shared conclusion: in an L2, parts of the formulator are **not fully automatic**. Finding the right word, choosing the verb form, getting the preposition right: each takes a little conscious attention.

That has one big consequence. Attention is limited. If the formulator needs attention, it takes it from the conceptualiser. The stages stop overlapping and start running **one after the other**: think, stop, find words, stop, say them, stop, think again. Each stop is a pause. And because you are speaking while still deciding what you mean, you lose the thread.

Stress makes it worse (lesson 2 explains why): the less attention you have to spare, the more the stages queue up.

### Where you stall: three different pauses

| What it feels like | Stage that stalled | What is happening | Matching fix |
|---|---|---|---|
| "I know the topic but I do not know where to start." Long pause before or between points. | **Conceptualiser** | You are deciding the message and its order while talking | Decide the point and the structure *before* the first word (sp02); prepared openings (lesson 4) |
| "I know what I mean but the word will not come." Pause mid-sentence, often before a noun or verb. | **Formulator** (word retrieval) | Lexical retrieval is slow in English for this topic | Chunks and phrase banks (lesson 2, sp04); paraphrase instead of waiting |
| "I started the sentence and it went wrong, so I restarted." Repeats, "I mean", corrections. | **Formulator** (grammar) plus **monitor** | You committed to a sentence frame you cannot finish; the monitor catches it | Shorter sentences; one idea per sentence; tolerate small errors |
| "I hear myself and it sounds bad, so I stop." | **Monitor** in overdrive | Anxiety turns self-checking into self-interruption | Lower the stakes of errors; reappraisal and breathing (lesson 4) |

Most of your pauses under pressure are the first two. The good news: both are trainable.`,
        },
        {
          kind: "md",
          md: md`### Knowing English is not the same as fluency

You *know* English: a large vocabulary, correct grammar when writing, near-complete comprehension. That is **declarative knowledge**: facts you can access with time and attention. **Fluency** is something else: fast, automatic access to that knowledge in real time.

Skill-acquisition research (for example **Robert DeKeyser**'s work, drawing on Anderson's theory of skill learning) describes the route from declarative knowledge to **procedural** knowledge and then to **automaticity**: you get there by retrieving and using the knowledge many times under realistic conditions, not by learning more of it. **Norman Segalowitz** (*Cognitive Bases of Second Language Fluency*, 2010) separates three things:

- **Cognitive fluency:** how fast and efficiently your underlying processes run (word retrieval, sentence building).
- **Utterance fluency:** what can be measured in your speech: speed, pauses, repairs.
- **Perceived fluency:** what the listener concludes about you.

Utterance fluency itself is commonly split into three dimensions (Peter Skehan; Parvaneh Tavakoli and Skehan, 2005):

| Dimension | Measured by | Your target |
|---|---|---|
| **Speed fluency** | Speech rate, length of runs between pauses | Longer runs, not faster talking |
| **Breakdown fluency** | Number, length and *location* of pauses, filled and silent | Fewer mid-clause pauses; silent pauses at boundaries |
| **Repair fluency** | Restarts, repetitions, self-corrections | Fewer restarts by planning shorter sentences |

This is why more vocabulary lists will not fix your problem, and why the drills in this track are spoken, timed and repeated.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Diagnosing and rewriting a stalled answer",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A director asks: \"Where are we on the grid connection?\"",
          given: md`Illustrative. In a corridor, your director asks for the status of a solar project's grid connection. Your actual answer, transcribed with pauses (... = silent pause over about one second):

"Yes, so... the... uhm, the grid connection, it is... basically we had the meeting with the, uh, the transmission people, the... what do you call it, the planning side, and they... they said that the, the study, the load flow, it is not... it will not be finished, uh, I mean they need more data from the contractor, the EPC, which... so we are waiting. And also there is the, uhm, the substation, the land, which is... yeah. So it is delayed a bit. Maybe."`,
          steps: [
            { md: md`**Count the symptoms.** About 9 fillers (uh, uhm, basically, I mean, yeah), 5 silent pauses, 4 restarts or repeats ("the, the", "they... they", "it is not... it will not"). The speech is about 85 words and contains one useful message, buried at the end ("delayed a bit. Maybe.").` },
            { md: md`**Locate each stall.** The opening "Yes, so... the... uhm" is a **conceptualiser** stall: you started talking before you knew your point. "the... what do you call it, the planning side" is a **formulator** stall on a noun. "it is not... it will not be finished, uh, I mean" is a **grammar plus monitor** stall: a sentence frame changed mid-flight. The trailing "So it is delayed a bit. Maybe." shows the message was never decided.` },
            { md: md`**Fix the conceptualiser first.** Before speaking, take one silent breath and decide the one-sentence answer: *the connection is about four weeks behind, for two reasons, and here is what I need*. That is a **BLUF** shape (bottom line up front, sp02 covers it in depth).` },
            { md: md`**Fix the formulator by paraphrase, not search.** You cannot find "the grid operator's planning department"? Do not wait for the word. Say what it does: "the team that approves new connections". You lose nothing; the listener does not care about the label.` },
            { md: md`**Fix repairs by shortening sentences.** One idea per sentence. A short sentence has a simple frame you can finish without the monitor stopping you.` },
            { md: md`**The rewrite (about 55 words):** "We are about four weeks behind on the connection, for two reasons. First, the load flow study is waiting for data from the EPC contractor. Second, the land for the substation is not yet allocated. I am chasing the contractor this week. If you can raise the land with the planning team, that would unblock it."` },
          ],
          result: md`Same facts, fewer words, one pause (the silent breath before the first word), no restarts. Nothing about your English changed: you decided the message first, paraphrased instead of searching and kept sentences short. The structure ("for two reasons. First... Second...") also carried you, because once you have said "two reasons" your conceptualiser knows exactly what comes next.`,
        },
        {
          kind: "md",
          md: md`### Phrases for each kind of stall

Memorise these. They are pre-built, so saying them costs almost no formulating effort, and they buy you planning time while sounding deliberate.

| Stall | Instead of... | Say... |
|---|---|---|
| Conceptualiser: no point yet | "Yes, so, uhm, basically..." | "The short answer is..." / "In one line:" |
| Conceptualiser: no order yet | "There is a lot, so, uh..." | "There are two things here." (then decide the two) |
| Formulator: missing noun | "the... what do you call it... the..." | "the team that..." / "the document that..." / "the part where..." |
| Formulator: missing verb | "we need to, uh, to... make the..." | "we need to sort out..." / "we need to get ... done" |
| Grammar: sentence going wrong | "it is not... it will not... I mean..." | Stop. Start a new short sentence: "Let me put it simply." |
| Monitor: you hear an error | Stopping, restarting the sentence | Carry on. Small errors cost you less than restarts. |`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director stops you in the corridor: 'Where are we on your project?' Give the status.",
              "A new colleague asks: 'What exactly do you do in the renewables team?'",
              "At a conference coffee break, a visitor asks: 'What is Kuwait doing on solar?'",
              "A contractor asks why your team rejected their last submission.",
              "A friend at a dinner asks what your MSc was about and whether it was worth it.",
            ],
            frame: "BLUF",
            prep: 15,
            seconds: 60,
          },
          caption: "Before each answer, use the preparation time only to decide your one-sentence bottom line and how many points follow. Record yourself. Mark every pause as C (did not know the point), F (word or grammar) or M (stopped to correct yourself).",
        },
      ],
    },
    {
      layer: "field",
      title: "Using the diagnosis in your week",
      blocks: [
        {
          kind: "md",
          md: md`### Where each stall shows up for you

- **Corridor questions from a director:** mostly conceptualiser stalls. You know everything about the project, so you start talking before choosing the one thing that matters.
- **Contractor meetings on technical detail:** formulator stalls on specific terms, often because you think the term in Arabic or know it only from documents, never from speech.
- **Investor meetings and panels:** monitor overdrive. The perceived stakes are high, so you listen to yourself and interrupt yourself.
- **Mixed Arabic and English settings at the ministry:** switching languages mid-meeting adds load. When you can choose, finish a point in the language you started it in.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Treating it as a vocabulary problem.** Learning more words improves knowledge, not access speed. You need spoken, timed retrieval.
- **Starting before you know your point.** The most common stall. One silent breath and one decided sentence fixes most of it.
- **Waiting for the perfect word.** Paraphrase. The listener wants the meaning, not the label.
- **Long, nested sentences.** Formal written English encourages them; spoken English punishes them. One idea per sentence.
- **Restarting after every small error.** Each restart is a pause plus a repetition. Unless the error changes the meaning, keep going.`,
        },
        {
          kind: "checklist",
          title: "Before you answer any question under pressure",
          items: [
            "One silent breath. It is a pause, and a deliberate one.",
            "Decide the one-sentence answer (the bottom line).",
            "Decide the number of points: \"two reasons\", \"three steps\".",
            "Speak in short sentences, one idea each.",
            "Missing word? Paraphrase what it does.",
            "Small error? Carry on.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp01-l01-p1",
            type: "short",
            prompt: md`Think of a real question you were asked in English in the last month where you paused a lot (a director, a contractor, an investor, a networking conversation). (1) Write the question. (2) Write, as honestly as you can, roughly how your answer actually came out, including fillers and restarts. (3) Label at least three stalls as conceptualiser, formulator or monitor stalls. (4) Write the answer you would give now: a one-sentence bottom line first, then two or three short supporting sentences, under 70 words.`,
            rubric: [
              "The question and the original answer are concrete and realistic, not generic.",
              "At least three stalls are labelled, and each label matches the symptom (no point yet = conceptualiser; missing word or broken sentence = formulator; stopping to correct = monitor).",
              "The new answer opens with a clear one-sentence bottom line.",
              "Supporting sentences are short, one idea each, and signposted (for example \"two reasons\").",
              "Missing technical terms are handled by paraphrase rather than left as gaps.",
              "The new answer is under 70 words and could be said aloud in about 30 seconds.",
            ],
            modelAnswer: md`**Question (investor, video call):** "Why would a utility buy this instead of building it in-house?"

**How it came out:** "Yes, so... that is a good... uhm, basically the utilities, they... they have the engineers, but the... the, what do you call it, the data side, they do not have... I mean they could, but it takes a lot of, uh, time and the... yeah."

**Stalls:** "Yes, so... uhm, basically" = conceptualiser (no point decided). "the, what do you call it, the data side" = formulator (missing noun). "they do not have... I mean they could" = formulator plus monitor (sentence changed mid-way, then corrected).

**Now:** "Because building it is slower and riskier than buying it. Utilities have strong engineers, but few have the data teams to build and maintain analytics software. Building would take them a year or more. We give them results in one season, and they keep their engineers on the plant."`,
            explanation: md`A good answer shows you can locate the stall, not only fix the wording. Most stalls under pressure are conceptualiser stalls: the fix is to decide the bottom line before the first word.`,
            concepts: ["sp01.levelt-model", "sp01.l2-formulation-load", "sp01.monitor"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend who also speaks English as a second language why they can write a perfect email but freeze when their boss asks them a question out loud. Use Levelt's model and no jargon you would not explain.",
          keyPoints: [
            "Speaking is three jobs: deciding what to say, finding the words and grammar, and saying them; plus checking yourself.",
            "In your first language, finding words and grammar is automatic, so you can think while talking.",
            "In a second language, finding words and grammar still takes attention, so it competes with deciding what to say.",
            "Writing gives you time, so the jobs can happen one after another without anyone noticing; speech is live.",
            "Fluency comes from practising fast retrieval out loud, not from learning more words.",
            "Fixes: decide the point first, use ready-made phrases, paraphrase missing words, keep sentences short.",
          ],
        },
        { kind: "sources", refs: ["sp01-r1", "sp01-r2"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp01-l01-q1",
      type: "order",
      prompt: "Put the stages of Levelt's speech production model in order, from intention to sound.",
      items: ["Conceptualiser: decide the message", "Formulator: grammatical encoding (words and sentence)", "Formulator: phonological encoding (sound plan)", "Articulator: produce the sounds"],
      explanation: md`Meaning first, then words and grammar, then sounds, then movement. The monitor checks the output at the inner (before speaking) and outer (after speaking) loops.`,
      concepts: ["sp01.levelt-model"],
      difficulty: 1,
    },
    {
      id: "sp01-l01-q2",
      type: "mcq",
      prompt: "In a skilled first-language speaker, which stage of Levelt's model needs the most conscious attention?",
      options: ["The articulator", "The formulator", "The conceptualiser", "None: all stages are fully automatic"],
      answer: 2,
      explanation: md`Levelt describes the conceptualiser as controlled and attention-demanding, while formulating and articulating are largely automatic. In a second language the formulator also needs attention, which is the root of the problem.`,
      concepts: ["sp01.levelt-model", "sp01.l2-formulation-load"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp01-l01-q3",
      type: "decision",
      prompt: md`An investor asks a question you know the answer to, but you notice you are about to start with "Yes, so, basically, the thing is..." What is the best move?`,
      options: [
        { text: "Keep going; the answer will come as you talk.", score: 0.1, feedback: "This is how conceptualiser stalls start: talking while still deciding the point. Expect pauses and a lost thread." },
        { text: "Take one silent breath, decide your one-sentence answer, then say it first.", score: 1, feedback: "Right. The pause is short and reads as thoughtfulness, and it removes the main source of mid-answer stalls." },
        { text: "Apologise for your English and ask them to repeat the question.", score: 0.2, feedback: "Your English is not the problem, and apologising lowers how you are perceived. Ask for a repeat only if you did not understand." },
        { text: "Answer as fast as possible to avoid any silence.", score: 0.2, feedback: "Speed without a decided point produces more fillers and restarts, not fewer." },
      ],
      explanation: md`Decide the message first. A one-second silent pause before the first word is the cheapest fix for a conceptualiser stall.`,
      concepts: ["sp01.levelt-model"],
      difficulty: 1,
    },
    {
      id: "sp01-l01-q4",
      type: "mcq",
      prompt: md`Mid-sentence you say: "we need the... the... what do you call it... the approval from the..." Which stage stalled, and what is the best fix?`,
      options: [
        "Conceptualiser; stop and restart the whole answer",
        "Formulator (word retrieval); paraphrase what the thing does and carry on",
        "Articulator; slow down your mouth",
        "Monitor; speak louder",
      ],
      answer: 1,
      explanation: md`You know what you mean but cannot retrieve the word: a formulator stall. Paraphrase ("the sign-off from the team that approves connections") and keep moving.`,
      concepts: ["sp01.l2-formulation-load"],
      difficulty: 1,
    },
    {
      id: "sp01-l01-q5",
      type: "multi",
      prompt: "Which statements about knowing English versus fluency are correct? (Select all that apply.)",
      options: [
        "A person can have a large vocabulary and accurate grammar and still not be fluent under time pressure.",
        "Fluency is mainly a matter of knowing more words.",
        "Fluency depends on fast, automatic access to knowledge you already have.",
        "Automaticity develops through repeated retrieval and use under realistic conditions.",
        "Writing well in English guarantees fluent speech.",
      ],
      answer: [0, 2, 3],
      explanation: md`Knowledge is declarative and can be used slowly; fluency is automatic access in real time (Segalowitz's cognitive fluency). It is built by repeated spoken retrieval, not by more study of words.`,
      concepts: ["sp01.knowing-vs-fluency"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp01-l01-q6",
      type: "mcq",
      prompt: "You restart sentences often (\"it is not... it will not... I mean...\"). Which fluency dimension is this, and what is the most direct fix?",
      options: [
        "Speed fluency; talk faster",
        "Repair fluency; use shorter sentences with one idea each",
        "Breakdown fluency; remove every silent pause",
        "Perceived fluency; improve your accent",
      ],
      answer: 1,
      explanation: md`Restarts, repetitions and self-corrections are repair fluency. They usually come from committing to a long sentence frame you cannot finish. Short sentences are easier to complete.`,
      concepts: ["sp01.fluency-dimensions", "sp01.monitor"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp01-l01-f1", front: "Levelt's three stages", back: "Conceptualiser (what to say), formulator (words, grammar, sounds), articulator (saying it). Plus the monitor that checks.", concepts: ["sp01.levelt-model"] },
    { id: "sp01-l01-f2", front: "Which stage needs conscious attention in your first language?", back: "Mainly the conceptualiser. Formulating and articulating are largely automatic.", concepts: ["sp01.levelt-model"] },
    { id: "sp01-l01-f3", front: "Why do L2 speakers stall under pressure?", back: "Formulating is not fully automatic, so it competes with planning the message for limited attention. The stages queue instead of overlapping.", concepts: ["sp01.l2-formulation-load"] },
    { id: "sp01-l01-f4", front: "Knowing English vs fluency", back: "Knowing: declarative knowledge you can use slowly. Fluency: fast, automatic access to it in real time.", concepts: ["sp01.knowing-vs-fluency"] },
    { id: "sp01-l01-f5", front: "Three dimensions of utterance fluency", back: "Speed (rate, run length), breakdown (pauses), repair (restarts, corrections).", concepts: ["sp01.fluency-dimensions"] },
    { id: "sp01-l01-f6", front: "Cognitive, utterance, perceived fluency (Segalowitz)", back: "Cognitive: speed of your processes. Utterance: what is measurable in speech. Perceived: what the listener concludes.", concepts: ["sp01.fluency-dimensions"] },
    { id: "sp01-l01-f7", front: "Conceptualiser stall: symptom and fix", back: "Long pause before or between points, filler chains at the start. Fix: decide the one-sentence answer before the first word.", concepts: ["sp01.levelt-model"] },
    { id: "sp01-l01-f8", front: "Formulator stall on a word: fix", back: "Paraphrase what it does: \"the team that approves connections\". Do not wait for the label.", concepts: ["sp01.l2-formulation-load"] },
    { id: "sp01-l01-f9", front: "Say instead of \"Yes, so, uhm, basically...\"", back: "\"The short answer is...\" or \"In one line:\"", concepts: ["sp01.levelt-model"] },
    { id: "sp01-l01-f10", front: "Monitor in overdrive", back: "Anxiety turns self-checking into self-interruption: restarts and corrections. Small errors cost less than restarts: carry on.", concepts: ["sp01.monitor"] },
  ],
};

export default lesson;
