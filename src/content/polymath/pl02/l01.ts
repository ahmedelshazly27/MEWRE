import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl02-l01",
  title: "Base rates and Bayes: how to update on evidence",
  summary:
    "Five ideas about evidence: the base rate, Bayes' theorem, base-rate neglect, natural frequencies and the prosecutor's fallacy. You learn to start every judgement from how common something is, to count cases out of 1,000 instead of juggling percentages, and to say in one sentence why an alarming test result or an AI flag may still mean very little.",
  minutes: 50,
  takeaway: "Start every judgement from how common the thing is, then let the evidence shift it; count it out of 1,000 cases before you believe a flag.",
  apply: "This week, when a tool, report or person flags something as a problem, ask for the base rate and the false-alarm rate, count it out of 1,000 cases, and note whether your conclusion changed.",
  objectives: [
    "You can state each of the five ideas, where it comes from and how strong the evidence is.",
    "You can compute a posterior probability with natural frequencies and with the odds form of Bayes.",
    "You can spot base-rate neglect and the prosecutor's fallacy in a meeting, a news story or a diwaniya argument.",
    "You can explain, without jargon, why a flag from a screening tool on a rare problem is usually a false alarm.",
  ],
  concepts: [
    { id: "pl02.base-rate", name: "Base rate", description: "How common something is in the relevant population before you look at the specific evidence; the prior in Bayes' theorem.", competency: "pl-probability", related: ["pl02.bayes"] },
    { id: "pl02.bayes", name: "Bayes' theorem", description: "The rule for updating a probability on new evidence: posterior odds equal prior odds times the likelihood ratio.", competency: "pl-probability", related: ["pl02.base-rate", "pl02.natural-frequencies"] },
    { id: "pl02.base-rate-neglect", name: "Base-rate neglect", description: "The tendency to judge by how well the evidence fits a story and to ignore how rare the thing is.", competency: "pl-probability", related: ["pl02.base-rate"] },
    { id: "pl02.natural-frequencies", name: "Natural frequencies", description: "Expressing probabilities as counts out of a concrete number of cases (out of 1,000), which makes Bayesian reasoning far easier for people.", competency: "pl-probability", related: ["pl02.bayes"] },
    { id: "pl02.prosecutors-fallacy", name: "Prosecutor's fallacy", description: "Confusing the chance of the evidence given innocence with the chance of innocence given the evidence.", competency: "pl-probability", related: ["pl02.bayes", "pl02.base-rate-neglect"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Five ideas about evidence",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every week someone hands you evidence and a conclusion: a monitoring system flags inverters, an audit tool flags invoices, a candidate interviews brilliantly, a friend's cousin "made a fortune" in a coin. The conclusion usually skips one question: **how common is this in the first place?** Asking it calmly, with a number, is the single most useful habit in this track. It makes you the person in the room who prevents an expensive overreaction.`,
        },
        {
          kind: "timeline",
          title: "Learning to update on evidence",
          events: [
            { year: 1763, label: "Bayes's essay published by Richard Price" },
            { year: 1774, label: "Laplace develops the same rule in France" },
            { year: 1955, label: "Meehl and Rosen: base rates decide if a test is useful" },
            { year: 1973, label: "Kahneman and Tversky show base-rate neglect" },
            { year: 1987, label: "The prosecutor's fallacy is named" },
            { year: 1995, label: "Gigerenzer and Hoffrage: natural frequencies help" },
            { year: 1999, label: "Sally Clark convicted on a misused statistic" },
            { year: 2003, label: "Her conviction is quashed" },
          ],
          caption: "Two and a half centuries from a clergyman's private notes to a courtroom error.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Paul Meehl?",
          md: md`**Paul Meehl** (1920 to 2003) was an American clinical psychologist at the University of Minnesota. After the Second World War, psychology in the United States grew fast, and tests were used everywhere to screen soldiers, patients and job candidates. In 1954 Meehl's book *Clinical versus Statistical Prediction* showed that simple statistical formulas often predicted outcomes as well as experienced clinicians, or better. In 1955, with his colleague **Albert Rosen**, he showed that a test for a rare condition can flag mostly the wrong people. **Why it matters here:** this was the first clear warning in psychology that the base rate, not the test alone, decides whether a test is useful.`,
        },
        {
          kind: "md",
          md: md`### 1. The base rate

- **Memorise:** Before you look at the evidence, ask how common the thing is in the relevant group. That number is your starting point.
- **Origin:** The idea is as old as probability; the term **base rate** entered psychology through Paul Meehl and Albert Rosen's 1955 paper on psychological tests, which showed that a test can be worse than useless when the condition it detects is rare.
- **Why it holds:** Evidence shifts a probability; it does not replace it. A rare thing stays fairly unlikely even after one piece of supporting evidence, because most of the cases that produce that evidence come from the much larger group without it.
- **Evidence strength:** **Solid.** It is a consequence of the arithmetic of probability, not an empirical finding.
- **Limits:** Choosing the right reference group is a judgement. "Startups" and "Gulf B2B software startups with paying pilots" have very different base rates; pick the group closest to the case that still has enough data.
- **Example:** Before asking "will this tender finish on time?", ask "what share of comparable tenders finished on time?".
- **Say it well:** "Before we read too much into this, how often does this happen in general?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Thomas Bayes, Richard Price and Laplace?",
          md: md`**Thomas Bayes** (about 1701 to 1761) was a Presbyterian minister in Tunbridge Wells, a town south of London. Britain in the mid-1700s was part of the **Enlightenment**, when educated Europeans believed reason and mathematics could explain nature, and Newton's physics was the model of success. Bayes never published his essay on probability. After his death his friend **Richard Price**, another minister and a moral philosopher, found it and sent it to the **Royal Society of London** (founded in 1660, Britain's leading scientific academy), which printed it in 1763. **Pierre-Simon Laplace** (1749 to 1827), a French mathematician and astronomer who lived through the French Revolution and served Napoleon briefly as a minister, found the same rule on his own from 1774 and made it a working method. **Why it matters here:** the rule for learning from evidence began as a quiet private note and became a tool through Laplace.`,
        },
        {
          kind: "md",
          md: md`### 2. Bayes' theorem

- **Memorise:** New belief = old belief, adjusted by how much more likely the evidence is if the idea is true than if it is false.
- **Origin:** Thomas Bayes, an English minister and mathematician; his essay was published in 1763, after his death, by Richard Price in the *Philosophical Transactions* of the Royal Society. Pierre-Simon Laplace developed the same rule independently from 1774 and turned it into a general method.
- **Why it holds:** The evidence can arise in two ways: from true cases (hits) and from false cases (false alarms). The posterior is the share of all evidence-producing cases that are true ones. Nothing more.`,
        },
        { kind: "equation", formula: "pl02-bayes" },
        {
          kind: "md",
          md: md`The same rule in the form you can do in your head:`,
        },
        { kind: "equation", formula: "pl02-bayes-odds" },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Solid** as mathematics. What people argue about is where priors come from (the Bayesian versus frequentist debate in statistics), not whether the rule is right.
- **Limits:** Garbage priors give garbage posteriors; and the rule assumes you know the hit and false-alarm rates, which for a new AI tool you often do not.
- **Example:** Prior odds that a given contractor's invoice is padded 1 to 9 (10 %). A check that is 4 times more likely to fire on a padded invoice than a clean one gives posterior odds 4 to 9, about 31 %. Worth a look; not yet an accusation.
- **Say it well:** "That makes it more likely, but from a low starting point, so I would still call it unlikely."`,
        },
        {
          kind: "explain",
          prompt: "Why does a rare thing stay fairly unlikely even after you see a piece of evidence that fits it well?",
          answer: "Evidence can come from two places: the few true cases and the many false ones. When the thing is rare, the false group is so much larger that even a small false-alarm rate produces many matching cases from it. So most of the evidence you see still comes from cases where the thing is absent. The evidence shifts the probability up, but from a low starting point.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Kahneman and Tversky?",
          md: md`**Daniel Kahneman** (1934 to 2024) and **Amos Tversky** (1937 to 1996) were Israeli psychologists who began working together at the Hebrew University of Jerusalem in the late 1960s. Israel was then a young state, founded in 1948, and both had served in its army, Kahneman as a psychologist. From about 1970 they ran simple, clever experiments showing that people use mental shortcuts (**heuristics**) that lead to predictable errors (**biases**). This challenged the view, dominant in economics at the time, that people decide like careful calculators. Tversky died in 1996; Kahneman received the Nobel prize in economics in 2002 for their joint work and later wrote the bestseller *Thinking, Fast and Slow* (2011). **Why it matters here:** many ideas in this module, and much of module pl03, come from their partnership.`,
        },
        {
          kind: "md",
          md: md`### 3. Base-rate neglect

- **Memorise:** People judge by how well the evidence fits a story and forget how rare the story is.
- **Origin:** Daniel Kahneman and Amos Tversky, "On the psychology of prediction" (*Psychological Review*, 1973). Participants judged whether a described person was an engineer or a lawyer; telling them the group was 70 % engineers or 30 % engineers barely changed their answers. Their later taxi-cab problem (Tversky and Kahneman, early 1980s) became the classic exercise.
- **Why it holds:** A vivid description triggers a judgement of **representativeness** (does this look like an engineer?), which answers a different question from the one asked (how likely is it that this is an engineer?).
- **Evidence strength:** **Solid but moderated.** It replicates in word problems, but Jonathan Koehler (1996) and Gerd Gigerenzer showed it shrinks a lot when base rates are made relevant, experienced or presented as counts.
- **Limits:** When people learn base rates from their own experience (a doctor who sees thousands of patients), they often use them reasonably.
- **Example:** "He interviewed like a founder, he must be the next big one." Most people who interview like founders are not.
- **Say it well:** "He fits the picture, but the picture fits a lot of people who never make it."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Gerd Gigerenzer?",
          md: md`**Gerd Gigerenzer** (born 1947) is a German psychologist who for many years directed a research centre at the **Max Planck Institute for Human Development** in Berlin (the Max Planck institutes are Germany's main network of public research institutes). From the 1990s he became the best-known critic of the Kahneman and Tversky picture of people as error-prone. He argued that many "biases" shrink or vanish when information is given the way human minds are used to meeting it: as counts of events, not abstract percentages. He has trained doctors and judges in explaining risk and founded a centre for risk literacy. **Why it matters here:** his natural frequencies are the practical tool of this lesson, and his debate with Kahneman shows that "people are irrational" is only half the story.`,
        },
        {
          kind: "md",
          md: md`### 4. Natural frequencies

- **Memorise:** Say "out of 1,000 cases" instead of "a 2 % probability". People who cannot do Bayes with percentages do it easily with counts.
- **Origin:** Gerd Gigerenzer and Ulrich Hoffrage, "How to improve Bayesian reasoning without instruction: frequency formats" (*Psychological Review*, 1995). The share of correct answers rose sharply when the same problems were given as counts.
- **Why it holds:** Counts keep the base rate inside the numbers: "20 faulty out of 1,000" already tells you the healthy group is 980. Percentages hide it.
- **Evidence strength:** **Solid.** The effect has been replicated with doctors, judges and students; the size varies by format.
- **Limits:** It helps communication and calculation; it does not fix a wrong base rate or a wrong false-alarm rate.
- **Example:** The table below.
- **Say it well:** "Let us picture 1,000 of them and count."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Sally Clark case?",
          md: md`**Sally Clark** was an English solicitor. Her first baby son died in 1996, aged 11 weeks, and her second in 1998, aged 8 weeks. She was charged with murdering both. At her trial in 1999 a senior paediatrician, Professor Sir Roy Meadow, told the jury that the chance of two sudden infant deaths ("cot deaths") in a family like hers was about 1 in 73 million. She was convicted and sentenced to life in prison. In 2001 the **Royal Statistical Society**, Britain's professional body for statisticians, said publicly that the figure had no valid statistical basis. Her conviction was quashed on a second appeal in 2003, mainly because medical evidence about one of the babies had not been disclosed to the defence. She died in 2007. **Why it matters here:** the prosecutor's fallacy is not a classroom puzzle; misread numbers helped send a grieving mother to prison.`,
        },
        {
          kind: "md",
          md: md`### 5. The prosecutor's fallacy

- **Memorise:** "The evidence is very unlikely if he is innocent" is not "he is very unlikely to be innocent".
- **Origin:** Named by psychologists William Thompson and Edward Schumann in 1987 in a study of how jurors read statistical evidence. The best-known case is Sally Clark (England): convicted in 1999 after an expert said the chance of two cot deaths in one family was 1 in 73 million; the Royal Statistical Society publicly criticised the statistic in 2001, and the conviction was quashed in 2003.
- **Why it holds:** $P(E \mid \text{innocent})$ and $P(\text{innocent} \mid E)$ differ by the base rates. Double murder of infants is also extremely rare; the question is which rare explanation is more likely, and the "1 in 73 million" figure also wrongly assumed the two deaths were independent.
- **Evidence strength:** **Solid** (it is a logical error); documented in real trials.
- **Limits:** It is a fallacy only when the rare-evidence figure is used as the answer. Combined properly with priors, rare evidence can be very strong.
- **Example:** "Only 1 in 1,000 honest firms would produce invoices like these." With 5,000 honest firms on the register, about 5 would, so a match alone does not identify the culprit.
- **Say it well:** "That tells us how rare the evidence is, not how likely the explanation is."`,
        },
        {
          kind: "explain",
          prompt: "In the Sally Clark case, why was \"1 in 73 million\" the wrong number for the jury to focus on?",
          answer: "It described how rare the evidence (two infant deaths) would be if she were innocent, not how likely she was to be innocent given the deaths. The fair comparison is between two rare explanations: two natural deaths in one family, and a mother killing two babies, which is also extremely rare. The figure also wrongly treated the two deaths as independent, when a family may share genetic or environmental risks. Weighing the two explanations against each other, not quoting one tiny number, is what the jury needed.",
        },
        {
          kind: "matrix",
          title: "1,000 inverters screened by an anomaly detector",
          xAxis: ["Detector says OK", "Detector flags it"],
          yAxis: ["Truly healthy (980)", "Truly faulty (20)"],
          cells: [
            { label: "Missed: 1", detail: "Faulty but not flagged (5 % of 20)" },
            { label: "True alarms: 19", detail: "Faulty and flagged (95 % of 20)" },
            { label: "Correctly cleared: 931", detail: "Healthy and not flagged" },
            { label: "False alarms: 49", detail: "Healthy but flagged (5 % of 980)" },
          ],
          caption: "Illustrative numbers: 2 % faulty, 95 % detection, 5 % false alarms. Of 68 flags, 19 are real: 28 %. The right column is all that matters once you see a flag.",
        },
        {
          kind: "flow",
          title: "Bayes in four counting steps",
          steps: [
            { label: "Pick 1,000", detail: "A round group like the case in front of you" },
            { label: "Split by base rate", detail: "How many truly have it, how many do not" },
            { label: "Apply the test to each group", detail: "Hits from the first, false alarms from the second" },
            { label: "Read the flagged column", detail: "True flags divided by all flags" },
          ],
          caption: "Use this every time before any formula.",
        },
        { kind: "sources", refs: ["pl02-r1", "pl02-r2", "pl02-r3"] },
      ],
    },
    {
      layer: "applied",
      title: "Counting it out",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The anomaly detector flags an inverter",
          given: md`Illustrative: a monitoring vendor tells the ministry its detector catches 95 % of faulty inverters and wrongly flags only 5 % of healthy ones. From maintenance records, about 2 % of inverters are faulty at any time. A flag comes in. How likely is it that this inverter is really faulty?`,
          steps: [
            { md: md`**Pick 1,000 inverters.** Base rate 2 %: **20 faulty**, **980 healthy**.` },
            { md: md`**Hits:** 95 % of 20 = **19** faulty inverters flagged.` },
            { md: md`**False alarms:** 5 % of 980 = **49** healthy inverters flagged.` },
            { md: md`**Posterior:** $19 / (19 + 49) = 19/68 \approx 0.28$, so **about 28 %**.` },
            { md: md`**Odds-form check:** prior odds $20 : 980 = 1 : 49$; likelihood ratio $0.95 / 0.05 = 19$; posterior odds $19 : 49$, which is $19/68 \approx 28\%$. Same answer.` },
          ],
          result: md`A "95 % accurate" detector produces flags that are wrong about 7 times in 10. That does not make it useless: a flag raises the chance from 2 % to 28 %, a 14-fold increase. It means a flag should trigger a cheap check (a site visit, a second data source), not a warranty claim or a contractor penalty.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: the invoice fraud screen",
          given: md`Illustrative: an audit tool screens 20,000 supplier invoices a year. About 1 in 200 is fraudulent. The tool flags 90 % of fraudulent invoices and 3 % of honest ones.`,
          steps: [
            { md: md`Fraudulent invoices: $20{,}000 / 200 = 100$; honest: 19,900.` },
            { md: md`Flags from fraudulent invoices: 90 % of 100.`, hidden: false },
            { md: md`= **90** true flags.`, hidden: true, check: { prompt: "True flags", answer: 90, unit: "invoices", tolerance: { abs: 0.5 } } },
            { md: md`False flags: 3 % of 19,900 = **597**.` },
            { md: md`Share of flags that are real: $90 / (90 + 597)$.`, hidden: true, check: { prompt: "Probability a flagged invoice is fraudulent (%)", answer: 13.1, unit: "%", tolerance: { abs: 0.3 } } },
          ],
          result: md`About **13 %** of flagged invoices are fraudulent, so roughly 6 in 7 flags point at an honest supplier. Referring every flag to the legal department would accuse about 600 honest firms a year.`,
        },
        {
          kind: "question",
          question: {
            id: "pl02-l01-p1",
            type: "numeric",
            prompt: md`At a diwaniya someone says: "My friend's lab test for a rare condition came back positive and the test is 99 % accurate, so he definitely has it." Suppose the condition affects 1 in 1,000 people, the test detects 99 % of true cases and gives a false positive in 1 % of healthy people. What is the probability (in %) that a person who tests positive has the condition?`,
            answer: 9.0,
            tolerance: { abs: 0.3 },
            unit: "%",
            explanation: md`Out of 100,000 people: 100 have it, 99 test positive. Of 99,900 healthy, 1 % = 999 test positive. Posterior $= 99 / (99 + 999) = 99/1{,}098 \approx 9.0\%$. This is why doctors confirm a positive screening result with a second, different test. Say it kindly: "It is worth taking seriously, but a confirmation test matters; most positives on rare conditions turn out to be false alarms."`,
            concepts: ["pl02.bayes", "pl02.natural-frequencies"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using it at the ministry and in conversation",
      blocks: [
        {
          kind: "md",
          md: md`### Where base rates hide in your week

| Situation | The tempting conclusion | The base-rate question |
|---|---|---|
| A vendor's AI flags faults or fraud | "Act on every flag" | What share of all cases are really positive, and what is the false-alarm rate? |
| A contractor with a great presentation | "They will deliver" | What share of contractors with polished bids delivered on time in past tenders? |
| A startup pitch with a famous investor | "It will succeed" | What share of startups at this stage reach the next round at all? |
| A rumour in the diwaniya | "Everyone knows it is true" | How often have rumours like this turned out true? |
| A rare medical result for a relative | "It is certain" | How rare is the condition, and has a confirmation test been done? |

### Phrases that carry the idea without a lecture

- "Before we react, how common is this in general?"
- "Let us picture a hundred of these and count."
- "That makes it more likely, but from a low starting point."
- "How often does this flag fire when nothing is wrong?"
- "That tells us how rare the evidence is, not how likely the explanation is."`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Quoting accuracy instead of false-alarm rate.** "95 % accurate" hides two different numbers. Always ask for both the detection rate and the false-alarm rate.
- **Using the wrong reference group.** The base rate for "projects" is not the base rate for "fast-tracked PV projects with a new EPC contractor". Choose the closest group with real data.
- **Correcting people in public.** Being right about Bayes while embarrassing an elder or a director costs more than the error. Ask a question ("how often does it fire when nothing is wrong?") instead of announcing a fallacy.
- **Overcorrecting.** A flag that moves a probability from 2 % to 28 % is meaningful. The lesson is "check cheaply", not "ignore the evidence".`,
        },
        {
          kind: "checklist",
          title: "Before you act on a test, flag or striking piece of evidence",
          items: [
            "What is the base rate in the closest reference group?",
            "What is the hit rate (detection) and the false-alarm rate, separately?",
            "Have I counted it out of 1,000 cases?",
            "Is there a cheap second check that is independent of the first?",
            "Am I confusing how rare the evidence is with how likely the explanation is?",
          ],
        },
        { kind: "scenario", scenario: "pl02-s1" },
        {
          kind: "feynman",
          prompt: "Explain to an older relative, in Arabic or English and in under a minute, why a positive test for a rare condition does not mean you certainly have it. No formulas.",
          keyPoints: [
            "Starts from how rare the condition is (the base rate).",
            "Uses a concrete group (out of 1,000 or 10,000 people).",
            "Shows that false positives from the large healthy group can outnumber true positives from the small sick group.",
            "Ends with the practical action: a confirmation test, not panic.",
            "Respectful, calm tone; no jargon such as 'posterior'.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl02-l01-p2",
            type: "short",
            prompt: md`In a meeting, a director says: "The new audit software flagged 60 contractor invoices as suspicious this quarter. Send all 60 to the legal department." Assume (illustrative) that about 1 in 200 invoices is truly fraudulent, the tool catches 90 % of them and flags 3 % of honest ones. Write what you would say, in 4 to 6 sentences, to steer the decision without contradicting the director in front of others.`,
            rubric: [
              "Opens respectfully and agrees with the goal (catching fraud), without saying the director is wrong.",
              "Asks for or states the base rate and the false-alarm rate as the key unknowns.",
              "Translates into a concrete count (for example, of 60 flags perhaps 8 are real and about 50 are honest suppliers).",
              "Proposes a proportionate next step: a quick internal review or second check before legal referral.",
              "Mentions a consequence of over-referral (honest contractors accused, legal time, relationships, delays).",
              "Plain, natural language; no lecture and no jargon such as 'Bayesian posterior'.",
            ],
            modelAnswer: md`"I fully agree we should follow these up. One thing worth checking before we send them to legal: how often does the tool flag honest invoices? If I use the vendor's own figures, roughly 1 in 200 invoices is fraudulent and the tool flags about 3 % of honest ones, so of our 60 flags perhaps 8 would be real and around 50 would be honest suppliers. If we send all 60, legal spends weeks on clean files and we damage relationships with contractors we need on site. Could the finance team do a two-day review of the 60 against the delivery records, and we refer the ones that still look wrong? That way legal gets a short, strong list."

(Check: with these rates 13 % of flags are fraud; 13 % of 60 is about 8.)`,
            explanation: md`The skill is not the calculation alone; it is turning the calculation into a respectful, proportionate proposal a senior person can accept without losing face.`,
            concepts: ["pl02.base-rate", "pl02.bayes", "pl02.natural-frequencies"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl02-l01-q1",
      type: "numeric",
      prompt: md`The taxi-cab problem: 85 % of a city's cabs are Green and 15 % Blue. A witness says the cab in an accident was Blue. Tested in the same conditions, the witness identifies colours correctly 80 % of the time. What is the probability (in %) that the cab really was Blue?`,
      answer: 41.4,
      tolerance: { abs: 0.6 },
      unit: "%",
      explanation: md`Out of 100 cabs: 15 Blue, of which the witness calls 12 Blue; 85 Green, of which the witness wrongly calls 17 Blue. $12/(12+17) = 12/29 \approx 41\%$. Most people answer 80 %, which ignores the base rate.`,
      concepts: ["pl02.bayes", "pl02.base-rate-neglect"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl02-l01-q2",
      type: "mcq",
      prompt: "In Kahneman and Tversky's 1973 engineer-lawyer study, what happened when participants were told the group was 70 % engineers instead of 30 % engineers?",
      options: [
        "Their estimates shifted by about the amount Bayes' theorem requires",
        "Their estimates barely changed when a personality description was given",
        "They ignored the description and used only the base rate",
        "They refused to give an answer",
      ],
      answer: 1,
      explanation: md`With a description present, judgements followed how much the person resembled an engineer (representativeness) and largely ignored the base rate. Without any description, they did use the base rate.`,
      concepts: ["pl02.base-rate-neglect"],
      difficulty: 1,
    },
    {
      id: "pl02-l01-q3",
      type: "numeric",
      prompt: md`Prior odds that a bid is collusive are 1 : 4. A pattern in the prices is 6 times more likely in collusive bids than in honest ones. What is the posterior probability (in %) that the bid is collusive?`,
      answer: 60,
      tolerance: { abs: 0.5 },
      unit: "%",
      explanation: md`Posterior odds $= (1:4) \times 6 = 6:4$. Probability $= 6/(6+4) = 60\%$.`,
      concepts: ["pl02.bayes"],
      difficulty: 2,
    },
    {
      id: "pl02-l01-q4",
      type: "order",
      prompt: "Put the natural-frequency method in order.",
      items: [
        "Imagine a round group of cases, such as 1,000",
        "Split the group using the base rate",
        "Apply the hit rate to the true group and the false-alarm rate to the rest",
        "Divide true flags by all flags",
      ],
      explanation: md`Group, split, test, read the flagged column. This is Bayes' theorem done by counting.`,
      concepts: ["pl02.natural-frequencies"],
      difficulty: 1,
    },
    {
      id: "pl02-l01-q5",
      type: "multi",
      prompt: "Which statements commit the prosecutor's fallacy? (Select all that apply.)",
      options: [
        "\"Only 1 in a million innocent people would match this sample, so there is a 1 in a million chance he is innocent.\"",
        "\"This evidence is rare among innocent people; combined with the other facts, it raises the probability of guilt.\"",
        "\"The chance of these invoice patterns by accident is 0.1 %, so the supplier is 99.9 % certain to be cheating.\"",
        "\"Before concluding, we need to know how many honest firms could produce the same pattern.\"",
      ],
      answer: [0, 2],
      explanation: md`Options 1 and 3 turn the probability of the evidence given innocence into the probability of innocence given the evidence. Options 2 and 4 reason correctly.`,
      concepts: ["pl02.prosecutors-fallacy"],
      difficulty: 2,
    },
    {
      id: "pl02-l01-q6",
      type: "decision",
      prompt: md`A vendor says its new soiling-detection AI is "97 % accurate" and asks the ministry to make its alerts trigger automatic cleaning. What is the best first response?`,
      options: [
        { text: "Accept: 97 % is very high.", score: 0, feedback: "Accuracy hides the false-alarm rate, and with a low base rate of real alerts most triggers could be false." },
        { text: "Ask for the detection rate and the false-alarm rate separately, and the share of panels that actually need cleaning on a typical day, then count it out for a block of 1,000 strings.", score: 1, feedback: "Exactly: with those three numbers you know how many cleanings would be wasted." },
        { text: "Reject AI tools in general.", score: 0.1, feedback: "Overcorrection: the tool may be very useful as a prompt for a cheap check." },
        { text: "Run it for a month and see if people like it.", score: 0.5, feedback: "A pilot is good, but without measuring false alarms against a reference you will not learn the number that matters." },
      ],
      explanation: md`Two rates and a base rate determine the value of any alert system. Ask for them before automating an action.`,
      concepts: ["pl02.base-rate", "pl02.bayes"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl02-l01-f1", front: "Base rate", back: "How common something is in the relevant group before looking at the specific evidence. Ask it first.", concepts: ["pl02.base-rate"] },
    { id: "pl02-l01-f2", front: "Bayes in one line (odds form)", back: md`Posterior odds = prior odds × likelihood ratio.`, concepts: ["pl02.bayes"] },
    { id: "pl02-l01-f3", front: "Who published Bayes' essay, and when?", back: "His friend Richard Price, in 1763, after Thomas Bayes's death (in the Royal Society's Philosophical Transactions).", concepts: ["pl02.bayes"] },
    { id: "pl02-l01-f4", front: "Base-rate neglect: who and when?", back: "Kahneman and Tversky, 'On the psychology of prediction', 1973 (the engineer-lawyer problem).", concepts: ["pl02.base-rate-neglect"] },
    { id: "pl02-l01-f5", front: "Natural frequencies: who showed they help?", back: "Gigerenzer and Hoffrage, Psychological Review, 1995: the same problems as counts are solved far more often.", concepts: ["pl02.natural-frequencies"] },
    { id: "pl02-l01-f6", front: "Kahneman and Tversky's taxi-cab problem (15 % of cabs Blue, witness 80 % reliable): chance the cab was Blue?", back: "About 41 %: 12 true Blue calls vs 17 false Blue calls out of 100.", concepts: ["pl02.bayes"] },
    { id: "pl02-l01-f7", front: "Prosecutor's fallacy", back: "Treating P(evidence | innocent) as if it were P(innocent | evidence).", concepts: ["pl02.prosecutors-fallacy"] },
    { id: "pl02-l01-f8", front: "Anomaly detector: 2 % base rate, 95 % detection, 5 % false alarms: share of flags that are real?", back: "19 / (19 + 49) ≈ 28 %.", concepts: ["pl02.bayes", "pl02.natural-frequencies"] },
    { id: "pl02-l01-f9", front: "Say it well: base rates", back: "\"Before we react, how common is this in general?\"", concepts: ["pl02.base-rate"] },
    { id: "pl02-l01-f10", front: "Two numbers to ask a vendor for instead of 'accuracy'", back: "The detection (hit) rate and the false-alarm rate, plus the base rate.", concepts: ["pl02.bayes"] },
    { id: "pl02-l01-f11", front: "Sally Clark case: which fallacy, and what happened?", back: "The prosecutor's fallacy: a '1 in 73 million' figure was read as the chance of innocence. She was convicted in England in 1999; the conviction was quashed in 2003.", concepts: ["pl02.prosecutors-fallacy"] },
    { id: "pl02-l01-f12", front: "Why does a '95 % accurate' detector for a rare fault give mostly false flags?", back: "Because the healthy group is so much larger that its 5 % false alarms outnumber the hits from the small faulty group.", concepts: ["pl02.base-rate", "pl02.bayes"] },
    { id: "pl02-l01-f13", front: "When does base-rate neglect shrink or disappear?", back: "When base rates are given as counts (natural frequencies) or learned from experience, as with a doctor who has seen thousands of patients.", concepts: ["pl02.base-rate-neglect"] },
    { id: "pl02-l01-f14", front: "At the ministry, where does base-rate neglect bite hardest?", back: "When acting on flags from monitoring or audit tools for rare problems (faults, fraud): most flags will be false alarms unless the false-alarm rate is tiny.", concepts: ["pl02.base-rate-neglect"] },
  ],
  scenarios: [
    {
      id: "pl02-s1",
      title: "The fraud flag on a contractor",
      context: md`Illustrative. You are a project manager at the ministry. A new invoice-screening tool has flagged one of the main EPC contractor's monthly invoices on a PV project as "high fraud risk". Your director has seen the alert and calls you in.`,
      start: "a",
      concepts: ["pl02.base-rate", "pl02.bayes", "pl02.prosecutors-fallacy"],
      nodes: {
        a: {
          md: md`The director says: "The system says high risk. Should we freeze this month's payment to the contractor?"`,
          choices: [
            { text: "\"Yes, freeze it. The system would not flag it for no reason.\"", next: "b", score: 2, feedback: "Freezing payment to a main contractor has real consequences (claims for delay, cash-flow stress on site). One flag is not enough evidence." },
            { text: "\"Before we freeze anything, may I find out how often this tool flags invoices that turn out to be fine? I can come back this afternoon.\"", next: "c", score: 9, feedback: "Respectful, fast and aimed at the missing number: the false-alarm rate against the base rate." },
            { text: "\"These AI tools are unreliable, I would ignore it.\"", next: "b", score: 3, feedback: "Dismissing evidence is the opposite error, and it undermines the director who ordered the tool." },
          ],
        },
        b: {
          md: md`The director hesitates and asks: "So what exactly do you propose?"`,
          choices: [
            { text: "Propose checking the tool's false-alarm rate and doing a quick comparison of this invoice with the approved progress measurement before any payment decision.", next: "c", score: 7, feedback: "Recovered well: you moved to evidence and a proportionate check." },
            { text: "Repeat your first view more firmly.", score: 1, feedback: "Insisting without new evidence only hardens positions." },
          ],
        },
        c: {
          md: md`The vendor tells you (illustrative): about 1 in 200 invoices in similar ministries are fraudulent; the tool catches 90 % of them and flags 3 % of honest invoices. What do you tell the director?`,
          choices: [
            { text: "\"Out of 20,000 invoices, about 90 real frauds would be flagged and about 600 honest ones, so a flag means roughly a 1 in 8 chance. I suggest we check this invoice against the engineer's certified progress this week and pay on time if it matches.\"", score: 10, feedback: "Correct numbers, said as counts, with a proportionate action that protects both the ministry and the contract." },
            { text: "\"The tool is 90 % accurate, so it is 90 % likely to be fraud.\"", score: 0, feedback: "This confuses the detection rate with the probability of fraud given a flag: the prosecutor's fallacy." },
            { text: "\"The chance is only 13 %, so we should ignore it.\"", score: 4, feedback: "13 % is about 26 times the base rate of 0.5 %. It deserves a check, not dismissal." },
          ],
        },
      },
    },
  ],
};

export default lesson;
