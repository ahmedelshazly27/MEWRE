import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj02-l04",
  title: "Greeting a room, an office and a phone: order, groups and WhatsApp",
  summary:
    "Who greets first, in what order you go round a room (from the right, or the eldest first, depending on the house), how one man can answer for a group, how to greet your way through a ministry office from the secretary to the وكيل, and how greetings work on the phone and on WhatsApp, where a request without a greeting reads as an order.",
  minutes: 40,
  objectives: [
    "You can state who greets first and why, and apply it on entering a room, passing a group and joining a meeting.",
    "You can go round a room in the order the house follows, and know what to do when unsure.",
    "You can greet your way through a government office: secretary, office manager, then the official.",
    "You can open and answer phone calls and WhatsApp messages with the right greeting before any request.",
  ],
  concepts: [
    { id: "rj02.who-first", name: "Who greets first", description: "The one arriving, the one walking past, the younger and the smaller group greet first (hadith in al-Bukhari and Muslim). In a group, one person's greeting or reply can stand for all.", competency: "rj-greetings", related: ["rj02.room-order", "rj02.salam-reply"] },
    { id: "rj02.room-order", name: "The order round the room", description: "Greet the room as a whole, then go round: many houses start from the right (التيامن), others with the host or the eldest. Follow the house; when unsure, copy the last man who came in.", competency: "rj-greetings", related: ["rj02.who-first"] },
    { id: "rj02.office-greeting", name: "Greeting through an office", description: "In a ministry or company office, greet the secretary and the office manager as well as the official, with titles; the people at the door decide how easily you reach the person inside.", competency: "rj-greetings", related: ["rj02.who-first", "rj02.written-greeting"] },
    { id: "rj02.written-greeting", name: "Greeting on the phone and WhatsApp", description: "Open every call or message with a greeting (السلام عليكم، صباح الخير) and the person's title or kunya before the request; answer greetings in groups, especially an elder's; a bare request reads as an order.", competency: "rj-greetings", related: ["rj02.office-greeting"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Who first, in what order, and for whom",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You spend your days moving between rooms full of people with different ranks: a meeting with a director and contractors, a diwaniya with your uncles, an office where a secretary guards a وكيل. In each, the order of your greetings says whom you recognise. And much of your work now happens on WhatsApp, where a message to a senior that starts with the request and not the greeting reads, in Kuwait, as an instruction.`,
        },
        {
          kind: "md",
          md: md`### Who greets first

Kuwaiti custom follows the hadith. Two narrations, both in the major collections:

- «يُسَلِّمُ الرَّاكِبُ عَلَى المَاشِي، وَالمَاشِي عَلَى القَاعِدِ، وَالقَلِيلُ عَلَى الكَثِيرِ» (al-Bukhari and Muslim)
- «يُسَلِّمُ الصَّغِيرُ عَلَى الكَبِيرِ، وَالمَارُّ عَلَى القَاعِدِ، وَالقَلِيلُ عَلَى الكَثِيرِ» (al-Bukhari)

In modern terms:

| Situation | Who greets first |
|---|---|
| You enter a diwaniya or a meeting room | You, to the seated room |
| You walk past men sitting outside a mosque or a house | You |
| You (one or two) meet a larger group | You |
| You meet an elder | You, the younger |
| You drive up to men standing (the modern "rider") | You |

If the other man greets first anyway, there is no harm: reply fully and warmly. The rule tells you to be **first**, not to wait.

### One for all

A narration in Sunan Abi Dawud states that when a group passes, it is enough for one of them to greet, and when a seated group is greeted, it is enough for one of them to reply. That is why, when you greet a full diwaniya, a few voices answer for the room. But **individual greetings follow**: you still go round and shake hands.

### The order round the room

After greeting the room as a whole, you go round. Two practices are both common:

1. **From the right.** Following the Prophetic preference for starting with the right (التيامن), which is also why coffee is usually served from the right. You start with the man on your right as you enter and continue round.
2. **The host or the eldest first.** You go to the host or the most senior man wherever he sits, then round the rest.

Many houses combine them: the very senior man first, then from the right. **The house decides.** If you do not know, watch for five seconds: how did the last man who came in do it? Do that.`,
        },
        {
          kind: "flow",
          title: "Entering an office at the ministry to see a senior official",
          steps: [
            { label: "Outer office", detail: "السلام عليكم، صباح الخير to the secretary or office staff" },
            { label: "Office manager", detail: "His name or kunya; your request, politely" },
            { label: "Waiting", detail: "Seated, phone silent; greet others who come in" },
            { label: "Inner office", detail: "السلام عليكم on the threshold; wait for his gesture" },
            { label: "The official", detail: "Handshake if offered; title (طال عمرك، يا بو فلان، or his formal title)" },
            { label: "Leaving", detail: "Take leave of him, then thank the office manager on the way out" },
          ],
          caption: "The people at the door are not a hurdle to get past; they are part of the visit.",
        },
        {
          kind: "md",
          md: md`### Phone and WhatsApp

| When | They say or write | You reply or write | Note |
|---|---|---|---|
| You call anyone | (they answer) هلا، or نعم، or ألو | السلام عليكم، هلا بو فلان، شلونك؟ | Greet before the request, even in a hurry |
| Someone calls you | السلام عليكم | وعليكم السلام، هلا والله بفلان | Use his name or kunya if you know the number |
| You message a senior | | السلام عليكم، صباح الخير طال عمرك (or his title). Then the request, then a closing thanks | The greeting is the first line, not an afterthought |
| An elder greets the family group | صباح الخير، or جمعة مباركة, or a blessing | Reply in the group: صباح النور يا عمي | Silence from the younger men is noticed |
| Replying late | | السموحة على التأخير، وعليكم السلام | Return the greeting even late |
| Voice notes | | Short and only to people who use them with you | Many seniors prefer text; follow their lead |

The phrase **طال عمرك** ("may your life be long") is a respectful way to address a senior official, a sheikh or an elder, and is very common in Kuwait. Titles and rank are covered fully in rj07; here, use it in greetings to anyone clearly senior to you.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check locally",
          md: md`- **The order round the room** in diwaniyas you visit regularly: from the right, or the senior man first. Ask the host's son or a regular.
- **جمعة مباركة in family groups.** Widely sent; some people regard it as an innovation and prefer not to use it. Reply politely if an elder sends it (for example علينا وعليك), and follow your family's practice when sending.
- **How a particular official likes to be addressed** (طال عمرك، his kunya, or his formal title such as الأستاذ or المهندس). Ask his office manager or a colleague who knows him.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the room, the office and the phone",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Rooms, offices, phone and WhatsApp",
            pairs: [
              { say: "(you enter a full diwaniya)", reply: "السلام عليكم", note: "You arrived, so you greet first. Then go round." },
              { say: "(you walk past men sitting outside the mosque)", reply: "السلام عليكم", note: "The one walking greets the one seated." },
              { say: "السلام عليكم (a group of men greets you)", reply: "وعليكم السلام ورحمة الله", note: "One reply can stand for your whole group." },
              { say: "(the outer office of a وكيل, the secretary looks up)", reply: "السلام عليكم، صباح الخير", note: "Greet the office before asking for anyone." },
              { say: "صباح الخير (the office manager)", reply: "صباح النور يا بو فلان، شلونك؟", note: "Use his kunya if you know it." },
              { say: "تفضل (the official, from his desk)", reply: "السلام عليكم، صباح الخير طال عمرك", note: "Wait for the gesture before you sit." },
              { say: "هلا (he answers your call)", reply: "السلام عليكم، هلا بو فلان، شلونك؟", note: "Greeting before the request, always." },
              { say: "السلام عليكم (a call from your uncle)", reply: "وعليكم السلام، هلا والله يا عمي", note: "Name him: it shows you saved his number and his place." },
              { say: "صباح الخير (an elder, in the family WhatsApp group)", reply: "صباح النور يا عمي", note: "Reply in the group; silence is noticed." },
              { say: "السلام عليكم (a message you saw two hours late)", reply: "وعليكم السلام، السموحة على التأخير", note: "Return the greeting even if late." },
            ],
          },
          caption: "The physical moments in brackets have no words said to you: practise saying your line first.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one WhatsApp message apart: asking a director for a meeting",
          given: md`You need 20 minutes with a director in another sector of the ministry, whom you have met once at a workshop. Your first draft: "Can we meet Sunday to discuss the grid connection study? Thanks."`,
          steps: [
            { md: md`**Open with the greeting.** السلام عليكم، صباح الخير. On its own line.` },
            { md: md`**Address him.** طال عمرك, or his title and name (مهندس فلان). If you know his kunya and he used it with you, بو فلان is warmer.` },
            { md: md`**Say who you are, briefly.** معاك فلان من مشاريع الطاقة المتجددة، تشرفت فيك في الورشة الأسبوع اللي طاف. (He met you once; remind him without making him guess.)` },
            { md: md`**Then the request, softened.** إذا يناسبك، ودي آخذ من وقتك عشرين دقيقة يوم الأحد بخصوص دراسة الربط على الشبكة.` },
            { md: md`**Close with thanks and a blessing.** وشكرا، الله يعطيك العافية. (يعطيك العافية and its reply are in rj03.)` },
          ],
          result: md`The full message:

السلام عليكم، صباح الخير طال عمرك.
معاك فلان من مشاريع الطاقة المتجددة، تشرفت فيك في الورشة الأسبوع اللي طاف.
إذا يناسبك، ودي آخذ من وقتك عشرين دقيقة يوم الأحد بخصوص دراسة الربط على الشبكة.
وشكرا، الله يعطيك العافية.

Four lines instead of one. The request is identical; the greeting, the address and the closing turn an instruction into a courteous ask from a colleague who knows how things are done.`,
        },
        { kind: "scenario", scenario: "rj02-s2" },
      ],
    },
    {
      layer: "field",
      title: "In real life: meetings, mosques and groups",
      blocks: [
        {
          kind: "md",
          md: md`### The order in common settings

| Setting | Order |
|---|---|
| Diwaniya | Room, then the host or the eldest, or from the right, as the house does |
| Meeting room at the ministry | Room, then the most senior (chair, director), then round; external visitors (contractors, consultants) are greeted too |
| After Friday prayer | Greet those next to you; elders you know, first |
| Wedding hall (men's side) | The groom's father and close family in the receiving line first, then the room |
| A table at a restaurant where you know someone | Go to the table, greet the group, the eldest or the person you know first; do not hold them long |
| Passing someone's diwaniya where men sit outside | السلام عليكم as you pass; stop briefly if they call you in, and accept or decline politely |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Going straight to the person you came for.** Skipping the secretary, the office manager or the room. They notice, and they remember.
- **Crossing the room past standing elders** to reach a friend. Go in the room's order.
- **The request without a greeting** on WhatsApp or the phone. Even "urgent" messages start with السلام عليكم.
- **Reading an elder's greeting in the family group and not replying.** It takes three seconds.
- **Waiting to be greeted** because you feel shy or junior. Junior is exactly why you should greet first.`,
        },
        {
          kind: "checklist",
          title: "Greeting order, on one card",
          items: [
            "I arrive, I pass, I am younger, or we are fewer: I greet first.",
            "Room first, then individuals.",
            "The house decides the order: from the right, or the eldest first. If unsure, copy the last man who came in.",
            "Offices: the secretary and the office manager before the official.",
            "Calls and messages: greeting, address, then the request, then thanks.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj02-l04-p1",
            type: "short",
            prompt: md`You must deliver a document by hand to the office of a وكيل مساعد (assistant undersecretary) whom you have never met. The office manager has told you on the phone to come at 10 am. Write what you say from the outer office until you leave, marking who speaks, and the WhatsApp message you send the office manager afterwards.`,
            rubric: [
              "Greets the outer office (السلام عليكم، صباح الخير) before asking for anyone.",
              "Greets the office manager by name or kunya, reminds him of the call, and lets him lead.",
              "On entering, greets the official first with السلام عليكم and a respectful address (طال عمرك or his title), waits for his gesture before sitting.",
              "Keeps the visit brief and takes leave properly, then thanks the office manager on the way out.",
              "The WhatsApp message opens with a greeting and address, thanks him, and closes with a blessing; no bare request.",
            ],
            modelAnswer: md`Me (to the outer office): السلام عليكم، صباح الخير. Staff: وعليكم السلام.
Me (to the office manager): صباح الخير يا بو فلان، أنا فلان، كلمتك أمس بخصوص الكتاب. Office manager: هلا، حياك الله، تفضل استريح. Me: الله يحييك.
(He shows me in.) Me (at the door): السلام عليكم، صباح الخير طال عمرك. Official: وعليكم السلام، حياك الله. Me: الله يحييك. (I wait until he gestures to sit.)
I hand over the document, explain it in two sentences, and answer his questions.
Leaving: Me: ما نطول عليك طال عمرك، تامر على شي؟ Official: سلامتك. Me: في أمان الله. (On the way out, to the office manager): مشكور يا بو فلان، ما قصرت.
WhatsApp afterwards: السلام عليكم، صباح الخير يا بو فلان. مشكور على ترتيب الموعد اليوم، ما قصرت. الله يعطيك العافية.`,
            explanation: md`The office is greeted as a whole, then the gatekeeper, then the official. The visit ends where it began, with the office manager. The follow-up message keeps the relationship: you will need him again. Thanks and their replies (مشكور، ما قصرت) are in rj03.`,
            concepts: ["rj02.office-greeting", "rj02.who-first", "rj02.written-greeting"],
            difficulty: 3,
          },
        },
        { kind: "sources", refs: ["rj02-r2", "rj02-r4"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj02-s2",
      title: "The meeting room at the ministry",
      dayInLife: true,
      context: md`You arrive two minutes early for a project meeting chaired by the sector's assistant undersecretary. Already in the room: the chair, your director, two engineers from the contractor, and a female colleague from the legal department.`,
      start: "a",
      concepts: ["rj02.who-first", "rj02.room-order", "rj02.office-greeting", "rj02.greeting-women"],
      nodes: {
        a: {
          md: md`You open the door. The room is talking. What do you do?`,
          choices: [
            { text: "Say السلام عليكم، صباح الخير to the room, clearly, from the door.", score: 10, feedback: "You arrived: you greet first, and the room before individuals.", next: "b" },
            { text: "Slip in quietly so as not to interrupt, and sit.", score: 2, feedback: "A silent entry into a room with your chair and director in it is noticed.", next: "b" },
          ],
        },
        b: {
          md: md`The chair looks up and says: وعليكم السلام، هلا، حياك الله. Whom do you go to first?`,
          choices: [
            { text: "The chair: a handshake if he offers, الله يحييك طال عمرك. Then your director, then the contractor's engineers, then a verbal greeting to your colleague.", score: 10, feedback: "Seniority first, external visitors included, everyone greeted.", next: "c" },
            { text: "Your director first, since he is your boss.", score: 5, feedback: "The chair outranks him and has just welcomed you. Answer him first.", next: "c" },
            { text: "The contractor's engineers, since they are guests.", score: 3, feedback: "They should be greeted, but not before the chair who spoke to you.", next: "c" },
          ],
        },
        c: {
          md: md`Your colleague from legal says: صباح الخير.`,
          choices: [
            { text: "صباح النور أستاذة، شلونج؟", score: 10, feedback: "Words, title, feminine ending. Complete." },
            { text: "Hold out your hand and say صباح النور.", score: 4, feedback: "Let her lead on any handshake." },
            { text: "Nod without speaking.", score: 2, feedback: "A spoken greeting deserves a spoken reply." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj02-l04-q1",
      type: "multi",
      prompt: "In which of these situations should you greet first? (Select all that apply.)",
      options: [
        "You enter a diwaniya where men are seated",
        "You walk past three men sitting outside a mosque",
        "An elder walks into the room where you are seated",
        "You and a friend meet a group of eight men",
      ],
      answer: [0, 1, 3],
      explanation: md`The one arriving, the one walking past and the smaller group greet first. When the elder enters your room, he is the one arriving; but stand, and if he does not greet first, greet him: being first is never wrong.`,
      concepts: ["rj02.who-first"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj02-l04-q2",
      type: "decision",
      prompt: md`You enter a diwaniya you have never visited. You do not know whether they go round from the right or start with the eldest. Best approach?`,
      options: [
        { text: "Greet the room, then watch how the last arrival went round, and do the same.", score: 1, feedback: "The house decides; observation solves it." },
        { text: "Always go from the right; it is the only correct way.", score: 0.4, feedback: "Common, but not universal. Many houses start with the host or the eldest." },
        { text: "Greet the room and sit without going round, to avoid a mistake.", score: 0.1, feedback: "Skipping the round is a bigger mistake than the wrong order." },
      ],
      explanation: md`Both orders are common. Follow the house; copy the last man who came in.`,
      concepts: ["rj02.room-order"],
      difficulty: 1,
    },
    {
      id: "rj02-l04-q3",
      type: "mcq",
      prompt: md`You greet a full diwaniya with السلام عليكم and only three men answer. What does that mean?`,
      options: [
        "The others are offended",
        "One or a few replying can stand for the group; you still go round and greet individuals",
        "You must repeat the salam until everyone answers",
        "You greeted too quietly and should leave",
      ],
      answer: 1,
      explanation: md`A narration in Abi Dawud: it is enough for one of a seated group to reply. Individual handshakes follow.`,
      concepts: ["rj02.who-first"],
      difficulty: 1,
    },
    {
      id: "rj02-l04-q4",
      type: "order",
      prompt: "Order a WhatsApp message to a senior official you have met once.",
      items: ["السلام عليكم، صباح الخير", "Address: طال عمرك, or his title", "Who you are, in one line", "The request, softened (إذا يناسبك)", "Thanks and a blessing"],
      explanation: md`Greeting, address, identity, request, thanks. The request is the fourth line, not the first.`,
      concepts: ["rj02.written-greeting"],
      difficulty: 1,
    },
    {
      id: "rj02-l04-q5",
      type: "decision",
      prompt: md`You arrive at a وكيل's office. The secretary is on the phone; the office manager is at his desk. What do you do first?`,
      options: [
        { text: "السلام عليكم to the office, then go to the office manager: صباح الخير يا بو فلان.", score: 1, feedback: "The office first, then the gatekeeper." },
        { text: "Knock on the وكيل's door directly; you have an appointment.", score: 0, feedback: "Bypassing the office manager is a classic mistake. He controls the door." },
        { text: "Wait silently until someone notices you.", score: 0.2, feedback: "You arrived: greet first." },
      ],
      explanation: md`In a government office, the people at the door are part of the visit. Greet them, use their names, and thank them on the way out.`,
      concepts: ["rj02.office-greeting"],
      difficulty: 2,
    },
    {
      id: "rj02-l04-q6",
      type: "mcq",
      prompt: md`Why is coffee in a diwaniya usually served starting from the right, and why do many people go round the room the same way?`,
      options: [
        "Because the host sits on the left",
        "Because of the Prophetic preference for starting with the right (التيامن)",
        "Because it is faster",
        "It is a recent custom from hotels",
      ],
      answer: 1,
      explanation: md`التيامن, the preference for starting with the right, shapes both the coffee round and, in many houses, the greeting round. Other houses start with the host or the eldest.`,
      concepts: ["rj02.room-order"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj02-l04-f1", front: "Who greets first?", back: "The one arriving or passing, the rider (or driver), the younger, the smaller group.", concepts: ["rj02.who-first"] },
    { id: "rj02-l04-f2", front: "One reply for a group", back: "One man's greeting or reply can stand for the group (Abi Dawud); individual greetings still follow.", concepts: ["rj02.who-first"] },
    { id: "rj02-l04-f3", front: "The two common orders round a room", back: "From the right (التيامن), or the host or eldest first. The house decides.", concepts: ["rj02.room-order"] },
    { id: "rj02-l04-f4", front: "Unsure of the order?", back: "Copy the last man who came in.", concepts: ["rj02.room-order"] },
    { id: "rj02-l04-f5", front: "A ministry office: whom do you greet?", back: "The office as a whole, the secretary and the office manager, then the official.", concepts: ["rj02.office-greeting"] },
    { id: "rj02-l04-f6", front: "طال عمرك", back: "\"May your life be long\": respectful address to a senior official, a sheikh or an elder.", concepts: ["rj02.office-greeting"] },
    { id: "rj02-l04-f7", front: "The shape of a WhatsApp request to a senior", back: "Greeting, address, who you are, the request, thanks.", concepts: ["rj02.written-greeting"] },
    { id: "rj02-l04-f8", front: "An elder greets the family WhatsApp group", back: "Reply in the group: صباح النور يا عمي.", concepts: ["rj02.written-greeting"] },
    { id: "rj02-l04-f9", front: "You saw a greeting message late", back: "وعليكم السلام، السموحة على التأخير", concepts: ["rj02.written-greeting"] },
  ],
};

export default lesson;
