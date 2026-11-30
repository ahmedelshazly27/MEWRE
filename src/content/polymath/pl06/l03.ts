import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl06-l03",
  title: "Commitment, focal points and signals",
  summary:
    "Thomas Schelling's strategy of conflict: the game of chicken and why the side that can credibly bind itself often wins; brinkmanship and its dangers; focal points that let people coordinate without talking; and signalling, where only a costly signal is believed.",
  minutes: 45,
  objectives: [
    "You can analyse a game of chicken and compute how often each side dares in the mixed equilibrium.",
    "You can explain why a credible commitment can strengthen your position, and what makes a commitment credible.",
    "You can use focal points to help a group coordinate quickly.",
    "You can judge whether a signal is believable by checking whether it would be too costly to fake.",
  ],
  concepts: [
    { id: "pl06.chicken", name: "Chicken (hawk-dove)", description: "Each side wants the other to back down; if neither does, both suffer the worst outcome. Two pure equilibria (one side yields) and a mixed one where the chance of disaster is real.", competency: "pl-strategy", related: ["pl06.credible-commitment", "pl06.nash-equilibrium"] },
    { id: "pl06.credible-commitment", name: "Credible commitment", description: "Removing or penalising your own options so that a threat or promise becomes believable. A commitment works only if the other side sees it and believes you cannot or will not reverse it.", competency: "pl-strategy", related: ["pl06.chicken", "pl06.costly-signal"] },
    { id: "pl06.focal-point", name: "Focal point (Schelling point)", description: "A solution people pick without communicating because it stands out: a default, a round number, a precedent, an equal split.", competency: "pl-strategy", related: ["pl06.stag-hunt", "pl06.nash-equilibrium"] },
    { id: "pl06.signalling", name: "Signalling", description: "When one side has private information, it can reveal it through an action. The action is informative only if the types that do it differ from the types that do not (Spence, 1973).", competency: "pl-strategy", related: ["pl06.costly-signal"] },
    { id: "pl06.costly-signal", name: "Costly signal", description: "A signal is credible when faking it would cost a low-quality sender more than it gains. Talk is cheap; a guarantee, a deposit or a track record is not.", competency: "pl-strategy", related: ["pl06.signalling", "pl06.credible-commitment"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The strategy of conflict",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Deadlines with contractors, standoffs between departments, a co-investor who will not move first, a family decision where everyone waits for someone else: these are games of chicken and coordination. Schelling's ideas show you how to make your word believable, how to help a room agree quickly, and how to read whether someone's signal of quality (a CV, a pitch, a bid) can be trusted.`,
        },
        {
          kind: "md",
          md: md`### 1. Chicken (hawk-dove)

**Statement to memorise:** in **chicken**, each side wants the other to back down; if neither does, both get the worst outcome.

- **Origin:** named after the teenage dare of driving at each other; the philosopher Bertrand Russell used it in 1959 (*Common Sense and Nuclear Warfare*) to describe nuclear brinkmanship. In biology the same structure is the **hawk-dove game** of John Maynard Smith and George Price (*Nature*, 1973).
- **Why it holds:** if the other swerves, you prefer to go straight; if the other goes straight, you prefer to swerve. So there are two pure equilibria, each with one side yielding, and a **mixed equilibrium** where each dares with some probability and a crash sometimes happens. The worse the crash, the less often each dares.
- **Evidence strength:** solid as a model of standoffs; widely used in international relations and biology. Real standoffs add reputation, audiences and misperception, which the simple game leaves out.
- **Limits:** it assumes both sides fear the crash. If one side is indifferent to disaster (or appears to be), the game changes. Repeated chicken also builds reputations for toughness that can be costly later.
- **Example:** the Cuban missile crisis (1962) is the classic case of brinkmanship; a contractor and a ministry both refusing to move before a contractual deadline is an everyday one.
- **Say it well:** "We're both waiting for the other to blink, and if neither of us does, we both lose. Let's find a way for each side to step back without losing face."`,
        },
        { kind: "equation", formula: "pl06-chicken-mixed" },
        {
          kind: "matrix",
          title: "Chicken (your payoff, their payoff)",
          xAxis: ["They swerve", "They go straight"],
          yAxis: ["You go straight", "You swerve"],
          cells: [
            { label: "(0, 0): both swerve", detail: "Nobody wins, nobody is hurt." },
            { label: "(-1, 1): you yield", detail: "A pure equilibrium: you lose face, they gain." },
            { label: "(1, -1): they yield", detail: "The other pure equilibrium." },
            { label: "(-10, -10): crash", detail: "Worst for both. In the mixed equilibrium each goes straight 10 % of the time, so a crash happens 1 % of the time." },
          ],
          caption: "Gain from daring when they swerve: 1. Extra loss from daring when they dare: 9 (from -1 to -10). So q* = 1/(1 + 9) = 0.1.",
        },
        {
          kind: "md",
          md: md`### 2. Credible commitment and brinkmanship

**Statement to memorise:** you can win a standoff by **visibly giving up the option to back down**; a threat or promise counts only if it is **credible**.

- **Origin:** Thomas Schelling, *The Strategy of Conflict* (Harvard University Press, 1960) and *Arms and Influence* (1966); Nobel Memorial Prize in Economic Sciences 2005, with Robert Aumann. His central insight: the power to constrain an opponent can depend on the power to bind yourself.
- **Why it holds:** in chicken, if the other side *knows* you cannot swerve, their best response is to swerve. The textbook image is a driver who throws the steering wheel out of the window, in full view. A commitment must be **visible**, **hard to reverse** and **understood**. **Brinkmanship** is a cousin: deliberately creating a risk that neither side fully controls, so that the other prefers to settle.
- **Evidence strength:** solid as theory and widely used in contract design and diplomacy. Popular stories are often embellished: Hernán Cortés is said to have "burned his ships" in 1519, but contemporary accounts describe scuttling or running them aground; the similar story told about Tariq ibn Ziyad in 711 appears only in much later sources and historians treat it as legend.
- **Limits:** if both sides commit, you get the crash. A commitment the other side does not see, or does not believe, only removes your flexibility. Bluffing destroys future credibility.
- **Example:** a ministry that publishes its tender evaluation rules and deadline in advance commits itself not to accept late bids or side negotiations, which makes bidders take the rules seriously. Performance bonds, liquidated damages and fixed public deadlines are commitment devices.
- **Say it well:** "We've put the deadline in the published conditions, so it isn't something we can move, and that's actually what makes everyone take it seriously."`,
        },
        {
          kind: "md",
          md: md`### 3. Focal points (Schelling points)

**Statement to memorise:** a **focal point** is the answer people choose without talking because it **stands out**: the default, the round number, the precedent, the equal split.

- **Origin:** Schelling (1960). He asked people where they would meet a stranger in New York with no way of communicating; the most common answer was Grand Central Station at noon.
- **Why it holds:** when many equilibria exist, the theory alone cannot pick one. People coordinate on what they expect others to expect, which is usually something salient, simple or traditional.
- **Evidence strength:** solid. Coordination experiments (for example by Mehta, Starmer and Sugden in the 1990s) show that people match far more often than chance when they try to pick what others will pick.
- **Limits:** salience is cultural. What stands out in Kuwait (after Isha prayer, the weekend, a family's usual diwaniya night) may not stand out for a Dutch partner. A focal point can also be a poor solution that persists because it is obvious.
- **Example:** splitting a cost 50:50; "the same terms as last year"; round-number prices; meeting at the usual place.
- **Say it well:** "Let's not invent something new: last year's terms are a fair starting point that everyone already knows."`,
        },
        {
          kind: "md",
          md: md`### 4. Signalling and 5. Costly signals

**Statement to memorise:** when quality is hidden, actions speak, but only a **costly signal**, one that would cost a low-quality sender more than it gains, is believed.

- **Origin:** Michael Spence, "Job Market Signaling" (*Quarterly Journal of Economics*, 1973): education can signal ability to employers even if it taught nothing, provided it is harder for less able people to obtain. Nobel 2001 with George Akerlof (adverse selection, "The Market for Lemons", 1970) and Joseph Stiglitz. Earlier: Thorstein Veblen's **conspicuous consumption** (*The Theory of the Leisure Class*, 1899). In biology: Amotz Zahavi's **handicap principle** (1975), formalised by Alan Grafen (1990).
- **Why it holds:** a signal separates types only if the cost differs: the high-quality type finds it worth paying and the low-quality type does not. If anyone can send it cheaply, it carries no information (**cheap talk**).
- **Evidence strength:** solid as theory; mixed on magnitudes. Economists still debate how much of the earnings gain from education is signalling rather than learned skill; studies of "sheepskin effects" find extra earnings for completing the year that earns the diploma, consistent with some signalling. In biology, later work argues that what matters is that cheating costs more than honesty, not that signals must be wasteful.
- **Limits:** signals can be wasteful arms races (everyone needs a master's degree for a job that did not need one). Context changes costs: a signal that is costly for one person may be cheap for another.
- **Example:** a contractor's performance bond and a track record of completed plants are costly signals; a glossy brochure is cheap talk. A founder who invests their own savings signals belief in the venture. A warranty that would bankrupt a bad manufacturer signals quality.
- **Say it well:** "Anyone can say they're the best. What would they be willing to put at risk to prove it?"`,
        },
        { kind: "equation", formula: "pl06-separating-condition" },
        {
          kind: "md",
          md: md`| Signal | Cheap or costly? | Why |
|---|---|---|
| "We are the leading EPC in the region" | Cheap | Costs nothing to say, true or false |
| A bid bond and performance bond | Costly | A weak bidder risks losing it |
| References from completed plants you can visit | Costly | Hard to fake; can be checked |
| A founder's own money in the round | Costly | Painful if the founder doubts the venture |
| A long warranty on modules | Costly for a weak maker | Claims would bankrupt it |
| An expensive office | Ambiguous | Signals cash, not competence |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Daring, committing and separating",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "When does a signal separate good bidders from weak ones?",
          given: md`Illustrative. A ministry wants to tell reliable contractors from unreliable ones before awarding a maintenance framework. Being selected is worth $W = 10$ (KWD hundred thousand, expected profit over the framework). It asks for a performance bond plus two site references. For a reliable contractor the expected cost of providing them (bank charges, effort, small risk of calling the bond) is $c_H = 6$. For an unreliable one, who is likely to have the bond called, it is $c_L = 14$.`,
          steps: [
            { md: md`**Reliable type:** gains $W - c_H = 10 - 6 = 4 > 0$, so it provides the bond and references.` },
            { md: md`**Unreliable type:** gains $W - c_L = 10 - 14 = -4 < 0$, so it does not.` },
            { md: md`**Check the condition:** $c_H < W < c_L$, that is $6 < 10 < 14$. The requirement **separates** the two types: anyone who meets it is likely reliable.` },
            { md: md`**Over-signalling:** if the ministry raised the requirement so that $c_H = 12$, reliable contractors would also stay away ($10 - 12 < 0$) and the tender would attract nobody good. The requirement must cost the weak more than the strong, without exceeding the prize for the strong.` },
          ],
          result: md`A good qualification requirement is a costly signal calibrated to the prize: cheap enough for good firms, too expensive for bad ones. Ask of any requirement: "Who finds this easy, and who finds it hard?"`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: chicken and a signal that fails",
          given: md`Part A: chicken where daring against a swerver gains 1, swerving against a darer costs 1, and a crash costs 20 (so the extra loss from daring when they dare is 19). Part B: a signal with $W = 8$, $c_H = 5$, $c_L = 7$.`,
          steps: [
            { md: md`Part A: $q^{*} = G/(G + L) = 1/(1 + 19)$.` },
            { md: md`$q^{*} = 0.05$: each dares 5 % of the time; a crash happens with probability $0.05^2 = 0.0025$. A worse crash makes each side more cautious.`, hidden: true, check: { prompt: "Probability each side goes straight in the mixed equilibrium (decimal)", answer: 0.05, tolerance: { abs: 0.002 } } },
            { md: md`Part B: compute the low type's net gain from sending the signal.` },
            { md: md`$W - c_L = 8 - 7 = 1 > 0$: weak senders also find it worth faking, so the signal does **not** separate (a **pooling** outcome).`, hidden: true, check: { prompt: "Net gain to the low-quality type from sending the signal", answer: 1, tolerance: { abs: 0.01 } } },
          ],
          result: md`In Part B, raise the cost for weak senders (references that can be checked, a bond that is likely to be called) rather than the cost for everyone.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using commitment and signals without burning bridges",
      blocks: [
        {
          kind: "md",
          md: md`### Commitment devices you can actually use

| Situation | Commitment device | Why it is credible |
|---|---|---|
| A contractor keeps missing dates | Liquidated damages applied as written, announced in advance | The contract binds both sides; the ministry's legal and audit chain make waivers hard |
| A meeting that never ends | "We decide by Thursday; if no decision, option A goes to the director" | A public default removes the incentive to stall |
| A cofounder discussion about roles | Written vesting and role agreement | Hard to reverse once signed |
| Your own habits | Telling your family or a colleague your target and date | Reputation makes backing out costly |

### Focal points as a meeting tool

When a group is stuck between several acceptable options, offer the salient one: the precedent, the equal split, the published standard, the round number, the next regular meeting date. You are not imposing; you are helping everyone land on what they would have expected others to accept.

### Reading signals in investor and hiring conversations

Ask what the claim would cost the sender if it were false. A candidate's portfolio you can check, a supplier who offers a pilot at their own cost, a partner who signs exclusivity: costly. A confident tone, a logo slide, "we're in talks with everyone": cheap.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Committing in private.** A commitment the other side does not see or believe only removes your flexibility.
- **Both sides commit.** Two public red lines that cannot both hold produce the crash. Before you commit, check that the other side can still step back with dignity.
- **Bluffing.** One empty threat destroys the credibility of every later one, at the ministry and in the family.
- **Humiliating the other side.** In Kuwait, face matters: a win that leaves the other side no honourable exit is often a loss in the next round of a long, repeated game.
- **Over-signalling.** Requirements that are costly for everyone drive the good candidates away too.`,
        },
        {
          kind: "checklist",
          title: "Before you make a threat, promise or commitment",
          items: [
            "Is it visible and clearly understood by the other side?",
            "Is it hard for me to reverse (written, public, or tied to rules I do not control)?",
            "Would I really carry it out, and can I afford to?",
            "Does the other side still have an honourable way to step back?",
            "Have I checked that they have not already committed to the opposite?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl06-l03-p1",
            type: "short",
            prompt: md`A consultant on one of your projects has delayed a deliverable three times, each time promising "next week". Your director wants it before the next steering committee in three weeks. Write what you would say to the consultant (4 to 6 sentences) that creates a credible commitment without humiliating them, and then explain in 2 or 3 sentences which ideas from this lesson you used and why the commitment is credible.`,
            rubric: [
              "States a specific date and a specific, proportionate consequence that he can actually carry out (for example the contract remedy, escalation to the steering committee, reassigning scope).",
              "Makes the commitment visible and hard to reverse (in writing, tied to the steering committee or the contract) rather than a private verbal threat.",
              "Leaves the consultant an honourable path (acknowledges their effort, offers support or a reduced first deliverable).",
              "Avoids bluffing: does not threaten anything he would not or could not do.",
              "The explanation correctly names commitment, credibility and face-saving (and optionally a focal point such as the steering committee date).",
            ],
            modelAnswer: md`**What I would say:** "I know your team has had a lot on, and I appreciate the work so far. The steering committee meets on the 18th, and the deliverable is on its agenda: I have confirmed that with the director in writing today. If we receive the draft by the 11th, I will make sure your team gets the credit at the meeting. If it is not with us by then, I will have to report the delay to the committee and we will need to apply the contract's delay provisions, which I would much rather avoid. Is there anything you need from us this week to make the 11th work?"

**Why it works:** the commitment is credible because it is tied to a fixed, public event (the steering committee) and written to the director, so I cannot quietly let it slip again. The consequence is one I can and will carry out. The offer of credit and support gives the consultant an honourable path to deliver, which matters in a repeated relationship.`,
            explanation: md`Credibility comes from visibility and irreversibility, not volume. A face-saving path keeps the long relationship intact.`,
            concepts: ["pl06.credible-commitment", "pl06.chicken"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl06-r5", "pl06-r6", "pl06-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl06-l03-q1",
      type: "numeric",
      prompt: md`In a game of chicken, daring when the other swerves gains you 2, and daring when the other also dares leaves you 8 worse off than if you had swerved. In the mixed equilibrium, how often does each side dare? (decimal)`,
      answer: 0.2,
      tolerance: { abs: 0.005 },
      explanation: md`$q^{*} = G/(G + L) = 2/(2 + 8) = 0.2$. Each dares 20 % of the time; a crash happens $0.2^2 = 4$ % of the time.`,
      concepts: ["pl06.chicken"],
      difficulty: 2,
    },
    {
      id: "pl06-l03-q2",
      type: "mcq",
      prompt: "What makes a commitment strategically useful in a standoff?",
      options: [
        "It is kept secret until the last moment",
        "It is visible, hard to reverse and believed by the other side",
        "It is made loudly and often",
        "It is made by the more senior person",
      ],
      answer: 1,
      explanation: md`Schelling's point: the other side must see and believe that you cannot or will not back down. Secret commitments only remove your own flexibility.`,
      concepts: ["pl06.credible-commitment"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl06-l03-q3",
      type: "multi",
      prompt: "Which of these are costly (credible) signals of a supplier's quality? (Select all that apply.)",
      options: [
        "A performance bond the client can call if the supplier fails",
        "A slide saying the supplier is a market leader",
        "Completed plants you can visit and whose owners you can call",
        "A long warranty that would be ruinous if the product were bad",
        "A confident, well-dressed sales team",
      ],
      answer: [0, 2, 3],
      explanation: md`A signal is credible when faking it costs a low-quality sender more than it gains. Claims, slides and polish are cheap for anyone.`,
      concepts: ["pl06.costly-signal", "pl06.signalling"],
      difficulty: 1,
    },
    {
      id: "pl06-l03-q4",
      type: "decision",
      prompt: md`Four department heads must agree on a date for a joint site visit and the discussion is going round in circles. All dates are acceptable to everyone. Best move?`,
      options: [
        { text: "Ask each head to send their preferences by email and compute the optimum.", score: 0.4, feedback: "It works eventually, but it is slow for a pure coordination problem where any date is acceptable." },
        { text: "Propose the salient option: \"The steering committee is on the 12th; shall we do the visit the morning after, on the 13th?\"", score: 1, feedback: "A focal point: tied to something everyone already knows, so agreement is quick." },
        { text: "Let the most senior person decide without discussion.", score: 0.5, feedback: "Can work, but it may cost goodwill; a focal point gets the same speed with consent." },
      ],
      explanation: md`When all options are acceptable, the problem is coordination, and a salient option solves it fastest.`,
      concepts: ["pl06.focal-point"],
      difficulty: 1,
    },
    {
      id: "pl06-l03-q5",
      type: "mcq",
      prompt: "In Spence's signalling model, when does education separate able from less able workers?",
      options: [
        "Whenever education raises productivity",
        "When the cost of education is low enough for the able to find it worth it, and high enough that the less able do not",
        "When everyone gets the same degree",
        "Only when employers test applicants directly",
      ],
      answer: 1,
      explanation: md`Separation requires $c_H < W < c_L$: the premium is worth the cost for one type and not for the other. Education need not raise productivity for this to work, which is the model's provocative point.`,
      concepts: ["pl06.signalling"],
      difficulty: 2,
    },
    {
      id: "pl06-l03-q6",
      type: "mcq",
      prompt: "What do historians say about the story that Hernán Cortés burned his ships in 1519?",
      options: [
        "It is exactly as reported at the time",
        "Contemporary accounts describe scuttling or running the ships aground; burning is a later embellishment",
        "It never happened in any form",
        "It was Tariq ibn Ziyad's fleet, not Cortés's",
      ],
      answer: 1,
      explanation: md`The commitment logic holds, but the dramatic detail is embellished. A polymath tells the story with the caveat.`,
      concepts: ["pl06.credible-commitment"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl06-l03-f1", front: "Chicken", back: "Each wants the other to yield; if neither does, both get the worst. Two pure equilibria and a risky mixed one. Russell, 1959; hawk-dove: Maynard Smith and Price, 1973.", concepts: ["pl06.chicken"] },
    { id: "pl06-l03-f2", front: "Mixed equilibrium in chicken", back: md`$q^{*} = G/(G + L)$: gain from daring over gain plus extra loss from crashing. 1/(1 + 9) = 0.1.`, concepts: ["pl06.chicken"] },
    { id: "pl06-l03-f3", front: "Schelling's key works", back: "*The Strategy of Conflict* (1960), *Arms and Influence* (1966). Nobel 2005 with Robert Aumann.", concepts: ["pl06.credible-commitment"] },
    { id: "pl06-l03-f4", front: "Credible commitment", back: "Visibly bind yourself so the other side's best response changes. Must be visible, hard to reverse and believed.", concepts: ["pl06.credible-commitment"] },
    { id: "pl06-l03-f5", front: "Brinkmanship", back: "Deliberately creating a shared risk that neither side fully controls, so the other prefers to settle.", concepts: ["pl06.credible-commitment"] },
    { id: "pl06-l03-f6", front: "Focal point", back: "What people pick without talking because it stands out: default, precedent, round number, equal split. Schelling's New York answer: Grand Central at noon.", concepts: ["pl06.focal-point"] },
    { id: "pl06-l03-f7", front: "Signalling (Spence, 1973)", back: "Hidden quality revealed by an action that is cheaper for high types than low types. Nobel 2001 with Akerlof and Stiglitz.", concepts: ["pl06.signalling"] },
    { id: "pl06-l03-f8", front: "Separating condition", back: md`$c_H < W < c_L$: worth it for the good type, not worth faking for the weak type.`, concepts: ["pl06.costly-signal"] },
    { id: "pl06-l03-f9", front: "Cheap talk vs costly signal", back: "Cheap talk costs the same to say whether true or false, so it carries little information. A costly signal hurts a faker.", concepts: ["pl06.costly-signal"] },
    { id: "pl06-l03-f10", front: "Handicap principle", back: "Zahavi (1975), formalised by Grafen (1990): honest signals in nature are kept honest by cost. The peacock's tail.", concepts: ["pl06.costly-signal"] },
    { id: "pl06-l03-f11", front: "Say it well: costly signal", back: "\"Anyone can say they're the best. What would they be willing to put at risk to prove it?\"", concepts: ["pl06.costly-signal"] },
  ],
};

export default lesson;
