import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp02-l02",
  title: "Answer first: BLUF and PREP",
  summary:
    "Senior listeners decide in the first sentence whether you have answered them. BLUF (bottom line up front) puts the answer, decision or number first for updates and requests; PREP (Point, Reason, Example, Point) carries an opinion or recommendation. Both give you a fixed place to start and a fixed place to land.",
  minutes: 40,
  objectives: [
    "You can answer a direct question from a director or minister with the answer in the first sentence.",
    "You can build a BLUF status update and a BLUF request in under 30 seconds.",
    "You can give a recommendation with PREP and land it by restating the point.",
    "You can choose between BLUF and PREP for a given question.",
  ],
  concepts: [
    { id: "sp02.answer-first", name: "Answer first", description: "The first sentence answers the question that was asked: yes or no, the number, the date, the recommendation. Context comes after, and only as much as the listener needs.", competency: "sp-structure", related: ["sp02.bluf", "sp02.prep"] },
    { id: "sp02.bluf", name: "BLUF (bottom line up front)", description: "Answer, decision or request first; then the key reason or facts; then what you need or what happens next. From US military writing practice; the spoken twin of the pyramid principle.", competency: "sp-structure", related: ["sp02.answer-first", "sp02.structure-first"] },
    { id: "sp02.prep", name: "PREP (Point, Reason, Example, Point)", description: "A frame for opinions and recommendations: state the point, give the reason, make it concrete with one example, restate the point to land.", competency: "sp-structure", related: ["sp02.answer-first", "sp02.rule-of-three"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why the answer goes first",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`A director or a minister has very little time and many people asking for it. If your first sentence is background, they start interrupting ("So, is it ready or not?"), and an interruption under stress is exactly when your English breaks. If your first sentence is the answer, they relax, and you get the floor for the rest. Answer-first also protects you: once the answer is out, even a lost thread cannot hide it.`,
        },
        {
          kind: "md",
          md: md`### The natural order is the wrong order

Under pressure most people, in any language, tell things in the order they happened: background, what we did, what went wrong, and finally the answer. The listener has to hold all of it in memory without knowing why. **Answer first** reverses the order: the conclusion first, so everything after it is heard as evidence for something the listener already knows.

### BLUF: bottom line up front

**BLUF** comes from US military writing practice: the Army's correspondence regulation (AR 25-50) tells writers to put the bottom line, the recommendation or reason for writing, at the start. Barbara Minto's *Pyramid Principle* makes the same argument for business writing and presenting: the governing thought on top, the supporting points below it. Track 0 covers both in writing (module 13); here is the spoken version.

A spoken BLUF has three moves:

1. **Bottom line:** the answer, the number, the decision, or the request. "Yes, it will be ready by June." "I need your approval for a three-week extension."
2. **Key facts:** the one to three facts the listener needs to trust the bottom line.
3. **Next:** what happens now, or what you need from them.

### PREP: Point, Reason, Example, Point

**PREP** carries an opinion or recommendation. It is widely taught in public-speaking and business-communication courses, but it has no single well-documented original source, so treat it as a practitioner tool rather than a research finding.

1. **Point:** "I recommend we pilot robotic cleaning on one site first."
2. **Reason:** "Because we don't yet know how it performs in our dust and heat."
3. **Example:** "When the neighbouring plant bought a full fleet of new trackers at once, one design fault stopped every row [illustrative]."
4. **Point (again):** "So, one site first, then decide."

The mechanism: the point frames, the reason convinces, the example makes it memorable and concrete, and the repeated point lands. The second P is also a safety net: if you lose the thread in the example, you always know where to go next.`,
        },
        {
          kind: "md",
          md: md`### BLUF or PREP?

| | **BLUF** | **PREP** |
|---|---|---|
| Use for | Status, facts, numbers, requests, bad news | Opinions, recommendations, arguments |
| First sentence | The answer, decision or ask | Your position |
| Middle | Key facts (one to three) | One reason, one example |
| End | Next step or what you need | Restate the position |
| Typical length | 15 to 30 seconds | 30 to 60 seconds |
| Ministry example | "The tender closes on the 12th; we have four bids; evaluation by end of month." | "I recommend we extend the deadline by one week, because..." |

### Answer the question that was asked

| Question type | First words |
|---|---|
| Yes or no? | "Yes." / "No." / "Yes, if..." / "Not yet: ..." |
| When? | The date: "By the end of March." |
| How much? | The number: "About 2.4 million KWD." |
| Why? | The main cause: "Mainly because of the grid study." |
| What do you recommend? | The recommendation: "I recommend option B." |
| What happened? | The outcome: "We lost two days; no damage." |`,
        },
        {
          kind: "md",
          md: md`### Answer-first phrase bank: instead of... say...

| Instead of | Say |
|---|---|
| "So, as you know, last year we started the..." | "Short answer: yes, by March." |
| "It depends on many factors..." | "It depends on one thing: the grid approval. If we get it this month, yes." |
| "I think maybe we could possibly consider..." | "I recommend we..." |
| "There are some issues with the contractor..." | "The contractor is three weeks late. Here is what we're doing." |
| "Let me give you some background first." | "The answer is no. One line of background: ..." |
| "Honestly I'm not sure, umm..." | "I don't have the exact figure; I'll send it today. My estimate is..." |
| "We were hoping, if possible, maybe..." | "I need one decision from you today: ..." |`,
        },
        {
          kind: "flow",
          title: "A spoken BLUF",
          steps: [
            { label: "Bottom line", detail: "Answer, number, decision or ask" },
            { label: "Key facts", detail: "One to three, only what supports it" },
            { label: "Next", detail: "What happens now, or what you need" },
          ],
          caption: "Fifteen to thirty seconds. Stop after the next step; let them ask for more.",
        },
        { kind: "xref", to: "m13-l02", note: "BLUF in written briefs and memos to ministry officials." },
        { kind: "xref", to: "m13-l03", note: "Minto's pyramid principle when presenting to senior officials." },
        { kind: "sources", refs: ["sp02-r8", "sp02-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "From background-first to answer-first",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "\"Will the plant be ready before summer?\"",
          given: md`Illustrative. In a meeting the minister turns to you and asks: "Will the plant be ready before summer?" Your first, unplanned answer: "Your Excellency, umm, so, the project, as you know, started in, ehh, 2024, and the contractor mobilised, and there was the issue with the, the substation, which was, actually, the transmission side asked for some changes, and then, umm, we are working with them, and, I think, if everything goes, umm, according to plan, maybe, it could be, yes, June or July..."`,
          steps: [
            { md: md`**Identify the question type.** It is a yes or no question with a date in it. The first word must be yes, no, or "yes, if".` },
            { md: md`**Find the honest bottom line.** The truth is: the plant will be ready by mid-June, if the substation changes are approved this month. So: "Yes, by mid-June, provided the substation changes are approved this month."` },
            { md: md`**Choose the key facts.** The minister needs two: construction is on schedule, and the one risk is the substation approval. The 2024 start date and the mobilisation story are not needed.` },
            { md: md`**State the next step.** What can the minister's office do, or what will you do? "We have sent the request; a decision by the 20th keeps June."` },
            { md: md`**Cut the hedges.** Remove "I think", "maybe", "if everything goes according to plan". Replace them with the single real condition, stated once.` },
          ],
          result: md`"Yes, Your Excellency, by mid-June, provided the substation changes are approved this month. Construction is on schedule. The only risk is that approval: we sent the request last week, and a decision by the 20th keeps the June date." About 15 seconds. The condition is still there, but it is stated once, clearly, which sounds more confident and more honest than five hedges.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "PREP: \"What do you think, should we accept the contractor's revised programme?\"",
          given: md`Illustrative. Your director asks your view. First attempt: "Hmm, it's, umm, there are good things in it, but also, you know, they moved the testing, and the, ehh, the float is very small, and I'm not sure, maybe we can accept but with some, umm, conditions or something..."`,
          steps: [
            { md: md`**Point.** Decide your position before speaking: accept, with one condition. "I recommend we accept it, with one condition: a weekly look-ahead on testing."` },
            { md: md`**Reason.** One reason, the strongest: "Because the new dates still meet our commissioning milestone, but testing now has almost no float."` },
            { md: md`**Example.** Make the risk concrete: "If the testing slips even one week, as it did on the substation last year [illustrative], we lose the milestone."` },
            { md: md`**Point again.** "So: accept, with a weekly testing look-ahead from the contractor."` },
          ],
          result: md`"I recommend we accept it, with one condition. The new dates still meet our commissioning milestone, but testing now has almost no float. If testing slips even one week, as it did on the substation last year, we lose the milestone. So: accept, with a weekly testing look-ahead from the contractor." About 25 seconds, a clear position, and the director can say yes in one word.`,
        },
        {
          kind: "md",
          md: md`### Drill: first word in one second

Have someone (or the drill widget) fire direct questions at you. Your only target is the **first word**: yes, no, the number, the date, "I recommend". Say it within one second of the question ending, then build the rest. Do ten in a row, then switch to the PREP prompts below.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director asks: will the tender evaluation finish this month?",
              "The minister asks: how much will the project cost in total?",
              "A contractor asks: can you approve our extension request today?",
              "An investor asks: how many paying customers do you have?",
              "Your manager asks: what happened on site yesterday?",
              "A colleague asks: are you joining the committee or not?",
            ],
            frame: "BLUF",
            prep: 10,
            seconds: 30,
          },
          caption: "BLUF drill: the answer in the first sentence, one to three facts, the next step. Thirty seconds maximum.",
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "What do you recommend: fixed-tilt or tracker panels for a new plant in Kuwait?",
              "Should the ministry run more of its meetings in English or in Arabic?",
              "Do you think we should hire a consultant for this study or do it in-house?",
              "Should young engineers spend their first years on site or in the office?",
              "Is it worth learning a third language as an engineer?",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "PREP drill: Point, Reason, Example, Point. If you lose the thread in the example, jump straight to the final Point.",
        },
      ],
    },
    {
      layer: "field",
      title: "Answer-first in the ministry, with contractors and with investors",
      blocks: [
        {
          kind: "md",
          md: md`### Three settings, one habit

- **Briefing a director.** Open with the bottom line, then stop after the next step and let them ask. A director who wants detail will ask for it; one who does not will thank you for not giving it.
- **A contractor meeting.** BLUF a demand: "We need the revised method statement by Thursday. Without it, we cannot release the next payment." Then the reason. Clear, polite and hard to misunderstand.
- **An investor or customer.** Numbers first and honest: "Two paying pilots, one more in negotiation." If a number is small, say it plainly and then give the context; investors trust a small honest number more than a long story around it.

### Greetings are not background

In Kuwait a meeting with a senior official usually opens with greetings and courtesies, and you should not skip them. BLUF applies to the **content**, not to the courtesies: greet properly, then, when you are asked the question, answer it first. "Your Excellency" followed by the answer is both respectful and clear.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The bare answer.** "No." and silence sounds abrupt. Always follow the bottom line with the key fact: "No, not by June. The earliest realistic date is August, because..."
- **Bad news without a plan.** BLUF bad news, but bring the next step in the same breath: "We'll miss the date by two weeks; here is how we recover one of them."
- **Hedging the bottom line.** "I think maybe probably yes" is not a bottom line. If there is a real condition, state it once: "Yes, if..."
- **PREP with three reasons and no example.** The example is what people remember. One reason and one concrete example beats three abstract reasons.
- **Forgetting the second P.** Without the restated point, a PREP answer ends in the example and the listener is unsure what you actually recommend.`,
        },
        {
          kind: "checklist",
          title: "Answer-first check (say it before the meeting)",
          items: [
            "Is my first sentence the answer to the question actually asked?",
            "Have I replaced every hedge with at most one real condition?",
            "Do I have no more than three supporting facts?",
            "Do I know my next step, or what I need from them?",
            "For an opinion: do I have one reason and one concrete example, and will I restate the point?",
          ],
        },
        { kind: "scenario", scenario: "sp02-s1" },
        {
          kind: "question",
          question: {
            id: "sp02-l02-p1",
            type: "short",
            prompt: md`Your director messages you before a meeting with the undersecretary: "He will ask whether the solar carport project can start next month. Be ready." Write (1) the BLUF answer you would say, in 15 to 30 seconds, and (2) a PREP answer to his likely follow-up: "What would you do if you were me?" Use illustrative facts, labelled [illustrative].`,
            rubric: [
              "The BLUF's first sentence answers the yes or no question directly (yes, no, or yes if), with a date.",
              "The BLUF gives no more than three key facts and ends with a next step or a clear request.",
              "The PREP states a clear recommendation in the first sentence, not a survey of options.",
              "The PREP has one reason and one concrete example, then restates the recommendation.",
              "Hedges are cut to at most one real condition; tone is respectful (\"Your Excellency\" or equivalent) without delaying the answer.",
              "Both answers can be said in the time given (BLUF 40 to 80 words, PREP 70 to 130 words).",
            ],
            modelAnswer: md`**BLUF:** "Not next month, but we can start on the 15th of the month after, if the site handover from the facilities department is signed this week [illustrative]. Design is approved and the contractor is mobilised. The handover is the only open item; I've asked for it to be signed by Thursday."

**PREP:** "If I were you, I'd ask facilities to sign the handover this week, and accept the two-week delay rather than starting partially. The reason is that a partial start splits the site and the contractor's crews, and that usually costs more time than it saves. On the last carport project, a partial start added a month to the programme [illustrative]. So: sign the handover this week, and start the whole site on the 15th."`,
            explanation: md`The strongest answers open with the honest bottom line, keep the condition to one sentence, and end with something the undersecretary can decide or do.`,
            concepts: ["sp02.bluf", "sp02.prep", "sp02.answer-first"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp02-s1",
      title: "The minister's question you did not expect",
      context: md`Illustrative. You are in a review meeting at the ministry, mainly as a listener. The minister is going through a list of projects with your director. Suddenly he turns to you: "You're on the rooftop programme, aren't you? Why are we behind on the schools?"`,
      start: "a",
      nodes: {
        a: {
          md: md`Everyone looks at you. You know the answer: about 40 of 120 school rooftops are done [illustrative], the main delay is structural surveys that showed some roofs need reinforcement, and a revised plan is with your director. Your heart rate is up. What do you do in the first three seconds?`,
          choices: [
            { text: "Start immediately: \"Your Excellency, so, umm, the programme started last year, and the schools, there are many schools...\"", next: "b", score: 2, feedback: "Starting before you have chosen the headline leads straight to background-first and fillers." },
            { text: "Pause, breathe out, and say: \"Your Excellency, there is one main reason: roof structure.\"", next: "c", score: 10, feedback: "A silent pause, then the headline. You have the floor and a shape." },
            { text: "Look at your director and wait for him to answer.", next: "d", score: 3, feedback: "Understandable, but the minister asked you. Deferring can look like you do not know your own project." },
          ],
        },
        b: {
          md: md`Ten seconds in, you are still on the history of the programme. The minister interrupts: "Yes, yes, but why are we behind?" You feel the thread slip.`,
          choices: [
            { text: "Stop, pause, and reset: \"In short: roof structure. Some roofs need reinforcement before panels can go on.\"", next: "c", score: 7, feedback: "A good recovery. \"In short\" lets you restart with the headline without apologising at length." },
            { text: "Apologise and continue the history from where you were.", score: 1, feedback: "The minister has told you what he wants. Continuing the history ignores it." },
          ],
        },
        c: {
          md: md`The minister nods: "Go on." You have about 20 seconds before his attention moves on.`,
          choices: [
            { text: "\"Forty of 120 schools are done. Surveys showed about a third of the remaining roofs need reinforcement first. A revised plan with the reinforcement work is with my director; with approval this month we finish by next summer.\"", score: 10, feedback: "Number, cause, plan, date: a complete BLUF in about 20 seconds. Then stop." },
            { text: "Explain the structural survey method in detail, including the load calculations.", score: 4, feedback: "Accurate but the wrong level. Offer the detail instead: \"I can send you the survey summary.\"" },
            { text: "\"It's complicated, there are many factors, the contractor, the surveys, the budget...\"", score: 2, feedback: "You had one clear cause; listing \"many factors\" undoes the headline." },
          ],
        },
        d: {
          md: md`Your director says: "Go ahead, you know it better." Now you must answer, and the pause has made it more visible.`,
          choices: [
            { text: "\"Thank you. Your Excellency, there is one main reason: roof structure.\" Then the facts.", next: "c", score: 8, feedback: "Recovered well. Next time take the question directly: it is a chance to be seen." },
            { text: "\"Umm, yes, so, it's, the schools, ehh...\"", next: "b", score: 2, feedback: "The delay made the pressure worse. Pause first, then headline." },
          ],
        },
      },
      concepts: ["sp02.answer-first", "sp02.bluf", "sp02.structure-first"],
    },
  ],
  quiz: [
    {
      id: "sp02-l02-q1",
      type: "mcq",
      prompt: "Your director asks: \"How much will the extension cost?\" What should your first words be?",
      options: [
        "\"So, the extension came from the contractor's claim in March...\"",
        "\"About 380,000 KWD.\"",
        "\"It depends on many factors.\"",
        "\"Let me explain the background first.\"",
      ],
      answer: 1,
      explanation: md`A "how much" question gets the number first. Background and conditions come after, only as needed.`,
      concepts: ["sp02.answer-first"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp02-l02-q2",
      type: "order",
      prompt: "Order the parts of a PREP answer.",
      items: ["Point: your position", "Reason: why", "Example: one concrete case", "Point: restate the position"],
      explanation: md`Point, Reason, Example, Point. The second Point lands the answer and is your safe exit if you lose the thread.`,
      concepts: ["sp02.prep"],
      difficulty: 1,
    },
    {
      id: "sp02-l02-q3",
      type: "multi",
      prompt: "Which questions are best answered with BLUF rather than PREP? (Select all that apply.)",
      options: [
        "\"Is the tender on schedule?\"",
        "\"What happened on site this morning?\"",
        "\"Should we move to tracker panels on the next plant?\"",
        "\"I need your decision on the variation today: can you approve it?\" (you are asking)",
        "\"What's your view on remote work?\"",
      ],
      answer: [0, 1, 3],
      explanation: md`BLUF is for status, facts and requests. Questions asking for an opinion or recommendation (trackers, remote work) suit PREP.`,
      concepts: ["sp02.bluf", "sp02.prep"],
      difficulty: 2,
    },
    {
      id: "sp02-l02-q4",
      type: "decision",
      prompt: md`The minister asks whether the plant will be ready for summer. The honest answer is "probably not, the earliest is August". What do you say first?`,
      options: [
        { text: "\"No, Your Excellency. The earliest realistic date is mid-August, because of the transformer delivery. We are looking at two ways to recover two weeks.\"", score: 1, feedback: "Honest bottom line, the cause, and a plan, in one breath." },
        { text: "\"We are doing everything possible, and the team is working very hard, and hopefully...\"", score: 0.1, feedback: "Effort is not an answer. He will ask again, and trust drops." },
        { text: "\"Yes, probably, if everything goes well.\"", score: 0.2, feedback: "A hedged yes to a likely no sets you up to deliver bad news later, which is far worse." },
        { text: "\"No.\" and wait.", score: 0.4, feedback: "Honest, but abrupt. Add the date, the cause and the plan." },
      ],
      explanation: md`BLUF bad news, with the next step in the same breath. Senior people forgive a late project far more easily than a surprise.`,
      concepts: ["sp02.bluf", "sp02.answer-first"],
      difficulty: 2,
    },
    {
      id: "sp02-l02-q5",
      type: "mcq",
      prompt: "Where does BLUF come from, and what is its written cousin in business writing?",
      options: [
        "Toastmasters; the elevator pitch",
        "US military writing practice; Minto's pyramid principle",
        "Aristotle's Rhetoric; the syllogism",
        "Journalism; the inverted pyramid only",
      ],
      answer: 1,
      explanation: md`BLUF is a US military writing convention (the Army's correspondence regulation, AR 25-50, tells writers to put the bottom line first). Minto's pyramid principle makes the same argument for business documents and presentations. Journalism's inverted pyramid is a similar idea, but not the source of the term.`,
      concepts: ["sp02.bluf"],
      difficulty: 1,
    },
    {
      id: "sp02-l02-q6",
      type: "mcq",
      prompt: "In a meeting with a senior Kuwaiti official, how does BLUF fit with the usual greetings and courtesies?",
      options: [
        "Skip the greetings to save time",
        "Greet properly; when asked the question, answer it first",
        "Give the full background first out of respect",
        "Use BLUF only in written memos",
      ],
      answer: 1,
      explanation: md`BLUF is about the order of content, not about dropping courtesy. "Your Excellency" followed by the answer is respectful and clear.`,
      concepts: ["sp02.answer-first"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp02-l02-f1", front: "BLUF", back: "Bottom line up front: answer, decision or ask first; then one to three key facts; then the next step.", concepts: ["sp02.bluf"] },
    { id: "sp02-l02-f2", front: "PREP", back: "Point, Reason, Example, Point. For opinions and recommendations.", concepts: ["sp02.prep"] },
    { id: "sp02-l02-f3", front: "BLUF or PREP for \"Is it on schedule?\"", back: "BLUF: status question, answer first.", concepts: ["sp02.bluf"] },
    { id: "sp02-l02-f4", front: "BLUF or PREP for \"What would you do?\"", back: "PREP: it asks for your position.", concepts: ["sp02.prep"] },
    { id: "sp02-l02-f5", front: "First words for a \"how much\" question", back: "The number: \"About 2.4 million KWD.\"", concepts: ["sp02.answer-first"] },
    { id: "sp02-l02-f6", front: "Instead of \"It depends on many factors...\"", back: "\"It depends on one thing: X. If X, then yes.\"", concepts: ["sp02.answer-first"] },
    { id: "sp02-l02-f7", front: "Instead of \"I think maybe we could possibly...\"", back: "\"I recommend we...\"", concepts: ["sp02.prep"] },
    { id: "sp02-l02-f8", front: "Instead of \"Let me give you some background first.\"", back: "\"The answer is X. One line of background: ...\"", concepts: ["sp02.answer-first"] },
    { id: "sp02-l02-f9", front: "Bad news, BLUF style", back: "Bottom line, cause, recovery plan, in one breath: \"We'll miss June by two weeks; here's how we recover one.\"", concepts: ["sp02.bluf"] },
    { id: "sp02-l02-f10", front: "Why the second P in PREP matters", back: "It lands the answer, and it is your safe exit if you lose the thread in the example.", concepts: ["sp02.prep"] },
  ],
};

export default lesson;
