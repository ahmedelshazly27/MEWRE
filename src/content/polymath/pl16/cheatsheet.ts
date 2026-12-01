import { md } from "../../schema";

const cheatSheet = md`# PL16 Life, evolution and the brain: cheat sheet

## Conventions

- **Evidence labels:** solid (many independent lines agree), contested (serious researchers disagree), myth (popular claim the evidence does not support).
- **Numbers:** research figures are as usually reported; check the source before quoting exact values. Workplace examples are illustrative.

## Evolution by natural selection (lesson 1)

- **Natural selection:** variation + inheritance + differential reproduction = a population that changes over generations. No goal, no designer, no effort needed.
- **Who and when:** Charles Darwin (Beagle voyage 1831 to 1836; *Origin*, 1859) and Alfred Russel Wallace (Malay Archipelago; letter of 1858), both prompted by Malthus (1798). Joint reading at the Linnean Society, 1 July 1858.
- **Fitness:** reproductive success relative to others in an environment; not strength.
- **"Survival of the fittest":** Herbert Spencer, 1864; misleading.
- **Common descent:** humans and chimpanzees share an ancestor of roughly 6 to 7 million years ago; cousins, not descendants.
- **Evidence (solid):** Grants' finches (Daphne Major, 1977 drought), Lenski's *E. coli* (since 1988), fossil order, shared DNA code, resistance.
- **Non-example:** Lamarck's giraffe (inheritance of acquired traits).
- **Limits:** drift, mutation and migration also change populations; not every trait is an adaptation; the origin of life is a separate open question.
- **Misuse:** Social Darwinism, an is-ought jump (pl10).

## DNA and genes (lesson 2)

- **Mendel (Brno, published 1866; rediscovered 1900):** genes come in pairs, one from each parent, and do not blend; Rr × Rr gives 3 : 1 (his count 5,474 : 1,850 = 2.96 : 1).
- **Double helix (1953):** Watson and Crick's model, built with Rosalind Franklin's X-ray data (Photo 51, with Gosling, 1952), shown to Watson by Wilkins without her knowledge. Nobel 1962 to Watson, Crick, Wilkins; Franklin died in 1958.
- **Base pairing:** A with T, G with C; each strand is a template for the other.
- **Central dogma:** DNA, then RNA (transcription), then protein (translation); codons of 3 bases, 64 codons, 20 amino acids.
- **Genome:** about 3 billion base pairs per set; about 20,000 protein-coding genes; coding DNA about 1 to 2 %. Human Genome Project 1990 to 2003; CRISPR 2012.
- **Two carriers of a recessive condition:** 1 in 4 per child affected; an unaffected child is a carrier with probability 2/3.
- **Heritability:** share of variation in a population and environment, not of one person; height is about 0.8 heritable and still rose with nutrition.
- **PKU:** genetic disease prevented by diet; "genetic" does not mean "fixed".

## Germs, vaccines and the fair test (lesson 3)

| Person | Where, when | What |
|---|---|---|
| **James Lind** | Royal Navy, 1747 | Compared six scurvy treatments in pairs; citrus won |
| **Edward Jenner** | Gloucestershire, 1796 | Cowpox protects against smallpox; first vaccine |
| **Ignaz Semmelweis** | Vienna, 1847 | Handwashing cut childbed fever deaths (First Clinic about 11 % in 1846 to about 1 % in 1848); rejected |
| **Louis Pasteur** | France, 1859 to 1885 | Microbes come from microbes; pasteurisation; rabies vaccine |
| **Robert Koch** | Germany, 1876 to 1882 | Specific bacteria cause anthrax and tuberculosis |
| **Austin Bradford Hill** | Britain, 1948 | Randomised streptomycin trial for tuberculosis |

- **Smallpox:** variolation in China, India and the Ottoman Empire before Jenner; ring vaccination; last natural case Somalia 1977; declared eradicated 1980.
- **RCT steps:** define the question, randomise, blind, follow both groups, compare.
- **Why randomise:** balances unknown confounders and stops steering.
- **MMR and autism:** 1998 study of 12 children, retracted 2010; about 650,000 Danish children, no link (2019).
- **Always report both:** relative risk reduction and absolute risk reduction.

## The brain (lesson 4)

- **Size and power:** about 86 billion neurons; about 100 trillion synapses; 2 % of body weight, 20 % of resting energy, about 20 W.
- **Neuron signal:** all-or-none action potential; chemical transmission at synapses; 1 to about 100 m/s.
- **Neuron doctrine:** Cajal, using Golgi's stain; shared Nobel 1906.
- **Plasticity:** Hebb (1949), "fire together, wire together"; long-term potentiation (1973); London taxi drivers' hippocampus (Maguire, 2000).
- **Memory systems:** H.M. (1953 surgery; Brenda Milner): declarative needs the hippocampus, procedural does not.
- **Reconstructive memory:** Loftus and Palmer (1974): "smashed" against "hit" changed speed estimates and created false broken glass.
- **Sleep:** about 90-minute cycles of non-REM and REM (REM found 1953); consolidates memory; about 17 h awake impairs like 0.05 % blood alcohol; adults 7 h or more.
- **Contested:** adult human neurogenesis; the glymphatic "brain washing" in humans.

| Neuromyth | Truth |
|---|---|
| **10 % of the brain** | All of it is used; an idle organ would waste energy |
| **Left-brained or right-brained people** | Some lateralisation (language mostly left); no personality types |
| **Learning styles** | No good evidence that matching teaching to a style helps |
| **Brain-training games** | Improve the games, little transfer |

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| **Spread of a favoured variant** | $r_t = r_0(1+s)^t$, $t = \ln(r_t/r_0)/\ln(1+s)$ | Lesson 1 |
| **Heritability** | $H^2 = V_G/V_P$ | Lesson 2 |
| **Vaccine efficacy** | $VE = 1 - ARV/ARU$ | Lesson 3 |
| **Herd immunity threshold** | $p_c = 1 - 1/R_0$ | Lesson 3 |

## Say it well

- **Evolution:** "You do not need a designer to get adaptation: variation, inheritance and some variants leaving more copies, given time. Antibiotic resistance is the live example."
- **Genes:** "Genes are units that do not blend, but most traits are many genes plus environment. PKU is a genetic disease a diet prevents."
- **Medicine:** "Medicine became reliable when it started comparing groups fairly. Always ask: compared with what?"
- **Brain:** "The brain rewires with practice, but specifically. The left-brain right-brain personality thing is a myth."
`;

export default cheatSheet;
