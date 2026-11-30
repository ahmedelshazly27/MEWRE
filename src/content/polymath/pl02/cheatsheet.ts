import { md } from "../../schema";

const cheatSheet = md`# PL02 Probability, risk and decisions: cheat sheet

## Evidence and updating (lesson 1)

- **Base rate:** ask how common it is before you look at the evidence. Meehl and Rosen, 1955.
- **Bayes' theorem:** posterior odds = prior odds × likelihood ratio. Bayes, published by Price in 1763; Laplace from 1774.
- **Base-rate neglect:** judging by fit to a story, ignoring rarity. Kahneman and Tversky, 1973. Solid, but shrinks with counts.
- **Natural frequencies:** count out of 1,000. Gigerenzer and Hoffrage, 1995.
- **Prosecutor's fallacy:** P(evidence given innocent) is not P(innocent given evidence). Sally Clark, quashed 2003.

| Case | Base rate | Hits | False alarms | Real share of flags |
|---|---|---|---|---|
| Inverter detector (per 1,000) | 20 | 19 | 49 | 28 % |
| Invoice screen (per 20,000) | 100 | 90 | 597 | 13 % |
| Taxi cab (per 100) | 15 Blue | 12 | 17 | 41 % |
| Rare condition (per 100,000) | 100 | 99 | 999 | 9 % |

## Decisions and sizing (lesson 2)

- **Expected value:** sum of probability × outcome. Pascal and Fermat 1654, Huygens 1657.
- **St Petersburg paradox:** infinite expected value, small price. Nicolaus Bernoulli 1713; Daniel Bernoulli 1738: diminishing (log) utility.
- **Value of information:** worth paying only if a result could change the decision. Howard, 1966.
- **Kelly criterion:** stake edge over odds; use half or less. Kelly, Bell Labs, 1956; Thorp, 1962.
- **Rule of thumb:** a good bet can still be too big.

## Randomness and selection (lesson 3)

- **Law of large numbers:** averages converge; error falls like one over root n. Jacob Bernoulli, 1713; named by Poisson, 1837.
- **Law of small numbers:** small samples give the extremes. Tversky and Kahneman, 1971; hospital problem, 1974.
- **Gambler's fallacy:** no memory in independent events. Hot hand: contested since Miller and Sanjurjo, 2018.
- **Regression to the mean:** only the share r of an extreme persists. Galton, 1886; Kahneman's flight instructors.
- **Survivorship bias:** failures are invisible. Wald, Statistical Research Group, 1943. Red-dot image is modern; the dramatic meeting is undocumented.

## Tails and time (lesson 4)

- **Fat tails:** one extreme can dominate the total. Mandelbrot 1963 (cotton prices); Mediocristan vs Extremistan (Taleb).
- **Black swan:** outlier, extreme impact, hindsight explanation. Taleb 2007. The turkey: a clean record is weak evidence.
- **Lindy effect:** for non-perishables, expected remaining life grows with age. Goldman 1964; Taleb 2012. Mixed evidence.
- **Ergodicity:** crowd average is not your path. Peters 2019; contested as a critique of economics.
- **Fourth quadrant:** fat tails plus open-ended exposure: cut the exposure, do not trust the model.

| Move beyond | Normal | Fat-tailed (t, 3 df) |
|---|---|---|
| 3 sd | 1 in 370 | 1 in 72 |
| 4 sd | 1 in 15,800 | 1 in 160 |
| 5 sd | 1 in 1.7 million | 1 in 310 |

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Bayes (odds) | $O_{post} = O_{prior} \times P(E \mid H)/P(E \mid \neg H)$ | Lesson 1 |
| Expected value | $E[X] = \sum p_i x_i$ | Lesson 2 |
| EVPI | $\min_a E[C_a] - E[\min_a C_a]$ | Lesson 2 |
| Kelly fraction | $f^* = p - q/b$ | Lesson 2 |
| Growth rate | $g = p\ln(1+bf) + q\ln(1-f)$ | Lesson 2 |
| Standard error | $\sigma/\sqrt{n}$ | Lesson 3 |
| Regression prediction | $\hat y = \bar y + r(x - \bar x)$ | Lesson 3 |
| Time-average factor | $u^p d^{1-p}$ vs $pu + (1-p)d$ | Lesson 4 |
| Lindy | $E[T - t \mid T > t] = t/(\alpha - 1)$ | Lesson 4 |

## Numbers to remember

| Fact | Value |
|---|---|
| Half Kelly keeps | about 75 % of the growth |
| Twice Kelly gives | about zero growth |
| Peters' coin (+50 % / -40 %) | +5 % expected, -5.1 % per toss for one player |
| Halving the error needs | 4 times the data |
| Black Monday, 19 Oct 1987 | Dow fell 22.6 % in a day |

## Say it well

- **Base rates:** "Before we react, how common is this in general?"
- **Bayes:** "That makes it more likely, but from a low starting point."
- **Expected value:** "On average it pays; can we live with the bad case?"
- **Information:** "What result would make us choose differently?"
- **Sizing:** "I like the bet; I would just make it smaller."
- **Regression:** "Some of that was a good year."
- **Survivorship:** "We are only hearing from the ones who made it."
- **Black swans:** "I cannot predict the surprise, but I can make sure it does not sink us."
- **Ergodicity:** "On average it works, but I only get one path."
`;

export default cheatSheet;
