import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl12-l03",
  title: "The axial age and the classical empires",
  summary:
    "Between about 800 BCE and 200 CE, new ideas about how to live (the axial age) and the first giant empires (Persia, the Greek and Hellenistic world, Rome, Maurya India and Han China) appeared across Eurasia; how those empires held together, how they used universal ideas to do it, and why the western Roman Empire fell.",
  minutes: 30,
  takeaway:
    "The classical empires held huge, diverse populations together with roads, coins, standard writing and law, and increasingly with universal ideas born in the axial age; force alone never lasted.",
  apply:
    "In one meeting this week where a decision meets resistance, ask yourself what the decision rests on: force (orders), money (budget), or a shared idea people accept (a mission, a rule seen as fair). Write one line afterwards on which one actually moved people.",
  objectives: [
    "You can explain what Karl Jaspers meant by the axial age, name three of its thinkers and state the main criticism of the idea.",
    "You can place Persia, Greece, Rome, the Maurya empire and Han China in order and give one defining fact about each.",
    "You can explain the empire toolkit (roads, coins, standard script, law, local tolerance, a universal idea) with examples.",
    "You can give the main competing explanations for the fall of the western Roman Empire.",
  ],
  concepts: [
    { id: "pl12.axial-age", name: "The axial age", description: "Karl Jaspers's name (1949) for roughly 800 to 200 BCE, when thinkers in China, India, Persia, Israel and Greece (Confucius, the Buddha, the Hebrew prophets, Socrates and others) turned to universal ethics and reflection; a useful but contested label.", competency: "pl-history", related: ["pl12.legitimacy", "pl10.golden-mean", "pl10.socratic-method"] },
    { id: "pl12.classical-empire-toolkit", name: "The classical empire toolkit", description: "The common tools that held the large classical empires together: roads and post systems, standard coins, weights and script, written law, governors, and tolerance of local customs in return for tax and loyalty.", competency: "pl-history", related: ["pl12.first-states", "pl12.legitimacy"] },
    { id: "pl12.legitimacy", name: "Legitimacy through universal ideas", description: "Empires lasted longer when rulers tied their power to an idea many subjects accepted: Ashoka's dhamma, Han Confucianism, Roman law and later Christianity; force and money alone were expensive and fragile.", competency: "pl-history", related: ["pl12.written-law", "pl12.axial-age"] },
    { id: "pl12.fall-of-rome", name: "The fall of the western Roman Empire", description: "The western empire ended in 476 CE while the eastern half lasted until 1453; explanations combine invasions and migrations, civil wars, fiscal strain, pandemics and climate, and some historians prefer to speak of transformation rather than fall.", competency: "pl-history", related: ["pl12.classical-empire-toolkit", "pl10.dynastic-cycle"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "New ideas and new empires",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Half the names you hear in conversation about ideas (Confucius, the Buddha, Socrates, Plato, Aristotle, Caesar, Alexander, Cyrus) come from this period, and so do many of the tools any large organisation still uses: a common currency, roads, standard forms, published rules and a shared mission. Seeing them in their original setting makes the names stick and shows you what holds a large, diverse organisation together.`,
        },
        {
          kind: "timeline",
          title: "The axial age and the classical empires",
          events: [
            { year: -550, label: "Cyrus founds the Persian empire", detail: "Takes Babylon in 539 BCE." },
            { year: -500, label: "Confucius, the Buddha, Greek philosophy", detail: "Roughly contemporary, without contact." },
            { year: -330, label: "Alexander conquers Persia", detail: "Then Hellenistic kingdoms from Egypt to Afghanistan." },
            { year: -261, label: "Ashoka's Kalinga war", detail: "The Maurya emperor turns to dhamma." },
            { year: -221, label: "Qin unifies China", detail: "Han dynasty from 206 BCE to 220 CE." },
            { year: -27, label: "Augustus, first Roman emperor", detail: "Rome and Han China each rule perhaps 50 to 60 million people." },
            { year: 476, label: "End of the western Roman Empire", detail: "The eastern empire continues to 1453." },
          ],
          caption: "Dates for Confucius and the Buddha are traditional or approximate; the Buddha's dates are debated by about a century.",
        },
        {
          kind: "md",
          md: md`### Segment 1: the axial age

In 1949 the German philosopher **Karl Jaspers** noticed something odd. Between about **800 and 200 BCE**, in several regions with little or no contact, thinkers appeared who shifted attention from ritual and kings to **universal ethics** and the inner life:

- **China:** Confucius (traditionally 551 to 479 BCE) on virtue, duty and right relationships; the Daoist texts attributed to Laozi.
- **India:** the Upanishads, the Buddha (about the 5th century BCE) and Mahavira of the Jains.
- **Persia:** Zoroastrian ideas of a cosmic struggle between truth and falsehood (Zoroaster's own dates are very uncertain).
- **Israel:** the Hebrew prophets, who judged kings by justice to the poor.
- **Greece:** Socrates, Plato and Aristotle, who asked how to live by reason.

Jaspers called it the **axial age** (Achsenzeit), an "axis" on which human history turned. Why then? Common suggestions: larger and wealthier states, **iron** tools and weapons, **coinage** and trade, cities full of strangers, and endless wars that made people ask what a good life is beyond loyalty to one ruler.

**Evidence strength: contested.** Critics say the label lumps very different traditions together, picks the period to fit, and leaves out others (for example, it says little about Africa or the Americas). Use it as a convenient label, not a law of history.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Karl Jaspers?",
          md: md`A German psychiatrist turned philosopher (1883 to 1969), one of the founders of existentialism. **When:** he wrote *The Origin and Goal of History* in 1949, just after the Second World War. **What was going on:** Germany had been ruled by the Nazis (Jaspers, whose wife was Jewish, was removed from his professorship in 1937 and the couple lived under threat), and Europe was in ruins. **Why it matters here:** Jaspers wanted a history of humanity that did not put Europe or Christianity at the centre, and found it in this shared turning point across Eurasia. That moral motive is one reason the idea appeals and one reason critics are wary of it.`,
        },
        {
          kind: "explain",
          prompt: "Why might large states, coins and cities full of strangers push people towards universal ethics rather than local custom?",
          answer: "In a village everyone knows everyone, and local custom and kinship decide how to treat people. In a big city or empire you deal daily with strangers from other tribes and gods, through trade and money, and local custom gives no answer. You need rules that apply to anyone: be honest, be just, treat others as you would be treated. Universal ethics is the moral software for a world of strangers.",
        },
        {
          kind: "md",
          md: md`### Segment 2: five empires in one table

| Empire | When | Defining facts |
|---|---|---|
| **Achaemenid Persia** | about 550 to 330 BCE | Founded by **Cyrus the Great**; the largest empire the world had seen, from Egypt to the Indus. Provinces under governors (satraps), the Royal Road of about 2,500 km, standard gold coins; local religions and customs respected. Ended by Alexander. |
| **Greece and the Hellenistic world** | 5th century to 1st century BCE | Small rival city-states; Athens' **democracy** (from 508 BCE) and philosophy; victory over Persian invasions (Marathon 490, Salamis 480). **Alexander the Great** (356 to 323 BCE) conquered Persia; his generals' kingdoms spread Greek language and cities from Egypt to Afghanistan. |
| **Rome** | Republic 509 BCE, emperors from 27 BCE | Grew from a city to rule the whole Mediterranean. **Roman law**, citizenship extended to all free men in 212 CE, roads, legions. The **Pax Romana** of about two centuries. |
| **Maurya India** | about 321 to 185 BCE | Founded by Chandragupta Maurya; under **Ashoka** most of the subcontinent. After the bloody Kalinga war he promoted **dhamma** (moral law) through edicts carved on rocks and pillars. |
| **Qin and Han China** | Qin 221 BCE; Han 206 BCE to 220 CE | The Qin unified China and standardised script, weights, coins and even axle widths. The Han kept the system, made **Confucianism** the state ideology and trained officials in it; trade routes later called the **Silk Road** linked it to the west. |

Around the year 1 CE, the Roman and Han empires each ruled perhaps **50 to 60 million** people (a Han census of 2 CE counted about 58 million), a quarter of humanity each. They knew of each other only vaguely, through traders and goods such as Chinese silk.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Cyrus the Great?",
          md: md`A Persian king from what is now southwestern Iran (died 530 BCE). **When and what:** from about 550 BCE he defeated the Medes, the rich kingdom of Lydia in Anatolia and, in 539 BCE, Babylon, creating the Achaemenid empire. **How he ruled:** he left local elites, temples and customs in place in return for tribute and loyalty; the Hebrew Bible praises him for allowing exiled Judeans to return to Jerusalem and rebuild their temple. **Why it matters:** he set the model of the tolerant multi-ethnic empire. **A myth to avoid:** the clay Cyrus Cylinder in the British Museum is often called "the first charter of human rights". Historians see it as a traditional Mesopotamian royal proclamation, generous for its time but not a declaration of rights.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Alexander the Great and Ashoka?",
          md: md`**Alexander** (356 to 323 BCE) was king of Macedon, a kingdom north of the Greek city-states, and a pupil of Aristotle. From 334 BCE he defeated the Persian empire and marched as far as the Indus before his army refused to go on; he died in Babylon aged 32 and his generals divided his empire. The Hellenistic kingdoms they founded spread Greek language and culture across the Middle East (including the Seleucid outpost on Failaka). **Ashoka** (reigned about 268 to 232 BCE) was the third Maurya emperor of India. After conquering Kalinga (today's Odisha) around 261 BCE with huge loss of life, he expressed remorse in one of his rock edicts and promoted non-violence, tolerance and moral conduct, and supported the spread of Buddhism. His edicts are among the oldest deciphered writing in India.`,
        },
        {
          kind: "explain",
          prompt: "Persia, Rome and Han China were very different, yet they used similar tools. Why would roads, standard coins and a standard script matter so much for holding an empire together?",
          answer: "An empire is a giant coordination problem: the centre must hear about trouble, send soldiers and collect taxes across thousands of kilometres. Roads and post systems move information and armies; standard coins and weights let taxes and trade be counted the same way everywhere; a standard script lets officials far apart read the same orders. Without them, distant provinces drift into independence because the centre cannot see or reach them.",
        },
        { kind: "sources", refs: ["pl12-r4"] },
      ],
    },
    {
      layer: "applied",
      title: "Force, money and ideas: what held empires together, and the fall of Rome",
      blocks: [
        {
          kind: "matrix",
          title: "How long did the classical empires' founding dynasties last?",
          xAxis: ["Relied mainly on force", "Added a shared idea or law"],
          yAxis: ["Short-lived (decades)", "Long-lived (centuries)"],
          cells: [
            { label: "Qin China", detail: "Ruled by harsh Legalist law and force; collapsed 15 years after unifying China (221 to 206 BCE)." },
            { label: "Rome, Han, later Persian rule", detail: "Roman law and citizenship; Han Confucian officials; Persian tolerance and royal ideology: centuries each." },
            { label: "Alexander's single empire", detail: "Built on conquest and one man; split at his death in 323 BCE (his successor kingdoms lasted longer)." },
            { label: "Maurya India", detail: "Ashoka's dhamma was real, but the dynasty ended about 50 years after him, so ideas are not enough on their own." },
          ],
          caption: "A simplification for discussion, not a proof: the bottom-right cell is the warning that ideas help but do not guarantee survival.",
        },
        {
          kind: "md",
          md: md`### Segment 3: why did the western Roman Empire fall?

The facts first. In 395 CE the empire was divided for good into a western half (ruled from Milan, later Ravenna) and an eastern half (ruled from **Constantinople**, today's Istanbul). In the 5th century, Germanic groups such as the Goths and Vandals, many themselves pushed west by the **Huns**, settled inside the western empire, sometimes as allies, sometimes as invaders. Rome itself was sacked in 410 and 455. In **476 CE**, a Germanic general, Odoacer, deposed the last western emperor, a boy called Romulus Augustulus, and did not bother to name a new one. The **eastern** empire continued for almost another thousand years (lesson 4).

The explanations historians argue over:

| Explanation | Who argues it | The idea |
|---|---|---|
| **Moral and religious decline** | Edward Gibbon, *Decline and Fall* (1776 to 1789) | Luxury and Christianity sapped civic virtue. Few historians accept this today in that form. |
| **Invasions and migrations** | Peter Heather, Bryan Ward-Perkins | External pressure (the Huns, then Germanic groups) broke a still-functioning state. Ward-Perkins stresses the real collapse in living standards. |
| **Overstretch and fiscal strain** | Many | Too long a border, too costly an army, too many civil wars between rival generals. |
| **Pandemics and climate** | Kyle Harper, *The Fate of Rome* (2017) | The Antonine plague (from 165 CE), later epidemics and a cooling climate weakened the empire's population and tax base. |
| **Transformation, not fall** | Peter Brown and the "late antiquity" school | Roman culture, law and Christianity continued in new kingdoms; "fall" is too dramatic. |

Most historians today combine several of these. The useful lesson is method: big events usually have several causes that interact.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Edward Gibbon?",
          md: md`An English historian (1737 to 1794). **When:** he published *The History of the Decline and Fall of the Roman Empire* in six volumes between 1776 and 1789, the years of the American and French revolutions. **What was going on:** Britain was building its own empire, and educated Europeans read Rome as a mirror of their own future. **Why he matters:** his book is still read as literature and set the question "why did Rome fall?" for later historians, though his blame on Christianity and luxury reflects Enlightenment views more than evidence.`,
        },
        {
          kind: "question",
          question: {
            id: "pl12-l03-p1",
            type: "mcq",
            prompt: "The Qin dynasty unified China in 221 BCE with harsh laws and standardisation, then collapsed within 15 years. The Han kept most of the Qin system but lasted about four centuries. What does the comparison suggest?",
            options: [
              "Standardisation is harmful to empires",
              "Administrative tools need legitimacy (here, Confucian ideas and a lighter hand) to last",
              "China was too large to govern",
              "The Han had better weapons",
            ],
            answer: 1,
            explanation: md`Same toolkit, different legitimacy. The Han softened Qin rule and tied the state to Confucian values and officials trained in them; that made the system acceptable to the elites who ran it.`,
            concepts: ["pl12.legitimacy", "pl12.classical-empire-toolkit"],
            difficulty: 2,
          },
        },
        {
          kind: "explain",
          prompt: "Why do historians distrust single-cause explanations of Rome's fall, such as \"Christianity weakened Rome\"?",
          answer: "Because the eastern half of the empire was at least as Christian and survived for another thousand years, so Christianity alone cannot explain why the west fell. More generally, an empire is a system under many pressures at once (borders, money, disease, civil war), and the outcome depends on how these interact. A single cause usually fails a simple comparison test like the east-west one.",
        },
        { kind: "sources", refs: ["pl12-r4"] },
      ],
    },
    {
      layer: "field",
      title: "So what for today",
      blocks: [
        {
          kind: "md",
          md: md`### Using this period well

- **Large organisations need shared ideas, not just orders and budgets.** The Han lasted where the Qin did not. A ministry or start-up that runs on force (rules enforced from above) and money alone is expensive to run and brittle; one where people accept the mission and see the rules as fair is cheaper and tougher.
- **Tolerate local differences, standardise the essentials.** Persia let each province keep its gods and customs but standardised coins, taxes and roads. That is still good design for any federation or group of companies.
- **Test single causes with a comparison.** Rome's east survived; that kills several popular explanations of the west's fall.

**Say it well:** "Around 500 BCE, without any contact, China had Confucius, India the Buddha and Greece Socrates. Jaspers called it the axial age. Historians argue about whether it is one thing, but it is a striking pattern."

**Another good line:** the motto on the main New York post office building, "Neither snow nor rain nor heat nor gloom of night stays these couriers from the swift completion of their appointed rounds", is adapted from what the Greek historian Herodotus wrote about the mounted couriers of the Persian empire.`,
        },
        {
          kind: "xref",
          to: "pl10-l02",
          note: "Confucius and Aristotle, two axial-age thinkers, are covered as ideas (the right names, the golden mean, practical wisdom) in pl10.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"Rome fell in 476, and that was the end of the Roman Empire."** The eastern empire, which called itself Roman, lasted until 1453.
- **"Athenian democracy was like ours."** Only adult male citizens voted: women, slaves and foreigners, most of the population, did not.
- **"The Cyrus Cylinder is the first human rights charter."** A modern overstatement.
- **"The Silk Road was one road."** It was a network of routes, by land and sea, and the name was coined in 1877 by the German geographer Ferdinand von Richthofen.
- **Treating the axial age as proven.** It is a contested label.`,
        },
        {
          kind: "question",
          question: {
            id: "pl12-l03-p2",
            type: "short",
            prompt: md`You are asked to give a two-minute talk to new graduate hires at the ministry on "what ancient empires teach about running a large organisation". Write the core of it in 100 to 150 words, using at least two empires from this lesson accurately.`,
            rubric: [
              "Uses at least two empires accurately (for example Persia, Qin and Han, Rome, Maurya).",
              "Makes the point about tools: communication, standard measures and written rules.",
              "Makes the point about legitimacy: shared ideas or fair rules outlast force alone (for example Qin versus Han).",
              "Includes a caution or limit (ideas are not enough alone, as the Maurya case shows; or single causes rarely explain outcomes).",
              "Connects to the ministry concretely and stays within 100 to 150 words.",
            ],
            modelAnswer: md`"Two thousand years ago, Persia, Rome and Han China each ran tens of millions of people across thousands of kilometres, with no phones. They all used the same tools: roads and couriers to move information, standard coins and measures so everyone counted the same way, and written rules. Persia added a clever principle: standardise the essentials, but let each province keep its customs. And there is a warning from China. The Qin unified the country in 221 BCE with harsh laws and fell in 15 years. The Han kept the same system but tied it to Confucian ideas that officials believed in, and lasted four centuries. Systems need legitimacy. For us: our procedures are the roads and coins, but people follow them well only when they see why they are fair. Ideas are not enough alone, though: the Maurya empire had a great one and still fell soon after Ashoka."`,
            explanation: md`A good answer pairs a tool lesson with a legitimacy lesson and keeps facts accurate and dated.`,
            concepts: ["pl12.classical-empire-toolkit", "pl12.legitimacy"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl12-l03-q1",
      type: "order",
      prompt: "Put these events in order, oldest first.",
      items: [
        "Cyrus the Great takes Babylon",
        "Alexander the Great conquers the Persian empire",
        "The Qin unify China",
        "Augustus becomes the first Roman emperor",
        "The last western Roman emperor is deposed",
      ],
      explanation: md`539 BCE; 330 BCE; 221 BCE; 27 BCE; 476 CE.`,
      concepts: ["pl12.classical-empire-toolkit", "pl12.fall-of-rome"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl12-l03-q2",
      type: "mcq",
      prompt: "What is the strongest criticism of Jaspers's idea of the axial age?",
      options: [
        "None of the thinkers named actually existed",
        "It lumps different traditions together, picks the period to fit and leaves out other regions, so it is a label more than an explanation",
        "All the thinkers lived in the same city",
        "It was invented by the Roman historian Tacitus",
      ],
      answer: 1,
      explanation: md`The thinkers are real, but whether they share a single "turn" that one cause explains is contested.`,
      concepts: ["pl12.axial-age"],
      difficulty: 2,
    },
    {
      id: "pl12-l03-q3",
      type: "multi",
      prompt: "Which were common tools of the classical empires for holding territory together? (Select all that apply.)",
      options: [
        "Roads and courier systems",
        "Standard coins and weights",
        "Universal suffrage",
        "Governors of provinces answering to the centre",
        "Tolerance of local customs in return for tax and loyalty",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`Voting for all adults is a modern idea; even Athens limited the vote to adult male citizens, and the empires were ruled by kings or emperors.`,
      concepts: ["pl12.classical-empire-toolkit"],
      difficulty: 1,
    },
    {
      id: "pl12-l03-q4",
      type: "mcq",
      prompt: "After the Kalinga war, what did the Maurya emperor Ashoka do that historians highlight?",
      options: [
        "Unified China",
        "Promoted dhamma (moral conduct, tolerance, non-violence) through edicts carved on rocks and pillars, and supported Buddhism",
        "Founded the city of Alexandria",
        "Wrote the Arthashastra",
      ],
      answer: 1,
      explanation: md`His edicts express remorse for Kalinga and promote moral rule. The Arthashastra is attributed to Kautilya, a minister of Chandragupta, Ashoka's grandfather (its dating is debated).`,
      concepts: ["pl12.legitimacy"],
      difficulty: 2,
    },
    {
      id: "pl12-l03-q5",
      type: "decision",
      prompt: md`At a diwaniya, someone says confidently: "Rome fell because it became Christian and lost its fighting spirit." What is your best reply?`,
      options: [
        { text: "Agree: Gibbon said so.", score: 0.1, feedback: "Gibbon did argue something like this in 1776, but few historians accept it today." },
        { text: "Point out that the eastern half was just as Christian and lasted another thousand years, and that historians combine several causes: invasions, civil wars, money, disease.", score: 1, feedback: "The comparison test is decisive and polite, and you add the modern view." },
        { text: "Say religion had nothing to do with anything in history.", score: 0.2, feedback: "An overcorrection: religion mattered greatly, just not as a single cause of the fall." },
      ],
      explanation: md`The east-west comparison is the quickest way to test a single-cause story about Rome.`,
      concepts: ["pl12.fall-of-rome"],
      difficulty: 2,
    },
    {
      id: "pl12-l03-q6",
      type: "mcq",
      prompt: "Why did the Han dynasty last about four centuries when the Qin, which built the same unified system, lasted 15 years?",
      options: [
        "The Han abolished standard coins",
        "The Han kept the Qin's administrative tools but softened its harsh rule and tied the state to Confucian values and officials",
        "The Han conquered Rome",
        "The Qin had no army",
      ],
      answer: 1,
      explanation: md`Same tools, different legitimacy: a recurring pattern in the history of states.`,
      concepts: ["pl12.legitimacy"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl12-l03-f1", front: "The axial age: who named it, and what period?", back: "Karl Jaspers (1949): roughly 800 to 200 BCE.", concepts: ["pl12.axial-age"] },
    { id: "pl12-l03-f2", front: "Axial age: one thinker each from China, India and Greece", back: "Confucius; the Buddha; Socrates (or Plato, Aristotle).", concepts: ["pl12.axial-age"] },
    { id: "pl12-l03-f3", front: "Why might big states and cities of strangers produce universal ethics?", back: "Local custom and kinship cannot guide dealings with strangers; rules that apply to anyone are needed.", concepts: ["pl12.axial-age"] },
    { id: "pl12-l03-f4", front: "When does the axial age idea fail as an explanation?", back: "When used as a law: it lumps different traditions together, picks the dates to fit and leaves out other regions.", concepts: ["pl12.axial-age"] },
    { id: "pl12-l03-f5", front: "Cyrus the Great's model of empire", back: "Conquer, then keep local elites, temples and customs in return for tribute and loyalty (Persia, from about 550 BCE).", concepts: ["pl12.classical-empire-toolkit"] },
    { id: "pl12-l03-f6", front: "Qin versus Han China: the lesson", back: "Same unified administrative system; the Qin ruled by harsh force and fell in 15 years, the Han added Confucian legitimacy and lasted about four centuries.", concepts: ["pl12.legitimacy"] },
    { id: "pl12-l03-f7", front: "What did Ashoka do after the Kalinga war (about 261 BCE)?", back: "Expressed remorse and promoted dhamma (moral rule, tolerance, non-violence) through rock and pillar edicts.", concepts: ["pl12.legitimacy"] },
    { id: "pl12-l03-f8", front: "When did the western Roman Empire end, and when did the eastern?", back: "West: 476 CE. East (Byzantium, still calling itself Roman): 1453.", concepts: ["pl12.fall-of-rome"] },
    { id: "pl12-l03-f9", front: "Why can't Christianity alone explain the fall of the western Roman Empire?", back: "The eastern half was just as Christian and survived another thousand years.", concepts: ["pl12.fall-of-rome"] },
    { id: "pl12-l03-f10", front: "Kyle Harper's explanation for Rome's decline (The Fate of Rome, 2017)", back: "Pandemics (from the Antonine plague of 165 CE) and climate change weakened the empire's population and tax base.", concepts: ["pl12.fall-of-rome"] },
    { id: "pl12-l03-f11", front: "In a ministry or start-up, what is the Han lesson?", back: "Procedures and budgets (force and money) are brittle alone; people follow rules well when they accept the mission and see the rules as fair.", concepts: ["pl12.legitimacy"] },
  ],
};

export default lesson;
