import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl21-l02",
  title: "Writing systems and the story of Arabic",
  summary:
    "How writing was invented (more than once) for accounts and rulers, the three ways to write a language, how one alphabet born among Semitic-speaking workers in Egypt's Sinai mines became Phoenician, Greek, Latin, Aramaic and Arabic letters; how Arabic script got its dots and vowel marks and its grammar; the root-and-pattern system; and diglossia, the split between fusha and dialect you live in every day.",
  minutes: 30,
  takeaway:
    "Writing began as bookkeeping; almost every alphabet, Arabic included, descends from one Semitic invention; and Arabic's dots, vowel marks and grammar were added to protect the reading of the Qur'an as Islam spread.",
  apply:
    "This week, take three words from your work (for example مشروع، محطة، طاقة), find each word's root, and write two other words built on the same root with their meanings. Put the three roots on one card and test yourself on Friday.",
  objectives: [
    "You can name the three main kinds of writing system (logographic, syllabic, alphabetic, including the abjad) and give an example of each.",
    "You can trace, in order, the line from Proto-Sinaitic to Phoenician, Aramaic, Nabataean and Arabic script, and explain why the Greeks added vowels.",
    "You can explain why dots (i'jam), vowel marks (harakat) and a written grammar were added to Arabic, and who is credited.",
    "You can explain root-and-pattern morphology and diglossia, with examples from your own Arabic.",
  ],
  concepts: [
    { id: "pl21.writing-types", name: "Types of writing system", description: "Logographic (signs for words or morphemes, such as Chinese characters), syllabic (signs for syllables, such as Japanese kana) and alphabetic (signs for single sounds); an abjad, such as Arabic or Hebrew, writes consonants and leaves most vowels unmarked.", competency: "pl-culture", related: ["pl21.alphabet-lineage"] },
    { id: "pl21.alphabet-lineage", name: "The alphabet's family tree", description: "Most alphabets descend from Proto-Sinaitic script, adapted from Egyptian hieroglyphs by Semitic speakers in the early second millennium BCE: Phoenician, then Greek and Latin on one branch, Aramaic, Nabataean and Arabic on another.", competency: "pl-history", related: ["pl21.writing-types", "pl21.arabic-script-reform"] },
    { id: "pl21.arabic-script-reform", name: "Dots, vowel marks and grammar in early Arabic", description: "Early Arabic script used one shape for several letters and marked no short vowels; as Islam spread among non-Arabs, dots (i'jam), vowel signs (harakat, in their modern form credited to al-Khalil ibn Ahmad) and written grammar (Sibawayh) were developed to fix the reading.", competency: "pl-history", related: ["pl21.alphabet-lineage", "pl21.root-pattern"] },
    { id: "pl21.root-pattern", name: "Root and pattern", description: "In Arabic and other Semitic languages, most words are built by placing a consonant root (usually three letters, such as k-t-b, 'writing') into a vowel pattern: kataba, kitab, katib, maktab, maktaba.", competency: "pl-culture", related: ["pl21.arabic-script-reform"] },
    { id: "pl21.diglossia", name: "Diglossia", description: "Charles Ferguson (1959): one community uses two varieties of a language for different jobs, a 'high' one for writing and formal speech (fusha) and a 'low' one for daily life (the dialect).", competency: "pl-culture", related: ["pl21.root-pattern"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From clay accounts to the alphabet",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You write Arabic and English every day without thinking about the fact that both alphabets are cousins, descended from the same invention. Knowing that story, and how Arabic got its dots, vowel marks and grammar, gives you a ready answer when someone asks why Arabic runs right to left or why ministry Arabic is so different from what you speak at home.`,
        },
        {
          kind: "timeline",
          title: "From the first writing to Arabic grammar",
          events: [
            { year: -3200, label: "Cuneiform accounts in Uruk, Mesopotamia", detail: "Around the same time, hieroglyphs appear in Egypt." },
            { year: -1850, label: "Proto-Sinaitic: the first alphabet (approximate date)", detail: "Semitic speakers in Egypt's Sinai turquoise mines borrow hieroglyph shapes for sounds. Dates proposed range roughly from 1900 to 1700 BCE." },
            { year: -1200, label: "Chinese writing on oracle bones", detail: "An independent invention, under the Shang dynasty." },
            { year: -1050, label: "Phoenician alphabet spreads by sea trade", detail: "22 consonant letters." },
            { year: -800, label: "Greeks adapt it and add vowels", detail: "Approximate; the ancestor of Latin letters." },
            { year: 328, label: "Namara inscription", detail: "Arabic language written in Nabataean letters, in southern Syria." },
            { year: 650, label: "The Qur'an's written text standardised under Uthman", detail: "Approximately 650 CE." },
            { year: 790, label: "Al-Khalil and Sibawayh in Basra", detail: "Vowel signs, the first dictionary and the first great grammar, in the late eighth century (dates approximate)." },
          ],
          caption: "Anchor dates: about 3200 BCE (first writing), about 1850 BCE (first alphabet), about 650 CE (the standard Qur'anic text).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were Sumer and Uruk?",
          md: md`Around 3500 to 3000 BCE, in southern Mesopotamia (today southern Iraq, between the Tigris and Euphrates), the **Sumerians** built some of the world's first cities. **Uruk** was the largest, with perhaps tens of thousands of people, temples that collected and redistributed grain, beer, sheep and labour, and officials who needed to keep track of it all. Writing grew out of this bookkeeping: the earliest clay tablets are mostly lists of goods, numbers and names. Only later did people use the script for laws, letters, prayers and literature such as the *Epic of Gilgamesh*. Writing was invented independently at least three or four times: in Mesopotamia, probably in Egypt, in China and in Mesoamerica (the Maya and their neighbours).`,
        },
        {
          kind: "md",
          md: md`### Idea 1: three ways to write a language

| Type | One sign stands for | Example | Number of signs |
|---|---|---|---|
| **Logographic** (more precisely morpho-syllabic) | A word or meaningful part of a word | Chinese characters | Thousands |
| **Syllabic** | A syllable (ka, ki, ku) | Japanese kana; Linear B in ancient Greece | Dozens |
| **Alphabetic** | A single sound | Greek, Latin, Cyrillic | 20 to 40 |
| **Abjad** (a kind of alphabet) | A consonant; most vowels left out | Arabic, Hebrew, Phoenician | About 22 to 28 |

**Mechanism:** each step needs fewer signs, so fewer years of training. The breakthrough is the **rebus principle**: using the picture of a thing for its *sound* (a drawing of a bee plus a leaf for "belief"). Once signs stand for sounds, a small set can write any word.

**Canonical example:** the letter A. A Semitic word for ox began with a glottal sound, 'alp; the ox-head sign came to stand for that first sound (the **acrophonic** principle). It became Phoenician *aleph*, Greek *alpha*, Latin A and, by another branch, Arabic ا (alif).

**Non-example:** Korean **Hangul** looks like a descendant but is not. It was designed deliberately by scholars under King Sejong in 1443 and promulgated in 1446, with letter shapes based partly on the position of the mouth. It is the clearest case of an alphabet invented on purpose, from scratch.

**Say it well:** "Alif and A are cousins: both come from an ox head drawn by miners in Sinai almost four thousand years ago."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Phoenicians, the Aramaeans and the Nabataeans?",
          md: md`**The Phoenicians** were Semitic-speaking city states on the coast of today's Lebanon (Tyre, Sidon, Byblos) who, from around 1000 BCE, traded across the Mediterranean and founded Carthage in today's Tunisia. Traders need simple records, and their 22-letter consonant alphabet travelled with them. **The Aramaeans** lived in today's Syria; their language, **Aramaic**, became the everyday language of administration across the Near East, used by the Assyrian and then the Persian (Achaemenid) empires from the sixth century BCE. **The Nabataeans** were Arab traders whose kingdom, with its capital at **Petra** in today's Jordan, controlled incense and spice caravan routes until Rome annexed it in 106 CE. They wrote in a flowing, joined form of Aramaic script, and that cursive script is the direct ancestor of Arabic letters.`,
        },
        {
          kind: "flow",
          title: "The family tree of your two alphabets",
          steps: [
            { label: "Egyptian hieroglyphs", detail: "Pictures for words and sounds" },
            { label: "Proto-Sinaitic (about 1850 BCE)", detail: "A few pictures used only for their first sound" },
            { label: "Phoenician (about 1050 BCE)", detail: "22 consonants, spread by trade" },
            { label: "Branch 1: Greek, then Latin", detail: "Greeks add vowels; Latin gives you English letters" },
            { label: "Branch 2: Aramaic, then Nabataean", detail: "Empire's script, then a joined, cursive form" },
            { label: "Arabic script", detail: "Arabic language in Nabataean-derived letters by the fourth to sixth centuries CE" },
          ],
          caption: "Both branches start from the same Phoenician letters; this is why the old Arabic letter order (abjad: alif, ba, jim, dal) matches the Greek alpha, beta, gamma, delta.",
        },
        {
          kind: "explain",
          prompt: "Why did the Greeks need to add vowel letters to the Phoenician alphabet, when Phoenician and Arabic speakers managed without them?",
          answer: "In Semitic languages the consonant root carries most of the meaning (k-t-b is 'writing'), and a native reader can usually supply the vowels from context and grammar. Greek words are not built on consonant roots, so a word written only in consonants would be badly ambiguous. The Greeks reused Phoenician letters for sounds Greek did not have (aleph became alpha) as vowels. The structure of the language shaped the writing system.",
        },
      ],
    },
    {
      layer: "theory",
      title: "The story of Arabic script, grammar and its two registers",
      blocks: [
        {
          kind: "md",
          md: md`### The world before: Arabic as a spoken language of poetry

Before Islam, Arabic was mainly a **spoken** language. Its great art was oral poetry (the pre-Islamic odes, the *qasa'id*), memorised and recited. Writing existed but was limited: a few inscriptions survive, such as the **Namara inscription** (328 CE, in southern Syria), the epitaph of a king called Imru' al-Qays, written in the Arabic language with Nabataean letters, and later sixth-century inscriptions closer to Arabic letter shapes.

### The story: making a script fit for a scripture and an empire

1. **A text to protect.** After the Prophet Muhammad's death in 632, the Qur'an was compiled into a written text, and Muslim tradition records that the caliph **Uthman** (ruled 644 to 656) had a standard copy made and sent to the main cities, around 650.
2. **An ambiguous script.** Early Arabic letters had no dots: one shape could be ب, ت, ث, ن or ي. Short vowels were not written. Native speakers who had memorised the text could cope.
3. **An empire of new Muslims.** Within a century, Muslim rule stretched from Spain to Central Asia. Millions of new Muslims spoke Persian, Aramaic, Coptic or Berber. Misreadings of the Qur'an became a real concern. The Umayyad caliph Abd al-Malik (ruled 685 to 705) also made Arabic the language of government administration.
4. **The fixes.** Dots to tell letters apart (**i'jam**) and signs for vowels (**harakat**) were developed. Tradition credits **Abu al-Aswad al-Du'ali** (died about 688) with marking vowels with coloured dots; **al-Khalil ibn Ahmad al-Farahidi** of Basra (died about 786 to 791) designed the vowel signs still used today, founded the science of Arabic metre, and began the first Arabic dictionary, *Kitab al-'Ayn*. His student **Sibawayh**, of Persian origin, wrote *al-Kitab*, the first great systematic grammar of Arabic.
5. **The result.** A standardised written Arabic became the shared language of science, law and literature across the Islamic world, which made the later translation movement in Baghdad possible.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where tradition and modern scholarship differ",
          md: md`The attributions to Abu al-Aswad al-Du'ali and to specific Umayyad officials come from later Arabic sources and are accepted in outline, but historians debate the details and exact dates. Early Arabic papyri and inscriptions show that **some** dotting existed before these reforms; the reforms systematised it. Keep to "tradition credits" when you tell the story.`,
        },
        {
          kind: "flow",
          title: "Why Arabic grammar was written down",
          steps: [
            { label: "A sacred text in an under-marked script", detail: "No dots, no short vowels" },
            { label: "Rapid spread among non-Arab Muslims", detail: "Persian, Aramaic, Coptic, Berber speakers" },
            { label: "Fear of misreading the Qur'an", detail: "Errors in recitation and in Arabic itself" },
            { label: "Dots, vowel signs, dictionaries and grammar", detail: "Basra and Kufa scholars, seventh and eighth centuries" },
            { label: "A stable classical Arabic", detail: "Shared by scholars from Córdoba to Samarkand for centuries" },
          ],
        },
        {
          kind: "explain",
          prompt: "Explain the causal chain: why did the spread of Islam among non-Arabs lead to Arabic grammar books?",
          answer: "Native Arabic speakers could read an undotted, unvowelled text because they knew the language and often the text by heart. New Muslims who learned Arabic as a second language could not, and errors in reading the Qur'an mattered religiously. Scholars responded by marking the script (dots and vowel signs) and by describing the rules of correct Arabic explicitly, which produced the first dictionary (al-Khalil) and the first systematic grammar (Sibawayh). A religious need to preserve a text created a science of language.",
        },
        {
          kind: "md",
          md: md`### Idea 2: root and pattern

| | |
|---|---|
| **Statement** | "Most Arabic words are a consonant root, usually three letters carrying a core meaning, poured into a vowel pattern that adds the grammar." |
| **Mechanism** | Root **k-t-b** (writing): *kataba* (he wrote), *kitab* (book), *katib* (writer, clerk), *maktab* (office, desk: place of writing), *maktaba* (library), *maktub* (written, destiny). The pattern **ma-...-a** often means a place: *maktaba*, *madrasa* (place of study), *mahkama* (place of judgement, court). |
| **Your world** | Root **sh-gh-l** (work, occupy): *shughl* (work), *mushaghghil* (operator), *tashghil* (operation, as in operation and maintenance). Root **sh-r-'** (to set out a path, to legislate): *mashru'* (project), *shari'a*, *tashri'* (legislation). |
| **Non-example** | English *write, writer, written* share a stem, but English does not build most of its vocabulary by slotting roots into fixed vowel templates. |
| **Say it well** | "In Arabic, maktab and maktaba and katib are one root, k-t-b, in different patterns; that is why an abjad works for Arabic." |

### Idea 3: diglossia

| | |
|---|---|
| **Statement** | "Diglossia is when one community uses two varieties of a language for different jobs: a 'high' one for writing and formal speech and a 'low' one for daily life." |
| **Origin** | The American linguist **Charles Ferguson**, in an article titled "Diglossia" (1959). His four examples were Arabic, Greek, Swiss German and Haitian Creole with French. |
| **Mechanism** | The high variety (**fusha**: classical and Modern Standard Arabic) is learned at school and used in the news, sermons, laws and ministry letters; the low variety (**Kuwaiti dialect**) is learned at home. Each has its place, and using the wrong one in the wrong place sounds odd: fusha at a family lunch, or dialect in a ministerial decree. |
| **Evidence** | **Solid** as a description. Social media and messaging have blurred the line, with dialect increasingly written. |
| **Your world** | A ministry memo in fusha, a WhatsApp group in Kuwaiti, a meeting that moves between both plus English: three registers in one morning. |
| **Non-example** | British English versus American English is **not** diglossia: they are regional varieties, each used for everything in its own country. |
| **Say it well** | "Arabic is the textbook case of diglossia: Ferguson used it as his first example in 1959." |`,
        },
        { kind: "sources", refs: ["pl21-r4", "pl21-r9"] },
      ],
    },
    {
      layer: "applied",
      title: "Working with roots, scripts and registers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Decoding a word you have never seen",
          given: md`You meet the word **مِحْطَة** (station) and **مَصْنَع** (factory) and want to see the pattern behind them, then predict the meaning of a new word built the same way.`,
          steps: [
            { md: md`**Find the roots.** مصنع: ص-ن-ع (to make). محطة: ح-ط-ط (to set down, to put down).` },
            { md: md`**Find the pattern.** Both carry a prefix ma- / mi-: the **noun of place** (ism makan) pattern, "place where X happens". مصنع = place of making; محطة = place of setting down (where travellers or loads are set down).` },
            { md: md`**Predict a new word.** Root ل-ع-ب (to play) in the same pattern: ملعب, a playground or stadium. Root د-ر-س (to study): مدرسة, a school.` },
            { md: md`**Check against the abjad.** Written without vowels, مصنع could in principle be read several ways; the pattern and context make the reading obvious to a native reader. This is why an abjad suits a root-and-pattern language.` },
          ],
          result: md`The ma- pattern means "place of". Root plus pattern gives you meanings for words you have never seen, and explains why Arabic can be written without short vowels.`,
        },
        {
          kind: "question",
          question: {
            id: "pl21-l02-p1",
            type: "order",
            prompt: "Put the stages in the history of the alphabet in order, oldest first.",
            items: [
              "Egyptian hieroglyphs",
              "Proto-Sinaitic letters in the Sinai mines",
              "Phoenician alphabet spread by trade",
              "Aramaic as the script of the Persian empire",
              "Nabataean cursive script at Petra",
              "Arabic script",
            ],
            explanation: md`Hieroglyphs (about 3200 BCE), Proto-Sinaitic (about 1850 BCE), Phoenician (about 1050 BCE), Aramaic administration (from the sixth century BCE), Nabataean (until 106 CE and after), Arabic script (by the fourth to sixth centuries CE).`,
            concepts: ["pl21.alphabet-lineage"],
            difficulty: 2,
          },
        },
        {
          kind: "explain",
          prompt: "Why is Korean Hangul a useful non-example when you tell the story that 'almost every alphabet comes from one invention'?",
          answer: "Hangul is an alphabet, but it does not descend from Proto-Sinaitic or Phoenician: it was designed deliberately in Korea in the 1440s. It shows that the claim is historical (most alphabets happen to share one ancestor), not that alphabets can only arise that way. Including it keeps the story accurate and stops it sounding like a law of nature.",
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about Arabic well",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"Arabic was always written with dots."** The early script was largely undotted; dots and vowel signs were systematised in the first Islamic centuries.
- **"The Phoenicians invented writing."** They spread the alphabet; writing itself is about two thousand years older, from Mesopotamia and Egypt.
- **"Dialect is broken Arabic."** Linguists treat dialects as full languages with their own grammar. Diglossia is a division of labour, not decay.
- **"Arabic is read right to left because of the Qur'an."** The direction was inherited from Aramaic and Phoenician, which were already written right to left.`,
        },
        {
          kind: "question",
          question: {
            id: "pl21-l02-p2",
            type: "short",
            prompt: md`A European engineer on your project asks over lunch: "Why does Arabic go right to left, and why do the letters have dots?" Answer in about 120 to 160 words, as you would say it, with the alphabet's family tree, one date, and the reason for the dots.`,
            rubric: [
              "Says that Arabic and Latin letters share an ancestor (Phoenician, from Proto-Sinaitic, from Egyptian hieroglyphs).",
              "Explains right-to-left as inherited from Phoenician and Aramaic, not invented by Arabic.",
              "Gives the Aramaic and Nabataean link to Arabic script.",
              "Explains that dots distinguish letters that shared one shape, and were systematised as Islam spread among non-Arabs who needed to read the Qur'an correctly.",
              "Includes at least one accurate anchor date (about 1850 BCE, about 1050 BCE, 328 CE or about 650 CE) and uses a conversational tone.",
            ],
            modelAnswer: md`"Our alphabets are actually cousins. Around 1850 BCE, Semitic-speaking workers in the Sinai took Egyptian hieroglyphs and used them for sounds. The Phoenicians, traders from Lebanon, spread that alphabet around 1000 BCE, written right to left. The Greeks took it west and added vowels, and that became your Latin letters. In the east it became Aramaic, the script of the Persian empire, and then the joined-up script of the Nabataeans in Petra, which turned into Arabic. So right to left is just the original direction; the Greeks are the ones who flipped it. The dots came later: early Arabic used one shape for several letters. Once Islam spread to millions of Persian and Aramaic speakers in the seventh century, scholars added dots and vowel marks so the Qur'an could not be misread. Your 'A' and our alif are the same ox head."`,
            explanation: md`A strong answer gives the family tree, the reason for direction (inheritance), the reason for dots (disambiguation for new readers) and one anchor date, in plain speech.`,
            concepts: ["pl21.alphabet-lineage", "pl21.arabic-script-reform"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl10-l03", note: "The written classical Arabic described here is the language in which al-Ghazali, Ibn Rushd and Ibn Khaldun wrote (pl10). The history module on the Arab and Islamic world tells the story of the translation movement in Baghdad." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl21-l02-q1",
      type: "mcq",
      prompt: "What was the earliest writing in Mesopotamia mostly used for?",
      options: ["Religious poetry", "Laws", "Accounts: goods, numbers and names", "Letters between kings"],
      answer: 2,
      explanation: md`The earliest tablets from Uruk (about 3200 BCE) are mostly administrative lists. Literature and law came later.`,
      concepts: ["pl21.writing-types"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl21-l02-q2",
      type: "mcq",
      prompt: "Arabic is best described as which kind of writing system?",
      options: ["Logographic", "Syllabic", "An abjad: consonants written, most vowels left out", "A featural alphabet like Hangul"],
      answer: 2,
      explanation: md`Arabic writes consonants and long vowels; short vowels are optional marks (harakat), usually omitted except in the Qur'an, poetry and teaching texts.`,
      concepts: ["pl21.writing-types"],
      difficulty: 1,
    },
    {
      id: "pl21-l02-q3",
      type: "order",
      prompt: "Order the events, oldest first.",
      items: [
        "Cuneiform accounts in Uruk",
        "Phoenician alphabet spreads by trade",
        "Namara inscription in Arabic with Nabataean letters",
        "Standard Qur'anic text under Uthman",
        "Al-Khalil's vowel signs and Sibawayh's grammar in Basra",
      ],
      explanation: md`About 3200 BCE, about 1050 BCE, 328 CE, about 650 CE, late eighth century.`,
      concepts: ["pl21.alphabet-lineage", "pl21.arabic-script-reform"],
      difficulty: 2,
    },
    {
      id: "pl21-l02-q4",
      type: "mcq",
      prompt: "Why were dots and vowel signs systematised in Arabic in the first Islamic centuries?",
      options: [
        "To make the script look more beautiful in calligraphy",
        "Because one letter shape could stand for several letters and short vowels were unmarked, and many new Muslims learning Arabic risked misreading the Qur'an",
        "Because the Greeks required it for translation",
        "To match the Latin alphabet",
      ],
      answer: 1,
      explanation: md`Disambiguation for non-native readers in a rapidly expanding Muslim world, with the correct reading of the Qur'an as the main concern.`,
      concepts: ["pl21.arabic-script-reform"],
      difficulty: 1,
    },
    {
      id: "pl21-l02-q5",
      type: "mcq",
      prompt: "Using root and pattern, what does مَعْمَل most likely mean (root ع-م-ل, to work)?",
      options: ["A worker", "A workshop or laboratory: a place of work", "He worked", "Work in general"],
      answer: 1,
      explanation: md`The ma- pattern often marks a place: maktab, madrasa, masna'. Ma'mal is a place of work, used for a workshop, factory or laboratory.`,
      concepts: ["pl21.root-pattern"],
      difficulty: 2,
    },
    {
      id: "pl21-l02-q6",
      type: "mcq",
      prompt: "Which is an example of diglossia in Ferguson's sense?",
      options: [
        "British and American English",
        "A Kuwaiti who writes a ministry letter in fusha and chats with family in Kuwaiti dialect",
        "An engineer who switches between Arabic and English in a meeting",
        "A child learning two languages at home",
      ],
      answer: 1,
      explanation: md`Diglossia is two varieties of the **same** language with different jobs. Switching between Arabic and English is bilingual code-switching, a different phenomenon.`,
      concepts: ["pl21.diglossia"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl21-l02-f1", front: "What is an abjad? (give one example)", back: "A script that writes consonants and leaves most vowels unmarked, such as Arabic or Hebrew.", concepts: ["pl21.writing-types"] },
    { id: "pl21-l02-f2", front: "What were the earliest Mesopotamian tablets (Uruk, about 3200 BCE) mostly for?", back: "Bookkeeping: lists of goods, numbers and names for temple administration.", concepts: ["pl21.writing-types"] },
    { id: "pl21-l02-f3", front: "Where and roughly when was the first alphabet (Proto-Sinaitic) made?", back: "By Semitic speakers in Egypt's Sinai turquoise mines, around 1850 BCE (estimates 1900 to 1700 BCE).", concepts: ["pl21.alphabet-lineage"] },
    { id: "pl21-l02-f4", front: "Which script is the direct ancestor of Arabic letters?", back: "Nabataean, the cursive Aramaic script of the trading kingdom based at Petra.", concepts: ["pl21.alphabet-lineage"] },
    { id: "pl21-l02-f5", front: "Why did the Greeks add vowel letters to the Phoenician alphabet?", back: "Greek words are not built on consonant roots, so consonants alone were too ambiguous.", concepts: ["pl21.alphabet-lineage", "pl21.root-pattern"] },
    { id: "pl21-l02-f6", front: "Why was Arabic script dotted and vowel-marked in the first Islamic centuries?", back: "So that new, non-Arab Muslims would not misread the Qur'an: letters shared shapes and short vowels were unwritten.", concepts: ["pl21.arabic-script-reform"] },
    { id: "pl21-l02-f7", front: "Al-Khalil ibn Ahmad (Basra, 8th century): his best-known contributions to Arabic", back: "The modern vowel signs and the first Arabic dictionary, Kitab al-'Ayn (he also founded Arabic metre).", concepts: ["pl21.arabic-script-reform"] },
    { id: "pl21-l02-f8", front: "Who wrote al-Kitab, the first great systematic Arabic grammar?", back: "Sibawayh, a Persian-born student of al-Khalil, in Basra in the late eighth century.", concepts: ["pl21.arabic-script-reform"] },
    { id: "pl21-l02-f9", front: "Root and pattern: what do maktab, maktaba and katib share?", back: "The root k-t-b (writing), placed in different patterns: office, library, writer.", concepts: ["pl21.root-pattern"] },
    { id: "pl21-l02-f10", front: "Diglossia (Ferguson, 1959), in one sentence", back: "One community uses a high variety for formal and written jobs and a low variety for everyday speech.", concepts: ["pl21.diglossia"] },
    { id: "pl21-l02-f11", front: "In your week at the ministry, where do you see diglossia?", back: "Fusha in memos and decrees, Kuwaiti dialect in conversation and WhatsApp: two varieties of one language with different jobs.", concepts: ["pl21.diglossia"] },
    { id: "pl21-l02-f12", front: "Why is Korean Hangul a non-example of the 'one alphabet family' story?", back: "It was designed from scratch in the 1440s, not descended from Phoenician.", concepts: ["pl21.alphabet-lineage"] },
  ],
};

export default lesson;
