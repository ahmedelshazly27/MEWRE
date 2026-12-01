import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl02-l02",
  title: "Expected value, utility and how much to bet",
  summary:
    "Four ideas for deciding under uncertainty: expected value, the St Petersburg paradox and expected utility, the value of information, and Kelly-style sizing. You learn to weigh outcomes by their probabilities, to see why a positive average is not enough when the downside can ruin you, to put a ceiling on what a study is worth, and to size a bet so that you stay in the game.",
  minutes: 50,
  takeaway: "A good bet is not the same as a big bet: weigh outcomes by their chances, then size the stake so the bad case cannot ruin you.",
  apply: "Pick one decision you face this week (a purchase, a study, an investment or a bid). Write the outcomes with rough probabilities, compute the expected value, write the worst case, and decide the stake at half of what your optimistic estimate suggests.",
  objectives: [
    "You can state each of the four ideas, its origin and how strong the evidence is.",
    "You can compute the expected value of a decision and of a risk mitigation, and the value of perfect information.",
    "You can compute a Kelly fraction and explain why practitioners bet half of it or less.",
    "You can explain to a friend why a good bet can still be too big.",
  ],
  concepts: [
    { id: "pl02.expected-value", name: "Expected value", description: "The probability-weighted average of the outcomes of a decision; what you would average per decision over many repetitions.", competency: "pl-probability", related: ["m08.emv", "pl02.kelly"] },
    { id: "pl02.expected-utility", name: "St Petersburg paradox and expected utility", description: "A game with infinite expected value that nobody would pay much for; Daniel Bernoulli's answer (1738) was that people value the utility of money, which grows more slowly than money itself.", competency: "pl-probability", related: ["pl02.expected-value"] },
    { id: "pl02.value-of-information", name: "Value of information", description: "How much better your decision would be, in expectation, if you knew more before choosing; the ceiling on what any study or survey is worth.", competency: "pl-probability", related: ["pl02.expected-value"] },
    { id: "pl02.kelly", name: "Kelly criterion", description: "For a repeated bet with known odds, stake the fraction p minus q over b of your capital; it maximises long-run growth, and overbetting destroys it.", competency: "pl-probability", related: ["pl02.expected-value", "pl02.ergodicity"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four ideas for weighing a gamble",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your work is a stream of bets: whether to fund a mitigation on a project, whether to pay for a geotechnical study, how much of your savings and time to put into a venture, whether to bid for a tender. Expected value tells you which bets are good on average. Utility and Kelly tell you **how big** a good bet should be. Most people who lose badly did not pick a bad bet; they picked a good one and made it too large.`,
        },
        {
          kind: "timeline",
          title: "From a gamblers' question to bet sizing",
          events: [
            { year: 1654, label: "Pascal and Fermat's letters on the problem of points" },
            { year: 1657, label: "Huygens prints the first book on expectation" },
            { year: 1713, label: "Nicolaus Bernoulli poses the St Petersburg puzzle" },
            { year: 1738, label: "Daniel Bernoulli answers with utility" },
            { year: 1948, label: "Shannon founds information theory at Bell Labs" },
            { year: 1956, label: "Kelly's paper on bet sizing" },
            { year: 1962, label: "Thorp's Beat the Dealer" },
            { year: 1966, label: "Howard's information value theory" },
          ],
          caption: "Three centuries, from Paris salons to a telephone company's laboratory.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Pascal, Fermat and Huygens?",
          md: md`In 1654 France was in the middle of the **scientific revolution**, the century in which Galileo, Descartes and later Newton changed how Europeans studied nature. Scholars shared results mainly by letter. **Blaise Pascal** (1623 to 1662) was a French mathematician who built one of the first mechanical calculators and later became a religious philosopher (his *Pensées* contain "Pascal's wager"). **Pierre de Fermat** (1601 to 1665) was a lawyer in Toulouse who did mathematics in his spare time (he is remembered for "Fermat's last theorem"). A gambler in Pascal's circle, the Chevalier de Méré, is traditionally said to have asked them how to split the stakes of a game stopped halfway. Their letters founded probability theory. **Christiaan Huygens** (1629 to 1695), a Dutch scientist known for the pendulum clock and for describing Saturn's rings, heard of the work in Paris and wrote it up in 1657. **Why it matters here:** expected value began as a question of fairness about money.`,
        },
        {
          kind: "md",
          md: md`### 1. Expected value

- **Memorise:** Multiply each outcome by its probability and add them up. That is what the decision is worth on average.
- **Origin:** The 1654 letters between Blaise Pascal and Pierre de Fermat on the "problem of points" (how to split the stakes of an unfinished game fairly). Christiaan Huygens wrote it up in 1657 in *De ratiociniis in ludo aleae*, the first printed treatment of the idea of expectation.
- **Why it holds:** Over many independent repetitions, the average result converges to the expected value (the law of large numbers, lesson 3). So for frequent, small, independent decisions, maximising expected value maximises the total.`,
        },
        { kind: "equation", formula: "pl02-expected-value" },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Solid** as mathematics and as a decision rule for repeated small bets. As a description of how people actually choose it fails: people weigh losses more than gains (prospect theory, module pl03).
- **Limits:** One-off decisions, outcomes that can ruin you, and fat-tailed risks (lesson 4). An average over outcomes you will never see is not much comfort if the bad outcome ends the game.
- **Example:** Preparing a tender costs KWD 8,000; you estimate a 20 % chance of winning a contract with KWD 60,000 profit. $EV = 0.2 \times 60{,}000 - 8{,}000 = \text{KWD } 4{,}000$. Positive, but you lose 8,000 four times in five.
- **Say it well:** "On average it pays; the question is whether we can live with the bad case."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Bernoullis, and why St Petersburg?",
          md: md`The **Bernoullis** were a family of mathematicians from Basel, Switzerland, with several famous names across three generations in the late 1600s and 1700s. **Jacob Bernoulli** proved the law of large numbers (lesson 3); his nephew **Nicolaus Bernoulli** (1687 to 1759) posed this puzzle in a letter to **Pierre Rémond de Montmort**, a French mathematician who wrote on games of chance; Nicolaus's cousin **Daniel Bernoulli** (1700 to 1782) answered it. Why St Petersburg? Tsar **Peter the Great** was modernising Russia on European lines; he built St Petersburg as his new capital from 1703 and planned an Academy of Sciences that opened in 1725 and hired leading foreign scholars, Daniel among them. Daniel is also known for **Bernoulli's principle** about pressure and speed in flowing fluids. **Gabriel Cramer** was a Swiss mathematician in Geneva. **Why it matters here:** the idea that money matters less the more you have came from this Swiss family's long debate.`,
        },
        {
          kind: "md",
          md: md`### 2. The St Petersburg paradox and expected utility

- **Memorise:** People value what money does for them, not money itself; each extra dinar matters less than the one before.
- **Origin:** Nicolaus Bernoulli posed the puzzle in 1713 in a letter to Pierre Rémond de Montmort. His cousin Daniel Bernoulli published the answer in 1738 in the papers of the Imperial Academy in St Petersburg, which gave the paradox its name. Gabriel Cramer had sent a similar answer privately in 1728.
- **Why it holds:** The game: a fair coin is tossed until it lands heads; if the first head is on toss $k$ you win $2^k$ dinars. Each term of the expectation is $\tfrac{1}{2^k}\times 2^k = 1$, so the expected value is infinite, yet nobody would pay more than a few dinars. Bernoulli proposed that utility grows like the logarithm of wealth. With log utility the expected log prize is $\sum_k \tfrac{k}{2^k}\ln 2 = 2\ln 2$, a certainty equivalent of $e^{2\ln 2} = 4$ dinars (ignoring the rest of your wealth).
- **Evidence strength:** **Solid** as an idea (diminishing marginal utility is basic economics). The exact log form is a modelling choice, and people also violate expected utility in systematic ways (Allais 1953; Kahneman and Tversky 1979).
- **Limits:** The paradox also dissolves for a simpler reason: no one could pay out a prize of $2^{40}$ dinars, so the real game has a finite value.
- **Example:** KWD 10,000 means far more to a graduate than to a family business, so the same bet can be wise for one and reckless for the other.
- **Say it well:** "The average is huge, but it comes from outcomes that almost never happen."`,
        },
        {
          kind: "explain",
          prompt: "Why would nobody pay more than a few dinars to play the St Petersburg game, even though its expected value is infinite?",
          answer: "The infinite average comes entirely from huge prizes that almost never happen: half the time you win 2 dinars, a quarter of the time 4, and so on. What a person cares about is what the money does for them, and each extra dinar matters less than the last, so those rare giant prizes add little real value. Measured in utility (for example with Bernoulli's logarithm), the game is worth only a few dinars. A simpler reason also applies: no one could ever pay out the giant prizes.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Ronald Howard, Maurice Allais and Paul Samuelson?",
          md: md`**Ronald A. Howard** (born 1934) is an American engineering professor at Stanford University who in the 1960s coined the term **decision analysis**. It was the era of the Cold War, the space race and the first business computers, when engineers and the military tried to turn big decisions into calculations. **Maurice Allais** (1911 to 2010), a French economist and Nobel laureate (1988), showed in 1953 that people make choices that expected utility says they should not (the **Allais paradox**). **Paul Samuelson** (1915 to 2009) of MIT was the first American to win the Nobel prize in economics (1970) and wrote the best-selling economics textbook of the twentieth century. **Why it matters here:** these ideas were built and attacked by serious people, so you can use them with confidence and with their limits.`,
        },
        {
          kind: "md",
          md: md`### 3. The value of information

- **Memorise:** Information is worth paying for only if it could change your decision, and never more than the improvement it would bring.
- **Origin:** Ronald A. Howard, "Information Value Theory" (*IEEE Transactions on Systems Science and Cybernetics*, 1966), part of the decision analysis field he founded at Stanford.
- **Why it holds:** Compare two worlds: decide now, or learn the truth first and then decide. The difference in expected cost is the **expected value of perfect information** (EVPI). Real studies are imperfect, so they are worth less.`,
        },
        { kind: "equation", formula: "pl02-evpi" },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Solid** mathematics; widely used in oil and gas, medicine and engineering. The hard part is honest probabilities.
- **Limits:** If no possible result of the study would change what you do, its decision value is zero, however interesting it is. (It may still have value for compliance or learning.)
- **Example:** The faded example below: a site investigation worth up to KWD 210,000.
- **Say it well:** "What result from this study would make us choose differently? If none, let us not wait for it."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Bell Labs, and who were Shannon, Kelly and Thorp?",
          md: md`**Bell Labs** was the research laboratory of AT&T, the American telephone company, in New Jersey. In the mid-twentieth century it was one of the most productive laboratories in history: the transistor (1947), information theory, and in 1954 the first practical silicon solar cell, the ancestor of every PV module you manage. **Claude Shannon** (1916 to 2001) published "A Mathematical Theory of Communication" there in 1948, showing how to measure information in **bits**. **John L. Kelly Jr.** (1923 to 1965), a physicist at Bell Labs, asked how a gambler receiving tips over a noisy line should bet, and linked the rate of information to the growth rate of wealth. **Edward Thorp** (born 1932), a mathematician then at MIT, used the idea, with Shannon's encouragement, to count cards at blackjack in Las Vegas casinos and later to run an investment fund. **Why it matters here:** the best-known rule for sizing bets came from engineers thinking about signals, not from finance.`,
        },
        {
          kind: "md",
          md: md`### 4. The Kelly criterion

- **Memorise:** Bet the fraction "edge divided by odds" of your capital, and in practice half of that or less.
- **Origin:** John L. Kelly Jr., a physicist at Bell Labs, "A New Interpretation of Information Rate" (*Bell System Technical Journal*, 1956), building on Claude Shannon's information theory. Edward Thorp used it to size bets in blackjack (*Beat the Dealer*, 1962) and later in investing.
- **Why it holds:** When you bet a fraction of your capital again and again, wealth multiplies, so what matters is the average of the **logarithm** of the growth factor. That is maximised at:`,
        },
        { kind: "equation", formula: "pl02-kelly" },
        { kind: "equation", formula: "pl02-growth-rate" },
        {
          kind: "chart",
          chart: "line",
          title: "Growth per bet vs fraction staked (60 % win chance, even money)",
          xKey: "f",
          xLabel: "Fraction of capital staked on each bet",
          yLabel: "Long-run growth per bet (%)",
          series: [{ key: "g", label: "Growth rate g(f), %" }],
          data: [
            { f: "0 %", g: 0 },
            { f: "5 %", g: 0.876 },
            { f: "10 %", g: 1.504 },
            { f: "15 %", g: 1.885 },
            { f: "20 %", g: 2.014 },
            { f: "25 %", g: 1.881 },
            { f: "30 %", g: 1.475 },
            { f: "35 %", g: 0.775 },
            { f: "40 %", g: -0.245 },
            { f: "45 %", g: -1.62 },
          ],
          caption: "Kelly is 20 % ($0.6 - 0.4/1$). Half Kelly (10 %) keeps about 75 % of the growth with much smaller swings; twice Kelly (40 %) grows slightly negative even though every bet has positive expected value.",
        },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Solid** as mathematics: for repeated bets with known odds, Kelly maximises long-run growth and, in the long run, beats any essentially different strategy (Leo Breiman, 1961). **Debated** as a universal goal: Paul Samuelson argued that maximising log wealth is a preference, not a law (his 1979 rebuttal was written almost entirely in words of one syllable).
- **Limits:** You rarely know $p$; bets in life are not independent or repeatable; full Kelly gives large drawdowns. Because overbetting is punished far more than underbetting, uncertainty about $p$ is a reason to bet less.
- **Example:** A friend's venture: you judge a 30 % chance it returns 4 times your money (net odds $b = 3$), otherwise you lose it all. $f^* = 0.3 - 0.7/3 \approx 6.7\%$ of your investable savings; half Kelly about 3 %. If you were told to put in 40 %, the arithmetic says no even if you like the bet.
- **Say it well:** "I like the bet; I just would not make it big enough to hurt me if I am wrong."`,
        },
        {
          kind: "explain",
          prompt: "Why does staking twice the Kelly fraction make you shrink over time, even though every single bet has a positive expected value?",
          answer: "When you stake a fraction of your capital each time, your wealth multiplies, so what matters over many rounds is the average of the logarithm of the growth factor, not the average gain. A big stake makes each loss cut deep, and a 40 % loss needs a much bigger percentage gain to recover. At about twice Kelly the damage from losses roughly cancels the benefit of the edge, and beyond it the losses win. Overbetting is punished more than underbetting is.",
        },
        { kind: "sources", refs: ["pl02-r6"] },
      ],
    },
    {
      layer: "applied",
      title: "Weighing decisions with numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Is this risk mitigation worth funding?",
          given: md`Illustrative ministry project. A risk on the register: a 10 % chance that late delivery of a grid transformer delays energisation by six months, costing about KWD 2,000,000 (lost energy value, extended site costs). The contractor offers to pre-order a spare long-lead component for KWD 150,000, which cuts the probability to 2 %.`,
          steps: [
            { md: md`**Expected cost without mitigation:** $0.10 \times 2{,}000{,}000 = \text{KWD } 200{,}000$.` },
            { md: md`**Expected cost with mitigation:** $0.02 \times 2{,}000{,}000 + 150{,}000 = 40{,}000 + 150{,}000 = \text{KWD } 190{,}000$.` },
            { md: md`**Expected saving:** $200{,}000 - 190{,}000 = \text{KWD } 10{,}000$. Barely positive.` },
            { md: md`**Look at the tail, not only the average:** without mitigation there is a 1 in 10 chance of a KWD 2 m hit and a six-month slip that the minister will ask about; with it, 1 in 50. The mitigation buys a large reduction in the bad case for almost nothing in expectation.` },
          ],
          result: md`Expected value says "roughly neutral"; the distribution says "fund it", because the bad outcome is large, visible and hard to recover from. This is expected value used properly: as the first number, not the only one.`,
        },
        { kind: "xref", to: "m08-l05", note: "Expected monetary value (EMV) on a risk register, P-I matrices and Monte Carlo for project risks." },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: is the site investigation worth it?",
          given: md`Illustrative. A foundation design for a substation must be chosen before ground conditions are fully known. You judge a 30 % chance the soil is weak. **Reinforced foundations** cost KWD 400k whatever the soil. **Standard foundations** cost KWD 100k if the soil is fine, but KWD 1,500k if it is weak (failure, rework, delay). A full geotechnical investigation would tell you the soil type for certain. All figures in KWD thousand.`,
          steps: [
            { md: md`Expected cost of standard foundations: $0.7 \times 100 + 0.3 \times 1{,}500$.` },
            { md: md`= **520** (KWD thousand). So without information, choose reinforced at **400**.`, hidden: true, check: { prompt: "Expected cost of standard foundations (KWD thousand)", answer: 520, unit: "KWD k", tolerance: { abs: 1 } } },
            { md: md`With perfect information: if fine, choose standard (100); if weak, reinforced (400). Expected cost $0.7 \times 100 + 0.3 \times 400 = 190$.` },
            { md: md`EVPI $= 400 - 190$.`, hidden: true, check: { prompt: "Expected value of perfect information (KWD thousand)", answer: 210, unit: "KWD k", tolerance: { abs: 1 } } },
          ],
          result: md`A perfect investigation is worth up to **KWD 210k**. A real one costing, say, KWD 30k that is fairly reliable is clearly worth commissioning. If the investigation cost KWD 250k, you would skip it and build reinforced.`,
        },
        {
          kind: "question",
          question: {
            id: "pl02-l02-p1",
            type: "numeric",
            prompt: md`A startup can bid for two contracts but has the team for only one. **A:** 50 % chance of KWD 30,000 profit, otherwise a KWD 4,000 loss on bid costs. **B:** 25 % chance of KWD 90,000 profit, otherwise a KWD 6,000 loss. What is the expected value of the better option (KWD)?`,
            answer: 18000,
            tolerance: { abs: 50 },
            unit: "KWD",
            explanation: md`$EV_A = 0.5 \times 30{,}000 - 0.5 \times 4{,}000 = 13{,}000$. $EV_B = 0.25 \times 90{,}000 - 0.75 \times 6{,}000 = 22{,}500 - 4{,}500 = 18{,}000$. B is better on average, but loses three times in four. If the startup has three months of cash, A's higher chance of any win may matter more than B's higher average: the next question is always "can we survive the bad case?".`,
            concepts: ["pl02.expected-value"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Sizing bets in real life",
      blocks: [
        {
          kind: "md",
          md: md`### Three questions before any bet

| Question | Idea behind it | What you say |
|---|---|---|
| Is it good on average? | Expected value | "On average this pays, by about..." |
| Could the bad case ruin us? | Utility, ruin (lesson 4) | "What happens if it goes wrong, and can we absorb it?" |
| How much should we put in? | Kelly-style sizing | "I would do it, but smaller." |
| Is more information worth waiting for? | Value of information | "What result would change our decision?" |

### Kelly without the formula

- **No edge, no bet.** If you cannot say why your odds are better than the price, the Kelly fraction is zero.
- **Size grows with edge, shrinks with odds.** A likely small win can take a bigger share than an unlikely big one.
- **Halve it.** Your probability is an estimate; overbetting costs much more than underbetting.
- **Count everything you have at stake.** Your savings, your salary, your reputation and your time are often all exposed to the same venture: the true stake is bigger than the cheque.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Expected value of a one-off.** "On average it pays" means little for a decision you make once with your house on the line.
- **Invented precision.** "There is a 37 % chance" from a gut feeling is not data. Use ranges and test how the decision changes across them.
- **Buying studies that cannot change the decision.** If every plausible result leads to the same choice, the study only delays the project.
- **Mistaking a good bet for a big bet.** The friend who is "90 % sure" usually is not, and even if he were, 40 % of your savings is not a Kelly-sized stake.`,
        },
        {
          kind: "checklist",
          title: "Before you commit money or time",
          items: [
            "Have I written the outcomes and rough probabilities, and computed the expected value?",
            "What is the worst realistic case, and can I survive it?",
            "What fraction of what I have is exposed, including salary, reputation and time?",
            "Have I sized it at half (or less) of what my optimistic estimate suggests?",
            "Is there information that could change the decision, and is it worth less than its price?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl02-l02-p2",
            type: "short",
            prompt: md`At a diwaniya a good friend says: "I am launching a trading company. I am 90 % sure it will triple your money in two years. Put in KWD 20,000; that is about 40 % of what you have saved, right?" Write what you would say in 4 to 6 sentences: warm, honest, and using expected value and sizing without technical terms.`,
            rubric: [
              "Warm opening that respects the friendship and the idea (no sarcasm, no lecture).",
              "Questions the 90 % gently, for example by asking about the base rate of new trading companies or what could go wrong.",
              "Separates whether the bet is good from how big it should be.",
              "Proposes a smaller, specific amount (a few per cent of savings, or a staged amount) and explains it by the bad case, not by distrust.",
              "Leaves the door open: what information would make him invest more (for example first contracts or a first year of accounts).",
              "Natural spoken English or Kuwaiti-friendly phrasing; no jargon such as 'Kelly criterion' or 'expected value'.",
            ],
            modelAnswer: md`"Mashallah, I like the idea and I know how hard you work. Honestly, though, most new trading companies take longer than planned, so I cannot treat it as 90 % sure, and you would not want me to put money in I cannot afford to lose. Forty per cent of my savings is too much for any single bet, even a good one. What I can do comfortably is KWD 2,000 now, and if the first year goes the way you expect, I would be happy to put in more when you raise again. Send me the first contracts when you have them; I would really like to see this work."

(Reasoning: even at an optimistic 50 % chance of tripling, Kelly is $0.5 - 0.5/2 = 25\%$; at a realistic 30 %, it is $0.3 - 0.7/2 < 0$. Half of a modest estimate is a few per cent.)`,
            explanation: md`A good answer protects both the friendship and the savings: it separates the quality of the bet from its size, uses the bad case as the reason, and offers a concrete, smaller commitment.`,
            concepts: ["pl02.expected-value", "pl02.kelly"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl02-l02-q1",
      type: "numeric",
      prompt: md`A game costs KWD 10 to play. You win KWD 40 (and keep it) with probability 0.3; otherwise you win nothing. What is the expected net gain per play (KWD)?`,
      answer: 2,
      tolerance: { abs: 0.01 },
      unit: "KWD",
      explanation: md`$0.3 \times 40 - 10 = 12 - 10 = 2$ KWD per play. Positive, so worth playing many times in small stakes; but you still lose 10 on 7 plays out of 10.`,
      concepts: ["pl02.expected-value"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl02-l02-q2",
      type: "numeric",
      prompt: md`A repeated even-money bet ($b = 1$) wins with probability 0.55. What Kelly fraction of capital (in %) should be staked?`,
      answer: 10,
      tolerance: { abs: 0.1 },
      unit: "%",
      explanation: md`$f^* = p - q/b = 0.55 - 0.45 = 0.10$, so 10 %. Half Kelly would be 5 %.`,
      concepts: ["pl02.kelly"],
      difficulty: 2,
    },
    {
      id: "pl02-l02-q3",
      type: "mcq",
      prompt: "How did Daniel Bernoulli resolve the St Petersburg paradox in 1738?",
      options: [
        "He showed the expected value is actually finite",
        "He argued people value the utility of money, which grows roughly like its logarithm",
        "He proved the coin cannot be fair",
        "He showed people are irrational and should pay any price",
      ],
      answer: 1,
      explanation: md`With logarithmic utility the infinite expected prize has a small certainty equivalent (4 dinars if you ignore other wealth). Diminishing marginal utility is the lasting idea.`,
      concepts: ["pl02.expected-utility"],
      difficulty: 1,
    },
    {
      id: "pl02-l02-q4",
      type: "multi",
      prompt: "When is expected value on its own a poor guide? (Select all that apply.)",
      options: [
        "When the worst outcome would ruin you",
        "When you make thousands of small, independent decisions of the same kind",
        "When the probabilities are guesses with very wide ranges",
        "When the decision is made once and cannot be repeated",
        "When outcomes come from a fat-tailed distribution",
      ],
      answer: [0, 2, 3, 4],
      explanation: md`Expected value works best for many small independent repeats (option 2). Ruin, one-off decisions, guessed probabilities and fat tails all require looking at the distribution, not just the average.`,
      concepts: ["pl02.expected-value", "pl02.expected-utility"],
      difficulty: 2,
    },
    {
      id: "pl02-l02-q5",
      type: "decision",
      prompt: md`A consultant offers a KWD 80,000 study before you choose between two cable routes. You work out that every plausible result of the study would still lead you to choose route A. What do you do?`,
      options: [
        { text: "Commission the study anyway; more information is always better.", score: 0, feedback: "Information that cannot change the decision has zero decision value; it costs money and time." },
        { text: "Skip the study, choose route A, and record why the decision is robust to the uncertainty.", score: 1, feedback: "Correct: the value of information is zero here. Writing down the reasoning protects you in a later audit." },
        { text: "Ask the consultant to make the study cheaper.", score: 0.4, feedback: "A cheaper study that cannot change the decision is still not worth it, unless it is needed for compliance." },
      ],
      explanation: md`The value of information comes only from the chance that it changes what you do.`,
      concepts: ["pl02.value-of-information"],
      difficulty: 2,
    },
    {
      id: "pl02-l02-q6",
      type: "mcq",
      prompt: "For a bet with a 60 % chance of winning at even money, what happens to long-run growth if you stake twice the Kelly fraction (40 % instead of 20 %)?",
      options: [
        "Growth doubles",
        "Growth is about the same",
        "Growth falls to roughly zero or slightly negative",
        "Growth becomes infinite",
      ],
      answer: 2,
      explanation: md`$g(0.4) = 0.6\ln 1.4 + 0.4\ln 0.6 \approx -0.2\%$ per bet: you shrink over time despite a positive expected value on every bet. Overbetting is worse than underbetting.`,
      concepts: ["pl02.kelly"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl02-l02-f1", front: "Expected value", back: md`$E[X] = \sum p_i x_i$: the probability-weighted average outcome.`, concepts: ["pl02.expected-value"] },
    { id: "pl02-l02-f2", front: "Expected value: where does the idea come from?", back: "Pascal and Fermat's letters in 1654, France, on how to split the stakes of an unfinished game (the problem of points).", concepts: ["pl02.expected-value"] },
    { id: "pl02-l02-f3", front: "St Petersburg paradox", back: "A coin game with infinite expected value that nobody would pay more than a few dinars to play.", concepts: ["pl02.expected-utility"] },
    { id: "pl02-l02-f4", front: "Value of information: the key question", back: "What result would make us choose differently? If none, the information has no decision value.", concepts: ["pl02.value-of-information"] },
    { id: "pl02-l02-f5", front: "Value of information: who?", back: "Ronald A. Howard, 'Information Value Theory', 1966.", concepts: ["pl02.value-of-information"] },
    { id: "pl02-l02-f6", front: "Kelly fraction", back: md`$f^* = p - q/b$ (edge over odds). Zero if there is no edge.`, concepts: ["pl02.kelly"] },
    { id: "pl02-l02-f7", front: "Kelly criterion: who and when?", back: "John L. Kelly Jr., a physicist at Bell Labs, in 1956.", concepts: ["pl02.kelly"] },
    { id: "pl02-l02-f8", front: "Half Kelly: why do practitioners use it?", back: "Keeps about three quarters of the growth with much smaller swings; the usual practical choice because p is uncertain.", concepts: ["pl02.kelly"] },
    { id: "pl02-l02-f9", front: "Kelly sizing: what happens at twice the Kelly fraction?", back: "Roughly zero long-run growth; beyond it you shrink despite positive expected value.", concepts: ["pl02.kelly"] },
    { id: "pl02-l02-f10", front: "Say it well: sizing", back: "\"I like the bet; I just would not make it big enough to hurt me if I am wrong.\"", concepts: ["pl02.kelly"] },
    { id: "pl02-l02-f11", front: "Daniel Bernoulli's 1738 answer to the St Petersburg paradox", back: "People value the utility of money, which grows more slowly than money (roughly like its logarithm).", concepts: ["pl02.expected-utility"] },
    { id: "pl02-l02-f12", front: "Why is overbetting worse than underbetting (Kelly)?", back: "Wealth multiplies, so big stakes make losses compound: growth falls fast above the Kelly fraction and only slowly below it.", concepts: ["pl02.kelly"] },
    { id: "pl02-l02-f13", front: "When does expected value alone mislead?", back: "When the bad case can ruin you, when the decision is made only once, or when the risk is fat-tailed.", concepts: ["pl02.expected-value"] },
    { id: "pl02-l02-f14", front: "At the ministry, when is a geotechnical study or consultant report worth commissioning?", back: "Only if some plausible result would change the decision, and its cost is below the value of that information.", concepts: ["pl02.value-of-information"] },
  ],
};

export default lesson;
