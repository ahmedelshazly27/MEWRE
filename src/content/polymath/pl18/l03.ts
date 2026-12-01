import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl18-l03",
  title: "How technology changes: Moore's law, S-curves, Amara and Kranzberg",
  summary:
    "Gordon Moore's 1965 observation that chips double in complexity every year or two, why it held for half a century and why it is slowing; the S-curve of adoption and Everett Rogers's adopter groups; Amara's law on overestimating the short run and underestimating the long run; and Kranzberg's six laws, starting with 'technology is neither good nor bad; nor is it neutral'.",
  minutes: 30,
  takeaway:
    "Technologies improve exponentially for a while, spread along S-curves, disappoint early and surprise late, and are never neutral: their effects depend on how people use them.",
  apply:
    "Choose one technology your ministry or venture is betting on (smart meters, battery storage, an AI tool). Sketch where it sits on its S-curve today and write one sentence each on what you might be overestimating in the next two years and underestimating in the next ten.",
  objectives: [
    "You can state Moore's law accurately (who, when, the one-year and two-year versions) and explain why it is slowing.",
    "You can draw an S-curve of adoption, name its phases and compute doubling or adoption figures with simple formulas.",
    "You can state Amara's law and Kranzberg's first law, with an example from energy or government and a non-example.",
    "You can say which of these are observations, which are models and which are aphorisms, and how strong each is.",
  ],
  concepts: [
    { id: "pl18.moore-law", name: "Moore's law", description: "Gordon Moore (1965, revised 1975): the number of components on a chip doubles about every two years. An industry observation and roadmap, not a law of physics; it held for about fifty years and has slowed.", competency: "pl-tech", related: ["pl18.s-curve", "pl18.big-o"] },
    { id: "pl18.s-curve", name: "S-curve of adoption", description: "A technology spreads slowly at first, then rapidly, then levels off as the market saturates: a logistic curve. Everett Rogers (1962) named the adopter groups from innovators to laggards.", competency: "pl-tech", related: ["pl18.moore-law", "pl18.amara-law"] },
    { id: "pl18.amara-law", name: "Amara's law", description: "Attributed to Roy Amara: we tend to overestimate the effect of a technology in the short run and underestimate it in the long run.", competency: "pl-tech", related: ["pl18.s-curve", "pl18.kranzberg-laws"] },
    { id: "pl18.kranzberg-laws", name: "Kranzberg's laws", description: "Six laws of the historian Melvin Kranzberg (1986). The first: technology is neither good nor bad; nor is it neutral. Its effects depend on context and use, and differ from its intended purpose.", competency: "pl-tech", related: ["pl18.amara-law"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Exponential improvement and the S-curve",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your career sits on top of two technologies on steep curves: solar PV and batteries, whose costs fell dramatically, and AI, which is changing how offices work. Ministries and investors keep making the same two mistakes: expecting a new technology to transform everything next year, then dismissing it when it does not. The ideas in this lesson give you a calm, informed way to say "this will matter, but not on the timetable in the brochure", and to explain why technology choices are never just technical.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

The computer that guided Apollo 11 to the Moon in 1969 was far less powerful than the cheapest smartphone today. In fifty years, computing became millions of times cheaper. Cars, aircraft and power plants improved too, but nowhere near that fast. **Why did chips improve so much faster than everything else, and will it continue?**`,
        },
        {
          kind: "timeline",
          title: "Ideas about how technology changes",
          events: [
            { year: 1943, label: "Hybrid corn study, Iowa", detail: "Ryan and Gross trace how farmers adopted a new seed: slowly, then fast." },
            { year: 1962, label: "Rogers, Diffusion of Innovations", detail: "The S-curve and the adopter groups." },
            { year: 1965, label: "Moore's article", detail: "Components per chip doubling every year." },
            { year: 1971, label: "Intel 4004", detail: "An early commercial microprocessor: about 2,300 transistors." },
            { year: 1975, label: "Moore revises to two years", detail: "The version usually quoted today." },
            { year: 1986, label: "Kranzberg's laws", detail: "Published in the journal Technology and Culture." },
            { year: 2005, label: "Dennard scaling ends", detail: "Around the mid-2000s, clock speeds stop rising; chips go multi-core." },
          ],
          caption: "Anchor dates: 1962 (Rogers), 1965 (Moore), 1986 (Kranzberg).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Gordon Moore?",
          md: md`**Gordon Moore** (1929 to 2023) was an American chemist who worked in the young semiconductor industry in California, in the area south of San Francisco that became known as **Silicon Valley** because of its silicon chip makers. In 1965, as research director at Fairchild Semiconductor, he was asked by the magazine *Electronics* to predict the next ten years. He plotted the few data points available and noticed that the number of components that could be put economically on one chip had doubled every year. In 1968 he co-founded **Intel** with Robert Noyce. In 1975 he revised his estimate to a doubling every two years. The name "Moore's law" was coined by others, around 1975.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Moore's law

| | |
|---|---|
| **Statement to memorise** | "The number of transistors on a chip doubles about every two years." |
| **Origin** | Gordon Moore, *Electronics*, 1965 (every year), revised in 1975 (every two years). The popular "every 18 months" is not Moore's; it is usually traced to an Intel colleague's estimate of performance, not transistor count. |
| **Mechanism** | Making transistors smaller packs more on a chip, and for decades smaller transistors were also faster and used less power each (**Dennard scaling**, described by the IBM engineer Robert Dennard and colleagues in 1974). The whole industry then planned around the doubling, so it became partly **self-fulfilling**: a target and a roadmap, not just a forecast. |
| **Evidence strength** | **Solid as a historical observation** from about 1970 to the 2010s. It is not a law of nature. |
| **Limits and the slowdown** | Around the mid-2000s Dennard scaling broke down: shrinking further no longer cut power enough, chips overheated, and clock speeds stalled at a few gigahertz. Designers turned to more cores and specialised chips (such as GPUs). Transistor density still rises, but more slowly and at rising cost per factory. Atoms set a hard floor. Names like "3 nm" are now marketing labels for a generation, not the physical size of a feature. |
| **Example** | About 2,300 transistors on the Intel 4004 (1971); tens of billions on large chips in the 2020s. |
| **Non-example** | Battery energy density, car fuel economy or solar module efficiency improve steadily, but nothing like doubling every two years. Moore's law is about one industry, not "technology in general". |
| **Say it well** | "Moore's law was never a law of physics. It was an observation that became the industry's plan, and it held for fifty years, which is remarkable, but it is clearly slowing now." |`,
        },
        { kind: "equation", formula: "pl18-doubling" },
        {
          kind: "chart",
          chart: "line",
          title: "Transistors per chip: real chips against a two-year doubling (log scale)",
          xKey: "year",
          xLabel: "Year",
          yLabel: "log10 of transistor count",
          series: [
            { key: "chip", label: "Selected chips (as commonly reported)" },
            { key: "moore", label: "Doubling every 2 years from 1971" },
          ],
          data: [
            { year: 1971, chip: 3.36, moore: 3.36 },
            { year: 1978, chip: 4.46, moore: 4.41 },
            { year: 1985, chip: 5.44, moore: 5.47 },
            { year: 1993, chip: 6.49, moore: 6.67 },
            { year: 2000, chip: 7.62, moore: 7.73 },
            { year: 2006, chip: 8.46, moore: 8.63 },
            { year: 2022, chip: 10.9, moore: 11.04 },
          ],
          caption: "Each step of 1 on the vertical axis is ten times more transistors. Chips: Intel 4004 (about 2,300), 8086 (about 29,000), 80386 (about 275,000), Pentium (about 3.1 million), Pentium 4 (about 42 million), Core 2 Duo (about 291 million), a large 2022 data-centre GPU (about 80 billion). Figures as commonly reported by the makers; treat as approximate.",
        },
        {
          kind: "explain",
          prompt: "Why did Moore's law hold so well for so long, and why is it slowing?",
          answer: "Shrinking transistors made chips denser, faster and more power-efficient at the same time, so every generation paid for the next, and the whole industry planned around the two-year doubling, making it partly self-fulfilling. From the mid-2000s, smaller transistors stopped saving enough power, heat capped clock speeds, factories became enormously expensive and atomic sizes are near. The gains continue, but more slowly and by other routes.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Everett Rogers, and what was the hybrid corn study?",
          md: md`In the 1930s American farmers were offered a new **hybrid corn** seed that gave much higher yields. In 1943 two rural sociologists at Iowa State College, **Bryce Ryan and Neal Gross**, interviewed farmers in two Iowa communities and found that adoption started with a few bold farmers, then spread quickly through neighbours, then slowed as the last holdouts joined. **Everett Rogers** (1931 to 2004), who grew up on an Iowa farm, gathered hundreds of such studies, from medicine to farming to schools, into the book *Diffusion of Innovations* (1962), one of the most cited books in the social sciences.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the S-curve of adoption

| | |
|---|---|
| **Statement to memorise** | "New technologies spread slowly, then fast, then slowly again as they approach saturation: an S-shaped curve." |
| **Mechanism** | Early on few people know or trust it, and it is expensive. As users show it works, others copy them (word of mouth, falling costs, complementary infrastructure). Eventually most potential users have it and growth slows. Mathematically this is the **logistic curve**. |
| **Adopter groups (Rogers)** | Innovators (2.5 %), early adopters (13.5 %), early majority (34 %), late majority (34 %), laggards (16 %). These percentages come from slicing a bell curve by standard deviations: a convention, not a measurement of any real market. |
| **Evidence strength** | **Solid as a common pattern** across many technologies (radio, television, mobile phones, the internet). **Weak as a forecasting tool**: the ceiling and the timing are hard to know in advance, and early data fit many different curves. |
| **Example from your world** | Rooftop solar or electric cars in a country: a few enthusiasts, then a tipping point when prices, tariffs and charging or grid connection rules line up, then saturation. |
| **Non-example** | A technology mandated all at once (a new national ID card that everyone must use from a fixed date) jumps rather than diffuses. And a fad can rise and collapse without ever saturating. |
| **Say it well** | "Most technologies follow an S-curve: slow, then sudden, then saturating. The hard part is knowing which part of the S you are on." |`,
        },
        { kind: "equation", formula: "pl18-logistic" },
        {
          kind: "explain",
          prompt: "Why do the early years of an S-curve look disappointing even for a technology that will eventually win?",
          answer: "At the start growth is a small percentage of a tiny base, so even fast relative growth adds little in absolute terms, and costs are high while infrastructure and trust are missing. Only once adoption reaches a few per cent do imitation, falling costs and network effects make the absolute numbers jump. An observer looking at the flat bottom of the S sees failure where there is only an early stage.",
        },
        { kind: "sources", refs: ["pl18-r6", "pl18-r7", "pl18-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Amara, Kranzberg and the numbers of change",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was Roy Amara?",
          md: md`**Roy Amara** (1925 to 2007) was an American engineer and futurist who led the **Institute for the Future**, a think tank in Palo Alto, California, founded in 1968 to help governments and companies think about long-term change. His saying about over- and underestimating technology circulated orally for years before it was written down; it became widely known when technology writers quoted it in the 2000s.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Amara's law

| | |
|---|---|
| **Statement to memorise** | "We tend to overestimate the effect of a technology in the short run and underestimate the effect in the long run." |
| **Mechanism** | The S-curve explains it. Early excitement extrapolates the dream, but adoption is slow at the start (complementary investments, skills, rules and habits take years), so the short run disappoints. Then compounding growth and second-order effects (new industries, new behaviour) arrive that nobody imagined, so the long run surprises. |
| **Evidence strength** | **An aphorism with good illustrations, not a measured law.** Many cases fit (the internet after the 2000 dot-com crash; solar PV). Some technologies were overestimated in both the short and long run (nuclear-powered cars, supersonic passenger flight). |
| **Canonical example** | The internet: the dot-com bubble burst in 2000 when expectations ran ahead of reality; twenty years later the internet had changed retail, media, banking and government more deeply than most 1999 forecasts. |
| **Example from your world** | Solar PV: forecasts from bodies such as the International Energy Agency (the Paris-based energy agency of the industrialised countries, created after the 1973 oil crisis) are widely reported to have underestimated solar's growth again and again through the 2000s and 2010s. |
| **Non-example** | A technology that is simply overhyped and fails (a product that never finds users) is not Amara's law; the law needs a real long-run effect. |
| **Say it well** | "Amara's law: we overestimate a technology in the first two years and underestimate it over ten. I think AI is in that first phase right now." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting",
          md: md`- The exact date and first written source of Amara's law are unclear; it is reliably attributed to Roy Amara, but avoid giving a year.
- The consultancy Gartner's "hype cycle" (from 1995) draws a similar picture (peak of inflated expectations, trough of disillusionment). It is a popular framework, not an empirical law; studies that checked it found many technologies do not follow it.
- Claims that the IEA "always" underestimated solar are a fair summary of commentary on its past outlooks, not a precise statistic: check a specific outlook before quoting numbers.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Melvin Kranzberg?",
          md: md`**Melvin Kranzberg** (1917 to 1995) was an American historian who helped create the history of technology as an academic field. He founded the Society for the History of Technology and its journal *Technology and Culture* in the late 1950s, and taught at Case Western Reserve University and the Georgia Institute of Technology. In 1985 he gave a lecture, published in 1986, setting out six "laws" drawn from a lifetime of studying how inventions actually changed societies. He meant them as truisms that engineers and policymakers keep forgetting, not as scientific laws.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: Kranzberg's laws

| # | Law (as usually quoted) | In plain words |
|---|---|---|
| 1 | **Technology is neither good nor bad; nor is it neutral.** | Effects depend on context and use, and they are never zero. |
| 2 | **Invention is the mother of necessity.** | Each invention creates new needs (cars needed roads, fuel stations, traffic laws). |
| 3 | **Technology comes in packages, big and small.** | A technology works only inside a system of other technologies. |
| 4 | **Although technology might be a prime element in many public issues, nontechnical factors take precedence in technology-policy decisions.** | Politics, money and culture usually decide. |
| 5 | **All history is relevant, but the history of technology is the most relevant.** | His field's motto. |
| 6 | **Technology is a very human activity, and so is the history of technology.** | People make and choose technology. |

**Focus on the first law.** "Neither good nor bad" rejects both the optimist ("technology solves everything") and the pessimist. "Nor is it neutral" rejects the comfortable view that a tool is just a tool: the same technology has different effects in different settings, and often effects nobody intended.

| | |
|---|---|
| **Example from your world** | Smart meters: they can cut losses and enable time-of-use tariffs, but they also create data about when families are at home, and raise questions about who sees it. The same meter is a different thing under different rules. |
| **Non-example** | "The meter is just a measuring device; how it is used is not our concern." That is exactly the neutrality claim Kranzberg rejects. |
| **Evidence strength** | **Aphorisms from historical study**, widely respected; not testable laws. |
| **Say it well** | "Kranzberg said technology is neither good nor bad, nor is it neutral. So the question is not whether to digitise, it is under what rules." |`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Moore's law, checked with numbers",
          given: md`Start from the Intel 4004 in 1971 with about 2,300 transistors and assume a doubling every $T = 2$ years. Predict the count for 2021.`,
          steps: [
            { md: md`**Number of doublings:** $(2021 - 1971)/2 = 25$.` },
            { md: md`**Growth factor:** $2^{25} = 33{,}554{,}432$, about 34 million.` },
            { md: md`**Prediction:** $2{,}300 \times 3.36\times10^7 \approx 7.7\times10^{10}$, about 77 billion transistors.` },
            { md: md`**Reality check:** large chips of 2022 had roughly 80 billion. Fifty years of a simple rule, right to within a few per cent for the biggest chips, though many ordinary chips sit well below that line.` },
            { md: md`**Annual rate:** doubling in 2 years means $2^{1/2} = 1.41$, about 41 % a year. Rule of 70: $70/41 \approx 1.7$ years, close to the exact 2.0 (the rule of 70 is less accurate at high rates).` },
          ],
          result: md`About 77 billion predicted versus about 80 billion observed: one of the most successful forecasts in industrial history, partly because the industry used it as its target.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: an S-curve for smart meters",
          given: md`Model adoption as a logistic curve $f(t) = 1/(1 + e^{-r(t - t_0)})$ with growth rate $r = 0.5$ per year and midpoint $t_0$ (the year adoption reaches 50 %). Illustrative numbers.`,
          steps: [
            { md: md`Four years after the midpoint: $f = 1/(1 + e^{-0.5\times4}) = 1/(1 + e^{-2}) = 1/(1 + 0.135)$.` },
            { md: md`$f = 0.88$: about 88 % adoption.`, hidden: true, check: { prompt: "Adoption share four years after the midpoint (fraction)", answer: 0.88, tolerance: { abs: 0.01 } } },
            { md: md`Time to go from 10 % to 90 %: the logistic curve gives $\Delta t = 2\ln 9/r$.` },
            { md: md`$\Delta t = 2\times2.197/0.5 = 8.8$ years.`, hidden: true, check: { prompt: "Years from 10 % to 90 % adoption", answer: 8.8, tolerance: { abs: 0.1 }, unit: "years" } },
          ],
          result: md`With these assumptions, the bulk of adoption happens in under nine years, but the years before 10 % can look like nothing is happening. That is Amara's law seen through the S-curve.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using these ideas wisely",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "How people misuse these ideas",
          md: md`- **"Moore's law means everything gets exponentially better."** It describes chips. Batteries, solar and buildings improve on their own, slower curves.
- **"Moore's law says computers double in speed every 18 months."** Moore spoke of transistor counts, every year and later every two years.
- **"It is on the S-curve, so it will win."** You only know it was an S-curve afterwards. Many technologies stall.
- **Using Amara's law to excuse any hype.** The law needs a real long-run effect. Ask what that effect would be.
- **Quoting Kranzberg as 'technology is neutral'.** He said exactly the opposite.`,
        },
        {
          kind: "question",
          question: {
            id: "pl18-l03-p1",
            type: "short",
            prompt: md`In a planning meeting a senior official says: "Everyone talked about AI last year and we still have not seen any real change in the ministry. It is hype; let us drop it from the five-year plan." Write a respectful response of 90 to 140 words that uses Amara's law, the S-curve and Kranzberg's first law, and proposes a sensible next step.`,
            rubric: [
              "Acknowledges the official's point respectfully: the short-run results really have been modest.",
              "States Amara's law correctly and applies it (overestimate short run, underestimate long run).",
              "Uses the S-curve to explain why early years look flat (complementary skills, rules, data, systems take time).",
              "Uses Kranzberg's first law to argue that outcomes depend on how the ministry adopts it (rules, uses), not on the tool alone.",
              "Proposes a concrete, modest next step (a pilot with measured outcomes, data rules, training) rather than all or nothing.",
              "About 90 to 140 words, calm and non-preachy.",
            ],
            modelAnswer: md`"You are right that last year's promises ran ahead of what we have seen. There is a well-known observation, Amara's law: we overestimate a technology in the short run and underestimate it in the long run. Most technologies follow an S-curve: the early years look flat because skills, data, rules and systems have to be built first, and then change comes faster than expected. The historian Kranzberg added that technology is neither good nor bad, nor neutral: what AI does here will depend on the rules and uses we choose. So I would not drop it from a five-year plan. I would keep it small and measured: two pilots with clear targets, clear data rules and a review after a year."`,
            explanation: md`The answer validates the short-run disappointment, then reframes it with the S-curve, then turns Kranzberg into governance and a measured pilot.`,
            concepts: ["pl18.amara-law", "pl18.s-curve", "pl18.kranzberg-laws"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl05.jevons", note: "Jevons paradox: making a resource cheaper to use (computing, energy) can increase total use, one of the second-order effects that make the long run surprising." },
        { kind: "xref", to: "pl02.lindy", note: "The Lindy effect: for technologies, the longer something has lasted, the longer it is likely to last; a useful counterweight to S-curve enthusiasm." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl18-l03-q1",
      type: "mcq",
      prompt: "Which statement of Moore's law is most accurate?",
      options: [
        "Computer speed doubles every 18 months, as Moore stated in 1965.",
        "The number of transistors on a chip doubles about every two years (Moore's 1975 revision of a 1965 one-year estimate).",
        "Chip prices halve every year by law of physics.",
        "All technologies double in performance every two years.",
      ],
      answer: 1,
      explanation: md`Moore spoke of components per chip: every year in 1965, every two years from 1975. "18 months" and "speed" are later popular variants.`,
      concepts: ["pl18.moore-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl18-l03-q2",
      type: "numeric",
      prompt: md`If a quantity doubles every 2 years, by what factor does it grow in 20 years?`,
      answer: 1024,
      tolerance: { rel: 0.01 },
      unit: "times",
      explanation: md`$20/2 = 10$ doublings: $2^{10} = 1{,}024$, about a thousand times.`,
      concepts: ["pl18.moore-law"],
      difficulty: 1,
    },
    {
      id: "pl18-l03-q3",
      type: "mcq",
      prompt: "Why did single-processor clock speeds stop rising around the mid-2000s?",
      options: [
        "Moore's law ended completely in 2005.",
        "Dennard scaling broke down: smaller transistors no longer cut power enough, so heat limited faster clocks.",
        "Customers stopped wanting faster computers.",
        "Governments regulated chip speeds.",
      ],
      answer: 1,
      explanation: md`Transistor counts kept rising, but power density and heat stopped clock speeds; designers turned to multiple cores and specialised chips.`,
      concepts: ["pl18.moore-law"],
      difficulty: 2,
    },
    {
      id: "pl18-l03-q4",
      type: "mcq",
      prompt: "The dot-com crash of 2000 followed by two decades of deep change in retail, media and banking is the classic illustration of which idea?",
      options: ["Kranzberg's second law", "Amara's law", "Moore's law", "The halting problem"],
      answer: 1,
      explanation: md`Short-run overestimate (the bubble), long-run underestimate (the actual transformation).`,
      concepts: ["pl18.amara-law"],
      difficulty: 1,
    },
    {
      id: "pl18-l03-q5",
      type: "decision",
      prompt: md`A consultant presents Rogers's adopter percentages (2.5 %, 13.5 %, 34 %, 34 %, 16 %) as "measured data for the Kuwaiti EV market". How do you respond?`,
      options: [
        { text: "Accept them: they are from a famous book.", score: 0, feedback: "The percentages come from slicing a bell curve by standard deviations; they are a convention, not market data." },
        { text: "Point out that the percentages are a textbook convention, and ask for actual local adoption data and assumptions about the ceiling.", score: 1, feedback: "Right: the S-curve shape is a useful pattern, but the numbers for a real market must come from real data." },
        { text: "Reject S-curves altogether as useless.", score: 0.3, feedback: "Overcorrection: the S-shape is a common, useful pattern; it is only weak as a precise forecast." },
      ],
      explanation: md`Rogers's categories are defined by standard deviations of a normal curve. Useful vocabulary, not measurements.`,
      concepts: ["pl18.s-curve"],
      difficulty: 2,
    },
    {
      id: "pl18-l03-q6",
      type: "mcq",
      prompt: "Which statement best captures Kranzberg's first law?",
      options: [
        "Technology is a neutral tool; only its users are good or bad.",
        "Technology is neither good nor bad, but its effects are never neutral: they depend on context and use.",
        "Technology always makes society better in the long run.",
        "Invention is the mother of necessity.",
      ],
      answer: 1,
      explanation: md`"Technology is neither good nor bad; nor is it neutral." The last option is his second law.`,
      concepts: ["pl18.kranzberg-laws"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl18-l03-f1", front: "Moore's law (1975 version)", back: "Transistors per chip double about every two years.", concepts: ["pl18.moore-law"] },
    { id: "pl18-l03-f2", front: "Who stated Moore's law, and in what year first?", back: "Gordon Moore (later Intel co-founder), in Electronics magazine, 1965.", concepts: ["pl18.moore-law"] },
    { id: "pl18-l03-f3", front: "Why is Moore's law slowing?", back: "Dennard scaling ended in the mid-2000s (heat limits), factories became hugely expensive, and atomic sizes are near.", concepts: ["pl18.moore-law"] },
    { id: "pl18-l03-f4", front: "Why is Moore's law partly self-fulfilling?", back: "The chip industry used it as its roadmap and target, planning each generation to hit it.", concepts: ["pl18.moore-law"] },
    { id: "pl18-l03-f5", front: "Shape of technology adoption over time", back: "An S-curve (logistic): slow start, rapid middle, saturation.", concepts: ["pl18.s-curve"] },
    { id: "pl18-l03-f6", front: "Where do Rogers's adopter percentages (2.5, 13.5, 34, 34, 16) come from?", back: "From cutting a bell curve at standard deviations: a convention, not measured data.", concepts: ["pl18.s-curve"] },
    { id: "pl18-l03-f7", front: "Amara's law", back: "We overestimate a technology's effect in the short run and underestimate it in the long run.", concepts: ["pl18.amara-law"] },
    { id: "pl18-l03-f8", front: "Why does Amara's law happen (mechanism)?", back: "Early adoption is slow while skills, rules and infrastructure catch up; later, compounding and second-order effects exceed expectations.", concepts: ["pl18.amara-law", "pl18.s-curve"] },
    { id: "pl18-l03-f9", front: "When does Amara's law not apply?", back: "When a technology has no real long-run effect: it was simply overhyped and failed.", concepts: ["pl18.amara-law"] },
    { id: "pl18-l03-f10", front: "Kranzberg's first law", back: "Technology is neither good nor bad; nor is it neutral.", concepts: ["pl18.kranzberg-laws"] },
    { id: "pl18-l03-f11", front: "Kranzberg's second law", back: "Invention is the mother of necessity: each invention creates new needs.", concepts: ["pl18.kranzberg-laws"] },
    { id: "pl18-l03-f12", front: "At the ministry, how does Kranzberg's first law apply to smart meters?", back: "The same meter can cut losses or expose household data: its effects depend on the rules you set, so it is not neutral.", concepts: ["pl18.kranzberg-laws"] },
  ],
};

export default lesson;
