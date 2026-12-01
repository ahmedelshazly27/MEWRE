import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl12-l04",
  title: "The medieval world: Byzantium, the caliphates, Song China, the Mongols and Europe",
  summary:
    "From about 500 to 1450 CE the centres of wealth and learning were Constantinople, Baghdad and Song China, while western Europe was a poorer frontier; the Mongols then joined Eurasia into one system, which carried trade, ideas and the Black Death, whose aftermath began to change Europe.",
  minutes: 30,
  takeaway:
    "For most of 500 to 1450 CE the richest and most inventive societies were in the Islamic world and China, not Europe; the Mongols then connected Eurasia, spreading goods, ideas and the Black Death.",
  apply:
    "Pick one thing you use every day that travelled along medieval routes (paper, the numerals 0 to 9, sugar, coffee, the compass) and explain its route to a friend or colleague in under a minute this week. Note one question they asked.",
  objectives: [
    "You can describe the medieval world's main centres (Byzantium, the caliphates, Tang and Song China, Latin Europe) and place them in time.",
    "You can name at least three Song Chinese innovations and explain how ideas such as paper and numerals moved across Eurasia.",
    "You can explain how the Mongol empire connected Eurasia and how that helped spread the Black Death.",
    "You can trace the consequences of the Black Death for Europe's wages and labour.",
  ],
  concepts: [
    { id: "pl12.caliphates", name: "The Islamic caliphates as a world centre", description: "From the 7th century the Umayyad and then Abbasid caliphates (Baghdad founded 762) ruled from Spain to Central Asia; a single trading and learning zone where Greek, Persian and Indian knowledge was translated and extended.", competency: "pl-history", related: ["pl12.medieval-exchange", "pl08.experimental-method"] },
    { id: "pl12.song-innovation", name: "Song China's innovations", description: "China under the Song (960 to 1279) was probably the world's most advanced economy: printing (including movable type), gunpowder weapons, the magnetic compass for navigation, paper money and a civil service chosen by examinations.", competency: "pl-history", related: ["pl12.medieval-exchange", "pl12.great-divergence"] },
    { id: "pl12.medieval-exchange", name: "Diffusion of ideas across Eurasia", description: "Techniques and ideas moved along trade routes, often through the Islamic world: paper from China to Samarkand and Baghdad to Europe; Indian numerals through Arabic texts to Europe; Greek learning back into Latin.", competency: "pl-history", related: ["pl12.caliphates", "pl12.song-innovation", "pl12.mongol-world-system"] },
    { id: "pl12.mongol-world-system", name: "The Mongol world system", description: "From 1206 Genghis Khan and his heirs built the largest land empire in history; once conquest ended, it made long-distance trade and travel across Eurasia easier (the Pax Mongolica), after enormous destruction.", competency: "pl-history", related: ["pl12.black-death", "pl12.medieval-exchange"] },
    { id: "pl12.black-death", name: "The Black Death and its consequences", description: "Plague spread across Eurasia and North Africa in 1346 to 1353, killing perhaps a third to a half of Europe's people and many in the Middle East; in western Europe the labour shortage raised wages and weakened serfdom.", competency: "pl-history", related: ["pl12.mongol-world-system", "pl12.great-divergence"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four centres of the medieval world",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`If you picture the "Middle Ages" as knights and castles, you are seeing the poorest corner of the medieval world. For most of this period the action was in Constantinople, Baghdad, Cairo, Córdoba and the cities of China. Knowing that changes how you hear claims about which civilisations "invented" what, and it gives you the facts for a calm, informed conversation when someone in Europe or the Gulf gets the story wrong in either direction.`,
        },
        {
          kind: "timeline",
          title: "The medieval world, about 500 to 1450",
          events: [
            { year: 537, label: "Hagia Sophia completed", detail: "Constantinople under Justinian." },
            { year: 632, label: "Death of the Prophet Muhammad", detail: "The caliphates begin; Umayyads from 661, Abbasids from 750." },
            { year: 762, label: "Baghdad founded", detail: "Abbasid capital; Tang China at its height until the 750s." },
            { year: 960, label: "Song dynasty begins", detail: "Printing, compass, gunpowder, paper money." },
            { year: 1099, label: "First Crusade takes Jerusalem", detail: "Saladin retakes it in 1187." },
            { year: 1206, label: "Genghis Khan proclaimed", detail: "Mongol conquests across Eurasia." },
            { year: 1258, label: "Mongols sack Baghdad", detail: "End of the Abbasid caliphate in Baghdad." },
            { year: 1347, label: "Black Death reaches Europe", detail: "And Egypt and Syria in the same years." },
            { year: 1453, label: "Constantinople falls to the Ottomans", detail: "End of the eastern Roman (Byzantine) empire." },
          ],
          caption: "Arab and Islamic history is told in depth in module pl14; here it appears as one centre in the wider medieval world.",
        },
        {
          kind: "md",
          md: md`### Segment 1: Byzantium and the caliphates

When the western Roman Empire ended in 476, the **eastern** empire carried on from **Constantinople**. Its people called themselves Romans; the name "Byzantine" was invented by European scholars in the 16th century. Under **Justinian** (reigned 527 to 565) it reconquered Italy and North Africa for a time, codified Roman law (the basis of most European legal systems) and built the **Hagia Sophia** (537), for nearly a thousand years the largest church in the world.

In the 7th century the new faith of **Islam** united Arabia, and within a century the caliphate stretched from Spain to Central Asia. The **Umayyads** ruled from Damascus (661 to 750); the **Abbasids**, who replaced them, founded **Baghdad** in 762 and made it perhaps the largest city west of China. Under them, scholars translated Greek, Persian and Indian works into Arabic and extended them: al-Khwarizmi's algebra (the word comes from the title of his book, *al-jabr*), Ibn Sina's medicine, al-Biruni's astronomy, and Ibn al-Haytham's experimental optics. A single language of learning and a single trading zone from the Atlantic to India made this possible.

The caliphate later fragmented into rival states (Umayyad **al-Andalus** in Spain, the **Fatimids** in Cairo from 969, Turkish dynasties such as the Seljuks), but the shared world of trade, Arabic learning and pilgrimage remained.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Justinian, and what was Byzantium?",
          md: md`**Byzantium** is the modern name for the eastern Roman Empire, ruled from Constantinople (founded as the capital by the emperor Constantine in 330 on the site of the Greek town Byzantion; today's Istanbul). It was Greek-speaking and Orthodox Christian and lasted until 1453. **Justinian** ruled it from 527 to 565 with his influential wife Theodora. **What was going on:** the west had fallen to Germanic kingdoms, and Persia's Sasanian empire was Byzantium's great rival to the east. **Why he matters:** his law code (the Corpus Juris Civilis) preserved Roman law for later Europe, and the plague that struck in 541, during his reign, was the first known pandemic of the same disease as the Black Death.`,
        },
        {
          kind: "explain",
          prompt: "Why did a single empire with a single language of learning, from Spain to Central Asia, make the Abbasid flowering of science possible?",
          answer: "Ideas need contact and a shared medium. The caliphate brought Greek, Persian and Indian traditions into one political and trading zone, and Arabic became the common language in which all of them could be translated, compared and combined. Scholars, books and paper could move from Córdoba to Bukhara without crossing hostile borders. Combining traditions, not one genius, is what produced new mathematics, medicine and astronomy.",
        },
        {
          kind: "md",
          md: md`### Segment 2: Tang and Song China

China was reunified under the Sui (581) and then the **Tang** (618 to 907), whose capital Chang'an was among the largest cities in the world. A huge rebellion (An Lushan, 755 to 763) weakened the Tang, and after a period of division the **Song** dynasty (960 to 1279) presided over what many historians call the most advanced economy in the medieval world:

- **Printing:** woodblock printing earlier (the oldest dated printed book, the *Diamond Sutra*, is from 868); **movable type** of baked clay by Bi Sheng in the 1040s.
- **Gunpowder:** the first written formulas appear in a military manual of 1044; gunpowder weapons followed.
- **The magnetic compass** used for navigation at sea by about 1100.
- **Paper money**, issued by the government from 1024.
- **Civil service examinations** on the Confucian classics, choosing officials by merit rather than birth (in principle).
- Population of about 100 million around 1100, with large cities, canals and commerce.

Many of these spread west and later helped transform Europe. Why did Song China not have an industrial revolution? It is one of the great questions of history, and lesson 5 gives the main answers.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ibn Battuta, and what does his journey show?",
          md: md`A Moroccan legal scholar born in Tangier in 1304. **When and where:** in 1325 he left for the pilgrimage to Mecca and kept travelling for nearly 30 years: Egypt, Syria, Arabia, Iraq, Persia, East Africa, Anatolia, Central Asia, India (where he served as a judge in Delhi), the Maldives, and by his account China; later Spain and the Mali empire in West Africa. On his return he dictated his *Rihla* (travels) in 1355. **Why it matters:** a Muslim scholar could travel some 100,000 km and find work, law and fellow believers almost everywhere, a sign of how connected the medieval Afro-Eurasian world was. Some parts of his account (notably China) may be partly borrowed from others, so historians read it critically.`,
        },
        {
          kind: "explain",
          prompt: "Song China had printing, gunpowder, the compass and paper money centuries before Europe. Why is it a mistake to conclude that inventions alone explain which societies later became rich?",
          answer: "Because having inventions is not the same as using them to keep growing. Song China had all four, yet its economy did not break into sustained growth; Europe, which borrowed several of them, eventually did. What societies do with an invention depends on competition, institutions, prices of labour and energy, and who benefits. The same tool in a different system gives a different result.",
        },
        { kind: "xref", to: "pl08-l01", note: "Ibn al-Haytham's experimental method in optics is covered in pl08." },
      ],
    },
    {
      layer: "applied",
      title: "The Mongols and the Black Death: a causal chain",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 3: the Mongols connect Eurasia

In **1206** the chiefs of the Mongol tribes on the steppe of today's Mongolia proclaimed **Temüjin** their ruler, **Genghis Khan**. He and his sons and grandsons created the **largest land empire in history**, from Korea to Hungary and from Siberia to Iraq. The conquests were extraordinarily destructive: cities that resisted, such as Merv and Nishapur in Central Asia, were destroyed, and in **1258** Genghis's grandson Hulagu sacked **Baghdad** and executed the last Abbasid caliph there. In 1260 the **Mamluks** of Egypt defeated a Mongol army at **Ain Jalut** in Palestine and stopped the westward advance.

Once the conquests settled, the Mongol states protected merchants and messengers along the routes. Historians call this the **Pax Mongolica**: for a few decades a merchant could cross from the Black Sea to China under Mongol protection. The Venetian **Marco Polo** travelled to the court of **Kublai Khan**, who ruled China as the Yuan dynasty from 1271; envoys, missionaries, artisans and ideas moved in both directions.

The same connection carried something else.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Genghis Khan?",
          md: md`Born Temüjin around 1162 on the Mongolian steppe, he survived a childhood of poverty after his father was poisoned and rose by alliances and war to unite the Mongol and Turkic tribes, being proclaimed Genghis (Chinggis) Khan in 1206. He died in 1227. **What was going on:** the steppe peoples were horse-riding herders whose cavalry archers could outmanoeuvre settled armies; northern China, Central Asia and Persia were divided among rival states. **Why he matters:** he organised the army by merit and units of ten, used terror and engineers to take cities, and created a written law and a postal relay system. His heirs divided the empire into four khanates; one, the Ilkhanate, ruled Iraq and Persia.`,
        },
        {
          kind: "flow",
          title: "From the Mongol conquests to higher wages in Europe",
          steps: [
            { label: "Mongol conquests (from 1206)", detail: "One power controls the routes across Eurasia." },
            { label: "Pax Mongolica", detail: "Caravans, armies and goods move further and faster." },
            { label: "Plague spreads (1346 to 1353)", detail: "From Central Asia to the Black Sea, then by ship to the Mediterranean." },
            { label: "Mass death", detail: "Perhaps a third to a half of Europe's people; heavy losses in Egypt and Syria." },
            { label: "Labour shortage in Europe", detail: "Land plentiful, workers scarce." },
            { label: "Higher wages, weaker serfdom in the west", detail: "Lords tried to hold wages down but largely failed in western Europe." },
          ],
          caption: "In eastern Europe, lords responded by tightening serfdom instead: the same shock, different results, depending on who held power. Acemoglu and Robinson call this a critical juncture.",
        },
        {
          kind: "md",
          md: md`### Segment 4: the Black Death

The disease was **plague**, caused by the bacterium *Yersinia pestis* (confirmed by DNA from victims' teeth), spread by fleas on rodents and, in its pneumonic form, from person to person. It reached the Crimean port of **Caffa** on the Black Sea in 1346, then the Mediterranean by ship in 1347; in a few years it swept Europe, North Africa and the Middle East. Estimates of deaths range from about a third to a half of Europe's population; Cairo, then probably the largest city west of China, also lost a very large share of its people. Plague returned every decade or so for centuries.

What happened next differed by region:

- In **western Europe**, workers were suddenly scarce. Wages rose, sometimes doubling over the following decades, and despite laws to cap them (England's Statute of Labourers, 1351) and revolts such as England's Peasants' Revolt of 1381, serfdom faded away.
- In **eastern Europe**, lords were strong enough to bind peasants more tightly: the "second serfdom".
- In **Egypt** under the Mamluks, historians such as Stuart Borsch argue that the ruling elite's centralised control of land and irrigation meant recovery was slower.

This divergence after the same shock is one of the starting points of the debate in lesson 5.`,
        },
        {
          kind: "explain",
          prompt: "Why did the same catastrophe raise wages in western Europe but lead to tighter serfdom in eastern Europe?",
          answer: "A shortage of workers gives workers bargaining power only if they can use it: move to another lord, a town or a better job. In the west, towns, markets and weaker lords gave peasants alternatives, so lords had to pay more. In the east, lords were stronger and towns fewer, so they could use law and force to tie peasants to the land. The shock was the same; the existing balance of power decided the result.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Popular stories to treat with care",
          md: md`- **Plague corpses catapulted into Caffa** by a besieging Mongol army (1346): the story comes from one Italian writer, Gabriele de' Mussis, who was not there. It may be true, but the disease probably also spread by rats and trade.
- **Paper reached the Islamic world through Chinese prisoners after the Battle of Talas (751):** a traditional story; papermaking may have reached Central Asia earlier. Paper mills were working in Baghdad by the late 700s.
- **Marco Polo never went to China:** a minority view. Most historians accept that he went, though his book contains exaggerations and borrowings.
- **Death tolls** for the Black Death and for Mongol conquests are estimates with wide ranges; quote ranges, not single figures.`,
        },
        {
          kind: "question",
          question: {
            id: "pl12-l04-p1",
            type: "order",
            prompt: "Put the causal chain in order.",
            items: [
              "Genghis Khan unites the Mongol tribes",
              "Mongol rule makes travel across Eurasia easier",
              "Plague travels from Central Asia to the Black Sea and the Mediterranean",
              "A large share of Europe's population dies",
              "Wages rise and serfdom weakens in western Europe",
            ],
            explanation: md`Connection, then contagion, then labour shortage, then a shift in bargaining power where workers had alternatives.`,
            concepts: ["pl12.mongol-world-system", "pl12.black-death"],
            difficulty: 1,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Europe's Middle Ages, and so what for today",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 5: Europe's Middle Ages in brief

After 476, western Europe broke into Germanic kingdoms. Towns shrank and trade fell. The Frankish king **Charlemagne** built a large kingdom and was crowned emperor by the pope in Rome in **800**. The **Church** was the one institution across the whole region, keeping literacy alive in monasteries. From about 1000, Europe recovered: more land farmed, growing towns, merchant cities such as Venice and Genoa, and the first **universities** (Bologna, Paris, Oxford, from the late 11th and 12th centuries). In **Toledo** and Sicily, scholars translated Arabic works, and Arabic versions of Greek works, into Latin.

The **Crusades** (from 1095) were military expeditions called by the popes to take Jerusalem; the crusaders took it in 1099, and **Saladin** retook it in 1187. Seen from the Islamic world of the time, they were a serious but regional conflict on its edge; Muslim chroniclers called the invaders simply "the Franks".

Historians now avoid the phrase **"Dark Ages"**: the early medieval west was poorer and less literate than Rome, but it was not without learning, and the label ignores the flourishing elsewhere.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Charlemagne and Saladin?",
          md: md`**Charlemagne** (about 747 to 814) was king of the Franks, a Germanic people in today's France and Germany. By war he ruled most of western Europe, and on Christmas Day 800 the pope crowned him emperor, reviving the title in the west. He exchanged embassies with the Abbasid caliph Harun al-Rashid. **Saladin** (Salah al-Din, about 1137 to 1193) was a Kurdish Muslim military leader who became sultan of Egypt and Syria and founded the Ayyubid dynasty. He defeated the crusader kingdom at Hattin in 1187 and retook Jerusalem. European and Muslim sources alike remembered him for keeping his word and for his generosity, which is why he became a hero in both traditions.`,
        },
        {
          kind: "md",
          md: md`### So what for today

- **Centres move.** Around 1000 CE, an observer would have bet on Baghdad, Cairo, Constantinople or Kaifeng, not Paris or London. Leadership in wealth and learning has moved before and can move again.
- **Connection cuts both ways.** The Mongol routes carried silk, ideas and plague; modern supply chains and air travel carry the same mix (COVID-19 spread along the same kind of networks).
- **Same shock, different outcome.** Who holds power when a shock hits decides who gains from it.

**Say it well:** "In the year 1000, if you had to bet on which part of the world would lead, you would have picked Baghdad or Song China, not Europe. Europe was the backward edge."`,
        },
        {
          kind: "xref",
          to: "pl10-l03",
          note: "Ibn Khaldun lived through the Black Death (it killed his parents in Tunis in 1348) and wrote his theory of rising and falling dynasties in this late-medieval world.",
        },
        {
          kind: "question",
          question: {
            id: "pl12-l04-p2",
            type: "short",
            prompt: md`A European colleague visiting Kuwait says: "Nothing much happened in the world between the Romans and the Renaissance." Write a polite, factual reply of 80 to 120 words.`,
            rubric: [
              "Is polite and non-defensive in tone.",
              "Gives at least two accurate examples from outside western Europe (for example Abbasid Baghdad and its scholars, Song China's printing, compass, gunpowder or paper money, Byzantium).",
              "Notes that ideas and techniques flowed into Europe from these centres (paper, numerals, translations in Toledo, Greek learning).",
              "Mentions that historians now avoid the term Dark Ages or that Europe itself recovered from about 1000.",
              "Accurate, 80 to 120 words.",
            ],
            modelAnswer: md`"That is how it often looks from western Europe, but much of the world was booming then. Abbasid Baghdad, founded in 762, was one of the largest cities on earth, and scholars there translated Greek and Indian works and pushed on: algebra takes its name from al-Khwarizmi's book. Song China had printing, paper money, the magnetic compass and gunpowder centuries before Europe. Constantinople kept Roman law and Greek learning alive for a thousand years. Many of these reached Europe later, through Spain and Sicily, where Arabic texts were translated into Latin. And Europe itself was growing from about 1000, with its first universities. Historians now avoid calling it the Dark Ages."`,
            explanation: md`A good reply corrects the picture with specific, dated examples and shows the connections rather than turning it into a contest.`,
            concepts: ["pl12.caliphates", "pl12.song-innovation", "pl12.medieval-exchange"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl12-l04-q1",
      type: "order",
      prompt: "Put these in order, oldest first.",
      items: [
        "Hagia Sophia completed in Constantinople",
        "Baghdad founded by the Abbasids",
        "Song dynasty founded in China",
        "Mongols sack Baghdad",
        "Black Death reaches Europe",
        "Constantinople falls to the Ottomans",
      ],
      explanation: md`537; 762; 960; 1258; 1347; 1453.`,
      concepts: ["pl12.caliphates", "pl12.song-innovation", "pl12.mongol-world-system", "pl12.black-death"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl12-l04-q2",
      type: "multi",
      prompt: "Which of these were in use in Song China (960 to 1279)? (Select all that apply.)",
      options: ["Government-issued paper money", "Movable type", "The steam engine", "Gunpowder weapons", "The magnetic compass for navigation"],
      answer: [0, 1, 3, 4],
      explanation: md`The steam engine came in 18th-century Britain. The other four are Song-era (some started earlier).`,
      concepts: ["pl12.song-innovation"],
      difficulty: 1,
    },
    {
      id: "pl12-l04-q3",
      type: "mcq",
      prompt: "How did the Mongol empire help spread the Black Death?",
      options: [
        "Mongol armies deliberately spread the disease everywhere",
        "By uniting much of Eurasia, it increased the movement of people, animals and goods along routes from Central Asia to the Black Sea",
        "The Mongols brought the disease from the Americas",
        "It did not: the Black Death began in England",
      ],
      answer: 1,
      explanation: md`Connection is the mechanism. The deliberate-spread story at Caffa is a single uncertain account and cannot explain a pandemic across three continents.`,
      concepts: ["pl12.mongol-world-system", "pl12.black-death"],
      difficulty: 2,
    },
    {
      id: "pl12-l04-q4",
      type: "mcq",
      prompt: "What happened to wages and serfdom in western Europe after the Black Death?",
      options: [
        "Wages fell and serfdom spread",
        "Wages rose and serfdom faded, despite laws trying to cap wages",
        "Nothing changed",
        "Serfdom was abolished by the pope in 1350",
      ],
      answer: 1,
      explanation: md`Scarce labour raised wages. England's Statute of Labourers (1351) tried to cap them, with limited success; in the east lords tightened serfdom instead.`,
      concepts: ["pl12.black-death"],
      difficulty: 1,
    },
    {
      id: "pl12-l04-q5",
      type: "mcq",
      prompt: "Which battle stopped the Mongol advance into Egypt and the Levant?",
      options: ["Hattin, 1187", "Ain Jalut, 1260", "Talas, 751", "Manzikert, 1071"],
      answer: 1,
      explanation: md`At Ain Jalut in 1260 the Mamluks of Egypt defeated a Mongol army. Hattin was Saladin's victory over the crusaders.`,
      concepts: ["pl12.mongol-world-system"],
      difficulty: 2,
    },
    {
      id: "pl12-l04-q6",
      type: "mcq",
      prompt: "Which best describes the route by which many Greek scientific works reached western European universities in the 12th and 13th centuries?",
      options: [
        "Directly from Athens, where they had been kept in Greek since antiquity",
        "Through Arabic translations and commentaries, translated into Latin in places such as Toledo and Sicily",
        "From China via the Mongols",
        "They were rediscovered only in the 19th century",
      ],
      answer: 1,
      explanation: md`Much Greek learning reached Latin Europe through Arabic, often with Arab scholars' additions. Byzantium also kept Greek texts, which flowed west especially after 1453.`,
      concepts: ["pl12.medieval-exchange", "pl12.caliphates"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl12-l04-f1", front: "What did the Byzantines call themselves?", back: "Romans: \"Byzantine\" is a later scholars' label for the eastern Roman Empire (330 to 1453).", concepts: ["pl12.caliphates"] },
    { id: "pl12-l04-f2", front: "When was Baghdad founded, and by which dynasty?", back: "762, by the Abbasid caliphs.", concepts: ["pl12.caliphates"] },
    { id: "pl12-l04-f3", front: "Why could the Abbasid world combine Greek, Persian and Indian learning?", back: "One trading and political zone with one language of scholarship, Arabic, in which all could be translated and combined.", concepts: ["pl12.caliphates", "pl12.medieval-exchange"] },
    { id: "pl12-l04-f4", front: "Name three Song Chinese innovations.", back: "For example: movable type, gunpowder weapons, the navigational compass (also paper money, civil service exams).", concepts: ["pl12.song-innovation"] },
    { id: "pl12-l04-f5", front: "Why didn't Song China's inventions automatically make it the first industrial economy?", back: "Inventions alone do not create sustained growth; incentives, institutions, competition and the price of labour and energy decide how they are used.", concepts: ["pl12.song-innovation"] },
    { id: "pl12-l04-f6", front: "The Pax Mongolica", back: "The period after the Mongol conquests when one power protected trade and travel across Eurasia.", concepts: ["pl12.mongol-world-system"] },
    { id: "pl12-l04-f7", front: "What happened in Baghdad in 1258?", back: "The Mongols under Hulagu sacked the city and ended the Abbasid caliphate there.", concepts: ["pl12.mongol-world-system"] },
    { id: "pl12-l04-f8", front: "Black Death: when and how deadly in Europe?", back: "1347 to 1351 in Europe (1346 to 1353 across the region); perhaps a third to a half of Europe's population died.", concepts: ["pl12.black-death"] },
    { id: "pl12-l04-f9", front: "Why did the Black Death raise wages in western Europe?", back: "Workers became scarce, and with towns and other lords to go to, they could demand more.", concepts: ["pl12.black-death"] },
    { id: "pl12-l04-f10", front: "Same shock, different outcome: eastern Europe after the Black Death", back: "Strong lords tied peasants more tightly to the land (the \"second serfdom\") instead of paying more.", concepts: ["pl12.black-death"] },
    { id: "pl12-l04-f11", front: "Why do historians avoid the term \"Dark Ages\"?", back: "It ignores the learning that survived in Europe and the flourishing in Byzantium, the Islamic world and China.", concepts: ["pl12.medieval-exchange"] },
    { id: "pl12-l04-f12", front: "In your energy or supply-chain work, what is the Mongol lesson?", back: "Connection carries both value and contagion: the routes that move goods also spread shocks, so build in buffers.", concepts: ["pl12.mongol-world-system"] },
  ],
};

export default lesson;
