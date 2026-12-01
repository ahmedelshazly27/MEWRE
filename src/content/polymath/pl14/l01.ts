import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl14-l01",
  title: "Arabia before Islam: between empires, caravans and poets",
  summary:
    "The world the Prophet Muhammad was born into: Arabia as the edge of two exhausted empires (Byzantium and Sasanian Persia), the incense and caravan trade, the kingdoms of the south (Saba, Himyar), the Nabataeans of Petra, Dilmun and Failaka in the Gulf, and a tribal society whose poetry was its memory and its press.",
  minutes: 30,
  takeaway:
    "Arabia before Islam was not empty or isolated: it was a trading, poetry-rich tribal world on the edge of two great empires, and that position shaped what came next.",
  apply:
    "Next time you drive past Failaka on the map or visit the National Museum, find one object or site older than Islam and tell someone in your family, in two sentences, which wider world it belonged to (Dilmun, the Greeks, or the caravan trade).",
  objectives: [
    "You can place Arabia around 600 CE between the Byzantine and Sasanian empires and explain why that mattered.",
    "You can describe the caravan and incense trade and name two pre-Islamic Arabian states (Saba or Himyar, and the Nabataeans).",
    "You can explain what Dilmun was and why Failaka, in Kuwait, is part of that story.",
    "You can explain how tribe, honour and poetry organised society, and why the word jahiliyya is a later, Muslim judgement rather than a neutral description.",
  ],
  concepts: [
    { id: "pl14.arabia-between-empires", name: "Arabia between empires", description: "Around 600 CE Arabia sat on the edge of the Byzantine (Eastern Roman) and Sasanian Persian empires, which used Arab client kingdoms (Ghassanids, Lakhmids) as buffers and fought a long, exhausting war from 602 to 628.", competency: "pl-history", related: ["pl14.caravan-trade", "pl14.conquest-causes"] },
    { id: "pl14.caravan-trade", name: "Incense and caravan trade", description: "Frankincense and myrrh from southern Arabia, and goods from India and Africa, moved north by camel caravan to the Mediterranean; this trade made the southern kingdoms, the Nabataeans and later Mecca rich and connected.", competency: "pl-history", related: ["pl14.arabia-between-empires", "pl14.tribal-society"] },
    { id: "pl14.dilmun-failaka", name: "Dilmun and Failaka", description: "Dilmun was a Bronze Age trading civilisation centred on Bahrain (about 2000 BCE) linking Mesopotamia and the Indus; Failaka island in Kuwait held a Dilmun-era settlement and later a Hellenistic one (Ikaros).", competency: "pl-history", related: ["pl14.caravan-trade"] },
    { id: "pl14.tribal-society", name: "Tribe, honour and poetry", description: "Pre-Islamic Arabian society was organised by kinship and tribe, with honour (muruwwa), protection and raiding as its rules; poets were the memory, the press and the propaganda of their tribes.", competency: "pl-history", related: ["pl14.caravan-trade", "pl14.rise-of-islam"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The world before Islam",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You grew up with the story of Islam, but probably not with the story of the world it entered. Knowing that world turns the rise of Islam from a list of dates into a story with causes. It also gives you something few people at a diwaniya can offer: the long view of your own land, from Dilmun traders on Failaka four thousand years ago to the caravans of Mecca.`,
        },
        {
          kind: "timeline",
          title: "Arabia and its neighbours before Islam",
          events: [
            { year: -2000, label: "Dilmun at its height", detail: "Trading civilisation centred on Bahrain; settlement on Failaka (dates approximate)." },
            { year: -300, label: "Greeks on Failaka (Ikaros)", detail: "After Alexander the Great, a Hellenistic fort and temple on the island (3rd century BCE)." },
            { year: 106, label: "Rome annexes the Nabataeans", detail: "Petra's kingdom becomes the Roman province of Arabia." },
            { year: 224, label: "Sasanian Persian Empire begins", detail: "Persia's last pre-Islamic dynasty, rival of Rome and Byzantium until 651." },
            { year: 525, label: "Aksum invades Himyar (c. 525)", detail: "Christian Ethiopians conquer the Jewish-ruled kingdom of Yemen." },
            { year: 570, label: "Traditional birth of the Prophet", detail: "Muslim tradition links it to the Year of the Elephant; the exact year is not certain." },
            { year: 602, label: "Last Byzantine-Sasanian war begins", detail: "Twenty-six years of war that exhausted both empires (602 to 628)." },
          ],
          caption: "Dates before 500 CE are approximate. The point is the order and the scale: Arabia had thousands of years of history before Islam.",
        },
        {
          kind: "md",
          md: md`### The big picture in one paragraph

Around the year 600, the Arabian Peninsula was a huge, mostly dry land with oases, mountain farming in the south-west (Yemen) and a long coast on the Red Sea and the Gulf. It had **no single state**. To the north-west lay the **Byzantine Empire**; to the north-east the **Sasanian Persian Empire**. Both were old, rich and powerful, and both treated Arabia as a **frontier**: a place to protect, trade with and occasionally fight over, but not worth conquering in full. Inside Arabia, people lived by **tribe**: herders (Bedouin) in the desert, farmers and traders in the oases and towns. They spoke Arabic dialects, worshipped many gods (with Jewish and Christian communities in several places), and prized one art above all: **poetry**.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Byzantines and the Sasanians?",
          md: md`**When and where:** from the fourth to the seventh century CE, the eastern Mediterranean and the Middle East were split between two superpowers. The **Byzantine Empire** was the eastern half of the Roman Empire, Christian, ruled from **Constantinople** (today's Istanbul); it held Syria, Palestine and Egypt. The **Sasanian Empire** (224 to 651) ruled Persia and Iraq from **Ctesiphon**, near today's Baghdad; its state religion was Zoroastrianism.

**What was going on:** they fought on and off for centuries. Their last war (**602 to 628**) was devastating: Persia occupied Jerusalem and Egypt, then Byzantium struck back deep into Iraq. Both were also hit by repeated plague from 541 onwards.

**Why it matters here:** when the Arab armies came north in the 630s, they met two empires that had just bled each other dry.`,
        },
        {
          kind: "md",
          md: md`### Buffers on the frontier

Neither empire wanted to police the desert itself. Each paid an Arab dynasty to do it. The **Ghassanids**, Christian Arabs, guarded the Byzantine side in Syria and Jordan. The **Lakhmids**, based at **al-Hira** in southern Iraq, guarded the Persian side. These client kingdoms were where many Arabs first met imperial courts, Christianity, writing and wine. Around 602 the Persian king ended the Lakhmid dynasty, removing the buffer on Persia's desert flank; Arab tradition remembers a battle at **Dhu Qar** soon after, in which Arab tribes defeated a Persian force.

The lesson for later: **the empires had stopped paying attention to the frontier at exactly the wrong moment.**`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Dates that historians give differently",
          md: md`- The Battle of **Dhu Qar** is dated anywhere from about 604 to 611 in different sources, and its scale is uncertain.
- The **Year of the Elephant** (Abraha's expedition against Mecca, which Muslim tradition links to the Prophet's birth, about 570) is not confirmed by an independent dated source; some historians place Abraha's campaigns earlier.
- The final breach of the **Ma'rib dam** in Yemen is usually put in the late sixth century, but the exact date is debated.`,
        },
        {
          kind: "explain",
          prompt: "Why would two great empires pay Arab client kingdoms rather than conquer Arabia themselves, and why did removing such a buffer matter later?",
          answer: "Arabia was large, dry and hard to tax, so conquering it would have cost more than it paid. Client kingdoms were a cheap way to guard the desert frontier and manage the tribes. When Persia removed the Lakhmids and both empires were exhausted by their war, the frontier was left weak just before the Arab armies, now united, moved north.",
        },
        {
          kind: "md",
          md: md`### Incense, camels and caravan cities

Southern Arabia (today's Yemen and Oman's Dhofar) grew **frankincense** and **myrrh**, tree resins burned in temples and used in medicine across the ancient world. They were carried north by camel along the western side of the peninsula to Gaza and Damascus. The trade built rich states:

| State | Where | What to remember |
|---|---|---|
| **Saba** (Sheba) | Yemen, capital Ma'rib | The great Ma'rib dam irrigated its fields; remembered in the Qur'an as the land of Saba |
| **Himyar** | Yemen | Dominant from about the third century CE; its rulers adopted Judaism; conquered by Christian **Aksum** (Ethiopia) around 525 |
| **Nabataeans** | Petra, in today's Jordan | Caravan merchants who carved Petra in rock; annexed by Rome in 106 CE |

Two things travelled with the caravans that matter to you. First, **writing**: most scholars hold that the Arabic script grew out of the script the Nabataeans used. Second, **towns that lived on trade**, of which the most important for this story is **Mecca**, home of the tribe of **Quraysh** and of the Ka'ba. The Qur'an's Surat Quraysh refers to their winter and summer journeys.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Abraha, and what was Aksum?",
          md: md`**Aksum** was a Christian kingdom in what is now Ethiopia and Eritrea, a Red Sea trading power allied with Byzantium. Around **525**, after the Himyarite king Yusuf (known in Arabic tradition as **Dhu Nuwas**), who had adopted Judaism, persecuted the Christians of **Najran**, Aksum invaded Yemen. One of its commanders, **Abraha**, then made himself ruler of Yemen. Muslim tradition says he marched on Mecca with an elephant, the event remembered in the Qur'an's Surat al-Fil. For this lesson, Abraha matters as a sign that Arabia was entangled in the politics and religions of its powerful neighbours.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Dilmun, and why is Failaka in the story?",
          md: md`**When and where:** Dilmun was a trading civilisation of the Bronze Age, at its height around **2000 BCE**, centred on **Bahrain** and reaching along the eastern Arabian coast.

**What was going on:** the cities of Mesopotamia (Iraq) traded copper, timber and goods with the Indus Valley (today's Pakistan and India). Dilmun sat in the middle as the Gulf's port and middleman; Mesopotamian texts call it a pure and blessed land.

**Failaka:** Danish archaeologists working from the late 1950s found Dilmun-era houses, seals and a temple on **Failaka island**, off Kuwait City. Much later, after Alexander the Great, Greeks built a fort and temple there and called the island **Ikaros**.

**Why it matters:** the Gulf was a trade crossroads for thousands of years before oil or Islam. Kuwait's maritime story is very old.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Tribe, honour and poetry: how society worked",
      blocks: [
        {
          kind: "md",
          md: md`### Kinship as the state

Without a state, **the tribe** (qabila) and its clans did what a state does: protect you, avenge you, feed you in hard years. Your safety came from the threat of revenge your kin could carry out. Values were summed up as **muruwwa** (manliness or virtue): courage, generosity to guests, loyalty to kin, keeping one's word. A stranger could be taken under protection (jiwar), and a tribe's honour depended on keeping that promise.

The Bedouin economy rested on camels, raiding (**ghazw**, which was more about taking livestock than killing) and trade with settled people. Sacred months, during which fighting stopped, made pilgrimage and market fairs possible.

### Poets as the press

The **poet** (sha'ir) was the voice of the tribe. He praised its heroes, mocked its enemies and remembered its battles. At market fairs such as **Suq Ukaz** near Mecca, poets competed. The most famous long poems are the **Mu'allaqat** ("the hanging odes"), traditionally said to have been hung on the Ka'ba; most scholars treat that story as a legend, but the poems themselves are the treasure of classical Arabic. **Imru' al-Qays**, a sixth-century prince-poet of the tribe of Kinda, is the best known.

This matters for later: when the Qur'an was recited, it was heard by people with a highly trained ear for language. Its eloquence was part of its force.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What does jahiliyya mean, and who chose the word?",
          md: md`**Jahiliyya** means "the age of ignorance". It is the word Muslim writers used, from the Qur'an onwards, for Arabia before Islam: ignorance of God's guidance and, for some writers, a time of pride, feuds and harsh customs.

It is a **religious judgement**, not a historian's neutral label. Historians use "pre-Islamic Arabia" instead, and note that the same Muslim scholars who used the word also collected and treasured pre-Islamic poetry as the model of pure Arabic. Both views can be held at once: a time without the message of Islam, and a time with real culture.`,
        },
        {
          kind: "explain",
          prompt: "Explain how tribal revenge could keep the peace in a land with no police and no courts.",
          answer: "If harming someone means that their whole kin group will take revenge on you or your kin, the cost of attacking them becomes high, so most people do not. Protection is therefore collective and deterrence-based. The weakness is that a single killing can start long feuds, and people outside any strong tribe have little protection.",
        },
        {
          kind: "md",
          md: md`### Example, your-world example and non-example

| | |
|---|---|
| **Canonical example** | The Lakhmids of al-Hira guarding Persia's desert frontier for pay: a client buffer between empire and tribe. |
| **From your world** | Kuwait before oil was also a trading society on the edge of empires (Ottoman, British, Persian) that survived by managing relations with all of them. Lesson 5 tells that story; the pattern of a small, connected trading community between big powers is very old in the Gulf. |
| **Non-example** | "Arabia was empty desert, cut off from the world, until Islam." It looks like a summary of the period but it is wrong: Arabia had kingdoms, trade, writing, Judaism, Christianity and contact with both empires. |`,
        },
        {
          kind: "question",
          question: {
            id: "pl14-l01-p1",
            type: "order",
            prompt: "Put these in chronological order, oldest first.",
            items: [
              "Dilmun trades between Mesopotamia and the Indus, with a settlement on Failaka",
              "Greeks build a fort on Failaka and call it Ikaros",
              "Rome annexes the Nabataean kingdom of Petra",
              "Aksum invades Himyar in Yemen",
              "The last Byzantine-Sasanian war begins",
            ],
            explanation: md`About 2000 BCE, third century BCE, 106 CE, about 525 CE, 602 CE. More than two and a half thousand years separate the first and last items.`,
            concepts: ["pl14.dilmun-failaka", "pl14.caravan-trade", "pl14.arabia-between-empires"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "So what for today, and saying it well",
      blocks: [
        {
          kind: "flow",
          title: "Why the world around 600 mattered",
          steps: [
            { label: "Two empires at war", detail: "Byzantium and Persia fight from 602 to 628, after decades of plague" },
            { label: "Frontier neglected", detail: "Persia ends its Lakhmid buffer; both empires are broke and tired" },
            { label: "Arabia connected but divided", detail: "Trade, writing and monotheism are known; tribes have no common state" },
            { label: "A unifying message arrives", detail: "Lesson 2: Islam gives the tribes one community and one leadership" },
            { label: "Expansion meets weak resistance", detail: "In the 630s the Arab armies face exhausted empires" },
          ],
          caption: "Context, not destiny: these conditions explain why expansion was possible, not why Islam was preached or accepted.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people talk about this period",
          md: md`- **"Arabia was isolated."** It traded with both empires and with India and Africa.
- **"The Arabs were all pagans."** There were Jewish tribes (in Yathrib, Khaybar, and the rulers of Himyar), Christian Arabs (Najran, the Ghassanids, al-Hira) and, according to Muslim tradition, some monotheists called **hanifs**.
- **Treating legends as dated facts.** The hanging of the Mu'allaqat on the Ka'ba and some battle dates are tradition rather than established history.
- **Mixing up Saba and the Nabataeans.** Saba was in Yemen, in the south; the Nabataeans were at Petra, in the north.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "A scholarly debate: how big was Meccan trade?",
          md: md`The traditional picture is of Mecca as a great international trading city. In **Meccan Trade and the Rise of Islam** (1987), the historian **Patricia Crone** argued that its trade was smaller and more local (leather and clothing) than later sources claim. Other historians disagree and defend a larger role for Mecca's trade. Present it as an open question, not a settled fact either way.`,
        },
        {
          kind: "question",
          question: {
            id: "pl14-l01-p2",
            type: "short",
            prompt: md`A friend visiting from abroad asks you: "What was here before Islam? Was it just desert?" Write what you would say in about 100 to 150 words. Mention the two empires, the trade, and one thing from Kuwait or the Gulf.`,
            rubric: [
              "Corrects the 'just desert' idea politely and clearly.",
              "Names the Byzantine and Sasanian Persian empires and Arabia's position between them.",
              "Mentions the caravan or incense trade (or the southern kingdoms or Petra).",
              "Includes a Gulf or Kuwait example such as Dilmun, Bahrain or Failaka, with a rough date.",
              "Mentions tribal society or poetry as a cultural feature.",
              "Natural spoken English, no invented facts.",
            ],
            modelAnswer: md`"Not at all. Around the year 600, Arabia sat between two superpowers: the Byzantine Empire, which was the eastern Roman Empire, and the Persian Sasanian Empire, which ruled Iraq. Both used Arab kingdoms as frontier guards. In the south, Yemen had rich states that grew frankincense, and camel caravans carried it north to the Mediterranean; Petra in Jordan was built by Arab caravan traders. Most people lived in tribes, and the poet was the star of every tribe: some of that poetry is still learned by heart. And here in the Gulf the story is much older: about four thousand years ago Bahrain was the centre of a trading civilisation called Dilmun, and there was a Dilmun settlement on Failaka, just off Kuwait City. Later the Greeks built a fort there."`,
            explanation: md`A good answer corrects the myth, gives the two empires, the trade and one local anchor, in plain words.`,
            concepts: ["pl14.arabia-between-empires", "pl14.caravan-trade", "pl14.dilmun-failaka"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl14-r1", "pl14-r2", "pl14-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl14-l01-q1",
      type: "mcq",
      prompt: "Which two empires bordered Arabia around 600 CE?",
      options: ["The Roman Republic and the Mongols", "The Byzantine Empire and the Sasanian Persian Empire", "The Ottoman Empire and the Safavids", "Aksum and the Abbasids"],
      answer: 1,
      explanation: md`Byzantium (the eastern Roman Empire, from Constantinople) and Sasanian Persia (from Ctesiphon in Iraq). The Ottomans and Safavids came nearly a thousand years later; the Abbasids after Islam.`,
      concepts: ["pl14.arabia-between-empires"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl14-l01-q2",
      type: "mcq",
      prompt: "Why did the Byzantine-Sasanian war of 602 to 628 matter for what happened in the 630s?",
      options: [
        "It made both empires rich, so they could buy off the Arab armies",
        "It left both empires exhausted in money, men and morale just before the Arab armies moved north",
        "It ended with Arabia being conquered by Persia",
        "It had no connection; the war was in Europe",
      ],
      answer: 1,
      explanation: md`Decades of war on top of plague drained both empires. When the Arab armies came, they met tired opponents with weak frontiers.`,
      concepts: ["pl14.arabia-between-empires"],
      difficulty: 1,
    },
    {
      id: "pl14-l01-q3",
      type: "multi",
      prompt: "Which statements about pre-Islamic Arabia are accurate? (Select all that apply.)",
      options: [
        "There were Jewish and Christian communities in Arabia.",
        "Frankincense from southern Arabia was traded north by caravan.",
        "Arabia was ruled as a single kingdom from Mecca.",
        "Most scholars hold that the Arabic script developed from the script of the Nabataeans.",
        "Poets were an important source of a tribe's prestige and memory.",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`Arabia had no single state before Islam. The rest are well supported.`,
      concepts: ["pl14.caravan-trade", "pl14.tribal-society"],
      difficulty: 1,
    },
    {
      id: "pl14-l01-q4",
      type: "mcq",
      prompt: "What was Dilmun?",
      options: [
        "A Persian province in Yemen",
        "A Bronze Age trading civilisation centred on Bahrain, linking Mesopotamia and the Indus",
        "The Greek name for Failaka",
        "A Nabataean caravan city",
      ],
      answer: 1,
      explanation: md`Dilmun, at its height around 2000 BCE, was the Gulf's middleman. Failaka had a Dilmun-era settlement; the Greek name Ikaros came much later.`,
      concepts: ["pl14.dilmun-failaka"],
      difficulty: 1,
    },
    {
      id: "pl14-l01-q5",
      type: "mcq",
      prompt: "How do historians treat the word jahiliyya (age of ignorance)?",
      options: [
        "As a neutral description of the economy",
        "As a later religious judgement by Muslim writers; historians prefer 'pre-Islamic Arabia'",
        "As a name the pre-Islamic Arabs used for themselves",
        "As a term invented by European orientalists",
      ],
      answer: 1,
      explanation: md`The word comes from the Qur'an and Muslim writing. It expresses a religious view; historians use a neutral term while noting that Muslim scholars also preserved pre-Islamic poetry.`,
      concepts: ["pl14.tribal-society"],
      difficulty: 2,
    },
    {
      id: "pl14-l01-q6",
      type: "decision",
      prompt: "At a dinner, someone says: \"Before Islam the Arabs had no culture at all.\" What is the best response?",
      options: [
        { text: "Agree; that is what jahiliyya means.", score: 0, feedback: "Jahiliyya is a religious judgement about guidance, not a claim that there was no culture. Muslim scholars themselves treasured pre-Islamic poetry." },
        { text: "Say that Muslims call it the age of ignorance in a religious sense, but that the period had rich poetry, trade, writing and kingdoms, which Muslim scholars themselves preserved and studied.", score: 1, feedback: "Respectful of the religious meaning and accurate about the history." },
        { text: "Say the period was better than what came after.", score: 0, feedback: "This replaces one sweeping claim with another and is needlessly provocative." },
      ],
      explanation: md`Hold both views: the religious meaning of jahiliyya, and the historical fact of a real culture.`,
      concepts: ["pl14.tribal-society"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl14-l01-f1", front: "Arabia around 600 CE: which two empires were its neighbours?", back: "The Byzantine Empire (eastern Rome, capital Constantinople) and the Sasanian Persian Empire (capital Ctesiphon, near Baghdad).", concepts: ["pl14.arabia-between-empires"] },
    { id: "pl14-l01-f2", front: "Why did the Byzantine-Sasanian war of 602 to 628 matter for the Arab conquests?", back: "It left both empires exhausted and their frontiers weak just before the Arab armies moved north in the 630s.", concepts: ["pl14.arabia-between-empires"] },
    { id: "pl14-l01-f3", front: "Ghassanids and Lakhmids: what role did they play?", back: "Arab client kingdoms paid to guard the desert frontier: Ghassanids for Byzantium, Lakhmids (at al-Hira) for Persia.", concepts: ["pl14.arabia-between-empires"] },
    { id: "pl14-l01-f4", front: "What made southern Arabia (Saba, Himyar) rich in antiquity?", back: "Frankincense and myrrh, carried north by camel caravan to the Mediterranean world.", concepts: ["pl14.caravan-trade"] },
    { id: "pl14-l01-f5", front: "Nabataeans: who and where?", back: "Arab caravan merchants whose capital was Petra (Jordan); annexed by Rome in 106 CE. Their script is the likely ancestor of the Arabic script.", concepts: ["pl14.caravan-trade"] },
    { id: "pl14-l01-f6", front: "Dilmun: what, where, when?", back: "A Bronze Age trading civilisation centred on Bahrain, at its height around 2000 BCE, linking Mesopotamia and the Indus.", concepts: ["pl14.dilmun-failaka"] },
    { id: "pl14-l01-f7", front: "Why is Failaka island important for Gulf history before Islam?", back: "It had a Dilmun-era settlement (about 2000 BCE) and later a Greek fort and temple called Ikaros (3rd century BCE).", concepts: ["pl14.dilmun-failaka"] },
    { id: "pl14-l01-f8", front: "In a stateless tribal society, what kept people safe?", back: "The threat of revenge by their kin group: protection was collective and based on deterrence.", concepts: ["pl14.tribal-society"] },
    { id: "pl14-l01-f9", front: "What role did the poet play in a pre-Islamic Arab tribe?", back: "The tribe's voice and memory: praising its heroes, mocking its enemies, recording its battles.", concepts: ["pl14.tribal-society"] },
    { id: "pl14-l01-f10", front: "Jahiliyya: what does the word mean and whose judgement is it?", back: "'Age of ignorance': a Muslim religious judgement on pre-Islamic Arabia; historians say 'pre-Islamic Arabia'.", concepts: ["pl14.tribal-society"] },
    { id: "pl14-l01-f11", front: "Common myth: 'Arabia was isolated before Islam.' Why is it wrong?", back: "Arabia traded with Byzantium, Persia, India and Africa, had kingdoms and writing, and had Jewish and Christian communities.", concepts: ["pl14.arabia-between-empires", "pl14.caravan-trade"] },
  ],
};

export default lesson;
