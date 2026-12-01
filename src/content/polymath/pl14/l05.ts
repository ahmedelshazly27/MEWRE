import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl14-l05",
  title: "The Gulf and Kuwait: from pearls to the oil state",
  summary:
    "Kuwait's story from the Bani Utbah settlement in the eighteenth century, through pearling and sea trade, the 1899 agreement with Britain, the discovery of oil at Burgan in 1938, independence in 1961 and the constitution of 1962, to the Iraqi invasion of 1990 and the liberation of 1991, with the rentier state as the idea that ties it together.",
  minutes: 35,
  takeaway:
    "Kuwait began as a merchant port that survived between empires by negotiation; oil turned it into a rich state that funds its citizens, and its constitution keeps an unusual balance between a ruling family and an elected assembly.",
  apply:
    "This week, ask an older relative one question about life in Kuwait before or just after oil (the sea, the old town, the 1950s, 1990). Write down three things they said and check one against this lesson.",
  objectives: [
    "You can tell the sequence from the Utbi settlement to the 1899 agreement, and explain why Mubarak signed it.",
    "You can explain how the pearl economy worked and why it collapsed, and how oil replaced it.",
    "You can describe the 1962 constitution's main balance and the rentier state idea, with its limits.",
    "You can explain the causes of the 1990 invasion and the sequence to liberation.",
  ],
  concepts: [
    { id: "pl14.utbi-settlement", name: "The Bani Utbah settlement", description: "Clans of the Bani Utbah (including the Al Sabah, Al Khalifa and Al Jalahma) migrated from central Arabia and settled at Kuwait in the early eighteenth century; Sabah I became the first ruler around the middle of the century (dates uncertain).", competency: "pl-history", related: ["pl14.pearling-economy", "pl14.agreement-1899"] },
    { id: "pl14.pearling-economy", name: "Pearling and sea trade", description: "Before oil, Kuwait lived from pearl diving, long-distance dhow trade with India, Basra and East Africa, and boat-building; the pearl trade collapsed in the 1930s with Japanese cultured pearls and the Great Depression.", competency: "pl-history", related: ["pl14.utbi-settlement", "pl14.rentier-state"] },
    { id: "pl14.agreement-1899", name: "The 1899 Anglo-Kuwaiti agreement", description: "On 23 January 1899 Sheikh Mubarak Al-Sabah agreed not to cede territory to, or receive agents of, any foreign power without British consent, in return for British protection; ended by the exchange of notes of 19 June 1961.", competency: "pl-history", related: ["pl14.utbi-settlement", "pl14.constitution-1962"] },
    { id: "pl14.rentier-state", name: "The rentier state", description: "A state that lives mainly on external rents (here, oil revenue) rather than taxing its citizens; theory (Mahdavy 1970; Beblawi and Luciani 1987) says it can buy consent through jobs and welfare, though Kuwait's parliament shows the limits of that idea.", competency: "pl-history", related: ["pl14.pearling-economy", "pl14.constitution-1962"] },
    { id: "pl14.constitution-1962", name: "The 1962 constitution", description: "Kuwait's constitution of 11 November 1962 creates a hereditary emirate in the descendants of Mubarak Al-Sabah together with an elected National Assembly of 50 members with real legislative and oversight powers.", competency: "pl-history", related: ["pl14.agreement-1899", "pl14.rentier-state"] },
    { id: "pl14.invasion-liberation", name: "Invasion and liberation (1990 to 1991)", description: "Iraq invaded Kuwait on 2 August 1990 after disputes over debt, oil prices and borders; a UN-authorised coalition liberated Kuwait on 26 February 1991; retreating Iraqi forces set hundreds of oil wells on fire.", competency: "pl-history", related: ["pl14.constitution-1962"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From a merchant port to a protected sheikhdom",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You work for the ministry that turns Kuwait's oil age into its next energy age. Knowing how Kuwait got here (a port that lived by the sea, a ruler who balanced empires, an oil discovery that changed everything, a constitution and an invasion that tested it) lets you explain your own country to foreign partners with accuracy and pride, and see your daily work as part of a longer story.`,
        },
        {
          kind: "timeline",
          title: "Kuwait: anchor dates",
          events: [
            { year: 1716, label: "Utub settle at Kuwait (commonly given)", detail: "Date uncertain; see the caution box." },
            { year: 1752, label: "Sabah I chosen as ruler (approx.)", detail: "Often given as about 1752 or 1756." },
            { year: 1899, label: "Agreement with Britain", detail: "Signed by Sheikh Mubarak, 23 January." },
            { year: 1938, label: "Oil discovered at Burgan", detail: "By the Kuwait Oil Company." },
            { year: 1946, label: "First oil export", detail: "30 June, under Sheikh Ahmad al-Jaber." },
            { year: 1961, label: "Independence", detail: "19 June: the 1899 agreement ends." },
            { year: 1962, label: "Constitution", detail: "Promulgated 11 November by Sheikh Abdullah al-Salim." },
            { year: 1990, label: "Iraqi invasion", detail: "2 August." },
            { year: 1991, label: "Liberation", detail: "26 February." },
          ],
          caption: "Anchors to keep: 1899, 1938, 1961, 1962, 1990, 1991.",
        },
        {
          kind: "md",
          md: md`### The world before: the Gulf in the eighteenth century

In the early 1700s the northern Gulf was a frontier of several powers. The **Ottomans** held **Basra**. **Persia** lay across the water. The eastern Arabian coast, including the land around Kuwait Bay, was dominated by the **Bani Khalid**, a powerful tribe ruling from **al-Hasa**; tradition says one of their chiefs built a small fort (kut) at the site, and **Kuwait** is the diminutive of kut, "the little fort". The **Portuguese** had been driven out of the Gulf in the seventeenth century; the **Dutch** and then the **British East India Company** traded there. Pearl banks ran along the whole Arabian shore.`,
        },
        {
          kind: "md",
          md: md`### Segment 1: the Utbi settlement and the first rulers

The **Bani Utbah** (al-Utub) were a group of clans, among them the **Al Sabah**, the **Al Khalifa** and the **Al Jalahma**, who, according to their own traditions, left central Arabia (Najd) in a time of drought and hardship, moved along the Gulf coast and settled at Kuwait, under the protection of the Bani Khalid, in the early eighteenth century. Around the middle of the century the community chose **Sabah bin Jaber** (Sabah I) as its leader. A well-known Kuwaiti tradition describes a division of roles: the Al Sabah in government, the Al Khalifa in trade, the Al Jalahma at sea.

In the **1760s** the Al Khalifa moved south to **Zubarah** in Qatar, and in **1783** they took **Bahrain**, where they still rule. Kuwait grew as a trading port. When Persia besieged and occupied **Basra** in **1775 to 1779**, much of Basra's trade moved to Kuwait, and for a time the British East India Company routed its desert mail through Kuwait. The town lived by the sea and by the caravans to Aleppo and Najd.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Uncertain dates and traditions in early Kuwaiti history",
          md: md`- **When the Utub settled.** About **1716** is commonly given, but sources vary, and some Kuwaiti publications use **1613** for the founding of the town. There is no contemporary document fixing either date.
- **When Sabah I became ruler.** Usually **about 1752**, sometimes **1756**; the earliest written references are later European and Arabic accounts.
- **The division of roles** between the three clans is a family and community tradition, not a documented agreement.
- **The East India Company's presence** in Kuwait in the 1770s and 1790s is recorded in British sources, but the details (dates, duration) differ between accounts.`,
        },
        {
          kind: "md",
          md: md`### Segment 2: pearls, dhows and merchants

Before oil, Kuwait had almost no farmland and little fresh water (drinking water was brought by boat from the Shatt al-Arab). It lived from the sea:
- **Pearling (al-ghaws):** each summer, for about four months, the fleet sailed to the pearl banks. Divers (**ghawwas**) went down on a weighted rope, held their breath, and were pulled up by the **saib**. The captain was the **nakhoda**; pearl merchants (**tawawish**) bought the pearls, which went to Bombay and on to Europe.
- **Long-distance trade:** Kuwaiti **boom** and **baghla** dhows carried dates from Basra to India and East Africa and brought back timber, spices, cloth and rice, sailing with the monsoon winds.
- **Boat-building:** Kuwait was known for its shipwrights.

The system rested on **credit and debt**: crews took advances from the nakhoda before the season and repaid from the catch; debts could pass from father to son. **Merchant families** financed the fleets and were the town's economic power, and the ruler depended on their customs duties and taxes. That dependence mattered politically (see the 1938 Majlis below).

**The collapse:** in the 1920s and 1930s **Japanese cultured pearls** (developed by **Kokichi Mikimoto** and others) and the **Great Depression** destroyed the market for natural pearls. Kuwait, Bahrain and Qatar faced severe hardship. Oil arrived just as the old economy failed.`,
        },
        {
          kind: "explain",
          prompt: "Why did the pre-oil ruler of Kuwait need to listen to the merchant families?",
          answer: "The ruler's income came largely from customs and taxes on trade and pearling, which the merchants financed and controlled. If they were unhappy they could withhold support or even move away, as some merchants did in a famous dispute in 1910 when they left for Bahrain. So the ruler's power was limited by his dependence on their money, which created a habit of consultation.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Mubarak Al-Sabah, and why did Britain care about Kuwait?",
          md: md`**Sheikh Mubarak Al-Sabah**, known as **Mubarak the Great**, ruled from **1896 to 1915**. He took power in 1896 in a violent succession in which his half-brothers, the ruler Muhammad and Jarrah, were killed.

**What was going on:** at the end of the nineteenth century, Kuwait was formally linked to the **Ottoman** province of Basra; the Ottomans wanted to tighten control. **Russia** and **Germany** were looking for a foothold on the Gulf, and Germany was planning the **Berlin to Baghdad railway**, for which Kuwait's bay was a possible terminus. **Britain** saw the Gulf as the sea route to **India**, its most valuable colony, and wanted no rival power there.

**Why it matters:** Mubarak needed a protector against Ottoman absorption and rivals in Arabia; Britain needed to keep other powers out. Each had what the other wanted.`,
        },
        {
          kind: "md",
          md: md`### Segment 3: the 1899 agreement

On **23 January 1899** Mubarak signed a secret agreement with Britain's political resident in the Gulf. Kuwait's ruler bound himself and his successors **not to cede, sell or lease any territory** and **not to receive the agent of any foreign power** without British consent. In return Britain promised its good offices and, in practice, protection, with a payment to the ruler.

What it did and did not do:
- It made Kuwait a **British protected state**, like Bahrain, Qatar and the Trucial States (today's UAE). Britain ran Kuwait's **foreign relations**; the ruler kept **internal government**.
- It did **not** make Kuwait a colony: there was no British administration of daily life.
- Kuwait's legal status stayed ambiguous until the First World War. An **Anglo-Ottoman convention** of **1913** recognised Kuwait as an autonomous district of the Ottoman Empire, but it was never ratified; when war came in 1914, Britain recognised Kuwait as independent under British protection.

The 1899 agreement lasted until **19 June 1961**, when an exchange of notes ended it and Kuwait became fully independent.`,
        },
        {
          kind: "explain",
          prompt: "Why was the 1899 agreement a good bargain for a small port in Mubarak's position, and what did it cost?",
          answer: "Kuwait was tiny between the Ottomans, ambitious Arabian rivals and European powers; British protection made it too costly for any of them to absorb it, which secured the ruler and his successors. The cost was sovereignty over foreign affairs: Kuwait could not make its own treaties or receive foreign agents for six decades, and later border decisions (such as at Uqair in 1922) were made largely by Britain.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Oil, independence, constitution and invasion",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 4: from Uqair to Burgan

The early twentieth century tested Kuwait's borders. In **1920**, fighters of the **Ikhwan**, a militant movement allied to Ibn Saud of Najd, attacked **al-Jahra**; Kuwaiti defenders under **Sheikh Salim al-Mubarak** held the **Red Fort** (al-Qasr al-Ahmar), and the town built its third wall. At the **Uqair conference** of **1922**, the British High Commissioner in Iraq, **Sir Percy Cox**, drew the borders between Najd, Iraq and Kuwait; Kuwait lost a large area it had claimed, and a **Neutral Zone** was created with Najd.

In **1934** **Sheikh Ahmad al-Jaber** (ruled 1921 to 1950) granted an oil concession to the **Kuwait Oil Company**, owned equally by the **Anglo-Persian Oil Company** (later BP) and the American **Gulf Oil**. In **1938** the company struck oil at **Burgan**, which proved to be one of the largest oil fields in the world. The **Second World War** delayed production; the first cargo of crude was exported on **30 June 1946**.

Bahrain had found oil in **1932** and Saudi Arabia found it at Dammam in **1938**, the same year as Burgan: within a decade, the Gulf moved from pearls to petroleum.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Numbers to check before quoting",
          md: md`- How much territory Kuwait "lost" at Uqair is often given as about two-thirds of what it claimed; the figure depends on which claimed border you start from.
- Burgan is commonly called the world's second-largest oil field after Saudi Arabia's Ghawar; rankings depend on whether you count reserves or production and on disputed reserve figures.
- The 1938 strike is dated to late February 1938 in most accounts; check the exact day before using it.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the 1938 Majlis?",
          md: md`In **1938**, at the moment oil was found, a group of Kuwaiti **merchants** and notables, influenced by reform ideas from Iraq and the wider Arab world and hit hard by the pearl collapse, pressed Sheikh Ahmad al-Jaber to accept an elected **Legislative Council** (al-Majlis al-Tashri'i). Elected by a small number of leading families, it drafted a basic law and tried to take control of finances, including the expected oil revenue. Within months it clashed with the ruler and was dissolved (late 1938 to early 1939).

**Why it matters:** it shows that the idea of shared government was older than the 1962 constitution, and that the merchants' political power was tied to their money, which oil was about to make less important. The details of its membership and its end are told differently in different sources.`,
        },
        {
          kind: "md",
          md: md`### Segment 5: the oil state, independence and the constitution

Oil revenue grew enormously in the **1950s**. Under **Sheikh Abdullah al-Salim** (ruled **1950 to 1965**) the state built modern Kuwait: free schools and hospitals, housing, a large public payroll, roads, desalination and power plants, and land purchases that transferred wealth to citizens. In **1953** Kuwait set up an investment office in London, often described as the **world's first sovereign wealth fund**; the **Kuwait Fund for Arab Economic Development** followed in **1961**, and the **Reserve Fund for Future Generations** in **1976**.

**Independence** came on **19 June 1961**. Within days, Iraq's ruler **Abd al-Karim Qasim** claimed Kuwait as part of Iraq; British troops came at Kuwait's request and were soon replaced by an **Arab League** force. Kuwait joined the **United Nations** in **1963**, and Iraq recognised Kuwait's independence later that year.

An elected **Constituent Assembly** drafted the **constitution**, promulgated on **11 November 1962**. Its core balance:
- Kuwait is a **hereditary emirate** in the descendants of **Mubarak Al-Sabah**; the Amir appoints the prime minister and ministers.
- A **National Assembly** of **50 elected members** (plus ministers sitting ex officio) passes laws, approves the budget and can question ministers and vote no confidence in them.
- Islam is the state religion and the **Islamic Sharia is "a main source"** of legislation (Article 2).

This makes Kuwait's parliament one of the strongest elected bodies in the Gulf. It has also been suspended more than once (**1976 to 1981** and **1986 to 1992**), and in **May 2024** the Amir dissolved the Assembly and suspended some articles of the constitution for up to four years. Women gained the right to vote and stand for election in **2005**; the first four women MPs were elected in **2009**.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "The idea: what is a rentier state?",
          md: md`**Statement:** a **rentier state** lives mainly on **external rents** (here oil revenue paid by foreigners) rather than on taxing its own people, and distributes that wealth through jobs, subsidies and services.

**Origin:** the economist **Hossein Mahdavy** (writing on Iran, **1970**), developed by **Hazem Beblawi** and **Giacomo Luciani** (**1987**). Its famous slogan reverses the American revolutionary cry: "no taxation, so no representation".

**Mechanism:** if the state does not need taxes, it does not need to bargain with taxpayers; it can buy loyalty with welfare.

**Evidence:** mixed. It fits some facts (large public employment, low taxes). But **Jill Crystal** (1990) showed in Kuwait that oil changed the bargain rather than ending politics: the ruling family freed itself from dependence on the merchants, who traded formal power for economic privileges, while new groups pressed for participation. Kuwait's active parliament is a standing objection to the strong version of the theory.`,
        },
        {
          kind: "md",
          md: md`### Segment 6: invasion and liberation, 1990 to 1991

**The world before:** Iraq under **Saddam Hussein** had fought an eight-year war with Iran (**1980 to 1988**), financed partly by loans from Gulf states including Kuwait. Iraq emerged with huge debts. Oil prices were low; Saddam accused Kuwait and the UAE of producing above their OPEC quotas, accused Kuwait of taking oil from the shared **Rumaila** field, and demanded debt forgiveness and money. Talks failed.

**The invasion:** on **2 August 1990** Iraqi forces invaded and occupied Kuwait within hours. **Sheikh Fahad al-Ahmad**, brother of the Amir, was killed defending **Dasman Palace**. The Amir **Sheikh Jaber al-Ahmad** and the government went into exile in Saudi Arabia (at **Taif**). Iraq declared Kuwait annexed later in August. Kuwaitis inside the country organised resistance; many were killed, detained or taken to Iraq.

**The response:** the **UN Security Council** condemned the invasion the same day (**Resolution 660**), imposed sanctions (661), and in November authorised force if Iraq did not leave by **15 January 1991** (**Resolution 678**). A coalition led by the **United States**, with Saudi Arabia, Britain, Egypt, Syria, France and many others, began an air campaign on **17 January 1991** and a ground offensive on **24 February**. Kuwait City was liberated on **26 February 1991**, now **Liberation Day**. In October 1990, at a popular conference in **Jeddah**, the government and Kuwaiti public figures had reaffirmed the **1962 constitution**; elections were held in **1992**.

**The cost:** retreating Iraqi forces set **more than 600 oil wells** on fire; the last was extinguished in **November 1991**. Hundreds of Kuwaitis were missing; the fate of many was established only years later.`,
        },
        {
          kind: "flow",
          title: "From the Iran-Iraq war to liberation",
          steps: [
            { label: "Iran-Iraq war (1980 to 1988)", detail: "Iraq ends the war with heavy debts, including to Gulf states" },
            { label: "Oil and money dispute (1990)", detail: "Low prices; accusations over quotas, Rumaila and debts" },
            { label: "Invasion (2 Aug 1990)", detail: "Occupation and declared annexation" },
            { label: "UN and coalition", detail: "Resolutions 660 and 678; air war 17 Jan 1991" },
            { label: "Liberation (26 Feb 1991)", detail: "Followed by oil fires, reconstruction and the return of parliament" },
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl14-l05-p1",
            type: "order",
            prompt: "Order these events in Kuwait's history, oldest first.",
            items: ["The agreement with Britain signed by Mubarak", "Oil discovered at Burgan", "First crude oil export", "Independence", "Constitution promulgated", "Iraqi invasion"],
            explanation: md`1899, 1938, 1946, 1961, 1962, 1990.`,
            concepts: ["pl14.agreement-1899", "pl14.rentier-state", "pl14.constitution-1962", "pl14.invasion-liberation"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Telling Kuwait's story well",
      blocks: [
        {
          kind: "md",
          md: md`### Example, your-world example and non-example

| | |
|---|---|
| **Canonical example** | Mubarak's 1899 agreement: a small state trading control of foreign affairs for security between larger powers. |
| **From your world** | The rentier bargain is visible at MEWRE: electricity and water sold far below cost, a large public payroll, and a budget that moves with the oil price. Every renewable project you run is also a step in changing that bargain (saving fuel that could be exported, and possibly shifting subsidies). Handle that point carefully in official settings. |
| **Non-example** | "Kuwait was created by the British." It sounds like a historical summary but it is wrong: the town and its ruling family were there for more than 150 years before 1899; Britain protected and later fixed borders, it did not found the community. |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes in talking about Kuwait's history",
          md: md`- **Exact founding dates as fact.** Say "the early eighteenth century, traditionally about 1716".
- **"Colony."** Kuwait was a British protected state, not a colony.
- **"The constitution came from oil wealth."** It also grew from older traditions of consultation, the 1921 and 1938 councils, and the merchants' role.
- **Taking sides in current politics** in a professional setting. Describe the constitutional balance and recent events factually.
- **Inventing numbers** about the invasion (deaths, missing, damage). Use figures only from a source you can name.`,
        },
        {
          kind: "scenario",
          scenario: "pl14-s1",
        },
        {
          kind: "question",
          question: {
            id: "pl14-l05-p2",
            type: "short",
            prompt: md`A delegation from a European energy company visits your department. Over lunch, their head asks: "Tell me the story of Kuwait in two minutes." Write your answer (about 200 to 250 words). Cover the origins, the sea economy, 1899, oil, independence and the constitution, and 1990 to 1991, and end with a link to your work.`,
            rubric: [
              "Origins: the Bani Utbah settlement in the eighteenth century, with an appropriately hedged date, and the Al Sabah.",
              "Sea economy: pearling and dhow trade, and why it collapsed.",
              "1899: protection agreement with Britain, foreign affairs only, not a colony.",
              "Oil: Burgan 1938, export 1946, the welfare state that followed.",
              "Independence 1961 and the 1962 constitution with an elected assembly.",
              "1990 invasion and 1991 liberation stated accurately and calmly.",
              "Ends with a link to the energy transition or his work.",
            ],
            modelAnswer: md`"Kuwait began as a merchant port. In the early eighteenth century, clans called the Bani Utbah came from central Arabia and settled on this bay; around the middle of that century they chose the Al Sabah to lead, and the family has ruled since. For two centuries we lived from the sea: pearl diving in summer, and dhows sailing to India and East Africa. In 1899, squeezed between the Ottomans and other powers, Sheikh Mubarak signed an agreement giving Britain control of our foreign relations in return for protection; it was a protectorate, not a colony. Then the pearl market collapsed in the 1930s, just as oil was found at Burgan in 1938, one of the largest fields in the world. Exports began in 1946, and oil money built free schools, hospitals and housing. We became independent in 1961, and in 1962 adopted a constitution with an elected parliament that is still one of the strongest in the Gulf. In 1990 Iraq invaded; a UN-backed coalition liberated Kuwait in February 1991, and the retreating army set hundreds of wells on fire. So our whole modern history runs on oil, and that is why my job matters to me: building the energy system that comes after it."`,
            explanation: md`A strong answer is chronological, hedges the early dates, corrects the colony myth, and ends with a personal link.`,
            concepts: ["pl14.utbi-settlement", "pl14.pearling-economy", "pl14.agreement-1899", "pl14.constitution-1962", "pl14.invasion-liberation"],
            difficulty: 2,
          },
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl14" }, caption: "How the ideas and periods of this module connect." },
        { kind: "sources", refs: ["pl14-r8", "pl14-r9", "pl14-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl14-s1",
      title: "The investor's throwaway line",
      context: md`Illustrative. At a dinner for a renewable energy conference in Kuwait City, a foreign investor seated next to you says cheerfully: "Of course, Kuwait is really a British invention plus an oil well, isn't it?" Others at the table look at you.`,
      start: "n1",
      concepts: ["pl14.utbi-settlement", "pl14.agreement-1899", "pl14.rentier-state"],
      nodes: {
        n1: {
          md: md`The investor is friendly, not hostile. You want to correct him without spoiling the dinner or a possible partnership.`,
          choices: [
            { text: "Laugh and change the subject.", next: "n2", score: 3, feedback: "Polite, but the myth stands and the others at the table heard it go unanswered." },
            { text: "\"Ha, that's a common view, but the town is older: our ruling family was chosen in the mid-1700s, and we were a trading port for 150 years before Britain signed a protection agreement in 1899. Oil came in 1938. Britain handled our foreign affairs; it never ran the country.\"", next: "n3", score: 10, feedback: "Warm, factual, with dates hedged where appropriate, and it opens a conversation rather than a fight." },
            { text: "\"That's an offensive colonial attitude.\"", next: "n4", score: 2, feedback: "The point may be fair, but the accusation ends the conversation and may cost you the relationship." },
          ],
        },
        n2: {
          md: md`Later the investor says: "So the oil is basically all there is, right? Nobody pays tax, so nobody cares about politics."`,
          choices: [
            { text: "Agree; it is the rentier state.", score: 2, feedback: "That repeats the strong version of the theory, which Kuwait's active parliament contradicts." },
            { text: "\"There is a theory like that, the rentier state, but Kuwait is a counter-example: we have had an elected parliament with real powers since 1963, and merchants pressed for one as early as 1938.\"", score: 9, feedback: "Good recovery: you name the idea and its limit with a fact." },
          ],
        },
        n3: {
          md: md`The investor is interested: "Fascinating. And the oil money, does it mean no politics? No taxation, no representation?"`,
          choices: [
            { text: "\"That's the rentier state theory, and it explains some things, like our large public sector. But Kuwait's parliament, with real oversight since 1963, shows its limits. Oil changed the bargain between the rulers and the merchants rather than ending politics.\"", score: 10, feedback: "Accurate, balanced, and it shows the polymath's habit of naming an idea and its limits." },
            { text: "\"Politics is complicated here; I'd rather not talk about it.\"", score: 5, feedback: "Acceptable caution in a professional setting, but you could have given the historical point without taking sides on current politics." },
          ],
        },
        n4: {
          md: md`The table goes quiet. The investor apologises stiffly and talks to someone else for the rest of the evening.`,
          choices: [
            { text: "Later, find him and explain the history in a friendly way.", score: 6, feedback: "A good repair: the facts persuade better than the accusation did." },
            { text: "Leave it.", score: 2, feedback: "The relationship and the chance to correct the record are both lost." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "pl14-l05-q1",
      type: "mcq",
      prompt: "What did Sheikh Mubarak agree to in the 1899 agreement with Britain?",
      options: [
        "To make Kuwait a British colony with a British governor",
        "Not to cede territory to, or receive agents of, any foreign power without British consent, in return for protection",
        "To give Britain an oil concession",
        "To join the Ottoman province of Basra",
      ],
      answer: 1,
      explanation: md`Britain controlled foreign relations; the ruler kept internal government. Oil concessions came in 1934.`,
      concepts: ["pl14.agreement-1899"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl14-l05-q2",
      type: "multi",
      prompt: "Why did the pearl economy of the Gulf collapse in the 1930s? (Select all that apply.)",
      options: ["Japanese cultured pearls", "The Great Depression reduced demand for luxury goods", "The discovery of oil destroyed the pearl banks", "The 1899 agreement banned pearling"],
      answer: [0, 1],
      explanation: md`Cultured pearls and the Depression. Oil came as the pearl trade was already collapsing; it did not cause it.`,
      concepts: ["pl14.pearling-economy"],
      difficulty: 1,
    },
    {
      id: "pl14-l05-q3",
      type: "mcq",
      prompt: "Which statement best describes the balance in Kuwait's 1962 constitution?",
      options: [
        "An absolute monarchy with an appointed advisory council",
        "A hereditary emirate in the descendants of Mubarak Al-Sabah together with an elected National Assembly of 50 members with legislative and oversight powers",
        "A republic with an elected president",
        "A British-drafted constitution imposed in 1899",
      ],
      answer: 1,
      explanation: md`Hereditary rule plus a strong elected assembly, drafted by an elected Constituent Assembly after independence.`,
      concepts: ["pl14.constitution-1962"],
      difficulty: 1,
    },
    {
      id: "pl14-l05-q4",
      type: "mcq",
      prompt: "What is the strongest objection, using Kuwait, to the strong version of the rentier state theory?",
      options: [
        "Kuwait has no oil",
        "Kuwait has had an active elected parliament with real oversight powers, so oil wealth did not end political participation",
        "Kuwait taxes its citizens heavily",
        "The theory was invented in Kuwait",
      ],
      answer: 1,
      explanation: md`Jill Crystal's study showed oil changed the bargain (rulers less dependent on merchants) rather than abolishing politics.`,
      concepts: ["pl14.rentier-state"],
      difficulty: 2,
    },
    {
      id: "pl14-l05-q5",
      type: "multi",
      prompt: "Which were among Iraq's stated grievances against Kuwait in 1990? (Select all that apply.)",
      options: [
        "Kuwait's oil production above its OPEC quota, keeping prices low",
        "Oil taken from the shared Rumaila field",
        "Demands that Kuwait forgive Iraq's war debts",
        "Kuwait's alliance with Iran in the 1980s",
      ],
      answer: [0, 1, 2],
      explanation: md`Kuwait lent to Iraq during the Iran-Iraq war; it was not allied with Iran. The other three were Iraq's stated complaints.`,
      concepts: ["pl14.invasion-liberation"],
      difficulty: 2,
    },
    {
      id: "pl14-l05-q6",
      type: "mcq",
      prompt: "Counterfactual: if the pearl trade had collapsed in the 1930s but no oil had been found, what is the most likely consequence for Kuwait?",
      options: [
        "Nothing would have changed",
        "A much poorer, smaller trading town, with emigration and continued dependence on merchants and on British protection",
        "Kuwait would have become an industrial power",
        "Kuwait would have been founded later",
      ],
      answer: 1,
      explanation: md`Without oil the sea economy had no replacement; the 1930s hardship would have continued. Counterfactuals show which cause did the work: oil, not the 1899 agreement, made the modern state rich.`,
      concepts: ["pl14.pearling-economy", "pl14.rentier-state"],
      difficulty: 3,
    },
    {
      id: "pl14-l05-q7",
      type: "mcq",
      prompt: "When was Kuwait liberated, and what is the day called?",
      options: ["2 August 1990, National Day", "26 February 1991, Liberation Day", "19 June 1961, Independence Day", "17 January 1991, Liberation Day"],
      answer: 1,
      explanation: md`2 August 1990 was the invasion; 17 January 1991 the start of the air campaign; 26 February 1991 the liberation of Kuwait City.`,
      concepts: ["pl14.invasion-liberation"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl14-l05-f1", front: "Who were the Bani Utbah?", back: "A group of clans from central Arabia (including the Al Sabah, Al Khalifa and Al Jalahma) who settled at Kuwait in the early eighteenth century.", concepts: ["pl14.utbi-settlement"] },
    { id: "pl14-l05-f2", front: "Where does the name Kuwait come from?", back: "The diminutive of kut (fort): 'the little fort'.", concepts: ["pl14.utbi-settlement"] },
    { id: "pl14-l05-f3", front: "Why was the pre-oil ruler of Kuwait dependent on the merchants?", back: "His revenue came from customs and taxes on the trade and pearling the merchants financed.", concepts: ["pl14.pearling-economy"] },
    { id: "pl14-l05-f4", front: "Why did the Gulf pearl trade collapse in the 1930s?", back: "Japanese cultured pearls plus the Great Depression.", concepts: ["pl14.pearling-economy"] },
    { id: "pl14-l05-f5", front: "Why did Sheikh Mubarak sign the 1899 agreement with Britain?", back: "To secure protection against Ottoman absorption and regional rivals, in exchange for British control of foreign relations.", concepts: ["pl14.agreement-1899"] },
    { id: "pl14-l05-f6", front: "Was Kuwait a British colony?", back: "No: a British protected state (1899 to 1961). Britain ran foreign affairs; the ruler governed internally.", concepts: ["pl14.agreement-1899"] },
    { id: "pl14-l05-f7", front: "Anchor dates for Kuwait's oil", back: "Discovered at Burgan in 1938; first export in 1946.", concepts: ["pl14.rentier-state"] },
    { id: "pl14-l05-f8", front: "Rentier state: definition", back: "A state living mainly on external rents (such as oil) rather than taxing its citizens, and distributing wealth through jobs and welfare.", concepts: ["pl14.rentier-state"] },
    { id: "pl14-l05-f9", front: "When does the rentier state theory fail, using Kuwait as the example?", back: "When politics persists anyway: Kuwait's elected parliament has real powers despite oil wealth.", concepts: ["pl14.rentier-state"] },
    { id: "pl14-l05-f10", front: "The 1962 constitution's core balance", back: "Hereditary emirate in Mubarak Al-Sabah's descendants plus an elected 50-member National Assembly with legislative and oversight powers.", concepts: ["pl14.constitution-1962"] },
    { id: "pl14-l05-f11", front: "What led Iraq to invade Kuwait in 1990? (the root cause)", back: "Debts from the 1980 to 1988 war with Iran, combined with low oil prices.", concepts: ["pl14.invasion-liberation"] },
    { id: "pl14-l05-f12", front: "At MEWRE, where do you see the rentier bargain every day?", back: "Electricity and water priced far below cost, a large public payroll, and budgets that move with the oil price.", concepts: ["pl14.rentier-state"] },
  ],
};

export default lesson;
