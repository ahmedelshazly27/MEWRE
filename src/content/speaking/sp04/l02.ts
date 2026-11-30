import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp04-l02",
  title: "Agree, disagree, hedge, assert: polite and precise",
  summary:
    "Disagreeing well and sounding as sure as your evidence allows are language skills, not personality traits. Learn face and politeness (Brown and Levinson), hedging and boosters (Lakoff, Hyland), the four-step disagreement, and phrase banks for peers, seniors and contractors.",
  minutes: 40,
  objectives: [
    "You can explain why disagreement threatens face and how softening protects the relationship without weakening the point.",
    "You can agree fully, agree partly and disagree with a peer, a senior and a contractor using memorised phrases.",
    "You can match a hedge or a booster to the strength of your evidence, and avoid stacking hedges.",
    "You can disagree with a director in a meeting in four steps: acknowledge, view, reason, path.",
  ],
  concepts: [
    { id: "sp04.face", name: "Face and politeness", description: "Brown and Levinson's (1987) model: everyone has positive face (wanting to be approved of) and negative face (wanting freedom from imposition). Disagreeing and requesting threaten face; politeness strategies reduce the threat.", competency: "sp-language", related: ["sp04.softened-disagreement"] },
    { id: "sp04.softened-disagreement", name: "The four-step disagreement", description: "Acknowledge the other view, state yours as a view, give one concrete reason, propose a path. The softening goes on the relationship, never on the substance.", competency: "sp-language", related: ["sp04.face", "sp04.calibration"] },
    { id: "sp04.hedging", name: "Hedges and boosters", description: "Hedges ('probably', 'it seems', 'I'd suggest') lower the force of a claim; boosters ('clearly', 'I'm confident that') raise it. Hyland (1998) showed hedging is a normal mark of careful, honest claims in expert writing.", competency: "sp-language", related: ["sp04.calibration"] },
    { id: "sp04.calibration", name: "Calibrated assertion", description: "Saying a claim exactly as strongly as your evidence supports: assert what you know, hedge once what you estimate, and say what you would need to be sure. Stacked hedges sound unsure; unhedged guesses sound reckless.", competency: "sp-language", related: ["sp04.hedging"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Face, hedging and how strong to sound",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In the ministry you will disagree with directors, push back on contractors and give estimates you are not fully sure of. Without ready phrases you have two bad options under stress: say nothing, or say it bluntly in a way that sounds rude in English. With the right phrases you can be firm on the point and warm on the person, and sound exactly as confident as your evidence is.`,
        },
        {
          kind: "md",
          md: md`### Face: why disagreement is risky

**Penelope Brown and Stephen Levinson** (*Politeness*, 1987) built on Erving Goffman's idea of **face**: the public self-image every person wants to keep. They split it in two:

- **Positive face:** the wish to be liked and approved of. Disagreeing with someone's idea threatens it.
- **Negative face:** the wish not to be imposed on. Requests and instructions threaten it.

An act that threatens face is a **face-threatening act**. Speakers reduce the threat with politeness strategies: acknowledging the other person, hedging, giving reasons, offering options. This is a model, not a law, and cultures weigh face differently, but it explains a lot: in a Kuwaiti meeting with a senior person present, the face cost of open disagreement is high, so softening (or a private word afterwards) matters more.

### The four-step disagreement

| Step | Job | Phrases |
|---|---|---|
| 1. Acknowledge | Protect their face | "I see the logic of that." / "That's a fair point on cost." / "I understand why we'd want that." |
| 2. View | State yours as a view, not an attack | "My concern is..." / "I see it slightly differently." / "I'm not sure that works for the schedule." |
| 3. Reason | One concrete reason | "...because the grid study won't be ready until March." |
| 4. Path | Offer a way forward | "Could we...?" / "What if we...?" / "I'd suggest we check X before we commit." |

Softening goes on steps 1 and 4. Step 3 stays **specific and unsoftened**: a date, a number, a clause.

### Hedges and boosters

The linguist **George Lakoff** (1972) used **hedges** for words that make a claim fuzzier ("sort of", "technically"). **Ken Hyland** (1998) studied hedges in scientific articles and found they are not weakness: they are how careful experts mark the difference between what they know and what they infer. Their opposites are **boosters**.

| Strength | Phrases | Use when |
|---|---|---|
| Certain (booster) | "Clearly...", "I'm confident that...", "The data shows..." | You have direct evidence |
| Strong | "I'm fairly sure that...", "Everything points to..." | Strong but indirect evidence |
| Moderate (one hedge) | "It looks like...", "Probably...", "My estimate is..." | An informed estimate |
| Tentative | "It may be that...", "One possibility is..." | A hypothesis |
| Unknown | "I don't know yet. I'll find out by Thursday." | No evidence: say so, with a date |

**Calibration** means choosing the row your evidence earns. The two errors:

- **Stacked hedges:** "I think maybe it could possibly be a bit late" has four hedges and sounds frightened. One is enough: "It will probably be two weeks late."
- **Unhedged guesses:** "It will be finished in March" when you are guessing. When March slips, your credibility slips with it.`,
        },
        {
          kind: "matrix",
          title: "How strongly should you say it?",
          xAxis: ["Weak evidence", "Strong evidence"],
          yAxis: ["Low cost if wrong", "High cost if wrong"],
          cells: [
            { label: "Hedge and commit to check", detail: "\"My estimate is two weeks, but I want to confirm with the contractor before you report it.\"" },
            { label: "Assert, and show the evidence", detail: "\"The delay is three weeks: the transformer delivery is confirmed for the 20th.\"" },
            { label: "One light hedge, move on", detail: "\"It's probably the cabling team. I'll check.\"" },
            { label: "Assert briefly", detail: "\"Yes, the permit was issued on Sunday.\"" },
          ],
          caption: "The top-left box is where careers are made or lost: a minister's question you can only estimate. Hedge once, and promise a confirmed answer.",
        },
        {
          kind: "md",
          md: md`### Agreeing (it is a skill too)

| Instead of... | Say... | Meaning |
|---|---|---|
| "Yes yes, OK, OK" | "I agree completely." / "Exactly." | Full agreement |
| "Yes, but..." (said to everything) | "I agree with the goal. Where I'd differ is the timing." | Partial agreement, specific |
| "Same" | "That's a good point, and it fits with what we saw on site." | Agree and add |
| "OK" (when you are not sure) | "I think that could work. Can I check one thing first?" | Conditional agreement |

### Understatement in British English

British speakers often disagree by **understatement**: "I'm not sure that's quite right" or "That's an interesting idea" can mean firm disagreement, and "With respect..." usually comes before a disagreement. You lived in the Netherlands, where people tend to say "No, that is wrong" directly. Neither is better, but when an English speaker uses mild words, check whether they are actually objecting: "It sounds like you have a concern. What is it?"`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "About 'what the British say and what they mean' tables",
          md: md`Humorous tables of British phrases and their 'real' meanings circulate widely online. They capture a real tendency towards understatement, but they are folklore, not research, and individuals vary a lot. Use them to stay alert, not as a dictionary.`,
        },
        { kind: "sources", refs: ["sp04-r4", "sp04-r5"] },
      ],
    },
    {
      layer: "applied",
      title: "Rewriting a disagreement",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Pushing back on a contractor's revised programme",
          given: md`In a progress meeting, the EPC contractor's project manager presents a revised programme that moves the energisation date by six weeks and says it is due to "authority delays". You believe most of the delay is the contractor's own late cable delivery. Your first attempt, from a practice recording:

"Um, no, I mean, I don't think, uh, this is... maybe it's not exactly, uh, correct? Because, um, the cables, I think, they were maybe late, so, uh, it's not really the authority, maybe, so... yeah, I don't know, we need to, uh, see."

Six hedges ("I don't think", "maybe" three times, "not exactly", "I think"), no number, no request.`,
          steps: [
            { md: md`**Separate what you know from what you think.** Known: the cable delivery was planned for 1 September and arrived on 10 October (from the delivery notes). Estimate: about four of the six weeks come from that. Unknown: the exact effect of the authority's inspection date.` },
            { md: md`**Acknowledge (step 1):** "I understand the inspection date moved, and that's partly outside your control."` },
            { md: md`**View, with calibrated strength (step 2):** "But I see the cause of most of the delay differently." No "maybe": you have evidence.` },
            { md: md`**Reason, specific and unsoftened (step 3):** "The cables were due on 1 September and arrived on 10 October. That's almost six weeks on the critical path before the inspection was even possible." Then one hedge, on the estimate only: "My estimate is that at least four of the six weeks come from that."` },
            { md: md`**Path (step 4):** "Could you revise the programme to show the cable delay and the inspection separately, with your recovery plan, by Thursday?"` },
          ],
          result: md`"I understand the inspection date moved, and that's partly outside your control. But I see the cause of most of the delay differently. The cables were due on 1 September and arrived on 10 October, almost six weeks on the critical path before the inspection was even possible. My estimate is that at least four of the six weeks come from that. Could you revise the programme to show the two causes separately, with your recovery plan, by Thursday?"

One hedge (on the estimate), facts asserted, a dated request. Polite and impossible to wave away. (Dates are illustrative.)`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director proposes announcing a commissioning date you think is three months too early. Disagree in four steps: acknowledge, view, reason, path.",
              "A peer engineer says the dust problem is solved by cleaning once a month. Agree partly, then add your concern.",
              "An investor says your market is too small. Acknowledge, then give your view with one number you are sure of and one you would hedge.",
              "A contractor claims a variation for work you believe is in the original scope. Push back politely but firmly and ask for the clause.",
              "A panel moderator asks if hydrogen is the future for Kuwait. Give a calibrated view: what you are confident about, what is uncertain.",
              "A senior colleague asks for your estimate of the project cost, and you only have a rough range. Answer with one hedge and a date for a firm figure.",
            ],
            frame: "BLUF",
            prep: 15,
            seconds: 60,
          },
          caption: "Record yourself and count hedges per claim. More than one hedge on the same claim: say it again with one.",
        },
      ],
    },
    {
      layer: "field",
      title: "Disagreeing upwards, sideways and with contractors",
      blocks: [
        {
          kind: "md",
          md: md`### Phrase banks by relationship

| With | Disagree with... | Example |
|---|---|---|
| A senior (director, undersecretary) | Permission and a question | "May I raise one concern?" / "Would it help if I set out the risk on the date?" / "I may be missing something, but how does this fit with the grid study timeline?" |
| A peer | A direct view, softened once | "I see it a bit differently." / "I'm not convinced, and here's why." |
| A contractor | Firm and specific, polite in form | "We can't accept that, because clause 13 requires..." / "That doesn't match our records. Please send the delivery notes." |
| An investor | Confident, evidence first | "I'd push back on that a little. Our pilot data shows..." |
| A friend, socially | Light and warm | "Really? I'm not so sure." / "Fair enough, but I'd say..." |

With a senior, if the room is full and the point is not urgent, the **private word afterwards** is often the right channel: "Could I have two minutes after the meeting about the date?"`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Softening the substance.** "Maybe the cables were a little bit late, perhaps" gives the contractor permission to ignore you. Soften the frame, never the fact.
- **"Yes, but" to everything.** Listeners hear the "but" and forget the "yes". Name what you agree with specifically, then use "where I'd differ is...".
- **Translated bluntness.** "You are wrong" or "This is not correct" can be normal in Arabic or Dutch directness but lands as an attack in English. Use "I'm not sure that's right, because..." and keep the reason sharp.
- **Over-apologising.** "Sorry, sorry, maybe I am wrong, sorry" lowers your status. One "I may be missing something" is plenty.
- **Unhedged estimates to a minister.** If you guess and it is wrong, it is remembered. Hedge once and give a date for the confirmed number.`,
        },
        { kind: "scenario", scenario: "sp04-s1" },
        {
          kind: "checklist",
          title: "Before you disagree",
          items: [
            "Do I know the fact, or is it an estimate? Hedge only the estimate.",
            "What exactly do I agree with? Say that first.",
            "What is my one concrete reason (date, number, clause)?",
            "What path will I propose?",
            "Is this the room, or is a private word afterwards better?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp04-l02-p1",
            type: "short",
            prompt: md`In a project review, your director says: "Let's tell the minister the plant will be energised by June." You believe September is realistic, because the substation connection works have not started. Write exactly what you would say in the meeting (60 to 90 words), then one sentence you could say privately afterwards if the director does not change his mind.`,
            rubric: [
              "Acknowledges the director's aim (protecting the minister's expectations, keeping momentum) before disagreeing.",
              "States the disagreement as a view, respectfully and without apology loops, appropriate for a senior in a group.",
              "Gives one concrete, unsoftened reason (the substation works not started, a dependency or date).",
              "Calibrates: asserts what is known, hedges only the September estimate, once.",
              "Proposes a path (a range, a conditional date, checking with the transmission side before committing).",
              "The private follow-up is short, respectful and offers help, not a repeat of the argument.",
            ],
            modelAnswer: md`**In the meeting:** "I understand we want to give the minister a firm date, and June would be great. May I raise one concern? The substation connection works haven't started yet, and those usually take several months on their own. My estimate is that September is more realistic. Could we tell the minister 'by the end of Q3', and confirm a precise date once the transmission works are contracted next month?"

**Privately afterwards:** "Thank you for hearing me out. If it helps, I can prepare a one-page schedule with the connection works so you have the evidence ready if the minister asks."`,
            explanation: md`Polite in form, firm in substance: one acknowledgement, one reason with a fact, one hedge on the estimate, and a path that protects the director's face in front of the minister.`,
            concepts: ["sp04.softened-disagreement", "sp04.calibration", "sp04.face"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp04-s1",
      title: "The date in the director's slide",
      context: md`A coordination meeting with the director, two section heads and the consultant. The director's slide for next week's ministerial briefing says "Energisation: June". You know the connection works have not started. All eyes are on the slides.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The director asks: "Any comments before we finalise this?" There is a short silence.`,
          choices: [
            { text: "\"May I raise one concern on the date?\"", next: "n2", score: 9, feedback: "Asking permission protects his face in front of the room and gets you the floor." },
            { text: "Say nothing and plan to mention it privately later.", next: "n4", score: 5, feedback: "Sometimes right in Kuwaiti hierarchy, but the slide is being finalised now. Later may be too late." },
            { text: "\"Sorry, but June is not correct.\"", next: "n3", score: 3, feedback: "Blunt and unreasoned. The director has to defend the date in front of his team." },
          ],
        },
        n2: {
          md: md`The director nods: "Go ahead."`,
          choices: [
            { text: "\"The connection works haven't started, and those usually take several months. My estimate is September. Could we say 'end of Q3' and confirm next month?\"", next: "n5", score: 10, feedback: "Reason, calibrated estimate, and a path that still gives the minister a commitment." },
            { text: "\"I think maybe June could possibly be a bit difficult, perhaps.\"", next: "n6", score: 3, feedback: "Stacked hedges and no reason. The director hears a vague worry and moves on." },
          ],
        },
        n3: {
          md: md`The director frowns: "The contractor told us June. Do you have something better?"`,
          choices: [
            { text: "\"I may have put that too strongly. My concern is the connection works, which haven't started. Could we check them before we commit?\"", next: "n5", score: 7, feedback: "A good recovery: you repaired the face damage and gave the reason." },
            { text: "\"No, I just think it's wrong.\"", score: 1, feedback: "Now it is a personal standoff with no evidence. The date stays and so does the bad impression." },
          ],
        },
        n4: {
          md: md`After the meeting the slide has already been sent to the minister's office. You catch the director in the corridor.`,
          choices: [
            { text: "\"Could I have two minutes? I'm worried about the June date because the connection works haven't started. I can prepare a one-page schedule today if it helps.\"", score: 6, feedback: "Respectful and useful, but now the director must correct a date already sent. The meeting was the cheaper moment." },
            { text: "Decide it is too late and say nothing.", score: 1, feedback: "When June slips, the question will be why nobody said anything." },
          ],
        },
        n5: {
          md: md`The director thinks for a moment: "Fine. Put 'Q3' and send me the connection schedule by Sunday." The consultant nods.`,
          choices: [
            { text: "\"Will do. I'll send it by Sunday with the assumptions marked.\"", score: 10, feedback: "Close the loop with a dated commitment. You protected the director and the minister from a false date." },
          ],
        },
        n6: {
          md: md`The director says: "Noted. June stays." The meeting moves on.`,
          choices: [
            { text: "Ask for two minutes after the meeting and give the reason and the evidence.", score: 5, feedback: "Recoverable, but the vague first attempt cost you the room." },
            { text: "Leave it.", score: 1, feedback: "A real risk, raised too weakly to count." },
          ],
        },
      },
      concepts: ["sp04.softened-disagreement", "sp04.calibration", "sp04.face"],
    },
  ],
  quiz: [
    {
      id: "sp04-l02-q1",
      type: "mcq",
      prompt: "In Brown and Levinson's model, why is disagreeing with someone's proposal a face-threatening act?",
      options: [
        "It imposes a task on them (negative face)",
        "It threatens their wish to be approved of and have their ideas valued (positive face)",
        "It is always rude in every culture",
        "It breaks a grammar rule",
      ],
      answer: 1,
      explanation: md`Disagreement threatens positive face, the wish to be liked and approved of. Requests mainly threaten negative face, the wish not to be imposed on.`,
      concepts: ["sp04.face"],
      difficulty: 2,
    },
    {
      id: "sp04-l02-q2",
      type: "order",
      prompt: "Order the four-step disagreement.",
      items: ["Acknowledge the other view", "State yours as a view", "Give one concrete reason", "Propose a path"],
      explanation: md`Acknowledge, view, reason, path. Softening sits in the first and last steps; the reason stays specific.`,
      concepts: ["sp04.softened-disagreement"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp04-l02-q3",
      type: "mcq",
      prompt: "Which sentence is best calibrated for an estimate you are fairly but not fully sure of?",
      options: [
        "\"I think maybe it could possibly be a bit late.\"",
        "\"It will be finished on 14 March.\"",
        "\"It will probably be about two weeks late; I'll confirm with the contractor tomorrow.\"",
        "\"No idea.\"",
      ],
      answer: 2,
      explanation: md`One hedge ("probably"), a number, and a commitment to confirm. The first stacks four hedges; the second asserts a guess as fact.`,
      concepts: ["sp04.calibration", "sp04.hedging"],
      difficulty: 1,
    },
    {
      id: "sp04-l02-q4",
      type: "multi",
      prompt: "Which are boosters? (Select all that apply.)",
      options: ["\"Clearly\"", "\"It seems\"", "\"I'm confident that\"", "\"Perhaps\"", "\"The data shows\""],
      answer: [0, 2, 4],
      explanation: md`Boosters raise the force of a claim. "It seems" and "perhaps" are hedges. Use boosters only when you have direct evidence.`,
      concepts: ["sp04.hedging"],
      difficulty: 1,
    },
    {
      id: "sp04-l02-q5",
      type: "decision",
      prompt: md`A British consultant responds to your proposal: "That's an interesting idea. I'm not sure it's quite right for this phase." What do you do?`,
      options: [
        { text: "Take it as agreement and move on.", score: 0.1, feedback: "Understatement often signals real disagreement. You may walk into a surprise later." },
        { text: "Say: \"It sounds like you have a concern. What would make it right for this phase?\"", score: 1, feedback: "You check the real meaning and invite the objection into the open." },
        { text: "Argue harder for your idea.", score: 0.4, feedback: "You have not yet heard the objection, so you are arguing blind." },
      ],
      explanation: md`Mild words in British English can carry a firm objection. Ask a neutral question that brings it out.`,
      concepts: ["sp04.hedging", "sp04.face"],
      difficulty: 2,
    },
    {
      id: "sp04-l02-q6",
      type: "mcq",
      prompt: "Where should the softening go in a disagreement with a contractor about a delay?",
      options: [
        "On the facts: 'maybe the cables were a bit late'",
        "On the frame (acknowledgement and the request), with the facts stated plainly",
        "Nowhere: be blunt with contractors",
        "Everywhere, to be safe",
      ],
      answer: 1,
      explanation: md`Polite form, firm substance. Softened facts give the other side permission to ignore them.`,
      concepts: ["sp04.softened-disagreement"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp04-l02-f1", front: "Positive face vs negative face", back: "Positive: the wish to be approved of. Negative: the wish not to be imposed on (Brown and Levinson 1987).", concepts: ["sp04.face"] },
    { id: "sp04-l02-f2", front: "The four-step disagreement", back: "Acknowledge, view, reason, path.", concepts: ["sp04.softened-disagreement"] },
    { id: "sp04-l02-f3", front: "Acknowledge before disagreeing", back: "\"I see the logic of that.\" / \"That's a fair point on cost.\"", concepts: ["sp04.softened-disagreement"] },
    { id: "sp04-l02-f4", front: "State your view, not an attack", back: "\"My concern is...\" / \"I see it slightly differently.\"", concepts: ["sp04.softened-disagreement"] },
    { id: "sp04-l02-f5", front: "Disagreeing with a senior in a meeting", back: "\"May I raise one concern?\" / \"I may be missing something, but how does this fit with...?\"", concepts: ["sp04.face"] },
    { id: "sp04-l02-f6", front: "Partial agreement", back: "\"I agree with the goal. Where I'd differ is the timing.\"", concepts: ["sp04.softened-disagreement"] },
    { id: "sp04-l02-f7", front: "Hedge vs booster", back: "Hedge lowers force ('probably', 'it seems'). Booster raises it ('clearly', 'the data shows').", concepts: ["sp04.hedging"] },
    { id: "sp04-l02-f8", front: "Calibration rule", back: "Assert what you know, hedge once what you estimate, give a date for what you do not know.", concepts: ["sp04.calibration"] },
    { id: "sp04-l02-f9", front: "Firm with a contractor", back: "\"We can't accept that, because clause X requires...\" / \"That doesn't match our records. Please send...\"", concepts: ["sp04.softened-disagreement"] },
    { id: "sp04-l02-f10", front: "British understatement check", back: "\"It sounds like you have a concern. What is it?\"", concepts: ["sp04.hedging"] },
  ],
};

export default lesson;
