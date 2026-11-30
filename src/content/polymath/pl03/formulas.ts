import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl03-value-function",
    name: "Prospect theory value function",
    tex: String.raw`v(x) = \begin{cases} x^{\alpha} & x \ge 0 \\ -\lambda\,(-x)^{\beta} & x < 0 \end{cases}`,
    vars: [
      { sym: "v(x)", meaning: "Subjective value of the outcome", unit: "value units" },
      { sym: "x", meaning: "Outcome as a gain (positive) or loss (negative) relative to the reference point", unit: "money or other units" },
      { sym: "\\alpha", meaning: "Curvature for gains (diminishing sensitivity); about 0.88", unit: "dimensionless" },
      { sym: "\\beta", meaning: "Curvature for losses; about 0.88", unit: "dimensionless" },
      { sym: "\\lambda", meaning: "Loss-aversion coefficient; about 2.25", unit: "dimensionless" },
    ],
    explanation: md`The parameter values are Tversky and Kahneman's (1992) median estimates from laboratory choices; individuals and settings vary widely, and later meta-analyses put typical loss aversion near 2. With these values a gain of 100 is worth about 57.5 and a loss of 100 about -129.5. Use it to understand the shape (concave gains, convex and steeper losses), not to predict a single person's choices.`,
    lesson: "pl03-l02",
  },
  {
    id: "pl03-prospect-value",
    name: "Expected value and simplified prospect value of a gamble",
    tex: String.raw`EV = \sum_i p_i\, x_i \qquad V = \sum_i p_i\, v(x_i)`,
    vars: [
      { sym: "EV", meaning: "Expected value (what a risk-neutral agent maximises)", unit: "money" },
      { sym: "V", meaning: "Simplified prospect value (no probability weighting)", unit: "value units" },
      { sym: "p_i", meaning: "Probability of outcome i", unit: "fraction" },
      { sym: "x_i", meaning: "Outcome i relative to the reference point", unit: "money" },
      { sym: "v(x_i)", meaning: "Value function applied to outcome i", unit: "value units" },
    ],
    explanation: md`Full cumulative prospect theory replaces $p_i$ with decision weights that overweight small probabilities; this simplified form keeps the probabilities as given. Example: a 50/50 gamble of +150 or -100 has $EV = +25$ but $V \approx -23.6$, which is why most people refuse it.`,
    lesson: "pl03-l02",
  },
];

export default formulas;
