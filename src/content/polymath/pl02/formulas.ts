import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl02-bayes",
    name: "Bayes' theorem",
    tex: String.raw`P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E \mid H)\,P(H) + P(E \mid \neg H)\,P(\neg H)}`,
    vars: [
      { sym: "P(H)", meaning: "Prior: the base rate of the hypothesis before the evidence", unit: "probability" },
      { sym: String.raw`P(E \mid H)`, meaning: "Chance of seeing the evidence if the hypothesis is true (hit rate, sensitivity)", unit: "probability" },
      { sym: String.raw`P(E \mid \neg H)`, meaning: "Chance of seeing the evidence if it is false (false alarm rate)", unit: "probability" },
      { sym: String.raw`P(H \mid E)`, meaning: "Posterior: the probability of the hypothesis after the evidence", unit: "probability" },
    ],
    explanation: md`The denominator is simply all the ways the evidence can appear: true hits plus false alarms. When the base rate is small, false alarms from the large group swamp true hits from the small one. In practice, count it as natural frequencies (out of 1,000 cases) instead of plugging in.`,
    lesson: "pl02-l01",
  },
  {
    id: "pl02-bayes-odds",
    name: "Bayes in odds form",
    tex: String.raw`\underbrace{\frac{P(H \mid E)}{P(\neg H \mid E)}}_{\text{posterior odds}} = \underbrace{\frac{P(H)}{P(\neg H)}}_{\text{prior odds}} \times \underbrace{\frac{P(E \mid H)}{P(E \mid \neg H)}}_{\text{likelihood ratio}}`,
    vars: [
      { sym: String.raw`P(H)/P(\neg H)`, meaning: "Prior odds", unit: "ratio" },
      { sym: String.raw`P(E \mid H)/P(E \mid \neg H)`, meaning: "Likelihood ratio: how much more likely the evidence is if H is true", unit: "ratio" },
    ],
    explanation: md`The fastest mental version: start from the base-rate odds, multiply by how diagnostic the evidence is. Convert back with $p = \text{odds}/(1+\text{odds})$. Independent pieces of evidence multiply in turn.`,
    lesson: "pl02-l01",
  },
  {
    id: "pl02-expected-value",
    name: "Expected value",
    tex: String.raw`E[X] = \sum_{i} p_i\, x_i`,
    vars: [
      { sym: "p_i", meaning: "Probability of outcome i (they sum to 1)", unit: "probability" },
      { sym: "x_i", meaning: "Value of outcome i (gain positive, cost negative)", unit: "KWD, USD, days..." },
    ],
    explanation: md`The probability-weighted average outcome: what you would average per decision if you could repeat it many times. It says nothing about the spread, so pair it with the worst case and ask whether you can survive that.`,
    lesson: "pl02-l02",
  },
  {
    id: "pl02-evpi",
    name: "Expected value of perfect information",
    tex: String.raw`\text{EVPI} = \min_a E[C_a] - E\!\left[\min_a C_a\right]`,
    vars: [
      { sym: "C_a", meaning: "Cost of action a (a random quantity that depends on the unknown state)", unit: "KWD" },
      { sym: String.raw`\min_a E[C_a]`, meaning: "Expected cost of the best action chosen now, without more information", unit: "KWD" },
      { sym: String.raw`E[\min_a C_a]`, meaning: "Expected cost if you could learn the state first and then choose", unit: "KWD" },
    ],
    explanation: md`The most any study, survey or test can be worth. Real information is imperfect, so it is worth less than this ceiling. If the EVPI is smaller than the study's price, skip the study.`,
    lesson: "pl02-l02",
  },
  {
    id: "pl02-kelly",
    name: "Kelly fraction",
    tex: String.raw`f^{*} = p - \frac{q}{b} = \frac{bp - q}{b}`,
    vars: [
      { sym: "f^{*}", meaning: "Fraction of current capital to stake on each bet", unit: "fraction" },
      { sym: "p", meaning: "Probability of winning", unit: "probability" },
      { sym: "q", meaning: "Probability of losing, 1 - p", unit: "probability" },
      { sym: "b", meaning: "Net odds: profit per unit staked if you win", unit: "ratio" },
    ],
    explanation: md`The stake that maximises the long-run growth rate of capital for a repeated bet with known odds. If $bp - q \le 0$ (no edge) the answer is zero: do not bet. Practitioners use half Kelly or less because $p$ is never known exactly and overbetting is far worse than underbetting.`,
    lesson: "pl02-l02",
  },
  {
    id: "pl02-growth-rate",
    name: "Long-run growth rate of a repeated bet",
    tex: String.raw`g(f) = p\,\ln(1 + b f) + q\,\ln(1 - f)`,
    vars: [
      { sym: "g(f)", meaning: "Expected log growth of capital per bet", unit: "per bet (natural log)" },
      { sym: "f", meaning: "Fraction staked", unit: "fraction" },
      { sym: "p, q, b", meaning: "Win probability, loss probability, net odds", unit: "-" },
    ],
    explanation: md`Maximised at the Kelly fraction. At twice Kelly the growth is close to zero, and beyond that it is negative: you shrink to nothing even though each bet has a positive expected value.`,
    lesson: "pl02-l02",
  },
  {
    id: "pl02-standard-error",
    name: "Standard error of an average",
    tex: String.raw`\text{SE} = \frac{\sigma}{\sqrt{n}} \qquad \text{(for a proportion: } \sqrt{p(1-p)/n}\text{)}`,
    vars: [
      { sym: String.raw`\sigma`, meaning: "Standard deviation of one observation", unit: "same as the data" },
      { sym: "n", meaning: "Number of independent observations", unit: "count" },
      { sym: "p", meaning: "True proportion", unit: "probability" },
    ],
    explanation: md`The law of large numbers in one line: the noise in an average shrinks with the square root of the sample size. To halve the error you need four times the data. Small samples are noisy, which is why extremes cluster in small groups.`,
    lesson: "pl02-l03",
  },
  {
    id: "pl02-regression",
    name: "Regression to the mean (prediction)",
    tex: String.raw`\hat{y} = \bar{y} + r\,(x - \bar{x})`,
    vars: [
      { sym: String.raw`\hat{y}`, meaning: "Best prediction of the next measurement", unit: "same as the data" },
      { sym: String.raw`\bar{x}, \bar{y}`, meaning: "Long-run average (same quantity measured twice, so usually equal)", unit: "same as the data" },
      { sym: "x", meaning: "This period's measurement", unit: "same as the data" },
      { sym: "r", meaning: "Correlation between one period and the next (0 = pure luck, 1 = pure skill)", unit: "-" },
    ],
    explanation: md`Only the share $r$ of an extreme result is expected to persist; the rest was noise and fades. Assumes the two measurements have the same spread (otherwise scale by the standard deviations). Use it as the no-intervention baseline before crediting any fix.`,
    lesson: "pl02-l03",
  },
  {
    id: "pl02-time-average",
    name: "Ensemble average vs time average of a multiplicative gamble",
    tex: String.raw`\underbrace{p\,u + (1-p)\,d}_{\text{ensemble (expected) factor}} \quad\text{vs}\quad \underbrace{u^{p}\,d^{\,1-p}}_{\text{time-average factor}}`,
    vars: [
      { sym: "u", meaning: "Wealth multiplier on a win (1.5 for +50 %)", unit: "factor" },
      { sym: "d", meaning: "Wealth multiplier on a loss (0.6 for -40 %)", unit: "factor" },
      { sym: "p", meaning: "Win probability", unit: "probability" },
    ],
    explanation: md`The arithmetic mean says what the average of many parallel players does; the geometric mean says what happens to one player over time. When they differ the process is **non-ergodic**, and only the second one is your life.`,
    lesson: "pl02-l04",
  },
  {
    id: "pl02-lindy",
    name: "Lindy effect under a power-law lifetime",
    tex: String.raw`E[T - t \mid T > t] = \frac{t}{\alpha - 1} \qquad (\alpha > 1)`,
    vars: [
      { sym: "t", meaning: "Age so far (how long it has already survived)", unit: "years" },
      { sym: "T", meaning: "Total lifetime", unit: "years" },
      { sym: String.raw`\alpha`, meaning: "Tail exponent of the Pareto lifetime distribution", unit: "-" },
    ],
    explanation: md`If lifetimes follow a Pareto (power-law) distribution, expected remaining life grows in proportion to age: with $\alpha = 2$ a thing is expected to last as long again as it has lasted so far. It does not hold for things that age and wear out (people, machines).`,
    lesson: "pl02-l04",
  },
];

export default formulas;
