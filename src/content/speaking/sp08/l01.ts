import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp08-l01",
  title: "The 20-minute daily routine",
  summary:
    "Fluency is a skill you automate, not knowledge you add. One fixed 20-minute routine combines what the track has taught: slow breathing and articulation, spaced recall of your phrase bank, shadowing, and Nation's 4/3/2 repetition on a structured prompt, then a 30-second log. Done most days, it moves openings, frames and chunks from effortful to automatic.",
  minutes: 40,
  objectives: [
    "You can explain, with the evidence, why short daily deliberate practice beats occasional long sessions or simply speaking more.",
    "You can run the five blocks of the 20-minute routine from memory, with their timings.",
    "You can run a 4/3/2 round on a work prompt and say why the third round comes out more fluent.",
    "You can write your own weekly prompt rotation and a 5-minute floor version for bad days.",
  ],
  concepts: [
    { id: "sp08.deliberate-practice", name: "Deliberate practice", description: "Effortful practice aimed at a specific weakness, just beyond current ability, with immediate feedback and repetition with refinement (Ericsson, Krampe and Tesch-Römer, 1993). Distinct from simply doing the activity more.", competency: "sp-fluency", related: ["sp08.daily-routine"] },
    { id: "sp08.daily-routine", name: "The 20-minute daily routine", description: "Five fixed blocks: settle and articulate (2 min), phrase bank recall (3 min), shadowing (4 min), 4/3/2 on one structured prompt (9 min), log (2 min).", competency: "sp-fluency", related: ["sp08.four-three-two", "sp08.shadowing", "sp08.phrase-retrieval"] },
    { id: "sp08.four-three-two", name: "4/3/2 repetition", description: "Nation's technique: give the same talk three times in 4, 3 and 2 minutes. Repetition frees attention from deciding what to say, so formulation speeds up and hesitations fall.", competency: "sp-fluency", related: ["sp08.daily-routine"] },
    { id: "sp08.shadowing", name: "Shadowing", description: "Repeating a clear model speaker aloud a fraction of a second behind them, copying rhythm, stress and chunks; trains prosody and automatic chunk production.", competency: "sp-voice", related: ["sp08.daily-routine"] },
    { id: "sp08.phrase-retrieval", name: "Spaced retrieval of chunks", description: "Saying phrase-bank chunks aloud from memory, in your own sentence, on a spaced schedule, so they are retrieved whole under stress instead of built word by word.", competency: "sp-language", related: ["sp08.daily-routine"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why a small daily dose works",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You already know enough English. What fails under stress is speed of formulation: when a director or an investor asks something hard, your attention goes to finding words and the thread drops. Reading about frameworks does not fix that. Saying the same kinds of answers out loud, often, with feedback, does. Twenty minutes a day fits before work or after Isha; seven modules of technique only pay off if they become a habit.`,
        },
        {
          kind: "md",
          md: md`### The mechanism: automate formulation

In **Levelt's model** of speaking (Levelt, *Speaking*, 1989) you **conceptualise** (decide what to say), **formulate** (find words and grammar) and **articulate** (move the mouth). In your first language, formulating and articulating are largely automatic, so attention stays on the message. De Bot (1992) adapted the model for bilinguals: in a second language, formulation is less automatic and competes with the message for the same limited **working memory**. Stress shrinks that capacity further. The result is what you described: pauses in the middle of sentences, restarts, a lost thread.

There are two ways out, and the routine trains both:

1. **Make formulation cheaper.** Ready-made chunks ("The short answer is...", "There are two reasons") are stored and retrieved whole (Wray, *Formulaic Language and the Lexicon*, 2002). Each one you own is a piece of formulation you no longer build under pressure.
2. **Free attention by repetition.** When you say the same content a second and third time, you no longer need to conceptualise it, so the spare attention goes to formulation and delivery. Bygate's task-repetition studies (1996 onwards) and Nation's **4/3/2** technique (Nation, 1989) both report more fluent speech on later repetitions.

### Deliberate practice, honestly

Ericsson, Krampe and Tesch-Römer (1993, *Psychological Review*) studied violinists in Berlin and described **deliberate practice**: effortful work on a specific weakness, slightly beyond current ability, with immediate feedback and repetition. It is not the same as doing the activity: chatting in English for years does not make you fluent under pressure, just as playing casual football does not make you a professional.

Two honest caveats. The "10,000-hour rule" is a popular distortion: Ericsson himself rejected it as a magic number. And a 2014 meta-analysis (Macnamara, Hambrick and Oswald) found that deliberate practice explains a real but modest share of performance differences, varying by domain. Practice is necessary, not magic. For a skill like yours, where the knowledge is already there and the bottleneck is speed of retrieval, it is the right tool.

### Why daily and short

- **Spacing:** the same total practice spread over many days is remembered better than one long block (the spacing effect, reviewed by Cepeda and colleagues, 2006).
- **Retrieval:** recalling a phrase from memory strengthens it more than rereading it (Roediger and Karpicke, 2006).
- **Habit:** a fixed time and place makes the routine automatic; you stop needing willpower to start (lesson 3).`,
        },
        {
          kind: "flow",
          title: "The 20-minute routine",
          steps: [
            { label: "Settle (2 min)", detail: "4 slow breaths, long exhale; lip trills; 6 contrast pairs" },
            { label: "Phrase bank (3 min)", detail: "5 chunks from memory, each in your own sentence" },
            { label: "Shadowing (4 min)", detail: "One 60 to 90 s clip: listen once, shadow twice" },
            { label: "4/3/2 (9 min)", detail: "One prompt, 15 s frame, talk 4, then 3, then 2 min; record the 2" },
            { label: "Log (2 min)", detail: "Fillers in the 2-min take, lost threads, rating 1 to 5, one fix" },
          ],
          caption: "Same order every day. The order matters: body first, then words, then rhythm, then the full answer, then measurement.",
        },
        {
          kind: "md",
          md: md`### What each block trains

| Block | Minutes | Trains | Track module it comes from | Evidence base |
|---|---|---|---|---|
| **Settle:** slow breathing, articulation | 2 | Lower arousal, clear consonants and vowels | sp01, sp03 | Slow-breathing reviews (Zaccaro et al., 2018); articulation is practice, not research claim |
| **Phrase bank recall** | 3 | Chunks retrieved whole | sp04 | Formulaic sequences (Wray, 2002); retrieval practice |
| **Shadowing** | 4 | Rhythm, stress, linking, chunks at native speed | sp03 | Promising but mostly small studies with Japanese learners of English (Kadota, 2019) |
| **4/3/2 on a framed prompt** | 9 | Structure first, then faster formulation | sp02, sp05 | Nation (1989); task repetition (Bygate) |
| **Log** | 2 | Feedback, the core of deliberate practice | sp01 baseline | Ericsson et al. (1993) |

### Weekly prompt rotation (Kuwait week)

| Day | Context | Frame | Example prompt |
|---|---|---|---|
| Sunday | Ministry | BLUF | "Brief your director on where the project stands this week." |
| Monday | Investor or customer | PREP | "Why should a utility trust a young company with plant data?" |
| Tuesday | Opinion | PREP | "Should government projects publish their performance data?" |
| Wednesday | Interview and introductions | Past-Present-Future | "Tell me about yourself." |
| Thursday | Social and story | What-So what-Now what | "Tell a short story about something that surprised you in the Netherlands." |
| Friday | Rest, or the 5-minute floor | Any | Any |
| Saturday | Weekly recorded talk (lesson 2) | Your choice | 3 to 5 minute talk |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Running the routine: a full 4/3/2 round",
      blocks: [
        {
          kind: "md",
          md: md`### The settle block, word for word

1. **Breathe:** in through the nose for about 4 seconds, out through the mouth for about 6. Four times. A longer exhale than inhale is the part that calms (sp01).
2. **Lip trills:** 10 seconds, sliding up and down in pitch.
3. **Contrast pairs** (sp03), each pair twice, slowly then at normal speed: *pack / back*, *pin / bin*, *very / fairy*, *ship / sheep*, *full / fool*, and the cluster words *street, spring, split* (each cluster as one unit, with no extra vowel before or inside it).

### The phrase bank block

Pick five chunks from your bank (sp04), oldest-reviewed first. For each, say a new sentence that uses it about today's work. Examples:

| Instead of... | Say... | Use |
|---|---|---|
| "Uh, so, actually, the thing is..." | "**The short answer is** ..." | Opening any answer |
| "There is many points, first, uh..." | "**There are two reasons.** First... Second..." | Signposting |
| "Uh... uh... (long filled pause)" | "**Let me think about the best way to put that.**" (then a silent pause) | Buying time |
| "I don't know, maybe, I'm not sure..." | "**I don't have that number with me. I'll send it to you by tomorrow.**" | I don't know, said well |
| "So, yeah, that's it, I think." | "**So the one thing I'd ask is...**" | Closing |`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Sunday: your director asks, \"Where are we on the solar project this week?\" Bottom line first, then two reasons.",
              "A contractor's manager asks why the ministry has not yet approved their design submission. Answer calmly.",
              "Your director asks: \"Should we accept the contractor's request for a 30-day extension?\" Give your recommendation.",
              "An investor asks: \"Why are you the right person to build this company?\"",
              "A senior colleague asks at the start of a meeting: \"What do you need from us today?\"",
              "A minister's adviser asks: \"In one minute, what is the biggest risk on this project?\"",
            ],
            frame: "BLUF",
            prep: 15,
            seconds: 120,
          },
          caption: "Use this for the last (2-minute) round of 4/3/2. Run the 4- and 3-minute rounds on the same prompt first, then record this one and count fillers and lost threads.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "From a rambling answer to a clear one, then automatic",
          given: md`Illustrative. Your director stops you in the corridor: "Why is the grid connection late?" Your first, stressed answer, transcribed from a recording: "Uh, so, actually, the, the thing is, um, the contractor, they, I mean, we sent the letter, uh, last, last month, and the, the transmission side, they have, um, how to say, some issues with the, the bay, and so, yeah, it's, it's complicated, basically..." (about 35 seconds, 9 fillers, 4 restarts, no point stated).`,
          steps: [
            { md: md`**Diagnose with Levelt.** The fillers and restarts are not an English problem. You started formulating before you had conceptualised: you were deciding what to say while saying it. Every restart ("the, the", "last, last") is the formulator waiting for the conceptualiser.` },
            { md: md`**Decide the point first (BLUF).** What does the director need? How late, why, and what happens next. Point: "about six weeks late, because the transmission bay is not ready; we have a recovery plan and need one decision from you".` },
            { md: md`**Choose the frame and the signposts.** BLUF with two reasons: "The short answer is... There are two reasons. First... Second... What I need from you is...". Three chunks from your bank carry the whole structure.` },
            { md: md`**Say the clean version.** "The short answer is: about six weeks late. There are two reasons. First, the transmission bay at the substation will not be ready until March. Second, our letter asking for an earlier outage window was sent only last month. What I need from you is a call to the transmission director this week; that could recover three of the six weeks." (about 25 seconds, no fillers, one deliberate pause after "six weeks late".)` },
            { md: md`**Make it automatic with 4/3/2.** Round 1 (4 min): talk it through fully, including background and the recovery plan. Round 2 (3 min): same content, tighter. Round 3 (2 min): the version a director gets. By round 3 you are no longer deciding what to say, so attention goes to pace and pauses. Record round 3.` },
            { md: md`**Log it.** Fillers in round 3: 2. Lost threads: 0. Rating: 4. One fix: "pause after the bottom line instead of rushing into reason one".` },
          ],
          result: md`The improvement came from the order of operations (point, frame, chunks, then words), not from new vocabulary. The repetition is what makes that order happen without thinking next time a real director stops you.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Making it survive a real week",
      blocks: [
        {
          kind: "md",
          md: md`### Where and when

- **Fixed slot:** the same time every day (for example 06:30 before leaving, or straight after you park at the ministry, in the car). The car is private, quiet and already part of your day.
- **Tools:** your phone (voice memo app with transcription if available), earphones, a note with five phrase-bank chunks and the week's prompts. Nothing else.
- **Shadowing sources:** 60 to 90 second clips of clear speakers on topics close to your work: an IEA or IRENA briefing video, a conference keynote, a BBC news report. Change the clip weekly, not daily: repetition of the same model is the point.
- **The floor (5 minutes):** on a bad day do 2 breaths, 2 chunks, and one 60-second framed answer recorded, then log. Never zero.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Reading instead of speaking.** Silent review of phrases feels productive and trains nothing you need. Every block is out loud.
- **New prompt every round.** 4/3/2 only works if the content stays the same across the three rounds.
- **Skipping the log.** Without the count you are practising without feedback, which is not deliberate practice.
- **Polishing a script.** Do not memorise whole answers word for word; memorise the point, the frame and the chunks. Scripts break the moment the question changes.
- **Long weekend sessions to "catch up".** One 90-minute session does less than the same time spread over the week (spacing).
- **Practising only the comfortable prompts.** If ministry answers are your weak spot, they get Sunday and a second slot.`,
        },
        {
          kind: "checklist",
          title: "Daily routine checklist",
          items: [
            "Same time and place as yesterday",
            "Four slow breaths, long exhale; lip trills; contrast pairs",
            "Five chunks said aloud in my own sentences",
            "Shadowed this week's clip twice",
            "4/3/2 on one prompt, same content each round, frame chosen in 15 seconds",
            "Round 3 recorded; fillers and lost threads counted",
            "Rating 1 to 5 and one fix written in the log",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp08-l01-p1",
            type: "short",
            prompt: md`Write your routine for next week. Include: (1) the time and place; (2) the five blocks with minutes adding to 20; (3) one prompt for each practice day, Sunday to Thursday, each tied to a real context in your life (ministry, investors, interview, social) and with a frame; (4) the five phrase-bank chunks you will drill this week; (5) your shadowing clip (type and length); (6) your 5-minute floor version.`,
            rubric: [
              "A specific, fixed time and place that fits his real day (not 'when I have time').",
              "Five blocks in the right order with minutes summing to 20, and 4/3/2 run on one unchanged prompt.",
              "Five weekday prompts, each concrete, tied to a real context, and paired with a sensible frame (BLUF, PREP, Past-Present-Future, What-So what-Now what).",
              "Five useful chunks covering at least opening, signposting, buying time and closing.",
              "A shadowing source of 60 to 90 seconds from a clear speaker, kept for the whole week.",
              "A floor version of about 5 minutes that still includes speaking out loud, recording and logging.",
            ],
            modelAnswer: md`**Time and place:** 06:40 in the car outside the ministry, before going in.

**Blocks:** settle 2, phrase bank 3, shadowing 4, 4/3/2 9, log 2 = 20 minutes.

**Prompts:**
- Sunday (BLUF): "Brief the director: is the PV project on schedule, and what do you need from him?"
- Monday (PREP): "An investor asks why soiling analytics matters in Kuwait."
- Tuesday (PREP): "Your view: should rooftop solar be allowed to export to the grid?"
- Wednesday (Past-Present-Future): "Tell me about yourself" for a conference panel moderator.
- Thursday (What-So what-Now what): "Tell your friends at the diwaniya what you learned from the training in Abu Dhabi."

**Chunks:** "The short answer is...", "There are two reasons", "Let me think about the best way to put that", "I don't have that number with me; I'll send it by tomorrow", "So the one thing I'd ask is...".

**Shadowing:** a 75-second section of an IRENA video briefing on solar costs, same clip all week.

**Floor:** two slow breaths, two chunks aloud, one 60-second BLUF answer to the day's prompt, recorded, fillers counted, one line in the log.`,
            explanation: md`A routine works when it is fixed in time and place, runs in the same order, keeps the content constant across 4/3/2 rounds, and always ends with measurement. The floor version keeps the chain alive on busy days.`,
            concepts: ["sp08.daily-routine", "sp08.four-three-two", "sp08.phrase-retrieval"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend who also stalls in English why saying the same two-minute answer three times in a row, in 4, 3 and 2 minutes, makes him more fluent, using Levelt's three stages.",
          keyPoints: [
            "Speaking has three stages: conceptualise, formulate, articulate (Levelt).",
            "In a second language, formulation is less automatic and competes for working memory with deciding what to say.",
            "On the second and third rounds the content is already decided, so attention is freed for formulation and delivery.",
            "Shrinking the time pushes you to compress and speed up retrieval of chunks.",
            "The gain transfers when the chunks and frames are reused on new prompts, which is why the routine rotates prompts daily but not within a round.",
          ],
        },
        { kind: "xref", to: "sp01-l01", note: "Levelt's model and where second-language speakers stall, in depth." },
        { kind: "xref", to: "sp02-l02", note: "BLUF and PREP, the frames used in the 4/3/2 block." },
        { kind: "xref", to: "sp03-l03", note: "Breath, articulation and shadowing technique for the settle and shadowing blocks." },
        { kind: "xref", to: "sp04-l04", note: "Building the personal phrase bank you drill every day." },
        { kind: "sources", refs: ["sp08-r1", "sp08-r2", "sp08-r3", "sp08-r4", "sp08-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp08-l01-q1",
      type: "mcq",
      prompt: "Why does the third round of a 4/3/2 drill usually come out more fluent than the first?",
      options: [
        "You have learned new vocabulary between rounds",
        "The content is already conceptualised, so attention is freed for formulation and delivery",
        "Speaking faster always reduces fillers",
        "The listener is more patient by the third round",
      ],
      answer: 1,
      explanation: md`In Levelt's terms, repetition removes the conceptualising load. Working memory that was busy deciding what to say goes to finding words and controlling delivery. Nation (1989) and Bygate's task-repetition work describe this effect.`,
      concepts: ["sp08.four-three-two"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp08-l01-q2",
      type: "order",
      prompt: "Put the five blocks of the daily routine in order.",
      items: ["Settle: slow breathing and articulation", "Phrase bank recall aloud", "Shadowing a model clip", "4/3/2 on one framed prompt", "Log fillers, lost threads, rating and one fix"],
      explanation: md`Body first (lower arousal, warm up articulators), then words (chunks), then rhythm (shadowing), then the full answer under time pressure, then measurement.`,
      concepts: ["sp08.daily-routine"],
      difficulty: 1,
    },
    {
      id: "sp08-l01-q3",
      type: "multi",
      prompt: "Which features make practice deliberate in Ericsson's sense? (Select all that apply.)",
      options: [
        "A specific weakness is targeted",
        "Immediate feedback on each attempt",
        "It feels comfortable and easy",
        "Repetition with refinement",
        "Simply accumulating hours of the activity",
      ],
      answer: [0, 1, 3],
      explanation: md`Ericsson, Krampe and Tesch-Römer (1993) describe effortful, targeted practice with feedback and repetition. Comfort and raw hours are not the defining features; years of casual English conversation have not removed your pauses under stress.`,
      concepts: ["sp08.deliberate-practice"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp08-l01-q4",
      type: "decision",
      prompt: md`It is Monday, a site visit ran late, and you have six minutes before a family dinner. What do you do with the routine today?`,
      options: [
        { text: "Skip today and do a double session on Friday.", score: 0.2, feedback: "Massed catch-up sessions are weaker than spaced practice, and skipping weakens the cue that makes the habit automatic." },
        { text: "Do the floor: two breaths, two chunks aloud, one 60-second framed answer recorded, count fillers, one line in the log.", score: 1, feedback: "Right. The floor keeps the habit and still includes speaking, recording and feedback." },
        { text: "Read through your phrase bank silently for six minutes.", score: 0.3, feedback: "Silent review trains recognition, not production. The bottleneck is retrieval while speaking." },
        { text: "Do the 4-minute round of 4/3/2 only, without recording.", score: 0.5, feedback: "Better than nothing, but without the recording and count there is no feedback, and you lose the compression of rounds 2 and 3." },
      ],
      explanation: md`A minimum version that keeps the essential ingredients (out loud, framed, recorded, measured) protects the habit. Lally and colleagues (2010) found that missing a single day did not materially harm habit formation, but long gaps do.`,
      concepts: ["sp08.daily-routine", "sp08.deliberate-practice"],
      difficulty: 2,
    },
    {
      id: "sp08-l01-q5",
      type: "numeric",
      prompt: "You do the full 20-minute routine on 22 days and the 5-minute floor on 5 days of a 30-day month. How many hours of speaking practice is that? (one decimal)",
      answer: 7.75,
      tolerance: { abs: 0.06 },
      unit: "h",
      explanation: md`$22\times20 + 5\times5 = 440 + 25 = 465$ minutes $= 7.75$ h. Under eight hours a month: small enough to keep, and spread over 27 days, which is what makes it effective.`,
      concepts: ["sp08.daily-routine"],
      difficulty: 1,
    },
    {
      id: "sp08-l01-q6",
      type: "mcq",
      prompt: "What is the most honest summary of the evidence on shadowing?",
      options: [
        "Proven to eliminate an accent within weeks",
        "Promising for rhythm, pronunciation and listening, mostly from small studies with Japanese learners of English",
        "Shown to be useless",
        "Only effective for children",
      ],
      answer: 1,
      explanation: md`Kadota (2019) and related studies report benefits, but samples are small and concentrated in one learner group. Use it as a rhythm and chunk drill, not a cure, and remember the aim is clarity, not accent elimination (sp03).`,
      concepts: ["sp08.shadowing"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp08-l01-f1", front: "The five blocks and their minutes", back: "Settle 2, phrase bank 3, shadowing 4, 4/3/2 9, log 2 = 20 minutes.", concepts: ["sp08.daily-routine"] },
    { id: "sp08-l01-f2", front: "Levelt's three stages of speaking", back: "Conceptualise (what to say), formulate (words and grammar), articulate (sounds).", concepts: ["sp08.four-three-two"] },
    { id: "sp08-l01-f3", front: "Why L2 speakers stall under stress", back: "Formulation is less automatic in a second language and competes with the message for limited working memory; stress shrinks that capacity (de Bot, 1992, building on Levelt).", concepts: ["sp08.four-three-two"] },
    { id: "sp08-l01-f4", front: "4/3/2 technique (Nation, 1989)", back: "Same talk three times in 4, 3 and 2 minutes. Later rounds are faster and smoother because the content is already decided.", concepts: ["sp08.four-three-two"] },
    { id: "sp08-l01-f5", front: "Deliberate practice (Ericsson et al., 1993)", back: "Effortful work on a specific weakness, just beyond current ability, with immediate feedback and repetition. Not the same as doing the activity a lot.", concepts: ["sp08.deliberate-practice"] },
    { id: "sp08-l01-f6", front: "The 10,000-hour rule", back: "A popular distortion of Ericsson's work; he rejected it as a magic number. Practice explains a real but modest share of differences (Macnamara et al., 2014).", concepts: ["sp08.deliberate-practice"] },
    { id: "sp08-l01-f7", front: "Settle block breathing", back: "In through the nose about 4 s, out through the mouth about 6 s, four times. The longer exhale is the calming part.", concepts: ["sp08.daily-routine"] },
    { id: "sp08-l01-f8", front: "Shadowing, how", back: "60 to 90 s clip of a clear speaker: listen once, then speak along a fraction of a second behind, twice. Keep the same clip all week.", concepts: ["sp08.shadowing"] },
    { id: "sp08-l01-f9", front: "Phrase bank block, how", back: "Five chunks, oldest-reviewed first, each said aloud in a new sentence about today's work. Retrieval, not rereading.", concepts: ["sp08.phrase-retrieval"] },
    { id: "sp08-l01-f10", front: "Instead of \"Uh, so, actually, the thing is...\" say", back: "\"The short answer is...\"", concepts: ["sp08.phrase-retrieval"] },
    { id: "sp08-l01-f11", front: "The floor version (5 min)", back: "Two breaths, two chunks aloud, one 60-second framed answer recorded, fillers counted, one line logged. Never zero.", concepts: ["sp08.daily-routine"] },
  ],
};

export default lesson;
