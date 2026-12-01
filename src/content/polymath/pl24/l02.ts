import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl24-l02",
  title: "Islamic law: sources, schools and history",
  summary:
    "The difference between sharia and fiqh; the sources of law in Sunni jurisprudence (Qur'an, Sunnah, ijma, qiyas) and in Twelver Shia jurisprudence (with reason, 'aql); the four Sunni schools and the Ja'fari school; ijtihad, fatwa and the aims of the law (maqasid); and how Islamic law developed from Medina to the Ottoman Majalla and modern states.",
  minutes: 35,
  takeaway:
    "Sharia is the divine law as Muslims understand it; fiqh is the human effort to understand it, built from the Qur'an, the Sunnah, consensus and analogy, which is why respected schools can differ.",
  apply:
    "This week, when you next hear a ruling stated ('this is haram', 'this is allowed') at work or at a diwaniya, ask respectfully which source and which school it rests on, and whether other schools agree. Write down the answer in two lines.",
  objectives: [
    "You can explain the difference between sharia and fiqh and why it matters.",
    "You can name the four sources in Sunni jurisprudence, in order, and explain qiyas with its classic example.",
    "You can name the four Sunni schools and the Ja'fari school and say why schools differ.",
    "You can outline the historical development of Islamic law from the formative period to the Majalla and modern codes.",
  ],
  concepts: [
    { id: "pl24.sharia-fiqh", name: "Sharia and fiqh", description: "Sharia is the divine law or path as Muslims understand it; fiqh ('understanding') is the human, scholarly effort to derive rulings from the sources, and so can differ and change.", competency: "pl-society", related: ["pl24.usul-sources", "pl24.madhhab"] },
    { id: "pl24.usul-sources", name: "Sources of Islamic law (usul al-fiqh)", description: "In Sunni jurisprudence, as systematised by al-Shafi'i: the Qur'an, the Sunnah of the Prophet, ijma (consensus of qualified scholars) and qiyas (analogy). Twelver Shia jurisprudence gives reason ('aql) the role Sunnis give to qiyas.", competency: "pl-society", related: ["pl24.sharia-fiqh", "pl24.ijtihad"] },
    { id: "pl24.madhhab", name: "Schools of law (madhahib)", description: "The surviving Sunni schools (Hanafi, Maliki, Shafi'i, Hanbali) and the Shia Ja'fari school: traditions of method and rulings, each mutually recognised as legitimate within its branch.", competency: "pl-society", related: ["pl24.sharia-fiqh", "pl24.ijtihad"] },
    { id: "pl24.ijtihad", name: "Ijtihad and fatwa", description: "Ijtihad is a qualified scholar's independent reasoning from the sources; taqlid is following an established school; a fatwa is a non-binding expert opinion, unlike a qadi's binding judgment.", competency: "pl-society", related: ["pl24.usul-sources", "pl24.madhhab"] },
    { id: "pl24.maqasid", name: "Maqasid al-sharia (aims of the law)", description: "The aims the law serves; al-Ghazali named five essentials to protect: religion, life, intellect, lineage and property. Developed by al-Shatibi and used widely in modern reasoning.", competency: "pl-society", related: ["pl24.usul-sources", "pl24.ijtihad"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Sharia, fiqh and the sources of law",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You live in a country whose constitution names Islamic sharia as a main source of legislation, you hear rulings discussed every week, and your projects may be financed with Islamic structures. Foreign colleagues will ask you what "sharia" means, often with a picture formed by headlines. Being able to explain, accurately and calmly, how Islamic law is actually built (its sources, its schools, its long history of debate) is both a service to your faith and culture and a mark of an educated person.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "A note on perspective",
          md: md`This lesson describes Islamic law the way a respectful comparative law course would: what Muslim jurists themselves teach about their method, and what academic historians say about how it developed. Where Muslim tradition and academic history differ, the lesson says so and does not take sides. Rulings on specific questions belong to qualified scholars, not to this lesson.`,
        },
        {
          kind: "timeline",
          title: "Formation of Islamic law: anchor dates (CE)",
          events: [
            { year: 610, label: "Revelation begins in Mecca" },
            { year: 622, label: "Hijra to Medina", detail: md`The Prophet leads a community with its own rules and disputes.` },
            { year: 632, label: "Death of the Prophet" },
            { year: 750, label: "Abbasid caliphate begins", detail: md`Baghdad founded 762; a vast, diverse empire needs judges.` },
            { year: 767, label: "Death of Abu Hanifa (Hanafi school)" },
            { year: 820, label: "Death of al-Shafi'i", detail: md`His Risala systematises the sources of law.` },
            { year: 855, label: "Death of Ahmad ibn Hanbal (Hanbali school)" },
            { year: 1111, label: "Death of al-Ghazali", detail: md`Names the five essential aims of the law.` },
            { year: 1869, label: "Ottoman Majalla begun", detail: md`Hanafi civil law written as numbered articles (completed 1876).` },
          ],
          caption: "Malik ibn Anas died in 795 and Ja'far al-Sadiq in 765, in the same formative period.",
        },
        {
          kind: "md",
          md: md`### Idea 1: sharia and fiqh are not the same thing

| | |
|---|---|
| **Statement to memorise** | "Sharia is the law as God wills it; fiqh is the human understanding of it. Sharia is one; fiqh has many schools." |
| **Words** | **Sharia** (شريعة) originally means the path to a watering place; the Qur'an uses the word once (45:18). **Fiqh** (فقه) means understanding. A jurist is a **faqih**. |
| **Why it matters** | Muslims believe the divine law is perfect, but the Qur'an and Sunnah do not state a ruling for every case, and their texts must be interpreted. Fiqh is that interpretation: careful, disciplined and human, so two learned scholars can reach different answers and both act in good faith. |
| **What fiqh covers** | Far more than crime. Classical manuals start with **'ibadat** (worship: purity, prayer, zakat, fasting, pilgrimage) and then **mu'amalat** (dealings: sale, lease, partnership, marriage, inheritance, gifts, endowments), with crime and procedure as smaller parts. |
| **Five rulings** | Every act falls into one of five categories: obligatory (wajib), recommended (mandub), permitted (mubah), disliked (makruh), forbidden (haram). Law here is also ethics. |
| **Non-example** | A modern country's codified family law that draws on fiqh is **state law**: a parliament or ruler chose among fiqh opinions and enacted them. It is related to fiqh, but it is not the same as "the sharia". |
| **Say it well** | "Muslims distinguish sharia, the divine law, from fiqh, the scholars' understanding of it. That is why there are different schools, and why debate is part of the tradition." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was al-Shafi'i?",
          md: md`**Muhammad ibn Idris al-Shafi'i** (767 to 820 CE) lived in the early **Abbasid** era, when the caliphate ruled from Baghdad over lands from North Africa to Central Asia and scholars in Medina, Kufa, Baghdad and Fustat (old Cairo) had built different legal traditions. Born in Gaza and raised in Mecca, he studied with **Malik ibn Anas** in Medina and with students of **Abu Hanifa** in Iraq, then settled in Egypt. In his book **al-Risala** ("the Epistle") he argued that the Prophet's Sunnah, proven by reliable reports, must be followed, and laid out a hierarchy of sources and rules of reasoning. He is often called the founder of **usul al-fiqh**, the principles of jurisprudence. The Shafi'i school carries his name.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the sources of law (usul al-fiqh)

In the classical Sunni theory, a jurist looks for a ruling in this order:

| Source | What it is | How it is used |
|---|---|---|
| **Qur'an** | The revealed word of God | The highest source. Only a minority of verses deal directly with legal rules (common estimates are a few hundred, depending on how one counts). |
| **Sunnah** | The Prophet's sayings, actions and approvals, transmitted in **hadith** | Explains and details the Qur'an (for example how to pray). Hadith scholars graded reports by their chain of transmitters (**isnad**); al-Bukhari (died 870) and Muslim (died 875) compiled the most respected Sunni collections. |
| **Ijma** | Consensus of the qualified scholars of an era | Once established, binding. Often supported by a hadith that the community will not agree on an error. Scholars debate how wide consensus must be and how it can be known. |
| **Qiyas** | Analogy | Extends a ruling from a case in the texts to a new case that shares the same **'illa** (effective cause). |

**Twelver Shia** jurisprudence (the **Ja'fari** school) also starts from the Qur'an and the Sunnah, which for Shia includes the teachings of the Imams from the Prophet's family. It generally rejects qiyas and instead gives a defined role to **'aql** (reason), alongside consensus.

Other tools used by some or all schools: **istihsan** (juristic preference, for fairness, valued by Hanafis), **maslaha** (public interest, prominent among Malikis), **'urf** (custom), and **istishab** (presuming a state continues until shown otherwise).`,
        },
        {
          kind: "flow",
          title: "Qiyas: the classic example",
          steps: [
            { label: "Original case (asl)", detail: "Wine (khamr) is forbidden in the Qur'an." },
            { label: "Effective cause ('illa)", detail: "Wine intoxicates and clouds the mind." },
            { label: "New case (far')", detail: "Another drink or substance that intoxicates, not named in the texts." },
            { label: "Ruling (hukm) extended", detail: "The new intoxicant takes the same ruling: forbidden." },
          ],
          caption: "A hadith also states that every intoxicant is khamr; jurists teach the example because it shows the four parts of an analogy clearly.",
        },
        {
          kind: "explain",
          prompt: "Why did Islamic law need ijma and qiyas at all, if the Qur'an and Sunnah are the highest sources?",
          answer: md`The texts are finite but life keeps producing new cases: new drinks, new contracts, new technologies, new forms of government. Qiyas lets a jurist extend a ruling by finding the reason behind it, and ijma gives stability by fixing points that the scholars agreed on, so the law does not have to be argued from scratch every time. Together they turn a body of texts into a working legal system, much as Roman jurists' categories did.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Schools, scholars and the long history",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who founded the schools of law?",
          md: md`The schools (**madhahib**, singular **madhhab**) take their names from great teachers of the 8th and 9th centuries, in the first two centuries after the Prophet, when the Umayyad and then the Abbasid caliphates ruled a huge empire. **Abu Hanifa** (died 767) taught in Kufa, Iraq, and was known for reasoned opinion. **Malik ibn Anas** (died 795) taught in Medina and valued the living practice of its people; his book al-Muwatta is one of the earliest surviving legal works. **Al-Shafi'i** (died 820) systematised method. **Ahmad ibn Hanbal** (died 855), in Baghdad, stayed closest to the texts. **Ja'far al-Sadiq** (died 765), a descendant of the Prophet through his grandson al-Husayn and the sixth Imam for Twelver Shia, gives his name to the Ja'fari school. The schools were built by their students over generations, not by the founders alone.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the schools, ijtihad and fatwa

| School | Branch | Often associated with (today, broadly) |
|---|---|---|
| **Hanafi** | Sunni | Turkey, the Balkans, Central and South Asia; official school of the Ottoman Empire |
| **Maliki** | Sunni | North and West Africa; traditionally parts of the Gulf, including Kuwait |
| **Shafi'i** | Sunni | Parts of Egypt, East Africa, Yemen, Southeast Asia |
| **Hanbali** | Sunni | Saudi Arabia, Qatar |
| **Ja'fari** | Twelver Shia | Iran, Iraq, Bahrain, Lebanon, Shia communities across the Gulf |

The schools agree on most of the law. They differ on many details, because they accept different reports, weigh custom differently or reason differently. Classical scholars treated this disagreement (**ikhtilaf**) as legitimate and wrote whole books comparing the schools' views.

**Ijtihad** is a qualified scholar's independent effort to derive a ruling from the sources; such a scholar is a **mujtahid**. **Taqlid** is following an established school's rulings. A **mufti** gives a **fatwa**: an expert opinion in answer to a question, which is **not binding** like a court decision. A **qadi** (judge) issues a **binding judgment** in a dispute. In Twelver Shia practice, believers follow a living senior jurist (a **marja' al-taqlid**), so ijtihad remains central.

**Where historians disagree.** The Orientalist scholar Joseph Schacht (1950s and 1960s) argued that "the gate of ijtihad" was effectively closed around 900 CE and the law then froze. Wael Hallaq (1984 onwards) showed that jurists kept practising ijtihad for centuries, and most historians now reject the "frozen law" picture. Schacht also argued that many legal hadith were put into circulation later than the tradition holds; Muslim scholarship defends the hadith through its own methods of isnad criticism, and later academic work has questioned or nuanced Schacht's dating.`,
        },
        {
          kind: "explain",
          prompt: "Why is a fatwa not the same as a court judgment, and why does that distinction matter when someone says 'there is a fatwa that...'?",
          answer: md`A fatwa is a scholar's opinion in answer to a question; the person asking may weigh it, and other muftis may disagree. A judgment is a qadi's binding decision in a specific dispute, enforced by authority. So "there is a fatwa" tells you that one qualified scholar holds a view, not that it is the law of a country or the agreed position of all Muslims.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were al-Ghazali and al-Shatibi, and what was the Majalla?",
          md: md`**Abu Hamid al-Ghazali** (died 1111) was a jurist and theologian of the Seljuq era in Baghdad and Nishapur (see pl10, lesson 3, for his philosophy). In his legal theory he named five essential things the law protects. **Abu Ishaq al-Shatibi** (died 1388), a Maliki jurist in Granada in al-Andalus (Muslim Spain), built this into a full theory of the law's aims in his book al-Muwafaqat. Centuries later the **Ottoman Empire**, the Turkish-led Muslim empire that ruled much of the Middle East from the 1500s until 1918, was reforming itself on European lines. Between 1869 and 1876 a committee led by the statesman **Ahmed Cevdet Pasha** wrote Hanafi rules on contracts, obligations and procedure as a numbered code: the **Majalla** (مجلة الأحكام العدلية). It was the first codification of Islamic civil law.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: the aims of the law, and how Islamic law met the modern state

**Maqasid al-sharia.** Al-Ghazali listed five essentials (**darurat**) that the law protects: **religion, life, intellect, lineage and property**. Al-Shatibi argued that the rulings serve these aims, ranked as essentials, needs and refinements. Modern scholars use maqasid reasoning for new questions such as organ donation, medical ethics and Islamic finance; critics warn that appealing to broad aims can be used to set aside specific rules, so jurists debate its limits.

**History in four steps.**

1. **Formative period (7th to 10th centuries):** rulings by the Prophet in Medina, then the Companions; scholars, not rulers, develop the law and the schools form. Qadis apply it.
2. **Classical period (10th to 18th centuries):** a mature, scholar-led law; rulers add their own administrative and criminal regulations (in the Ottoman Empire, **kanun**) alongside the sharia courts.
3. **Codification and colonial era (19th and early 20th centuries):** the Majalla; European-style commercial and criminal codes adopted across the Muslim world; sharia increasingly confined to family law and endowments. Turkey abolished the Majalla in 1926 and adopted a Swiss-based civil code.
4. **Modern states (20th century to today):** most Muslim-majority countries apply codes passed by the state, often naming sharia as a source; family law usually stays closest to fiqh; the extent varies greatly from country to country. Islamic finance grows from the 1970s, including Kuwait Finance House, Kuwait's first Islamic bank.`,
        },
        {
          kind: "question",
          question: {
            id: "pl24-l02-p1",
            type: "mcq",
            prompt: "A scholar rules that a new synthetic drug is forbidden because, like wine, it intoxicates, even though no text names it. Which tool is the scholar using?",
            options: ["Ijma (consensus)", "Qiyas (analogy)", "Istishab (presumption of continuity)", "Taqlid (following a school)"],
            answer: 1,
            explanation: md`The ruling on wine (original case) is extended to a new case through the shared effective cause, intoxication. That is qiyas.`,
            concepts: ["pl24.usul-sources"],
            difficulty: 1,
          },
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking apart a modern question: an Islamic finance tranche on a power project",
          given: md`A bank proposes that part of the debt for a solar IPP in the Gulf be Islamic financing. A colleague asks: "If interest is forbidden, how can a bank earn anything?" Use the sources and the aims to explain the logic, without giving a ruling.`,
          steps: [
            { md: md`**Text:** the Qur'an forbids **riba** (often translated as usury or interest) and the Sunnah details it; the majority of contemporary scholars hold that conventional interest on loans is riba.` },
            { md: md`**Related rule:** the Sunnah also forbids **gharar** (excessive uncertainty) in sales, so contracts must define what is sold and the price.` },
            { md: md`**What is allowed:** trade, leasing and partnership are permitted and their profit is lawful because the financier takes ownership and risk. So the bank buys an asset and leases it to the project (**ijara**), or buys and resells at a disclosed mark-up (**murabaha**), or funds construction to order (**istisna'**).` },
            { md: md`**Aim:** protecting property (one of the five essentials) by tying finance to real assets and shared risk, rather than to money lent on money.` },
            { md: md`**Who decides:** each bank's **sharia supervisory board** of scholars approves the structure; scholars differ on some structures, which is ikhtilaf in a modern setting.` },
          ],
          result: md`The answer to "how does the bank earn?" is "through ownership, leasing or trade, with the risk that comes with them". You have explained the method, not issued a ruling, which is exactly where a non-scholar should stop.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about Islamic law accurately",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes, and how to correct them gently",
          md: md`- **"Sharia means harsh punishments."** Criminal law is a small part of fiqh. The **hudud** are fixed penalties for a short list of offences, with very strict standards of proof; a well-known maxim (transmitted as a hadith) tells judges to avert the hudud in cases of doubt. Most offences fall under **ta'zir**, discretionary penalties. Whether and how hudud apply today is decided by each state, and many, including Kuwait, use statutory penal codes.
- **"There is one Islamic law, the same everywhere."** There are several schools, and modern states enact different codes.
- **"A fatwa is a law."** It is a non-binding opinion.
- **"Islamic law froze in the 10th century."** Historians now reject this; ijtihad continued.
- **"Sharia and fiqh are synonyms."** Muslims themselves distinguish them.`,
        },
        {
          kind: "xref",
          to: "pl10-l03",
          note: "Al-Ghazali's doubt and causation, and Ibn Rushd (also a Maliki judge in Cordoba) on reason and revelation, are covered in pl10 lesson 3.",
        },
        {
          kind: "question",
          question: {
            id: "pl24-l02-p2",
            type: "short",
            prompt: md`A Dutch engineer working with you in Kuwait asks over lunch: "Is Kuwait governed by sharia law?" Write your answer (about 120 to 180 words). It should be accurate, respectful and calm, explain sharia and fiqh, and say how Kuwait's law relates to them (lesson 3 adds detail; here keep it general).`,
            rubric: [
              "Distinguishes sharia (divine law) from fiqh (scholarly understanding, with several schools).",
              "Names the main sources (Qur'an, Sunnah, consensus, analogy) or the idea of disciplined interpretation.",
              "Explains that Kuwait has a constitution and codes passed by the state, with sharia named as a main source of legislation.",
              "Notes that family law for Muslims is the area closest to fiqh.",
              "Corrects the 'harsh punishments' picture without being defensive, and keeps a respectful tone.",
            ],
            modelAnswer: md`"It is a good question, and the honest answer is: in a particular way. Muslims distinguish sharia, the divine law as we understand God wills it, from fiqh, the scholars' work of interpreting it from the Qur'an, the Prophet's Sunnah, scholarly consensus and analogy. Because interpretation is human, there are several respected schools that differ on details.

Kuwait is a constitutional state. The 1962 constitution says Islam is the religion of the state and the sharia is a main source of legislation. In practice laws are written codes passed through the state's legislative process, much like in Egypt or France, and courts apply those codes. Family matters for Muslims, such as marriage and inheritance, follow a personal status law based on fiqh. Business contracts are under the Civil and Commercial Codes. And the penalties you hear about in the news are not how criminal law works here: Kuwait has a statutory penal code."`,
            explanation: md`The strong answer separates the concepts, names the method, places Kuwait accurately (constitution, codes, family law) and corrects a stereotype calmly.`,
            concepts: ["pl24.sharia-fiqh", "pl24.usul-sources"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a curious non-Muslim friend, in plain words, how a Muslim jurist works out a ruling on something the Qur'an never mentions, such as a new kind of contract.",
          keyPoints: [
            "The jurist first looks for a direct text in the Qur'an, then in the Sunnah (reliable hadith).",
            "He checks whether scholars have reached consensus (ijma) on the question.",
            "If not, he reasons by analogy (qiyas): finds a case in the texts with the same effective cause and extends its ruling.",
            "He may also weigh public interest, custom and the aims of the law (protecting religion, life, intellect, lineage, property).",
            "Different schools use these tools differently, so qualified scholars can reach different, legitimate answers.",
          ],
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting details",
          md: md`- The count of legal verses in the Qur'an varies widely by method (figures from about 200 to 500 are cited); avoid a precise number.
- The association of schools with countries is broad and historical; communities are mixed, and the school applied in a country's family courts can differ from the school most people follow.
- Kuwait's personal status law is commonly described as based mainly on the Maliki school, with Ja'fari rules for Shia citizens; confirm with the current law before relying on it.`,
        },
        { kind: "sources", refs: ["pl24-r3", "pl24-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl24-l02-q1",
      type: "mcq",
      prompt: "What is the best short description of the difference between sharia and fiqh?",
      options: [
        "Sharia is criminal law; fiqh is civil law.",
        "Sharia is the divine law as Muslims understand it; fiqh is the human, scholarly understanding of it.",
        "Sharia is Sunni law; fiqh is Shia law.",
        "They are two words for the same thing.",
      ],
      answer: 1,
      explanation: md`Sharia is the path God wills; fiqh ("understanding") is the jurists' interpretation, which is why it has schools and debates.`,
      concepts: ["pl24.sharia-fiqh"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl24-l02-q2",
      type: "order",
      prompt: "Order the four sources of law in classical Sunni theory, from highest authority to the last resort.",
      items: ["Qur'an", "Sunnah", "Ijma (consensus)", "Qiyas (analogy)"],
      explanation: md`The order systematised by al-Shafi'i: the revealed text, the Prophet's practice, the scholars' consensus, then reasoning by analogy.`,
      concepts: ["pl24.usul-sources"],
      difficulty: 1,
    },
    {
      id: "pl24-l02-q3",
      type: "mcq",
      prompt: "In Twelver Shia (Ja'fari) jurisprudence, which source generally takes the place that qiyas has in Sunni theory?",
      options: ["Custom ('urf)", "Reason ('aql)", "Public interest (maslaha)", "The ruler's decree (kanun)"],
      answer: 1,
      explanation: md`Ja'fari jurisprudence generally rejects qiyas and recognises reason ('aql) as a source, alongside the Qur'an, the Sunnah (including the Imams' teachings) and consensus.`,
      concepts: ["pl24.usul-sources", "pl24.madhhab"],
      difficulty: 2,
    },
    {
      id: "pl24-l02-q4",
      type: "multi",
      prompt: "Which statements are accurate? (Select all that apply.)",
      options: [
        "A fatwa is a non-binding expert opinion.",
        "The four Sunni schools disagree on most of the law.",
        "Most historians now reject the idea that ijtihad stopped around 900 CE.",
        "The Ottoman Majalla codified Hanafi civil law as numbered articles.",
        "Malik ibn Anas founded the Hanbali school.",
      ],
      answer: [0, 2, 3],
      explanation: md`The schools agree on most of the law and differ on details. Malik gives his name to the Maliki school; the Hanbali school is named after Ahmad ibn Hanbal.`,
      concepts: ["pl24.ijtihad", "pl24.madhhab"],
      difficulty: 2,
    },
    {
      id: "pl24-l02-q5",
      type: "mcq",
      prompt: "Which list gives al-Ghazali's five essentials that the law protects?",
      options: [
        "Religion, life, intellect, lineage, property",
        "Prayer, fasting, zakat, pilgrimage, testimony",
        "Justice, mercy, wisdom, courage, patience",
        "Family, tribe, state, market, mosque",
      ],
      answer: 0,
      explanation: md`These five darurat are the core of maqasid al-sharia, later developed by al-Shatibi.`,
      concepts: ["pl24.maqasid"],
      difficulty: 1,
    },
    {
      id: "pl24-l02-q6",
      type: "decision",
      prompt: md`At a conference abroad, a speaker says: "Islamic law is a frozen medieval code of punishments." You have one minute to respond from the floor. What is the best approach?`,
      options: [
        { text: "Say calmly that criminal law is a small part of fiqh, that there are several schools and a long tradition of debate, that historians reject the 'frozen' view, and that modern states enact their own codes.", score: 1, feedback: "Accurate, specific and calm: you correct three errors with facts, not offence." },
        { text: "Say the speaker is insulting Muslims and should apologise.", score: 0.2, feedback: "Understandable, but it leaves the factual errors standing and turns a correction into a quarrel." },
        { text: "Say nothing; it is not worth it.", score: 0.1, feedback: "The audience leaves with the stereotype. A short factual correction helps everyone." },
        { text: "Say that sharia has no criminal law at all.", score: 0, feedback: "Inaccurate: fiqh includes hudud and ta'zir. Overcorrecting damages your credibility." },
      ],
      explanation: md`Correct errors with precise facts: scope of fiqh, schools and debate, continued ijtihad, modern codification.`,
      concepts: ["pl24.sharia-fiqh", "pl24.madhhab", "pl24.ijtihad"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl24-l02-f1", front: "Sharia vs fiqh: what is the difference?", back: "Sharia is the divine law as Muslims understand it; fiqh is the human scholarly understanding of it.", concepts: ["pl24.sharia-fiqh"] },
    { id: "pl24-l02-f2", front: "The four sources of law in classical Sunni theory, in order", back: "Qur'an, Sunnah, ijma (consensus), qiyas (analogy).", concepts: ["pl24.usul-sources"] },
    { id: "pl24-l02-f3", front: "Who systematised the sources of Islamic law, and in which book?", back: "Al-Shafi'i (767 to 820 CE), in al-Risala.", concepts: ["pl24.usul-sources"] },
    { id: "pl24-l02-f4", front: "Qiyas: what makes an analogy valid?", back: "The new case shares the same effective cause ('illa) as the case in the texts (wine: intoxication).", concepts: ["pl24.usul-sources"] },
    { id: "pl24-l02-f5", front: "What does Ja'fari jurisprudence use instead of qiyas?", back: "Reason ('aql).", concepts: ["pl24.usul-sources", "pl24.madhhab"] },
    { id: "pl24-l02-f6", front: "Why do the schools of Islamic law differ on details?", back: "They accept different reports and use different methods (custom, analogy, public interest), so reasoning reaches different results.", concepts: ["pl24.madhhab"] },
    { id: "pl24-l02-f7", front: "Fatwa vs qadi's judgment", back: "A fatwa is a non-binding opinion from a mufti; a judgment is a judge's binding decision in a dispute.", concepts: ["pl24.ijtihad"] },
    { id: "pl24-l02-f8", front: "Maqasid al-sharia: al-Ghazali's five essentials", back: "Religion, life, intellect, lineage, property.", concepts: ["pl24.maqasid"] },
    { id: "pl24-l02-f9", front: "What was the Majalla (1869 to 1876)?", back: "The Ottoman codification of Hanafi civil law as numbered articles: the first Islamic civil code.", concepts: ["pl24.sharia-fiqh"] },
    { id: "pl24-l02-f10", front: "The 'closed gate of ijtihad': what do historians now say?", back: "Most reject it: jurists kept practising ijtihad for centuries (Hallaq, from 1984).", concepts: ["pl24.ijtihad"] },
    { id: "pl24-l02-f11", front: "On an Islamic finance tranche for an IPP, how does the bank earn without riba?", back: "Through ownership and risk: leasing (ijara), cost-plus sale (murabaha) or build-to-order (istisna').", concepts: ["pl24.maqasid", "pl24.usul-sources"] },
  ],
};

export default lesson;
