import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl02-l03",
  title: "Randomness, samples and survivors",
  summary:
    "Five ideas about how luck fools us: the law of large numbers, the law of small numbers, the gambler's fallacy (and the hot hand), regression to the mean and survivorship bias. You learn why small samples produce extremes, why a streak does not make the next outcome due, why the best and worst performers drift back towards average, and why the stories you hear come only from those who survived.",
  minutes: 50,
  takeaway: "Before crediting a result to a cause, ask whether luck, a small sample, a return to the average or a missing group of failures would have produced it anyway.",
  apply: "This week, pick one claim of improvement or success you hear at work or in the news (a programme, a ranking, a success story). Ask 'would we have seen this anyway?', write down which of the five ideas applies, and what comparison would settle it.",
  objectives: [
    "You can state each of the five ideas, its origin, its evidence and its limits.",
    "You can compute a standard error and predict regression to the mean from a correlation.",
    "You can tell the true story of Abraham Wald and the bombers, including what the popular telling adds.",
    "You can catch regression and survivorship in claims about interventions, rankings and success stories.",
  ],
  concepts: [
    { id: "pl02.law-of-large-numbers", name: "Law of large numbers", description: "The average of many independent observations converges to the expected value; the noise in an average shrinks with the square root of the sample size.", competency: "pl-probability", related: ["pl02.small-numbers", "pl02.expected-value"] },
    { id: "pl02.small-numbers", name: "Law of small numbers", description: "The mistaken belief that small samples resemble the population; small groups produce the most extreme results, in both directions.", competency: "pl-probability", related: ["pl02.law-of-large-numbers"] },
    { id: "pl02.gamblers-fallacy", name: "Gambler's fallacy", description: "Believing that after a streak, independent random events are due to even out; the law of large numbers works by dilution, not correction.", competency: "pl-probability", related: ["pl02.law-of-large-numbers"] },
    { id: "pl02.regression-to-mean", name: "Regression to the mean", description: "Extreme results are partly luck, so the next measurement of the same thing tends to be closer to average, with no cause needed.", competency: "pl-probability", related: ["pl02.small-numbers"] },
    { id: "pl02.survivorship-bias", name: "Survivorship bias", description: "Drawing conclusions from the cases that survived a selection process and ignoring those that did not, because they are invisible.", competency: "pl-probability", related: ["pl02.base-rate"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Five ways luck fools us",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will be shown many "results": the district whose outages fell after a new programme, the contractor ranked first last year, the founder who dropped out and became rich, the plant that beat its yield forecast. Many of these are luck dressed up as cause. Knowing these five ideas lets you ask the one question that saves money: **would we have seen this anyway?**`,
        },
        {
          kind: "timeline",
          title: "How we learned that luck fools us",
          events: [
            { year: 1713, label: "Jacob Bernoulli's law of large numbers published" },
            { year: 1814, label: "Laplace describes the gambler's fallacy" },
            { year: 1837, label: "Poisson names the law of large numbers" },
            { year: 1886, label: "Galton finds regression in heights" },
            { year: 1943, label: "Wald's memoranda on aircraft damage" },
            { year: 1971, label: "Tversky and Kahneman: the law of small numbers" },
            { year: 1985, label: "The hot hand called a fallacy" },
            { year: 2018, label: "Miller and Sanjurjo reopen the hot hand" },
          ],
          caption: "The mathematics came first; the psychology of how we misread it came two centuries later.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Jacob Bernoulli and Poisson?",
          md: md`**Jacob Bernoulli** (1655 to 1705) was the eldest mathematician of the Basel family you met in lesson 2 and professor of mathematics at the University of Basel in Switzerland. Europe was just discovering that chance could be measured: insurance, life annuities and the first population statistics were appearing. He spent about twenty years on what he called his "golden theorem", that observed frequencies settle towards the true chance as trials grow. His book *Ars Conjectandi* ("The Art of Conjecturing") was published in 1713 by his nephew Nicolaus, eight years after his death. **Siméon Denis Poisson** (1781 to 1840), a leading French mathematician of the Napoleonic era, gave it the name "law of large numbers" in an 1837 book on the probability of court judgements. **Why it matters here:** this theorem is why insurance, polls and quality control work at all.`,
        },
        {
          kind: "md",
          md: md`### 1. The law of large numbers

- **Memorise:** Over many independent trials, the average gets close to the expected value, and the error shrinks with the square root of the number of trials.
- **Origin:** Jacob Bernoulli proved the first version (for coin-like trials) in *Ars Conjectandi*, published in 1713 after his death. Siméon Denis Poisson gave it the name "law of large numbers" in 1837.
- **Why it holds:** Random errors in independent trials point in different directions and partly cancel. The spread of the average falls like $1/\sqrt{n}$:`,
        },
        { kind: "equation", formula: "pl02-standard-error" },
        {
          kind: "chart",
          chart: "line",
          title: "How noisy is a measured share? (true share 50 %)",
          xKey: "n",
          xLabel: "Sample size",
          yLabel: "Standard error (percentage points)",
          series: [{ key: "se", label: "Standard error, points" }],
          data: [
            { n: "10", se: 15.8 },
            { n: "25", se: 10 },
            { n: "50", se: 7.1 },
            { n: "100", se: 5 },
            { n: "250", se: 3.2 },
            { n: "500", se: 2.2 },
            { n: "1,000", se: 1.6 },
          ],
          caption: "With 10 cases a 50 % truth routinely shows up as 35 % or 65 %; with 1,000 it stays within about 3 points. Halving the error needs four times the data.",
        },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Solid** (a theorem).
- **Limits:** It needs independent trials and a finite average. Correlated events (all plants hit by the same sandstorm) do not cancel. Fat-tailed quantities converge very slowly or not at all (lesson 4).
- **Example:** An insurer can price car accidents for a million drivers; it cannot price one driver.
- **Say it well:** "Over enough cases it averages out; with ten cases, it really does not."

### 2. The law of small numbers

- **Memorise:** Small samples are noisy, so the most extreme results, best and worst, come from the smallest groups.
- **Origin:** Amos Tversky and Daniel Kahneman (the Israeli psychologists introduced in lesson 1), "Belief in the law of small numbers" (*Psychological Bulletin*, 1971), about research psychologists who trusted small samples too much. Their 1974 *Science* paper gave the hospital problem: a large hospital has about 45 births a day, a small one about 15. Which records more days when over 60 % of babies are boys? Most people say "about the same". The small hospital does, by far.
- **Why it holds:** By the standard error above, a 15-birth day swings much more than a 45-birth day. Exact binomial calculation: the chance of more than 60 % boys is about **15 %** on a 15-birth day and about **7 %** on a 45-birth day.
- **Evidence strength:** **Solid.** The statistics are certain; the human tendency to ignore sample size replicates well.
- **Limits:** A small sample can still be informative if the effect is very large.
- **Example:** Kahneman retells (from the work of Howard Wainer, an American statistician) that the US counties with the lowest kidney-cancer rates are mostly rural and sparsely populated, and so are the counties with the highest: small populations produce extreme rates both ways.
- **Say it well:** "It is a small sample, so I would expect it to look extreme either way."

### 3. The gambler's fallacy (and the hot hand)

- **Memorise:** A coin has no memory. After five reds, black is not "due".
- **Origin:** Pierre-Simon Laplace (the French mathematician from lesson 1) described it in his *Philosophical Essay on Probabilities* (1814), including expectant fathers who worried that a run of boys born in their town that month made a girl more likely for them. Tversky and Kahneman's 1971 paper linked it to the law of small numbers: people expect even short runs to look balanced.
- **Why it holds:** The law of large numbers works by **dilution**, not correction. A run of five reds is not compensated by future blacks; it simply becomes a smaller share of a growing total.
- **Evidence strength:** **Solid** for independent events. The mirror belief, the **hot hand** (a player who has scored is more likely to score again), was called a fallacy by psychologists Thomas Gilovich, Robert Vallone and Amos Tversky (1985), who studied the shooting records of American professional basketball players; economists Joshua Miller and Adam Sanjurjo (2018) found a subtle bias in that analysis, and corrected data suggest a modest real hot hand in basketball shooting. So: **contested** for skilled performance.
- **Limits:** Only for independent events. Where outcomes have memory (a fatigued crew, a supplier who has missed two deliveries, card games without reshuffling), the past does inform the future.
- **Example:** "We have had three dusty weeks, so next week must be clear." Weather has some persistence, but there is no ledger that has to balance.
- **Say it well:** "The dice do not know what happened last time."`,
        },
        {
          kind: "explain",
          prompt: "How can the average of many coin tosses settle towards 50 % if a run of five reds is never 'corrected' by extra blacks later?",
          answer: "The streak is not cancelled; it is diluted. Five extra reds out of 10 tosses is a big share, but the same five out of 10,000 tosses is almost nothing. Future tosses are still 50:50, so as the total grows the old streak becomes a smaller and smaller part of it and the average drifts towards 50 %. No future toss 'owes' anything to the past.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is Monte Carlo?",
          md: md`**Monaco** is a tiny independent principality on the Mediterranean coast between France and Italy. Its district of **Monte Carlo** opened a casino in the 1860s that became the most famous gambling house in Europe, visited by aristocrats and the newly rich. In 1913, the year before the First World War broke out, it was at the height of its glamour. Its name was later borrowed for **Monte Carlo simulation**, the method of running a model thousands of times with random inputs (module m08). **Why it matters here:** the casino is the setting of the most repeated story about the gambler's fallacy.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "The Monte Carlo 1913 story",
          md: md`A widely repeated story says that at the Monte Carlo casino in August 1913 black came up 26 times in a row at roulette and gamblers lost heavily betting on red. It appears in many popular books, but this module could not confirm a primary source. Tell it as "a famous story" or check a contemporary source before stating it as fact.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Francis Galton?",
          md: md`**Francis Galton** (1822 to 1911) was an English scientist of the Victorian age, when Britain was at the height of its empire and wealthy gentlemen often did science privately. He was a half-cousin of **Charles Darwin**, and after Darwin's *On the Origin of Species* (1859) he turned to heredity, measuring thousands of people. He developed the ideas of **regression** and **correlation**, helped make fingerprints usable for identification and published early weather maps. He also founded **eugenics**, the idea of "improving" human populations by controlling who has children, which later fed discriminatory laws in several countries and is now rejected. Historians see him both as a founder of modern statistics and as the source of that harmful movement. **Why it matters here:** regression to the mean was discovered in the heights of parents and children.`,
        },
        {
          kind: "md",
          md: md`### 4. Regression to the mean

- **Memorise:** An extreme result is partly luck, so the next one tends to be closer to average, with no cause needed.
- **Origin:** Francis Galton, "Regression towards mediocrity in hereditary stature" (1886): unusually tall parents tended to have children shorter than themselves, and unusually short parents taller children. Kahneman tells how, as a young psychologist in Israel in the 1960s teaching Israeli Air Force flight instructors, he was told that praise for a good landing was followed by a worse one and criticism of a bad landing by a better one; regression explains both with no effect of the feedback.
- **Why it holds:** Any measured performance is skill plus luck. Selecting the top (or bottom) selects for good (or bad) luck too, and luck does not repeat. With correlation $r$ between periods, only the share $r$ of the deviation is expected to persist:`,
        },
        { kind: "equation", formula: "pl02-regression" },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Solid** (a statistical necessity whenever $r < 1$).
- **Limits:** It is about prediction for a group, not a law that each individual must decline; and it does not mean everyone converges to the average over time (the spread of the whole population stays the same).
- **Example:** The "Sports Illustrated cover jinx" (*Sports Illustrated* is a long-running American sports magazine): athletes appear on the cover after an exceptional run, which is usually followed by a more ordinary one.
- **Say it well:** "Some of that was a good year; I would expect it to come back a bit either way."`,
        },
        {
          kind: "explain",
          prompt: "Why do the worst-performing teams or substations tend to improve the next year even if nothing is done?",
          answer: "Every measured result is part skill and part luck. When you pick the worst performers, you pick the ones with poor underlying quality and also the ones that had an unlucky year. The bad luck does not repeat, so on average their next result moves back towards the mean. Only the share r of their deviation, set by the year-to-year correlation, is expected to persist.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the bombing war over Europe?",
          md: md`The **Second World War** (1939 to 1945) was fought between the **Allies** (mainly Britain, the Soviet Union and, from December 1941, the United States) and the **Axis** (mainly Nazi Germany, Italy and Japan). From 1942 and 1943, British and American bombers flew from airfields in England over Germany and occupied Europe to destroy factories, railways and cities: the British mostly by night, the Americans mostly by day. Losses were terrible. On the worst raids, around one bomber in five did not come back, and Britain's Bomber Command alone lost about 55,000 aircrew during the war. The bombing of cities also killed very many civilians and is still debated by historians. Armour was heavy, so every kilogram added cost speed, range or bombs. **Why it matters here:** where to put the armour was a life-and-death question, and the only data came from the aircraft that returned.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Abraham Wald?",
          md: md`**Abraham Wald** (1902 to 1950) was born to a Jewish family in Kolozsvár, then in the Austro-Hungarian Empire and now Cluj-Napoca in Romania. He studied mathematics in Vienna, but as a Jew he could not get a university post there and worked on economics instead. When Nazi Germany annexed Austria in 1938 he emigrated to the United States; most of the family he left behind were killed in the Holocaust. At **Columbia University** in New York he joined the **Statistical Research Group**, a wartime team of leading statisticians (Milton Friedman, later a Nobel economist, was another) who solved military problems with data. There he also created **sequential analysis**, a method for deciding how many tests are enough. He died in a plane crash in India in 1950. **Why it matters here:** his work on damaged aircraft is the classic case of survivorship bias, and he is a real person whose story deserves to be told accurately.`,
        },
        {
          kind: "md",
          md: md`### 5. Survivorship bias

- **Memorise:** If you only look at the survivors, you only learn what survivors have in common, which may be nothing to do with why they survived.
- **Origin:** The classic case is **Abraham Wald**, a statistician at the Statistical Research Group at Columbia University during the Second World War. He wrote memoranda (1943) on estimating how vulnerable different parts of an aircraft were, using only the damage on aircraft that came back. The key insight: hits on the returning aircraft show where an aircraft **can** be hit and survive; the parts with few holes are where hits brought aircraft down.
- **Caveat on the popular telling:** The famous picture of a plane covered in red dots is a modern illustration, not from Wald's work. The dramatic version, in which officers wanted to armour the holes and Wald overruled them, is not documented in that form. Mangel and Samaniego (1984) explain that his real contribution was a careful statistical method; how much it changed actual armour decisions is not well recorded.
- **Why it holds:** The selection process (surviving, staying in business, being written about) filters the data before you see it. The failures that would contradict the lesson are missing.
- **Evidence strength:** **Solid** as logic; well documented in finance, where databases that drop closed funds overstate average returns.
- **Limits:** Not every lesson from survivors is wrong; the test is whether the failures shared the same trait.
- **Example:** "Many billionaires dropped out of university." So did very many people who did not become billionaires; you do not hear their stories.
- **Say it well:** "We are only hearing from the ones who made it; I wonder what the ones who did not had in common."`,
        },
        {
          kind: "matrix",
          title: "Survivorship: what you see vs what you do not",
          xAxis: ["Lacked the trait", "Had the trait"],
          yAxis: ["Failed (invisible)", "Succeeded (visible)"],
          cells: [
            { label: "Successes without it", detail: "Often ignored because they spoil the story" },
            { label: "Successes with it", detail: "The interviews, books and diwaniya stories" },
            { label: "Failures without it", detail: "Invisible" },
            { label: "Failures with it", detail: "Invisible, and the cell that decides whether the trait matters" },
          ],
          caption: "You need all four cells to judge a trait. Success stories show only the top row, mostly the top-right cell.",
        },
        {
          kind: "explain",
          prompt: "Why did the parts of returning aircraft with few bullet holes deserve the armour, rather than the parts with many?",
          answer: "Hits were spread over the whole aircraft, but only aircraft that survived came back to be counted. Many holes in a part show that aircraft can be hit there and still return. Few holes in a part mean the aircraft hit there tended not to return, so those hits were the deadly ones. The missing aircraft carry the information, and the gaps in the data point to it.",
        },
        { kind: "sources", refs: ["pl02-r4", "pl02-r5", "pl02-r7"] },
      ],
    },
    {
      layer: "applied",
      title: "Separating luck from cause",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Did the new maintenance programme cut outages?",
          given: md`Illustrative. A distribution network has substations averaging 20 unplanned outages a year. Last year the 10 worst averaged 40. They received a new maintenance programme, and this year they averaged 28. A report credits the programme with a 30 % reduction. From past years, the correlation between a substation's outage count in one year and the next is about $r = 0.4$.`,
          steps: [
            { md: md`**Baseline prediction with no programme:** $\hat y = \bar y + r(x - \bar x) = 20 + 0.4 \times (40 - 20) = 28$.` },
            { md: md`**Expected fall from regression alone:** $(40 - 28)/40 = 30\%$.` },
            { md: md`**Observed:** 28. **Effect attributable to the programme:** $28 - 28 = 0$ on this evidence.` },
            { md: md`**A fair test:** compare with a group of similar worst-performing substations that did not get the programme (or rank them, then assign the programme to half by lot).` },
          ],
          result: md`The whole 30 % "improvement" is what regression predicts with no programme at all. This does not prove the programme is useless; it proves this report cannot show it works. Always select a comparison group that was also chosen for being extreme.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: the top-ranked contractor and the fund database",
          given: md`Illustrative. **(a)** Contractor safety audit scores average 60. Last year's top contractor scored 85. Year-to-year correlation of scores is 0.6. **(b)** A database of 100 investment funds shows the 60 still operating averaged 8 % a year. The 40 that closed averaged -2 % a year before closing (treat the periods as comparable).`,
          steps: [
            { md: md`(a) Predicted score this year: $60 + 0.6 \times (85 - 60)$.` },
            { md: md`= **75**.`, hidden: true, check: { prompt: "Predicted score for the top contractor", answer: 75, unit: "points", tolerance: { abs: 0.5 } } },
            { md: md`(b) Average over all 100 funds: $0.6 \times 8 + 0.4 \times (-2)$.` },
            { md: md`= **4 %** a year: half the figure the survivors suggest.`, hidden: true, check: { prompt: "Average return across all 100 funds (%)", answer: 4, unit: "%/yr", tolerance: { abs: 0.1 } } },
          ],
          result: md`(a) A fall from 85 to about 75 is the expected result, not a sign the contractor has become careless. (b) Dropping the dead funds doubles the apparent return: survivorship bias in one line.`,
        },
        {
          kind: "question",
          question: {
            id: "pl02-l03-p1",
            type: "numeric",
            prompt: md`A survey of 50 inverters on a plant estimates the share with a recurring fault. To halve the standard error of that estimate, how many inverters do you need to survey?`,
            answer: 200,
            tolerance: { abs: 0.5 },
            unit: "inverters",
            explanation: md`$\text{SE} \propto 1/\sqrt{n}$. Halving SE needs $\sqrt{n}$ to double, so $n$ must be multiplied by 4: $4 \times 50 = 200$.`,
            concepts: ["pl02.law-of-large-numbers"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Asking 'would we have seen this anyway?'",
      blocks: [
        {
          kind: "md",
          md: md`### Where these ideas show up

| Claim you hear | Idea to check | Question to ask |
|---|---|---|
| "After the training, the worst teams improved." | Regression to the mean | "Did similar teams without training improve too?" |
| "This contractor was top last year, so he is the best." | Regression, small numbers | "How consistent are rankings from year to year?" |
| "The pilot site beat its forecast by 6 %." | Small numbers | "How big is the normal year-to-year variation for one site?" |
| "Three bad months in a row: next month must be good." | Gambler's fallacy | "Is there any reason the months are linked?" |
| "Successful founders all take big risks." | Survivorship bias | "What about the founders who took big risks and failed?" |
| "Old buildings were built better." | Survivorship bias | "Are we only seeing the ones that are still standing?" |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Punishing after bad luck, praising after good luck,** and concluding that punishment works and praise does not (the flight-instructor trap).
- **Selecting on the extreme and then measuring change.** Any programme aimed at the "worst 10" will look good; any reward for the "best 10" will look like it made them complacent.
- **Treating one site, one year or one interview as a pattern.** Ask for the spread, not just the result.
- **Telling the Wald story as if it were documented fact in its dramatic form.** Tell it with the caveat; it is more impressive that way.`,
        },
        {
          kind: "checklist",
          title: "Before crediting a result to a cause",
          items: [
            "Was the group chosen because it was extreme? If so, expect regression.",
            "How big is the sample, and how big is normal random variation?",
            "Is there a comparison group chosen the same way that did not get the treatment?",
            "Am I only seeing survivors? Where are the failures?",
            "Are the events independent, or do they have memory?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl02-l03-p2",
            type: "short",
            prompt: md`A colleague presents: "Last year we gave our new performance bonus to the 15 lowest-rated contractors' site teams. This year their average rating rose from 52 to 63, while the overall average stayed at 70. The bonus works; let us extend it to all contractors." Write what you would say in the meeting (4 to 6 sentences), constructively.`,
            rubric: [
              "Acknowledges the improvement and the good intention behind the scheme.",
              "Names regression to the mean in plain words (the lowest-rated were partly unlucky, so they would likely improve anyway).",
              "Gives a rough sense of how much improvement regression alone could explain, or asks for the year-to-year correlation to estimate it.",
              "Proposes a fair test: a comparison group of similarly low-rated teams without the bonus, or random assignment in the next round.",
              "Keeps the decision moving (for example, extend to a trial group while measuring) rather than blocking it.",
            ],
            modelAnswer: md`"The improvement is real and good to see. One thing we should rule out first: when you pick the 15 lowest-rated teams, some of them were low partly through a bad year, and they would probably score better this year anyway. If ratings are only moderately consistent year to year, say a correlation of 0.5, we would expect them to move from 52 to about 61 with no bonus at all, so most of the 11 points could be that. Could we compare them with the next 15 lowest teams, who did not get the bonus? And if we extend it, let us give it to half the eligible teams by lot this year, so next year we know exactly what it does."

(Check: $70 + 0.5 \times (52 - 70) = 61$.)`,
            explanation: md`Strong answers keep the colleague's credibility intact, give a concrete number for what regression alone predicts, and turn the claim into a test.`,
            concepts: ["pl02.regression-to-mean"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl02-l03-q1",
      type: "mcq",
      prompt: "A large hospital has about 45 births a day and a small one about 15. Over a year, which records more days on which more than 60 % of babies born are boys?",
      options: ["The large hospital", "The small hospital", "About the same", "It cannot be said"],
      answer: 1,
      explanation: md`Smaller samples vary more. Exact binomial: about 15 % of 15-birth days exceed 60 % boys, against about 7 % of 45-birth days. Tversky and Kahneman (1974) found most people answered "about the same".`,
      concepts: ["pl02.small-numbers"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl02-l03-q2",
      type: "numeric",
      prompt: md`Average annual yield deviation across plants is 0. Last year a plant beat its forecast by 6 %. The correlation of a plant's deviation from one year to the next is 0.3. What deviation (in %) do you predict for this year?`,
      answer: 1.8,
      tolerance: { abs: 0.05 },
      unit: "%",
      explanation: md`$\hat y = 0 + 0.3 \times (6 - 0) = 1.8\%$. Most of last year's outperformance was weather or luck.`,
      concepts: ["pl02.regression-to-mean"],
      difficulty: 2,
    },
    {
      id: "pl02-l03-q3",
      type: "mcq",
      prompt: "A fair coin has landed heads 8 times in a row. What is the probability of heads on the next toss?",
      options: ["Much less than 50 %, tails is due", "50 %", "Much more than 50 %, heads is hot", "It depends on how many tosses are left"],
      answer: 1,
      explanation: md`Independent events have no memory. The law of large numbers works by diluting the streak, not by correcting it.`,
      concepts: ["pl02.gamblers-fallacy"],
      difficulty: 1,
    },
    {
      id: "pl02-l03-q4",
      type: "multi",
      prompt: "Which statements about Abraham Wald and the bombers are accurate? (Select all that apply.)",
      options: [
        "He worked for the Statistical Research Group at Columbia University during the Second World War",
        "He reasoned that damage on returning aircraft shows where hits are survivable",
        "The well-known red-dot aircraft image comes from his 1943 memoranda",
        "Mangel and Samaniego (1984) describe his work as a statistical method for estimating vulnerability from survivors",
        "It is well documented that he overruled officers in a meeting about where to add armour",
      ],
      answer: [0, 1, 3],
      explanation: md`The image is a modern illustration, and the dramatic meeting is a popular embellishment that is not documented in that form.`,
      concepts: ["pl02.survivorship-bias"],
      difficulty: 2,
    },
    {
      id: "pl02-l03-q5",
      type: "decision",
      prompt: md`A consultant shows that the 12 ministry departments with the worst complaint rates last year improved by 25 % after his workshop. He proposes a contract to run it in all departments. What is your best response?`,
      options: [
        { text: "Sign: 25 % is a big improvement.", score: 0, feedback: "Departments selected for being worst will tend to improve without any workshop." },
        { text: "Ask how much similarly bad departments without the workshop improved, and propose running it in half of the next group, chosen by lot, before a full contract.", score: 1, feedback: "This controls for regression to the mean and gives a fair test without rejecting the idea." },
        { text: "Reject it: workshops never work.", score: 0.1, feedback: "There is no evidence for that either. Test it." },
        { text: "Ask for testimonials from the participants.", score: 0.2, feedback: "Testimonials do not separate the workshop from regression and are subject to survivorship and politeness." },
      ],
      explanation: md`Interventions aimed at extremes always look effective. A comparison group chosen the same way is the only way to see the real effect.`,
      concepts: ["pl02.regression-to-mean"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl02-l03-q6",
      type: "order",
      prompt: "Order these sample sizes from the noisiest estimated share to the most precise.",
      items: ["10 cases", "50 cases", "250 cases", "1,000 cases"],
      explanation: md`SE $= \sqrt{p(1-p)/n}$: about 16, 7, 3 and 1.6 points for a 50 % share.`,
      concepts: ["pl02.law-of-large-numbers"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl02-l03-f1", front: "Law of large numbers: who and when?", back: "Jacob Bernoulli, Ars Conjectandi (1713, posthumous); named by Poisson in 1837.", concepts: ["pl02.law-of-large-numbers"] },
    { id: "pl02-l03-f2", front: "Standard error of an average", back: md`$\sigma/\sqrt{n}$: four times the data halves the error.`, concepts: ["pl02.law-of-large-numbers"] },
    { id: "pl02-l03-f3", front: "Law of small numbers (Tversky and Kahneman, 1971)", back: "The mistaken belief that small samples look like the population; in fact small groups give the most extreme results.", concepts: ["pl02.small-numbers"] },
    { id: "pl02-l03-f4", front: "Gambler's fallacy", back: "Believing an independent event is 'due' after a streak. Large numbers dilute streaks; they do not correct them.", concepts: ["pl02.gamblers-fallacy"] },
    { id: "pl02-l03-f5", front: "Hot hand in basketball: current status", back: "Contested: called a fallacy in 1985, but a 2018 reanalysis (Miller and Sanjurjo) suggests a modest real effect.", concepts: ["pl02.gamblers-fallacy"] },
    { id: "pl02-l03-f6", front: "Regression to the mean: origin", back: "Francis Galton, 1886, on the heights of parents and children.", concepts: ["pl02.regression-to-mean"] },
    { id: "pl02-l03-f7", front: "Regression prediction", back: md`$\hat y = \bar y + r(x - \bar x)$: only the share $r$ of an extreme persists.`, concepts: ["pl02.regression-to-mean"] },
    { id: "pl02-l03-f8", front: "The flight-instructor trap", back: "Praise after a great landing is followed by a worse one, criticism after a bad one by a better one: regression, not feedback (Kahneman).", concepts: ["pl02.regression-to-mean"] },
    { id: "pl02-l03-f9", front: "Abraham Wald's insight about damaged bombers", back: "Holes on returning aircraft show where hits are survivable; armour the places where returning aircraft show few hits.", concepts: ["pl02.survivorship-bias"] },
    { id: "pl02-l03-f10", front: "Caveat on the Abraham Wald bomber story", back: "The red-dot aircraft image is modern, and the dramatic meeting with officers is not documented.", concepts: ["pl02.survivorship-bias"] },
    { id: "pl02-l03-f11", front: "Say it well: survivorship", back: "\"We are only hearing from the ones who made it.\"", concepts: ["pl02.survivorship-bias"] },
    { id: "pl02-l03-f12", front: "Who was Abraham Wald, and when did he study bomber damage?", back: "A Jewish mathematician who fled Austria for the US in 1938; in 1943, during the Second World War, at Columbia's Statistical Research Group.", concepts: ["pl02.survivorship-bias"] },
    { id: "pl02-l03-f13", front: "Why does regression to the mean happen?", back: "Extreme results are partly luck; selecting extremes selects the luck too, and luck does not repeat.", concepts: ["pl02.regression-to-mean"] },
    { id: "pl02-l03-f14", front: "At work, when is it reasonable to expect a run of bad outcomes to continue (not the gambler's fallacy)?", back: "When the events have memory, for example a tired crew or a supplier who keeps missing deliveries.", concepts: ["pl02.gamblers-fallacy"] },
  ],
};

export default lesson;
