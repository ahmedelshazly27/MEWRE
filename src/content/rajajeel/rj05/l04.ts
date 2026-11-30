import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj05-l04",
  title: "Ramadan, Eid and the Hajj: the greetings of the religious year",
  summary:
    "The religious calendar brings the most greetings of the year: مبارك عليكم الشهر and رمضان كريم at the start of Ramadan, تقبل الله after iftar and prayer, the Ramadan diwaniya rounds, then عساكم من عواده، من العايدين، عيدكم مبارك and تقبل الله منا ومنكم at Eid, and حج مبرور for a returning pilgrim. Learn each greeting, its reply, the customs around them (الغبقة، القرقيعان، العيدية، البيت العود) and where usage varies.",
  minutes: 40,
  objectives: [
    "You can greet and reply at the start of Ramadan, after iftar and after prayers, in person and by message.",
    "You can exchange the Eid greetings in the right order and plan a first day of Eid visits.",
    "You can greet a pilgrim before and after the Hajj or an Umrah, and reply when you are the pilgrim.",
    "You can explain the Kuwaiti customs attached to these days and behave correctly at work and in public during Ramadan.",
  ],
  concepts: [
    { id: "rj05.ramadan-greetings", name: "Ramadan greetings", description: "مبارك عليكم الشهر (reply علينا وعليكم), رمضان كريم (reply الله أكرم), عساكم من صوامه وقوامه (reply آمين، وإياكم), and تقبل الله after iftar or prayer (reply منا ومنكم).", competency: "rj-occasions", related: ["rj05.eid-greetings"] },
    { id: "rj05.eid-greetings", name: "Eid greetings", description: "عيدكم مبارك (reply علينا وعليكم), عساكم من عواده (reply وإياكم), من العايدين (reply ومن الفايزين), تقبل الله منا ومنكم (reply منا ومنكم), كل عام وأنتم بخير (reply وأنتم بخير).", competency: "rj-occasions", related: ["rj05.ramadan-greetings"] },
    { id: "rj05.hajj-greetings", name: "Hajj and Umrah greetings", description: "To a returning pilgrim: الحمد لله على السلامة، حج مبرور وذنب مغفور (reply تقبل الله منا ومنكم or آمين); after an Umrah: عمرة مقبولة (reply منا ومنكم).", competency: "rj-occasions", related: ["rj05.eid-greetings"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "One pattern for the whole religious year",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In Ramadan you will walk into a dozen diwaniyas, and on the first morning of Eid you will greet thirty relatives in an hour. Each greeting is a fixed pair, and each reply is said fast. If you hesitate at the first one, you hesitate at all of them. These are also the greetings you send to your director, your colleagues and your family groups, so they are the most repeated phrases of the year: learn them once, use them every year.`,
        },
        {
          kind: "md",
          md: md`### The pattern

The religious greetings follow the same rule as all the others: **a blessing gets a blessing back, applied to both sides.** Most replies simply turn the wish onto both people: علينا وعليكم ("on us and on you"), منا ومنكم ("from us and from you"), وإياكم ("and you too").

### Ramadan

| When | They say | You reply | Note |
|---|---|---|---|
| The first days, in person or by message | مبارك عليكم الشهر | علينا وعليكم | The most Kuwaiti form. Also: علينا وعليك to one person. |
| Any time in Ramadan | رمضان كريم | الله أكرم | See the callout below. |
| Any time in Ramadan | رمضان مبارك | علينا وعليك | Also widely used. |
| Wishing acceptance of the fasting and prayer | عساكم من صوامه وقوامه | آمين، وإياكم | Common in the Gulf; also in messages. |
| After iftar or after prayers (especially التراويح) | تقبل الله | منا ومنكم | Short for تقبل الله صيامكم or صلاتكم. |
| Breaking the fast | ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله | (Said, not answered) | The Prophetic words at iftar (Abu Dawud). |

### Eid

| When | They say | You reply | Note |
|---|---|---|---|
| Eid morning, to everyone | عيدكم مبارك | علينا وعليكم | Also: عيدك مبارك to one man. |
| Eid, the Gulf wish | عساكم من عواده | وإياكم | "May you live to see it return." Replies vary (see callout). |
| Eid | من العايدين | ومن الفايزين | From من العايدين والفايزين. |
| Eid, the oldest formula | تقبل الله منا ومنكم | منا ومنكم | Reported from the Companions (cited by Ibn Hajar in Fath al-Bari). |
| Eid, general | كل عام وأنتم بخير | وأنتم بخير | Common across the Arab world. |
| Eid al-Adha | عيد أضحى مبارك | علينا وعليكم | All the Eid replies above also apply. |

### The Hajj and the Umrah

| When | They say | You reply | Note |
|---|---|---|---|
| A friend leaves for Hajj | السموحة، ادعوا لنا (he says) | مسموح، الله يتقبل منك، لا تنسانا من الدعاء | Asking pardon before Hajj is a common custom. |
| He returns | الحمد لله على السلامة، حج مبرور وذنب مغفور | الله يسلمك، تقبل الله منا ومنكم | Also: حج مبرور وسعي مشكور. Reply also: آمين. |
| He returns from Umrah | الحمد لله على السلامة، عمرة مقبولة | منا ومنكم | Also: تقبل الله منا ومنك. |

The meaning behind حج مبرور: "an accepted Hajj", from the hadith الحج المبرور ليس له جزاء إلا الجنة (al-Bukhari and Muslim).`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Variation and debate: what to check",
          md: md`- **رمضان كريم.** Some scholars object that generosity belongs to God, not to the month; the reply **الله أكرم** answers that concern, and many people prefer مبارك عليكم الشهر. Both are heard everywhere in Kuwait.
- **The reply to عساكم من عواده.** You will hear وإياكم, ومنكم, and وإنت من عواده (or وإنتوا). All are understood; listen to what your elders say and use that.
- **Asking pardon before Hajj** (السموحة) is a widespread custom, not a religious requirement; families differ in how formally they do it.
- **Kuwaiti practice in Ramadan.** Eating, drinking or smoking in public during fasting hours is an offence under Kuwaiti law (often cited as Law No. 44 of 1968). Check the current text and penalties before relying on details. Official working hours for government bodies are reduced in Ramadan by the Civil Service Commission each year; check the circular for the exact hours.`,
        },
        {
          kind: "flow",
          title: "A typical first day of Eid (men)",
          steps: [
            { label: "Eid prayer", detail: "Early, at the mosque or musalla; تقبل الله منا ومنكم to those around you" },
            { label: "Your parents", detail: "عيدكم مبارك, head or hand kiss as your family does" },
            { label: "البيت العود", detail: "The grandparents' or eldest relative's house: the family gathers there" },
            { label: "العيدية", detail: "Money gifts to the children of the family" },
            { label: "Relatives and elders", detail: "Short visits; عساكم من عواده at every door" },
            { label: "Diwaniyas", detail: "Many open on Eid morning or evening for the Eid rounds" },
          ],
          caption: "The order and the houses differ by family; the eldest relatives usually come first.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: Ramadan, Eid and Hajj pairs",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Ramadan, Eid and the Hajj",
            pairs: [
              { say: "مبارك عليكم الشهر", reply: "علينا وعليكم", note: "The Kuwaiti Ramadan greeting. To one person: علينا وعليك." },
              { say: "رمضان كريم", reply: "الله أكرم", note: "The reply turns the generosity to God." },
              { say: "رمضان مبارك", reply: "علينا وعليك", note: "Also common." },
              { say: "عساكم من صوامه وقوامه", reply: "آمين، وإياكم", note: "Wishing your fasting and night prayers are accepted." },
              { say: "تقبل الله", reply: "منا ومنكم", note: "After iftar, after التراويح, after any prayer in Ramadan or Eid." },
              { say: "عيدكم مبارك", reply: "علينا وعليكم", note: "Eid morning. To one man: عيدك مبارك." },
              { say: "عساكم من عواده", reply: "وإياكم", note: "Also heard: ومنكم, وإنت من عواده." },
              { say: "من العايدين", reply: "ومن الفايزين", note: "Halves of من العايدين والفايزين." },
              { say: "تقبل الله منا ومنكم", reply: "منا ومنكم", note: "The Companions' Eid greeting." },
              { say: "كل عام وأنتم بخير", reply: "وأنتم بخير", note: "General Eid and occasion wish." },
              { say: "السموحة، ادعوا لنا", reply: "مسموح، الله يتقبل منك", note: "A friend leaving for Hajj. Add: لا تنسانا من الدعاء." },
              { say: "حج مبرور وذنب مغفور", reply: "تقبل الله منا ومنكم", note: "Said to you on your return from Hajj; reply also آمين." },
              { say: "عمرة مقبولة", reply: "منا ومنكم", note: "On return from Umrah." },
            ],
          },
          caption: "Eid is fast: drill until each reply comes before you have thought about it.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one Ramadan night apart: three diwaniyas after التراويح",
          given: md`It is the third night of Ramadan. After التراويح your father asks you to go with him to three diwaniyas: his cousin's, a neighbour's, and that of a family friend who is a retired ministry official. Each visit will be short.`,
          steps: [
            { md: md`**At the mosque door.** Men around you say تقبل الله. You reply منا ومنكم, and say it first to your father: تقبل الله يبه. He replies منا ومنك.` },
            { md: md`**First diwaniya: entering.** السلام عليكم to the room, then down the room behind your father, shaking hands: مبارك عليكم الشهر. Each man replies علينا وعليكم or علينا وعليك.` },
            { md: md`**An elder adds a wish.** The host says: عساكم من صوامه وقوامه. You reply: آمين، وإياكم يا عمي.` },
            { md: md`**Sit, coffee, a little talk.** Ramadan diwaniyas are full and people move on: 15 to 20 minutes is normal. Sweets or a light dish may be offered; take a little.` },
            { md: md`**Leaving.** With your father: تامرون على شي؟ Reply: سلامتكم. Then في أمان الله and الله يحفظك. Some will add: تقبل الله. Reply: منا ومنكم.` },
            { md: md`**The retired official's diwaniya.** The same greeting, with more care: stand back so your father greets him first; then you: مبارك عليكم الشهر يا بو فلان. If he says رمضان كريم, reply الله أكرم.` },
            { md: md`**At home, before bed.** Send one message to your director: مبارك عليكم الشهر بو فلان، عساكم من صوامه وقوامه. He will reply علينا وعليك, or the same wish back.` },
          ],
          result: md`Three visits, the same two or three pairs at every handshake, the elder honoured with his kunya, and a short message to your director. That is a correct Ramadan night in Kuwait.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: the ministry, the family groups, and the customs",
      blocks: [
        {
          kind: "md",
          md: md`### Kuwaiti customs you will meet

| Custom | What it is | What you do |
|---|---|---|
| Ramadan diwaniyas | Many diwaniyas receive visitors every night of Ramadan, some only in Ramadan; men go round to congratulate on the month | Go with your father or friends; short visits; مبارك عليكم الشهر |
| الغبقة | A late-evening meal and gathering in Ramadan, between iftar and suhoor; hosted by families, friends and workplaces | Accept invitations from colleagues; it is social, not formal |
| القرقيعان | Mid-Ramadan night (around the 15th) when children go door to door in traditional clothes and receive sweets and nuts while singing | If you have children or nephews, take part; at home, have something ready to give |
| العيدية | Money given to children at Eid, usually by older relatives | As an adult you give to the children of your family; new notes are customary in many families |
| البيت العود | The house of the grandparents or the eldest relative, where the family gathers, especially at Eid | Go there early on the first day; greet the eldest first |
| Hajj return visits | Relatives and friends visit the returning pilgrim at home in the days after | Go; say حج مبرور; you may be given زمزم water or dates |

### At the ministry and on WhatsApp

- **Ramadan, first working day:** مبارك عليكم الشهر to colleagues as you pass; to your director, with his kunya.
- **Last working day before Eid:** عساكم من عواده or عيدكم مبارك, and for a senior: عساكم من عواده طال عمرك.
- **Family groups:** one message is enough, but reply to elders' messages individually or in the group: علينا وعليكم، عساكم من عواده.
- **Do not forward a long generic image** as your only greeting to an elder or your director; type a short line with his name.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Replying with شكرا.** To مبارك عليكم الشهر, عيدكم مبارك or تقبل الله, thanks sounds foreign. Use علينا وعليكم or منا ومنكم.
- **Eating or drinking in public** in daytime in Ramadan, including in the car at a traffic light or in the office kitchen in sight of others. Even if you are travelling or excused, be discreet.
- **Skipping البيت العود** on Eid morning or arriving at noon. The eldest notice who came first.
- **Forgetting the children.** Coming to the family on Eid with no عيدية for the young ones, when your peers bring it.
- **Mixed settings.** Greet women relatives at Eid as your family does; with women who are not close relatives, a verbal greeting (عيدكم مبارك) without a handshake is the safe default unless she offers her hand.`,
        },
        {
          kind: "checklist",
          title: "Before Ramadan and before Eid",
          items: [
            "Ramadan: my lines are ready: مبارك عليكم الشهر / علينا وعليكم; رمضان كريم / الله أكرم; تقبل الله / منا ومنكم.",
            "I have agreed with my father which diwaniyas we visit and when.",
            "Eid: I know where the family gathers on the first morning and at what time.",
            "I have new notes for العيدية, if my family gives it.",
            "I have typed short personal messages for my director and the elders, not forwarded images.",
            "I know which friends are going to Hajj and will visit them on their return.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj05-l04-p1",
            type: "short",
            prompt: md`It is the evening before Eid al-Fitr. Write: (1) the WhatsApp message you send to your وكيل, بو عبدالله; (2) what you say, with the replies, when you arrive at البيت العود on Eid morning and greet your grandfather and then your uncle; (3) what you say to a cousin who has just returned from Umrah and is there too.`,
            rubric: [
              "The message to the وكيل is short, personal, uses his kunya and a correct Eid wish (عساكم من عواده or عيدكم مبارك, possibly with طال عمرك or تقبل الله منا ومنكم).",
              "Greets the grandfather first, with the family's gesture of respect and a correct Eid formula; expects and gives the right reply.",
              "Replies correctly to the uncle's Eid greeting (for example عيدكم مبارك / علينا وعليكم; من العايدين / ومن الفايزين).",
              "Greets the cousin with الحمد لله على السلامة and عمرة مقبولة (or تقبل الله منا ومنك), with the correct reply.",
              "No شكرا as a reply to any blessing; register right for each person.",
            ],
            modelAnswer: md`**(1) To the وكيل**
"بو عبدالله، عساكم من عواده، وتقبل الله منا ومنكم. كل عام وأنتم بخير."

**(2) البيت العود**
- Me (kissing my grandfather's head): عيدكم مبارك، عساك من عواده.
- Grandfather: علينا وعليك، وإنت من عواده.
- Me (to my uncle): عيدكم مبارك يا عمي، من العايدين.
- Uncle: ومن الفايزين، تقبل الله منا ومنك.
- Me: منا ومنكم.

**(3) The cousin back from Umrah**
- Me: الحمد لله على السلامة، عمرة مقبولة.
- Cousin: الله يسلمك، منا ومنكم.

(The word for grandfather and the kissing gesture follow my family's custom.)`,
            explanation: md`Elders first, a fixed pair at each greeting, and two occasions (Eid and the Umrah) answered separately when they meet. The message to the وكيل is short and typed for him.`,
            concepts: ["rj05.eid-greetings", "rj05.hajj-greetings"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj05-r1", "rj05-r5", "rj05-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj05-l04-q1",
      type: "mcq",
      prompt: md`At the start of Ramadan, an elder says مبارك عليكم الشهر. Your reply?`,
      options: ["الله أكرم", "علينا وعليكم", "منا ومنكم", "الله يسلمك"],
      answer: 1,
      explanation: md`The blessing is turned onto both: علينا وعليكم (or علينا وعليك to one person).`,
      concepts: ["rj05.ramadan-greetings"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj05-l04-q2",
      type: "mcq",
      prompt: md`Someone says رمضان كريم. The usual reply is:`,
      options: ["الله أكرم", "علينا وعليك", "مشكور", "الشر ما يجيك"],
      answer: 0,
      explanation: md`الله أكرم: "God is more generous", which also answers the concern that generosity belongs to God, not the month.`,
      concepts: ["rj05.ramadan-greetings"],
      difficulty: 1,
    },
    {
      id: "rj05-l04-q3",
      type: "decision",
      prompt: md`After the Eid prayer, the man next to you turns and says تقبل الله منا ومنكم. Best reply?`,
      options: [
        { text: "منا ومنكم", score: 1, feedback: "The standard reply; you can add عيدكم مبارك." },
        { text: "علينا وعليكم", score: 0.5, feedback: "That answers مبارك wishes. For تقبل الله, the reply is منا ومنكم." },
        { text: "مشكور", score: 0.1, feedback: "Thanks instead of a prayer back." },
      ],
      explanation: md`تقبل الله is answered with منا ومنكم: the acceptance prayed for on both sides.`,
      concepts: ["rj05.eid-greetings"],
      difficulty: 1,
    },
    {
      id: "rj05-l04-q4",
      type: "multi",
      prompt: "Which pairs are correct? (Select all that apply.)",
      options: [
        "من العايدين / ومن الفايزين",
        "عيدكم مبارك / علينا وعليكم",
        "حج مبرور وذنب مغفور / تقبل الله منا ومنكم",
        "عمرة مقبولة / الشر ما يجيك",
        "كل عام وأنتم بخير / وأنتم بخير",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`الشر ما يجيك answers ما تشوف شر (illness). After an Umrah, the reply is منا ومنكم.`,
      concepts: ["rj05.eid-greetings", "rj05.hajj-greetings"],
      difficulty: 2,
    },
    {
      id: "rj05-l04-q5",
      type: "order",
      prompt: "Order a typical first morning of Eid for a young man in Kuwait.",
      items: ["Eid prayer", "Greet your parents", "Go to البيت العود and greet the eldest", "Give العيدية to the children", "Visit other relatives and diwaniyas"],
      explanation: md`Prayer, parents, the eldest relatives, the children, then the wider rounds. Families vary in the houses and times.`,
      concepts: ["rj05.eid-greetings"],
      difficulty: 1,
    },
    {
      id: "rj05-l04-q6",
      type: "decision",
      prompt: md`It is 2 pm in Ramadan. You are not fasting because you are ill, and you are driving to a meeting at the ministry. You are thirsty. What do you do?`,
      options: [
        { text: "Wait until you are somewhere private, out of sight, to drink.", score: 1, feedback: "Right. Being excused does not make eating or drinking in public acceptable, and public eating in fasting hours is an offence in Kuwait." },
        { text: "Drink in the car at the traffic light; you have a valid reason.", score: 0.1, feedback: "Others cannot see your reason; it reads as disrespect and may break the law." },
        { text: "Drink in the office kitchen in front of colleagues, explaining you are ill.", score: 0.3, feedback: "Explaining helps, but doing it in front of fasting colleagues is still poor form." },
      ],
      explanation: md`In Ramadan, discretion is the rule for anyone not fasting.`,
      concepts: ["rj05.ramadan-greetings"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj05-l04-f1", front: "مبارك عليكم الشهر", back: "علينا وعليكم", concepts: ["rj05.ramadan-greetings"] },
    { id: "rj05-l04-f2", front: "رمضان كريم", back: "الله أكرم", concepts: ["rj05.ramadan-greetings"] },
    { id: "rj05-l04-f3", front: "عساكم من صوامه وقوامه", back: "آمين، وإياكم", concepts: ["rj05.ramadan-greetings"] },
    { id: "rj05-l04-f4", front: "تقبل الله", back: "منا ومنكم", concepts: ["rj05.ramadan-greetings"] },
    { id: "rj05-l04-f5", front: "The iftar words (Abu Dawud)", back: "ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله", concepts: ["rj05.ramadan-greetings"] },
    { id: "rj05-l04-f6", front: "عيدكم مبارك", back: "علينا وعليكم", concepts: ["rj05.eid-greetings"] },
    { id: "rj05-l04-f7", front: "عساكم من عواده", back: "وإياكم (also heard: ومنكم، وإنت من عواده)", concepts: ["rj05.eid-greetings"] },
    { id: "rj05-l04-f8", front: "من العايدين", back: "ومن الفايزين", concepts: ["rj05.eid-greetings"] },
    { id: "rj05-l04-f9", front: "حج مبرور وذنب مغفور (to you)", back: "تقبل الله منا ومنكم / آمين", concepts: ["rj05.hajj-greetings"] },
    { id: "rj05-l04-f10", front: "عمرة مقبولة", back: "منا ومنكم", concepts: ["rj05.hajj-greetings"] },
    { id: "rj05-l04-f11", front: "البيت العود", back: "The grandparents' or eldest relative's house, where the family gathers on Eid.", concepts: ["rj05.eid-greetings"] },
    { id: "rj05-l04-f12", front: "القرقيعان", back: "Mid-Ramadan night (around the 15th): children go door to door singing and receive sweets and nuts.", concepts: ["rj05.ramadan-greetings"] },
  ],
};

export default lesson;
