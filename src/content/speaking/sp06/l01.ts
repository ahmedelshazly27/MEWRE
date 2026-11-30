import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp06-l01",
  title: "Designing a talk: one message, one audience, one structure",
  summary:
    "A talk is designed for the ear, not the eye: listeners cannot re-read, hold only a few ideas at once and do not share your knowledge. Decide the audience and the decision you want first, compress the talk into one sentence, hang it on a known structure with three points, and budget the minutes in words before you build a single slide.",
  minutes: 40,
  objectives: [
    "You can explain, with the working-memory and curse-of-knowledge evidence, why a talk needs one message and few points.",
    "You can write the one-sentence message of a talk and test it.",
    "You can analyse an audience with six questions and choose a structure (SCQA, Past/Present/Future, Problem/Solution/Benefit, What/So what/Now what) to fit it.",
    "You can turn a time slot into a word budget per section.",
  ],
  concepts: [
    { id: "sp06.one-message", name: "One message", description: "The single sentence the audience should remember and repeat: your point of view plus what is at stake (Duarte's 'big idea'). Everything in the talk serves it.", competency: "sp-presenting", related: ["sp06.audience-analysis", "sp06.talk-structure"] },
    { id: "sp06.audience-analysis", name: "Audience analysis", description: "Before writing: who they are, what they already know, what they care about, what you want them to do, what they worry about, and how much time and attention they have.", competency: "sp-presenting", related: ["sp06.one-message"] },
    { id: "sp06.talk-structure", name: "Talk structure", description: "A known shape (SCQA, Past/Present/Future, Problem/Solution/Benefit, What/So what/Now what) with three points and spoken signposts, so the listener always knows where they are.", competency: "sp-presenting", related: ["sp06.one-message", "sp06.time-budget"] },
    { id: "sp06.time-budget", name: "Time budget", description: "Speaking minutes times your measured words per minute gives the word budget; divide it across opening, points and close, and keep a buffer for overrun and questions.", competency: "sp-presenting", related: ["sp06.talk-structure"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why a talk is different from a document",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Most of your lost threads on stage start before you speak: the talk was never designed, so your brain is choosing content, order and English words at the same time, under stress. Deciding the message, the structure and the three points in advance removes the heaviest load from the moment of speaking. That is the difference between briefing a director with confidence and wandering through fifteen slides hoping the point appears.`,
        },
        {
          kind: "md",
          md: md`### Three facts about listeners

1. **They cannot re-read.** A reader can go back a paragraph; a listener cannot. If they miss the point, it is gone.
2. **They hold very little at once.** Nelson Cowan's review of working-memory research (2001) puts the capacity of attention at **about four chunks** of information. A talk with nine points is, for the listener, a talk with no points.
3. **They do not know what you know.** Psychologists call this the **curse of knowledge**: once you know something, it is hard to imagine not knowing it. In a 1990 Stanford study by Elizabeth Newton (described in Chip and Dan Heath's *Made to Stick*), people tapped the rhythm of well-known songs on a table and predicted listeners would name about half of them. Listeners named about 3 of 120. The tappers heard the melody in their heads; the listeners heard knocking. Your project acronyms, your context and your slides are the melody.

The design rules follow from the mechanism: **one message**, **few points** (three is a good default), a **visible structure**, and **repetition** of the message at the start and the end.

### The one-sentence message

Nancy Duarte (*Resonate*, 2010) calls it the **big idea**: a complete sentence that states **your point of view** and **what is at stake**. Not a topic ("Solar project update") but a claim ("The plant can still connect by summer if we approve the second transformer this month").

Test your sentence:

| Test | Pass | Fail |
|---|---|---|
| Is it a full sentence with a verb? | "We should pilot cleaning robots on one block first." | "Cleaning robots." |
| Can you say it in one breath? | About 25 words or fewer | A paragraph |
| Could a listener repeat it to their boss? | Concrete, no jargon | "Synergies across the value chain" |
| Does it say what is at stake? | "...or we lose the summer peak" | No consequence |
| Would someone disagree? | It takes a position | Everyone already agrees |

### Audience first, then structure

Six questions before you write a word:

| Question | Why it changes the talk |
|---|---|
| **Who** is in the room, and who decides? | You speak to the decider, not the loudest person |
| What do they **already know**? | Sets the level and which terms to define |
| What do they **care about**? | Cost, schedule, reputation, risk, a return, learning something new |
| What do you want them to **do** or think afterwards? | Defines the message and the close |
| What might they **fear or resist**? | You answer the objection inside the talk |
| How much **time and attention** do they have? | Sets the length and how early the point comes |

Then choose a shape the listener can follow. These are the structures from the Speaking track applied to a whole talk:

| Structure | Shape | Best for |
|---|---|---|
| **SCQA** (Barbara Minto, *The Pyramid Principle*) | Situation, Complication, Question, Answer | Proposing a decision; the answer can come first for senior listeners |
| **Past / Present / Future** | Where we were, where we are, where we go next | Progress updates, a career story |
| **Problem / Solution / Benefit** | What is broken, what fixes it, what it gives you | Pitches, proposals |
| **What / So what / Now what** | The fact, why it matters, the action | Reporting a result or an incident |
| **Rule of three** | Three reasons, three options, three steps | The body of almost any talk |

**Signposts** carry the structure into the listener's ear: "There are three reasons. The first..." "That is the problem. Now the solution." "To sum up..." In a document, headings do this; in a talk, only your voice does.`,
        },
        {
          kind: "flow",
          title: "Design order for any talk",
          steps: [
            { label: "Audience", detail: "Six questions; who decides" },
            { label: "Message", detail: "One sentence, one breath" },
            { label: "Structure", detail: "Pick a shape, three points" },
            { label: "Evidence", detail: "One fact, number or story per point" },
            { label: "Open and close", detail: "Write them word for word" },
            { label: "Slides last", detail: "Only what supports speech" },
          ],
          caption: "Slides come last. Starting in PowerPoint makes the talk a tour of slides instead of an argument.",
        },
      ],
    },
    {
      layer: "applied",
      title: "From a topic to a talk",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Rewriting a rambling talk plan into one message and three points",
          given: md`Illustrative. You have 10 minutes at a ministry coordination meeting to present a proposal for robotic cleaning of PV modules at a plant. Your first draft opening, as you said it in rehearsal: "Good morning. So, um, today I will talk about cleaning, uh, which is a big topic, there are many methods, manual, water, robots, and also dust in Kuwait is, you know, very high, and there are some studies, and the contractor also has opinions, so, uh, I will go through all of this and then maybe we can discuss."`,
          steps: [
            { md: md`**Diagnose.** No audience, no claim, no order. The speaker is deciding content while speaking ("and also... and there are some studies..."), which is exactly what produces the pauses. The listener cannot tell what they are being asked to do.` },
            { md: md`**Audience.** The decider is the director; others are engineers and the O&M contractor. They know the plant well; they care about energy yield, water use and cost; you want approval for a trial; they may fear the cost of robots and contractor disruption. Time: 10 minutes, probably fewer.` },
            { md: md`**Message (one breath):** "We should trial robotic cleaning on one block for three months, because it can show whether we recover yield with less water before we commit to the whole plant."` },
            { md: md`**Structure:** SCQA, answer first for a senior listener. Situation: dust cuts output and cleaning is manual. Complication: water and labour costs and the summer peak. Question: should we change method? Answer: a small trial first.` },
            { md: md`**Three points:** (1) what dust costs us now; (2) what a one-block trial would measure; (3) what it needs from this meeting. One piece of evidence per point (a measured figure from the plant, the trial design, the cost and dates).` },
            { md: md`**Signposts in the script:** "My proposal in one sentence is... There are three things to cover: the cost of dust today, what the trial would measure, and what I need from you today. First, the cost..."` },
          ],
          result: md`New opening: "Good morning. I am asking for approval to trial robotic cleaning on one block for three months, so that we learn whether it recovers yield with less water before we decide for the whole plant. Three things: what dust costs us today, what the trial would measure, and what I need from this meeting." Every later sentence now has a place to go, and your brain only has to find English words, not the plan.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: turn a slot into a word budget",
          given: md`You have a 12-minute slot at a conference. Keep 2 minutes as a buffer (late start, a question, a slow slide). You timed yourself presenting at 130 words per minute. Give the opening and the close 10 % of the speaking words each, and split the rest equally across three points.`,
          steps: [
            { md: md`Speaking time $= 12 - 2 = 10$ min. Word budget $= 10 \times 130$.` },
            { md: md`= **1,300 words** for the whole talk.`, hidden: true, check: { prompt: "Total word budget (words)", answer: 1300, unit: "words", tolerance: { abs: 5 } } },
            { md: md`Opening and close: $0.10 \times 1{,}300 = 130$ words each. Remaining for the three points: $1{,}300 - 260$.` },
            { md: md`$1{,}040 / 3 \approx$ **347 words per point**, a little under 3 minutes each.`, hidden: true, check: { prompt: "Words per main point", answer: 347, unit: "words", tolerance: { abs: 3 } } },
          ],
          result: md`About 347 words is roughly one A4 page of double-spaced script per point. If your draft is twice that, cut, do not speed up: speaking faster under stress is how threads get lost. Measure your own rate by reading a timed passage or recording a rehearsal; do not rely on a typical figure.`,
        },
        {
          kind: "md",
          md: md`### Phrases to memorise: signposting a talk

| Instead of... | Say... |
|---|---|
| "So, um, today I will talk about many things..." | "My message today is simple: ..." |
| "There are some points." | "There are three points: X, Y and Z." |
| "And also... and another thing..." | "The second point is..." |
| "Anyway, moving on..." | "That is the cost. Now, what would a trial show?" |
| "I think that's it, maybe." | "So, to sum up: ..." |
| "Sorry, I forgot to say..." | "One point I want to add to the second reason: ..." |
| "As I said before, like I mentioned..." | "Remember the number from the start: ..." |

Say each right-hand phrase aloud five times. They are **lexical chunks**: ready-made sequences your brain can retrieve whole instead of building word by word, which frees working memory for the content.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "State the one-sentence message of a project briefing you could give next week, then name its three points.",
              "Your director asks: 'In one minute, why should we approve this trial?' Answer with a point, a reason, an example and the point again.",
              "A conference panel chair says: 'Tell the audience the one thing they should remember about solar in the Gulf.'",
              "An investor says: 'What is your company in one sentence, and why now?'",
              "Pitch the talk you are preparing to a colleague: the message, the audience and the three points.",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "PREP: Point, Reason, Example, Point. State the message first and finish on it. Repeat any prompt you rated below 3.",
        },
      ],
    },
    {
      layer: "field",
      title: "Designing for the ministry, investors and a conference",
      blocks: [
        {
          kind: "md",
          md: md`### The same method, three rooms

| | Ministry briefing | Investor meeting | Conference talk |
|---|---|---|---|
| **Decider** | The most senior official present | The partner, not the analyst | Nobody: each listener decides what to remember |
| **They care about** | Decision needed, cost, schedule, risk, who is accountable | Problem size, why you, why now, the ask | Something new, useful or surprising |
| **Message shape** | The decision you need and why | What you are building and why it wins | One idea they can retell |
| **Structure** | SCQA, answer first (BLUF) | Problem / Solution / Benefit, then team and ask | Story, then the idea in three points |
| **Danger** | Background before the point | Features before the problem | Too many ideas for the time |

Write the message on a card and keep it in your pocket. If you lose the thread on the day, the card tells you where you are going.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when designing a talk",
          md: md`- **Starting in PowerPoint.** You end up narrating slides in the order you made them. Write the message and points on paper first.
- **A topic instead of a message.** "Update on the PV programme" gives you nothing to steer by; "the programme is on track except the grid connection, which needs a decision" does.
- **Everything you know.** Ten points, each important to you, produce zero remembered by them. Cut to three and move the rest to a handout or the questions.
- **Designing for yourself.** Terms you use daily (EPC, PPA, POA, LCOE) may be unknown to part of the room. Define once or drop.
- **No buffer.** Meetings start late and seniors interrupt. A talk planned for the full slot will be cut at the end, which is where your ask is.`,
        },
        {
          kind: "checklist",
          title: "Talk design checklist",
          items: [
            "I can name who decides and what I want them to do afterwards.",
            "My message is one sentence, said in one breath, with a point of view and a stake.",
            "I chose a structure on purpose and can name it.",
            "There are three points, each with one fact, number or story.",
            "I have written the signpost sentences that move between points.",
            "The word budget fits my measured speaking rate with a 15 to 20 % buffer.",
            "The ask or conclusion comes before the last minute, not in it.",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague who loves detailed slides why a 10-minute talk should have one message and about three points. Use the mechanism, not just the rule.",
          keyPoints: [
            "Listeners cannot re-read; what they miss is gone.",
            "Working memory holds only about four chunks (Cowan), so many points means few are retained.",
            "The curse of knowledge: the speaker overestimates how much the audience follows (Newton's tapping study).",
            "One clear message gives the audience something to repeat and gives the speaker something to steer by under stress.",
            "Structure and signposts replace the headings a reader would see.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp06-l01-p1",
            type: "short",
            prompt: md`Design a real talk you might give in the next three months (a ministry briefing, an investor meeting or a conference slot). Write: (1) the audience analysis in six short lines; (2) the one-sentence message; (3) the structure you chose and why; (4) the three points, each with one piece of evidence; (5) the signpost sentences you will say between them; (6) the word budget for your slot at your measured rate.`,
            rubric: [
              "Audience analysis names the decider, what they know, care about and might resist, and the action wanted.",
              "The message is one full sentence with a point of view and a stake, short enough for one breath.",
              "The structure is named and fits the audience (for example answer first for senior officials).",
              "Three points, each supported by one concrete fact, number or story, all serving the message.",
              "Signpost sentences are written out and sound natural when spoken.",
              "The word budget uses speaking minutes times words per minute and includes a buffer.",
            ],
            modelAnswer: md`**Talk:** 15-minute slot at a regional energy conference panel (illustrative).

**Audience:** about 80 engineers, consultants and officials; no single decider; they know PV well; they care about what works in Gulf conditions; I want them to rethink how they plan cleaning; some will resist because manual cleaning is cheap labour; they have heard many vendor talks, so attention drops after 3 minutes without something new.

**Message:** "In Gulf dust, when you clean matters more than how often you clean, so schedule cleaning on measured soiling, not on the calendar."

**Structure:** Problem / Solution / Benefit, opened with a short story, because it is a conference and the audience must leave with one idea.

**Points:** (1) the problem: calendar cleaning wastes effort in calm weeks and is too late after storms (evidence: a soiling curve from published field measurements); (2) the solution: trigger cleaning on a measured soiling threshold (evidence: how a soiling sensor or reference cell works); (3) the benefit: the same budget recovers more energy (evidence: a simple illustrative calculation).

**Signposts:** "Let me start with a week I will not forget..." "So that is the problem: the calendar does not know the weather. Here is the alternative." "Third and last: what this buys you." "If you remember one thing: clean on measurement, not on the calendar."

**Budget:** 15 min minus 3 min buffer = 12 min at 125 wpm = 1,500 words: opening 150, close 150, about 400 per point.`,
            explanation: md`Strong answers make the message specific enough that someone could disagree, and fit the structure to the room.`,
            concepts: ["sp06.one-message", "sp06.audience-analysis", "sp06.talk-structure", "sp06.time-budget"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp06-r1", "sp06-r2", "sp06-r3", "sp06-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp06-l01-q1",
      type: "mcq",
      prompt: "Which is a one-sentence message rather than a topic?",
      options: [
        "Grid connection status of the PV plant",
        "Lessons learned from the first year of operation",
        "The plant can still connect by summer if we approve the second transformer this month",
        "An overview of soiling, cleaning and yield",
      ],
      answer: 2,
      explanation: md`It is a full sentence with a point of view and a stake (connect by summer) and a requested action. The others are titles: they tell you the subject, not what to think or do.`,
      concepts: ["sp06.one-message"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp06-l01-q2",
      type: "mcq",
      prompt: "What does the curse of knowledge predict about your next technical talk?",
      options: [
        "The audience will understand more than you expect",
        "You will overestimate how much the audience follows, because you cannot easily imagine not knowing what you know",
        "Experts always present better than novices",
        "Slides solve the problem automatically",
      ],
      answer: 1,
      explanation: md`In Newton's tapping study the tappers expected about half the songs to be named; listeners named about 3 of 120. The speaker hears the melody; the audience hears knocking. Define terms, give context and repeat the message.`,
      concepts: ["sp06.audience-analysis"],
      difficulty: 1,
    },
    {
      id: "sp06-l01-q3",
      type: "numeric",
      prompt: "You have a 20-minute slot, keep a 3-minute buffer, and speak at 125 words per minute. What is your word budget?",
      answer: 2125,
      tolerance: { abs: 5 },
      unit: "words",
      explanation: md`$(20 - 3) \times 125 = 17 \times 125 = 2{,}125$ words. If the draft is much longer, cut content rather than speaking faster.`,
      concepts: ["sp06.time-budget"],
      difficulty: 1,
    },
    {
      id: "sp06-l01-q4",
      type: "order",
      prompt: "Put the steps of designing a talk in the recommended order.",
      items: ["Analyse the audience", "Write the one-sentence message", "Choose a structure and three points", "Find one piece of evidence per point", "Write the opening and close word for word", "Build the slides"],
      explanation: md`Audience defines the message; the message defines the structure; evidence fills it; the opening and close frame it; slides come last and only support speech.`,
      concepts: ["sp06.talk-structure", "sp06.one-message"],
      difficulty: 1,
    },
    {
      id: "sp06-l01-q5",
      type: "decision",
      prompt: md`You have 10 minutes with the undersecretary to get approval for a trial. Your draft has 14 slides covering background, international examples, technology options, risks, costs and the request on the last slide. What do you do?`,
      options: [
        { text: "Keep it; the background shows you did your homework.", score: 0.1, feedback: "The ask is in the last minute, which is the minute most likely to be cut. Senior listeners want the point first." },
        { text: "Rebuild it answer first: the request and its reason in the first minute, then three points (cost of the problem, what the trial measures, what it needs), with background moved to a backup section.", score: 1, feedback: "SCQA with the answer first fits a senior decider. Backup slides keep your homework available for questions." },
        { text: "Speak faster to cover all 14 slides.", score: 0, feedback: "Speed raises the load on you and the listener; it is how threads get lost." },
        { text: "Remove the cost slide so the talk is shorter.", score: 0.3, feedback: "Shorter, but you removed what the decider most needs. Cut background, not the decision content." },
      ],
      explanation: md`Design for the decider: their time, their question, your ask early. Everything else can wait for questions.`,
      concepts: ["sp06.audience-analysis", "sp06.talk-structure"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "sp06-l01-q6",
      type: "multi",
      prompt: "Which are spoken signposts? (Select all that apply.)",
      options: [
        "\"There are three reasons. The first is cost.\"",
        "\"That is the problem. Now, the solution.\"",
        "A bold heading on slide 4",
        "\"To sum up: ...\"",
        "\"Um, and also...\"",
      ],
      answer: [0, 1, 3],
      explanation: md`Signposts are said aloud and tell the listener where they are in the structure. A slide heading helps, but only your voice reaches someone looking at you. "And also" signals that no structure exists.`,
      concepts: ["sp06.talk-structure"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp06-l01-f1", front: "Why does a talk need one message?", back: "Listeners cannot re-read, hold about four chunks at once and do not share your knowledge. One message gives them something to keep and you something to steer by.", concepts: ["sp06.one-message"] },
    { id: "sp06-l01-f2", front: "Big idea (Duarte)", back: "A full sentence with your point of view and what is at stake. A claim, not a topic.", concepts: ["sp06.one-message"] },
    { id: "sp06-l01-f3", front: "Five tests for a message", back: "Full sentence with a verb; one breath; repeatable to their boss; states the stake; someone could disagree.", concepts: ["sp06.one-message"] },
    { id: "sp06-l01-f4", front: "Working-memory capacity (Cowan, 2001)", back: "About four chunks of information at once. Design for three points.", concepts: ["sp06.talk-structure"] },
    { id: "sp06-l01-f5", front: "Curse of knowledge: the tapping study", back: "Newton, Stanford, 1990: tappers predicted about half the songs would be named; listeners named about 3 of 120.", concepts: ["sp06.audience-analysis"] },
    { id: "sp06-l01-f6", front: "Six audience questions", back: "Who decides; what they know; what they care about; what you want them to do; what they fear; how much time.", concepts: ["sp06.audience-analysis"] },
    { id: "sp06-l01-f7", front: "SCQA", back: "Situation, Complication, Question, Answer (Minto). For senior listeners, give the answer first.", concepts: ["sp06.talk-structure"] },
    { id: "sp06-l01-f8", front: "Word budget", back: "(Slot minus buffer) times your measured words per minute. Cut content, never speed up.", concepts: ["sp06.time-budget"] },
    { id: "sp06-l01-f9", front: "Say it: opening a structure", back: "\"My message today is simple: ... There are three points: X, Y and Z.\"", concepts: ["sp06.talk-structure"] },
    { id: "sp06-l01-f10", front: "When do slides get built?", back: "Last: after audience, message, structure, evidence, opening and close.", concepts: ["sp06.talk-structure"] },
  ],
};

export default lesson;
