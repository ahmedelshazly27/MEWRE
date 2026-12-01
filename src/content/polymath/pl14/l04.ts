import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl14-l04",
  title: "The Ottomans, the question of decline and the Nahda (1300 to 1924)",
  summary:
    "Six centuries in one lesson: the rise of the Ottoman Empire to Constantinople, Cairo and Baghdad; why historians now question the story of 'decline'; the reforms of the nineteenth century as defensive modernisation; the printing question; and the Nahda, the Arab cultural awakening that asked how to be modern and authentic at once.",
  minutes: 35,
  takeaway:
    "The Ottoman Empire did not simply decline: it adapted for centuries, then fell behind a faster Europe; the reforms and the Nahda were attempts to catch up without losing identity, a question still open today.",
  apply:
    "In one conversation this week where someone says an organisation or country is 'in decline', ask: declining compared with what, and measured how? Note whether the answer changes the discussion.",
  objectives: [
    "You can tell the main arc of Ottoman history with four anchor dates (1453, 1517, 1683, 1924).",
    "You can explain why historians criticise the simple 'decline' story and distinguish relative from absolute decline.",
    "You can explain defensive modernisation using Muhammad Ali's Egypt and the Tanzimat, including its costs.",
    "You can name three figures of the Nahda and the central question they shared.",
  ],
  concepts: [
    { id: "pl14.ottoman-rise", name: "The Ottoman Empire", description: "A Turkish Muslim dynasty founded by Osman around 1300 in Anatolia that took Constantinople (1453), the Arab lands and the holy cities (1516 to 1517), and ruled much of the Middle East until the First World War; abolished in 1922 to 1924.", competency: "pl-history", related: ["pl14.decline-thesis", "pl14.defensive-modernisation"] },
    { id: "pl14.decline-thesis", name: "The 'Ottoman decline' debate", description: "The older view that the empire declined steadily after Suleiman (died 1566); historians now stress transformation and adaptation, and distinguish relative decline (falling behind Europe) from absolute decline.", competency: "pl-history", related: ["pl14.ottoman-rise", "pl14.decline-myth"] },
    { id: "pl14.defensive-modernisation", name: "Defensive modernisation", description: "Reform from above to copy European armies, administration and education in order to survive European pressure: Muhammad Ali's Egypt (from 1805) and the Ottoman Tanzimat (1839 to 1876); it strengthened states but often brought debt and foreign control.", competency: "pl-history", related: ["pl14.decline-thesis", "pl14.nahda"] },
    { id: "pl14.printing-question", name: "The printing question", description: "Muslim printing in Arabic script began in the Ottoman Empire only with Ibrahim Muteferrika's press (1727), centuries after Gutenberg; the causes (calligraphy, cost, religious caution, demand) are debated, and the story of a total ban is oversimplified.", competency: "pl-history", related: ["pl14.decline-thesis", "pl14.nahda"] },
    { id: "pl14.nahda", name: "The Nahda", description: "The Arab cultural and intellectual awakening of the nineteenth and early twentieth centuries, centred in Cairo and Beirut: new presses, newspapers, translation, Arabic literary renewal, and debates on reform, Islam, nation and women.", competency: "pl-history", related: ["pl14.defensive-modernisation", "pl14.printing-question"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Six centuries of the Ottomans",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`For four hundred years most of the Arab world, including Basra next door, was Ottoman. The questions of this lesson are the questions of every reform you work on: how does an old institution respond when a faster competitor appears? Copy, resist, or adapt? And the Nahda's question, how to be modern without ceasing to be yourself, is a conversation you will have in Kuwait for the rest of your life.`,
        },
        {
          kind: "timeline",
          title: "The Ottoman arc",
          events: [
            { year: 1299, label: "Osman's beylik (traditional date)", detail: "A small frontier principality in north-west Anatolia." },
            { year: 1453, label: "Constantinople taken", detail: "Mehmed II ends the Byzantine Empire; the city becomes Istanbul." },
            { year: 1517, label: "Egypt and the holy cities", detail: "Selim I defeats the Mamluks (1516 to 1517); Syria, Egypt and the Hijaz become Ottoman." },
            { year: 1534, label: "Baghdad taken", detail: "Under Suleiman (ruled 1520 to 1566); Basra follows in the 1540s." },
            { year: 1683, label: "Failed siege of Vienna", detail: "Followed by the first major loss of territory (Karlowitz, 1699)." },
            { year: 1798, label: "Napoleon invades Egypt", detail: "A shock that showed the military gap with Europe." },
            { year: 1839, label: "Tanzimat reforms begin", detail: "Edict of Gulhane; reforms run to the constitution of 1876." },
            { year: 1924, label: "Caliphate abolished", detail: "By the Turkish Republic, after defeat in the First World War." },
          ],
        },
        {
          kind: "md",
          md: md`### Segment 1: from frontier principality to world empire

Around **1300**, **Osman**, leader of one of many small Turkish Muslim principalities in Anatolia, began raiding and expanding on the edge of a weak Byzantium. His descendants, the **Ottomans** (Osmanli), crossed into the Balkans and in **1453**, under **Mehmed II**, took **Constantinople** with large cannon, ending the thousand-year Byzantine Empire.

In **1516 to 1517**, **Selim I** defeated the **Mamluks**, the military rulers of Egypt and Syria, and became protector of **Mecca and Medina**. The Ottoman sultans increasingly used the title of caliph. Under **Suleiman** (1520 to 1566), called "the Magnificent" in Europe and **al-Qanuni** ("the lawgiver") by Ottomans and Arabs, the empire took **Baghdad** (1534), besieged Vienna (1529) and ruled from Hungary to Yemen and from Algeria to Iraq.

**How it worked:** a professional army (the **Janissaries**, recruited in early centuries from Christian boys through the **devshirme** levy), land grants for cavalry in return for service, tax farms, and broad self-government for religious communities, which kept their own courts for family law. The Ottomans also faced the Portuguese in the Indian Ocean and the Gulf, and the Shia **Safavid** empire of Iran to the east, with Iraq as the contested ground.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Mamluks and the Safavids?",
          md: md`**The Mamluks** ruled Egypt and Syria from **1250 to 1517**. They were a military elite of slave origin (mamluk means "owned"), mostly Turkic and later Circassian boys bought, trained as soldiers and freed. They defeated the Mongols at **Ain Jalut** in Palestine (1260) and kept a line of Abbasid caliphs in Cairo as a symbol.

**The Safavids** ruled Iran from **1501 to 1736** and made Twelver Shi'ism the state religion, which is why Iran is mostly Shia today. Ottoman-Safavid wars over eastern Anatolia and Iraq lasted more than a century; **Baghdad** changed hands several times.

**Why it matters:** the Arab lands were ruled by these Turkish and Persian dynasties, and the Ottoman-Safavid border helped fix the Sunni-Shia map of the region.`,
        },
        {
          kind: "md",
          md: md`### Segment 2: did the Ottomans "decline"?

The traditional story: after Suleiman the empire **declined** steadily: weak sultans, harem intrigue, corrupt Janissaries, until it became "the sick man of Europe" in the nineteenth century. Since the 1970s, historians of the Ottoman Empire have criticised this story strongly:
- An empire that lasted **more than 350 years after Suleiman** was not simply dying; it **transformed**: power moved from the sultan to households, officials and provincial notables; tax farming spread; the army was rebuilt more than once. The historian **Baki Tezcan** calls the seventeenth- and eighteenth-century state "the Second Ottoman Empire".
- The "decline" story was partly written by Ottoman advice writers who wanted reforms, and by Europeans who wanted a weak Turkey.
- What is not in doubt is **relative decline**: from about 1700, Europe's states, armies, finances and economies grew faster, through the scientific, financial and industrial revolutions. The Ottomans lost wars to Austria and **Russia** (for example the treaty of **Kucuk Kaynarca**, 1774) and, in the nineteenth century, lost Greece, Egypt (in practice), the Balkans and North Africa.

**The useful distinction:** absolute decline means getting worse than you were; relative decline means others are getting better faster. Most of the Ottoman story after 1700 is the second.`,
        },
        {
          kind: "explain",
          prompt: "Why is 'relative decline' a better description of the eighteenth-century Ottoman Empire than 'decline'?",
          answer: "The empire was still functioning, collecting taxes, governing large territories and reforming parts of its army, so in many respects it was not getting worse than before. What changed was its position: European states were growing richer and militarily stronger much faster. The gap, not a collapse, explains the lost wars.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Reform from above, and the awakening",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 3: defensive modernisation

In **1798** **Napoleon** invaded Egypt with a modern army, a printing press and a team of scholars. His army defeated Egypt's Mamluk cavalry at the Battle of the Pyramids. The French left in 1801, but the shock was lasting.

**Muhammad Ali**, an Ottoman officer of Albanian origin, took power in Egypt in **1805** and ruled until 1848. He built a conscript army on European lines, factories, schools of medicine and engineering, a printing press at Bulaq, and sent student missions to France. In Istanbul, the sultans did the same: **Mahmud II** destroyed the Janissaries in **1826**, and the **Tanzimat** ("reorganisation") began in **1839**, promising equality of subjects before the law, regular taxation and conscription. It led to the first Ottoman **constitution and parliament** in **1876**, which Sultan **Abdulhamid II** suspended in 1878.

Historians call this **defensive modernisation**: copy the methods of a stronger rival to survive it. It worked in part (stronger states, new elites, schools), but it was expensive. Both Egypt and the Ottoman state borrowed heavily from European banks; the Ottomans defaulted in **1875** and had to accept a European-run **Public Debt Administration** (1881); Egypt's debts led to **British occupation in 1882**.`,
        },
        {
          kind: "flow",
          title: "The defensive modernisation trap",
          steps: [
            { label: "Military shock", detail: "Defeat by a stronger European power (1774, 1798)" },
            { label: "Reform from above", detail: "New army, schools, administration on European lines" },
            { label: "Costs exceed revenue", detail: "Armies and infrastructure are expensive; tax base grows slowly" },
            { label: "Foreign borrowing", detail: "Loans from European banks at high cost" },
            { label: "Default and control", detail: "Ottoman debt administration (1881); British occupation of Egypt (1882)" },
          ],
          caption: "The reforms were not foolish; they were a race against time that the reformers did not control.",
        },
        {
          kind: "md",
          md: md`### Segment 4: the printing question

Gutenberg's press appeared in Europe around **1450**. In the Ottoman Empire, Jewish printers in Istanbul printed books in Hebrew from the 1490s, and Armenian and Greek presses followed. But the first press run by a Muslim to print books in **Ottoman Turkish in Arabic script** was **Ibrahim Muteferrika**'s, licensed in **1727**; it printed only a few dozen titles.

Why so late? The popular answer is "the sultan banned printing". Historians find the evidence for a strict, long ban weak and point to several causes together: the **prestige and skill of calligraphers** and copyists; the **technical difficulty** of printing connected Arabic letters well; religious caution about printing the Qur'an; and, perhaps most important, **limited demand**: a manuscript system that already supplied the small reading elite. Large-scale Arabic printing came only in the nineteenth century (Bulaq in Cairo from 1820s, presses in Beirut and Istanbul).`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Handle the printing story carefully",
          md: md`Claims that printing was "banned for 300 years on pain of death" circulate widely but rest on thin and late evidence. How much the delay mattered for Ottoman science and economy is also debated: literacy was low in most of Europe too until the nineteenth century. Say "Muslim printing in Arabic script started late, for several reasons historians still debate", not "the clerics banned the press".`,
        },
        {
          kind: "explain",
          prompt: "Why can 'limited demand' explain late printing better than a ban?",
          answer: "A technology spreads when it is cheaper or better for enough users. If manuscripts already met the needs of a small reading elite, calligraphers had high status, and printing Arabic script well was difficult and costly, there was little profit or prestige in printing, ban or no ban. When schools, newspapers and a larger reading public appeared in the nineteenth century, printing spread quickly.",
        },
        {
          kind: "md",
          md: md`### Segment 5: the Nahda

**Nahda** means "rising" or "awakening". It names the Arab cultural renewal from the mid-nineteenth century to the early twentieth, centred in **Cairo** and **Beirut**. Its tools were presses, newspapers, schools, translation and a renewed, simpler written Arabic. Three figures to know, each with one idea:

| Figure | Who and when | One idea to remember |
|---|---|---|
| **Rifa'a al-Tahtawi** | 1801 to 1873; Egyptian scholar of al-Azhar, imam to Muhammad Ali's student mission in Paris (1826 to 1831) | His book on Paris (1834) described French laws, science and customs for Arab readers: learn from Europe what is useful |
| **Butrus al-Bustani** | 1819 to 1883; Lebanese Christian scholar | An Arabic dictionary and the first modern Arabic encyclopaedia; Arabic as a shared language of a modern culture across religions |
| **Muhammad Abduh** | 1849 to 1905; Egyptian scholar, later Mufti of Egypt | Islamic modernism: Islam, properly understood through reason, is compatible with modern science; reform education and law from within |

The shared question was how to be **modern and authentic at once** (in later Arabic debate, **al-asala wa al-mu'asara**). Answers ranged from Islamic reform (Abduh, and his teacher **Jamal al-Din al-Afghani**, who called for Muslim unity against European empire) to secular and national ideas, and to early arguments for women's education (**Qasim Amin**, *Tahrir al-Mar'a*, 1899).

In **1930** the Lebanese writer **Shakib Arslan** published a book whose title still captures the mood: *Why Did the Muslims Fall Behind While Others Advanced?*`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "How did the empire end?",
          md: md`In **1908** a group of reforming officers, the **Young Turks**, forced the sultan to restore the constitution. In **1914** the empire entered the **First World War** on the side of Germany. In **1916** **Sharif Hussein** of Mecca launched the **Arab Revolt** with British support. After defeat in 1918, the Arab provinces were divided into British and French mandates (Iraq, Syria, Lebanon, Palestine, Transjordan). In Anatolia, **Mustafa Kemal** (Ataturk) led a war of independence; the sultanate was abolished in **1922**, the **Republic of Turkey** declared in **1923** and the **caliphate abolished in 1924**. The full story of the war and the mandates is in the module on the modern world (pl13).`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using these ideas wisely",
      blocks: [
        {
          kind: "md",
          md: md`### Example, your-world example and non-example

| | |
|---|---|
| **Canonical example** | Muhammad Ali's Egypt: a new army, factories and schools, followed within two generations by debt and British occupation. Defensive modernisation that strengthened the state and also exposed it. |
| **From your world** | A utility facing a new competitor technology (cheap solar, batteries) that copies the outward form (buys software, hires consultants) without changing incentives and skills can end up with higher costs and the same weaknesses. Reform needs a way to pay for itself. |
| **Non-example** | "The Ottomans declined because of laziness and luxury after Suleiman." This sounds like an explanation but it is a moral story; it does not explain why the empire lasted 350 more years or why the gap opened around 1700. |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "The Nahda in Kuwait",
          md: md`Nahda ideas reached Kuwait through merchants, travel to India, Basra and Cairo, and newspapers. Kuwaiti merchants founded the **Mubarakiya school**, the first modern-style school in Kuwait, around **1911 to 1912**, and the **Ahmadiya school** in the early 1920s. A Kuwaiti magazine, **al-Kuwait**, was published by the scholar **Abdulaziz al-Rasheed** from **1928**. The exact years are given slightly differently in different sources; check before quoting them.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"Four hundred years of Turkish occupation."** A common nationalist phrase. Many Arabs at the time saw the Ottoman sultan as the legitimate Muslim ruler; Arab elites served in the state. Describe it as Ottoman rule, with its benefits and grievances.
- **"Decline from 1566."** Use "relative decline after about 1700" and name the measure.
- **"The Nahda was just copying Europe."** Its writers argued about what to take and what to keep; many grounded reform in Islamic and Arabic tradition.`,
        },
        {
          kind: "question",
          question: {
            id: "pl14-l04-p1",
            type: "short",
            prompt: md`In a strategy workshop, a senior colleague says: "We are like the Ottomans: in decline since our glory days, nothing can be done." Write a respectful reply of 80 to 130 words that uses the relative decline distinction and one lesson from defensive modernisation.`,
            rubric: [
              "Is respectful and constructive towards the senior colleague.",
              "Distinguishes relative decline (others moving faster) from absolute decline.",
              "Notes that the Ottomans adapted for centuries, so decline was not a simple fate.",
              "Draws one lesson from defensive modernisation (reforms must be paid for and change incentives and skills, not only the outward form).",
              "Ends with a concrete next step.",
            ],
            modelAnswer: md`"I take the point, but the Ottoman case is actually more hopeful. Historians now say the empire didn't simply decline after its golden age; it adapted for another three centuries. What happened is relative decline: Europe got faster. So the question for us is not 'are we worse than before?' but 'who is moving faster, and on what measure?' The Ottoman reformers also teach a warning: they copied European armies and schools but borrowed to pay for them, and lost control through debt. So let's pick two measures where others are pulling ahead, and fund changes in skills and incentives that pay for themselves, rather than buying the outward form."`,
            explanation: md`Use the idea to reframe, not to win a debate.`,
            concepts: ["pl14.decline-thesis", "pl14.defensive-modernisation"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl14-r1", "pl14-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl14-l04-q1",
      type: "order",
      prompt: "Order these events, oldest first.",
      items: ["The Ottomans take Constantinople", "Selim I defeats the Mamluks and takes Egypt", "The failed Ottoman siege of Vienna", "Napoleon invades Egypt", "The Tanzimat reforms begin", "The caliphate is abolished"],
      explanation: md`1453, 1516 to 1517, 1683, 1798, 1839, 1924.`,
      concepts: ["pl14.ottoman-rise", "pl14.defensive-modernisation"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl14-l04-q2",
      type: "mcq",
      prompt: "What does 'relative decline' mean when applied to the Ottoman Empire after about 1700?",
      options: [
        "The empire collapsed in 1700",
        "The empire functioned and adapted, but European states grew stronger and richer faster",
        "The empire lost all its Arab provinces",
        "Its population fell by half",
      ],
      answer: 1,
      explanation: md`The gap, not a collapse. That is why historians prefer "transformation" for the internal story and "relative decline" for the comparison.`,
      concepts: ["pl14.decline-thesis"],
      difficulty: 1,
    },
    {
      id: "pl14-l04-q3",
      type: "mcq",
      prompt: "Why did Egypt under Muhammad Ali's successors end up under British occupation in 1882?",
      options: [
        "Because Napoleon conquered it",
        "Because costly modernisation was financed by foreign loans, and the resulting debt crisis opened the door to European control",
        "Because the Ottomans sold it",
        "Because of the Arab Revolt",
      ],
      answer: 1,
      explanation: md`Defensive modernisation strengthened the state but was paid for by borrowing; debt led to foreign financial control and then occupation.`,
      concepts: ["pl14.defensive-modernisation"],
      difficulty: 2,
    },
    {
      id: "pl14-l04-q4",
      type: "multi",
      prompt: "Which causes do historians give for the late start of Muslim printing in Arabic script? (Select all that apply.)",
      options: [
        "The status and skill of calligraphers and copyists",
        "Technical difficulty of printing connected Arabic letters well",
        "Limited demand from a small reading elite served by manuscripts",
        "A well-documented death penalty enforced for 300 years",
        "Religious caution about printing the Qur'an",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`The strict, long ban with a death penalty is poorly evidenced. The other causes combine.`,
      concepts: ["pl14.printing-question"],
      difficulty: 2,
    },
    {
      id: "pl14-l04-q5",
      type: "mcq",
      prompt: "Which Nahda figure is matched correctly?",
      options: [
        "Rifa'a al-Tahtawi: a book describing Paris and French institutions for Arab readers",
        "Muhammad Abduh: the first Ottoman printing press",
        "Butrus al-Bustani: leader of the Young Turks",
        "Qasim Amin: Mufti of Egypt",
      ],
      answer: 0,
      explanation: md`Al-Tahtawi wrote on Paris (1834). Abduh was the Mufti; al-Bustani the encyclopaedist; Muteferrika the printer; Qasim Amin wrote on women's liberation.`,
      concepts: ["pl14.nahda"],
      difficulty: 1,
    },
    {
      id: "pl14-l04-q6",
      type: "mcq",
      prompt: "What central question did the Nahda thinkers share?",
      options: [
        "How to restore the Umayyad caliphate in Damascus",
        "How to be modern while remaining authentically Arab and Muslim",
        "How to replace Arabic with French",
        "How to conquer Europe",
      ],
      answer: 1,
      explanation: md`Modernity and authenticity (al-asala wa al-mu'asara): what to take from Europe and what to keep.`,
      concepts: ["pl14.nahda"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl14-l04-f1", front: "Anchor date: the Ottoman conquest of Constantinople", back: "1453, under Mehmed II.", concepts: ["pl14.ottoman-rise"] },
    { id: "pl14-l04-f2", front: "How did the Ottoman sultans become rulers of the Arab heartlands and protectors of Mecca and Medina?", back: "Selim I defeated the Mamluks in 1516 to 1517, taking Syria, Egypt and the Hijaz.", concepts: ["pl14.ottoman-rise"] },
    { id: "pl14-l04-f3", front: "Why do historians criticise the 'Ottoman decline after Suleiman' story?", back: "The empire adapted and transformed for 350 more years; the clear change is relative decline against a faster Europe after about 1700.", concepts: ["pl14.decline-thesis"] },
    { id: "pl14-l04-f4", front: "Relative versus absolute decline", back: "Absolute: worse than you were. Relative: others improving faster than you.", concepts: ["pl14.decline-thesis"] },
    { id: "pl14-l04-f5", front: "Defensive modernisation: definition", back: "Reform from above that copies a stronger rival's army, administration and schools in order to survive it.", concepts: ["pl14.defensive-modernisation"] },
    { id: "pl14-l04-f6", front: "When does defensive modernisation fail?", back: "When the reforms are financed by foreign debt faster than they raise revenue (Ottoman default 1875, Egypt occupied 1882).", concepts: ["pl14.defensive-modernisation"] },
    { id: "pl14-l04-f7", front: "What shock of 1798 started modern reform in Egypt?", back: "Napoleon's invasion, which showed the military gap with Europe.", concepts: ["pl14.defensive-modernisation"] },
    { id: "pl14-l04-f8", front: "First Muslim-run Ottoman press printing in Arabic script: who and when?", back: "Ibrahim Muteferrika, licensed in 1727.", concepts: ["pl14.printing-question"] },
    { id: "pl14-l04-f9", front: "Nahda: meaning and centres", back: "'Awakening': the Arab cultural renewal of the 19th and early 20th centuries, centred in Cairo and Beirut.", concepts: ["pl14.nahda"] },
    { id: "pl14-l04-f10", front: "Muhammad Abduh's central idea", back: "Islam understood through reason is compatible with modern science; reform education and law from within.", concepts: ["pl14.nahda"] },
    { id: "pl14-l04-f11", front: "Anchor date: abolition of the caliphate", back: "1924, by the Turkish Republic.", concepts: ["pl14.ottoman-rise"] },
    { id: "pl14-l04-f12", front: "At the ministry, what question does 'relative decline' teach you to ask?", back: "Declining compared with whom, and on what measure?", concepts: ["pl14.decline-thesis"] },
  ],
};

export default lesson;
