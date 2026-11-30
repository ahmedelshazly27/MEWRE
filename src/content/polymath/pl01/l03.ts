import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl01-l03",
  title: "Second-order thinking and the circle of competence",
  summary:
    "Look past the first effect of a decision to the effects of the effects (Marks's second-level thinking, Hardin's 'and then what?', Bastiat's seen and unseen, Welch's 10/10/10), and know where your judgement is reliable and where it is not (Buffett and Munger's circle of competence).",
  minutes: 40,
  objectives: [
    "You can distinguish first-order from second-order effects and ask 'and then what?' at least twice.",
    "You can explain Bastiat's broken window and find the unseen cost in a proposal.",
    "You can use 10/10/10 to check a decision across time horizons.",
    "You can draw the boundary of your circle of competence on a topic and say so gracefully in a meeting.",
  ],
  concepts: [
    { id: "pl01.second-order", name: "Second-order thinking", description: "Considering the consequences of the consequences, and how other people will react to your decision, not only its immediate effect (Marks's second-level thinking; Hardin's 'and then what?').", competency: "pl-thinking", related: ["pl01.seen-unseen", "pl01.inversion"] },
    { id: "pl01.seen-unseen", name: "The seen and the unseen", description: "Bastiat (1850): a policy's visible effects are counted while its invisible costs (what would otherwise have happened) are ignored; the broken window parable.", competency: "pl-thinking", related: ["pl01.second-order"] },
    { id: "pl01.ten-ten-ten", name: "10/10/10", description: "Suzy Welch (2009): ask how you will feel about a decision in 10 minutes, 10 months and 10 years, to separate short-term emotion from long-term consequence.", competency: "pl-thinking", related: ["pl01.second-order"] },
    { id: "pl01.circle-of-competence", name: "Circle of competence", description: "The area in which your knowledge is reliable enough to judge; its size matters less than knowing its boundary (Buffett, 1996 letter; Munger).", competency: "pl-thinking", related: ["pl01.latticework"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Effects of effects, and the edge of what you know",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Most bad decisions at a ministry are not stupid on day one. They look good on day one and cause trouble in year two: a rule that pushes contractors to cut corners, a subsidy that changes behaviour, a deadline that produces padded schedules. Second-order thinking is how you see year two in the meeting. The circle of competence is how you avoid confident mistakes outside your field, and how you say "that is outside what I know" in a way that raises your credibility instead of lowering it.`,
        },
        {
          kind: "md",
          md: md`### 1. Second-order thinking

> **Memorise:** "First-order thinking asks what happens next. Second-order thinking asks what happens after that, and how others will react."

- **Origin:** the investor Howard **Marks** called it **second-level thinking** in his memos and in *The Most Important Thing* (Columbia University Press, 2011). His example: first-level thinking says "it's a good company, let's buy the stock"; second-level thinking says "it's a good company, but everyone thinks it's a great company, and it's not, so the stock is overpriced". The idea itself is much older (Bastiat below).
- **Why it holds:** systems contain people and feedback. When you change a rule, people adapt to it, and their adaptation becomes a new cause. First-order effects are fast and visible; second-order effects are slower, spread out and often larger.
- **Evidence strength:** **solid as reasoning** (it is what economists and systems thinkers do); it is a habit, not a measured effect. Many famous policy backfires are second-order effects (pl05 covers incentives and the cobra effect; pl07 covers unintended consequences).
- **Limits:** you cannot trace every chain. Go two or three steps on decisions that are big or hard to reverse; on small reversible ones, act and watch.
- **Example:** "Award PV tenders to the lowest price" (first order: cheaper). Then what? Bidders bid below cost to win, then recover through claims and variations, or cut quality. Then what? Delays, disputes, a plant that underperforms for 25 years.
- **Say it well:** "That solves the immediate problem. My worry is what the contractors will do in response."

### 2. "And then what?"

> **Memorise:** "For every proposed action, ask: and then what?"

- **Origin:** the ecologist Garrett **Hardin** (best known for "The Tragedy of the Commons", 1968) in *Filters Against Folly* (1985). He proposed three filters for any claim: **literacy** (what do the words mean?), **numeracy** (what are the numbers?) and **ecolacy**, the habit of asking "and then what?".
- **Why it holds:** it forces you to continue the story past the point where it feels finished. The mind stops at the first satisfying outcome.
- **Evidence strength:** **practitioner wisdom** with a strong record in ecology and policy analysis; not a measured law.
- **Limits:** asked endlessly it becomes paralysis. Two rounds are usually enough to change a decision.
- **Example:** "We will fine households that leave the air conditioning on in empty homes." And then what? Enforcement needs inspections. And then what? Inspections need staff and access to private homes, which is politically costly.
- **Say it well:** "And then what happens? Let me walk it one more step."

### 3. The seen and the unseen

> **Memorise:** "Count what you can see, and then ask what would have happened instead."

- **Origin:** the French economist Frédéric **Bastiat**, essay "Ce qu'on voit et ce qu'on ne voit pas" ("What is seen and what is not seen"), 1850. His **broken window** parable: a boy breaks a shopkeeper's window; onlookers console themselves that the glazier gets work (the seen). Bastiat points out that the shopkeeper would otherwise have spent the money on something else, say a pair of shoes (the unseen). Society is poorer by one window.
- **Why it holds:** the benefits of an action are concentrated and visible; its opportunity cost (pl05) is spread out and invisible, so it is left out of the count.
- **Evidence strength:** **solid** as economic reasoning about opportunity cost. Economists debate its strength when resources are idle (in a deep recession the unseen alternative may be "nothing").
- **Limits:** do not use it to dismiss every public project; sometimes the seen benefit really is larger than the unseen cost. The point is to count both.
- **Example:** a ministry celebrates a new building (seen). The unseen: what else the same budget and staff time could have delivered, such as faster grid connections for plants already waiting.
- **Say it well:** "The benefit is clear. What are we not doing because we are doing this?"

### 4. 10/10/10

> **Memorise:** "How will I feel about this in 10 minutes, 10 months and 10 years?"

- **Origin:** the journalist Suzy **Welch**, *10-10-10: A Life-Transforming Idea* (Scribner, 2009).
- **Why it holds:** strong emotions (embarrassment, anger, excitement) dominate the 10-minute view. Forcing two longer horizons brings second-order and long-term consequences into the same frame.
- **Evidence strength:** **no direct studies** that we know of; treat it as a practical prompt, not a finding.
- **Limits:** you can be wrong about how you will feel later (people underestimate how quickly they adapt, which pl04 covers as hedonic adaptation).
- **Example:** you are tempted to reply sharply to a WhatsApp message from a senior official. 10 minutes: satisfying. 10 months: the relationship is cooler when you need an approval. 10 years: nobody remembers the issue, but they remember the tone.
- **Say it well:** "In ten minutes this will feel good; in ten months I think we will regret it."

### 5. The circle of competence

> **Memorise:** "Know the boundary of what you really understand. Its size matters less than its edges."

- **Origin:** Warren **Buffett** and Charlie **Munger**. Buffett's 1996 letter to Berkshire Hathaway shareholders: you only have to be able to evaluate companies within your circle of competence; "the size of that circle is not very important; knowing its boundaries, however, is vital."
- **Why it holds:** judgement depends on accurate feedback in a domain. Inside the circle you have it; outside, you are guessing, but your confidence does not drop to match. Research on calibration consistently finds that people are overconfident, especially on hard questions in unfamiliar areas (pl03 discusses the Dunning-Kruger effect and its statistical critique).
- **Evidence strength:** **solid** on overconfidence and calibration; the circle itself is a practitioner's frame.
- **Limits:** a circle you never stretch stays small. The answer is to grow it deliberately (study, mentors, small bets), not to pretend it is bigger.
- **Example:** you can judge a PV yield report; you may not be able to judge the legal risk in a land lease. Saying so and asking the legal department is competence, not weakness.
- **Say it well:** "That is at the edge of my circle; I can tell you the technical side, but I would want legal to look at the clause."`,
        },
        {
          kind: "matrix",
          title: "Where is your knowledge, really?",
          xAxis: ["You think you do not know", "You think you know"],
          yAxis: ["You do not actually know", "You actually know"],
          cells: [
            { label: "Hidden competence", detail: "You know more than you admit. Speak up; your silence costs the meeting." },
            { label: "Inside your circle", detail: "Knowledge and confidence match. Decide and explain." },
            { label: "Honest edge", detail: "You know you do not know. Ask an expert, learn, or stay out." },
            { label: "Danger zone", detail: "Confident and wrong. Where most expensive mistakes are made. Test yourself with the Feynman check (lesson 4)." },
          ],
          caption: "The circle of competence is the top-right. The danger is the bottom-right, which feels exactly like the top-right from the inside.",
        },
        {
          kind: "chart",
          chart: "line",
          title: "First-order and second-order effects of a 'lowest price wins' rule (illustrative)",
          xKey: "year",
          xLabel: "Year after the rule",
          yLabel: "Net saving vs previous practice (index)",
          series: [
            { key: "first", label: "First-order view (bid price only)" },
            { key: "total", label: "Including second-order effects (claims, delays, underperformance)" },
          ],
          data: [
            { year: 0, first: 10, total: 10 },
            { year: 1, first: 10, total: 7 },
            { year: 2, first: 10, total: 3 },
            { year: 3, first: 10, total: -2 },
            { year: 4, first: 10, total: -5 },
            { year: 5, first: 10, total: -7 },
          ],
          caption: "Illustrative shape only, not data: the first-order saving looks permanent; the total can turn negative once bidders adapt. The point is that the two lines diverge over time.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Walking the chain, and pricing the second order",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Taking a proposal apart: a fixed 12-month delivery deadline",
          given: md`Illustrative. A director proposes that every PV EPC contract must finish within 12 months, with heavy penalties for delay, "to speed up the programme".`,
          steps: [
            { md: md`**First order:** contractors have a strong reason to finish quickly. Good.` },
            { md: md`**And then what? (how will bidders react):** bidders price the penalty risk into the bid, so prices rise. Some capable bidders, who know 12 months is unrealistic for a large plant, do not bid at all.` },
            { md: md`**And then what? (during construction):** the contractor who wins under-resources quality checks to protect the date, and disputes every delay as the employer's fault (late land handover, late grid data) to escape penalties.` },
            { md: md`**Seen and unseen:** seen: a faster target. Unseen: higher prices, fewer bidders, more claims, and quality issues that appear in years 2 to 25.` },
            { md: md`**10/10/10:** in 10 minutes the rule sounds decisive. In 10 months the first claims arrive. In 10 years the plant's performance is what people remember.` },
            { md: md`**Circle of competence:** you know construction scheduling; you are less sure how penalties are enforced legally. Say so and ask contracts.` },
            { md: md`**Say it well:** "I support the goal. My concern is how bidders will react: they will price the risk and fight every delay. Could we instead set realistic durations by plant size, with bonuses for early completion and the employer's own obligations on a fixed date?"` },
          ],
          result: md`Two rounds of "and then what?" turned a slogan into a better design that serves the director's goal. You disagreed with the method, not with the person or the aim.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Put a number on the second order",
          given: md`Illustrative. Two bids for the same plant. Bid A: KWD 100 m, but the evaluation team judges a 40 % chance of claims worth KWD 25 m. Bid B: KWD 108 m, with a 10 % chance of claims worth KWD 10 m. Expected cost = bid + probability x claims (pl02 covers expected value properly).`,
          steps: [
            { md: md`Bid A expected cost $= 100 + 0.40 \times 25$.` },
            { md: md`$= 110$ KWD m.`, hidden: true, check: { prompt: "Bid A expected cost (KWD m)", answer: 110, unit: "KWD m", tolerance: { abs: 0.1 } } },
            { md: md`Bid B expected cost $= 108 + 0.10 \times 10$.` },
            { md: md`$= 109$ KWD m.`, hidden: true, check: { prompt: "Bid B expected cost (KWD m)", answer: 109, unit: "KWD m", tolerance: { abs: 0.1 } } },
          ],
          result: md`The "cheaper" bid is more expensive once the second-order effect is priced, and that is before delay and performance costs. The probabilities are judgements, so present them as such; the structure is what changes the conversation.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Raising second-order concerns without being the person who blocks everything",
      blocks: [
        {
          kind: "md",
          md: md`### How to say it

| Instead of | Say |
|---|---|
| "That won't work." | "That solves the immediate problem. What will the contractors do in response?" |
| "You haven't thought this through." | "Can we walk it one step further: and then what?" |
| "This is a waste of money." | "The benefit is clear. What are we giving up to do it?" |
| "I don't know anything about that." | "That's outside my circle; I can speak to the technical side, and I'd ask legal about the rest." |
| "We'll regret this." | "In ten months, when the first claims come in, how will we feel about this?" |

**Agree with the goal first, then question the mechanism.** In Kuwaiti workplaces, and with elders at home, open disagreement with a senior person costs more than in the Netherlands; framing your point as protecting their goal keeps it a conversation rather than a challenge.`,
        },
        {
          kind: "scenario",
          scenario: "pl01-s1",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Endless chains.** Five rounds of "and then what?" on a reversible decision is paralysis. Two rounds for big, irreversible ones; act and watch for small ones.
- **Second-order as cynicism.** Assuming everyone will game every rule makes you unpleasant and often wrong. Ask how people will *likely* react, not how the worst person could.
- **Shrinking the circle to avoid responsibility.** "Not my area" can be an excuse. Say what you can judge, then who can judge the rest.
- **Forgetting the unseen benefit.** Bastiat cuts both ways: *not* acting also has unseen costs.`,
        },
        {
          kind: "checklist",
          title: "Before supporting a big decision",
          items: [
            "What is the first-order effect, and who will react to it?",
            "And then what? Then what again?",
            "What is the unseen cost: what are we not doing instead?",
            "How will this look in 10 minutes, 10 months and 10 years?",
            "Which parts are inside my circle of competence, and who should judge the rest?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl01-l03-p1",
            type: "short",
            prompt: md`A senior official proposes: "Let's make every government employee's rooftop solar application free and approved within one week." Write what you would say in the meeting (about 120 to 170 words) that supports the goal, traces at least two rounds of second-order effects, names one unseen cost, marks clearly which part is outside your circle of competence, and ends with a constructive alternative or test.`,
            rubric: [
              "Opens by supporting the official's goal sincerely and briefly.",
              "Traces at least two rounds of 'and then what?' with plausible reactions by people or institutions.",
              "Names a specific unseen cost or trade-off (opportunity cost, staff, grid capacity, fairness).",
              "Explicitly marks a part outside the speaker's circle of competence and names who should judge it.",
              "Ends with a concrete alternative, pilot or test.",
              "Respectful, spoken register suitable for a senior official.",
            ],
            modelAnswer: md`"I really like the goal: faster uptake and a signal that the ministry leads by example. Let me walk it one step further. If approval is free and takes one week, applications will jump, and our small review team will either miss the deadline or approve without checking roof structure and wiring. And then what? A few unsafe installations, and the first incident would set the whole programme back. There is also a cost we would not see: the grid team's time spent on these connections instead of the utility-scale plants waiting for studies. Whether the one-week rule creates any legal liability is outside my area, so I would ask legal. Could we run it as a three-month pilot in one area, with a standard pre-approved design that the team can check quickly, and measure how many applications arrive and how long each review really takes?"`,
            explanation: md`The strongest answers protect the official's goal, make the second-order chain concrete, and turn it into a pilot.`,
            concepts: ["pl01.second-order", "pl01.seen-unseen", "pl01.circle-of-competence"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl01-r6", "pl01-r7", "pl01-r1"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl01-s1",
      title: "The director's subsidy idea",
      context: md`Illustrative. In a weekly meeting, the director says: "Let's give a cash bonus to each contractor's site team for every week they finish ahead of schedule. Speed is everything this year." Everyone nods. He turns to you: "You agree?"`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The director is waiting. You see a second-order risk: teams may rush quality checks and inspections to earn the bonus.`,
          choices: [
            { text: "\"Yes, great idea.\"", next: "n2", score: 3, feedback: "Agreeable, but you saw a real risk and did not mention it." },
            { text: "\"I agree speed matters. One thing worries me: if the bonus is only for speed, teams may cut corners on inspections. Could we pay it only when the week's quality hold points are signed off?\"", next: "n3", score: 10, feedback: "You support the goal, name the second-order effect and fix it with a small design change." },
            { text: "\"That will just encourage them to cheat.\"", next: "n4", score: 2, feedback: "True in part, but phrased as an accusation and with no alternative. The director now has to defend the idea." },
          ],
        },
        n2: {
          md: md`Three months later, two NCRs (non-conformance reports) for skipped cable tests appear on the same site. The director asks in the meeting: "How did this happen?"`,
          choices: [
            { text: "Say you had the same concern earlier but did not raise it, and propose linking the bonus to signed hold points from now on.", score: 7, feedback: "Honest and constructive. Next time, say it in the first meeting." },
            { text: "Blame the contractor's QA manager.", score: 2, feedback: "The incentive design caused part of this; blaming one person hides it." },
          ],
        },
        n3: {
          md: md`The director likes it but asks: "Won't that slow everything down again?"`,
          choices: [
            { text: "\"Only if inspections are the bottleneck. If they are, that is worth knowing, and we can add an inspector rather than skip the checks. Shall we try it on one site for a month and compare?\"", score: 10, feedback: "Another round of second-order thinking, turned into a small test." },
            { text: "\"Maybe. Let's just do your original idea then.\"", score: 4, feedback: "You dropped a good point under mild pressure." },
          ],
        },
        n4: {
          md: md`The director frowns: "So you think our contractors are cheats?" The room goes quiet.`,
          choices: [
            { text: "\"Not at all, and I'm sorry it came out that way. I mean that any bonus for speed alone pulls attention away from quality. If we pay it only when the week's hold points are signed, we get the speed without the risk.\"", score: 8, feedback: "Good recovery: you apologise for the framing, not the idea, and offer the fix." },
            { text: "\"Well, some of them are.\"", score: 0, feedback: "You turned a design point into a personal argument." },
          ],
        },
      },
      concepts: ["pl01.second-order", "pl01.seen-unseen"],
    },
  ],
  quiz: [
    {
      id: "pl01-l03-q1",
      type: "mcq",
      prompt: "Who described 'second-level thinking' with the example 'it's a good company, but everyone thinks it's a great company'?",
      options: ["Warren Buffett", "Howard Marks", "Garrett Hardin", "Frédéric Bastiat"],
      answer: 1,
      explanation: md`Howard Marks, *The Most Important Thing* (2011) and his earlier memos.`,
      concepts: ["pl01.second-order"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl01-l03-q2",
      type: "mcq",
      prompt: "In Bastiat's broken window parable, what is 'the unseen'?",
      options: [
        "The glazier's new income",
        "The broken glass",
        "What the shopkeeper would have bought with the money had the window not been broken",
        "The boy who broke the window",
      ],
      answer: 2,
      explanation: md`The glazier's work is seen. The shoes (or whatever else) the shopkeeper would have bought are unseen: the opportunity cost.`,
      concepts: ["pl01.seen-unseen"],
      difficulty: 1,
    },
    {
      id: "pl01-l03-q3",
      type: "multi",
      prompt: "Which of Hardin's three filters from Filters Against Folly (1985) are real? (Select all that apply.)",
      options: ["Literacy (what do the words mean?)", "Numeracy (what are the numbers?)", "Ecolacy (and then what?)", "Legacy (what will history say?)"],
      answer: [0, 1, 2],
      explanation: md`Literacy, numeracy and ecolacy. "And then what?" is the ecolacy filter.`,
      concepts: ["pl01.second-order"],
      difficulty: 2,
    },
    {
      id: "pl01-l03-q4",
      type: "numeric",
      prompt: md`Illustrative: Bid A is KWD 50 m with a 30 % chance of KWD 20 m in claims. What is its expected cost in KWD m?`,
      answer: 56,
      tolerance: { abs: 0.1 },
      unit: "KWD m",
      explanation: md`$50 + 0.30 \times 20 = 56$ KWD m.`,
      concepts: ["pl01.second-order"],
      difficulty: 1,
    },
    {
      id: "pl01-l03-q5",
      type: "decision",
      prompt: md`At a diwaniya, an older relative asks your opinion on a complex legal dispute over an inheritance. You know very little about inheritance law. Best response?`,
      options: [
        { text: "Give a confident opinion so as not to look ignorant.", score: 0.1, feedback: "The danger zone: confident outside your circle, with family consequences." },
        { text: "\"Honestly, inheritance law is outside what I know well. I can help think through the practical side, and I'd suggest asking a lawyer we trust about the legal part.\"", score: 1, feedback: "Respectful, useful and honest about the edge of your circle." },
        { text: "Change the subject.", score: 0.3, feedback: "Avoids the risk, but misses the chance to be useful and honest." },
      ],
      explanation: md`Marking the boundary of your circle, and offering what you can, earns more trust than a confident guess.`,
      concepts: ["pl01.circle-of-competence"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl01-l03-q6",
      type: "mcq",
      prompt: "In Buffett's 1996 letter, what did he say matters most about the circle of competence?",
      options: ["Its size", "Knowing its boundaries", "Expanding it every year", "Keeping it secret"],
      answer: 1,
      explanation: md`"The size of that circle is not very important; knowing its boundaries, however, is vital."`,
      concepts: ["pl01.circle-of-competence"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl01-l03-f1", front: "Second-level thinking: who and where?", back: "Howard Marks, The Most Important Thing (2011) and his memos.", concepts: ["pl01.second-order"] },
    { id: "pl01-l03-f2", front: "First order vs second order", back: "First order: what happens next. Second order: what happens after that, including how people react.", concepts: ["pl01.second-order"] },
    { id: "pl01-l03-f3", front: "Hardin's three filters (1985)", back: "Literacy (words), numeracy (numbers), ecolacy ('and then what?').", concepts: ["pl01.second-order"] },
    { id: "pl01-l03-f4", front: "Bastiat, 1850", back: "'What is seen and what is not seen': the broken window parable. Count the opportunity cost.", concepts: ["pl01.seen-unseen"] },
    { id: "pl01-l03-f5", front: "10/10/10", back: "Suzy Welch (2009): how will I feel in 10 minutes, 10 months, 10 years?", concepts: ["pl01.ten-ten-ten"] },
    { id: "pl01-l03-f6", front: "Circle of competence: the key sentence", back: "\"The size of that circle is not very important; knowing its boundaries, however, is vital.\" (Buffett, 1996 letter)", concepts: ["pl01.circle-of-competence"] },
    { id: "pl01-l03-f7", front: "The danger zone", back: "You do not know, but you think you do. It feels the same as real competence from the inside.", concepts: ["pl01.circle-of-competence"] },
    { id: "pl01-l03-f8", front: "Say it well: second order", back: "\"That solves the immediate problem. What will people do in response?\"", concepts: ["pl01.second-order"] },
    { id: "pl01-l03-f9", front: "Say it well: the unseen", back: "\"The benefit is clear. What are we not doing because we are doing this?\"", concepts: ["pl01.seen-unseen"] },
    { id: "pl01-l03-f10", front: "Say it well: circle of competence", back: "\"That's at the edge of my circle; I can speak to the technical side, and I'd ask legal about the rest.\"", concepts: ["pl01.circle-of-competence"] },
  ],
};

export default lesson;
