import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl12-l02",
  title: "Cities, writing, law and the first states",
  summary:
    "How farming surplus in river valleys produced the first cities and states: Mesopotamia, Egypt, the Indus and China; why writing began as accounting; what Hammurabi's code was for; Kuwait's Bronze Age link through Failaka and Dilmun; and how the whole Bronze Age system collapsed around 1200 BCE.",
  minutes: 30,
  takeaway:
    "The first states grew where river valleys produced taxable grain; writing was invented to keep their accounts, and written law to make their rulers' power look like justice.",
  apply:
    "At work this week, pick one register that exists mainly to record who owes what or who did what (a contract log, an invoice tracker, a project budget). Write two sentences on how it does the same job as a Uruk clay tablet, and what would break without it.",
  objectives: [
    "You can name the four early river-valley civilisations, place them in time and give one defining feature of each.",
    "You can explain the causal chain from surplus to cities, elites, records and writing.",
    "You can say what Hammurabi's code was, what it was for and how it differs from modern equal law.",
    "You can explain the Bronze Age collapse as a system failure with several interacting causes.",
  ],
  concepts: [
    { id: "pl12.first-states", name: "The first states", description: "Organised territories ruled by a king or elite who taxed farmers, kept records and commanded soldiers; they appeared first in Mesopotamia and Egypt around 3100 BCE, then in the Indus valley and China.", competency: "pl-history", related: ["pl12.farming-revolution", "pl12.writing-as-accounting", "pl10.dynastic-cycle"] },
    { id: "pl12.writing-as-accounting", name: "Writing began as accounting", description: "The earliest writing, proto-cuneiform at Uruk around 3300 to 3200 BCE, recorded grain, animals, labour and rations; literature and law came centuries later.", competency: "pl-history", related: ["pl12.first-states", "pl12.written-law"] },
    { id: "pl12.written-law", name: "Written law and legitimacy", description: "Law codes such as Hammurabi's (about 1754 BCE) published rules and penalties in the king's name, presenting royal power as justice given by the gods; penalties depended on social class.", competency: "pl-history", related: ["pl12.first-states", "pl12.legitimacy"] },
    { id: "pl12.bronze-age-collapse", name: "The Bronze Age collapse", description: "Around 1200 to 1150 BCE the interlinked palace states of the eastern Mediterranean and Near East collapsed or were badly weakened; historians see several interacting causes (drought, earthquakes, raiders, broken trade).", competency: "pl-history", related: ["pl12.first-states", "pl07.reinforcing-loop"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From villages to states",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You work inside a state institution whose basic tools (a budget, a register, written rules, an official stamp) were invented in Iraq five thousand years ago, a few hundred kilometres from your office. Knowing why they were invented tells you what they are really for: making large numbers of strangers cooperate, and making power look legitimate.`,
        },
        {
          kind: "timeline",
          title: "The first civilisations",
          events: [
            { year: -3300, label: "Uruk: first writing", detail: "Proto-cuneiform accounting tablets, southern Mesopotamia." },
            { year: -3100, label: "Egypt unified", detail: "Upper and Lower Egypt under one king; hieroglyphs in use." },
            { year: -2600, label: "Indus cities flourish", detail: "Harappa and Mohenjo-daro; Great Pyramid of Giza about 2560 BCE." },
            { year: -2000, label: "Dilmun at its height", detail: "Gulf trade hub; settlement on Failaka island." },
            { year: -1754, label: "Hammurabi's code", detail: "Babylon (date as usually given)." },
            { year: -1250, label: "Shang oracle bones", detail: "Earliest Chinese writing, Anyang." },
            { year: -1177, label: "Bronze Age collapse", detail: "Many palace states fall within a few decades." },
          ],
          caption: "Dates before about 1000 BCE are approximate; Mesopotamian dates can shift by decades depending on which chronology scholars use.",
        },
        {
          kind: "md",
          md: md`### Segment 1: the world before, and the first city

By 4000 BCE, farming villages covered the Fertile Crescent. In southern **Mesopotamia** (today's southern Iraq), between the Tigris and the Euphrates, almost no rain falls, but the rivers bring water and rich silt. With **irrigation canals**, a field there could yield far more grain than rain-fed farms in the hills. More grain meant more people, and more people needed someone to organise the canals, the stores and the defence.

The result was the first true city: **Uruk**. By about **3100 BCE** it covered several square kilometres and held perhaps 25,000 to 50,000 people (estimates vary), with huge temples at its centre. The temple and palace elites collected grain, paid workers in rations of barley and beer, and ran workshops. That created an information problem no village had: how do you track thousands of debts, rations and deliveries among people who do not know each other?

The answer, around **3300 to 3200 BCE**, was **writing**. The oldest tablets from Uruk are not poems or prayers: roughly nine in ten are **accounts**, lists of barley, sheep, workers and rations, pressed into clay with a reed. Over centuries the signs became **cuneiform** (wedge-shaped) and could record language, then letters, laws and literature such as the *Epic of Gilgamesh*.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Sumerians, and what was Uruk?",
          md: md`**When and where:** the Sumerians lived in southern Mesopotamia from at least the 4th millennium BCE, in a set of rival city-states: Uruk, Ur, Lagash, Eridu and others. Their language is unrelated to any living language. **What was going on:** each city had its own god and temple, and the cities fought over water and land. **Why it matters:** Uruk, in today's Muthanna province of Iraq, is where the first city and the first writing appeared, and its rulers were the first to combine temple, palace, scribes and soldiers into something we would recognise as a state. The later Akkadians and Babylonians inherited their writing and much of their culture.`,
        },
        {
          kind: "flow",
          title: "Why states and writing appeared: the causal chain",
          steps: [
            { label: "Irrigated river valley", detail: "High grain yields, but only with organised canals." },
            { label: "Surplus and dense population", detail: "Thousands of people in one place." },
            { label: "Elites tax and store grain", detail: "Temple and palace collect, redistribute and pay workers." },
            { label: "Records needed", detail: "Too many transactions to remember." },
            { label: "Writing", detail: "Accounting tablets, about 3300 to 3200 BCE." },
            { label: "Law, kingship, war", detail: "Written rules, royal legitimacy, armies paid from stores." },
          ],
          caption: "Each step made the next one possible but did not force it: many farming societies never built states.",
        },
        {
          kind: "explain",
          prompt: "Why was writing invented for accounting rather than for stories or religion?",
          answer: "Stories, prayers and genealogies can be remembered and passed on orally, and people had done so for thousands of years. What memory cannot handle is thousands of small, exact transactions among strangers: how much barley this worker received, how many sheep that village owes. Once an economy grew beyond what a few people could remember, a durable record was needed, and that is the job the first tablets did.",
        },
        {
          kind: "md",
          md: md`### Segment 2: four river valleys, four civilisations

| Civilisation | When (approx.) | Defining features |
|---|---|---|
| **Mesopotamia** | from about 3500 BCE | Rival city-states, cuneiform, ziggurats; first empire under **Sargon of Akkad** (around 2300 BCE); Babylon under Hammurabi. |
| **Egypt** | unified about 3100 BCE | One kingdom along the Nile, a god-king (pharaoh), hieroglyphs, pyramids (Great Pyramid about 2560 BCE); remarkably long-lived: with breaks, the same kind of state lasted about 3,000 years. |
| **Indus (Harappan)** | about 2600 to 1900 BCE | Planned cities with grid streets, drains and standard bricks and weights; trade with Mesopotamia; script still **undeciphered**; no clear palaces or royal tombs. |
| **China** | Shang about 1600 to 1046 BCE | Bronze, oracle-bone writing (about 1250 BCE), ancestor rituals; the Zhou who overthrew the Shang claimed the **Mandate of Heaven**. |

Writing was invented **independently** at least three times: in Mesopotamia, in China and later in Mesoamerica. Egyptian hieroglyphs appear so early (about 3200 BCE) that whether Egypt borrowed the idea or invented it separately is still debated.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Mandate of Heaven?",
          md: md`**When:** the Zhou dynasty overthrew the Shang in about **1046 BCE** in the Yellow River valley of northern China. **What was going on:** a smaller western people had defeated an established dynasty and needed to explain why that was right. **The idea:** Heaven (Tian) grants the right to rule to a virtuous ruler and withdraws it from a corrupt one; floods, famines and revolts are signs the mandate has been lost. **Why it matters:** it justified the Zhou conquest, and for three thousand years it let Chinese dynasties claim legitimacy and let rebels justify replacing them. Compare Ibn Khaldun's cycle of dynasties (pl10).`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were Dilmun and Failaka?",
          md: md`**Dilmun** was a trading society of the Gulf, centred on Bahrain, that appears in Mesopotamian texts from the 3rd millennium BCE as a land of trade and plenty. Merchants carried copper from Magan (Oman) and goods from Meluhha (most likely the Indus valley) to Mesopotamia through it. **Failaka island**, off Kuwait City, had a Dilmun-period settlement and temple around 2000 BCE; Danish and later Kuwaiti and international teams have excavated seals and buildings there since 1958. Much later, in the 3rd century BCE, Greeks of the Seleucid kingdom built a fort and temple there and called the island Ikaros. **Why it matters:** Kuwait sat on the world's first long-distance sea trade route, linking the first civilisations.`,
        },
        {
          kind: "explain",
          prompt: "The Indus cities had standard bricks and weights across a huge area but no obvious palaces or royal tombs. What does that suggest, and why should you be careful with the conclusion?",
          answer: "It suggests strong coordination (someone or something set common standards) without the display of a single all-powerful king that Egypt and Mesopotamia show. Power may have been shared among merchants, priests or councils. But because the script is undeciphered, we cannot read what the Indus people said about themselves, so any account of their government is an inference from buildings and objects and should be stated as a hypothesis.",
        },
        { kind: "sources", refs: ["pl12-r2"] },
      ],
    },
    {
      layer: "applied",
      title: "Law, legitimacy and collapse",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 3: Hammurabi's code

**Hammurabi** was king of Babylon from about **1792 to 1750 BCE**. Starting as one ruler among many, he defeated his rivals and united most of Mesopotamia. Near the end of his reign he had about **282 laws** carved on tall stone stelae and set up in cities across his kingdom.

The best-known copy, a black basalt stele over two metres tall, was found by French archaeologists at **Susa** in Iran in 1901 to 1902 (an Elamite king had carried it off as war booty) and is now in the **Louvre** in Paris. At the top, Hammurabi stands before the sun god Shamash, god of justice.

The prologue states the purpose. In L. W. King's 1910 translation, the gods called Hammurabi "to bring about the rule of righteousness in the land, to destroy the wicked and the evil-doers; so that the strong should not harm the weak".

What the laws are like:

- **Specific cases, not principles:** "If a builder builds a house for someone and does not construct it properly, and the house falls and kills its owner, the builder shall be put to death" (law 229, in paraphrase).
- **"Eye for an eye"** (law 196), but only between equals: injuring a commoner or a slave cost a payment in silver instead. Justice depended on **class**.
- **Commerce:** prices, wages, interest, debts, contracts and liability. This was law for a trading economy.
- **Not the first:** the code of Ur-Nammu of Ur is about three centuries older.

What it was **for**: scholars debate whether judges actually applied it. Many see it as royal **propaganda** and a model of justice: a statement that the king rules because he protects the weak, set in stone for everyone to see.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Hammurabi?",
          md: md`The sixth king of the First Dynasty of Babylon, a city on the Euphrates south of today's Baghdad. **When:** he reigned for about 42 years, from about 1792 to 1750 BCE (dates on the "middle chronology" most textbooks use). **What was going on:** Mesopotamia was a patchwork of competing kingdoms (Larsa, Mari, Eshnunna, Assyria); Hammurabi used alliances, war and control of river water to defeat them one by one. **Why he matters:** his law code is the most complete early collection of laws we have, and it shows the pattern of the early state: a conquering king who presents his power as justice granted by the gods.`,
        },
        {
          kind: "question",
          question: {
            id: "pl12-l02-p1",
            type: "mcq",
            prompt: "In Hammurabi's code, what happened if a free man destroyed the eye of a commoner rather than of another free man?",
            options: [
              "Exactly the same penalty: he lost an eye",
              "A payment in silver instead of losing an eye",
              "No penalty at all",
              "He was put to death",
            ],
            answer: 1,
            explanation: md`"Eye for an eye" applied between social equals. Harm to a commoner or a slave was settled by payment. The code wrote class differences into law; equality before the law is a much later idea.`,
            concepts: ["pl12.written-law"],
            difficulty: 2,
          },
        },
        {
          kind: "md",
          md: md`### Segment 4: the Bronze Age collapse

By 1300 BCE the eastern Mediterranean and Near East formed a connected world of great powers: **New Kingdom Egypt**, the **Hittites** in Anatolia, the **Mycenaean** Greek palaces, Babylon, Assyria and wealthy trading cities such as **Ugarit** on the Syrian coast. Their kings wrote to each other as "brothers", exchanged gifts and princesses, and depended on long-distance trade: bronze needs copper (largely from Cyprus) and tin (from far away, possibly Central Asia).

Then, within a few decades around **1200 to 1150 BCE**, the system broke. The Hittite capital was abandoned, Ugarit was destroyed, the Mycenaean palaces burned and Greek writing disappeared for about four centuries. Egypt survived but was weakened, fighting off raiders it called the **"Sea Peoples"**.

Historians no longer look for a single cause. The archaeologist **Eric Cline**, in *1177 B.C.: The Year Civilization Collapsed* (2014), argues for a **"perfect storm"**: prolonged drought and famine, a series of earthquakes, raiders and migrants, internal revolts and the breakdown of the trade on which bronze depended. Each shock alone was survivable; together, in an interdependent system, they cascaded.`,
        },
        {
          kind: "explain",
          prompt: "Why might a connected system of states be more fragile to several simultaneous shocks than isolated ones, even though connection makes each state richer in normal times?",
          answer: "Connection lets each state specialise and depend on others for vital inputs such as tin and grain. In normal times that makes everyone richer. But when drought, earthquakes and raids hit several partners at once, the failure of one cuts the supplies of the others, so shocks spread and reinforce each other. Isolated states are poorer but each failure stays local. It is the same trade-off as a tightly optimised supply chain.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Uncertain and debated points in this lesson",
          md: md`- **Population of Uruk:** estimates range widely (often quoted from about 25,000 to over 50,000 around 3100 BCE).
- **Who the Sea Peoples were:** Egyptian inscriptions name several groups; their origins (Aegean, Anatolian, others) are debated.
- **Why the Indus cities declined** after about 1900 BCE: weakening monsoons and shifting rivers are the leading explanations. The older idea that invading "Aryans" destroyed them is rejected by most specialists.
- **Whether Hammurabi's laws were applied in court:** few surviving court records cite the code directly.`,
        },
        { kind: "sources", refs: ["pl12-r3"] },
      ],
    },
    {
      layer: "field",
      title: "So what for today",
      blocks: [
        {
          kind: "md",
          md: md`### Three ideas you can use

1. **Institutions are information technology.** Writing, ledgers and registers were invented to let strangers cooperate at scale. When a ministry process seems pointlessly bureaucratic, ask what transaction it records and who would lose without the record. Sometimes the answer is "nobody", and the step can go.
2. **Law is also legitimacy.** Hammurabi's stele told every passer-by why the king deserved to rule. Modern constitutions, codes of conduct and published procurement rules do the same job: they make power look fair, and they bind the powerful too.
3. **Connected systems fail together.** The Bronze Age collapse is the oldest example of a cascade failure, the kind you worry about in a grid or a supply chain.

**Say it well:** "The first thing people ever wrote down was not a poem; it was an invoice. Writing was invented in Iraq around 3200 BCE to keep track of barley and workers."`,
        },
        {
          kind: "xref",
          to: "pl10-l03",
          note: "Ibn Khaldun's theory of the rise and fall of dynasties (asabiyyah) is a later, Arab, theory of the same question this lesson raises: what holds a state together, and why it breaks.",
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, why the first states and the first writing appeared in the same place at about the same time.",
          keyPoints: [
            "Irrigated river valleys such as southern Mesopotamia produced large grain surpluses.",
            "Surplus supported dense populations and elites (temples, palaces) who collected and redistributed grain.",
            "Tracking thousands of debts, rations and deliveries among strangers needed durable records.",
            "Writing began as accounting (Uruk, around 3300 to 3200 BCE) and only later recorded laws and literature.",
            "States and writing reinforced each other: records made taxation and armies possible, and states paid scribes.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl12-l02-p2",
            type: "short",
            prompt: md`A visitor at a conference in Kuwait asks you: "Is there any ancient history here, or is it all oil and the twentieth century?" Write a reply of 80 to 120 words that links Kuwait to the first civilisations accurately.`,
            rubric: [
              "Mentions Failaka island and its Bronze Age (Dilmun-period) settlement around 2000 BCE.",
              "Explains Dilmun as a Gulf trading society linking Mesopotamia with Oman (Magan) and the Indus valley.",
              "Optionally mentions the later Greek (Seleucid) settlement Ikaros on Failaka.",
              "Places Kuwait at the edge of Mesopotamia, where cities and writing began.",
              "Accurate and modest: no invented details, approximate dates.",
            ],
            modelAnswer: md`"Quite a lot, actually. Kuwait sits at the southeastern edge of Mesopotamia, where the first cities and the first writing appeared, around 3200 BCE. And on Failaka island, just off Kuwait City, archaeologists have found a settlement and temple from around 2000 BCE belonging to Dilmun, a trading society centred on Bahrain. Dilmun's merchants carried copper from Oman and goods from the Indus valley up to Mesopotamia, so this coast was part of the world's first long-distance sea trade. Much later, in the third century BCE, Greeks from Alexander's successor kingdom built a fort and temple on Failaka and called it Ikaros. The oil story is recent; the trading story is four thousand years old."`,
            explanation: md`A strong answer links a local site to the big story (first civilisations and their trade) with careful, approximate dates.`,
            concepts: ["pl12.first-states"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl12-l02-q1",
      type: "order",
      prompt: "Put the causal chain in order.",
      items: [
        "Irrigation in a river valley produces large grain surpluses",
        "Dense populations gather around temples and stores",
        "Elites collect and redistribute grain and labour",
        "Accounting records are needed and writing is invented",
        "Written laws and royal inscriptions present the ruler's power as justice",
      ],
      explanation: md`Surplus, density, elites, records, then law and legitimacy: each step made the next possible.`,
      concepts: ["pl12.first-states", "pl12.writing-as-accounting"],
      difficulty: 1,
    },
    {
      id: "pl12-l02-q2",
      type: "mcq",
      prompt: "What did most of the earliest written tablets from Uruk record?",
      options: ["Prayers and hymns", "The Epic of Gilgamesh", "Economic accounts: grain, animals, workers and rations", "Royal law codes"],
      answer: 2,
      explanation: md`About nine in ten early tablets are administrative accounts. Literature and law codes came centuries later.`,
      concepts: ["pl12.writing-as-accounting"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl12-l02-q3",
      type: "mcq",
      prompt: "Which early civilisation's script remains undeciphered, so that its political organisation must be inferred from archaeology alone?",
      options: ["Egypt", "Mesopotamia", "The Indus (Harappan) civilisation", "Shang China"],
      answer: 2,
      explanation: md`The Indus script is undeciphered. Egyptian hieroglyphs, cuneiform and Shang oracle-bone characters can all be read.`,
      concepts: ["pl12.first-states"],
      difficulty: 1,
    },
    {
      id: "pl12-l02-q4",
      type: "multi",
      prompt: "Which statements about Hammurabi's code are accurate? (Select all that apply.)",
      options: [
        "It was the first law code ever written",
        "Penalties depended on the social class of victim and offender",
        "It covered commerce: wages, prices, debts and liability",
        "It presented the king as appointed by the gods to bring justice",
        "The best-known copy was found in Babylon and is still in Iraq",
      ],
      answer: [1, 2, 3],
      explanation: md`Ur-Nammu's code is older. The famous stele was found at Susa in Iran (taken there as booty) and is in the Louvre.`,
      concepts: ["pl12.written-law"],
      difficulty: 2,
    },
    {
      id: "pl12-l02-q5",
      type: "mcq",
      prompt: "What is the current consensus on why the Bronze Age world collapsed around 1200 to 1150 BCE?",
      options: [
        "The Sea Peoples alone destroyed it",
        "A single great earthquake",
        "Several interacting shocks (drought, earthquakes, raids, revolts, broken trade) in an interdependent system",
        "The invention of iron weapons by the Hittites",
      ],
      answer: 2,
      explanation: md`Historians such as Eric Cline describe a "perfect storm": no single cause, but a cascade in a connected system.`,
      concepts: ["pl12.bronze-age-collapse"],
      difficulty: 2,
    },
    {
      id: "pl12-l02-q6",
      type: "mcq",
      prompt: "How did the Zhou rulers of China justify overthrowing the Shang dynasty around 1046 BCE?",
      options: [
        "By Hammurabi's code",
        "By the Mandate of Heaven: Heaven withdraws the right to rule from a corrupt dynasty",
        "By election among the nobles",
        "By descent from the Shang royal family",
      ],
      answer: 1,
      explanation: md`The Mandate of Heaven made legitimacy conditional on virtue, which justified both the Zhou conquest and many later changes of dynasty.`,
      concepts: ["pl12.first-states", "pl12.written-law"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl12-l02-f1", front: "Where and about when was writing first invented?", back: "Uruk, southern Mesopotamia (Iraq), around 3300 to 3200 BCE.", concepts: ["pl12.writing-as-accounting"] },
    { id: "pl12-l02-f2", front: "Why was writing first invented for accounting?", back: "Oral memory could carry stories, but not thousands of exact transactions among strangers in a city economy.", concepts: ["pl12.writing-as-accounting"] },
    { id: "pl12-l02-f3", front: "Why did the first states appear in irrigated river valleys?", back: "Irrigation produced large, storable, taxable grain surpluses that supported dense populations and elites.", concepts: ["pl12.first-states"] },
    { id: "pl12-l02-f4", front: "Hammurabi: who, where and when?", back: "King of Babylon, about 1792 to 1750 BCE; his law code dates from late in his reign.", concepts: ["pl12.written-law"] },
    { id: "pl12-l02-f5", front: "\"Eye for an eye\" in Hammurabi's code: for whom?", back: "Only between social equals; harm to a commoner or slave was paid for in silver.", concepts: ["pl12.written-law"] },
    { id: "pl12-l02-f6", front: "What was Hammurabi's code for, according to many scholars?", back: "A royal statement of justice and legitimacy (the king protects the weak), more than a rulebook judges applied.", concepts: ["pl12.written-law"] },
    { id: "pl12-l02-f7", front: "The Mandate of Heaven in one sentence", back: "Heaven grants the right to rule to a virtuous dynasty and withdraws it from a corrupt one (Zhou China, about 1046 BCE).", concepts: ["pl12.first-states"] },
    { id: "pl12-l02-f8", front: "Kuwait's Bronze Age link", back: "Failaka island had a Dilmun-period settlement and temple around 2000 BCE, on the sea route between Mesopotamia, Oman and the Indus.", concepts: ["pl12.first-states"] },
    { id: "pl12-l02-f9", front: "Why did the Bronze Age world collapse around 1200 BCE?", back: "Several shocks at once (drought, earthquakes, raiders, revolts) cascaded through states that depended on each other's trade.", concepts: ["pl12.bronze-age-collapse"] },
    { id: "pl12-l02-f10", front: "Which came first: the Great Pyramid of Giza or Hammurabi's code?", back: "The Great Pyramid (about 2560 BCE), roughly 800 years before Hammurabi's code (about 1754 BCE).", concepts: ["pl12.first-states", "pl12.written-law"] },
    { id: "pl12-l02-f11", front: "At the ministry, what is the modern equivalent of a Uruk accounting tablet?", back: "Any register of who owes or did what (budget sheets, contract logs, invoices): records that let strangers cooperate at scale.", concepts: ["pl12.writing-as-accounting"] },
  ],
};

export default lesson;
