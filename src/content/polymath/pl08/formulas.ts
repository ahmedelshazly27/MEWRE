import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl08-ppv",
    name: "Positive predictive value of a significant finding",
    tex: String.raw`\text{PPV} = \frac{(1-\beta)\,\pi}{(1-\beta)\,\pi + \alpha\,(1-\pi)}`,
    vars: [
      { sym: String.raw`\text{PPV}`, meaning: "Probability that a statistically significant result reflects a true effect", unit: "fraction" },
      { sym: String.raw`\pi`, meaning: "Prior share of tested hypotheses that are true", unit: "fraction" },
      { sym: String.raw`1-\beta`, meaning: "Statistical power: probability of detecting a true effect", unit: "fraction" },
      { sym: String.raw`\alpha`, meaning: "Significance threshold: probability of a false positive when there is no effect", unit: "fraction" },
    ],
    explanation: md`Bayes' theorem applied to research (Ioannidis, 2005). True positives are power times prior; false positives are alpha times the share of false hypotheses. With $\pi = 0.1$, power 0.8 and $\alpha = 0.05$, PPV is 0.64; with power 0.35 it falls to about 0.44. Ignores bias and p-hacking, which lower it further.`,
    lesson: "pl08-l02",
  },
  {
    id: "pl08-bayes-odds",
    name: "Bayes' theorem in odds form",
    tex: String.raw`\frac{P(H\mid E)}{P(\neg H\mid E)} = \frac{P(H)}{P(\neg H)} \times \frac{P(E\mid H)}{P(E\mid \neg H)}`,
    vars: [
      { sym: String.raw`H`, meaning: "The claim (hypothesis)", unit: "" },
      { sym: String.raw`E`, meaning: "The evidence observed", unit: "" },
      { sym: String.raw`P(H)/P(\neg H)`, meaning: "Prior odds of the claim", unit: "ratio" },
      { sym: String.raw`P(E\mid H)/P(E\mid \neg H)`, meaning: "Likelihood ratio: how much more likely the evidence is if the claim is true", unit: "ratio" },
    ],
    explanation: md`Posterior odds equal prior odds times the likelihood ratio: the Sagan standard in one line. A claim with prior 1% (odds 1:99) needs a likelihood ratio of about 99 to reach 50%. Independent pieces of evidence multiply their likelihood ratios. Convert odds $o$ back to a probability with $p = o/(1+o)$.`,
    lesson: "pl08-l03",
  },
];

export default formulas;
