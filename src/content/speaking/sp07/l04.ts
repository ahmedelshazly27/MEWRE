import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp07-l04",
  title: "Speaking up in meetings, being concise, and directness across cultures",
  summary:
    "Meetings move fast: turns change in a fraction of a second, so a second-language speaker who formulates while waiting misses the window. Learn to prepare your entry, take and hold the floor politely, say it in one headline and two supports, and adjust your directness for Kuwaiti, Dutch and American rooms.",
  minutes: 40,
  objectives: [
    "You can explain why turn-taking speed disadvantages second-language speakers and how prepared entry phrases help.",
    "You can enter, hold and close a turn in a meeting with polite, memorised phrases.",
    "You can make a meeting contribution in a headline plus at most two supports, in under 30 seconds.",
    "You can adjust the directness of disagreement and feedback for Kuwaiti, Dutch and American settings.",
  ],
  concepts: [
    { id: "sp07.turn-taking-gap", name: "The turn-taking gap", description: "Across languages, the typical gap between conversational turns is around 200 milliseconds (Stivers and colleagues, 2009), so speakers plan their turn while still listening; a second-language speaker who starts formulating only at the gap misses it.", competency: "sp-presence", related: ["sp07.entry-phrases"] },
    { id: "sp07.entry-phrases", name: "Entry and floor-holding phrases", description: "Memorised phrases that take a turn ('Can I add one point?'), hold it ('Let me finish this thought') and close it ('That's my point'), giving you time to formulate while sounding in control.", competency: "sp-presence", related: ["sp07.turn-taking-gap", "sp07.headline-first"] },
    { id: "sp07.headline-first", name: "Headline first", description: "A meeting contribution that opens with the conclusion in one sentence, adds at most two supports, and stops; BLUF applied to a single turn.", competency: "sp-presence", related: ["sp07.entry-phrases"] },
    { id: "sp07.directness-calibration", name: "Calibrating directness", description: "Adjusting how explicitly you disagree and give negative feedback to the culture of the room: Erin Meyer's culture map places the Netherlands among the most direct and high-context cultures such as many in the Gulf among the most indirect.", competency: "sp-presence", related: ["sp07.headline-first"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why meetings are hard, and the mechanism behind it",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In meetings with contractors, consultants and senior officials, the person who speaks clearly and early shapes the decision. If you wait until your sentence is perfect, the topic has moved on; if you jump in unprepared, you lose the thread halfway and it looks like you have nothing to say. You also move between three cultures of directness: Kuwaiti ministry meetings, the Dutch style you learned in the Netherlands, and American investors. The same sentence lands differently in each.`,
        },
        {
          kind: "md",
          md: md`### The 200-millisecond problem

Tanya **Stivers** and colleagues (*PNAS*, 2009) measured turn transitions in ten languages, from Japanese to Danish to ǂĀkhoe Haiǁom. In all of them, the most common gap between one person finishing and the next starting was around **200 milliseconds**, with only modest differences between languages. Producing even a single word takes longer than that, so, as Stephen **Levinson** (*Trends in Cognitive Sciences*, 2016) argued, speakers must **plan their turn while still listening** and launch it as the other person finishes.

In Levelt's terms, you must conceptualise and formulate *in parallel with* understanding someone else. In a second language that double load is heavy. The result: you wait for a gap, then start formulating, and by the time you have your sentence, someone else is speaking. The fix is not to think faster. It is to **reduce what you have to formulate live**:

1. **Prepare your point before the gap.** While others speak, decide your headline in a few words and note it down.
2. **Enter with a memorised phrase.** "Can I add one point here?" takes no formulation effort and buys you two or three seconds.
3. **Use a structure you know.** Headline, then at most two supports. You never have to decide what comes next.

### Headline first

Military and business writing call this **BLUF** (bottom line up front). In a meeting turn it means: say the conclusion in the first sentence, then support it, then stop. Three reasons it helps you specifically: listeners get the point even if you stumble later; you have committed to a structure, which keeps the thread; and senior people, who are often waiting for the conclusion, stop interrupting you to ask for it.

### Directness differs by culture

Edward T. **Hall** (*Beyond Culture*, 1976) distinguished **low-context** communication (meaning is in the explicit words) from **high-context** communication (meaning is in the relationship, the setting and what is left unsaid). Erin **Meyer** (*The Culture Map*, 2014) refined this into separate scales. Two matter here:

- **Communicating** (low-context vs high-context): the United States sits at the extreme low-context end; Arab cultures are generally placed towards the high-context end.
- **Evaluating** (direct vs indirect negative feedback): the Netherlands is among the most direct; the United States is more indirect than its low-context communication suggests (criticism is often wrapped in positives); many Middle Eastern and Asian cultures are more indirect still.`,
        },
        {
          kind: "md",
          md: md`| Setting | Disagreement sounds like | Feedback sounds like | What to adjust |
|---|---|---|---|
| **Kuwaiti ministry** | Indirect in the meeting, especially with seniors; real disagreement often handled privately afterwards | Softened, relationship first; open criticism of someone in front of others damages face | Raise concerns as questions or risks; disagree with a senior person one-to-one; greet and connect before business |
| **Dutch** | Direct and open: "I don't agree, because..." is normal and not personal | Direct: "This part is not good enough" | Do not read bluntness as hostility; state your view plainly; consensus is built by open debate |
| **American** | Fairly direct about actions, positive in tone | Positive framing first ("This is great, one thing I'd change..."); strong words like "concerned" can mean serious trouble | Lead with what works; label problems clearly but politely; expect enthusiasm to be slightly inflated |

Meyer's terms for this are **upgraders** (words that strengthen a message: "absolutely", "totally wrong") and **downgraders** (words that soften it: "maybe", "a bit", "I wonder if"). Cultures that are direct about feedback use more upgraders; indirect ones use more downgraders.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before you generalise",
          md: md`Meyer's published maps include Saudi Arabia and other countries but, as far as this lesson could confirm, do not give a separate position for Kuwait. The Kuwaiti row in the table above is a general description of Gulf ministry practice consistent with Hall's high-context classification of Arab cultures, not a measured result. Individuals vary widely, and many Kuwaiti officials educated abroad switch styles easily. Check the placements in the latest edition of *The Culture Map* before quoting them.`,
        },
        {
          kind: "flow",
          title: "A meeting turn",
          steps: [
            { label: "Listen and note", detail: "Write your headline in three words while others speak" },
            { label: "Enter", detail: "'Can I add one point here?' (memorised)" },
            { label: "Headline", detail: "The conclusion in one sentence" },
            { label: "Two supports at most", detail: "Reasons, a number or an example" },
            { label: "Close and hand back", detail: "'That's my point.' or a question to the chair" },
          ],
          caption: "Prepared entry, headline first, short supports, clear close. Under 30 seconds.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drilling concise contributions",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "From a late, rambling contribution to a headline",
          given: md`Illustrative. In a project meeting with an EPC contractor, the contractor proposes moving the inverter delivery four weeks later. You disagree. Your actual contribution, 70 seconds, after waiting for a gap that took three minutes: "Ehh, yes, about this, I just want to say, maybe, because we have, ehh, the grid connection, and, the, the study from the transmission, it's also connected, so if we move this, maybe, ehh, it will be a problem with the, how do you say, the commissioning, and also the summer, and, ehh, I'm not sure, but I think we should maybe check." The chair moves on without a decision.`,
          steps: [
            { md: md`**Step 1, diagnose.** The point (the delay pushes commissioning into summer and risks the grid date) was buried at the end. Five downgraders ("maybe" three times, "I'm not sure", "I think") made a real risk sound like a guess. No ask, so no decision.` },
            { md: md`**Step 2, prepare while listening.** As the contractor speaks, write: "4 wks late = commissioning in July. Grid date at risk. Ask: keep date or show recovery." That is your whole turn.` },
            { md: md`**Step 3, enter with a memorised phrase.** At the next pause: "Can I come in on the delivery date?" Nobody refuses this, and it gives you two seconds.` },
            { md: md`**Step 4, headline.** "I can't accept a four-week slip without a recovery plan." Clear, polite, one sentence. In this mixed Kuwaiti and international room, it states the position without attacking anyone.` },
            { md: md`**Step 5, two supports.** "First, it moves commissioning into July, when heat derating makes testing harder. Second, the transmission study assumes our original energisation date."` },
            { md: md`**Step 6, close with an ask.** "So I'd like either the original date or a recovery plan by next Thursday. That's my point." Then silence.` },
          ],
          result: md`"Can I come in on the delivery date? | I can't accept a four-week slip without a recovery plan. | First, it moves commissioning into July, when heat makes testing harder. | Second, the transmission study assumes our original energisation date. | So I'd like either the original date or a recovery plan by next Thursday. That's my point." (about 60 words, 25 seconds)`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "The contractor proposes a four-week delay to a delivery. Disagree, headline first, with one ask.",
              "Your director asks the room: 'Any concerns before we approve this?' You have one concern. Enter and say it in 20 seconds.",
              "An American investor says: 'This is great, I love it.' Ask what one thing they would change.",
              "A Dutch consultant says bluntly: 'Your timeline is unrealistic.' Respond calmly and directly.",
              "Someone interrupts you halfway through your point. Hold the floor politely and finish.",
              "At the end of a meeting the chair asks you to summarise the decision and next steps in 30 seconds.",
            ],
            frame: "BLUF",
            prep: 15,
            seconds: 45,
          },
          caption: "Bottom line in the first sentence, at most two supports, then a clear close. Stop the timer when you finish: shorter is better if the point is complete.",
        },
        {
          kind: "md",
          md: md`### Phrases to memorise

| Purpose | Instead of... | Say... |
|---|---|---|
| Entering | (waiting for a perfect gap) | "Can I add one point here?" / "Can I come in on that?" |
| Building on others | "Yes, also, same, but..." | "Building on what Ahmed said..." |
| Holding the floor | (stopping when interrupted) | "Let me just finish this point, then I'll hand back." |
| Disagreeing, Kuwaiti senior | "No, this is wrong." | "Can I raise one risk with this approach?" (then privately: "Can I share a concern from the meeting?") |
| Disagreeing, Dutch | "Maybe, perhaps, I'm not sure, but..." | "I see it differently, because..." |
| Disagreeing, American | "That's a bad idea." | "I like the direction. My concern is the timeline." |
| Being concise | "So, basically, what I want to say is..." | "In short: ..." / "The bottom line is..." |
| Closing | "So, yeah, that's it, I think." | "That's my point." / "That's all from me." |
| Getting a decision | "Maybe we should check." | "Can we agree that [X] by [date]?" |`,
        },
        {
          kind: "question",
          question: {
            id: "sp07-l04-p2",
            type: "numeric",
            prompt: md`A 60-minute meeting has 8 participants, and the chair takes 20 minutes. If the remaining time were shared equally, how many minutes would each other participant get?`,
            answer: 5.7,
            tolerance: { abs: 0.1 },
            unit: "min",
            explanation: md`$(60 - 20) / 7 \approx 5.7$ minutes each. A two-minute ramble uses over a third of your share; a 25-second headline turn lets you contribute several times.`,
            concepts: ["sp07.headline-first"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Meetings at the ministry, with investors and across cultures",
      blocks: [
        {
          kind: "md",
          md: md`### Practical rules

- **Speak in the first ten minutes.** A short, safe contribution early (a question, a confirmation of a fact) makes your later contributions easier, because you have already broken the silence. This is a practitioner rule, not a research finding, but it works for most people.
- **Bring three headlines.** Before any important meeting, write the two or three points you want to make, each in one sentence. You will not need to formulate them live.
- **Use the chair.** In ministry meetings, address contributions to the chair: "Sir, can I add one point on the timeline?" It respects hierarchy and gets you the floor.
- **Disagree with seniors privately.** In a Kuwaiti setting, raise a risk as a question in the meeting, and the real disagreement one-to-one afterwards. With Dutch colleagues, open disagreement in the meeting is expected.
- **Summarise at the end.** "So we agreed three things: ... Did I miss anything?" The person who summarises often ends up writing the minutes, which is power.`,
        },
        {
          kind: "xref",
          to: "m13-l01",
          note: "How the ministry's hierarchy, approvals and informal authority work, which shapes who speaks when in a ministry meeting.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Waiting for a perfect sentence.** The gap closes in a fraction of a second. Enter with a phrase, then formulate.
- **Burying the point.** Context first, point last: the chair moves on before you reach it.
- **Too many downgraders.** "Maybe", "I think", "a bit" stacked together make a real risk sound optional.
- **Dutch bluntness in a Kuwaiti room.** "This plan is not realistic" said to a senior official in front of others can cost the relationship. Same content, as a question: "What would we need to make this date realistic?"
- **Kuwaiti indirectness with Dutch partners.** They may not hear "we might consider looking at the date" as disagreement at all.
- **Reading American enthusiasm as a yes.** "Love it" is not a commitment. Ask for the next step.`,
        },
        {
          kind: "checklist",
          title: "Before an important meeting",
          items: [
            "Three headlines written, one sentence each.",
            "Entry phrase and closing phrase chosen.",
            "Who is the most senior person, and how will I address them?",
            "What directness does this room expect: Kuwaiti, Dutch, American, mixed?",
            "Which concern, if any, should I raise privately instead of in the room?",
            "My first short contribution planned for the first ten minutes.",
          ],
        },
        { kind: "scenario", scenario: "sp07-s2" },
        {
          kind: "question",
          question: {
            id: "sp07-l04-p1",
            type: "short",
            prompt: md`You believe a proposed tender schedule is too short to allow proper grid studies. Write what you would say, word for word, in three settings: (a) in a ministry meeting chaired by your director, with an assistant undersecretary present; (b) to the Dutch technical adviser on the same project, one-to-one; (c) to an American investor in your venture who asks you on a call whether such tight government schedules are a risk for start-ups selling into the sector.`,
            rubric: [
              "Each version is headline first, with at most two supports, and under about 60 words.",
              "(a) raises the concern respectfully, addresses the chair, frames it as a risk or question, and does not criticise anyone in front of seniors.",
              "(b) is plainly direct and gives the reason, without excessive downgraders.",
              "(c) is positive in framing, clear about the risk, and keeps confidential ministry information out of a private venture conversation.",
              "Each ends with an ask, a next step or a clear close.",
              "Natural, idiomatic English with no fillers.",
            ],
            modelAnswer: md`**(a) Ministry meeting:** "Sir, can I add one point on the schedule? I see a risk with the grid studies. At the current dates, the transmission study would have about six weeks, and these studies usually need more. Could we ask the planning team to confirm the time they need before we fix the dates?"

**(b) Dutch adviser:** "I think the schedule is too short. The grid studies need more time than it allows, and if we compress them we'll pay for it at commissioning. I'd like your support to propose a longer study window."

**(c) American investor:** "Good question. In general, yes: tight public schedules are a real risk for start-ups, because a delayed study can push out procurement. I can't talk about specific ministry projects, but our plan assumes delays and keeps our runway independent of any single tender."`,
            explanation: md`Same message, three levels of directness: a respectful risk question to the chair, plain disagreement with the Dutch adviser, and a positive but clear answer for the investor that protects ministry confidentiality.`,
            concepts: ["sp07.directness-calibration", "sp07.headline-first"],
            difficulty: 3,
          },
        },
        { kind: "sources", refs: ["sp07-r8", "sp07-r9"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp07-s2",
      title: "The meeting that moves on without you",
      context: md`A ministry coordination meeting with the EPC contractor, an international consultant and your director in the chair. The agenda item is the commissioning plan. You have a concern about testing in summer heat.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The consultant is presenting. You have about two minutes before the chair will ask for comments. What do you do now?`,
          choices: [
            { text: "Listen and write your headline: 'Summer testing risk. Ask: heat derating test plan.'", next: "n2", score: 10, feedback: "Preparing during the listening is what lets you hit the turn window." },
            { text: "Start drafting a full paragraph in your head.", next: "n2", score: 4, feedback: "You will still be drafting when the gap comes. A few words are enough." },
            { text: "Wait and decide what to say when the chair asks.", next: "n2", score: 1, feedback: "Formulating at the gap is exactly what makes you miss it." },
          ],
        },
        n2: {
          md: md`The chair says: "Comments?" The contractor's project director immediately starts speaking about the cable delivery. He finishes after a minute, and there is a short pause.`,
          choices: [
            { text: "'Sir, can I add one point on the commissioning plan?'", next: "n3", score: 10, feedback: "A memorised entry addressed to the chair: respectful and effective." },
            { text: "Wait for a longer pause to be polite.", score: 2, feedback: "The chair moves to the next item. Your concern is now an email nobody reads." },
            { text: "Start with 'Ehh, maybe, I'm not sure, but about the testing...'", next: "n3", score: 4, feedback: "You get the floor, but the downgraders weaken the point before you make it." },
          ],
        },
        n3: {
          md: md`The chair nods. You have the floor.`,
          choices: [
            { text: "'The plan puts performance testing in July. Heat derating could make the results unrepresentative. Can the contractor show how the test plan accounts for it, by next week's meeting?'", next: "n4", score: 10, feedback: "Headline, one support, one ask. About 30 words." },
            { text: "Explain the physics of inverter derating in detail for two minutes.", next: "n4", score: 3, feedback: "Accurate but too long: the chair interrupts to ask what you want." },
          ],
        },
        n4: {
          md: md`The contractor's project director cuts in: "That's not a problem, we have done this many times."`,
          choices: [
            { text: "'Good to hear. Then it should be easy to share the test procedure. Could we have it by Thursday?'", score: 10, feedback: "You keep the tone positive and convert reassurance into a dated deliverable." },
            { text: "'That's not true, your last project had problems.'", score: 1, feedback: "An accusation in front of the director and the consultant damages the relationship and the meeting." },
            { text: "Say nothing, since he sounds confident.", score: 2, feedback: "Confidence is not evidence. Ask for the document." },
          ],
        },
      },
      concepts: ["sp07.entry-phrases", "sp07.headline-first", "sp07.turn-taking-gap"],
    },
  ],
  quiz: [
    {
      id: "sp07-l04-q1",
      type: "mcq",
      prompt: md`Stivers and colleagues (2009) found that the typical gap between turns across ten languages is about:`,
      options: ["20 milliseconds", "200 milliseconds", "2 seconds", "5 seconds"],
      answer: 1,
      explanation: md`About 200 ms. Since producing a word takes longer, speakers plan while listening (Levinson, 2016).`,
      concepts: ["sp07.turn-taking-gap"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp07-l04-q2",
      type: "mcq",
      prompt: md`Why do memorised entry phrases help a second-language speaker in meetings?`,
      options: [
        "They sound more native",
        "They take the floor without live formulation, buying a few seconds to formulate the point",
        "They make the chair like you",
        "They replace the need for a point",
      ],
      answer: 1,
      explanation: md`A formulaic entry is retrieved whole, so you take the turn on time and formulate the headline during it.`,
      concepts: ["sp07.entry-phrases"],
      difficulty: 1,
    },
    {
      id: "sp07-l04-q3",
      type: "order",
      prompt: "Order a strong meeting turn.",
      items: ["Write your headline while others speak", "Enter with a memorised phrase", "State the headline", "Give at most two supports", "Close with an ask or 'That's my point'"],
      explanation: md`Prepare, enter, headline, support, close.`,
      concepts: ["sp07.headline-first", "sp07.entry-phrases"],
      difficulty: 1,
    },
    {
      id: "sp07-l04-q4",
      type: "decision",
      prompt: md`In a ministry meeting, the assistant undersecretary proposes a timeline you think is unrealistic. Best response in the meeting?`,
      options: [
        { text: "'Can I raise one risk on the timeline? The grid study alone usually needs about eight weeks. Could we check with planning before fixing the date?' Then discuss further with him privately.", score: 1, feedback: "Respectful, specific and actionable, with real disagreement kept for a private conversation." },
        { text: "'This timeline is not realistic.'", score: 0.2, feedback: "Fine in a Dutch room; in front of a senior Kuwaiti official it risks face and the relationship." },
        { text: "Say nothing and email your concerns later to the whole team.", score: 0.3, feedback: "Silence lets the decision stand, and a group email can be more public than the meeting." },
      ],
      explanation: md`Calibrate directness to the room: a risk framed as a question in public, the full disagreement one-to-one.`,
      concepts: ["sp07.directness-calibration"],
      difficulty: 2,
    },
    {
      id: "sp07-l04-q5",
      type: "multi",
      prompt: md`According to Meyer's culture map, which are accurate? (Select all that apply.)`,
      options: [
        "The Netherlands is among the most direct cultures in giving negative feedback.",
        "The United States is at the low-context end of the communicating scale.",
        "Americans typically give negative feedback more bluntly than the Dutch.",
        "Arab cultures are generally placed towards the high-context end.",
      ],
      answer: [0, 1, 3],
      explanation: md`American communication is explicit, but negative feedback is usually wrapped in positives, so it is more indirect than Dutch feedback.`,
      concepts: ["sp07.directness-calibration"],
      difficulty: 2,
    },
    {
      id: "sp07-l04-q6",
      type: "mcq",
      prompt: md`Which is the best headline-first version of: "So, because of the summer, and the study, I think maybe the testing could be a problem, we should check"?`,
      options: [
        "'There are many factors to consider about testing.'",
        "'Summer testing is a risk to the results: can the contractor show how the plan handles heat by Thursday?'",
        "'I'm not sure, but maybe testing is a bit of a problem.'",
        "'Let me explain the background of inverter derating first.'",
      ],
      answer: 1,
      explanation: md`It states the conclusion first, removes downgraders and ends with a dated ask.`,
      concepts: ["sp07.headline-first"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp07-l04-f1", front: "Typical gap between turns (Stivers et al., 2009)", back: "About 200 milliseconds, across ten languages. Speakers plan while listening.", concepts: ["sp07.turn-taking-gap"] },
    { id: "sp07-l04-f2", front: "Why you miss the window in meetings", back: "You start formulating at the gap. Prepare the headline while listening and enter with a memorised phrase.", concepts: ["sp07.turn-taking-gap"] },
    { id: "sp07-l04-f3", front: "Entry phrase", back: "'Can I add one point here?' / 'Can I come in on that?'", concepts: ["sp07.entry-phrases"] },
    { id: "sp07-l04-f4", front: "Holding the floor", back: "'Let me just finish this point, then I'll hand back.'", concepts: ["sp07.entry-phrases"] },
    { id: "sp07-l04-f5", front: "A meeting turn in one line", back: "Headline, at most two supports, an ask, 'That's my point.' Under 30 seconds.", concepts: ["sp07.headline-first"] },
    { id: "sp07-l04-f6", front: "High vs low context (Hall, 1976)", back: "Low context: meaning in the explicit words. High context: meaning in relationship, setting and what is unsaid.", concepts: ["sp07.directness-calibration"] },
    { id: "sp07-l04-f7", front: "Upgraders and downgraders (Meyer)", back: "Upgraders strengthen ('absolutely', 'totally'); downgraders soften ('maybe', 'a bit', 'I wonder if').", concepts: ["sp07.directness-calibration"] },
    { id: "sp07-l04-f8", front: "Disagreeing with a senior official in Kuwait", back: "In the meeting: a risk framed as a question. The real disagreement: one-to-one afterwards.", concepts: ["sp07.directness-calibration"] },
    { id: "sp07-l04-f9", front: "Disagreeing with a Dutch colleague", back: "'I see it differently, because...' Plain, reasoned, not personal.", concepts: ["sp07.directness-calibration"] },
    { id: "sp07-l04-f10", front: "Instead of 'Maybe we should check.'", back: "'Can we agree that [X] by [date]?'", concepts: ["sp07.headline-first"] },
  ],
};

export default lesson;
