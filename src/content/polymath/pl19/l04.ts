import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl19-l04",
  title: "Power between states: realism, liberalism, soft power and geography",
  summary:
    "With no world government, how do states behave? Realism (Thucydides to Waltz: anarchy, security, balance of power) against liberalism (Kant to Keohane and Nye: trade, institutions, democracy); the Thucydides trap and why it is contested; Nye's soft power; and geography as a source of power, used with caution. Kuwait as a small state is the running example.",
  minutes: 30,
  takeaway:
    "Realists see states seeking security in a world without a referee; liberals see trade, institutions and shared rules softening that struggle; both lenses explain part of what happens.",
  apply:
    "Read one international news story this week and explain it twice in two sentences each: once as a realist (power, security, balance) and once as a liberal (institutions, trade, rules). Note which explanation fits the facts better and why.",
  objectives: [
    "You can contrast realism and liberalism in international relations and apply both to one event.",
    "You can state the Thucydides trap, its source and the main reasons it is contested.",
    "You can define soft power, name its sources and give its limits.",
    "You can explain how geography shapes power and why geographic determinism is a trap.",
  ],
  concepts: [
    { id: "pl19.realism-ir", name: "Realism in international relations", description: "States live in anarchy (no world government), so each must look after its own security; power and the balance of power drive behaviour (Thucydides, Morgenthau 1948, Waltz 1979).", competency: "pl-society", related: ["pl19.liberalism-ir", "pl19.machiavelli-realism", "pl06.prisoners-dilemma"] },
    { id: "pl19.liberalism-ir", name: "Liberalism in international relations", description: "Trade, international institutions, law and democracy can make cooperation between states durable and war less likely (Kant 1795; Keohane and Nye; the democratic peace).", competency: "pl-society", related: ["pl19.realism-ir", "pl06.repeated-games"] },
    { id: "pl19.thucydides-trap", name: "Thucydides trap (contested)", description: "Graham Allison's term (2012, book 2017): when a rising power threatens to displace a ruling one, the fear this creates makes war likely; he counts 12 wars in 16 cases over 500 years. Case selection and determinism are disputed.", competency: "pl-society", related: ["pl19.realism-ir"] },
    { id: "pl19.soft-power", name: "Soft power", description: "Joseph Nye (1990): the ability to get what you want through attraction rather than coercion or payment; it rests on culture, political values and foreign policies seen as legitimate.", competency: "pl-society", related: ["pl19.liberalism-ir", "pl09.influence-principles"] },
    { id: "pl19.geopolitics", name: "Geography and power", description: "Location, terrain, resources and chokepoints shape states' options and interests (Mackinder 1904); useful as constraint, misleading as destiny.", competency: "pl-society", related: ["pl19.realism-ir"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Two lenses, two named ideas and a caution",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Kuwait is a small, rich state between larger neighbours, whose exports pass through the Strait of Hormuz and whose survival in 1990 to 1991 depended on international action. Energy itself is geopolitics: gas pipelines, oil prices, supply chains for solar panels and batteries. These lenses let you read the news, talk with foreign partners and think about your sector's exposure with the vocabulary diplomats use.`,
        },
        {
          kind: "timeline",
          title: "Thinking about power between states",
          events: [
            { year: -431, label: "Peloponnesian War begins", detail: "Athens against Sparta; Thucydides records it." },
            { year: -416, label: "Athens besieges Melos", detail: "Setting of the Melian dialogue." },
            { year: 1795, label: "Kant, Perpetual Peace" },
            { year: 1904, label: "Mackinder, 'The Geographical Pivot of History'" },
            { year: 1948, label: "Morgenthau, Politics Among Nations" },
            { year: 1979, label: "Waltz, Theory of International Politics" },
            { year: 1990, label: "Nye coins 'soft power'" },
            { year: 2017, label: "Allison, Destined for War" },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Thucydides? The Peloponnesian War",
          md: md`In the fifth century BCE the Greek world was dominated by two city-states: **Athens**, a democratic naval power that led an alliance and grew rich on its tribute, and **Sparta**, a militarised land power. From **431 to 404 BCE** they fought the **Peloponnesian War**, which Sparta eventually won. **Thucydides** (about 460 to about 400 BCE) was an Athenian general who, after failing to save a city, was exiled and spent the war writing its history, trying to explain causes rather than blame gods. Two passages made him the founding text of realism: his judgement on why the war started, and the **Melian dialogue** of 416 BCE, where Athenian envoys tell the small neutral island of **Melos** to submit. Melos refused; Athens took the island, killed the men and enslaved the women and children.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: realism

| | |
|---|---|
| **Statement** | "There is no world government, so every state must ensure its own security; power, not law or goodwill, ultimately decides." |
| **Origin** | Thucydides, whose Athenians tell Melos that "the strong do what they can and the weak suffer what they must" (a common English translation). Modern realism: **Hans Morgenthau**, *Politics Among Nations* (1948); **Kenneth Waltz**, *Theory of International Politics* (1979). |
| **Mechanism** | **Anarchy** (no referee) creates the **security dilemma**: when one state arms for defence, its neighbour sees a threat and arms too, so both end up less secure. States therefore watch the **balance of power** and join together against whoever becomes too strong. |
| **Evidence strength** | **Strong on some patterns** (alliances against rising powers, arms races, great powers acting in self-interest), **weaker on others** (it struggled to predict the peaceful end of the Cold War). A lens, not a law. |
| **Limits** | Treats states as single actors and underplays ideas, domestic politics and institutions. |
| **Your world** | Gulf states investing in diverse security partnerships and armed forces after 1990 can be read as realist balancing. |
| **Non-example** | "Realism means states are evil." Realists describe constraints; many, Morgenthau included, argued for prudence and restraint precisely because power is dangerous. |
| **Say it well** | "A realist would say: forget intentions, look at capabilities and fears." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Morgenthau, Waltz and Kant? The Cold War",
          md: md`**Hans Morgenthau** (1904 to 1980) was a German-Jewish lawyer who fled Nazi Germany and became a leading American scholar; having watched the League of Nations fail to stop aggression in the 1930s, he argued that power, not law, drove states. **Kenneth Waltz** (1924 to 2013), an American political scientist, wrote during the **Cold War** (about 1947 to 1991), the long rivalry between the United States and the Soviet Union, nuclear-armed but never fighting each other directly; he explained behaviour by the structure of the system (two superpowers). **Immanuel Kant** (1724 to 1804), the German philosopher you met in the ethics lessons, wrote *Perpetual Peace* (1795) as revolutionary France fought the monarchies of Europe, proposing that republics, international law and commerce could end war.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: liberalism

| | |
|---|---|
| **Statement** | "Trade, international institutions, law and democracy can make cooperation between states stable and war less likely." |
| **Origin** | Kant's *Perpetual Peace* (1795); modern forms in the American political scientists **Robert Keohane and Joseph Nye**, *Power and Interdependence* (1977), written as oil shocks and global trade showed how tied together economies had become, and the **democratic peace** research of the 1980s onwards. |
| **Mechanism** | Three channels. **Interdependence**: states that trade heavily lose much from war. **Institutions**: rules and organisations (the UN, the World Trade Organization) lower the cost of cooperating and turn one-off games into repeated ones, where trust can grow. **Democracy**: established democracies have very rarely if ever fought each other. |
| **Evidence strength** | The democratic peace is one of the strongest regularities in the field, though definitions and causes are argued over. The trade link is **mixed**: Europe was highly interdependent before the **First World War** (1914 to 1918) and still went to war. |
| **Limits** | Institutions reflect the power of those who built them; in a severe crisis states may ignore them. |
| **Your world** | Kuwait's liberation in 1991 was authorised by United Nations Security Council resolutions and carried out by a broad coalition: a liberal reading stresses law and institutions, a realist one stresses great-power interests in oil and the balance of power. Both are partly right. |
| **Non-example** | "Liberalism means states are kind." Liberals also assume self-interest; they argue that institutions channel it into cooperation. |
| **Say it well** | "A liberal would say: look at the trade, the treaties and the institutions that make war more costly." |`,
        },
        { kind: "xref", to: "pl06-l02", note: "Repeated games and the shadow of the future explain how institutions sustain cooperation between rivals." },
        {
          kind: "explain",
          prompt: "Why can two purely defensive states end up in an arms race? Explain the security dilemma.",
          answer: "Each state cannot be sure of the other's intentions, but it can see its weapons. When one state arms for defence, the other reads it as a possible threat and arms too, which the first then reads as a threat. With no referee to reassure either side, both spend more and end up less secure, even though neither wanted conflict.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Graham Allison?",
          md: md`**Graham Allison** (born 1940) is an American political scientist at Harvard, a former dean of its Kennedy School of Government and an assistant secretary of defense in the 1990s; earlier he wrote a classic study of the 1962 Cuban Missile Crisis, when the US and Soviet Union came close to nuclear war. In a 2012 newspaper article and the 2017 book **Destined for War**, he applied Thucydides to the rise of **China** relative to the **United States**. His team studied 16 cases over 500 years in which a rising power challenged a ruling one, including Britain and Germany before the **First World War**, the war that destroyed four empires (German, Austro-Hungarian, Russian and Ottoman). Why it matters: the phrase is now used by officials in both Washington and Beijing.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the Thucydides trap (contested)

| | |
|---|---|
| **Statement** | "When a rising power threatens to displace a ruling power, the fear this creates makes war likely, though not inevitable." |
| **Origin** | Thucydides, book 1: "What made war inevitable was the growth of Athenian power and the fear which this caused in Sparta" (a common translation). Named by Allison (2012; book 2017). |
| **Mechanism** | The rising power wants a say to match its strength; the ruling power fears losing its position; misunderstandings and third-party crises become sparks. |
| **Evidence strength** | **Contested.** Allison counts **12 of 16** cases ending in war, but critics dispute the case selection and coding (which pairs count, who was rising), note that Thucydides lists other causes, and argue that nuclear weapons and economic interdependence change the odds. Allison himself presents it as a warning, not a prophecy, and highlights the four peaceful cases. |
| **Limits** | Small sample, hindsight, and the risk of a self-fulfilling prophecy if leaders believe war is inevitable. |
| **Your world** | US and Chinese competition over clean technology (solar modules, batteries, critical minerals) shapes prices and supply chains for your projects; the trap's logic helps you see why trade measures can escalate. |
| **Non-example** | Any rivalry between two companies or states. The trap is specifically about a **power transition** at the top of a system. |
| **Say it well** | "Allison's Thucydides trap is a warning about rising and ruling powers, and it is debated; he says it himself: war is not inevitable." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting",
          md: md`- Translations of Thucydides vary; the two quoted sentences are in common English forms. Cite the translator if you quote in writing.
- Allison's 12 of 16 count comes from his Harvard Belfer Center project and book; other scholars, recoding the cases, reach different numbers.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Joseph Nye, and why 1990?",
          md: md`**Joseph Nye** (born 1937) is an American political scientist at Harvard who also served in senior US government posts, including at the Defense Department in the 1990s. In **1990**, as the **Cold War** ended and many commentators predicted American decline, he wrote **Bound to Lead**, arguing that power was not only military and economic: the ability to attract others also counts. He called it **soft power** and developed it in *Soft Power* (2004). Why it matters: the term is now used by governments everywhere, including in the Gulf, to describe culture, sport, media and aid as tools of influence.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: soft power

| | |
|---|---|
| **Statement** | "Soft power is getting others to want what you want, through **attraction** rather than **coercion** (sticks) or **payment** (carrots)." |
| **Origin** | Nye, *Bound to Lead* (1990) and *Soft Power* (2004). |
| **Mechanism** | Three sources: **culture** (where it attracts others), **political values** (when lived up to at home and abroad) and **foreign policies** (when seen as legitimate and having moral authority). Attraction lowers the cost of getting cooperation. |
| **Evidence strength** | A widely used **concept**; hard to measure, and rankings of soft power are based on surveys and judgement. |
| **Limits** | Slow to build and quick to lose; governments control only part of it (films, universities and diaspora are often private). Spending money on image without credible behaviour does not create it. Nye later added **smart power**: combining hard and soft. |
| **Your world** | Kuwait's development aid through the **Kuwait Fund for Arab Economic Development** (founded 1961) and its long tradition of mediation in regional disputes are commonly cited as sources of Kuwaiti soft power. |
| **Non-example** | Paying a country for a vote at the UN. That is payment (economic power), not attraction. |
| **Say it well** | "Soft power, in Nye's sense, is when others want what you want; you cannot buy it, you earn it." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Halford Mackinder?",
          md: md`**Halford Mackinder** (1861 to 1947) was a British geographer and politician at the height of the British Empire, when Britain ruled the seas but feared the vast land powers of Russia and Germany, connected by new railways. In a **1904** lecture, "The Geographical Pivot of History", he argued that whoever controlled the interior of Eurasia (the **Heartland**) could dominate the world. His ideas were later misused by Nazi-era German **Geopolitik** to justify conquest, which is one reason scholars treat geographic arguments with care.`,
        },
        {
          kind: "md",
          md: md`### Coda (with caution): geography and power

Geography sets the board: **location** (neighbours, distance from great powers), **terrain** (mountains defend, plains invite invasion), **resources** (oil, gas, water, minerals) and **chokepoints** (narrow sea passages such as the **Strait of Hormuz**, the **Bab el-Mandeb** and the **Suez Canal**).

Use it as **constraint**, not **destiny**. Geography explains why Kuwait's exports depend on Hormuz and why it values strong allies; it does not decide what governments choose. Popular books that explain all of history from maps oversimplify. Technology also changes geography's weight: pipelines, air power and today's shift to solar and wind create new geographies (sunny deserts, mineral deposits, factory locations).`,
        },
        {
          kind: "explain",
          prompt: "Why is geography better treated as a constraint than as destiny? Give one example of a choice geography does not decide.",
          answer: "Geography shapes costs and options: a state on a chokepoint or between larger neighbours faces certain risks whatever it does. But leaders still choose how to respond, for example whether to seek alliances, invest in diplomacy or build pipelines that bypass a strait. Two states with similar geography can follow very different paths, so maps explain the pressures, not the decisions.",
        },
        { kind: "sources", refs: ["pl19-r7", "pl19-r8", "pl19-r9"] },
      ],
    },
    {
      layer: "applied",
      title: "Reading one event through every lens",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Why did a broad coalition reverse Iraq's invasion of Kuwait (1990 to 1991)?",
          given: md`Iraq invaded Kuwait on **2 August 1990**. The UN Security Council condemned it and, in November 1990, authorised the use of force if Iraq did not withdraw; a US-led coalition of dozens of countries liberated Kuwait by **26 February 1991**. Explain this through each lens.`,
          steps: [
            { md: md`**Realism.** A regional power seizing Kuwait would have controlled a much larger share of world oil reserves and threatened Saudi Arabia; great powers and neighbours balanced against it to prevent a shift in power. The Cold War was ending, so the Soviet Union did not block action.` },
            { md: md`**Liberalism.** The invasion erased a UN member state, a direct violation of the rule against conquest. Security Council resolutions gave the response legitimacy and allowed many states, including Arab states, to join.` },
            { md: md`**Soft power.** Kuwait's earlier aid, diplomacy and relationships helped create sympathy for its cause and support for its government in exile.` },
            { md: md`**Geography.** Kuwait's position at the head of the Gulf, its oil and its proximity to Saudi Arabia raised the stakes for others.` },
            { md: md`**Weigh them.** No single lens explains it: interests made action likely, law and institutions shaped the form and breadth of the coalition, and relationships mattered at the margin.` },
          ],
          result: md`Use several lenses and say what each adds. The realist lens explains why the stakes were high for great powers; the liberal lens explains why the response took the form of a UN-authorised coalition.`,
        },
        {
          kind: "question",
          question: {
            id: "pl19-l04-p1",
            type: "mcq",
            prompt: md`Two neighbouring states sign a free trade agreement and an energy interconnection treaty with a dispute panel. A commentator says this makes conflict between them less likely. Which lens is this?`,
            options: ["Realism", "Liberalism", "The Thucydides trap", "Geographic determinism"],
            answer: 1,
            explanation: md`Interdependence plus institutions that settle disputes: the liberal argument.`,
            concepts: ["pl19.liberalism-ir"],
            difficulty: 1,
          },
        },
        {
          kind: "question",
          question: {
            id: "pl19-l04-p2",
            type: "mcq",
            prompt: md`Which of these is soft power in Nye's sense?`,
            options: [
              "Threatening sanctions unless a country changes its vote",
              "Offering a loan in exchange for a contract",
              "Students from many countries choosing your universities and later favouring cooperation with you",
              "Deploying naval ships near a strait",
            ],
            answer: 2,
            explanation: md`Attraction that shapes what others want. Sanctions are coercion, loans for contracts are payment, ships are hard power.`,
            concepts: ["pl19.soft-power"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about world politics well",
      blocks: [
        {
          kind: "md",
          md: md`### Moves that make you sound informed and fair

- **Name the lens**: "A realist would read this as balancing; a liberal would point to the trade ties." You show range without taking a side.
- **Qualify the trap**: whenever someone says "the Thucydides trap means war with China", add that it is contested and that Allison calls it a warning.
- **Separate soft from hard power**: aid and culture versus sanctions and ships.
- **Use geography for constraints**: "Hormuz is why export security matters to us" is solid; "geography decides everything" is not.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Choosing one lens as the truth.** Each explains some events well and others badly.
- **Treating 12 of 16 as a probability.** It is a count from a debated sample, not a forecast.
- **Confusing propaganda with soft power.** If people do not find the message credible, it is not attraction.
- **Speaking about current conflicts with certainty.** Describe the positions and the lenses; avoid verdicts in mixed company.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, the difference between how a realist and a liberal see relations between countries, using one example.",
          keyPoints: [
            "There is no world government to enforce rules between countries.",
            "Realists say each country must look after its own security, so power and the balance of power decide outcomes.",
            "Liberals say trade, international organisations, law and democracy can make cooperation stable.",
            "One example read both ways, such as Kuwait's liberation in 1991 (interests and balance, but also UN authorisation and a broad coalition).",
            "Neither lens explains everything; good analysis uses both.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl19-l04-p3",
            type: "short",
            prompt: md`Your ministry is considering importing a large share of its solar modules and batteries from one country. In 100 to 150 words, assess the decision through realism, liberalism and geography, and recommend one practical safeguard.`,
            rubric: [
              "Realist point: dependence on one supplier is a vulnerability in a crisis or a great-power rivalry.",
              "Liberal point: trade agreements, contracts and institutions reduce risk and interdependence cuts both ways.",
              "Geographic point: shipping routes and chokepoints, or where minerals and factories sit.",
              "A concrete safeguard (diversified suppliers, stock, contract clauses, local assembly).",
              "Balanced and neutral; does not single out any country with loaded language.",
            ],
            modelAnswer: md`A realist would warn that relying on one country for critical equipment creates leverage: in a trade dispute or a great-power crisis, supply could be restricted, as rivalry over clean technology is already shaping export rules. A liberal would answer that long-term contracts, WTO rules and the supplier's own interest in a reliable reputation make cut-offs costly for the seller too, and interdependence runs both ways. Geography adds shipping risk: deliveries pass through chokepoints such as Bab el-Mandeb or Hormuz, where disruption raises cost and delay. Recommendation: keep buying competitively, but pre-qualify at least two suppliers from different countries in the tender, and hold strategic spares for inverters and batteries so that a disruption delays expansion rather than stopping operations.`,
            explanation: md`Using all three lenses turns a political topic into a practical risk decision.`,
            concepts: ["pl19.realism-ir", "pl19.liberalism-ir", "pl19.geopolitics"],
            difficulty: 3,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl19-l04-q1",
      type: "mcq",
      prompt: "What do realists mean by 'anarchy' in international politics?",
      options: [
        "Constant chaos and war everywhere",
        "The absence of a world government above states to enforce rules",
        "A lack of laws inside states",
        "The collapse of a particular government",
      ],
      answer: 1,
      explanation: md`Anarchy is a structural term: no referee above states. It does not mean constant disorder.`,
      concepts: ["pl19.realism-ir"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl19-l04-q2",
      type: "mcq",
      prompt: "According to Thucydides, what made the Peloponnesian War inevitable?",
      options: [
        "A quarrel over a marriage",
        "The growth of Athenian power and the fear this caused in Sparta",
        "A plague in Athens",
        "Persia's invasion of Greece",
      ],
      answer: 1,
      explanation: md`Book 1. Allison borrows this sentence for the Thucydides trap.`,
      concepts: ["pl19.thucydides-trap"],
      difficulty: 1,
    },
    {
      id: "pl19-l04-q3",
      type: "multi",
      prompt: "Which are reasonable criticisms of the Thucydides trap? (Select all that apply.)",
      options: [
        "The selection and coding of the 16 cases can be disputed.",
        "Nuclear weapons and interdependence may change the odds today.",
        "Thucydides gives other causes of the war as well.",
        "Allison claims war between rising and ruling powers is certain.",
      ],
      answer: [0, 1, 2],
      explanation: md`Allison explicitly says war is not inevitable and studies the peaceful cases too.`,
      concepts: ["pl19.thucydides-trap"],
      difficulty: 2,
    },
    {
      id: "pl19-l04-q4",
      type: "mcq",
      prompt: "Which three sources of soft power did Nye name?",
      options: [
        "Army, navy and air force",
        "Culture, political values and foreign policies seen as legitimate",
        "Oil, gas and minerals",
        "Sanctions, tariffs and loans",
      ],
      answer: 1,
      explanation: md`Soft power comes from attraction; resources, force and money are hard power.`,
      concepts: ["pl19.soft-power"],
      difficulty: 1,
    },
    {
      id: "pl19-l04-q5",
      type: "order",
      prompt: "Order these thinkers about power between states by the date of their key work.",
      items: ["Thucydides", "Kant", "Mackinder", "Morgenthau", "Waltz", "Nye on soft power"],
      explanation: md`Fifth century BCE, 1795, 1904, 1948, 1979, 1990.`,
      concepts: ["pl19.realism-ir", "pl19.liberalism-ir", "pl19.geopolitics", "pl19.soft-power"],
      difficulty: 2,
    },
    {
      id: "pl19-l04-q6",
      type: "decision",
      prompt: md`In a meeting, a visiting consultant says: "Geography is destiny: Kuwait's position decides its foreign policy." Best response?`,
      options: [
        { text: "Agree; maps explain everything.", score: 0, feedback: "Determinism ignores choices, alliances and technology." },
        { text: "Agree that geography shapes the risks, such as dependence on Hormuz, but point out that governments choose responses, from alliances to mediation.", score: 1, feedback: "Geography as constraint, not destiny." },
        { text: "Say geography no longer matters in a globalised world.", score: 0.2, feedback: "Chokepoints and neighbours still matter a great deal." },
      ],
      explanation: md`Treat geography as setting the board, not playing the moves.`,
      concepts: ["pl19.geopolitics"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl19-l04-f1", front: "Realism in international relations, in one sentence", back: "With no world government, each state must secure itself, so power and the balance of power drive behaviour.", concepts: ["pl19.realism-ir"] },
    { id: "pl19-l04-f2", front: "The security dilemma", back: "One state's defensive arming makes others feel less secure, so they arm too and all end up less safe.", concepts: ["pl19.realism-ir"] },
    { id: "pl19-l04-f3", front: "The Melian dialogue's realist line (Thucydides)", back: "'The strong do what they can and the weak suffer what they must.'", concepts: ["pl19.realism-ir"] },
    { id: "pl19-l04-f4", front: "Liberalism in international relations: three channels to peace", back: "Interdependence through trade, international institutions, and democracy.", concepts: ["pl19.liberalism-ir"] },
    { id: "pl19-l04-f5", front: "When does the trade-brings-peace argument fail?", back: "Europe before 1914 was highly interdependent and still went to war: trade raises the cost of war but does not prevent it.", concepts: ["pl19.liberalism-ir"] },
    { id: "pl19-l04-f6", front: "Thucydides trap (Allison, 2017)", back: "A rising power threatening a ruling one creates fear that makes war likely; 12 of 16 cases in 500 years, by his count.", concepts: ["pl19.thucydides-trap"] },
    { id: "pl19-l04-f7", front: "Strongest objection to the Thucydides trap", back: "The cases and their coding are disputed, and the small sample cannot give a reliable probability.", concepts: ["pl19.thucydides-trap"] },
    { id: "pl19-l04-f8", front: "Soft power (Nye, 1990)", back: "Getting others to want what you want through attraction, not coercion or payment.", concepts: ["pl19.soft-power"] },
    { id: "pl19-l04-f9", front: "Kuwaiti example often cited as soft power", back: "Development aid through the Kuwait Fund for Arab Economic Development (since 1961) and regional mediation.", concepts: ["pl19.soft-power"] },
    { id: "pl19-l04-f10", front: "Mackinder's Heartland idea (1904)", back: "Whoever controls the interior of Eurasia could dominate the world; influential but later misused by Nazi-era Geopolitik.", concepts: ["pl19.geopolitics"] },
    { id: "pl19-l04-f11", front: "For your solar procurement, what is the realist risk of one dominant supplier country?", back: "Dependence gives that country leverage in a crisis; diversify suppliers and hold spares.", concepts: ["pl19.realism-ir", "pl19.geopolitics"] },
  ],
};

export default lesson;
