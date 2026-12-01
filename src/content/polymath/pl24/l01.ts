import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl24-l01",
  title: "From Hammurabi to Roman law: why law is written down",
  summary:
    "The first written laws of Mesopotamia (Ur-Nammu and Hammurabi), the eye for an eye as a limit rather than a licence, the Roman Twelve Tables and the classical jurists, and the long road from Justinian's compilation through Bologna and Napoleon to the civil codes of Egypt and Kuwait.",
  minutes: 30,
  takeaway:
    "Writing law down and publishing it moved power from the ruler's mood to a rule anyone could read; Roman law turned those rules into a system that still shapes Kuwait's codes.",
  apply:
    "This week, pick one rule that governs your work (a procurement threshold, a safety rule, a delegation limit). Find where it is written and whether a contractor could have read it before it applied to them. Note one rule that exists only as 'how we do things' and ask whether it should be written down.",
  objectives: [
    "You can place Ur-Nammu, Hammurabi, the Twelve Tables and Justinian in order and say what each contributed.",
    "You can explain why publishing law matters and why 'an eye for an eye' was a limit, not a licence.",
    "You can say honestly what historians debate about Hammurabi's code (statute or royal showpiece).",
    "You can trace the chain from Roman law to the civil codes of Egypt and Kuwait.",
  ],
  concepts: [
    { id: "pl24.hammurabi-code", name: "Code of Hammurabi", description: "About 282 laws carved on a stone stele by King Hammurabi of Babylon around 1754 BCE: one of the oldest and most complete surviving law collections, with penalties that depend on social class.", competency: "pl-society", related: ["pl24.lex-talionis", "pl24.written-law"] },
    { id: "pl24.lex-talionis", name: "Lex talionis (an eye for an eye)", description: "The principle that punishment should match the harm: no more than an eye for an eye. Found in Hammurabi, the Torah and, with the option of compensation or forgiveness, in Islamic qisas.", competency: "pl-society", related: ["pl24.hammurabi-code"] },
    { id: "pl24.written-law", name: "Publicity of law", description: "The idea that law should be written down and published so people can know it in advance and so officials cannot invent it case by case; a root of the rule of law.", competency: "pl-society", related: ["pl24.hammurabi-code", "pl24.roman-law", "pl24.rule-of-law"] },
    { id: "pl24.roman-law", name: "Roman law", description: "The legal system of ancient Rome, from the Twelve Tables (about 450 BCE) to the classical jurists (1st to 3rd centuries CE): a body of reasoned categories (persons, property, obligations, contracts) that became the base of the civil law tradition.", competency: "pl-society", related: ["pl24.corpus-juris", "pl24.civil-law"] },
    { id: "pl24.corpus-juris", name: "Justinian's Corpus Juris Civilis", description: "The compilation of Roman law ordered by the Byzantine emperor Justinian (529 to 534 CE), including the Digest of jurists' opinions; rediscovered in Bologna around 1100 and taught across Europe.", competency: "pl-society", related: ["pl24.roman-law", "pl24.civil-law"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The first written laws and the Roman system",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every contract you sign at the ministry sits on top of about 4,000 years of legal invention. The way Kuwaiti law handles a delayed contractor or a defective building traces back, through Cairo and Paris, to Rome. And one of the oldest laws on record is about an engineer: a builder whose house collapses. Knowing this story lets you explain where law comes from, and why "write it down and publish it" is still the best protection against arbitrary power.`,
        },
        {
          kind: "timeline",
          title: "From the first law codes to modern codes",
          events: [
            { year: -2100, label: "Code of Ur-Nammu (Sumer)", detail: md`Oldest known surviving law collection; uses money fines for many injuries.` },
            { year: -1754, label: "Hammurabi's stele (Babylon)", detail: md`About 282 laws, date approximate.` },
            { year: -450, label: "Twelve Tables (Rome)", detail: md`Rome's first written law, displayed in the Forum.` },
            { year: 533, label: "Justinian's Digest", detail: md`Compiled in Constantinople from the classical jurists.` },
            { year: 1100, label: "Roman law taught at Bologna", detail: md`The Digest is rediscovered and studied (date approximate).` },
            { year: 1804, label: "Napoleon's Civil Code", detail: md`The model for civil codes worldwide.` },
            { year: 1901, label: "Hammurabi's stele found at Susa", detail: md`French excavators find it in today's Iran; now in the Louvre.` },
          ],
          caption: "Ancient dates are approximate. Note the gap: Roman law was nearly forgotten in western Europe for five centuries before Bologna.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Hammurabi, and what was Mesopotamia?",
          md: md`**Mesopotamia** ("between the rivers") is the land of the Tigris and Euphrates, mostly today's Iraq, Kuwait's neighbour. Around 3000 BCE it had the world's first cities and the first writing (cuneiform, wedge-shaped marks pressed into clay). **Hammurabi** was the sixth king of the First Dynasty of **Babylon**, a city on the Euphrates south of today's Baghdad. He reigned roughly 1792 to 1750 BCE and conquered rival city-states until he ruled most of Mesopotamia. A king of a new, mixed empire needed one standard of justice. Near the end of his reign he set up a black stone **stele** (an inscribed stone slab) over two metres tall showing him before **Shamash**, the sun god and god of justice, with his laws below. Centuries later, around 1150 BCE, an Elamite king carried it off as war booty to Susa, where French archaeologists found it in 1901.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: written, published law

| | |
|---|---|
| **Statement to memorise** | "Once a law is written and displayed, people can know it before they are judged by it, and the ruler is tied to his own words." |
| **Origin** | Mesopotamia. The **Code of Ur-Nammu** (Sumer, about 2100 BCE) is the oldest surviving law collection; **Hammurabi's** stele (about 1754 BCE) is the most complete. Its epilogue says the laws were set up so that the strong should not oppress the weak and so that the orphan and the widow should get justice, and invites any wronged man to have the stele read to him. |
| **Why it holds** | Unwritten law lives in the memory of whoever holds power, so it can be bent case by case. A public text is a **commitment**: it creates expectations that others can point to. |
| **Evidence strength** | **Contested on one point.** Historians debate whether Hammurabi's "code" was applied in courts like a statute. Thousands of Babylonian court and contract tablets survive, but they rarely cite it. Many scholars now read it as a royal showpiece and a model of wise judgements, which still shaped what people thought justice was. |
| **Canonical example** | Law 229 (in the classic L. W. King translation): if a builder builds a house badly and it collapses and kills the owner, the builder shall be put to death. Law 233: if the walls look like toppling, the builder must make them solid at his own cost. |
| **Your world** | Law 233 is a defects-liability clause. A modern FIDIC contract does the same with a defects notification period and a performance certificate, minus the death penalty. |
| **Say it well** | "The first lesson of Hammurabi is not cruelty, it is publicity: he carved the rules in stone so people could read them before they were judged." |`,
        },
        {
          kind: "explain",
          prompt: "Why would a king want to bind himself by carving his laws on a public stone? What did ordinary people gain, and what did the king gain?",
          answer: md`People gained predictability: they could know in advance what was forbidden and what the penalty was, and point to the text if a judge strayed. The king gained legitimacy: he presented himself as the gods' chosen guardian of justice across a newly conquered and mixed empire, and one standard made it easier to govern. Publicity is a trade: the ruler gives up some discretion in exchange for trust and authority.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: an eye for an eye, as a limit

| | |
|---|---|
| **Statement to memorise** | "Lex talionis (Latin, 'the law of retaliation'): punishment should match the harm, and no more." |
| **Origin** | Hammurabi law 196: if a man destroys the eye of another man, his eye shall be destroyed. The same formula appears in the Torah (Exodus 21), and the Qur'an (5:45) recalls it as prescribed for the Children of Israel and adds that whoever forgoes retaliation as charity, it is an expiation for him. In Islamic law this becomes **qisas**, with the victim's family able to accept **diya** (compensation) or forgive (Qur'an 2:178). |
| **Why it holds** | In a world of blood feuds, one killing could lead to ten. Fixing the response at "one eye for one eye" stops escalation. It is a **ceiling**, not a command to take revenge. |
| **Evidence strength** | **Solid** as a description of the texts. Note that the older Ur-Nammu code used money fines for many injuries, so "retaliation first, compensation later" is a myth. |
| **The catch** | In Hammurabi, the scale depended on **class**: the eye of a free man cost an eye; a commoner's eye cost one mina of silver (law 198); a slave's eye cost half the slave's value, paid to the owner (law 199). Equal punishment applied only among equals. |
| **Non-example** | A modern fixed fine for a traffic offence is not lex talionis: it is a penalty set by the state, not a mirror of the harm done to a victim. |
| **Say it well** | "'An eye for an eye' was originally a brake: only one eye, not your whole family." |`,
        },
        {
          kind: "explain",
          prompt: "Hammurabi's laws punish the same injury differently depending on whether the victim was a free man, a commoner or a slave. What does that tell you about how old the idea of 'equality before the law' is?",
          answer: md`It shows that early written law aimed at order and proportion, not equality. Each class had its own price. Equality before the law (one rule for everyone, rich or poor, ruler or ruled) is a much later idea that had to be fought for, and lesson 4 shows how slowly it arrived. Written law was a necessary step, because you cannot demand equal rules until the rules are public.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Roman Republic, and what were the Twelve Tables?",
          md: md`**Rome** began as a small city in central Italy. By tradition it threw out its kings in 509 BCE and became a **republic** run by elected magistrates and a Senate of aristocratic families, the **patricians**. Ordinary citizens, the **plebeians**, complained that the law was kept secret by patrician priests and judges, who could interpret it as they liked. After a long struggle, a board of ten men wrote the law down in about 451 to 450 BCE and displayed it in the Forum, the city's main square, on twelve tablets: the **Twelve Tables**. The originals are lost; we know them from quotations by later writers. Over the next 900 years Rome grew into an empire around the whole Mediterranean, and its law grew with it.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Roman law, the first legal system

| | |
|---|---|
| **Statement to memorise** | "Rome turned lists of rules into a system: general categories (persons, things, obligations, actions) and professional jurists who reasoned from them." |
| **Origin** | The Twelve Tables, then centuries of decisions by magistrates and, from about the 1st century BCE to the 3rd century CE, the **classical jurists** (Gaius, Papinian, Ulpian, Paul), private legal experts whose written opinions carried great authority. |
| **Why it holds** | Categories let you decide new cases. If you know what a contract of sale is, what a lease is and what damage is, you can handle a dispute no one has seen before. That is the step from a list to a **system**. |
| **What survives** | Contract types, property and possession, the idea of a legal person beyond its members, and maxims such as the Digest's "proof lies on the one who asserts, not on the one who denies" (Paul, Digest 22.3.2). Islamic law has a well-known parallel: "proof is on the claimant, and the oath on the one who denies". |
| **Myth to avoid** | "Pacta sunt servanda" (agreements must be kept) is often called Roman. As a general maxim it was developed by medieval canon lawyers, building on Roman and biblical ideas. |
| **Say it well** | "Hammurabi gave us written rules; Rome gave us legal reasoning: categories that let a judge decide a case nobody had imagined." |`,
        },
        { kind: "sources", refs: ["pl24-r1", "pl24-r2"] },
      ],
    },
    {
      layer: "applied",
      title: "How Rome reached Kuwait",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was Justinian, and why did Roman law nearly vanish?",
          md: md`The Roman Empire split into a western and an eastern half. The western half, centred on Italy, collapsed in 476 CE under Germanic invasions, and legal learning there faded. The eastern half, ruled from **Constantinople** (today's Istanbul), survived for another thousand years; historians call it the **Byzantine Empire**. **Justinian** ruled it from 527 to 565, a century before the rise of Islam. He tried to reconquer the west, built the Hagia Sophia, and ordered a team led by his minister **Tribonian** to compile all of Roman law: the **Code** of imperial laws (529, revised 534), the **Digest** of jurists' opinions (533) and the **Institutes**, a textbook (533). Later scholars called the whole set the **Corpus Juris Civilis** ("body of civil law").`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What happened in Bologna and with Napoleon?",
          md: md`In the late eleventh century a manuscript of the Digest resurfaced in Italy. In **Bologna**, a trading city in northern Italy, a teacher named **Irnerius** began lecturing on it around 1100, and students came from all over Europe. Bologna is often called Europe's oldest university (Fez's al-Qarawiyyin, founded in 859, is often cited as older still). Graduates spread Roman law as the **ius commune**, the shared learned law of Europe. Seven centuries later, **Napoleon Bonaparte**, the general who took power in France after the French Revolution of 1789, had Roman-based French law rewritten as one clear code: the **Code civil** of 1804. His armies and his prestige carried it across Europe, and it became the model for codes from Latin America to Egypt.`,
        },
        {
          kind: "flow",
          title: "The causal chain from Rome to Kuwait",
          steps: [
            { label: "Twelve Tables and jurists", detail: "Rome builds legal categories (about 450 BCE to 235 CE)." },
            { label: "Justinian's compilation", detail: "Roman law preserved in one set of books (529 to 534)." },
            { label: "Bologna and the ius commune", detail: "Universities teach Roman law to Europe's lawyers (from about 1100)." },
            { label: "Napoleon's Code civil", detail: "Learned law becomes one national code (1804)." },
            { label: "Egypt's codes", detail: "French-based codes from the 1870s; the 1948 Civil Code drafted by al-Sanhuri." },
            { label: "Kuwait's codes", detail: "From about 1960, codes drafted with Egyptian help; Civil Code 1980." },
          ],
          caption: "Each link is covered in this module: Egypt and Kuwait in lesson 3. Dates after Rome are anchors, not exact moments of change.",
        },
        {
          kind: "explain",
          prompt: "Roman law was written for an empire that fell in the west in 476 CE. Why did it end up shaping a contract signed in Kuwait today? Name the two moments when it was saved from being forgotten.",
          answer: md`It survived because it was a system of reusable categories, not local rules, so later societies could borrow it. It was saved twice: when Justinian had it compiled in Constantinople in the 530s, and when the Digest was rediscovered and taught at Bologna from about 1100. From there it became Europe's learned law, Napoleon codified it in 1804, Egypt adopted French-style codes, and Kuwait drew on Egyptian codes when it modernised its law around 1960.`,
        },
        {
          kind: "question",
          question: {
            id: "pl24-l01-p1",
            type: "mcq",
            prompt: md`A colleague says: "Hammurabi invented written law, and his laws were the first to use compensation instead of revenge." What is the best correction?`,
            options: [
              "Both parts are right.",
              "Older collections exist (Ur-Nammu, about 2100 BCE), and Ur-Nammu already used money fines for many injuries; Hammurabi used retaliation among equals.",
              "Hammurabi's laws were not written; they were oral tradition recorded by the Greeks.",
              "Written law was invented by the Romans with the Twelve Tables.",
            ],
            answer: 1,
            explanation: md`Hammurabi's code is the most complete early collection, not the first. Ur-Nammu's is about 350 years older and relied on fines for many injuries; Hammurabi's applied an eye for an eye among free men and payments for lower classes.`,
            concepts: ["pl24.hammurabi-code", "pl24.lex-talionis"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using the story well",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people tell this story",
          md: md`- **"Hammurabi was the first law."** No: Ur-Nammu is older, and there are other Mesopotamian collections (Lipit-Ishtar, Eshnunna).
- **"An eye for an eye means revenge."** It was a limit on revenge, and in Islamic law the victim's side may take compensation or forgive.
- **"Hammurabi's code was the law of the land, applied by every judge."** Historians debate this; say "a famous collection of laws" rather than "the statute book of Babylon".
- **"Roman law is dead."** Its categories live in every civil code, including Kuwait's.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting exact details",
          md: md`- Mesopotamian dates follow the commonly used "middle chronology" and can be off by decades.
- Law numbers (196, 198, 199, 229, 233) follow the standard modern numbering; wording differs between translations (King's 1915 translation is old; Martha Roth's is the scholarly standard).
- The date of the Digest manuscript's rediscovery and of Irnerius's teaching are traditional approximations.`,
        },
        {
          kind: "question",
          question: {
            id: "pl24-l01-p2",
            type: "short",
            prompt: md`A young engineer on your team jokes that Hammurabi would have executed half the contractors in Kuwait. Write what you would say back (about 100 to 150 words): use law 229 or 233, explain why publishing the law mattered, and connect it to the defects clause in your own contracts.`,
            rubric: [
              "Uses law 229 (builder put to death if the house collapses and kills the owner) or law 233 (builder repairs at his own cost) accurately.",
              "Explains that the code was carved and displayed so that people could know the rules in advance.",
              "Notes that the penalty reflected the time and a class-based society, without mocking.",
              "Connects to a modern defects-liability clause or performance certificate in a construction contract.",
              "Keeps it light and accurate, about 100 to 150 words.",
            ],
            modelAnswer: md`"Maybe, but notice what he got right. Law 229 says that if a builder's house collapses and kills the owner, the builder dies; law 233 says that if the walls start to lean, the builder fixes them at his own cost. The punishment is from a harsh age, nearly 4,000 years ago, but the principle is ours: the builder is responsible for defects. Our contracts do the same with a defects notification period and retention money. The bigger point is that Hammurabi carved the rules on a stone where people could read them. A contractor in Babylon knew the rule before he built. That is why we publish tender rules and conditions before bids, not after."`,
            explanation: md`The strong answer turns a joke into the two lasting ideas: liability for defects and publicity of law.`,
            concepts: ["pl24.hammurabi-code", "pl24.written-law"],
            difficulty: 1,
          },
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl24" }, caption: "The four lessons of this module and how their ideas connect." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl24-l01-q1",
      type: "order",
      prompt: "Put these in chronological order, oldest first.",
      items: [
        "Code of Ur-Nammu",
        "Hammurabi's stele",
        "The Twelve Tables",
        "Justinian's Digest",
        "Roman law taught at Bologna",
        "Napoleon's Civil Code",
      ],
      explanation: md`About 2100 BCE, about 1754 BCE, about 450 BCE, 533 CE, about 1100, 1804.`,
      concepts: ["pl24.hammurabi-code", "pl24.roman-law", "pl24.corpus-juris"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl24-l01-q2",
      type: "mcq",
      prompt: "Why did Rome's plebeians demand the Twelve Tables?",
      options: [
        "They wanted harsher punishments for crime.",
        "Law was kept and interpreted by patrician priests and judges, so ordinary citizens could not know or check it.",
        "The emperor ordered a code to unify his conquests.",
        "Greek merchants required written contracts.",
      ],
      answer: 1,
      explanation: md`Publishing the law took interpretation out of the exclusive hands of the aristocracy. Rome was a republic at the time, with no emperor.`,
      concepts: ["pl24.written-law", "pl24.roman-law"],
      difficulty: 1,
    },
    {
      id: "pl24-l01-q3",
      type: "multi",
      prompt: "Which statements about lex talionis are accurate? (Select all that apply.)",
      options: [
        "It set a ceiling on retaliation: no more than the harm done.",
        "In Hammurabi's code it applied equally to free men, commoners and slaves.",
        "In Islamic qisas the victim's family may accept compensation (diya) or forgive.",
        "It appears in the Torah as well as in Hammurabi's code.",
      ],
      answer: [0, 2, 3],
      explanation: md`Hammurabi's talion applied among equals; injuries to commoners and slaves were paid for in silver. The formula appears in Exodus 21, and the Qur'an (2:178, 5:45) allows compensation or forgiveness.`,
      concepts: ["pl24.lex-talionis", "pl24.hammurabi-code"],
      difficulty: 2,
    },
    {
      id: "pl24-l01-q4",
      type: "mcq",
      prompt: "What do many historians now argue about Hammurabi's code?",
      options: [
        "It was a forgery made by the excavators in 1901.",
        "It was the binding statute applied in every Babylonian court case.",
        "Court records rarely cite it, so it may have been a royal showpiece and model of wise judgements rather than a statute.",
        "It was copied from the Twelve Tables.",
      ],
      answer: 2,
      explanation: md`Surviving court and contract tablets seldom refer to it, which is why many scholars read it as royal self-presentation and legal wisdom rather than a statute in the modern sense. The point is debated.`,
      concepts: ["pl24.hammurabi-code"],
      difficulty: 2,
    },
    {
      id: "pl24-l01-q5",
      type: "mcq",
      prompt: "What made Roman law a system rather than a list of rules?",
      options: [
        "It was the longest law code of the ancient world.",
        "It used general categories (persons, things, obligations, actions) and professional jurists who reasoned from them to new cases.",
        "It was enforced by the army.",
        "It was written in Latin.",
      ],
      answer: 1,
      explanation: md`Categories and jurists' reasoning let Roman law decide cases nobody had foreseen, which is why later societies could borrow it.`,
      concepts: ["pl24.roman-law"],
      difficulty: 1,
    },
    {
      id: "pl24-l01-q6",
      type: "short",
      prompt: "Explain in two or three sentences how Roman law reached Kuwait's Civil Code. Name at least three links in the chain.",
      rubric: [
        "Justinian's compilation preserved Roman law (6th century).",
        "Its rediscovery and teaching at Bologna (about 1100) spread it across Europe.",
        "Napoleon's Code civil (1804) turned it into a national code that others copied.",
        "Egypt adopted French-style codes, and Kuwait drew on Egyptian codes from about 1960.",
      ],
      modelAnswer: md`Justinian compiled Roman law in Constantinople in the 530s; Bologna rediscovered and taught it from about 1100, making it Europe's shared learned law. Napoleon codified French law in 1804, Egypt adopted French-style codes (and in 1948 a new Civil Code by al-Sanhuri), and Kuwait drew on Egyptian models when it codified its law from about 1960, including the 1980 Civil Code.`,
      explanation: md`Any three correct links in order earn the point; the causal logic (preserve, teach, codify, borrow) matters more than the dates.`,
      concepts: ["pl24.corpus-juris", "pl24.roman-law"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl24-l01-f1", front: "Who was Hammurabi, and when did he set up his law stele?", back: "King of Babylon (in today's Iraq) who united most of Mesopotamia; about 1754 BCE.", concepts: ["pl24.hammurabi-code"] },
    { id: "pl24-l01-f2", front: "What is the oldest known surviving law collection?", back: "The Code of Ur-Nammu (Sumer, about 2100 BCE), about 350 years before Hammurabi.", concepts: ["pl24.hammurabi-code"] },
    { id: "pl24-l01-f3", front: "Why does publishing law matter (Hammurabi, the Twelve Tables)?", back: "People can know the rule before they are judged, and rulers cannot invent the law case by case.", concepts: ["pl24.written-law"] },
    { id: "pl24-l01-f4", front: "Lex talionis ('an eye for an eye'): licence or limit?", back: "A limit: punishment no greater than the harm, to stop feuds escalating.", concepts: ["pl24.lex-talionis"] },
    { id: "pl24-l01-f5", front: "In Hammurabi's code, what did destroying a commoner's eye cost?", back: "One mina of silver (law 198), not an eye: penalties depended on social class.", concepts: ["pl24.lex-talionis"] },
    { id: "pl24-l01-f6", front: "Hammurabi law 229 (the builder law)", back: "If a badly built house collapses and kills the owner, the builder is put to death.", concepts: ["pl24.hammurabi-code"] },
    { id: "pl24-l01-f7", front: "Why did Rome's plebeians demand the Twelve Tables (about 450 BCE)?", back: "Patrician priests and judges kept the law secret and interpreted it as they liked.", concepts: ["pl24.written-law", "pl24.roman-law"] },
    { id: "pl24-l01-f8", front: "What did Justinian's Digest (533 CE) contain?", back: "Extracts from the opinions of Rome's classical jurists, organised by subject.", concepts: ["pl24.corpus-juris"] },
    { id: "pl24-l01-f9", front: "Why was the rediscovery of the Digest at Bologna (about 1100) a turning point?", back: "It made Roman law the shared learned law taught to Europe's lawyers, the root of the civil law tradition.", concepts: ["pl24.corpus-juris"] },
    { id: "pl24-l01-f10", front: "Myth check: is 'pacta sunt servanda' a classical Roman maxim?", back: "Not as a general maxim: medieval canon lawyers developed it from Roman and biblical ideas.", concepts: ["pl24.roman-law"] },
    { id: "pl24-l01-f11", front: "At the ministry, where does 'publicity of law' apply to your tenders?", back: "Rules and evaluation criteria must be published before bids, so bidders can know them in advance.", concepts: ["pl24.written-law"] },
  ],
};

export default lesson;
