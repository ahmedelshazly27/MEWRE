import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp08-l03",
  title: "The 30-day plan and the final integrated challenge",
  summary:
    "A 30-day plan that runs the daily routine and the weekly talk through the whole track: a Day 1 baseline, four focus weeks (openings and pausing, structure and phrasing, voice and impromptu answers, talks and presence) and a Day 30 integrated challenge with the baseline prompts re-recorded. If-then plans and a floor version keep it alive; honest expectations (habits take longer than 30 days) keep it going after Day 30.",
  minutes: 45,
  objectives: [
    "You can lay out the 30-day plan from memory: baseline, four focus weeks, final challenge.",
    "You can write if-then plans that attach the routine to cues in your real day.",
    "You can run the five-part final integrated challenge and score it against your Day 1 baseline.",
    "You can say which popular presence tips have weak evidence and leave them out of your system.",
  ],
  concepts: [
    { id: "sp08.thirty-day-plan", name: "The 30-day plan", description: "Day 1 baseline; Week 1 openings and pausing; Week 2 structure and phrasing; Week 3 voice and impromptu answers; Week 4 talks and presence; Day 30 final challenge and re-recorded baseline.", competency: "sp-fluency", related: ["sp08.daily-routine", "sp08.weekly-talk", "sp08.integrated-challenge"] },
    { id: "sp08.implementation-intention", name: "Implementation intention", description: "An if-then plan that links a behaviour to a specific cue ('If I park at the ministry at 06:40, then I start the settle block'). Gollwitzer (1999); reliably increases follow-through.", competency: "sp-fluency", related: ["sp08.habit-formation"] },
    { id: "sp08.habit-formation", name: "Habit formation", description: "Repeating a behaviour in a stable context until it starts automatically. Lally et al. (2010): median 66 days to plateau, range 18 to 254; missing one day did not materially affect progress.", competency: "sp-fluency", related: ["sp08.implementation-intention", "sp08.thirty-day-plan"] },
    { id: "sp08.integrated-challenge", name: "Final integrated challenge", description: "Five recorded parts in one sitting: 30-second introduction, 3-minute BLUF briefing, three unexpected questions (one hostile, one you cannot answer), 2-minute PREP opinion, 1-minute story. Scored against Day 1.", competency: "sp-impromptu", related: ["sp08.thirty-day-plan", "sp08.pre-post"] },
    { id: "sp08.pre-post", name: "Like-for-like comparison", description: "Re-recording the Day 1 prompts on Day 30 under the same conditions, and comparing rates, so the change you see is your progress and not a different task.", competency: "sp-fluency", related: ["sp08.integrated-challenge"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "A plan that becomes a habit",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You are busy and easily pulled away: a tender deadline, a site visit, family occasions, a venture call at night. A practice system that depends on motivation will die in week two. One that is attached to fixed cues in your day, has a floor for bad days and ends in a concrete challenge gives you something you can still be doing in month three, when the change in how you sound in the ministry actually shows.`,
        },
        {
          kind: "md",
          md: md`### The 30 days at a glance

| Days | Focus | Track modules | Daily 4/3/2 frame | Saturday talk |
|---|---|---|---|---|
| **1** | Baseline: three fixed prompts recorded; anxiety rated 1 to 10 before speaking | sp01 | None | Baseline only |
| **2 to 7** | Openings and pausing: say the bottom line in the first sentence, then a silent pause | sp01, sp02 | BLUF | "My work in three minutes" |
| **8 to 14** | Structure and phrasing: PREP, signposts, hedging vs asserting | sp02, sp04 | PREP | An opinion on energy in Kuwait |
| **15 to 21** | Voice and impromptu: pace, stress, pause-then-frame, bridging, "I don't know" said well | sp03, sp05 | BLUF + 3 surprise questions | A briefing with a recommendation, plus questions |
| **22 to 29** | Talks and presence: openings and closings, one story, the 30-second introduction, small talk | sp06, sp07 | Past-Present-Future, What-So what-Now what | A 5-minute talk with a story |
| **30** | Final integrated challenge, then the three baseline prompts again | All | All | The challenge |

### Habits: what the evidence says

- **It takes longer than 30 days.** Lally and colleagues (2010, *European Journal of Social Psychology*) followed 96 people building a daily habit. The median time for the behaviour to reach its plateau of automaticity was **66 days**, with a range of 18 to 254. Treat Day 30 as the end of the first block, not the finish.
- **One missed day does not matter much.** In the same study, missing a single opportunity did not materially affect habit formation. Long gaps do. This is why the floor version exists.
- **If-then plans work.** Gollwitzer (1999, *American Psychologist*) described **implementation intentions**: "If situation X, then I do Y." A later meta-analysis (Gollwitzer and Sheeran, 2006) found a medium-to-large effect on reaching goals. The plan links the routine to a cue so you do not have to decide each day.

### What not to put in your system

| Popular tip | What the evidence says | Use instead |
|---|---|---|
| "Do a power pose for two minutes to raise testosterone and lower cortisol" | The hormonal effects reported by Carney, Cuddy and Yap (2010) failed to replicate (Ranehill et al., 2015); Carney later said she no longer believed the effects are real | Stand comfortably and still; breathe out slowly |
| "Only 7 % of communication is words (7-38-55)" | A misreading of Mehrabian's narrow experiments on single words spoken with inconsistent tone, about feelings | In a briefing, your content and structure carry the message; delivery supports it |
| "Calm down before you speak" | Brooks (2014) found that saying "I am excited" before speaking or singing improved performance compared with trying to calm down | Reappraise arousal: "I am excited", then one long exhale |
| "Memorise the whole talk word for word" | Scripts break when the question changes; the routine trains points, frames and chunks | Memorise the opening, the close and the frame |`,
        },
        {
          kind: "matrix",
          title: "Read your Day 30 result",
          xAxis: ["Lost threads not improved", "Lost threads improved"],
          yAxis: ["Fillers per minute not improved", "Fillers per minute improved"],
          cells: [
            { label: "Smoother, still lost", detail: "Delivery improved, structure did not. Next 30 days: frames and signposts (sp02) every day; one bridge phrase per week." },
            { label: "System working", detail: "Keep the routine; raise difficulty (harder prompts, live questions, real recordings at work)." },
            { label: "Check the system", detail: "Was the routine actually done? Look at the log. If yes, shorten prompts and slow down; if no, fix the cue and the floor first." },
            { label: "Clear but effortful", detail: "Structure improved, retrieval still slow. More phrase-bank recall and 4/3/2; add shadowing time." },
          ],
          caption: "Two numbers from Day 1 and Day 30 tell you what the next 30 days should emphasise.",
        },
      ],
    },
    {
      layer: "applied",
      title: "The final integrated challenge",
      blocks: [
        {
          kind: "md",
          md: md`### The five parts (about 12 minutes of speaking, one sitting)

Ask a friend or colleague to play the audience and fire the questions in Part C. If nobody is available, write ten questions on cards the night before, shuffle them and draw three without looking.

| Part | Situation | Time | Frame | Track skill |
|---|---|---|---|---|
| **A** | A conference networking break: "So, what do you do?" | 30 s | Past-Present-Future | sp07 introduction |
| **B** | Brief your director on a project issue and ask for a decision | 3 min | BLUF | sp02, sp06 |
| **C** | Three unexpected questions: one neutral, one hostile, one you cannot answer | about 1 min each | Pause, then frame | sp05 |
| **D** | "What do you think about...?" on an energy or work topic | 2 min | PREP | sp02, sp04 |
| **E** | A short story at a diwaniya or dinner: something that happened to you | 1 min | What-So what-Now what | sp07 |

Then, without a break, re-record the three Day 1 baseline prompts under the Day 1 conditions.

### Scoring

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| Point in the first sentence (B, D) | Missing | Late or vague | First sentence, clear |
| Signposting (B, D) | None | Some | Number of points announced and followed |
| Pause-then-frame (C) | Started talking at once, with fillers | Paused but no frame | Silent pause, then a frame ("There are two parts to that") |
| Hostile question (C) | Defensive or rambling | Calm but no bridge | Acknowledged, gave facts, bridged to the point |
| "I don't know" (C) | Bluffed or apologised at length | Admitted it | Admitted it, said what you do know, committed to a follow-up |
| Close (B, D, E) | Trailed off ("so, yeah") | A summary | A clear last line or request |

Plus the three numbers: fillers per minute, lost threads, and speech rate, compared with Day 1.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Part A: At a conference break, someone asks: \"So, what do you do?\" (30 seconds)",
              "Part B: Brief your director: the contractor wants a 45-day extension. Recommend what to do and ask for a decision.",
              "Part C (hostile): \"Your last two schedules were wrong. Why should we believe this one?\"",
              "Part C (cannot answer): \"What will this cost the ministry per kilowatt-hour over the plant's life?\"",
              "Part D: What do you think about making all new government buildings install solar panels?",
              "Part E: Tell a one-minute story about something that surprised you when you lived in the Netherlands.",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 90,
          },
          caption: "Rehearse each part here during Week 4, changing the frame to match the part. On Day 30, record the full challenge in one sitting on your phone.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Part C: the hostile question, from defensive to composed",
          given: md`Illustrative. In the challenge, your partner asks: "Your last two schedules were wrong. Why should we believe this one?" Your Day 1 style answer: "Uh, no, actually, that's, that's not fair, because, um, the first one, the contractor, it was not our fault, the, the materials, uh, and the second one was, um, the approval took, basically, it took very long, so, yeah, I think this one is, is better." (defensive, 8 fillers, blames others, no evidence that this schedule is different).`,
          steps: [
            { md: md`**Pause first.** Two seconds of silence and one slow exhale. A silent pause before answering a hard question reads as thought, not weakness (sp01). It also gives your conceptualiser time to choose the point.` },
            { md: md`**Acknowledge without arguing.** "That's a fair question." This takes the heat out and costs you nothing. Do not say "that's not fair": it opens a fight you cannot win in a meeting.` },
            { md: md`**Choose the frame:** two facts that make this schedule different. "Two things are different this time." Signposting tells the listener the answer is short and structured.` },
            { md: md`**Give the facts.** "First, the long-lead equipment is already in Kuwait, so the delivery risk that hit us last time is gone. Second, we added the approval period to the schedule this time, instead of assuming it." (Illustrative facts; in real life use the true ones.)` },
            { md: md`**Bridge and commit.** "So I'm confident in this date, and I'll send you a two-line update every Thursday so you can see it holding." The commitment answers the real concern (trust) better than any argument.` },
            { md: md`**The full answer, about 25 seconds:** "[pause] That's a fair question. Two things are different this time. First, the long-lead equipment is already in Kuwait, so the delivery risk that hit us last time is gone. Second, we've built the approval period into the schedule instead of assuming it. So I'm confident in this date, and I'll send you a two-line update every Thursday so you can see it holding."` },
          ],
          result: md`Same English, completely different impression. The change is the order: pause, acknowledge, frame, facts, commitment. That order is what the 30 days are meant to make automatic, so that in the real meeting you do it without deciding to.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Running it in your real life, and after Day 30",
      blocks: [
        {
          kind: "md",
          md: md`### If-then plans for your week

| If... | Then I... |
|---|---|
| I park at the ministry at 06:40 (Sunday to Thursday) | Start the settle block before getting out of the car |
| I finish Saturday breakfast | Record the weekly talk standing in my study, then review it |
| A day has gone wrong and it is 22:00 | Do the floor version before I open my phone for anything else |
| I have a real briefing, interview or panel this week | Use its likely questions as that week's 4/3/2 prompts |
| I miss two days in a row | Do the floor the next morning, without trying to "catch up" |
| Ramadan or a travel week changes my day | Move the slot (for example after Taraweeh or at the hotel) and keep the floor |

### After Day 30

- **Days 31 to 66:** keep the daily routine and the weekly talk. Change the emphasis using the matrix above. Lally's median of 66 days is a reasonable horizon for the routine to feel automatic.
- **Raise the difficulty:** move prompts from practice to real stakes. Record (with permission) a real rehearsal or video call once a fortnight; volunteer for one short slot at a meeting, panel or diwaniya discussion each month.
- **Monthly check:** one recording reviewed by a trusted listener: "What was my point? Where did you lose me?"`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Treating Day 30 as the end.** The plan is the first block of a habit that needs about two months or more. Schedule Day 31 before Day 30 arrives.
- **Comparing unlike with unlike.** If the Day 30 prompts or conditions differ from Day 1, the comparison means nothing. Re-record the same three prompts, standing, one take.
- **Skipping Part C.** The unexpected questions are the closest thing to your real problem. Practising only prepared talks gives you a false sense of progress.
- **All-or-nothing thinking.** A missed week is not failure; restart with the floor the next morning.
- **Adding myths.** Power poses and the 7-38-55 rule waste your limited minutes. Spend them on speaking out loud.`,
        },
        { kind: "scenario", scenario: "sp08-s1" },
        {
          kind: "checklist",
          title: "Day 30 checklist",
          items: [
            "Day 1 recordings and conditions written down (prompts, standing, one take)",
            "Partner or ten question cards ready for Part C, including one hostile and one you cannot answer",
            "All five parts recorded in one sitting",
            "Three baseline prompts re-recorded under Day 1 conditions",
            "Scoring table filled in; fillers per minute, lost threads and speech rate compared with Day 1",
            "Next 30 days' emphasis chosen from the matrix and Day 31 scheduled",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp08-l03-p1",
            type: "short",
            prompt: md`Prepare your answers for the final challenge, Parts A, B and C. Write: (1) your 30-second introduction for a conference break, word for word; (2) the outline of a 3-minute BLUF briefing to your director on a real type of project issue (bottom line, two or three signposted points, the decision you need, the closing line word for word); (3) your answers to two Part C questions: "Your last schedule was wrong; why trust this one?" and one you cannot answer. Mark where you will pause.`,
            rubric: [
              "The introduction is about 30 seconds (roughly 60 to 80 words), says who he is, what he works on and something that invites a follow-up question; no venture people named.",
              "The briefing opens with the bottom line, announces the number of points, and states the decision needed and by when.",
              "The briefing closes with a specific last line or request, written word for word.",
              "The hostile answer acknowledges without arguing, gives two concrete reasons in a signposted frame, and ends with a commitment.",
              "The 'cannot answer' reply admits the gap plainly, gives what he does know, and commits to a dated follow-up.",
              "Pauses are marked at boundaries (after the bottom line, before the close, before answering), not mid-phrase.",
            ],
            modelAnswer: md`**(1) Introduction:** "I'm a project manager in renewable energy at the Ministry of Electricity, Water and Renewable Energy in Kuwait. I'm an engineer by background, I did my master's in sustainable energy in the Netherlands, and now I work on getting large solar projects built. [pause] What I'm most curious about at the moment is how other countries handle dust on solar plants. What brings you here?"

**(2) Briefing outline:**
- Bottom line: "We need your decision by Wednesday on the contractor's request for a 45-day extension. [pause] My recommendation is to grant 20 days, not 45."
- Signpost: "There are three points."
- First: the delay that is genuinely outside the contractor's control (illustrative: a late grid outage window) and its documented length.
- Second: the part of the delay that is the contractor's own (late design submissions) and why the contract does not support time for it.
- Third: the risk of refusing everything (dispute, slower site work) versus the cost of granting all of it (precedent, summer peak).
- Close, word for word: "[pause] So the one thing I need from you is approval to offer 20 days in writing this week."

**(3a) Hostile:** "[pause] That's a fair question. Two things are different this time. First, the main equipment has already arrived, so the delivery risk is gone. Second, the approval period is now in the schedule instead of assumed. So I'm confident in this date, and I'll send you a short update every Thursday so you can see it holding."

**(3b) Cannot answer** ("What will this cost per kilowatt-hour over the plant's life?"): "[pause] I don't have a lifetime cost per kilowatt-hour I'd stand behind yet. What I can tell you is the capital cost in the bid and the expected annual output. I'll ask the finance team for the levelised cost and send it to you by Sunday."`,
            explanation: md`Parts A to C test the skills that matter most under pressure: a ready opening, structure decided before words, and composure on questions you did not expect. Writing them out once, then drilling them in 4/3/2, is how they become automatic.`,
            concepts: ["sp08.integrated-challenge", "sp08.thirty-day-plan"],
            difficulty: 3,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to your younger brother, who wants to get better at speaking English, how your whole practice system works and why each part is there, in under two minutes.",
          keyPoints: [
            "The bottleneck is speed of formulation under stress, not knowledge of English (Levelt; working memory).",
            "The daily 20 minutes automates chunks, frames and openings through out-loud repetition (4/3/2, phrase recall, shadowing).",
            "The weekly recording gives feedback: fillers per minute, lost threads, speech rate, one fix per week.",
            "The 30-day plan rotates the focus through the track and ends with a challenge compared like for like with Day 1.",
            "If-then cues and a floor version keep the habit alive; habits usually need longer than 30 days.",
          ],
        },
        { kind: "xref", to: "sp07-l01", note: "The 30-second introduction (Part A)." },
        { kind: "xref", to: "sp05-l02", note: "Bridging and 'I don't know' said well (Part C)." },
        { kind: "xref", to: "sp05-l03", note: "Pushback and disagreeing with a senior person." },
        { kind: "xref", to: "sp06-l04", note: "Rehearsal and nerves on the day." },
        { kind: "xref", to: "sp07-l03", note: "Body language without myths." },
        { kind: "sources", refs: ["sp08-r8", "sp08-r9", "sp08-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp08-s1",
      title: "The plan meets real life",
      context: md`You are on Day 18 of the 30-day plan. A tender evaluation deadline has eaten your mornings, and the system is wobbling. Illustrative situation.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`You have missed three days in a row, and Saturday's Week 2 talk felt worse than Week 1 (your log says 4.4 fillers per minute against 4.6, and two lost threads against three). You are tempted to stop until the tender is over. What do you do?`,
          choices: [
            { text: "Pause the plan until the tender is finished, then restart from Day 1.", next: "n2", score: 2, feedback: "A long gap is exactly what breaks habit formation, and restarting from Day 1 throws away 17 days of work." },
            { text: "Check the log rather than your feeling, note that the numbers actually improved slightly, and do the 5-minute floor every morning until the deadline passes.", next: "n2", score: 10, feedback: "Right. The log shows progress your mood did not, and the floor keeps the cue alive. One missed day matters little; a three-week gap matters a lot." },
            { text: "Do a 90-minute session on Friday to make up the missed days.", next: "n2", score: 4, feedback: "Massed practice is weaker than spaced practice, and it does nothing for the daily cue." },
          ],
        },
        n2: {
          md: md`Day 30. You run the integrated challenge and re-record the baseline prompts. Fillers per minute fell from 5.5 to 2.6. Lost threads stayed at 3 per talk. In Part C you answered the hostile question calmly but did not bridge back to your point. What should the next 30 days emphasise?`,
          choices: [
            { text: "More shadowing and pronunciation work.", next: "n3", score: 3, feedback: "Delivery has already improved. The numbers say the remaining problem is structure, not sound." },
            { text: "Structure: a frame and signposts on every daily prompt, one bridge phrase per week in the phrase bank, and Part C style questions three days a week.", next: "n3", score: 10, feedback: "Right. Fillers improved but lost threads did not: the matrix says 'smoother, still lost', which is a structure problem." },
            { text: "Stop the routine: the fillers are fixed.", next: "n3", score: 0, feedback: "Day 30 is the start of a habit, not the end, and the lost threads have not moved." },
          ],
        },
        n3: {
          md: md`Two weeks later, in a real meeting, the undersecretary turns to you without warning: "What is your view on the contractor's claim?" You have not prepared. What do you do in the first five seconds?`,
          choices: [
            { text: "Start answering immediately so there is no silence.", score: 3, feedback: "Starting before you have a point is how the fillers and lost threads begin." },
            { text: "Pause, breathe out, then frame: \"My view is that the claim is partly justified. There are two parts to it.\" Then give the two parts and a recommendation.", score: 10, feedback: "This is the system working: pause, frame, signpost, close. The silence reads as thought, and the frame buys you the time to formulate." },
            { text: "Say you will need to check and come back later.", score: 5, feedback: "Acceptable if you genuinely do not know, but you do have a view. Give it with appropriate hedging and offer the details later." },
          ],
        },
      },
      concepts: ["sp08.thirty-day-plan", "sp08.habit-formation", "sp08.integrated-challenge"],
    },
  ],
  quiz: [
    {
      id: "sp08-l03-q1",
      type: "mcq",
      prompt: "What did Lally and colleagues (2010) find about forming a daily habit?",
      options: [
        "It always takes exactly 21 days",
        "The median time to reach automaticity was about 66 days, with a wide range, and missing a single day did not materially affect it",
        "Missing one day resets progress to zero",
        "Habits form only with rewards",
      ],
      answer: 1,
      explanation: md`Median 66 days, range 18 to 254, in 96 participants. A single missed opportunity did not materially affect progress. The "21 days" figure has no basis in this study.`,
      concepts: ["sp08.habit-formation"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp08-l03-q2",
      type: "mcq",
      prompt: "Which is a well-formed implementation intention?",
      options: [
        "\"I will practise more this month.\"",
        "\"If I park at the ministry at 06:40, then I start the settle block before getting out of the car.\"",
        "\"I am going to become a confident speaker.\"",
        "\"I will practise when I feel motivated.\"",
      ],
      answer: 1,
      explanation: md`An implementation intention links a specific cue (time, place, event) to a specific action. The others are goals or wishes with no cue.`,
      concepts: ["sp08.implementation-intention"],
      difficulty: 1,
    },
    {
      id: "sp08-l03-q3",
      type: "order",
      prompt: "Order the stages of the 30-day plan.",
      items: [
        "Day 1 baseline recordings",
        "Openings and pausing (BLUF)",
        "Structure and phrasing (PREP, signposts)",
        "Voice and impromptu answers",
        "Talks and presence",
        "Final integrated challenge and re-recorded baseline",
      ],
      explanation: md`The order follows the track: first stop the pauses at the start, then structure, then delivery and questions, then whole talks and presence, then measure.`,
      concepts: ["sp08.thirty-day-plan"],
      difficulty: 1,
    },
    {
      id: "sp08-l03-q4",
      type: "multi",
      prompt: "Which belong in your practice system on the evidence? (Select all that apply.)",
      options: [
        "Reappraising nerves as excitement (\"I am excited\")",
        "A slow, long exhale before speaking",
        "A two-minute power pose to change your hormones",
        "Planning on the basis that only 7 % of your message is words",
        "Re-recording the same prompts on Day 30 to compare",
      ],
      answer: [0, 1, 4],
      explanation: md`Brooks (2014) supports reappraisal; slow breathing is a reasonable calming tool. The hormonal effects of power posing did not replicate (Ranehill et al., 2015), and 7-38-55 misreads Mehrabian's narrow experiments.`,
      concepts: ["sp08.thirty-day-plan", "sp08.pre-post"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "sp08-l03-q5",
      type: "numeric",
      prompt: "Your Day 1 baseline averaged 6.0 fillers per minute; Day 30, on the same prompts and conditions, averaged 3.3. What is the percentage reduction?",
      answer: 45,
      tolerance: { abs: 0.5 },
      unit: "%",
      explanation: md`$(6.0 - 3.3)/6.0 = 2.7/6.0 = 0.45$, a 45 % reduction. Valid only because the prompts and conditions match.`,
      concepts: ["sp08.pre-post"],
      difficulty: 1,
    },
    {
      id: "sp08-l03-q6",
      type: "decision",
      prompt: md`On Day 30 you realise you did not write down the Day 1 conditions, and you recorded Day 1 sitting with notes. What do you do?`,
      options: [
        { text: "Record Day 30 standing with three keywords and compare anyway.", score: 0.3, feedback: "Different conditions: any change could come from the conditions, not from you." },
        { text: "Re-record the Day 1 prompts sitting with notes, as on Day 1, for the comparison; then record the challenge under the new standard conditions and use it as the baseline for the next 30 days.", score: 1, feedback: "Right. Match the old conditions for a fair comparison, and start a clean baseline going forward." },
        { text: "Skip the comparison: the challenge score is enough.", score: 0.4, feedback: "You lose the one like-for-like measure of progress over the month." },
      ],
      explanation: md`A comparison is only meaningful when the task and conditions are the same. Fix the record-keeping for the next block.`,
      concepts: ["sp08.pre-post"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp08-l03-f1", front: "The 30-day plan in one line", back: "Day 1 baseline; week 1 openings and pausing; week 2 structure and phrasing; week 3 voice and impromptu; week 4 talks and presence; Day 30 challenge and re-recorded baseline.", concepts: ["sp08.thirty-day-plan"] },
    { id: "sp08-l03-f2", front: "Lally et al. (2010)", back: "Median 66 days to habit automaticity (range 18 to 254). Missing one day did not materially matter.", concepts: ["sp08.habit-formation"] },
    { id: "sp08-l03-f3", front: "Implementation intention (Gollwitzer, 1999)", back: "\"If [cue], then I [action].\" Links the routine to a time, place or event so you do not decide each day.", concepts: ["sp08.implementation-intention"] },
    { id: "sp08-l03-f4", front: "The five parts of the final challenge", back: "A 30-s introduction; B 3-min BLUF briefing; C three unexpected questions (one hostile, one you cannot answer); D 2-min PREP opinion; E 1-min story.", concepts: ["sp08.integrated-challenge"] },
    { id: "sp08-l03-f5", front: "Answering a hostile question: the order", back: "Pause, acknowledge (\"That's a fair question\"), frame (\"Two things are different\"), facts, commitment.", concepts: ["sp08.integrated-challenge"] },
    { id: "sp08-l03-f6", front: "\"I don't know\" said well", back: "\"I don't have a figure I'd stand behind yet. What I can tell you is... I'll send it to you by Sunday.\"", concepts: ["sp08.integrated-challenge"] },
    { id: "sp08-l03-f7", front: "Power posing: what replicated?", back: "The hormonal effects did not replicate (Ranehill et al., 2015). Do not spend practice minutes on it.", concepts: ["sp08.thirty-day-plan"] },
    { id: "sp08-l03-f8", front: "The 7-38-55 rule", back: "A misreading of Mehrabian's experiments on single words and feelings. In a briefing, content and structure carry the message.", concepts: ["sp08.thirty-day-plan"] },
    { id: "sp08-l03-f9", front: "Reappraisal (Brooks, 2014)", back: "Saying \"I am excited\" before performing beat trying to calm down. Pair it with one long exhale.", concepts: ["sp08.thirty-day-plan"] },
    { id: "sp08-l03-f10", front: "Fillers improved, lost threads not: what next?", back: "\"Smoother, still lost\": a structure problem. Frames and signposts on every prompt; one bridge phrase per week.", concepts: ["sp08.pre-post"] },
    { id: "sp08-l03-f11", front: "Valid Day 1 vs Day 30 comparison", back: "Same prompts, same conditions (standing, one take, three keywords), compared as rates.", concepts: ["sp08.pre-post"] },
  ],
};

export default lesson;
