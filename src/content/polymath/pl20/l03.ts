import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl20-l03",
  title: "Four economists you should know: Smith, Keynes, Hayek and Schumpeter",
  summary:
    "Adam Smith's division of labour and invisible hand (and what he actually said); Keynes on aggregate demand, the multiplier and the paradox of thrift; Hayek on prices as a system for sharing knowledge; Schumpeter's creative destruction. Each with its origin, mechanism, limits and a Gulf example.",
  minutes: 35,
  takeaway:
    "Smith explains how markets make nations rich, Keynes why they can stall for lack of spending, Hayek why prices carry knowledge no planner has, and Schumpeter why growth means old industries die.",
  apply:
    "Pick one policy or decision being discussed at work this week (a tariff, a subsidy, a stimulus, a tender rule) and write one sentence on how each of the four economists would see it. Bring the Hayek sentence into the next meeting where prices or subsidies come up.",
  objectives: [
    "You can state the core idea of Smith, Keynes, Hayek and Schumpeter in one sentence each, with dates and context.",
    "You can compute a simple Keynesian multiplier and explain why it is much smaller in an open, import-heavy economy like Kuwait's.",
    "You can recognise which of the four ideas a real situation illustrates, and name a non-example for each.",
    "You can say what each thinker is commonly misquoted as saying.",
  ],
  concepts: [
    { id: "pl20.division-of-labour", name: "Division of labour", description: "Adam Smith (1776): splitting work into specialised tasks multiplies productivity (the pin factory), and the extent of specialisation is limited by the size of the market.", competency: "pl-economics", related: ["pl20.invisible-hand"] },
    { id: "pl20.invisible-hand", name: "The invisible hand", description: "Smith's metaphor: individuals pursuing their own gain in competitive markets can promote the public good without intending it. Used once in The Wealth of Nations, and hedged by his warnings about collusion and his moral philosophy.", competency: "pl-economics", related: ["pl20.division-of-labour", "pl20.price-signals"] },
    { id: "pl20.aggregate-demand", name: "Aggregate demand and the multiplier (Keynes)", description: "Keynes (1936): output and employment can stay low because total spending is too low; government spending can raise income by more than itself through the multiplier 1/(1 - MPC), reduced by saving, taxes and imports. The paradox of thrift: if everyone saves more at once, total income can fall.", competency: "pl-economics", related: ["pl20.price-signals"] },
    { id: "pl20.price-signals", name: "Prices as knowledge signals (Hayek)", description: "Hayek (1945): the knowledge needed to run an economy is dispersed among millions of people; prices summarise it, telling each person what to economise on without anyone knowing the whole picture. Central planners cannot collect it.", competency: "pl-economics", related: ["pl20.invisible-hand", "pl20.aggregate-demand"] },
    { id: "pl20.creative-destruction", name: "Creative destruction (Schumpeter)", description: "Schumpeter (1942): capitalism grows through innovation by entrepreneurs that destroys old products, firms and jobs while creating new ones; this churn, not static competition on price, is the essential fact about capitalism.", competency: "pl-economics", related: ["pl20.division-of-labour"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four big ideas and the people behind them",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`These four names come up in every serious conversation about the economy, from a minister's speech on diversification to a debate about subsidies at the diwaniya. You sit at the meeting point of all four: a ministry that sets prices for electricity and water (Hayek), a state budget that drives the whole economy (Keynes), a sector being reshaped by solar and storage (Schumpeter), and ventures that live by specialisation and trade (Smith). Knowing what each actually said, and where each is misused, puts you ahead of most people quoting them.`,
        },
        {
          kind: "timeline",
          title: "Four economists in time",
          events: [
            { year: 1776, label: "Smith: The Wealth of Nations", detail: md`Published the year of the American Declaration of Independence.` },
            { year: 1883, label: "Keynes and Schumpeter are born", detail: md`The same year Karl Marx died.` },
            { year: 1929, label: "Wall Street crash", detail: md`The start of the Great Depression.` },
            { year: 1936, label: "Keynes: The General Theory", detail: md`Demand, unemployment and the role of government.` },
            { year: 1942, label: "Schumpeter: creative destruction", detail: md`In Capitalism, Socialism and Democracy.` },
            { year: 1944, label: "Hayek: The Road to Serfdom", detail: md`A warning against central planning.` },
            { year: 1945, label: "Hayek: The Use of Knowledge in Society", detail: md`Prices as a system for sharing knowledge.` },
            { year: 1974, label: "Hayek's Nobel prize", detail: md`Shared with Gunnar Myrdal, a Swedish economist of very different views.` },
          ],
        },
        {
          kind: "md",
          md: md`### Idea 1: Smith, the division of labour and the invisible hand

You met Adam Smith in lesson 1 (Scottish philosopher, *The Wealth of Nations*, 1776).

| | |
|---|---|
| **Statement to memorise** | "Specialisation multiplies productivity, and in competitive markets self-interest can serve the public good without anyone intending it." |
| **The pin factory** | Smith's opening example: one untrained worker could perhaps make one pin a day, certainly not twenty; in a small workshop where ten people split the work into about eighteen operations, they made upwards of **48,000 pins a day**, that is 4,800 each. |
| **The invisible hand** | Used once in *The Wealth of Nations* (Book IV, chapter 2): a merchant who seeks only his own gain is "led by an invisible hand to promote an end which was no part of his intention". And: "It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest." |
| **What he also said** | "People of the same trade seldom meet together, even for merriment and diversion, but the conversation ends in a conspiracy against the publick, or in some contrivance to raise prices." Smith wanted competition, distrusted merchants' lobbying, and saw roles for the state in defence, justice, public works and education. His earlier book, *The Theory of Moral Sentiments* (1759), is about sympathy and moral judgement. |
| **Evidence strength** | **Solid** for specialisation and trade as engines of growth. The invisible hand is a metaphor, not a theorem; modern economics shows when it works (competition, good information, no large spillovers) and when it fails (monopoly, pollution, public goods). |
| **From your world** | Kuwait's pearling fleets had a clear division of labour: the captain (**nokhatha**), the divers (**ghawas**) and the haulers who pulled them up (**saib**). |
| **Non-example** | A cartel or a single approved supplier raising prices: self-interest without competition. Smith would have condemned it. |
| **Say it well** | "Smith's invisible hand only works with competition. He was the first to warn that businessmen meet to fix prices." |`,
        },
        {
          kind: "explain",
          prompt: "Why does Smith say the division of labour is limited by the extent of the market? Use the pin factory.",
          answer: md`Ten specialised workers make 48,000 pins a day, far more than a village could ever buy. Specialisation only pays if you can sell the extra output, so it deepens only as the market grows through trade, roads and ships. A small, closed market supports only generalists. This is one reason Smith argued for freer trade.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Keynes, and what was the Great Depression?",
          md: md`**John Maynard Keynes** (1883 to 1946) was an English economist at Cambridge and a senior Treasury official. At the 1919 peace conference after the First World War he resigned in protest at the reparations imposed on Germany and wrote *The Economic Consequences of the Peace* (1919), predicting they would destabilise Europe (lesson 2). In **October 1929** the New York stock market crashed, banks failed in waves, world trade shrank and by 1933 about a quarter of American workers were unemployed. This was the **Great Depression**. The prevailing view said wages and prices would fall until markets cleared; Keynes argued an economy could stay stuck. He published *The General Theory of Employment, Interest and Money* in 1936 and later helped design the post-war monetary system (lesson 4).`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Keynes, aggregate demand and the multiplier

| | |
|---|---|
| **Statement to memorise** | "An economy can get stuck with high unemployment because total spending is too low; then government spending can raise income by more than it spends." |
| **Mechanism** | One person's spending is another's income. If households spend a share $c$ of each extra dinar (the **marginal propensity to consume**, MPC), an extra KWD 100 of spending becomes 100, then 80, then 64... of income, adding up to $100/(1-c)$. |
| **Paradox of thrift** | If everyone tries to save more at the same time, spending falls, incomes fall, and total saving may not rise at all. What is prudent for one family can be harmful for all at once. |
| **Evidence strength** | **Mixed and much debated.** Multipliers are real but empirical estimates vary widely, often between about 0.5 and 2, larger in deep recessions and when interest rates are stuck near zero, smaller when the economy is at full capacity or imports a lot. |
| **Limits** | Leakages: saving, taxes and **imports**. In an open economy much of the extra spending goes abroad. Persistent deficits can raise debt, and in a peg-based economy cannot be financed by creating money. |
| **Common misquote** | "In the long run we are all dead" (*A Tract on Monetary Reform*, 1923) is often quoted as if Keynes did not care about the future. He meant that saying the economy will right itself "in the long run" is useless advice during a storm. |
| **From your world** | Gulf economies run on public spending financed by oil. When oil prices fall and governments cut capital projects, contractors, suppliers and retailers all feel it: a multiplier in reverse. |
| **Say it well** | "Keynes's point is that one person's spending is another's income, so if everybody cuts back at once, everyone gets poorer." |`,
        },
        { kind: "equation", formula: "pl20-keynes-multiplier" },
        {
          kind: "chart",
          chart: "line",
          title: "How KWD 100 of new spending adds up (MPC = 0.8, no leakages)",
          xKey: "round",
          xLabel: "Round of spending",
          yLabel: "Cumulative income (KWD)",
          series: [
            { key: "cum", label: "Cumulative income" },
            { key: "limit", label: "Limit 100/(1 - 0.8) = 500" },
          ],
          data: [
            { round: 1, cum: 100, limit: 500 },
            { round: 2, cum: 180, limit: 500 },
            { round: 3, cum: 244, limit: 500 },
            { round: 4, cum: 295.2, limit: 500 },
            { round: 5, cum: 336.2, limit: 500 },
            { round: 6, cum: 368.9, limit: 500 },
            { round: 8, cum: 416.1, limit: 500 },
            { round: 10, cum: 446.3, limit: 500 },
          ],
          caption: "A textbook closed economy. With imports taking half of each extra dinar spent, the limit falls to about 167 (see the worked example).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Hayek?",
          md: md`**Friedrich Hayek** (1899 to 1992) grew up in **Vienna**, capital of the Austro-Hungarian Empire, which collapsed after the First World War. He belonged to the **Austrian school** of economics, which stressed individual choices and the limits of what anyone can know. In 1931 he moved to the London School of Economics and spent the early 1930s debating Keynes about the causes of the Depression. In the 1930s and 1940s the Soviet Union and Nazi Germany both claimed central planning worked, and many in the West agreed. Hayek's *The Road to Serfdom* (1944) warned that planning leads to loss of freedom; his 1945 article "The Use of Knowledge in Society" made the deeper argument about prices. He shared the 1974 Nobel prize in economics.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Hayek, prices as a system for sharing knowledge

| | |
|---|---|
| **Statement to memorise** | "The knowledge needed to run an economy is scattered across millions of people; prices compress it into one number that tells everyone what to economise on." |
| **Hayek's example** | Suppose a new use for **tin** appears somewhere, or a tin mine closes. Tin users do not need to know why; they only see the price rise and use less. Millions of adjustments follow without anyone knowing the whole picture. |
| **Why it matters** | It is the strongest argument against central planning: the problem is not computing power but knowledge that is local, tacit and changing, which no planner can collect. |
| **Evidence strength** | **Strong** as an insight, widely accepted across schools of thought; the failure of Soviet-style planning is consistent with it. Debated: how far it argues against all government intervention, which Hayek himself did not claim. |
| **Limits** | Prices only carry the right message if they reflect real costs. Subsidies, price caps and unpriced pollution send wrong signals. |
| **From your world** | Electricity and water for Kuwaiti households are sold at prices far below the cost of producing them. The price tells nobody that a summer peak is expensive, so demand per person is among the highest in the world. This is Hayek's point in your own sector. |
| **Non-example** | A ministry announcing a fixed tariff after a study: that is a decision, not a market price carrying dispersed knowledge. |
| **Say it well** | "Hayek's insight is that a price is a message. If you fix it too low, you are sending the wrong message to everyone at once." |`,
        },
        {
          kind: "explain",
          prompt: "Using Hayek's idea, explain why a very low, fixed electricity tariff makes peak demand harder to manage, even if everyone is told to save energy.",
          answer: md`A price is how the cost of the marginal kilowatt-hour at a hot afternoon peak reaches millions of households. With a low, flat tariff, that information never reaches them, so each household's sensible choice (cool the house fully, all day) adds up to a peak that requires expensive extra capacity. Appeals to save energy carry no personal signal and are weak compared with a price that changes behaviour automatically.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Schumpeter?",
          md: md`**Joseph Schumpeter** (1883 to 1950) was born in Moravia, then part of Austria-Hungary (today the Czech Republic). He was briefly Austria's finance minister in 1919 and later president of a private bank that failed in 1924. From 1932 he taught at Harvard. In his 1911 *Theory of Economic Development* he put the **entrepreneur**, who combines things in new ways, at the centre of economic change. In *Capitalism, Socialism and Democracy* (1942), written during the Second World War, he described **creative destruction**, and also predicted, gloomily, that capitalism might be replaced by socialism because of its own success.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: Schumpeter, creative destruction

| | |
|---|---|
| **Statement to memorise** | "Capitalism grows by innovation that destroys old firms, products and jobs while creating new ones; that churn is the engine of growth." |
| **His words** | He described a process of "industrial mutation" that "incessantly revolutionizes the economic structure from within, incessantly destroying the old one, incessantly creating a new one", and called this "the essential fact about capitalism". |
| **Evidence strength** | **Solid** that a large share of productivity growth comes from reallocation: new firms entering, weak ones exiting. Modern "Schumpeterian" growth models (for example by Philippe Aghion and Peter Howitt, Nobel 2025) build on it. |
| **Limits** | The "destruction" lands on real people and places; the creation may happen elsewhere and to others. Not all failure is creative: bankruptcy from fraud or a protected incumbent killing a rival is not. |
| **Canonical example** | Kodak's engineer built an early digital camera in 1975; the company filed for bankruptcy in 2012 as digital photography and smartphones destroyed film. |
| **From your world** | The Gulf pearl trade collapsed in the 1930s, when **cultured pearls** from Japan (and the Great Depression) destroyed demand for natural pearls; oil, found in Kuwait in 1938, replaced it. Today, cheap solar and batteries are doing the same to parts of the oil-fired power business you work in. |
| **Non-example** | A war destroying factories: destruction without the creation, and not driven by innovation. |
| **Say it well** | "Schumpeter would say solar is not just a cheaper input; it is creative destruction: it will make some of today's power assets and skills obsolete." |`,
        },
        {
          kind: "explain",
          prompt: "Why did the collapse of Kuwait's pearl trade in the 1930s fit Schumpeter's idea better than 'just bad luck'?",
          answer: md`Because the cause was an innovation elsewhere: cultured pearls, a new and much cheaper way to produce a similar product. It destroyed the value of an old industry and its skills (divers, boats, merchants) while creating a new industry in Japan. That is the pattern of creative destruction: the new displaces the old, and the costs fall on those tied to the old way.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting",
          md: md`- The Smith quotations above are from *The Wealth of Nations* (Book I, chapters 1, 2 and 10; Book IV, chapter 2); spelling such as "publick" varies by edition.
- The Kuwaiti residential tariff is often cited as 2 fils per kWh for citizens' homes, unchanged for decades; the 2016 tariff law raised prices for other categories. Check the current MEWRE schedule before quoting numbers.
- Multiplier estimates differ widely by country, period and method; quote ranges, not a single number.
- The 1975 Kodak digital camera (built by engineer Steven Sasson) is widely reported; details of internal decisions are disputed.`,
        },
        { kind: "xref", to: "pl10.dynastic-cycle", note: "Ibn Khaldun, four centuries before Smith, wrote about specialisation, cities and why high taxes late in a dynasty shrink revenue; see Polymath module 10." },
        { kind: "sources", refs: ["pl20-r1", "pl20-r6", "pl20-r7", "pl20-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Using the ideas on real cases",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A stimulus in a closed economy and in an import-heavy one (illustrative)",
          given: md`Illustrative: the government spends an extra KWD 100 million on local projects. Households spend 80 % of extra income ($c = 0.8$). Compare a closed economy with one where half of every extra dinar spent goes on imports.`,
          steps: [
            { md: md`**Closed economy:** $k = 1/(1-c) = 1/(1-0.8) = 5$. Total income rises by $100 \times 5 = 500$ million KWD.` },
            { md: md`**Open economy:** only half of each dinar spent stays at home, so the domestic share spent is $c_d = 0.8 \times 0.5 = 0.4$.` },
            { md: md`**Open multiplier:** $k = 1/(1-0.4) = 1.67$, so income rises by about 167 million KWD.` },
            { md: md`**Reality check:** in the Gulf, many workers send part of their income home (remittances), which is a further leakage, so the effective multiplier on local income can be smaller still.` },
          ],
          result: md`Imports cut the multiplier from 5 to about 1.7 in this example. The more an economy imports, the less a stimulus stays at home: a key reason public spending in small, open economies supports local income less than the textbook suggests.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: a different spending share",
          given: md`Households spend 75 % of extra income. Then assume only 80 % of that spending stays in the domestic economy.`,
          steps: [
            { md: md`Closed multiplier $k = 1/(1-0.75)$.` },
            { md: md`$k = 4$.`, hidden: true, check: { prompt: "Closed-economy multiplier", answer: 4, tolerance: { abs: 0.01 } } },
            { md: md`Domestic share spent $c_d = 0.75 \times 0.8 = 0.6$, so $k = 1/(1-0.6)$.` },
            { md: md`$k = 2.5$.`, hidden: true, check: { prompt: "Open-economy multiplier", answer: 2.5, tolerance: { abs: 0.01 } } },
          ],
          result: md`Leakages matter more than the headline spending share.`,
        },
        {
          kind: "md",
          md: md`### Which economist? Discrimination practice

| Situation | Best lens | Why |
|---|---|---|
| A shortage of cement after a new mega-project; prices rise and builders switch materials | **Hayek** | The price carries news of scarcity to people who never hear the reason. |
| Oil revenue falls, the state delays projects, and shops and contractors suffer | **Keynes** | A fall in spending spreads through incomes. |
| Ride-hailing apps replace much of the taxi trade | **Schumpeter** | Innovation destroys an old business model while creating a new one. |
| Software teams split into specialists for design, back end and testing to ship faster | **Smith** | Division of labour raises productivity. |
| Three suppliers meet and agree "minimum prices" for a public tender | **Smith (warning)** | Self-interest without competition: collusion, not the invisible hand. |`,
        },
        {
          kind: "question",
          question: {
            id: "pl20-l03-p1",
            type: "mcq",
            prompt: "A government fixes the price of bread below cost to help families; queues appear and bakeries cut quality. Which economist's idea best explains why?",
            options: ["Keynes's multiplier", "Hayek's price signals", "Schumpeter's creative destruction", "Smith's pin factory"],
            answer: 1,
            explanation: md`The capped price no longer tells bakers and buyers about the real cost, so supply falls and demand rises: a Hayekian signal failure. (A targeted cash transfer helps families without breaking the signal.)`,
            concepts: ["pl20.price-signals"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Quoting economists well",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misuses",
          md: md`- **"Smith said greed is good."** He said self-interest in competitive markets can serve the public, warned against collusion and wrote a whole book on moral sentiments.
- **"Keynes means always spend more."** He argued for spending in slumps; he also wrote on paying down debt in good times.
- **"Hayek means no government."** He accepted a role for the state (for example a minimum income and rules for markets); his target was central planning.
- **"Creative destruction is always good."** It raises average growth; the losers are real and often need help moving on.
- **Using the closed-economy multiplier for Kuwait.** Imports and remittances make it much smaller.`,
        },
        {
          kind: "question",
          question: {
            id: "pl20-l03-p2",
            type: "short",
            prompt: md`At a ministry workshop on electricity demand, a colleague says: "We just need a bigger awareness campaign." Write a short intervention (80 to 130 words) that uses Hayek's idea about prices respectfully, acknowledges the social side of subsidies, and proposes one practical option.`,
            rubric: [
              "Respectful, constructive tone; does not dismiss the colleague.",
              "States Hayek's idea correctly: prices carry information about cost and scarcity to everyone at once.",
              "Explains that a low, flat tariff sends no signal about the costly summer peak.",
              "Acknowledges the social and political role of subsidies for citizens.",
              "Proposes a practical option (for example, time-of-use pricing for large users, a free basic block with higher marginal prices, or cash compensation), not just 'raise prices'.",
              "80 to 130 words.",
            ],
            modelAnswer: md`"Awareness helps, but there is an old idea from the economist Friedrich Hayek: a price is a message to everyone at once. Our tariff tells households that electricity at 3 pm in August costs the same as at midnight in January, and very little either way, so each family's reasonable choice adds up to a very expensive peak. I understand the subsidy is part of the social contract and we are not going to change that lightly. But we could keep a generous basic block at today's price and price use above it, or start with time-of-use tariffs for large commercial users. That puts the signal where the peak is."`,
            explanation: md`The strong answer uses the idea precisely, respects the policy context and offers an option that keeps the social goal while restoring part of the signal.`,
            concepts: ["pl20.price-signals"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend the difference between what Keynes and Hayek argued, using one example from the Gulf.",
          keyPoints: [
            "Keynes: total spending can be too low, so economies can stay stuck; government spending can help through the multiplier.",
            "Hayek: knowledge is dispersed and prices coordinate it; planners cannot know enough to replace prices.",
            "They disagreed in the 1930s about the Depression and the role of government.",
            "Gulf example for Keynes: cuts in public projects after an oil price fall spread through incomes.",
            "Gulf example for Hayek: subsidised electricity tariffs send no signal about the costly peak.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl20-l03-q1",
      type: "mcq",
      prompt: "In Smith's pin factory, ten workers who split the work made about how many pins a day?",
      options: ["480", "4,800", "48,000", "480,000"],
      answer: 2,
      explanation: md`Upwards of 48,000 a day, or 4,800 per worker, against perhaps one (certainly fewer than twenty) for a worker alone.`,
      concepts: ["pl20.division-of-labour"],
      difficulty: 1,
    },
    {
      id: "pl20-l03-q2",
      type: "numeric",
      prompt: md`With a marginal propensity to consume of 0.9 and no leakages other than saving, what is the Keynesian spending multiplier?`,
      answer: 10,
      tolerance: { abs: 0.01 },
      explanation: md`$k = 1/(1-0.9) = 10$. Real-world multipliers are far smaller because of taxes, imports and other leakages.`,
      concepts: ["pl20.aggregate-demand"],
      difficulty: 1,
    },
    {
      id: "pl20-l03-q3",
      type: "mcq",
      prompt: "Which statement is closest to Hayek's 1945 argument?",
      options: [
        "Governments should spend more in recessions",
        "Prices summarise dispersed knowledge so people can adjust without knowing the reasons",
        "Innovation destroys old industries",
        "Specialisation is limited by the size of the market",
      ],
      answer: 1,
      explanation: md`"The Use of Knowledge in Society": the tin example. The other options are Keynes, Schumpeter and Smith.`,
      concepts: ["pl20.price-signals"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl20-l03-q4",
      type: "mcq",
      prompt: "Which is the best example of Schumpeter's creative destruction?",
      options: [
        "A recession reduces demand for cars",
        "Cultured pearls from Japan destroy the Gulf's natural pearl trade",
        "A factory is bombed in a war",
        "A cartel raises cement prices",
      ],
      answer: 1,
      explanation: md`An innovation creates a new industry and destroys an old one. A recession is cyclical (Keynes), war is destruction without innovation, a cartel is Smith's warning.`,
      concepts: ["pl20.creative-destruction"],
      difficulty: 1,
    },
    {
      id: "pl20-l03-q5",
      type: "multi",
      prompt: "Which of these did Adam Smith actually argue? (Select all that apply.)",
      options: [
        "Businesspeople of the same trade tend to conspire to raise prices",
        "The division of labour is limited by the extent of the market",
        "Governments have no legitimate role at all",
        "Moral sentiments such as sympathy shape human conduct",
        "Greed is good in all circumstances",
      ],
      answer: [0, 1, 3],
      explanation: md`Smith warned against collusion, linked specialisation to market size and wrote The Theory of Moral Sentiments. He saw roles for the state and never said greed is always good.`,
      concepts: ["pl20.invisible-hand", "pl20.division-of-labour"],
      difficulty: 2,
    },
    {
      id: "pl20-l03-q6",
      type: "mcq",
      prompt: md`Why is the Keynesian multiplier usually smaller in Kuwait than in a large, closed economy?`,
      options: [
        "Kuwaitis save everything",
        "Much extra spending leaks abroad through imports and remittances",
        "The dinar is pegged to a basket",
        "Government spending is always wasteful",
      ],
      answer: 1,
      explanation: md`Leakages reduce each round of domestic spending. Imports and remittances are large in small, open Gulf economies.`,
      concepts: ["pl20.aggregate-demand"],
      difficulty: 2,
    },
    {
      id: "pl20-l03-q7",
      type: "order",
      prompt: "Order these publications from earliest to latest.",
      items: [
        "The Wealth of Nations",
        "The General Theory of Employment, Interest and Money",
        "Capitalism, Socialism and Democracy",
        "The Use of Knowledge in Society",
      ],
      explanation: md`1776, 1936, 1942, 1945.`,
      concepts: ["pl20.invisible-hand", "pl20.aggregate-demand", "pl20.creative-destruction", "pl20.price-signals"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl20-l03-f1", front: "Smith's pin factory: what does it show?", back: "Division of labour multiplies productivity: ten specialised workers made about 48,000 pins a day.", concepts: ["pl20.division-of-labour"] },
    { id: "pl20-l03-f2", front: "What limits the division of labour, according to Smith?", back: "The extent of the market.", concepts: ["pl20.division-of-labour"] },
    { id: "pl20-l03-f3", front: "When does Smith's invisible hand fail?", back: "Without competition (collusion, monopoly), or with spillovers such as pollution and public goods.", concepts: ["pl20.invisible-hand"] },
    { id: "pl20-l03-f4", front: "Keynes's core idea (1936) in one sentence", back: "An economy can stay stuck with high unemployment because total spending is too low.", concepts: ["pl20.aggregate-demand"] },
    { id: "pl20-l03-f5", front: "Keynesian multiplier formula (closed economy)", back: md`$k = 1/(1 - \text{MPC})$; for MPC 0.8, $k = 5$.`, concepts: ["pl20.aggregate-demand"] },
    { id: "pl20-l03-f6", front: "The paradox of thrift", back: "If everyone tries to save more at once, spending and incomes fall, so total saving may not rise.", concepts: ["pl20.aggregate-demand"] },
    { id: "pl20-l03-f7", front: "Hayek's tin example: what does it show?", back: "Users react to a higher tin price without knowing why: prices carry dispersed knowledge.", concepts: ["pl20.price-signals"] },
    { id: "pl20-l03-f8", front: "At MEWRE, where does Hayek's price-signal idea bite?", back: "Subsidised flat electricity and water tariffs send no signal about the costly summer peak.", concepts: ["pl20.price-signals"] },
    { id: "pl20-l03-f9", front: "Schumpeter's creative destruction (1942)", back: "Innovation incessantly destroys old firms, products and jobs while creating new ones; the essential fact about capitalism.", concepts: ["pl20.creative-destruction"] },
    { id: "pl20-l03-f10", front: "Gulf example of creative destruction", back: "Japanese cultured pearls destroyed the Gulf's natural pearl trade in the 1930s.", concepts: ["pl20.creative-destruction"] },
    { id: "pl20-l03-f11", front: "What did Keynes mean by 'In the long run we are all dead' (1923)?", back: "That waiting for the economy to right itself 'in the long run' is useless advice during a crisis.", concepts: ["pl20.aggregate-demand"] },
  ],
};

export default lesson;
