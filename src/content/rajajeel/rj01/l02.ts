import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj01-l02",
  title: "What people notice: the small acts that read as respect",
  summary:
    "Kuwaitis judge a man's upbringing in the first minute of a gathering: did he greet first, stand for the elders, take a modest seat, serve others, sit properly, listen without interrupting and leave correctly. Learn the acts, the reason behind each, and the sequence for entering and leaving a room full of elders.",
  minutes: 40,
  objectives: [
    "You can list the acts people notice in a gathering and the value each expresses.",
    "You can enter, sit in and leave a room of elders in the correct sequence, with the right words at each step.",
    "You can recognise the places where custom varies (greeting order, kissing, coffee) and know to follow the host and the family.",
    "You can recover gracefully when you get one of them wrong.",
  ],
  concepts: [
    { id: "rj01.greet-first", name: "Greet first", description: "The one arriving, the younger, the one walking past and the smaller group greet first. Being greeted first by an elder you should have greeted is a small embarrassment people notice.", competency: "rj-values", related: ["rj01.respect-acts"] },
    { id: "rj01.respect-acts", name: "The visible acts of respect", description: "Standing when an elder enters, leaving him the better seat, serving him first, sitting without stretching your legs towards people, not interrupting, using the right hand, putting the phone away.", competency: "rj-values", related: ["rj01.greet-first", "rj01.values"] },
    { id: "rj01.follow-host", name: "Follow the host where custom varies", description: "Where families differ (greeting from the right or the eldest first, how elders are kissed, coffee details), watch the host and the men of the family and do what they do.", competency: "rj-values", related: ["rj01.respect-acts"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The acts, and why each one counts",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Nobody in a diwaniya will test your vocabulary. They will see, in the first minute, whether you greeted the room, stood for your uncle, took the seat by the door rather than the one at the top, and put your phone away. These acts are cheap, visible and decisive. Get them right and every conversation afterwards starts with goodwill; get them wrong and you spend the evening recovering.`,
        },
        {
          kind: "md",
          md: md`### The acts people notice

| Act | What to do | Value | Why it counts |
|---|---|---|---|
| Greeting first | Say السلام عليكم as you enter, before anyone greets you | احترام الكبير | The arriving person, the younger and the smaller group greet first (hadith in al-Bukhari). Being greeted first by an elder means you were slow. |
| Standing | Stand when an elder or a guest enters; stay standing until he sits | احترام الكبير، الكرم | It shows the newcomer that the room makes space for him. Staying seated says he does not count. |
| The modest seat | Do not take the صدر المجلس (the seats of honour, usually facing the entrance, at the head of the room); sit lower down or near the door, and move up only if the host insists | الحشمة | Taking the top seat claims a rank you have not been given. |
| Serving others | If you are among the younger men, offer to help serve coffee, water or food; serve elders and guests before yourself | الكرم | Serving is honourable, not demeaning. The young serve, the old are served. |
| Sitting properly | Do not stretch your legs with the soles of your feet towards anyone; do not sprawl or lean back with your feet up | الحشمة، احترام الكبير | Showing the soles of the feet to someone is an insult across the Arab world. |
| Not interrupting | Let elders finish; speak when addressed or when there is a natural pause; keep your voice lower than theirs | احترام الكبير | Interrupting an elder tells the room you think your view matters more than his years. |
| The right hand | Give and receive with the right hand: coffee cups, food, documents, gifts | Religious practice and custom | The left hand is not used to give or eat in Muslim custom. |
| The phone | Put it away or face down; step out to take a call | الحشمة | Scrolling in a majlis says you are not really there. |
| Leaving properly | Stand, take your leave of the host and the elders, use a leaving phrase; do not just slip out | احترام الكبير، الكرم | The host must be allowed to see you off. Leaving silently can read as offence. |`,
        },
        {
          kind: "flow",
          title: "Entering a room of elders",
          steps: [
            { label: "At the door", detail: "Shoes off if others have; phone away" },
            { label: "Greet the room", detail: "السلام عليكم, clearly, before anyone greets you" },
            { label: "Greet the host and elders", detail: "Handshake; for close elders, as the family does (head or nose)" },
            { label: "Go round", detail: "In the order the room follows (right to left, or eldest first)" },
            { label: "Take a modest seat", detail: "Not the صدر; near the door or lower down" },
            { label: "Settle", detail: "Answer the asking-after; accept coffee with the right hand" },
          ],
          caption: "When unsure of the order, watch the last person who came in, or follow the host's gesture.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where custom varies: confirm with an older relative",
          md: md`- **Greeting order.** Some families and diwaniyas go round from the right (following the Prophetic preference for the right), others start with the host or the eldest, wherever he sits. Both are seen. Ask your father what your family does, and in someone else's diwaniya, follow the host.
- **Kissing elders.** Kissing the head (حب الراس) of a father, grandfather or senior uncle is widespread. The nose greeting (الخشم) is more common in families of tribal (بدو) background and between men of similar standing; in many حضر families it is less used. Do not initiate a nose greeting with someone who does not offer it. Details are in rj02 and rj07.
- **Standing for whom.** Everyone stands for the very senior and for guests. Whether men stand for every newcomer, including younger ones, varies by diwaniya; standing when unsure is never wrong.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: entering, sitting and leaving",
      blocks: [
        {
          kind: "md",
          md: md`These pairs are the words that go with the acts. Most are short and fixed. Say them out loud until you do not have to think.

| When | They say | You reply | Note |
|---|---|---|---|
| You enter; the room answers you | وعليكم السلام | (You have already greeted; now go round) | Greet the room first, then individuals |
| The host welcomes you | حياك الله | الله يحييك | The most common welcome and reply |
| The host or an elder honours your arrival | نورت | النور نورك | Said to a visitor; return the light |
| An elder asks after you | شلونك؟ | بخير الحمد لله، شلونك إنت يا عمي؟ | Always return the question |
| An elder asks after your family | شلون الأهل؟ | بخير، يسلمون عليك | Do not name your wife or female relatives |
| You stand as an elder enters; he says | اقعد، اقعد | تفضل يا عمي | Stay standing until he sits |
| Evening greeting | مساء الخير | مساء النور | |
| You are leaving | تامرون على شي؟ (you say it) | سلامتك (the host) | The guest asks if they need anything before he goes |
| The host sees you off | في أمان الله | الله يحفظك | Also: في حفظ الله، مع السلامة |`,
        },
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Entering, sitting and leaving",
            pairs: [
              { say: "حياك الله", reply: "الله يحييك", note: "The standard welcome. Reply as you shake hands." },
              { say: "نورت", reply: "النور نورك", note: "Said to someone arriving. Never answer with a bare شكرا." },
              { say: "شلونك؟", reply: "بخير الحمد لله، شلونك إنت؟", note: "Return the question. With an elder add يا عمي or his kunya." },
              { say: "شلون الأهل؟", reply: "بخير، يسلمون عليك", note: "الأهل covers your household. Do not mention your wife by name." },
              { say: "شلون الوالد؟", reply: "بخير الحمد لله، يسلم عليك", note: "Say it even if your father did not literally send a greeting: it is the expected form." },
              { say: "اقعد، اقعد", reply: "تفضل يا عمي", note: "An elder telling you to sit as you stand for him. Stay standing until he has sat down." },
              { say: "مساء الخير", reply: "مساء النور", note: "The morning pair is صباح الخير and صباح النور." },
              { say: "عساك بخير؟", reply: "بخير الحمد لله، الله يسلمك", note: "A warm asking-after from an elder. Answer and, with an elder, return it: وإنت عساك بخير." },
              { say: "تامرون على شي؟", reply: "سلامتك", note: "Here the roles flip: you say it as you leave; the host replies. Practise both sides." },
              { say: "في أمان الله", reply: "الله يحفظك", note: "Also: في حفظ الله، مع السلامة." },
            ],
          },
          caption: "Drill both sides: be the host for one round, the guest for the next.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one entry apart: your uncle's diwaniya on a Thursday night",
          given: md`You arrive at your paternal uncle's diwaniya. Eight men are seated: your uncle (the host) at the top of the room, two older men beside him, four men your age and an older cousin near the door. Coffee is being served by one of your cousins.`,
          steps: [
            { md: md`**At the door.** Phone into your pocket. If shoes are left at the entrance, leave yours too.` },
            { md: md`**Greet the room.** A clear السلام عليكم as you step in. The room answers وعليكم السلام. Several men begin to stand.` },
            { md: md`**Go to the host first if he is the eldest, or follow the room's order.** Your uncle is host and among the eldest: go to him, shake hands and, if that is what your family does, kiss his head. He says حياك الله، نورت. You reply الله يحييك، النور نورك يا عمي.` },
            { md: md`**Greet the two elders beside him.** Handshake, eye contact, هلا يا عمي or their kunya if you know it. They ask شلونك؟ شلون الوالد؟ You answer and return the question.` },
            { md: md`**Then the rest, in order.** Shake hands with each man in turn as the room goes (from the right in many diwaniyas). A short هلا or هلا والله is enough for men your age.` },
            { md: md`**Sit.** Take a place lower down, not next to your uncle unless he waves you there. If he does, accept: refusing the host twice becomes awkward.` },
            { md: md`**Serve.** Your cousin is serving coffee. Offer: "عطني أساعدك". If he refuses, accept the cup with the right hand.` },
            { md: md`**Sit well.** Legs folded or feet on the floor, not stretched towards anyone. Listen first. Speak when spoken to or when the topic naturally invites you.` },
          ],
          result: md`What the room saw in the first two minutes: greeted first, honoured the host, asked after the elders, took a modest seat, offered to serve. That earns more than anything you say later in the evening.`,
        },
        { kind: "scenario", scenario: "rj01-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: occasions, the office, and getting it wrong",
      blocks: [
        {
          kind: "md",
          md: md`### The same acts in other settings

| Setting | What people notice |
|---|---|
| Family lunch at your grandmother's | Greeting her first and kissing her head or hand as your family does; letting the elders start eating; serving them; not leaving the moment you finish |
| A wedding hall (men's side) | Greeting the groom's father and close family first; standing in the receiving line if you are family; not sitting through the arrival of elders |
| A condolence (عزاء) | Entering quietly, greeting the family with the condolence formula (rj05), sitting briefly, no phones, no laughter |
| The ministry | Standing when a senior enters a meeting room; letting him sit first; not interrupting him; greeting the office manager and the secretary too, not only the official |
| A WhatsApp group of the family | Replying to an elder's greeting or blessing in the group; not posting jokes in a thread about an illness or a death |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong, and how to recover",
          md: md`- **The elder greets you first.** It happens. Reply fully and warmly, stand, go to him: وعليكم السلام ورحمة الله وبركاته، هلا يا عمي. A warm recovery is remembered more than the slip.
- **You took the wrong seat.** If you realise you are in a seat of honour and an elder arrives, stand and offer it: تفضل يا عمي. Do not wait to be asked.
- **You forgot to stand.** Stand as soon as you notice, even mid-greeting.
- **You are on your phone when someone greets you.** Put it down completely, then reply. Replying while still looking at the screen is worse than the delay.
- **Leaving without the host seeing.** Go back, or call or message the same evening: السموحة، طلعت وما سلمت عليك.`,
        },
        {
          kind: "checklist",
          title: "Before you walk into a gathering",
          items: [
            "Phone on silent and in the pocket.",
            "I will greet the room first, out loud.",
            "I know who the host is and who the eldest are.",
            "I will watch the order the room uses before I go round.",
            "I will take a modest seat and move up only if invited.",
            "I will offer to serve if I am among the younger men.",
            "I have a leaving line ready: تامرون على شي؟",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj01-l02-p1",
            type: "short",
            prompt: md`You arrive late, at about 9 pm, at a family gathering in your maternal uncle's house. Your grandfather is seated at the top of the majlis; your uncle (the host) is beside him; about ten other men are present, some older, some your age. Write, in order, what you do and what you say from the door until you are seated with coffee, and the exact words you will use when you leave an hour later. Mark each Arabic line with who says it.`,
            rubric: [
              "Greets the room first with السلام عليكم on entering, before going round.",
              "Goes first to the grandfather (eldest) and the host, with appropriate words (حياك الله and الله يحييك exchanged, asking after each other) and the family's way of honouring the grandfather (for example kissing his head), noting it follows family custom.",
              "Goes round the rest in an order the room follows, with brief greetings to peers.",
              "Takes a modest seat, offers to help serve, accepts coffee with the right hand.",
              "Briefly acknowledges arriving late (for example السموحة تأخرت) without a long excuse.",
              "Leaves correctly: stands, takes leave of grandfather and host, uses تامرون على شي؟ and replies correctly to في أمان الله or similar.",
            ],
            modelAnswer: md`1. At the door: phone in pocket, shoes where the others left theirs.
2. Me, to the room: السلام عليكم. Room: وعليكم السلام.
3. To my grandfather first: I kiss his head, as we do in our family. Grandfather: هلا والله، حياك الله. Me: الله يحييك، شلونك؟ عساك بخير. (I use the word my family uses for grandfather.) Grandfather: بخير الحمد لله.
4. To my uncle, the host: Me: السموحة يا خالي، تأخرت عليكم. Uncle: حياك الله، نورت. Me: النور نورك.
5. Then round the room from the right: a handshake and هلا to each man; with older men, هلا يا عمي and a short شلونك.
6. I sit near the door, not at the top. When the coffee comes: Me (to the cousin serving): عطني أساعدك. If he declines, I take the cup with my right hand: تسلم.
7. Leaving: I stand, go to my grandfather and my uncle. Me: تامرون على شي؟ Uncle: سلامتك. Uncle: في أمان الله. Me: الله يحفظك. I take leave of my grandfather the way I greeted him.`,
            explanation: md`The order matters as much as the words: room, eldest, host, the rest; modest seat; serve; leave through the same people you greeted. The late arrival is acknowledged once and briefly. How a grandfather is addressed differs between families; use the word yours uses.`,
            concepts: ["rj01.greet-first", "rj01.respect-acts", "rj01.follow-host"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj01-r1", "rj01-r2"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj01-s1",
      title: "The full majlis at your uncle's",
      dayInLife: true,
      context: md`It is Thursday night. You walk into your uncle's diwaniya. It is full: your uncle at the top, several elders, a dozen men of different ages. You know about half of them.`,
      start: "a",
      concepts: ["rj01.greet-first", "rj01.respect-acts", "rj01.follow-host"],
      nodes: {
        a: {
          md: md`You step through the door. What do you do first?`,
          choices: [
            { text: "Say السلام عليكم clearly to the whole room.", score: 10, feedback: "Right. The arriving person greets first, and the room is greeted before individuals.", next: "b" },
            { text: "Walk straight to your uncle and shake his hand.", score: 5, feedback: "You honoured the host, but the room heard nothing from you. Greet the room first, then go to him.", next: "b" },
            { text: "Wait by the door for someone to notice you.", score: 1, feedback: "Waiting makes the room greet you first. That is a reversal people notice.", next: "b" },
          ],
        },
        b: {
          md: md`The room replies and men start to stand. Your uncle is at the top. An old man you do not know sits on the right of the door.`,
          choices: [
            { text: "Shake hands with the old man on the right first, then continue round the room, as the man who arrived before you just did.", score: 10, feedback: "You followed the order the room uses. When in doubt, copy the last person who entered.", next: "c" },
            { text: "Walk past everyone to your uncle, then come back round.", score: 7, feedback: "Acceptable in many diwaniyas (host or eldest first), but crossing the room past standing elders is clumsy if the room goes round from the right. Watch first.", next: "c" },
            { text: "Wave to the room and sit down.", score: 0, feedback: "Men stood for you. Sitting without shaking hands reads as arrogance or ignorance.", next: "c" },
          ],
        },
        c: {
          md: md`You reach your uncle. He says حياك الله، نورت and gestures to the empty seat beside him at the top.`,
          choices: [
            { text: "Reply الله يحييك، النور نورك, and sit lower down. If he insists, take the seat.", score: 10, feedback: "Modesty first, then obedience to the host. Refusing a second insistence would be awkward.", next: "d" },
            { text: "Thank him and take the seat at once.", score: 6, feedback: "Not wrong, since the host offered, but a moment of modesty is the better form.", next: "d" },
            { text: "Say شكرا and sit by the door without replying to his welcome.", score: 3, feedback: "The modest seat is good; ignoring his welcome is not. Every welcome gets its reply.", next: "d" },
          ],
        },
        d: {
          md: md`Twenty minutes later, a very senior relative enters. You are seated with your legs stretched out in front of you and your phone in your hand.`,
          choices: [
            { text: "Put the phone away, stand at once, and greet him as he comes round; sit only after he sits.", score: 10, feedback: "Phone away and standing are the two things everyone sees. You recovered fully." },
            { text: "Pull your legs in and stay seated, since many people are already standing.", score: 2, feedback: "Staying seated while others stand for a senior relative is noticed, and the legs were already seen." },
            { text: "Stand but keep holding the phone.", score: 5, feedback: "Half the gesture. A phone in hand while greeting an elder says he has only part of your attention." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj01-l02-q1",
      type: "mcq",
      prompt: md`According to the hadith in al-Bukhari, who greets first?`,
      options: [
        "The elder greets the younger, to put him at ease",
        "The younger greets the elder, the one walking greets the one seated, and the smaller group greets the larger",
        "Whoever sees the other first",
        "The host always greets the guest first",
      ],
      answer: 1,
      explanation: md`«يُسَلِّمُ الصَّغِيرُ عَلَى الكَبِيرِ، وَالمَارُّ عَلَى القَاعِدِ، وَالقَلِيلُ عَلَى الكَثِيرِ». So the person entering a diwaniya greets the seated room.`,
      concepts: ["rj01.greet-first"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj01-l02-q2",
      type: "order",
      prompt: "Order the steps of entering a room of elders.",
      items: ["Phone away at the door", "السلام عليكم to the whole room", "Greet the host and the elders", "Go round the rest in the room's order", "Take a modest seat", "Accept coffee with the right hand"],
      explanation: md`Room first, then the most senior, then the rest, then a modest seat. The phone goes away before any of it.`,
      concepts: ["rj01.respect-acts", "rj01.greet-first"],
      difficulty: 1,
    },
    {
      id: "rj01-l02-q3",
      type: "decision",
      prompt: md`You stand as your grandfather's friend enters. He waves at you and says: اقعد، اقعد. What do you do?`,
      options: [
        { text: "Say تفضل يا عمي and stay standing until he has sat down.", score: 1, feedback: "Right. His اقعد is courtesy; your standing until he sits is respect." },
        { text: "Sit down immediately, since he told you to.", score: 0.3, feedback: "Literal obedience misses the point. Remain standing until he sits." },
        { text: "Keep standing and say nothing.", score: 0.5, feedback: "Right action, but his words deserve a reply." },
      ],
      explanation: md`"Sit, sit" from an elder is a courtesy, not an instruction. The respectful response is to wait until he is seated.`,
      concepts: ["rj01.respect-acts"],
      difficulty: 2,
    },
    {
      id: "rj01-l02-q4",
      type: "multi",
      prompt: "Which of these will be noticed as poor manners in a Kuwaiti majlis? (Select all that apply.)",
      options: [
        "Sitting with the soles of your feet towards an elder",
        "Handing the coffee cup back with your left hand",
        "Taking the seat at the head of the room without being invited",
        "Offering to help the young man serving coffee",
        "Leaving without taking leave of the host",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Offering to serve is good manners, especially for a younger man. The others signal disrespect or ignorance of the code.`,
      concepts: ["rj01.respect-acts"],
      difficulty: 1,
    },
    {
      id: "rj01-l02-q5",
      type: "decision",
      prompt: md`In someone else's diwaniya you are unsure whether to go round from the right or to start with the eldest. What is the best approach?`,
      options: [
        { text: "Watch the order the host or the last man who entered used, and follow it.", score: 1, feedback: "Following the house is always safe where custom varies." },
        { text: "Always go from the right; it is the only correct way.", score: 0.4, feedback: "Many diwaniyas do go from the right, but others start with the host or the eldest. There is no single rule." },
        { text: "Greet only the host and sit down to avoid getting it wrong.", score: 0.1, feedback: "Skipping the round is a much bigger mistake than the wrong order." },
      ],
      explanation: md`Where custom varies, the host's house sets the rule. Observation for five seconds solves it.`,
      concepts: ["rj01.follow-host"],
      difficulty: 2,
    },
    {
      id: "rj01-l02-q6",
      type: "mcq",
      prompt: md`As you leave a diwaniya you say تامرون على شي؟ What is the usual reply from the host?`,
      options: ["العفو", "سلامتك", "وعليكم السلام", "الله يعافيك"],
      answer: 1,
      explanation: md`سلامتك: "only your safety", meaning nothing is needed. Then usually في أمان الله, to which you reply الله يحفظك.`,
      concepts: ["rj01.respect-acts"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj01-l02-f1", front: "Who greets first?", back: "The younger, the one arriving or passing, the smaller group (al-Bukhari).", concepts: ["rj01.greet-first"] },
    { id: "rj01-l02-f2", front: "حياك الله", back: "الله يحييك", concepts: ["rj01.respect-acts"] },
    { id: "rj01-l02-f3", front: "نورت", back: "النور نورك", concepts: ["rj01.respect-acts"] },
    { id: "rj01-l02-f4", front: "شلون الأهل؟", back: "بخير، يسلمون عليك (do not name your wife)", concepts: ["rj01.respect-acts"] },
    { id: "rj01-l02-f5", front: "An elder says اقعد، اقعد as you stand for him", back: "تفضل يا عمي, and stay standing until he sits.", concepts: ["rj01.respect-acts"] },
    { id: "rj01-l02-f6", front: "صدر المجلس", back: "The seats of honour at the head of the room, for elders and guests. Do not take them uninvited.", concepts: ["rj01.respect-acts"] },
    { id: "rj01-l02-f7", front: "تامرون على شي؟", back: "Said by the guest when leaving. Host replies: سلامتك.", concepts: ["rj01.respect-acts"] },
    { id: "rj01-l02-f8", front: "في أمان الله", back: "الله يحفظك (also: في حفظ الله، مع السلامة)", concepts: ["rj01.respect-acts"] },
    { id: "rj01-l02-f9", front: "Greeting order varies: what do you do?", back: "Follow the host and the last man who entered: from the right, or eldest first.", concepts: ["rj01.follow-host"] },
    { id: "rj01-l02-f10", front: "The two acts everyone sees when an elder enters", back: "You stand, and your phone disappears.", concepts: ["rj01.respect-acts"] },
  ],
};

export default lesson;
