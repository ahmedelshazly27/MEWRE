import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl20-l04",
  title: "Gold, dollars and oil: Bretton Woods, the petrodollar and the resource curse",
  summary:
    "From the gold standard to the Bretton Woods system and its end in 1971; the 1973 oil shock and the recycling of petrodollars; Dutch disease and the resource curse, with the evidence and its critics; and how Norway and the Gulf states, Kuwait first among them, have tried to manage oil wealth.",
  minutes: 35,
  takeaway:
    "Since 1971 the world's money has rested on trust in the dollar rather than gold, and oil wealth can weaken the rest of an economy unless it is saved, invested and spent with discipline.",
  apply:
    "In one meeting or conversation this week where oil prices or the budget come up, ask: 'If the oil price fell by a third for five years, which of our plans would survive?' Write down the answer you get and what it says about Dutch disease in your organisation.",
  objectives: [
    "You can tell the story from the gold standard to Bretton Woods (1944) to the Nixon shock (1971), and say why the system broke.",
    "You can explain the 1973 oil shock, petrodollar recycling and what is myth and what is fact in the petrodollar story.",
    "You can explain Dutch disease (spending and resource-movement effects) and why a peg changes how it shows up.",
    "You can state the resource curse, its evidence and critics, and the Norwegian and Kuwaiti responses.",
  ],
  concepts: [
    { id: "pl20.gold-standard", name: "Gold standard", description: "A system in which a currency is convertible into a fixed amount of gold, tying money supply to gold reserves; dominant from the 1870s to 1914 and abandoned by most countries in the 1930s.", competency: "pl-economics", related: ["pl20.bretton-woods"] },
    { id: "pl20.bretton-woods", name: "Bretton Woods system", description: "The 1944 post-war monetary order: currencies pegged to the US dollar, the dollar convertible into gold at USD 35 an ounce for central banks, with the IMF and World Bank created to support it. It ended when Nixon closed the gold window in 1971.", competency: "pl-economics", related: ["pl20.gold-standard", "pl20.petrodollar"] },
    { id: "pl20.petrodollar", name: "Petrodollars and recycling", description: "Oil exporters' dollar earnings after the 1973 price shock, much of it deposited in Western banks or invested in US government debt and then lent on, notably to Latin America; oil is mostly priced in dollars by market convention.", competency: "pl-economics", related: ["pl20.bretton-woods", "pl20.dutch-disease"] },
    { id: "pl20.dutch-disease", name: "Dutch disease", description: "A resource boom raises the real exchange rate (through a stronger currency or higher domestic prices) and draws labour and capital into the boom and non-traded sectors, shrinking other traded sectors such as manufacturing and agriculture (Corden and Neary, 1982).", competency: "pl-economics", related: ["pl20.resource-curse", "pl20.sovereign-fund"] },
    { id: "pl20.resource-curse", name: "Resource curse", description: "The observation that resource-rich countries have often grown more slowly and had weaker institutions than resource-poor ones (Auty 1993; Sachs and Warner 1995); contested, and depends strongly on institutions.", competency: "pl-economics", related: ["pl20.dutch-disease", "pl20.sovereign-fund"] },
    { id: "pl20.sovereign-fund", name: "Sovereign wealth fund", description: "A state-owned investment fund that saves resource revenue abroad, smoothing spending and saving for future generations; Kuwait's (1953 Kuwait Investment Board, now the Kuwait Investment Authority) is often cited as the first.", competency: "pl-economics", related: ["pl20.resource-curse", "pl20.dutch-disease"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From gold to dollars to oil",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Kuwait is one of the purest cases in the world of an economy built on one resource: oil pays for most of the state, which employs most Kuwaitis, which funds most demand. Your ministry's budget, your projects and the case for renewables all sit inside the story of this lesson: how the dollar became the world's money, why oil is priced in it, and why oil wealth can quietly weaken everything else. These are the ideas behind every speech about "diversification" and "Kuwait Vision 2035".`,
        },
        {
          kind: "timeline",
          title: "Gold, dollars and oil",
          events: [
            { year: 1871, label: "Germany adopts gold; the classical gold standard spreads", detail: md`Britain had been on gold since the early nineteenth century.` },
            { year: 1938, label: "Oil found at Burgan, Kuwait", detail: md`Exports begin in 1946.` },
            { year: 1944, label: "Bretton Woods conference", detail: md`Dollar pegged to gold at USD 35 an ounce; IMF and World Bank founded.` },
            { year: 1953, label: "Kuwait Investment Board set up in London", detail: md`Often called the first sovereign wealth fund.` },
            { year: 1959, label: "Groningen gas field found in the Netherlands", detail: md`The origin of the "Dutch disease" story.` },
            { year: 1971, label: "Nixon closes the gold window", detail: md`15 August: dollars can no longer be exchanged for gold by foreign central banks.` },
            { year: 1973, label: "Oil shock", detail: md`Arab oil embargo during the October war; prices roughly quadruple within months.` },
            { year: 1976, label: "Kuwait's Fund for Future Generations", detail: md`A share of state revenue is set aside each year by law.` },
            { year: 1982, label: "Kuwait Investment Authority; Latin American debt crisis", detail: md`Mexico cannot service its debts in August.` },
            { year: 1990, label: "Norway creates its oil fund", detail: md`First deposit in 1996.` },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the gold standard, and what happened at Bretton Woods?",
          md: md`Under the **gold standard**, from roughly the 1870s to 1914, major currencies could be exchanged for a fixed weight of gold, so exchange rates were fixed and a country that lost gold had to tighten money. It collapsed in the First World War, returned weakly in the 1920s, and was abandoned in the Great Depression of the 1930s, when it forced countries to keep money tight while their economies collapsed. In **July 1944**, while the Second World War was still being fought, delegates of 44 Allied countries met at **Bretton Woods**, a resort in New Hampshire in the United States, to design a better system. Keynes led the British delegation; **Harry Dexter White** of the US Treasury led the American one, and the American plan largely prevailed because the United States held most of the world's gold.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Bretton Woods and its end

| | |
|---|---|
| **Statement to memorise** | "After 1944, currencies were pegged to the dollar and the dollar to gold at USD 35 an ounce. In 1971 the United States ended gold convertibility, and since then the world has run on trust in the dollar." |
| **How it worked** | Other countries fixed their currencies to the dollar (adjustable in a crisis); foreign central banks could swap dollars for US gold. The **International Monetary Fund** (IMF) lent to countries with balance-of-payments problems; the **World Bank** financed reconstruction and development. |
| **Why it broke** | The economist **Robert Triffin** pointed out the flaw in 1960: the world needed ever more dollars for trade and reserves, which meant the United States had to run deficits, which in turn made the promise to pay gold less credible. In the 1960s US spending on the Vietnam War and social programmes, and rising inflation, made it worse. Foreign dollar holdings grew far beyond US gold. |
| **The end** | On **15 August 1971** President **Richard Nixon** "closed the gold window". A patched agreement (the Smithsonian, December 1971) set gold at USD 38; by 1973 major currencies were floating. |
| **Evidence strength** | **Solid** history; economists still debate whether the system could have been saved. |
| **So what today** | The dollar remains the main reserve and trade currency without any gold link; the Gulf pegs (Kuwait's basket aside) are a legacy of this dollar world. |
| **Say it well** | "Since 1971 money has been backed by trust in institutions, not by gold. Gold was dropped because the system needed more dollars than America had gold." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Nixon, and what was the 1973 oil shock?",
          md: md`**Richard Nixon** was President of the United States from 1969 to 1974, during the Vietnam War and the Cold War; he resigned in 1974 over the Watergate scandal. In **October 1973** Egypt and Syria fought Israel in the war known in Arabic as the October War (Harb Uktubar) and in Israel as the Yom Kippur War. Arab oil producers, organised in OAPEC, cut output and placed an embargo on the United States and some other countries that supported Israel. **OPEC**, founded in Baghdad in 1960 by Iran, Iraq, Kuwait, Saudi Arabia and Venezuela, was meanwhile taking control of pricing from the Western oil companies. The posted price of Saudi Arabian light crude rose from about USD 3 a barrel before October 1973 to nearly USD 12 by January 1974.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: petrodollars and recycling

| | |
|---|---|
| **Statement to memorise** | "After 1973, oil exporters earned far more dollars than they could spend at home; those dollars were 'recycled' through Western banks and US government debt, and lent on, partly to Latin America." |
| **Mechanism** | Oil is priced and mostly paid in dollars. Exporters deposited surpluses in banks in London and New York, which lent them to developing countries at floating interest rates. When US interest rates rose sharply after 1979 (lesson 2), the borrowers could not pay: **Mexico** announced it could not service its debt in August 1982, starting the **Latin American debt crisis**. |
| **The US and Saudi arrangement** | In 1974 the United States and Saudi Arabia set up a joint economic commission, and Saudi Arabia invested heavily in US Treasury bonds, at first through confidential arrangements reported decades later. |
| **Myth versus fact** | Popular accounts claim a secret deal that oil must be sold only in dollars in exchange for US military protection. The dollar pricing of oil is largely market convention (deep dollar markets, dollar-denominated futures), and historians disagree about how formal any such commitment was. |
| **Evidence strength** | **Solid** for recycling and its link to the 1982 crisis; **contested** for the "secret deal" version. |
| **Say it well** | "Oil is priced in dollars mostly because the dollar is where the deepest markets are; the famous secret deal is more myth than documented fact." |`,
        },
        {
          kind: "flow",
          title: "From the oil shock to the debt crisis",
          steps: [
            { label: "Oil price quadruples", detail: "1973 to 1974: exporters earn huge dollar surpluses." },
            { label: "Surpluses deposited abroad", detail: "Western banks and US Treasury bonds absorb them." },
            { label: "Banks lend to developing countries", detail: "Latin American governments borrow at floating rates." },
            { label: "US interest rates jump", detail: "From 1979, to break inflation." },
            { label: "Debt crisis", detail: "Mexico, August 1982; a 'lost decade' for much of Latin America." },
          ],
          caption: "A chain that links oil, money and the debt of countries far from the Gulf.",
        },
        {
          kind: "explain",
          prompt: "Why did the end of gold convertibility and the oil shock come close together, and how are they connected?",
          answer: md`After 1971 the dollar was no longer tied to gold and it fell in value, so oil exporters paid in dollars were receiving less real value for each barrel, adding to pressure to raise prices. The October 1973 war and embargo then triggered the price jump. The new dollar surpluses needed a home, which a floating, gold-free dollar system and growing international banks provided. The two events are linked through the dollar's role, though the war was the immediate trigger.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Why is it called the Dutch disease?",
          md: md`In **1959** a huge natural gas field was discovered at **Groningen** in the north of the Netherlands. Gas exports in the 1960s and 1970s brought in foreign currency and pushed up the value of the Dutch guilder, and in the 1970s Dutch manufacturing struggled and unemployment rose. In **1977** the British magazine *The Economist* coined the term **"Dutch disease"** for this pattern. In 1982 the Australian economists **Max Corden** and **Peter Neary** set out the formal model. Historians note the Dutch case was mild and mixed with other causes; the name stuck anyway.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Dutch disease

| | |
|---|---|
| **Statement to memorise** | "A resource boom makes everything else in the economy more expensive relative to the world, so other exports and import-competing industries shrink." |
| **Mechanism (Corden and Neary)** | **Spending effect**: resource income is spent at home, raising the prices of non-traded goods and services (housing, local services, wages). **Resource-movement effect**: labour and capital move into the booming sector and into non-traded services. Both raise the **real exchange rate** (domestic prices relative to world prices), so manufacturing and agriculture, which must compete at world prices, lose out. |
| **With a fixed exchange rate** | The currency cannot appreciate, so the real appreciation comes through **higher domestic prices and wages** instead. The result is the same: local production of traded goods is uncompetitive. |
| **Evidence strength** | **Solid** as a mechanism and widely observed; how much harm it does depends on whether the lost industries had learning or spillover benefits. |
| **From your world** | In the Gulf, high public-sector wages funded by oil make private-sector jobs and local manufacturing less attractive to nationals; most traded goods are imported. That is a form of Dutch disease, combined with deliberate policy choices to share oil wealth through employment. |
| **Non-example** | A country whose exports fall because a trade partner imposes tariffs: a demand shock, not a resource boom. |
| **Say it well** | "Dutch disease is not that oil is bad; it is that oil money makes everything else uncompetitive unless you save and invest a large part of it." |`,
        },
        {
          kind: "md",
          md: md`### Idea 4: the resource curse, and what can be done

| | |
|---|---|
| **Statement to memorise** | "Resource-rich countries have often grown more slowly and governed themselves worse than resource-poor ones, but the curse is not destiny: institutions decide." |
| **Origin** | The term **resource curse** comes from the economist **Richard Auty** (1993). **Jeffrey Sachs and Andrew Warner** (1995) found that countries with high natural-resource exports in 1970 grew more slowly over 1970 to 1990. Political scientists, notably **Michael Ross** (*The Oil Curse*, 2012), linked oil to weaker democracy and accountability. The older **rentier state** idea (Hossein Mahdavy, 1970; Hazem Beblawi and Giacomo Luciani, 1987) says a state funded by external rents needs little taxation, and so faces fewer demands for representation. |
| **Channels** | Dutch disease; **volatility** (oil prices swing, so budgets boom and bust); weaker incentives to build tax systems and institutions; rent-seeking and conflict over the revenue. |
| **The critics** | Later studies (for example Brunnschweiler and Bulte, 2008) found the result depends on how resources are measured; countries with good institutions before the boom (Norway, Botswana with diamonds, Australia, Chile) have done well. The relationship may reflect weak institutions rather than resources causing them. |
| **Evidence strength** | **Contested**: a real pattern on average, a weak law for any single country. |
| **Responses** | Save revenue abroad in a **sovereign wealth fund** (which also keeps the money from inflating the domestic economy), use a **fiscal rule** for how much is spent each year, invest in skills and infrastructure, and diversify. Norway's fund, set up in 1990, is the best-known model; since 2017 its rule allows spending about **3 %** of the fund a year, roughly its expected real return. |
| **Kuwait** | Kuwait created the **Kuwait Investment Board** in London in **1953**, often cited as the world's first sovereign wealth fund; the **Reserve Fund for Future Generations** in **1976**, which by law received a share of state revenue each year (originally 10 %); and the **Kuwait Investment Authority** in **1982**. During the 1990 to 1991 occupation, these assets helped finance the government in exile and later reconstruction. |
| **Say it well** | "The resource curse is a tendency, not a law. Norway shows that rules and institutions decide whether oil is a blessing; Kuwait was saving oil money abroad before almost anyone else." |`,
        },
        {
          kind: "explain",
          prompt: "How does saving oil revenue abroad in a sovereign wealth fund fight Dutch disease, not just save for the future?",
          answer: md`Dutch disease comes from spending resource income at home, which pushes up local prices and wages and crowds out other traded sectors. Investing the money in foreign assets keeps that spending out of the domestic economy, so the real exchange rate rises less. Spending only the fund's sustainable return also smooths the budget through oil price swings, reducing the boom and bust that harms investment.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are the rentier state thinkers?",
          md: md`**Hossein Mahdavy**, an Iranian economist, introduced the term **rentier state** in 1970, writing about Iran under the Shah, whose government lived mainly on oil income from abroad. **Hazem Beblawi**, an Egyptian economist who later served as Egypt's prime minister (2013 to 2014), and **Giacomo Luciani**, an Italian political economist who has worked extensively on the Gulf, developed it in *The Rentier State* (1987). The theory is widely used to analyse the Gulf, and also criticised for underplaying the agency of Gulf societies and the changes in Gulf states since the 1980s. Treat it as a lens, not a verdict.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting",
          md: md`- The share of Kuwaiti state revenue from oil is often cited as about 90 %; check the latest Ministry of Finance or IMF figures before quoting.
- The rules for transfers to the Fund for Future Generations have changed (for example, legislation around 2020 allowing transfers to be suspended in deficit years); check the current law before describing them.
- The Kuwait Investment Board as "the first sovereign wealth fund" is a common claim, not a precisely defined fact.
- Details of the 1974 US and Saudi arrangements come mainly from documents released decades later and press reporting; avoid stating that a formal "oil for protection, dollars only" treaty existed.
- Norway's fiscal rule was 4 % from 2001 and lowered to 3 % in 2017, as usually reported.`,
        },
        { kind: "sources", refs: ["pl20-r9", "pl20-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Working through a boom",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Dutch disease under a peg (illustrative)",
          given: md`Illustrative: a small oil exporter with a fixed exchange rate enjoys a boom. Domestic prices of non-traded goods (housing, services, wages) rise 8 % a year for three years while world prices of traded goods rise 2 % a year. A local factory sells at world prices, and its costs are mostly local wages.`,
          steps: [
            { md: md`**Domestic cost index after 3 years:** $1.08^3 = 1.260$.` },
            { md: md`**World price index after 3 years:** $1.02^3 = 1.061$.` },
            { md: md`**Real appreciation:** $1.260/1.061 = 1.187$: domestic costs rose about 19 % relative to world prices, though the exchange rate never moved.` },
            { md: md`**Effect on the factory:** its selling price rose 6 % but its costs rose 26 %. If costs were 90 % of revenue at the start, they are now $0.90 \times 1.260/1.061 = 1.07$ times revenue: it is making a loss.` },
          ],
          result: md`A peg hides Dutch disease from the exchange rate but not from the factory's accounts. Real appreciation of about 19 % turned a 10 % margin into a loss of about 7 %.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: a fund's sustainable spending",
          given: md`Illustrative: a sovereign fund holds the equivalent of USD 800 billion. A Norway-style rule allows spending 3 % of the fund a year.`,
          steps: [
            { md: md`Annual spending allowed $= 0.03 \times 800$ billion USD.` },
            { md: md`$= 24$ billion USD a year.`, hidden: true, check: { prompt: "Allowed spending (USD billion a year)", answer: 24, unit: "USD billion", tolerance: { abs: 0.1 } } },
            { md: md`If the fund earns a 3 % real return, by how much does its real value change after the spending?` },
            { md: md`Zero: the return just covers the spending, so the fund keeps its real value for future generations.`, hidden: true, check: { prompt: "Change in real value (%)", answer: 0, unit: "%", tolerance: { abs: 0.01 } } },
          ],
          result: md`Spending the expected real return preserves the fund indefinitely, on average. Bad years still happen, which is why such rules allow some flexibility.`,
        },
        {
          kind: "question",
          question: {
            id: "pl20-l04-p1",
            type: "mcq",
            prompt: "In 1971 President Nixon 'closed the gold window'. What did that mean?",
            options: [
              "Americans could no longer own gold",
              "Foreign central banks could no longer exchange dollars for US gold at the official price",
              "The United States sold all its gold",
              "Oil could no longer be paid for in gold",
            ],
            answer: 1,
            explanation: md`It ended the dollar's convertibility into gold for official holders, the core of the Bretton Woods system. (Private American ownership of gold had been restricted since 1933, a separate matter.)`,
            concepts: ["pl20.bretton-woods"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about oil wealth carefully",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"The resource curse means oil countries are doomed."** It is an average tendency; institutions decide.
- **Treating the rentier state as an insult.** It is an analytical lens; use it neutrally and acknowledge its critics.
- **Repeating the "secret dollar deal" as fact.** Say what is documented and what is contested.
- **Forgetting the peg.** In the Gulf, Dutch disease shows up as high domestic costs and wages, not a stronger currency.
- **Citing old revenue shares and fund rules.** Both change; check the current figures.`,
        },
        { kind: "scenario", scenario: "pl20-s1" },
        {
          kind: "question",
          question: {
            id: "pl20-l04-p2",
            type: "short",
            prompt: md`A visiting European engineer asks you at dinner: "Is Kuwait suffering from the resource curse?" Write a balanced answer (100 to 150 words) that explains the idea, gives evidence on both sides, mentions Kuwait's savings funds, and stays respectful and neutral.`,
            rubric: [
              "Defines the resource curse correctly and mentions at least one channel (Dutch disease, volatility, weaker incentives to build tax systems).",
              "Notes that it is a contested average tendency, with institutions as the key factor (for example Norway as a counterexample).",
              "Mentions Kuwait's early savings: the 1953 Kuwait Investment Board, the Fund for Future Generations, or the KIA.",
              "Acknowledges real challenges (dependence on oil revenue, public-sector employment, diversification) without exaggeration or disrespect.",
              "Neutral, balanced tone, 100 to 150 words.",
            ],
            modelAnswer: md`"It is a fair question, and the honest answer is: partly, and it is a choice, not a fate. The resource curse is the finding that resource-rich countries have often grown more slowly and built weaker institutions, partly through Dutch disease: oil money raises local costs so other industries struggle. Kuwait shows some of the symptoms: the state depends mostly on oil revenue, most Kuwaitis work in the public sector, and diversification has been slow. But the curse is a tendency, not a law. Norway is the famous counterexample, and Kuwait was actually first: it set up an investment office in London in 1953 and a Fund for Future Generations in 1976, and those savings helped carry the country through the 1990 invasion. The real question is how the next decades of oil income are saved and invested."`,
            explanation: md`A balanced answer gives the idea, both sides of the evidence and specific facts, and avoids both boosterism and condescension.`,
            concepts: ["pl20.resource-curse", "pl20.sovereign-fund", "pl20.dutch-disease"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, how finding oil can hurt a country's other industries even if the exchange rate is fixed.",
          keyPoints: [
            "Oil money is spent at home, raising wages, rents and local service prices.",
            "Workers and investment move towards oil and local services.",
            "Factories and farms sell at world prices, so their costs rise faster than their prices.",
            "With a fixed exchange rate this shows up as high domestic prices and wages rather than a stronger currency.",
            "Saving oil money abroad and spending it steadily reduces the effect.",
          ],
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl20-s1",
      title: "The windfall",
      context: md`Illustrative. Oil prices have jumped 40 % in six months. You sit on a cross-ministry working group. A senior member proposes using the windfall for a large across-the-board public salary increase and new hiring, "so that citizens share in the wealth". Others want to accelerate infrastructure. You are asked for your view.`,
      start: "a",
      concepts: ["pl20.dutch-disease", "pl20.resource-curse", "pl20.sovereign-fund"],
      nodes: {
        a: {
          md: md`What do you recommend first?`,
          choices: [
            { text: "Support the salary increase: it is popular and the money is there.", next: "b", score: 2, feedback: "Permanent wage commitments funded by a temporary price spike are the classic route into Dutch disease and future deficits." },
            { text: "Propose saving most of the windfall in the Fund for Future Generations, spending only a steady amount, and directing the rest to a few high-return projects with clear delivery plans.", next: "c", score: 9, feedback: "This uses the windfall without locking in permanent costs, limits the spending effect on domestic prices and keeps the projects deliverable." },
            { text: "Say nothing; this is above your level.", next: "d", score: 3, feedback: "You were asked for a view. Silence wastes the chance to bring evidence into the room." },
          ],
        },
        b: {
          md: md`Two years later, oil prices fall back. The higher wage bill is now permanent, private firms complain they cannot hire nationals, and the budget is in deficit. What now?`,
          choices: [
            { text: "Borrow to cover the gap and wait for prices to recover.", score: 3, feedback: "Possible for a while, but it repeats the same bet on oil prices." },
            { text: "Propose a fiscal rule for future windfalls and a gradual plan to make private-sector work more attractive.", score: 6, feedback: "The right repair, but it is harder after permanent commitments have been made." },
          ],
        },
        c: {
          md: md`The senior member objects: "Citizens will ask why we are sending money abroad when they need it now." How do you answer?`,
          choices: [
            { text: "\"The money is not leaving Kuwait's people; it is being invested for them, and it protects them when oil falls, as it did in 1990 and 1991. We can still spend a steady, larger amount every year.\"", score: 10, feedback: "Respectful, concrete and historically grounded: the fund's role during the occupation is a strong argument in Kuwait." },
            { text: "\"Economists say the resource curse will get us otherwise.\"", score: 4, feedback: "True in spirit, but abstract and likely to sound like a lecture." },
          ],
        },
        d: {
          md: md`After the meeting, the chair asks you privately what you think.`,
          choices: [
            { text: "Give the savings-and-steady-spending view with the 1990 example and offer a one-page note.", score: 7, feedback: "Good recovery: the evidence reaches the decision, even if later than ideal." },
            { text: "Agree with whatever the room decided.", score: 1, feedback: "The point of knowing this material is to bring it to decisions." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "pl20-l04-q1",
      type: "order",
      prompt: "Put these events in order, oldest first.",
      items: [
        "Bretton Woods conference",
        "Kuwait Investment Board set up in London",
        "Nixon closes the gold window",
        "Arab oil embargo and price shock",
        "Mexico's debt crisis",
      ],
      explanation: md`1944, 1953, 1971, 1973, 1982.`,
      concepts: ["pl20.bretton-woods", "pl20.petrodollar", "pl20.sovereign-fund"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl20-l04-q2",
      type: "mcq",
      prompt: "What was the 'Triffin dilemma' that undermined Bretton Woods?",
      options: [
        "Gold was too heavy to ship between central banks",
        "The world needed more dollars, which required US deficits that made the dollar's gold promise less credible",
        "The IMF had no money to lend",
        "Oil exporters refused dollars",
      ],
      answer: 1,
      explanation: md`Supplying the world's reserve currency required deficits that undermined confidence in convertibility at USD 35 an ounce.`,
      concepts: ["pl20.bretton-woods"],
      difficulty: 2,
    },
    {
      id: "pl20-l04-q3",
      type: "mcq",
      prompt: "In the Corden and Neary model of Dutch disease, what is the 'spending effect'?",
      options: [
        "Resource income spent at home raises prices of non-traded goods and services, raising the real exchange rate",
        "Governments spend less on manufacturing subsidies",
        "Workers spend less because of uncertainty",
        "Oil companies spend on exploration",
      ],
      answer: 0,
      explanation: md`The spending effect works through demand for non-traded goods; the resource-movement effect works through labour and capital moving sectors.`,
      concepts: ["pl20.dutch-disease"],
      difficulty: 2,
    },
    {
      id: "pl20-l04-q4",
      type: "mcq",
      prompt: "With a fixed exchange rate, how does Dutch disease mainly show up?",
      options: [
        "The currency appreciates against the dollar",
        "Domestic prices and wages rise relative to world prices",
        "Oil output falls",
        "Imports become more expensive",
      ],
      answer: 1,
      explanation: md`The real exchange rate rises through domestic inflation of non-traded prices and wages, not through the nominal rate.`,
      concepts: ["pl20.dutch-disease"],
      difficulty: 2,
    },
    {
      id: "pl20-l04-q5",
      type: "multi",
      prompt: "Which statements about the resource curse are accurate? (Select all that apply.)",
      options: [
        "Sachs and Warner (1995) found resource-heavy exporters grew more slowly over 1970 to 1990.",
        "It is a law that applies to every resource-rich country.",
        "Later studies found the result sensitive to how resource wealth is measured.",
        "Institutions before the boom strongly affect the outcome.",
        "Norway is usually cited as the clearest example of the curse.",
      ],
      answer: [0, 2, 3],
      explanation: md`A real average pattern, contested in detail, with institutions decisive. Norway is the classic counterexample.`,
      concepts: ["pl20.resource-curse"],
      difficulty: 2,
    },
    {
      id: "pl20-l04-q6",
      type: "numeric",
      prompt: md`Illustrative: domestic non-traded prices rise 6 % a year for 4 years while world traded prices rise 2 % a year. By what percentage has the real exchange rate risen?`,
      answer: 16.6,
      tolerance: { abs: 0.3 },
      unit: "%",
      explanation: md`$1.06^4/1.02^4 = 1.2625/1.0824 = 1.166$, a real appreciation of about 16.6 %.`,
      concepts: ["pl20.dutch-disease"],
      difficulty: 3,
    },
    {
      id: "pl20-l04-q7",
      type: "mcq",
      prompt: "Which is the most accurate statement about why oil is priced in US dollars?",
      options: [
        "A published treaty requires all oil to be sold in dollars",
        "Mostly market convention: deep dollar markets and dollar-denominated futures, reinforced by 1970s US and Saudi financial ties",
        "OPEC's charter fixes the dollar as the only currency",
        "Because the dollar is backed by gold",
      ],
      answer: 1,
      explanation: md`No public treaty requires it; the dollar's role reflects market depth and history. The dollar has not been backed by gold since 1971.`,
      concepts: ["pl20.petrodollar"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl20-l04-f1", front: "Bretton Woods (1944): the dollar's link to gold", back: "USD 35 per ounce, convertible for foreign central banks.", concepts: ["pl20.bretton-woods"] },
    { id: "pl20-l04-f2", front: "Two institutions created at Bretton Woods", back: "The International Monetary Fund and the World Bank.", concepts: ["pl20.bretton-woods"] },
    { id: "pl20-l04-f3", front: "Why did Bretton Woods break down (Triffin dilemma)?", back: "Supplying the world with dollars required US deficits, which undermined the credibility of gold convertibility.", concepts: ["pl20.bretton-woods"] },
    { id: "pl20-l04-f4", front: "Nixon shock: what and when?", back: "15 August 1971: the US stopped converting dollars into gold for foreign central banks.", concepts: ["pl20.bretton-woods"] },
    { id: "pl20-l04-f5", front: "How did petrodollar recycling lead to the 1982 debt crisis?", back: "Oil surpluses deposited in Western banks were lent to Latin America at floating rates; when US rates jumped after 1979, borrowers could not pay.", concepts: ["pl20.petrodollar"] },
    { id: "pl20-l04-f6", front: "Dutch disease in one sentence", back: "A resource boom raises domestic costs relative to world prices, shrinking other traded industries.", concepts: ["pl20.dutch-disease"] },
    { id: "pl20-l04-f7", front: "Why is it called 'Dutch' disease?", back: "The Economist (1977) named it after Dutch manufacturing struggles following the 1959 Groningen gas discovery.", concepts: ["pl20.dutch-disease"] },
    { id: "pl20-l04-f8", front: "Where does Dutch disease show up in a pegged Gulf economy?", back: "In higher domestic wages and prices (real appreciation) rather than a stronger currency; private firms struggle to compete.", concepts: ["pl20.dutch-disease"] },
    { id: "pl20-l04-f9", front: "Strongest objection to the resource curse", back: "It is sensitive to measurement and may reflect weak institutions rather than resources; Norway and Botswana did well.", concepts: ["pl20.resource-curse"] },
    { id: "pl20-l04-f10", front: "Kuwait's three steps in saving oil wealth", back: "Kuwait Investment Board (1953), Fund for Future Generations (1976), Kuwait Investment Authority (1982).", concepts: ["pl20.sovereign-fund"] },
    { id: "pl20-l04-f11", front: "Norway's fiscal rule for its oil fund (since 2017)", back: "Spend about 3 % of the fund a year, roughly its expected real return.", concepts: ["pl20.sovereign-fund"] },
    { id: "pl20-l04-f12", front: "Rentier state theory: the core claim", back: "A state living on external rents needs little taxation and so faces fewer demands for representation (Mahdavy 1970; Beblawi and Luciani 1987).", concepts: ["pl20.resource-curse"] },
  ],
};

export default lesson;
