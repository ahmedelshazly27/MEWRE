import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp02-l01",
  title: "Decide the shape before the words",
  summary:
    "Most lost threads come from planning what to say and how to say it at the same time, in a second language. Pick the shape of the answer first (headline, number of points, landing), announce it with signposts, then fill the slots. The rule of three and a small bank of signposting phrases make this automatic.",
  minutes: 40,
  objectives: [
    "You can explain, with Levelt's model, why planning content and formulating English at the same moment makes you pause and lose the thread.",
    "You can produce a headline and an announced structure within three seconds of hearing a question.",
    "You can use macro signposts (\"There are two reasons\", \"The second point is\", \"So, in short\") instead of fillers.",
    "You can use the rule of three without padding, and land every answer by restating the point.",
  ],
  concepts: [
    { id: "sp02.structure-first", name: "Structure before words", description: "Decide the headline, the number of points and the landing before you formulate sentences, so content planning is done once and the rest of the answer is only filling known slots.", competency: "sp-structure", related: ["sp02.macroplanning", "sp02.signposting"] },
    { id: "sp02.macroplanning", name: "Macroplanning and the second-language bottleneck", description: "In Levelt's model the conceptualiser plans what to say (macroplanning) and the formulator turns it into words. In a second language formulation needs attention, so planning content on the fly competes for the same limited working memory.", competency: "sp-structure", related: ["sp02.structure-first"] },
    { id: "sp02.signposting", name: "Signposting", description: "Announcing the shape of an answer (\"There are two reasons\") and marking each move (\"The second reason\", \"So, in short\"). Macro signposts help listeners follow and keep the speaker on track.", competency: "sp-structure", related: ["sp02.structure-first", "sp02.rule-of-three"] },
    { id: "sp02.rule-of-three", name: "Rule of three", description: "Group points in threes where you genuinely have three: a three-part list sounds complete, fits comfortably in working memory and is easy to announce. Use two when you have two; never pad.", competency: "sp-structure", related: ["sp02.signposting"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why the thread breaks, and how a shape holds it",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`When a director asks you a sudden question and you start "So, umm, actually, the thing is...", the problem is usually not your English. You are deciding what to say and how to say it at the same moment, in your second language, under stress. If you choose the shape of the answer in the first two or three seconds, half of that work disappears, and the English has room to come out fluently.`,
        },
        {
          kind: "md",
          md: md`### Three stages of speaking

Willem Levelt's model of speech production (*Speaking: From Intention to Articulation*, 1989) splits speaking into three stages that run in parallel:

1. **Conceptualiser:** decides what to say. Levelt splits it into **macroplanning** (which ideas, in what order, to reach what goal) and microplanning (how to package each idea as a message).
2. **Formulator:** finds the words and grammar, then the sounds.
3. **Articulator:** moves your mouth.

In your mother tongue the formulator is largely automatic, so the conceptualiser can plan the next idea while you are still saying the current one. Judit Kormos (*Speech Production and Second Language Acquisition*, 2006) applies Levelt's model to second-language speakers: in a second language, more of the formulation needs conscious attention. Attention and **working memory** are limited (Nelson Cowan's 2001 review puts the capacity of focused attention at roughly **four chunks**). When you plan content and search for English words in the same moment, the two jobs compete. The symptoms are exactly what you described: long pauses mid-sentence, restarts, and losing the thread.

Module sp01 showed where those pauses come from. This module removes the biggest cause: **content planning done on the fly**.

### What the research says about planning

Pauline Foster and Peter Skehan (1996) gave second-language learners ten minutes to plan before a speaking task; planned speech was more fluent and more complex than unplanned speech. Fangyuan Yuan and Rod Ellis (2003) found the same for pre-task planning in oral narratives: better fluency and complexity.

You rarely get ten minutes in a meeting. A **frame** is the next best thing: planning done once, in advance, for every answer of a given type. When the question arrives, you only choose the frame and the headline; the order of the rest is already decided. (Honest caveat: these studies tested planning time, not frameworks. That a memorised frame works like compressed planning is a reasonable inference, not a tested result.)

### The listener's side

Speech is linear: your listener cannot scroll back. Craig Chaudron and Jack Richards (1986) tested lectures for second-language listeners and found that **macro-markers** (signals of the overall structure, such as "What I'm going to talk about today is...") helped recall of the lecture, while micro-markers ("well", "OK", "so") did not help. Translated to your meetings: announcing the structure helps people follow you; filler words do not.

### The rule of three

Max Atkinson's study of British political speeches (*Our Masters' Voices*, 1984) found that **three-part lists** and contrasts were among the most common devices that triggered audience applause, and Gail Jefferson (1990) showed that people build lists in threes even in ordinary conversation. Three sounds complete, fits easily in working memory, and is easy to announce. But the rule is "three when you have three": announcing three points and delivering two is worse than announcing two.`,
        },
        {
          kind: "flow",
          title: "The structure-first answer, in seven moves",
          steps: [
            { label: "Hear the question", detail: "Listen to the end; do not start planning words yet" },
            { label: "Pause and breathe", detail: "One or two seconds of silence reads as thought" },
            { label: "Pick the frame", detail: "Point plus reasons, answer first, or a story frame" },
            { label: "Say the headline", detail: "One sentence that answers the question" },
            { label: "Signpost", detail: "\"There are two reasons.\"" },
            { label: "Fill each slot", detail: "\"First... The second reason...\"" },
            { label: "Land", detail: "\"So, in short...\" and stop" },
          ],
          caption: "Only the first four moves need thinking. Once the headline and the number of points are out, the rest is filling slots you have already announced.",
        },
        {
          kind: "md",
          md: md`### Signposting phrase bank: instead of... say...

| Instead of | Say |
|---|---|
| "Umm, so, there are many things, like..." | "There are two reasons. First, ..." |
| "And also... another thing is that..." | "The second reason is..." |
| "And... yeah, also..." (adding a point) | "One more point, and it's the important one: ..." |
| "Sorry, where was I?" | "So, back to the main point: ..." |
| "I don't know how to say it..." | "Let me put it simply: ..." |
| "So yeah, that's basically it." | "So, in short: ..." |
| "Hmm, ehh..." (long filled pause) | A silent pause, then: "Two things." |

Memorise these seven. They are **formulaic sequences**: chunks you can say without building them word by word, which frees working memory for the content.`,
        },
        { kind: "sources", refs: ["sp02-r1", "sp02-r2", "sp02-r3", "sp02-r4", "sp02-r5", "sp02-r6", "sp02-r7"] },
      ],
    },
    {
      layer: "applied",
      title: "Rewriting a lost answer, then drilling the three-second frame",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "\"Why is the rooftop project delayed?\"",
          given: md`Illustrative. Your director stops you in the corridor. Your first, unplanned answer: "Ah, yes, so, umm, the project, actually there were some issues, because the, the contractor, they had the modules but the customs... and also the approval from the transmission side, we sent the letter in, I think, October, and, umm, they said they need more studies, so, it's, ehh, it's a bit complicated, and also the contractor..." (about 40 seconds, no clear point, ends mid-sentence).`,
          steps: [
            { md: md`**Find the headline.** What is the one sentence the director needs? "We are about six weeks late, and we expect to recover four of those weeks." Everything else is support.` },
            { md: md`**Count the reasons.** Under the noise there are exactly two causes: modules held at customs, and the grid study requested by the transmission side. Two, not "many issues".` },
            { md: md`**Pick the frame.** Headline, two reasons, what you are doing, landing. (Lesson 2 calls the answer-first version BLUF.)` },
            { md: md`**Signpost.** "There are two reasons." Now both you and the director know the answer has two parts, and you know where you are at every moment.` },
            { md: md`**Fill the slots.** "First, the modules were held at customs for three weeks; they were released on Sunday. Second, the transmission side asked for an additional grid study before approval; we submit it next week."` },
            { md: md`**Land.** "So, in short: six weeks late, four recoverable, and the grid study is the item to watch." Then stop talking.` },
          ],
          result: md`"We're about six weeks late, and we expect to recover four of those weeks. There are two reasons. First, the modules were held at customs for three weeks; they were released on Sunday. Second, the transmission side asked for an additional grid study before approval; we submit it next week. So, in short: six weeks late, four recoverable, and the grid study is the item to watch." About 25 seconds, every sentence complete. Notice that the English did not get harder; the order did the work.`,
        },
        {
          kind: "md",
          md: md`### Drill 1: the three-second frame

For each prompt below, the only goal in the first three seconds is to say aloud **the headline and the number of points**: "Yes, and there are two reasons." Then fill. Do not worry about elegant English. Repeat each prompt at least twice: second attempts are usually more fluent (task repetition, Martin Bygate's research), and fluency is what you are training.

### Drill 2: fingers

Hold up one finger as you say "First", two as you say "The second reason". It sounds silly; it works, because it gives your working memory an external counter and stops you announcing three points and delivering two.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Why did you choose to study sustainable energy?",
              "What is the biggest challenge in your current project?",
              "Should government offices allow more remote work?",
              "What did living in the Netherlands teach you?",
              "Why should schools in Kuwait have rooftop solar?",
              "What makes a good manager?",
              "Is it better to work in government or in the private sector at the start of a career?",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "Use the 15 seconds only for the headline and the number of points. Count fillers and lost threads; repeat any prompt where you lost the thread.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using it in meetings, corridors and the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Where this pays off first

- **The corridor question from a director.** No time to prepare; the frame is your preparation.
- **A contractor meeting.** "We have two concerns, and one request." The contractor now knows exactly what you need.
- **Investor or customer calls.** "Three things have changed since we last spoke." It signals control.
- **The diwaniya.** When someone asks your view, "Honestly, two things worry me about that" sounds thoughtful, not scripted. Keep the signposts light in social settings ("two things" rather than "firstly, secondly").`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Announcing three, delivering two.** The listener waits for the third. Announce only what you have counted.
- **Robotic signposts in conversation.** "Firstly... secondly... thirdly... in conclusion" in small talk sounds like a speech. Use "two things" and "the other thing is".
- **Scripting words instead of shapes.** Memorising a paragraph word for word breaks the moment you forget one word. Memorise the shape and the first sentence; let the rest be new each time.
- **No landing.** Without "So, in short...", you trail off with "...yeah", and the listener remembers the trail, not the point.
- **Starting before choosing.** Speaking in the first half-second, before you know the headline, is the main route into a lost thread. A silent pause is cheaper than a restart.`,
        },
        {
          kind: "checklist",
          title: "Before any meeting where you may be asked something",
          items: [
            "Write the three questions you are most likely to be asked.",
            "For each, write the headline in one sentence and the number of points.",
            "Say each answer aloud once, using the signposts, in under 45 seconds.",
            "Decide your landing sentence for each (\"So, in short...\").",
            "In the meeting: pause, headline, signpost, fill, land, stop.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp02-l01-p1",
            type: "short",
            prompt: md`A senior engineer from another department asks you in a meeting: "Why does your team need two more engineers?" Write, as you would say it, a 45 to 60 second answer using the structure-first method: headline, announced number of points, the points with signposts, and a landing. Use illustrative facts and label them [illustrative]. Then write one sentence on which phrase from the signposting bank you will memorise first.`,
            rubric: [
              "Opens with a one-sentence headline that directly answers the question (no background first).",
              "Announces the number of points and delivers exactly that number.",
              "Uses clear macro signposts for each move (\"First\", \"The second reason\", \"So, in short\") and no filler phrases.",
              "Each point is concrete (a number, a task, a consequence), not a general adjective.",
              "Ends with a landing that restates the headline in one sentence, and is about 100 to 150 words (45 to 60 seconds).",
            ],
            modelAnswer: md`"We need two more engineers because our workload has doubled while the team has stayed the same size. There are two reasons. First, we now manage four solar projects instead of two [illustrative], and each one needs an engineer on site for testing and handover. Second, the new grid studies the transmission side asks for take about three weeks of engineering time per project [illustrative], and today that work is delaying approvals. Without the two engineers, at least one project will slip into next summer. So, in short: twice the projects, the same team, and two engineers would keep all four on schedule."

The phrase I will memorise first: "There are two reasons." It forces me to count before I speak.`,
            explanation: md`A strong answer could be read aloud in under a minute, and the listener could repeat its structure afterwards: the headline, two reasons, the risk, the landing.`,
            concepts: ["sp02.structure-first", "sp02.signposting"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend who also speaks English as a second language why deciding the structure of an answer before speaking reduces pauses and lost threads. Use Levelt's three stages.",
          keyPoints: [
            "Levelt: conceptualiser (what to say), formulator (words and grammar), articulator (sounds).",
            "In a second language formulation needs more conscious attention than in the mother tongue.",
            "Working memory and attention are limited (roughly four chunks in focus), so planning content and finding words at the same time compete.",
            "Choosing a frame and headline first means content planning is done once; the rest is filling known slots.",
            "Planning research (Foster and Skehan 1996; Yuan and Ellis 2003) shows planned speech is more fluent; a frame works like compressed planning (an inference).",
            "Signposts help the listener too: macro-markers aid comprehension, fillers do not (Chaudron and Richards 1986).",
          ],
        },
        { kind: "sources", refs: ["sp02-r1", "sp02-r3", "sp02-r4", "sp02-r6"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp02-l01-q1",
      type: "mcq",
      prompt: "In Levelt's model, which stage decides WHAT to say, including the order of ideas?",
      options: ["The articulator", "The formulator", "The conceptualiser (macroplanning)", "The monitor"],
      answer: 2,
      explanation: md`The conceptualiser plans the message; macroplanning chooses the ideas and their order. The formulator turns the plan into words and grammar, and the articulator produces the sounds.`,
      concepts: ["sp02.macroplanning"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp02-l01-q2",
      type: "mcq",
      prompt: "Why do second-language speakers lose the thread more than native speakers when they plan content while speaking?",
      options: [
        "Their vocabulary is too small",
        "Formulation in a second language needs more attention, so it competes with content planning for limited working memory",
        "They speak too slowly",
        "They do not know grammar rules",
      ],
      answer: 1,
      explanation: md`Kormos (2006), applying Levelt: second-language formulation is less automatic. When content planning also runs on the fly, the two jobs compete for the same limited attention. Knowing the words is not the issue; doing both at once is.`,
      concepts: ["sp02.macroplanning"],
      difficulty: 2,
    },
    {
      id: "sp02-l01-q3",
      type: "order",
      prompt: "Put the structure-first answer in order.",
      items: ["Pause and breathe", "Pick the frame", "Say the headline", "Announce the number of points", "Fill each point", "Land and stop"],
      explanation: md`Choose before you speak, answer first, announce the shape, fill it, then restate the point and stop.`,
      concepts: ["sp02.structure-first", "sp02.signposting"],
      difficulty: 1,
    },
    {
      id: "sp02-l01-q4",
      type: "multi",
      prompt: "Which are macro signposts that help a listener follow your structure? (Select all that apply.)",
      options: ["\"There are two reasons.\"", "\"Umm, so, yeah.\"", "\"The second reason is...\"", "\"So, in short...\"", "\"Like, you know...\""],
      answer: [0, 2, 3],
      explanation: md`Macro signposts announce or mark the overall structure. Chaudron and Richards (1986) found such macro-markers helped second-language listeners recall lectures, while micro-markers such as "well" or "so" did not. Fillers add nothing.`,
      concepts: ["sp02.signposting"],
      difficulty: 1,
    },
    {
      id: "sp02-l01-q5",
      type: "decision",
      prompt: md`You start an answer with "There are three reasons", and after the second reason you realise you cannot remember the third. What do you do?`,
      options: [
        { text: "Pause silently, then land: \"Those are the two main ones. So, in short...\"", score: 1, feedback: "Clean. Nobody will hold you to three; a confident landing matters more than the count." },
        { text: "Say \"umm, and the third, the third one is...\" and keep searching.", score: 0.2, feedback: "The search happens in public, with fillers, and the thread is lost." },
        { text: "Invent a weak third reason to keep your promise.", score: 0.3, feedback: "A padded third point weakens the two good ones. Next time count before announcing." },
      ],
      explanation: md`The rule of three is "three when you have three". If you lose one, compress to what you have and land.`,
      concepts: ["sp02.rule-of-three", "sp02.signposting"],
      difficulty: 2,
    },
    {
      id: "sp02-l01-q6",
      type: "mcq",
      prompt: "What did Foster and Skehan (1996) find about planning time before second-language speaking tasks?",
      options: [
        "It made no difference",
        "Planned speech was more fluent and more complex",
        "It improved only pronunciation",
        "It made speakers more anxious",
      ],
      answer: 1,
      explanation: md`Planning time improved fluency and complexity. A memorised frame is a way of doing some of that planning in advance, for every answer of that type (an inference from the research, not a direct test of frameworks).`,
      concepts: ["sp02.structure-first"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "sp02-l01-f1", front: "Levelt's three stages", back: "Conceptualiser (what to say), formulator (words and grammar), articulator (sounds).", concepts: ["sp02.macroplanning"] },
    { id: "sp02-l01-f2", front: "Why you lose the thread in English under stress", back: "You plan content and search for English at the same time; both compete for limited working memory.", concepts: ["sp02.macroplanning"] },
    { id: "sp02-l01-f3", front: "Working memory capacity (Cowan 2001)", back: "Roughly four chunks in the focus of attention.", concepts: ["sp02.macroplanning"] },
    { id: "sp02-l01-f4", front: "Structure-first in one line", back: "Pause, pick the frame, say the headline, signpost, fill, land, stop.", concepts: ["sp02.structure-first"] },
    { id: "sp02-l01-f5", front: "Instead of \"Umm, there are many things, like...\"", back: "\"There are two reasons. First, ...\"", concepts: ["sp02.signposting"] },
    { id: "sp02-l01-f6", front: "Instead of \"Sorry, where was I?\"", back: "\"So, back to the main point: ...\"", concepts: ["sp02.signposting"] },
    { id: "sp02-l01-f7", front: "Instead of \"So yeah, that's basically it.\"", back: "\"So, in short: ...\" and stop.", concepts: ["sp02.signposting"] },
    { id: "sp02-l01-f8", front: "Macro-markers vs micro-markers (Chaudron and Richards 1986)", back: "Macro-markers (announcing structure) helped second-language listeners recall a lecture; micro-markers (well, OK, so) did not.", concepts: ["sp02.signposting"] },
    { id: "sp02-l01-f9", front: "Rule of three: the condition", back: "Three when you genuinely have three. Announce only what you have counted; never pad.", concepts: ["sp02.rule-of-three"] },
    { id: "sp02-l01-f10", front: "What to memorise: words or shape?", back: "The shape and the first sentence. A memorised paragraph breaks when you forget one word.", concepts: ["sp02.structure-first"] },
  ],
};

export default lesson;
