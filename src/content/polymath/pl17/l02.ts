import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl17-l02",
  title: "Exponential growth, doubling time and logarithms",
  summary:
    "Why growth by a fixed percentage outruns every intuition; compounding and the rule of 70; logarithms as the tool that counts multiplications; why nothing grows exponentially forever; and how to use all three in budgets, demand forecasts and startup claims.",
  minutes: 30,
  takeaway:
    "Anything growing by a fixed percentage doubles in about 70 divided by the percentage, years or weeks, and logarithms turn 'how long until?' into one division.",
  apply:
    "This week, find one number at work or in your finances that grows by a percentage (demand, a budget line, a fee, savings). Compute its doubling time with the rule of 70 and say it out loud in a meeting or to a family member.",
  objectives: [
    "You can explain the difference between linear and exponential growth and why our intuition underestimates the second.",
    "You can compute compound growth and doubling time (rule of 70 and the exact formula).",
    "You can say what a logarithm is in plain words and use one to find how long growth takes to reach a target.",
    "You can say why real exponential growth always ends, and challenge a forecast that assumes it does not.",
  ],
  concepts: [
    { id: "pl17.exponential-growth", name: "Exponential growth", description: "Growth by a fixed percentage per period, so the amount added grows with the size: it doubles in equal steps of time.", competency: "pl-math", related: ["pl17.compounding", "pl17.doubling-time", "pl17.logistic-limit"] },
    { id: "pl17.compounding", name: "Compounding", description: "Earning growth on past growth: V = V₀(1 + r)ⁿ. KWD 10,000 at 5 % a year becomes about 43,219 in 30 years, against 25,000 with simple interest.", competency: "pl-math", related: ["pl17.exponential-growth"] },
    { id: "pl17.doubling-time", name: "Doubling time and the rule of 70", description: "At growth rate r per period, the doubling time is ln 2 / ln(1 + r), approximately 70 divided by the percentage rate.", competency: "pl-math", related: ["pl17.exponential-growth", "pl17.logarithm"] },
    { id: "pl17.logarithm", name: "Logarithm", description: "The inverse of a power: the logarithm counts how many times you multiply. log₁₀ 1,000,000 = 6; ln turns 'how long until?' questions into division.", competency: "pl-math", related: ["pl17.doubling-time", "pl04.log-time", "pl04.fechner-law"] },
    { id: "pl17.exponential-growth-bias", name: "Exponential growth bias", description: "The well-documented tendency to underestimate compound growth by thinking linearly (Wagenaar and Sagaria, 1975; Stango and Zinman, 2009).", competency: "pl-math", related: ["pl17.exponential-growth"] },
    { id: "pl17.logistic-limit", name: "Limits to growth (logistic curve)", description: "Real growth slows as it meets a ceiling (market size, resources, capacity), giving an S-shaped curve; Verhulst modelled it in 1838.", competency: "pl-math", related: ["pl17.exponential-growth"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Doubling, compounding and the logarithm",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Electricity demand, project budgets, inflation, savings, a startup's users, a pandemic: all grow by percentages, and percentages compound. People who think "7 % a year is small" get blindsided by a doubling in ten years. The rule of 70 lets you see it in your head, in a meeting, before anyone opens a spreadsheet.`,
        },
        {
          kind: "md",
          md: md`### A puzzle first

Take a sheet of paper 0.1 mm thick and fold it in half 42 times (you cannot really: the record is about 12 folds, but imagine it). How thick is it?

Most people guess a few metres. The answer: $0.1\ \text{mm} \times 2^{42} \approx 440{,}000$ km, **more than the distance to the Moon** (about 384,000 km). Each fold doubles the thickness, and 42 doublings multiply it by about 4.4 trillion. Your intuition added; the paper multiplied.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "The chessboard story (a legend)",
          md: md`An old tale, told in Persian, Indian and Arabic versions (the medieval historian **Ibn Khallikan**, writing in the thirteenth century, tells one about the inventor of chess), has a wise man ask his king for a reward: one grain of wheat on the first square of the chessboard, two on the second, four on the third, doubling to the 64th square. The king laughs and agrees. The total is $2^{64} - 1 \approx 1.8\times10^{19}$ grains. At about 50 mg a grain that is roughly 900 billion tonnes, more than a thousand years of today's world wheat harvest (about 800 million tonnes a year). It is a **legend**, not history; it matters because it has carried the lesson about doubling for a thousand years.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: exponential growth and compounding

| | |
|---|---|
| **Statement to memorise** | "Linear growth adds the same amount each period; exponential growth multiplies by the same factor, so the amount added keeps growing." |
| **Mechanism** | Growth is proportional to size: each period you add $r$ times what you already have. So you earn growth on past growth (**compounding**). |
| **Evidence strength** | **Solid** (it is mathematics). Whether a real quantity grows exponentially is an empirical question, and over long periods the answer is usually "only for a while". |
| **Canonical example** | Compound interest: KWD 10,000 at 5 % a year for 30 years becomes $10{,}000\times1.05^{30} \approx$ KWD 43,219. Simple interest (5 % of the original each year) gives KWD 25,000. |
| **Example from your world** | A peak electricity demand growing 4 % a year doubles in about 17.5 years: a grid must roughly double its capacity in less than one career. |
| **Non-example** | A project that adds 50 MW of capacity every year grows **linearly**: the same increment, so the percentage growth falls each year. |
| **Say it well** | "It is compounding: 7 % a year is not small, it is a doubling every ten years." |`,
        },
        { kind: "equation", formula: "pl17-compound-growth" },
        {
          kind: "chart",
          chart: "line",
          title: "KWD 10,000 at 5 % a year: simple versus compound",
          xKey: "year",
          xLabel: "Year",
          yLabel: "Value (KWD)",
          series: [
            { key: "simple", label: "Simple (linear): +500 a year" },
            { key: "compound", label: "Compound (exponential): ×1.05 a year" },
          ],
          data: [
            { year: 0, simple: 10000, compound: 10000 },
            { year: 5, simple: 12500, compound: 12763 },
            { year: 10, simple: 15000, compound: 16289 },
            { year: 15, simple: 17500, compound: 20789 },
            { year: 20, simple: 20000, compound: 26533 },
            { year: 25, simple: 22500, compound: 33864 },
            { year: 30, simple: 25000, compound: 43219 },
          ],
          caption: "For the first few years the two lines are almost the same, which is exactly why intuition is fooled. The gap is the growth on growth.",
        },
        {
          kind: "md",
          md: md`### Idea 2: doubling time and the rule of 70

| | |
|---|---|
| **Statement to memorise** | "Doubling time is about 70 divided by the percentage growth rate." |
| **Why it holds** | Doubling means $(1+r)^n = 2$, so $n = \ln 2/\ln(1+r)$. For small $r$, $\ln(1+r)\approx r$, and $\ln 2 \approx 0.693$, so $n \approx 0.693/r = 69.3/(r\text{ in }\%)$. Bankers use 72 because it divides evenly by 2, 3, 4, 6, 8, 9 and 12, and fits rates around 8 % slightly better. |
| **Accuracy** | At 1 to 10 % the rule is within about 4 % of the exact answer. At high rates it underestimates: at 15 % it gives 4.7 against an exact 5.0. |
| **Works in reverse** | Anything that **shrinks** by a fixed percentage halves in about 70/r: at 3 % inflation, money loses half its buying power in about 23 years. |
| **Say it well** | "At 10 % a year, that doubles in about 7 years; in 21 years it is eight times bigger." |

| Growth rate | Rule of 70 | Exact doubling time |
|---|---|---|
| 2 % | 35.0 | 35.0 |
| 4 % | 17.5 | 17.7 |
| 7 % | 10.0 | 10.2 |
| 10 % | 7.0 | 7.3 |`,
        },
        { kind: "equation", formula: "pl17-doubling-time" },
        {
          kind: "explain",
          prompt: "Why does the rule of 70 work, and why does it get worse at high growth rates?",
          answer: "Doubling needs (1 + r)ⁿ = 2, so n = ln 2 / ln(1 + r). For small r, ln(1 + r) is very close to r, so n is about 0.693 / r, which is 69.3 divided by the percentage. At high rates ln(1 + r) is noticeably smaller than r, so the true doubling time is a little longer than the rule says.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was John Napier, and why did anyone want logarithms?",
          md: md`**John Napier** (1550 to 1617) was a Scottish landowner and mathematician. In the early 1600s, astronomers such as **Johannes Kepler** and navigators crossing oceans in the age of European exploration had to multiply long numbers by hand, for days. In **1614** Napier published tables of **logarithms**, which turn multiplication into addition. **Henry Briggs**, an English professor, worked with him on base-10 logarithms and published tables in 1617 and 1624, and the **slide rule** (about 1622) put logarithms on two sliding scales. Engineers used slide rules until pocket calculators arrived in the 1970s. It matters because a logarithm is the tool that answers "how many multiplications?", the question behind every growth problem.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the logarithm

| | |
|---|---|
| **Statement to memorise** | "A logarithm counts multiplications: log base 10 of a number is how many times you multiply 10 to get it." |
| **Examples** | $\log_{10} 1{,}000 = 3$; $\log_{10} 1{,}000{,}000 = 6$; $\log_2 1{,}024 = 10$. The **natural log** ($\ln$) uses the base $e \approx 2.718$, the number that falls out of continuous compounding (found by **Jacob Bernoulli** in 1683 while studying interest). |
| **Why it is useful** | $\log(ab) = \log a + \log b$: multiplication becomes addition. And it inverts growth: if $V = V_0(1+r)^n$, then $n = \ln(V/V_0)/\ln(1+r)$. |
| **Log scales** | When values span many powers of ten, scales use the logarithm: earthquake magnitude (one step is 10 times the ground motion and about 32 times the energy), decibels for sound, pH for acidity. Your senses work roughly this way too (Fechner's law, module 4). |
| **Non-example** | A scale where each step adds the same amount (a ruler, a thermometer in °C) is linear, not logarithmic. |
| **Say it well** | "On a log scale, steady exponential growth looks like a straight line, so you can see when growth is really slowing." |`,
        },
        { kind: "equation", formula: "pl17-time-to-target" },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Malthus, and why was he wrong?",
          md: md`**Thomas Robert Malthus** (1766 to 1834) was an English clergyman and economist. In **1798**, as Britain's population was rising fast at the start of the Industrial Revolution, he published *An Essay on the Principle of Population*, arguing that population grows **geometrically** (exponentially) while food grows only **arithmetically** (linearly), so famine would always pull numbers back. In 1838 the Belgian mathematician **Pierre-François Verhulst** proposed the **logistic curve**: growth that starts exponential and slows to a ceiling. Malthus was right that exponential growth must end, but wrong about how: farm productivity grew far faster than he imagined, and birth rates fell as countries got richer. It matters because both halves of the lesson are useful.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: nothing grows exponentially forever

| | |
|---|---|
| **Statement to memorise** | "Exponential growth always meets a ceiling; the real curve is an S: slow, fast, then flattening." |
| **Mechanism** | Growth needs inputs (customers, land, money, fuel, people). As the input runs short, the growth rate falls. A startup's users stop compounding when it has reached most of its market. |
| **Exponential growth bias** | People systematically **underestimate** compound growth: in experiments by Wagenaar and Sagaria (1975), and in household finance, where Stango and Zinman (2009) found that people who think linearly borrow more and save less. **Solid** and replicated. |
| **The opposite mistake** | Extrapolating the steep part of an S-curve as if it will last: "we grew 15 % a month, so in three years we will have 150 times as many users". |
| **Say it well** | "Fast growth is real until the ceiling; the question is where the ceiling is." |`,
        },
        {
          kind: "explain",
          prompt: "A startup grew 7 % a week for six months. Why is it both right to be impressed and wrong to project the same rate for five years?",
          answer: "7 % a week compounds to about 34 times in a year, so six months of it is a real achievement. But growth feeds on a limited market, money and team; as it reaches those limits the rate must fall, giving an S-curve. Five years at 7 % a week would be about 44 million times the starting size, which no real market supports.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Before you quote these",
          md: md`- **Albert Bartlett** (physicist, University of Colorado) gave a lecture on "Arithmetic, Population and Energy" more than 1,600 times from 1969; it is usually quoted as saying "the greatest shortcoming of the human race is our inability to understand the exponential function". Check the exact wording before quoting.
- **Paper folding**: the "about 12 folds" record (a student, Britney Gallivan, 2002, with a very long sheet) is widely reported; the Moon comparison is pure arithmetic.
- **Swanson's law** (solar module prices fall about 20 % for every doubling of cumulative shipments) is a widely cited rule of thumb; the exact learning rate depends on the period and source.`,
        },
        { kind: "sources", refs: ["pl17-r2", "pl17-r4"] },
      ],
    },
    {
      layer: "applied",
      title: "Doing the numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "When does peak demand reach 20 GW?",
          given: md`Illustrative numbers, not official data: a grid's peak demand is 15 GW and grows 4 % a year. When does it reach 20 GW? And when would it double?`,
          steps: [
            { md: md`**Write the growth:** $15\times1.04^n = 20$, so $1.04^n = 20/15 = 1.333$.` },
            { md: md`**Take logarithms:** $n = \ln(1.333)/\ln(1.04) = 0.2877/0.03922$.` },
            { md: md`**Divide:** $n \approx 7.3$ years.` },
            { md: md`**Doubling to 30 GW:** rule of 70 gives $70/4 = 17.5$ years; exact $\ln 2/\ln 1.04 = 17.7$ years.` },
            { md: md`**Sanity check:** 7.3 years is less than half of 17.7, which fits: going from 15 to 20 is a factor of 1.33, well under 2.` },
          ],
          result: md`About 7 years to 20 GW and 18 years to double. A power plant takes several years from decision to operation, so a 4 % growth rate means decisions for the 20 GW point are due now, not in year 6.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: savings in your head, then exactly",
          given: md`You save KWD 5,000 at 6 % a year and leave it for 24 years.`,
          steps: [
            { md: md`**Rule of 72:** $72/6 = 12$ years per doubling.` },
            { md: md`24 years is two doublings: $5{,}000 \to 10{,}000 \to 20{,}000$.`, hidden: true, check: { prompt: "Value after 24 years by the rule of 72 (KWD)", answer: 20000, unit: "KWD", tolerance: { rel: 0.001 } } },
            { md: md`**Exact:** $5{,}000\times1.06^{24}$.` },
            { md: md`$= 5{,}000\times4.049 \approx$ KWD 20,245.`, hidden: true, check: { prompt: "Exact value after 24 years (KWD)", answer: 20245, unit: "KWD", tolerance: { rel: 0.005 } } },
          ],
          result: md`The mental estimate is within about 1 % of the exact figure. That is the point of the rule: good enough to change a decision in a conversation, without a calculator.`,
        },
        {
          kind: "question",
          question: {
            id: "pl17-l02-p1",
            type: "numeric",
            prompt: md`A startup grows its weekly active users 7 % a week. By what factor do they multiply in 52 weeks (to one decimal place)?`,
            answer: 33.7,
            tolerance: { abs: 0.2 },
            unit: "times",
            explanation: md`$1.07^{52} \approx 33.7$. The rule of 70 gives a doubling every 10 weeks, so about 5.2 doublings: $2^{5.2} \approx 37$, a quick check. Paul Graham, co-founder of the Silicon Valley startup programme Y Combinator, wrote in a 2012 essay ("Startup = Growth") that 5 to 7 % a week is a good growth rate during the programme: a year of it is a 13 to 34 times increase.`,
            concepts: ["pl17.compounding", "pl17.doubling-time"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using it in meetings, budgets and pitches",
      blocks: [
        {
          kind: "md",
          md: md`### Three questions to ask whenever someone shows growth

1. **Is it a percentage or an amount?** "Demand grows 500 MW a year" (linear) and "demand grows 4 % a year" (exponential) diverge a lot over 20 years.
2. **What is the doubling time?** Say it: "At 12 %, that doubles every six years." It makes the number real for everyone in the room.
3. **Where is the ceiling?** Market size, land, budget, grid capacity, people. If nobody can name it, the forecast is probably the steep part of an S-curve.

| Where you meet it | What to say |
|---|---|
| A budget line rising 8 % a year | "That doubles in about 9 years; is that what we intend?" |
| Inflation of 3 % | "Over 23 years, it halves what a fixed salary or tariff buys." |
| A startup pitch: 20 % month on month | "Strong. For how many months, and how big is the market at the top of the S?" |
| A solar cost forecast | "Costs have fallen roughly 20 % per doubling of cumulative production; that is a learning curve, not a fixed yearly rate." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **Adding percentages.** Growth of 10 % then 10 % is 21 %, not 20 %. A fall of 50 % needs a rise of 100 % to recover.
- **Treating a percentage point as a percentage.** An interest rate going from 4 % to 5 % is one percentage point, but a 25 % increase in the rate.
- **Straight-line thinking on a chart.** On a linear axis, early exponential growth looks flat, then "suddenly" explodes. Plot it on a log axis.
- **Forgetting the ceiling.** Every exponential forecast needs a sentence on what stops it.`,
        },
        {
          kind: "question",
          question: {
            id: "pl17-l02-p2",
            type: "short",
            prompt: md`A consultant tells your department: "Peak demand grew 6 % a year for the last five years, so we have modelled 6 % a year to 2050." Write what you would say in the meeting (80 to 140 words): give the doubling time, say what 6 % would mean over about 25 years, and raise the ceiling question politely with two specific things that could change the growth rate.`,
            rubric: [
              "Gives the doubling time correctly (about 11.9 years, 'about 12' is fine).",
              "Translates it over about 25 years: roughly two doublings, about four times today's demand (1.06^25 ≈ 4.3).",
              "Raises the S-curve or ceiling point: past growth may not continue at the same rate.",
              "Names two specific drivers that could change growth (for example efficiency standards, tariff reform, population growth, cooling technology, rooftop solar, industrial demand).",
              "Asks for a scenario range or a sensitivity rather than one line.",
              "Polite and constructive in tone.",
            ],
            modelAnswer: md`"Thank you, that is useful. Just to make it concrete: 6 % a year doubles demand in about 12 years, so by around 2050 the model has peak demand at roughly four times today. That may be right, but five years of history is short for a 25-year line. Two things could bend the curve: efficiency rules for air conditioners and buildings, and tariff reform, both of which have slowed demand growth elsewhere; and on the other side, new industry or population growth could push it up. Could we see a low, central and high scenario, with the 6 % case as the high one, and a note on what would have to be true for each?"`,
            explanation: md`A good answer makes the number concrete (doubling time), names the ceiling and asks for a range, without attacking the consultant.`,
            concepts: ["pl17.doubling-time", "pl17.logistic-limit"],
            difficulty: 2,
          },
        },
        {
          kind: "xref",
          to: "pl04-l01",
          note: "The same logarithm appears in Janet's law of felt time: equal ratios of age feel equally long.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl17-l02-q1",
      type: "numeric",
      prompt: "Using the rule of 70, how many years does something growing 5 % a year take to double?",
      answer: 14,
      tolerance: { abs: 0.3 },
      unit: "years",
      explanation: md`$70/5 = 14$ years. Exact: $\ln 2/\ln 1.05 = 14.2$ years.`,
      concepts: ["pl17.doubling-time"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl17-l02-q2",
      type: "mcq",
      prompt: md`What is $\log_{10} 1{,}000{,}000$, and what does it mean?`,
      options: [
        "6: you multiply 10 six times to get a million",
        "100,000: a tenth of a million",
        "1,000: the square root of a million",
        "60: the number of zeros times ten",
      ],
      answer: 0,
      explanation: md`A logarithm counts multiplications: $10^6 = 1{,}000{,}000$.`,
      concepts: ["pl17.logarithm"],
      difficulty: 1,
    },
    {
      id: "pl17-l02-q3",
      type: "numeric",
      prompt: md`An investment of KWD 10,000 grows 5 % a year, compounded. What is it worth after 30 years (KWD, to the nearest hundred)?`,
      answer: 43200,
      tolerance: { abs: 100 },
      unit: "KWD",
      explanation: md`$10{,}000\times1.05^{30} = 43{,}219$. With simple interest it would be 25,000: the gap of about 18,000 is growth on growth.`,
      concepts: ["pl17.compounding"],
      difficulty: 2,
    },
    {
      id: "pl17-l02-q4",
      type: "mcq",
      prompt: "An earthquake of magnitude 7 compared with one of magnitude 5: roughly how much more ground motion (amplitude) does the larger one produce?",
      options: ["2 times", "40 % more", "100 times", "1,000,000 times"],
      answer: 2,
      explanation: md`The magnitude scale is logarithmic: each step is 10 times the amplitude, so two steps are $10^2 = 100$ times (and about $32^2 \approx 1{,}000$ times the energy).`,
      concepts: ["pl17.logarithm"],
      difficulty: 2,
    },
    {
      id: "pl17-l02-q5",
      type: "multi",
      prompt: "Which of these are examples of exponential (percentage) growth or decay? (Select all that apply.)",
      options: [
        "A savings account paying 4 % a year, interest reinvested",
        "A plant adding 50 MW of capacity every year",
        "Prices rising 3 % a year",
        "An infection where each case infects two others in the next week",
        "A salary that rises by KWD 100 every year",
      ],
      answer: [0, 2, 3],
      explanation: md`Exponential growth multiplies by a fixed factor. Adding 50 MW or KWD 100 each year is linear.`,
      concepts: ["pl17.exponential-growth"],
      difficulty: 1,
    },
    {
      id: "pl17-l02-q6",
      type: "decision",
      prompt: md`A founder pitches to you: "We grew 15 % a month for eight months. At that rate we will have 10 million users in four years." What is the best response?`,
      options: [
        { text: "Accept it: the past eight months are the best evidence.", score: 0, feedback: "That projects the steep part of the S-curve. 15 % a month for four years is a factor of about 820." },
        { text: "Praise the growth, then ask how big the reachable market is, what has driven the growth, and what the growth rate has done in the last three months.", score: 1, feedback: "Respects the real achievement and asks for the ceiling and the trend in the rate." },
        { text: "Dismiss it: exponential growth never lasts.", score: 0.3, feedback: "True in the long run but unhelpful: the question is how long and to what ceiling." },
      ],
      explanation: md`$1.15^{48} \approx 820$. Exponential claims need a ceiling and evidence on whether the rate is holding.`,
      concepts: ["pl17.logistic-limit", "pl17.exponential-growth-bias"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl17-l02-f1", front: "Linear versus exponential growth", back: "Linear adds the same amount each period; exponential multiplies by the same factor.", concepts: ["pl17.exponential-growth"] },
    { id: "pl17-l02-f2", front: "The rule of 70", back: "Doubling time is about 70 divided by the percentage growth rate.", concepts: ["pl17.doubling-time"] },
    { id: "pl17-l02-f3", front: "Why does the rule of 70 work?", back: md`Doubling needs $n = \ln 2/\ln(1+r)$, and for small $r$, $\ln(1+r)\approx r$, so $n \approx 0.693/r$.`, concepts: ["pl17.doubling-time"] },
    { id: "pl17-l02-f4", front: "At 3 % inflation, how long until money buys half as much?", back: "About 23 years (70 divided by 3).", concepts: ["pl17.doubling-time"] },
    { id: "pl17-l02-f5", front: "A logarithm in plain words", back: "It counts multiplications: log base 10 of 1,000 is 3.", concepts: ["pl17.logarithm"] },
    { id: "pl17-l02-f6", front: "How long until a quantity growing at rate r reaches a target?", back: md`$n = \ln(V/V_0)/\ln(1+r)$.`, concepts: ["pl17.logarithm"] },
    { id: "pl17-l02-f7", front: "Who published the first logarithm tables, and when?", back: "John Napier, Scotland, 1614.", concepts: ["pl17.logarithm"] },
    { id: "pl17-l02-f8", front: "Exponential growth bias", back: "People underestimate compound growth because they think linearly; it leads to borrowing more and saving less.", concepts: ["pl17.exponential-growth-bias"] },
    { id: "pl17-l02-f9", front: "When does an exponential forecast fail?", back: "When growth meets a ceiling (market, resources, capacity): the real curve is an S (logistic).", concepts: ["pl17.logistic-limit"] },
    { id: "pl17-l02-f10", front: "Malthus's prediction and why it failed", back: "Population outruns food (1798); it failed because farm productivity soared and birth rates fell.", concepts: ["pl17.logistic-limit"] },
    { id: "pl17-l02-f11", front: "At the ministry: a demand forecast of 6 % a year to 2050. What do you ask?", back: "What is the ceiling, and can we see scenarios? (6 % doubles in about 12 years: about four times today by 2050.)", concepts: ["pl17.doubling-time", "pl17.logistic-limit"] },
  ],
};

export default lesson;
