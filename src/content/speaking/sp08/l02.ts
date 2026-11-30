import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp08-l02",
  title: "The weekly recorded talk and how to track progress",
  summary:
    "Once a week you record a 3 to 5 minute talk and review it in three passes: as the audience, as a counter (fillers, mid-clause pauses, lost threads, restarts) and as an editor (point, signposts, close). Three numbers and one self-rating go into a log, and you choose exactly one fix for next week. Trends, not single scores, tell you whether the system works.",
  minutes: 40,
  objectives: [
    "You can record a weekly talk under realistic conditions and review it in three passes in about 15 minutes.",
    "You can compute fillers per minute and speech rate from a recording and its transcript.",
    "You can tell a lost thread, a restart and a well-placed silent pause apart on playback.",
    "You can keep a progress log and choose one fix per week from it.",
  ],
  concepts: [
    { id: "sp08.weekly-talk", name: "Weekly recorded talk", description: "A 3 to 5 minute talk on a planned topic, recorded once a week in one take under light pressure (standing, timer, no notes beyond three keywords), used as the weekly measurement point.", competency: "sp-presenting", related: ["sp08.three-pass-review"] },
    { id: "sp08.three-pass-review", name: "Three-pass review", description: "Pass 1: watch as the audience and rate. Pass 2: listen and count fillers, mid-clause pauses, restarts and lost threads. Pass 3: read the transcript for point, signposts and close. Then choose one fix.", competency: "sp-presenting", related: ["sp08.weekly-talk", "sp08.fillers-per-minute", "sp08.lost-thread"] },
    { id: "sp08.fillers-per-minute", name: "Fillers per minute", description: "Number of filled pauses and filler words (um, uh, er, you know, basically, like, yaani) divided by speaking time in minutes. A rate, so talks of different lengths can be compared.", competency: "sp-fluency", related: ["sp08.three-pass-review"] },
    { id: "sp08.lost-thread", name: "Lost thread", description: "A moment where you abandon a sentence or idea without finishing it, or forget where you were going, and the listener cannot follow the link back to your point. Counted per talk.", competency: "sp-fluency", related: ["sp08.three-pass-review"] },
    { id: "sp08.progress-log", name: "Progress log", description: "One row per recording: date, prompt, fillers per minute, lost threads, speech rate, self-ratings (clarity, fluency, presence) and the one fix chosen. Read as a trend over weeks.", competency: "sp-fluency", related: ["sp08.fillers-per-minute", "sp08.lost-thread"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What to measure, and why these numbers",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You cannot hear your own pauses while you speak: your attention is on the message. That is why your feeling after a meeting ("I sounded terrible") is a poor guide, in both directions. A weekly recording and three numbers tell you what is really changing, keep you motivated when progress is slow, and show you the one thing to fix before your next director briefing or investor call.`,
        },
        {
          kind: "md",
          md: md`### Three kinds of fluency

Segalowitz (*Cognitive Bases of Second Language Fluency*, 2010) separates **cognitive fluency** (how efficiently you plan and retrieve), **utterance fluency** (what can be measured in the recording) and **perceived fluency** (what listeners judge). You train the first, measure the second, and care about the third. Researchers split utterance fluency into three dimensions (Tavakoli and Skehan, 2005):

| Dimension | What it is | What you count |
|---|---|---|
| **Speed** | How fast you produce speech | Speech rate, words per minute |
| **Breakdown** | Where and how often you stop | Fillers per minute; silent pauses in the middle of clauses |
| **Repair** | How often you go back | Restarts, repetitions ("the, the"), self-corrections |

To these add one number that matters most for you: **lost threads**, moments where the listener loses the link to your point.

### Not every pause is a problem

- **Where you pause matters more than how often.** Tavakoli (2011, *ELT Journal*) found that second-language speakers tend to pause more in the middle of clauses, while native speakers pause more at clause boundaries. A silent pause at a boundary ("The short answer is: [pause] six weeks.") sounds composed. The same pause in the middle of a phrase ("the [pause] transmission [pause] bay") sounds like searching.
- **Fillers are normal in moderation.** Clark and Fox Tree (2002, *Cognition*) argue that "uh" and "um" are used by speakers to signal an upcoming delay. Native speakers use them too. The target is not zero; it is fewer **clusters** ("uh, so, um, actually") and more clean silent pauses at boundaries.
- **Your own filler words count.** Many Arabic speakers carry "yaani" into English, and many people lean on "basically", "actually", "you know" or "like". Listen for yours and add them to the tally.`,
        },
        { kind: "equation", formula: "sp08-fillers-per-minute" },
        { kind: "equation", formula: "sp08-speech-rate" },
        {
          kind: "callout",
          tone: "unverified",
          title: "Speech-rate targets",
          md: md`You will see presentation speed ranges quoted such as "about 120 to 160 words per minute". These figures vary by source and method, and I could not tie them to one authoritative study. Do not chase a number. Use your own clearest recording as the reference, and watch for two patterns: rushing when nervous (rate jumps and mid-clause pauses rise together) and dragging when searching for words (rate drops and fillers rise).`,
        },
        {
          kind: "flow",
          title: "The weekly review (about 15 minutes)",
          steps: [
            { label: "Record (5 min)", detail: "One take, standing, timer on, three keywords only" },
            { label: "Pass 1: audience", detail: "Watch once without stopping; rate clarity, fluency, presence 1 to 5" },
            { label: "Pass 2: counter", detail: "Audio only; tally fillers, mid-clause pauses, restarts, lost threads" },
            { label: "Pass 3: editor", detail: "Transcript: point in first 20 s? signposts? a real close?" },
            { label: "One fix", detail: "The single change with the biggest effect next week" },
            { label: "Log", detail: "One row: numbers, ratings, fix" },
          ],
          caption: "Optional fourth pass: video with the sound off, for posture, gestures and looking at the lens (sp07).",
        },
        {
          kind: "chart",
          chart: "line",
          title: "Illustrative progress over a 30-day plan",
          xKey: "week",
          xLabel: "Recording",
          yLabel: "Count",
          series: [
            { key: "fpm", label: "Fillers per minute" },
            { key: "lost", label: "Lost threads per talk" },
          ],
          data: [
            { week: "Day 1", fpm: 5.5, lost: 4 },
            { week: "Week 1", fpm: 4.6, lost: 3 },
            { week: "Week 2", fpm: 3.8, lost: 3 },
            { week: "Week 3", fpm: 3.1, lost: 2 },
            { week: "Day 30", fpm: 2.2, lost: 1 },
          ],
          caption: "Illustrative numbers, not data from a study. Expect a noisy line: a hard topic or a bad night's sleep will push one week up. Judge the trend over three or four recordings.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Reviewing a recording, step by step",
      blocks: [
        {
          kind: "md",
          md: md`### The weekly talk topics for the 30 days

| Week | Topic | Frame | Length |
|---|---|---|---|
| Day 1 (baseline) | Three fixed prompts you will repeat on Day 30 (lesson 3) | Your choice | 3 x 2 min |
| 1 | "My work in three minutes" for a conference panel | Past-Present-Future | 3 min |
| 2 | Your view on one energy question in Kuwait | PREP | 3 to 4 min |
| 3 | A briefing with a recommendation to a director | BLUF | 4 min |
| 4 | A talk with one story (situation, complication, resolution) | SCQA | 5 min |

**Recording conditions** (keep them the same every week, or the numbers are not comparable): stand up, phone at eye level, timer visible, only three keywords on a card, one take. If you stop, keep going: real meetings have no restart button.

### The log

| Date | Prompt | Minutes | Fillers/min | Mid-clause pauses | Lost threads | wpm | Clarity | Fluency | Presence | One fix |
|---|---|---|---|---|---|---|---|---|---|---|
| (each week) | | | | | | | 1 to 5 | 1 to 5 | 1 to 5 | |

**Rating anchors:** 1 = I lost the audience; 3 = clear but effortful; 5 = I would be happy for my director to watch this.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Week 1 talk: \"My work in three minutes\" for a conference panel moderator: where you started, what you do now, where it is going.",
              "Week 2 talk: Should Kuwait's government buildings be required to install rooftop solar? Take a position.",
              "Week 3 talk: Brief your director on a project risk and recommend one action.",
              "Week 4 talk: Tell the story of a project problem you solved: the situation, what went wrong, how it ended.",
              "Baseline prompt: \"Tell me about yourself.\"",
              "Baseline prompt: \"What is the biggest challenge for renewable energy in Kuwait?\"",
            ],
            frame: "Past-Present-Future",
            prep: 30,
            seconds: 180,
          },
          caption: "Use the widget's counters for a quick weekly take; for the full review, record on your phone so you can transcribe and replay.",
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Computing the numbers from a recording",
          given: md`Your Week 1 recording ran 4 minutes. The phone transcript has 488 words. On the audio pass you tallied 22 fillers (9 "uh", 6 "um", 4 "basically", 3 "yaani"), 7 mid-clause silent pauses, 5 restarts and 3 lost threads. On Day 30 your talk ran 5 minutes, 640 words, 11 fillers.`,
          steps: [
            { md: md`**Week 1 fillers per minute:** $F = n_f/t = 22/4$.` },
            { md: md`$F = 5.5$ fillers per minute.`, hidden: true, check: { prompt: "Week 1 fillers per minute", answer: 5.5, unit: "per min", tolerance: { abs: 0.05 } } },
            { md: md`**Week 1 speech rate:** $R = W/t = 488/4$.` },
            { md: md`$R = 122$ words per minute.`, hidden: true, check: { prompt: "Week 1 speech rate (wpm)", answer: 122, unit: "wpm", tolerance: { abs: 0.5 } } },
            { md: md`**Day 30 fillers per minute:** $11/5$.` },
            { md: md`$F = 2.2$ per minute.`, hidden: true, check: { prompt: "Day 30 fillers per minute", answer: 2.2, unit: "per min", tolerance: { abs: 0.05 } } },
            { md: md`**Reduction:** $(5.5 - 2.2)/5.5$.` },
            { md: md`$= 0.60$, a 60 % fall in fillers per minute, on a longer talk.`, hidden: true, check: { prompt: "Reduction in fillers per minute (%)", answer: 60, unit: "%", tolerance: { abs: 0.5 } } },
          ],
          result: md`Raw counts would have misled you: 11 fillers in 5 minutes against 22 in 4 is not "half"; it is a 60 % fall in the rate. Always compare rates. Note too that speech rate barely changed (122 to 128 wpm): you did not get more fluent by rushing, you got more fluent by pausing in better places.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "From a lost thread to a clean passage",
          given: md`From the Week 2 transcript (PREP, opinion on rooftop solar). Fillers marked. "So I think, uh, rooftop solar is, um, good for Kuwait because, basically, the, the peak demand is in summer, and, um, actually in the Netherlands we had, uh, the net metering, which, which is, uh... yeah, it was quite popular, and, um, so... where was I. Yes, so the government should, uh, do it." (about 30 seconds: 8 fillers, 2 restarts, 1 lost thread at "where was I".)`,
          steps: [
            { md: md`**Pass 1 (audience):** Was the point clear? Only at the very end, and weakly ("should do it"). Clarity 2.` },
            { md: md`**Pass 2 (counter):** 8 fillers in 30 seconds is 16 per minute: a cluster. The lost thread happened when a second idea (the Dutch example) started before the first (the summer peak) was finished. That is the classic pattern: an example with no bridge back.` },
            { md: md`**Pass 3 (editor):** PREP needs Point, Reason, Example, Point. Here the point came last, the reason was half-said, and the example had no link to Kuwait. Rewrite the skeleton first: P "government buildings should install rooftop solar"; R "it produces most when Kuwait's demand peaks"; E "the Dutch case, as evidence people adopt it when the rules are simple"; P "so start with government buildings, where the state controls the roof".` },
            { md: md`**Add the signposts and bridges:** "My view is...", "The main reason is...", "To give you an example...", "The lesson for Kuwait is...", "So my point is...". The bridge "The lesson for Kuwait is" is what prevents the lost thread: it returns the example to the point.` },
            { md: md`**The clean version:** "My view is that government buildings should be required to install rooftop solar. The main reason is timing: solar produces most around midday in summer, when Kuwait's demand is high. To give you an example, in the Netherlands rooftop solar spread quickly once the rules for selling power back to the grid were simple. The lesson for Kuwait is to start where the state already controls the roof. So my point is: begin with government buildings, and make the rules simple." (about 30 seconds; deliberate pauses after "My view is" and before "So my point is".)` },
            { md: md`**Choose one fix for next week:** "Every example ends with a bridge back: 'The lesson for... is'." Not five fixes: one.` },
          ],
          result: md`The lost thread was a structure problem, not a language problem. The review found it, PREP plus one bridge phrase fixed it, and the one-fix rule turns it into next week's focus. Check facts before you use them in a real talk: the Dutch example is described here only in general terms.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Keeping the review honest and short",
      blocks: [
        {
          kind: "md",
          md: md`### Practical setup

- **Recording:** your phone's voice memo or camera app; many phones and apps can produce an automatic transcript. Check it against the audio: automatic transcripts often drop fillers, so count fillers from the audio, words from the transcript.
- **Hearing your own voice:** it will sound strange. When you speak you hear yourself partly through the bones of your skull, which adds lower frequencies; the recording is how other people hear you. The discomfort fades after a few weeks.
- **A second listener, monthly:** once a month, ask one trusted person (a colleague, a friend from your MSc) to watch a talk and answer two questions only: "What was my point?" and "Where did you lose me?". That is your perceived-fluency check.
- **Real-world recordings:** with permission, record yourself in a real video call or rehearsal occasionally. Practice numbers are always better than real ones; the gap tells you how much stress still costs you.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Fixing everything at once.** Six fixes means none get automated. One per week.
- **Changing conditions.** Sitting one week and standing the next, or a 2-minute talk against a 5-minute one, makes counts incomparable. Keep conditions fixed and always use rates.
- **Chasing zero fillers.** That produces stiff, slow speech. Aim for fewer clusters and pauses moved to boundaries.
- **Deleting bad takes.** The bad weeks are data. Keep every recording until Day 30 so you can compare Day 1 and Day 30 directly.
- **Reviewing for an hour.** Fifteen minutes is enough. Longer reviews turn into self-criticism and you will stop doing them.
- **Judging by mood.** "I felt awful" is not a measurement. Look at the log.`,
        },
        {
          kind: "checklist",
          title: "Weekly review checklist",
          items: [
            "Same conditions as last week: standing, timer, three keywords, one take",
            "Pass 1: rated clarity, fluency and presence 1 to 5 before analysing",
            "Pass 2: tallied fillers, mid-clause pauses, restarts and lost threads from the audio",
            "Pass 3: point stated in the first 20 seconds? signposts? a real close?",
            "Computed fillers per minute and words per minute",
            "Chose exactly one fix and wrote it into next week's daily prompts",
            "Logged one row and kept the recording",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp08-l02-p1",
            type: "short",
            prompt: md`Here is a 1-minute excerpt from a recorded talk (a briefing to a director): "Uh, good morning. So, um, today I want to, uh, talk about the, the inverter issue. Basically, the, the contractor, they supplied, um, inverters which, which are, uh, not exactly the, the specification, and, um, yaani, we found that in the, the factory test, and so, um, actually there is also the, the delivery problem, the ship is, uh... sorry. So we need to decide something." Review it as in this lesson: (1) count the fillers and give fillers per minute; (2) name the restarts and the lost thread; (3) rewrite it as a 30-second BLUF opening; (4) choose the one fix for next week and say how you will drill it daily.`,
            rubric: [
              "Fillers counted correctly or near enough (11: uh x4, um x4, basically, yaani, actually) and expressed as a rate per minute.",
              "Identifies the restarts (repeated 'the, the', 'which, which') and the lost thread (the delivery problem started and abandoned at 'the ship is... sorry').",
              "The rewrite states the bottom line first, signposts two issues, and ends with a clear decision request.",
              "The rewrite is about 30 seconds, uses short sentences and puts any pause at a boundary.",
              "One fix only, specific and tied to a daily drill (for example, a 4/3/2 prompt or a phrase-bank chunk).",
            ],
            modelAnswer: md`**(1) Fillers:** uh x4, um x4, basically, yaani, actually = 11 in 1 minute, **11 per minute**: a heavy cluster rate, much of it in the first ten seconds.

**(2) Restarts:** "the, the" (five times), "which, which". **Lost thread:** "there is also the delivery problem, the ship is... sorry" is a second issue opened before the first was finished and never closed; the talk ends with "we need to decide something" and no decision named.

**(3) BLUF rewrite:** "Good morning. The bottom line: we need your decision this week on whether to accept the inverters as supplied. There are two issues. First, the factory test showed the inverters do not fully meet the specification. Second, the shipment is delayed, so rejecting them would add further weeks. My recommendation is to reject them and hold the contractor to the specification, and I will bring the schedule impact to you on Thursday."

**(4) One fix:** "Never open a second issue until the first one is finished: say 'There are two issues' up front." Daily drill: every Sunday-to-Thursday prompt this week is answered with "There are two issues. First... Second..." in the 4/3/2 block, and "There are two issues" goes into the phrase bank.`,
            explanation: md`The fastest gains usually come from structure (announcing the number of points) rather than from vocabulary. The review should end with one fix that is drilled every day of the following week.`,
            concepts: ["sp08.three-pass-review", "sp08.fillers-per-minute", "sp08.lost-thread"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "sp01-l03", note: "Fillers, silent pauses and what listeners actually hear." },
        { kind: "xref", to: "sp01-l04", note: "Your original baseline self-assessment." },
        { kind: "xref", to: "sp03-l01", note: "Pace and the deliberate pause, for reading your speech rate." },
        { kind: "sources", refs: ["sp08-r6", "sp08-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp08-l02-q1",
      type: "numeric",
      prompt: "A 3-minute recording contains 15 fillers. What is the filler rate?",
      answer: 5,
      tolerance: { abs: 0.05 },
      unit: "per min",
      explanation: md`$F = n_f/t = 15/3 = 5$ fillers per minute.`,
      concepts: ["sp08.fillers-per-minute"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp08-l02-q2",
      type: "numeric",
      prompt: "A 3.5-minute talk has a 420-word transcript. What is the speech rate?",
      answer: 120,
      tolerance: { abs: 0.5 },
      unit: "wpm",
      explanation: md`$R = W/t = 420/3.5 = 120$ words per minute.`,
      concepts: ["sp08.fillers-per-minute"],
      difficulty: 1,
    },
    {
      id: "sp08-l02-q3",
      type: "mcq",
      prompt: "Which of these is a lost thread?",
      options: [
        "A one-second silent pause after \"The short answer is:\"",
        "Starting an example, never connecting it back to the point, and ending with \"where was I\"",
        "Saying \"um\" once before a technical term",
        "Speaking at 115 words per minute",
      ],
      answer: 1,
      explanation: md`A lost thread is a broken link between what you are saying and your point. The silent pause at a boundary is good delivery; a single filler is normal; speech rate is a separate measure.`,
      concepts: ["sp08.lost-thread"],
      difficulty: 1,
    },
    {
      id: "sp08-l02-q4",
      type: "mcq",
      prompt: "According to Tavakoli (2011), what most distinguishes second-language from native pausing?",
      options: [
        "L2 speakers never pause at clause boundaries",
        "L2 speakers pause more in the middle of clauses; native speakers pause more at boundaries",
        "Native speakers do not use filled pauses",
        "L2 speakers pause less but speak faster",
      ],
      answer: 1,
      explanation: md`Location matters. The practical goal is to move your pauses to the boundaries ("The short answer is: [pause] six weeks"), where they sound deliberate.`,
      concepts: ["sp08.three-pass-review"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "sp08-l02-q5",
      type: "multi",
      prompt: "In pass 2 (the counting pass), which do you tally? (Select all that apply.)",
      options: [
        "Fillers, including your own words such as \"basically\" or \"yaani\"",
        "Silent pauses in the middle of clauses",
        "Restarts and repetitions",
        "Lost threads",
        "Whether your slides were well designed",
      ],
      answer: [0, 1, 2, 3],
      explanation: md`Pass 2 measures breakdown and repair fluency plus lost threads. Structure is checked in pass 3; slides are outside the talk recording review.`,
      concepts: ["sp08.three-pass-review"],
      difficulty: 1,
    },
    {
      id: "sp08-l02-q6",
      type: "decision",
      prompt: md`Your Week 2 review finds: 4.1 fillers per minute (down from 4.6), two lost threads, a weak close, rushing in the first 30 seconds, looking down at the card, and "basically" used eight times. What do you do for Week 3?`,
      options: [
        { text: "Write all six as goals and work on them together.", score: 0.2, feedback: "Too many targets; none will become automatic in a week." },
        { text: "Pick the one with the biggest effect on the listener (the lost threads, a structure issue), drill a bridge phrase daily, and log the rest without acting on them yet.", score: 1, feedback: "Right. Lost threads hurt perceived fluency most, and one structural fix often reduces fillers too." },
        { text: "Focus only on banning the word \"basically\".", score: 0.5, feedback: "A reasonable small fix, but the lost threads cost the listener more." },
        { text: "Redo the Week 2 recording until it is perfect.", score: 0.1, feedback: "Retakes measure nothing new and teach you to depend on restarts." },
      ],
      explanation: md`The one-fix rule keeps practice deliberate: one target, drilled daily, measured next week.`,
      concepts: ["sp08.three-pass-review", "sp08.progress-log"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "sp08-l02-f1", front: "Fillers per minute", back: md`$F = n_f / t$: fillers counted from the audio divided by speaking time in minutes. Compare rates, never raw counts.`, concepts: ["sp08.fillers-per-minute"] },
    { id: "sp08-l02-f2", front: "Speech rate", back: md`$R = W / t$: words in the transcript divided by minutes. Watch the trend, not a target number.`, concepts: ["sp08.fillers-per-minute"] },
    { id: "sp08-l02-f3", front: "The three passes", back: "1 audience (rate first), 2 counter (fillers, mid-clause pauses, restarts, lost threads), 3 editor (point, signposts, close).", concepts: ["sp08.three-pass-review"] },
    { id: "sp08-l02-f4", front: "Three dimensions of utterance fluency", back: "Speed (rate), breakdown (pauses and fillers), repair (restarts, corrections). Tavakoli and Skehan, 2005.", concepts: ["sp08.three-pass-review"] },
    { id: "sp08-l02-f5", front: "Cognitive, utterance, perceived fluency (Segalowitz)", back: "Train the first (planning and retrieval), measure the second (the recording), care about the third (what listeners judge).", concepts: ["sp08.three-pass-review"] },
    { id: "sp08-l02-f6", front: "Where to pause", back: "At clause boundaries, after the bottom line, before the close. Mid-clause pauses sound like searching (Tavakoli, 2011).", concepts: ["sp08.three-pass-review"] },
    { id: "sp08-l02-f7", front: "Are fillers always bad?", back: "No. \"Uh\" and \"um\" signal an upcoming delay (Clark and Fox Tree, 2002). Target clusters and replace them with silent pauses at boundaries.", concepts: ["sp08.fillers-per-minute"] },
    { id: "sp08-l02-f8", front: "The bridge that prevents a lost thread after an example", back: "\"The lesson for [you / Kuwait / this project] is...\" then return to your point.", concepts: ["sp08.lost-thread"] },
    { id: "sp08-l02-f9", front: "Weekly recording conditions", back: "Standing, phone at eye level, timer visible, three keywords only, one take. Same every week.", concepts: ["sp08.weekly-talk"] },
    { id: "sp08-l02-f10", front: "The one-fix rule", back: "Each weekly review ends with exactly one change, drilled in every daily routine the following week.", concepts: ["sp08.progress-log"] },
    { id: "sp08-l02-f11", front: "Why your recorded voice sounds strange", back: "Normally you also hear yourself through bone conduction, which adds low frequencies. The recording is how others hear you.", concepts: ["sp08.weekly-talk"] },
  ],
};

export default lesson;
