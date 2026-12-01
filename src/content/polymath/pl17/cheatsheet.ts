import { md } from "../../schema";

const cheatSheet = md`# PL17 Mathematics as a way of thinking: cheat sheet

## Conventions

- **Evidence labels:** proved (mathematics), solid (well-established history or research), legend (a story, not history).
- **Numbers:** project, grid and money examples are **illustrative**; all arithmetic checked.

## Zero, place value and algebra

- **Place value:** a digit's value depends on its position; each place is worth ten times the next. Roman numerals are additive, so no column routine.
- **Zero:** placeholder first (Babylon, base 60, by about 300 BCE); a number with rules in **Brahmagupta**, India, **628**.
- **The route:** India, then Baghdad (late 8th to 9th century), then North Africa and al-Andalus, then Europe via **Fibonacci's Liber Abaci (1202)**, then printing.
- **Names:** Europeans say "Arabic numerals"; Arabic speakers call ١٢٣ "Hindi numerals". Historians say Hindu-Arabic.
- **Al-Khwarizmi:** Baghdad, under al-Ma'mun, about 820. His name gave **algorithm**; his book gave **algebra**.
- **Al-jabr:** restoring (move a subtracted term across). **Al-muqabala:** balancing (cancel like terms). Written in words; letters came with Viète (1591) and Descartes (1637).
- **Habit:** name the unknown, write the balance, solve, find the threshold where the decision flips.

## Growth and logarithms

- **Exponential growth:** multiply by the same factor each period; linear adds the same amount.
- **Rule of 70:** doubling time is about 70 divided by the percentage rate; works in reverse for halving (3 % inflation halves money's value in about 23 years).
- **Logarithm:** counts multiplications; turns "how long until?" into one division. Napier, 1614.
- **Ceiling:** real growth follows an S-curve (Verhulst, 1838). Malthus (1798) was right that growth ends, wrong about how.
- **Exponential growth bias:** people underestimate compounding (solid).
- **Log axis:** steady percentage growth is a straight line; bending flatter means the rate is falling.

## Proof and infinity

- **Proof versus evidence:** a proof holds in every case; evidence makes a claim more or less likely.
- **Counterexample:** one is enough. $n^2 + n + 41$ is prime for $n = 0$ to 39, but $n = 40$ gives $41^2$.
- **Euclid (about 300 BCE):** infinitely many primes; product of a finite list plus 1 has a prime factor not on the list. It need not be prime: $30{,}031 = 59\times509$.
- **Limits:** $1/2 + 1/4 + 1/8 + \dots = 1$ answers Zeno; $0.999\ldots = 1$. Cauchy, 1821.
- **Cantor (1874, 1891):** same size means pairable one to one. Whole numbers, evens and fractions are countable; real numbers are not (diagonal argument).
- **Gödel (1931):** a consistent formal system strong enough for arithmetic has unprovable truths and cannot prove its own consistency. Not a claim about law, minds or "knowing nothing".

## Statistics for thinking

- **Mean versus median:** the mean follows extremes; use the median for skewed data (incomes, delays, costs).
- **Spread:** report range or standard deviation; normal curve 68-95-99.7 %, but many real things are skewed or fat-tailed.
- **Sampling:** margin of error about $1/\sqrt{n}$; size cannot fix bias (Literary Digest, 1936).
- **Correlation:** $r$ from $-1$ to $+1$ measures straight-line fit; not cause; always plot (Anscombe, 1973).
- **Simpson's paradox:** subgroup trends can reverse when combined (kidney stones, 1986).

## Numbers to remember

| Item | Value |
|---|---|
| Al-Khwarizmi's example | $x^2 + 10x = 39$, so $x = 3$ |
| KWD 10,000 at 5 % for 30 years | about 43,219 (simple: 25,000) |
| 7 % a week for a year | about 34 times |
| Doubling at 4 % | rule 17.5, exact 17.7 years |
| Paper folded 42 times | about 440,000 km, beyond the Moon |
| Margin of error, n = 1,000 | about ±3 points |
| Anscombe's quartet | mean $x$ 9, mean $y$ 7.50, $r$ 0.816, $y = 3 + 0.5x$ |

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Completing the square | $x^2 + bx = c \Rightarrow (x + b/2)^2 = c + (b/2)^2$ | L01 |
| Compound growth | $V_n = V_0(1+r)^n$ | L02 |
| Doubling time | $T_2 = \ln 2/\ln(1+r) \approx 70/r_{\%}$ | L02 |
| Time to target | $n = \ln(V/V_0)/\ln(1+r)$ | L02 |
| Zeno's series | $\sum_{k=1}^{n} (1/2)^k = 1 - (1/2)^n$ | L03 |
| Mean | $\bar{x} = \frac{1}{n}\sum x_i$ | L04 |
| Margin of error | $\approx 1/\sqrt{n}$ (95 %, a percentage) | L04 |

## Four questions for any number

- **Which average?** Mean or median, and what does the distribution look like?
- **How spread out?** Range, standard deviation, the worst cases.
- **What sample?** How chosen, who did not reply?
- **Compared with what?** Could a third factor explain the difference?
`;

export default cheatSheet;
