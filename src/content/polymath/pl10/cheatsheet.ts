import { md } from "../../schema";

const cheatSheet = md`# PL10 Philosophy and wisdom traditions: cheat sheet

## How to use an idea

- **Story first, name second:** describe the situation, then mention the thinker lightly if it helps.
- **Say the limit:** one sentence on where the idea does not apply makes you credible, not weaker.
- **Similarity is not influence:** "al-Ghazali made a similar argument centuries earlier", not "Descartes copied him".
- **Check quotes:** many famous lines are paraphrases (Durant on Aristotle; "I know that I know nothing").

## Stoicism and Socrates (lesson 1)

| Idea | One line | Source | Evidence |
|---|---|---|---|
| Dichotomy of control | Some things are up to us (judgements, intentions), others not (body, property, reputation, office) | Epictetus, Enchiridion 1 | Mixed, indirect |
| Judgements, not events | We are upset by our judgements about things | Enchiridion 5 | Solid indirectly (CBT) |
| Obstacle is the way | What stands in the way becomes the way | Marcus Aurelius, Meditations 5.20 | A stance, not a finding |
| Premeditatio malorum | Rehearse what could go wrong, then stop | Cicero, Tusc. 3; Seneca, Letter 91 | Mixed (pre-mortem works) |
| Socratic method | Define, draw consequences, counterexample, refine | Plato's dialogues | Solid as a teaching tool |
| Socratic ignorance | Do not think you know what you do not | Plato, Apology 21d | Consistent with humility research |

- **Trichotomy (Irvine, 2009):** for things you partly control, set internal goals (prepare well), not outcome goals.
- **Adab with elders:** restate first, ask one or two questions, let them refine their own view.

## Aristotle and Confucius (lesson 2)

| Domain | Deficiency | Mean | Excess |
|---|---|---|---|
| Danger | Cowardice | Courage | Rashness |
| Money | Meanness | Liberality | Prodigality |
| Anger | Inirascibility | Good temper | Irascibility |
| Self-presentation | Mock modesty | Truthfulness | Boastfulness |
| Humour | Boorishness | Wit | Buffoonery |

- **Golden mean (NE II.6):** the right amount relative to us, not the midpoint (Milo: 10 too much, 2 too little, 6 not for all).
- **No mean:** theft, adultery, murder; spite, shamelessness, envy.
- **Phronesis:** practical wisdom finds the mean in the case at hand.
- **Habit (NE II.1):** we become just by doing just acts. "We are what we repeatedly do" is Durant (1926).
- **Rectification of names (Analects 13.3):** wrong names, then wrong speech, then failed affairs. In a report: one checkable meaning per key word.
- **Inverted U:** assertiveness and leadership (Ames and Flynn, 2007); "too much of a good thing" (Grant and Schwartz, 2011).

## Al-Ghazali, Ibn Rushd, Ibn Khaldun (lesson 3)

| Thinker | Dates | Key idea | Book |
|---|---|---|---|
| Al-Ghazali | 1058 to 1111 | Doubt of senses and reason; cured by a light, not proof | al-Munqidh min al-Dalal |
| Al-Ghazali | | Causation is habitual connection (fire and cotton) | Tahafut al-Falasifa, 17th discussion |
| Ibn Rushd | 1126 to 1198 | Truth does not contradict truth; interpret (ta'wil) | Fasl al-Maqal; Tahafut al-Tahafut |
| Ibn Khaldun | 1332 to 1406 | Asabiyyah; three-generation cycle; tax curve | Muqaddimah (1377) |

- **Asabiyyah (العصبية):** cohesion from kinship and shared hardship (badawa); eroded by luxury and paid loyalty (hadara).
- **Dynasty lifespan:** three generations of about 40 years, about **120 years**.
- **Five stages:** victory, sole control, leisure, contentment and imitation, waste.
- **Taxes:** low rates early, large revenue; high rates late, small revenue (Laffer credited him).
- **Myths to correct:** al-Ghazali did not end science in Islam; no proven influence on Descartes or Hume.

## Ethics and uncertainty (lesson 4)

| Idea | One line | Source |
|---|---|---|
| Is-ought gap | No ought from facts alone | Hume, Treatise III.I.I (1739 to 1740) |
| Categorical imperative | Universalise your maxim; never use people merely as means | Kant, Groundwork (1785) |
| Utilitarianism | Maximise total well-being, all count equally | Bentham (1789), Mill (1861) |
| Trolley problem | Most switch, few push: means vs side effect | Foot (1967), Thomson (1976, 1985) |
| Antifragility | Gains from disorder: convex payoff | Taleb (2012) |
| Pascal's wager | Infinite reward times any probability dominates | Pascal, Pensées (1670) |

| Quantity | Formula | Where |
|---|---|---|
| Utilitarian total | $W(a) = \sum_i u_i(a)$ | Lesson 4 |
| Jensen (convex $f$) | $\mathbb{E}[f(X)] \ge f(\mathbb{E}[X])$ | Lesson 4 |
| Expected value | $\mathbb{E}[U(a)] = \sum_s p_s U(a,s)$ | Lesson 4 |

- **Convexity check:** $X$ = 0 or 4 equally, $f = x^2$: $\mathbb{E}[f] = 8 > f(2) = 4$.
- **Barbell:** safe core plus small capped bets; avoid the fragile middle.
- **Pascal's objections:** many gods; belief is not chosen; infinite values (Pascal's mugging).

## Four questions for a hard decision

1. **Hume:** what are the facts, and what value am I adding?
2. **Kant:** would I accept everyone doing this? Am I using anyone merely as a means?
3. **Mill:** who gains and loses, how much, how sure?
4. **Taleb:** is my downside capped and my upside open?

## Say it well

- **Control:** "I cannot control when the committee meets, but I can make our file the easiest one to approve."
- **Socratic:** "When you say it does not work, do you mean it produces less or that it does not pay back?"
- **Mean:** "Firm with the contractor, not harsh."
- **Names:** "Before we argue, can we agree what we mean by complete?"
- **Asabiyyah:** "We won on cohesion; the risk is that success makes us comfortable."
- **Is-ought:** "I agree with the facts; we disagree about what we are optimising for."
- **Antifragile:** "Three small pilots rather than one big bet."
`;

export default cheatSheet;
