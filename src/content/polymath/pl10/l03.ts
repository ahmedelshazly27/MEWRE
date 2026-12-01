import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl10-l03",
  title: "Doubt, reason and the rise and fall of states: al-Ghazali, Ibn Rushd, Ibn Khaldun",
  summary:
    "Three thinkers from your own intellectual tradition whose ideas travel well: al-Ghazali's journey through doubt and his argument that cause and effect are a habitual connection, Ibn Rushd's defence of philosophy and his claim that truth does not contradict truth, and Ibn Khaldun's asabiyyah and the three-generation cycle of dynasties in the Muqaddimah (1377).",
  minutes: 50,
  takeaway:
    "Al-Ghazali taught disciplined doubt and humility about causes, Ibn Rushd that two reliable truths cannot really conflict, and Ibn Khaldun that cohesion built in hardship wins power and comfort slowly spends it.",
  apply:
    "This week, pick one team or unit you know well and place it on Ibn Khaldun's five stages in two sentences, naming one sign of fading cohesion and one hard shared goal that could renew it. Share the idea with one colleague and note their reaction.",
  objectives: [
    "You can tell the story of al-Ghazali's doubt in al-Munqidh min al-Dalal and compare it fairly with Descartes, without claiming influence that has not been shown.",
    "You can explain al-Ghazali's view of causation (fire and cotton) and why it is compared with Hume.",
    "You can state Ibn Rushd's position in Fasl al-Maqal and his role as \"the Commentator\" in Latin Europe.",
    "You can explain asabiyyah, the cycle of dynasties and the tax observation, with the numbers, and say where the model fits and where it does not.",
  ],
  concepts: [
    { id: "pl10.ghazali-doubt", name: "Al-Ghazali's doubt", description: "In al-Munqidh min al-Dalal (Deliverance from Error), al-Ghazali (1058 to 1111) describes doubting sense perception and then reason itself, a crisis resolved not by argument but by \"a light which God cast into the breast\".", competency: "pl-philosophy", related: ["pl10.ghazali-causation", "pl10.ibn-rushd-harmony"] },
    { id: "pl10.ghazali-causation", name: "Causation as habitual connection", description: "In the Incoherence of the Philosophers (17th discussion), al-Ghazali argues that the link between fire and the burning of cotton is not logically necessary; we observe only that they occur together, by the habit (aada) God has created. Often compared with Hume.", competency: "pl-philosophy", related: ["pl10.ghazali-doubt", "pl10.is-ought"] },
    { id: "pl10.ibn-rushd-harmony", name: "Ibn Rushd: truth does not contradict truth", description: "Ibn Rushd (Averroes, 1126 to 1198) argued in Fasl al-Maqal that the law commands philosophical study for those able to do it, and that demonstrated truth and revelation cannot conflict; apparent conflicts call for interpretation (ta'wil).", competency: "pl-philosophy", related: ["pl10.ghazali-doubt"] },
    { id: "pl10.asabiyyah", name: "Asabiyyah", description: "Ibn Khaldun's group feeling or social cohesion: the solidarity, born of kinship and shared hardship, that lets a group act together, win power and found a dynasty.", competency: "pl-philosophy", related: ["pl10.dynastic-cycle"] },
    { id: "pl10.dynastic-cycle", name: "Cycle of dynasties", description: "In the Muqaddimah (1377), Ibn Khaldun argues that a dynasty usually lasts about three generations (about 120 years): cohesion wins power, then luxury and reliance on paid supporters erode it, and a group with stronger asabiyyah replaces it.", competency: "pl-philosophy", related: ["pl10.asabiyyah"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Five ideas from three centuries of Islamic thought",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In a diwaniya or a conference panel, quoting Ibn Khaldun on why the third generation loses what the first built lands in a way no Western name does, and you should be able to do it accurately. These three thinkers also gave the world tools you already use: disciplined doubt about your data, a sceptical view of what "causes" what, and a model of how organisations rise on cohesion and decay on comfort. They are also surrounded by popular myths; this lesson separates what they said from what people say they said.`,
        },
        {
          kind: "timeline",
          title: "Three thinkers across three centuries, and two Europeans who came later",
          events: [
            { year: 1055, label: "Seljuk Turks take control of Baghdad", detail: "The Abbasid caliph keeps his title; the Seljuk sultan holds power" },
            { year: 1095, label: "Al-Ghazali's crisis; he leaves Baghdad", detail: "The Incoherence of the Philosophers dates from about this time" },
            { year: 1111, label: "Al-Ghazali dies in Tus" },
            { year: 1198, label: "Ibn Rushd dies in Marrakesh", detail: "After a late disgrace and pardon under the Almohads" },
            { year: 1277, label: "Paris condemns propositions linked to Latin Averroism", detail: "Ibn Rushd's influence is now a European controversy" },
            { year: 1348, label: "The Black Death reaches Tunis", detail: "Ibn Khaldun, aged about 16, loses both parents" },
            { year: 1377, label: "Ibn Khaldun completes the first draft of the Muqaddimah" },
            { year: 1641, label: "Descartes publishes his Meditations", detail: "Doubt of the senses and the dream argument, five centuries after al-Ghazali" },
            { year: 1739, label: "Hume publishes the Treatise", detail: "Causation as custom, about six centuries after al-Ghazali" },
          ],
          caption: "Al-Ghazali comes first, Ibn Rushd answers him about seventy years after his death, and Ibn Khaldun writes in a Muslim West shaken by plague and political fragmentation.",
        },
        {
          kind: "md",
          md: md`| Thinker | Life | Where | Key works for this lesson |
|---|---|---|---|
| **Abu Hamid al-Ghazali** | 1058 to 1111 | Tus (Khorasan), Baghdad, Damascus, Jerusalem | *Tahafut al-Falasifa* (Incoherence of the Philosophers, c. 1095); *al-Munqidh min al-Dalal* (Deliverance from Error, late in life) |
| **Abu al-Walid Ibn Rushd** (Averroes) | 1126 to 1198 | Córdoba, Seville, Marrakesh | *Fasl al-Maqal* (Decisive Treatise); *Tahafut al-Tahafut* (Incoherence of the Incoherence); commentaries on Aristotle |
| **Abd al-Rahman Ibn Khaldun** | 1332 to 1406 | Tunis, Fez, Granada, Qal'at Ibn Salama, Cairo | *al-Muqaddimah* (first draft completed 1377), the introduction to his universal history *Kitab al-Ibar* |
| For comparison: René Descartes | 1596 to 1650 | France, Netherlands | *Meditations on First Philosophy* (1641) |
| For comparison: David Hume | 1711 to 1776 | Scotland | *A Treatise of Human Nature* (1739 to 1740) |

`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the world of al-Ghazali: the Abbasids and the Seljuks?",
          md: md`By the eleventh century the **Abbasid caliphate**, ruling from Baghdad since 750, had lost most of its real power. In 1055 the **Seljuks**, Turkish tribesmen from Central Asia who had converted to Sunni Islam, entered Baghdad; their sultan ruled while the caliph kept his religious prestige. Their great Persian vizier, **Nizam al-Mulk**, founded a network of colleges, the **Nizamiyya** madrasas, partly to train Sunni scholars and officials against the rival **Fatimid** caliphate in Cairo, which was Ismaili Shi'i. Appointing al-Ghazali, then in his early thirties, to the Baghdad Nizamiyya in 1091 made him the most prominent scholar of the age. In 1092 Nizam al-Mulk was assassinated, and the Seljuk state fell into succession struggles. Al-Ghazali's crisis of 1095 came in this unsettled time; four years later, in 1099, the First Crusade took Jerusalem.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were 'the philosophers' al-Ghazali argued against?",
          md: md`From the eighth to the tenth centuries, scholars in Baghdad translated much of Greek science and philosophy into Arabic, above all Aristotle. Muslim thinkers who built on that Greek tradition were called **falasifa** (philosophers). The greatest were **al-Farabi** (died about 950) and **Ibn Sina** (Avicenna, 980 to 1037), a Persian physician whose medical encyclopaedia was used in Europe for centuries. They taught, among other things, that the world is eternal and that causes produce their effects by necessity. Al-Ghazali, trained in **Ash'ari** theology (a Sunni school stressing God's unlimited power and will), studied their works closely and then, in the *Tahafut*, argued that on several points their claims were neither proven nor compatible with Islam. He accepted their logic and mathematics; it was specific metaphysical claims he attacked.`,
        },
        {
          kind: "md",
          md: md`### 1. Al-Ghazali's journey through doubt

**Memorise:** "Al-Ghazali doubted the senses, then reason itself, and found that certainty could not be argued into existence."

**Origin:** al-Ghazali was the most celebrated teacher at the Nizamiyya college in Baghdad from 1091. In 1095 he went through a crisis (he describes losing the ability to speak to lecture), left his post and lived for years as a Sufi. In *al-Munqidh min al-Dalal*, an intellectual autobiography written late in life, he says he sought certain knowledge. The senses fail the test: a shadow looks still but moves; a star looks the size of a coin but is larger than the earth. Reason corrects the senses, but what corrects reason? Perhaps waking life relates to some higher state as dreams relate to waking. He says the doubt lasted about two months and was cured "by a light which God Most High cast into my breast", not by a proof.

**Why it holds:** any chain of justification has to stop somewhere; asking what your foundations are, and whether they can be checked, is the start of serious thinking.

**Evidence:** *the text is clear; the comparisons are debated.* The parallels with Descartes's *Meditations* (1641: dream doubt, the search for certainty) are striking and often noted. **Whether Descartes read al-Ghazali is not established**; treat claims of direct influence as speculation.

**Limits:** al-Ghazali's resolution is religious and experiential, not a method of proof, so he is not "a Cartesian before Descartes" in any simple sense.

**Example:** a SCADA reading shows a string with zero output. Sense (the screen) says the string is dead; reason asks whether the sensor, the communication link or the string has failed. Doubt the instrument before you doubt the plant.

**Say it well:** "Al-Ghazali's question is a good one for any dashboard: what would have to be true for this number to be wrong?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Descartes and Hume?",
          md: md`Two Europeans this lesson compares with al-Ghazali. **René Descartes** (1596 to 1650) was a French mathematician and philosopher (inventor of the coordinate graph) who lived mostly in the Netherlands. He wrote during the **Scientific Revolution**, when Galileo's discoveries were overturning the old Aristotelian picture of nature, and amid Europe's religious wars; he wanted a certain foundation for knowledge and began by doubting everything he could. **David Hume** (1711 to 1776) was a Scottish philosopher and historian, a leading figure of the **Scottish Enlightenment** in Edinburgh, an eighteenth-century movement that tried to study human nature, society and the economy by observation (his friend Adam Smith was part of it). Hume was famously sceptical about what experience can prove. Neither man is known to have read al-Ghazali; the parallels are independent.`,
        },
        {
          kind: "md",
          md: md`### 2. Causation as habitual connection

**Memorise:** "We never see fire cause burning; we only see burning happen when fire touches cotton."

**Origin:** *Tahafut al-Falasifa*, the 17th discussion. Al-Ghazali, writing within Ash'ari theology, argues against the philosophers' claim that causes necessitate their effects. The connection between fire and the burning of cotton is not logically necessary; we observe only that the two occur together, by the habit or custom (العادة) God has established, and God could do otherwise.

**Why it holds (as an argument about knowledge):** observation shows regular succession, not a necessary link. That point stands whatever you believe about God.

**Evidence:** *a philosophical argument, widely discussed.* It is regularly compared with David Hume's argument (1739 to 1748) that we perceive constant conjunction and infer causation by custom. The similarity is real; there is **no evidence that Hume read al-Ghazali**. Al-Ghazali's point was theological (God's freedom); Hume's was about the limits of human knowledge.

**Limits:** in practice, both men act on regularities, and al-Ghazali says God's habits are reliable. The argument tells you to hold causal claims with humility, not to stop believing in causes.

**Example:** "Every time we cleaned the panels, output went up" is a regularity. Whether cleaning caused it (or the dust storm ended the same week) needs a comparison, not a story.

**Say it well:** "We have a correlation and a good story; before we call it a cause, I would like one comparison where cleaning was the only thing that changed."`,
        },
        {
          kind: "explain",
          prompt: "Al-Ghazali says we never see fire cause burning. Why does that argument still matter for a project manager who has no interest in its theology?",
          answer: "What we actually observe is that one thing regularly follows another; the necessary link is something we add. So any 'X caused Y' claim from experience is an inference that could be wrong, for example because something else changed at the same time. For a manager, that means treating 'output rose after cleaning' as a regularity to test with a comparison, not a proven cause. Al-Ghazali drew a theological conclusion (God's freedom), but the point about knowledge holds on its own.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was al-Andalus, and who were the Almohads?",
          md: md`**Al-Andalus** was the Muslim-ruled part of the Iberian Peninsula (today Spain and Portugal), from the conquest of 711 until the fall of Granada in 1492. Under the Umayyad caliphate of **Córdoba** (tenth century) it was one of the richest and most learned societies in Europe. That caliphate collapsed in 1031 into small rival kingdoms, while the Christian kingdoms of the north pushed south. Two Berber dynasties from Morocco then took over to defend and unify it: the Almoravids and, from the 1140s, the **Almohads**, who ruled from **Marrakesh** with a strict reforming doctrine. **Ibn Rushd**, from a family of Córdoba judges, served them. The philosopher Ibn Tufayl introduced him to the caliph Abu Ya'qub Yusuf, who asked him to explain Aristotle; that request produced his famous commentaries. After his death, Christian victories (1212 and later) shrank al-Andalus to Granada.`,
        },
        {
          kind: "md",
          md: md`### 3. Ibn Rushd: truth does not contradict truth

**Memorise:** "Reason and revelation cannot truly conflict; where they seem to, interpret."

**Origin:** Ibn Rushd was a judge (qadi) in Seville and Córdoba, physician to the Almohad caliph and the most thorough commentator on Aristotle of the medieval world (in Latin he was simply "the Commentator"; Dante places him among the great non-Christian thinkers in Limbo). In *Fasl al-Maqal* he argues that the law commands reflection on existence, so philosophy is obligatory for those capable of demonstration; truth does not oppose truth but agrees with it and bears witness to it (الحق لا يضاد الحق بل يوافقه ويشهد له); when demonstration conflicts with the apparent sense of scripture, the text is to be interpreted (تأويل). In *Tahafut al-Tahafut* he answers al-Ghazali point by point, including on causation: denying causes, he says, destroys knowledge.

**Why it holds:** if two sources are both reliable, an apparent contradiction means one of them is being read wrongly; searching for the reading that removes the conflict is better than discarding either.

**Evidence:** *historically solid influence.* His commentaries shaped Latin scholasticism; "Latin Averroism" was controversial enough that propositions associated with it were condemned in Paris in 1270 and 1277. Late in life he fell from favour, around 1195, and his books were burned; he was restored before his death in 1198.

**Limits:** "interpret" can be used to explain away anything; Ibn Rushd restricted demonstrative interpretation to those trained in it.

**Example:** two reports disagree on a plant's output. Before rejecting one, check whether they measure at different points (inverter versus grid meter).

**Say it well:** "If both sources are good, the contradiction is probably in how we are reading them; let us find where."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "How did Ibn Rushd reach Latin Europe?",
          md: md`In the twelfth and thirteenth centuries, scholars in Toledo (taken by Castile in 1085), Sicily and elsewhere translated Arabic books into **Latin**, the language of learning in Christian Europe. Aristotle's works, and Ibn Rushd's commentaries on them, arrived together just as Europe's first **universities** (Bologna, Paris, Oxford) were forming. Teachers there, later called **scholastics**, tried to reconcile Aristotle with Christian doctrine; the best known, **Thomas Aquinas** (died 1274), argued against Ibn Rushd on some points while relying on him as the guide to Aristotle. Some Paris teachers followed Ibn Rushd so closely that the bishop of Paris condemned a list of their propositions in 1270 and again in 1277. Around 1300 the Italian poet **Dante**, in his *Divine Comedy*, placed "Averroes, who made the great commentary" among the honoured non-Christian thinkers.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the fourteenth-century Maghreb of Ibn Khaldun?",
          md: md`The **Maghreb** is North Africa west of Egypt: today Morocco, Algeria, Tunisia and Libya. After the Almohad empire broke up in the thirteenth century, three dynasties shared it and fought constantly: the **Hafsids** in Tunis, the Zayyanids in Tlemcen and the **Marinids** in Fez, with the **Nasrids** holding Granada, the last Muslim kingdom in Spain. Rulers rose and fell quickly, often brought down by Arab and Berber tribal alliances. **Ibn Khaldun**, born in Tunis in 1332 into a family of Andalusian origin, served many of these courts as secretary, envoy and minister, and spent nearly two years in prison in Fez. In 1348 the **Black Death** killed both his parents and many of his teachers. He later moved to **Mamluk** Cairo, the largest Muslim city of the time, where he served as a Maliki judge. He wrote about rise and fall because he had watched it repeatedly from the inside.`,
        },
        {
          kind: "md",
          md: md`### 4. Asabiyyah

**Memorise:** "Asabiyyah is the group feeling that lets people act as one; whoever has the most of it wins power."

**Origin:** **Ibn Khaldun**, statesman, judge and historian, wrote the first draft of the *Muqaddimah* in 1377 (he says in about five months) while living at Qal'at Ibn Salama in present-day Algeria, and revised it later in Cairo. He called his new science *'ilm al-'umran*, the science of human social organisation.

**Why it holds:** hardship and kinship (or close alliance) create mutual loyalty and willingness to sacrifice for the group. Groups living in harsh, rural conditions (**badawa**, البداوة) build it; it lets them defend themselves, conquer and found a state. Settled, urban life (**hadara**, الحضارة) brings wealth and refinement but erodes the solidarity.

**Evidence:** *influential and mixed.* Arnold Toynbee and Ernest Gellner admired the model; the historian and complexity scientist Peter Turchin built a quantitative theory of imperial rise and fall on "asabiya" (*War and Peace and War*, 2006). It fits many North African and Middle Eastern dynasties Ibn Khaldun knew; it is a pattern, not a law, and modern states with institutions, elections and oil revenue do not follow it neatly.

**Limits:** Ibn Khaldun's "Arabs" and "Bedouin" passages are sometimes quoted out of context as ethnic insults; he was describing ways of life, and his examples come from his own region and era. Do not use the idea to justify tribal favouritism.

**Example:** a founding team in a small, hard startup has intense asabiyyah; the same company at 300 staff with a comfortable office must build cohesion deliberately.

**Say it well:** "Ibn Khaldun would say the team won because of its asabiyyah, its cohesion, and the risk now is that success makes us comfortable."`,
        },
        {
          kind: "md",
          md: md`### 5. The cycle of dynasties

**Memorise:** "A dynasty rarely outlasts three generations: the builders, the inheritors who remember, and the heirs who squander."

**Origin:** *Muqaddimah*, chapter III. Ibn Khaldun writes that a dynasty's life usually does not exceed three generations; taking a generation as about 40 years, that is about **120 years**. He describes the prestige of a house running from the builder, to the son who learned from him, to the grandson who imitates by tradition, to the one who destroys it.

The state, he says, goes through **five stages**: (1) victory and overthrow of the old order, with the ruler sharing glory with his group; (2) the ruler takes sole control, relying on clients and paid followers rather than his kin; (3) leisure and tranquillity, enjoying wealth, building and collecting taxes; (4) contentment and imitation of predecessors; (5) waste and squandering, which bring senility and collapse.

He also observed that **at the start of a dynasty, low tax rates bring large revenue; at the end, high rates bring small revenue**, because heavy taxes kill the incentive to produce. The economist Arthur Laffer has credited Ibn Khaldun as a forerunner of the "Laffer curve".

**Why it holds:** the cohesion that wins power is the product of hardship, and success removes the hardship. Rulers then buy loyalty with money, which requires more taxes, which shrinks the economy.

**Evidence:** *mixed.* A sharp generalisation from the dynasties he studied (Almohads, Marinids, Hafsids and others); the three-generation figure is his rule of thumb, not a measured average. The family-business version ("shirtsleeves to shirtsleeves in three generations") appears in many cultures, but reliable statistics on it are scarce; be careful with numbers you hear quoted.

**Limits:** institutions, rules of succession and deliberate renewal can break the cycle; Ibn Khaldun was describing tendencies.

**Example:** a family business founded in hardship by a grandfather, expanded by a son who worked beside him, and drained by a grandson raised in comfort. Also: a ministry department whose founding team built procedures with energy, followed by managers who copy the procedures without knowing why.

**Say it well:** "Ibn Khaldun gave dynasties about three generations, roughly 120 years; the families that last seem to be the ones that train each generation as if it had to build again."`,
        },
        {
          kind: "flow",
          title: "Ibn Khaldun's five stages of a state",
          steps: [
            { label: "1. Victory", detail: "Group with strong asabiyyah takes power; glory shared" },
            { label: "2. Sole control", detail: "Ruler sidelines kin, relies on clients and paid men" },
            { label: "3. Leisure", detail: "Wealth, building, tax collection, monuments" },
            { label: "4. Contentment", detail: "Imitation of predecessors; no renewal" },
            { label: "5. Waste", detail: "Squandering, rising taxes, falling revenue, collapse" },
          ],
          caption: "After stage 5, a group with fresher asabiyyah, often from the margins, takes over and the cycle restarts.",
        },
        {
          kind: "explain",
          prompt: "According to Ibn Khaldun, why does the very success of a group destroy the cohesion that made it succeed? Trace the chain from hardship to collapse.",
          answer: "Asabiyyah is born of shared hardship and kinship, which make people loyal and willing to sacrifice. Victory removes the hardship: the ruler no longer needs his kin, so he relies on paid followers, and the next generations grow up in comfort without the experiences that bound the founders together. Loyalty that is bought costs money, so taxes rise, which shrinks production and revenue. The state ends up both poorer and less cohesive, and a tougher group from the margins replaces it.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are the later names in this lesson?",
          md: md`A few later figures show how far these ideas travelled. **Nasir al-Din al-Tusi** (1201 to 1274), a Persian astronomer, ran the great observatory at Maragha for the Mongol ruler Hulagu, and **Ibn al-Shatir** (died 1375) was timekeeper of the Umayyad Mosque in Damascus; both did advanced astronomy long after al-Ghazali. **Arnold Toynbee** (1889 to 1975) was a British historian who compared the rise and fall of civilisations and called the *Muqaddimah* a work without equal of its kind. **Ernest Gellner** (1925 to 1995) was a Czech-born British philosopher and anthropologist of Muslim North Africa. **Peter Turchin** is a Russian-born American scientist who models history with mathematics. **Arthur Laffer** is an American economist whose tax curve was influential in the United States in the 1980s.`,
        },
        {
          kind: "widget",
          widget: "concept-map",
          props: { module: "pl10" },
          caption: "How the ideas in this module connect: note the links between al-Ghazali on causation and Hume, and between asabiyyah and antifragility (cohesion built by hardship).",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "A quotation to check before using",
          md: md`A line often attributed to al-Ghazali, from the end of *Mizan al-'Amal*, runs roughly: الشكوك هي الموصلة إلى الحق، فمن لم يشك لم ينظر، ومن لم ينظر لم يبصر ("doubts lead to the truth; whoever does not doubt does not reflect, and whoever does not reflect does not see"). I am fairly but not fully sure of the source and exact wording; check an edition of *Mizan al-'Amal* before quoting it in public.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Using Ibn Khaldun on a real organisation",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A department through Ibn Khaldun's eyes",
          given: md`Illustrative: a renewable-energy unit was created fifteen years ago by a small team who fought for every budget line, wrote the first technical standards themselves and knew each other's families. Today it has larger budgets, a new building, many staff hired through different channels, and decisions now take months. You are asked, informally, why it has slowed.`,
          steps: [
            { md: md`**Identify the asabiyyah at the start.** Shared hardship (no budget, no precedent), shared purpose and personal trust: high cohesion, fast decisions.` },
            { md: md`**Locate the stage.** Larger budgets and a new building (stage 3, leisure); procedures copied without understanding why (stage 4, imitation). Not yet stage 5.` },
            { md: md`**Name the mechanism, not the people.** Cohesion came from hardship and personal trust; growth replaced both with formal rules and loyalty that is paid, not felt. That is the pattern, not anyone's failure.` },
            { md: md`**Check the limits.** A government unit is not a dynasty: it has legal mandates, rotation and oversight. The model is a lens, not a prediction.` },
            { md: md`**Find the renewal lever.** Ibn Khaldun says new asabiyyah comes from groups with shared hardship. Inside an organisation: a small, cross-functional team with a hard, visible goal (one project to energise by a fixed date) can rebuild cohesion.` },
          ],
          result: md`You can say, without blaming anyone: "Ibn Khaldun would say we are in the comfortable stage: we have the building and the budget, and we copy the early procedures without the early cohesion. The fix in his terms is a small team with a hard shared goal." That is the model used as a lens, with its limits stated.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "The numbers in Ibn Khaldun",
          given: md`Ibn Khaldun takes a generation as about 40 years and says a dynasty rarely exceeds three generations. (Illustrative tax example: early in a dynasty, a 10 % rate on an economy producing 1,000 units yields revenue; late in a dynasty, a 30 % rate on an economy that has shrunk to 250 units.)`,
          steps: [
            { md: md`Typical dynasty lifespan: $3 \times 40$ years.` },
            { md: md`$= 120$ years.`, hidden: true, check: { prompt: "Typical dynasty lifespan (years)", answer: 120, unit: "years", tolerance: { abs: 0 } } },
            { md: md`Early revenue: $0.10 \times 1{,}000$.` },
            { md: md`$= 100$ units.`, hidden: true, check: { prompt: "Early revenue (units)", answer: 100, unit: "units", tolerance: { abs: 0 } } },
            { md: md`Late revenue: $0.30 \times 250$.` },
            { md: md`$= 75$ units: a tripled rate collects less.`, hidden: true, check: { prompt: "Late revenue (units)", answer: 75, unit: "units", tolerance: { abs: 0 } } },
          ],
          result: md`The tax numbers are illustrative, but the mechanism is Ibn Khaldun's: high rates shrink the base faster than they raise the take. Whether a given economy is on that side of the curve is an empirical question, which is where the modern Laffer debate lives.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Speaking about your own tradition accurately",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"Al-Ghazali killed science in the Islamic world."** A popular claim, contested by historians: astronomy, mathematics and medicine continued to flourish for centuries after him (for example Nasir al-Din al-Tusi in the thirteenth century and Ibn al-Shatir in the fourteenth). If you hear it, ask for the evidence.
- **"Descartes and Hume copied them."** Similar ideas are not proof of influence. Say "anticipated" or "made a similar argument".
- **Ibn Rushd as a secular rebel.** He was a judge of Islamic law and wrote a major work of fiqh (*Bidayat al-Mujtahid*); his case was for philosophy within the faith.
- **Asabiyyah as a licence for wasta or tribalism.** Ibn Khaldun describes how cohesion works; he does not recommend favouritism, and he shows that loyalty bought with favours is what decays.
- **Quoting the "Bedouin" passages to insult.** They describe a way of life in a historical context, and Ibn Khaldun also credits that life with courage and cohesion.`,
        },
        {
          kind: "checklist",
          title: "Before you quote one of them",
          items: [
            "Can you name the book (Munqidh, Tahafut, Fasl al-Maqal, Muqaddimah) and roughly when it was written?",
            "Are you quoting a real line or a paraphrase? Say which.",
            "Are you claiming influence (\"Hume took it from al-Ghazali\") or similarity? Only similarity is safe.",
            "Have you stated one limit of the idea?",
            "Would the line land respectfully with an older, religious listener as well as a young one?",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain asabiyyah and Ibn Khaldun's cycle of dynasties to a friend in a diwaniya in under two minutes, using one example from Kuwaiti or Gulf life, without insulting any group.",
          keyPoints: [
            "Asabiyyah is group feeling or cohesion that lets a group act together.",
            "It is built by kinship or alliance and shared hardship, strongest in harsh conditions (badawa).",
            "It wins power; success brings luxury and paid loyalty (hadara), which erode it.",
            "A dynasty usually lasts about three generations, about 120 years in his reckoning.",
            "Muqaddimah, Ibn Khaldun, 1377; a pattern, not a law, with modern institutions as a limit.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl10-l03-p1",
            type: "short",
            prompt: md`In a diwaniya, someone asks you: "Why do so many family businesses fall apart by the grandsons?" Write a 60-second answer (about 100 to 140 words) that uses Ibn Khaldun accurately, states one limit, and ends with something practical.`,
            rubric: [
              "Names Ibn Khaldun and the Muqaddimah (1377) correctly and explains asabiyyah as cohesion built by shared hardship.",
              "Describes the three-generation pattern (builder, inheritor who learned, heir raised in comfort) with the 40-year generation or about 120 years.",
              "States at least one limit: a pattern not a law; institutions, succession rules or deliberate renewal can break it; no reliable universal statistic.",
              "Ends with a practical lesson (for example involve the next generation in real work, governance, a family charter).",
              "Tone is conversational and respectful; no invented statistics, no insult to any group or family.",
            ],
            modelAnswer: md`"Ibn Khaldun has a good answer to that, from the *Muqaddimah*, written in 1377. He said what holds a group together is asabiyyah, a cohesion that comes from people struggling together. The grandfather builds the business in hard times, so he has it. The son worked next to him, so he still understands why things are done. The grandson grows up in comfort and inherits the rules without the reasons. Ibn Khaldun reckoned a dynasty rarely survives three generations, about 120 years. It is a pattern, not a law: plenty of families last longer, usually because they plan it. The practical lesson, I think, is to make the next generation do real work early, and to put the rules of who decides what in writing before they are needed."`,
            explanation: md`Strong answers explain the mechanism (cohesion from hardship, eroded by comfort), get the numbers and source right, say what limits the model, and end with something the listener can use.`,
            concepts: ["pl10.asabiyyah", "pl10.dynastic-cycle"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl10-r5", "pl10-r6", "pl10-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl10-l03-q1",
      type: "mcq",
      prompt: "In al-Munqidh min al-Dalal, how does al-Ghazali say his crisis of doubt was resolved?",
      options: [
        "By a new logical proof of the existence of the external world",
        "By \"a light which God cast into the breast\", not by argument",
        "By reading Aristotle again",
        "By an experiment with fire and cotton",
      ],
      answer: 1,
      explanation: md`He says the doubt lasted about two months and was cured by a light God cast into his breast. That is why he is not simply a Descartes before Descartes.`,
      concepts: ["pl10.ghazali-doubt"],
      difficulty: 1,
    },
    {
      id: "pl10-l03-q2",
      type: "mcq",
      prompt: "Al-Ghazali's fire-and-cotton argument is most often compared with which later thinker's view?",
      options: ["Kant's categorical imperative", "Hume's account of causation as custom", "Pascal's wager", "Aristotle's golden mean"],
      answer: 1,
      explanation: md`Both argue we observe regular succession, not a necessary connection. There is no evidence Hume read al-Ghazali; the purposes differ (theological versus epistemological).`,
      concepts: ["pl10.ghazali-causation"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl10-l03-q3",
      type: "multi",
      prompt: "Which statements about Ibn Rushd are accurate? (Select all that apply.)",
      options: [
        "He was a qadi and wrote a major work of Islamic jurisprudence.",
        "Latin scholars called him \"the Commentator\" for his work on Aristotle.",
        "He wrote Tahafut al-Tahafut in reply to al-Ghazali.",
        "He argued that philosophy should be forbidden to everyone.",
        "He argued that demonstrated truth and revelation cannot truly conflict.",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`He argued the reverse of option 4: in *Fasl al-Maqal*, philosophical study is obligatory for those capable of demonstration.`,
      concepts: ["pl10.ibn-rushd-harmony"],
      difficulty: 2,
    },
    {
      id: "pl10-l03-q4",
      type: "numeric",
      prompt: "Ibn Khaldun says a dynasty rarely lasts more than three generations, with a generation of about 40 years. How many years is that?",
      answer: 120,
      tolerance: { abs: 0 },
      unit: "years",
      explanation: md`$3 \times 40 = 120$ years: his rule of thumb, not a measured average.`,
      concepts: ["pl10.dynastic-cycle"],
      difficulty: 1,
    },
    {
      id: "pl10-l03-q5",
      type: "order",
      prompt: "Order Ibn Khaldun's five stages of a state.",
      items: ["Victory over the old order", "Ruler takes sole control", "Leisure and enjoyment of wealth", "Contentment and imitation", "Waste and squandering"],
      explanation: md`Cohesion wins; the ruler centralises; wealth is enjoyed; the heirs imitate; the treasury and the cohesion are spent.`,
      concepts: ["pl10.dynastic-cycle", "pl10.asabiyyah"],
      difficulty: 2,
    },
    {
      id: "pl10-l03-q6",
      type: "decision",
      prompt: md`On a panel, a fellow speaker says: "Descartes basically copied al-Ghazali." You want to be accurate and not deflate the room. What do you say?`,
      options: [
        { text: "Agree enthusiastically; it is good for the audience to hear.", score: 0.1, feedback: "Pleasing but unsupported. Influence has not been demonstrated." },
        { text: "Say the parallels are striking (doubt of the senses, the dream argument, the search for certainty) and that al-Ghazali made them five centuries earlier, but that no one has shown Descartes read him.", score: 1, feedback: "Accurate, generous and still impressive: similarity and priority, without a false claim of copying." },
        { text: "Say flatly that this is a myth.", score: 0.4, feedback: "Right that influence is unproven, but you throw away the true and interesting part: the parallels are real." },
      ],
      explanation: md`Claim priority and similarity, not influence, unless there is documentary evidence.`,
      concepts: ["pl10.ghazali-doubt"],
      difficulty: 2,
    },
    {
      id: "pl10-l03-q7",
      type: "mcq",
      prompt: "In Ibn Khaldun's account, where is asabiyyah strongest?",
      options: [
        "In wealthy cities with advanced crafts",
        "Among groups living in harsh conditions with close kinship or alliance (badawa)",
        "Among paid soldiers of a late dynasty",
        "Among scholars",
      ],
      answer: 1,
      explanation: md`Hardship and kinship create cohesion; urban luxury (hadara) and paid loyalty erode it.`,
      concepts: ["pl10.asabiyyah"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl10-l03-f1", front: "Al-Ghazali: when did he live, and where did he teach?", back: "1058 to 1111. From 1091 the leading teacher at the Nizamiyya college in Baghdad, under the Seljuks.", concepts: ["pl10.ghazali-doubt"] },
    { id: "pl10-l03-f2", front: "Al-Ghazali's doubt of the senses: two examples", back: "A shadow looks still but moves; a star looks coin-sized but is larger than the earth.", concepts: ["pl10.ghazali-doubt"] },
    { id: "pl10-l03-f3", front: "Fire and cotton (Tahafut, 17th discussion)", back: "We see burning when fire touches cotton, not a necessary link: the connection is a habit (العادة). Compare Hume; no proven influence.", concepts: ["pl10.ghazali-causation"] },
    { id: "pl10-l03-f4", front: "Ibn Rushd (Averroes): who and when?", back: "1126 to 1198, a judge and physician from Córdoba in al-Andalus, serving the Almohads. Called \"the Commentator\" in Latin Europe for his work on Aristotle.", concepts: ["pl10.ibn-rushd-harmony"] },
    { id: "pl10-l03-f5", front: "الحق لا يضاد الحق", back: "Ibn Rushd, Fasl al-Maqal: truth does not oppose truth but agrees with it and bears witness to it.", concepts: ["pl10.ibn-rushd-harmony"] },
    { id: "pl10-l03-f6", front: "Muqaddimah: when and where", back: "First draft 1377, at Qal'at Ibn Salama (present-day Algeria); Ibn Khaldun, 1332 to 1406.", concepts: ["pl10.asabiyyah"] },
    { id: "pl10-l03-f7", front: "Asabiyyah (العصبية)", back: "Group feeling: cohesion from kinship and shared hardship that lets a group act together and win power.", concepts: ["pl10.asabiyyah"] },
    { id: "pl10-l03-f8", front: "Ibn Khaldun's dynasty lifespan", back: "About three generations of about 40 years: about 120 years.", concepts: ["pl10.dynastic-cycle"] },
    { id: "pl10-l03-f9", front: "Ibn Khaldun on taxes", back: "Early in a dynasty, low rates yield large revenue; late, high rates yield small revenue. Laffer credited him.", concepts: ["pl10.dynastic-cycle"] },
    { id: "pl10-l03-f10", front: "Myth: al-Ghazali ended science in Islam", back: "Contested: science continued for centuries (al-Tusi, 13th c.; Ibn al-Shatir, 14th c.).", concepts: ["pl10.ghazali-doubt"] },
    { id: "pl10-l03-f12", front: "Which al-Ghazali book tells the story of his crisis of doubt?", back: "Al-Munqidh min al-Dalal (Deliverance from Error), written late in his life.", concepts: ["pl10.ghazali-doubt"] },
    { id: "pl10-l03-f13", front: "Why, for Ibn Khaldun, does success destroy asabiyyah?", back: "Victory removes the shared hardship that built it; rulers then buy loyalty with money, and heirs grow up in comfort.", concepts: ["pl10.asabiyyah", "pl10.dynastic-cycle"] },
    { id: "pl10-l03-f14", front: "When does Ibn Khaldun's three-generation cycle fail to apply?", back: "When institutions, clear succession rules or deliberate renewal break it; modern states and lasting family firms often do. A pattern, not a law.", concepts: ["pl10.dynastic-cycle"] },
    { id: "pl10-l03-f11", front: "Say it well: asabiyyah", back: "\"Ibn Khaldun would say we won on cohesion, and the risk now is that success makes us comfortable.\"", concepts: ["pl10.asabiyyah"] },
  ],
};

export default lesson;
