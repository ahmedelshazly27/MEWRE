import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp01-l04",
  title: "Breaking the anxiety loop and setting your baseline",
  summary:
    "Speaking anxiety feeds itself: threat, arousal, self-monitoring, pauses, a worse impression, more threat. Break it at three points: reappraise the arousal as excitement, slow the body with long exhalations, and prepare your openings so the first 30 seconds run on rails. Then record a baseline so you can measure progress for the rest of the track.",
  minutes: 45,
  objectives: [
    "You can draw the speaking anxiety loop and name three points where you can break it.",
    "You can use arousal reappraisal and a slow-exhalation breathing routine before speaking, and say what the evidence is.",
    "You can prepare and memorise openings for your recurring high-stakes situations.",
    "You can explain why power posing is not a reliable tool.",
    "You can record a baseline self-assessment and compute your fillers per minute, lost threads and self-rating.",
  ],
  concepts: [
    { id: "sp01.anxiety-loop", name: "The speaking anxiety loop", description: "Perceived threat raises arousal; attention turns inwards to self-monitoring; working memory shrinks; pauses and fillers increase; the speaker reads this as failure, which raises the threat. Each turn makes the next one worse.", competency: "sp-fluency", related: ["sp01.anxiety-attention", "sp01.monitor", "sp01.reappraisal"] },
    { id: "sp01.reappraisal", name: "Arousal reappraisal", description: "Interpreting the racing heart and adrenaline before a performance as excitement or as the body preparing to perform, rather than trying to calm down. Brooks (2014) and Jamieson and colleagues (2010, 2012) found better performance than with calming or no instruction.", competency: "sp-fluency", related: ["sp01.anxiety-loop"] },
    { id: "sp01.slow-exhalation", name: "Slow-exhalation breathing", description: "Breathing with exhalations longer than inhalations, for example cyclic sighing (two inhales through the nose, one long exhale through the mouth). Balban and colleagues (2023) found five minutes a day improved mood and lowered breathing rate more than mindfulness meditation.", competency: "sp-fluency", related: ["sp01.anxiety-loop"] },
    { id: "sp01.prepared-openings", name: "Prepared openings", description: "Memorised first lines for recurring high-stakes situations (introducing yourself, opening a briefing, answering the expected question). They remove conceptualising and formulating load at the moment anxiety peaks: the start.", competency: "sp-fluency", related: ["sp01.formulaic-sequences", "sp01.anxiety-loop"] },
    { id: "sp01.power-pose-myth", name: "Power posing: what failed to replicate", description: "Carney, Cuddy and Yap (2010) reported that two minutes of expansive poses raised testosterone and lowered cortisol. Larger replications (Ranehill and colleagues, 2015) found no hormonal effect, and the first author later said she does not believe the effects are real. Effects on feeling powerful are small at best.", competency: "sp-fluency" },
    { id: "sp01.baseline", name: "Baseline self-assessment", description: "A recorded set of answers at the start of training, scored on fillers per minute, mid-clause pauses, lost threads and a 1 to 5 self-rating, so later recordings can be compared like for like.", competency: "sp-fluency", related: ["sp01.deliberate-practice", "sp01.filled-vs-silent-pause"] },
    { id: "sp01.deliberate-practice", name: "Deliberate practice", description: "Practice designed to improve a specific weakness, at the edge of current ability, with immediate feedback and repetition (Ericsson, Krampe and Tesch-Romer, 1993). For speaking: a recorded drill, a measured target, review, repeat.", competency: "sp-fluency", related: ["sp01.baseline", "sp01.task-repetition"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The loop, and three places to cut it",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your pauses are worst at the start of an answer and right after you notice yourself pausing. That is the anxiety loop in action: one stumble makes you watch yourself, and watching yourself makes you stumble. You cannot stop caring about a minister's opinion or an investor's decision. You can cut the loop at specific points, and you can measure, from today, whether it is working.`,
        },
        {
          kind: "flow",
          title: "The speaking anxiety loop",
          steps: [
            { label: "Threat", detail: "\"This person will judge my English and my competence\"" },
            { label: "Arousal", detail: "Heart rate up, shallow breathing, adrenaline" },
            { label: "Self-focus", detail: "Attention turns inward: the monitor listens to you, not the listener" },
            { label: "Less working memory", detail: "Worry occupies the desk (lesson 2)" },
            { label: "More pauses and fillers", detail: "Conceptualiser and formulator stall (lesson 1)" },
            { label: "\"I sound bad\"", detail: "You read the pauses as failure, and the threat grows" },
          ],
          caption: "The last box feeds the first. Cut points: reframe the arousal (box 2), slow the body (box 2), and pre-build the start so stalls do not happen (box 5).",
        },
        {
          kind: "md",
          md: md`### Cut point 1: reappraise, do not try to calm down

Most people tell themselves "calm down". It rarely works, because going from high arousal to calm is a large jump. **Alison Wood Brooks** (2014, *Journal of Experimental Psychology: General*) tested a smaller jump: from anxious to **excited**, which is also a high-arousal state. Before a public speaking task, participants who said "I am excited" out loud gave speeches that independent raters judged more persuasive, competent and confident than those who said "I am calm". Similar effects appeared for singing and a maths test.

**Jeremy Jamieson** and colleagues (2010; 2012 in *Journal of Experimental Psychology: General*) told participants before stressful tasks, including a public speaking stress test, that arousal **helps** performance (the body is mobilising energy). Those participants showed healthier cardiovascular responses and performed better.

What to say to yourself: **"I am excited. My body is getting ready."** Not "I must not be nervous."

### Cut point 2: slow the body with long exhalations

Breathing is the one part of the stress response you can control directly. **Melis Yilmaz Balban**, David Spiegel, Andrew Huberman and colleagues (2023, *Cell Reports Medicine*) compared three five-minute daily breathing practices with mindfulness meditation over a month. **Cyclic sighing** (two inhales through the nose, the second one topping up, then a long, slow exhale through the mouth) produced the largest improvement in positive mood and the largest drop in breathing rate.

The common principle: **the exhale is longer than the inhale**. Use it in two ways:

- **Before:** two to five minutes of cyclic sighing in the car, the corridor or the bathroom before a meeting.
- **During:** one slow exhale before you answer a question. It doubles as your boundary pause (lesson 3).

### Cut point 3: pre-build the first 30 seconds

Anxiety is usually highest at the start, and so is the load: you must decide your point *and* build your first sentences with no momentum. Remove both by **preparing openings** for situations you face repeatedly: introducing yourself, opening a briefing, the question you know will come. Memorise the first two or three sentences word for word (they become a long chunk, lesson 2) and the structure of the rest. Once you are 30 seconds in with a clean start, arousal usually drops and the loop runs the other way.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Myth: two minutes of power posing will fix your nerves",
          md: md`A famous 2010 study (Dana Carney, Amy Cuddy and Andy Yap, *Psychological Science*) reported that standing in expansive "power poses" for two minutes raised testosterone, lowered cortisol and increased risk-taking. A larger replication (Eva Ranehill and colleagues, 2015, about 200 participants) found **no effect on hormones** or risk-taking. In 2016 Carney stated publicly that she does not believe power pose effects are real. Later analyses suggest, at most, a small effect on how powerful people *say* they feel.

Standing up straight is fine. Just do not rely on a pose instead of breathing, reappraisal and preparation, which have better support.`,
        },
        {
          kind: "md",
          md: md`### Why measure: deliberate practice needs a baseline

**K. Anders Ericsson**, Ralf Krampe and Clemens Tesch-Romer (1993, *Psychological Review*) described **deliberate practice**: activities designed to improve a specific aspect of performance, done at the edge of current ability, with immediate feedback and repetition. (The popular "10,000 hours" rule is a simplification of this work that Ericsson himself criticised.)

For speaking, the feedback loop is a recording. Without a starting measurement you cannot tell whether the drills in this track work, and vague feelings ("I think I am better") are unreliable when you are anxious. So you will record a **baseline** now, and repeat the same protocol in the capstone (sp08).

| Measure | How to get it | Why it matters |
|---|---|---|
| **Fillers per minute** | Count uh, um and verbal fillers; divide by minutes | Breakdown fluency, the most audible symptom |
| **Mid-clause pauses per minute** | Count pauses inside an idea | Formulator stalls (lesson 3) |
| **Lost threads** | Times you forgot your point, restarted the answer or trailed off | Conceptualiser and working-memory overload |
| **Self-rating (1 to 5)** | Clarity of the answer as a listener would hear it | Your judgement, to compare with the counts |
| **Speech rate (optional)** | Words divided by minutes | Speed fluency (lesson 2) |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "A pre-speaking routine and your baseline recording",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "From a frozen start to a clean one: a panel introduction",
          given: md`Illustrative. You are on a conference panel about renewables in the Gulf. The moderator says: "Let us start with a quick introduction from each of you." You did not prepare. Your actual answer:

"Uh, yes, hello, thank you. So, uhm, I am... I work at the ministry, the Ministry of Electricity and, uh, Water and Renewable Energy, and, uhm, I am a project manager for... for the renewable, the solar projects, and before that I was, uh, I did my master in the Netherlands, in, uhm, sustainable energy, and I also... yeah, I also have some startups. So. Thank you."`,
          steps: [
            { md: md`**What happened.** The request came at peak arousal (first words on stage) with no prepared opening. You built every phrase live, the monitor interrupted twice, and the answer ended on "So. Thank you." with no point: the audience learned your job title but not why to listen to you.` },
            { md: md`**Before the panel: breathe and reframe.** Two minutes of cyclic sighing in the corridor. Then, to yourself: "I am excited. My body is getting ready." Not "calm down".` },
            { md: md`**Prepare the opening as a chunk.** Write a three-sentence introduction in a Past/Present/Future shape (sp02 teaches the structure fully): what you do now, the relevant background, what you care about on this topic.` },
            { md: md`**Rehearse it aloud** five times, with the speak-drill, until the first sentence comes out without thinking.` },
            { md: md`**The prepared version (about 20 seconds):** "I am a renewable energy project manager at Kuwait's Ministry of Electricity, Water and Renewable Energy, working on utility-scale solar. Before that I was a systems engineer, and I did my master's in sustainable energy technology in the Netherlands. What I care about today is how we get projects from approval to the grid faster."` },
            { md: md`**On stage:** one slow exhale while the person before you finishes, then the opening. Its last sentence gives the moderator a thread to pull, so your next answer starts on a topic you have chosen.` },
          ],
          result: md`The start was the hardest moment, and you removed it from the list of things to build live. Breathing and reappraisal lowered the threat; the prepared opening lowered the load. Both together break the loop.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Scoring your baseline",
          given: md`Illustrative. You record three baseline answers of 60, 60 and 90 seconds. Counts: fillers 11, 14 and 19; mid-clause pauses 4, 6 and 8; lost threads 0, 1 and 2. Self-ratings 3, 2 and 2.`,
          steps: [
            { md: md`Total speaking time: $60 + 60 + 90 = 210$ s $= 3.5$ min. Total fillers: $11 + 14 + 19 = 44$.` },
            { md: md`Fillers per minute $= 44 / 3.5 \approx 12.6$.`, hidden: true, check: { prompt: "Baseline fillers per minute", answer: 12.57, unit: "per min", tolerance: { abs: 0.1 } } },
            { md: md`Mid-clause pauses: $4 + 6 + 8 = 18$, per minute $= 18 / 3.5$.` },
            { md: md`$\approx 5.1$ mid-clause pauses per minute.`, hidden: true, check: { prompt: "Baseline mid-clause pauses per minute", answer: 5.14, unit: "per min", tolerance: { abs: 0.1 } } },
            { md: md`Lost threads: $0 + 1 + 2 = 3$ in three answers; mean self-rating $(3 + 2 + 2)/3$.` },
            { md: md`Mean self-rating $\approx 2.3$ out of 5.`, hidden: true, check: { prompt: "Mean self-rating", answer: 2.33, tolerance: { abs: 0.05 } } },
          ],
          result: md`Baseline: about 12.6 fillers and 5.1 mid-clause pauses per minute, 3 lost threads in 3 answers, self-rating 2.3. Notice the pattern: the longest answer had the most problems per minute, a sign of working-memory overload as an answer grows. That points you at structure (sp02) as well as fillers. Write the baseline down with the date; you will repeat the identical protocol in sp08.`,
        },
        {
          kind: "md",
          md: md`### The baseline protocol (do it today)

1. Use the speak-drill below. Take the three baseline prompts in order. Do not prepare beyond the 15 seconds the drill gives you.
2. Record each answer. Do not stop or restart, whatever happens.
3. Listen back once per answer. Count fillers, mid-clause pauses and lost threads, and give a 1 to 5 self-rating.
4. Compute the per-minute rates over all three answers, as in the faded example.
5. Save the recordings and write the numbers with today's date somewhere you will find them in a month.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Baseline 1: Introduce yourself to a panel audience: who you are, what you do, what you care about.",
              "Baseline 2: Your director asks: 'What is the single biggest obstacle to your project right now, and what do you need?'",
              "Baseline 3: An investor asks: 'Why does the Gulf need what you are building, and why now?'",
              "After the baseline, practise your prepared opening for your most frequent high-stakes situation five times.",
              "Reappraisal drill: say 'I am excited, my body is getting ready', take one slow exhale, then answer: 'What is one thing you would change about how projects are delivered in Kuwait?'",
            ],
            frame: "Past-Present-Future",
            prep: 15,
            seconds: 60,
          },
          caption: "For the baseline answers, do not restart and do not judge while speaking. Use the counter and self-rating afterwards. Your numbers today are a starting point, not a verdict.",
        },
      ],
    },
    {
      layer: "field",
      title: "Your pre-speaking routine for real situations",
      blocks: [
        {
          kind: "md",
          md: md`### Prepared openings for your recurring situations

| Situation | Prepared opening (adapt and memorise) |
|---|---|
| Introducing yourself at a networking event | "I am a project manager in renewables at the Ministry of Electricity, Water and Renewable Energy. I work on solar projects from approval to the grid. What brings you here?" |
| Opening a briefing with a director | "I have three minutes of updates and one decision I need from you. The headline is..." |
| Answering a minister's question you expected | "In short, [answer]. There are two reasons." |
| Starting a video call with an investor | "Thank you for the time. In the next 20 minutes I would like to cover the problem, what we have built and what we are asking for." |
| Being asked to "say a few words" at an event | "Thank you. I will be brief. I want to say one thing about [topic]." |

The last sentence of each opening commits you to a structure. That commitment is what keeps your thread when anxiety rises.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"Calm down" self-talk.** Trying to suppress arousal usually fails and uses working memory. Reframe it as excitement instead.
- **Breathing fast and shallow while waiting your turn.** Long exhalations, not deep gulps of air.
- **Memorising the whole talk.** One interruption and the script collapses. Memorise the opening and the structure only.
- **Skipping the baseline because it is unpleasant to hear yourself.** Without it you cannot see progress, and progress is what keeps you practising.
- **Judging the baseline as a verdict on your English.** It measures processing under pressure, which is exactly what you are about to train.
- **Relying on a power pose.** Its hormonal claims failed to replicate. Breathing, reappraisal and preparation are better supported.`,
        },
        {
          kind: "checklist",
          title: "The 3-minute pre-speaking routine",
          items: [
            "Two minutes of cyclic sighing: two inhales through the nose, one long exhale through the mouth.",
            "Say (silently or aloud): \"I am excited. My body is getting ready.\"",
            "Say your prepared opening once, under your breath.",
            "Recall your structure: \"two reasons\" or \"three points\".",
            "As you start: one slow exhale, then the first sentence.",
          ],
        },
        { kind: "scenario", scenario: "sp01-s1" },
        {
          kind: "question",
          question: {
            id: "sp01-l04-p1",
            type: "short",
            prompt: md`Pick the high-stakes speaking situation you will face soonest (a briefing, a meeting with a senior official, an investor call, a panel, an interview). Write your personal pre-speaking plan: (1) the situation and why it triggers your anxiety loop; (2) your breathing and reappraisal routine, with timing; (3) your prepared opening, word for word (two or three sentences, ending with a structure commitment); (4) the question you most expect and the first sentence of your answer; (5) what you will measure afterwards and how.`,
            rubric: [
              "The situation is specific, and the trigger is linked to the anxiety loop (threat, self-focus, load).",
              "The routine includes slow-exhalation breathing and an excitement reappraisal, with realistic timing, and does not rely on calming down or power posing.",
              "The prepared opening is two or three short sentences, natural when spoken, and ends with a commitment to a structure.",
              "The expected question is realistic and the first sentence of the answer is a clear bottom line.",
              "Measurement afterwards is concrete: a recording or notes, fillers per minute or lost threads, compared with the baseline.",
            ],
            modelAnswer: md`**Situation:** next Tuesday I brief the assistant undersecretary on the solar project's revised schedule. It triggers the loop because he asks sharp questions, the topic is a delay, and others from the sector will be in the room.

**Routine:** in the car park, two minutes of cyclic sighing. Walking in: "I am excited, my body is getting ready." While waiting for my item: one slow exhale every time I notice my heart rate.

**Opening:** "Thank you. I have two minutes on the revised schedule and one request. The headline is that we are four weeks late, and we can recover two of them. There are two reasons for the delay."

**Expected question:** "Whose fault is the delay?" First sentence: "Mainly the land allocation for the substation, which is outside the contractor's control, and partly the contractor's design resubmissions."

**Measure:** I will record my opening rehearsal on my phone the night before and count fillers per minute against my baseline of about 12. After the meeting, I will write down how many times I lost the thread and rate my clarity from 1 to 5.`,
            explanation: md`A good plan cuts the loop at all three points: it reframes arousal, slows the body and pre-builds the start. It then measures, so you learn from each real situation.`,
            concepts: ["sp01.anxiety-loop", "sp01.reappraisal", "sp01.slow-exhalation", "sp01.prepared-openings", "sp01.baseline"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "m13-l03", note: "Track 0 lesson on presenting to senior officials: how ministry briefings are structured and what officials expect." },
        { kind: "sources", refs: ["sp01-r8", "sp01-r9", "sp01-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp01-s1",
      title: "The minister's unexpected question",
      dayInLife: true,
      context: md`Illustrative. A meeting with the minister and senior officials about the renewables programme. Your director presented; you are there to support on technical details. Without warning, the minister turns to you: "You are the project manager? Tell me honestly, why do these projects always take longer than planned?" Your heart rate jumps.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`Everyone is looking at you. What do you do in the first two seconds?`,
          choices: [
            { text: "Start talking immediately so there is no silence: \"Yes, so, uhm, basically, there are many reasons...\"", next: "n2a", score: 2, feedback: "Talking before deciding the point is the classic conceptualiser stall. You have started the anxiety loop with a filler chain." },
            { text: "One slow exhale, a brief silence, then: \"Thank you for the question. In short, there are two main reasons.\"", next: "n2b", score: 10, feedback: "The exhale calms the body and doubles as a boundary pause. The chunk commits you to a structure and buys planning time." },
            { text: "Look at your director and wait for him to answer for you.", next: "n2c", score: 3, feedback: "Deferring can be appropriate in some meetings, but the minister asked you directly. Silence and a glance read as not knowing." },
          ],
        },
        n2a: {
          md: md`You hear yourself say "basically" twice and lose track of your first reason. The room is quiet. What now?`,
          choices: [
            { text: "Apologise for your English and start again from the beginning.", score: 2, feedback: "The apology frames the problem as your English, which it is not, and the restart costs more time. Recover without apologising." },
            { text: "Stop, exhale, and say: \"Let me put it more simply. There are two reasons.\" Then give them in short sentences.", next: "n3", score: 8, feedback: "A recovery chunk plus a structure resets the answer. You lost a few seconds but the minister hears a clear answer." },
            { text: "Keep talking until something useful comes out.", score: 1, feedback: "This is the loop at full speed: more words, more fillers, less meaning." },
          ],
        },
        n2b: {
          md: md`You have said "there are two main reasons" and your first reason is ready: approvals across several entities. Your second reason is less clear in your head. What do you do?`,
          choices: [
            { text: "Give the first reason in two short sentences; use the time saying it to decide the second, then: \"The second reason is...\"", next: "n3", score: 10, feedback: "Incremental production: while the formulator works on reason one (which you know well), the conceptualiser prepares reason two. Short sentences make this possible." },
            { text: "Change to \"there are many reasons\" and list everything you can think of.", score: 3, feedback: "Abandoning the structure removes the thing that was carrying you. Lists without a frame lose the thread." },
            { text: "Pause silently for ten seconds to plan both reasons perfectly before continuing.", score: 4, feedback: "Too long. A boundary pause is about a breath; give reason one first and plan reason two while speaking." },
          ],
        },
        n2c: {
          md: md`Your director nods at you to answer. The pause has been about five seconds. What now?`,
          choices: [
            { text: "Exhale and say: \"In short, there are two main reasons.\" Then give them.", next: "n3", score: 7, feedback: "A recovery. You lost a little credibility with the delay, but the structured answer wins most of it back." },
            { text: "Say: \"Uhm, it is complicated, many things.\"", score: 1, feedback: "Vague and filler-led: it confirms the impression the silence created." },
          ],
        },
        n3: {
          md: md`You have given two reasons clearly. The minister nods and waits. How do you finish?`,
          choices: [
            { text: "\"So, the main thing we are doing about it is a single approvals tracker shared with all the entities. I can share it with your office this week.\"", score: 10, feedback: "A clear close with an action. You moved from explaining a problem to owning part of the solution." },
            { text: "\"So... yeah. That is it, basically.\"", score: 3, feedback: "A trailing filler after a good answer weakens it. Prepare a closing chunk: \"So, in short...\" or a next step." },
            { text: "Keep adding a third and fourth reason because he is still listening.", score: 4, feedback: "Stopping cleanly is part of the answer. More reasons dilute the two strong ones." },
          ],
        },
      },
      concepts: ["sp01.anxiety-loop", "sp01.slow-exhalation", "sp01.prepared-openings", "sp01.strategic-pause", "sp01.levelt-model"],
    },
  ],
  quiz: [
    {
      id: "sp01-l04-q1",
      type: "order",
      prompt: "Order the speaking anxiety loop, starting from the trigger.",
      items: [
        "Perceived threat of being judged",
        "Physiological arousal (heart rate, shallow breathing)",
        "Attention turns inward to self-monitoring",
        "Less working memory available for speaking",
        "More pauses and fillers",
        "Interpreting the pauses as failure",
      ],
      explanation: md`The last step feeds back into the first. Cut it with reappraisal and breathing (arousal), and prepared openings (load).`,
      concepts: ["sp01.anxiety-loop"],
      difficulty: 1,
    },
    {
      id: "sp01-l04-q2",
      type: "mcq",
      prompt: "In Brooks (2014), what instruction before a public speaking task produced speeches rated more persuasive and confident?",
      options: ["Saying \"I am calm\"", "Saying \"I am excited\"", "Holding a power pose for two minutes", "No instruction"],
      answer: 1,
      explanation: md`Reappraising anxiety as excitement (a small jump between two high-arousal states) worked better than trying to calm down.`,
      concepts: ["sp01.reappraisal"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp01-l04-q3",
      type: "mcq",
      prompt: "What is the key feature of the breathing pattern that Balban and colleagues (2023) found most effective (cyclic sighing)?",
      options: [
        "Holding the breath for as long as possible",
        "Fast, deep breaths to raise energy",
        "Exhalation that is longer and slower than inhalation",
        "Breathing only through the mouth",
      ],
      answer: 2,
      explanation: md`Cyclic sighing: two inhales through the nose, then a long slow exhale through the mouth. It improved mood and lowered breathing rate more than mindfulness meditation over a month of five-minute daily practice.`,
      concepts: ["sp01.slow-exhalation"],
      difficulty: 1,
    },
    {
      id: "sp01-l04-q4",
      type: "multi",
      prompt: "Which statements about power posing are accurate? (Select all that apply.)",
      options: [
        "The 2010 study reported hormonal changes after two minutes of expansive poses",
        "A larger replication found no effect on testosterone or cortisol",
        "It is the best-supported technique for speaking anxiety",
        "The first author of the 2010 study later said she does not believe the effects are real",
        "Any remaining effect appears limited to small changes in how powerful people say they feel",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`The hormonal effects failed to replicate (Ranehill and colleagues, 2015), Carney disowned them in 2016, and at best a small self-report effect remains. Breathing, reappraisal and preparation are better supported.`,
      concepts: ["sp01.power-pose-myth"],
      difficulty: 2,
    },
    {
      id: "sp01-l04-q5",
      type: "numeric",
      prompt: md`Your baseline: three answers of 60, 90 and 90 seconds with 10, 18 and 17 fillers. What is your baseline filler rate per minute?`,
      answer: 11.25,
      tolerance: { abs: 0.05 },
      unit: "per min",
      explanation: md`Total time $= 240$ s $= 4$ min. Total fillers $= 45$. Rate $= 45/4 = 11.25$ per minute.`,
      concepts: ["sp01.baseline"],
      difficulty: 1,
    },
    {
      id: "sp01-l04-q6",
      type: "decision",
      prompt: md`You are asked to introduce yourself at a networking event in an hour. What is the best preparation?`,
      options: [
        { text: "Write and memorise a full two-minute speech.", score: 0.4, feedback: "Too long and brittle. At networking events introductions are short and conversational." },
        { text: "Prepare and rehearse aloud a three-sentence opening that ends with a question back to the other person, then do two minutes of slow-exhalation breathing before you go in.", score: 1, feedback: "This removes the load at the hardest moment (the start), hands the conversation over smoothly, and cuts the arousal side of the loop." },
        { text: "Do nothing; preparation makes it sound fake.", score: 0.2, feedback: "Spontaneity is easier when the first 20 seconds are already built." },
        { text: "Hold a power pose in the bathroom for two minutes.", score: 0.2, feedback: "The hormonal claims failed to replicate. Use breathing and a prepared opening instead." },
      ],
      explanation: md`Pre-build the start, keep it short, and regulate arousal with long exhalations.`,
      concepts: ["sp01.prepared-openings", "sp01.slow-exhalation", "sp01.power-pose-myth"],
      difficulty: 1,
    },
    {
      id: "sp01-l04-q7",
      type: "mcq",
      prompt: "Which feature is essential to deliberate practice as described by Ericsson and colleagues (1993)?",
      options: [
        "Practising for many hours regardless of focus",
        "Targeting a specific weakness at the edge of current ability, with immediate feedback and repetition",
        "Practising only what you are already good at",
        "Avoiding feedback to protect motivation",
      ],
      answer: 1,
      explanation: md`Targeted, effortful, with feedback. For speaking: record, measure, review, repeat. Hours alone are not the point.`,
      concepts: ["sp01.deliberate-practice"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp01-l04-f1", front: "The speaking anxiety loop", back: "Threat, arousal, self-focus, less working memory, more pauses, \"I sound bad\", more threat.", concepts: ["sp01.anxiety-loop"] },
    { id: "sp01-l04-f2", front: "Three cut points in the loop", back: "Reappraise arousal as excitement; slow the body with long exhalations; pre-build the first 30 seconds.", concepts: ["sp01.anxiety-loop"] },
    { id: "sp01-l04-f3", front: "What to say to yourself before speaking", back: "\"I am excited. My body is getting ready.\" Not \"calm down\" (Brooks, 2014).", concepts: ["sp01.reappraisal"] },
    { id: "sp01-l04-f4", front: "Cyclic sighing", back: "Two inhales through the nose, one long slow exhale through the mouth. Two to five minutes (Balban and colleagues, 2023).", concepts: ["sp01.slow-exhalation"] },
    { id: "sp01-l04-f5", front: "Why prepare openings?", back: "Anxiety and load both peak at the start. A memorised opening removes the load at that moment and commits you to a structure.", concepts: ["sp01.prepared-openings"] },
    { id: "sp01-l04-f6", front: "Power posing: status", back: "Hormonal effects failed to replicate (Ranehill and colleagues, 2015); at most a small effect on feeling powerful.", concepts: ["sp01.power-pose-myth"] },
    { id: "sp01-l04-f7", front: "Deliberate practice (Ericsson, 1993)", back: "Target a specific weakness at the edge of ability, with immediate feedback and repetition.", concepts: ["sp01.deliberate-practice"] },
    { id: "sp01-l04-f8", front: "Your baseline measures", back: "Fillers per minute, mid-clause pauses per minute, lost threads, self-rating 1 to 5 (optional: speech rate).", concepts: ["sp01.baseline"] },
    { id: "sp01-l04-f9", front: "Opening a director briefing", back: "\"I have three minutes of updates and one decision I need from you. The headline is...\"", concepts: ["sp01.prepared-openings"] },
    { id: "sp01-l04-f10", front: "Recovering after a stumble", back: "Exhale. \"Let me put it more simply. There are two reasons.\" No apology for your English.", concepts: ["sp01.anxiety-loop"] },
  ],
};

export default lesson;
