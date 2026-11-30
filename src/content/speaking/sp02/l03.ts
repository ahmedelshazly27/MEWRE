import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp02-l03",
  title: "Frames for context: SCQA, What/So what/Now what, Past/Present/Future",
  summary:
    "Some answers need context: an update, a proposal, a story of what went wrong. Three frames give context without rambling: SCQA (Situation, Complication, Question, Answer) for proposals and pitches, What/So what/Now what for updates and data, and Past/Present/Future for progress and journeys. Pick the frame from the question.",
  minutes: 40,
  objectives: [
    "You can build a spoken SCQA in which the situation takes one sentence and the answer is unmistakable.",
    "You can turn a data point or event into What, So what, Now what.",
    "You can use Past/Present/Future without letting the past eat the answer.",
    "You can choose the right frame (BLUF, PREP, SCQA, What/So what/Now what, Past/Present/Future) for a given question.",
  ],
  concepts: [
    { id: "sp02.scqa", name: "SCQA (Situation, Complication, Question, Answer)", description: "Minto's frame for introductions: a situation the listener already accepts, the complication that changed it, the question that raises (often left implicit when speaking), and your answer.", competency: "sp-structure", related: ["sp02.bluf", "sp02.frame-choice"] },
    { id: "sp02.what-so-what", name: "What / So what / Now what", description: "Fact, meaning, action. From reflective practice (Borton 1970; Rolfe and colleagues 2001); in meetings it turns raw facts or data into a decision.", competency: "sp-structure", related: ["sp02.frame-choice"] },
    { id: "sp02.past-present-future", name: "Past / Present / Future", description: "A compressed time frame: where it started, where it is now, where it is going. Good for progress updates and introductions; keep the past to one or two sentences.", competency: "sp-structure", related: ["sp02.frame-choice"] },
    { id: "sp02.frame-choice", name: "Choosing a frame", description: "Pick the frame from the question: status or request (BLUF), opinion (PREP), proposal or pitch needing context (SCQA), facts or data needing a decision (What/So what/Now what), progress or a journey (Past/Present/Future).", competency: "sp-structure", related: ["sp02.bluf", "sp02.prep", "sp02.scqa"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Three frames that carry context",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Not every question has a one-line answer. "How is the project going?", "Why should we fund this?" and "What happened with the inverters?" need some context, and context is exactly where you lose the thread: one fact leads to another and two minutes later nobody knows the point. A context frame tells you how much background to give, where it stops, and where the point goes.`,
        },
        {
          kind: "md",
          md: md`### SCQA: Situation, Complication, Question, Answer

Barbara Minto (*The Minto Pyramid Principle*) recommends opening a document or presentation with a short story the reader can follow:

1. **Situation:** something the listener already knows and accepts. One sentence. "Our plants are cleaned on a fixed schedule, every two weeks."
2. **Complication:** what changed, or what is wrong. "This year's dust storms made soiling losses far higher between cleanings."
3. **Question:** the question the complication raises. "So how should we clean?" When speaking you usually leave it implicit, or ask it aloud as a hook.
4. **Answer:** your answer, proposal or recommendation. "Clean when the measured loss crosses a threshold, not by the calendar."

The mechanism: the situation creates agreement, the complication creates tension, the answer releases it. The listener hears your answer as a solution to a problem they now feel, not as a proposal out of nowhere. SCQA is ideal for **proposals, pitches and the opening of a talk**.

### What / So what / Now what

This three-question model comes from reflective practice: Terry Borton (*Reach, Touch and Teach*, 1970), later developed for nursing and professional reflection by Gary Rolfe, Dawn Freshwater and Melanie Jasper (2001). In meetings it is the cleanest way to report a fact or a number:

1. **What:** the fact. "Inverter 7 tripped three times this week."
2. **So what:** why it matters. "Each trip costs about half a day of output from that block, and the pattern suggests overheating."
3. **Now what:** the action or decision. "We've asked the supplier to inspect it on Sunday. If it's the fan, it's covered by warranty."

Most weak updates stop after "What". The "So what" is the part a director needs.

### Past / Present / Future

A time frame, compressed: **Past** (where it started, one or two sentences), **Present** (where it is now), **Future** (where it is going, or what you want next). It suits "How is it going?", "How did you get here?" and introductions (lesson 4). There is no single research source for it; it is a standard frame in speaking and interview training.

The danger is that the past is the easiest part to tell, so it grows. Keep a ratio in mind: about 20 % past, 40 % present, 40 % future.`,
        },
        {
          kind: "matrix",
          title: "Which frame?",
          xAxis: ["Short answer wanted", "Context needed"],
          yAxis: ["Facts, status or update", "Opinion, proposal or pitch"],
          cells: [
            { label: "PREP", detail: "\"What do you think?\" \"What would you do?\" Point, reason, example, point." },
            { label: "SCQA", detail: "\"Why should we fund this?\" A proposal or pitch: situation, complication, answer." },
            { label: "BLUF", detail: "\"Is it on schedule?\" \"How much?\" Answer, key facts, next step." },
            { label: "What / So what / Now what, or Past / Present / Future", detail: "\"What happened?\" \"How is it going?\" Fact, meaning, action; or then, now, next." },
          ],
          caption: "Read the question for two things: is it asking for facts or for your view, and does the listener need context first? The answer picks the frame.",
        },
        {
          kind: "md",
          md: md`### Phrase bank for each frame: instead of... say...

| Frame | Instead of | Say |
|---|---|---|
| SCQA (situation) | "So, from the beginning, back in 2022..." | "As you know, ..." |
| SCQA (complication) | "And then also there was a problem..." | "The problem is that..." / "What's changed is..." |
| SCQA (question) | (jumping to the answer) | "So the question is: ..." |
| SCQA (answer) | "Maybe one idea could be..." | "My proposal is..." |
| What | "There is some issue with..." | "Here's what happened: ..." |
| So what | (nothing: the update stops) | "Why it matters: ..." / "The impact is..." |
| Now what | "We will see." | "What we're doing: ..." / "What I need from you: ..." |
| Past | "Long story, so..." | "We started in..." (one sentence) |
| Present | "And now, umm..." | "Where we are today: ..." |
| Future | "Hopefully in the future..." | "Next, ..." / "By March, ..." |`,
        },
        { kind: "sources", refs: ["sp02-r8", "sp02-r9"] },
      ],
    },
    {
      layer: "applied",
      title: "Rewriting an update and a proposal",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "What / So what / Now what: \"What happened with the inverters?\"",
          given: md`Illustrative. Weekly meeting with your director. First, unplanned answer: "So, umm, the inverters, on Monday there was a trip, and then the O&M contractor went, and they reset it, and then, ehh, Wednesday again, and also, actually, Thursday, and the supplier, we called them, they said maybe it's the fan, or maybe the firmware, they're not sure, and the temperature was, like, 48 degrees, so, umm, we're following up."`,
          steps: [
            { md: md`**Separate the three layers.** Facts: three trips on inverter 7, Monday to Thursday, all in the afternoon at 46 to 48 °C. Meaning: lost output and a likely overheating fault. Action: supplier inspection on Sunday; warranty question.` },
            { md: md`**What (one sentence).** "Inverter 7 tripped three times this week, every time in the afternoon heat."` },
            { md: md`**So what (one or two sentences).** "Each trip costs about half a day of output from that block, and the pattern points to overheating, probably the cooling fan."` },
            { md: md`**Now what (the action and any ask).** "The supplier inspects it on Sunday. If it's the fan, it's under warranty; if not, I'll bring you options next week."` },
            { md: md`**Check the time.** About 20 seconds. The reset details, the phone call and the firmware guess are gone: the director can ask if they want them.` },
          ],
          result: md`"Inverter 7 tripped three times this week, every time in the afternoon heat. Each trip costs about half a day of output from that block, and the pattern points to overheating, probably the cooling fan. The supplier inspects it on Sunday. If it's the fan, it's under warranty; if not, I'll bring you options next week."`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "SCQA: proposing condition-based cleaning to your director",
          given: md`Illustrative. You want to propose cleaning panels when measured soiling crosses a threshold, instead of every two weeks. First attempt: "So, I was reading about soiling, and there are some sensors, and in other countries they use, umm, they clean based on the data, and actually our losses, I think, are high, and maybe we can try something, like a pilot, with sensors, if you agree..."`,
          steps: [
            { md: md`**Situation (shared ground).** "As you know, we clean our plants every two weeks, on a fixed schedule."` },
            { md: md`**Complication (what changed).** "This season, after dust storms, we measured losses of several per cent within days of a cleaning [illustrative], while in calm weeks we clean panels that are still almost clean."` },
            { md: md`**Question (asked aloud as a hook).** "So the question is: are we cleaning at the right time?"` },
            { md: md`**Answer (the proposal, specific).** "My proposal is a three-month pilot on one plant: clean when measured loss crosses a threshold, and compare cost and output with the fixed schedule."` },
            { md: md`**Close with the ask.** "I'd need your approval for two soiling sensors and the O&M contractor's cooperation."` },
          ],
          result: md`"As you know, we clean our plants every two weeks. This season, after dust storms, we measured losses of several per cent within days of a cleaning, while in calm weeks we clean panels that are still almost clean. So the question is: are we cleaning at the right time? My proposal is a three-month pilot on one plant: clean when measured loss crosses a threshold, and compare cost and output with the fixed schedule. I'd need your approval for two soiling sensors and the contractor's cooperation." About 35 seconds, and the director hears a solution to a problem, not "something I read about".`,
        },
        {
          kind: "md",
          md: md`### Drill: same facts, three frames

Take one real situation from your week (a delay, a meeting outcome, a number). Say it three times: as **BLUF** (15 seconds), as **What/So what/Now what** (30 seconds), and as **Past/Present/Future** (45 seconds). This is task repetition with a twist: the content stays fixed, so your working memory is free to practise the frames. Then use the prompts below.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director asks: what happened at the site inspection yesterday?",
              "Report this as an update: the tender received only two bids instead of the expected six.",
              "A colleague asks: how did the meeting with the contractor go?",
              "Explain to your team: electricity demand hit a new peak this week (use an illustrative number).",
              "Report this: the consultant's report is two weeks late.",
              "An investor asks: what did you learn from your first pilot?",
            ],
            frame: "What-So what-Now what",
            prep: 15,
            seconds: 45,
          },
          caption: "What, So what, Now what in 45 seconds. Check yourself: did you say why it matters, and did you end with an action?",
        },
      ],
    },
    {
      layer: "field",
      title: "Updates, pitches and panels",
      blocks: [
        {
          kind: "md",
          md: md`### Where each frame earns its place

| Setting | Typical question | Frame | First words |
|---|---|---|---|
| Weekly meeting with your director | "Anything I need to know?" | What / So what / Now what | "One thing: ..." |
| Proposal to a director or committee | "What are you suggesting?" | SCQA | "As you know, ..." |
| Investor pitch, first minute | "So what do you do?" | SCQA | "Today, plant operators..." |
| Customer meeting | "Why should we change?" | SCQA | "Most teams like yours..." |
| Conference panel | "How has the sector changed?" | Past / Present / Future | "Five years ago..." |
| Steering committee | "Where are we?" | Past / Present / Future, or BLUF | "Since the last meeting..." |
| Incident report | "What happened?" | What / So what / Now what | "Here's what happened: ..." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The situation trap.** The situation grows to a minute of history. Rule: one sentence, and only facts the listener already accepts.
- **The missing "So what".** Facts without meaning force the director to ask "And?". Every update needs a "Why it matters".
- **The past eats the answer.** In Past/Present/Future, people spend 80 % on how it started. Keep the past to one or two sentences.
- **A vague answer after a sharp complication.** SCQA builds tension; "maybe we could look into it" wastes it. The answer must be specific: what, where, how long, what you need.
- **Changing frames halfway.** Starting SCQA and drifting into a story of the week. Choose once; if you drift, use "So, in short" and land.`,
        },
        {
          kind: "checklist",
          title: "Before an update or proposal",
          items: [
            "Is this facts or my view? Does the listener need context?",
            "Pick the frame from the matrix; write its three or four headings.",
            "One sentence per heading; the situation or past no longer than the rest.",
            "For updates: can I say the \"So what\" in one sentence?",
            "End with an action or an ask, said as a request (\"I'd need your approval for...\").",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp02-l03-p1",
            type: "short",
            prompt: md`Choose one: (a) a proposal to your director for a change in how your team works (for example, a weekly 15-minute risk review), or (b) the first 45 seconds of a pitch to an investor for an energy start-up. Write it as a spoken SCQA (45 seconds, about 100 to 120 words). Then write the same core message as a What/So what/Now what update for a colleague, in 20 seconds. Label any numbers [illustrative].`,
            rubric: [
              "Situation is one sentence of shared, uncontroversial ground.",
              "Complication states a specific change or problem, with a concrete fact or number.",
              "Question is explicit or clearly implied, and the answer is a specific proposal (what, scope, duration or ask), not \"maybe we could look into it\".",
              "The SCQA ends with a clear ask or next step.",
              "The What/So what/Now what version keeps the same core message, includes an explicit \"why it matters\", and ends with an action.",
              "Both fit the time limits and contain no fillers or invented facts presented as real.",
            ],
            modelAnswer: md`**SCQA (proposal to director):** "As you know, we review project risks once a month, in the steering meeting. The problem is that most of our delays this year started as small issues that sat for weeks before anyone raised them: the grid study and the customs hold both did [illustrative]. So the question is: how do we catch them earlier? My proposal is a weekly 15-minute risk review with the three project engineers, every Sunday morning, using one shared list. I'd like to try it for two months and then show you whether issues are being raised earlier. Can I start next Sunday?"

**What/So what/Now what (to a colleague):** "Starting next Sunday we're doing a weekly 15-minute risk review. Why it matters: our last two delays sat for weeks before anyone raised them. What I need from you: bring your top two risks each week."`,
            explanation: md`The strongest answers keep the situation to one sentence, make the complication concrete, and end with a specific ask that the director can say yes to.`,
            concepts: ["sp02.scqa", "sp02.what-so-what", "sp02.frame-choice"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp02-r8", "sp02-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp02-l03-q1",
      type: "order",
      prompt: "Order the parts of SCQA.",
      items: ["Situation", "Complication", "Question", "Answer"],
      explanation: md`Shared ground, what changed, the question it raises, your answer (Minto).`,
      concepts: ["sp02.scqa"],
      difficulty: 1,
    },
    {
      id: "sp02-l03-q2",
      type: "mcq",
      prompt: "An update says: \"The consultant's report is two weeks late. We've agreed a new date of the 20th.\" Which part of What/So what/Now what is missing?",
      options: ["What", "So what", "Now what", "Nothing is missing"],
      answer: 1,
      explanation: md`It gives the fact and the action, but not why it matters (for example, "It delays the tender by two weeks unless we start drafting in parallel"). The "So what" is the part a director most needs.`,
      concepts: ["sp02.what-so-what"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "sp02-l03-q3",
      type: "decision",
      prompt: md`An investor asks: "So what does your company do?" Which opening is best?`,
      options: [
        { text: "SCQA: \"Solar plants in the Gulf lose output to dust. Most clean on a fixed schedule, so they either clean too often or too late. We tell operators exactly when to clean, from measured data.\"", score: 1, feedback: "Shared situation, a sharp complication, a specific answer, in three sentences." },
        { text: "Past/Present/Future: \"I studied sustainable energy, then worked as a systems engineer, then...\"", score: 0.3, feedback: "That is your story, not the company's. Start with the problem you solve." },
        { text: "BLUF: \"We're a software company.\"", score: 0.4, feedback: "Answer-first, but too thin to mean anything. The question needs context." },
      ],
      explanation: md`"What do you do?" from an investor needs context (the problem) before the answer means anything: SCQA is the right frame. (Illustrative company description.)`,
      concepts: ["sp02.scqa", "sp02.frame-choice"],
      difficulty: 2,
    },
    {
      id: "sp02-l03-q4",
      type: "multi",
      prompt: "Which are good rules for a spoken SCQA? (Select all that apply.)",
      options: [
        "The situation is one sentence the listener already accepts",
        "The situation should cover the full history so nobody is confused",
        "The complication should be concrete, ideally with a fact or number",
        "The question can be left implicit or asked aloud as a hook",
        "The answer can stay general so you keep options open",
      ],
      answer: [0, 2, 3],
      explanation: md`Short, shared situation; a concrete complication; the question optional; a specific answer. A vague answer wastes the tension the complication built.`,
      concepts: ["sp02.scqa"],
      difficulty: 1,
    },
    {
      id: "sp02-l03-q5",
      type: "numeric",
      prompt: md`You have 60 seconds for a Past/Present/Future update and use the guide ratio of about 20 % past, 40 % present, 40 % future. How many seconds should the past take?`,
      answer: 12,
      tolerance: { abs: 1 },
      unit: "s",
      explanation: md`$0.20 \times 60 = 12$ s: one or two sentences. Present and future get about 24 s each.`,
      concepts: ["sp02.past-present-future"],
      difficulty: 1,
    },
    {
      id: "sp02-l03-q6",
      type: "mcq",
      prompt: "Your director asks: \"Is the tender evaluation finished?\" Which frame?",
      options: ["SCQA", "BLUF", "Past/Present/Future", "What/So what/Now what"],
      answer: 1,
      explanation: md`A direct status question with a short answer: BLUF. "Not yet: two of four bids are evaluated; we finish on Thursday."`,
      concepts: ["sp02.frame-choice"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp02-l03-f1", front: "SCQA", back: "Situation, Complication, Question, Answer (Minto). For proposals, pitches and openings.", concepts: ["sp02.scqa"] },
    { id: "sp02-l03-f2", front: "SCQA: how long is the situation?", back: "One sentence, of facts the listener already accepts.", concepts: ["sp02.scqa"] },
    { id: "sp02-l03-f3", front: "What / So what / Now what", back: "Fact, why it matters, action. From reflective practice (Borton 1970; Rolfe and colleagues 2001).", concepts: ["sp02.what-so-what"] },
    { id: "sp02-l03-f4", front: "The most often missing part of an update", back: "The \"So what\": why it matters.", concepts: ["sp02.what-so-what"] },
    { id: "sp02-l03-f5", front: "Past / Present / Future: the ratio", back: "About 20 % past, 40 % present, 40 % future. Do not let the past grow.", concepts: ["sp02.past-present-future"] },
    { id: "sp02-l03-f6", front: "Choose the frame: facts + short answer", back: "BLUF.", concepts: ["sp02.frame-choice"] },
    { id: "sp02-l03-f7", front: "Choose the frame: opinion + context needed", back: "SCQA.", concepts: ["sp02.frame-choice"] },
    { id: "sp02-l03-f8", front: "Choose the frame: facts + context needed", back: "What / So what / Now what, or Past / Present / Future.", concepts: ["sp02.frame-choice"] },
    { id: "sp02-l03-f9", front: "Instead of \"And then also there was a problem...\"", back: "\"The problem is that...\" or \"What's changed is...\"", concepts: ["sp02.scqa"] },
    { id: "sp02-l03-f10", front: "Instead of \"We will see.\"", back: "\"What we're doing: ...\" or \"What I need from you: ...\"", concepts: ["sp02.what-so-what"] },
  ],
};

export default lesson;
