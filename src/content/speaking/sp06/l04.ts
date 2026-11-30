import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp06-l04",
  title: "Rehearsal, nerves on the day, and three different rooms",
  summary:
    "Fluency on the day is built in rehearsal: out loud, timed, recorded, repeated in shorter versions (4/3/2) and spaced over days. On the day, treat arousal as fuel (reappraisal as excitement), slow your breathing with long exhalations, and skip the myths (power poses, 7-38-55). Finally, adapt the same talk to a ministry official, an investor and a conference audience, and always carry a five-minute version.",
  minutes: 45,
  objectives: [
    "You can run a rehearsal plan based on task repetition, the 4/3/2 technique and recorded review.",
    "You can use arousal reappraisal and slow exhalation before a talk, and say what the evidence does and does not show.",
    "You can explain why power posing and the 7-38-55 rule should not guide your preparation.",
    "You can adapt one talk for a ministry official, an investor and a conference, and cut it to five minutes on the spot.",
  ],
  concepts: [
    { id: "sp06.rehearsal-method", name: "Rehearsal method", description: "Rehearse aloud, not in your head; time it; record and review (fillers per minute, lost threads); repeat in shorter versions (4/3/2); drill the opening, close and transitions most; spread rehearsals over several days.", competency: "sp-presenting", related: ["sp06.opening", "sp06.time-budget"] },
    { id: "sp06.arousal-reappraisal", name: "Arousal reappraisal", description: "Telling yourself 'I am excited' rather than trying to calm down: the racing heart is relabelled as readiness. Brooks (2014) found it improved rated speech performance.", competency: "sp-presenting", related: ["sp06.slow-exhalation"] },
    { id: "sp06.slow-exhalation", name: "Slow exhalation", description: "Breathing with an exhale longer than the inhale (for example cyclic sighing) to lower arousal; Balban et al. (2023) found daily practice improved mood and lowered breathing rate.", competency: "sp-presenting", related: ["sp06.arousal-reappraisal"] },
    { id: "sp06.audience-adaptation", name: "Audience adaptation", description: "The same core message re-cut for the room: decision first for officials, problem and ask for investors, story and one idea for a conference, plus a five-minute version for when the slot shrinks.", competency: "sp-presenting", related: ["sp06.audience-analysis", "sp06.one-message"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why rehearsal works, and what the evidence says about nerves",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`When you speak English under stress, every sentence you have already said aloud several times is one your brain retrieves instead of builds. That is the whole point of rehearsal: it moves the talk from formulation to retrieval, so stress has less to break. And when the minister walks in late and your 20 minutes become five, the speaker who has already rehearsed a five-minute version is the one who sounds fluent.`,
        },
        {
          kind: "md",
          md: md`### Rehearsal: what the research supports

- **Task repetition.** Martin Bygate's studies of second-language speakers (from the 1990s onwards) found that repeating the same speaking task improves fluency and accuracy on the repeat: the first time, attention goes to content; the second time, it is free for wording.
- **The 4/3/2 technique.** Described by Keith Maurice (1983) and studied by Paul Nation (1989): speak on the same content for 4 minutes, then 3, then 2, ideally to different listeners. Nation reported faster speech and fewer hesitations in the later rounds. Time pressure forces you to keep the essentials and to say them in ready-made chunks.
- **Deliberate practice.** K. Anders Ericsson and colleagues (1993) described expert practice as focused on a specific weakness, with immediate feedback and repetition, rather than simply doing the activity. For you: record, find the exact sentence where you stalled, fix that sentence, say it again.
- **Spacing.** Practice spread over several days is retained better than the same practice in one block (the spacing effect, one of the best-replicated findings in memory research). Three 20-minute rehearsals on three days beat one hour the night before.

Two practitioner rules (sensible, not experimentally tested for talks): **rehearse aloud, standing**, because silent reading in your head skips the articulation step where English actually breaks; and **do not memorise the whole talk word for word**, except the opening, close and transitions, because a fully memorised script collapses if you lose one word. Speak the body from your three points.

### Nerves: what helps and what is myth

**Arousal is not the enemy.** A fast heart, dry mouth and tight chest are the body preparing to perform. Trying to force calm fights the body; relabelling works with it.

- **Reappraisal as excitement.** Alison Wood Brooks (2014) asked people about to give a persuasive public speech to say either "I am excited" or "I am calm". The "excited" group's speeches were rated more persuasive, competent and confident, and they spoke for longer. Say it aloud, and mean it: "I am excited."
- **Slow exhalation.** Breathing with a longer exhale than inhale slows the heart through the vagus nerve. In a one-month randomised study, Melis Yilmaz Balban and colleagues (2023) found five minutes a day of **cyclic sighing** (two inhales through the nose, then a long, slow exhale through the mouth) improved mood and lowered breathing rate more than mindfulness meditation. That was daily practice, not a single pre-talk dose; a few long exhales before you walk on are a reasonable use of the same mechanism.
- **Preparation of the opening.** The biggest anxiety reducer in this module: when the first 45 seconds are memorised, you only need to start.

**Myths to drop:**

- **Power posing.** The 2010 claim (Carney, Cuddy and Yap) that two minutes in an expansive pose raises testosterone and lowers cortisol did not replicate: Eva Ranehill and colleagues (2015), with about 200 participants, found no hormonal or risk-taking effect, and Dana Carney, the first author of the original study, said publicly in 2016 that she no longer believed the effects were real. Some studies report people *feel* a little more powerful; that is a small, debated effect. Stand comfortably; do not count on it.
- **The 7-38-55 rule.** Albert Mehrabian's 1967 experiments used single spoken words and photographs of faces to judge **liking**, when tone and words **conflicted**. They say nothing about how much of a presentation's message is words. Content matters; your voice and face matter most when they contradict your words.`,
        },
        {
          kind: "flow",
          title: "A rehearsal plan over five days",
          steps: [
            { label: "Day 1: talk-through", detail: "Aloud from the three points; fix the structure" },
            { label: "Day 2: timed and recorded", detail: "Count fillers per minute, mark lost threads" },
            { label: "Day 3: 4/3/2", detail: "Same talk in 4, 3, 2 minutes; keep the core" },
            { label: "Day 4: full dress", detail: "Standing, slides, clicker, a listener" },
            { label: "Day 5: edges and Q&A", detail: "Opening and close x10; ten likely questions" },
          ],
          caption: "Compress if you must, but keep the order: structure, then timing, then compression, then realism, then polish.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drilling the talk and the short version",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "When the director interrupts at slide three: rewriting the answer",
          given: md`Illustrative. You are presenting a proposal to a director. At slide three of twelve, the director says: "OK, OK. What do you need from me?" Your answer in rehearsal (recorded): "Um, so, yes, so what we need, uh, it depends, because there are, uh, two options, and the first one is, um, maybe I can show you, it's on slide nine, there is a table, so, the contractor said that, uh..." (about 20 seconds, no request made).`,
          steps: [
            { md: md`**Diagnose.** The question asks for the bottom line; the answer goes looking for a slide. The speaker is rebuilding the argument in the order of the deck, which loads working memory and produces the pauses.` },
            { md: md`**Pause, then frame.** A one-second silent pause reads as thought, not weakness. Then: "In one sentence: ..."` },
            { md: md`**BLUF (bottom line up front):** "I need your approval for option B, the temporary connection, by Thursday."` },
            { md: md`**One reason, one number:** "It recovers most of the eight-week delay, and it fits inside the project contingency." (Use the real figures from your project.)` },
            { md: md`**Offer the detail, do not force it:** "I can show you the comparison, or leave it in the note. Which would you prefer?"` },
            { md: md`**Rehearse this answer separately.** Every proposal talk should have its 20-second version drilled before the meeting, because senior people often ask for it.` },
          ],
          result: md`"In one sentence: I need your approval for option B, the temporary connection, by Thursday. It recovers most of the eight-week delay and fits inside the contingency. I can show you the comparison now, or leave it in the note." About 45 words, 20 seconds, and the director can decide. That 20-second version is the seed of your five-minute version.`,
        },
        {
          kind: "md",
          md: md`### Phrases to memorise: under pressure on the day

| Instead of... | Say... |
|---|---|
| "Um, so, it depends, because..." | (Pause.) "In one sentence: ..." |
| "Sorry, I lost my point." | "Let me come back to the main point: ..." |
| "I don't have time to go through all of this." | "I will give you the short version, and the detail is in the note." |
| "Sorry, I am nervous." | (Nothing. Breathe out slowly and start the memorised opening.) |
| "I'm running out of time, so quickly..." | "I will skip to what I need from you: ..." |
| "Can I go back to slide nine?" | "The answer is option B. The comparison is on slide nine if you want it." |

Measure your progress with the number the drill counts: **fillers per minute**. Count the um, uh, you know and so at the start of sentences in a recorded rehearsal and divide by the minutes spoken.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "The minister arrives late and says: 'You have two minutes. What is this about?' Give the bottom line of your next proposal.",
              "Your director interrupts: 'What do you need from me?' Answer with the decision, one reason and the deadline.",
              "An investor says at minute one: 'Skip the background. What do you want from us?'",
              "A conference chair tells you at the door that your 15 minutes are now 5. Give the 60-second opening of the short version.",
              "Give the 4-minute version of your talk; then repeat it as 3 minutes and as 2 minutes in separate runs.",
            ],
            frame: "BLUF",
            prep: 15,
            seconds: 60,
          },
          caption: "BLUF: bottom line first, then the reason, then the detail on request. Record each run and count fillers per minute.",
        },
      ],
    },
    {
      layer: "field",
      title: "The day itself, and three rooms",
      blocks: [
        {
          kind: "md",
          md: md`### The day, hour by hour

| When | Do |
|---|---|
| **The day before** | One full rehearsal aloud, then stop changing content. Check the room, equipment and file format. Print a one-page outline and the message card. Sleep. |
| **60 minutes before** | Eat lightly, water, arrive early, test the slides on the real screen, find where you will stand. |
| **10 minutes before** | A few rounds of slow breathing with a long exhale. Say the opening once, quietly. |
| **1 minute before** | Say (to yourself or aloud): "I am excited." Feet on the floor, look at a friendly face. |
| **First 30 seconds** | The memorised opening, slowly. Pause after the message. |
| **If you lose the thread** | Pause, look at the message card or the slide headline, say "So the main point is..." and continue from the next point. |

### Three rooms, one message

| | Ministry official | Investors | Conference |
|---|---|---|---|
| **Their question** | "What do you need from me, and what is the risk?" | "Is this big, why you, why now, what is the ask?" | "What can I learn here that I can use?" |
| **Lead with** | The decision needed (BLUF) | The problem and who has it | A story or a striking sourced fact |
| **Tone** | Formal, respectful titles, short sentences, no hype | Confident and concrete, numbers you can defend | Engaging, personal, one idea |
| **Length risk** | The slot shrinks when seniors arrive late | Questions start at minute two | A strict chair and a timer |
| **Must have** | A 5-minute version and a one-page note | A sent deck that stands alone; the ask in numbers | Rehearsed timing to the minute |
| **Avoid** | Background first; surprises in front of others | Features before the problem; unverifiable claims | Too many ideas; reading slides |

The detail of how a ministry briefing is structured and how protocol works in the room is covered in Track 0's lesson on presenting to senior officials.`,
        },
        { kind: "xref", to: "m13-l03", note: "Presenting to senior officials: briefing structure, leader numbers and protocol in the room." },
        { kind: "scenario", scenario: "sp06-s1" },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong in rehearsal and on the day",
          md: md`- **Rehearsing in your head.** It feels fluent because you skip the articulation. Only aloud counts.
- **Rewriting until midnight.** Late changes are unrehearsed sentences. Freeze the content the day before.
- **No short version.** When the slot shrinks, you speed up. Prepare the 5-minute and 20-second versions in advance.
- **Fighting the nerves.** "Calm down" rarely works. Relabel ("I am excited") and breathe out slowly.
- **Trusting myths.** Two minutes in a power pose is not a substitute for ten runs of your opening.
- **Never watching the recording.** The recording is where the improvement is: fillers per minute, the sentence where you stalled.`,
        },
        {
          kind: "checklist",
          title: "Rehearsal and day-of checklist",
          items: [
            "At least three rehearsals aloud on different days, one recorded and reviewed.",
            "Fillers per minute counted on the recording, and the worst sentence rewritten and drilled.",
            "One 4/3/2 round done on the core content.",
            "A 5-minute version and a 20-second BLUF answer rehearsed.",
            "Opening and close said aloud at least ten times each.",
            "Ten likely questions listed, with a short answer for each.",
            "Equipment, file and room checked; message card in my pocket.",
            "Before walking on: long exhales, then \"I am excited.\"",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp06-l04-p1",
            type: "short",
            prompt: md`For a real talk you will give, write: (1) a rehearsal plan with dates, what each session practises and how you will measure it; (2) the 5-minute version as a BLUF outline (bottom line, three points in one line each, the ask); (3) how you would change the opening line and the ask if the same content were presented to investors instead; (4) your day-of routine for the last ten minutes before you speak.`,
            rubric: [
              "Rehearsal plan is spread over several days, aloud, includes timing, a recorded review with a measure (fillers per minute or lost threads) and a 4/3/2 or repetition round.",
              "The 5-minute version leads with the bottom line and keeps only three points and a specific ask.",
              "The investor adaptation changes the lead (problem and who has it) and the ask (amount, what it buys, milestone) rather than just the wording.",
              "The day-of routine uses evidence-based techniques (slow exhalation, reappraisal as excitement, memorised opening) and no myths.",
              "Everything is concrete enough to follow on a real date.",
            ],
            modelAnswer: md`**Talk:** a 15-minute proposal to the department for a soiling-based cleaning trial (illustrative).

**(1) Rehearsal plan:** Sunday: talk-through aloud from the three points, fix the order (20 min). Monday: timed run with slides, recorded; count fillers per minute (target under 3), mark every lost thread; rewrite and drill the two worst sentences. Tuesday: 4/3/2 to my brother, a colleague and a voice note. Wednesday: full dress in the meeting room with the clicker; 5-minute version twice. Thursday morning: opening and close ten times each; ten likely questions, answer each in 20 seconds.

**(2) 5-minute BLUF:** Bottom line: approve a three-month trial of trigger-based cleaning on one block. Points: (a) most of our soiling loss falls between storms and scheduled cleanings; (b) the trial compares one block on a soiling trigger with one on the calendar, same crew; (c) it needs one sensor pair and contractor agreement, no new budget line. Ask: approval today so we can start before the dusty season.

**(3) For investors:** opening becomes "Every PV plant in the Gulf loses energy waiting for the cleaning calendar"; the ask becomes the amount, what it pays for (for example a set of paid pilots) and the milestone it reaches, not an internal approval.

**(4) Last ten minutes:** five rounds of slow breathing with a long exhale; say the opening once quietly; check the first slide is up; one minute before: "I am excited"; walk on, find a friendly face, start the memorised opening slowly.`,
            explanation: md`Strong plans are spread over days, measured, and include the short version, because the shrinking slot is the most common surprise.`,
            concepts: ["sp06.rehearsal-method", "sp06.audience-adaptation", "sp06.arousal-reappraisal", "sp06.slow-exhalation"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp06-r8", "sp06-r9", "sp06-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp06-s1",
      title: "Twenty minutes become five",
      context: md`Illustrative. You are due to present a 20-minute proposal to a senior ministry committee, with 14 slides. As you wait outside, the office manager tells you the minister will join, the agenda is running late, and you now have five minutes.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`You have about two minutes before you are called in. What do you do?`,
          choices: [
            { text: "Switch to the rehearsed 5-minute version: bottom line, three points, the ask. Plan to show only the two key slides and keep the rest as backup.", next: "n2", score: 10, feedback: "This is why you rehearsed the short version. The decision comes first and the slides support it." },
            { text: "Keep all 14 slides and talk faster.", next: "n3", score: 2, feedback: "Speed raises the load on you and the room; you will be cut off before the ask." },
            { text: "Ask the office manager to reschedule so you can give the full presentation.", next: "n4", score: 4, feedback: "Sometimes right for a complex decision, but you lose access to the minister today. Five minutes with the decider is valuable." },
          ],
        },
        n2: {
          md: md`You open with the bottom line. Ninety seconds in, the minister asks: "What will this cost, exactly?" You know the estimate range but not a final figure, because the contractor's quote is not in yet.`,
          choices: [
            { text: "Give the range you can defend and its basis, say when the firm figure will be ready, and offer to send it in writing.", next: "n5", score: 10, feedback: "Honest and precise. A range with a basis and a date is a good answer; an invented exact number is a risk you would carry for years." },
            { text: "Give a single exact figure to sound confident.", next: "n5", score: 1, feedback: "If the quote comes in differently, the minister will remember your number. Never invent precision." },
            { text: "Say you do not know and move on.", next: "n5", score: 4, feedback: "Honest, but you know more than nothing. Give the range and when the firm figure arrives." },
          ],
        },
        n3: {
          md: md`At slide seven, the committee chair says: "Thank you, we need to move on." You have not reached the request.`,
          choices: [
            { text: "Ask for 20 seconds: \"In one sentence, I am asking for approval of option B by Thursday. The detail is in the note I will send today.\"", next: "n5", score: 7, feedback: "A good recovery: the BLUF saves the meeting. Next time, lead with it." },
            { text: "Thank them and leave.", score: 1, feedback: "The committee leaves without knowing what you needed. Always have the 20-second version ready." },
          ],
        },
        n4: {
          md: md`The office manager says the next available slot is in five weeks. The decision you need affects a contractor mobilisation next month.`,
          choices: [
            { text: "Take the five minutes today after all, with the bottom line first, and offer a full briefing later.", next: "n2", score: 8, feedback: "You protected the deadline. Five minutes now plus a full briefing later is better than a perfect talk too late." },
            { text: "Accept the slot in five weeks.", score: 2, feedback: "The talk will be better, but the decision will be late and the delay will grow." },
          ],
        },
        n5: {
          md: md`The minister nods and turns to the committee. You have about 30 seconds left.`,
          choices: [
            { text: "Close: restate the decision and the deadline, say what you will send today, and thank the minister.", score: 10, feedback: "Recency: the last thing they hear is your ask and the next step." },
            { text: "Add one more interesting slide you skipped.", score: 3, feedback: "It dilutes the ask at the moment it should be clearest." },
          ],
        },
      },
      concepts: ["sp06.audience-adaptation", "sp06.rehearsal-method", "sp06.closing"],
    },
  ],
  quiz: [
    {
      id: "sp06-l04-q1",
      type: "mcq",
      prompt: "What did Brooks (2014) find for people about to give a persuasive speech?",
      options: [
        "Saying \"I am calm\" produced the best speeches",
        "Saying \"I am excited\" produced speeches rated more persuasive, competent and confident than saying \"I am calm\"",
        "Holding a power pose for two minutes raised testosterone",
        "Anxiety had no effect on performance",
      ],
      answer: 1,
      explanation: md`Reappraising arousal as excitement works with the body's state rather than against it. Trying to calm down is harder and was less effective.`,
      concepts: ["sp06.arousal-reappraisal"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp06-l04-q2",
      type: "numeric",
      prompt: "In a recorded 8-minute rehearsal you count 28 fillers (um, uh, you know). How many fillers per minute is that?",
      answer: 3.5,
      tolerance: { abs: 0.05 },
      unit: "per minute",
      explanation: md`$28 / 8 = 3.5$ fillers per minute. Track this number across rehearsals; rewrite and drill the sentences where they cluster, usually at transitions.`,
      concepts: ["sp06.rehearsal-method"],
      difficulty: 1,
    },
    {
      id: "sp06-l04-q3",
      type: "mcq",
      prompt: "What is the 4/3/2 technique?",
      options: [
        "Four slides, three points, two minutes",
        "Speaking on the same content for 4, then 3, then 2 minutes, ideally to different listeners",
        "Breathing in for 4, holding for 3, out for 2",
        "Rehearsing 4 times, 3 days before, for 2 hours",
      ],
      answer: 1,
      explanation: md`Maurice (1983) and Nation (1989): repeating content under shrinking time pushes you to keep the essentials and say them in ready-made chunks; Nation reported faster speech and fewer hesitations.`,
      concepts: ["sp06.rehearsal-method"],
      difficulty: 1,
    },
    {
      id: "sp06-l04-q4",
      type: "multi",
      prompt: "Which statements are supported by the evidence? (Select all that apply.)",
      options: [
        "Two minutes of power posing reliably raises testosterone and lowers cortisol",
        "Repeating a speaking task tends to improve fluency on the repeat",
        "Rehearsal spread over several days is retained better than the same amount in one block",
        "55 % of any presentation's message is body language",
        "Daily slow, exhale-emphasised breathing improved mood and lowered breathing rate in a randomised study",
      ],
      answer: [1, 2, 4],
      explanation: md`Task repetition (Bygate), spacing and cyclic sighing (Balban et al., 2023) are supported. The hormonal power-pose effect failed to replicate (Ranehill et al., 2015), and 7-38-55 is a misreading of Mehrabian's narrow experiments on liking.`,
      concepts: ["sp06.rehearsal-method", "sp06.slow-exhalation", "sp06.arousal-reappraisal"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "sp06-l04-q5",
      type: "decision",
      prompt: md`At minute two of an investor meeting, a partner says: "Skip the background. What do you want from us?" You had planned four slides of market context first.`,
      options: [
        { text: "\"Of course. We are raising [amount] to [milestone]. Let me show you why we will get there.\" Then jump to the problem and traction.", score: 1, feedback: "BLUF for investors: the ask, what it buys, then the evidence. Context can come back in answers." },
        { text: "\"It will make more sense after the context, I promise.\" Continue with the four slides.", score: 0.2, feedback: "You have ignored a direct request from the decider." },
        { text: "Apologise and try to cover all slides faster.", score: 0.1, feedback: "Speed and apology signal you are not in control of your own story." },
      ],
      explanation: md`Senior listeners in every room ask for the bottom line. Rehearse it so you can give it on demand.`,
      concepts: ["sp06.audience-adaptation"],
      difficulty: 2,
    },
    {
      id: "sp06-l04-q6",
      type: "order",
      prompt: "Order a five-day rehearsal plan.",
      items: ["Talk-through aloud from the three points", "Timed and recorded run, then review", "4/3/2 compression round", "Full dress rehearsal with slides and a listener", "Drill the opening, close and likely questions"],
      explanation: md`Structure first, then timing and feedback, then compression, then realism, then polishing the edges.`,
      concepts: ["sp06.rehearsal-method"],
      difficulty: 1,
    },
    {
      id: "sp06-l04-q7",
      type: "mcq",
      prompt: "You lose the thread in the middle of a talk. What is the best move?",
      options: [
        "Apologise and say you are nervous",
        "Pause, look at the message card or slide headline, say \"So the main point is...\" and continue with the next point",
        "Go back to the first slide and start again",
        "Fill the silence with \"um\" until you remember",
      ],
      answer: 1,
      explanation: md`A silent pause reads as thought. The message is your anchor; returning to it lets you rejoin the structure at the next point.`,
      concepts: ["sp06.rehearsal-method"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp06-l04-f1", front: "Why rehearse aloud?", back: "Silent rehearsal skips articulation, where English breaks under stress. Aloud moves sentences from building to retrieving.", concepts: ["sp06.rehearsal-method"] },
    { id: "sp06-l04-f2", front: "Task repetition (Bygate)", back: "Repeating the same speaking task improves fluency and accuracy on the repeat: attention moves from content to wording.", concepts: ["sp06.rehearsal-method"] },
    { id: "sp06-l04-f3", front: "4/3/2 (Maurice 1983, Nation 1989)", back: "Same content in 4, 3, then 2 minutes, to different listeners. Faster speech, fewer hesitations.", concepts: ["sp06.rehearsal-method"] },
    { id: "sp06-l04-f4", front: "What to memorise word for word", back: "Opening, close and transitions. Speak the body from three points.", concepts: ["sp06.rehearsal-method"] },
    { id: "sp06-l04-f5", front: "Reappraisal (Brooks 2014)", back: "Say \"I am excited\", not \"I am calm\". Speeches were rated more persuasive, competent and confident.", concepts: ["sp06.arousal-reappraisal"] },
    { id: "sp06-l04-f6", front: "Cyclic sighing", back: "Two inhales through the nose, one long slow exhale through the mouth. Daily 5 minutes improved mood (Balban et al. 2023).", concepts: ["sp06.slow-exhalation"] },
    { id: "sp06-l04-f7", front: "Power posing: status", back: "Hormonal effects failed to replicate (Ranehill et al. 2015); the original first author disowned them in 2016.", concepts: ["sp06.arousal-reappraisal"] },
    { id: "sp06-l04-f8", front: "7-38-55: what it really was", back: "Mehrabian 1967: judging liking from single words when tone and words conflicted. Not a rule for presentations.", concepts: ["sp06.arousal-reappraisal"] },
    { id: "sp06-l04-f9", front: "Ministry vs investors vs conference: lead with", back: "Ministry: the decision needed. Investors: the problem and the ask. Conference: a story and one idea.", concepts: ["sp06.audience-adaptation"] },
    { id: "sp06-l04-f10", front: "Always carry", back: "A 5-minute version and a 20-second BLUF answer, both rehearsed.", concepts: ["sp06.audience-adaptation"] },
  ],
};

export default lesson;
