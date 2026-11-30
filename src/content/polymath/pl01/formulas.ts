import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl01-fermi-product",
    name: "Fermi estimate as a product of factors",
    tex: String.raw`\hat{N} = \prod_{i=1}^{k} x_i = x_1 \times x_2 \times \dots \times x_k`,
    vars: [
      { sym: String.raw`\hat{N}`, meaning: "Estimate of the unknown quantity", unit: "units of the quantity" },
      { sym: "x_i", meaning: "Estimated factor i (a count, rate, share or size), each labelled with its assumption", unit: "varies" },
      { sym: "k", meaning: "Number of factors", unit: "count" },
    ],
    explanation: md`Break the unknown into factors you can estimate and multiply. Independent errors partly cancel, so the product is often within a factor of two or three of the truth. Round the answer and name the weakest factor. Example: villa use 36,000 kWh/yr divided by 1,800 kWh/kWp/yr divided by 0.55 kWp per panel gives about 37 panels (illustrative).`,
    lesson: "pl01-l02",
  },
  {
    id: "pl01-geometric-mean",
    name: "Geometric mean of two bounds",
    tex: String.raw`x \approx \sqrt{L \cdot U}`,
    vars: [
      { sym: "x", meaning: "Best single guess for a factor", unit: "units of the factor" },
      { sym: "L", meaning: "Lower bound you are confident of", unit: "units of the factor" },
      { sym: "U", meaning: "Upper bound you are confident of", unit: "units of the factor" },
    ],
    explanation: md`When a factor is only known within an order of magnitude or more, take the middle on a log scale, not the arithmetic middle. Between 10 and 1,000 the guess is 100 (ten times each way), not 505.`,
    lesson: "pl01-l02",
  },
  {
    id: "pl01-conjunction",
    name: "Conjunction rule (why more assumptions lower probability)",
    tex: String.raw`P(A_1 \cap A_2 \cap \dots \cap A_n) \le \min_i P(A_i), \quad \text{independent: } P = \prod_{i=1}^{n} P(A_i)`,
    vars: [
      { sym: "A_i", meaning: "Assumption i that the explanation needs to be true", unit: "event" },
      { sym: "P(A_i)", meaning: "Probability that assumption i is true", unit: "0 to 1" },
      { sym: "n", meaning: "Number of assumptions", unit: "count" },
    ],
    explanation: md`A story is never more probable than its weakest part, and for independent parts the probabilities multiply. Five assumptions at 80 % each give $0.8^5 \approx 0.33$. This is the probabilistic core of Occam's razor and the reason detailed conspiracy stories are usually false.`,
    lesson: "pl01-l04",
  },
];

export default formulas;
