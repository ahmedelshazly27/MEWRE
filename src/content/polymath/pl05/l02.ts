import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl05-l02",
  title: "Choices and trade: opportunity cost, comparative advantage and the margin",
  summary:
    "Four ideas that make economists sound wise in any conversation: every choice costs the best alternative given up (opportunity cost); you gain by doing what you are relatively best at, even when someone else is better at everything (Ricardo's comparative advantage); decisions are made at the margin, not on averages; and adding more of one input to a fixed one gives less and less (diminishing returns).",
  minutes: 45,
  takeaway:
    "Every choice costs the best alternative you give up, so do what you are relatively best at, decide at the margin, and stop adding effort once returns diminish.",
  apply:
    "This week, before you say yes to one new request, write down the single best thing you would give up to do it. If someone else's opportunity cost for the task is lower than yours, delegate it, and note what you did with the hours saved.",
  objectives: [
    "You can state the opportunity cost of a decision as the best alternative forgone, including time and money not spent elsewhere.",
    "You can work through Ricardo's England and Portugal numbers and show why both gain from trade.",
    "You can use comparative advantage to decide what to delegate, even to someone slower than you.",
    "You can explain the water and diamond paradox with marginal thinking.",
    "You can spot diminishing returns in staffing, reviews and practice.",
  ],
  concepts: [
    { id: "pl05.opportunity-cost", name: "Opportunity cost", description: "The value of the best alternative you give up when you choose; the real cost of a decision, including resources and time that could have been used elsewhere.", competency: "pl-economics", related: ["pl05.comparative-advantage", "pl05.marginal-thinking"] },
    { id: "pl05.comparative-advantage", name: "Comparative advantage (Ricardo)", description: "A party should specialise in what it produces at the lowest opportunity cost, not what it does best in absolute terms; both parties then gain from trade.", competency: "pl-economics", related: ["pl05.opportunity-cost"] },
    { id: "pl05.marginal-thinking", name: "Marginal thinking", description: "Rational choices compare the extra benefit and the extra cost of one more unit, not totals or averages.", competency: "pl-economics", related: ["pl05.diminishing-returns", "pl05.opportunity-cost"] },
    { id: "pl05.diminishing-returns", name: "Law of diminishing returns", description: "Adding more of one input while others stay fixed eventually yields smaller and smaller increases in output.", competency: "pl-economics", related: ["pl05.marginal-thinking"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What a choice really costs, and why trade pays",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You split your life between a ministry career, early ventures, family and your own learning. Every hour you spend on one is an hour not spent on the others, and most bad allocation decisions come from ignoring that invisible cost or from doing work you are good at but that someone else could do at a lower cost. These four ideas give you a precise vocabulary for saying no, for delegating, and for discussing Kuwait's economy at a diwaniya without slogans.`,
        },
        {
          kind: "timeline",
          title: "The ideas in this lesson, in order",
          events: [
            { year: 1776, label: "Adam Smith's Wealth of Nations", detail: "States the water and diamond paradox." },
            { year: 1815, label: "Corn Law debates", detail: "Malthus, West and Ricardo use diminishing returns on land." },
            { year: 1817, label: "Ricardo's comparative advantage", detail: "England, Portugal, cloth and wine." },
            { year: 1850, label: "Bastiat's 'What is seen and what is not seen'", detail: "The broken window." },
            { year: 1871, label: "Jevons and Menger: marginal utility", detail: "Walras follows in 1874." },
            { year: 1890, label: "Marshall's Principles of Economics", detail: "Marginal thinking becomes the textbook standard." },
          ],
          caption: "From the start of the Industrial Revolution to the end of the nineteenth century: economics became a discipline in this period.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Bastiat and Wieser?",
          md: md`**Frédéric Bastiat** (1801 to 1850) was a French economist, writer and member of parliament. He wrote in the years around the **revolution of 1848**, when France overthrew its king, became a republic again, and the new government set up public workshops to employ the jobless. Bastiat argued that public spending creates visible jobs while hiding the jobs the same money would have created elsewhere. His essay "What is seen and what is not seen" appeared in 1850, the year he died.

**Friedrich von Wieser** (1851 to 1926) was an economist in Vienna, the capital of the Austro-Hungarian Empire, and one of the founders of the **Austrian school** of economics, which explains prices by what people value at the margin. He developed the idea that the cost of anything is the value of the alternative given up, which English-speaking economists came to call opportunity cost.

**Why it matters here:** both made the invisible alternative the centre of economic thinking.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Opportunity cost

| | |
|---|---|
| **Statement** | The true cost of anything is the **best alternative you give up** to get it. |
| **Origin** | The idea is old: Frédéric Bastiat's 1850 essay "What is seen and what is not seen" (the broken-window fallacy: the glazier's gain is seen, the shoes the owner would have bought are not). It was formalised by the Austrian school, notably Friedrich von Wieser, in the late nineteenth and early twentieth centuries. |
| **Why it holds** | Resources (time, money, attention, land, fuel) are scarce, so using them for A means not using them for B. Prices and budgets show only the seen cost; the forgone alternative is invisible unless you name it. |
| **Evidence** | **Solid as logic**; it is a definition, not an empirical claim. The empirical part is how often people **neglect** it: the American behavioural researcher Shane Frederick and colleagues (2009) showed that simply reminding shoppers of what else the money could buy changed their choices. |
| **Limits** | Only the **best** alternative counts, not all of them added up. Hard to measure when the alternative is uncertain (a venture that might have succeeded). It is not the same as sunk cost, which is already spent and should be ignored. |
| **Example** | In Kuwait, the economic cost of crude burned in a power station is not its low internal transfer price but the export price it could have fetched. That is why a solar MWh is worth the fuel it saves. |
| **Say it well** | "The real question is not whether it's worth doing, but whether it's the best use of that week." |`,
        },
        { kind: "xref", to: "m00-l03", note: "Track 0 values displaced fuel at its opportunity cost in a Kuwaiti business case." },
        {
          kind: "explain",
          prompt: "You choose to spend a free Friday on your venture rather than on a course or on rest. Why is the opportunity cost only the value of the course (the better alternative), and not the course plus the rest?",
          answer: "You could only have done one of the alternatives with that Friday, not both. Choosing the venture gives up whichever alternative you would otherwise have chosen, which is the best one. Adding all the alternatives together counts options you could never have had at the same time, so it overstates the cost.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was David Ricardo, and why England and Portugal?",
          md: md`**Who:** David Ricardo (1772 to 1823) was a London stockbroker who made a fortune dealing in British government loans during the Napoleonic wars, then largely retired to write economics and sat in the British Parliament.

**The bigger picture:** Britain was in the early **Industrial Revolution**, with textile mills spreading, and had just ended more than twenty years of war with Napoleon's France (1793 to 1815). The burning question was the **Corn Laws** (1815 to 1846), tariffs on imported grain that protected landowners' profits but raised the price of bread for workers. Ricardo argued for free trade.

**Why England and Portugal:** the two countries were old allies with a long-standing trade of English cloth for Portuguese wine (port), so his readers knew the example well.

**Also named here:** Robert Torrens was a British army officer and economist; James Mill was a Scottish philosopher and Ricardo's friend. **Paul Samuelson** (1915 to 2009) was the American economist who wrote the most influential economics textbook of the twentieth century (Nobel prize 1970). Arnaud Costinot and Dave Donaldson are present-day trade economists.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Comparative advantage

| | |
|---|---|
| **Statement** | You gain from specialising in what you do at the **lowest opportunity cost**, even if someone else is better than you at everything. |
| **Origin** | **David Ricardo**, *On the Principles of Political Economy and Taxation* (1817), chapter 7, "On Foreign Trade", with the example of England and Portugal producing cloth and wine. Robert Torrens stated a similar idea in 1815, and historians debate how much James Mill contributed. |
| **Why it holds** | What matters is not absolute productivity but the **trade-off** each party faces. If each specialises where its trade-off is best and they exchange, total output rises, and there is a price at which both are better off. |
| **Evidence** | **Solid as logic**, and supported empirically: for example, Costinot and Donaldson (2012) used crop-productivity data across countries and found production patterns consistent with Ricardo's prediction. Paul Samuelson called it the one proposition in social science that is both true and non-trivial. |
| **Limits** | Gains are **total**, not for everyone: some workers and firms lose and need time to adjust. It assumes resources can move between activities, and it ignores strategic risk (depending on one supplier, food or energy security). Comparative advantage can also change over time through learning. |
| **Example** | Kuwait has a strong comparative advantage in oil and imports most of its food; the diversification debate is about whether to build new advantages, not about the logic of trade. |
| **Say it well** | "Even if you're faster at both, it pays for you to take the part where your lead is biggest and hand me the rest." |

Ricardo's numbers are labour (men working for a year) to make one unit:

| | Cloth | Wine | Opportunity cost of 1 wine |
|---|---|---|---|
| England | 100 | 120 | 120/100 = 1.2 cloth |
| Portugal | 90 | 80 | 80/90 = 0.89 cloth |

Portugal is better at **both** (absolute advantage), but wine costs Portugal less cloth than it costs England. So Portugal should make wine and England cloth.`,
        },
        { kind: "equation", formula: "pl05-opportunity-cost" },
        {
          kind: "chart",
          chart: "bar",
          title: "Ricardo's example: world output with the same labour",
          xKey: "case",
          xLabel: "Arrangement",
          yLabel: "Units produced",
          series: [
            { key: "cloth", label: "Cloth" },
            { key: "wine", label: "Wine" },
          ],
          data: [
            { case: "No trade (each makes 1 of each)", cloth: 2, wine: 2 },
            { case: "Specialise and trade", cloth: 2.2, wine: 2.125 },
          ],
          caption: "England's 220 labour-years all on cloth give 2.2 cloth; Portugal's 170 all on wine give 2.125 wine. Same labour, more of both.",
        },
        {
          kind: "explain",
          prompt: "Portugal is better than England at making both cloth and wine. Why does Portugal still gain by buying cloth from England?",
          answer: "What matters is what each good costs Portugal in the other good, not in labour. Making one cloth costs Portugal 1.125 wine, but England will sell cloth for less wine than that, because cloth costs England only 0.83 wine. By putting its labour into wine and trading, Portugal ends up with more of both than it could make alone, and so does England.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Adam Smith and the marginal revolution",
          md: md`**Adam Smith** (1723 to 1790) was a Scottish philosopher whose *The Wealth of Nations* (1776, the year the American colonies declared independence from Britain) is usually taken as the founding book of economics. He asked why water, which we need to live, is cheap while diamonds are dear, and could not fully answer it.

About a century later, in the early 1870s, three economists working separately reached the answer at almost the same moment: **William Stanley Jevons** in England, **Carl Menger** in Austria and **Léon Walras** in Switzerland. This "marginal revolution" turned economics towards mathematics. **Alfred Marshall** (1842 to 1924), a Cambridge professor, wrote the textbook (1890) that taught the new view, with supply and demand curves, to generations of students.

**Why it matters here:** marginal thinking is the tool that solved Smith's puzzle, and it is still how economists reason about any "one more" decision.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who first saw diminishing returns?",
          md: md`**Anne-Robert-Jacques Turgot** (1727 to 1781) was a French economist and, briefly, finance minister to King Louis XVI, about fifteen years before the French Revolution of 1789. He noticed that adding more labour and seed to the same field raises the harvest by less and less.

In Britain around 1815, with the Napoleonic wars ending and the **Corn Laws** being debated, **Thomas Malthus** (an English clergyman famous for his 1798 essay warning that population would outgrow food), **Edward West** and **David Ricardo** used the same idea: feeding a growing population from a fixed amount of land means farming ever poorer land, so each extra worker adds less grain.

**Why it matters here:** the law was born from a fixed input, land. Wherever something is fixed today (a key approver, data, a test bench), the same logic applies.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Marginal thinking

| | |
|---|---|
| **Statement** | Decide by comparing the **extra** benefit and the **extra** cost of one more unit, not the totals or the averages. |
| **Origin** | The "marginal revolution" of the early 1870s, reached independently by **William Stanley Jevons** (1871), **Carl Menger** (1871) and **Léon Walras** (1874); Alfred Marshall's *Principles of Economics* (1890) made it standard. It resolved Adam Smith's water and diamond paradox (1776): water is vital but cheap, diamonds useless but dear, because price reflects the value of the **next** unit, and water is abundant. |
| **Why it holds** | You rarely choose all or nothing; you choose a little more or a little less. The best point is where one more unit adds as much as it costs. |
| **Evidence** | **Solid** as a decision rule and the backbone of modern economics. People do not always think this way in practice (they anchor on averages and sunk costs), which is a separate psychological finding. |
| **Limits** | Breaks down for lumpy, all-or-nothing choices (one plant or none), and when the margin interacts with thresholds or network effects. |
| **Example** | The average cost of your team's output says little about whether to hire the next engineer; the question is what that one person will add. |
| **Say it well** | "On average it looks fine, but the question is what the next one adds." |

### Idea 4: The law of diminishing returns

| | |
|---|---|
| **Statement** | If you keep adding one input while the others stay fixed, each extra unit eventually adds less output than the one before. |
| **Origin** | Anne-Robert-Jacques **Turgot** described it for farming in the 1760s; Thomas **Malthus**, Edward **West** and **Ricardo** used it around 1815 in debates on the Corn Laws (more labour on the same land gives less extra grain). |
| **Why it holds** | The fixed input becomes the bottleneck: more workers share the same land, tools, data or coordination capacity. |
| **Evidence** | **Solid** in agriculture, production and many personal settings (study hours, reviewers on a document). It describes the marginal gain falling, not output falling: output can still rise, just more slowly. |
| **Limits** | Applies only while something is fixed; expand the fixed factor and returns can recover. Some activities show increasing returns for a while (network effects, learning by doing). |
| **Example** | Adding a fifth reviewer to a tender evaluation finds few new issues; adding people to a late software project can even slow it (Brooks's law, in module pl07). |
| **Say it well** | "We're past the point where another person adds much; the bottleneck is elsewhere." |`,
        },
        {
          kind: "explain",
          prompt: "How does marginal thinking explain why water is cheap and diamonds are expensive, even though water is far more useful?",
          answer: "Price is set by the value of the next unit, not the total value of all units. Water is so abundant that one more litre adds very little to what you already have, so people will pay little for it. Diamonds are scarce, so one more diamond is still highly valued at the margin. If you were dying of thirst in a desert, the next litre of water would be worth more than any diamond.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Worked examples: trade, delegation and the margin",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Ricardo step by step",
          given: md`England needs 100 labour-years for one unit of cloth and 120 for one unit of wine; Portugal needs 90 and 80. Before trade each country makes one unit of each.`,
          steps: [
            { md: md`**Labour available:** England $100 + 120 = 220$; Portugal $90 + 80 = 170$. World output before trade: 2 cloth, 2 wine.` },
            { md: md`**Opportunity costs:** in England 1 wine costs $120/100 = 1.2$ cloth; in Portugal $80/90 = 0.89$ cloth. Wine is relatively cheaper in Portugal; cloth (1 cloth costs $100/120 = 0.83$ wine in England vs $90/80 = 1.125$ wine in Portugal) is relatively cheaper in England.` },
            { md: md`**Specialise:** England puts all 220 into cloth: $220/100 = 2.2$ cloth. Portugal puts all 170 into wine: $170/80 = 2.125$ wine.` },
            { md: md`**Gain:** the world now has 0.2 more cloth and 0.125 more wine for the same labour.` },
            { md: md`**Trade price:** any rate between 0.89 and 1.2 cloth per wine leaves both better off. At 1 cloth for 1 wine, England trades 1 cloth for 1 wine and keeps 1.2 cloth and 1 wine; Portugal keeps 1.125 wine and 1 cloth. Both have more than before.` },
          ],
          result: md`Portugal is better at both goods, yet both countries gain by specialising where their opportunity cost is lower and trading at a price between the two trade-offs.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: who should write the memos?",
          given: md`Illustrative. Your director can draft a technical memo in 1 hour or prepare a stakeholder meeting in 1 hour. You need 2 hours for a memo and 4 hours to prepare the same meeting (he knows the stakeholders far better). He is faster at both.`,
          steps: [
            { md: md`Your opportunity cost of one memo, in meetings prepared: $2/4$.` },
            { md: md`**0.5** meeting preparations per memo.`, hidden: true, check: { prompt: "Your opportunity cost of one memo (meetings forgone)", answer: 0.5, tolerance: { abs: 0.01 } } },
            { md: md`The director's opportunity cost of one memo: $1/1$.` },
            { md: md`**1** meeting preparation per memo.`, hidden: true, check: { prompt: "Director's opportunity cost of one memo (meetings forgone)", answer: 1, tolerance: { abs: 0.01 } } },
            { md: md`So who has the comparative advantage in memos, and who in meetings?` },
            { md: md`You in memos (0.5 < 1); the director in meetings (his 1 memo per meeting is less than your 2). You should draft, he should handle the stakeholders.`, hidden: true },
          ],
          result: md`Being slower at everything does not make you useless to a faster colleague. It makes you the right person for the task where your disadvantage is smallest. This is also the argument for delegating to a junior who is slower than you.`,
        },
        {
          kind: "md",
          md: md`### Diminishing returns in numbers

Illustrative: reviewers checking a 300-page tender document for errors.

| Reviewers | Issues found | Extra issues from the last reviewer |
|---|---|---|
| 1 | 10 | 10 |
| 2 | 18 | 8 |
| 3 | 24 | 6 |
| 4 | 28 | 4 |
| 5 | 30 | 2 |

Total issues still rise, but the fifth reviewer adds only 2. If a reviewer-day costs the same as finding about 3 issues later in the project, the margin says stop at four. That is marginal thinking and diminishing returns working together.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Saying no, delegating and talking economics",
      blocks: [
        {
          kind: "md",
          md: md`### Using the four ideas in your week

| Situation | Idea | What you say or do |
|---|---|---|
| A new committee asks you to join | Opportunity cost | "If I take this on, what should I drop?" Name the forgone task explicitly |
| A task you do well but a junior could do | Comparative advantage | Delegate it; your time goes where your lead is biggest |
| Another hour polishing a report already good enough | Marginal thinking | Compare what the next hour adds with what else it could buy |
| Adding staff to a delayed workstream | Diminishing returns | Find the fixed bottleneck (approvals, data, one key person) first |
| Investor asks why you are not building everything in-house | Comparative advantage | "Our edge is X; buying Y lets us spend our scarce engineering time there" |
| A diwaniya debate on importing vs producing locally | Comparative advantage, with limits | Acknowledge the gain from trade and the real security and jobs arguments |

### Phrases worth memorising

- "What's the opportunity cost of this?"
- "We're good at both, but our edge is biggest here."
- "On average it works; at the margin it doesn't."
- "We're into diminishing returns: the next person won't add much."`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Adding up all alternatives.** Opportunity cost is the **best** one forgone, not the sum of everything you could have done.
- **Confusing it with sunk cost.** Money already spent is not an opportunity cost of the next decision.
- **Absolute advantage thinking.** "I'm better at it, so I should do it" ignores that your time has a higher-value use.
- **Comparative advantage as a slogan.** The aggregate gain is real, but so are the losers; acknowledge them in a policy discussion.
- **Averages instead of margins.** "Our average cost per MW is fine" can hide a last project that destroys value.`,
        },
        {
          kind: "checklist",
          title: "Before you accept a new commitment",
          items: [
            "What is the best thing I would give up to do this?",
            "Is someone else's opportunity cost for this task lower than mine?",
            "What does one more hour or one more person add here, at the margin?",
            "Is there a fixed bottleneck that makes more effort pointless?",
            "Have I ignored money or time already spent (sunk cost)?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl05-l02-p1",
            type: "short",
            prompt: md`Your director asks you to personally prepare the slides and data tables for a large monthly report, which takes you about 8 hours. A junior engineer could do it in 12 hours. Meanwhile, two contractor negotiations need your time and nobody else on the team can lead them. Write what you would say to the director (about 60 seconds spoken) using opportunity cost and comparative advantage, without using either term in a way that sounds like a lecture. Offer a concrete plan.`,
            rubric: [
              "Opens by accepting the importance of the report (no refusal, no complaint).",
              "Makes the opportunity cost explicit: the 8 hours would come out of the contractor negotiations, and says what is at stake there.",
              "Uses comparative advantage correctly: even though you are faster, the junior should do the report because your edge is biggest in the negotiations.",
              "Offers a concrete plan: junior drafts with a template, you review for a short fixed time, a date.",
              "Respectful register suitable for a senior Kuwaiti manager; no jargon dumping.",
            ],
            modelAnswer: md`"The report matters and I'll make sure it's right. My concern is timing: the eight hours it would take me would come straight out of the two contractor negotiations this month, and those are where a delay costs us real money and where nobody else can step in. Our junior engineer can build the tables and slides from last month's template; it will take him a bit longer, but it's good experience for him, and it frees me for the negotiations. I'll review it for an hour on Wednesday so it reaches you by Thursday morning with my sign-off. Would that work for you?"`,
            explanation: md`The best answers name what is given up, show why the faster person should not do the task, protect the director's goal and end with a dated plan and a question that lets him agree.`,
            concepts: ["pl05.opportunity-cost", "pl05.comparative-advantage"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl05-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl05-l02-q1",
      type: "mcq",
      prompt: "You have a free Friday. You could (a) work on your venture, worth about KWD 300 to you, (b) attend a course, worth about KWD 200, or (c) rest, worth about KWD 150. You choose the venture. What is its opportunity cost?",
      options: ["KWD 350 (course plus rest)", "KWD 200 (the course, the best alternative forgone)", "KWD 150", "Zero, because you did not spend money"],
      answer: 1,
      explanation: md`Opportunity cost is the value of the **best** alternative given up, not the sum of all alternatives. Time has an opportunity cost even when no money changes hands.`,
      concepts: ["pl05.opportunity-cost"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl05-l02-q2",
      type: "numeric",
      prompt: "In Ricardo's example, Portugal needs 90 labour-years for one cloth and 80 for one wine. What is Portugal's opportunity cost of one cloth, in wine? (two decimals)",
      answer: 1.13,
      tolerance: { abs: 0.01 },
      unit: "wine",
      explanation: md`$90/80 = 1.125$ wine per cloth. England's is $100/120 = 0.83$, so England has the comparative advantage in cloth.`,
      concepts: ["pl05.comparative-advantage", "pl05.opportunity-cost"],
      difficulty: 2,
    },
    {
      id: "pl05-l02-q3",
      type: "mcq",
      prompt: "Portugal is better than England at producing both cloth and wine. According to Ricardo, should they trade?",
      options: [
        "No: Portugal should produce everything itself.",
        "Yes: each should specialise where its opportunity cost is lower, and both gain.",
        "Only if England lowers its wages.",
        "Only if Portugal has an absolute advantage in one good alone.",
      ],
      answer: 1,
      explanation: md`Absolute advantage is irrelevant to whether trade pays; the difference in opportunity costs is what creates the gain.`,
      concepts: ["pl05.comparative-advantage"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl05-l02-q4",
      type: "multi",
      prompt: "Which statements about marginal thinking and diminishing returns are correct? (Select all that apply.)",
      options: [
        "The water and diamond paradox is resolved by the value of the next unit, not the total value.",
        "Diminishing returns means total output falls as you add an input.",
        "Diminishing returns needs some other input to be fixed.",
        "The best amount of an activity is where its extra benefit equals its extra cost.",
        "Average cost is the right guide for whether to take on one more project.",
      ],
      answer: [0, 2, 3],
      explanation: md`Diminishing returns is about the **extra** output falling (total can still rise). Averages hide what the next unit does.`,
      concepts: ["pl05.marginal-thinking", "pl05.diminishing-returns"],
      difficulty: 2,
    },
    {
      id: "pl05-l02-q5",
      type: "decision",
      prompt: "You are clearly the best person on your team at writing technical specifications. Your manager also needs you to lead stakeholder workshops, where you are only slightly better than a colleague. Specification writing is the team's bottleneck. What should you do?",
      options: [
        { text: "Do both yourself, since you are best at both.", score: 0.2, feedback: "Absolute advantage thinking: your hours are limited, and you spend some where your lead is small." },
        { text: "Hand the workshops to your colleague and concentrate on specifications, where your lead is largest and the bottleneck sits.", score: 1, feedback: "Comparative advantage and the bottleneck point the same way." },
        { text: "Hand the specifications to your colleague so you can grow your workshop skills.", score: 0.4, feedback: "There can be a development case, but it moves the bottleneck task away from the person with the largest lead." },
      ],
      explanation: md`Specialise where your relative advantage is largest, especially when that task is the constraint.`,
      concepts: ["pl05.comparative-advantage"],
      difficulty: 2,
    },
    {
      id: "pl05-l02-q6",
      type: "order",
      prompt: "Order these thinkers by the date of the idea linked to them.",
      items: [
        "Adam Smith states the water and diamond paradox (1776)",
        "Ricardo publishes comparative advantage (1817)",
        "Bastiat's 'What is seen and what is not seen' (1850)",
        "Jevons, Menger and Walras launch marginal utility (early 1870s)",
        "Marshall's Principles of Economics (1890)",
      ],
      explanation: md`1776, 1817, 1850, 1871 to 1874, 1890.`,
      concepts: ["pl05.marginal-thinking", "pl05.comparative-advantage", "pl05.opportunity-cost"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl05-l02-f1", front: "Opportunity cost", back: "The value of the best alternative given up when you choose.", concepts: ["pl05.opportunity-cost"] },
    { id: "pl05-l02-f2", front: "Bastiat's broken window (1850)", back: "The glazier's gain is seen; the shoes the owner would have bought are not. The unseen alternative is the cost.", concepts: ["pl05.opportunity-cost"] },
    { id: "pl05-l02-f3", front: "Comparative advantage", back: "Specialise where your opportunity cost is lowest, not where you are best in absolute terms (Ricardo, 1817).", concepts: ["pl05.comparative-advantage"] },
    { id: "pl05-l02-f4", front: "Ricardo's numbers", back: "England: cloth 100, wine 120. Portugal: cloth 90, wine 80 (labour-years per unit). Portugal makes wine, England cloth.", concepts: ["pl05.comparative-advantage"] },
    { id: "pl05-l02-f5", front: "Opportunity cost of wine: England vs Portugal", back: "England 1.2 cloth; Portugal 0.89 cloth. Any trade price between them benefits both.", concepts: ["pl05.comparative-advantage"] },
    { id: "pl05-l02-f6", front: "Samuelson on comparative advantage", back: "The one proposition in social science that is both true and non-trivial.", concepts: ["pl05.comparative-advantage"] },
    { id: "pl05-l02-f7", front: "Marginal thinking", back: "Compare the extra benefit and extra cost of one more unit, not totals or averages.", concepts: ["pl05.marginal-thinking"] },
    { id: "pl05-l02-f8", front: "Water and diamond paradox", back: "Water is vital but cheap because it is abundant: price reflects the value of the next unit (marginal utility).", concepts: ["pl05.marginal-thinking"] },
    { id: "pl05-l02-f9", front: "Diminishing returns", back: "With one input fixed, each extra unit of another input adds less output than the last (Turgot; Malthus, West, Ricardo around 1815).", concepts: ["pl05.diminishing-returns"] },
    { id: "pl05-l02-f10", front: "Say it well: delegating", back: "'Even if I'm faster at both, my edge is biggest here, so you take that part.'", concepts: ["pl05.comparative-advantage"] },
    { id: "pl05-l02-f11", front: "Comparative advantage: when does the 'everyone gains' story fail?", back: "The total gain is real, but some workers and firms lose and need time to adjust; it also ignores security risks of depending on one supplier.", concepts: ["pl05.comparative-advantage"] },
    { id: "pl05-l02-f12", front: "Why do returns diminish when you keep adding one input?", back: "Something else is fixed (land, tools, an approver, data), so each extra unit shares the same bottleneck and adds less.", concepts: ["pl05.diminishing-returns"] },
    { id: "pl05-l02-f13", front: "At work: you are faster than a junior at both a monthly report and a contractor negotiation. Who does the report?", back: "The junior: your lead is biggest in the negotiation, so your hours are worth most there (comparative advantage).", concepts: ["pl05.comparative-advantage", "pl05.opportunity-cost"] },
  ],
};

export default lesson;
