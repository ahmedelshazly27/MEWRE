import { md } from "../../schema";

const cheatSheet = md`# PL09 People, influence and society: cheat sheet

## How to use this sheet

- **For each idea:** say the one-line statement, the origin, the evidence status and your "say it well" line out loud.
- **Evidence labels:** solid (replicated broadly), mixed (real but smaller or conditional), contested (debated), myth (popular story is wrong).
- **Rule:** story first, name second, never lecture.

## Cialdini's seven principles (Influence 1984; unity added 2016)

| Principle | One line | Classic evidence | Status |
|---|---|---|---|
| **Reciprocity** | We repay favours, gifts, concessions | Regan 1971; door-in-the-face, Cialdini et al. 1975 (about 17% to 50%) | Solid |
| **Commitment and consistency** | Active, public, voluntary stands drive later behaviour | Foot-in-the-door, Freedman and Fraser 1966 (about 17% to 76%); Burger 1999: smaller on average | Solid, smaller than headline |
| **Social proof** | Under uncertainty we copy similar others | Milgram, Bickman and Berkowitz 1969; hotel towels 2008 (about 35% to 44%) | Solid, specific messages mixed |
| **Authority** | We defer to experts and their symbols | Milgram 1963 (about 65% in one version) | Solid direction, details contested |
| **Liking** | Similarity, compliments, cooperation, familiarity | Zajonc 1968 mere exposure; Byrne similarity | Solid |
| **Scarcity** | Rare or dwindling seems more valuable | Worchel, Lee and Adewole 1975 cookies; Brehm 1966 reactance | Solid tendency |
| **Unity** | "One of us" beats "like us" | Pre-Suasion 2016; Tajfel social identity | Solid for in-group bias, technique newer |

- **Mechanism:** shortcuts ("click, whirr") that are usually right, which is why they can be exploited.
- **Honesty test:** is the lever true, and does the outcome serve them too?
- **Sequence for an ask:** relationship, give first, reduce doubt, small yes, real reason to act now.
- **Defence:** name the lever in your head; ask for deadlines and references in writing.
- **Benjamin Franklin effect:** someone who did you a favour likes you more (Franklin's borrowed book; Jecker and Landy 1969). Thinly tested: ask for advice, sparingly and sincerely.

## Groups, status and expectations

| Idea | Origin | Statement | Status | Key caveat |
|---|---|---|---|---|
| **Dunbar's number** | Robin Dunbar 1992, 1993 | About 150 stable relationships; layers 5, 15, 50, 150, 500, 1,500 | Contested | Lindenfors et al. 2021: intervals far too wide for one number |
| **Matthew effect** | Robert Merton 1968, Science | Advantage attracts advantage (credit, citations) | Solid | Not destiny; policy and quality break loops |
| **Pygmalion / Golem** | Rosenthal and Jacobson 1968; Babad, Inbar and Rosenthal 1982 | Expectations shape performance | Mixed | Real but small (Jussim and Harber 2005); largest early |
| **Maslow's hierarchy** | Abraham Maslow 1943 | Physiological, safety, belonging, esteem, self-actualisation | Weak (strict order) | Pyramid drawn later; Tay and Diener 2011: needs work in parallel |

- **Rosenthal's four channels:** climate, input, output, feedback.
- **Galatea effect:** your expectations of yourself.
- **Self-fulfilling prophecy:** Merton 1948.

## The crowd and the self

| Idea | Origin | Statement | Status | Key caveat |
|---|---|---|---|---|
| **Overton window** | Joseph Overton, Mackinac Center, 1990s (named 2003) | Range of policies politicians can support now | Descriptive heuristic | Does not predict how windows move |
| **Pluralistic ignorance** | Katz and Allport 1931; Prentice and Miller 1993 | All doubt privately, assume others agree | Solid | Sometimes silence is real agreement |
| **Bystander effect** | Darley and Latané 1968 (about 85% alone vs 31% with four others) | Each person helps less in a group | Solid in lab; popular story a myth | Genovese exaggerated (Manning et al. 2007); CCTV: someone intervenes in about 91% (Philpot et al. 2019/2020) |
| **Spotlight effect** | Gilovich, Medvec and Savitsky 2000 | Others notice you far less than you think | Solid | Less than you think, not nothing |

- **Illusion of transparency:** your nerves are less visible than they feel; knowing this improves talks (Savitsky and Gilovich 2003).
- **Emergency rule:** point at one person and give one job: "You, call 112."
- **Meeting rule:** run a round of risks and speak first.

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Dunbar regression | $\log_{10} N = 0.093 + 3.389\log_{10} C_R$ ($C_R = 4.1$ gives about 148) | Lesson 3 |
| Preferential attachment | $\Pi_i = k_i / \sum_j k_j$ | Lesson 3 |
| At least one acts | $P_{\text{any}} = 1 - (1-p)^n$ | Lesson 4 |

## Numbers to remember

| Number | Meaning |
|---|---|
| 1984, 2016 | Influence published; unity added in Pre-Suasion |
| 17% to 76% | Foot-in-the-door, Freedman and Fraser 1966 |
| 17% to 50% | Door-in-the-face, Cialdini et al. 1975 |
| About 150 | Dunbar's number (147.8 in 1993) |
| 1968 | Merton's Matthew effect; Pygmalion in the Classroom; Darley and Latané |
| 85% vs 31% | Helping alone vs with four others (seizure study) |
| About 91% | Real conflicts with at least one intervener (219 CCTV cases) |
| About 50% vs 23% | Predicted vs actual noticing (spotlight T-shirt) |
| 123 countries | Tay and Diener's Maslow test |

## Say it well (one line each)

- **Reciprocity:** "He gave us the data first, which is generous, and also why I am checking it twice."
- **Social proof:** "Others doing it is reassuring, but are their conditions like ours?"
- **Scarcity:** "If the deadline is real I understand; if not, I would rather give you a proper answer next week."
- **Dunbar:** "We can only really keep up with about a hundred and fifty people, though the exact number is argued about."
- **Matthew:** "Early wins compound, so the first pilot matters more than its size."
- **Pygmalion:** "My expectations tend to come true, so I set them deliberately."
- **Maslow:** "A useful list of needs; the pyramid is a later drawing and the order is not strict."
- **Bystander:** "The famous story is mostly a myth: someone usually helps. Still, point at one person."
- **Spotlight:** "People notice about half as much as we think."
`;

export default cheatSheet;
