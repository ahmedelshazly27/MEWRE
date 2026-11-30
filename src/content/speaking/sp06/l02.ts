import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp06-l02",
  title: "Openings, closings and stories",
  summary:
    "The first and last minute of a talk carry the most weight and are also when nerves peak. Script both word for word: open with a hook and the message, never with apologies or a long agenda; close with a summary, a clear call to action and a final line, and close again after the questions. In between, tell short stories with a situation, a complication, a resolution and a point.",
  minutes: 40,
  objectives: [
    "You can explain why openings and closings deserve the most preparation (serial position, anxiety, attention).",
    "You can write an opening that hooks and states the message in under 45 seconds.",
    "You can tell a 60-second story with situation, complication, resolution and point.",
    "You can write a close with a summary, a call to action and a final line, and a second close after Q&A.",
  ],
  concepts: [
    { id: "sp06.opening", name: "Hook-and-message opening", description: "The first 30 to 45 seconds: a hook (a question, a fact, a short story, the problem, a contrast) followed at once by the message and the roadmap. Scripted and memorised.", competency: "sp-presenting", related: ["sp06.primacy-recency", "sp06.one-message"] },
    { id: "sp06.closing", name: "Closing and the second close", description: "Summary of the message, a specific call to action, a final line; after Q&A, a 20-second second close so the talk ends on your message rather than the last question.", competency: "sp-presenting", related: ["sp06.primacy-recency"] },
    { id: "sp06.story-scr", name: "Situation, complication, resolution story", description: "A short story shape: the normal situation, what went wrong or changed, what was done and the result, and the point it proves. About 60 to 90 seconds in a talk.", competency: "sp-presenting", related: ["sp06.opening", "sp06.talk-structure"] },
    { id: "sp06.primacy-recency", name: "Primacy and recency", description: "In memory experiments, items at the start and end of a list are recalled best (the serial position effect). Applied to talks: the opening and close are where the message must be.", competency: "sp-presenting", related: ["sp06.opening", "sp06.closing"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why the edges of a talk matter most",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your pauses are worst in the first minute, when adrenaline is highest and nothing is automatic yet. That is also when the room decides whether to listen. If the first 45 seconds are memorised and the last 30 seconds are too, the two most dangerous moments of every talk become the two safest. A good story in the middle does the rest: you are telling something that happened, so you do not have to invent sentences.`,
        },
        {
          kind: "md",
          md: md`### The serial position effect

In free-recall experiments (Bennet Murdock, 1962, and many since), people hear a list and write down what they remember. Items at the **start** (primacy) and the **end** (recency) are recalled best; the middle sags. These are lists of words, not talks, so treat the transfer as a reasonable extrapolation, not a measured law of presentations. It is consistent with what speakers observe: attention is high at the start, drifts in the middle and comes back when you signal the end ("to close...").

Three design consequences:

1. **Put the message at both edges.** Say it in the first minute and in the last.
2. **Script the edges.** Memorise the opening and closing word for word. This removes formulation load exactly when stress is highest (the Speaking track's first module explains why prepared openings break the anxiety loop).
3. **Re-open attention in the middle.** A story, a question to the room or a clear signpost ("this is the important part") acts as a small new beginning.

### Openings: what works and what wastes the first minute

| Opening type | Example | Use when |
|---|---|---|
| **The problem** | "Last summer, dust cut this plant's output on some days by more than a cleaning crew could recover." (use your own measured figure) | Briefings, proposals |
| **A question they already have** | "How do we add solar without the grid noticing the clouds?" | Conferences, mixed audiences |
| **A short story** | "At six in the morning on the second day of a dust storm, the control room called me..." | Conferences, keynotes |
| **A fact you can source** | A number from a published report, with the source said aloud | Any, if it is surprising and true |
| **A contrast** | "Today we clean on the calendar. Imagine cleaning only when the panels tell us to." | Pitches, proposals (Duarte's 'what is vs what could be') |

Then, within the same 45 seconds: **the message and the roadmap** ("My proposal is... Three parts: ...").

What wastes it: apologising ("Sorry, my English..."), self-undermining ("I am not a good speaker"), long thanks, the agenda slide read aloud, technical trouble, and jokes that depend on a culture the room does not share. In formal Kuwaiti settings it is polite to greet the most senior person first; do it in one sentence, then hook.

### Stories: situation, complication, resolution

A story is the easiest thing to say fluently, because you are **retrieving** events in order instead of **constructing** an argument. It also persuades: Melanie Green and Timothy Brock (2000) showed that people absorbed (**transported**) in a narrative are more likely to adopt beliefs consistent with it, and less likely to counter-argue.

The shape, close to Minto's SCQA:

| Part | Content | About |
|---|---|---|
| **Situation** | Who, where, what was normal | 2 sentences |
| **Complication** | What went wrong or changed; the tension | 2 to 3 sentences |
| **Resolution** | What was done and what happened | 2 to 3 sentences |
| **Point** | Why you told it: link to your message | 1 sentence |

One concrete detail (a time, a place, a number) does more than three adjectives.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "A statistic not to repeat",
          md: md`You will often see "stories are 22 times more memorable than facts", usually attributed to the psychologist Jerome Bruner. I could not trace it to a study or a published text of his. Do not quote it in a talk; if you want to cite the effect of stories, use Green and Brock (2000) on narrative transportation, or check any figure in its original source first.`,
        },
        {
          kind: "flow",
          title: "The shape of a talk's edges",
          steps: [
            { label: "Greet (1 sentence)", detail: "The senior person first, if protocol needs it" },
            { label: "Hook", detail: "Problem, question, story, fact or contrast" },
            { label: "Message + roadmap", detail: "One sentence, then three parts" },
            { label: "Body", detail: "Points, with a story to re-open attention" },
            { label: "Close", detail: "Summary, call to action, final line" },
            { label: "Q&A, then close again", detail: "20 seconds: the message once more" },
          ],
          caption: "Memorise the first and last boxes word for word. The middle can be spoken from points.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Writing the first and last minute",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Rewriting a weak, pause-filled opening",
          given: md`Recorded rehearsal of a 10-minute talk to a ministry committee about a grid-connection delay: "Um, good morning everyone, thank you very much for having me, uh, sorry if my slides are a bit, um, busy. So, my name is, uh, and I work in the renewable sector, and today, uh, I'm going to talk about the, the substation, and first the agenda: background, then timeline, then issues, then, um, the way forward, and then questions."`,
          steps: [
            { md: md`**Count the cost.** About 70 words, seven fillers, one apology, no message. The committee knows nothing more after 30 seconds than before.` },
            { md: md`**Cut what the room does not need.** Your name and role may already be on the agenda; one clause is enough. The apology goes. The agenda becomes a one-line roadmap after the message.` },
            { md: md`**Choose a hook.** For a committee, the problem stated in their terms: "The plant will be ready in June. Its connection to the grid will not be, unless we decide something today."` },
            { md: md`**State the message.** "I am asking for approval to fund temporary connection works, which recovers most of the delay for a small share of the contingency." (Use the real figures from your project.)` },
            { md: md`**Add the roadmap with signposts.** "Three parts: why the connection is late, the two options, and what I need from you."` },
            { md: md`**Memorise and rehearse it aloud** ten times, standing, until it comes out without pauses. Then stop changing it.` },
          ],
          result: md`"Good morning, and thank you, [senior person's title]. The plant will be ready in June. Its connection to the grid will not be, unless we decide something today. I am asking for approval to fund temporary connection works, which recovers most of the delay for a small share of the contingency. Three parts: why the connection is late, the two options, and what I need from you." About 60 words, 25 seconds, no fillers, and the committee knows exactly why you are there.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Building a 60-second story from a project memory",
          given: md`Raw memory, told the way you would tell it unprepared: "There was this time with the inverters, it was summer, very hot, and they kept tripping, I think it was, um, the temperature or maybe the firmware, and we called the supplier, and it took long, and finally we found it, and so, yeah, monitoring is important."`,
          steps: [
            { md: md`**Situation (who, where, normal):** "In my first summer on a PV project, the plant was running well, and the inverter stations were the part nobody worried about."` },
            { md: md`**Complication (tension, one concrete detail):** "Then, on the hottest afternoons, inverters started tripping, one or two at a time, always after two o'clock. Each trip lost output for the rest of the peak."` },
            { md: md`**Resolution (what was done, the result):** "We pulled the temperature logs from the inverter cabinets and laid them next to the trip times. The trips started when the cabinet air passed the inverter's temperature limit. The ventilation filters were clogged with dust. Cleaning them fixed the trips." (Keep only details that are true in your memory.)` },
            { md: md`**Point (link to the message):** "The data had been there all summer. Nobody was looking at it. That is why I want monitoring that raises an alarm, not just a logbook."` },
            { md: md`**Check the length.** About 120 words: roughly 60 seconds at your rate. Tell it aloud three times; the order of events carries you.` },
          ],
          result: md`The rambling version had events but no tension, no detail and a moral tacked on ("monitoring is important"). The rebuilt story has a clear before and after, one concrete time (after two o'clock), a cause found by evidence, and a point that leads into your message. Use stories from your own work only, and only details you are sure of.`,
        },
        {
          kind: "md",
          md: md`### Phrases to memorise: openings and closings

| Instead of... | Say... |
|---|---|
| "Sorry, my English is not perfect." | (Nothing. Start with the hook.) |
| "Sorry, this slide is busy." | (Fix the slide, or say "Look only at the red line.") |
| "So, today I will talk about..." | "Here is the problem we need to solve today." |
| "The agenda is: background, then..." | "Three parts: ..., ... and ..." |
| "I think that's all. Any questions?" | "So, to sum up: ... What I need from you is ... Thank you." |
| (After the last question) "OK, thank you." | "Thank you for the questions. To bring it back to one sentence: ..." |
| "That's the end of my presentation." | "If you remember one thing, remember this: ..." |`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Tell a 60-second story of a problem you solved at work: situation, complication, resolution, point.",
              "Open a 10-minute ministry briefing on a project delay: greeting, hook, message, roadmap.",
              "Close a conference talk on solar in the Gulf: summary, call to action, final line.",
              "Tell the story of how you came to work in renewable energy, ending with what it taught you.",
              "Give the second close after Q&A for a proposal you made to your director.",
            ],
            frame: "Past-Present-Future",
            prep: 15,
            seconds: 60,
          },
          caption: "Past-Present-Future maps onto a story: what it was, what changed and what we do now. Record, listen once, and retell it shorter.",
        },
      ],
    },
    {
      layer: "field",
      title: "Edges for the ministry, investors and the conference stage",
      blocks: [
        {
          kind: "md",
          md: md`### Openings and closings by room

| | Opening | Closing |
|---|---|---|
| **Ministry official** | One-sentence greeting to the most senior person, then the decision you need in sentence two or three | The decision restated, the deadline, who does what next; offer a one-page note |
| **Investors** | The problem and who has it, in the first minute; not your company history | The ask (amount, what it buys, the milestone it reaches), then one line on why you |
| **Conference** | A story, a striking sourced fact or a question the room has | The one idea, what to do with it on Monday, a final line; thank the chair |

**The second close.** Q&A often ends on a side issue or a hostile question. Ask the chair for 20 seconds after the last question and bring it back: "Thank you for the questions. In one sentence: ..." The last words the room hears are then yours.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong at the edges",
          md: md`- **Improvising the opening.** "I will see how I feel" means the most stressed minute of the talk is also the least prepared. Memorise it.
- **Opening with an apology.** It asks the audience to look for your weaknesses. Your English is good enough; your structure will prove it.
- **A joke that needs context.** Humour that works in a Dutch office or a diwaniya may fall flat in a formal ministry room or a mixed conference. Use a story instead.
- **A story with no point.** If you cannot say in one sentence why you told it, cut it.
- **Ending on "Any questions?"** The talk fades out. Close first, then invite questions, then close again.
- **Invented details.** A story that is improved in the retelling can be checked and will cost your credibility. Keep it true.`,
        },
        {
          kind: "checklist",
          title: "Opening and closing checklist",
          items: [
            "The opening is written word for word and lasts under 45 seconds.",
            "The hook is followed immediately by the one-sentence message and a three-part roadmap.",
            "No apology, no self-undermining, no agenda read aloud.",
            "At least one 60 to 90 second story with situation, complication, resolution and point.",
            "The close states the summary, a specific call to action and a final line.",
            "A 20-second second close is ready for after the questions.",
            "I have rehearsed the opening and close aloud at least ten times each.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp06-l02-p1",
            type: "short",
            prompt: md`For a talk you will really give (a briefing, a pitch or a conference slot), write: (1) the opening, word for word, under 80 words; (2) one 60 to 90 second story from your own work in situation, complication, resolution, point form; (3) the close, word for word, with a call to action; (4) the 20-second second close after Q&A.`,
            rubric: [
              "Opening has a clear hook and states the message and roadmap within about 45 seconds, with no apology or filler.",
              "Story has all four parts, at least one concrete detail, and a point that links to the message.",
              "Story contains only details the writer could stand behind (no invented numbers or quotes).",
              "Close restates the message, gives a specific call to action (who does what, by when) and ends on a strong final line.",
              "Second close is short and returns to the one-sentence message.",
              "Register fits the room (formal for officials, concise for investors, engaging for a conference).",
            ],
            modelAnswer: md`**Talk:** 12-minute conference talk on cleaning PV plants in dust (illustrative).

**Opening (about 65 words):** "Good morning. Every PV plant in the Gulf has a cleaning schedule. Most of them are written on a calendar. The dust does not read the calendar. My message today is simple: schedule cleaning on measured soiling, not on dates. I will show you three things: what calendar cleaning misses, how to measure soiling cheaply, and what the change is worth."

**Story:** *Situation:* "A few years ago I visited a plant that cleaned every two weeks, like clockwork." *Complication:* "A dust storm arrived two days after a cleaning. For almost two weeks the output stayed well below normal, and the schedule said: not yet." *Resolution:* "The site team started checking a pair of reference cells, one cleaned daily and one left dirty, and cleaned when the gap passed a threshold." *Point:* "The calendar was the problem, not the crew."

**Close:** "So, to sum up: dust is irregular, so cleaning must be too. Measure soiling, set a threshold, clean on the trigger. If you run a plant, try it on one block for one season and compare. If you remember one thing: clean on measurement, not on the calendar. Thank you."

**Second close:** "Thank you for the questions. To bring it back to one line: the dust does not read the calendar, so neither should your cleaning crew."`,
            explanation: md`Strong answers make the edges carry the message and keep stories short, concrete and true.`,
            concepts: ["sp06.opening", "sp06.closing", "sp06.story-scr"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp06-r1", "sp06-r2", "sp06-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp06-l02-q1",
      type: "mcq",
      prompt: "Why memorise the first 45 seconds of a talk word for word?",
      options: [
        "Because audiences prefer recited speech",
        "Because the opening is when stress peaks and attention is highest, so removing formulation load there protects fluency where it matters most",
        "Because the whole talk should be memorised",
        "Because it is required by protocol",
      ],
      answer: 1,
      explanation: md`Adrenaline is highest at the start and nothing is yet automatic. A memorised opening means your brain only has to say it, not build it, while the audience decides whether to listen.`,
      concepts: ["sp06.opening", "sp06.primacy-recency"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp06-l02-q2",
      type: "order",
      prompt: "Order the parts of a short story for a talk.",
      items: ["Situation", "Complication", "Resolution", "Point"],
      explanation: md`Normal state, what went wrong, what was done and the result, why you told it. Without the point, the story is an anecdote.`,
      concepts: ["sp06.story-scr"],
      difficulty: 1,
    },
    {
      id: "sp06-l02-q3",
      type: "multi",
      prompt: "Which openings waste the first minute? (Select all that apply.)",
      options: [
        "\"Sorry, my English is not very good.\"",
        "\"The plant will be ready in June. Its grid connection will not be, unless we decide today.\"",
        "Reading the agenda slide item by item",
        "\"I am not really a presenter, but I will try.\"",
        "A one-sentence greeting to the senior official, then the problem",
      ],
      answer: [0, 2, 3],
      explanation: md`Apologies and self-undermining invite the audience to look for weakness; a read agenda delays the message. A short protocol greeting followed by the problem is a strong start.`,
      concepts: ["sp06.opening"],
      difficulty: 1,
    },
    {
      id: "sp06-l02-q4",
      type: "mcq",
      prompt: "What does the serial position effect, as measured by Murdock (1962), actually show?",
      options: [
        "That talks should be no longer than 18 minutes",
        "That in free recall of a word list, items at the start and end are remembered best",
        "That stories are 22 times more memorable than facts",
        "That audiences remember 7 % of words and 55 % of body language",
      ],
      answer: 1,
      explanation: md`It is a list-memory finding. Applying it to talks (message at both edges) is a sensible extrapolation, not a direct measurement. The 22-times figure has no traceable source, and the 7-38-55 claim is a misreading of Mehrabian.`,
      concepts: ["sp06.primacy-recency"],
      difficulty: 2,
    },
    {
      id: "sp06-l02-q5",
      type: "decision",
      prompt: md`The last question in your conference Q&A is a long complaint about a competitor's technology. You answer it briefly. The chair says "Thank you" and starts to stand. What do you do?`,
      options: [
        { text: "Say \"Thank you\" and sit down.", score: 0.3, feedback: "Polite, but the room's last memory is the complaint, not your message." },
        { text: "Ask for ten seconds: \"Thank you for the questions. To bring it back to one line: ...\" then thank the chair.", score: 1, feedback: "The second close: short, respectful of the chair's time, and the last words are your message." },
        { text: "Start a two-minute summary of the whole talk.", score: 0.2, feedback: "It overruns the chair's schedule and loses goodwill. The second close is one or two sentences." },
      ],
      explanation: md`Prepare the second close in advance so it takes 10 to 20 seconds. Recency means the end of the session is remembered, so make it your message.`,
      concepts: ["sp06.closing"],
      difficulty: 2,
    },
    {
      id: "sp06-l02-q6",
      type: "mcq",
      prompt: "Which is the strongest close for a ministry briefing?",
      options: [
        "\"That's all from my side. Any questions?\"",
        "\"Thank you for your time and attention.\"",
        "\"To sum up: the connection is late, option B recovers most of the delay. I need your approval by Thursday so the contractor can mobilise next week. I will send a one-page note today.\"",
        "\"I hope this was useful.\"",
      ],
      answer: 2,
      explanation: md`It restates the message, gives a specific call to action with a date and says what happens next. The others fade out.`,
      concepts: ["sp06.closing"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp06-l02-f1", front: "Primacy and recency", back: "Items at the start and end of a list are recalled best (serial position effect, Murdock 1962). Put the message at both edges of the talk.", concepts: ["sp06.primacy-recency"] },
    { id: "sp06-l02-f2", front: "Five hooks", back: "The problem; a question they have; a short story; a sourced fact; a contrast of what is and what could be.", concepts: ["sp06.opening"] },
    { id: "sp06-l02-f3", front: "After the hook, within 45 seconds", back: "The one-sentence message and a three-part roadmap.", concepts: ["sp06.opening"] },
    { id: "sp06-l02-f4", front: "Never open with", back: "An apology, self-undermining, long thanks, the agenda read aloud, a culture-dependent joke.", concepts: ["sp06.opening"] },
    { id: "sp06-l02-f5", front: "Story shape", back: "Situation, complication, resolution, point. About 60 to 90 seconds, one concrete detail.", concepts: ["sp06.story-scr"] },
    { id: "sp06-l02-f6", front: "Why stories persuade (Green and Brock, 2000)", back: "Narrative transportation: absorbed listeners adopt story-consistent beliefs and counter-argue less.", concepts: ["sp06.story-scr"] },
    { id: "sp06-l02-f7", front: "Why stories help your fluency", back: "You retrieve events in order instead of constructing an argument, so formulation load drops.", concepts: ["sp06.story-scr"] },
    { id: "sp06-l02-f8", front: "Three parts of a close", back: "Summary of the message; a specific call to action (who, what, by when); a final line.", concepts: ["sp06.closing"] },
    { id: "sp06-l02-f9", front: "The second close", back: "After Q&A, 10 to 20 seconds: \"Thank you for the questions. To bring it back to one line: ...\"", concepts: ["sp06.closing"] },
    { id: "sp06-l02-f10", front: "\"Stories are 22 times more memorable\"", back: "No traceable source. Do not quote it; cite Green and Brock (2000) instead.", concepts: ["sp06.story-scr"] },
  ],
};

export default lesson;
