import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "sp05-l03",
  title: "Pushback, interruptions and disagreeing with a senior person",
  summary:
    "Handle hostile questions by lowering the temperature before you answer, manage interruptions without losing your thread or your manners, and disagree with a director or a minister in a way that is clear, respectful and useful: restate, reason, propose.",
  minutes: 40,
  objectives: [
    "You can lower the temperature of a hostile question in one sentence before answering it.",
    "You can recover your thread after an interruption, and interrupt others politely when you must.",
    "You can disagree with a senior person using a four-step structure (respect, restate, reason, route) and the right phrases.",
    "You can explain how Dutch, Kuwaiti and international settings differ in how directly disagreement is expressed.",
  ],
  concepts: [
    { id: "sp05.hostile-questions", name: "Hostile questions", description: "Questions asked with anger or accusation. Acknowledge the concern (not the accusation), restate it neutrally, answer the legitimate part with facts, and stay slower and quieter than the asker.", competency: "sp-impromptu", related: ["sp05.disagree-senior"] },
    { id: "sp05.interruptions", name: "Handling interruptions", description: "When interrupted: yield to a senior, note your point, return to it with a bridge; hold the floor politely with a peer. When you must interrupt: ask to come in, be brief, hand back.", competency: "sp-impromptu", related: ["sp05.hostile-questions"] },
    { id: "sp05.disagree-senior", name: "Disagreeing with a senior person (4R)", description: "Respect (signal you value their view), Restate (their position, fairly), Reason (one fact-based reason you see it differently), Route (propose a next step that lets them decide).", competency: "sp-impromptu", related: ["sp05.restate-first"] },
    { id: "sp05.restate-first", name: "Restate before you rebut", description: "Re-express the other person's position so fairly that they agree with your summary before you disagree (Rapoport's rules, as set out by Daniel Dennett). It lowers defensiveness and proves you listened.", competency: "sp-impromptu", related: ["sp05.disagree-senior"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why pushback scrambles your English, and the structures that hold",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will often be the engineer in the room who knows the director's plan has a problem: a schedule that cannot hold, a site that will not connect, a contractor claim that is not valid. In Kuwait, contradicting a senior person carelessly costs you; staying silent costs the project and, later, you. A contractor who raises his voice, a colleague who talks over you, a minister's adviser who is sceptical: all of them push you into exactly the stress state where your English fragments. A rehearsed structure keeps you clear when you most need it.`,
        },
        {
          kind: "md",
          md: md`### What pushback does to you

Pushback is a social threat, and under threat your attention narrows to the threat itself (the attentional control theory from lesson 1). For a second-language speaker that means less capacity for formulating, so the sentences break. Two practical consequences:

- **Slow down on purpose.** A hostile asker speeds up and gets louder. If you match him, you formulate faster than you can. Speaking slower and slightly lower than him protects your English and lowers the temperature of the room.
- **Lean on structures you know by heart.** The more stressful the moment, the more you need a pre-built shape, so you only have to fill in the facts.

### Hostile questions: lower the temperature first

A practical sequence, common in negotiation and media training (a convention, not a single study):

1. **Pause.** Do not answer at the asker's speed.
2. **Acknowledge the concern, not the accusation:** "I understand the delay is costing you money." (Not: "Yes, we have been unfair.")
3. **Restate neutrally:** "Your question is whether the ministry will pay for the extra time."
4. **Answer the legitimate part with facts:** "Under the contract, extension of time depends on the cause. For the two weeks of access delay, yes; for the late equipment, no."
5. **Offer a route:** "Send us the claim with the dates and we will respond within fourteen days."

Kerry Patterson and colleagues (*Crucial Conversations*, 2002) make a related point: when people feel unsafe in a conversation, they move to silence or to attack, and the first job is to restore safety (show respect and shared purpose) before arguing content. Their **STATE** method for stating a difficult view: **S**hare your facts, **T**ell your story (your interpretation), **A**sk for others' paths, **T**alk tentatively, **E**ncourage testing.

### Disagreeing with a senior person: the 4R structure

This course's structure, built on the ideas above:

| Step | What you do | Phrase |
|---|---|---|
| **Respect** | Signal that you value the person and the goal | "I fully support the goal of having it online before summer." |
| **Restate** | Summarise their position fairly | "As I understand it, the plan is to energise in May and finish the testing in parallel." |
| **Reason** | One fact-based reason you see it differently | "My concern is that the grid operator requires the protection tests before energisation; without them they will not connect us." |
| **Route** | Propose a next step that lets them decide | "Could we ask the grid operator this week whether a partial test is acceptable? Then you can decide with their answer." |

The **restate** step comes from what Daniel Dennett (*Intuition Pumps and Other Tools for Thinking*, 2013) calls **Rapoport's rules**: before criticising someone's view, re-express it so clearly and fairly that they would say "thanks, I wish I'd thought of putting it that way", then note where you agree, then what you learned, and only then rebut. With a senior person it also proves you understood him, which removes the most common reason a junior's objection is dismissed.

The **route** step matters most in hierarchical settings: you are not overruling him; you are giving him a better basis for *his* decision.`,
        },
        {
          kind: "md",
          md: md`### Interruptions

| Situation | Move | Phrase |
|---|---|---|
| A senior person interrupts you | Yield, keep a mental note of your point, return with a bridge | "Of course." (Listen.) "On your point: yes. And to finish the cost point, because it affects that:..." |
| A peer talks over you | Hold the floor politely, once | "Let me just finish this thought, then I'd really like your view." |
| Someone interrupts repeatedly | Name it lightly, with the chair if there is one | "I've been cut off a couple of times; could I take one minute to finish?" |
| You lose your thread after an interruption | Say so plainly and recover with a summary | "Where was I? Yes: the point was that the cost goes up if we wait." |
| You need to interrupt | Ask, be brief, hand back | "Sorry to come in here: one fact that matters for this. ... Please go on." |
| A long monologue in a meeting you chair | Interrupt with a summary | "Let me check I've got it: you're saying X. Thank you. Let's hear from the contractor." |

Interrupting a senior Kuwaiti official is a much bigger social cost than interrupting a Dutch peer; with a senior, wait for the pause, or catch the chair's eye.

### Directness across cultures

Erin **Meyer** (*The Culture Map*, 2014) places cultures on a scale from confrontational to avoiding open disagreement, and puts the **Netherlands** near the confrontational end: Dutch colleagues disagree openly and do not take it personally. In many Gulf settings, open disagreement with a senior in front of others is avoided, and the same objection is better raised with respect markers, framed as a question or a concern, or one-to-one beforehand. Neither is better; misreading the setting is what costs you.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before you rely on it",
          md: md`Exactly where Meyer places Kuwait or other Gulf countries on her disagreement scale should be checked in *The Culture Map* itself; this lesson only relies on her placement of the Netherlands and on general Gulf workplace norms. Treat cultural scales as averages: individual directors vary more than countries do.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: disagreeing upward and holding steady under fire",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Disagreeing with your director in a meeting",
          given: md`Illustrative. Your director tells a meeting with the consultant: "We will publish the tender next month and fix the land issue in parallel." You know the land allocation is not confirmed and bidders will price that risk heavily. Your first attempt:

"Ehh, sorry, but, umm, I don't think, ehh, that's possible, because the land, it's not, ehh, the land is not ready, I mean the allocation, and the bidders, they will, ehh, they will put more price, so, umm, maybe it's not a good idea, I think."`,
          steps: [
            { md: md`**Diagnose.** The content is right, but it opens with "I don't think that's possible" (a direct contradiction, in front of the consultant), the reason is tangled, and it ends with no proposal. He hears a junior saying no.` },
            { md: md`**Respect.** "I agree we should move fast; publishing next month would be a strong signal."` },
            { md: md`**Restate.** "So the idea is to run the tender and the land allocation in parallel."` },
            { md: md`**Reason (one, with a fact).** "My one concern is that the land allocation is not confirmed yet, and in the last tender, bidders added a large risk premium for site uncertainty." (Use a fact you actually have.)` },
            { md: md`**Route.** "Could we ask the land authority for a written confirmation date this week? If it comes before publication, we go as planned; if not, we could state the allocation status clearly in the tender so bidders price it fairly. Your call."` },
            { md: md`**Choose the venue.** If the director is the type who dislikes being questioned in front of a consultant, say only respect plus "one point I'd like to raise with you after the meeting", and do the rest one-to-one.` },
          ],
          result: md`"I agree we should move fast; publishing next month would be a strong signal. So the idea is to run the tender and the land allocation in parallel. My one concern is that the allocation isn't confirmed yet, and bidders price site uncertainty heavily. Could we ask the land authority for a confirmation date this week? If it comes in time, we go as planned; if not, we state the status clearly in the tender. Your call." He keeps the decision, and gets a better basis for it.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "The angry contractor",
          given: md`Illustrative. A contractor's project director, loudly: "This is ridiculous! Your department has rejected our design three times. Are you trying to destroy this project?" Your instinct: "No, no, no, ehh, we are not, ehh, it's not like that, the design had, ehh, many problems, you didn't fix..."`,
          steps: [
            { md: md`**Pause and slow down.** One breath out. Do not answer at his speed or volume.` },
            { md: md`**Acknowledge the concern, not the accusation.** "Three rejections is frustrating, and I understand it's costing you time."` },
            { md: md`**Restate neutrally.** "Your question is why it keeps coming back, and how we get it approved."` },
            { md: md`**Answer with facts.** "Each time, the same issue was open: the cable sizing calculation doesn't meet the specification at 50 degrees ambient. The other comments were closed."` },
            { md: md`**Route.** "Can your design engineer and ours sit together this week, go through that one calculation, and agree what an acceptable submission looks like? Then the fourth submission should be the last."` },
          ],
          result: md`You never say "we are not trying to destroy the project" (repeating the accusation). You name the single open issue and offer a working session. His anger has somewhere to go: a meeting that solves it.`,
        },
        {
          kind: "widget",
          widget: "speak-drill",
          props: {
            prompts: [
              "Your director: 'We'll announce the plant will be ready in June.' You think September is realistic. Disagree with 4R.",
              "A contractor, angrily: 'Why are you withholding our payment?'",
              "A senior colleague interrupts you mid-point to change the topic. Recover your point.",
              "An investor: 'Honestly, I don't think this market is big enough.' Push back politely.",
              "A minister's adviser: 'Your numbers look too optimistic to me.'",
              "A panel co-speaker contradicts what you just said. Respond.",
              "A Dutch colleague says bluntly: 'That's a bad idea.' Respond without taking offence.",
              "Your father's friend at a diwaniya, in English with a foreign guest: 'Solar is a waste in this heat.' Disagree respectfully.",
            ],
            frame: "What-So what-Now what",
            prep: 15,
            seconds: 60,
          },
          caption: "Use the frame as Respect and Restate (What they said), Reason (So what), Route (Now what). Speak slower than feels natural. On playback, check: did you restate before you disagreed?",
        },
      ],
    },
    {
      layer: "field",
      title: "Pushback in your real rooms",
      blocks: [
        {
          kind: "md",
          md: md`### Phrases to memorise

| Instead of... | Say... |
|---|---|
| "No, that's wrong." | "I see it a little differently. Can I explain why?" |
| "I don't agree." (to a senior, in public) | "Can I raise one concern before we decide?" |
| "You don't understand." | "I may not have explained it well. The key point is..." |
| "That's not my fault." | "Here's what happened, and here's what we're doing about it." |
| "Calm down." | "I can see this matters a lot. Let's go through it." |
| "Stop interrupting me." | "Let me just finish this thought, then I'd really like your view." |
| "Ehh, sorry, sorry, but..." (before every objection) | "One point, if I may." |
| "Whatever you think is best." (when you disagree) | "It's your decision. I want to make sure you have this one fact first." |

### Choosing the venue in Kuwait

- **Before the meeting, one-to-one:** best for disagreeing with your own director on anything significant. No audience, no loss of face, and he can adopt your point as his.
- **In the meeting, as a question:** "Have we checked whether the grid operator accepts that?" lets a senior person reconsider without being contradicted.
- **In the meeting, as a 4R statement:** when the decision is being made now and the cost of silence is high.
- **In writing afterwards:** a short, respectful email confirming your concern ("as discussed, one risk to note...") protects you and the project if the decision stands.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Matching the hostile asker's speed and volume.** Your English breaks first. Go slower and lower.
- **Repeating the accusation while denying it.** "We are not destroying the project" keeps the accusation alive.
- **Disagreeing with no route.** A concern without a proposal sounds like resistance; with a proposal it sounds like help.
- **Three reasons when one would do.** Under pressure people stack reasons; the weakest one gets attacked and drags the strong one down.
- **Over-softening.** So many apologies and "maybe" that the senior person does not realise you disagreed. Respect markers, yes; but say the concern clearly once.
- **Public correction of a senior Kuwaiti official** when a private word was possible.`,
        },
        { kind: "scenario", scenario: "sp05-s1" },
        {
          kind: "checklist",
          title: "Pushback checklist",
          items: [
            "Pause and slow down before replying.",
            "Acknowledge the concern, not the accusation; do not repeat loaded words.",
            "Restate their position fairly before disagreeing.",
            "Give one fact-based reason.",
            "Offer a route that leaves the decision with the decision-maker.",
            "Choose the venue: one-to-one first if you can.",
            "Confirm significant concerns in a short, respectful email.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "sp05-l03-p1",
            type: "short",
            prompt: md`Your undersecretary says in a meeting with three other departments: "Let's cut the testing period from eight weeks to four so we can inaugurate before the conference." You believe four weeks will not cover the grid compliance tests and risks a failed connection on the day. Write exactly what you would say in the meeting (about 70 to 100 words), using 4R. Then add one line on whether you would also do something before or after the meeting.`,
            rubric: [
              "Respect: opens by supporting the goal (inaugurating before the conference), without flattery or long apology.",
              "Restate: summarises the undersecretary's proposal fairly before disagreeing.",
              "Reason: one clear, fact-based reason (grid compliance tests and the risk of a failed or delayed connection), not a list.",
              "Route: proposes a concrete next step or option (for example a staged inauguration, asking the grid operator which tests can run in parallel) that leaves the decision with him.",
              "Register: respectful, uses softeners appropriate for a senior Kuwaiti official, but the concern is still unmistakable.",
              "The extra line shows judgement about venue (a private word before, or a short written note after) without going over his head.",
            ],
            modelAnswer: md`"I fully support inaugurating before the conference; it's a great opportunity for the project. As I understand it, the idea is to shorten testing from eight weeks to four. My one concern, if I may: the grid operator's compliance tests alone take about five weeks (illustrative), and if they are not complete, the plant may not be allowed to export on the day. Could we ask the grid operator this week which tests can run in parallel? If four weeks is possible, we go ahead; if not, we could inaugurate the completed section and energise the rest after. Your decision, of course."

Before or after: I would ask for five minutes with him privately before the meeting if I knew it was coming; afterwards, I would send him a two-line note confirming the grid operator's answer.`,
            explanation: md`The answer keeps his goal, his authority and his face intact, and still makes the risk impossible to miss. The route turns your objection into a question the grid operator answers, not a contest between you and him.`,
            concepts: ["sp05.disagree-senior", "sp05.restate-first"],
            difficulty: 3,
          },
        },
        { kind: "sources", refs: ["sp05-r8", "sp05-r9", "sp05-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "sp05-s1",
      title: "The contractor meeting that turns hostile",
      context: "Illustrative. You chair a monthly progress meeting with an EPC contractor on a PV project. The contractor's director arrives angry about a rejected variation claim.",
      start: "n1",
      concepts: ["sp05.hostile-questions", "sp05.interruptions", "sp05.disagree-senior"],
      nodes: {
        n1: {
          md: "Before you reach the agenda, the contractor's director says loudly: \"Before we start: your department rejected our claim for the access road. That's unacceptable. Are you going to pay or not?\"",
          choices: [
            { text: "\"I understand the claim matters a lot to you. Your question is whether we'll pay for the access road works. Let me explain the decision, and then let's agree how to take it forward.\"", next: "n2", score: 10, feedback: "You acknowledge the concern, restate neutrally and keep control of the meeting." },
            { text: "\"Please, this is not the right time, we have an agenda.\"", next: "n2b", score: 4, feedback: "Procedurally fair, but it sounds like brushing him off, and he will escalate." },
            { text: "\"It's not unacceptable, the claim was wrong, you didn't follow the contract!\"", next: "n2b", score: 1, feedback: "You match his heat and repeat his loaded word. The meeting is now a fight." },
          ],
        },
        n2: {
          md: "You start explaining: \"The claim was rejected because the notice came...\" He interrupts: \"The notice was late because your team didn't give us access to the site!\"",
          choices: [
            { text: "Pause. \"That's an important point, and if it's true it changes things. Do you have the dates when access was requested and when it was given?\"", next: "n3", score: 10, feedback: "You treat the interruption as information, ask for facts and stay calm. That is how a hostile exchange becomes a working one." },
            { text: "\"Please don't interrupt me. As I was saying, the notice came late.\"", next: "n3b", score: 4, feedback: "You hold the floor, but ignore what may be a valid point." },
            { text: "Lose your thread: \"Ehh, yes, the access, ehh, I don't know, I'll have to check, ehh...\"", next: "n3b", score: 2, feedback: "Recover with a summary instead: 'Let me check I've understood: you're saying the delay in notice was caused by late access.'" },
          ],
        },
        n2b: {
          md: "The director raises his voice: \"I didn't come here to be ignored. Either you discuss this now or I write to the undersecretary.\"",
          choices: [
            { text: "\"You're right, it's clearly the most important item for you. Let's take it first, for fifteen minutes, and then the agenda.\"", next: "n2", score: 8, feedback: "A good recovery: you give the concern its place without giving up control of time." },
            { text: "\"Write to whoever you want.\"", score: 0, feedback: "The relationship and the meeting are lost, and the undersecretary will hear his version first." },
          ],
        },
        n3: {
          md: "He sends the dates. They show access was given three weeks late, which is partly why his notice was late. Your engineer whispers that the claim is still overstated: the cost includes works outside the access road.",
          choices: [
            { text: "\"Thank you. On these dates, the late notice looks partly caused by our access delay, so we'll re-open the claim on entitlement. On quantum, our engineer sees costs outside the road scope. Can your QS and ours meet this week to agree the eligible items? We'll respond formally within fourteen days.\"", score: 10, feedback: "You concede what the facts support, disagree on what they do not, and route both to a dated process. Honest, firm, and it lowers the temperature." },
            { text: "\"OK, we'll pay the claim.\"", score: 3, feedback: "You concede everything, including the overstated quantum, under pressure. Agree on entitlement, test the amount." },
            { text: "\"The dates don't matter, the contract says notice within 28 days.\"", score: 3, feedback: "Contractually arguable, but ignoring your own side's delay damages trust and may not hold up in a dispute." },
          ],
        },
        n3b: {
          md: "The contractor goes quiet but is clearly unhappy. Twenty minutes later he says: \"So we are not getting any answer today on the claim?\"",
          choices: [
            { text: "\"You'll get an answer. Send me the dates when access was requested and given; if our delay caused the late notice, we'll re-open the claim. Formal reply within fourteen days.\"", score: 7, feedback: "A reasonable recovery: you route it to facts and a date, even if later than ideal." },
            { text: "\"The decision is final.\"", score: 2, feedback: "Possibly true contractually, but you have not tested his point about access, and he will escalate." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "sp05-l03-q1",
      type: "order",
      prompt: "Order the 4R steps for disagreeing with a senior person.",
      items: ["Respect: support the goal", "Restate: summarise their position fairly", "Reason: one fact-based concern", "Route: propose a next step that leaves them the decision"],
      explanation: md`Restating before disagreeing proves you understood; routing turns your objection into a better basis for their decision.`,
      concepts: ["sp05.disagree-senior"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "sp05-l03-q2",
      type: "decision",
      prompt: md`A contractor says angrily: "You people are deliberately delaying our payment!" Best first sentence?`,
      options: [
        { text: "\"We are not deliberately delaying your payment.\"", score: 0.2, feedback: "Repeats the accusation and sounds defensive." },
        { text: "\"I understand a late payment is serious for your cash flow. Let me tell you exactly where it is.\"", score: 1, feedback: "Acknowledges the concern, not the accusation, and moves to facts." },
        { text: "\"Please lower your voice.\"", score: 0.3, feedback: "May be needed if it continues, but as a first sentence it escalates." },
      ],
      explanation: md`Acknowledge the concern, restate neutrally, then answer with facts and a route.`,
      concepts: ["sp05.hostile-questions"],
      difficulty: 1,
    },
    {
      id: "sp05-l03-q3",
      type: "mcq",
      prompt: "What are Rapoport's rules, as described by Daniel Dennett, mainly about?",
      options: [
        "Winning arguments by speaking first",
        "Re-expressing the other person's view fairly, noting agreement and what you learned, before you criticise it",
        "Avoiding all disagreement in hierarchical cultures",
        "Using data rather than stories",
      ],
      answer: 1,
      explanation: md`It is the basis of the Restate step: if your summary of his position is one he accepts, your disagreement is heard as considered, not as reflex.`,
      concepts: ["sp05.restate-first"],
      difficulty: 1,
    },
    {
      id: "sp05-l03-q4",
      type: "multi",
      prompt: "A senior official interrupts you mid-explanation with a new question. Which responses are good? (Select all that apply.)",
      options: [
        "Yield, answer his question, then bridge back: \"And to finish the cost point, because it affects that:...\"",
        "\"Please let me finish, I was speaking.\"",
        "If you lost your thread: \"Where was I? Yes: the point was that the cost goes up if we wait.\"",
        "Ignore his question and continue your explanation.",
      ],
      answer: [0, 2],
      explanation: md`With a senior, yield and return. Losing the thread is normal; recovering it with a short summary is the skill.`,
      concepts: ["sp05.interruptions"],
      difficulty: 1,
    },
    {
      id: "sp05-l03-q5",
      type: "decision",
      prompt: md`You strongly disagree with your director's plan, which he will present to the undersecretary in tomorrow's meeting. What is the best first move?`,
      options: [
        { text: "Raise it in tomorrow's meeting in front of the undersecretary.", score: 0.2, feedback: "He loses face in front of his boss and you lose him as an ally." },
        { text: "Ask for ten minutes with him today, and use 4R one-to-one.", score: 1, feedback: "No audience, no loss of face, and he can adopt the change as his own." },
        { text: "Say nothing; it is his decision.", score: 0.1, feedback: "If the plan fails for a reason you saw, silence costs the project and your credibility." },
        { text: "Email the undersecretary directly.", score: 0, feedback: "Going over his head damages trust badly, especially in a hierarchical setting." },
      ],
      explanation: md`Venue is part of the message. One-to-one first; in the meeting only if needed; in writing to confirm.`,
      concepts: ["sp05.disagree-senior"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "sp05-l03-q6",
      type: "mcq",
      prompt: "Why should you speak slower and slightly lower than a hostile asker?",
      options: [
        "To show you are more senior",
        "Because it protects your formulation under stress and lowers the temperature of the exchange",
        "Because research shows slow speakers always win arguments",
        "To make the meeting last longer",
      ],
      answer: 1,
      explanation: md`Matching his speed means formulating faster than a stressed second-language speaker can; a slower, lower voice also tends to calm the room. No research says slow speakers "always win".`,
      concepts: ["sp05.hostile-questions"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "sp05-l03-f1", front: "4R for disagreeing upward", back: "Respect, Restate, Reason (one), Route (a next step that leaves them the decision).", concepts: ["sp05.disagree-senior"] },
    { id: "sp05-l03-f2", front: "Instead of 'No, that's wrong'", back: "\"I see it a little differently. Can I explain why?\"", concepts: ["sp05.disagree-senior"] },
    { id: "sp05-l03-f3", front: "Disagreeing with a senior in public", back: "\"Can I raise one concern before we decide?\"", concepts: ["sp05.disagree-senior"] },
    { id: "sp05-l03-f4", front: "Hostile question: first move", back: "Pause, slow down, acknowledge the concern (not the accusation), restate neutrally.", concepts: ["sp05.hostile-questions"] },
    { id: "sp05-l03-f5", front: "Instead of 'Calm down'", back: "\"I can see this matters a lot. Let's go through it.\"", concepts: ["sp05.hostile-questions"] },
    { id: "sp05-l03-f6", front: "Holding the floor with a peer", back: "\"Let me just finish this thought, then I'd really like your view.\"", concepts: ["sp05.interruptions"] },
    { id: "sp05-l03-f7", front: "Recovering your thread", back: "\"Where was I? Yes: the point was...\"", concepts: ["sp05.interruptions"] },
    { id: "sp05-l03-f8", front: "Interrupting politely", back: "\"Sorry to come in here: one fact that matters for this. ... Please go on.\"", concepts: ["sp05.interruptions"] },
    { id: "sp05-l03-f9", front: "Rapoport's rules (Dennett 2013)", back: "Restate their view fairly, list agreements, say what you learned, only then criticise.", concepts: ["sp05.restate-first"] },
    { id: "sp05-l03-f10", front: "STATE (Crucial Conversations)", back: "Share facts, Tell your story, Ask for others' paths, Talk tentatively, Encourage testing.", concepts: ["sp05.disagree-senior"] },
    { id: "sp05-l03-f11", front: "Best venue to disagree with your own director", back: "One-to-one, before the meeting.", concepts: ["sp05.disagree-senior"] },
  ],
};

export default lesson;
