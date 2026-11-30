import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl09-dunbar-regression",
    name: "Dunbar's group-size regression (neocortex ratio)",
    tex: String.raw`\log_{10} N = 0.093 + 3.389\,\log_{10} C_R`,
    vars: [
      { sym: "N", meaning: "Predicted mean group size (number of stable relationships)", unit: "people" },
      { sym: "C_R", meaning: "Neocortex ratio: neocortex volume divided by the volume of the rest of the brain", unit: "dimensionless" },
    ],
    explanation: md`Fitted by Dunbar across primate species and extrapolated to humans ($C_R = 4.1$ gives $N \approx 148$, reported as 147.8 in 1993). The exponent 3.389 amplifies small errors in $C_R$: a ratio of 3.8 gives about 114. Lindenfors, Wartel and Lind (2021) re-ran the analysis with modern methods and found very wide confidence intervals, which is why the precise "150" is contested.`,
    lesson: "pl09-l03",
  },
  {
    id: "pl09-preferential-attachment",
    name: "Preferential attachment (Matthew effect in networks)",
    tex: String.raw`\Pi_i = \frac{k_i}{\sum_j k_j}`,
    vars: [
      { sym: "\\Pi_i", meaning: "Probability that the next new link (citation, follower, customer) goes to node i", unit: "probability" },
      { sym: "k_i", meaning: "Existing links of node i", unit: "links" },
      { sym: "\\sum_j k_j", meaning: "Total existing links across all nodes", unit: "links" },
    ],
    explanation: md`The rich-get-richer rule of the Barabási-Albert model (1999). With purely proportional attachment, shares stay constant while absolute gaps widen; it is a simple model of Merton's cumulative advantage, not a full explanation of inequality.`,
    lesson: "pl09-l03",
  },
  {
    id: "pl09-at-least-one",
    name: "Probability that at least one person acts",
    tex: String.raw`P_{\text{any}} = 1 - (1 - p)^{n}`,
    vars: [
      { sym: "P_{\\text{any}}", meaning: "Probability that at least one of the n people intervenes (or speaks up)", unit: "probability" },
      { sym: "p", meaning: "Probability that each individual acts", unit: "probability" },
      { sym: "n", meaning: "Number of people present", unit: "people" },
    ],
    explanation: md`Assumes independent decisions. It shows how the bystander effect (each $p$ falls as $n$ rises) can coexist with groups helping more often than lone witnesses. Real decisions are correlated (people watch each other), so a group can freeze; naming one person breaks the correlation.`,
    lesson: "pl09-l04",
  },
];

export default formulas;
