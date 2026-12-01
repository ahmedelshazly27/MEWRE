import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl16-selection-odds",
    name: "Spread of a favoured variant (simple selection model)",
    tex: String.raw`r_t = r_0\,(1+s)^t \quad\Rightarrow\quad t = \frac{\ln(r_t/r_0)}{\ln(1+s)}`,
    vars: [
      { sym: "r_t", meaning: "Odds of the variant after t generations (variant copies per other copy)", unit: "ratio" },
      { sym: "r_0", meaning: "Starting odds of the variant", unit: "ratio" },
      { sym: "s", meaning: "Selection advantage: extra offspring per generation relative to others (0.01 = 1 %)", unit: "fraction" },
      { sym: "t", meaning: "Number of generations", unit: "generations" },
    ],
    explanation: md`Like compound interest: the variant's odds grow by a factor $(1+s)$ each generation. A 1 % advantage takes a variant from 1 in 1,000 to half the population in about 694 generations: about two weeks for bacteria in ideal conditions, about 17,000 years for humans. A simplified model (one gene copy, constant advantage, large population) for intuition, not prediction.`,
    lesson: "pl16-l01",
  },
  {
    id: "pl16-heritability",
    name: "Heritability (broad sense)",
    tex: String.raw`H^2 = \frac{V_G}{V_P}`,
    vars: [
      { sym: "H^2", meaning: "Heritability: share of trait variation that goes with genetic differences", unit: "fraction (0 to 1)" },
      { sym: "V_G", meaning: "Variance in the trait associated with genetic differences", unit: "trait units squared" },
      { sym: "V_P", meaning: "Total observed (phenotypic) variance of the trait in the population", unit: "trait units squared" },
    ],
    explanation: md`A property of a **population in an environment**, not of a person. Height has $H^2 \approx 0.8$ in well-fed populations, yet average height rose by many centimetres with better nutrition. High heritability does not mean a trait cannot change.`,
    lesson: "pl16-l02",
  },
  {
    id: "pl16-vaccine-efficacy",
    name: "Vaccine efficacy",
    tex: String.raw`VE = 1 - \frac{ARV}{ARU}`,
    vars: [
      { sym: "VE", meaning: "Vaccine efficacy: relative reduction in risk", unit: "fraction or %" },
      { sym: "ARV", meaning: "Attack rate (share who get the disease) in the vaccinated group", unit: "fraction" },
      { sym: "ARU", meaning: "Attack rate in the unvaccinated (placebo) group", unit: "fraction" },
    ],
    explanation: md`A **relative** risk reduction measured in a randomised trial. Pfizer-BioNTech 2020: 8 cases against 162 in equal groups gives $1 - 8/162 = 0.95$. Always also ask for the absolute risk reduction, which depends on how common the disease is.`,
    lesson: "pl16-l03",
  },
  {
    id: "pl16-herd-immunity",
    name: "Herd immunity threshold",
    tex: String.raw`p_c = 1 - \frac{1}{R_0}`,
    vars: [
      { sym: "p_c", meaning: "Share of the population that must be immune for outbreaks to shrink", unit: "fraction" },
      { sym: "R_0", meaning: "Basic reproduction number: average infections caused by one case in a fully susceptible population", unit: "dimensionless" },
    ],
    explanation: md`With a fraction $p$ immune, each case infects $R_0(1-p)$ people on average; below 1 the outbreak dies out. Measles ($R_0 \approx 12$ to $18$): about 92 to 95 %. Assumes random mixing and lasting immunity.`,
    lesson: "pl16-l03",
  },
];

export default formulas;
