import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl05-l04",
  title: "When individual sense makes collective nonsense: commons, Ostrom, Jevons and Gresham",
  summary:
    "Four ideas where each person acts sensibly and the total goes wrong: the tragedy of the commons (Lloyd, Hardin) and Elinor Ostrom's evidence that communities can govern shared resources; the Jevons paradox and the rebound effect, which eat into efficiency savings; and Gresham's law, where bad money (and bad quality) drives out good when prices are fixed.",
  minutes: 45,
  takeaway:
    "When each person gains fully from extra use but shares the cost, sensible choices add up to waste; fix it with visible use, local rules and real prices, not appeals.",
  apply:
    "This week, find one shared resource at work or at home (meeting rooms, a shared budget, the villa's air conditioning) and add one Ostrom tool to it: make use visible, agree one simple rule with the people who use it, or name someone to monitor it. Note what changed after seven days.",
  objectives: [
    "You can explain the commons dilemma with numbers: why each user gains from one more unit while all lose.",
    "You can state Ostrom's main design principles and why Hardin's original framing was too pessimistic.",
    "You can compute a rebound effect and tell rebound from backfire (the Jevons paradox).",
    "You can state Gresham's law with its condition (a fixed legal exchange rate) and its information cousin, Akerlof's market for lemons.",
    "You can discuss Kuwait's subsidised electricity in these terms at a diwaniya without preaching.",
  ],
  concepts: [
    { id: "pl05.commons", name: "Tragedy of the commons", description: "When a rival resource is open to all, each user gains the full benefit of extra use but bears only a share of the damage, so the resource is overused (Lloyd 1833, Hardin 1968).", competency: "pl-economics", related: ["pl05.ostrom", "pl05.incentives"] },
    { id: "pl05.ostrom", name: "Ostrom's design principles", description: "Elinor Ostrom showed that communities often govern common-pool resources well without state or market, when boundaries, local rules, monitoring, graduated sanctions and conflict resolution are in place (Governing the Commons, 1990).", competency: "pl-economics", related: ["pl05.commons"] },
    { id: "pl05.jevons", name: "Jevons paradox and the rebound effect", description: "Efficiency lowers the effective price of a service, so use rises and eats part of the saving (rebound); if use rises enough, total consumption increases (backfire, the Jevons paradox).", competency: "pl-economics", related: ["pl05.marginal-thinking"] },
    { id: "pl05.gresham", name: "Gresham's law", description: "When two forms of money must legally be accepted at the same value, people spend the worse one and hoard the better one: bad money drives out good.", competency: "pl-economics", related: ["pl05.incentives"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Shared resources, rebounds and bad money",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your sector lives these ideas. Kuwait's summer peak is a shared resource that every air conditioner draws on; efficiency programmes are planned on the savings they should deliver, and part of that saving comes back as extra use; tenders where only price can be compared invite low quality to push out high quality. These ideas let you explain those problems precisely, in a ministry memo or at a diwaniya, and point to solutions that have worked elsewhere.`,
        },
        {
          kind: "timeline",
          title: "Twenty-four centuries of collective nonsense",
          events: [
            { year: -405, label: "Aristophanes' The Frogs", detail: "Good citizens compared to good coins pushed out of use." },
            { year: 1526, label: "Copernicus on bad coin" },
            { year: 1696, label: "England's Great Recoinage", detail: "Clipped silver coins replaced." },
            { year: 1833, label: "Lloyd on overgrazing" },
            { year: 1858, label: "Macleod names Gresham's law" },
            { year: 1865, label: "Jevons's The Coal Question" },
            { year: 1968, label: "Hardin's 'The Tragedy of the Commons'" },
            { year: 1970, label: "Akerlof's market for lemons" },
            { year: 1990, label: "Ostrom's Governing the Commons" },
            { year: 2009, label: "Ostrom's Nobel prize" },
          ],
          caption: "The coin problem is ancient; the commons and the rebound were named in industrial Britain; the evidence that communities can manage commons came in the late twentieth century.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Lloyd and Hardin, and what was a 'commons'?",
          md: md`**The commons:** in English villages for centuries, some land was owned by a lord but villagers had customary rights to graze animals or collect wood on it. From the seventeenth to the nineteenth century, much of this land was **enclosed**: fenced and turned into private farms, a change that fed the Industrial Revolution and was bitterly argued over.

**William Forster Lloyd** (1794 to 1852) was an Oxford mathematician and economist who, in an 1833 lecture during this debate, asked why cattle on common land were thinner than cattle on private fields.

**Garrett Hardin** (1915 to 2003) was an American ecologist. In 1968, when the world's population was growing faster than ever and many feared famine, he used Lloyd's pasture to argue that freedom to have children and use resources would ruin shared goods.

**Also named here:** the **Grand Banks** are rich fishing grounds off Newfoundland, Canada, where the cod stock collapsed and Canada closed the fishery in 1992.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: The tragedy of the commons

| | |
|---|---|
| **Statement** | When a resource is open to everyone and using it reduces what is left for others, each user has an incentive to take more, and the resource is overused or destroyed. |
| **Origin** | The Oxford economist **William Forster Lloyd** described overgrazing of common pasture in 1833. The biologist **Garrett Hardin** made it famous in "The Tragedy of the Commons", *Science*, 1968, in an essay about population growth. |
| **Why it holds** | The user gets the **whole** benefit of one more cow but bears only **a share** of the damage, which is spread across everyone. Each sensible individual decision adds up to collective loss. |
| **Evidence** | **Solid for open access**: collapsed fisheries (the Grand Banks cod collapse of the early 1990s), groundwater depletion, congestion. **Contested as Hardin stated it**: he assumed users could not talk or make rules. Hardin himself later (1998) said he should have called it "the tragedy of the **unmanaged** commons". |
| **Limits** | Does not apply where users can exclude outsiders and agree rules (Ostrom, below), or where the resource is not rival (a radio signal). |
| **Example** | A shared office printer with no budget, a shared pasture, the grid at the summer peak, a fish stock shared by several countries' fleets. |
| **Say it well** | "It's a commons problem: each of us gains from using a bit more, and we all pay for it together." |`,
        },
        { kind: "equation", formula: "pl05-commons-gain" },
        {
          kind: "md",
          md: md`Illustrative: 10 herders share a pasture. One more cow gives its owner a benefit $b = 1$ but causes total damage $c = 1.5$ to the pasture, shared by all 10. The owner's net gain is $1 - 1.5/10 = +0.85$, so he adds the cow. Society's net gain is $1 - 1.5 = -0.5$. If all 10 herders reason the same way, each gets $1 - 10 \times 0.15 = -0.5$: everyone is worse off, though each decision made sense.`,
        },
        {
          kind: "explain",
          prompt: "Each herder in the example is sensible, yet all of them end up worse off. How can sensible individual choices add up to a collective loss?",
          answer: "Each herder gets the whole benefit of his extra cow (1) but bears only a tenth of the damage it causes (0.15), so for him the cow is clearly worth adding. The other 90 % of the damage falls on his neighbours, and he does not count it. When all ten reason the same way, each suffers the damage from everyone else's extra cows too, and the total is negative. The problem is the gap between private and shared cost, not foolishness.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Elinor Ostrom, and where did she look?",
          md: md`**Who:** Elinor Ostrom (1933 to 2012) was an American political scientist at Indiana University. Starting in the 1960s with water management in Los Angeles, she spent her career collecting cases where real communities managed shared resources. She shared the 2009 Nobel Memorial Prize in Economic Sciences with **Oliver Williamson**, an American economist who studied how firms are organised.

**Where:** her cases include **Törbel**, a Swiss mountain village whose farmers have shared alpine meadows under written rules for centuries; village forests in Japan; irrigation communities in the Philippines; and the **huertas**, the irrigated farmland around Valencia in eastern Spain.

**The Valencia water court:** the Tribunal de las Aguas meets every Thursday outside the city's cathedral to settle irrigation disputes. Tradition traces it back to the period of Muslim rule in al-Andalus, before the Christian conquest of Valencia in 1238; historians debate exactly how far back the institution goes.

**Why it matters here:** her evidence came from the field, not from theory, which is why it changed the debate.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Ostrom's answer

| | |
|---|---|
| **Statement** | Communities can and often do manage shared resources sustainably for centuries, without privatisation or central control, when their institutions follow certain design principles. |
| **Origin** | **Elinor Ostrom**, *Governing the Commons* (1990), from field studies of Swiss alpine meadows (Törbel), Japanese village forests, Spanish irrigation communities (the huertas of Valencia) and Philippine irrigation societies (zanjeras), among others. She shared the 2009 Nobel Memorial Prize in Economic Sciences with Oliver Williamson, the first woman to receive it. |
| **Why it holds** | People who can communicate, monitor each other and punish cheating can build trust and rules that make restraint pay. The "tragedy" assumes these tools away. |
| **Evidence** | **Solid**: hundreds of case studies and laboratory experiments (communication sharply reduces overuse), with later meta-analyses broadly supporting the principles. Success is not guaranteed; large, mobile or fast-changing user groups are harder. |
| **Limits** | Works best for local resources with identifiable users. Global commons (the atmosphere, high-seas fisheries) involve millions of users and states, so they need nested institutions and treaties, which is much harder. |
| **Example** | The Tribunal de las Aguas in Valencia, a farmers' water court that has met weekly for centuries to settle irrigation disputes. |
| **Say it well** | "Hardin assumed people can't organise. Ostrom showed that when they can see each other and set their own rules, many commons do fine." |

**Ostrom's eight design principles** (paraphrased):

1. Clear **boundaries**: who may use the resource, and what the resource is.
2. Rules that fit **local conditions**, with costs proportional to benefits.
3. Users take part in **making and changing the rules**.
4. **Monitoring** by people accountable to the users.
5. **Graduated sanctions**: small first, heavier for repeat offenders.
6. Cheap, quick **conflict resolution**.
7. Outside authorities **recognise** the users' right to organise.
8. For larger systems, **nested** layers of governance.`,
        },
        {
          kind: "matrix",
          title: "Four kinds of goods",
          xAxis: ["Non-rival (my use leaves yours intact)", "Rival (my use reduces yours)"],
          yAxis: ["Non-excludable (hard to keep anyone out)", "Excludable (can keep people out)"],
          cells: [
            { label: "Club goods", detail: "Excludable, non-rival: a paid streaming service, a toll road off-peak." },
            { label: "Private goods", detail: "Excludable and rival: your car, your lunch. Markets work well." },
            { label: "Public goods", detail: "Neither: street lighting, national defence. Tend to be underprovided." },
            { label: "Common-pool resources", detail: "Rival but hard to exclude: fisheries, groundwater, peak grid capacity. Where the tragedy and Ostrom's principles live." },
          ],
          caption: "Classification associated with Paul Samuelson (public goods, 1954) and Vincent and Elinor Ostrom, husband and wife (1977). The commons problem lives in the bottom-right cell.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Jevons and Britain's coal question",
          md: md`**When and where:** Britain, 1865, at the height of the **Industrial Revolution**. Coal powered its factories, railways, steamships and iron works, and Britain was the world's leading industrial power. People began to ask what would happen when the cheap coal ran out.

**Who:** **William Stanley Jevons** (1835 to 1882) was an English economist and logician (you met him in lesson 2 as one of the founders of marginal thinking). His book *The Coal Question* warned that Britain's lead depended on a resource that would get dearer, and that more efficient engines would not save it.

**The engines:** **James Watt**, a Scottish instrument maker, greatly improved the steam engine in the 1760s and 1770s by adding a separate condenser, cutting the coal needed for the same work.

**The revival:** after the oil shocks of the 1970s, when efficiency became official energy policy, the economists **Daniel Khazzoom** and **Leonard Brookes** asked again whether efficiency really cuts consumption. The **UK Energy Research Centre** cited below is a publicly funded British research body.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: The Jevons paradox (and the rebound effect)

| | |
|---|---|
| **Statement** | Making the use of a resource more efficient can **increase** total consumption, because the cheaper service is used more. The milder, common case is the **rebound effect**: part of the expected saving is lost to extra use. |
| **Origin** | **William Stanley Jevons**, *The Coal Question* (1865): "It is wholly a confusion of ideas to suppose that the economical use of fuel is equivalent to a diminished consumption. The very contrary is the truth." More efficient steam engines (Watt's among them) made coal power cheaper, so Britain used more coal. The idea was revived for energy policy in the 1980s by Daniel Khazzoom and Leonard Brookes. |
| **Why it holds** | Efficiency lowers the effective price of the **service** (light, cooling, travel). Lower price raises demand (marginal thinking from lesson 2), and money saved is spent on other energy-using goods. |
| **Evidence** | **Rebound: solid. Backfire: contested.** Reviews of household energy services (for example the UK Energy Research Centre, 2007) generally found direct rebounds below about 30 % for heating, cooling and car travel. Whether economy-wide rebound exceeds 100 % (true Jevons) is debated; it is more plausible for general-purpose technologies such as steam power, lighting or computing than for a single appliance. |
| **Limits** | When demand is saturated (a room already comfortably cool is not cooled further just because cooling got cheaper), rebound is small. Prices or caps on the resource itself can prevent backfire. |
| **Example** | The cost of lighting has fallen enormously since the nineteenth century, and the world now uses vastly more light than it did. |
| **Say it well** | "Efficiency helps, but expect some of the saving to come back as extra use. If we want lower consumption, efficiency alone may not get us there." |`,
        },
        { kind: "equation", formula: "pl05-rebound" },
        {
          kind: "md",
          md: md`| Rebound $R$ | Meaning |
|---|---|
| 0 % | All of the expected saving is realised |
| 0 to 100 % | **Rebound**: part of the saving is lost |
| 100 % | No saving at all |
| Above 100 % | **Backfire** (Jevons paradox): consumption rises |`,
        },
        {
          kind: "explain",
          prompt: "How can making air conditioners 30 % more efficient lead to less than 30 % saving, and in rare cases to more electricity use, not less?",
          answer: "Efficiency lowers the cost of each hour of cooling, so cooling becomes cheaper to use. People respond by cooling more rooms or for longer, which eats part of the saving (rebound). If the cheaper service also opens up big new uses, as steam power did in Jevons's Britain, total consumption can grow beyond the original level (backfire). Where demand is already saturated, the rebound stays small.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Gresham, Tudor England and bad coins",
          md: md`**When and where:** sixteenth-century England. Coins were made of silver and gold, and a coin was worth roughly its metal. In the 1540s King **Henry VIII** secretly reduced the silver in new coins (the "Great Debasement") to pay for his wars, so good old coins and poor new ones circulated side by side at the same face value.

**Who:** **Sir Thomas Gresham** (1519 to 1579) was a London merchant who managed the Crown's debts in Antwerp, then Europe's main financial centre, and advised **Elizabeth I** (queen 1558 to 1603), whose government restored the coinage. He founded London's Royal Exchange. **Henry Dunning Macleod**, a Scottish economist, attached his name to the law in 1858.

**The older voices:** **Nicole Oresme** was a fourteenth-century French bishop and scholar. **Nicolaus Copernicus**, the Polish astronomer who placed the Sun at the centre of the solar system, also wrote on money (1526). **Aristophanes** was a comic playwright in ancient Athens; *The Frogs* was staged in 405 BCE, near the end of Athens' long war with Sparta, when Athens had issued emergency coins of poor metal.

**Later cases:** England's **Great Recoinage** of 1696 replaced clipped silver coins (people shaved metal from the edges). **George Akerlof** is an American economist who shared the 2001 Nobel prize for work on markets where one side knows more than the other.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: Gresham's law

| | |
|---|---|
| **Statement** | "Bad money drives out good": when two kinds of money must legally be accepted at the same face value, people spend the one worth less and keep the one worth more, so the good money disappears from circulation. |
| **Origin** | Named after **Sir Thomas Gresham** (1519 to 1579), financier to Elizabeth I, by the Scottish economist **Henry Dunning Macleod** in 1858. The idea is older: Nicole Oresme (fourteenth century) and **Nicolaus Copernicus** (1526) described it, and a famous passage in Aristophanes' *The Frogs* (405 BCE) compares good citizens to good coins pushed out of use. |
| **Why it holds** | If the law says a clipped silver coin and a full one are worth the same, paying with the clipped one and keeping the full one (to melt or export) is pure gain. |
| **Evidence** | **Solid, with its condition.** Classic cases: clipped coins in seventeenth-century England before the Great Recoinage of 1696; in the United States after 1965, when silver was removed from dimes and quarters, the older silver coins quickly vanished from circulation into drawers and melting pots. |
| **Limits** | Needs a **fixed legal exchange rate**. Where people can freely choose and price each currency, the reverse happens: good money drives out bad (sometimes called **Thiers' law**), as in hyperinflations where people switch to US dollars, as Zimbabwe did in 2009. |
| **Example** | Its information cousin is George **Akerlof's** "The Market for 'Lemons'" (1970, Nobel 2001): when buyers cannot tell quality, they pay an average price, sellers of good cars withdraw, and the market fills with lemons. In a tender evaluated on price alone, with quality hard to verify, low-quality bids can push out good ones the same way. |
| **Say it well** | "If we can't tell good bids from bad and we only score price, the bad ones will crowd out the good: it's Gresham's law for tenders." |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Worked examples: the commons and the rebound",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How much of an air-conditioning upgrade's saving survives?",
          given: md`Illustrative. A villa uses 20,000 kWh a year for cooling. New units are 30 % more efficient, so the expected saving is 6,000 kWh. After the upgrade, because cooling is now cheaper and the family cools an extra room and runs units longer, cooling consumption is 16,500 kWh.`,
          steps: [
            { md: md`**Expected saving:** $0.30 \times 20{,}000 = 6{,}000$ kWh.` },
            { md: md`**Actual saving:** $20{,}000 - 16{,}500 = 3{,}500$ kWh.` },
            { md: md`**Rebound:** $R = 1 - 3{,}500/6{,}000 = 0.417$, about **42 %**.` },
            { md: md`**Backfire check:** had consumption risen to 21,000 kWh, the actual saving would be $-1{,}000$ kWh and $R = 1 - (-1{,}000/6{,}000) = 1.167$, or 117 %: backfire.` },
            { md: md`**Why this is plausible in Kuwait:** at a very low tariff (2 fils/kWh for citizens' homes) the bill barely changes either way, so price gives little reason to hold back. A strongly subsidised price makes rebound more likely, not less.` },
          ],
          result: md`A 42 % rebound means the programme delivers about 58 % of its engineering saving. Planning on the engineering number overstates the result; pairing efficiency with price signals, smart controls or feedback reduces the rebound.`,
        },
        { kind: "xref", to: "m00-l03", note: "Track 0 covers Kuwait's tariff structure and the cost of supply behind the 2 fils figure." },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: an LED retrofit and a shared pasture",
          given: md`Illustrative. (1) A ministry building uses 500 MWh a year for lighting. LEDs halve the energy per hour of light, so the expected saving is 250 MWh. After the retrofit, lighting uses 300 MWh (more fixtures, lights left on). (2) A pasture shared by 20 herders: one more animal gives its owner $b = 1$ and causes damage $c = 2$ spread over all 20.`,
          steps: [
            { md: md`(1) Actual saving is $500 - 300 = 200$ MWh. Compute the rebound $R = 1 - 200/250$ in %.` },
            { md: md`$R = 0.20$, **20 %**: rebound, not backfire.`, hidden: true, check: { prompt: "Rebound (%)", answer: 20, unit: "%", tolerance: { abs: 0.5 } } },
            { md: md`(2) The owner's net gain from one more animal is $b - c/n = 1 - 2/20$.` },
            { md: md`$= 0.9$: he adds it.`, hidden: true, check: { prompt: "Owner's net gain from one more animal", answer: 0.9, tolerance: { abs: 0.01 } } },
            { md: md`(2) Society's net gain is $b - c$.` },
            { md: md`$= -1$: each extra animal destroys more than it creates.`, hidden: true, check: { prompt: "Society's net gain from one more animal", answer: -1, tolerance: { abs: 0.01 } } },
          ],
          result: md`The larger the group, the smaller each user's share of the damage, and the stronger the pull to overuse. That is why Ostrom's principles stress clear boundaries and monitoring: they make the damage visible and attributable again.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using these ideas in the ministry and the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Where you will see them

| Situation | Idea | Better response |
|---|---|---|
| Summer peak, everyone cooling at once | Commons | Time-of-use signals, demand response, visible feedback, not only appeals to save |
| An efficiency programme's business case | Rebound | Discount the engineering saving by an assumed rebound and test it with metering |
| Shared resources at work (meeting rooms, a shared budget, lab time) | Ostrom | Clear users, simple local rules, someone accountable for monitoring, light first sanctions |
| Tender evaluation on lowest price with weak quality checks | Gresham and lemons | Technical pass marks, verified references, performance guarantees, so quality can be seen and priced |
| Water use where water is nearly free | Commons, rebound | Metering and tiered pricing; communication works better with feedback |
| A startup choosing "efficiency" as its pitch | Jevons | Tell investors the honest version: cheaper service may grow the market, which can be good for revenue |

### Speaking about subsidies without offence

Subsidised electricity and water are part of Kuwait's social contract, and people feel strongly about them. In a diwaniya, lead with shared goals (reliable power in summer, the state's finances, the next generation) and explain the mechanism rather than blaming anyone: "When something costs almost nothing, any of us uses more of it. That's not a character flaw, it's an incentive."`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"The tragedy of the commons proves we must privatise."** Ostrom's evidence shows a third way, and Hardin later softened his claim.
- **Claiming Jevons for every efficiency measure.** Rebound is common; full backfire is contested and rare for single appliances.
- **Saying "Gresham's law" without the condition.** It needs a fixed legal exchange rate; with free choice, good money drives out bad.
- **Moralising about consumption.** People respond to price and feedback; lecturing changes little and offends.
- **Mixing up public goods and common-pool resources.** Public goods are non-rival; commons are rival.`,
        },
        {
          kind: "checklist",
          title: "Diagnosing a shared-resource problem",
          items: [
            "Is the resource rival (my use reduces yours) and hard to exclude people from?",
            "Does each user get the full benefit of extra use but bear only a small share of the cost?",
            "Can users see each other's use (metering, feedback)?",
            "Who makes the rules, and do users have a say?",
            "Is there monitoring, a graduated sanction and a cheap way to settle disputes?",
            "If efficiency improves, how much will extra use eat into the saving?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl05-l04-p1",
            type: "short",
            prompt: md`At a diwaniya, an older relative says: "Kuwaitis waste electricity because they don't care. The government should just tell people to save." Write the reply you would give (about 60 to 90 seconds spoken). Respect his point, explain the mechanism using the commons and the rebound effect (you may name one idea, lightly), give one example of what works better than appeals, and end on a shared goal.`,
            rubric: [
              "Opens respectfully, agreeing with something he said (for example that waste is real) before adding a different angle.",
              "Explains the incentive mechanism: when power costs almost nothing, each household gains from using more while the cost is shared by the state and everyone at the peak.",
              "Mentions rebound or Jevons accurately: efficient devices alone may not cut use as much as expected if the price stays very low.",
              "Gives at least one concrete better tool (metering and feedback, time-of-use pricing, smart thermostats, tiered tariffs, community rules) without attacking the subsidy as such.",
              "Ends on a shared goal (reliable summer power, the country's finances, children's future) in a warm register.",
              "Natural, not academic: at most one named idea and no jargon such as 'tail index' or 'excludable'.",
            ],
            modelAnswer: md`"You're right that there's a lot of waste, uncle. But I don't think it's that people don't care. When electricity costs almost nothing, any of us uses a bit more: leave the AC on, cool an empty room. Each house barely feels it, but together we all feel it in July when the grid is at its limit, and the state pays the real cost. Economists call it a tragedy of the commons. Even new efficient air conditioners don't save as much as they should, because people just run them longer. What works better than asking is letting people see their use: smart meters that show the family what they used this week compared with neighbours, or a cheaper rate at night. It's not about taking anything away; it's about keeping the power on every summer and the money for our children."`,
            explanation: md`Strong answers respect the elder, replace blame with mechanism, use one idea lightly and accurately, suggest a practical tool and end on a goal everyone shares.`,
            concepts: ["pl05.commons", "pl05.jevons"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl05-r7", "pl05-r8", "pl05-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl05-l04-q1",
      type: "mcq",
      prompt: "In the commons dilemma, why does each herder add another cow?",
      options: [
        "Because herders are irrational",
        "Because he receives the whole benefit of the extra cow but bears only a share of the damage",
        "Because the pasture is privately owned",
        "Because the damage is zero",
      ],
      answer: 1,
      explanation: md`Private gain $b - c/n$ is positive even when social gain $b - c$ is negative. The tragedy comes from sensible individual choices.`,
      concepts: ["pl05.commons"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl05-l04-q2",
      type: "multi",
      prompt: "Which are among Ostrom's design principles for governing a commons? (Select all that apply.)",
      options: [
        "Clearly defined boundaries of users and resource",
        "Graduated sanctions for rule-breakers",
        "Privatising the resource to one owner",
        "Monitoring by people accountable to the users",
        "Rules imposed only by a distant central authority",
        "Cheap, quick conflict-resolution mechanisms",
      ],
      answer: [0, 1, 3, 5],
      explanation: md`Ostrom's point was that neither privatisation nor distant central control is necessary when users have boundaries, their own rules, accountable monitoring, graduated sanctions, conflict resolution and recognition of their right to organise.`,
      concepts: ["pl05.ostrom"],
      difficulty: 2,
    },
    {
      id: "pl05-l04-q3",
      type: "numeric",
      prompt: "An efficiency programme expects to save 1,000 MWh a year. Metering shows actual savings of 700 MWh. What is the rebound effect? (%)",
      answer: 30,
      tolerance: { abs: 0.5 },
      unit: "%",
      explanation: md`$R = 1 - 700/1{,}000 = 0.30$: 30 % rebound. It is not a Jevons backfire, which would need $R > 100$ %.`,
      concepts: ["pl05.jevons"],
      difficulty: 1,
    },
    {
      id: "pl05-l04-q4",
      type: "mcq",
      prompt: "Under which condition does Gresham's law ('bad money drives out good') hold?",
      options: [
        "Always, in every monetary system",
        "When the law forces both kinds of money to be accepted at the same face value",
        "Only when money is made of paper",
        "When people can freely choose and price each currency",
      ],
      answer: 1,
      explanation: md`Gresham's law needs a fixed legal exchange rate. With free choice and pricing, the reverse tends to happen (good money drives out bad, as with dollarisation in hyperinflations).`,
      concepts: ["pl05.gresham"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl05-l04-q5",
      type: "decision",
      prompt: "A tender for PV plant O&M is evaluated on lowest price only, and quality is hard to verify before award. Experienced bidders say they will stop bidding. What do you recommend?",
      options: [
        { text: "Keep lowest price: it saves public money.", score: 0.2, feedback: "With unverifiable quality, low-quality bids push out good ones (a lemons market), and the state pays later in lost energy." },
        { text: "Add a technical pass mark, verified references and performance guarantees with deductions, so quality becomes visible and priced.", score: 1, feedback: "You remove the information gap that drives the Gresham and lemons dynamic." },
        { text: "Award directly to the most experienced bidder without a tender.", score: 0.1, feedback: "Breaks procurement rules and fairness; the fix is better evaluation, not no competition." },
      ],
      explanation: md`Akerlof's lemons mechanism: when buyers cannot see quality, they pay for average quality and good sellers exit. Make quality observable.`,
      concepts: ["pl05.gresham"],
      difficulty: 2,
    },
    {
      id: "pl05-l04-q6",
      type: "order",
      prompt: "Order these by date.",
      items: [
        "Copernicus describes bad coin driving out good (1526)",
        "Lloyd describes overgrazing of the commons (1833)",
        "Macleod names Gresham's law (1858)",
        "Jevons publishes The Coal Question (1865)",
        "Hardin's 'The Tragedy of the Commons' (1968)",
        "Ostrom's Governing the Commons (1990)",
      ],
      explanation: md`1526, 1833, 1858, 1865, 1968, 1990.`,
      concepts: ["pl05.gresham", "pl05.commons", "pl05.jevons", "pl05.ostrom"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl05-l04-f1", front: "Tragedy of the commons: who and when?", back: "William Forster Lloyd (1833) first; Garrett Hardin made it famous in Science (1968).", concepts: ["pl05.commons"] },
    { id: "pl05-l04-f2", front: "The commons arithmetic", back: md`Private gain $b - c/n$ can be positive while social gain $b - c$ is negative.`, concepts: ["pl05.commons"] },
    { id: "pl05-l04-f3", front: "Hardin's later correction (1998)", back: "He should have called it 'the tragedy of the unmanaged commons'.", concepts: ["pl05.commons"] },
    { id: "pl05-l04-f4", front: "Elinor Ostrom", back: "Governing the Commons (1990); Nobel 2009 (with Oliver Williamson), first woman to receive the economics prize.", concepts: ["pl05.ostrom"] },
    { id: "pl05-l04-f5", front: "Ostrom: three design principles about enforcing the rules of a commons", back: "Monitoring by people accountable to the users, graduated sanctions, and cheap, quick conflict resolution.", concepts: ["pl05.ostrom"] },
    { id: "pl05-l04-f12", front: "Ostrom: three design principles about who belongs and who decides", back: "Clear boundaries of users and resource, users take part in making the rules, and outside authorities recognise their right to organise.", concepts: ["pl05.ostrom"] },
    { id: "pl05-l04-f13", front: "When does Gresham's law fail?", back: "When people can freely choose and price each currency: then good money drives out bad (as with dollarisation in hyperinflations).", concepts: ["pl05.gresham"] },
    { id: "pl05-l04-f14", front: "Kuwait's summer peak as a commons: why do appeals to save do little?", back: "Each household gains fully from extra cooling at a near-zero tariff while the cost is shared; visible use, time-of-use prices and feedback change the incentive.", concepts: ["pl05.commons", "pl05.ostrom"] },
    { id: "pl05-l04-f6", front: "Jevons paradox (1865)", back: "More efficient use of coal led to more coal use: efficiency lowers the price of the service, so demand rises.", concepts: ["pl05.jevons"] },
    { id: "pl05-l04-f7", front: "Rebound vs backfire", back: md`$R = 1 - \Delta E_{actual}/\Delta E_{expected}$. Between 0 and 100 %: rebound. Above 100 %: backfire (Jevons).`, concepts: ["pl05.jevons"] },
    { id: "pl05-l04-f8", front: "Gresham's law", back: "Bad money drives out good when both must be accepted at the same face value. Named by Macleod (1858).", concepts: ["pl05.gresham"] },
    { id: "pl05-l04-f9", front: "Gresham example: United States after 1965", back: "Silver was removed from dimes and quarters; the old silver coins vanished from circulation.", concepts: ["pl05.gresham"] },
    { id: "pl05-l04-f10", front: "Akerlof's market for lemons (1970)", back: "When buyers cannot see quality, they pay an average price, good sellers exit, and quality collapses.", concepts: ["pl05.gresham"] },
    { id: "pl05-l04-f11", front: "Say it well: subsidies", back: "'When something costs almost nothing, any of us uses more of it. That's an incentive, not a character flaw.'", concepts: ["pl05.commons", "pl05.incentives"] },
  ],
};

export default lesson;
