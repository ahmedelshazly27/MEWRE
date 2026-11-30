import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp05-l02",
  title: "Tricky questions: bridging and 'I don't know' said well",
  summary:
    "Recognise the shape of a tricky question (false premise, either-or, hypothetical, multi-part, out of your lane) and answer it honestly: answer what you can, bridge to what matters, say 'I don't know' with a plan, and never dodge in a way people can see.",
  minutes: 40,
  objectives: [
    "You can name six types of tricky question and the move that handles each.",
    "You can bridge honestly: answer first, then connect to your message, and explain why visible dodging costs trust.",
    "You can say 'I don't know' in four parts: acknowledge, what you do know, how you will find out, when you will come back.",
    "You can decline to answer something that is not yours to share without sounding evasive.",
  ],
  concepts: [
    { id: "sp05.question-types", name: "Tricky question types", description: "False premise, either-or (false dilemma), hypothetical, multi-part, loaded wording, and out of your lane or confidential. Naming the type tells you the move.", competency: "sp-impromptu", related: ["sp05.bridging", "sp05.dont-know"] },
    { id: "sp05.bridging", name: "Honest bridging", description: "Answer the question asked, at least briefly, then use a bridge phrase to connect to the point that matters. Bridging without answering is a dodge, and dodges that are noticed cost trust.", competency: "sp-impromptu", related: ["sp05.question-types"] },
    { id: "sp05.dont-know", name: "'I don't know' said well", description: "Acknowledge plainly, say what you do know, say how you will find out, commit to when you will come back, and then do it.", competency: "sp-impromptu", related: ["sp05.question-types"] },
    { id: "sp05.equivocation", name: "Equivocation", description: "Vague or indirect answering that appears when every direct answer would cause a problem (Bavelas and colleagues 1990). Knowing this helps you spot the trap and choose a third, honest answer.", competency: "sp-impromptu", related: ["sp05.bridging"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why some questions feel like traps, and the honest way out",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`At the ministry you get questions where every direct answer seems wrong: "Is the contractor to blame?", "Will it be ready for summer, yes or no?", "Why did your department approve this?" Investors ask "What if a big player copies you?" Under stress, in English, the instinct is to fill the space with words until the danger passes. People hear that as hiding. A few moves let you answer honestly, protect what must be protected, and still sound in control.`,
        },
        {
          kind: "md",
          md: md`### Why tricky questions make people go vague

Janet **Bavelas** and colleagues (*Equivocal Communication*, 1990) showed that people equivocate (answer vaguely or indirectly) mainly when **every direct answer would have a cost**: telling a colleague you dislike his presentation, or telling a journalist whether a minister made a mistake. The vagueness is a reasonable response to a bad set of choices. Peter **Bull** and Kate Mayer (1993) catalogued dozens of ways British politicians avoid replying in televised interviews.

The lesson for you is not "learn to dodge". It is: when you feel the urge to go vague, you are probably in one of these avoidance-avoidance traps, and there is usually a **third answer** that is both honest and safe. Your job in the pause is to find it.

### Dodges get noticed more than you think

Todd **Rogers** and Michael **Norton** ("The artful dodger", *Journal of Experimental Psychology: Applied*, 2011) found that listeners often failed to notice when a speaker answered a *similar* question instead of the one asked. But when the original question was kept visible to the audience, the dodge was spotted far more often and the dodger was judged less favourably. In a meeting, the question is "visible": the person who asked it remembers it exactly. So the safe rule is **answer first, then bridge**. Never bridge instead of answering.

### Six types of tricky question

| Type | Example | The move |
|---|---|---|
| **False premise** | "Since the project has failed, who is responsible?" | Correct the premise calmly, then answer the real concern: "It has not failed; it is four months late. On responsibility:..." |
| **Either-or** (false dilemma) | "Is it the contractor's fault or ours?" | Refuse the forced choice and give the true shape: "Neither alone. Two causes:..." |
| **Hypothetical** | "What if oil prices fall to 40 dollars?" | Answer the principle, not the speculation: "I would not guess the number, but the principle is..." |
| **Multi-part** | "What does it cost, when will it finish, and who approved it?" | Name the parts and take them in order: "Three questions. Cost first:..." |
| **Loaded wording** | "Why is the ministry wasting money on this?" | Do not repeat the loaded word; restate neutrally: "Is it value for money? Here is how we judged that." |
| **Out of your lane or confidential** | "What did the minister decide about the tender?" | Say clearly it is not yours to share, then offer what you can: "That decision is the minister's to announce. What I can tell you is the timeline." |

Plus the one that is not a trap at all: **the question you cannot answer**. That gets "I don't know" said well.`,
        },
        {
          kind: "matrix",
          title: "Do you know it, and may you share it?",
          xAxis: ["I do not know", "I know"],
          yAxis: ["Not mine to share", "I can share"],
          cells: [
            { label: "Say you will find out", detail: "\"I don't know that figure. I'll check with the planning team and send it to you by Sunday.\"" },
            { label: "Answer, then bridge", detail: "BLUF answer, then connect to the point that matters: \"...and the more important number is...\"" },
            { label: "Redirect to the owner", detail: "\"That sits with the procurement committee; I'd ask them directly, and I'm happy to connect you.\"" },
            { label: "Decline openly, offer what you can", detail: "\"I can't share the bid prices before the award. What I can say is that we received five compliant bids.\"" },
          ],
          caption: "In every cell you say something true and useful. The only wrong cell is pretending: guessing a number, or acting as if you did not hear the question.",
        },
        {
          kind: "md",
          md: md`### Bridging: answer, bridge, message

Media trainers commonly teach a three-step pattern, often called **ABC**: **A**nswer the question briefly, **B**ridge with a linking phrase, **C**ommunicate your key message. (It is a training convention, not a research finding; the evidence above is why the *answer* step must be real.)

Bridge phrases to memorise:

| Instead of... | Say... |
|---|---|
| (Ignoring the question and talking about what you prefer) | "Yes, it was two months late. What matters now is that..." |
| "Ehh, that's, umm, not really the point, the point is..." | "That's part of it. The bigger issue is..." |
| "I don't want to talk about that." | "I'll answer that, and then I'd like to add one thing." |
| "No, no, that is wrong." | "I see it a little differently. Here's why." |
| "As I said before, as I said..." | "To come back to the main point:..." |

### "I don't know" said well

Saying "I don't know" is not the problem. Saying it badly is: "Ehh, I'm not sure, maybe, I think it's around, ehh, I don't know." Say it in four parts:

1. **Acknowledge plainly:** "I don't know that figure off the top of my head."
2. **What you do know:** "I know it's below the budget ceiling."
3. **How you will find out:** "I'll get the exact number from the finance team."
4. **When:** "You'll have it by end of day tomorrow." Then send it.

There is evidence that honest uncertainty costs less trust than people fear. Anne Marthe **van der Bles** and colleagues (*PNAS*, 2020) found that stating numerical uncertainty (for example a range) led to only a small drop in trust in the numbers and the source. Guessing a number and being caught costs far more, and at the ministry it is remembered.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: rewriting trapped answers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The false premise from a deputy minister's adviser",
          given: md`Illustrative. An adviser asks in a meeting: "Since the project is clearly failing, why hasn't your department cancelled the contract?" Your first answer: "Ehh, no, it's not, ehh, failing exactly, I mean, there are delays, yes, but, umm, the contractor, they had problems with, ehh, the supply, and also the, the approvals, and we sent them letters, and... ehh... cancelling is, umm, not so easy, there are legal things..."`,
          steps: [
            { md: md`**Name the type.** False premise ("clearly failing") plus loaded wording. The trap: agree and you blame yourself; argue and you sound defensive. The third answer: correct the premise with a fact, then answer the real concern (is the contract being managed?).` },
            { md: md`**Pause, then correct the premise neutrally, without repeating "failing".** "It's four months behind schedule, which is serious, but the plant is 70 % built." (Illustrative figures.)` },
            { md: md`**Answer the real question.** "We haven't terminated because termination would cost more time than it saves: a new contractor would need about a year to mobilise."` },
            { md: md`**Show control.** "What we have done is issue a formal delay notice and agree a recovery plan with weekly milestones."` },
            { md: md`**Land.** "If they miss two milestones in a row, termination is back on the table, and I'll brief you then."` },
          ],
          result: md`"It's four months behind schedule, which is serious, but the plant is 70 % built. We haven't terminated because a new contractor would need about a year to mobilise, so it would cost more time than it saves. What we have done is issue a formal delay notice and agree a recovery plan with weekly milestones. If they miss two in a row, termination is back on the table, and I'll brief you then." The adviser gets an answer, a reason, evidence of control and a trigger.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "The investor's number you do not have",
          given: md`Illustrative. An investor asks: "What is the installed cost per watt for your pilot?" You do not have the final figure. First answer: "Umm, it's, ehh, I think around, maybe, 0.4? Or 0.5, it depends what you include, ehh, I need to check, I don't know exactly."`,
          steps: [
            { md: md`**Name the type.** A factual question you cannot answer precisely. The trap is guessing to look competent, then giving two different numbers in one sentence.` },
            { md: md`**Acknowledge plainly.** "I don't have the final number yet; the last invoices are still coming in."` },
            { md: md`**What you do know.** "The budget assumed about 0.45 dollars per watt, all in, and we are within budget so far." (Illustrative; say only what you actually know.)` },
            { md: md`**How and when.** "I'll send you the final figure with the breakdown by the end of next week."` },
            { md: md`**Follow through.** Put it in your calendar before you leave the call. The follow-up email is what turns "I don't know" into a credibility gain.` },
          ],
          result: md`"I don't have the final number yet; the last invoices are still coming in. The budget assumed about 0.45 dollars per watt, all in, and we're within it so far. I'll send you the final figure with the breakdown by the end of next week." One number, labelled as a budget, plus a commitment you keep.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "False premise: 'Since solar doesn't work in Kuwait's dust, why invest in it?'",
              "Either-or: 'Is the delay the contractor's fault or the ministry's?'",
              "Hypothetical: 'What will you do if your main investor pulls out?'",
              "Multi-part: 'What does the project cost, when does it finish, and who approved the budget?'",
              "Loaded: 'Why is the ministry wasting money on consultants?'",
              "Confidential: 'Which bidder is winning the tender?'",
              "You don't know: 'What is the exact capacity factor of the plant last month?'",
              "Out of your lane: 'What is the government's position on nuclear power?'",
            ],
            frame: "BLUF",
            prep: 10,
            seconds: 45,
          },
          caption: "For each prompt, say the type to yourself in the preparation time, then answer with the matching move. Rate yourself on one thing: did you answer before you bridged?",
        },
      ],
    },
    {
      layer: "field",
      title: "Real settings: committees, investors and the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Lines that protect you without sounding evasive

| Situation | Say |
|---|---|
| A figure you are not sure of | "I'd rather give you the exact number than a guess. I'll send it today." |
| A decision above your level | "That's a decision for the undersecretary. What I can tell you is the technical recommendation we made." |
| Confidential tender information | "I can't discuss bids before the award; that protects every bidder, including yours." |
| A question about a colleague's work | "That's Ahmad's area; I don't want to give you a half answer. I'll ask him to call you." (Use the real name of the owner.) |
| A hypothetical you should not speculate on | "I won't speculate on the number, but I can tell you how we would respond." |
| A question you did not understand | "Can I check I've understood? You're asking whether..." |

### In Kuwaiti settings

In a meeting with seniors, a flat "No, that's wrong" can land as disrespect even when you are right; correcting a false premise works better framed as adding information ("If I may add one fact..."). In a diwaniya, a guest who asks a provocative question about the ministry usually wants conversation, not a briefing: a short honest answer and a question back ("What have you heard?") works better than a defence. Those judgements are about register; the honesty rule does not change.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Bridging without answering.** The asker remembers the question; skipping it reads as hiding (Rogers and Norton 2011).
- **Repeating the loaded word.** "We are not wasting money" puts "wasting money" in everyone's memory next to your name. Restate neutrally.
- **Guessing a number to look competent.** Two different numbers in one sentence is worse than "I'll check".
- **"I don't know" with no follow-up.** It is only credible if the email arrives when you said it would.
- **Accepting the forced choice.** "Contractor or us?" is rarely a real either-or. Give the real shape.
- **Over-apologising.** "Sorry, sorry, I'm not sure, sorry" signals panic. One plain sentence is enough.`,
        },
        {
          kind: "checklist",
          title: "Before a meeting where tricky questions are likely",
          items: [
            "List the three questions you most hope nobody asks; prepare a true, short answer to each.",
            "For each, decide which cell of the know/share matrix it is in.",
            "Know which numbers you have exactly and which you only have approximately.",
            "Prepare one key message you want to bridge to.",
            "Know who owns the topics that are not yours, by name.",
            "After the meeting, send every 'I'll come back to you' item within the time you promised.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp05-l02-p1",
            type: "short",
            prompt: md`In a steering committee, a senior official asks you: "Is the delay the contractor's fault or your team's? I want a straight answer." The honest picture (illustrative): the contractor was late delivering inverters, and your team took six weeks longer than planned to approve the revised design. Write what you would say (about 60 to 90 words). Then, in one line, name the question type and your move.`,
            rubric: [
              "Opens without filler and refuses the false either-or calmly, without sounding evasive ('Both, and here is how much each').",
              "Gives a straight, honest split of responsibility, including the team's own part, without blaming individuals.",
              "Uses concrete facts (the inverter delay, the six-week approval) rather than vague 'many factors'.",
              "Shows control: what has been done or changed so it does not repeat (for example a faster approval route).",
              "Lands with a clear closing line or next step and stops.",
              "The final line correctly names the type (either-or or false dilemma) and the move (give the true shape).",
            ],
            modelAnswer: md`"A straight answer: both, in different amounts. The larger part is the contractor's: the inverters arrived about ten weeks late. But six weeks are ours: we took longer than planned to approve the revised design. We've already changed that: design approvals now go to a weekly review instead of waiting for the monthly committee. With both fixed, the revised date of September holds, and I'll report against it every month."

Type: either-or (false dilemma). Move: refuse the forced choice and give the true shape, including our own share.`,
            explanation: md`Owning your team's share is what makes the rest of the answer credible. An official who asks for a straight answer is testing whether you will protect yourself or tell him the truth.`,
            concepts: ["sp05.question-types", "sp05.bridging"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["sp05-r5", "sp05-r6", "sp05-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "sp05-l02-q1",
      type: "mcq",
      prompt: "What did Rogers and Norton (2011) find about dodging a question?",
      options: [
        "Listeners always notice dodges.",
        "Listeners often miss a dodge to a similar question, but when the original question stays visible, dodges are noticed more and the dodger is judged less favourably.",
        "Dodging improves trust when done fluently.",
        "Only experts can detect dodges.",
      ],
      answer: 1,
      explanation: md`In a meeting, the person who asked remembers the question, so it is effectively visible. Answer first, then bridge.`,
      concepts: ["sp05.bridging"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp05-l02-q2",
      type: "order",
      prompt: "Order the parts of a good 'I don't know'.",
      items: ["Acknowledge plainly", "Say what you do know", "Say how you will find out", "Commit to when you will come back", "Follow through"],
      explanation: md`The last step, actually sending the answer, is what makes the whole thing credible.`,
      concepts: ["sp05.dont-know"],
      difficulty: 1,
    },
    {
      id: "sp05-l02-q3",
      type: "decision",
      prompt: md`A journalist at a conference asks you: "Why is the ministry wasting money on this solar park?" Best opening?`,
      options: [
        { text: "\"We are not wasting money!\"", score: 0.1, feedback: "You repeat the loaded phrase and sound defensive." },
        { text: "\"Is it good value? Here is how we judged that: ...\"", score: 1, feedback: "You restate neutrally and answer the legitimate concern behind the loaded word." },
        { text: "\"I can't comment.\"", score: 0.3, feedback: "Possibly needed if you are not authorised to speak to media, but you could at least redirect: 'The ministry's spokesperson can give you the official position.'" },
        { text: "Talk about Kuwait's 2030 targets without addressing cost.", score: 0.2, feedback: "Bridging without answering. The journalist will notice and write it." },
      ],
      explanation: md`Remove the loaded word, keep the real question. And check your authorisation: in many government settings only designated people speak to media, so a polite redirect may be the right answer.`,
      concepts: ["sp05.question-types", "sp05.bridging"],
      difficulty: 2,
    },
    {
      id: "sp05-l02-q4",
      type: "multi",
      prompt: "Which are good responses to 'What did the minister decide about the tender?' when the decision is not yet public? (Select all that apply.)",
      options: [
        "\"That decision is the minister's to announce. What I can tell you is the timeline.\"",
        "\"I think he chose the second bidder, but don't quote me.\"",
        "\"I can't share that before it's announced; I'll make sure you're told when it is.\"",
        "Pretend not to hear and change the subject.",
      ],
      answer: [0, 2],
      explanation: md`Decline openly and offer what you can. Leaking a guess is a serious breach; pretending not to hear is a visible dodge.`,
      concepts: ["sp05.question-types"],
      difficulty: 1,
    },
    {
      id: "sp05-l02-q5",
      type: "mcq",
      prompt: "According to Bavelas and colleagues (1990), when do people tend to equivocate?",
      options: [
        "When they are lying.",
        "When every direct answer available to them would have a cost.",
        "When they speak a second language.",
        "When the question is too simple.",
      ],
      answer: 1,
      explanation: md`Equivocation is a response to an avoidance-avoidance conflict. Recognising that feeling tells you to look for a third, honest answer.`,
      concepts: ["sp05.equivocation"],
      difficulty: 2,
    },
    {
      id: "sp05-l02-q6",
      type: "decision",
      prompt: md`An investor asks: "What's your customer acquisition cost?" You have not measured it yet. Best reply?`,
      options: [
        { text: "Give a confident number you think is roughly right.", score: 0, feedback: "If it is wrong or unsupported, the investor will doubt every other number you give." },
        { text: "\"We haven't measured it reliably yet; we have two pilots, both from direct outreach. I can give you the time and cost we spent on each, and I'll send it this week.\"", score: 1, feedback: "Plain acknowledgement, what you do know, and a commitment. Honest and useful." },
        { text: "\"That's not really relevant at our stage.\"", score: 0.2, feedback: "It may be partly true, but it sounds like a dodge and dismisses the investor's question." },
      ],
      explanation: md`Investors test how you handle not knowing. A plain answer plus what you do know is a signal of judgement.`,
      concepts: ["sp05.dont-know"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "sp05-l02-f1", front: "The bridging rule", back: "Answer first, then bridge. Never bridge instead of answering.", concepts: ["sp05.bridging"] },
    { id: "sp05-l02-f2", front: "ABC (media-training pattern)", back: "Answer briefly, Bridge, Communicate your message.", concepts: ["sp05.bridging"] },
    { id: "sp05-l02-f3", front: "Bridge phrase #1", back: "\"Yes, it was two months late. What matters now is that...\"", concepts: ["sp05.bridging"] },
    { id: "sp05-l02-f4", front: "Bridge phrase #2", back: "\"That's part of it. The bigger issue is...\"", concepts: ["sp05.bridging"] },
    { id: "sp05-l02-f5", front: "'I don't know' in four parts", back: "Acknowledge, what you do know, how you'll find out, when you'll come back. Then follow through.", concepts: ["sp05.dont-know"] },
    { id: "sp05-l02-f6", front: "False premise: the move", back: "Correct the premise calmly with a fact, then answer the real concern.", concepts: ["sp05.question-types"] },
    { id: "sp05-l02-f7", front: "Either-or question: the move", back: "Refuse the forced choice and give the true shape: \"Neither alone. Two causes:...\"", concepts: ["sp05.question-types"] },
    { id: "sp05-l02-f8", front: "Loaded wording: the move", back: "Do not repeat the loaded word; restate the question neutrally and answer it.", concepts: ["sp05.question-types"] },
    { id: "sp05-l02-f9", front: "Confidential question: the line", back: "\"I can't share that before it's announced. What I can tell you is...\"", concepts: ["sp05.question-types"] },
    { id: "sp05-l02-f10", front: "Equivocation (Bavelas 1990)", back: "Going vague when every direct answer has a cost. The cue to look for a third, honest answer.", concepts: ["sp05.equivocation"] },
  ],
};

export default lesson;
