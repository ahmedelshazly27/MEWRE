import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl14-l02",
  title: "The rise of Islam and the early caliphates (610 to 750)",
  summary:
    "From the first revelation to the end of the Umayyad dynasty: the Prophet's mission in Mecca and Medina, the Rashidun caliphs, the conquests and why they succeeded, the first civil war and the roots of the Sunni and Shia communities, the Umayyad state of Damascus, and how Muslim tradition and academic historians read the sources.",
  minutes: 35,
  takeaway:
    "In about 120 years a new faith built a community, then a state, then an empire from Spain to Central Asia, helped by exhausted neighbours; the fights over who should lead it still shape the Muslim world.",
  apply:
    "This week, when someone mentions a historical claim about early Islam, ask yourself one question before repeating it: is this from the Qur'an, from later tradition, or from modern historians? Note one example in your phone.",
  objectives: [
    "You can tell the sequence from the first revelation (610) to the Hijra (622) and the Prophet's death (632), and name the four Rashidun caliphs in order.",
    "You can give three causes of the rapid conquests and explain how they combined.",
    "You can explain, neutrally, how the question of succession produced the first civil war and the Sunni and Shia communities.",
    "You can explain where Muslim tradition and academic history agree and differ, and why.",
  ],
  concepts: [
    { id: "pl14.rise-of-islam", name: "The rise of Islam", description: "The Prophet Muhammad's mission (first revelation about 610, Hijra to Medina 622, return to Mecca 630, death 632) created a religious community (umma) that was also a political order uniting Arabia.", competency: "pl-history", related: ["pl14.tribal-society", "pl14.conquest-causes"] },
    { id: "pl14.conquest-causes", name: "Why the conquests succeeded", description: "The Arab conquests of the 630s and 640s succeeded through a combination of exhausted Byzantine and Persian empires, a newly united and motivated Arabian leadership, mobile armies, and terms that often let local people keep their faith and property for tax.", competency: "pl-history", related: ["pl14.arabia-between-empires", "pl14.umayyad-state"] },
    { id: "pl14.succession-split", name: "Succession and the first fitna", description: "Disagreement over who should lead the community after the Prophet, sharpened by the killing of Uthman (656) and the civil war under Ali (656 to 661), produced the communities later called Sunni and Shia.", competency: "pl-history", related: ["pl14.rise-of-islam", "pl14.umayyad-state"] },
    { id: "pl14.umayyad-state", name: "The Umayyad state", description: "The first dynasty of caliphs (661 to 750), ruling from Damascus; Abd al-Malik made Arabic the language of government, minted coins without images and built the Dome of the Rock; overthrown by the Abbasids in 750.", competency: "pl-history", related: ["pl14.conquest-causes", "pl14.translation-movement"] },
    { id: "pl14.tradition-vs-academic", name: "Tradition and academic history", description: "Muslim tradition rests on the Qur'an, hadith, sira and later chronicles; academic historians accept the broad outline but debate details because most narrative sources were written down one to two centuries later; material evidence (manuscripts, coins, papyri, inscriptions) helps test them.", competency: "pl-history", related: ["pl14.rise-of-islam"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From a message to an empire",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You know the sira from school and from the khutba. This lesson adds the historian's frame: what happened around it, why the conquests worked, how the community divided, and how scholars weigh the sources. That frame lets you discuss early Islam with a non-Muslim colleague or a sceptical friend calmly and accurately, without either preaching or conceding things that are not true.`,
        },
        {
          kind: "timeline",
          title: "From revelation to the Abbasids",
          events: [
            { year: 610, label: "First revelation", detail: "In the cave of Hira, near Mecca, according to Muslim tradition." },
            { year: 622, label: "Hijra to Medina", detail: "Year 1 of the Islamic calendar." },
            { year: 632, label: "Death of the Prophet", detail: "Abu Bakr becomes the first caliph." },
            { year: 636, label: "Battle of Yarmouk", detail: "Byzantine army defeated; Syria opened. Qadisiyya against Persia about the same time." },
            { year: 656, label: "Uthman killed; first fitna", detail: "Civil war under Ali until 661." },
            { year: 661, label: "Umayyad dynasty", detail: "Mu'awiya rules from Damascus." },
            { year: 680, label: "Karbala", detail: "Husayn, grandson of the Prophet, killed." },
            { year: 711, label: "Into Spain and Sindh", detail: "The empire reaches from the Atlantic to the Indus." },
            { year: 750, label: "Abbasid revolution", detail: "The Umayyads fall; lesson 3 begins." },
          ],
          caption: "Anchor dates to keep: 622, 632, 661, 750.",
        },
        {
          kind: "md",
          md: md`### Segment 1: the mission (610 to 632)

According to Muslim tradition, the Prophet Muhammad, a merchant of the **Quraysh** of Mecca, received the first revelation around **610**. He preached the oneness of God, judgement, and care for the poor and orphans. The message threatened Mecca's leaders: their prestige and income were tied to the Ka'ba's many idols and to tribal order. His early followers were persecuted; some sought refuge in Christian **Abyssinia** (Aksum).

In **622** he and his followers emigrated to **Yathrib**, renamed **Medina** (al-Madina, "the city"). This **Hijra** is year 1 of the Islamic calendar, which tells you how Muslims saw it: the moment the faith became a **community with its own order**. A document known as the **Constitution of Medina** set out relations between the emigrants, the Medinan tribes and the Jewish clans; most historians accept it as an early, authentic text.

After battles with Mecca (Badr 624, Uhud 625, the Trench 627) and the truce of **Hudaybiyya** (628), Mecca surrendered in **630** with little bloodshed. By his death in **632**, most of Arabia's tribes had come under the new order. For the first time, **one authority, based on faith rather than kinship, united the peninsula**.`,
        },
        {
          kind: "explain",
          prompt: "Why does it matter that the Islamic calendar starts with the Hijra (622) rather than the first revelation (610) or the Prophet's birth?",
          answer: "It shows that early Muslims saw the founding of the community in Medina, with its own law, leadership and loyalty beyond tribe, as the decisive beginning. The faith existed from 610, but 622 is when it became a society and a polity. That choice tells us that in Islam religion and community order were joined from the start.",
        },
        {
          kind: "md",
          md: md`### Segment 2: the Rashidun caliphs and the conquests (632 to 661)

The Prophet left no undisputed instruction on political succession (this is itself a point on which Sunni and Shia traditions differ). The leaders in Medina chose **Abu Bakr** as **khalifa** (successor, hence caliph). Sunni Muslims call the first four caliphs the **Rashidun**, the rightly guided:

| Caliph | Rule | What to remember |
|---|---|---|
| **Abu Bakr** | 632 to 634 | Ridda wars: brought back tribes that broke away after the Prophet's death |
| **Umar ibn al-Khattab** | 634 to 644 | The great conquests: Syria, Iraq, Egypt; the register of soldiers' pay (diwan); the Hijri calendar |
| **Uthman ibn Affan** | 644 to 656 | A standard written text of the Qur'an, by tradition; growing complaints of favouring his Umayyad kin; killed in Medina |
| **Ali ibn Abi Talib** | 656 to 661 | Cousin and son-in-law of the Prophet; civil war; assassinated in Kufa |

Under Umar, Arab armies defeated Byzantium at **Yarmouk** (636) and Persia at **Qadisiyya** (about 636 or 637). Jerusalem surrendered (about 637 or 638), Egypt fell (640 to 642), and the Sasanian Empire collapsed (its last king died in 651). The conquerors at first lived apart in new **garrison cities** (amsar): **Basra** and **Kufa** in Iraq, **Fustat** in Egypt. Basra, founded in the 630s, is less than 150 km from Kuwait City and was the great port and intellectual city of the region for centuries.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Kuwait in the conquests: the Battle of Dhat al-Salasil",
          md: md`In **633**, before the main conquest of Iraq, Arab forces under **Khalid ibn al-Walid** fought a Persian frontier commander at a battle remembered as **Dhat al-Salasil** ("of the chains", because Persian soldiers were said to be chained together). Arab historical tradition places it at **Kazima**, a name associated with the northern shore of Kuwait Bay, and Kuwaiti histories often mention it.

**Why it matters:** it puts Kuwait's coast at the doorway of the conquest of Iraq. **Caution:** the exact site, the chains detail and the battle's scale come from later Arabic chronicles and are uncertain.`,
        },
        {
          kind: "flow",
          title: "Why the conquests succeeded so fast",
          steps: [
            { label: "Exhausted empires", detail: "The 602 to 628 war and repeated plague drained Byzantium and Persia" },
            { label: "Arabia united", detail: "For the first time one leadership, one faith, one direction for tribal energy" },
            { label: "Mobile armies", detail: "Camel-borne troops who knew the desert could strike and withdraw at will" },
            { label: "Acceptable terms", detail: "Many towns surrendered by treaty: keep your faith and property, pay tax (jizya)" },
            { label: "Rapid empire", detail: "Syria, Iraq, Egypt and Persia taken within about 20 years" },
          ],
          caption: "Historians stress the combination. Faith and unity alone, or weak empires alone, would not explain the speed.",
        },
        {
          kind: "explain",
          prompt: "Why would a city in Byzantine Syria or Egypt sometimes surrender to the Arab armies without a long siege?",
          answer: "The empire was exhausted and often far away, and many local Christians belonged to churches that Constantinople treated as heretical. The terms offered by treaty let them keep their religion, churches and property in return for tax, which could be no worse than Byzantine taxation. Fighting a siege for a distant, unpopular government looked like a bad bargain.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Succession, dynasty and the sources",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 3: the first civil war and the Sunni and Shia communities

The killing of Uthman in **656** opened the **first fitna** (civil strife). Ali became caliph but faced opponents: first at the **Battle of the Camel** (656), then the governor of Syria, **Mu'awiya**, Uthman's kinsman, at **Siffin** (657). An arbitration followed; a group rejected it and broke away (the **Kharijites**), and one of them assassinated Ali in 661. Mu'awiya became caliph and founded the **Umayyad** dynasty in **Damascus**.

In **680**, at **Karbala** in Iraq, Ali's son **Husayn** and a small group of his family and companions were killed by Umayyad forces. Shia Muslims commemorate this on **Ashura**.

**The two communities, stated neutrally:**
- **Sunni** Muslims (the large majority worldwide) hold that leadership passed legitimately through the first four caliphs, and they honour all four.
- **Shia** Muslims (the shi'at Ali, "party of Ali") hold that the Prophet designated Ali, and that leadership belonged to Ali and his descendants, the **Imams**.

The split began as a political question about leadership and became, over the following centuries, two traditions with their own law, theology and scholarship. Both are part of Kuwait's society.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Abd al-Malik, and what did the Umayyads build?",
          md: md`**Abd al-Malik ibn Marwan** ruled as Umayyad caliph from **685 to 705**, after a second civil war. He turned a conquest empire into a state: Arabic replaced Greek and Persian as the language of the government registers; from the 690s the coins carried Qur'anic words and no images; and he built the **Dome of the Rock** in Jerusalem (finished about 691 or 692), the oldest major Islamic building still standing. Under his successors the empire reached **Spain** (711, under **Tariq ibn Ziyad**, whose name survives in Gibraltar, Jabal Tariq) and **Sindh** in today's Pakistan (711 to 712). The Umayyad state was Arab-led; non-Arab converts (**mawali**) often paid more and counted for less, a grievance that helped bring the dynasty down in 750.`,
        },
        {
          kind: "md",
          md: md`### Segment 4: tradition and academic history

How do we know all this? Two ways of reading the sources sit side by side.

| | Muslim tradition | Academic history |
|---|---|---|
| **Main sources** | The Qur'an; hadith (reports of the Prophet's words and deeds) with their chains of transmission (isnad); the sira (biography); later chronicles such as al-Tabari (died 923) | The same texts, plus material evidence: manuscripts, coins, papyri, inscriptions, and non-Muslim sources (Syriac, Greek, Armenian) |
| **Method** | Judge reports by the reliability of their transmitters (the science of hadith criticism, itself a sophisticated method) | Ask when a text was written, by whom, and what later disputes it might reflect; prefer evidence close to the events |
| **Agree on** | The broad outline: the Prophet's life in Mecca and Medina, the early caliphs, the conquests, the civil wars | |
| **Debate** | Details, dates, numbers, speeches and motives in the narratives | |

The key fact is **timing**: the earliest full biography, by **Ibn Ishaq** (died about 767), survives mainly in the edition of **Ibn Hisham** (died about 833), so it was written down more than a century after the events. In the 1970s some Western scholars (**John Wansbrough**, and **Patricia Crone** with **Michael Cook** in *Hagarism*, 1977) argued the traditional story was largely a later construction. Their most radical claims are **not accepted by most historians today**, but their questions changed the field. **Material evidence** has since supported an early date for the Qur'an's text: in 2015 the University of Birmingham reported that radiocarbon dating placed the parchment of two Qur'an leaves in its collection between about **568 and 645**, with 95 per cent probability.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Careful with these claims",
          md: md`- Radiocarbon dates the **animal skin**, not the writing; the Birmingham leaves were written after the animal died, and the range is a probability, not a year. Scholars agree it fits an early written Qur'an; some debate how early.
- Numbers of soldiers in battles such as Yarmouk and Qadisiyya vary greatly between sources; treat all of them as uncertain.
- The historian **Fred Donner** (*Muhammad and the Believers*, 2010) argues that the early movement called itself "the Believers" and included some Christians and Jews before a sharper Muslim identity formed under the Umayyads. It is an influential thesis, not a consensus.`,
        },
        {
          kind: "md",
          md: md`### Example, your-world example and non-example

| | |
|---|---|
| **Canonical example** | The conquests: three causes (exhausted empires, a united Arabia, acceptable surrender terms) combining into one result. |
| **From your world** | A ministry reform succeeds when several conditions line up: a leadership change, a budget crisis that discredits the old way, and a team ready to act. Remove one and the reform stalls. Big outcomes usually have combined causes. |
| **Non-example** | "Islam spread only by the sword." It looks like an explanation of the conquests but confuses two different things: the conquest of territory (fast, military) and the conversion of populations (slow, over centuries; Egypt and Syria had Christian majorities for generations after the conquest). |`,
        },
        {
          kind: "question",
          question: {
            id: "pl14-l02-p1",
            type: "order",
            prompt: "Order these events, oldest first.",
            items: ["The Hijra to Medina", "The death of the Prophet", "The Battle of Yarmouk", "The killing of Uthman", "Mu'awiya founds the Umayyad dynasty", "Karbala"],
            explanation: md`622, 632, 636, 656, 661, 680.`,
            concepts: ["pl14.rise-of-islam", "pl14.succession-split"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about early Islam well",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"Spread by the sword"** confuses conquest of land with conversion of people (see the non-example).
- **Treating Sunni and Shia as only theology.** The split began over political leadership; theology and law developed later.
- **Using one side's narrative as neutral fact.** Say "Sunni Muslims hold..." and "Shia Muslims hold..." when the traditions differ.
- **Dismissing all tradition, or treating every report as certain.** Historians do neither; they weigh each report.`,
        },
        {
          kind: "xref",
          to: "pl10.asabiyyah",
          note: "Ibn Khaldun's asabiyyah (group cohesion) and the three-generation cycle of dynasties are a classic lens on this period: desert solidarity conquers, city luxury erodes it. See pl10 for the idea; here you have the history it was built on.",
        },
        {
          kind: "question",
          question: {
            id: "pl14-l02-p2",
            type: "short",
            prompt: md`A European colleague on a project asks you over coffee: "How do historians actually know about the beginnings of Islam? I heard the sources are late." Write a calm, accurate answer of about 100 to 150 words.`,
            rubric: [
              "Names the main traditional sources (Qur'an, hadith, sira, chronicles).",
              "Acknowledges honestly that the narrative sources were written down a century or more later.",
              "Explains that historians accept the broad outline while debating details.",
              "Mentions material evidence (manuscripts, coins, papyri, inscriptions) and, ideally, the early radiocarbon dating of Qur'an manuscripts.",
              "Neither defensive nor dismissive; respectful of both believers and scholars.",
            ],
            modelAnswer: md`"It's a fair question. Muslims rely on the Qur'an, on hadith, which are reports of the Prophet's words with chains of narrators, and on biographies and chronicles. It is true that the full biographies were written down more than a century after the events, so historians read them critically. But most historians accept the broad outline: the Prophet's life in Mecca and Medina, the first caliphs, the conquests and the civil wars. What they debate are details, numbers and speeches. There is also physical evidence: coins, papyri and inscriptions from the 640s onward, and Qur'an manuscripts. Leaves held in Birmingham were radiocarbon-dated in 2015 to roughly 568 to 645, which fits an early written text. So the picture is: late narratives, but an early core that physical evidence supports."`,
            explanation: md`The strongest answer is honest about the late sources and clear about what is nevertheless well supported.`,
            concepts: ["pl14.tradition-vs-academic"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl14-r3", "pl14-r4", "pl14-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl14-l02-q1",
      type: "order",
      prompt: "Put the four Rashidun caliphs in order.",
      items: ["Abu Bakr", "Umar ibn al-Khattab", "Uthman ibn Affan", "Ali ibn Abi Talib"],
      explanation: md`Abu Bakr (632 to 634), Umar (634 to 644), Uthman (644 to 656), Ali (656 to 661).`,
      concepts: ["pl14.succession-split"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl14-l02-q2",
      type: "multi",
      prompt: "Which factors do historians usually combine to explain the speed of the Arab conquests? (Select all that apply.)",
      options: [
        "Byzantium and Persia were exhausted by war and plague",
        "Arabia had been united under one leadership",
        "The Arab armies had gunpowder weapons",
        "Many towns could surrender on terms that let them keep their faith and property for tax",
        "Mobile, desert-wise armies",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`Gunpowder weapons came many centuries later. The other four combine.`,
      concepts: ["pl14.conquest-causes"],
      difficulty: 1,
    },
    {
      id: "pl14-l02-q3",
      type: "mcq",
      prompt: "What began as the central disagreement between the communities later called Sunni and Shia?",
      options: [
        "The direction of prayer",
        "Who should lead the community after the Prophet",
        "Whether to conquer Persia",
        "The language of the Qur'an",
      ],
      answer: 1,
      explanation: md`Leadership: Shia Muslims hold that Ali was designated and that leadership belonged to him and his descendants; Sunni Muslims accept the first four caliphs as legitimate.`,
      concepts: ["pl14.succession-split"],
      difficulty: 1,
    },
    {
      id: "pl14-l02-q4",
      type: "mcq",
      prompt: "Why do academic historians read the early narrative sources critically?",
      options: [
        "Because they were written in Persian",
        "Because the full narratives were written down a century or more after the events and may reflect later disputes",
        "Because no Muslim sources exist",
        "Because the Qur'an was written in the tenth century",
      ],
      answer: 1,
      explanation: md`Ibn Ishaq died about 767 and survives mainly via Ibn Hisham (died about 833). Material evidence, including early-dated Qur'an manuscripts, supports an early text of the Qur'an.`,
      concepts: ["pl14.tradition-vs-academic"],
      difficulty: 2,
    },
    {
      id: "pl14-l02-q5",
      type: "mcq",
      prompt: "Which of these did the Umayyad caliph Abd al-Malik do?",
      options: [
        "Founded Baghdad",
        "Made Arabic the language of administration and issued coins without images",
        "Translated Aristotle into Arabic",
        "Signed an agreement with Britain",
      ],
      answer: 1,
      explanation: md`Abd al-Malik (685 to 705) Arabised the administration, reformed coinage and built the Dome of the Rock. Baghdad was founded by the Abbasid al-Mansur in 762.`,
      concepts: ["pl14.umayyad-state"],
      difficulty: 2,
    },
    {
      id: "pl14-l02-q6",
      type: "mcq",
      prompt: "Counterfactual: if Byzantium and Persia had made peace in 610 and spent twenty years recovering, what is the most likely difference?",
      options: [
        "Islam would never have been preached",
        "The conquests of the 630s would probably have been slower and smaller, even if Arabia was still united",
        "Arabia would have conquered Europe instead",
        "Nothing would have changed",
      ],
      answer: 1,
      explanation: md`The exhaustion of the empires is one of the combined causes. Remove it and the other causes still operate, but against stronger opponents. Counterfactuals are guesses, but they test whether you understand which causes did which work.`,
      concepts: ["pl14.conquest-causes"],
      difficulty: 3,
    },
    {
      id: "pl14-l02-q7",
      type: "mcq",
      prompt: "Why is the Hijra of 622 the start of the Islamic calendar?",
      options: [
        "It was the Prophet's birth",
        "It marks the founding of the Muslim community as a society and polity in Medina",
        "It was the date of the conquest of Mecca",
        "The calendar was copied from Persia",
      ],
      answer: 1,
      explanation: md`The emigration to Medina turned a persecuted group into a community with its own order. The calendar was adopted under Umar.`,
      concepts: ["pl14.rise-of-islam"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl14-l02-f1", front: "Anchor date: the Hijra (emigration to Medina)", back: "622 CE, year 1 of the Islamic calendar.", concepts: ["pl14.rise-of-islam"] },
    { id: "pl14-l02-f2", front: "Why does the Islamic calendar start at the Hijra rather than the first revelation?", back: "622 marks the founding of the Muslim community as a society with its own order in Medina.", concepts: ["pl14.rise-of-islam"] },
    { id: "pl14-l02-f3", front: "Under which caliph did the great conquests of Syria, Iraq and Egypt happen?", back: "Umar ibn al-Khattab (634 to 644).", concepts: ["pl14.conquest-causes"] },
    { id: "pl14-l02-f4", front: "Why did the Arab conquests succeed so fast? (the main cause outside Arabia)", back: "Byzantium and Persia were exhausted by their 602 to 628 war and by plague.", concepts: ["pl14.conquest-causes"] },
    { id: "pl14-l02-f5", front: "Why did some Byzantine cities surrender to the Arab armies by treaty?", back: "They could keep their faith and property for a tax, under a distant, exhausted and sometimes hostile empire.", concepts: ["pl14.conquest-causes"] },
    { id: "pl14-l02-f6", front: "Conquest versus conversion after the 630s: how did their speed differ?", back: "Conquest of territory took about 20 years; conversion of populations took centuries.", concepts: ["pl14.conquest-causes"] },
    { id: "pl14-l02-f7", front: "What event opened the first fitna (civil war) in 656?", back: "The killing of the caliph Uthman in Medina.", concepts: ["pl14.succession-split"] },
    { id: "pl14-l02-f8", front: "Sunni and Shia: what was the original question?", back: "Who should lead the community after the Prophet (Shia: Ali and his descendants; Sunni: the four caliphs in turn).", concepts: ["pl14.succession-split"] },
    { id: "pl14-l02-f9", front: "Anchor dates of the Umayyad dynasty", back: "661 to 750, ruling from Damascus.", concepts: ["pl14.umayyad-state"] },
    { id: "pl14-l02-f10", front: "Why do historians read the sira critically?", back: "The full biography (Ibn Ishaq, via Ibn Hisham) was written down more than a century after the events.", concepts: ["pl14.tradition-vs-academic"] },
    { id: "pl14-l02-f11", front: "What physical evidence supports an early written Qur'an?", back: "Manuscript leaves (for example in Birmingham) radiocarbon-dated to about 568 to 645.", concepts: ["pl14.tradition-vs-academic"] },
    { id: "pl14-l02-f12", front: "In a ministry discussion, how does the conquest lesson apply to reforms?", back: "Big outcomes usually need several causes at once (crisis, leadership, ready team); look for the combination, not one hero.", concepts: ["pl14.conquest-causes"] },
  ],
};

export default lesson;
