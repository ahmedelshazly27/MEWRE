import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl20-l02",
  title: "Inflation and hyperinflation: Weimar Germany and Zimbabwe",
  summary:
    "What inflation is and how it eats purchasing power; the quantity equation and the real interest rate; the two most famous hyperinflations (Germany 1921 to 1923 and Zimbabwe 2007 to 2008), their causal chains and how they ended; and why central banks now target low, stable inflation.",
  minutes: 35,
  takeaway:
    "Inflation is too much money chasing what an economy can produce; hyperinflation happens when a government pays its bills by creating money and people stop trusting it, and it ends only when the budget and the trust are repaired together.",
  apply:
    "Take one multi-year contract or budget you work with and check whether its amounts are fixed in nominal KWD or indexed to prices. Compute what the last year's payment is worth in today's dinars at 3 % inflation, and note whether anyone priced that in.",
  objectives: [
    "You can define inflation, use the rule of 70 to say how fast it halves purchasing power, and compute a real interest rate.",
    "You can state the quantity equation MV = PY and use it to reason about money growth and prices, with its limits.",
    "You can tell the causal chain of the Weimar and Zimbabwe hyperinflations and how each ended.",
    "You can explain why most central banks target low, stable inflation and why the Gulf pegs change the picture.",
  ],
  concepts: [
    { id: "pl20.inflation", name: "Inflation and purchasing power", description: "A sustained rise in the general price level, usually measured by a consumer price index (CPI); it reduces what a unit of money buys. At a steady rate of g %, purchasing power halves in about 70/g years.", competency: "pl-economics", related: ["pl20.quantity-theory", "pl20.real-interest"] },
    { id: "pl20.quantity-theory", name: "Quantity equation (MV = PY)", description: "Money times its velocity equals the price level times real output. If velocity and output are stable, faster money growth shows up as inflation; in practice velocity moves, so the link is loose at low inflation and tight at high inflation.", competency: "pl-economics", related: ["pl20.inflation", "pl20.hyperinflation"] },
    { id: "pl20.real-interest", name: "Real interest rate (Fisher)", description: "The nominal interest rate minus inflation (approximately): what a lender really earns in purchasing power. Irving Fisher formalised it.", competency: "pl-economics", related: ["pl20.inflation"] },
    { id: "pl20.hyperinflation", name: "Hyperinflation", description: "Extreme inflation, conventionally prices rising at least 50 % a month (Phillip Cagan, 1956); driven by money-financed government deficits and collapsing trust, which raises the velocity of money.", competency: "pl-economics", related: ["pl20.quantity-theory", "pl20.inflation-target"] },
    { id: "pl20.inflation-target", name: "Inflation targeting", description: "A central bank framework, pioneered by New Zealand in 1990, of publicly aiming for low, stable inflation (often about 2 %) and adjusting interest rates to hit it.", competency: "pl-economics", related: ["pl20.inflation", "pl20.central-bank"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "How money loses its value",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every multi-year project you run has costs written in dinars today and paid in dinars years from now. Every salary, savings plan and venture valuation is a bet on what money will be worth. And "printing money" is one of the most repeated phrases in politics. Knowing how inflation works, and the two stories everyone cites (Weimar Germany and Zimbabwe), lets you check those claims instead of repeating them.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: inflation, purchasing power and the rule of 70

| | |
|---|---|
| **Statement to memorise** | "Inflation is a sustained rise in the general price level. At $g$ % a year, money loses half its purchasing power in about $70/g$ years." |
| **How it is measured** | A **consumer price index (CPI)**: the cost of a fixed basket of goods households buy, compared over time. Kuwait's Central Statistical Bureau publishes one. |
| **Why the rule of 70 works** | Halving time is $\ln 2/\ln(1+g)$, and $\ln 2 \approx 0.69$, so for small $g$ it is close to $70/g$. |
| **Real interest** | If a deposit pays a nominal 5 % and prices rise 3 %, you gain only about 2 % in purchasing power. The economist **Irving Fisher** set this out clearly; it is called the **Fisher relation**. |
| **Evidence strength** | **Solid** as measurement and arithmetic; CPI baskets have known biases (new products, quality changes), so small differences of a few tenths of a point are not very meaningful. |
| **From your world** | A 20-year operations and maintenance contract fixed in nominal KWD loses value to the contractor every year if prices rise; that is why such contracts often include **indexation** clauses. |
| **Non-example** | One price jumping (tomatoes in a bad season, a ticket at Eid) is a **relative price change**, not inflation. Inflation is the general level. |
| **Say it well** | "At 3 % a year, money loses half its value in about 23 years. That is why a fixed price on a long contract is never as fixed as it looks." |`,
        },
        { kind: "equation", formula: "pl20-rule-of-70" },
        { kind: "equation", formula: "pl20-fisher-real-rate" },
        {
          kind: "chart",
          chart: "line",
          title: "What KWD 100 buys after inflation",
          xKey: "year",
          xLabel: "Years",
          yLabel: "Purchasing power of KWD 100 (today's KWD)",
          series: [
            { key: "p2", label: "2 % inflation" },
            { key: "p5", label: "5 % inflation" },
            { key: "p10", label: "10 % inflation" },
          ],
          data: [
            { year: 0, p2: 100, p5: 100, p10: 100 },
            { year: 5, p2: 90.6, p5: 78.4, p10: 62.1 },
            { year: 10, p2: 82, p5: 61.4, p10: 38.6 },
            { year: 15, p2: 74.3, p5: 48.1, p10: 23.9 },
            { year: 20, p2: 67.3, p5: 37.7, p10: 14.9 },
            { year: 25, p2: 61, p5: 29.5, p10: 9.2 },
            { year: 30, p2: 55.2, p5: 23.1, p10: 5.7 },
          ],
          caption: md`Computed as $100/(1+g)^t$. At 10 % a year, money keeps under 6 % of its value over a 30-year working life.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Irving Fisher?",
          md: md`**Irving Fisher** (1867 to 1947) was an American economist at Yale, one of the first to treat economics with mathematics. In *The Purchasing Power of Money* (1911) he set out the **equation of exchange** in the form used today, and he explained the difference between nominal and real interest. He is also remembered for a bad forecast: days before the Wall Street crash of October 1929, which began the Great Depression, he said stock prices had reached what looked like a permanently high plateau. He lost much of his fortune. It is a reminder that understanding a mechanism is not the same as timing a market.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the quantity equation

| | |
|---|---|
| **Statement to memorise** | "Money times the speed at which it circulates equals prices times real output: $MV = PY$." |
| **Origin** | An old idea (David Hume and others in the eighteenth century); written in this form by Irving Fisher (1911) and turned into a theory of inflation by **monetarists** such as Milton Friedman, who said in the 1960s that inflation is "always and everywhere a monetary phenomenon". |
| **Mechanism** | It is an identity: total spending ($MV$) equals the value of what is bought ($PY$). It becomes a theory when you assume velocity $V$ and output $Y$ are stable: then more money means higher prices. In growth rates, inflation $\approx$ money growth + velocity growth − output growth. |
| **Evidence strength** | **Strong at high inflation and over long periods** (countries with very fast money growth always have high inflation). **Weak at low inflation over short periods**, because velocity moves a lot: after 2008, central banks created huge reserves and inflation stayed low for a decade. |
| **Limits** | It does not say what causes what; supply shocks (an oil price jump, a pandemic) can raise prices without new money first. |
| **Say it well** | "At low inflation the money-prices link is loose; at very high inflation it is the whole story." |`,
        },
        { kind: "equation", formula: "pl20-quantity-equation" },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Milton Friedman and Paul Volcker?",
          md: md`**Milton Friedman** (1912 to 2006) was an American economist at the University of Chicago and the best-known critic of Keynesian economics in the decades after the Second World War. With Anna Schwartz he wrote *A Monetary History of the United States* (1963), which blamed the Federal Reserve's failure to stop money shrinking for the depth of the Great Depression. He won the Nobel prize in 1976. In the **1970s**, after the end of the gold link (lesson 4) and two oil price shocks, inflation in the United States reached double digits. **Paul Volcker** (1927 to 2019), chair of the Federal Reserve from 1979 to 1987, applied a broadly monetarist approach to break it, at the cost of a deep recession.`,
        },
        {
          kind: "explain",
          prompt: "Why did the huge expansion of central bank money after 2008 not cause high inflation, if MV = PY?",
          answer: md`Because velocity fell: banks held the new reserves rather than lending them out, and households and firms held more money relative to their spending. With $V$ falling and output recovering, $P$ did not have to rise much. The equation always holds; the assumption that $V$ is stable was what failed.`,
        },
        {
          kind: "timeline",
          title: "Two hyperinflations and the response",
          events: [
            { year: 1914, label: "War: Germany suspends gold convertibility", detail: md`The war is financed largely by borrowing, not taxes.` },
            { year: 1919, label: "Treaty of Versailles", detail: md`Germany is held responsible for war damage; reparations to follow.` },
            { year: 1921, label: "London Schedule of reparations", detail: md`A total of 132 billion gold marks, much of it never expected to be paid.` },
            { year: 1923, label: "Ruhr occupied; hyperinflation peaks", detail: md`In November one US dollar costs about 4.2 trillion marks; the Rentenmark is introduced.` },
            { year: 1979, label: "Volcker raises US rates sharply", detail: md`High interest rates to break 1970s inflation.` },
            { year: 1990, label: "New Zealand adopts an inflation target", detail: md`The first formal inflation-targeting central bank.` },
            { year: 2000, label: "Zimbabwe's fast-track land reform", detail: md`Farm output collapses over the following years.` },
            { year: 2008, label: "Zimbabwe's hyperinflation peaks", detail: md`Official statistics stop; estimates run to billions of per cent a month.` },
            { year: 2009, label: "Zimbabwe abandons its dollar", detail: md`US dollars and South African rand take over.` },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Weimar Republic, and why did it owe so much?",
          md: md`The **First World War** (1914 to 1918) set Germany and Austria-Hungary against Britain, France, Russia and later the United States. Germany paid for it mostly by borrowing, expecting to win and make the losers pay. It lost. The emperor abdicated and a new democratic republic was founded, named **Weimar** after the town where its constitution was written. At the peace conference in Paris, the **Treaty of Versailles** (1919) made Germany responsible for war damage; in 1921 reparations were fixed at 132 billion gold marks. The young republic faced war debts, reparations, revolts from left and right, and a population used to low taxes.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: hyperinflation, the Weimar story

| | |
|---|---|
| **Statement to memorise** | "Hyperinflation is prices rising at least 50 % a month. It happens when a government pays its bills by creating money and people stop holding that money." |
| **Definition's origin** | **Phillip Cagan**, an American economist, in a 1956 study of seven hyperinflations. At 50 % a month, prices rise about 130-fold in a year. |
| **The story** | By 1922 the German budget relied on the central bank (the Reichsbank) buying government debt. In January 1923, after Germany fell behind on reparation deliveries, **France and Belgium occupied the Ruhr**, Germany's industrial heartland. The government called for **passive resistance**: workers stopped work and the state paid their wages with newly printed money. Output fell while money exploded. Prices changed by the hour; workers were paid twice a day and ran to spend wages before they lost value. |
| **The peak** | In November 1923 one US dollar cost about **4.2 trillion** paper marks, compared with 4.2 marks in 1914: a trillionfold fall. |
| **How it ended** | A new currency, the **Rentenmark** (November 1923), exchanged at one Rentenmark for one trillion paper marks, with a strict limit on its quantity. The decisive part was fiscal: the government cut spending, stopped borrowing from the central bank, and in 1924 the **Dawes Plan** rescheduled reparations with an American loan. |
| **What historians debate** | How much reparations caused it, compared with domestic choices: some historians argue German governments tolerated inflation partly to show reparations could not be paid and to avoid politically painful taxes. |
| **Say it well** | "Weimar was not just printing money; it was printing money to pay striking workers while output collapsed, and then trust collapsed too." |`,
        },
        {
          kind: "flow",
          title: "The Weimar causal chain",
          steps: [
            { label: "War financed by debt", detail: "1914 to 1918: borrowing, not taxes." },
            { label: "Defeat, debts and reparations", detail: "1919 to 1921: a budget that cannot balance." },
            { label: "Central bank finances the deficit", detail: "The Reichsbank buys government debt with new money." },
            { label: "Ruhr occupation and passive resistance", detail: "1923: wages paid in new money while output falls." },
            { label: "Trust collapses, velocity soars", detail: "Everyone spends money the moment they get it." },
            { label: "Rentenmark and fiscal reform", detail: "Late 1923 to 1924: new currency plus a balanced budget." },
          ],
          caption: "Money growth was the mechanism; the deficit and the loss of trust were the causes.",
        },
        {
          kind: "explain",
          prompt: "Why does the velocity of money rise in a hyperinflation, and why does that make it worse?",
          answer: md`When money loses value by the day, nobody wants to hold it, so people spend it as soon as they are paid and convert it into goods or foreign currency. Each note changes hands faster, so $V$ rises. In $MV = PY$, a rising $V$ pushes prices up even faster than the money supply grows, which makes people even more eager to spend: a feedback loop that only a credible change of policy breaks.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What happened in Zimbabwe?",
          md: md`**Zimbabwe**, in southern Africa, was the British colony of Rhodesia until independence in 1980 under **Robert Mugabe**, who led it until 2017. Much of the best farmland remained owned by a small white minority. From 2000 the government ran a **fast-track land reform**, taking commercial farms, often violently, and handing them to new owners, many without the capital or experience to farm them. Farm output and export earnings fell sharply, the economy shrank, and the government, also paying for a military intervention in Congo, financed its deficits through the central bank, led from 2003 by **Gideon Gono**. Official inflation statistics stopped in 2008. In 2009 the country abandoned its own currency.`,
        },
        {
          kind: "md",
          md: md`### Zimbabwe in brief

| | |
|---|---|
| **Causal chain** | Land seizures, collapse of farm output and exports, shrinking tax base, deficits financed by the central bank, money growth, collapse of trust. |
| **The peak** | Economists Steve Hanke and Nicholas Krus estimate a monthly rate of about **79.6 billion per cent** in mid-November 2008, with prices doubling roughly every day. The central bank issued a **100 trillion dollar** note in early 2009. |
| **How it ended** | In 2009 the government allowed the US dollar, the South African rand and other currencies to circulate; the Zimbabwe dollar stopped being used. Prices stabilised quickly because the government could no longer print the money people used. |
| **Lesson** | Same pattern as Weimar: a real shock to output plus money-financed deficits plus lost trust. |`,
        },
        {
          kind: "md",
          md: md`### Idea 4: why central banks target low, stable inflation

| | |
|---|---|
| **Statement to memorise** | "Most central banks now promise low, stable inflation (often about 2 %) and move interest rates to deliver it." |
| **Origin** | After the high inflation of the 1970s, **Paul Volcker**, chair of the US Federal Reserve from 1979, raised interest rates to around 20 % and caused a deep recession, but inflation fell. In 1990 **New Zealand** became the first country to give its central bank a formal inflation target; many followed. |
| **Why low and not zero** | Measured inflation overstates true inflation slightly, a little inflation leaves room to cut real interest rates in a slump, and **deflation** (falling prices) can make debts heavier and delay spending. |
| **The Gulf difference** | Gulf states with fixed exchange rates (Saudi Arabia, the UAE, Qatar, Bahrain and Oman to the US dollar; Kuwait to a basket) largely import their monetary policy: their central banks must broadly follow US interest rates to keep the peg. Their inflation depends heavily on import prices, housing and subsidised prices of fuel, electricity and water. |
| **Evidence strength** | **Solid** that credible targets anchor expectations; debated whether 2 % is the right number. |
| **Say it well** | "A central bank's real product is trust: if people believe inflation will stay near 2 %, it mostly does." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting",
          md: md`- Hanke and Krus's Zimbabwe peak (79.6 billion per cent a month, November 2008) is an estimate made after official statistics stopped; quote it as an estimate.
- The January 1923 exchange rate is often given as about 18,000 marks per dollar; the November 1923 figure of 4.2 trillion is the standard anchor.
- The balance between reparations and domestic politics as causes of the German inflation is debated among historians (for example Gerald Feldman's *The Great Disorder*); present it as a debate.
- Popular accounts link the 1923 hyperinflation directly to Hitler's rise ten years later; many historians give more weight to the Great Depression and the deflation of 1930 to 1932.`,
        },
        { kind: "xref", to: "m10.real-nominal", note: "Real versus nominal cash flows in project finance use the same Fisher relation (Track 0, module 10)." },
        { kind: "sources", refs: ["pl20-r4", "pl20-r5"] },
      ],
    },
    {
      layer: "applied",
      title: "Doing the inflation arithmetic",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Money growth, prices and a real return",
          given: md`An economy's money supply grows 10 % in a year, real output grows 3 % and velocity is stable. A bank deposit pays 5 % nominal. What does the quantity equation suggest for inflation, and what is the real return on the deposit?`,
          steps: [
            { md: md`**Growth form:** $(1+\pi) = (1+\mu)(1+v)/(1+y)$ with money growth $\mu = 0.10$, velocity growth $v = 0$, output growth $y = 0.03$.` },
            { md: md`**Inflation:** $1.10/1.03 = 1.068$, so about **6.8 %** (the quick approximation $10 - 3 = 7$ % is close).` },
            { md: md`**Real return:** $(1.05/1.068) - 1 = -1.7$ %. The quick approximation $5 - 6.8 = -1.8$ % agrees closely.` },
            { md: md`**Interpretation:** the saver loses purchasing power even though the balance grows. This is why savers move into goods, property or foreign currency when inflation outruns interest rates.` },
          ],
          result: md`About 6.8 % inflation and a real return of about −1.7 %. If velocity were rising instead of stable, inflation would be higher still.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: halving times and hyperinflation",
          given: md`Use the rule of 70 and compound growth.`,
          steps: [
            { md: md`At 3 % inflation, the rule of 70 gives a halving time of $70/3$ years.` },
            { md: md`$70/3 = 23.3$ years (the exact value is $\ln 2/\ln 1.03 = 23.4$).`, hidden: true, check: { prompt: "Halving time at 3 % (years)", answer: 23.3, unit: "years", tolerance: { abs: 0.2 } } },
            { md: md`Cagan's threshold is 50 % a month. Over 12 months prices multiply by $1.5^{12}$.` },
            { md: md`$1.5^{12} = 129.7$, so prices rise about 130-fold: an annual rate of about 12,875 %.`, hidden: true, check: { prompt: "Price multiple after 12 months at 50 % a month", answer: 129.7, tolerance: { rel: 0.01 } } },
          ],
          result: md`Ordinary inflation works in decades; hyperinflation in days. Cagan's threshold already means prices roughly double every 1.7 months.`,
        },
        {
          kind: "question",
          question: {
            id: "pl20-l02-p1",
            type: "mcq",
            prompt: "Which of these is a relative price change rather than inflation?",
            options: [
              "The CPI rises 4 % over a year across most categories",
              "Hotel prices in Kuwait City jump during a major conference week",
              "Wages and prices both rise about 10 % a year for five years",
              "Prices in local currency double in a month while the currency collapses",
            ],
            answer: 1,
            explanation: md`A spike in one market reflects demand and supply in that market. Inflation is a sustained rise in the general price level.`,
            concepts: ["pl20.inflation"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using inflation ideas in decisions and conversation",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"Any money creation causes hyperinflation."** Hyperinflations need a broken budget, a collapse of output or trust, and sustained money financing. The 2008 to 2020 period showed large money creation with low inflation.
- **"Weimar was caused by reparations, full stop."** Historians debate it; domestic policy choices mattered too.
- **Comparing nominal returns across countries.** A 15 % deposit rate with 20 % inflation is a loss.
- **Ignoring inflation in long contracts.** A fixed nominal price over 20 years shifts risk to whoever receives the payments.
- **Calling a one-off price jump inflation.** Separate the general level from relative prices.`,
        },
        {
          kind: "md",
          md: md`### Say it well

| Situation | What you say |
|---|---|
| Someone says "printing money always causes hyperinflation" | "It takes more than printing: Weimar and Zimbabwe both had collapsing output, money-financed deficits and a collapse of trust. Money growth was the mechanism, not the only cause." |
| A long contract with a fixed price | "At 3 % inflation the last payment is worth about half in 23 years. Who carries that, and is there an indexation clause?" |
| A high deposit rate abroad | "What is inflation there? The real rate is what matters." |`,
        },
        {
          kind: "question",
          question: {
            id: "pl20-l02-p2",
            type: "short",
            prompt: md`Your director asks for a three-sentence explanation, for a briefing note, of why Weimar Germany's hyperinflation happened and how it ended. Write it (60 to 100 words).`,
            rubric: [
              "Names the fiscal cause: war debts and reparations left a budget financed by the central bank creating money.",
              "Mentions the 1923 Ruhr occupation and passive resistance paid with new money while output fell.",
              "Mentions the collapse of trust (money spent immediately, velocity rising).",
              "Says how it ended: the Rentenmark plus fiscal stabilisation (and the 1924 Dawes Plan).",
              "Neutral, briefing-note tone, 60 to 100 words.",
            ],
            modelAnswer: md`After the First World War, Germany carried heavy war debts and reparations, and by 1922 its government was covering deficits by having the central bank create money. In 1923, when France and Belgium occupied the Ruhr, the government paid striking workers with new money while output fell; trust collapsed, people spent money instantly, and by November one US dollar cost about 4.2 trillion marks. It ended in late 1923 with a new, strictly limited currency, the Rentenmark, together with spending cuts and, in 1924, a rescheduling of reparations under the Dawes Plan.`,
            explanation: md`A briefing version needs the chain (deficit, money financing, shock, loss of trust) and the cure (new currency plus fiscal repair), not adjectives.`,
            concepts: ["pl20.hyperinflation", "pl20.quantity-theory"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend why simply introducing a new currency did not end Weimar's hyperinflation on its own, and what else was needed.",
          keyPoints: [
            "The hyperinflation came from a government covering its deficit by creating money.",
            "A new currency would be printed just as fast if the deficit continued.",
            "What mattered was a credible limit on the new money and a budget that no longer needed central bank financing.",
            "Rescheduling reparations (the Dawes Plan, 1924) made the budget sustainable.",
            "Once people believed the money would hold value, they held it again and velocity fell.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl20-l02-q1",
      type: "numeric",
      prompt: md`Using the rule of 70, about how many years does it take for prices to double at 7 % inflation a year?`,
      answer: 10,
      tolerance: { abs: 0.3 },
      unit: "years",
      explanation: md`$70/7 = 10$ years (exact: $\ln 2/\ln 1.07 = 10.2$).`,
      concepts: ["pl20.inflation"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl20-l02-q2",
      type: "numeric",
      prompt: md`A deposit pays 4 % nominal and inflation is 6 %. Using the exact Fisher relation, what is the real return (in %, negative if a loss)?`,
      answer: -1.89,
      tolerance: { abs: 0.05 },
      unit: "%",
      explanation: md`$(1.04/1.06) - 1 = -0.0189$, about −1.9 %. The approximation $4 - 6 = -2$ % is close.`,
      concepts: ["pl20.real-interest"],
      difficulty: 2,
    },
    {
      id: "pl20-l02-q3",
      type: "mcq",
      prompt: "In Phillip Cagan's 1956 definition, hyperinflation begins when prices rise at least...",
      options: ["10 % a year", "50 % a year", "50 % a month", "100 % a day"],
      answer: 2,
      explanation: md`50 % a month, which compounds to about 130-fold in a year.`,
      concepts: ["pl20.hyperinflation"],
      difficulty: 1,
    },
    {
      id: "pl20-l02-q4",
      type: "order",
      prompt: "Order the Weimar causal chain.",
      items: [
        "War financed by borrowing",
        "Reparations fixed and budget deficits persist",
        "Central bank finances the deficit by creating money",
        "Ruhr occupation and passive resistance paid with new money",
        "Rentenmark and fiscal stabilisation",
      ],
      explanation: md`1914 to 1918, 1919 to 1921, 1922, 1923, late 1923 to 1924.`,
      concepts: ["pl20.hyperinflation"],
      difficulty: 2,
    },
    {
      id: "pl20-l02-q5",
      type: "mcq",
      prompt: "Why did large central bank money creation after 2008 not produce high inflation, in terms of MV = PY?",
      options: [
        "Output Y fell to zero",
        "Velocity V fell as the new money was held rather than spent",
        "The equation does not hold in recessions",
        "Prices are set by governments",
      ],
      answer: 1,
      explanation: md`The identity always holds; the assumption of stable velocity failed. Banks and households held the extra money.`,
      concepts: ["pl20.quantity-theory"],
      difficulty: 2,
    },
    {
      id: "pl20-l02-q6",
      type: "multi",
      prompt: "Which factors were common to the German (1923) and Zimbabwean (2008) hyperinflations? (Select all that apply.)",
      options: [
        "A large fall in output or exports",
        "Government deficits financed by the central bank",
        "A collapse of public trust in the currency",
        "A fixed peg to the US dollar",
        "Ended without any change in fiscal policy",
      ],
      answer: [0, 1, 2],
      explanation: md`Both had real shocks, money-financed deficits and collapsing trust. Neither was on a dollar peg, and both endings involved stopping money financing.`,
      concepts: ["pl20.hyperinflation"],
      difficulty: 2,
    },
    {
      id: "pl20-l02-q7",
      type: "decision",
      prompt: md`You are negotiating a 15-year operations contract for a ministry plant. The contractor asks for a fixed KWD price with no indexation, 20 % above the current cost. What is the best response?`,
      options: [
        { text: "Propose a lower base price with an agreed index (for example a mix of CPI and a labour index), so neither side bets on inflation.", score: 1, feedback: "Indexation shares inflation risk transparently and removes the premium the contractor is charging for carrying it." },
        { text: "Accept: a fixed price is simple.", score: 0.3, feedback: "Simple, but you pay a large premium for the contractor's inflation risk, whatever inflation turns out to be." },
        { text: "Demand a fixed price at today's cost.", score: 0.2, feedback: "The contractor would be bearing all inflation risk for 15 years; expect a weak bid or claims later." },
      ],
      explanation: md`Over 15 years, even 3 % inflation erodes about a third of the real value of a fixed price ($1/1.03^{15} = 0.64$). Indexation is the standard way to share that risk.`,
      concepts: ["pl20.inflation", "pl20.real-interest"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl20-l02-f1", front: "Inflation (definition)", back: "A sustained rise in the general price level, usually measured by a consumer price index.", concepts: ["pl20.inflation"] },
    { id: "pl20-l02-f2", front: "Rule of 70 for inflation", back: "Purchasing power halves in about 70/g years at g % inflation (about 23 years at 3 %).", concepts: ["pl20.inflation"] },
    { id: "pl20-l02-f3", front: "Real interest rate (Fisher relation, approximate)", back: "Nominal interest rate minus inflation.", concepts: ["pl20.real-interest"] },
    { id: "pl20-l02-f4", front: "The quantity equation", back: md`$MV = PY$: money times velocity equals price level times real output.`, concepts: ["pl20.quantity-theory"] },
    { id: "pl20-l02-f5", front: "When does the quantity theory of money fail as a predictor?", back: "At low inflation over short periods, because velocity moves (for example after 2008).", concepts: ["pl20.quantity-theory"] },
    { id: "pl20-l02-f6", front: "Cagan's threshold for hyperinflation", back: "Prices rising at least 50 % a month.", concepts: ["pl20.hyperinflation"] },
    { id: "pl20-l02-f7", front: "Weimar Germany: what did the government do in 1923 that turned high inflation into hyperinflation?", back: "It paid workers on passive resistance in the occupied Ruhr with newly printed money while output fell.", concepts: ["pl20.hyperinflation"] },
    { id: "pl20-l02-f8", front: "Weimar Germany, November 1923: marks per US dollar", back: "About 4.2 trillion (compared with 4.2 in 1914).", concepts: ["pl20.hyperinflation"] },
    { id: "pl20-l02-f9", front: "How did Zimbabwe's hyperinflation end in 2009?", back: "The government let US dollars and South African rand replace the Zimbabwe dollar.", concepts: ["pl20.hyperinflation"] },
    { id: "pl20-l02-f10", front: "Why does velocity rise in a hyperinflation?", back: "Money loses value by the day, so people spend it as soon as they get it.", concepts: ["pl20.quantity-theory", "pl20.hyperinflation"] },
    { id: "pl20-l02-f11", front: "First country with a formal inflation target, and when", back: "New Zealand, 1990.", concepts: ["pl20.inflation-target"] },
    { id: "pl20-l02-f12", front: "In a 20-year ministry contract, where does inflation bite?", back: "A fixed nominal KWD price loses real value each year; check who carries that risk and whether there is an indexation clause.", concepts: ["pl20.inflation"] },
  ],
};

export default lesson;
