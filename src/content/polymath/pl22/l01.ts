import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl22-l01",
  title: "The world's great belief traditions: a fair map",
  summary:
    "A neutral, historical map of the world's major religions and belief systems: the Abrahamic family (Judaism, Christianity, Islam), the traditions born in India (Hinduism, Buddhism, Jainism, Sikhism), the traditions of China (Confucianism, Daoism), and the growing share of people with no religious affiliation. Plus two tools from the academic study of religion: Ninian Smart's dimensions of religion and the discipline of describing a faith as its own followers would recognise.",
  minutes: 35,
  takeaway:
    "The great traditions are best understood as families with shared roots and different answers; describe each as its followers would recognise it, and compare like with like.",
  apply:
    "This week, ask one colleague or friend from a tradition other than your own about one practice that matters to them. Afterwards write three sentences describing it that they would accept as fair, and show them if you can.",
  objectives: [
    "You can place the major traditions in three families (Abrahamic, Indian, Chinese) with their founders or origins, core ideas and spread.",
    "You can give rough world shares of the main religious groups and the size of the unaffiliated group, with the source and its caveats.",
    "You can use Ninian Smart's dimensions to compare traditions without ranking them.",
    "You can describe a tradition other than your own in a way its followers would recognise, and avoid the common traps.",
  ],
  concepts: [
    { id: "pl22.religion-families", name: "Families of traditions", description: "Comparative scholars group the major traditions by shared history: the Abrahamic family from the Near East, the traditions born in India, and the traditions of China; each family shares stories, concepts or vocabulary.", competency: "pl-philosophy", related: ["pl22.abrahamic", "pl22.indian-traditions", "pl22.chinese-traditions"] },
    { id: "pl22.abrahamic", name: "The Abrahamic traditions", description: "Judaism, Christianity and Islam: monotheistic traditions that trace their story to Abraham (Ibrahim), share prophets and a belief in one God who speaks to humanity, and differ on revelation, the status of Jesus and the final scripture.", competency: "pl-philosophy", related: ["pl22.religion-families"] },
    { id: "pl22.indian-traditions", name: "Traditions born in India", description: "Hinduism, Buddhism, Jainism and Sikhism: they share a vocabulary of karma, rebirth (samsara) and liberation (moksha or nirvana), though Sikhism is strictly monotheistic and Buddhism does not centre on a creator God.", competency: "pl-philosophy", related: ["pl22.religion-families"] },
    { id: "pl22.chinese-traditions", name: "Traditions of China", description: "Confucianism (ethics of relationships, ritual and humaneness) and Daoism (harmony with the dao, effortless action), often practised together with Buddhism and folk religion rather than as exclusive memberships.", competency: "pl-philosophy", related: ["pl22.religion-families"] },
    { id: "pl22.smart-dimensions", name: "Smart's dimensions of religion", description: "Ninian Smart's framework: a tradition can be described along seven dimensions (ritual, narrative, experiential, social, ethical, doctrinal, material), which lets you compare without ranking.", competency: "pl-philosophy", related: ["pl22.describe-fairly"] },
    { id: "pl22.describe-fairly", name: "Describe as followers would recognise", description: "The working rule of the academic study of religion: describe a faith in terms its own followers would accept as fair, suspend judgement on its truth while describing (methodological agnosticism), and compare like with like.", competency: "pl-philosophy", related: ["pl22.smart-dimensions"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Three families of traditions, and how to describe them fairly",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Kuwait is home to people of many faiths: a Muslim majority and large communities of Christians and Hindus among residents from India, the Philippines, Egypt and elsewhere. At an international conference, a ministry visit abroad or a dinner with partners, religion comes up. Knowing the basic map, and talking about every tradition with accuracy and respect, is part of being a well-read person. It also protects you from the most common mistake people make: judging another faith by its worst examples while judging their own by its best.`,
        },
        {
          kind: "md",
          md: md`### The big picture first

About three people in four in the world identify with a religion. Scholars of **comparative religion** (the academic field that describes religions side by side without deciding which is true) usually group the largest traditions into **three families**, by shared history rather than by any judgement:

| Family | Where it began | Traditions | Shared ideas |
|---|---|---|---|
| **Abrahamic** | The Near East (today's Iraq, the Levant, Arabia) | Judaism, Christianity, Islam | One God who speaks to humanity through prophets and scripture; history moving towards a judgement |
| **Born in India** | The Indian subcontinent | Hinduism, Buddhism, Jainism, Sikhism | Karma, rebirth (samsara), and liberation from the cycle (moksha, nirvana) |
| **Chinese** | China | Confucianism, Daoism (with Buddhism and folk religion) | Harmony, right relationships, the dao (the way) |

Smaller traditions sit outside or across these families: **Zoroastrianism** from ancient Persia, **Shinto** in Japan, the **Bahá'í Faith** (founded in nineteenth-century Iran), and many indigenous religions in Africa, the Americas and the Pacific. And a large and growing group says it has **no religious affiliation**.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the Pew Research Center?",
          md: md`The figures below come from the **Pew Research Center**, a non-profit research organisation in Washington, DC, founded in 2004, known for large surveys of religion and public opinion. In June 2025 it published a study of how the world's religious make-up changed **between 2010 and 2020**, built from thousands of censuses and surveys. Counting religion across countries is hard: some censuses do not ask about it, China's figures are especially uncertain, and "affiliation" (what people call themselves) is not the same as belief or practice. Pew is the most widely cited source, so it is the one to quote, with the caveat.`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "World population by religious group, 2020 (share, %)",
          xKey: "group",
          xLabel: "Group",
          yLabel: "Share of world population (%)",
          series: [{ key: "share", label: "Share (%)" }],
          data: [
            { group: "Christians", share: 28.8 },
            { group: "Muslims", share: 25.6 },
            { group: "Unaffiliated", share: 24.2 },
            { group: "Hindus", share: 14.9 },
            { group: "Buddhists", share: 4.1 },
            { group: "Jews", share: 0.2 },
            { group: "Others", share: 2.2 },
          ],
          caption: "Pew Research Center (2025), estimates for 2020, rounded. Roughly 2.3 billion Christians, 2.0 billion Muslims, 1.9 billion unaffiliated, 1.2 billion Hindus. Between 2010 and 2020 the Muslim and unaffiliated shares grew and the Christian share fell.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting exact numbers",
          md: md`The shares above are as reported in Pew's 2025 study for the year 2020, rounded to one decimal; check the report before quoting a figure in writing. "Others" includes Sikhs, Jains, Bahá'ís, Daoists, Shinto, followers of folk and indigenous religions and more, which Pew groups differently across reports. Many people in China and Japan practise folk, Buddhist or Shinto rituals while saying they have "no religion", so the unaffiliated figure is not the same as the number of atheists.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the Abrahamic family

| | |
|---|---|
| **Statement to remember** | "Judaism, Christianity and Islam share one God, a line of prophets beginning with Abraham, and scripture; they differ on which revelation is final and on who Jesus was." |
| **Judaism** | The covenant between God and the people of Israel; the **Torah** (the first five books of the Hebrew Bible) and later the **Talmud** (rabbinic discussion of law and ethics). After the Romans destroyed the Second Temple in Jerusalem in 70 CE, Jewish life centred on synagogues, scholars (rabbis) and law. About 15 million people today. |
| **Christianity** | Followers of **Jesus of Nazareth** (c. 4 BCE to c. 30 CE), whom Christians believe to be the Son of God, crucified and risen. The New Testament; the doctrine of the Trinity. Spread across the Roman Empire, which adopted it in the fourth century. Three main branches: **Catholic**, **Orthodox** (the split is conventionally dated 1054) and **Protestant** (from Martin Luther's challenge in 1517). |
| **Islam** | The Prophet **Muhammad** (c. 570 to 632) in Mecca and Medina. Muslims believe the **Qur'an** is the word of God revealed to him through the angel Jibril (Gabriel) from about 610. Core belief: **tawhid**, the oneness of God. Practice: the **five pillars** (the declaration of faith, prayer, zakat, fasting in Ramadan, the hajj). The **Hijra** to Medina in 622 begins the Islamic calendar. Two main branches, **Sunni** (the large majority, roughly 85 to 90 per cent) and **Shia**. |
| **How they relate** | Islam honours Abraham (Ibrahim), Moses (Musa) and Jesus (Isa) as prophets. Christians see Jesus as divine; Islam sees him as a great prophet, not divine, and the Qur'an (4:157) states he was not crucified. Judaism does not accept Jesus as the Messiah. Each tradition describes itself; none should be described only through another's lens. |
| **Common mistake** | "Allah is a different God." Arabic-speaking Christians and Jews also say Allah for God. Theologians debate how far the three traditions' understandings of God coincide; the word itself is simply Arabic for God. |
| **Say it well** | "Judaism, Christianity and Islam are often called the Abrahamic faiths: they share one God and many of the same prophets, and they part ways mainly over revelation and over who Jesus was." |`,
        },
        {
          kind: "timeline",
          title: "Anchor dates across the traditions",
          events: [
            { year: -1200, label: "Rigveda, oldest Hindu scripture, composed (c. 1500 to 1000 BCE)", detail: "Dates are scholarly estimates; Hindu tradition regards the Vedas as eternal." },
            { year: -551, label: "Confucius born in the state of Lu, China", detail: "Traditional date; he died in 479 BCE." },
            { year: -450, label: "The Buddha teaches in north India (5th century BCE)", detail: "Exact dates debated: traditionally 563 to 483 BCE, many scholars now prefer about 480 to 400 BCE." },
            { year: 30, label: "Crucifixion of Jesus in Jerusalem (c. 30 CE)", detail: "Under Roman rule; Christians date the resurrection to the same days." },
            { year: 70, label: "Romans destroy the Second Temple in Jerusalem", detail: "Rabbinic Judaism grows from this moment." },
            { year: 610, label: "First revelation to the Prophet Muhammad (Muslim tradition)", detail: "In the cave of Hira near Mecca." },
            { year: 622, label: "The Hijra to Medina; year 1 of the Islamic calendar" },
            { year: 1469, label: "Guru Nanak, founder of Sikhism, born in Punjab", detail: "He died in 1539." },
          ],
          caption: "Sequence matters more than exact dates. Ancient dates are approximate, and several are debated between tradition and academic history.",
        },
        {
          kind: "explain",
          prompt: "Why do comparative scholars group Judaism, Christianity and Islam into one family, and why is the family label not a claim that they are the same?",
          answer: md`They share a history and a set of building blocks: one God, prophets from Abraham onwards, revelation in scripture, and moral law. That makes them a family in the way languages are families: related by descent and shared vocabulary. But relatives can disagree deeply, and the three disagree on the final revelation and on Jesus. The label describes shared roots; it says nothing about which tradition is right.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was the Buddha?",
          md: md`**Siddhartha Gautama** was born in Lumbini (in today's Nepal), probably in the fifth century BCE, into a ruling family of a small republic on the edge of the Ganges plain. North India then was a world of growing cities, new kingdoms and wandering teachers questioning the authority of the Vedic priests (the Jain teacher Mahavira lived at the same time). According to Buddhist tradition, Siddhartha left his comfortable life after seeing old age, sickness and death, practised severe asceticism, rejected it for a **middle way**, and reached awakening under a tree at Bodh Gaya. He taught for about forty-five years. "Buddha" is a title: "the awakened one".`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the traditions born in India

| | |
|---|---|
| **Statement to remember** | "Hinduism, Buddhism, Jainism and Sikhism grew in India and share a vocabulary of karma and rebirth; they differ on God, the self and the path to liberation." |
| **Hinduism** | No single founder or creed; "Hinduism" is a later umbrella name for many related traditions. Scriptures include the **Vedas**, the **Upanishads** and the **Bhagavad Gita**. Key ideas: **dharma** (duty and right order), **karma** (actions have consequences across lives), **samsara** (the cycle of rebirth), **moksha** (liberation). Many deities, which many Hindus understand as forms of one ultimate reality (**Brahman**). About 1.2 billion people, mostly in India and Nepal. |
| **Buddhism** | The **Four Noble Truths**: life involves suffering or dissatisfaction (**dukkha**); it arises from craving; it can end (**nirvana**); the **Noble Eightfold Path** leads there. No creator God is central. The Indian emperor **Ashoka** (third century BCE) supported its spread. Main branches: **Theravada** (Sri Lanka, Thailand, Myanmar), **Mahayana** (China, Korea, Japan, Vietnam) and **Vajrayana** (Tibet, Mongolia). |
| **Jainism** | Taught by **Mahavira**, a contemporary of the Buddha. Radical **ahimsa** (non-harm to any living being). Small (a few million) but influential, including on Gandhi. |
| **Sikhism** | Founded by **Guru Nanak** in Punjab; ten Gurus; scripture the **Guru Granth Sahib**. Strictly monotheistic, stresses equality and service (the free community kitchen, langar). About 25 to 30 million people. |
| **Common mistake** | "Buddhism is just meditation" or "Hindus worship millions of gods, so it is polytheism, full stop." Both flatten traditions with rich philosophy, law, ritual and internal debate. |
| **Say it well** | "The religions that came out of India share ideas of karma and rebirth, but Buddhism set aside the question of a creator God, and Sikhism is firmly monotheistic." |

### Idea 3: the traditions of China

| | |
|---|---|
| **Statement to remember** | "In China, Confucian ethics, Daoist philosophy, Buddhism and folk religion have long been practised side by side, often by the same family." |
| **Confucianism** | From **Confucius** (551 to 479 BCE): good order comes from right relationships (ruler and subject, parent and child, friends), **ren** (humaneness) and **li** (ritual and propriety). Scholars debate whether it is a religion or an ethical and social philosophy; it shaped government and family life in China, Korea, Japan and Vietnam for two thousand years. |
| **Daoism** | Traditionally traced to **Laozi** and the **Daodejing**, and to the **Zhuangzi**. Live in harmony with the **dao** (the way of nature); **wu wei** (effortless, unforced action). Also an organised religion with temples and priests from the second century CE. |
| **Why "membership" is the wrong frame** | Abrahamic traditions usually expect exclusive belonging. In China and Japan, people often draw on several traditions for different purposes: Confucian ethics at home, a Buddhist funeral, a Daoist or Shinto festival. |
| **Say it well** | "In East Asia it is common to be Confucian at the family table, Buddhist at a funeral and Daoist or Shinto at a festival; the Western idea of belonging to one religion does not fit neatly." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Laozi, and how do we know?",
          md: md`Chinese tradition says **Laozi** ("Old Master") was an archivist at the Zhou court in the sixth century BCE, an older contemporary of Confucius, who wrote the short **Daodejing** before leaving China to the west. This was a time of political breakdown, later called the Spring and Autumn and Warring States periods, when many schools of thought competed to explain how to live and govern. Most historians now doubt that Laozi was a single historical person and think the Daodejing was compiled over time, perhaps by the fourth century BCE. The text matters more than the biography: its ideas of simplicity and wu wei influenced Chinese thought, art and government.`,
        },
        { kind: "xref", to: "pl10-l02", note: "Confucius's rectification of names and Aristotle's golden mean are taught in Philosophy and wisdom traditions, lesson 2." },
        {
          kind: "explain",
          prompt: "Why can the question \"How many Buddhists or Confucians are there in China?\" not be answered the way \"How many Catholics are there in Italy?\" can?",
          answer: md`Counting members assumes each person belongs to one religion. In Chinese practice, people commonly use Confucian, Buddhist, Daoist and folk practices for different parts of life without joining any one exclusively, and many who do so tell surveys they have no religion. So the categories overlap and the answers depend on how the question is asked. In Italy, baptism and church membership make exclusive counting far more meaningful.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Comparing without ranking",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ninian Smart?",
          md: md`**Ninian Smart** (1927 to 2001) was a Scottish scholar who helped turn the study of religion into a university subject separate from theology. In 1967 he founded one of Britain's first departments of religious studies, at Lancaster University, and later taught at the University of California, Santa Barbara. This was the period after the Second World War and decolonisation, when migration was bringing Hindus, Muslims and Sikhs to Britain, and schools wanted to teach about many faiths rather than one. Smart argued that a religion is more than a set of beliefs, and gave scholars a checklist to describe all of it fairly.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: Smart's dimensions, and describing as followers would recognise

| | |
|---|---|
| **Statement to remember** | "Describe a religion along all its dimensions, in terms its followers would accept, and suspend judgement on its truth while you describe." |
| **The dimensions** | In *The World's Religions* (1989) Smart listed seven: **ritual** (practice and worship), **narrative** (sacred stories), **experiential** (feelings of awe, peace, conversion), **social** (institutions and community), **ethical and legal** (rules for living), **doctrinal** (philosophy and theology), and **material** (buildings, art, sacred places). |
| **The rule** | Smart called the stance **methodological agnosticism**: while describing, the scholar neither affirms nor denies the faith's claims. The Canadian scholar Wilfred Cantwell Smith proposed a test: a description of a faith is not valid unless its followers can recognise it. |
| **Why it works** | Most bad comparisons pick one dimension (often doctrine, or one scandal) and ignore the rest. A checklist forces like-with-like comparison, and the followers' test catches caricature. |
| **Evidence strength** | A **method**, not a finding: it is the standard working practice of the academic field. Critics say any framework built in Western universities imports Western categories (the very word "religion" has no exact equivalent in some languages). |
| **Non-example** | "All religions are basically the same." It sounds neutral but is itself a strong claim that most believers of every tradition reject, because the differences matter to them. Fair description shows both the shared and the distinct. |
| **Say it well** | "I try to describe other faiths the way their own followers would, and to compare the best with the best and the worst with the worst." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Attributions to check",
          md: md`The phrase "methodological agnosticism" is usually credited to Smart (1973); the followers' test is usually traced to Wilfred Cantwell Smith's 1959 essay on comparative religion. Smart's dimensions number six in his earlier work and seven (adding the material) in *The World's Religions* and *Dimensions of the Sacred* (1996). Check the exact wording before quoting either in writing.`,
        },
        {
          kind: "md",
          md: md`### Worked comparison: fasting in three traditions, with the dimensions

| Dimension | Ramadan (Islam) | Yom Kippur (Judaism) | Lent (many Christians) |
|---|---|---|---|
| **Ritual** | No food, drink from dawn to sunset for a month; night prayers | A 25-hour fast with synagogue services | 40 days before Easter; practice varies: Orthodox fasting is strict, many Catholics and Protestants give something up |
| **Narrative** | The month in which the Qur'an's revelation began | The Day of Atonement, from the Torah | Jesus's 40 days in the desert |
| **Ethical** | Self-discipline, charity, guarding the tongue | Repentance and seeking forgiveness from people you wronged | Repentance, almsgiving |
| **Social** | Iftar with family and neighbours, diwaniyas | Community gathering, breaking the fast together | Parish practices, family meals |
| **Experiential** | Many describe closeness to God and community | Solemnity and renewal | Preparation and reflection |

Comparing like with like shows a shared human pattern (fasting as discipline and renewal) and real differences (length, meaning, rules). Neither is "the same as" the other, and neither is ranked.`,
        },
        {
          kind: "question",
          question: {
            id: "pl22-l01-p1",
            type: "mcq",
            prompt: "A colleague says: \"Their religion is violent, look at that terrorist attack; ours is about peace, look at our charity.\" Which principle does this break most directly?",
            options: [
              "Methodological agnosticism: he has decided which religion is true",
              "Comparing like with like: he compares the worst of one tradition with the best of another",
              "Smart's material dimension: he ignores buildings and art",
              "Nothing: one attack is fair evidence about a whole religion",
            ],
            answer: 1,
            explanation: md`The asymmetric comparison is the core error. A fair comparison sets charity against charity and violence against violence in both traditions, and remembers that a small group acting in a religion's name is not the whole of it.`,
            concepts: ["pl22.describe-fairly"],
            difficulty: 1,
          },
        },
        {
          kind: "explain",
          prompt: "Why is \"all religions are basically the same\" not a neutral statement, even though it sounds tolerant?",
          answer: md`It makes a strong claim about the content of every tradition, and it overrides what the followers themselves say, since most believers hold that the differences (about God, revelation, Jesus, rebirth) matter a great deal. A neutral description reports the shared features and the distinct ones as each tradition states them. Tolerance means respecting people who differ, not denying that they differ.`,
        },
        { kind: "sources", refs: ["pl22-r1", "pl22-r2"] },
      ],
    },
    {
      layer: "field",
      title: "Talking about faith well",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong in conversations about religion",
          md: md`- **Worst against best.** Judging another faith by its extremists and your own by its saints.
- **One lens.** Describing Christianity only as Islam sees it, or Islam only as a Western newspaper sees it. Start with the tradition's own self-description.
- **Insider words used carelessly.** Calling Hindu images "idols" or Buddhism "atheism" can offend; say "images of deities" and "non-theistic" if you mean that.
- **Freezing a tradition in time.** Every tradition has history, branches and internal debate. "Muslims believe..." or "Christians believe..." is safe only for core shared beliefs.
- **Turning a question into a debate.** Someone who explains their practice is not inviting a rebuttal. Ask, listen, thank.`,
        },
        {
          kind: "checklist",
          title: "Before you describe a tradition that is not your own",
          items: [
            "I use the tradition's own names for its scriptures, practices and founders.",
            "I state core beliefs as \"Christians believe\" or \"Hindus hold\", not as facts or as errors.",
            "I mention that it has branches and internal debate.",
            "I compare like with like across traditions.",
            "I would be comfortable if a follower of that tradition read what I said.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl22-l01-p2",
            type: "short",
            prompt: md`A visiting European delegation at the ministry asks you over lunch what Ramadan is and why your team's working hours change. Write what you would say (about 100 to 150 words): accurate, warm, using Smart's dimensions without naming them, and ending with an invitation or courtesy.`,
            rubric: [
              "States accurately that Ramadan is the ninth month of the Islamic lunar calendar and that the Qur'an's revelation began in it (as Muslims believe).",
              "Describes the practice correctly: no food or drink from dawn to sunset, for about a month, with exemptions (illness, travel, pregnancy and similar).",
              "Covers at least two other dimensions: ethical (self-discipline, charity), social (iftar, family, community) or experiential.",
              "Explains the practical consequence (shorter official working hours, meetings scheduled accordingly) without complaint.",
              "Tone is warm and informative, not defensive or preachy, and ends with a courtesy or invitation (for example to an iftar).",
            ],
            modelAnswer: md`"Ramadan is the ninth month of the Islamic calendar, the month in which Muslims believe the Qur'an began to be revealed. For about thirty days, adult Muslims who are able fast from dawn to sunset: no food and no water. The sick, travellers and some others are exempt. It is meant as a month of self-discipline and closeness to God, and also of generosity: many people give their zakat and charity in this month. Socially it is the high point of the year: families break the fast together at iftar, and the evenings are full of visits. Because people are fasting, the government shortens official working hours, so we schedule meetings in the morning. If you are still here next week, it would be a pleasure to host you at an iftar."`,
            explanation: md`A strong answer is accurate, covers more than one dimension (ritual, ethical, social), explains the practical effect and stays warm. The same structure works for explaining any practice, your own or another's.`,
            concepts: ["pl22.smart-dimensions", "pl22.abrahamic"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl22-l01-q1",
      type: "mcq",
      prompt: "Which group of traditions shares the ideas of karma, rebirth (samsara) and liberation from the cycle of rebirth?",
      options: [
        "Judaism, Christianity and Islam",
        "Hinduism, Buddhism, Jainism and Sikhism",
        "Confucianism and Daoism only",
        "Zoroastrianism and the Bahá'í Faith",
      ],
      answer: 1,
      explanation: md`These are the traditions born in India. They share the vocabulary while differing on God, the self and the path.`,
      concepts: ["pl22.indian-traditions", "pl22.religion-families"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl22-l01-q2",
      type: "order",
      prompt: "Put these in chronological order, oldest first.",
      items: [
        "Confucius teaches in China",
        "The Romans destroy the Second Temple in Jerusalem",
        "The Hijra to Medina",
        "Guru Nanak founds Sikhism",
      ],
      explanation: md`Confucius (551 to 479 BCE), the Second Temple (70 CE), the Hijra (622), Guru Nanak (1469 to 1539).`,
      concepts: ["pl22.religion-families"],
      difficulty: 1,
    },
    {
      id: "pl22-l01-q3",
      type: "mcq",
      prompt: "According to Pew Research Center estimates for 2020, roughly what share of the world's population had no religious affiliation?",
      options: ["About 5 per cent", "About 12 per cent", "About 24 per cent", "About 40 per cent"],
      answer: 2,
      explanation: md`About 24 per cent (1.9 billion people), close behind Muslims (about 26 per cent) and Christians (about 29 per cent). Many of them, especially in China, still take part in folk or Buddhist rituals.`,
      concepts: ["pl22.religion-families"],
      difficulty: 2,
    },
    {
      id: "pl22-l01-q4",
      type: "multi",
      prompt: "Which statements are accurate? (Select all that apply.)",
      options: [
        "Islam honours Jesus (Isa) as a prophet but not as divine.",
        "Buddhism's Four Noble Truths centre on suffering, its cause, its cessation and the path.",
        "Sikhism teaches belief in many gods.",
        "Arabic-speaking Christians use the word Allah for God.",
        "Hinduism was founded by a single prophet in the first century CE.",
      ],
      answer: [0, 1, 3],
      explanation: md`Sikhism is strictly monotheistic. Hinduism has no single founder and its oldest scriptures are far older than the first century CE.`,
      concepts: ["pl22.abrahamic", "pl22.indian-traditions"],
      difficulty: 2,
    },
    {
      id: "pl22-l01-q5",
      type: "mcq",
      prompt: "What does \"methodological agnosticism\" mean in the study of religion?",
      options: [
        "The scholar must personally be an agnostic.",
        "While describing a religion, the scholar neither affirms nor denies its truth claims.",
        "Religions cannot be studied because their claims are unknowable.",
        "All religions should be treated as equally true.",
      ],
      answer: 1,
      explanation: md`It is a method, not a personal belief: suspend judgement on truth while describing. Scholars of any faith or none can practise it.`,
      concepts: ["pl22.describe-fairly"],
      difficulty: 2,
    },
    {
      id: "pl22-l01-q6",
      type: "decision",
      prompt: md`At a dinner, a guest asks you to explain Hinduism. You know only the basics. Your best answer?`,
      options: [
        { text: "\"It is a polytheistic religion that worships idols.\"", score: 0, feedback: "Inaccurate and uses a term many Hindus find offensive; it ignores the idea of one ultimate reality." },
        { text: "\"It is a family of traditions from India with no single founder, sharing ideas like dharma, karma and rebirth; many Hindus see the many deities as forms of one ultimate reality. A Hindu friend would explain it better than I can.\"", score: 1, feedback: "Accurate at the level you know, uses the tradition's own terms and admits the limits." },
        { text: "\"All religions are the same really, so it is like ours.\"", score: 0.2, feedback: "Sounds kind but erases real differences and is not accurate." },
      ],
      explanation: md`Fair description: the tradition's own terms, the core shared ideas, an acknowledgement of diversity, and honesty about the limits of what you know.`,
      concepts: ["pl22.describe-fairly", "pl22.indian-traditions"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl22-l01-f1", front: "The three families of world religions used by comparative scholars", back: "Abrahamic (Near East), born in India, and Chinese traditions.", concepts: ["pl22.religion-families"] },
    { id: "pl22-l01-f2", front: "What do the Abrahamic traditions share?", back: "One God who speaks through prophets and scripture, beginning with Abraham (Ibrahim).", concepts: ["pl22.abrahamic"] },
    { id: "pl22-l01-f3", front: "The main point on which Christianity and Islam differ about Jesus", back: "Christians believe he is divine (the Son of God); Islam honours him as a prophet, not divine.", concepts: ["pl22.abrahamic"] },
    { id: "pl22-l01-f4", front: "The shared vocabulary of the traditions born in India", back: "Karma, rebirth (samsara) and liberation (moksha or nirvana).", concepts: ["pl22.indian-traditions"] },
    { id: "pl22-l01-f5", front: "Buddhism: the first Noble Truth", back: "Life involves suffering or dissatisfaction (dukkha).", concepts: ["pl22.indian-traditions"] },
    { id: "pl22-l01-f6", front: "Why counting \"members\" of Chinese religions is misleading", back: "People often combine Confucian, Buddhist, Daoist and folk practices rather than belonging to one exclusively.", concepts: ["pl22.chinese-traditions"] },
    { id: "pl22-l01-f7", front: "World share with no religious affiliation, 2020 (Pew)", back: "About 24 per cent, roughly 1.9 billion people.", concepts: ["pl22.religion-families"] },
    { id: "pl22-l01-f8", front: "Ninian Smart's dimensions of religion: what are they for?", back: "Describing a religion as more than beliefs (ritual, stories, ethics, community and more), so traditions can be compared without ranking.", concepts: ["pl22.smart-dimensions"] },
    { id: "pl22-l01-f9", front: "The followers' test (Wilfred Cantwell Smith)", back: "A description of a faith is valid only if its own followers can recognise it.", concepts: ["pl22.describe-fairly"] },
    { id: "pl22-l01-f10", front: "Why \"all religions are the same\" is not neutral", back: "It overrides what followers say about differences that matter to them.", concepts: ["pl22.describe-fairly"] },
    { id: "pl22-l01-f11", front: "At a ministry lunch, how do you compare two faiths fairly?", back: "Like with like: best with best, worst with worst, in each tradition's own terms.", concepts: ["pl22.describe-fairly"] },
  ],
};

export default lesson;
