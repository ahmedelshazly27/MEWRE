import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl17-completing-square",
    name: "Completing the square (al-Khwarizmi)",
    tex: String.raw`x^2 + bx = c \;\Rightarrow\; \left(x + \tfrac{b}{2}\right)^2 = c + \left(\tfrac{b}{2}\right)^2`,
    vars: [
      { sym: "x", meaning: "The unknown (al-Khwarizmi's 'root')", unit: "any" },
      { sym: "b", meaning: "Number of roots (coefficient of x)", unit: "dimensionless" },
      { sym: "c", meaning: "The given number ('dirhams')", unit: "same as x squared" },
    ],
    explanation: md`Add the missing corner $(b/2)^2$ to both sides so the left becomes a perfect square, then take the square root. Al-Khwarizmi's example: $x^2 + 10x = 39$ gives $(x+5)^2 = 64$, so $x = 3$.`,
    lesson: "pl17-l01",
  },
  {
    id: "pl17-compound-growth",
    name: "Compound (exponential) growth",
    tex: String.raw`V_n = V_0 (1 + r)^n`,
    vars: [
      { sym: "V_n", meaning: "Value after n periods", unit: "as V₀" },
      { sym: "V_0", meaning: "Starting value", unit: "any (KWD, GW, users)" },
      { sym: "r", meaning: "Growth rate per period, as a decimal", unit: "per period" },
      { sym: "n", meaning: "Number of periods", unit: "years, months or weeks" },
    ],
    explanation: md`Each period multiplies by $(1+r)$, so growth earns growth. KWD 10,000 at 5 % for 30 years: $10{,}000\times1.05^{30} = 43{,}219$, against 25,000 at simple interest.`,
    lesson: "pl17-l02",
  },
  {
    id: "pl17-doubling-time",
    name: "Doubling time and the rule of 70",
    tex: String.raw`T_2 = \frac{\ln 2}{\ln(1 + r)} \approx \frac{70}{r_{\%}}`,
    vars: [
      { sym: "T_2", meaning: "Doubling time", unit: "periods" },
      { sym: "r", meaning: "Growth rate per period, as a decimal", unit: "per period" },
      { sym: "r_{\\%}", meaning: "Growth rate in per cent", unit: "% per period" },
    ],
    explanation: md`Exact form from $(1+r)^{T_2} = 2$; the rule of 70 uses $\ln 2 \approx 0.693$ and $\ln(1+r)\approx r$. Accurate to within about 4 % for rates of 1 to 10 %; at 4 % it gives 17.5 against 17.7. The same rule gives the halving time of anything shrinking by a fixed percentage.`,
    lesson: "pl17-l02",
  },
  {
    id: "pl17-time-to-target",
    name: "Time to reach a target under compound growth",
    tex: String.raw`n = \frac{\ln(V / V_0)}{\ln(1 + r)}`,
    vars: [
      { sym: "n", meaning: "Number of periods needed", unit: "periods" },
      { sym: "V", meaning: "Target value", unit: "as V₀" },
      { sym: "V_0", meaning: "Starting value", unit: "any" },
      { sym: "r", meaning: "Growth rate per period, as a decimal", unit: "per period" },
    ],
    explanation: md`Take logarithms of $V = V_0(1+r)^n$. Illustrative: 15 GW growing 4 % a year reaches 20 GW after $\ln(1.333)/\ln(1.04) = 7.3$ years.`,
    lesson: "pl17-l02",
  },
  {
    id: "pl17-geometric-series",
    name: "Zeno's series (geometric series with ratio one half)",
    tex: String.raw`\sum_{k=1}^{n} \left(\tfrac{1}{2}\right)^k = 1 - \left(\tfrac{1}{2}\right)^n \;\xrightarrow{\,n\to\infty\,}\; 1`,
    vars: [
      { sym: "n", meaning: "Number of halving stages", unit: "dimensionless" },
      { sym: "k", meaning: "Stage counter", unit: "dimensionless" },
    ],
    explanation: md`After $n$ halvings the gap is $(1/2)^n$, which falls below any tolerance you name, so the infinite sum has limit 1. After 10 stages: $1 - 1/1024 \approx 0.999$.`,
    lesson: "pl17-l03",
  },
  {
    id: "pl17-mean",
    name: "Arithmetic mean",
    tex: String.raw`\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i`,
    vars: [
      { sym: "\\bar{x}", meaning: "Mean", unit: "as the data" },
      { sym: "x_i", meaning: "The i-th value", unit: "as the data" },
      { sym: "n", meaning: "Number of values", unit: "count" },
    ],
    explanation: md`Add everything and divide by the count. Sensitive to extremes: delays of 1, 1, 2, 2, 3, 3, 4, 6, 23 months have mean 5 but median 3. Report the median, or both, for skewed data.`,
    lesson: "pl17-l04",
  },
  {
    id: "pl17-margin-of-error",
    name: "Approximate 95 % margin of error for a sampled percentage",
    tex: String.raw`\text{MoE} \approx 1.96\sqrt{\frac{p(1-p)}{n}} \le \frac{1}{\sqrt{n}}`,
    vars: [
      { sym: "\\text{MoE}", meaning: "Margin of error (95 %)", unit: "proportion (×100 for points)" },
      { sym: "p", meaning: "Estimated proportion", unit: "0 to 1" },
      { sym: "n", meaning: "Sample size (simple random sample)", unit: "count" },
    ],
    explanation: md`Largest at $p = 0.5$, where it is about $1/\sqrt{n}$: ±10 points for 100, ±5 for 400, ±3 for 1,000, ±2 for 2,500. It measures random error only; a biased sample is not helped by size.`,
    lesson: "pl17-l04",
  },
];

export default formulas;
