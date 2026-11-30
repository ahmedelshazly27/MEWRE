import { md } from "../../schema";

const cheatSheet = md`# PL05 Economics, incentives and the 80/20 world: cheat sheet

## Conventions

- **Status of numbers:** ministry and venture numbers in this module are **illustrative**.
- **Evidence labels:** solid, mixed, contested or misquoted, as in each lesson.
- **Quote with care:** "Show me the incentive and I'll show you the outcome" is attributed to Munger without a confirmed source; the Delhi cobra story is a parable.

## The 80/20 world (lesson 1)

- **Pareto's law:** Pareto (Cours d'économie politique, 1896 to 1897): incomes above x fall as a power of x; exponents near 1.5.
- **Pareto principle:** named by **Juran** (1951), "the vital few and the trivial many"; in 1975 he admitted Pareto never generalised it; later "useful many".
- **80 + 20 need not be 100:** shares of different totals (effect vs causes).
- **Self-similar:** exact 80/20 means top 4 % hold 64 %, top 0.8 % hold 51.2 %.
- **Heavy tail vs power law:** many claimed power laws fit lognormal as well (Clauset, Shalizi, Newman 2009); say "heavy-tailed" unless tested.
- **Not for normal data:** tallest 20 % of men hold about 21 % of total height.
- **Pareto analysis:** define categories, count or weight by impact, sort, cumulate, act, rerun.
- **Zipf:** rank r is about 1/r of the largest (Zipf 1935, 1949; Auerbach 1913 for cities).
- **Not Pareto efficiency:** no one better off without someone worse off.

| Tail index α | Top 20 % share | Top 10 % share |
|---|---|---|
| 1.16 (exact 80/20) | 80 % | 73 % |
| 1.5 | 58 % | 46 % |
| 2 | 45 % | 32 % |
| 3 | 34 % | 22 % |

## Choices and trade (lesson 2)

- **Opportunity cost:** value of the best alternative forgone (Bastiat 1850; Wieser and the Austrians). Not the sum of all alternatives; not sunk cost.
- **Comparative advantage:** Ricardo 1817, chapter 7. Specialise where your opportunity cost is lowest, even if slower at everything.
- **Ricardo's numbers:** England cloth 100, wine 120; Portugal cloth 90, wine 80. Wine costs England 1.2 cloth, Portugal 0.89.
- **Gain:** same labour gives 2.2 cloth and 2.125 wine instead of 2 and 2.
- **Marginal thinking:** compare the next unit's benefit and cost (Jevons, Menger, Walras 1871 to 1874; Marshall 1890). Water and diamonds.
- **Diminishing returns:** with one input fixed, each extra unit adds less (Turgot; Malthus, West, Ricardo about 1815).

## Incentives and measures (lesson 3)

- **Munger (1995):** in the top 5 % at understanding incentives and still underestimated them. FedEx: pay per shift, not per hour.
- **Goodhart (1975):** "Any observed statistical regularity will tend to collapse once pressure is placed upon it for control purposes."
- **Strathern (1997):** "When a measure becomes a target, it ceases to be a good measure."
- **Campbell (1976, published 1979):** the more an indicator decides things, the more it is corrupted and distorts the process.
- **Cobra effect:** Siebert 2001; Delhi story unconfirmed; Hanoi rat tails 1902 documented (Vann).
- **Crowding out:** Israeli day-care fine increased lateness (Gneezy and Rustichini, 2000).
- **Design rules:** pair opposing measures, reward verified outcomes, audit samples, keep judgement, review yearly.
- **Deterrence:** faking stops paying when probability × penalty > gain.

## Collective outcomes (lesson 4)

- **Commons:** Lloyd 1833, Hardin 1968; Hardin 1998: "unmanaged commons".
- **Ostrom (1990; Nobel 2009):** boundaries, local rules, participation, accountable monitoring, graduated sanctions, conflict resolution, recognition, nesting.
- **Jevons (1865):** efficient coal use increased coal use. Rebound common (household direct rebound usually below about 30 %), backfire contested.
- **Gresham:** bad money drives out good **when exchange rates are fixed by law** (Macleod named it 1858; Copernicus 1526). Reverse with free choice (dollarisation).
- **Lemons (Akerlof 1970):** hidden quality pushes good sellers out; price-only tenders risk the same.

| Goods | Rival | Non-rival |
|---|---|---|
| **Excludable** | Private goods | Club goods |
| **Non-excludable** | Common-pool resources | Public goods |

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Top-p share (Pareto) | $S = p^{1-1/\alpha}$ | Lesson 1 |
| Implied tail index | $\alpha = 1/(1 - \ln S/\ln p)$ | Lesson 1 |
| Opportunity cost of x | $OC_x = L_x/L_y$ | Lesson 2 |
| Commons gain | $G_{private} = b - c/n$; $G_{social} = b - c$ | Lesson 4 |
| Rebound | $R = 1 - \Delta E_{actual}/\Delta E_{expected}$ | Lesson 4 |

## Say it well

- **Pareto:** "Which two or three causes account for most of this?"
- **Opportunity cost:** "Not whether it's worth doing, but whether it's the best use of that week."
- **Comparative advantage:** "Even if you're faster at both, take the part where your lead is biggest."
- **Goodhart:** "If we pay on that number, they'll hit the number. Will they hit what we want?"
- **Cobra:** "We'd be paying for the thing we want less of."
- **Commons:** "Each of us gains from using a bit more, and we all pay together."
- **Jevons:** "Expect some of the saving to come back as extra use."
- **Gresham:** "If we only score price, bad bids will crowd out good ones."
`;

export default cheatSheet;
