import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp05-l04",
  title: "Q&A after a talk, panels and investor questions",
  summary:
    "Turn Q&A from the part you fear into the part you control: anticipate the questions, run each answer through listen, pause, paraphrase, answer to the room, and close the session yourself. Plus the moves for difficult askers, panels and investor meetings.",
  minutes: 40,
  objectives: [
    "You can prepare for Q&A with an anticipated-questions list and a 'murder board' rehearsal.",
    "You can run a five-step answer cycle: listen fully, pause, paraphrase, answer to the room, check or move on.",
    "You can handle the statement-not-question, the long multi-part question, silence, and the off-topic asker.",
    "You can give panel answers of 60 to 90 seconds with one point, and close a Q&A with your own final message.",
  ],
  concepts: [
    { id: "sp05.qa-cycle", name: "Q&A answer cycle", description: "Listen to the whole question, pause, paraphrase it (for the room and for yourself), answer to the whole room briefly, then check or move on.", competency: "sp-impromptu", related: ["sp05.qa-prep", "sp05.final-word"] },
    { id: "sp05.qa-prep", name: "Anticipating questions", description: "Writing the 10 to 15 questions most likely to be asked (including the three you fear), drafting a one-sentence opening for each, and rehearsing them out loud with colleagues who play hostile askers (a murder board).", competency: "sp-impromptu", related: ["sp05.qa-cycle"] },
    { id: "sp05.final-word", name: "Keeping the final word", description: "Ending the Q&A with a short closing message of your own, so the session does not end on the last (perhaps hostile or off-topic) question.", competency: "sp-impromptu", related: ["sp05.qa-cycle"] },
    { id: "sp05.panel-answers", name: "Panel answers", description: "On a panel, give one point in 60 to 90 seconds, connect to what others said, and leave room for the moderator; length is the most common panel failure.", competency: "sp-impromptu", related: ["sp05.qa-cycle"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why Q&A is predictable, and the cycle that makes it calm",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`A good talk can be undone by five minutes of shaky Q&A, and an average talk can be rescued by a sharp one: Q&A is often what people remember about you, because it shows how you think without a script. For you it is also the most stressful part: unknown questions, in English, in public. The good news is that most Q&A is predictable, and the rest follows a routine you can rehearse.`,
        },
        {
          kind: "md",
          md: md`### Most questions are predictable

In a technical or ministry talk, questions come from a small number of families: **cost**, **schedule**, **risk** ("what if..."), **comparison** ("why not X instead?"), **local fit** ("does this work in Kuwait's climate?"), **your role** ("who decides?") and **next steps**. If you write down 10 to 15 likely questions before the talk, most of what is asked will be on your list or close to it.

Preparation is the single strongest lever for the impromptu part of a talk, for the reason in lesson 1: every question you have answered out loud before is one where you only have to **retrieve** an answer, not conceptualise and formulate from scratch.

**Murder board** is a term used in US government and military circles for a rehearsal in which colleagues play hostile questioners before a high-stakes hearing or briefing. You can run a small version: give two colleagues your list plus permission to be difficult, and answer out loud for 20 minutes.

### The five-step answer cycle

| Step | What you do | Why |
|---|---|---|
| **1. Listen fully** | Let the asker finish; do not start formulating your answer at word five | You may answer the wrong question otherwise; interrupting an asker looks defensive |
| **2. Pause** | One breath out | Your pause-then-frame moment (lesson 1) |
| **3. Paraphrase** | "The question is whether the plant can handle summer dust." | The room may not have heard; you check you understood; you remove loaded wording; you get thinking time |
| **4. Answer to the room** | Start with the asker, then look at the whole audience; BLUF, 30 to 60 seconds | It is not a private conversation; and it stops a hostile asker from turning it into a duel |
| **5. Check or move on** | "Does that answer it?" (sometimes) or "Next question." | Checking invites a follow-up; with a hostile asker, simply move on |

### Difficult askers

| Asker | Move | Phrase |
|---|---|---|
| **Statement, not a question** | Thank, find the question, or invite one | "Thank you, that's a useful perspective. Is your question whether we considered it?" |
| **The long, three-part question** | Name the parts, choose order | "Three questions there. Let me take cost and schedule now; the third I'll answer after the session." |
| **The expert who knows more than you** | Credit and use them | "You probably know this better than I do. Our data shows X; I'd be glad to hear your view after." |
| **Off-topic** | Acknowledge, park, offer later | "That's a different topic, and an important one. Let's talk after the session." |
| **Hostile** | Lesson 3: concern not accusation, neutral restate, facts, move on | "The concern is cost. Here are the numbers." Then turn to the room. |
| **No questions at all** | Seed one yourself | "A question I'm often asked is how this works in dust storms. The short answer is..." |
| **The question you can't answer** | Lesson 2: the four-part "I don't know" | "I don't know. I'll find out and email you: can you leave me your card?" |

### Keep the final word

Common presentation advice, taught widely in speaker training, is not to let the session end on the last question, which may be hostile or off-topic. Instead, signal the end ("Time for one more question") and, after answering, give a **closing message** of 20 to 30 seconds: your main point and the next step. The audience leaves with your words, not the last asker's.`,
        },
        {
          kind: "flow",
          title: "A 15-minute Q&A you control",
          steps: [
            { label: "Open", detail: "\"I'd be glad to take questions.\" Have a seed question ready." },
            { label: "Cycle each question", detail: "Listen, pause, paraphrase, answer to the room, move on." },
            { label: "Manage time", detail: "Answers 30 to 60 s; park off-topic items for after." },
            { label: "Signal the end", detail: "\"Time for one more question.\"" },
            { label: "Close", detail: "20 to 30 s: your main message and the next step." },
          ],
          caption: "The two ends (the seed question and the closing message) are fully prepared. Only the middle is impromptu.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the Q&A rehearsal",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A conference Q&A answer, rebuilt",
          given: md`Illustrative. After your talk on utility-scale solar in Kuwait, someone asks: "With the dust and the heat here, isn't solar just a bad investment compared with gas?" Your first answer, unprepared:

"Ehh, yes, the dust is, ehh, a big problem, we know, and the heat also, the panels, ehh, the efficiency goes down, umm, but, ehh, there are cleaning, ehh, robots and, and also the cost, ehh, solar is cheaper now, I think, in many places, so, umm, it depends, but I think it's a good investment, yes."`,
          steps: [
            { md: md`**Listen and pause.** He asked a comparison question with a loaded premise ("just a bad investment").` },
            { md: md`**Paraphrase neutrally, for the room.** "The question is whether dust and heat make solar uneconomic here compared with gas."` },
            { md: md`**BLUF answer.** "The short answer is no: they reduce output, but solar still competes well on cost in the Gulf."` },
            { md: md`**Two reasons, with the honest limit.** "First, recent solar tenders in the region have produced some of the lowest electricity prices in the world, with dust and heat already priced in. Second, soiling losses are real but manageable with a cleaning regime, and that cost is in the bids. The limit is that solar doesn't produce at night, so it complements gas rather than replacing it overnight."` },
            { md: md`**Move on, to the room.** "So: competitive, with a role alongside gas. Next question?"` },
          ],
          result: md`The rebuilt answer concedes the true part (output losses, no night production), corrects the premise, and gives two checkable reasons. Before quoting any specific tariff figure in a real talk, check the latest published tender results and name the source.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "The investor's 'why won't a big company crush you?'",
          given: md`Illustrative. An investor asks, mid-pitch: "Why won't a big incumbent just build this and crush you?" First answer: "Ehh, well, they are big, yes, but, umm, they are slow, and, ehh, we are focused, and we know the customers, and, ehh, also we have a good team, and, umm, I think we are faster."`,
          steps: [
            { md: md`**Pause, and don't sound wounded.** It is a standard question; investors ask it to see how you think. A calm tone is half the answer.` },
            { md: md`**Concede the true part.** "They could, and some may try."` },
            { md: md`**One structured reason.** Use the rule of three only if you really have three. "Our advantage is one thing: we're building for a customer segment they treat as too small, and by the time it's big, we'll have the data and the relationships."` },
            { md: md`**Evidence, not adjectives.** Replace "we are faster" with a fact: for example, how many customer conversations you have had, or what you have shipped. Only claim what is true.` },
            { md: md`**Land.** "So the race isn't about who can build it; it's about who has the customers when it matters."` },
          ],
          result: md`From four adjectives (slow, focused, good, faster) to one argument and a landing line. Investors weigh the structure of your answer as much as its content.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "After your talk: 'Isn't battery storage still too expensive for Kuwait?'",
              "After your talk, a long statement from a professor, then: '...so what do you think?'",
              "Panel moderator: 'In one minute: what should the region do first on renewables?'",
              "Investor: 'What's the biggest risk in your plan?'",
              "Ministry briefing: 'Why should we trust these projections?'",
              "Conference: 'You said solar is cheap. Then why are electricity bills not falling?'",
              "No one asks a question. Seed one yourself and answer it.",
              "Final 30 seconds: give your closing message after the last question.",
            ],
            frame: "PREP",
            prep: 10,
            seconds: 60,
          },
          caption: "Say the paraphrase out loud before answering every prompt. Your target: answers of 30 to 60 seconds, then stop. For the last prompt, use the full 60 seconds for a closing message.",
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Budget the Q&A time",
          given: md`You have a 15-minute Q&A slot after a talk. You want 30 seconds to open, a 30-second closing message, and answers of about 75 seconds each including the asker's question time of about 30 seconds.`,
          steps: [
            { md: md`Time left for questions: total minus open and close, in seconds.` },
            { md: md`$15 \times 60 - 30 - 30 = 840$ s.`, hidden: true, check: { prompt: "Seconds available for questions", answer: 840, unit: "s", tolerance: { abs: 1 } } },
            { md: md`Each question takes the asker's 30 s plus your 75 s. How many full questions fit?` },
            { md: md`$840 / (30 + 75) = 8$ questions.`, hidden: true, check: { prompt: "Number of questions", answer: 8, unit: "questions", tolerance: { abs: 0.1 } } },
          ],
          result: md`About eight questions. If your answers drift to two minutes, you take five or six, and the last people with questions leave unanswered. Short answers are a courtesy to the room.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Real rooms: ministry briefings, conference panels, investor meetings",
      blocks: [
        {
          kind: "md",
          md: md`### How the setting changes the Q&A

| Setting | What the askers want | Your adjustment |
|---|---|---|
| **Briefing to a minister or undersecretary** | A decision basis, fast | BLUF every answer, numbers ready, never guess, offer a written follow-up |
| **Committee or inter-ministry meeting** | To protect their department's interests | Restate their concern by name ("For the Finance side, the issue is..."), then answer |
| **Conference panel** | Insight and a little personality | One point per answer, 60 to 90 seconds, refer to the other panellists |
| **Investor meeting** | To test your judgement under pressure | Concede the true part, one argument, evidence, land; "I don't know" with a follow-up |
| **University or public event** | Curiosity, sometimes provocation | Paraphrase, answer simply, avoid jargon, keep good humour |

### Panel phrases to memorise

| Instead of... | Say... |
|---|---|
| (A three-minute answer covering everything) | "One point I'd add:..." |
| "I agree with everything he said, and also..." | "Building on what Sara said, I'd add one thing from the ministry side:..." |
| "Ehh, can I add, ehh, something, also..." | "Can I come in on that briefly?" |
| (Nothing, while others dominate) | "I see this a bit differently, from the delivery side." |
| (Ending with "...so yeah") | "So my one recommendation would be..." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Formulating your answer while the asker is still talking.** You miss the second half of the question and answer the wrong one.
- **Answering only to the asker.** A hostile asker gets a duel; the room switches off. Start with him, finish with the room.
- **Two-minute answers.** Fewer people get their questions in, and your best answer is lost in the middle.
- **Ending on the last question.** If it was hostile or off-topic, that is what people remember. Close with your message.
- **Forgetting the follow-ups.** "I'll send it to you" in public is a promise the whole room heard.
- **Thanking every question as 'great'.** Once it is filler; after a hard question it can sound sarcastic. Use it rarely, and mean it.`,
        },
        {
          kind: "checklist",
          title: "Q&A preparation checklist (the day before)",
          items: [
            "Write 10 to 15 likely questions, including the three you fear most.",
            "Draft a one-sentence BLUF opening for each and say each one out loud twice.",
            "Run a 20-minute murder board with one or two colleagues.",
            "Prepare a seed question in case no one asks.",
            "Prepare a 20 to 30 second closing message.",
            "Know your numbers, and know which ones are approximate.",
            "Bring cards or a way to collect contacts for follow-ups.",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague, who is giving his first conference talk next week, how to handle the Q&A. Cover why preparation works, the answer cycle, two difficult askers and how to end.",
          keyPoints: [
            "Most questions are predictable; answering them out loud beforehand turns formulation into retrieval.",
            "The cycle: listen fully, pause, paraphrase, answer to the room, check or move on.",
            "Paraphrasing helps the room hear, checks understanding, removes loaded words and buys time.",
            "At least two difficult askers with their move (statement-not-question, multi-part, hostile, off-topic, no questions, can't answer).",
            "Keep the final word: signal the last question and close with your own message.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp05-l04-p1",
            type: "short",
            prompt: md`You have just given a 15-minute talk at a regional energy conference on how your ministry plans renewable projects. Write: (1) the five questions you expect, including the hardest one; (2) your full spoken answer to the hardest one (about 60 words), including the paraphrase; (3) your 20 to 30 second closing message after the last question. Use illustrative facts where you need them and label them.`,
            rubric: [
              "The five anticipated questions are realistic and cover several families (cost, schedule, risk, comparison, local fit or process), with the hardest clearly marked.",
              "The answer to the hardest question starts with a neutral paraphrase that removes any loaded wording.",
              "The answer is BLUF: a direct answer first, then one or two reasons, including an honest limit where relevant.",
              "The answer is about 60 words and ends cleanly, without trailing off.",
              "The closing message restates the main point of the talk and a next step or invitation, in 20 to 30 seconds (about 50 to 70 words).",
              "No invented official figures presented as fact; illustrative numbers are labelled.",
            ],
            modelAnswer: md`**(1) Expected questions:** Why are projects taking so long to reach award? Can the grid absorb this much solar? How do you handle dust and heat? Is there a role for private developers? **Hardest:** "Your targets have been missed before; why should we believe these ones?"

**(2) Answer:** "The question is how credible the new targets are, given past delays. Fair question. The short answer: more credible, because the process has changed. Projects now go to tender with land and grid connection identified first, which is where earlier delays came from (illustrative). The honest limit: approvals still take time, so I'd judge us by the next two awards, not by promises."

**(3) Closing:** "Thank you for the questions. If you remember one thing: in Kuwait the hard part of renewables is not the technology, it is preparing projects so they can be tendered and connected. That is where we are focusing. If you work on grid, land or financing, I'd like to talk to you after the session."`,
            explanation: md`Strong answers concede what is true about the past, give a reason the change is real, and offer a test the audience can apply. The closing message gives the room your words to leave with, plus an invitation.`,
            concepts: ["sp05.qa-prep", "sp05.qa-cycle", "sp05.final-word"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp05-r1", "sp05-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp05-l04-q1",
      type: "order",
      prompt: "Order the Q&A answer cycle.",
      items: ["Listen to the whole question", "Pause", "Paraphrase the question", "Answer to the whole room", "Check or move on"],
      explanation: md`Listening fully prevents answering the wrong question; the paraphrase gives the room the question and you the thinking time.`,
      concepts: ["sp05.qa-cycle"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp05-l04-q2",
      type: "multi",
      prompt: "Why paraphrase a question before answering it? (Select all that apply.)",
      options: [
        "The room may not have heard it.",
        "It checks that you understood it.",
        "It lets you remove loaded or hostile wording.",
        "It gives you a few seconds to think.",
        "It lets you avoid answering it.",
      ],
      answer: [0, 1, 2, 3],
      explanation: md`A paraphrase is not a dodge: it frames the question you are about to answer honestly.`,
      concepts: ["sp05.qa-cycle"],
      difficulty: 1,
    },
    {
      id: "sp05-l04-q3",
      type: "decision",
      prompt: md`A man in the audience speaks for two minutes about his own experience and does not ask a question. Best response?`,
      options: [
        { text: "Wait silently until he stops, then say nothing.", score: 0.1, feedback: "The room loses energy and you lose control of the session." },
        { text: "\"Thank you, that's a useful perspective. Is your question whether we considered that approach?\"", score: 1, feedback: "You credit him, turn the statement into a question and keep the session moving." },
        { text: "\"Sorry, this is for questions only.\"", score: 0.3, feedback: "Correct but cold; in many settings, especially with an older or senior asker, it causes offence." },
      ],
      explanation: md`Thank, find the question, answer briefly, move on.`,
      concepts: ["sp05.qa-cycle"],
      difficulty: 1,
    },
    {
      id: "sp05-l04-q4",
      type: "mcq",
      prompt: "Why end a Q&A with your own short closing message?",
      options: [
        "So you can add new content you forgot in the talk",
        "So the session ends on your main point, not on the last (possibly hostile or off-topic) question",
        "Because the organisers require it",
        "To fill time",
      ],
      answer: 1,
      explanation: md`People remember the end. Signal "one more question", answer it, then give 20 to 30 seconds of your own message.`,
      concepts: ["sp05.final-word"],
      difficulty: 1,
    },
    {
      id: "sp05-l04-q5",
      type: "numeric",
      prompt: md`On a 45-minute panel with 4 panellists, the moderator plans 15 minutes for audience questions and 5 minutes for introductions. If speaking time in the remaining discussion is shared equally between the panellists, how many minutes does each panellist get?`,
      answer: 6.25,
      tolerance: { abs: 0.05 },
      unit: "min",
      explanation: md`$45 - 15 - 5 = 25$ minutes; $25 / 4 = 6.25$ minutes each, ignoring the moderator's own questions (which reduce it further). That is about four answers of 90 seconds. A three-minute answer uses half your share.`,
      concepts: ["sp05.panel-answers"],
      difficulty: 2,
    },
    {
      id: "sp05-l04-q6",
      type: "decision",
      prompt: md`You finish your talk and say "Any questions?". Silence. Best move?`,
      options: [
        { text: "\"OK, thank you,\" and leave the stage.", score: 0.3, feedback: "Acceptable, but you waste the most memorable minutes and the room's chance to engage." },
        { text: "\"A question I'm often asked is how this works in dust storms. The short answer is...\"", score: 1, feedback: "A prepared seed question breaks the silence; real questions usually follow." },
        { text: "Keep asking \"Anyone? Anyone? No questions?\"", score: 0.1, feedback: "Makes the silence more awkward for everyone." },
      ],
      explanation: md`Silence often means people are thinking or shy, not uninterested. Seed one question, then ask again.`,
      concepts: ["sp05.qa-prep"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp05-l04-f1", front: "The Q&A answer cycle", back: "Listen fully, pause, paraphrase, answer to the room, check or move on.", concepts: ["sp05.qa-cycle"] },
    { id: "sp05-l04-f2", front: "Paraphrase line", back: "\"The question is whether...\"", concepts: ["sp05.qa-cycle"] },
    { id: "sp05-l04-f3", front: "Statement, not a question", back: "\"Thank you, that's a useful perspective. Is your question whether we considered it?\"", concepts: ["sp05.qa-cycle"] },
    { id: "sp05-l04-f4", front: "Multi-part question", back: "\"Three questions there. Let me take cost and schedule now; the third after the session.\"", concepts: ["sp05.qa-cycle"] },
    { id: "sp05-l04-f5", front: "Off-topic question", back: "\"That's a different topic, and an important one. Let's talk after the session.\"", concepts: ["sp05.qa-cycle"] },
    { id: "sp05-l04-f6", front: "No questions", back: "Seed one: \"A question I'm often asked is... The short answer is...\"", concepts: ["sp05.qa-prep"] },
    { id: "sp05-l04-f7", front: "Murder board", back: "A rehearsal where colleagues play hostile questioners before a high-stakes briefing.", concepts: ["sp05.qa-prep"] },
    { id: "sp05-l04-f8", front: "Ending a Q&A", back: "\"Time for one more question.\" Then a 20 to 30 second closing message: main point and next step.", concepts: ["sp05.final-word"] },
    { id: "sp05-l04-f9", front: "Panel answer length", back: "One point, 60 to 90 seconds.", concepts: ["sp05.panel-answers"] },
    { id: "sp05-l04-f10", front: "Coming in on a panel", back: "\"Building on what she said, I'd add one thing from the ministry side:...\"", concepts: ["sp05.panel-answers"] },
  ],
};

export default lesson;
