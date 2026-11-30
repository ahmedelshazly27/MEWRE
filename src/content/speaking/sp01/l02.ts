import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp01-l02",
  title: "Working memory, stress and the power of chunks",
  summary:
    "Working memory is the small mental desk where you hold the idea, the half-built sentence and the next point. A second language fills that desk faster, and stress shrinks it. Ready-made chunks of language and timed repetition (Nation's 4/3/2) free space on the desk so you can think while you speak.",
  minutes: 40,
  objectives: [
    "You can explain working memory and why a second language and stress both reduce the capacity left for thinking while speaking.",
    "You can describe what attentional control theory says anxiety does to performance.",
    "You can explain why formulaic sequences (chunks) make speech faster and more fluent.",
    "You can run Nation's 4/3/2 drill and measure the change in your speech rate.",
  ],
  concepts: [
    { id: "sp01.working-memory", name: "Working memory", description: "The limited-capacity system that holds and manipulates information for a few seconds while you use it (Baddeley and Hitch; Baddeley). While speaking it holds the message, the sentence under construction and what comes next.", competency: "sp-fluency", related: ["sp01.l2-formulation-load", "sp01.anxiety-attention"] },
    { id: "sp01.anxiety-attention", name: "Anxiety and attentional control", description: "Attentional control theory (Eysenck, Derakshan, Santos and Calvo, 2007): anxiety diverts attention towards threat and worry and weakens executive control, so tasks take more effort and become less efficient, especially demanding ones.", competency: "sp-fluency", related: ["sp01.working-memory"] },
    { id: "sp01.formulaic-sequences", name: "Formulaic sequences (chunks)", description: "Multi-word units stored and retrieved whole (\"the short answer is\", \"on the other hand\", \"let me come back to that\"). Because they skip word-by-word formulation, they cost little working memory and give the speaker time to plan (Pawley and Syder, 1983; Wray, 2002).", competency: "sp-fluency", related: ["sp01.working-memory", "sp01.l2-formulation-load"] },
    { id: "sp01.four-three-two", name: "Nation's 4/3/2 technique", description: "Give the same talk three times to new listeners in 4, then 3, then 2 minutes. Repetition with rising time pressure pushes the content into faster, more fluent retrieval (Maurice, 1983; Nation, 1989).", competency: "sp-fluency", related: ["sp01.task-repetition"] },
    { id: "sp01.task-repetition", name: "Task repetition", description: "Repeating the same or a similar speaking task improves fluency (and often accuracy and complexity) on later performances, because the content is already conceptualised and partly formulated (Bygate).", competency: "sp-fluency", related: ["sp01.four-three-two"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "A small desk that gets smaller under stress",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You notice you are much more fluent with friends over coffee than in a meeting with your director or a minister in the room. Same English, same brain. The difference is how much **working memory** you have left. Once you understand that, the strategy is obvious: stop trying to "speak better" by effort, and instead reduce the load: fewer things to build from scratch, more things pre-built.`,
        },
        {
          kind: "md",
          md: md`### Working memory: the mental desk

**Working memory** is the system that holds a few pieces of information active for a few seconds while you use them. The best known model (Alan Baddeley and Graham Hitch, 1974, later extended by Baddeley in 2000) has a central executive that directs attention, plus stores for sounds and words (the phonological loop) and for images. Its capacity is small: Nelson Cowan (2001) argued for about **four chunks** of information at a time in young adults.

While you speak, that small desk holds:

- the **point** you are trying to make,
- the **sentence** you are building right now,
- the **next point** you plan to make,
- and, if you are anxious, **thoughts about how you sound**.

In your first language, building the sentence takes almost no desk space because formulation is automatic (lesson 1). In English, it takes more. So there is less room for the point and the next point, and the thread drops off the desk.

### What stress does to the desk

Two lines of evidence:

- **Attentional control theory** (Michael Eysenck, Nazanin Derakshan, Rita Santos and Manuel Calvo, 2007): anxiety pulls attention towards threat and worry and weakens the executive control that keeps you on task. Performance often holds up, but it costs much more effort, and on demanding tasks it starts to drop. Speaking a second language in front of a senior person is a demanding task.
- **Neuroscience of stress** (Amy Arnsten, review in *Nature Reviews Neuroscience*, 2009): even mild uncontrollable stress releases high levels of noradrenaline and dopamine in the prefrontal cortex, which weakens the working-memory functions of that region and shifts control to faster, more habitual systems.

That last point is useful: under stress you fall back on **what is habitual**. If your habits are chunks and structures you have drilled, stress pushes you towards them. If your habit is "uhm, basically, the thing is", stress pushes you there.

Language educators have studied this specifically as **foreign language anxiety** (Elaine Horwitz, Michael Horwitz and Joann Cope, 1986; Peter MacIntyre and Robert Gardner in the 1990s): anxiety specific to using a second language, most strongly associated with speaking.`,
        },
        {
          kind: "matrix",
          title: "Load and anxiety: where your fluency goes",
          xAxis: ["Low anxiety", "High anxiety"],
          yAxis: ["Low language load", "High language load"],
          cells: [
            { label: "Fine with friends", detail: "Familiar topic, relaxed. Plenty of desk space. Your natural fluency." },
            { label: "Rehearsed but nervous", detail: "Prepared opening, known topic, senior audience. Usually holds if the content is pre-built." },
            { label: "Hard but recoverable", detail: "New technical topic with a friendly colleague. Slow, some searching, no panic." },
            { label: "The freeze zone", detail: "Unexpected question, new topic, senior or hostile listener. Desk overflows: pauses, lost thread." },
          ],
          caption: "Top-left is load low, anxiety low. You cannot always lower anxiety, but you can always lower load with chunks, structure and preparation. That moves you up out of the freeze zone.",
        },
        {
          kind: "md",
          md: md`### Chunks: language that arrives pre-built

**Andrew Pawley and Frances Syder** (1983) asked how native speakers manage to talk so fluently and so idiomatically. Their answer: a large share of fluent speech is not built word by word but retrieved as **memorised sequences**, ready-made strings like "I see what you mean", "the thing is", "as far as I know". **Alison Wray** (*Formulaic Language and the Lexicon*, Cambridge University Press, 2002) called these **formulaic sequences** and showed how they reduce processing effort.

Why chunks help you, in Levelt's terms: a chunk skips most of the formulator. It is one retrieval, not five. That frees working memory for the conceptualiser, and the time it takes to say the chunk gives you a second or two to plan the next part. Researchers studying L2 fluency (for example, studies of formulaic language and speech rate summarised by Wood, 2010) have found that more fluent learners use more formulaic sequences.

Chunks for the four moments where you most often stall:

| Moment | Instead of... | Say (memorise as one unit) |
|---|---|---|
| Opening an answer | "Yes, so, uhm..." | "The short answer is..." / "In a nutshell..." |
| Announcing structure | "There is many things, so..." | "There are two things I would point to." |
| Moving to the next point | "And also, uh, the other thing..." | "The second point is..." / "On top of that..." |
| Buying time | "Uhm... uhm..." | "Let me think about the best way to put this." |
| Giving an example | "Like, for example, the, uh..." | "To give you a concrete example..." |
| Disagreeing gently | "No, but, uh, actually..." | "I see it slightly differently." |
| Coming back after losing the thread | "Sorry, where was I..." | "So, to come back to the main point..." |
| Closing | "So... yeah. That is it." | "So, in short..." / "That is the main thing." |`,
        },
        {
          kind: "md",
          md: md`### Repetition: the fastest route to automatic speech

**Task repetition** research (Martin Bygate, from the mid-1990s onwards) shows that when learners repeat the same speaking task, later versions are more fluent: the content is already conceptualised and partly formulated, so attention is free for smoother delivery.

**Paul Nation**'s **4/3/2 technique** (Nation, 1989, building on Keith Maurice, 1983) adds time pressure. You give the same talk three times, to a new listener each time (or a new recording), in 4 minutes, then 3, then 2. Because the listener is new, you must give the whole message each time; because the time shrinks, you have to retrieve faster. Studies of 4/3/2 (for example Arevart and Nation, 1991) reported higher speech rates and fewer hesitations in the third delivery.

Speech rate is the simplest number to track:`,
        },
        { kind: "equation", formula: "sp01-speech-rate" },
      ],
    },
    {
      layer: "applied",
      title: "Building with chunks, then repeating under time pressure",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A contractor meeting: from word-by-word to chunk-built",
          given: md`Illustrative. In a progress meeting, the EPC contractor's project manager says the delay is not their fault. You want to push back. Your actual reply:

"Uhm, no, I... I do not think that... because the, the, uh, the schedule that you sent, it was, uhm, the dates were already... they were late, before the, uh, the weather, the dust... so we... we cannot... I mean, we need the, the recovery plan. Yeah."`,
          steps: [
            { md: md`**Diagnose the load.** You are holding three things on the desk at once (the disagreement, the evidence, the request) and building every sentence word by word while also worrying about sounding rude. The desk overflows: 6 fillers, 6 repeats or restarts.` },
            { md: md`**Pick the chunks before you speak.** For a polite pushback you need: a softener ("I see it slightly differently"), an evidence frame ("If you look at..."), and a request frame ("What we need from you is..."). Each is one retrieval.` },
            { md: md`**Hang the content on the chunks.** Softener + one claim. Evidence frame + one fact. Request frame + one action and date.` },
            { md: md`**Say it in short sentences:** "I see it slightly differently. If you look at your own baseline schedule from March, the civil works were already three weeks late before the dust storms started. So what we need from you is a recovery plan, by the end of next week."` },
            { md: md`**Check the result.** About 45 words, no restarts, firm but polite. The chunks took almost no effort, which left you working memory to remember the March schedule and the date.` },
          ],
          result: md`The fix was not better English. It was fewer things to build from scratch. Chunks carried the structure and the tone; your working memory carried the facts.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: measure a 4/3/2 round",
          given: md`Illustrative. You give a talk about your current project three times. A transcript of each recording gives the word counts: 4-minute round, 412 words; 3-minute round, 357 words; 2-minute round, 268 words. Use the speech rate formula.`,
          steps: [
            { md: md`Rate in the 4-minute round: $412 / 4$.` },
            { md: md`$= 103$ words per minute.`, hidden: true, check: { prompt: "Speech rate in the 4-minute round (wpm)", answer: 103, unit: "wpm", tolerance: { abs: 0.5 } } },
            { md: md`Rate in the 2-minute round: $268 / 2$.` },
            { md: md`$= 134$ words per minute.`, hidden: true, check: { prompt: "Speech rate in the 2-minute round (wpm)", answer: 134, unit: "wpm", tolerance: { abs: 0.5 } } },
            { md: md`Change from round 1 to round 3: $(134 - 103) / 103$.` },
            { md: md`$\approx 0.30$, about a **30 % increase**.`, hidden: true, check: { prompt: "Relative increase in speech rate (%)", answer: 30.1, unit: "%", tolerance: { abs: 1 } } },
          ],
          result: md`The rate went up because the same content was retrieved faster, not because you rushed: by the third round the message and many of its phrases had become chunks. Track the rate together with the filler count (lesson 3): a higher rate with more fillers is not progress.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "4/3/2 round 1 (set 4 minutes if you can): describe the project you are working on now, its goal, where it stands and the biggest risk.",
              "4/3/2 round 2: the same project, same content, 3 minutes.",
              "4/3/2 round 3: the same project, same content, 2 minutes.",
              "A contractor says a delay is not their fault. Push back politely using a softener, one piece of evidence and a request.",
              "An investor asks: 'Why are you the right person to build this?'",
            ],
            frame: "PREP",
            prep: 15,
            seconds: 120,
          },
          caption: "For the 4/3/2 rounds, keep the content identical and only compress. Before each answer, choose two chunks from the table to open and to move between points. After the drill, note your filler count for each round.",
        },
      ],
    },
    {
      layer: "field",
      title: "Your personal chunk bank",
      blocks: [
        {
          kind: "md",
          md: md`### Build chunks for the situations you actually face

Generic phrase lists help a little; chunks for your own recurring situations help a lot, because you will say them again and again until they are automatic.

| Situation | Chunks to drill until automatic |
|---|---|
| Briefing your director | "The headline is..." / "Where we are:..." / "What I need from you is..." / "The main risk is..." |
| Answering a minister or senior official | "In short, yes, with one condition." / "The honest answer is..." / "I will confirm the exact figure and come back to you today." |
| Contractor meeting | "I see it slightly differently." / "Let me be clear about what we need." / "Can you walk me through how you got to that date?" |
| Investor or customer meeting | "The problem we solve is..." / "To give you a concrete example..." / "That is a fair challenge." |
| Panel or networking | "What I find interesting about that is..." / "From where I sit at the ministry..." / "I would add one thing." |

Pick five you do not yet say naturally. Say each one aloud ten times today, then use each in a real conversation this week.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Memorising lists without saying them.** A chunk is automatic only after many spoken repetitions. Reading it is not enough.
- **Collecting too many.** Twenty chunks you own beat two hundred you recognise. Start with eight, add more when those come out without effort.
- **Stiff, written-sounding chunks.** "Furthermore, it is pertinent to note..." is a written chunk. Choose ones you have heard people say.
- **Changing the content between 4/3/2 rounds.** The point is to retrieve the same message faster. New content restarts the formulation work.
- **Trying to "be calm" by effort.** Effort uses the same working memory. Reduce the load instead.`,
        },
        {
          kind: "checklist",
          title: "Load-reduction routine before a high-stakes conversation",
          items: [
            "Write the three facts you most need (numbers, dates, names) on one card.",
            "Choose your opening chunk and your closing chunk.",
            "Choose the structure chunk: \"two things\", \"three steps\".",
            "Say the opening aloud twice before you walk in.",
            "If the topic is new to you in English, say the key technical terms aloud once.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp01-l02-p1",
            type: "short",
            prompt: md`Choose one meeting you have in the next two weeks (a director briefing, a contractor meeting, an investor call or a panel). Write: (1) the situation in one line; (2) eight chunks you will use, labelled by function (opening, structure, transition, example, buying time, disagreeing, recovering, closing); (3) a 60-second answer to the question you most expect, built on at least four of those chunks, with the chunks in bold.`,
            rubric: [
              "The situation is specific and real (who, what, when).",
              "Eight chunks are given, covering at least six different functions, and each sounds natural when spoken.",
              "The answer uses at least four of the chunks, marked in bold, and each chunk does a structural job.",
              "The answer has a clear bottom line in the first sentence and short sentences after it.",
              "Facts in the answer are concrete (numbers, dates or names, labelled illustrative if needed).",
              "The answer fits in about 60 seconds (roughly 120 to 160 words or fewer).",
            ],
            modelAnswer: md`**Situation:** monthly progress meeting with my director next Sunday; the expected question is "Why is the project behind?"

**Chunks:** opening: "The headline is..."; structure: "There are two reasons."; transition: "The second reason is..."; example: "To give you a concrete example..."; buying time: "Let me think about the best way to put this."; disagreeing: "I see it slightly differently."; recovering: "So, to come back to the main point..."; closing: "What I need from you is..."

**Answer (illustrative):** "**The headline is** that we are about four weeks behind, and we can recover two of them. **There are two reasons.** The first is the land allocation for the substation, which is still with the planning team. **The second reason is** that the contractor's design submissions have come back twice with the same comments. **To give you a concrete example**, the cable sizing was rejected in March and resubmitted unchanged in April. I have asked them for a recovery plan by Thursday. **What I need from you is** a call to the planning team about the land. With that, we can be back to two weeks behind by the end of next month."`,
            explanation: md`The chunks carry the structure and the tone, so your working memory is free for the facts. Drill these eight aloud before the meeting.`,
            concepts: ["sp01.formulaic-sequences", "sp01.working-memory"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp01-r3", "sp01-r4", "sp01-r2"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp01-l02-q1",
      type: "mcq",
      prompt: "Why do you speak more fluently with friends than in front of a senior official, with the same English?",
      options: [
        "Your vocabulary shrinks under stress",
        "Anxiety takes up working memory and weakens attentional control, leaving less capacity for planning and formulating",
        "Officials speak faster",
        "Fluency depends only on the topic",
      ],
      answer: 1,
      explanation: md`Attentional control theory (Eysenck and colleagues, 2007) and stress research (Arnsten, 2009) both point to reduced executive and working-memory capacity under anxiety. Your knowledge is the same; your spare capacity is not.`,
      concepts: ["sp01.working-memory", "sp01.anxiety-attention"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp01-l02-q2",
      type: "multi",
      prompt: "Which are good reasons that chunks (formulaic sequences) improve fluency? (Select all that apply.)",
      options: [
        "They are retrieved as one unit, skipping word-by-word formulation",
        "They free working memory for deciding what to say",
        "Saying them gives you a second or two to plan the next part",
        "They make your vocabulary sound more advanced",
        "Under stress, people fall back on habitual responses, so drilled chunks are what comes out",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Chunks reduce formulation load and buy planning time; under stress habitual responses dominate (Arnsten, 2009), so drilled chunks help. Sounding advanced is not the point; natural, common chunks are best.`,
      concepts: ["sp01.formulaic-sequences", "sp01.anxiety-attention"],
      difficulty: 2,
    },
    {
      id: "sp01-l02-q3",
      type: "numeric",
      prompt: md`In a 3-minute 4/3/2 round you say 351 words. What is your speech rate in words per minute?`,
      answer: 117,
      tolerance: { abs: 0.5 },
      unit: "wpm",
      explanation: md`$351 / 3 = 117$ wpm.`,
      concepts: ["sp01.four-three-two"],
      difficulty: 1,
    },
    {
      id: "sp01-l02-q4",
      type: "order",
      prompt: "Order the steps of Nation's 4/3/2 technique.",
      items: [
        "Choose a topic you know and plan the content once",
        "Give the talk to a new listener (or recording) in 4 minutes",
        "Give the same content to a new listener in 3 minutes",
        "Give the same content to a new listener in 2 minutes",
        "Compare speech rate and fillers across the rounds",
      ],
      explanation: md`Same content, new listener, shrinking time. The comparison at the end turns the drill into measurable progress.`,
      concepts: ["sp01.four-three-two"],
      difficulty: 1,
    },
    {
      id: "sp01-l02-q5",
      type: "decision",
      prompt: md`Tomorrow you brief a deputy minister on a topic that is new to you in English. You have 30 minutes tonight. What is the best use of the time?`,
      options: [
        { text: "Read more background documents so you know more.", score: 0.3, feedback: "More knowledge does not reduce speaking load. You probably know enough already." },
        { text: "Decide your bottom line and three points, choose opening and closing chunks, say the key technical terms aloud, and run the answer aloud two or three times with shrinking time.", score: 1, feedback: "Right: you reduce formulation load (chunks, rehearsed terms) and conceptualising load (decided structure), and task repetition makes it more automatic." },
        { text: "Write a full script and memorise it word for word.", score: 0.4, feedback: "A full script is brittle: one interruption and you lose your place. Memorise the opening and the structure, not every word." },
        { text: "Relax and do nothing, so you are fresh.", score: 0.2, feedback: "Rest helps, but a little spoken rehearsal moves you much further out of the freeze zone." },
      ],
      explanation: md`You cannot add working memory overnight; you can reduce the load. Structure plus chunks plus spoken repetition does that.`,
      concepts: ["sp01.task-repetition", "sp01.formulaic-sequences", "sp01.working-memory"],
      difficulty: 2,
    },
    {
      id: "sp01-l02-q6",
      type: "mcq",
      prompt: "According to attentional control theory, what does anxiety mainly do to task performance?",
      options: [
        "It always makes performance worse on every task",
        "It reduces processing efficiency (more effort for the same result) and can reduce effectiveness on demanding tasks",
        "It improves working memory",
        "It affects only physical tasks",
      ],
      answer: 1,
      explanation: md`Eysenck and colleagues distinguish efficiency (effort per result) from effectiveness (quality of the result). Anxiety hurts efficiency first; on demanding tasks such as L2 speaking under pressure, effectiveness also suffers.`,
      concepts: ["sp01.anxiety-attention"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp01-l02-f1", front: "Working memory", back: "The small, short-lived mental desk that holds the information you are using right now. Capacity about four chunks (Cowan).", concepts: ["sp01.working-memory"] },
    { id: "sp01-l02-f2", front: "What sits on your desk while you speak?", back: "The point, the sentence being built, the next point, and (if anxious) worry about how you sound.", concepts: ["sp01.working-memory"] },
    { id: "sp01-l02-f3", front: "Attentional control theory in one line", back: "Anxiety diverts attention to worry and weakens executive control: more effort for the same result, and worse results on demanding tasks.", concepts: ["sp01.anxiety-attention"] },
    { id: "sp01-l02-f4", front: "Under stress you fall back on...", back: "Habitual responses (Arnsten, 2009). So drill the chunks you want to come out.", concepts: ["sp01.anxiety-attention", "sp01.formulaic-sequences"] },
    { id: "sp01-l02-f5", front: "Formulaic sequence (chunk)", back: "A multi-word unit stored and retrieved whole: \"the short answer is\". One retrieval instead of five (Pawley and Syder; Wray).", concepts: ["sp01.formulaic-sequences"] },
    { id: "sp01-l02-f6", front: "Say instead of \"And also, uh, the other thing...\"", back: "\"The second point is...\" or \"On top of that...\"", concepts: ["sp01.formulaic-sequences"] },
    { id: "sp01-l02-f7", front: "Recovering a lost thread", back: "\"So, to come back to the main point...\"", concepts: ["sp01.formulaic-sequences"] },
    { id: "sp01-l02-f8", front: "Nation's 4/3/2", back: "Same talk, new listener each time, in 4, then 3, then 2 minutes. Builds speed and cuts hesitation.", concepts: ["sp01.four-three-two"] },
    { id: "sp01-l02-f9", front: "Speech rate formula", back: md`Words per minute $= N_w / t$ (words divided by minutes).`, concepts: ["sp01.four-three-two"] },
    { id: "sp01-l02-f10", front: "Why does task repetition improve fluency?", back: "The content is already conceptualised and partly formulated, so attention is free for smoother delivery (Bygate).", concepts: ["sp01.task-repetition"] },
  ],
};

export default lesson;
