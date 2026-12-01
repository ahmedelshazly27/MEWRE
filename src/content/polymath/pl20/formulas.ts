import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl20-money-multiplier",
    name: "Textbook money multiplier",
    tex: String.raw`m = \frac{1}{r}, \qquad D_{\max} = \frac{R}{r}`,
    vars: [
      { sym: "m", meaning: "Money multiplier", unit: "dimensionless" },
      { sym: "r", meaning: "Required reserve ratio (reserves as a share of deposits)", unit: "fraction" },
      { sym: "R", meaning: "Reserves held by the banking system", unit: "KWD" },
      { sym: "D_{\\max}", meaning: "Maximum deposits the reserves can support", unit: "KWD" },
    ],
    explanation: md`The textbook ceiling: at $r = 0.10$, each dinar of reserves supports at most 10 dinars of deposits. Central banks themselves describe it as misleading as a causal story: lending is limited by capital, borrower demand and the policy interest rate, and banks obtain reserves after lending.`,
    lesson: "pl20-l01",
  },
  {
    id: "pl20-rule-of-70",
    name: "Rule of 70 (halving or doubling time)",
    tex: String.raw`t_{1/2} = \frac{\ln 2}{\ln(1+g)} \approx \frac{70}{g\,[\%]}`,
    vars: [
      { sym: "t_{1/2}", meaning: "Time for purchasing power to halve (or prices to double)", unit: "years" },
      { sym: "g", meaning: "Inflation rate per year", unit: "fraction (or % in the approximation)" },
    ],
    explanation: md`Because $\ln 2 \approx 0.693$, the halving time at $g$ % is about $70/g$ years: about 23 years at 3 %, 10 years at 7 %. Accurate for rates up to about 10 %.`,
    lesson: "pl20-l02",
  },
  {
    id: "pl20-fisher-real-rate",
    name: "Fisher relation (real interest rate)",
    tex: String.raw`1 + r = \frac{1 + i}{1 + \pi} \quad\Rightarrow\quad r \approx i - \pi`,
    vars: [
      { sym: "r", meaning: "Real interest rate", unit: "fraction per year" },
      { sym: "i", meaning: "Nominal interest rate", unit: "fraction per year" },
      { sym: "\\pi", meaning: "Inflation rate", unit: "fraction per year" },
    ],
    explanation: md`What a lender gains in purchasing power. At 5 % nominal and 3 % inflation, the real rate is $1.05/1.03 - 1 = 1.94$ %, close to the approximation of 2 %.`,
    lesson: "pl20-l02",
  },
  {
    id: "pl20-quantity-equation",
    name: "Quantity equation (equation of exchange)",
    tex: String.raw`MV = PY \quad\Rightarrow\quad (1+\pi) = \frac{(1+\mu)(1+v)}{1+y}`,
    vars: [
      { sym: "M", meaning: "Money supply", unit: "KWD" },
      { sym: "V", meaning: "Velocity: times each unit of money is spent per year", unit: "per year" },
      { sym: "P", meaning: "Price level", unit: "index" },
      { sym: "Y", meaning: "Real output", unit: "KWD at constant prices per year" },
      { sym: "\\pi, \\mu, v, y", meaning: "Growth rates of prices, money, velocity and output", unit: "fraction per year" },
    ],
    explanation: md`An identity: total spending equals the value of what is bought. It becomes a theory of inflation only if $V$ and $Y$ are stable. Money growth of 10 % with 3 % output growth and stable velocity gives $1.10/1.03 - 1 = 6.8$ % inflation.`,
    lesson: "pl20-l02",
  },
  {
    id: "pl20-keynes-multiplier",
    name: "Keynesian spending multiplier",
    tex: String.raw`k = \frac{1}{1 - c_d}, \qquad \Delta Y = k\,\Delta G`,
    vars: [
      { sym: "k", meaning: "Spending multiplier", unit: "dimensionless" },
      { sym: "c_d", meaning: "Share of each extra unit of income spent on domestic output (MPC after imports and other leakages)", unit: "fraction" },
      { sym: "\\Delta G", meaning: "Change in government spending", unit: "KWD" },
      { sym: "\\Delta Y", meaning: "Resulting change in income", unit: "KWD" },
    ],
    explanation: md`In a closed economy with MPC 0.8, $k = 5$. If half of each dinar spent goes on imports, $c_d = 0.4$ and $k = 1.67$. Empirical multipliers usually fall between about 0.5 and 2.`,
    lesson: "pl20-l03",
  },
];

export default formulas;
