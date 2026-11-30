import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj10-l02",
  title: "Wednesday to Friday: a wedding, the diwaniya and lunch with the elders",
  summary:
    "The second half of the week is joyful and crowded: a cousin's wedding on Wednesday night, a full diwaniya on Thursday with coffee, news, a request and a goodbye, and the Friday family lunch at the family house with grandparents, uncles and aunts. You rehearse each from arrival to departure, with every formula and its reply, and learn where families differ.",
  minutes: 45,
  objectives: [
    "You can congratulate the groom, his father and his brothers in the receiving line and answer عقبالك and similar replies naturally.",
    "You can run a full diwaniya visit: entering, coffee, answering news (a return from travel, a promotion, an illness), a request, and leaving.",
    "You can conduct yourself at a family lunch with elders: greeting order, serving, eating, thanking the host and the cook.",
    "You can handle the personal questions elders ask without offence on either side.",
  ],
  concepts: [
    { id: "rj10.wedding", name: "The wedding receiving line", description: "Men of the groom's family stand in a line; each guest shakes every hand with مبروك (or ألف مبروك، الله يتمم عليكم بخير) and receives الله يبارك فيك, often with عقبالك or عقبال عيالك.", competency: "rj-occasions", related: ["rj10.diwaniya-visit"] },
    { id: "rj10.diwaniya-visit", name: "The full diwaniya visit", description: "Enter and greet the room, go round, take a modest seat, handle coffee correctly, answer each piece of news with its formula, respond to requests with أبشر only if meant, and leave with تامرون على شي؟", competency: "rj-majlis", related: ["rj10.wedding", "rj10.family-elders"] },
    { id: "rj10.family-elders", name: "The family table with elders", description: "Greet the eldest first, as the family does; let the elders sit and start first; serve them; thank the host and the cook (تسلم إيدك, دايمة); answer personal questions with good humour and a dua.", competency: "rj-respect", related: ["rj10.diwaniya-visit"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Joy has its own code",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Weddings, diwaniyas and family lunches are where most Kuwaiti men practise the code every week, and where your relatives form their view of you. Your aunts notice whether you kissed your grandmother's head first; your uncles notice whether you served the coffee; the groom's father notices whether you came and stood in line. Joyful settings are forgiving, but they are also where the most formulas fly past in the shortest time.`,
        },
        {
          kind: "md",
          md: md`### Wednesday: the wedding (men's side)

Kuwaiti weddings are usually separate for men and women. The contract (**الملچة**, also written الملكة) may be a smaller gathering before the wedding night. On the men's side, the groom, his father and his brothers and close relatives usually stand in a **receiving line** near the entrance of the hall or the family diwaniya. Guests shake every hand in the line, sit for coffee, often stay for dinner, and leave.

| To | You say | They reply | Note |
|---|---|---|---|
| Each man in the line | مبروك / ألف مبروك | الله يبارك فيك | The minimum, said to every hand |
| The groom's father | مبروك، الله يتمم عليكم بخير | الله يبارك فيك، عقبال عيالك | عقبال عيالك if you have children; عقبالك if you are unmarried |
| The groom | مبروك، الله يتمم عليك بخير | الله يبارك فيك، عقبالك | Also: بالرفاه والبنين (see the note below) |
| They say عقبالك to you | الله يسمع منك / إن شاء الله | | Smile; this is a blessing, not a question |
| Leaving after dinner | مبروك مرة ثانية، تامرون على شي؟ | سلامتك، ما قصرت | Thank them for the dinner if you ate: الله يكثر خيركم |

**بالرفاه والبنين** is an old congratulation still heard. Some religious men prefer the Prophetic formula reported in Abu Dawud and al-Tirmidhi: «بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ». Either is understood; the Prophetic one is never wrong.

### Thursday: the full diwaniya

You met the entry sequence in rj01. Here is the whole evening, with the formulas you will need as news comes up.

| Moment | Someone says | You say | Note |
|---|---|---|---|
| You enter | | السلام عليكم | Greet the room first |
| The host | حياك الله، نورت | الله يحييك، النور نورك | Then go round |
| An elder asks after you | شلونك؟ شلون الوالد؟ | بخير الحمد لله، يسلم عليك. شلونك إنت يا عمي؟ | Return the question |
| A man back from travel | | الحمد لله على السلامة | He replies: الله يسلمك |
| A man just promoted | | مبروك، ما شاء الله، تستاهل | He replies: الله يبارك فيك |
| A man mentions his son was ill | | ما يشوف شر، الله يشفيه | He replies: الشر ما يجيك |
| Coffee is poured for you | | (take it with the right hand) | Shake the cup gently when you have had enough |
| A man asks you for a favour | ممكن تساعدني؟ | أبشر / على راسي | Only if you will do it |
| Someone praises your work | ما شاء الله عليك | الله يحفظك / الله يبارك فيك | Answer praise with a blessing |
| You leave | | تامرون على شي؟ | Host: سلامتك. Then: في أمان الله / الله يحفظك |

**Coffee, briefly** (rj04 has the detail). The server holds the dallah (الدلة) in the left hand and offers the small cup (الفنجان) with the right; a small amount is poured. You take it with the right hand, drink, and hold it out for more, or **shake it gently side to side** (هز الفنجان) to say you have had enough. One to three cups is usual. Hand the cup back to the server, not to your neighbour.

### Friday: lunch at the family house

Friday lunch at the grandparents' house, often called **البيت العود** (the family's senior house), is a strong habit in many Kuwaiti families. It is where صلة الرحم and احترام الكبير are practised in front of everyone.

1. **Greet the eldest first**, as your family does: kiss your grandfather's or grandmother's head (حب الراس) or hand; then your parents' generation, then cousins.
2. **Women relatives.** Greet your grandmother, mother, aunts and sisters as your family does. With women who are not close relatives (a cousin's wife, for example), a verbal greeting is the safe form: let her lead on whether to shake hands. Families differ widely here.
3. **At the table or the سفرة on the floor**, wait for the eldest to sit and to start. Say بسم الله. Serve the elders first, pour their water, pass them the dishes.
4. **Thank the host and the cook**: تسلم إيدك (to a woman, in Kuwaiti: تسلم إيدچ), reply الله يسلمك or بالعافية. Many guests say **دايمة** after the meal (may this generosity last); the reply varies by family, often دامت أيامك.
5. **Personal questions.** Elders ask about marriage, children and work. Answer briefly, warmly and with a dua: إن شاء الله، ادعوا لي. Never answer an elder's question with irritation in front of the family.
6. **Leaving.** Take leave of the eldest last as you took them first: تامرون على شي؟ and the head kiss if your family does it.`,
        },
        {
          kind: "flow",
          title: "The receiving line at a wedding",
          steps: [
            { label: "Enter", detail: "السلام عليكم; join the queue of guests" },
            { label: "Each man of the family", detail: "Handshake and مبروك; reply الله يبارك فيك" },
            { label: "The groom's father", detail: "مبروك، الله يتمم عليكم بخير" },
            { label: "The groom", detail: "مبروك، الله يتمم عليك بخير; answer عقبالك with الله يسمع منك" },
            { label: "Sit", detail: "Coffee; dinner if served" },
            { label: "Leave", detail: "مبروك again to the father; تامرون على شي؟" },
          ],
          caption: "Every hand in the line gets its مبروك, whether you know the man or not.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where custom varies: confirm with an older relative",
          md: md`- **دايمة and its reply.** دايمة after a meal or coffee is widely used in the Gulf. The host's reply differs between families (دامت أيامك is common); ask your father what he says.
- **Kissing elders.** Head, forehead, hand or the nose greeting (الخشم): it depends on the family and on حضر or بدو background (rj01, rj02). Copy your father and uncles.
- **Greeting women relatives.** Whether male cousins shake hands with or kiss female cousins and aunts by marriage differs a lot between families and generations. When unsure, a warm verbal greeting is never wrong.
- **Coffee order.** Some diwaniyas serve from the right, others start with the guest of honour or the eldest. You follow; you do not choose.
- **عقبالك and its replies.** الله يسمع منك and إن شاء الله are both common; you will also hear other warm answers. A smile and a blessing are what matter.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill and rehearsal: the joyful days",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Wednesday to Friday: wedding, diwaniya, family lunch",
            pairs: [
              { say: "مبروك", reply: "الله يبارك فيك", note: "Every hand in the receiving line." },
              { say: "الله يتمم عليكم بخير", reply: "آمين، الله يبارك فيك", note: "Said to the groom's family. They may add عقبال عيالك." },
              { say: "عقبالك", reply: "الله يسمع منك", note: "Also: إن شاء الله. Smile; it is a blessing." },
              { say: "عقبال عيالك", reply: "الله يسمع منك", note: "Said to a married man with children." },
              { say: "حياك الله، نورت", reply: "الله يحييك، النور نورك", note: "The host's welcome at the diwaniya." },
              { say: "الحمد لله على السلامة", reply: "الله يسلمك", note: "To someone back from travel; you say it, he replies." },
              { say: "مبروك، تستاهل", reply: "الله يبارك فيك", note: "On a promotion. Add ما شاء الله to keep envy away." },
              { say: "ما يشوف شر (about his son)", reply: "الشر ما يجيك", note: "The illness formula, adjusted to the person ill." },
              { say: "ممكن تساعدني في شغلة؟", reply: "أبشر", note: "Also: على راسي، تامر. A promise: keep it." },
              { say: "ما شاء الله عليك", reply: "الله يحفظك", note: "Praise answered with a blessing." },
              { say: "تسلم إيدك (you, to the host)", reply: "الله يسلمك / بالعافية", note: "To a woman in Kuwaiti: تسلم إيدچ." },
              { say: "دايمة (you, after the meal)", reply: "دامت أيامك", note: "The reply varies by family." },
              { say: "متى نفرح فيك؟", reply: "إن شاء الله قريب، ادعوا لي", note: "An elder's question about marriage. Warmth and a dua, never irritation." },
              { say: "تامرون على شي؟ (you, leaving)", reply: "سلامتك", note: "Then في أمان الله and الله يحفظك." },
            ],
          },
          caption: "Drill the line quickly: at a wedding you may say مبروك twenty times in two minutes.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one diwaniya evening apart: Thursday at بو فهد's",
          given: md`Thursday, 9 pm. You go to the diwaniya of بو فهد, a family friend. In the room: بو فهد (host, about 65) at the top, two older men, about ten men of mixed ages. During the evening: one man, بو ناصر, is back from a trip abroad; a man your age has just been promoted; an older man mentions his grandson is in hospital; and بو فهد asks you a favour.`,
          steps: [
            { md: md`**Enter and greet.** Me: السلام عليكم. Room: وعليكم السلام. Go to بو فهد first (host and eldest): حياك الله، نورت. Me: الله يحييك يا بو فهد، النور نورك. Then go round in the room's order.` },
            { md: md`**بو ناصر, back from travel.** As I shake his hand: الحمد لله على السلامة يا بو ناصر. He: الله يسلمك.` },
            { md: md`**The man just promoted.** Me: مبروك، ما شاء الله، تستاهل. He: الله يبارك فيك.` },
            { md: md`**Sit and coffee.** I sit lower down. The coffee comes: right hand, two cups, then a gentle shake of the cup. If I am among the younger men and the server is a cousin of the host, I offer: عطني أساعدك.` },
            { md: md`**The older man's grandson.** When he mentions the hospital: ما يشوف شر يا عمي، الله يشفيه. He: الشر ما يجيك. I do not ask for details.` },
            { md: md`**بو فهد's favour.** He asks if I can find out which department at the ministry handles a permit for his farm. I can do that: أبشر يا بو فهد، بكرة أسأل وأرد عليك. Tomorrow I actually ask, and I message him.` },
            { md: md`**Leave.** I stand, go to بو فهد. Me: تامرون على شي؟ He: سلامتك. He: في أمان الله. Me: الله يحفظك.` },
          ],
          result: md`Seven formulas, each answered or given correctly, plus one promise kept the next day. The evening is remembered as: he came, he knew what to say to everyone, and he did what he said. That is **الوفاء بالكلمة** and **احترام الكبير** in one visit.`,
        },
        { kind: "scenario", scenario: "rj10-s2" },
      ],
    },
    {
      layer: "field",
      title: "In real life: what goes wrong, and your rehearsal",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Skipping hands in the line.** Congratulating only the groom and the father you know. Every man in the line gets مبروك.
- **Answering عقبالك with a lecture.** Explaining why you are not married yet. A smile and الله يسمع منك is the whole answer.
- **Praise without ما شاء الله.** Praising a man's new house, car or son without ما شاء الله or تبارك الله can sound like envy to some ears.
- **The coffee cup.** Putting it down on the floor, passing it to the next man, or holding it out for more when you meant to stop. Shake it gently.
- **أبشر at the diwaniya, forgotten on Sunday.** Diwaniya promises are tested more than office ones, because the whole room heard you.
- **Starting to eat before the eldest,** or leaving the table first and walking out without taking leave of your grandparents.
- **Phone at the family table.** Elders read it as boredom with them.`,
        },
        {
          kind: "checklist",
          title: "Before each of the three",
          items: [
            "Wedding: I will shake every hand in the line with مبروك and have الله يسمع منك ready for عقبالك.",
            "Wedding: I know the groom's father's kunya.",
            "Diwaniya: I know the host's kunya and who the eldest are; my phone is away.",
            "Diwaniya: I have the news formulas ready: الحمد لله على السلامة، مبروك، ما يشوف شر.",
            "Diwaniya: I will only say أبشر for things I will do this week.",
            "Family lunch: I greet the eldest first, serve them, wait for them to start, and thank the cook.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj10-l02-p1",
            type: "short",
            prompt: md`Wednesday night. Your cousin فهد is getting married. In the receiving line at the hall stand his grandfather, his father (your uncle بو فهد), فهد himself and his two brothers. After congratulating them you sit; later, as you leave, your uncle says to you: عقبالك، متى نفرح فيك؟ Write what you say to each man in the line, in order, with the replies you expect, and then your answer to your uncle and your goodbye. Mark who says each Arabic line.`,
            rubric: [
              "Congratulates every man in the line, including the brothers, with مبروك or ألف مبروك, and gives or expects الله يبارك فيك as the reply.",
              "Uses a fuller wish for the father and/or the groom (for example الله يتمم عليكم بخير, بالرفاه والبنين or the Prophetic بارك الله لك وبارك عليك وجمع بينكما في خير).",
              "Shows respect for the grandfather (greets him first in the line or with extra deference, as the family does).",
              "Answers عقبالك / متى نفرح فيك warmly and briefly with a dua (الله يسمع منك, إن شاء الله قريب، ادعوا لي), without a long explanation or irritation.",
              "Leaves correctly: congratulates again, thanks for the dinner if eaten, تامرون على شي؟ and the correct reply to في أمان الله or similar.",
            ],
            modelAnswer: md`1. To the grandfather first, with a kiss on the head as our family does. Me: مبروك يا يبه، الله يتمم عليكم بخير. Grandfather: الله يبارك فيك، عقبالك.
Me: الله يسمع منك.
2. To my uncle. Me: ألف مبروك يا بو فهد، الله يتمم عليكم بخير. Uncle: الله يبارك فيك، ما قصرت.
3. To فهد. Me: مبروك يا فهد، بارك الله لك وبارك عليك وجمع بينكما في خير. فهد: الله يبارك فيك، عقبالك. Me: إن شاء الله.
4. To each brother. Me: مبروك. Brother: الله يبارك فيك.
5. I sit, take coffee with the right hand and stay for dinner.
6. Leaving, to my uncle. Me: مبروك مرة ثانية يا بو فهد، الله يكثر خيركم. Uncle: عقبالك، متى نفرح فيك؟ Me (smiling): إن شاء الله قريب، ادعوا لي. Uncle: الله يوفقك. Me: تامرون على شي؟ Uncle: سلامتك، في أمان الله. Me: الله يحفظك.`,
            explanation: md`The line is a list of hands, and each gets its مبروك. The elder gets extra deference; the personal question gets a blessing, not a biography. How the grandfather is addressed (يبه، يدي or another word) varies between families: use yours.`,
            concepts: ["rj10.wedding", "rj10.family-elders"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "rj05-l01", note: "Weddings, births, a new house and a new job: the full set of congratulations." },
        { kind: "xref", to: "rj04-l01", note: "Going to the diwaniya and entering the room." },
        { kind: "xref", to: "rj04-l03", note: "Arabic coffee in detail: the dallah, the finjan, serving order and the signals." },
        { kind: "xref", to: "rj07-l01", note: "Elders: address and the acts of respect." },
        { kind: "sources", refs: ["rj10-r2", "rj10-r3", "rj10-r4", "rj10-r5"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj10-s2",
      title: "Friday lunch at البيت العود",
      dayInLife: true,
      context: md`Friday, 1 pm. You arrive at your grandparents' house for the weekly lunch. Your grandfather sits in the majlis with two of your uncles; your grandmother is in the next room with your aunts; cousins are coming and going.`,
      start: "a",
      concepts: ["rj10.family-elders", "rj10.diwaniya-visit"],
      nodes: {
        a: {
          md: md`You come in. A cousin your age meets you at the door with a joke. Your grandfather is twenty steps away. What do you do?`,
          choices: [
            { text: "A quick هلا to your cousin, then straight to your grandfather: السلام عليكم, kiss his head, شلونك يا يبه؟ عساك بخير.", score: 10, feedback: "The eldest first. Your cousin will not mind; your grandfather would.", next: "b" },
            { text: "Joke with your cousin for a few minutes, then go in.", score: 3, feedback: "Your grandfather saw you arrive and chat. The eldest should be greeted first.", next: "b" },
            { text: "Go in and greet your uncles first because they are nearer the door.", score: 5, feedback: "Close, but the order is the eldest first, unless your family's custom is to go round from the right.", next: "b" },
          ],
        },
        b: {
          md: md`Lunch is served on the سفرة. Everyone sits. Your grandfather has not started yet. You are hungry and the dish nearest you is your favourite.`,
          choices: [
            { text: "Wait for your grandfather to start, say بسم الله, and pass the dishes to him and your uncles first.", score: 10, feedback: "The elders are served and start first. Passing the dish is a visible courtesy.", next: "c" },
            { text: "Start, since the food is getting cold.", score: 1, feedback: "Starting before the eldest is one of the clearest signs of poor upbringing at a family table.", next: "c" },
            { text: "Wait, but say nothing and serve only yourself when he starts.", score: 6, feedback: "Waiting is right; serving the elders around you is the better half.", next: "c" },
          ],
        },
        c: {
          md: md`After lunch your aunt, who cooked, comes in. Your grandfather says to her: تسلم إيدچ. What do you say?`,
          choices: [
            { text: "تسلم إيدچ يا خالتي (or عمتي), الله يعطيچ العافية.", score: 10, feedback: "Thanks to the cook, in the Kuwaiti feminine form, with a blessing.", next: "d" },
            { text: "Thank you, it was great.", score: 3, feedback: "English thanks at the family table sounds distant. Use تسلم إيدچ.", next: "d" },
            { text: "Nothing; your grandfather already thanked her.", score: 2, feedback: "Each guest thanks the cook. It is a small act that people count.", next: "d" },
          ],
        },
        d: {
          md: md`Over tea, your uncle asks, in front of everyone: وشغلك؟ للحين بالوزارة؟ ما فكرت تطلع؟ (Your work? Still at the ministry? Haven't you thought of leaving?) You do not want to discuss your plans.`,
          choices: [
            { text: "Smile: الحمد لله، الأمور زينة، وإذا صار شي إنت أول من يدري يا عمي. Then ask after his own work or health.", score: 10, feedback: "Warm, respectful, gives nothing away, and turns the attention back to him." },
            { text: "Explain your plans in detail, because he is family.", score: 5, feedback: "Not wrong, but you may regret it at the next family lunch. A warm brief answer is enough." },
            { text: "Say: هذا شي خاص.", score: 1, feedback: "True, but said to an elder in front of the family it sounds like a rebuke." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj10-l02-q1",
      type: "mcq",
      prompt: md`In the wedding receiving line, the groom says to you: الله يبارك فيك، عقبالك. You are not married. Best reply?`,
      options: ["العفو", "الله يسمع منك", "وعليكم السلام", "الله يعافيك"],
      answer: 1,
      explanation: md`عقبالك is a blessing (may yours be next). Answer with a blessing: الله يسمع منك, or إن شاء الله.`,
      concepts: ["rj10.wedding"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj10-l02-q2",
      type: "multi",
      prompt: "At the diwaniya, which of these pairs are correct? (Select all that apply.)",
      options: [
        "To a man back from travel: الحمد لله على السلامة. He replies: الله يسلمك.",
        "To a man promoted: مبروك، تستاهل. He replies: الله يبارك فيك.",
        "About a man's son in hospital: ما يشوف شر. He replies: الشر ما يجيك.",
        "To a man who praises you: ما شاء الله عليك. You reply: العفو.",
        "Leaving: تامرون على شي؟ The host replies: سلامتك.",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Praise is answered with a blessing (الله يحفظك or الله يبارك فيك), not with العفو, which answers thanks.`,
      concepts: ["rj10.diwaniya-visit"],
      difficulty: 2,
    },
    {
      id: "rj10-l02-q3",
      type: "mcq",
      prompt: md`You have had two cups of Arabic coffee and do not want a third. What do you do?`,
      options: [
        "Put the cup on the floor beside you",
        "Hand the cup to the man next to you",
        "Gently shake the cup side to side as you hand it back to the server",
        "Keep holding the cup so he does not pour",
      ],
      answer: 2,
      explanation: md`هز الفنجان: shaking the cup gently says you have had enough. Hand it back to the server.`,
      concepts: ["rj10.diwaniya-visit"],
      difficulty: 1,
    },
    {
      id: "rj10-l02-q4",
      type: "order",
      prompt: "Order your first minutes at the Friday family lunch.",
      items: [
        "Greet the eldest (grandfather or grandmother) as the family does",
        "Greet your uncles and aunts",
        "Greet your cousins",
        "Wait for the eldest to sit and start eating",
        "Say بسم الله and pass dishes to the elders",
        "Thank the cook: تسلم إيدچ",
      ],
      explanation: md`Eldest first, then by generation; elders start first and are served first; the cook is thanked by everyone.`,
      concepts: ["rj10.family-elders"],
      difficulty: 1,
    },
    {
      id: "rj10-l02-q5",
      type: "decision",
      prompt: md`At the diwaniya بو فهد asks you to find out something at the ministry for him. You are not sure you can get the answer this week. What do you say?`,
      options: [
        { text: "أبشر يا بو فهد، بسأل، وإذا تأخر الرد أخبرك. Then actually ask, and update him either way.", score: 1, feedback: "You commit to what you can control (asking and reporting back), not to an outcome you cannot guarantee." },
        { text: "أبشر، خلاص انتهى الموضوع.", score: 0.3, feedback: "A full promise of a result you cannot guarantee. If it fails, the whole room heard you promise." },
        { text: "والله ما أدري، صعب.", score: 0.2, feedback: "A flat refusal to an elder's small request, in front of the room, reads as unwillingness." },
      ],
      explanation: md`أبشر is a commitment. Shape it around what you will do (ask, report back), and then do it.`,
      concepts: ["rj10.diwaniya-visit"],
      difficulty: 2,
    },
    {
      id: "rj10-l02-q6",
      type: "decision",
      prompt: md`Your grandmother asks you at lunch, in front of the family: متى نفرح فيك؟ Best answer?`,
      options: [
        { text: "Smile: إن شاء الله قريب يا يمه، ادعي لي.", score: 1, feedback: "Warm, brief, and it asks for her dua, which honours her. Use the word your family uses for grandmother." },
        { text: "Explain that you are focused on your career for now.", score: 0.4, feedback: "Not rude, but it turns a blessing into a debate." },
        { text: "Change the subject without answering.", score: 0.3, feedback: "Ignoring an elder's question is noticed. Answer briefly, then move on." },
      ],
      explanation: md`Elders' personal questions are affection. The answer is a smile, a short reply and a request for their dua.`,
      concepts: ["rj10.family-elders"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj10-l02-f1", front: "مبروك", back: "الله يبارك فيك", concepts: ["rj10.wedding"] },
    { id: "rj10-l02-f2", front: "To the groom's family", back: "مبروك، الله يتمم عليكم بخير", concepts: ["rj10.wedding"] },
    { id: "rj10-l02-f3", front: "عقبالك", back: "الله يسمع منك (or إن شاء الله)", concepts: ["rj10.wedding"] },
    { id: "rj10-l02-f4", front: "The Prophetic wedding congratulation", back: "بارك الله لك، وبارك عليك، وجمع بينكما في خير (Abu Dawud, al-Tirmidhi)", concepts: ["rj10.wedding"] },
    { id: "rj10-l02-f5", front: "الملچة", back: "The marriage contract gathering, often before the wedding night (also written الملكة).", concepts: ["rj10.wedding"] },
    { id: "rj10-l02-f6", front: "Enough coffee", back: "Shake the cup gently side to side (هز الفنجان) and hand it back to the server.", concepts: ["rj10.diwaniya-visit"] },
    { id: "rj10-l02-f7", front: "A man back from travel", back: "You: الحمد لله على السلامة. He: الله يسلمك.", concepts: ["rj10.diwaniya-visit"] },
    { id: "rj10-l02-f8", front: "Praise someone's son, car or house", back: "Add ما شاء الله or تبارك الله so the praise carries no envy.", concepts: ["rj10.diwaniya-visit"] },
    { id: "rj10-l02-f9", front: "البيت العود", back: "The family's senior house (often the grandparents'), where family gatherings such as Friday lunch happen.", concepts: ["rj10.family-elders"] },
    { id: "rj10-l02-f10", front: "Thanking the cook (a woman), Kuwaiti form", back: "تسلم إيدچ. Reply: الله يسلمك or بالعافية.", concepts: ["rj10.family-elders"] },
    { id: "rj10-l02-f11", front: "دايمة", back: "Said after a meal or coffee (may this generosity last). Common reply: دامت أيامك (varies by family).", concepts: ["rj10.family-elders"] },
    { id: "rj10-l02-f12", front: "متى نفرح فيك؟", back: "إن شاء الله قريب، ادعوا لي. A smile and a dua, never irritation.", concepts: ["rj10.family-elders"] },
  ],
};

export default lesson;
