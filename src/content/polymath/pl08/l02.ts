import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl08-l02",
  title: "Evidence: correlation, confounders and the replication crisis",
  summary:
    "Why two things moving together is not proof that one causes the other, how a hidden third factor (a confounder) can even reverse a conclusion (Simpson's paradox), how epidemiologists judge causation without experiments (Bradford Hill), and why many published findings fail to replicate: low power, publication bias and p-hacking, with Ioannidis's arithmetic.",
  minutes: 50,
  takeaway:
    "When two things move together, ask what else could explain it (a confounder, reverse causation or chance), and treat one significant study of a surprising idea as a hint until it replicates.",
  apply:
    "This week, take one chart or statistic from a report, a meeting or a WhatsApp forward and write the three rival explanations next to it (confounder, reverse causation, chance), then ask its author the one question that would tell them apart.",
  objectives: [
    "You can explain correlation vs causation and name the three alternatives: confounding, reverse causation and chance.",
    "You can compute success rates by group and recognise Simpson's paradox.",
    "You can list several of the Bradford Hill considerations for judging causation from observational data.",
    "You can state the main replication results (Open Science Collaboration 2015) and compute the positive predictive value of a significant finding.",
  ],
  concepts: [
    { id: "pl08.correlation-causation", name: "Correlation vs causation", description: "Two variables that move together may be linked by a common cause (confounder), by causation running the other way, or by chance; only some designs separate these.", competency: "pl-science", related: ["pl08.confounder", "pl08.bradford-hill"] },
    { id: "pl08.confounder", name: "Confounder and Simpson's paradox", description: "A third variable that affects both the supposed cause and the effect; when groups differ in it, a pooled comparison can show the opposite of every subgroup (Simpson's paradox).", competency: "pl-science", related: ["pl08.correlation-causation"] },
    { id: "pl08.bradford-hill", name: "Bradford Hill considerations", description: "Nine viewpoints (strength, consistency, specificity, temporality, gradient, plausibility, coherence, experiment, analogy) for judging whether an association is causal (Hill, 1965).", competency: "pl-science", related: ["pl08.correlation-causation"] },
    { id: "pl08.replication-crisis", name: "Replication crisis", description: "The discovery, from about 2011, that many published findings, especially in psychology and biomedicine, do not hold up when repeated, because of low power, publication bias and flexible analysis.", competency: "pl-science", related: ["pl08.ppv"] },
    { id: "pl08.ppv", name: "Positive predictive value of a finding", description: "The probability that a statistically significant result reflects a true effect; it depends on the prior share of true hypotheses, study power and the significance threshold (Ioannidis, 2005).", competency: "pl-science", related: ["pl08.replication-crisis"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From association to cause, and why findings fail",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every week someone shows you a chart where two lines move together: districts with new meters use less power, plants with a certain inverter have fewer faults, people who drink coffee live longer. Ministers and investors act on such charts. Knowing the three other explanations, and knowing that even peer-reviewed findings often fail to replicate, lets you ask the one or two questions that stop an expensive mistake, and lets you talk about health headlines at a family gathering without being either gullible or dismissive.`,
        },
        {
          kind: "timeline",
          title: "From correlation to the replication crisis",
          events: [
            { year: 1888, label: "Galton measures correlation", detail: "Victorian Britain: the first statistics of things that move together." },
            { year: 1948, label: "First modern randomised trial", detail: "Streptomycin for tuberculosis, designed by Austin Bradford Hill." },
            { year: 1950, label: "Doll and Hill link smoking to lung cancer", detail: "Observational studies in British hospitals." },
            { year: 1951, label: "Simpson's paper on reversals", detail: "Pooled data can point the opposite way from every subgroup." },
            { year: 1965, label: "Hill's considerations for causation", detail: "How to judge cause without an experiment." },
            { year: 1986, label: "Kidney-stone study (Charig)", detail: "The classic medical Simpson's paradox." },
            { year: 2005, label: "Ioannidis: why most findings are false", detail: "The arithmetic of false positives." },
            { year: 2011, label: "Psychology's crisis of confidence", detail: "Bem's precognition paper and 'false-positive psychology'." },
            { year: 2015, label: "Open Science Collaboration", detail: "Only 36 of 100 psychology findings replicated significantly." },
          ],
          caption: "The tools for reading evidence are older than the discovery of how often published evidence fails.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Galton and Pearson?",
          md: md`**Francis Galton** (1822 to 1911) was a wealthy Victorian scientist and explorer, a half-cousin of Charles Darwin, working in Britain at the height of its empire. Fascinated by heredity, he measured the heights of thousands of parents and children and in 1888 described **correlation**, a way to measure how strongly two quantities move together. His student **Karl Pearson** (1857 to 1936) turned it into the formula still used today and in 1911 founded the world's first university department of statistics, at University College London. Both men also promoted **eugenics** (a word Galton coined), the idea of improving people by controlling who has children; it was later used to justify forced sterilisations and is now discredited. Their statistics outlived their politics.`,
        },
        {
          kind: "md",
          md: md`### 1. Correlation is not causation

**Statement to memorise:** when A and B move together, A may cause B, B may cause A, a third factor may cause both, or it may be chance.

- **Origin:** Francis Galton and Karl Pearson developed the statistics of correlation in the 1880s and 1890s; Pearson wrote about **spurious correlation** in 1897. The slogan itself is folk wisdom with no single author.
- **Why it holds:** correlation measures co-movement, nothing more. The data alone cannot tell the direction of influence or rule out a common cause. A **randomised controlled trial** (RCT) solves this by making the groups equal on average in everything except the treatment.
- **Evidence strength:** **solid**, and one of the most useful ideas in this track. The misuse is the opposite one: "correlation is not causation" used to dismiss strong observational evidence (smoking and lung cancer was established mostly from observational studies).
- **Limits:** correlation is often the **first clue** to causation; the question is what else you need. See Bradford Hill below.
- **Example:** ice-cream sales and drownings rise together; summer heat drives both. At the ministry: districts with smart meters use less electricity, but if the meters went first to newer, better-insulated houses, house age is a common cause.
- **Say it well:** "They move together, but before we credit the meters, could it be that the newer houses got them first?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What are Science, Nature, the BMJ and peer review?",
          md: md`Scientists publish results as papers in **journals**. A few general journals carry special prestige: **Nature** (London, since 1869) and **Science** (United States, since 1880). In medicine, the **BMJ** (British Medical Journal, 1840) and **The Lancet** (London, 1823) are among the most respected. Before a paper is published, the editor normally sends it to independent experts for **peer review**, a practice that became standard in the second half of the twentieth century. Reviewers check whether the methods and reasoning look sound; they do **not** repeat the experiment. So "published in a top journal" means "passed expert reading", not "proven". That gap is exactly what the replication crisis exposed.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Yule and Simpson, and what was the kidney-stone study?",
          md: md`**George Udny Yule** (1871 to 1951) was a British statistician who began as Karl Pearson's assistant; in 1903 he showed that combining groups could create misleading associations. **Edward Simpson** (1922 to 2019) had worked as a young man at **Bletchley Park**, Britain's secret codebreaking centre during the Second World War; in 1951 he published a short paper analysing the reversal, and in 1972 another statistician, Colin Blyth, attached Simpson's name to it. The famous medical example comes from a 1986 *BMJ* paper by a team of British surgeons led by C. R. Charig, comparing open surgery for kidney stones with **percutaneous nephrolithotomy**, a then new keyhole technique that removes the stone through a small cut in the back.`,
        },
        {
          kind: "md",
          md: md`### 2. Confounders and Simpson's paradox

**Statement to memorise:** a confounder affects both the cause and the effect; if the groups differ on it, the pooled numbers can point the opposite way from every subgroup.

- **Origin:** G. Udny Yule described the effect in 1903; Edward Simpson analysed it in 1951, and the name "Simpson's paradox" came later (Colin Blyth, 1972). A famous medical example is Charig and colleagues' 1986 study of kidney-stone treatments in the *BMJ*.
- **Why it holds:** an overall rate is a **weighted average** of subgroup rates. If one treatment is given mostly to the hard cases, its overall rate is dragged down even if it is better in each group.
- **Evidence strength:** **solid**, pure arithmetic. The hard part is knowing which variable to split by: that needs a causal story, not just more slicing.
- **Limits:** you cannot fix confounding by splitting on every variable; splitting on a variable that is itself caused by the treatment (a mediator) can create bias.
- **Example:** see the kidney-stone worked example below.
- **Say it well:** "The total looks worse, but they got the harder cases; let's compare like with like."`,
        },
        {
          kind: "explain",
          prompt: "Treatment A beat treatment B for small stones and for large stones, yet lost overall. How is that possible, and what single question would have exposed it?",
          answer: "An overall success rate is a weighted average of the subgroup rates, and the weights are how many patients of each kind a treatment received. A was given mostly to large stones, the hard cases, so its average is pulled down even though it wins in each group. The question that exposes it is: what decided who got which treatment? If the answer is something that also affects the outcome, such as stone size, compare like with like.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Doll and Hill, and why was smoking so hard to prove?",
          md: md`In the first half of the twentieth century, deaths from lung cancer in Britain rose steeply, and most adult men smoked. **Austin Bradford Hill** (1897 to 1991), a statistician at the London School of Hygiene and Tropical Medicine, had designed the 1948 trial of the antibiotic streptomycin for tuberculosis, usually called the first modern **randomised controlled trial**. With the doctor **Richard Doll** (1912 to 2005) he compared lung-cancer patients with other patients in London hospitals (1950), then followed tens of thousands of British doctors for decades. Nobody could randomly assign people to smoke, so critics, including the great statistician Ronald Fisher, argued that a hidden factor such as a gene might cause both smoking and cancer. Hill's 1965 considerations were in part an answer: how to judge cause when you cannot experiment.`,
        },
        {
          kind: "md",
          md: md`### 3. The Bradford Hill considerations

**Statement to memorise:** when you cannot experiment, judge causation by strength, consistency, specificity, temporality, gradient, plausibility, coherence, experiment and analogy.

- **Origin:** Sir Austin Bradford Hill, "The Environment and Disease: Association or Causation?", *Proceedings of the Royal Society of Medicine*, 1965. With Richard Doll he had shown the smoking and lung-cancer link from 1950 onwards.
- **Why it holds:** each consideration makes a non-causal explanation harder to maintain. A strong, repeated association that follows the exposure in time and rises with the dose is hard to explain by a single confounder.
- **Evidence strength:** **solid as a guide**, widely used in epidemiology. Hill himself said they are not a checklist and none is required; only **temporality** (cause before effect) is essential.
- **Limits:** they help judgement; they do not compute a probability. Plausibility depends on current knowledge, which can be wrong.
- **Example:** smoking: a large relative risk, found in many countries, with a dose-response (more cigarettes, more cancer), exposure before disease, and supporting laboratory evidence.
- **Say it well:** "Do we see it in more than one dataset, and does more of it give more of the effect? Those two would convince me more."`,
        },
        {
          kind: "explain",
          prompt: "Why did Hill treat temporality (the cause comes before the effect) as essential, but not specificity or plausibility?",
          answer: "If the supposed effect appears before the supposed cause, the cause cannot have produced it, so without temporality there is nothing to judge. The other considerations only make a causal story more or less convincing: smoking causes several diseases, so it fails specificity, yet it is clearly a cause; and plausibility depends on what biology knows at the time, which can be incomplete. That is why Hill called them viewpoints for judgement, not a checklist.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What happened in psychology around 2011?",
          md: md`In 2011 three shocks hit psychology at once. **Daryl Bem**, a respected professor at Cornell University, published nine experiments in a leading journal that seemed to show **precognition** (people sensing the future); the methods were standard, so either the future leaks into the present or the standard methods were too weak. The same year, the Dutch social psychologist **Diederik Stapel** was found to have invented data in dozens of papers. And **Joseph Simmons, Leif Nelson and Uri Simonsohn** showed that, with ordinary flexible choices in analysis, they could "prove" that listening to a Beatles song made people younger. In response **Brian Nosek** at the University of Virginia organised about 270 researchers to repeat 100 published studies: the **Open Science Collaboration**, reported in *Science* in 2015.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were ego depletion and power posing?",
          md: md`Two of the best-known psychology findings of the 2000s. **Ego depletion** (Roy Baumeister and colleagues, 1998) claimed that willpower works like a muscle that tires: resist cookies now, and you give up sooner on a puzzle later. It inspired hundreds of studies and popular books, but a 2016 replication run in 23 laboratories with over 2,000 people found an effect close to zero. **Power posing** (Dana Carney, Amy Cuddy and Andy Yap, 2010) claimed that two minutes in an expansive "power pose" raised testosterone and lowered stress hormones; Cuddy's 2012 TED talk became one of the most watched ever. A larger 2015 study found no hormonal effect, and in 2016 Carney said she no longer believed the effect was real. Whether poses change how powerful people feel is still debated.`,
        },
        {
          kind: "md",
          md: md`### 4. The replication crisis

**Statement to memorise:** many published findings, especially in psychology and biomedicine, do not hold up when other teams repeat them.

- **Origin:** pressure built from about 2011: Daryl Bem published apparent evidence of precognition in a leading journal; Simmons, Nelson and Simonsohn showed in "False-positive psychology" (2011) how flexible analysis can make almost anything significant. The **Open Science Collaboration** (2015, *Science*) repeated 100 psychology studies: 97% of the originals had reported significant results, but only **36%** of the replications did, and average effect sizes were about **half** the original ones.
- **Why it holds:** small samples (low **power**), **publication bias** (journals publish positive results), and **p-hacking** or the "garden of forking paths" (Gelman and Loken): trying many analyses and reporting the one that crosses $p < 0.05$.
- **Evidence strength:** **solid**. Later large projects found similar patterns: Camerer and colleagues (2018) replicated 13 of 21 social-science experiments published in *Nature* and *Science*. Famous casualties include ego depletion (a 23-lab replication in 2016 found an effect near zero) and the hormonal claims of power posing.
- **Limits:** it is not "science is broken". Replication is how science corrects itself, and physics, chemistry and many clinical trial areas replicate far better. Fields have responded with **pre-registration**, larger samples and open data.
- **Example:** a popular productivity book cites one striking study with 40 students. Ask whether it has been replicated with a large sample.
- **Say it well:** "Interesting study. Do you know if anyone has replicated it with a bigger sample?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is John Ioannidis, and who was Bayes?",
          md: md`**John Ioannidis** (born 1965) is a Greek-American physician and researcher, raised in Athens, who has made a career of studying research itself ("meta-research"). In 2005, working at the University of Ioannina in Greece and at Tufts University in the United States, he published "Why Most Published Research Findings Are False" in *PLoS Medicine*, a free online journal; it became one of the most read scientific papers of its decade. He later moved to Stanford. His arithmetic rests on **Bayes' theorem**, named after **Thomas Bayes** (about 1701 to 1761), an English Presbyterian minister and amateur mathematician whose essay on updating probabilities with evidence was published after his death, in 1763.`,
        },
        {
          kind: "md",
          md: md`### 5. Positive predictive value: why a significant result can still be wrong

**Statement to memorise:** whether a significant finding is true depends on how plausible the hypothesis was, how powerful the study was, and the significance threshold.

- **Origin:** John Ioannidis, "Why Most Published Research Findings Are False", *PLoS Medicine*, 2005. The logic is Bayes' theorem with a base rate (pl02 covers Bayes in general).
- **Why it holds:** if few of the hypotheses a field tests are true, the false positives from the many false ones can outnumber the true positives from the few true ones.`,
        },
        { kind: "equation", formula: "pl08-ppv" },
        {
          kind: "md",
          md: md`- **Evidence strength:** the arithmetic is **solid**; the title's "most" depends on the field's assumed prior and power and is **debated**.
- **Limits:** it applies to a single unreplicated significant result. Replications, large samples and plausible mechanisms raise the PPV sharply.
- **Example:** with 10% of tested ideas true, power 0.8 and $\alpha = 0.05$, PPV is 64%. Drop power to 0.35 (common in small studies) and PPV falls to about 44%: less than a coin toss.
- **Say it well:** "One significant study on an unlikely idea is a hint, not a fact."`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "PPV of a significant finding vs study power (alpha = 0.05)",
          xKey: "power",
          xLabel: "Study power",
          yLabel: "PPV (%)",
          series: [
            { key: "prior10", label: "10% of tested ideas true" },
            { key: "prior25", label: "25% of tested ideas true" },
            { key: "prior50", label: "50% of tested ideas true" },
          ],
          data: [
            { power: 0.2, prior10: 30.8, prior25: 57.1, prior50: 80.0 },
            { power: 0.35, prior10: 43.8, prior25: 70.0, prior50: 87.5 },
            { power: 0.5, prior10: 52.6, prior25: 76.9, prior50: 90.9 },
            { power: 0.65, prior10: 59.1, prior25: 81.3, prior50: 92.9 },
            { power: 0.8, prior10: 64.0, prior25: 84.2, prior50: 94.1 },
            { power: 0.95, prior10: 67.9, prior25: 86.4, prior50: 95.0 },
          ],
          caption: "Computed from PPV = power x prior / (power x prior + alpha x (1 - prior)). A long-shot idea tested in a small study is right less than half the time even when significant.",
        },
        {
          kind: "explain",
          prompt: "The significance threshold stays at 0.05, yet the chart shows the PPV falling as study power falls. Why?",
          answer: "Among the false hypotheses, about 5% still come out significant whatever the study size, so the number of false positives stays roughly the same. Low power means fewer of the true effects are detected, so the true positives shrink. The significant results are then a mix in which false positives make up a larger share, so any single significant result is less likely to be true.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Doing the arithmetic",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Simpson's paradox in kidney-stone treatment (Charig et al., 1986)",
          given: md`Two treatments for kidney stones, 350 patients each. Treatment A (open surgery): 273 successes. Treatment B (percutaneous nephrolithotomy, less invasive): 289 successes. Split by stone size: small stones, A 81 of 87, B 234 of 270; large stones, A 192 of 263, B 55 of 80.`,
          steps: [
            { md: md`**Pooled rates:** A $= 273/350 = 78.0\%$; B $= 289/350 = 82.6\%$. B looks better.` },
            { md: md`**Small stones:** A $= 81/87 = 93.1\%$; B $= 234/270 = 86.7\%$. A is better.` },
            { md: md`**Large stones:** A $= 192/263 = 73.0\%$; B $= 55/80 = 68.8\%$. A is better again.` },
            { md: md`**Why the reversal:** A was given mostly to large stones (263 of its 350 patients), the harder cases; B mostly to small ones (270 of 350). Stone size affects both the choice of treatment and the chance of success: a confounder.` },
          ],
          result: md`A is better in both groups yet worse overall, because the pooled rate weights A towards hard cases. Whenever groups were not assigned at random, ask what decided who got which treatment.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: how much should you trust one significant study?",
          given: md`A field tests ideas of which about 25% are true. A study has power 0.5 and uses $\alpha = 0.05$. Out of 1,000 hypotheses tested, work out the true positives, the false positives and the PPV.`,
          steps: [
            { md: md`True hypotheses: $1{,}000 \times 0.25 = 250$; detected: $250 \times 0.5$.` },
            { md: md`= **125 true positives**.`, hidden: true, check: { prompt: "True positives (of 1,000)", answer: 125, unit: "studies", tolerance: { abs: 0.5 } } },
            { md: md`False hypotheses: $750$; wrongly significant: $750 \times 0.05$.` },
            { md: md`= **37.5 false positives**.`, hidden: true, check: { prompt: "False positives (of 1,000)", answer: 37.5, unit: "studies", tolerance: { abs: 0.5 } } },
            { md: md`PPV $= 125 / (125 + 37.5)$.` },
            { md: md`= **0.769**, about 77%.`, hidden: true, check: { prompt: "PPV as a fraction", answer: 0.769, tolerance: { abs: 0.005 } } },
          ],
          result: md`About 3 in 4 significant results in this field are true. With a long-shot idea (10% prior) and the same power, it would be about 53%.`,
        },
        {
          kind: "md",
          md: md`### Drill: name the alternative explanation

Say aloud which of **confounder**, **reverse causation** or **chance** is the main rival for each claim.

| Claim | Main rival | The question to ask |
|---|---|---|
| "Employees who attend the optional training get promoted more." | Confounder (motivation, manager support) | "Who chooses to attend?" |
| "Countries with more hospitals have more deaths." | Confounder (population size) | "Per person?" |
| "People who exercise less are more depressed, so lack of exercise causes depression." | Reverse causation (depression reduces activity) | "Which came first?" |
| "Our plant with inverter brand X had zero faults last year." | Chance (one plant, one year) | "How many plants, how many years?" |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Reading evidence at work and at home",
      blocks: [
        {
          kind: "md",
          md: md`### How to read a claim in three questions

1. **Experiment or observation?** If people chose their group, look for the confounder.
2. **How big, how many, replicated?** One small study is a hint; several large, pre-registered ones are evidence.
3. **Compared with what?** A rate, a control group, a baseline period.

At the ministry, use these on consultant reports, pilot results and benchmarking studies. In family settings, use them gently on health claims shared on WhatsApp: "Where was it tested, and on how many people?" is enough.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Dismissing all observational evidence.** "Correlation is not causation" is not a refutation. Smoking and lung cancer was established mostly from observational data that met the Bradford Hill considerations.
- **Slicing until something appears.** Splitting data by every variable until one subgroup shows an effect is p-hacking in disguise.
- **Overcorrecting on the replication crisis.** "Studies are all wrong" is as lazy as "a study proves it". Ask about sample size and replication instead.
- **Citing a single striking study in a presentation.** A director who later hears it failed to replicate will discount the rest of your brief.`,
        },
        {
          kind: "checklist",
          title: "Evidence check before you repeat a finding",
          items: [
            "Was the group assignment random? If not, what decided who got what?",
            "Is there a plausible confounder that drives both variables?",
            "Could the arrow run the other way?",
            "How large was the sample, and has it been replicated by an independent team?",
            "Was the analysis pre-registered, or could the authors have chosen among many analyses?",
            "Does more exposure give more effect (a gradient)?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl08-l02-p1",
            type: "short",
            prompt: md`At a family gathering, a relative shares a news story: "Study shows people who drink three cups of coffee a day live longer, so everyone should drink more coffee." Write what you would say (4 to 6 sentences, warm, not lecturing) that names the likely confounders, asks about the type of study and replication, and ends with a fair, balanced conclusion.`,
            rubric: [
              "Tone is warm and respectful, with no mockery and no jargon dump.",
              "Identifies that the study is probably observational and that coffee drinkers chose to drink coffee.",
              "Names at least two plausible confounders (income, general health, smoking patterns, people who are ill drinking less coffee: reverse causation).",
              "Asks about sample size or replication across studies.",
              "Ends with a balanced conclusion: no evidence of harm for most people is not the same as proof that drinking more will extend life.",
            ],
            modelAnswer: md`"That is good news for me, I drink a lot of it! I would just be careful with the 'so everyone should drink more' part. These studies usually just follow people who already drink coffee, so the coffee drinkers might also be healthier or better off in other ways, and people who are sick often cut down on coffee, which makes coffee look protective. If many large studies in different countries find the same thing, that is reassuring. So I would say: for most people a few cups a day seems fine, but it does not prove that adding more cups will make you live longer."`,
            explanation: md`It keeps the relationship, names confounding and reverse causation in everyday words, asks about replication and lands on a conclusion that is neither gullible nor dismissive.`,
            concepts: ["pl08.correlation-causation", "pl08.confounder", "pl08.replication-crisis"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl08-r4", "pl08-r5", "pl08-r6", "pl08-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl08-l02-q1",
      type: "multi",
      prompt: "A and B are strongly correlated. Which explanations remain possible without further evidence? (Select all that apply.)",
      options: ["A causes B", "B causes A", "A third factor causes both", "Chance", "None: a strong correlation proves causation"],
      answer: [0, 1, 2, 3],
      explanation: md`Correlation alone cannot distinguish causation, reverse causation, confounding and chance. Design (randomisation) or additional evidence (temporality, gradient, replication) is needed.`,
      concepts: ["pl08.correlation-causation"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl08-l02-q2",
      type: "numeric",
      prompt: md`In the Open Science Collaboration's 2015 project, what percentage of the 100 replications of psychology studies produced significant results?`,
      answer: 36,
      tolerance: { abs: 1 },
      unit: "%",
      explanation: md`36%, against 97% of the original studies. Average effect sizes were about half those originally reported.`,
      concepts: ["pl08.replication-crisis"],
      difficulty: 1,
    },
    {
      id: "pl08-l02-q3",
      type: "numeric",
      prompt: md`10% of tested hypotheses are true, power is 0.8 and $\alpha = 0.05$. What is the PPV of a significant result, as a percentage?`,
      answer: 64,
      tolerance: { abs: 0.5 },
      unit: "%",
      explanation: md`$\text{PPV} = \dfrac{0.8 \times 0.1}{0.8 \times 0.1 + 0.05 \times 0.9} = \dfrac{0.08}{0.125} = 0.64$.`,
      concepts: ["pl08.ppv"],
      difficulty: 2,
    },
    {
      id: "pl08-l02-q4",
      type: "mcq",
      prompt: "Treatment A beats treatment B for small stones and for large stones, yet B has the higher success rate overall. What explains it?",
      options: [
        "A measurement error in the small-stone group",
        "A was given mostly to the harder, large-stone cases, so stone size confounds the pooled comparison",
        "B has a placebo effect",
        "The sample was too small to compute rates",
      ],
      answer: 1,
      explanation: md`Simpson's paradox: the overall rate is a weighted average, and A's weights lean towards hard cases. Stone size influences both the treatment choice and success.`,
      concepts: ["pl08.confounder"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl08-l02-q5",
      type: "mcq",
      prompt: "Which Bradford Hill consideration did Hill treat as essential?",
      options: ["Specificity", "Analogy", "Temporality (the cause comes before the effect)", "Biological plausibility"],
      answer: 2,
      explanation: md`Hill said none of his viewpoints is a strict requirement except that the cause must precede the effect.`,
      concepts: ["pl08.bradford-hill"],
      difficulty: 1,
    },
    {
      id: "pl08-l02-q6",
      type: "decision",
      prompt: md`A consultant presents a regression showing that PV plants with more frequent cleaning have higher performance ratios, and recommends weekly cleaning nationwide. What is your best first response?`,
      options: [
        { text: "Approve: the correlation is strong.", score: 0.1, feedback: "The plants that clean more may differ in other ways (newer, better funded, better O&M), so the effect of cleaning alone is unknown." },
        { text: "Reject: correlation is not causation.", score: 0.3, feedback: "Too dismissive. The link is plausible; the question is how big the causal effect is." },
        { text: "Ask how the plants differ beyond cleaning, and propose a controlled comparison of cleaning intervals on matched blocks within one plant before a nationwide rule.", score: 1, feedback: "You name the confounders and suggest a design that isolates the effect, which is also how you would size the economics." },
      ],
      explanation: md`Plausible but confounded evidence calls for a controlled test, not blind acceptance or blanket dismissal.`,
      concepts: ["pl08.correlation-causation", "pl08.confounder"],
      difficulty: 2,
    },
    {
      id: "pl08-l02-q7",
      type: "multi",
      prompt: "Which practices reduce false positives in research? (Select all that apply.)",
      options: ["Pre-registration of hypotheses and analyses", "Larger samples (higher power)", "Trying several analyses and reporting the best", "Independent replication", "Publishing only significant results"],
      answer: [0, 1, 3],
      explanation: md`Pre-registration closes the garden of forking paths, power raises the PPV, and replication filters chance findings. Choosing the best analysis and publication bias are causes of the problem.`,
      concepts: ["pl08.replication-crisis", "pl08.ppv"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl08-l02-f1", front: "Three rivals to 'A causes B'", back: "B causes A (reverse causation), a third factor causes both (confounding), or chance.", concepts: ["pl08.correlation-causation"] },
    { id: "pl08-l02-f2", front: "What does randomisation do?", back: "Makes groups equal on average in everything except the treatment, so confounders cannot explain the difference.", concepts: ["pl08.correlation-causation"] },
    { id: "pl08-l02-f3", front: "Confounder", back: "A variable that affects both the supposed cause and the effect (summer heat for ice cream and drownings).", concepts: ["pl08.confounder"] },
    { id: "pl08-l02-f4", front: "Simpson's paradox", back: "A trend in every subgroup reverses when the groups are pooled, because the pooled rate weights groups differently (Yule 1903, Simpson 1951).", concepts: ["pl08.confounder"] },
    { id: "pl08-l02-f5", front: "Kidney-stone study (Charig, 1986): why did treatment A lose overall although it won for small and for large stones?", back: "A was given mostly to large, hard stones, so its pooled rate was weighted towards difficult cases (78% vs 83% overall).", concepts: ["pl08.confounder"] },
    { id: "pl08-l02-f6", front: "Bradford Hill (1965): the one consideration he treated as essential", back: "Temporality: the cause must come before the effect.", concepts: ["pl08.bradford-hill"] },
    { id: "pl08-l02-f7", front: "Open Science Collaboration (2015)", back: "100 psychology replications: 97% of originals significant, 36% of replications; effects about half the size.", concepts: ["pl08.replication-crisis"] },
    { id: "pl08-l02-f8", front: "Three engines of false findings", back: "Low power, publication bias, and p-hacking (the garden of forking paths).", concepts: ["pl08.replication-crisis"] },
    { id: "pl08-l02-f9", front: "PPV formula", back: md`$\text{PPV} = \dfrac{(1-\beta)\,\pi}{(1-\beta)\,\pi + \alpha\,(1-\pi)}$; prior $\pi$, power $1-\beta$.`, concepts: ["pl08.ppv"] },
    { id: "pl08-l02-f10", front: "One line for a striking study", back: "\"Interesting. Do you know if anyone has replicated it with a bigger sample?\"", concepts: ["pl08.replication-crisis"] },
    { id: "pl08-l02-f11", front: "What did Richard Doll and Austin Bradford Hill show from 1950 onwards?", back: "That smoking causes lung cancer, mainly from observational studies of British patients and doctors.", concepts: ["pl08.bradford-hill"] },
    { id: "pl08-l02-f12", front: "When does 'correlation is not causation' become a mistake?", back: "When it is used to dismiss strong observational evidence that meets the Bradford Hill considerations, as with smoking.", concepts: ["pl08.correlation-causation"] },
    { id: "pl08-l02-f13", front: "At the ministry, what confounder could make smart meters look better than they are?", back: "House age: if meters went first to newer, better-insulated homes, those homes use less power anyway.", concepts: ["pl08.confounder"] },
    { id: "pl08-l02-f14", front: "Why does pre-registration reduce false findings?", back: "The hypothesis and analysis are fixed before the data are seen, so researchers cannot pick the analysis that happens to cross p < 0.05.", concepts: ["pl08.replication-crisis"] },
  ],
};

export default lesson;
