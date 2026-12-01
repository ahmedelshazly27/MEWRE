import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl16-l01",
  title: "Evolution by natural selection: how variation, inheritance and time build life",
  summary:
    "The puzzle of antibiotic resistance; Darwin and Wallace and the idea they reached separately; the three ingredients of natural selection and why it follows almost like arithmetic; how fast selection works, with real numbers; the evidence from finches, moths, bacteria in a flask and fossils; and the misconceptions people repeat (survival of the strongest, evolution with a goal, humans from chimpanzees).",
  minutes: 35,
  takeaway:
    "Wherever things vary, the variation is inherited, and some variants leave more copies than others, the population changes: natural selection needs no designer, no goal and no intention, only time.",
  apply:
    "Pick one process at work this week (a tender, a hiring round, a supplier list) and ask: what is being selected here, by what pressure, and what does that pressure reward that we did not intend? Write two lines on it.",
  objectives: [
    "You can state natural selection as three ingredients (variation, inheritance, differential reproduction) and explain why change follows from them.",
    "You can say who Darwin and Wallace were, what they each saw and why 1858 to 1859 is the anchor date.",
    "You can compute how many generations a small fitness advantage needs to spread, and explain why bacteria evolve resistance in years and humans change over millennia.",
    "You can correct the four common misconceptions and say what the strongest evidence is.",
  ],
  concepts: [
    { id: "pl16.natural-selection", name: "Natural selection", description: "When individuals vary, the variation is inherited, and some variants leave more offspring, those variants become more common over generations. Proposed independently by Charles Darwin and Alfred Russel Wallace (1858).", competency: "pl-science", related: ["pl16.fitness", "pl16.common-descent", "pl16.antibiotic-resistance"] },
    { id: "pl16.fitness", name: "Fitness (in biology)", description: "Reproductive success: how many copies of itself a variant leaves in the next generation, relative to others. Not strength, health or worth.", competency: "pl-science", related: ["pl16.natural-selection", "pl16.evolution-myths"] },
    { id: "pl16.common-descent", name: "Common descent", description: "All living things are related through shared ancestors; humans and chimpanzees share a common ancestor that lived roughly 6 to 7 million years ago, not a line from one to the other.", competency: "pl-science", related: ["pl16.natural-selection"] },
    { id: "pl16.antibiotic-resistance", name: "Antibiotic resistance", description: "Natural selection in real time: an antibiotic kills susceptible bacteria and leaves resistant variants to multiply, so a population becomes resistant within years.", competency: "pl-science", related: ["pl16.natural-selection", "pl16.germ-theory"] },
    { id: "pl16.evolution-myths", name: "Misconceptions about evolution", description: "Common errors: evolution has a goal; individuals evolve; fitness means strength; humans descend from chimpanzees; acquired traits are inherited (Lamarck); 'just a theory'.", competency: "pl-science", related: ["pl16.fitness", "pl16.common-descent"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The idea, the two men who found it, and why it works",
      blocks: [
        {
          kind: "md",
          md: md`### A puzzle to start

In the 1940s **penicillin** cured infections that had killed people for all of history. Within a few years, hospitals were finding bacteria it could no longer kill. Nobody designed those resistant bacteria. No bacterium "decided" to resist. So where did they come from, and why so fast?

The answer is the most important idea in biology. Hold the puzzle in mind; we come back to it with numbers.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Alexander Fleming, and what was penicillin?",
          md: md`**When and where:** London, 1928, ten years after the First World War, a war in which many soldiers died of infected wounds rather than of the wounds themselves. **Who:** Alexander Fleming (1881 to 1955), a Scottish bacteriologist at St Mary's Hospital. He noticed that a mould (*Penicillium*) on a forgotten culture plate had killed the bacteria around it. **What followed:** turning it into a medicine took a team at Oxford (Howard Florey, Ernst Chain and others) in the early 1940s, during the Second World War, when mass production began. **Why it matters here:** in his Nobel lecture in 1945, Fleming himself warned that using too little penicillin could let bacteria become resistant. He was describing natural selection.`,
        },
        {
          kind: "md",
          md: md`### The idea in one sentence

**Natural selection:** if individuals in a population **vary**, if that variation is **inherited**, and if some variants **leave more offspring** than others, then over generations the population changes towards the variants that reproduce best.

That is all. Three ingredients and time. The striking part is that no ingredient involves a goal, a plan or an intention. Change follows almost like arithmetic: a variant that leaves 1.1 copies for every 1 copy left by others must become more common, generation after generation, in the same way that money at 10 per cent interest must grow.

Two men reached this idea separately in the 1850s.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Charles Darwin?",
          md: md`**When and where:** Victorian Britain, the richest and most industrial country of the nineteenth century, with an empire and a navy that sent ships to map the world's coasts. **Who:** Charles Darwin (1809 to 1882), son of a wealthy doctor, who dropped medicine and trained for the Church but loved natural history. In 1831, aged 22, he joined the survey ship **HMS Beagle** for a five-year voyage round the world (1831 to 1836), including the **Galápagos Islands** off Ecuador in 1835, where neighbouring islands had similar but distinct birds and tortoises. **What happened:** back home, in 1838 he read **Thomas Malthus**, an English clergyman and economist whose 1798 essay argued that populations grow faster than food, so most offspring must die. Darwin saw that the survivors would not be random. He then spent twenty years gathering evidence, and published *On the Origin of Species* on 24 November 1859.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Alfred Russel Wallace?",
          md: md`**When and where:** the Malay Archipelago (today Indonesia and Malaysia), 1854 to 1862. **Who:** Alfred Russel Wallace (1823 to 1913), a British naturalist from a modest family who paid for his expeditions by collecting and selling specimens (birds, beetles, butterflies) to museums and collectors. **What happened:** in 1858, on the island of Ternate, by his own account while ill with fever, he worked out the same mechanism, also prompted by Malthus, and posted an essay to Darwin. Darwin was shocked. Friends arranged for both men's papers to be read together at the **Linnean Society** (London's leading scientific society for natural history) on 1 July 1858. **Why it matters:** the idea was "in the air"; two people with field experience and Malthus reached it independently. Wallace later also founded **biogeography**: the line between Asian and Australian animals in Indonesia is called the Wallace Line.`,
        },
        {
          kind: "timeline",
          title: "From Malthus to the Origin",
          events: [
            { year: 1798, label: "Malthus's Essay on Population", detail: "Populations outgrow food, so most offspring die young." },
            { year: 1809, label: "Lamarck's Philosophie zoologique", detail: "Proposes evolution through inherited use and disuse (the wrong mechanism). Darwin is born the same year." },
            { year: 1831, label: "Darwin sails on the Beagle", detail: "A five-year voyage; Galápagos in 1835." },
            { year: 1858, label: "Wallace's letter; joint reading", detail: "Linnean Society, London, 1 July 1858." },
            { year: 1859, label: "On the Origin of Species", detail: "Published 24 November 1859." },
            { year: 1871, label: "The Descent of Man", detail: "Darwin applies the idea to human origins." },
          ],
          caption: "Anchor date to remember: 1859, the Origin.",
        },
        {
          kind: "flow",
          title: "Why natural selection must happen",
          steps: [
            { label: "Variation", detail: "Individuals differ (beak size, resistance to a drug, speed)." },
            { label: "Inheritance", detail: "Offspring tend to resemble parents in those traits." },
            { label: "Overproduction", detail: "More are born than can survive or breed (Malthus)." },
            { label: "Differential reproduction", detail: "Some variants leave more offspring because of their traits." },
            { label: "Population changes", detail: "Those variants become more common, generation after generation." },
          ],
          caption: "No step needs a goal. Remove any one ingredient and evolution by selection stops.",
        },
        {
          kind: "explain",
          prompt: "Why does natural selection need inheritance? What would happen if the fastest gazelles survived better but their offspring were no faster than average?",
          answer: "Selection only changes a population if the trait that helped survival is passed on. If offspring of fast gazelles were average, each generation would start from scratch: survivors would be faster, but their children would not, so the population would never shift. Variation gives selection something to choose among; inheritance makes the choice accumulate.",
        },
        {
          kind: "md",
          md: md`### What fitness means (and does not)

In biology, **fitness** is reproductive success: how many copies of a variant appear in the next generation compared with others. It is not strength, health, intelligence or moral worth.

- A peacock's tail makes him easier for a predator to catch, yet it raises his fitness because females choose it (Darwin called this **sexual selection**).
- A bacterium that grows slowly but survives an antibiotic is "fitter" in a hospital and "less fit" outside one. **Fitness is always relative to an environment.**

The phrase **"survival of the fittest"** is not Darwin's. It came from the philosopher **Herbert Spencer** in 1864, and Darwin adopted it in later editions. It misleads because it suggests strength and because survival only counts if it leads to reproduction.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Herbert Spencer?",
          md: md`Herbert Spencer (1820 to 1903) was an English philosopher and writer, hugely famous in the late nineteenth century, who tried to build one theory of everything from biology to society. He coined "survival of the fittest" in *Principles of Biology* (1864). His ideas were later linked to **"Social Darwinism"**: the claim that poverty or conquest is natural and therefore right. Historians debate how far Spencer himself held that view, but the label matters here as a warning: what happens in nature is not a guide to what is good. That jump is the **is-ought** gap (pl10).`,
        },
        {
          kind: "md",
          md: md`### Evidence strength: solid

Natural selection and common descent are among the best-supported ideas in science. The evidence comes from several independent directions that agree:

| Line of evidence | What it shows |
|---|---|
| **Observed selection** | Finches on the Galápagos island of Daphne Major: after a drought in 1977 left mainly large, hard seeds, birds with deeper beaks survived better, and the next generation's beaks were measurably deeper (Peter and Rosemary Grant). |
| **Experiments** | Richard Lenski's flasks of *E. coli* bacteria, run since 1988: over tens of thousands of generations the populations adapted, and one evolved the ability to feed on citrate, a new trait (reported in 2008). |
| **Fossils** | Ordered layers of rock show simpler forms earlier and transitional forms (fish to four-legged animals, land mammals to whales) in the order the theory predicts. |
| **DNA** | The pattern of shared genetic code across all life matches a family tree; humans and chimpanzees share about 98 to 99 per cent of their DNA sequence. |
| **Resistance** | Bacteria resist antibiotics, insects resist pesticides, viruses escape vaccines, in the direction the pressure pushes. |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are the Grants, and what is Daphne Major?",
          md: md`Peter and Rosemary Grant are British-born biologists (Princeton University) who, from 1973, spent part of almost every year for about forty years on **Daphne Major**, a tiny volcanic island in the Galápagos. They caught, measured and ringed nearly every finch on it, so they could follow survival and breeding across generations. Their work, told for general readers in Jonathan Weiner's *The Beak of the Finch* (1994), is the classic case of **natural selection measured in the wild within a human lifetime**, in the same islands Darwin had visited 140 years earlier.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the Lenski experiment?",
          md: md`In 1988 the American biologist **Richard Lenski** (Michigan State University) started twelve identical populations of the bacterium *E. coli* in flasks, transferring a drop to fresh food every day and freezing samples every 500 generations as a "frozen fossil record". Because bacteria divide several times a day, the experiment has run for tens of thousands of generations. It lets scientists replay evolution from frozen samples, and it is the longest-running evolution experiment of its kind.`,
        },
        {
          kind: "explain",
          prompt: "Why is evolution regarded as solid when nobody watched a fish become a land animal?",
          answer: "Because several independent lines of evidence point to the same history: the order of fossils in rock, the family tree in DNA, the shared anatomy of living animals, and selection observed directly in finches, moths and bacteria. Each could in principle have contradicted the others; they do not. A theory supported by many independent, risky predictions is strong even for events no one saw, as a court can convict on fingerprints, DNA and records without an eyewitness.",
        },
        { kind: "sources", refs: ["pl16-r1", "pl16-r2"] },
      ],
    },
    {
      layer: "applied",
      title: "How fast selection works, with numbers",
      blocks: [
        {
          kind: "md",
          md: md`### The arithmetic of a small advantage

Suppose a variant leaves $(1+s)$ offspring for every 1 left by the rest, where $s$ is its **selection advantage** (0.01 means 1 per cent more). Its **odds** (variant copies per other copy) multiply by $(1+s)$ each generation, like compound interest:`,
        },
        { kind: "equation", formula: "pl16-selection-odds" },
        {
          kind: "chart",
          chart: "line",
          title: "A rare variant spreading (starts at 0.1 % of the population)",
          xKey: "gen",
          xLabel: "Generations",
          yLabel: "Share of population with the variant (%)",
          series: [
            { key: "s1", label: "1 % advantage" },
            { key: "s5", label: "5 % advantage" },
          ],
          data: [
            { gen: 0, s1: 0.1, s5: 0.1 },
            { gen: 100, s1: 0.3, s5: 11.6 },
            { gen: 200, s1: 0.7, s5: 94.5 },
            { gen: 300, s1: 1.9, s5: 100 },
            { gen: 400, s1: 5.1, s5: 100 },
            { gen: 500, s1: 12.6, s5: 100 },
            { gen: 600, s1: 28.1, s5: 100 },
            { gen: 700, s1: 51.4, s5: 100 },
            { gen: 800, s1: 74.1, s5: 100 },
            { gen: 900, s1: 88.6, s5: 100 },
            { gen: 1000, s1: 95.4, s5: 100 },
          ],
          caption: "Computed from the simple model above, not measured. The S-shape is the signature: invisible for a long time, then fast, then complete. A 1 % edge looks like nothing per generation and wins in about a thousand.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Why bacteria evolve in days and humans over millennia",
          given: md`A variant starts at odds 1 : 1,000 (0.1 per cent) and has a 1 per cent advantage ($s = 0.01$). How many generations until it is half the population (odds 1 : 1)? Then convert to time for bacteria (about 30 minutes per generation in ideal lab conditions) and for humans (about 25 years per generation).`,
          steps: [
            { md: md`**Set up:** $r_t = r_0(1+s)^t$, with $r_0 = 0.001$ and $r_t = 1$. So $(1.01)^t = 1000$.` },
            { md: md`**Take logs:** $t = \ln 1000 / \ln 1.01 = 6.908 / 0.00995 = 694$ generations.` },
            { md: md`**Bacteria:** $694 \times 0.5\ \text{h} = 347$ hours, about **14 days** in ideal conditions.` },
            { md: md`**Humans:** $694 \times 25\ \text{years} \approx 17{,}000$ years.` },
            { md: md`**Sanity check:** the chart's 1 per cent curve crosses 50 per cent just before generation 700. It agrees.` },
          ],
          result: md`The same rule, the same advantage, a thousandfold difference in clock time. This is why antibiotic resistance appears within years of a new drug, while human evolution is mostly invisible in recorded history. The puzzle from the start is solved: resistant variants already existed or arose by mutation, and the drug was the selection pressure.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: pesticide resistance in mosquitoes",
          given: md`A resistance gene variant starts at odds 1 : 10,000 in a mosquito population. Spraying gives it a 5 per cent advantage ($s = 0.05$). Assume about one generation a month.`,
          steps: [
            { md: md`Set $(1.05)^t = 10{,}000$, so $t = \ln 10{,}000 / \ln 1.05 = 9.210 / 0.0488$.` },
            { md: md`$t \approx 189$ generations.`, hidden: true, check: { prompt: "Generations to reach odds 1 : 1", answer: 189, unit: "generations", tolerance: { abs: 2 } } },
            { md: md`At one generation a month, that is $189/12$ years.` },
            { md: md`About **16 years**.`, hidden: true, check: { prompt: "Years until resistance is half the population", answer: 15.7, unit: "years", tolerance: { abs: 0.5 } } },
          ],
          result: md`Within the life of one spraying programme. This is why public health teams rotate insecticides and why farmers are told to vary pesticides: change the pressure before the variant wins.`,
        },
        {
          kind: "question",
          question: {
            id: "pl16-l01-p1",
            type: "mcq",
            prompt: "A patient stops a 10-day antibiotic course on day 4 because she feels better. Which explanation, in the language of natural selection, best describes the risk usually given for finishing courses as prescribed?",
            options: [
              "The bacteria learn to resist the drug during the four days",
              "The drug kills the most susceptible bacteria first, so stopping early leaves the less susceptible ones to multiply",
              "The patient's body becomes resistant to the antibiotic",
              "Stopping early causes new mutations directly",
            ],
            answer: 1,
            explanation: md`Selection acts on existing variation: the drug removes susceptible cells first, so a short exposure can leave the tougher ones. Bacteria do not "learn", and the patient does not become resistant; the bacteria do. (Medical advice on course length is changing for some infections; follow the prescriber. The selection logic is what matters here.)`,
            concepts: ["pl16.antibiotic-resistance", "pl16.natural-selection"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Misconceptions, using the idea well, and its limits",
      blocks: [
        {
          kind: "md",
          md: md`### Five things people get wrong

| Misconception | What is true |
|---|---|
| **"Evolution has a goal"** (towards complexity, towards humans) | Selection only favours what reproduces better **here and now**. Cave fish lose their eyes; parasites become simpler. |
| **"Individuals evolve"** | Individuals do not change their genes during life. **Populations** evolve as the mix of variants shifts across generations. |
| **"Fitness means strongest"** | Fitness means **leaves more copies**. A cooperative, small or slow variant can be the fittest. |
| **"Humans came from chimpanzees"** | Humans and chimpanzees are **cousins**: both descend from a common ancestor that lived roughly 6 to 7 million years ago (estimates vary). |
| **"It is just a theory"** | In science, a **theory** is a well-tested explanation (like the germ theory of disease), not a guess. |

### The non-example: Lamarck's giraffe

The French naturalist **Jean-Baptiste Lamarck** proposed in 1809 that animals pass on traits acquired during life: a giraffe stretches its neck, and its young are born with longer necks. That **looks** like evolution, but it is the wrong mechanism. A bodybuilder's children are not born muscular. Darwinian selection says giraffes with slightly longer necks (by inheritance, not effort) reached more food and left more young.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Lamarck?",
          md: md`Jean-Baptiste Lamarck (1744 to 1829) was a French naturalist at the Paris natural history museum in the years after the French Revolution. He was one of the first to argue clearly that species change over time, decades before Darwin, which was a bold claim then. His proposed mechanism, inheritance of acquired characteristics, turned out to be wrong for most traits. He deserves credit for the question even though he got the answer wrong. (Modern **epigenetics**, chemical marks on DNA, is sometimes sold as "Lamarck was right"; the effects across generations are limited and debated, see lesson 2.)`,
        },
        {
          kind: "callout",
          tone: "why",
          title: "Evolution and belief",
          md: md`Evolution is the scientific account of how life changed over time. People of faith relate to it in different ways: many religious believers and scholars, Muslim, Christian and Jewish, accept evolution wholly or partly and see no conflict with belief in a Creator; others accept it for plants and animals but not for human origins; others reject it. This module presents what the scientific evidence shows, and respects that questions of meaning and faith sit in a different domain. When it comes up at a diwaniya, describe the evidence and listen; you do not need to win a theology argument to explain biology well.`,
        },
        {
          kind: "md",
          md: md`### Selection in your world (an analogy, used carefully)

The **logic** of selection applies wherever three ingredients exist: variation, copying and differential success. Use it as an analogy, not as biology.

- **Ministry tenders:** if award goes always to the lowest price, the pool of bidders over years is **selected** for those who cut costs, including in quality and safety. Nobody plans it; the rule rewards it. (This connects to Goodhart's law in pl05.)
- **Startups:** markets select among business models; the survivors are not "the best ideas" but those that fit the current environment (funding, regulation, customers). When the environment shifts (interest rates rise), fitness changes.
- **Hospitals and farms in Kuwait and the Gulf:** antibiotic and pesticide resistance is the literal case: every use is a selection pressure.

**Say it well:** "Darwin's point was that you do not need a designer to get adaptation: you need variation, inheritance and some variants leaving more copies. Give it time and the population changes. You can see it in hospitals with antibiotic resistance."

### Limits

Natural selection is not the only force in evolution. **Genetic drift** (random changes in small populations), **mutation** and **migration** also change populations, and not every trait is an adaptation (some are by-products). And selection explains how life diversified; it does not by itself explain how life first began, which is an open research question.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "When you use evolution in conversation",
          md: md`- **Turning "natural" into "good".** Selection describes what spreads, not what is right. The Social Darwinism error is the is-ought gap.
- **Just-so stories.** "Men like red cars because hunters..." is easy to invent and hard to test. Ask what evidence would show it wrong.
- **Analogy as proof.** Markets and organisations select, but firms can copy ideas and change deliberately; biology cannot. Use the analogy for insight, not as a law.`,
        },
        { kind: "xref", to: "pl10.is-ought", note: "Hume's is-ought gap: why 'nature does it' does not make it right." },
        {
          kind: "feynman",
          prompt: "Explain to a curious 14-year-old relative, without jargon, how bacteria become resistant to antibiotics, and why this is the same process Darwin described.",
          keyPoints: [
            "Bacteria in an infection are not all identical; a few happen to be less affected by the drug (variation, from mutations).",
            "The antibiotic kills the susceptible ones and leaves the resistant ones.",
            "The survivors multiply and pass on the resistance to their offspring (inheritance).",
            "Bacteria reproduce very fast, so the change can happen in days or years.",
            "Nobody plans it and the bacteria do not try: it is variation plus inheritance plus differential survival, which is Darwin's natural selection.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl16-l01-p2",
            type: "short",
            prompt: md`Choose one process in your work (a procurement rule, a KPI, a hiring practice, a funding programme). In 100 to 150 words, describe it as a **selection** process: what varies, what gets copied or kept, what the pressure rewards, and one unintended trait it may be selecting for. End with one change that would shift the pressure.`,
            rubric: [
              "Names a specific, real process from his work or ventures.",
              "Identifies the variation (what differs between candidates, bidders or projects).",
              "Identifies what is kept or copied over time (who wins again, what gets repeated).",
              "Names the selection pressure and an unintended trait it rewards.",
              "Proposes one concrete change to the pressure.",
              "Treats the comparison as an analogy and does not claim it is biology.",
            ],
            modelAnswer: md`Process: annual award of O&M contracts for small solar installations, mainly on lowest price. **Variation:** bidders differ in price, crew training, spare-parts stock and honesty about plant condition. **Kept and copied:** winners gain references and win again; losers leave the market; other bidders imitate the winners' pricing. **Pressure:** lowest price at bid time. **Unintended trait selected:** thin maintenance (fewer site visits, cheaper parts), which shows up years later as lower output, not at award. Over five rounds the pool can drift towards bidders who are good at winning, not at maintaining. **Change:** score 30 per cent on verified performance (measured availability and performance ratio on previous contracts), so that the pressure rewards the trait we actually want. This is an analogy: firms can learn and change on purpose, which genes cannot.`,
            explanation: md`A good answer uses the three ingredients precisely and spots the gap between what the rule rewards and what you want, which is the practical value of thinking in selection terms.`,
            concepts: ["pl16.natural-selection", "pl16.fitness"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl16-r1", "pl16-r2"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl16-l01-q1",
      type: "multi",
      prompt: "Which three ingredients are together enough for natural selection to change a population? (Select three.)",
      options: [
        "Individuals vary in a trait",
        "The variation is inherited",
        "Individuals try to improve themselves",
        "Some variants leave more offspring than others",
        "A goal towards greater complexity",
      ],
      answer: [0, 1, 3],
      explanation: md`Variation, inheritance and differential reproduction. Effort and goals are not needed, which is the point of the idea.`,
      concepts: ["pl16.natural-selection"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl16-l01-q2",
      type: "numeric",
      prompt: md`A variant starts at odds 1 : 100 and has a 2 per cent advantage per generation ($s = 0.02$). About how many generations until its odds reach 1 : 1? Use $t = \ln(r_t/r_0)/\ln(1+s)$.`,
      answer: 233,
      tolerance: { abs: 3 },
      unit: "generations",
      explanation: md`$t = \ln 100 / \ln 1.02 = 4.605/0.0198 = 233$ generations.`,
      concepts: ["pl16.natural-selection"],
      difficulty: 2,
    },
    {
      id: "pl16-l01-q3",
      type: "mcq",
      prompt: "Which statement about humans and chimpanzees is accurate?",
      options: [
        "Humans evolved from modern chimpanzees about 100,000 years ago",
        "Humans and chimpanzees share a common ancestor that lived roughly 6 to 7 million years ago",
        "Chimpanzees are an earlier, less evolved stage of humans",
        "Humans and chimpanzees are unrelated, which is why their DNA differs",
      ],
      answer: 1,
      explanation: md`Cousins, not ancestor and descendant. Chimpanzees have been evolving for exactly as long as we have since the split. Estimates of the split vary, but roughly 6 to 7 million years is the usual figure.`,
      concepts: ["pl16.common-descent", "pl16.evolution-myths"],
      difficulty: 1,
    },
    {
      id: "pl16-l01-q4",
      type: "mcq",
      prompt: "A weightlifter's children are not born with bigger muscles. Which proposed mechanism of evolution does this example argue against?",
      options: [
        "Darwin's natural selection",
        "Lamarck's inheritance of acquired characteristics",
        "Genetic drift",
        "Sexual selection",
      ],
      answer: 1,
      explanation: md`Lamarck (1809) proposed that traits acquired during life are inherited. For most traits they are not; selection acts on inherited variation.`,
      concepts: ["pl16.evolution-myths"],
      difficulty: 1,
    },
    {
      id: "pl16-l01-q5",
      type: "order",
      prompt: "Put these events in order, oldest first.",
      items: [
        "Malthus publishes his essay on population",
        "Darwin sails on HMS Beagle",
        "Darwin's and Wallace's papers are read at the Linnean Society",
        "On the Origin of Species is published",
        "Fleming warns in his Nobel lecture that bacteria can become resistant to penicillin",
      ],
      explanation: md`1798, 1831, 1858, 1859, 1945. Malthus prompted both Darwin and Wallace.`,
      concepts: ["pl16.natural-selection", "pl16.antibiotic-resistance"],
      difficulty: 2,
    },
    {
      id: "pl16-l01-q6",
      type: "mcq",
      prompt: "In a hospital, a slow-growing bacterial strain that resists the main antibiotic outcompetes a fast-growing strain that does not. In biology, which strain is fitter there, and why?",
      options: [
        "The fast-growing strain, because it is stronger",
        "The resistant strain, because fitness is reproductive success in that environment",
        "Neither, fitness only applies to animals",
        "The fast-growing strain, because fitness is fixed regardless of environment",
      ],
      answer: 1,
      explanation: md`Fitness is relative to an environment. With the antibiotic present, the resistant strain leaves more descendants; outside the hospital the ranking may flip.`,
      concepts: ["pl16.fitness"],
      difficulty: 2,
    },
    {
      id: "pl16-l01-q7",
      type: "decision",
      prompt: md`At a dinner, someone says: "Evolution proves that the strong should win and the weak should not be helped, it is nature's law." Your best response?`,
      options: [
        { text: "Agree: that is what survival of the fittest means.", score: 0, feedback: "Fitness is reproductive success, not strength, and the claim jumps from what happens to what should happen." },
        { text: "Explain that fitness means leaving offspring, not strength, that cooperation is often favoured, and that what happens in nature does not tell us what is right (the is-ought gap).", score: 1, feedback: "Corrects both the biology and the logic, calmly." },
        { text: "Say evolution is only a theory anyway.", score: 0, feedback: "Wrong on the science, and it concedes the bad argument instead of answering it." },
      ],
      explanation: md`This is the Social Darwinism error: a misreading of fitness plus an is-ought jump.`,
      concepts: ["pl16.fitness", "pl16.evolution-myths"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl16-l01-f1", front: "Natural selection in one sentence", back: "If individuals vary, the variation is inherited, and some variants leave more offspring, those variants become more common over generations.", concepts: ["pl16.natural-selection"] },
    { id: "pl16-l01-f2", front: "Who proposed natural selection independently in 1858, alongside Darwin?", back: "Alfred Russel Wallace, a British naturalist working in the Malay Archipelago.", concepts: ["pl16.natural-selection"] },
    { id: "pl16-l01-f3", front: "Which 1798 book prompted both Darwin and Wallace towards natural selection?", back: "Thomas Malthus's Essay on the Principle of Population: more offspring are born than can survive.", concepts: ["pl16.natural-selection"] },
    { id: "pl16-l01-f4", front: "Fitness, in biology", back: "Reproductive success relative to others in a given environment; not strength or worth.", concepts: ["pl16.fitness"] },
    { id: "pl16-l01-f5", front: "Who coined 'survival of the fittest'?", back: "Herbert Spencer, an English philosopher, in 1864; Darwin adopted it later.", concepts: ["pl16.fitness"] },
    { id: "pl16-l01-f6", front: "Why does natural selection need inheritance?", back: "Without it, survivors' advantages are not passed on, so each generation starts again and the population never shifts.", concepts: ["pl16.natural-selection"] },
    { id: "pl16-l01-f7", front: "Why do bacteria evolve resistance in years while humans change over millennia, under the same selection rule?", back: "Generation time: about 30 minutes for bacteria in ideal conditions against about 25 years for humans.", concepts: ["pl16.natural-selection", "pl16.antibiotic-resistance"] },
    { id: "pl16-l01-f8", front: "Humans and chimpanzees: what is the relationship?", back: "Cousins: both descend from a common ancestor of roughly 6 to 7 million years ago.", concepts: ["pl16.common-descent"] },
    { id: "pl16-l01-f9", front: "Lamarck's giraffe: why is it a non-example of Darwinian evolution?", back: "It assumes traits acquired by effort are inherited; Darwinian selection acts on inherited variation that already exists.", concepts: ["pl16.evolution-myths"] },
    { id: "pl16-l01-f10", front: "Where in your ministry work could a selection pressure reward something unintended?", back: "For example, lowest-price awards selecting bidders who win tenders by thinning maintenance; reward verified performance to change the pressure.", concepts: ["pl16.natural-selection"] },
    { id: "pl16-l01-f11", front: "Natural selection: when is it NOT the explanation for a trait?", back: "When the trait arose by genetic drift (chance in small populations) or is a by-product of another adaptation.", concepts: ["pl16.natural-selection", "pl16.evolution-myths"] },
  ],
};

export default lesson;
