import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl10-utilitarian-sum",
    name: "Utilitarian total well-being",
    tex: String.raw`W(a) = \sum_{i=1}^{n} u_i(a), \qquad a^* = \arg\max_a W(a)`,
    vars: [
      { sym: "W(a)", meaning: "Total well-being produced by action a", unit: "utility (arbitrary units)" },
      { sym: "u_i(a)", meaning: "Change in person i's well-being if action a is taken", unit: "utility" },
      { sym: "n", meaning: "Number of people affected", unit: "people" },
      { sym: "a^*", meaning: "The action utilitarianism recommends", unit: "-" },
    ],
    explanation: md`Classical (Bentham, Mill) utilitarianism adds everyone's well-being with equal weight and picks the action with the largest sum. Cost-benefit analysis uses the same structure in money. The formula hides the hard parts: measuring and comparing well-being across people, and ignoring how it is distributed or whether rights are violated.`,
    lesson: "pl10-l04",
  },
  {
    id: "pl10-jensen",
    name: "Jensen's inequality (convexity and antifragility)",
    tex: String.raw`\mathbb{E}[f(X)] \ge f(\mathbb{E}[X]) \quad \text{for convex } f`,
    vars: [
      { sym: "X", meaning: "An uncertain input (a shock, a demand, an outcome of an experiment)", unit: "varies" },
      { sym: "f", meaning: "The payoff or response to the input", unit: "varies" },
      { sym: "\\mathbb{E}", meaning: "Expected value (probability-weighted average)", unit: "-" },
    ],
    explanation: md`If the response curve bends upward (convex), variability in the input raises the average output: the average of the outcomes beats the outcome of the average. That is the mathematical core of Taleb's antifragility. For concave (fragile) responses the inequality reverses. Example: $f(x) = x^2$, $X$ equally 0 or 4: $\mathbb{E}[f(X)] = 8 > f(2) = 4$.`,
    lesson: "pl10-l04",
  },
  {
    id: "pl10-expected-utility",
    name: "Expected value of an action (Pascal's wager)",
    tex: String.raw`\mathbb{E}[U(a)] = \sum_{s} p_s\, U(a, s)`,
    vars: [
      { sym: "a", meaning: "An action (for example believe or do not believe)", unit: "-" },
      { sym: "s", meaning: "A possible state of the world", unit: "-" },
      { sym: "p_s", meaning: "Probability of state s", unit: "fraction" },
      { sym: "U(a, s)", meaning: "Payoff of action a if state s holds", unit: "utility" },
    ],
    explanation: md`Choose the action with the highest probability-weighted payoff. Pascal's wager puts an infinite payoff in one cell, so any $p_s > 0$ makes that action's expected value infinite. Objections: more states than two (many gods), belief is not a chosen action, and infinite payoffs let tiny probabilities dominate (Pascal's mugging). For real decisions, use finite payoffs and honest probabilities.`,
    lesson: "pl10-l04",
  },
];

export default formulas;
