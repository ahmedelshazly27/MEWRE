import { md } from "../../schema";

const cheatSheet = md`# PL07 Systems, complexity and organisations: cheat sheet

## How to use these ideas

- **Story first, name second:** describe the loop or the bathtub in plain words; name the law once, if at all.
- **Structure before blame:** if everyone in a role produces the same result, look at the system.
- **Evidence labels:** solid, mixed, contested or metaphor. Say which when you use an idea.

## Loops, stocks and delays (lesson 1)

- **Reinforcing loop:** a change produces more of the same change; growth or collapse accelerates. Positive means same direction, not good.
- **Balancing loop:** closes the gap to a goal; find the real goal by watching what it corrects.
- **Stocks and flows (Meadows):** a stock changes only through inflow minus outflow; it changes slowly and acts as a buffer.
- **Delays:** a late signal in a balancing loop causes overshoot and oscillation (Forrester, the Beer Game, Sterman 1989). Count what is already in the pipeline.
- **Le Chatelier (1884):** chemistry; outside it, only an image for **policy resistance**.
- **Limits to growth (Senge's archetype):** every reinforcing loop meets a balancing limit, giving an S-curve.

## Complexity (lesson 2)

- **Emergence:** whole-system patterns nobody designed (Lewes 1875; Anderson 1972; Sugiyama 2008 traffic jam; Schelling 1971).
- **Gall's law (1975):** complex systems that work grew from simple systems that worked. Pilot first.
- **Chesterton's fence (1929):** find out why a rule exists before removing it; then remove or replace it.
- **Merton (1936):** ignorance, error, immediacy of interest, basic values, self-defeating prediction.
- **Murphy's law (about 1949, Edwards AFB, accounts differ):** with enough exposures rare errors happen; design them out.

## Networks and teams (lesson 3)

- **Network effects:** value per user rises with other users. Direct (phones) or indirect, two-sided (marketplaces). Test: what does user 1,001 add for user 1?
- **Metcalfe's law (about 1980, named 1993):** value $\propto n^2$. Contested: $n \log n$ (Briscoe, Odlyzko, Tilly 2006). A ceiling, not a forecast.
- **Conway's law (1968):** systems copy the organisation's communication structure. Put owners on interfaces.
- **Brooks's law (1975):** adding people to a late project makes it later: ramp-up, communication, indivisible tasks. Mixed evidence; true late and for coupled work.

## Organisations (lesson 4)

- **Peter principle (1969):** people rise to their level of incompetence. Some support (Benson, Li, Shue 2019). Fix: next-role skills, trials, dual ladders.
- **Law of triviality (Parkinson 1957):** time inversely proportional to stakes; "bikeshedding" (Kamp 1999). Order agendas by stakes, delegate trivia.
- **Requisite variety (Ashby 1956):** only variety can destroy variety. Attenuate inputs or amplify the regulator (Beer).
- **Leverage points (Meadows 1999):** parameters are weakest; information flows, rules, goals and paradigms are stronger.

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Stock after a period | $S_{t+\Delta t} = S_t + (F_{in} - F_{out})\Delta t$ | Backlogs, queues, reservoirs |
| Waiting time (Little) | $W = L/\lambda$ | Queue of 320 at 100 a month: 3.2 months |
| Doubling time | $t_d = \ln 2/\ln(1+r) \approx 70/r_{\%}$ | 7% a year: about 10 years |
| At least one failure | $P = 1-(1-p)^n$ | 0.1% risk, 2,000 times: about 86% |
| Pairwise links | $L = n(n-1)/2$ | 6 people: 15; 10: 45; 12: 66 |
| Network value | $n^2$ (Metcalfe) vs $n \log n$ | Doubling users: x4 vs about x2.2 |

## Evidence at a glance

| Idea | Status | Why |
|---|---|---|
| Loops, stocks and flows | Solid | Accounting and control theory |
| Delays and overshoot | Solid | Beer Game replicated widely; bullwhip effect |
| Le Chatelier outside chemistry | Metaphor | Use as image only |
| Emergence | Solid as description | "Strong emergence" debated in philosophy |
| Gall's law, Chesterton's fence | Heuristics | Anecdote and history, not measurement |
| Merton's consequences | Solid pattern | Many measured cases (induced demand) |
| Murphy's law | False literally, sound as design advice | Probability of many exposures |
| Metcalfe's law | Contested | Unequal link values |
| Conway's law | Reasonably solid | Mirroring studies, Microsoft study 2008 |
| Brooks's law | Mixed | Depends on timing and divisibility |
| Peter principle | Some support | Sales manager data, 2019 |
| Law of triviality | Anecdote | Plausible mechanism |
| Requisite variety | Solid in cybernetics | Analogy in management |
| Leverage points | Expert judgement | Meadows called it tentative |

## Say it well

- **Backlog:** "As long as more comes in than goes out, the pile grows; we have to change one of the two flows."
- **Delay:** "We have already ordered the fix; if we push again now, we will overshoot."
- **Chesterton:** "Before we drop this step, can we find out why it was added?"
- **Gall:** "Can we get a small version working first?"
- **Conway:** "The problems sit at the boundary between our teams; the teams need to talk more."
- **Brooks:** "At this stage, extra people will slow the current team down while they learn."
- **Triviality:** "Can we park the signboard and give the variation the time it needs?"
- **Leverage:** "Changing the number helps a little; changing who sees the information, or who decides, changes the behaviour."
`;

export default cheatSheet;
