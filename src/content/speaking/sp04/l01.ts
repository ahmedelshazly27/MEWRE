import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp04-l01",
  title: "Chunks: the ready-made phrases fluent speakers run on",
  summary:
    "Fluent speakers do not build every sentence word by word: they retrieve prefabricated chunks. Learn why chunks cut pauses (Pawley and Syder, Wray, Levelt), and memorise three working phrase banks: buying time, giving an opinion and signposting.",
  minutes: 40,
  objectives: [
    "You can explain, with Levelt's model, why a memorised chunk produces fewer pauses than a sentence assembled word by word.",
    "You can buy two to four seconds of thinking time with a phrase that sounds composed, not stuck.",
    "You can open an opinion, signpost the structure and close it with fixed phrases.",
    "You can rewrite a rambling, pause-filled answer into a clear one built on chunks.",
  ],
  concepts: [
    { id: "sp04.formulaic-sequence", name: "Formulaic sequences (lexical chunks)", description: "Multi-word units stored and retrieved whole, such as 'as far as I can see' or 'the short answer is'. A large share of fluent speech is made of them (Pawley and Syder 1983; Erman and Warren 2000; Wray 2002).", competency: "sp-language", related: ["sp04.chunk-retrieval"] },
    { id: "sp04.chunk-retrieval", name: "Why chunks reduce pauses", description: "In Levelt's model the formulator must select words and build grammar; a stored chunk is retrieved in one step, which saves working memory, the resource that shrinks under stress and in a second language.", competency: "sp-language", related: ["sp04.formulaic-sequence", "sp04.time-buying"] },
    { id: "sp04.time-buying", name: "Time-buying phrases", description: "Short, composed phrases that fill the first seconds after a hard question while you choose a structure, for example 'That's a good question, let me think about the best way to put it.'", competency: "sp-language", related: ["sp04.chunk-retrieval"] },
    { id: "sp04.signposting", name: "Signposting and transitions", description: "Phrases that tell the listener where you are in the answer ('There are two reasons. The first...', 'Which brings me to...', 'So, to sum up...'). They hold your own thread as much as the listener's.", competency: "sp-language", related: ["sp04.formulaic-sequence"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why fluent speech is mostly prefabricated",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`When a director turns to you in a meeting, your English does not fail on grammar or vocabulary: it fails on **speed of assembly**. You know the words, but building the sentence live, under stress, takes longer than the silence allows. Chunks are the fix: a stock of phrases you can fire without building them, so your attention stays on the content. This lesson gives you the first 30 of them.`,
        },
        {
          kind: "md",
          md: md`### Two puzzles, one answer

In 1983 the linguists **Andrew Pawley and Frances Syder** asked two questions. First, **nativelike selection**: of the many grammatical ways to say something, why do native speakers reliably pick the same few ("I'm so sorry to hear that", not "Your news makes me sorry")? Second, **nativelike fluency**: how do people speak in long, smooth runs faster than they could possibly compose word by word?

Their answer: fluent speakers store a very large number of **memorised sequences** and sentence stems ("I'm sorry to keep you waiting", "What I'm trying to say is...") and retrieve them whole. **Alison Wray** (2002) called these **formulaic sequences**: strings that are, or appear to be, stored and retrieved as a unit. Corpus work agrees: **Erman and Warren** (2000) estimated that roughly half of the English text they analysed, spoken and written, was made of such prefabricated combinations.

### The mechanism: Levelt's formulator

**Willem Levelt's** model of speaking (1989) has three stages: the **conceptualiser** decides what to say, the **formulator** picks words and builds grammar, the **articulator** produces sound. In your first language the formulator is fast and automatic. In a second language it is slower and needs attention (Kees de Bot adapted Levelt's model to bilinguals in 1992 for this reason).

Attention comes from **working memory**, and stress takes a share of it: Eysenck's **attentional control theory** (2007) describes anxiety pulling attention towards the threat and away from the task. So under pressure you are running a slower formulator on a smaller budget. That is when pauses, restarts and lost threads appear.

A chunk shortcuts the formulator. "Let me put it this way" is one retrieval, not five words plus grammar. Every chunk you own is working memory you hand back to the conceptualiser, the part that should be thinking.

### What the evidence says

- **Solid:** formulaic sequences are processed faster than equivalent novel phrases, by native and non-native speakers alike (Conklin and Schmitt, 2008, reading studies).
- **Supported, smaller studies:** learners taught to notice and use chunks were rated as more proficient in speaking (Boers and colleagues, 2006).
- **Honest limit:** chunks are not a substitute for content. A speech made only of stock phrases sounds empty. Use them as the frame and put your own facts inside.`,
        },
        {
          kind: "flow",
          title: "Where chunks save you time (Levelt's model)",
          steps: [
            { label: "Conceptualise", detail: "Decide the message: 'the tender is two weeks late, and I recommend we extend'" },
            { label: "Formulate", detail: "Choose words and grammar. Slow in L2; chunks are retrieved whole here" },
            { label: "Articulate", detail: "Say it. Fast once the plan is ready" },
            { label: "Monitor", detail: "Listen to yourself; repairs and restarts happen here" },
          ],
          caption: "Pauses cluster where the formulator is still building. A chunk turns a build into a retrieval.",
        },
        {
          kind: "md",
          md: md`### Bank 1: buying time (the first three seconds)

The danger moment is the silence right after a hard question. A **time-buying phrase** tells the room you are thinking, not stuck, and gives you two to four seconds to choose a structure.

| Instead of... | Say... | Use when |
|---|---|---|
| "Uh... um... so... yeah..." | "That's a good question. Let me think about the best way to put it." | A real question you need a moment for |
| "Eh, I don't know, maybe..." | "Let me give you the short answer first, then the detail." | You know the answer but not yet the order |
| (silence, then a rush) | "There are a couple of ways to look at this." | Opinion questions with no single answer |
| "What? Sorry, what?" | "Just so I answer the right question: do you mean the cost or the schedule?" | The question is unclear |
| "Uh, the numbers, uh..." | "I want to be precise on the numbers, so let me check and come back to you today." | You do not have the figure |

**Rule:** one time-buyer per answer, then content. Two in a row sounds like stalling.

### Bank 2: giving an opinion

| Instead of... | Say... | Strength |
|---|---|---|
| "I think, I mean, maybe..." | "My view is that..." | Clear, neutral |
| "For me, it's like..." | "As I see it, the main issue is..." | Personal, measured |
| "I am thinking it's good" | "On balance, I think it's the right call." | Weighed decision |
| "I don't know, it depends" | "It depends on one thing: ..." | Conditional, but precise |
| "Very very important" | "The point I'd stress is..." | Emphasis without inflation |

### Bank 3: signposting and transitions

Signposts are a map for the listener and a **handrail for you**. If you say "There are two reasons", you have committed to a structure, and the phrase "The second reason is..." pulls you back on track when you lose the thread.

| Job | Chunks to memorise |
|---|---|
| Announce structure | "There are two reasons." / "I'll cover three things: cost, time and risk." |
| Move on | "The second point is..." / "Which brings me to..." / "Moving on to..." |
| Add | "On top of that..." / "Just as important..." |
| Contrast | "That said..." / "On the other hand..." / "The catch is..." |
| Example | "To give you an example..." / "Take last month's site visit." |
| Back on track | "Coming back to your question..." / "So, the point is..." |
| Close | "So, to sum up..." / "The bottom line is..." / "So my recommendation is..." |`,
        },
        { kind: "sources", refs: ["sp04-r1", "sp04-r2", "sp04-r3"] },
      ],
    },
    {
      layer: "applied",
      title: "Rebuilding an answer from chunks",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The director asks: 'Where are we on the evaluation?'",
          given: md`A director stops you after a meeting: "Where are we on the technical evaluation, and can we still award in January?" Your first answer, transcribed from a practice recording:

"Uh, yes, so, the evaluation, um, we are... we did the, uh, the first part, the compliance, and, um, there is some, uh, issues with two bidders, the documents, and, uh, so maybe January is, um, I think it's possible but, uh, depends, the committee, um... yeah."

About 45 words, 11 fillers, two restarts, no clear answer to "can we award in January?"`,
          steps: [
            { md: md`**Find the stalls.** The fillers cluster at the start (no opening chunk), at "there is some issues" (searching for how to describe the problem) and at "depends" (no conditional frame). Each is a formulator build you could replace with a retrieval.` },
            { md: md`**Open with a time-buyer that commits to structure:** "Let me give you the short answer first, then the detail." This buys two seconds and forces the answer to come first (BLUF).` },
            { md: md`**Answer the yes/no question with an opinion frame:** "On balance, January is still achievable, but it depends on one thing."` },
            { md: md`**Signpost the detail:** "Where we are: compliance checks are done. The catch is that two bidders have missing documents." Then the condition: "If they submit by the 15th, the committee can finish in time."` },
            { md: md`**Close with a fixed closer:** "So my recommendation is that we give them a firm deadline this week."` },
          ],
          result: md`"Let me give you the short answer first, then the detail. On balance, January is still achievable, but it depends on one thing. Where we are: the compliance checks are done. The catch is that two bidders have missing documents. If they submit by the 15th, the committee can finish in time. So my recommendation is that we give them a firm deadline this week."

Same facts, about 65 words, no fillers, and five of the seven sentences start with a memorised chunk. The chunks carried the structure; your attention went to the facts.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director asks: 'What do you think about moving the bid deadline by two weeks?' Open with a time-buyer, then give your view.",
              "An investor asks: 'Why are you the right person to build this?' Use 'There are two reasons' and finish with 'So, to sum up'.",
              "A contractor's manager asks why the ministry needs another revision of the method statement. Use one opinion frame and one contrast chunk ('That said...').",
              "At a conference panel the moderator asks: 'What is the biggest barrier to solar in the Gulf?' Use 'There are a couple of ways to look at this'.",
              "A colleague at a networking event asks: 'So what do you actually do at the ministry?' Use 'The short answer is...' then one example ('To give you an example...').",
              "A job interviewer asks: 'What is your biggest weakness?' Use 'My view is that...' and close with 'The bottom line is...'.",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 60,
          },
          caption: "Before you speak, pick the three chunks you will use: one opener, one signpost, one closer. Count how many you actually used.",
        },
        {
          kind: "question",
          question: {
            id: "sp04-l01-p1",
            type: "order",
            prompt: "Put these chunks in the order a clear 60-second answer would use them.",
            items: [
              "\"That's a good question. Let me think about the best way to put it.\"",
              "\"My view is that we should extend the deadline.\"",
              "\"There are two reasons. The first is...\"",
              "\"The second reason is...\"",
              "\"So my recommendation is...\"",
            ],
            explanation: md`Time-buyer, point, announced structure, second reason, close. This is PREP (point, reason, example, point) wrapped in chunks: each phrase pulls you to the next step even if you lose the thread.`,
            concepts: ["sp04.signposting", "sp04.time-buying"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using chunks in real rooms",
      blocks: [
        {
          kind: "md",
          md: md`### Where each bank earns its keep

| Setting | Most useful chunks | Why |
|---|---|---|
| Briefing a director | "The short answer is...", "So my recommendation is..." | Senior people want the conclusion first |
| A minister's or undersecretary's question | "Let me give you the short answer first", "I want to be precise on the numbers, so..." | Buys time without looking unprepared; never guess a number |
| Contractor meeting | "The catch is...", "Coming back to the schedule..." | Keeps a long meeting on your agenda |
| Investor meeting | "There are two reasons", "To give you an example..." | Structure signals clear thinking |
| Panel or Q&A | "There are a couple of ways to look at this" | Room to choose an angle |
| Networking, small talk | "The short answer is...", "How about you?" | Keeps it light and hands the turn back |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong with chunks",
          md: md`- **The same chunk every time.** "That's a good question" before every answer becomes a tic, and people notice. Rotate two or three time-buyers.
- **Half-learned chunks.** A phrase you are not sure of ("for all intents and purposes") is a new load on the formulator, not a shortcut. Only use chunks you can say without thinking.
- **Chunks without content.** "There are two reasons" followed by one reason damages trust more than no signpost. Count your reasons before you announce them.
- **Register slips.** "Long story short" is fine at a networking event and too casual when briefing a minister. Store each chunk with its register.`,
        },
        {
          kind: "checklist",
          title: "Before your next meeting",
          items: [
            "Choose one time-buyer you will use if you are put on the spot.",
            "Write the one-sentence answer to the question you are most likely to be asked.",
            "Decide your signpost: 'two reasons' or 'three things'.",
            "Pick your closer: 'So my recommendation is...' or 'The bottom line is...'.",
            "Say all four out loud once, on the way to the meeting.",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend who also speaks English as a second language why memorising whole phrases, not just words, makes you pause less under stress. Use Levelt's three stages.",
          keyPoints: [
            "Speaking runs through conceptualising, formulating and articulating (Levelt).",
            "In a second language, formulating (choosing words and building grammar) is slower and needs attention.",
            "Stress and anxiety take working memory away from the task.",
            "A stored chunk is retrieved in one step instead of being built, freeing working memory for content.",
            "Chunks frame the answer; they do not replace the content.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp04-l01-p2",
            type: "short",
            prompt: md`Build your **starter bank** and use it. (1) Write 10 chunks you will own this week: 3 time-buyers, 3 opinion frames and 4 signposts or transitions. For each, write the setting where you will use it (ministry, investor, panel, social). (2) Then write out a 60-second answer to this question from your director: "Should we use the same consultant again for the next tender?" using at least five of your chunks.`,
            rubric: [
              "Ten chunks in the right categories (3 time-buyers, 3 opinion frames, 4 signposts), each natural and correct English.",
              "Each chunk is tagged with a realistic setting and the register fits (no casual chunks for a director or minister).",
              "The answer opens with a time-buyer or the direct answer, not with filler.",
              "The answer states a clear view early and announces its structure, then follows it (number of reasons matches the signpost).",
              "The answer closes with a fixed closer and a recommendation or next step.",
              "At least five of the listed chunks are used, without repeating the same one.",
            ],
            modelAnswer: md`**Time-buyers:** "Let me give you the short answer first" (director, minister); "There are a couple of ways to look at this" (panel); "Just so I answer the right question, do you mean...?" (contractor meeting).

**Opinion frames:** "My view is that..." (director); "On balance, I think it's the right call" (investor); "It depends on one thing: ..." (any).

**Signposts:** "There are two reasons" (all); "The catch is..." (contractor, director); "To give you an example..." (investor, panel); "So my recommendation is..." (director).

**Answer:** "Let me give you the short answer first. My view is that we should use them again, but with a tighter scope. There are two reasons. The first is continuity: they already know the site data and our evaluation templates, which saves us at least a month. The second is quality: their last report needed only one round of comments. The catch is that they were slow on the financial section. So my recommendation is that we invite them again, with a named financial expert and a delivery date in the contract."`,
            explanation: md`A strong bank is small, correct and tagged by setting. A strong answer lets the chunks carry the structure so your attention stays on the reasons.`,
            concepts: ["sp04.formulaic-sequence", "sp04.time-buying", "sp04.signposting"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "sp04-l01-q1",
      type: "mcq",
      prompt: "According to Levelt's model, at which stage does a second-language speaker under stress most often stall?",
      options: ["Conceptualising: deciding what to say", "Formulating: choosing words and building grammar", "Articulating: producing the sounds", "Hearing the question"],
      answer: 1,
      explanation: md`In a second language the formulator is slower and needs attention, and stress takes working memory away. Pauses and restarts cluster while the sentence is still being built. Chunks help precisely here.`,
      concepts: ["sp04.chunk-retrieval"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp04-l01-q2",
      type: "mcq",
      prompt: "What did Pawley and Syder (1983) mean by 'nativelike selection'?",
      options: [
        "Native speakers choose longer words than learners",
        "Of the many grammatical ways to say something, fluent speakers reliably choose the same few conventional ones",
        "Native speakers select which accent to use",
        "Learners should only learn words that natives use",
      ],
      answer: 1,
      explanation: md`Grammar allows many options, but speakers converge on a few conventional phrasings. That points to stored sequences, not word-by-word building.`,
      concepts: ["sp04.formulaic-sequence"],
      difficulty: 2,
    },
    {
      id: "sp04-l01-q3",
      type: "multi",
      prompt: "Which are good time-buying phrases for a director's hard question? (Select all that apply.)",
      options: [
        "\"Let me give you the short answer first, then the detail.\"",
        "\"Uh, um, so, yeah...\"",
        "\"Just so I answer the right question: do you mean the cost or the schedule?\"",
        "\"Long story short, no idea.\"",
        "\"I want to be precise on the numbers, so let me check and come back to you today.\"",
      ],
      answer: [0, 2, 4],
      explanation: md`Good time-buyers sound composed and lead somewhere: the short answer, a clarifying question, or an honest commitment to come back with a number. Fillers and flippant phrases do not.`,
      concepts: ["sp04.time-buying"],
      difficulty: 1,
    },
    {
      id: "sp04-l01-q4",
      type: "decision",
      prompt: md`In an investor meeting you said "There are three reasons", gave two, and lost the third. What do you do?`,
      options: [
        { text: "Keep talking until something comes to mind.", score: 0.1, feedback: "Searching live is exactly what produces the long filler-filled stall." },
        { text: "Say \"So, those are the two that matter most\" and close with your point.", score: 1, feedback: "A clean recovery. Two strong reasons are better than a weak third, and the closer pulls you back on track." },
        { text: "Apologise for your English.", score: 0.2, feedback: "It draws attention to a problem nobody else noticed and lowers your authority." },
        { text: "Make up a third reason quickly.", score: 0.3, feedback: "An invented reason is often the weakest and invites a follow-up you cannot handle." },
      ],
      explanation: md`Signposts are a handrail. If the third reason has gone, re-frame to two and close. Better still: count your reasons before you announce the number.`,
      concepts: ["sp04.signposting"],
      difficulty: 2,
    },
    {
      id: "sp04-l01-q5",
      type: "mcq",
      prompt: "What is the honest limit of the chunk approach?",
      options: [
        "Chunks only work for native speakers",
        "Chunks are processed more slowly than novel phrases",
        "Chunks frame an answer but cannot replace its content; an answer made only of stock phrases sounds empty",
        "There is no evidence chunks exist",
      ],
      answer: 2,
      explanation: md`The processing advantage of formulaic sequences is well supported (Conklin and Schmitt, 2008). But listeners want facts and reasons; chunks only carry them.`,
      concepts: ["sp04.formulaic-sequence"],
      difficulty: 1,
    },
    {
      id: "sp04-l01-q6",
      type: "order",
      prompt: "Order Levelt's stages of speaking.",
      items: ["Conceptualise the message", "Formulate words and grammar", "Articulate the sounds"],
      explanation: md`Message, then wording, then sound, with a monitor checking the output. Chunks shortcut the middle stage.`,
      concepts: ["sp04.chunk-retrieval"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp04-l01-f1", front: "Formulaic sequence (Wray 2002)", back: "A multi-word string that is, or appears to be, stored and retrieved whole, like 'as far as I can see'.", concepts: ["sp04.formulaic-sequence"] },
    { id: "sp04-l01-f2", front: "Pawley and Syder's two puzzles (1983)", back: "Nativelike selection (why everyone picks the same phrasing) and nativelike fluency (how people speak faster than they could compose).", concepts: ["sp04.formulaic-sequence"] },
    { id: "sp04-l01-f3", front: "Why a chunk cuts pauses", back: "It is retrieved in one step instead of built in the formulator, so it saves working memory for content.", concepts: ["sp04.chunk-retrieval"] },
    { id: "sp04-l01-f4", front: "Time-buyer for a hard question", back: "\"That's a good question. Let me think about the best way to put it.\"", concepts: ["sp04.time-buying"] },
    { id: "sp04-l01-f5", front: "Time-buyer that forces the answer first", back: "\"Let me give you the short answer first, then the detail.\"", concepts: ["sp04.time-buying"] },
    { id: "sp04-l01-f6", front: "Clarify instead of 'Sorry, what?'", back: "\"Just so I answer the right question: do you mean X or Y?\"", concepts: ["sp04.time-buying"] },
    { id: "sp04-l01-f7", front: "When you do not have the number", back: "\"I want to be precise on the numbers, so let me check and come back to you today.\"", concepts: ["sp04.time-buying"] },
    { id: "sp04-l01-f8", front: "Neutral opinion frame", back: "\"My view is that...\" / \"On balance, I think it's the right call.\"", concepts: ["sp04.formulaic-sequence"] },
    { id: "sp04-l01-f9", front: "Contrast chunks", back: "\"That said...\" / \"On the other hand...\" / \"The catch is...\"", concepts: ["sp04.signposting"] },
    { id: "sp04-l01-f10", front: "Back-on-track chunks", back: "\"Coming back to your question...\" / \"So, the point is...\"", concepts: ["sp04.signposting"] },
    { id: "sp04-l01-f11", front: "Closers", back: "\"So, to sum up...\" / \"The bottom line is...\" / \"So my recommendation is...\"", concepts: ["sp04.signposting"] },
  ],
};

export default lesson;
