import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl14-l03",
  title: "Baghdad, the House of Wisdom and al-Andalus (750 to 1492)",
  summary:
    "The Abbasid revolution and the founding of Baghdad; the translation movement that brought Greek, Persian and Indian learning into Arabic, and what the House of Wisdom really was; five scholars to know (al-Khwarizmi, al-Kindi, al-Razi, Ibn Sina, al-Biruni); al-Andalus from Cordoba to Granada; and the myth that science stopped after the twelfth century.",
  minutes: 35,
  takeaway:
    "The Abbasid golden age was built by deliberately importing the world's knowledge into Arabic and then improving it; it was a policy and a market, not a miracle, and it did not simply stop.",
  apply:
    "Pick one field in your work where the best knowledge is not in Arabic or not in your ministry (for example a grid-code standard or a solar soiling study). This week, write a one-paragraph plan for 'translating' it into a form your team can use, as the Abbasids did.",
  objectives: [
    "You can explain why and how the translation movement happened, and what the House of Wisdom probably was.",
    "You can name five Abbasid-era scholars and one lasting contribution of each.",
    "You can outline al-Andalus from 711 to 1492 and explain how its learning reached Latin Europe.",
    "You can explain why 'Islamic science ended after al-Ghazali' is a myth.",
  ],
  concepts: [
    { id: "pl14.translation-movement", name: "The translation movement", description: "From about 750 to 1000, Abbasid elites paid for the translation of Greek, Persian and Indian works (philosophy, medicine, mathematics, astronomy) into Arabic, often via Syriac; it was driven by practical needs, state ideology and patronage across society.", competency: "pl-history", related: ["pl14.house-of-wisdom", "pl14.abbasid-scholars"] },
    { id: "pl14.house-of-wisdom", name: "The House of Wisdom (Bayt al-Hikma)", description: "A palace library in Abbasid Baghdad, linked with the caliphs Harun al-Rashid and al-Ma'mun; popularly described as a great academy, but historians such as Dimitri Gutas argue it was mainly a library and that translation was a wider movement.", competency: "pl-history", related: ["pl14.translation-movement"] },
    { id: "pl14.abbasid-scholars", name: "Scholars of the Abbasid age", description: "Al-Khwarizmi (algebra, the algorithm), al-Kindi (philosophy, frequency analysis), al-Razi (clinical medicine, smallpox and measles), Ibn Sina (the Canon of Medicine), al-Biruni (measurement, the study of India).", competency: "pl-history", related: ["pl14.translation-movement", "pl14.decline-myth"] },
    { id: "pl14.al-andalus", name: "Al-Andalus", description: "Muslim-ruled Iberia from 711 to 1492: the Umayyad emirate and caliphate of Cordoba (756 to 1031), the taifa kingdoms, and Nasrid Granada; through Toledo and other centres its Arabic learning was translated into Latin in the twelfth century.", competency: "pl-history", related: ["pl14.translation-movement", "pl14.umayyad-state"] },
    { id: "pl14.decline-myth", name: "The 'end of Islamic science' myth", description: "The claim that science in the Islamic world stopped after the twelfth century (often blamed on al-Ghazali) is contradicted by later work such as the Maragha observatory (1259), Ibn al-Shatir (fourteenth century) and Ulugh Beg's Samarkand (fifteenth century).", competency: "pl-history", related: ["pl14.abbasid-scholars", "pl14.decline-thesis"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The Abbasids and the translation movement",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Words you use every day, algebra and algorithm, come from a scholar in Baghdad. This lesson gives you the true story behind the "golden age", which is more useful than the proud slogan: a state and a society that decided to import the best knowledge in the world, paid well for it, and then improved it. That is a strategy a ministry or a startup can copy.`,
        },
        {
          kind: "timeline",
          title: "From Baghdad to Granada",
          events: [
            { year: 750, label: "Abbasid revolution", detail: "The Umayyads are overthrown; a survivor flees to Spain." },
            { year: 762, label: "Baghdad founded", detail: "The caliph al-Mansur builds the Round City on the Tigris." },
            { year: 813, label: "Al-Ma'mun becomes caliph", detail: "Peak of patronage for translation and science (ruled to 833)." },
            { year: 929, label: "Caliphate of Cordoba", detail: "Abd al-Rahman III declares himself caliph in al-Andalus." },
            { year: 1085, label: "Toledo falls to Castile", detail: "Its libraries become a centre of Arabic-to-Latin translation." },
            { year: 1258, label: "Mongols sack Baghdad", detail: "End of the Abbasid caliphate in Baghdad." },
            { year: 1492, label: "Granada surrenders", detail: "End of Muslim rule in Iberia." },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Abbasids?",
          md: md`**When and where:** in **750** a revolt that began in **Khurasan** (north-eastern Iran) under black banners overthrew the Umayyads. Its leaders were the **Abbasids**, descendants of the Prophet's uncle al-Abbas. They drew support from non-Arab converts (mawali) and from people angry at Umayyad rule.

**What changed:** the centre of the empire moved east, from Damascus to Iraq. In **762** the caliph **al-Mansur** founded **Baghdad**, a planned round city on the Tigris, close to the old Sasanian capital. Persian court traditions and officials became central to government. The most famous caliphs were **Harun al-Rashid** (786 to 809), of the Thousand and One Nights, and his son **al-Ma'mun** (813 to 833).

**Why it matters:** an empire from Central Asia to North Africa, with a common language (Arabic), a huge market and rich patrons, was the ideal setting for a knowledge boom.`,
        },
        {
          kind: "md",
          md: md`### Segment 1: the translation movement

For about two hundred and fifty years (roughly **750 to 1000**), Baghdad's elites paid for the translation of most of the Greek scientific and philosophical works available in the Near East into Arabic: **Aristotle**, the physician **Galen**, the mathematician **Euclid**, the astronomer **Ptolemy**, and more. Persian and Indian works were translated too; Indian astronomy and the Indian numerals (with zero) arrived this way.

Many translators were **Christians** who knew Greek and **Syriac** (a form of Aramaic used by Eastern Christians). The most famous, **Hunayn ibn Ishaq** (809 to 873), a Nestorian Christian physician, translated much of Galen and set standards for careful translation: collect several manuscripts, compare them, translate the meaning rather than word for word.

**Why did it happen?** The historian **Dimitri Gutas** argues it was not curiosity alone:
- **Practical needs:** astronomy for calendars and the direction of prayer (and astrology, which rulers valued), medicine, mathematics for surveying, tax and inheritance shares, engineering for canals.
- **Ideology:** the Abbasids presented themselves as heirs of the Persian kings, who had claimed to collect the world's knowledge.
- **Religious debate:** theologians arguing with Christians, Jews and others needed Greek logic.
- **A market:** many patrons (caliphs, viziers, doctors, merchants) paid high prices, so translation became a profession.
- **Paper:** cheaper than parchment or papyrus; papermaking spread into the Islamic world in the eighth century and Baghdad had paper mills by about 800.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Two famous stories, handled carefully",
          md: md`- **The House of Wisdom as a great university.** Popular books describe the **Bayt al-Hikma** as an academy where scholars gathered. Gutas and others argue that the sources show mainly a **palace library** (on the Sasanian model) where some translating and copying took place, and that the movement was much wider than one building. Say "the House of Wisdom, the caliphs' library", not "the world's first university".
- **Paper from Chinese prisoners after the Battle of Talas (751).** A later story says captured Chinese papermakers taught Samarkand. Historians such as Jonathan Bloom treat it as a legend: paper was probably already spreading along Central Asian trade routes.`,
        },
        {
          kind: "explain",
          prompt: "Why is 'the caliphs loved knowledge' an incomplete explanation of the translation movement?",
          answer: "It ignores the demand side. Translation lasted for two centuries because many groups needed and paid for the knowledge: rulers for astronomy and legitimacy, doctors for medicine, officials for mathematics, theologians for logic. Paper made copying cheaper. A single ruler's taste can start a project; only a broad market and real uses can sustain it for generations.",
        },
        {
          kind: "md",
          md: md`### Segment 2: five scholars to know

| Scholar | Dates and place | One contribution to remember |
|---|---|---|
| **Al-Khwarizmi** | about 780 to 850; from Khwarazm (Central Asia), worked in Baghdad under al-Ma'mun | His book on **al-jabr** gave us the word **algebra**; his book on Indian numerals, translated into Latin as *Algoritmi de numero Indorum*, gave us **algorithm** |
| **Al-Kindi** | about 801 to 873; an Arab of the tribe of Kinda, from Kufa, worked in Baghdad | Called "the philosopher of the Arabs"; joined Greek philosophy to Islamic thought; wrote the earliest known description of **frequency analysis** for breaking codes |
| **Al-Razi** (Rhazes) | about 854 to 925; from Rayy (near Tehran), worked in Rayy and Baghdad | Clinical physician who kept case notes; his treatise **distinguishing smallpox from measles** is a classic of medicine; doubted Galen where his observations disagreed |
| **Ibn Sina** (Avicenna) | 980 to 1037; born near Bukhara, worked across Iran | The **Canon of Medicine** (al-Qanun fi al-Tibb), a textbook used in European universities into the seventeenth century; also a major philosopher |
| **Al-Biruni** | 973 to about 1050; from Khwarazm, worked at the court of Mahmud of Ghazni | Measured the **radius of the Earth** from the dip of the horizon seen from a mountain; wrote a careful study of **India**, its religions and sciences |

Two more belong here but are taught elsewhere in the track: **Ibn al-Haytham** (optics and experiment) and the philosophers **al-Ghazali** and **Ibn Rushd**.`,
        },
        {
          kind: "xref",
          to: "pl08-l01",
          note: "Ibn al-Haytham (Cairo, early eleventh century) and the experimental method are taught in pl08: how science knows.",
        },
        {
          kind: "xref",
          to: "pl10-l03",
          note: "Al-Ghazali's doubt, Ibn Rushd's defence of philosophy and Ibn Khaldun's cycle of dynasties are in pl10.",
        },
        {
          kind: "explain",
          prompt: "Al-Razi doubted Galen, the greatest medical authority he had. Why is that move, built on translating Galen first, the heart of the golden age?",
          answer: "Translation gave scholars the best existing knowledge; it did not tell them to stop there. Al-Razi compared Galen's claims with his own patients and wrote down where they disagreed. Absorbing the authority first, then testing it against observation, is how knowledge grows: you cannot improve on what you have not mastered.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Al-Andalus, and how the story did not end",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 3: al-Andalus

**Al-Andalus** is the Arabic name for the parts of Iberia (Spain and Portugal) under Muslim rule. Arab and Berber armies crossed from North Africa in **711**. When the Abbasids massacred the Umayyad family in 750, a survivor, **Abd al-Rahman I**, escaped to Spain and in **756** founded an independent Umayyad emirate at **Cordoba**. In **929** **Abd al-Rahman III** declared himself caliph. At its height, Cordoba was one of the largest and richest cities in Europe, with the Great Mosque (begun in 785) and the palace city of Madinat al-Zahra.

The caliphate broke up in **1031** into rival small kingdoms, the **taifas**. Christian kingdoms in the north advanced: **Toledo** fell to Castile in **1085**. Two Berber dynasties from Morocco, the **Almoravids** and **Almohads**, held back the advance for a time. After 1250 only the **Nasrid** kingdom of **Granada** remained, builders of the **Alhambra**, until it surrendered in **1492**.

**How the knowledge travelled:** in twelfth-century **Toledo** and other cities, scholars translated Arabic works into Latin. **Gerard of Cremona** alone is credited with more than seventy translations, including Ptolemy's *Almagest* and Ibn Sina's *Canon*. Ibn Rushd's commentaries made him "the Commentator" on Aristotle in Latin universities. The Jewish philosopher and physician **Maimonides** (born in Cordoba, 1138) wrote in Arabic. The translation movement ran a second time, now from Arabic into Latin.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Convivencia: a contested word",
          md: md`**Convivencia** ("living together") describes Muslims, Christians and Jews sharing life and learning in al-Andalus. The term was popularised by the Spanish historian **Américo Castro** (1948). Some writers, such as **María Rosa Menocal** (*The Ornament of the World*, 2002), stress tolerance and creativity; others, such as **Darío Fernández-Morera** (2016), stress discrimination and violence. Most historians take a middle view: real coexistence and exchange, under a legal order that ranked communities, with periods of tolerance and periods of persecution. Do not present either the golden-paradise or the dark-oppression version as settled.`,
        },
        {
          kind: "md",
          md: md`### Segment 4: the myth that it all stopped

A popular story says Islamic science flourished until about 1100 and then stopped, often blamed on **al-Ghazali**'s critique of the philosophers. Historians of science, notably **George Saliba**, have shown that this is a **myth**:
- After the Mongols sacked Baghdad in **1258**, the Mongol ruler Hulagu funded the **Maragha observatory** in Iran (1259), where **Nasir al-Din al-Tusi** developed new mathematical models of planetary motion.
- **Ibn al-Shatir** in fourteenth-century Damascus built planetary models whose mathematics closely resembles what **Copernicus** used two centuries later; how Copernicus could have known them is still debated.
- **Ulugh Beg** built a great observatory at **Samarkand** in the 1420s and produced a star catalogue.

What did change, slowly, was **relative** position: after about 1500, Europe's printing, universities, oceanic trade and new institutions made its science grow faster. That is a question about lesson 4, not about a sudden halt in 1100.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Mongol sack of Baghdad?",
          md: md`**When and where:** in **1258** a Mongol army led by **Hulagu**, grandson of **Genghis Khan**, took Baghdad and killed the last Abbasid caliph in Baghdad, al-Musta'sim.

**What was going on:** in the thirteenth century the Mongols, nomads from the steppe of Mongolia, built the largest land empire in history, from China to eastern Europe. By then the Abbasid caliphs had long lost real power to regional dynasties and held mainly symbolic authority.

**Why it matters here:** the sack is often used as the "end of the golden age". It was a catastrophe for Baghdad, but learning continued in Cairo (where the Mamluks kept a line of Abbasid caliphs), Damascus, Iran, Central Asia, and later in the Ottoman, Safavid and Mughal empires.`,
        },
        {
          kind: "md",
          md: md`### Example, your-world example and non-example

| | |
|---|---|
| **Canonical example** | Hunayn ibn Ishaq translating Galen, then al-Razi testing Galen against patients: import, then improve. |
| **From your world** | Kuwait's renewable programme imports technology and standards (IEC, grid codes, European studies). The Abbasid lesson is to build the people and institutions that can **adapt and improve** them for Kuwait's dust and heat, not only to buy them. |
| **Non-example** | Buying a library of foreign reports that nobody reads. Translation without use, testing and a market of people who need it is not a knowledge strategy; it is a shelf. |`,
        },
        {
          kind: "question",
          question: {
            id: "pl14-l03-p1",
            type: "mcq",
            prompt: "A friend says: \"Algebra was invented in Baghdad from nothing.\" What is the most accurate correction?",
            options: [
              "Correct as stated.",
              "Al-Khwarizmi's book gave algebra its name and a systematic method, building on Greek, Indian and Babylonian mathematics.",
              "Algebra was invented in Europe; the Arabic name is a coincidence.",
              "Al-Khwarizmi translated a Greek algebra book word for word.",
            ],
            answer: 1,
            explanation: md`The golden age built on imported knowledge and then made it systematic and new. "From nothing" and "only copied" are both wrong.`,
            concepts: ["pl14.abbasid-scholars", "pl14.translation-movement"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using the golden age well",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "How people get this period wrong",
          md: md`- **Pride without detail.** "We invented everything" invites a sceptic to win the argument. Name a person, a work and a contribution instead.
- **"They only preserved the Greeks for Europe."** The scholars criticised and extended Greek work (al-Razi on Galen, Ibn al-Haytham on Ptolemy).
- **"Arab science" for everyone.** Many of these scholars were Persian or Central Asian (al-Khwarizmi, al-Razi, Ibn Sina, al-Biruni); they wrote in Arabic. "Science in Arabic" or "in the Islamic world" is more accurate.
- **The 1100 or 1258 full stop.** See the decline myth.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a teenager why Baghdad became a centre of knowledge in the ninth century, without using the words 'golden age'.",
          keyPoints: [
            "A big empire with one written language (Arabic), rich cities and trade.",
            "Rulers and many other patrons paid to translate Greek, Persian and Indian books into Arabic.",
            "They needed the knowledge for practical things: calendars, medicine, maths for taxes and land, logic for debates.",
            "Paper made books cheaper to copy.",
            "Scholars did not only copy: they tested and improved what they translated (for example al-Razi doubting Galen).",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl14-l03-p2",
            type: "short",
            prompt: md`Your director asks for a short note: "What can our renewable energy department learn from the Abbasid translation movement?" Write 120 to 180 words with two concrete recommendations.`,
            rubric: [
              "States the translation movement accurately (eighth to tenth century, Greek, Persian and Indian works into Arabic, many patrons).",
              "Draws the right lesson: importing knowledge plus building the capacity to adapt and improve it.",
              "Gives two concrete, feasible recommendations for a renewable energy department.",
              "Mentions demand or use (knowledge must be needed and applied, not only collected).",
              "Avoids exaggeration such as 'the world's first university' or 'invented everything'.",
            ],
            modelAnswer: md`"In the eighth to tenth centuries, Baghdad's rulers and many private patrons paid to translate the best Greek, Persian and Indian science into Arabic. It worked because the knowledge was needed (astronomy, medicine, surveying), translators were well paid professionals, and scholars then tested and improved it: al-Razi corrected Galen from his own patients. The lesson for us is to import the best knowledge deliberately and build the people who can adapt it.

Two recommendations. First, a monthly 'translation' brief: one engineer summarises one key international study or standard (for example on PV soiling or grid codes) in Arabic and English, with what it means for Kuwait's conditions. Second, require every consultant study we commission to include a handover session and a data package, so that the knowledge stays in the department and can be tested against our own plant data."`,
            explanation: md`The point is the mechanism (need, patronage, professionals, testing), not the glory.`,
            concepts: ["pl14.translation-movement"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl14-r1", "pl14-r6"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl14-l03-q1",
      type: "multi",
      prompt: "Which were drivers of the Abbasid translation movement, according to historians such as Gutas? (Select all that apply.)",
      options: [
        "Practical needs in astronomy, medicine and mathematics",
        "Abbasid claims to inherit Persian royal traditions of collecting knowledge",
        "The arrival of the printing press",
        "Theologians' need for logic in debates",
        "Many patrons willing to pay for translations",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`Printing came to the region much later (lesson 4). Paper, not print, made copying cheaper.`,
      concepts: ["pl14.translation-movement"],
      difficulty: 2,
    },
    {
      id: "pl14-l03-q2",
      type: "mcq",
      prompt: "What do many historians now say the House of Wisdom (Bayt al-Hikma) mainly was?",
      options: ["A university with degrees", "A palace library linked with the caliphs, part of a much wider translation movement", "A hospital", "An observatory in Samarkand"],
      answer: 1,
      explanation: md`The popular "great academy" picture is not well supported by the sources; the movement was broader than one institution.`,
      concepts: ["pl14.house-of-wisdom"],
      difficulty: 2,
    },
    {
      id: "pl14-l03-q3",
      type: "mcq",
      prompt: "Which scholar gave us the words 'algebra' and 'algorithm'?",
      options: ["Al-Kindi", "Ibn Sina", "Al-Khwarizmi", "Al-Biruni"],
      answer: 2,
      explanation: md`Algebra from his book on al-jabr; algorithm from the Latin form of his name on his book on Indian numerals.`,
      concepts: ["pl14.abbasid-scholars"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl14-l03-q4",
      type: "mcq",
      prompt: "Which scholar is matched correctly with his work?",
      options: [
        "Ibn Sina: the Canon of Medicine",
        "Al-Razi: the Muqaddimah",
        "Al-Biruni: the Book of Optics",
        "Al-Kindi: the Almagest",
      ],
      answer: 0,
      explanation: md`Ibn Sina wrote the Canon. The Muqaddimah is Ibn Khaldun's, the Book of Optics Ibn al-Haytham's, the Almagest Ptolemy's.`,
      concepts: ["pl14.abbasid-scholars"],
      difficulty: 1,
    },
    {
      id: "pl14-l03-q5",
      type: "order",
      prompt: "Order these events in al-Andalus, oldest first.",
      items: ["Arab and Berber armies cross into Iberia", "Abd al-Rahman I founds the emirate of Cordoba", "The caliphate of Cordoba breaks into taifas", "Toledo falls to Castile", "Granada surrenders"],
      explanation: md`711, 756, 1031, 1085, 1492.`,
      concepts: ["pl14.al-andalus"],
      difficulty: 1,
    },
    {
      id: "pl14-l03-q6",
      type: "mcq",
      prompt: "Which evidence best refutes the claim that science in the Islamic world stopped around 1100?",
      options: [
        "The founding of Baghdad in 762",
        "The Maragha observatory (1259), Ibn al-Shatir's planetary models (fourteenth century) and Ulugh Beg's Samarkand observatory (1420s)",
        "The fall of Granada in 1492",
        "Al-Khwarizmi's algebra",
      ],
      answer: 1,
      explanation: md`All three are later than 1100 and significant. Al-Khwarizmi and the founding of Baghdad are earlier, so they cannot refute it.`,
      concepts: ["pl14.decline-myth"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl14-l03-f1", front: "The translation movement: what, when, where?", back: "Translation of Greek, Persian and Indian learning into Arabic, about 750 to 1000, centred on Abbasid Baghdad.", concepts: ["pl14.translation-movement"] },
    { id: "pl14-l03-f2", front: "Why did the translation movement last two centuries rather than one reign?", back: "Many patrons needed and paid for the knowledge (astronomy, medicine, maths, logic), so it became a market and a profession.", concepts: ["pl14.translation-movement"] },
    { id: "pl14-l03-f3", front: "Hunayn ibn Ishaq: who?", back: "A Nestorian Christian physician (809 to 873), the leading translator of Galen into Syriac and Arabic.", concepts: ["pl14.translation-movement"] },
    { id: "pl14-l03-f4", front: "The House of Wisdom: popular picture versus scholarly view", back: "Popular: a great academy. Scholarly (Gutas): mainly the caliphs' palace library within a wider movement.", concepts: ["pl14.house-of-wisdom"] },
    { id: "pl14-l03-f5", front: "Al-Khwarizmi: what two words do we owe him?", back: "Algebra (from al-jabr) and algorithm (from the Latin form of his name).", concepts: ["pl14.abbasid-scholars"] },
    { id: "pl14-l03-f6", front: "Al-Kindi: what did he contribute to code-breaking?", back: "The earliest known description of frequency analysis.", concepts: ["pl14.abbasid-scholars"] },
    { id: "pl14-l03-f7", front: "Al-Razi: one medical first", back: "A treatise distinguishing smallpox from measles, based on clinical observation.", concepts: ["pl14.abbasid-scholars"] },
    { id: "pl14-l03-f8", front: "Ibn Sina's Canon of Medicine: how long did Europe use it?", back: "As a university textbook into the seventeenth century.", concepts: ["pl14.abbasid-scholars"] },
    { id: "pl14-l03-f9", front: "How did Arabic learning reach Latin Europe?", back: "Through twelfth-century translations in Spain, especially Toledo (for example Gerard of Cremona).", concepts: ["pl14.al-andalus"] },
    { id: "pl14-l03-f10", front: "Anchor dates for al-Andalus", back: "711 (arrival) to 1492 (Granada surrenders).", concepts: ["pl14.al-andalus"] },
    { id: "pl14-l03-f11", front: "Why is 'Islamic science stopped after al-Ghazali' a myth?", back: "Major work continued long after: Maragha (1259), Ibn al-Shatir (14th c.), Ulugh Beg's Samarkand (1420s).", concepts: ["pl14.decline-myth"] },
    { id: "pl14-l03-f12", front: "At the ministry, what is the Abbasid lesson for imported technology?", back: "Import the best knowledge deliberately, then build the people who can test and adapt it to local conditions.", concepts: ["pl14.translation-movement"] },
  ],
};

export default lesson;
