import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl23-caffeine-decay",
    name: "Caffeine remaining after t hours (half-life decay)",
    tex: String.raw`C(t) = C_0 \left(\tfrac{1}{2}\right)^{t/h}`,
    vars: [
      { sym: "C(t)", meaning: "Caffeine still in the body after t hours", unit: "mg" },
      { sym: "C_0", meaning: "Dose taken", unit: "mg" },
      { sym: "t", meaning: "Time since the dose", unit: "h" },
      { sym: "h", meaning: "Half-life of caffeine (roughly 3 to 7 h in healthy adults)", unit: "h" },
    ],
    explanation: md`First-order elimination: every half-life removes half of what is left. A 200 mg coffee at 4 pm with $h = 5$ h leaves about 76 mg at 11 pm. Individual half-lives vary widely, so treat the result as a range.`,
    lesson: "pl23-l01",
  },
  {
    id: "pl23-met-volume",
    name: "Weekly activity volume in MET-minutes",
    tex: String.raw`V = \sum_i M_i \, t_i`,
    vars: [
      { sym: "V", meaning: "Weekly activity volume", unit: "MET-min per week" },
      { sym: "M_i", meaning: "Intensity of activity i in METs (1 MET = resting; brisk walking about 4; running about 8 to 10)", unit: "MET" },
      { sym: "t_i", meaning: "Minutes per week spent on activity i", unit: "min" },
    ],
    explanation: md`The minimum WHO guideline (150 minutes of moderate activity) is about 450 to 600 MET-min per week (150 minutes at 3 to 4 METs), roughly 7.5 to 10 MET-hours. Divide by 60 to get MET-hours. MET values come from the Compendium of Physical Activities and are averages.`,
    lesson: "pl23-l02",
  },
  {
    id: "pl23-absolute-risk",
    name: "Absolute risk increase from a relative risk",
    tex: String.raw`\text{ARI} = p_0 \,(\text{RR} - 1)`,
    vars: [
      { sym: "\\text{ARI}", meaning: "Absolute risk increase (percentage points)", unit: "%" },
      { sym: "p_0", meaning: "Baseline risk without the exposure", unit: "%" },
      { sym: "\\text{RR}", meaning: "Relative risk with the exposure", unit: "ratio" },
    ],
    explanation: md`A relative risk only means something next to a baseline. An 18 % higher relative risk (RR = 1.18) on a 5 % baseline is $5 \times 0.18 = 0.9$ percentage points. For a reduction, use $p_0(1 - \text{RR})$.`,
    lesson: "pl23-l03",
  },
  {
    id: "pl23-nnh",
    name: "Number needed to harm (or treat)",
    tex: String.raw`\text{NNH} = \frac{1}{\text{ARI}}`,
    vars: [
      { sym: "\\text{NNH}", meaning: "Number of people who must be exposed for one extra case", unit: "people" },
      { sym: "\\text{ARI}", meaning: "Absolute risk increase, as a fraction (0.009, not 0.9 %)", unit: "fraction" },
    ],
    explanation: md`The same formula with an absolute risk reduction gives the number needed to treat (NNT). An ARI of 0.9 percentage points is 0.009, so NNH is about 111.`,
    lesson: "pl23-l03",
  },
  {
    id: "pl23-breath-timing",
    name: "Breath length from breathing rate",
    tex: String.raw`T = \frac{60}{f}, \qquad t_{\text{out}} = T\,\frac{r}{1 + r}`,
    vars: [
      { sym: "T", meaning: "Length of one full breath", unit: "s" },
      { sym: "f", meaning: "Breathing rate", unit: "breaths per minute" },
      { sym: "t_{\\text{out}}", meaning: "Length of the exhale", unit: "s" },
      { sym: "r", meaning: "Exhale-to-inhale ratio (for example 1.5 or 2)", unit: "ratio" },
    ],
    explanation: md`At 6 breaths per minute one breath lasts 10 s; with an exhale twice the inhale, inhale about 3.3 s and exhale about 6.7 s. Resting adults usually breathe 12 to 20 times per minute.`,
    lesson: "pl23-l04",
  },
];

export default formulas;
