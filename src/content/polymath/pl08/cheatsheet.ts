import { md } from "../../schema";

const cheatSheet = md`# PL08 Science, evidence and argument: cheat sheet

## How science knows

- **Experimental method (Ibn al-Haytham):** test under controlled, repeatable conditions; doubt even admired authorities. *Kitab al-Manazir*, Cairo, c. 1011 to 1021. "First scientist" is an overstatement.
- **Falsifiability (Popper, 1934):** a claim is scientific only if some observation could show it false. Influential, contested as a full account of science.
- **Duhem-Quine (1906, 1951):** a hypothesis is tested with auxiliary assumptions; a failure says something in the bundle is wrong. Neptune (1846) vs Vulcan.
- **Paradigm shift (Kuhn, 1962):** normal science, anomalies, crisis, revolution. The phrase is overused in business.
- **Falsifiable claim pattern:** outcome + number + period + comparison, with the refuting result agreed in advance.

## Evidence

- **Correlation vs causation:** rivals are reverse causation, confounding and chance. Randomisation removes confounding.
- **Confounder:** affects both cause and effect (summer heat for ice cream and drownings).
- **Simpson's paradox:** subgroup trend reverses when pooled (kidney stones, Charig 1986: A better in both groups, worse overall).
- **Bradford Hill (1965):** strength, consistency, specificity, temporality (essential), gradient, plausibility, coherence, experiment, analogy.
- **Replication crisis:** OSC 2015, 97% of originals significant, 36% of replications; effects about half. Camerer 2018: 13 of 21.
- **Engines of false findings:** low power, publication bias, p-hacking. Fixes: pre-registration, large samples, replication.

| Prior true | Power | PPV at alpha 0.05 |
|---|---|---|
| 10% | 0.35 | 44% |
| 10% | 0.8 | 64% |
| 25% | 0.5 | 77% |
| 50% | 0.8 | 94% |

## Razors and burdens

| Rule | One line | Origin | Status |
|---|---|---|---|
| Occam's razor | Fewer assumptions, if fit is equal | Ockham, 14th c.; famous wording later (Punch, 1639) | Solid heuristic; misquoted as "simplest is true" |
| Hitchens's razor | Asserted without evidence, dismissed without evidence | Hitchens, 2003 and 2007 | Normative rule |
| Sagan standard | Extraordinary claims, extraordinary evidence | Sagan, *Cosmos*, 1980 (Truzzi 1978, Laplace, Hume) | Follows from Bayes |
| Brandolini's law | Refuting nonsense costs about 10x producing it | Brandolini, 2013 | Rule of thumb; direction supported |
| Sturgeon's law | 90% of everything is crud; judge by the best | Sturgeon, print 1958 | Rhetorical number |
| Hanlon's razor | Not malice if stupidity explains it | Hanlon, 1980 | Default, not a rule |

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| PPV of a significant finding | $\text{PPV} = \dfrac{(1-\beta)\pi}{(1-\beta)\pi + \alpha(1-\pi)}$ | Lesson 2 |
| Bayes, odds form | posterior odds = prior odds $\times$ LR | Lesson 3 |
| Odds to probability | $p = o/(1+o)$ | Lesson 3 |
| Chain of links | $P = p_1 p_2 \cdots p_n$ | Lesson 4 |

## Arguing well

- **Steelman (Rapoport's rules, Dennett 2013):** restate fairly, list agreements, say what you learned, then rebut.
- **Ad hominem:** attacks the person. Legitimate cousin: conflict of interest when you rely on testimony.
- **False dilemma:** two options presented as the only ones. Ask for the third.
- **Slippery slope:** links multiply ($0.7^5 \approx 17\%$). Ask which link you control.
- **Appeal to authority:** fallacious outside their field or against consensus; expert consensus is legitimate evidence.
- **Motte-and-bailey (Shackel, 2005):** bold claim, retreat to the modest one, return. Ask which version is claimed.
- **Fallacy fallacy:** a bad argument does not make the conclusion false.

## Say it well

| Situation | Line |
|---|---|
| Before a test | "What result would make us say it did not work?" |
| A correlation | "Could it be that the newer houses got the meters first?" |
| A striking study | "Has anyone replicated it with a bigger sample?" |
| An extraordinary claim | "That would be huge, so I'd want an independent test." |
| Before disagreeing | "Let me check I have your point right..." |
| A false choice | "Are those the only two options?" |
`;

export default cheatSheet;
