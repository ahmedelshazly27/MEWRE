import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl17-l04",
  title: "Statistics for thinking: averages, spread, samples and correlation",
  summary:
    "Mean versus median and why skew matters; the shape and spread of a distribution; why a well-drawn sample of 1,000 beats a biased one of 2 million; what correlation measures and what it hides (Anscombe's quartet, Simpson's paradox); and the questions to ask of any number in a report.",
  minutes: 30,
  takeaway:
    "Before trusting a number, ask which average, how spread out, from what sample and compared with what: the mean hides skew, a biased sample cannot be rescued by size, and correlation can reverse when you split the data.",
  apply:
    "This week, take one average quoted at work (a delay, a cost, a response time) and ask for the median and the range as well. Note whether the picture changed.",
  objectives: [
    "You can choose between mean and median and explain why skewed data (incomes, delays) needs the median.",
    "You can describe a distribution by its centre, spread and shape, and use the 68-95-99.7 rule for a normal distribution.",
    "You can explain why sample size sets precision (about 1/√n) but cannot fix a biased sample, using the 1936 Literary Digest poll.",
    "You can say what a correlation coefficient measures, why you must plot the data, and how Simpson's paradox can reverse a comparison.",
  ],
  concepts: [
    { id: "pl17.mean-median", name: "Mean versus median", description: "The mean adds everything and divides; the median is the middle value. With skewed data (incomes, delays) a few extreme values pull the mean far from the typical case.", competency: "pl-math", related: ["pl17.distribution-shape"] },
    { id: "pl17.distribution-shape", name: "Distribution: centre, spread, shape", description: "A distribution shows how often each value occurs. Describe it by centre (mean, median), spread (standard deviation, range) and shape (symmetric, skewed, fat-tailed). For a normal curve about 68 %, 95 % and 99.7 % lie within 1, 2 and 3 standard deviations.", competency: "pl-math", related: ["pl17.mean-median", "pl02.fat-tails"] },
    { id: "pl17.sampling", name: "Sampling: size and bias", description: "A random sample of n gives a margin of error of about 1/√n (±3 points for 1,000), almost regardless of population size; a biased sample stays biased however large it is.", competency: "pl-math", related: ["pl02.law-of-large-numbers", "pl02.survivorship-bias"] },
    { id: "pl17.correlation", name: "Correlation coefficient", description: "Pearson's r, from −1 to +1, measures how closely two variables follow a straight line. It says nothing about cause and can hide very different patterns (Anscombe's quartet).", competency: "pl-math", related: ["pl08.correlation-causation", "pl02.regression-to-mean", "pl17.simpsons-paradox"] },
    { id: "pl17.simpsons-paradox", name: "Simpson's paradox", description: "A trend that appears in every subgroup can reverse when the groups are combined, because the groups differ in size and difficulty (kidney stone treatments, 1986).", competency: "pl-math", related: ["pl17.correlation", "pl08.confounder"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Averages, spread, samples and correlation",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every week someone shows you an average: average delay, average cost per MW, average customer. Most bad decisions from data come not from wrong arithmetic but from the wrong summary: an average that hides a skew, a sample that was never representative, a correlation read as a cause. Four questions, asked politely, protect you and your department. Module 2 covered probability and module 8 the logic of evidence; this lesson gives you the statistics in between.`,
        },
        {
          kind: "md",
          md: md`### A puzzle first

Nine engineers in a room each earn KWD 1,000 a month. A billionaire investor walks in, with a monthly income of KWD 100,000. What is the average income in the room now?

The **mean** is $(9\times1{,}000 + 100{,}000)/10 = $ KWD 10,900. Nobody in the room earns anything close to that. The **median** (the middle value) is still KWD 1,000. Same data, two "averages", two completely different stories.

### Idea 1: mean versus median

| | |
|---|---|
| **Statement to memorise** | "The mean is pulled by extremes; the median is the middle. When data is skewed, report the median, or both." |
| **Mechanism** | The mean uses every value's size, so one huge value moves it. The median uses only order, so it ignores how extreme the extremes are. |
| **When to use which** | **Median** for incomes, house prices, project delays, response times: anything with a long tail on one side. **Mean** when totals matter (total budget = mean cost × number of projects) or the data is roughly symmetric. |
| **Example from your world** | Nine project delays in months: 1, 1, 2, 2, 3, 3, 4, 6, 23. Mean 5, median 3. "Our average delay is 5 months" and "a typical project is 3 months late" are both true; the one 23-month project is the real story. |
| **Non-example** | Heights of adult men in one country: roughly symmetric, so mean and median are almost equal and either works. |
| **Say it well** | "Is that the mean or the median? With delays, a couple of disasters can drag the mean a long way." |`,
        },
        { kind: "equation", formula: "pl17-mean" },
        {
          kind: "chart",
          chart: "bar",
          title: "Delays on 40 projects (illustrative)",
          xKey: "delay",
          xLabel: "Delay (months)",
          yLabel: "Number of projects",
          series: [{ key: "projects", label: "Projects" }],
          data: [
            { delay: "0 to 3", projects: 14 },
            { delay: "3 to 6", projects: 11 },
            { delay: "6 to 9", projects: 6 },
            { delay: "9 to 12", projects: 4 },
            { delay: "12 to 18", projects: 3 },
            { delay: "18 to 24", projects: 1 },
            { delay: "over 24", projects: 1 },
          ],
          caption: "Illustrative, not real data. A right-skewed distribution: most projects bunch at small delays, a long tail stretches to the right, and the mean sits to the right of the median. Delays, costs and incomes usually look like this.",
        },
        {
          kind: "md",
          md: md`### Idea 2: spread and shape

| | |
|---|---|
| **Statement to memorise** | "Describe data by its centre, its spread and its shape; the average alone is a third of the story." |
| **Spread** | The **range** (largest minus smallest) is simple but driven by extremes. The **standard deviation** is roughly the typical distance from the mean. |
| **The normal curve** | Many measurement errors and natural traits follow a symmetric **bell curve**, also called the Gaussian, after the German mathematician **Carl Friedrich Gauss** (1777 to 1855), who used it around 1809 for errors in astronomical observations. For a normal distribution, about **68 %** of values lie within 1 standard deviation of the mean, **95 %** within 2 and **99.7 %** within 3. |
| **Example** | A filling line puts a mean of 500 ml in each bottle, standard deviation 2 ml: about 95 % of bottles hold between 496 and 504 ml. |
| **Limits** | Many things that matter are **not** normal: incomes, city sizes, project overruns, financial losses are skewed or fat-tailed, so "three standard deviations" events happen far more often than the bell curve predicts (module 2, fat tails). |
| **Say it well** | "What does the spread look like? An average of 5 with everything between 4 and 6 is a different world from an average of 5 with one 23." |`,
        },
        {
          kind: "explain",
          prompt: "Why does the median of the nine project delays stay at 3 months even if the worst project's delay grows from 23 to 50 months, while the mean changes?",
          answer: "The median depends only on which value sits in the middle when the data is sorted; making the largest value larger does not change the order, so the middle value is still 3. The mean adds up all the values, so increasing one value by 27 months raises the total by 27 and the mean by 3 months, to 8.",
        },
        {
          kind: "timeline",
          title: "Five moments in the history of statistical thinking",
          events: [
            { year: 1886, label: "Galton: regression to the mean", detail: md`Tall parents have tall children, but less extreme ones.` },
            { year: 1896, label: "Pearson's correlation coefficient", detail: md`The $r$ still used today.` },
            { year: 1936, label: "Literary Digest poll fails", detail: md`2.4 million replies, wrong winner.` },
            { year: 1973, label: "Anscombe's quartet", detail: md`Same statistics, four different pictures.` },
            { year: 1986, label: "Kidney stone study", detail: md`A famous real case of Simpson's paradox.` },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the 1936 Literary Digest poll?",
          md: md`In **1936** the United States was in the middle of the **Great Depression**, the economic collapse that followed the 1929 stock market crash. President **Franklin D. Roosevelt**, whose "New Deal" had expanded government programmes, faced the Republican **Alf Landon**. The *Literary Digest*, a popular magazine that had called several earlier elections correctly, mailed about 10 million ballots, using lists such as telephone directories and car registrations, and received about **2.4 million** replies. It predicted a clear win for Landon. Roosevelt won about 61 % of the vote and 46 of 48 states. The American pollster **George Gallup**, with a far smaller but better-designed sample, called the winner correctly. It matters because it is the classic case of size failing to rescue a biased sample.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: samples, size and bias

| | |
|---|---|
| **Statement to memorise** | "Sample size buys precision, about $1/\sqrt{n}$; it cannot buy away bias." |
| **Margin of error** | For a simple random sample estimating a percentage, the 95 % margin of error is about $1/\sqrt{n}$: about ±10 points for 100 people, ±5 for 400, ±3 for 1,000, ±2 for 2,500. To **halve** the error you need **four times** the sample. |
| **Surprising fact** | For large populations, the margin of error hardly depends on the population size: 1,000 well-chosen people describe Kuwait about as precisely as they describe India. |
| **Bias** | If the sample is drawn from the wrong frame (telephone owners in 1936 were richer than average) or the people who reply differ from those who do not (**non-response**), adding more of the same people adds confidence, not accuracy. Historians still debate how much of the Digest's error came from each. |
| **Example from your world** | A satisfaction survey sent only to customers who registered online, or a soiling study using only the cleanest-kept panels, can be large and still wrong. |
| **Say it well** | "How was the sample chosen? A big sample from the wrong people is just a confident mistake." |`,
        },
        { kind: "equation", formula: "pl17-margin-of-error" },
        {
          kind: "explain",
          prompt: "The Literary Digest had 2.4 million replies and Gallup far fewer. Why was Gallup more accurate?",
          answer: "Precision only shrinks the random error; it does nothing about systematic error. The Digest's sample came from lists that over-represented better-off voters, and those who chose to reply differed from those who did not, so its huge sample measured the wrong population very precisely. Gallup's smaller sample was designed to resemble the electorate, so its larger random error was much smaller than the Digest's bias.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Galton and Pearson?",
          md: md`**Francis Galton** (1822 to 1911) was an English Victorian scientist and explorer, a half-cousin of Charles Darwin. Studying the heights of parents and children in the 1880s, he noticed that children of very tall parents were tall, but on average less extreme: he called it **regression** towards the mean, and developed the idea of **correlation**. His follower **Karl Pearson** (1857 to 1936), at University College London, gave the correlation coefficient its standard formula in **1896** and founded one of the first statistics departments. Both also promoted **eugenics**, the idea of improving populations by controlling who has children, which later fed into discriminatory laws and is now rejected. They matter because the tools they built, regression and correlation, are used in every field today.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: correlation, and what it hides

| | |
|---|---|
| **Statement to memorise** | "Correlation measures how closely two things move together along a straight line; it is not cause, and it can hide very different patterns." |
| **The number** | Pearson's $r$ runs from $-1$ (perfect downward line) through 0 (no straight-line relation) to $+1$ (perfect upward line). $r = 0$ does not mean "no relation": a perfect U-shape can have $r = 0$. |
| **Anscombe's quartet** | In 1973 the British statistician **Frank Anscombe** published four small data sets with the same mean of $x$ (9) and $y$ (7.50), the same correlation ($r \approx 0.816$) and the same best-fit line ($y = 3 + 0.5x$). Plotted, one is a fair straight-line scatter, one a smooth curve, one a perfect line with one outlier, and one a vertical stack with a single far point. **Lesson: always plot the data.** |
| **Not cause** | Ice cream sales and drownings correlate (both rise in summer). A third factor, a **confounder**, can drive both (module 8). Extreme results also drift back towards the average on remeasurement (regression to the mean, module 2). |
| **Say it well** | "What does the scatter plot look like? And what else changes along with both?" |

**Simpson's paradox.** In 1986 a London hospital study (Charig and colleagues, in the *BMJ*) compared two kidney stone treatments. Overall, treatment B looked better. Split by stone size, A was better for **both** small and large stones:

| | Treatment A | Treatment B |
|---|---|---|
| Small stones | 81 of 87 (93 %) | 234 of 270 (87 %) |
| Large stones | 192 of 263 (73 %) | 55 of 80 (69 %) |
| **All stones** | **273 of 350 (78 %)** | **289 of 350 (83 %)** |

How? Doctors gave A, the more invasive treatment, mostly to **large** stones, the hard cases. B got mostly easy cases. Combining the groups compares hard cases with easy ones. Stone size is the confounder.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Details to check before you quote them",
          md: md`- The Literary Digest figures (about 10 million ballots mailed, about 2.4 million returned) are as usually reported; sources differ slightly. The share of the error due to the sampling frame versus non-response is debated (an analysis by Peverill Squire in 1988 emphasised non-response).
- The kidney stone figures are as reproduced in statistics textbooks from Charig et al. (1986); the original paper compared more treatments, and the A and B labels are the textbooks' simplification.`,
        },
        { kind: "sources", refs: ["pl17-r8", "pl17-r9", "pl17-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Reading the numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Summarise nine project delays honestly",
          given: md`Illustrative delays (months) on nine projects: 1, 1, 2, 2, 3, 3, 4, 6, 23. Report a fair summary.`,
          steps: [
            { md: md`**Mean:** total $= 45$, so mean $= 45/9 = 5$ months.` },
            { md: md`**Median:** the values are already sorted; the 5th of 9 is **3 months**.` },
            { md: md`**Range:** $23 - 1 = 22$ months.` },
            { md: md`**Mean without the outlier:** $22/8 = 2.75$ months. One project accounts for nearly half of all the delay ($23/45 = 51\%$).` },
            { md: md`**Summary sentence:** "A typical project ran 3 months late (median); one project ran 23 months late and accounts for half of all delay months, which lifts the mean to 5."` },
          ],
          result: md`The honest summary gives the median, names the outlier and explains its effect on the mean. It also points management to the right question: what happened on the 23-month project?`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: how big must the survey be?",
          given: md`You plan a survey of residential customers on smart meters. Use the margin of error $\approx 1/\sqrt{n}$ (95 %, for a percentage).`,
          steps: [
            { md: md`With $n = 400$: $1/\sqrt{400} = 1/20$.` },
            { md: md`Margin of error $= 0.05$, that is ±5 percentage points.`, hidden: true, check: { prompt: "Margin of error with n = 400 (percentage points)", answer: 5, unit: "points", tolerance: { abs: 0.1 } } },
            { md: md`For ±2 points you need $1/\sqrt{n} = 0.02$, so $\sqrt{n} = 50$.` },
            { md: md`$n = 2{,}500$ respondents.`, hidden: true, check: { prompt: "Sample size for ±2 points", answer: 2500, tolerance: { abs: 0 } } },
          ],
          result: md`Going from ±5 to ±2 points needs more than six times the sample, because precision grows only with the square root of $n$. And none of it helps if the 2,500 come from a biased list.`,
        },
        {
          kind: "question",
          question: {
            id: "pl17-l04-p1",
            type: "mcq",
            prompt: "In the kidney stone study, treatment A was better for small stones and for large stones, but worse overall. What explains this?",
            options: [
              "An arithmetic error in the totals",
              "A was used mostly on large stones, the harder cases, so the combined figure compares unlike groups",
              "The sample was too small to be meaningful",
              "Treatment B improved over time",
            ],
            answer: 1,
            explanation: md`Stone size is a confounder: it affects both which treatment was chosen and the chance of success. Within each size group, A wins; combining hides that A carried the harder cases.`,
            concepts: ["pl17.simpsons-paradox"],
            difficulty: 2,
          },
        },
        {
          kind: "explain",
          prompt: "Why did Anscombe argue that you must plot data before trusting a correlation coefficient?",
          answer: "Because the same r, means and best-fit line can come from very different patterns: a fair linear scatter, a curve, a perfect line spoiled by one outlier, or a single far point creating the whole relation. The coefficient summarises only how well a straight line fits, so it cannot tell these apart; a picture can, in seconds.",
        },
      ],
    },
    {
      layer: "field",
      title: "Four questions for any number",
      blocks: [
        {
          kind: "ask",
          title: "Ask of any statistic in a report or a meeting",
          items: [
            "Which average is this, mean or median, and what does the distribution look like?",
            "What is the spread: range, standard deviation, or the worst few cases?",
            "Where did the sample come from, how was it chosen, and who did not reply?",
            "Compared with what, and could a third factor (size, location, difficulty) explain the difference?",
          ],
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **Averaging averages.** The mean of five regional averages is not the national average unless the regions are the same size.
- **"Statistically significant" read as "important".** With a big sample, tiny differences become significant; ask how big the effect is.
- **Reporting the mean of a skewed variable alone.** Delays, costs and incomes need the median and the tail.
- **Comparing groups that differ in difficulty.** Contractor X's projects may look slower because X gets the hardest sites: Simpson's paradox at work.`,
        },
        { kind: "scenario", scenario: "pl17-s1" },
        {
          kind: "xref",
          to: "pl08-l02",
          note: "Correlation, confounders and the replication crisis are treated in depth in module 8.",
        },
        {
          kind: "xref",
          to: "pl02-l03",
          note: "Regression to the mean, small samples and survivorship bias are in module 2.",
        },
        {
          kind: "question",
          question: {
            id: "pl17-l04-p2",
            type: "short",
            prompt: md`Your director forwards a report: "The average cost overrun on our last 12 projects was 18 %, so we will add 18 % contingency to all new projects." Write a short reply (80 to 140 words) that asks for the right statistics and explains, in plain words, why one average may be the wrong basis for contingency.`,
            rubric: [
              "Asks for the median and the spread (or the distribution) of the overruns, not just the mean.",
              "Explains that overruns are usually skewed: one or two large overruns can lift the mean, so a typical project may need less and risky ones much more.",
              "Notes that 12 projects is a small sample and asks whether they are comparable to the new ones (type, size, contract).",
              "Suggests a better basis: contingency by project type or risk, or a percentile (for example the level 80 % of projects stayed within).",
              "Respectful in tone towards the director.",
            ],
            modelAnswer: md`"Thank you, this is a useful starting point. Before we fix 18 % for everything, could we see the median and the spread of those 12 overruns? Overruns are usually skewed: if one or two projects overran by 60 or 80 %, they would pull the mean up, while most projects needed much less. In that case a flat 18 % would be too much for simple projects and far too little for the risky ones. Twelve projects is also a small sample, so it would help to group them by type and contract. A better rule might be contingency by project category, set at the level that about 80 % of similar past projects stayed within. I am happy to prepare the table."`,
            explanation: md`Contingency is about the tail, not the centre: the mean alone hides both the typical case and the risk.`,
            concepts: ["pl17.mean-median", "pl17.distribution-shape", "pl17.sampling"],
            difficulty: 2,
          },
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl17" }, caption: "How the ideas of this module connect, and their links to modules 2, 4 and 8." },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl17-s1",
      title: "The consultant's average",
      context: md`You are in a ministry meeting. A consultant presents a comparison of two contractors to support a decision on a new tender. You have five minutes of questions.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The consultant says: "Contractor X's projects were delayed by an average of 7 months; contractor Y's by 4 months. We recommend Y." The director looks at you. What do you ask first?`,
          choices: [
            { text: "\"How many projects is each average based on, and what were the medians?\"", next: "n2", score: 9, feedback: "Good: sample size and the right average are the first two checks." },
            { text: "\"Agreed, Y is clearly better.\"", score: 1, feedback: "You have accepted a single mean with no idea of sample, spread or comparability." },
            { text: "\"Averages are meaningless, I do not trust consultants.\"", score: 2, feedback: "Hostile and unhelpful: the numbers may be useful once examined." },
          ],
        },
        n2: {
          md: md`The consultant answers: "X had 6 projects, median delay 3 months, but one was delayed 24 months. Y had 10 projects, median delay 4 months." What next?`,
          choices: [
            { text: "\"So the typical X project was actually less delayed. Were the projects comparable in size and difficulty?\"", next: "n3", score: 10, feedback: "You read the median correctly and moved to the confounder question." },
            { text: "\"Then let's exclude the 24-month project and recompute.\"", next: "n3", score: 5, feedback: "Partly right: the outlier matters, but you should understand it rather than delete it." },
            { text: "\"Fine, the mean still favours Y.\"", score: 2, feedback: "With a skewed distribution and one extreme case, the mean is a weak basis for a decision." },
          ],
        },
        n3: {
          md: md`It emerges that X was given the three largest grid-connected projects, including the one delayed 24 months by a late substation; Y's projects were mostly small rooftop schemes. What do you recommend?`,
          choices: [
            { text: "Compare the contractors within similar project types, and look separately at the cause of the 24-month delay before deciding.", score: 10, feedback: "Exactly: project type is a confounder (Simpson's paradox), and the outlier's cause may not be the contractor's fault." },
            { text: "Choose X, because its median was lower.", score: 5, feedback: "Better than the mean, but you still need a like-for-like comparison." },
            { text: "Choose Y, as recommended.", score: 2, feedback: "The comparison was between unlike groups; the recommendation does not follow from the data." },
          ],
        },
      },
      concepts: ["pl17.mean-median", "pl17.sampling", "pl17.simpsons-paradox"],
    },
  ],
  quiz: [
    {
      id: "pl17-l04-q1",
      type: "numeric",
      prompt: "Nine people each earn KWD 1,000 a month and one earns KWD 100,000. What is the mean monthly income (KWD)?",
      answer: 10900,
      tolerance: { abs: 1 },
      unit: "KWD",
      explanation: md`$(9\times1{,}000 + 100{,}000)/10 = 10{,}900$. The median is 1,000: with skewed data the two tell different stories.`,
      concepts: ["pl17.mean-median"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl17-l04-q2",
      type: "mcq",
      prompt: "For a right-skewed variable such as project delays or household income, how do the mean and median usually compare?",
      options: [
        "The mean is above the median",
        "The mean is below the median",
        "They are always equal",
        "The median is always zero",
      ],
      answer: 0,
      explanation: md`The long right tail pulls the mean up; the median stays with the typical case.`,
      concepts: ["pl17.mean-median", "pl17.distribution-shape"],
      difficulty: 1,
    },
    {
      id: "pl17-l04-q3",
      type: "numeric",
      prompt: md`Roughly what is the 95 % margin of error, in percentage points, for a simple random sample of 1,000 people estimating a percentage? Use $1/\sqrt{n}$.`,
      answer: 3.2,
      tolerance: { abs: 0.2 },
      unit: "points",
      explanation: md`$1/\sqrt{1{,}000} = 0.0316$, about ±3 points. (The more exact $1.96\sqrt{0.25/n}$ gives 3.1.)`,
      concepts: ["pl17.sampling"],
      difficulty: 2,
    },
    {
      id: "pl17-l04-q4",
      type: "mcq",
      prompt: "What is the main lesson of the 1936 Literary Digest poll?",
      options: [
        "Polls should always have more than a million replies",
        "A huge sample cannot fix a biased way of choosing who is in it",
        "Elections cannot be predicted",
        "Telephone surveys are always accurate",
      ],
      answer: 1,
      explanation: md`About 2.4 million replies from lists that over-represented better-off voters, plus non-response, predicted the wrong winner; Gallup's smaller, better-designed sample was right.`,
      concepts: ["pl17.sampling"],
      difficulty: 1,
    },
    {
      id: "pl17-l04-q5",
      type: "multi",
      prompt: "Which statements about the correlation coefficient r are correct? (Select all that apply.)",
      options: [
        "r = 0.9 shows that one variable causes the other",
        "r measures how closely the data follow a straight line",
        "Two data sets with the same r can look completely different when plotted",
        "r = 0 means there is no relationship of any kind",
        "r ranges from −1 to +1",
      ],
      answer: [1, 2, 4],
      explanation: md`$r$ measures linear association only. A strong U-shape can have $r = 0$, and correlation is not cause. Anscombe's quartet shows identical $r$ with different patterns.`,
      concepts: ["pl17.correlation"],
      difficulty: 2,
    },
    {
      id: "pl17-l04-q6",
      type: "decision",
      prompt: md`A report shows hospitals in region North have a higher death rate than region South, and proposes moving funding to South's management model. North takes most of the country's serious trauma cases. What is the best response?`,
      options: [
        { text: "Accept: the death rate is the clearest outcome measure.", score: 0, feedback: "It compares unlike case mixes: the Simpson's paradox trap." },
        { text: "Ask for death rates compared within the same case types (severity-adjusted) before drawing any conclusion.", score: 1, feedback: "Right: case severity is a likely confounder, so compare like with like." },
        { text: "Reject the report: death rates should never be compared.", score: 0.3, feedback: "Too strong: they can be compared once adjusted for case mix." },
      ],
      explanation: md`When groups differ in difficulty, combined rates can mislead or even reverse; split or adjust by the confounder.`,
      concepts: ["pl17.simpsons-paradox", "pl17.correlation"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl17-l04-f1", front: "Mean versus median: which one does an extreme value pull?", back: "The mean; the median only depends on the middle of the sorted data.", concepts: ["pl17.mean-median"] },
    { id: "pl17-l04-f2", front: "When should you report the median rather than the mean?", back: "For skewed data with a long tail: incomes, house prices, delays, response times.", concepts: ["pl17.mean-median"] },
    { id: "pl17-l04-f3", front: "The 68-95-99.7 rule", back: "For a normal distribution, about 68 %, 95 % and 99.7 % of values lie within 1, 2 and 3 standard deviations of the mean.", concepts: ["pl17.distribution-shape"] },
    { id: "pl17-l04-f4", front: "When does the 68-95-99.7 rule fail?", back: "For skewed or fat-tailed data (incomes, overruns, losses): extremes are far more common than the bell curve predicts.", concepts: ["pl17.distribution-shape"] },
    { id: "pl17-l04-f5", front: "Margin of error for a random sample of n (95 %, a percentage)", back: md`About $1/\sqrt{n}$: ±3 points for 1,000 people.`, concepts: ["pl17.sampling"] },
    { id: "pl17-l04-f6", front: "To halve a survey's margin of error you need...", back: "Four times the sample size.", concepts: ["pl17.sampling"] },
    { id: "pl17-l04-f7", front: "Why did the 1936 Literary Digest poll fail with 2.4 million replies?", back: "Biased sample: its lists over-represented better-off voters and many did not reply. Size cannot fix bias.", concepts: ["pl17.sampling"] },
    { id: "pl17-l04-f8", front: "What does Pearson's r measure?", back: "How closely two variables follow a straight line, from −1 to +1.", concepts: ["pl17.correlation"] },
    { id: "pl17-l04-f9", front: "Anscombe's quartet (1973) teaches...", back: "Always plot the data: four data sets share means, r and best-fit line but look completely different.", concepts: ["pl17.correlation"] },
    { id: "pl17-l04-f10", front: "Simpson's paradox in one sentence", back: "A trend in every subgroup can reverse when the groups are combined, because the groups differ in size or difficulty.", concepts: ["pl17.simpsons-paradox"] },
    { id: "pl17-l04-f11", front: "At the ministry: contractor X looks slower than Y on average. What do you check?", back: "Whether X got harder projects (a confounder), and the medians and sample sizes behind each average.", concepts: ["pl17.simpsons-paradox", "pl17.mean-median"] },
  ],
};

export default lesson;
