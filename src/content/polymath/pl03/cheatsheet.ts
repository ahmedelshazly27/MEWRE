import { md } from "../../schema";

const cheatSheet = md`# PL03 How minds mislead: cheat sheet

## Conventions

- **Format per idea:** statement, origin, mechanism, evidence strength, limits, example, a sentence to say.
- **Evidence labels:** solid (replicated, robust), mixed (real but size or scope debated), contested (a large part may be artefact), misquoted (popular version differs from the source).
- **Numbers in examples:** project and ministry figures are illustrative; study figures are from the cited papers.

## Thinking fast and slow

- **System 1:** fast, automatic, effortless intuition. **System 2:** slow, effortful, lazy checker.
- **Labels:** Stanovich and West (2000); popularised by Kahneman, *Thinking, Fast and Slow* (2011). A metaphor, "characters", not brain regions.
- **WYSIATI:** "what you see is all there is"; System 1 does not ask what is missing.
- **Weak spot:** the priming studies in the book failed to replicate; Kahneman acknowledged it (2017).
- **Intuition is reliable** where there is expertise with fast, clear feedback; unreliable where feedback is slow or noisy.
- **Heuristic:** an easier question substituted for a hard one (attribute substitution). **Bias:** the predictable error.
- **Critique:** Gigerenzer's ecological rationality; simple rules can win in the right environment.

## The ideas at a glance

| Idea | Memorise | Origin | Evidence |
|---|---|---|---|
| **System 1 / 2** | Fast intuition, lazy checker | Stanovich and West 2000; Kahneman 2011 | Description solid; metaphor |
| **Anchoring** | First number pulls estimates | Tversky and Kahneman 1974 (25 % vs 45 %) | Solid (Many Labs 1) |
| **Availability** | Easy to recall feels frequent | Tversky and Kahneman 1973 (letter K) | Solid in direction |
| **Confirmation bias** | We seek what confirms | Wason 1960 (2-4-6); Nickerson 1998 | Solid; backfire effect weak |
| **Prospect theory** | Gains and losses from a reference point | Kahneman and Tversky 1979 | Solid as description |
| **Loss aversion** | Losses about twice as heavy | Tversky and Kahneman 1992 ($\lambda \approx 2.25$) | Direction solid, size contested |
| **Framing** | Same facts, opposite choices | Tversky and Kahneman 1981 (72 % vs 78 %) | Solid |
| **Sunk cost** | Spent money should not decide | Arkes and Blumer 1985; Staw 1976 | Solid in vignettes, mixed in field |
| **Hindsight bias** | "I knew it all along" | Fischhoff 1975 | Solid, modest size |
| **Fundamental attribution error** | Blame character, ignore situation | Ross 1977; Jones and Harris 1967 | Solid in the West, varies by culture |
| **Dunning-Kruger** | Low scorers overestimate rank most | Kruger and Dunning 1999 (12th vs 62nd) | Contested: regression to the mean |
| **Halo effect** | One trait colours all | Thorndike 1920; Nisbett and Wilson 1977 | Solid |
| **IKEA effect** | We overvalue what we built | Norton, Mochon and Ariely 2012 | Moderate; needs completion |
| **Endowment effect** (related) | Owning raises the selling price | Thaler 1980; Kahneman, Knetsch and Thaler 1990 | Mixed (Plott and Zeiler 2005) |

## Prospect theory numbers

| Quantity | Formula | Where |
|---|---|---|
| Value function | $v(x) = x^{0.88}$ for gains, $-2.25(-x)^{0.88}$ for losses | Lesson 2 |
| Expected value | $EV = \sum p_i x_i$ | Lesson 2 |
| Simplified prospect value | $V = \sum p_i\, v(x_i)$ | Lesson 2 |

- **Gain 100:** feels about 57.5. **Loss 100:** feels about -129.5.
- **50/50, +150 or -100:** $EV = +25$, $V \approx -23.6$: refused.
- **Breakeven win against a loss of 100:** about 251 (about 200 with linear value and $\lambda = 2$).

## Fourfold pattern

| | Gains | Losses |
|---|---|---|
| **High probability** | Risk averse (lock in) | Risk seeking (one more push) |
| **Low probability** | Risk seeking (lottery) | Risk averse (insurance) |

## Misquoted or overstated

- **Dunning-Kruger "Mount Stupid":** not in the paper; low scorers still rated themselves below high scorers.
- **Backfire effect:** mostly failed to replicate (Wood and Porter, 2019).
- **Loss aversion "exactly 2.25":** one 1992 estimate; typical values near 2, wide variation, weak for small routine stakes.
- **"Two brains":** System 1 and 2 are a metaphor.
- **Elderly-priming walk study:** failed to replicate (Doyen and colleagues, 2012).

## Procedures that work

| Bias | Procedure |
|---|---|
| **Anchoring** | Independent written estimates; reference-class counter-anchor |
| **Availability** | Ask for the base rate |
| **Framing, loss aversion** | Both frames, absolute numbers |
| **Sunk cost** | "Starting from zero today, would we choose this?" |
| **Confirmation** | Devil's advocate by role; "what would prove me wrong?" |
| **Hindsight, attribution** | Reconstruct information at the time; situation before person |
| **Halo** | One criterion at a time, with evidence, before overall impression |
| **IKEA, endowment** | Outside comparison; "would we buy it today?" |
| **Big commitments** | Premortem (Klein, 2007) and outside view (Kahneman and Lovallo, 1993) |

## Say it well

- **Anchoring:** "Before we discuss that figure, what did comparable projects actually take?"
- **Availability:** "That case is memorable, but is it typical?"
- **Framing:** "Let me put it both ways, so we decide on the facts, not the wording."
- **Sunk cost:** "What we've spent is spent. From today, which option gives us more for the next dinar?"
- **Confirmation:** "What would we expect to see if I'm wrong?"
- **Hindsight:** "Knowing how it ended, it looks obvious. What was on the table at the time?"
- **Attribution:** "Before we decide he's careless, what was his week like?"
- **Dunning-Kruger:** "Confidence and competence aren't the same thing, for any of us."
- **Halo:** "They do great work elsewhere. What have they shown for this criterion?"
- **IKEA:** "I'm proud of what we built, so let someone outside compare it fairly."
`;

export default cheatSheet;
