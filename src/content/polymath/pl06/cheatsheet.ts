import { md } from "../../schema";

const cheatSheet = md`# PL06 Game theory and strategy: cheat sheet

## The grammar

- **Game:** any situation where your best choice depends on others' choices: players, strategies, payoffs, information.
- **Founders:** von Neumann (minimax theorem, 1928); von Neumann and Morgenstern, *Theory of Games and Economic Behavior* (1944).
- **Dominant strategy:** better whatever the others do. Have one: play it. They have one: expect it.
- **Nash equilibrium:** nobody gains by changing only their own move (Nash, 1950; Nobel 1994). Stable, not necessarily good.
- **Find it in a 2x2:** mark row player's best in each column and column player's best in each row; double marks are equilibria.
- **Zero-sum vs positive-sum:** fixed total vs a total that can grow. Real deals are mixed: grow it, then split it.

## The four classic 2x2 games

| Game | Structure | Equilibria | The fix or the move |
|---|---|---|---|
| Prisoner's dilemma | $T > R > P > S$; defect dominant | Mutual defection | Change payoffs, repeat, enforce |
| Stag hunt | Cooperate if the other does | Both cooperate, or both play safe | Signal and commit at the same time |
| Chicken | Each wants the other to yield | One yields (two), or a risky mix | Credible commitment, face-saving exit |
| Zero-sum | Totals constant | Minimax | Compete; or find what is not zero-sum |

## Cooperation over time

- **Shadow of the future:** cooperation survives when players expect to meet again (Axelrod, 1984).
- **Folk theorem:** repetition can sustain cooperation (and many other outcomes); it had no single author.
- **Known last round:** cooperation unravels backwards; keep endings uncertain or add end-of-relationship incentives.
- **Tit-for-tat:** cooperate first, then copy. Rapoport's entry won both Axelrod tournaments (1980): nice, retaliatory, forgiving, clear.
- **Caveat:** tit-for-tat never wins a single match; no strategy is best against every population (Boyd and Lorberbaum, 1987).
- **Noise:** one misread move starts an echo. Be generous; ask before retaliating (Nowak and Sigmund, 1992, 1993).
- **Stag hunt:** Rousseau (1755); Skyrms (2004). The problem is trust, not temptation.

## Commitment, focal points, signals

- **Schelling:** *The Strategy of Conflict* (1960); Nobel 2005 with Aumann. The power to bind yourself is power.
- **Credible commitment:** visible, hard to reverse, believed. Secret commitments only remove your flexibility.
- **Brinkmanship:** a shared risk neither side fully controls. Both committing produces the crash.
- **Burning the boats:** Cortés (1519) scuttled his ships; "burned" is embellished. The Tariq ibn Ziyad story (711) is legend.
- **Focal point:** what stands out without talking: default, precedent, round number, equal split. Schelling's New York answer: Grand Central at noon.
- **Signalling:** Spence (1973), Nobel 2001 with Akerlof and Stiglitz. A signal informs only if it costs the weak more.
- **Costly signal:** bonds, references you can check, a founder's own money. Cheap talk: slides, adjectives, announcements.

## Negotiation

- **BATNA:** Best Alternative To a Negotiated Agreement (Fisher and Ury, 1981). Know it, improve it, never accept less.
- **Reservation price:** worst acceptable deal, set by the BATNA. Keep it private.
- **ZOPA:** overlap of reservation prices (Raiffa, 1982). No overlap, no deal on that issue alone.
- **Four principles:** people vs problem; interests not positions; options for mutual gain; objective criteria.
- **Nash bargaining:** BATNA plus half the surplus; for price, the ZOPA midpoint. Patience shifts it (Rubinstein, 1982).
- **First offers anchor:** an ambitious, defensible opening helps (Galinsky and Mussweiler, 2001).

## Sun Tzu lines you can trust (Giles, 1910)

| Line | Chapter | Use it for |
|---|---|---|
| "All warfare is based on deception." | I | Why war analogies fail in repeated professional relationships |
| "Supreme excellence consists in breaking the enemy's resistance without fighting." | III | Settling instead of fighting |
| "If you know the enemy and know yourself, you need not fear the result of a hundred battles." | III | Preparation: both BATNAs |
| "When you surround an army, leave an outlet free." | VII | Face-saving exits |

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Prisoner's dilemma | $T > R > P > S,\ 2R > T + S$ | L1 |
| Nash equilibrium | $u_i(s_i^{*}, s_{-i}^{*}) \geq u_i(s_i, s_{-i}^{*})$ | L1 |
| Cooperation threshold | $\delta^{*} = (T - R)/(T - P)$ | L2 |
| Expected rounds | $1/(1 - \delta)$ | L2 |
| Stag hunt belief | $p^{*} = (c - b)/(a - b)$ | L2 |
| Chicken mixed equilibrium | $q^{*} = G/(G + L)$; crash $q^{*2}$ | L3 |
| Separating signal | $c_H < W < c_L$ | L3 |
| Expected BATNA | $\sum p_i v_i - c$ | L4 |
| Nash bargaining price | $P^{*} = (r_s + r_b)/2$ | L4 |

## Numbers to remember

| Case | Result |
|---|---|
| Dilemma 5, 3, 1, 0 | Equilibrium total 2 vs 6 from cooperation |
| Threshold with 5, 3, 1 | $\delta^{*} = 0.5$ |
| Stag 4 vs hare 3 | $p^{*} = 0.75$ (hare risk dominant) |
| Chicken: gain 1, crash 10 | $q^{*} = 0.1$; crash 1 % |
| Claim 40 % of 2.0 m, 60 % of 0.5 m, costs 0.15 m each | ZOPA 0.95 to 1.25 m; split 1.10 m |
| Car: 4,200 vs 5,000 KWD | ZOPA 800; split 4,600 |

## Say it well

- **Dilemma:** "Each of us is being rational, and together we're both losing. Let's change the rules."
- **Repetition:** "They'll play fair as long as the next project depends on this one."
- **Stag hunt:** "The problem isn't greed; nobody wants to commit first. Let's all sign on the same day."
- **Commitment:** "It's in the published conditions, so we can't move it, and that's why everyone takes it seriously."
- **Signal:** "Anyone can say they're the best. What would they put at risk to prove it?"
- **BATNA:** "Let's be honest about what we'll do if this doesn't work out; that's our real floor."
- **Outlet:** "If we corner them, they'll fight; if we give them a dignified exit, we'll finish the project."
`;

export default cheatSheet;
