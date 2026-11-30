import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl06-l01",
  title: "Games, dilemmas and equilibrium",
  summary:
    "The grammar of game theory: players, strategies and payoffs; dominant strategies; the prisoner's dilemma and why rational players end up worse off; Nash equilibrium as the point where nobody wants to move alone; and the difference between zero-sum and positive-sum situations.",
  minutes: 45,
  objectives: [
    "You can describe any strategic situation as players, strategies, payoffs and information.",
    "You can find a dominant strategy and a Nash equilibrium in a 2x2 payoff matrix by checking best responses.",
    "You can explain why the prisoner's dilemma traps rational players, and when that trap is a feature rather than a bug.",
    "You can tell a zero-sum situation from a positive-sum one and say why the difference changes how you negotiate.",
  ],
  concepts: [
    { id: "pl06.game-elements", name: "Players, strategies, payoffs", description: "A game is any situation where your best choice depends on what others choose. Describe it by its players, their strategies, their payoffs for every combination, and who knows what when.", competency: "pl-strategy", related: ["pl06.nash-equilibrium"] },
    { id: "pl06.dominant-strategy", name: "Dominant strategy", description: "A strategy that gives you a better payoff than any alternative whatever the others do. If you have one, play it; if your opponent has one, expect it.", competency: "pl-strategy", related: ["pl06.prisoners-dilemma", "pl06.nash-equilibrium"] },
    { id: "pl06.prisoners-dilemma", name: "Prisoner's dilemma", description: "A game in which defecting is dominant for each player, yet mutual defection leaves both worse off than mutual cooperation. Payoffs satisfy T > R > P > S.", competency: "pl-strategy", related: ["pl06.dominant-strategy", "pl06.repeated-games"] },
    { id: "pl06.nash-equilibrium", name: "Nash equilibrium", description: "A combination of strategies where no player can do better by changing only their own strategy. A stable outcome, not necessarily a good one.", competency: "pl-strategy", related: ["pl06.dominant-strategy", "pl06.game-elements"] },
    { id: "pl06.zero-sum", name: "Zero-sum vs positive-sum", description: "In a zero-sum game one side's gain is exactly the other's loss; in a positive-sum game the total can grow, so both can gain. Most real negotiations are mixed.", competency: "pl-strategy", related: ["pl06.game-elements", "pl06.interests-positions"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The grammar of strategic situations",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`At the ministry, every tender, contractor claim and coordination meeting between departments is a game: your best move depends on theirs. In a venture, so is every conversation with an investor or a competitor. Game theory gives you a small set of named patterns that let you see the structure in seconds, and the vocabulary to explain it in a meeting or a diwaniya without sounding like a textbook.`,
        },
        {
          kind: "md",
          md: md`### 1. Players, strategies, payoffs

**Statement to memorise:** a **game** is any situation where your best choice depends on what others choose; describe it by **players**, **strategies**, **payoffs** and **information**.

- **Origin:** John von Neumann proved the first major theorem of the field in 1928 (the **minimax theorem** for two-person zero-sum games). With the economist Oskar Morgenstern he wrote *Theory of Games and Economic Behavior* (Princeton, 1944), which founded game theory as a discipline.
- **Why it holds:** it is a modelling language, not a claim about the world. Writing down who chooses, what they can choose and what each outcome is worth to them forces you to see the interdependence you would otherwise ignore.
- **Evidence strength:** solid as a framework. Its predictions are only as good as the payoffs you assume, and real people care about fairness, reputation and status, not only money.
- **Limits:** if you cannot say what the other side values, the matrix is decoration. The payoffs must be *their* values, not yours.
- **Example:** a tender with three bidders: players are the bidders (and the ministry, which designs the rules); strategies are prices and technical offers; payoffs are profit if they win and zero if they lose; information is sealed bids.
- **Say it well:** "Before we decide, let's be clear who the players are and what each of them actually wants out of this."

The standard picture is the **payoff matrix**: rows are your strategies, columns are theirs, and each cell holds (your payoff, their payoff).`,
        },
        {
          kind: "md",
          md: md`### 2. Dominant strategy

**Statement to memorise:** a **dominant strategy** is better for you than every alternative *whatever the others do*; if you have one, play it, and if they have one, expect it.

- **Origin:** a basic idea of early game theory (von Neumann and Morgenstern, 1944, and the textbooks that followed); no single discoverer.
- **Why it holds:** you do not need to predict the other side at all. You compare your payoffs column by column; if one row wins in every column, uncertainty about them does not matter.
- **Evidence strength:** solid logic. In experiments people do not always play a dominant strategy, usually because their real payoffs include fairness or guilt, which changes the game.
- **Limits:** most interesting games have no dominant strategy, and then you must think about what the other side will do. A strategy can also be only **weakly** dominant (never worse, sometimes equal).
- **Example:** in a sealed-bid second-price auction (the winner pays the second-highest bid), bidding your true value is a weakly dominant strategy (William Vickrey, 1961).
- **Say it well:** "Whatever they decide, we are better off doing this, so we don't need to guess their move."`,
        },
        {
          kind: "md",
          md: md`### 3. The prisoner's dilemma

**Statement to memorise:** in a **prisoner's dilemma** each player's dominant strategy is to defect, yet mutual defection leaves both worse off than mutual cooperation.

- **Origin:** Merrill Flood and Melvin Dresher ran the first experiment on the game at the RAND Corporation in January 1950. Albert W. Tucker of Princeton gave it the story of two prisoners and its name in a talk at Stanford in May 1950.
- **Why it holds:** the payoffs are ordered $T > R > P > S$: the **temptation** to defect on a cooperator beats the **reward** for mutual cooperation, which beats the **punishment** for mutual defection, which beats the **sucker's** payoff. Defection wins in each column, so both defect and both get $P$ instead of $R$.
- **Evidence strength:** solid as logic, mixed as a prediction. In one-shot laboratory games many people cooperate, more than the theory predicts; cooperation falls when the game is anonymous and rises with communication and repetition.
- **Limits:** it applies only when the order $T > R > P > S$ really holds and the game is played once (or a known, small number of times). Contracts, reputation and repeated dealing change the payoffs (lesson 2).
- **Example:** two airlines on one route both cut fares; arms races; overfishing a shared stock. For a buyer it can be useful: bidders in a well-designed tender face a prisoner's dilemma that pushes prices down.
- **Say it well:** "Each of us is being rational, and together we're both losing. That's a prisoner's dilemma, so let's change the rules rather than blame each other."`,
        },
        { kind: "equation", formula: "pl06-pd-condition" },
        {
          kind: "matrix",
          title: "The prisoner's dilemma (your payoff, their payoff)",
          xAxis: ["They cooperate", "They defect"],
          yAxis: ["You defect", "You cooperate"],
          cells: [
            { label: "(3, 3): reward R", detail: "Both cooperate. Best total, but each is tempted to switch." },
            { label: "(0, 5): you are the sucker", detail: "You cooperate, they defect: S for you, T for them." },
            { label: "(5, 0): temptation T", detail: "You defect on a cooperator: your best cell." },
            { label: "(1, 1): punishment P", detail: "Both defect. The Nash equilibrium, and worse for both than (3, 3)." },
          ],
          caption: "Read it column by column: if they cooperate, 5 beats 3; if they defect, 1 beats 0. Defecting dominates, so both end up at (1, 1).",
        },
        {
          kind: "md",
          md: md`### 4. Nash equilibrium

**Statement to memorise:** a **Nash equilibrium** is a set of strategies where nobody can do better by changing only their own move: a stable outcome, not necessarily a good one.

- **Origin:** John Nash, a 21-year-old Princeton graduate student, in "Equilibrium points in n-person games" (*Proceedings of the National Academy of Sciences*, 1950) and his 1950 doctoral thesis, published as "Non-cooperative games" (*Annals of Mathematics*, 1951). He proved that every finite game has at least one equilibrium if players may randomise (**mixed strategies**). Nobel Memorial Prize in Economic Sciences 1994, with John Harsanyi and Reinhard Selten.
- **Why it holds:** if an outcome is not an equilibrium, at least one player has a reason to move, so it will not last. An equilibrium is where every player is already playing a **best response** to the others.
- **Evidence strength:** solid as mathematics; mixed as a prediction of behaviour. It predicts well in simple, repeated, high-stakes settings and poorly in one-shot games that need many steps of reasoning. Often misquoted: the bar scene in the film *A Beautiful Mind* (2001) describes an outcome that is not a Nash equilibrium, because each man would gain by deviating.
- **Limits:** many games have several equilibria and the theory alone does not say which one happens (focal points, lesson 3). Equilibrium says nothing about fairness or efficiency: the prisoner's dilemma equilibrium is bad for everyone.
- **Example:** traffic: everyone driving on the right is an equilibrium, so is everyone driving on the left; nobody wants to switch alone.
- **Say it well:** "This is stable, but stable isn't the same as good. Nobody will move first unless we change what each side gets."

**How to find it in a 2x2:** for each column, mark the row player's best payoff; for each row, mark the column player's best payoff. A cell with both marks is a pure-strategy Nash equilibrium.`,
        },
        { kind: "equation", formula: "pl06-nash-condition" },
        {
          kind: "md",
          md: md`### 5. Zero-sum vs positive-sum

**Statement to memorise:** in a **zero-sum game** one side's gain is exactly the other's loss; in a **positive-sum game** the total can grow, so both can win.

- **Origin:** von Neumann's 1928 minimax theorem and the 1944 book are built around two-person zero-sum games; the general (non-zero-sum) case is where Nash's work came in.
- **Why it holds:** if the payoffs in every cell add up to the same constant, every gain must be taken from the other side, so pure competition is rational. If totals differ between cells, there is value to create as well as to divide.
- **Evidence strength:** solid as a definition. Psychologists also describe a **zero-sum bias**, a tendency to see competition where resources are not fixed (for example Meegan, 2010); treat the size of that bias as still debated.
- **Limits:** real situations are almost always **mixed**: the total can grow (positive-sum) and how it is split is still contested (zero-sum within the deal).
- **Example:** chess and a penalty kick are zero-sum. Trade, a well-structured power purchase agreement and a joint venture are positive-sum. Haggling over the last 1 % of a price is zero-sum inside a positive-sum deal.
- **Say it well:** "Before we fight over how to split it, can we make it bigger?"

| Game | Structure | Typical outcome | Real example |
|---|---|---|---|
| Zero-sum | Totals constant, pure conflict | Each secures the best worst case (minimax) | Penalty kick, a fixed budget split |
| Prisoner's dilemma | Defection dominant, cooperation better | Mutual defection unless rules change | Price wars, arms races |
| Coordination (stag hunt) | Two equilibria, one better | Depends on trust | Joint projects between departments |
| Chicken | Two equilibria, each wants the other to yield | Commitment and brinkmanship | Standoffs, deadlines |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Taking a game apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Two bidders in a PV tender",
          given: md`Illustrative. Two pre-qualified EPC bidders, A and B, prepare prices for a ministry solar tender. Each can bid **normal** (healthy margin) or **aggressive** (thin margin). Expected profit in KWD million: both normal, each 4 (they share the market over this and future rounds, say by winning alternately); one aggressive and one normal, the aggressive bidder wins and makes 5, the other gets 0; both aggressive, each 1.`,
          steps: [
            { md: md`**Write the matrix** (A's payoff first): (normal, normal) = (4, 4); (normal, aggressive) = (0, 5); (aggressive, normal) = (5, 0); (aggressive, aggressive) = (1, 1).` },
            { md: md`**Check A for a dominant strategy.** If B bids normal: aggressive gives 5 > 4. If B bids aggressive: aggressive gives 1 > 0. Aggressive dominates for A; by symmetry also for B.` },
            { md: md`**Find the Nash equilibrium.** (aggressive, aggressive): neither can gain by switching alone (switching to normal drops a player from 1 to 0).` },
            { md: md`**Check the dilemma condition.** $T = 5 > R = 4 > P = 1 > S = 0$ and $2R = 8 > T + S = 5$. It is a prisoner's dilemma: together the bidders lose 6 of the 8 available (from 8 to 2).` },
            { md: md`**Change perspective.** For the ministry this dilemma is the point of competitive tendering: it pushes prices towards cost. The design risk is the opposite: if the bidders could coordinate (collusion), they would escape the dilemma at the public's expense. That is why tender rules separate bidders and forbid price sharing.` },
          ],
          result: md`Aggressive bidding is dominant, the equilibrium is (1, 1), and the bidders lose collectively. Who should "solve" a prisoner's dilemma depends on whose side you are on: you want cooperation among your own team and departments, and honest competition among the bidders.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: two shops and advertising",
          given: md`Illustrative. Two competing shops on the same street choose whether to advertise. Monthly profit in KWD thousand (row first): both advertise (2, 2); you advertise and they do not (6, 1); you do not and they do (1, 6); neither advertises (4, 4).`,
          steps: [
            { md: md`If they advertise, compare your 2 (advertise) with 1 (do not). If they do not, compare 6 with 4.` },
            { md: md`Advertising is dominant for both, so the equilibrium is (advertise, advertise) with a combined profit of **4** thousand.`, hidden: true, check: { prompt: "Combined profit of both shops at the Nash equilibrium (KWD thousand)", answer: 4, unit: "KWD thousand", tolerance: { abs: 0.01 } } },
            { md: md`Compare with what they would make together if neither advertised.` },
            { md: md`Neither advertising gives $4 + 4 = 8$, so the equilibrium costs the pair **4** thousand a month. Check: $T = 6 > R = 4 > P = 2 > S = 1$ and $2R = 8 > T + S = 7$, a prisoner's dilemma.`, hidden: true, check: { prompt: "Monthly combined profit lost compared with neither advertising (KWD thousand)", answer: 4, unit: "KWD thousand", tolerance: { abs: 0.01 } } },
          ],
          result: md`Classic advertising wars are prisoner's dilemmas: each shop advertises to defend itself, and much of the spending cancels out.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Seeing games at work and in the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Where you meet these games

| Setting | Players | Game | What to do |
|---|---|---|---|
| Ministry tender | Bidders, ministry | Prisoner's dilemma among bidders | Keep it: sealed bids, no price sharing, clear evaluation |
| Two departments sharing data | You and another department | Prisoner's dilemma (each saves effort by holding back) | Change the payoffs: a joint KPI, a shared report to the director |
| A contractor dispute | Ministry, contractor | Mixed: zero-sum on money, positive-sum on time | Separate the split from the value (lesson 4) |
| Two startups in one niche | Founders | Often positive-sum early (they grow the market together) | Do not fight a zero-sum war in a positive-sum market |
| A diwaniya debate | Guests | Zero-sum if it is about winning | Make it positive-sum: aim for the best idea, not the win |

### Three questions to ask in any situation

1. **Who are the players and what does each one actually want?** (their payoffs, not yours)
2. **Does anyone have a dominant strategy?** If they do, predict it.
3. **Is the current outcome an equilibrium, and is it a good one?** If it is stable and bad, someone must change the rules, not just appeal to goodwill.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Calling everything a prisoner's dilemma.** Check the order $T > R > P > S$. Many "dilemmas" are really coordination problems (both prefer to cooperate if the other does), which need trust and a signal, not punishment.
- **Using your payoffs for them.** A contractor may value a long relationship with the ministry more than one claim; a colleague may value credit more than money.
- **Treating equilibrium as approval.** "It's the equilibrium" explains why a bad outcome persists; it does not justify it.
- **Lecturing.** Saying "Nash equilibrium" at a diwaniya without the story sounds pretentious. Tell the story first, name it second, if at all.`,
        },
        {
          kind: "checklist",
          title: "Before a strategic decision",
          items: [
            "I have listed the players, including the ones not in the room (the director, the Audit Bureau, the other bidders).",
            "I have written each player's options and what each outcome is worth to them.",
            "I have checked for dominant strategies on both sides.",
            "I know whether the current outcome is an equilibrium and, if it is bad, which payoff I would need to change.",
            "I have asked whether the total can grow before arguing about the split.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl06-l01-p1",
            type: "short",
            prompt: md`Pick a real situation from your work at the ministry or a venture where two parties are stuck in a bad but stable outcome (for example two departments that each hold back information, or two organisations each waiting for the other to commit). Write: (1) the players and their two main options; (2) a 2x2 payoff matrix with simple numbers that reflect what each side really values; (3) whether it is a prisoner's dilemma (check the order) or something else; (4) the equilibrium; (5) one concrete change to the payoffs or the rules that would move both sides to a better outcome; (6) one sentence you would say in the meeting to explain it without jargon.`,
            rubric: [
              "Players and options are specific and real, and payoffs reflect the other side's values, not only his own.",
              "The matrix is complete and correctly laid out (row player's payoff first in each cell).",
              "Correctly classifies the game by checking the payoff order (T > R > P > S for a prisoner's dilemma) rather than assuming it.",
              "Identifies the equilibrium by best responses and explains why it is stable.",
              "Proposes a change to payoffs or rules (joint KPI, contract clause, repeated interaction, shared reporting) rather than an appeal to goodwill.",
              "The meeting sentence is plain, respectful and free of jargon.",
            ],
            modelAnswer: md`**Situation:** my renewables team and the transmission planning department both need a shared grid-connection study for a new PV site. Each can **share** its data early or **hold back** until the other commits.

**Payoffs (illustrative, my team first; higher is better):** share/share (3, 3): the study is done in two months; share/hold (0, 4): we carry the work and they take the credit when it goes well; hold/share (4, 0); hold/hold (1, 1): the study slips by six months and both are criticised.

**Classification:** $T = 4 > R = 3 > P = 1 > S = 0$ and $2R = 6 > T + S = 4$: a prisoner's dilemma.

**Equilibrium:** (hold, hold). If they hold, holding gives 1 rather than 0; if they share, holding gives 4 rather than 3. Neither side moves alone.

**Change:** ask the director to set one joint milestone, "grid study complete by end of Q2", owned by both teams and reported together at the monthly review. Holding back no longer gives credit, it gives a shared red flag, so sharing becomes the best response.

**What I would say:** "Each of us is being careful, and together we are both getting slower. If the director gives us one shared deadline, we both look good by sharing early."`,
            explanation: md`A strong answer checks the payoff order instead of assuming a dilemma, and fixes the structure (payoffs, rules, repetition) rather than asking people to be nicer.`,
            concepts: ["pl06.prisoners-dilemma", "pl06.nash-equilibrium", "pl06.game-elements"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a cousin at a family gathering, in under a minute and with no jargon, why two sensible people can end up in an outcome both of them dislike, and what it takes to get out of it.",
          keyPoints: [
            "Each person chooses what is best for them given what the other might do.",
            "Defecting (holding back, cutting price) is better for each whatever the other does.",
            "So both defect and both end up worse off than if both had cooperated.",
            "The outcome is stable: nobody gains by changing alone (an equilibrium).",
            "The way out is to change the rules or payoffs (contracts, repetition, reputation, a shared goal), not to rely on goodwill.",
          ],
        },
        { kind: "sources", refs: ["pl06-r1", "pl06-r2"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl06-l01-q1",
      type: "mcq",
      prompt: "Which statement best describes a Nash equilibrium?",
      options: [
        "The outcome that gives the highest total payoff",
        "An outcome where no player can do better by changing only their own strategy",
        "An outcome where every player plays a dominant strategy",
        "The fairest split of the payoffs",
      ],
      answer: 1,
      explanation: md`An equilibrium is about stability against one-player deviations. It need not be efficient (the prisoner's dilemma) or fair, and it exists even when nobody has a dominant strategy.`,
      concepts: ["pl06.nash-equilibrium"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl06-l01-q2",
      type: "multi",
      prompt: md`Payoffs for a two-player game are $T = 7$, $R = 4$, $P = 2$, $S = 0$. Which statements are true? (Select all that apply.)`,
      options: [
        "Defecting is a dominant strategy for each player",
        "Mutual cooperation gives each player more than mutual defection",
        "It satisfies 2R > T + S",
        "Mutual cooperation is a Nash equilibrium",
      ],
      answer: [0, 1, 2],
      explanation: md`$7 > 4 > 2 > 0$, so defecting dominates and $R = 4 > P = 2$. $2R = 8 > T + S = 7$, so alternating exploitation does not beat steady cooperation. Mutual cooperation is not an equilibrium: each would gain 3 by defecting.`,
      concepts: ["pl06.prisoners-dilemma", "pl06.dominant-strategy"],
      difficulty: 2,
    },
    {
      id: "pl06-l01-q3",
      type: "numeric",
      prompt: md`In a prisoner's dilemma with $T = 5$, $R = 3$, $P = 1$, $S = 0$, how much combined payoff do the two players lose at the equilibrium compared with mutual cooperation?`,
      answer: 4,
      tolerance: { abs: 0.01 },
      explanation: md`Mutual cooperation: $3 + 3 = 6$. Equilibrium (mutual defection): $1 + 1 = 2$. Loss: $6 - 2 = 4$.`,
      concepts: ["pl06.prisoners-dilemma", "pl06.nash-equilibrium"],
      difficulty: 1,
    },
    {
      id: "pl06-l01-q4",
      type: "order",
      prompt: "Order the steps to find a pure-strategy Nash equilibrium in a 2x2 payoff matrix.",
      items: [
        "Write each cell as (row player's payoff, column player's payoff)",
        "For each column, mark the row player's best payoff",
        "For each row, mark the column player's best payoff",
        "Find cells with both marks",
        "Ask whether that equilibrium is good for the players or only stable",
      ],
      explanation: md`Best responses first, then intersections. The last step is the polymath's habit: stable is not the same as good.`,
      concepts: ["pl06.nash-equilibrium", "pl06.game-elements"],
      difficulty: 1,
    },
    {
      id: "pl06-l01-q5",
      type: "decision",
      prompt: md`In a meeting, a colleague says: "The contractor and we are in a zero-sum game: every dinar they get is a dinar we lose." The dispute is about a KWD 1 m claim and a three-month delay that costs both sides money. Best response?`,
      options: [
        { text: "Agree and prepare for a hard fight over every dinar.", score: 0.2, feedback: "The money split is zero-sum, but the delay costs both sides: treating the whole thing as zero-sum leaves value on the table." },
        { text: "Say it is zero-sum on the claim but positive-sum on time: if both sides recover the three months, both gain, so solve the schedule first and then negotiate the money.", score: 1, feedback: "You separate the zero-sum part from the positive-sum part, which is how mixed games are handled well." },
        { text: "Say game theory does not apply to contracts.", score: 0, feedback: "It applies well; the question is which kind of game this is." },
      ],
      explanation: md`Most negotiations are mixed: grow the pie where you can, then divide it.`,
      concepts: ["pl06.zero-sum"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl06-l01-q6",
      type: "mcq",
      prompt: "Who first ran the prisoner's dilemma as an experiment, and who gave it its name?",
      options: [
        "John Nash ran it; John von Neumann named it",
        "Merrill Flood and Melvin Dresher ran it at RAND in 1950; Albert Tucker named it",
        "Robert Axelrod ran it in 1980; Thomas Schelling named it",
        "Oskar Morgenstern ran it in 1944; John Nash named it",
      ],
      answer: 1,
      explanation: md`Flood and Dresher at RAND (January 1950); Tucker added the prisoners' story and the name in a Stanford talk in May 1950.`,
      concepts: ["pl06.prisoners-dilemma"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl06-l01-f1", front: "Game (game theory)", back: "Any situation where your best choice depends on what others choose: players, strategies, payoffs, information.", concepts: ["pl06.game-elements"] },
    { id: "pl06-l01-f2", front: "Founding book of game theory", back: "von Neumann and Morgenstern, *Theory of Games and Economic Behavior* (Princeton, 1944). Minimax theorem: von Neumann, 1928.", concepts: ["pl06.game-elements"] },
    { id: "pl06-l01-f3", front: "Dominant strategy", back: "Better for you than any alternative whatever the others do. If you have one, play it; if they have one, expect it.", concepts: ["pl06.dominant-strategy"] },
    { id: "pl06-l01-f4", front: "Prisoner's dilemma payoff order", back: md`$T > R > P > S$ (temptation, reward, punishment, sucker), usually with $2R > T + S$.`, concepts: ["pl06.prisoners-dilemma"] },
    { id: "pl06-l01-f5", front: "Prisoner's dilemma: origin", back: "Flood and Dresher, RAND, January 1950 (experiment); Albert Tucker named it, Stanford talk, May 1950.", concepts: ["pl06.prisoners-dilemma"] },
    { id: "pl06-l01-f6", front: "Nash equilibrium", back: "No player can do better by changing only their own strategy. Stable, not necessarily good.", concepts: ["pl06.nash-equilibrium"] },
    { id: "pl06-l01-f7", front: "Nash: papers and prize", back: "PNAS 1950 and Annals of Mathematics 1951; every finite game has an equilibrium in mixed strategies. Nobel 1994 with Harsanyi and Selten.", concepts: ["pl06.nash-equilibrium"] },
    { id: "pl06-l01-f8", front: "How to find a pure Nash equilibrium in a 2x2", back: "Mark the row player's best payoff in each column and the column player's best in each row; cells with both marks are equilibria.", concepts: ["pl06.nash-equilibrium"] },
    { id: "pl06-l01-f9", front: "Zero-sum vs positive-sum", back: "Zero-sum: one side's gain is the other's loss. Positive-sum: the total can grow. Real deals are mixed: grow it, then split it.", concepts: ["pl06.zero-sum"] },
    { id: "pl06-l01-f10", front: "Say it well: prisoner's dilemma", back: "\"Each of us is being rational, and together we're both losing. Let's change the rules rather than blame each other.\"", concepts: ["pl06.prisoners-dilemma"] },
  ],
};

export default lesson;
