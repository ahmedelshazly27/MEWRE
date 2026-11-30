import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl05-l01",
  title: "The 80/20 world: Pareto, power laws and the vital few",
  summary:
    "What Pareto actually found in 1896 to 1897, how Juran turned it into the 'vital few and trivial many', why skewed outcomes follow power laws rather than a literal 80/20, the arithmetic that links the two (the tail index), how to run a real Pareto analysis, and Zipf's law as its cousin.",
  minutes: 45,
  objectives: [
    "You can tell the true origin story of the Pareto principle (Pareto's income tables, Juran's naming) and flag the parts that are folklore.",
    "You can explain why 80 and 20 need not add to 100, and compute the share held by the top p of a Pareto distribution from its tail index.",
    "You can run a Pareto analysis on real data (count, sort, cumulate, cut) and say honestly what it does and does not show.",
    "You can recognise when a quantity is normally distributed and the 80/20 lens does not apply.",
    "You can bring the idea into a meeting or a diwaniya conversation in one natural sentence.",
  ],
  concepts: [
    { id: "pl05.pareto-law", name: "Pareto's law (income distribution)", description: "Pareto's 1896 to 1897 finding that the number of people with income above x falls roughly as a power of x, with a similar exponent across countries and periods.", competency: "pl-economics", related: ["pl05.power-law", "pl05.pareto-principle"] },
    { id: "pl05.pareto-principle", name: "Pareto principle (the vital few)", description: "Juran's generalisation: in many populations of causes, a small share accounts for most of the effect; 80/20 is a mnemonic, not a constant.", competency: "pl-economics", related: ["pl05.pareto-law", "pl05.pareto-analysis"] },
    { id: "pl05.power-law", name: "Power laws and the tail index", description: "Distributions where the chance of exceeding x falls as x to the power minus alpha; the smaller alpha, the more concentrated the total in the top few. 80/20 corresponds to alpha of about 1.16.", competency: "pl-economics", related: ["pl05.pareto-law", "pl05.zipf"] },
    { id: "pl05.pareto-analysis", name: "Pareto analysis (Pareto chart)", description: "Count effects by cause, sort descending, plot counts and cumulative share, and act first on the few causes that carry most of the total.", competency: "pl-economics", related: ["pl05.pareto-principle"] },
    { id: "pl05.zipf", name: "Zipf's law", description: "In many rankings (word frequencies, city sizes), the item of rank r has a size roughly proportional to 1/r: a power law seen through ranks.", competency: "pl-economics", related: ["pl05.power-law"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Where 80/20 comes from, and what it really is",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You run projects with dozens of contracts, hundreds of punch-list items and an inbox that never empties, and you have early ventures where a few customers or a few channels will decide everything. The Pareto principle is the single most useful lens for deciding where your next hour goes. It is also the idea most often stated wrongly in meetings. Knowing the real story and the arithmetic lets you use it with authority and correct it gently when someone else misuses it.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Pareto's law

| | |
|---|---|
| **Statement** | In a society, the number of people with income above a level x falls roughly in proportion to a power of x, so a small minority holds a large share of total income. |
| **Origin** | **Vilfredo Pareto** (1848 to 1923), an Italian engineer turned economist who succeeded Léon Walras at the University of Lausanne. In his *Cours d'économie politique* (two volumes, 1896 and 1897) he plotted income tax data from England, several German states, Italian cities, Peru and others on logarithmic axes and found nearly straight lines with similar slopes. |
| **Why it holds** | Incomes and wealth grow **multiplicatively**: returns are proportional to what you already have (capital earns a percentage, a famous name attracts more work). Multiplicative growth with some randomness tends to produce heavy right tails. |
| **Evidence** | **Solid for the top tail** of income and wealth: modern data still fit a Pareto tail at the top. **Not** a law for the whole distribution: the middle and bottom are better described by other shapes, and the exponent varies between countries and over time, so Pareto's hope of a near-universal constant has not survived. |
| **Limits** | Describes the upper tail, not everyone. Says nothing about whether the distribution is fair or necessary; policy and institutions shift it. |
| **Example** | In almost any country's tax statistics, the top 1 % of earners pay a share of income tax far above 1 %, because their share of income is far above 1 %. |
| **Say it well** | "Pareto's original point was about incomes: the top tail follows a power law, which is why a small group ends up holding so much." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Two popular stories to treat with care",
          md: md`- **The land story:** it is often said that Pareto noticed about 80 % of Italy's land was owned by about 20 % of the people. It is repeated everywhere, but the work he is documented for is the income tables in the *Cours*. Before quoting it as fact, check the primary text; safer is "Pareto studied how incomes and property were distributed".
- **The pea pods:** the story that 20 % of the pods in his garden gave 80 % of the peas has no known source. Do not repeat it as history.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: The Pareto principle (Juran's vital few)

| | |
|---|---|
| **Statement** | In many situations, a **vital few** causes produce most of the effect and the **trivial many** produce the rest. |
| **Origin** | **Joseph M. Juran** (1904 to 2008), the quality-management pioneer, generalised Pareto's income observation to quality losses (a few defect types cause most scrap and complaints) and gave it the name "Pareto principle" in his *Quality Control Handbook* (1951). In a 1975 essay, "The Non-Pareto Principle; Mea Culpa", he admitted that Pareto had never generalised beyond income: the principle is really Juran's. He later preferred "the vital few and the **useful** many", because the many still matter. |
| **Why it holds** | Whenever outcomes are generated by a heavy-tailed process (a few big customers, a few recurring failure modes, a few prolific contributors), the total is dominated by the largest items. |
| **Evidence** | **Solid as a pattern, misquoted as a law.** Concentration is found in defects, sales, complaints, citations and many other domains. The exact split varies: 70/30, 90/10, 95/5. "80/20" is a mnemonic. |
| **Limits** | Does not apply where values cluster around an average (heights, exam marks in a homogeneous group, delivery times of a stable process). The "trivial many" can still be essential (small safety items, small customers who grow). |
| **Example** | In a PV plant's first-year faults, a few recurring issues (one inverter firmware bug, one connector type) often account for most of the downtime; fix those and availability jumps. |
| **Say it well** | "Let's find the vital few here: which two or three causes account for most of the delay?" |

### The two numbers do not have to add to 100

"80/20" compares two **different** totals: 20 % of the **causes** (or people, or customers) and 80 % of the **effect** (or income, or revenue). A split of 80/10 or 90/30 is perfectly possible. They add to 100 only by coincidence of the mnemonic. If someone says "it's 70/30 here, so Pareto doesn't hold", the right answer is that Pareto was never about the exact numbers.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Power laws and the tail index

| | |
|---|---|
| **Statement** | In a **power-law** (Pareto) distribution, the probability of exceeding a value x falls as $x^{-\alpha}$; the smaller the **tail index** $\alpha$, the more of the total sits in the top few. |
| **Origin** | Pareto's income plots (1896 to 1897) were the first famous case. Max Lorenz (1905) drew the curve of cumulative shares now named after him, and Corrado Gini (1912) turned it into a single number, the Gini coefficient. Herbert Simon (1955) and later Barabási and Albert (1999) gave **preferential attachment** ("the rich get richer") as a generating mechanism. |
| **Why it holds** | Proportional growth: if each item grows by a random percentage, and the big get bigger in absolute terms, sizes spread out until a few dominate. Network effects and reputation do the same. |
| **Evidence** | **Mixed.** Heavy tails are real and common. But Clauset, Shalizi and Newman (2009) tested many published "power laws" with proper statistics and found that several fit a lognormal or other heavy-tailed shape just as well or better. The lesson: "heavy-tailed" is usually safe; "exactly a power law" needs proof. |
| **Limits** | Real data have a cut-off (no city has infinite population), and the formula below assumes $\alpha > 1$. For $\alpha \le 1$ the mean is infinite in theory, and the top items dominate almost completely. |
| **Example** | Startup returns: in venture portfolios, one or two companies often return more than all the others combined. That is why investors ask "can this be huge?", not "is this likely to survive?". |
| **Say it well** | "It's not really 80/20, it's heavy-tailed: the biggest few dominate, and the exact split depends on how steep the tail is." |

For a Pareto distribution with $\alpha > 1$, the share of the total held by the top fraction $p$ of the population is:`,
        },
        { kind: "equation", formula: "pl05-pareto-share" },
        {
          kind: "md",
          md: md`Inverting it gives the tail index implied by any observed split (top $p$ holds share $S$):`,
        },
        { kind: "equation", formula: "pl05-pareto-alpha" },
        {
          kind: "md",
          md: md`**The exact 80/20 case.** With $p = 0.2$ and $S = 0.8$: $\ln 0.8/\ln 0.2 = 0.1386$, so $\alpha = 1/(1 - 0.1386) = 1.161$. (Exactly, $\alpha = \ln 5/\ln 4$.)

**80/20 is self-similar.** Apply the rule to the top 20 % again: the top 4 % holds $0.8^2 = 64$ %, and the top 0.8 % holds $0.8^3 = 51.2$ %. The formula gives the same: $0.04^{0.1386} = 0.640$. So in a true 80/20 world, about 1 % of people hold about half of everything. That is what makes the idea powerful, and why it should not be applied casually.

**Contrast with a normal distribution.** For men's heights (illustrative mean 175 cm, standard deviation 7 cm), the tallest 20 % account for only about **21 %** of total height. No vital few there.`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Share of the total held by the top p, by tail index",
          xKey: "p",
          xLabel: "Top share of population p (%)",
          yLabel: "Share of total held (%)",
          series: [
            { key: "a116", label: "α = 1.16 (exact 80/20)" },
            { key: "a15", label: "α = 1.5 (Pareto's incomes)" },
            { key: "a2", label: "α = 2" },
            { key: "a3", label: "α = 3" },
            { key: "eq", label: "Perfect equality" },
          ],
          data: [
            { p: 1, a116: 53.0, a15: 21.5, a2: 10.0, a3: 4.6, eq: 1 },
            { p: 5, a116: 66.2, a15: 36.8, a2: 22.4, a3: 13.6, eq: 5 },
            { p: 10, a116: 72.8, a15: 46.4, a2: 31.6, a3: 21.5, eq: 10 },
            { p: 20, a116: 80.1, a15: 58.5, a2: 44.7, a3: 34.2, eq: 20 },
            { p: 30, a116: 84.7, a15: 66.9, a2: 54.8, a3: 44.8, eq: 30 },
            { p: 50, a116: 90.9, a15: 79.4, a2: 70.7, a3: 63.0, eq: 50 },
            { p: 80, a116: 97.0, a15: 92.8, a2: 89.4, a3: 86.2, eq: 80 },
            { p: 100, a116: 100, a15: 100, a2: 100, a3: 100, eq: 100 },
          ],
          caption: "Computed from S = p^(1 − 1/α). The lower the tail index, the further the curve bows above the equality line. Pareto's own income exponents were around 1.5, which gives a top-20 % share of about 58 %, not 80 %.",
        },
        {
          kind: "md",
          md: md`### Idea 4: Pareto analysis (the Pareto chart)

| | |
|---|---|
| **Statement** | Count the effect by cause, sort the causes from largest to smallest, plot the counts as bars with a cumulative-percentage line, and act on the few causes on the left. |
| **Origin** | Juran popularised the chart in quality control from the 1940s and 1950s; it became one of the "seven basic quality tools" taught by Kaoru Ishikawa in Japan. |
| **Why it holds** | It forces you to measure instead of argue, and it works because most real cause lists are skewed. |
| **Evidence** | **Solid as a practical tool**, used in quality management for about seventy years. It is descriptive, not causal: it tells you where the volume is, not why. |
| **Limits** | Counts are not costs: ten small delays may matter less than one safety incident, so weight by impact when impact differs. Categories must be defined before counting, or the chart reflects how you labelled things. |
| **Example** | Sorting six months of late payment certificates by cause, below. |
| **Say it well** | "Before we fix everything, can we count the causes? I suspect two of them carry most of the delay." |

### Idea 5: Zipf's law

| | |
|---|---|
| **Statement** | Rank items by size; the item of rank $r$ is roughly $1/r$ the size of the largest (the second is half, the third a third). |
| **Origin** | **George Kingsley Zipf**, a Harvard linguist, in *The Psycho-Biology of Language* (1935) and *Human Behavior and the Principle of Least Effort* (1949), for word frequencies. Felix Auerbach had noted a similar pattern for city sizes in 1913. |
| **Why it holds** | It is a power law seen through ranks. The mechanisms proposed (least effort, proportional growth of cities) are still debated. |
| **Evidence** | **Solid as an approximation** for word frequencies in large texts and roughly for the largest cities of many countries; weaker in the tails and for countries dominated by one capital. |
| **Limits** | Approximate only; breaks down for small items and for primate cities (one capital far larger than the rest). |
| **Example** | In English, "the" is the most common word, and the next most common words appear roughly a half and a third as often. |
| **Say it well** | "It's a Zipf pattern: the biggest is about twice the second and three times the third." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Pareto principle is not Pareto efficiency",
          md: md`The same economist gave his name to a different idea. **Pareto efficiency** (or Pareto optimality) is a state where no one can be made better off without making someone else worse off. It is about allocation, not concentration. Mixing the two in a meeting with economists is a quick way to lose credibility.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a smart friend who has never heard of Pareto what the 80/20 rule really says, where it comes from, why the numbers do not have to add to 100, and one case where it does not apply.",
          keyPoints: [
            "Pareto studied income distributions (1896 to 1897) and found a power-law tail.",
            "Juran generalised it to the vital few and trivial many and named it, later admitting the attribution was loose.",
            "80 % and 20 % refer to different totals (effect and causes), so they need not sum to 100.",
            "The exact split depends on the tail index; 80/20 corresponds to alpha about 1.16.",
            "It does not apply to quantities that cluster around an average, such as heights.",
            "The trivial many can still matter.",
          ],
        },
      ],
    },
    {
      layer: "applied",
      title: "Running a Pareto analysis and reading the tail",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Why are payment certificates late?",
          given: md`Illustrative data: over six months, 200 contractor payment certificates on your renewable projects were returned or delayed. You classify each by its main cause: missing signatures 74, wrong purchase-order reference 46, missing completion certificate 30, invoice format or tax errors 20, wrong bank details 12, other 18.`,
          steps: [
            { md: md`**Sort descending** (already done) and keep "other" last even if it is not the smallest: it is a bucket, not a cause.` },
            { md: md`**Cumulate:** 74 (37 %), 120 (60 %), 150 (75 %), 170 (85 %), 182 (91 %), 200 (100 %).` },
            { md: md`**Read the split:** the top 2 of 6 causes (33 % of causes) carry 60 % of delays; the top 3 (50 % of causes) carry 75 %. This is a 60/33 or 75/50 world, not 80/20. That is normal and still useful.` },
            { md: md`**Check impact, not just count:** if missing completion certificates delay payment by 30 days but signature issues only by 3, weight by days. Counts say where the volume is; days say where the pain is.` },
            { md: md`**Act:** a signature checklist on the cover sheet and a purchase-order reference check at submission attack 60 % of the cases with two cheap changes.` },
          ],
          result: md`Two cheap fixes target 60 % of late certificates. You present it as "two causes account for most of our late payments" with the chart, not as "the 80/20 rule".`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "Late payment certificates by cause (illustrative, n = 200)",
          xKey: "cause",
          xLabel: "Cause",
          yLabel: "Certificates",
          series: [{ key: "count", label: "Certificates" }],
          data: [
            { cause: "Signatures", count: 74 },
            { cause: "PO reference", count: 46 },
            { cause: "Completion cert.", count: 30 },
            { cause: "Format or tax", count: 20 },
            { cause: "Bank details", count: 12 },
            { cause: "Other", count: 18 },
          ],
          caption: "Cumulative share: 37 %, 60 %, 75 %, 85 %, 91 %, 100 %. On a full Pareto chart the cumulative line is drawn over the bars.",
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: reading a split as a tail index",
          given: md`Use $S = p^{1-1/\alpha}$ and $\alpha = 1/(1 - \ln S/\ln p)$.`,
          steps: [
            { md: md`A distribution has $\alpha = 1.5$ (close to Pareto's incomes). What share does the top 20 % hold? Compute $0.2^{1 - 1/1.5} = 0.2^{1/3}$.` },
            { md: md`$0.2^{1/3} = 0.585$: the top 20 % holds about **58 %**, not 80 %.`, hidden: true, check: { prompt: "Share held by the top 20 % when α = 1.5 (%)", answer: 58.5, unit: "%", tolerance: { abs: 0.5 } } },
            { md: md`In a customer list, the top 10 % of customers bring 50 % of revenue. What tail index does that imply? Compute $\ln 0.5/\ln 0.1$ first.` },
            { md: md`$\ln 0.5/\ln 0.1 = 0.301$, so $\alpha = 1/(1-0.301) = 1.43$.`, hidden: true, check: { prompt: "Implied tail index α", answer: 1.43, tolerance: { abs: 0.01 } } },
            { md: md`In an exact 80/20 world, what share do the top 4 % hold?` },
            { md: md`$0.8 \times 0.8 = 0.64$: **64 %**.`, hidden: true, check: { prompt: "Share held by the top 4 % under exact 80/20 (%)", answer: 64, unit: "%", tolerance: { abs: 0.5 } } },
          ],
          result: md`A tail index near 1.2 is extreme concentration; near 1.5 is strong; above 2 the top 20 % holds less than half. Translating a split into alpha lets you compare very different lists on one scale.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using 80/20 at work and in conversation",
      blocks: [
        {
          kind: "md",
          md: md`### Where it pays off for you

| Setting | The vital-few question | What to measure |
|---|---|---|
| Your week | Which few tasks move your projects and ventures most? | Last two weeks of calendar: hours per task vs outcome |
| Project portfolio | Which contracts carry most of the value and most of the risk? | Contract value, schedule float, open claims |
| Punch lists and faults | Which defect types cause most downtime? | Downtime hours by cause, not just counts |
| Stakeholders | Which few people decide or block? | Who signed, who delayed, who escalated last time |
| A venture | Which customers, channels or features bring most revenue or usage? | Revenue or usage by customer and channel, sorted |
| Reading | Which few sources give most of the insight? | What you actually used in the last month |

### In a meeting or a diwaniya

- **Ask, do not lecture:** "Do we know which two or three causes account for most of this?" is better than "As Pareto said...".
- **Correct gently:** "It's less a rule than a pattern. Here I think it's more like 70/30, but the logic is the same."
- **Name it only if useful:** among engineers and economists, the name helps; among family, the story (a few customers bring most of the business) is enough.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong with 80/20",
          md: md`- **Treating 80/20 as a law.** The split is an empirical result for this data, not a constant.
- **Cutting the trivial many blindly.** Small items can carry safety, regulatory or relationship weight. A small client today may be your biggest next year.
- **Counting instead of weighting.** Ten minor complaints are not worth one major incident; weight by impact.
- **Applying it to normal data.** If values cluster around an average, there is no vital few.
- **Confusing it with Pareto efficiency.** Different idea, same name.
- **Using it as a one-off.** The vital few change after you fix them: rerun the analysis.`,
        },
        {
          kind: "checklist",
          title: "Before you say 80/20",
          items: [
            "Is the quantity heavy-tailed (counts by cause, money, size), or does it cluster around an average?",
            "Have you counted with categories defined in advance?",
            "Have you weighted by impact where impact differs?",
            "Do you know the actual split (for example 60/33), and will you quote that instead of 80/20?",
            "Have you checked what the trivial many still do for you before cutting them?",
            "Will you rerun the analysis after fixing the top causes?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl05-l01-p1",
            type: "short",
            prompt: md`Your director says in a meeting: "We have 140 open issues on the solar programme. I want every one closed by the end of the quarter." Write what you would say in reply (about 60 to 90 seconds spoken) proposing a Pareto analysis, without contradicting him or sounding academic. Then add one sentence you could use later the same week at a diwaniya when someone says "the 80/20 rule means 20 % of people do 80 % of the work".`,
            rubric: [
              "Supports the director's goal (closing issues) before proposing a method; respectful, not contradicting.",
              "Proposes a concrete Pareto step: classify issues by cause or impact, sort, find the few causes that block most progress.",
              "Mentions weighting by impact (schedule days, cost, safety), not only counts, and says the small issues will still be handled.",
              "Gives a clear next step with a date (for example a one-page chart by Sunday).",
              "The diwaniya sentence is natural and accurate: the split varies, it is a pattern not a law, or the numbers need not add to 100.",
              "Avoids lecturing jargon (no 'tail index' at the diwaniya, no long attribution history in the meeting).",
            ],
            modelAnswer: md`**In the meeting:** "Agreed, we should close them. To get there faster, I'd like to sort the 140 by cause and by how many days each one is costing us. In my experience a handful of causes, things like missing approvals or one recurring supplier issue, are behind most of the delay. If we fix those first, a lot of the smaller items close with them. I can bring a one-page chart on Sunday showing which three or four causes carry most of the impact and who owns each; the smaller items will still go on the tracker so nothing is dropped."

**At the diwaniya:** "It's more a pattern than a rule. Some places it's 70/30, some 90/10, and the two numbers don't even have to add up to 100. The point is just that a few usually matter most."`,
            explanation: md`The strongest answers support the boss's aim, offer the method as a faster route to it, weight by impact, give a date, and keep the conversational version light and accurate.`,
            concepts: ["pl05.pareto-principle", "pl05.pareto-analysis"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl05-r1", "pl05-r2", "pl05-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl05-l01-q1",
      type: "mcq",
      prompt: "Who gave the 'Pareto principle' its name and generalised it beyond income?",
      options: ["Vilfredo Pareto himself", "Joseph M. Juran", "Max Lorenz", "George Kingsley Zipf"],
      answer: 1,
      explanation: md`Pareto studied income distributions. Juran generalised the observation to quality problems (the vital few and trivial many), named it after Pareto, and in 1975 admitted that Pareto had not made the general claim.`,
      concepts: ["pl05.pareto-principle", "pl05.pareto-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl05-l01-q2",
      type: "numeric",
      prompt: md`What tail index $\alpha$ makes the top 20 % hold exactly 80 % of the total in a Pareto distribution? (two decimals)`,
      answer: 1.16,
      tolerance: { abs: 0.01 },
      explanation: md`$\alpha = 1/(1 - \ln 0.8/\ln 0.2) = 1/(1 - 0.1386) = 1.161$, which equals $\ln 5/\ln 4$.`,
      concepts: ["pl05.power-law"],
      difficulty: 2,
    },
    {
      id: "pl05-l01-q3",
      type: "multi",
      prompt: "In which of these would you expect a strong vital-few concentration? (Select all that apply.)",
      options: [
        "Revenue by customer for a B2B startup",
        "Heights of adult men in Kuwait",
        "Downtime hours by fault type in a PV plant",
        "Exam marks in a class of similar students",
        "Followers per account on a social network",
      ],
      answer: [0, 2, 4],
      explanation: md`Money, fault causes and social attention are heavy-tailed. Heights and marks of a homogeneous group cluster around an average: the tallest 20 % of men hold only about 21 % of total height.`,
      concepts: ["pl05.pareto-principle", "pl05.power-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl05-l01-q4",
      type: "mcq",
      prompt: "A colleague says: 'Our data show the top 10 % of suppliers account for 85 % of spend, which is 10 + 85 = 95, so the Pareto principle fails here.' What is the best reply?",
      options: [
        "He is right: the numbers must sum to 100.",
        "The two numbers refer to different totals (suppliers and spend), so they need not sum to 100; this is an even stronger concentration than 80/20.",
        "The Pareto principle only applies to income.",
        "He should recount, because Pareto distributions always give 80/20.",
      ],
      answer: 1,
      explanation: md`20 % of causes and 80 % of effect are shares of different quantities. 10 % holding 85 % is a more concentrated split than 80/20.`,
      concepts: ["pl05.pareto-principle"],
      difficulty: 1,
    },
    {
      id: "pl05-l01-q5",
      type: "numeric",
      prompt: "In an exact 80/20 world, what share of the total do the top 0.8 % hold? (%)",
      answer: 51.2,
      tolerance: { abs: 0.3 },
      unit: "%",
      explanation: md`Apply 80/20 three times: $0.8^3 = 0.512$. The top 20 % of the top 20 % of the top 20 % is 0.8 % of the population.`,
      concepts: ["pl05.power-law"],
      difficulty: 2,
    },
    {
      id: "pl05-l01-q6",
      type: "order",
      prompt: "Order the steps of a Pareto analysis.",
      items: [
        "Define the cause categories before counting",
        "Count (or weight by impact) each cause",
        "Sort causes from largest to smallest",
        "Compute and plot the cumulative share",
        "Act on the few causes carrying most of the total",
        "Rerun the analysis after the fixes",
      ],
      explanation: md`Categories first, so the counting is not biased; then count, sort, cumulate, act, and repeat because the vital few change once fixed.`,
      concepts: ["pl05.pareto-analysis"],
      difficulty: 1,
    },
    {
      id: "pl05-l01-q7",
      type: "decision",
      prompt: "A Pareto chart of your venture's revenue shows 3 customers bring 75 % of revenue. A co-worker proposes dropping the 40 smallest customers to save support time. What do you do?",
      options: [
        { text: "Drop them: the data show they are trivial.", score: 0.2, feedback: "The chart shows revenue today, not their strategic role (references, future growth, product feedback) or the concentration risk you would increase." },
        { text: "Keep everyone and ignore the analysis.", score: 0.3, feedback: "You waste the insight: the top 3 deserve more attention and the support model for the small ones may need to change." },
        { text: "Protect and deepen the top 3, flag the concentration risk, and make the small customers cheaper to serve (self-service, tiers) rather than dropping them without checking their growth and reference value.", score: 1, feedback: "You act on the vital few, manage the risk the skew creates, and treat the many as useful rather than trivial." },
      ],
      explanation: md`Juran's later phrase was the vital few and the useful many. Concentration is both an opportunity and a risk.`,
      concepts: ["pl05.pareto-principle", "pl05.pareto-analysis"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl05-l01-f1", front: "Pareto's actual finding (1896 to 1897)", back: "Income tables from many countries: the number of people above income x falls as a power of x (a straight line on log-log axes).", concepts: ["pl05.pareto-law"] },
    { id: "pl05-l01-f2", front: "Who named the Pareto principle?", back: "Joseph M. Juran (Quality Control Handbook, 1951): the vital few and the trivial (later useful) many.", concepts: ["pl05.pareto-principle"] },
    { id: "pl05-l01-f3", front: "Juran's 1975 confession", back: "'The Non-Pareto Principle; Mea Culpa': Pareto never generalised beyond income; the principle is Juran's.", concepts: ["pl05.pareto-principle"] },
    { id: "pl05-l01-f4", front: "Must 80 and 20 add to 100?", back: "No. They are shares of different totals (effect vs causes). 90/10, 80/10 or 70/40 are all possible.", concepts: ["pl05.pareto-principle"] },
    { id: "pl05-l01-f5", front: "Share held by the top p (Pareto distribution)", back: md`$S = p^{1-1/\alpha}$, for $\alpha > 1$.`, concepts: ["pl05.power-law"] },
    { id: "pl05-l01-f6", front: "Tail index for exact 80/20", back: md`$\alpha = \ln 5/\ln 4 \approx 1.16$. Pareto's incomes were nearer 1.5 (top 20 % hold about 58 %).`, concepts: ["pl05.power-law"] },
    { id: "pl05-l01-f7", front: "80/20 applied three times", back: "Top 4 % hold 64 %; top 0.8 % hold 51.2 %: about 1 % hold half.", concepts: ["pl05.power-law"] },
    { id: "pl05-l01-f8", front: "Clauset, Shalizi and Newman (2009)", back: "Many claimed power laws fit lognormal or other heavy tails as well or better. Say 'heavy-tailed' unless tested.", concepts: ["pl05.power-law"] },
    { id: "pl05-l01-f9", front: "Pareto chart", back: "Bars of counts (or impact) by cause sorted descending, plus a cumulative-percentage line. Popularised by Juran; one of Ishikawa's seven basic quality tools.", concepts: ["pl05.pareto-analysis"] },
    { id: "pl05-l01-f10", front: "Zipf's law", back: "Size of rank r is about 1/r of the largest (words: Zipf 1935, 1949; cities: Auerbach 1913).", concepts: ["pl05.zipf"] },
    { id: "pl05-l01-f11", front: "Pareto principle vs Pareto efficiency", back: "Principle: a few causes give most of the effect. Efficiency: no one can be made better off without making someone worse off.", concepts: ["pl05.pareto-principle"] },
    { id: "pl05-l01-f12", front: "Say it well: 80/20", back: "'Which two or three causes account for most of this?'", concepts: ["pl05.pareto-analysis"] },
  ],
};

export default lesson;
