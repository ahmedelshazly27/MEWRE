import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl06-pd-condition",
    name: "Prisoner's dilemma payoff conditions",
    tex: String.raw`T > R > P > S \quad\text{and}\quad 2R > T + S`,
    vars: [
      { sym: "T", meaning: "Temptation: defecting while the other cooperates", unit: "payoff" },
      { sym: "R", meaning: "Reward: both cooperate", unit: "payoff" },
      { sym: "P", meaning: "Punishment: both defect", unit: "payoff" },
      { sym: "S", meaning: "Sucker's payoff: cooperating while the other defects", unit: "payoff" },
    ],
    explanation: md`The first condition makes defection dominant and mutual defection worse than mutual cooperation. The second (used in repeated games) makes steady cooperation better than taking turns exploiting each other. Standard numbers: 5, 3, 1, 0.`,
    lesson: "pl06-l01",
  },
  {
    id: "pl06-nash-condition",
    name: "Nash equilibrium condition",
    tex: String.raw`u_i(s_i^{*}, s_{-i}^{*}) \geq u_i(s_i, s_{-i}^{*}) \quad \text{for every player } i \text{ and every strategy } s_i`,
    vars: [
      { sym: "u_i", meaning: "Payoff of player i", unit: "payoff" },
      { sym: "s_i^{*}", meaning: "Player i's equilibrium strategy", unit: "strategy" },
      { sym: "s_{-i}^{*}", meaning: "The equilibrium strategies of all other players", unit: "strategy" },
      { sym: "s_i", meaning: "Any alternative strategy for player i", unit: "strategy" },
    ],
    explanation: md`No player can gain by changing only their own strategy while the others keep theirs. In a 2x2, a cell where both players are playing a best response is a pure-strategy equilibrium. Every finite game has at least one equilibrium if mixed strategies are allowed (Nash, 1950).`,
    lesson: "pl06-l01",
  },
  {
    id: "pl06-coop-threshold",
    name: "Cooperation threshold in a repeated prisoner's dilemma (grim trigger)",
    tex: String.raw`\delta \geq \delta^{*} = \frac{T - R}{T - P}`,
    vars: [
      { sym: "\\delta", meaning: "Probability the relationship continues to another round (or the discount factor)", unit: "0 to 1" },
      { sym: "T, R, P", meaning: "Temptation, reward and punishment payoffs", unit: "payoff" },
    ],
    explanation: md`From comparing cooperating for ever, $R/(1-\delta)$, with defecting once and being punished for ever, $T + \delta P/(1-\delta)$. With 5, 3, 1 the threshold is 0.5. The expected number of rounds is $1/(1-\delta)$.`,
    lesson: "pl06-l02",
  },
  {
    id: "pl06-stag-threshold",
    name: "Belief needed to cooperate in a stag hunt",
    tex: String.raw`p^{*} = \frac{c - b}{a - b}`,
    vars: [
      { sym: "p^{*}", meaning: "Minimum probability that the other player hunts stag", unit: "0 to 1" },
      { sym: "a", meaning: "Your payoff from stag when the other also hunts stag", unit: "payoff" },
      { sym: "b", meaning: "Your payoff from stag when the other hunts hare", unit: "payoff" },
      { sym: "c", meaning: "Your payoff from hare (the same whatever the other does)", unit: "payoff" },
    ],
    explanation: md`Hunt stag if $pa + (1-p)b \geq c$. In the classic case $a = 4$, $b = 0$, $c = 3$: $p^{*} = 0.75$. If $p^{*} > 0.5$ the safe (hare) equilibrium is risk dominant (Harsanyi and Selten, 1988).`,
    lesson: "pl06-l02",
  },
  {
    id: "pl06-chicken-mixed",
    name: "Mixed equilibrium in chicken",
    tex: String.raw`q^{*} = \frac{G}{G + L}`,
    vars: [
      { sym: "q^{*}", meaning: "Probability each side goes straight (dares) in the mixed equilibrium", unit: "0 to 1" },
      { sym: "G", meaning: "Gain from daring when the other swerves, compared with swerving too", unit: "payoff" },
      { sym: "L", meaning: "Extra loss from daring when the other dares, compared with swerving", unit: "payoff" },
    ],
    explanation: md`Each side mixes so that the other is indifferent between swerving and daring. With $G = 1$ and $L = 9$ (swerve 0 or -1, dare 1 or -10), $q^{*} = 0.1$ and a crash happens with probability $q^{*2} = 0.01$. A worse crash lowers $q^{*}$.`,
    lesson: "pl06-l03",
  },
  {
    id: "pl06-separating-condition",
    name: "Separating condition for a costly signal",
    tex: String.raw`c_H < W < c_L`,
    vars: [
      { sym: "W", meaning: "Benefit of being believed to be the high-quality type", unit: "value" },
      { sym: "c_H", meaning: "Cost of sending the signal for a high-quality sender", unit: "value" },
      { sym: "c_L", meaning: "Cost of sending the signal for a low-quality sender", unit: "value" },
    ],
    explanation: md`Only the high type finds the signal worth sending, so receiving it is informative (Spence, 1973). If $c_L < W$ the weak also send it (pooling); if $c_H > W$ nobody does.`,
    lesson: "pl06-l03",
  },
  {
    id: "pl06-expected-batna",
    name: "Expected value of an uncertain BATNA",
    tex: String.raw`E[\text{BATNA}] = \sum_i p_i\, v_i - c`,
    vars: [
      { sym: "p_i", meaning: "Probability of outcome i of the alternative", unit: "0 to 1" },
      { sym: "v_i", meaning: "Value of outcome i", unit: "KWD" },
      { sym: "c", meaning: "Cost of pursuing the alternative (fees, time, effort)", unit: "KWD" },
    ],
    explanation: md`For a payer, add the cost instead of subtracting it (the BATNA is an expected cost). A risk-averse negotiator values an uncertain BATNA below its expected value.`,
    lesson: "pl06-l04",
  },
  {
    id: "pl06-nash-bargaining",
    name: "Nash bargaining solution (symmetric, price negotiation)",
    tex: String.raw`P^{*} = \frac{r_s + r_b}{2} \quad\Leftrightarrow\quad \max_{P}\,(P - r_s)(r_b - P)`,
    vars: [
      { sym: "P^{*}", meaning: "Predicted agreed price", unit: "KWD" },
      { sym: "r_s", meaning: "Seller's reservation price (minimum acceptable)", unit: "KWD" },
      { sym: "r_b", meaning: "Buyer's reservation price (maximum acceptable)", unit: "KWD" },
    ],
    explanation: md`Each side gains half of the surplus $r_b - r_s$ over its BATNA. A deal exists only if $r_b \geq r_s$. Patience, deadlines and information move the real split away from the midpoint.`,
    lesson: "pl06-l04",
  },
];

export default formulas;
