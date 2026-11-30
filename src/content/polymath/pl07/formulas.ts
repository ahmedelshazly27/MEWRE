import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl07-stock-flow",
    name: "Stock accumulation (the bathtub)",
    tex: String.raw`S_{t+\Delta t} = S_t + \left(F_{in} - F_{out}\right)\Delta t`,
    vars: [
      { sym: "S_t", meaning: "Stock at time t (backlog, water, staff)", unit: "units" },
      { sym: "F_{in}", meaning: "Inflow rate", unit: "units per period" },
      { sym: "F_{out}", meaning: "Outflow rate", unit: "units per period" },
      { sym: "\\Delta t", meaning: "Length of the time step", unit: "periods" },
    ],
    explanation: md`A stock changes only by its net flow. If inflow exceeds outflow the stock grows, however hard anyone works; a small negative net flow drains a large stock slowly. Example: backlog 200, arrivals 120 and reviews 100 a month gives 320 after six months.`,
    lesson: "pl07-l01",
  },
  {
    id: "pl07-littles-law",
    name: "Little's law (average waiting time)",
    tex: String.raw`W = \frac{L}{\lambda}`,
    vars: [
      { sym: "W", meaning: "Average time an item spends in the system", unit: "periods" },
      { sym: "L", meaning: "Average number of items in the system (the stock)", unit: "items" },
      { sym: "\\lambda", meaning: "Throughput (items completed per period, equal to arrivals in steady state)", unit: "items per period" },
    ],
    explanation: md`John Little proved it in 1961 for steady-state queues. Use it as a quick estimate of waiting time from a backlog and a completion rate: 320 waiting and 100 completed a month means about 3.2 months.`,
    lesson: "pl07-l01",
  },
  {
    id: "pl07-doubling-time",
    name: "Doubling time of a reinforcing loop (rule of 70)",
    tex: String.raw`t_d = \frac{\ln 2}{\ln(1+r)} \approx \frac{70}{r_{\%}}`,
    vars: [
      { sym: "t_d", meaning: "Time for the stock to double", unit: "periods" },
      { sym: "r", meaning: "Growth rate per period", unit: "fraction" },
      { sym: "r_{\\%}", meaning: "Growth rate per period in percent", unit: "%" },
    ],
    explanation: md`Constant percentage growth is exponential. At 7% a year, $t_d = 0.693/0.0677 \approx 10.2$ years; the rule of 70 gives 10. The approximation is good for rates below about 10%.`,
    lesson: "pl07-l01",
  },
  {
    id: "pl07-at-least-one",
    name: "Probability of at least one failure (Murphy's arithmetic)",
    tex: String.raw`P = 1 - (1-p)^n \approx 1 - e^{-np}`,
    vars: [
      { sym: "P", meaning: "Probability of at least one failure", unit: "probability" },
      { sym: "p", meaning: "Probability of failure on each independent exposure", unit: "probability" },
      { sym: "n", meaning: "Number of exposures (items, operations, permits)", unit: "count" },
    ],
    explanation: md`Assumes independent exposures. The expected number of failures is $np$. With $p = 0.001$ and $n = 2{,}000$, $P \approx 86\%$ and about two failures are expected. The approximation with $e$ holds for small $p$.`,
    lesson: "pl07-l02",
  },
  {
    id: "pl07-pairs",
    name: "Number of pairwise links in a group",
    tex: String.raw`L = \binom{n}{2} = \frac{n(n-1)}{2}`,
    vars: [
      { sym: "L", meaning: "Number of possible pairs (communication channels, network connections)", unit: "links" },
      { sym: "n", meaning: "Number of people, users or nodes", unit: "count" },
    ],
    explanation: md`The common root of Metcalfe's law (links as potential value) and Brooks's law (links as coordination cost). It grows roughly as $n^2/2$: 6 people have 15 links, 10 have 45, 100 have 4,950.`,
    lesson: "pl07-l03",
  },
  {
    id: "pl07-network-value",
    name: "Network value: Metcalfe vs Briscoe, Odlyzko and Tilly",
    tex: String.raw`V_{Metcalfe} \propto n^2 \qquad V_{BOT} \propto n \log n`,
    vars: [
      { sym: "V", meaning: "Value of the network (proportional, not in currency)", unit: "relative" },
      { sym: "n", meaning: "Number of users", unit: "count" },
    ],
    explanation: md`Metcalfe assumes every possible link is worth the same; Briscoe, Odlyzko and Tilly (2006) argue that link values fall off steeply, so value grows nearer $n \log n$. Doubling users from 1,000 to 2,000 multiplies value by 4 under Metcalfe but by about 2.2 under $n \log n$. Treat $n^2$ as a ceiling.`,
    lesson: "pl07-l03",
  },
];

export default formulas;
