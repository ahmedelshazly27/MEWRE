import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl05-pareto-share",
    name: "Share of the total held by the top fraction (Pareto distribution)",
    tex: String.raw`S(p) = p^{\,1 - 1/\alpha}, \qquad \alpha > 1`,
    vars: [
      { sym: "S", meaning: "Share of the total (income, revenue, defects) held by the top fraction", unit: "fraction" },
      { sym: "p", meaning: "Top fraction of the population (people, customers, causes)", unit: "fraction" },
      { sym: "\\alpha", meaning: "Tail index of the Pareto distribution", unit: "dimensionless" },
    ],
    explanation: md`The lower $\alpha$, the more concentrated the total. $\alpha \approx 1.16$ gives exact 80/20; $\alpha = 1.5$ (near Pareto's income estimates) gives a top-20 % share of about 58 %; $\alpha = 2$ gives about 45 %. Valid only for $\alpha > 1$ and for data that really follow a Pareto tail.`,
    lesson: "pl05-l01",
  },
  {
    id: "pl05-pareto-alpha",
    name: "Tail index implied by an observed split",
    tex: String.raw`\alpha = \frac{1}{1 - \ln S / \ln p}`,
    vars: [
      { sym: "\\alpha", meaning: "Implied tail index", unit: "dimensionless" },
      { sym: "S", meaning: "Observed share held by the top fraction", unit: "fraction" },
      { sym: "p", meaning: "Top fraction", unit: "fraction" },
    ],
    explanation: md`Inverts the share formula. For 80/20: $\ln 0.8/\ln 0.2 = 0.1386$, so $\alpha = 1.161 = \ln 5/\ln 4$. For "top 10 % hold 50 %": $\alpha \approx 1.43$. Useful to compare splits quoted at different cut-offs.`,
    lesson: "pl05-l01",
  },
  {
    id: "pl05-opportunity-cost",
    name: "Opportunity cost of one unit of x in units of y",
    tex: String.raw`OC_{x} = \frac{L_x}{L_y}`,
    vars: [
      { sym: "OC_{x}", meaning: "Units of y given up to produce one unit of x", unit: "units of y" },
      { sym: "L_x", meaning: "Resource (labour, hours) needed for one unit of x", unit: "labour-years or h" },
      { sym: "L_y", meaning: "Resource needed for one unit of y", unit: "labour-years or h" },
    ],
    explanation: md`Ricardo: wine costs England $120/100 = 1.2$ cloth and Portugal $80/90 = 0.89$ cloth, so Portugal specialises in wine. The party with the lower $OC_x$ has the comparative advantage in x, regardless of who is faster in absolute terms.`,
    lesson: "pl05-l02",
  },
  {
    id: "pl05-commons-gain",
    name: "Private vs social gain from one more unit of use of a commons",
    tex: String.raw`G_{private} = b - \frac{c}{n}, \qquad G_{social} = b - c`,
    vars: [
      { sym: "G_{private}", meaning: "Net gain to the user who adds one more unit", unit: "value units" },
      { sym: "G_{social}", meaning: "Net gain to the whole group", unit: "value units" },
      { sym: "b", meaning: "Benefit of the extra unit to its user", unit: "value units" },
      { sym: "c", meaning: "Total damage the extra unit does to the shared resource", unit: "value units" },
      { sym: "n", meaning: "Number of users sharing the damage", unit: "users" },
    ],
    explanation: md`When $c/n < b < c$, each user gains from adding a unit while the group loses: the tragedy of the commons. The larger $n$, the stronger the pull. Rules, monitoring and sanctions work by adding a private cost so that the user faces closer to the full $c$.`,
    lesson: "pl05-l04",
  },
  {
    id: "pl05-rebound",
    name: "Rebound effect",
    tex: String.raw`R = 1 - \frac{\Delta E_{actual}}{\Delta E_{expected}}`,
    vars: [
      { sym: "R", meaning: "Rebound: share of the expected saving lost to extra use", unit: "fraction or %" },
      { sym: "\\Delta E_{actual}", meaning: "Measured reduction in energy (or resource) use", unit: "kWh, MWh" },
      { sym: "\\Delta E_{expected}", meaning: "Engineering estimate of the saving with unchanged use", unit: "kWh, MWh" },
    ],
    explanation: md`$R = 0$: full saving. $0 < R < 1$: rebound. $R = 1$: no saving. $R > 1$: backfire, the Jevons paradox. Household direct rebounds for heating, cooling and travel are usually reported below about 30 %.`,
    lesson: "pl05-l04",
  },
];

export default formulas;
