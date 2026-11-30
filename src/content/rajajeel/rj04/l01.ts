import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj04-l01",
  title: "Going to the diwaniya: when, how, and entering the room",
  summary:
    "A diwaniya visit is judged in its first two minutes: when you come, who you come with, how you enter, whom you greet and in what order, and how you answer the host's welcome. Learn the sequence, the replies, and the points where families and diwaniyas differ.",
  minutes: 40,
  objectives: [
    "You can choose a suitable diwaniya and time to visit, and know when to go with someone rather than alone.",
    "You can enter a diwaniya in the right sequence: السلام عليكم to the room, the host, then the round of handshakes.",
    "You can answer the host's welcome formulas (حياك الله، يا هلا، نورت) without hesitating.",
    "You can recognise where practice varies (shoes, direction of the handshake round, standing) and how to read the room.",
  ],
  concepts: [
    { id: "rj04.visit-timing", name: "When and how to visit", description: "Diwaniyas open on known evenings, mostly after the evening prayers; a first visit to a diwaniya that is not your family's is best made with a regular who can introduce you.", competency: "rj-majlis", related: ["rj04.entering"] },
    { id: "rj04.entering", name: "Entering the room", description: "Say السلام عليكم to the whole room on the threshold, greet the host, then shake hands around the room (commonly starting on your right, or with the eldest), before you sit.", competency: "rj-majlis", related: ["rj04.welcome-replies", "rj04.visit-timing"] },
    { id: "rj04.welcome-replies", name: "Answering the welcome", description: "The host's welcome formulas each have a reply built to return the blessing: حياك الله, الله يحييك; نورت, النور نورك; يا هلا, هلا بك.", competency: "rj-majlis", related: ["rj04.entering"] },
    { id: "rj04.standing", name: "Standing for those who enter", description: "Men seated in a diwaniya rise to shake hands with someone entering, and always for an elder; a young man stands for everyone.", competency: "rj-majlis", related: ["rj04.entering"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What happens when you walk in, and why",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`At the ministry, a director or a وكيل may know you only from a few minutes in someone's diwaniya. Those minutes are mostly the entrance: did you greet the room, did you go to the host and the elders, did you stand when the old man came in. Get the entrance right and the rest of the evening is easy; get it wrong and people remember it before anything you say.`,
        },
        {
          kind: "md",
          md: md`### When to go

A **ديوانية** usually opens on known evenings: some every night, many on one or two fixed nights a week. Most fill up **after the evening prayers** (after المغرب or العشاء); the exact pattern belongs to each diwaniya, and regulars know it. In **Ramadan** the rhythm changes: many diwaniyas open every night after the تراويح prayers, and men make the rounds of several in one evening.

- **Your family's diwaniya** you can attend on its nights without invitation. Regularity is noticed.
- **A friend's or a colleague's**: go the first time with someone who is a regular there, or after the host has said حياك الله أي وقت (come any time). The companion introduces you; you are not a stranger walking in.
- **A large, well-known diwaniya** (a notable family, a former minister) is in principle open to respectable visitors, but a first visit is still better made with someone known there.
- **Dress.** For Kuwaiti men the دشداشة is the norm, especially in family diwaniyas and with elders; whether you wear a غترة or شماغ depends on the diwaniya and your age group. Among young friends' diwaniyas casual clothes are common. If unsure, wear the دشداشة.

### Entering: the sequence

The entrance follows a fixed logic: **the room first, then the host, then each man**. The mechanism is respect made visible: nobody in the room should feel passed over, and the host, who is responsible for the evening, is acknowledged as host.

1. **On the threshold**, say **السلام عليكم** clearly enough for the room to hear. The room replies **وعليكم السلام** (the fuller reply, ورحمة الله وبركاته, is better).
2. **The host** (صاحب الديوانية), or the senior man of the host family, rises and welcomes you: حياك الله، يا هلا، هلا والله. Go to him first if he is near the door or comes towards you.
3. **The handshake round.** Go round the seated men shaking hands. A common practice is to **start from the right** and go round; in other diwaniyas people go first to the eldest or the most senior man, then round. Follow what the man who brought you does.
4. **Seated men stand** to shake your hand, as you will stand for anyone who comes in after you. For an elder, everyone stands.
5. **Brief words with each hand:** هلا، مساء الخير، شلونك. Not a conversation: a few words and move on. With an elder, add his kunya and, if it is your family's custom, kiss his head or forehead.
6. **Sit where the host indicates**, or in a modest place near where you entered. Seating is lesson 2.

In a very large or crowded diwaniya, a full handshake round may not be practical: men often greet the room, greet the host and the elders, and raise a hand to the rest. Watch what others do.`,
        },
        {
          kind: "flow",
          title: "The entrance in six moves",
          steps: [
            { label: "Threshold", detail: "السلام عليكم to the whole room" },
            { label: "Host", detail: "Answer his welcome: الله يحييك" },
            { label: "Round", detail: "Shake hands, commonly from the right or eldest first" },
            { label: "Words", detail: "A few words each; kunya for elders" },
            { label: "Seat", detail: "Where the host points, or a modest place" },
            { label: "Settle", detail: "Coffee comes; listen before you talk" },
          ],
          caption: "Room, host, each man, then sit. The order is the message: no one is skipped and the host is honoured.",
        },
        {
          kind: "md",
          md: md`### The host's welcome and your reply

The welcome is a set of paired turns (rj01): each formula expects its own reply, usually returning the same blessing.

| When | They say | You reply | Note |
|---|---|---|---|
| You enter | وعليكم السلام ورحمة الله وبركاته | (you said السلام عليكم first) | The one who arrives greets first |
| The host meets you | حياك الله | الله يحييك | Same root returned |
| A warm welcome | يا هلا، هلا والله | هلا بك، هلا والله فيك | Match his warmth; add his kunya |
| He honours your arrival | نورت، نورت الديوانية | النور نورك | Also heard: منورة بأهلها |
| He asks after you | شلونك؟ عساك بخير | بخير الحمد لله، شلونك إنت؟ | Return the question |
| He asks after your family | شلون الأهل؟ | بخير، يسلمون عليك | Ask after his in return |
| You have been away | وينك يا رجال؟ فاقدينك | والله مقصرين | Humble, not a defence |
| You are back from travel | الحمد لله على السلامة | الله يسلمك | Fixed reply |
| He shows you a seat | تفضل | تسلم | Or الله يسلمك |

### Why the one who arrives greets first

The norm that the person who comes in greets those who are seated is old and widely taught in Islamic manners: a well-known hadith in Sahih al-Bukhari says the rider greets the walker, the walker greets the one sitting, and the few greet the many. In the diwaniya this means **you** say السلام عليكم; waiting to be greeted reads as pride.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the welcome, and an entrance taken apart",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Entering the diwaniya: the welcome and your replies",
            pairs: [
              { say: "وعليكم السلام (the room answers your greeting)", reply: "مساء الخير", note: "After the salam you move to the host; مساء الخير or هلا with each hand as you go round." },
              { say: "حياك الله", reply: "الله يحييك", note: "The standard reply. Add the kunya: الله يحييك يا بو محمد." },
              { say: "يا هلا والله", reply: "هلا والله فيك", note: "Also هلا بك. Never a bare هلا to a warm welcome." },
              { say: "نورت الديوانية", reply: "النور نورك", note: "Also heard: منورة بأهلها." },
              { say: "شلونك؟ عساك بخير", reply: "بخير الحمد لله، إنت شلونك؟", note: "Always return the question." },
              { say: "شلون الأهل؟", reply: "بخير، يسلمون عليك. شلون أهلك؟", note: "Ask after his household in return; do not name the women of the family." },
              { say: "وينك يا رجال؟ فاقدينك", reply: "والله مقصرين، إن شاء الله ما نغيب", note: "Accept the affectionate reproach; do not list your excuses." },
              { say: "الحمد لله على السلامة", reply: "الله يسلمك", note: "When you are back from travel or illness." },
              { say: "تفضل (the host shows you a seat)", reply: "تسلم", note: "Or الله يسلمك. Then sit where he showed you." },
              { say: "هذا ولد بو خالد (your companion introduces you to an elder)", reply: "تشرفنا يا عمي", note: "The elder may reply الشرف لنا or ask after your father. Stand while being introduced." },
              { say: "مساء الخير", reply: "مساء النور", note: "With each hand on the round, if he greets you first." },
              { say: "سلم لي على أبوك", reply: "يوصل إن شاء الله", note: "Also: إن شاء الله يوصل. And pass it on: your father will ask who sent greetings." },
            ],
          },
          caption: "Say each reply aloud before revealing it. Then drill again with a real kunya from your family's diwaniya.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "An entrance that went wrong, rebuilt",
          given: md`You go with your cousin to a colleague's family diwaniya for the first time. What you did: you walked in behind your cousin without speaking, nodded at the room, sat on the nearest seat (next to the host's elderly father, near the head of the room), took out your phone, and when the host came over and said حياك الله، نورت you said "thanks, thank you".`,
          steps: [
            { md: md`**Silence on the threshold.** Your cousin's greeting does not cover you. Each man who enters says السلام عليكم, even softly after the first.` },
            { md: md`**No host, no round.** You went straight to a seat. The host had to come to you, which reverses the roles. Rebuild: go to the host first, then round the room with your cousin.` },
            { md: md`**The wrong seat.** The seats near the host's father and the head of the room belong to elders and honoured guests. A first-time young visitor sits lower, nearer the door, unless the host insists (lesson 2).` },
            { md: md`**Two missing replies.** حياك الله expects الله يحييك; نورت expects النور نورك. English thanks answered neither.` },
            { md: md`**The phone.** Taking it out before you have even had coffee says you would rather be elsewhere.` },
          ],
          result: md`Rebuilt: on the threshold, السلام عليكم. To the host: الله يحييك، النور نورك يا بو فلان. Round the room with your cousin, from the right, standing men shaking your hand: مساء الخير، شلونك. To the elder: مساء الخير يا عمي، with both hands on his hand or a kiss on the head if that is how your family greets elders. Then sit where the host points, or near the door, phone away.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Your first visits",
      blocks: [
        {
          kind: "md",
          md: md`### Situations you will meet

| Situation | What to do |
|---|---|
| The host is not in the room | Greet the room, do the round, sit modestly; when the host arrives, stand and greet him |
| An elder enters after you are seated | Stand at once, wait for him to reach you, shake his hand; sit after he does or when he waves you down |
| Someone you do not know shakes your hand | Give your name if he asks; a companion usually says هذا ولد فلان (this is so-and-so's son) |
| A large gathering (Ramadan, a well-known diwaniya) | Greet the room, the host and the elders; a hand raised to the rest is acceptable when a full round would block the room |
| You arrive in the middle of a speech or a reading | Enter quietly, greet softly or with a gesture, sit near the door; do the round when it ends |

### Shoes and the door

In many diwaniyas with carpets and floor cushions, shoes are left at the door; in many modern diwaniyas with sofas and chairs they are kept on. Look at the door when you arrive: if there is a row of sandals, take yours off.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Walking in silently behind a friend.** Every man greets on entering.
- **Skipping the host** and going round the room, or sitting first and greeting after.
- **Staying seated when someone enters**, especially an elder. Of everything in this lesson, this is the one people comment on most.
- **A long chat in the middle of the round** while others wait with their hands half out. Keep the words short and move on.
- **Not being introduced.** If you came alone and nobody knows you, introduce yourself to the host by your name and your father's (أنا فلان ولد بو فلان); that is how Kuwaitis place each other.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`Practice varies by family, by diwaniya and between حضر and بدو: whether the round starts from the right or with the eldest, whether men kiss on the cheek, the nose or not at all, whether head-kissing is done for an elder who is not a relative, and whether shoes come off. Ask your father or an uncle how your family's diwaniya does each of these, and copy the regulars in any diwaniya you visit for the first time.`,
        },
        { kind: "scenario", scenario: "rj04-s1" },
        {
          kind: "checklist",
          title: "Before you walk in",
          items: [
            "I know whose diwaniya it is and the host's kunya.",
            "For a first visit, I am going with someone known there.",
            "I am dressed for the diwaniya (دشداشة if unsure).",
            "I will say السلام عليكم on the threshold, even if I come in behind someone.",
            "Host first, then the round; stand for anyone who enters after me.",
            "Phone on silent and in my pocket before I enter.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj04-l01-p1",
            type: "short",
            prompt: md`Your manager, بو عبدالله, has invited you to his family's diwaniya on Wednesday night. You have never been. His father, an older man, is there when you arrive with a colleague. Write, in Kuwaiti Arabic with brief stage notes in English, what you say and do from the threshold until you sit down: the greeting to the room, the exchange with بو عبدالله (who says حياك الله، نورت), the greeting to his father (who asks شلونك يا ولدي؟), and how you take your seat.`,
            rubric: [
              "Opens with السلام عليكم to the room on the threshold, not after sitting.",
              "Answers the host's formulas with their pairs: الله يحييك for حياك الله and النور نورك for نورت, using the kunya بو عبدالله.",
              "Greets the father with respect (standing, يا عمي or a respectful form, possibly head-kiss noted as family-dependent), answers شلونك and returns the question.",
              "Follows the order host, then elders and the round, before sitting.",
              "Sits where indicated or modestly near the door, not in the head of the room.",
              "Register is warm and respectful; no English thanks, no over-ornamented stacking of blessings.",
            ],
            modelAnswer: md`(On the threshold) السلام عليكم.
(بو عبدالله comes over: حياك الله، نورت) الله يحييك يا بو عبدالله، النور نورك. (Shake hands.)
(He leads me to his father. I go to him; he starts to rise.) مساء الخير يا عمي، لا تقوم الله يخليك. (Shake his hand with both of mine; a kiss on the head if that is how my family greets elders.)
(Father: شلونك يا ولدي؟) بخير الحمد لله يا عمي، إنت شلونك؟ عساك بخير.
(Then the round with my colleague, from the right: مساء الخير، شلونك، a few words each.)
(بو عبدالله: تفضل، pointing to a seat.) تسلم. (I sit where he showed me; if he does not point, I take a seat near the door, not at the head of the room. Phone stays in my pocket.)`,
            explanation: md`A strong answer follows the order room, host, elder, round, seat, and answers each formula with its pair. Asking the father not to rise (لا تقوم) is a common courtesy towards an elder; he may stand anyway.`,
            concepts: ["rj04.entering", "rj04.welcome-replies", "rj04.standing"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj04-r2", "rj04-r6"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj04-s1",
      title: "Your first evening at a colleague's diwaniya",
      context: "A colleague, بو يوسف, told you last week: حياك الله في الديوانية أي ليلة. It is Tuesday after العشاء. You go alone. About twelve men are inside, including two older men near the head of the room.",
      start: "door",
      nodes: {
        door: {
          md: "You reach the door. Sandals are lined up outside. Conversation is going on; nobody has noticed you yet.",
          choices: [
            { text: "Take off your sandals, step in and say السلام عليكم clearly to the room.", next: "host", score: 10, feedback: "Right: shoes follow the sandals at the door, and you greet the whole room first." },
            { text: "Keep your shoes on, walk in quietly and look for بو يوسف.", next: "host", score: 3, feedback: "The sandals told you the custom of this diwaniya, and arriving without a greeting makes the room greet you instead." },
            { text: "Wait at the door until someone notices you and greets you.", next: "host", score: 2, feedback: "The one who arrives greets first. Waiting to be greeted reads as pride or shyness." },
          ],
        },
        host: {
          md: "The room answers وعليكم السلام. بو يوسف stands and comes towards you: يا هلا والله، حياك الله، نورت!",
          choices: [
            { text: "هلا والله فيك يا بو يوسف، الله يحييك، النور نورك.", next: "round", score: 10, feedback: "Each of his three formulas answered, at his warmth, with his kunya." },
            { text: "هلا، شكراً.", next: "round", score: 3, feedback: "A bare هلا to a warm welcome and شكراً instead of the pairs. It reads as cold." },
            { text: "Shake his hand and smile without speaking.", next: "round", score: 1, feedback: "A smile is good, but silence where three replies are expected is noticed." },
          ],
        },
        round: {
          md: "بو يوسف walks with you into the room. The men start to stand.",
          choices: [
            { text: "Go round shaking hands, starting from the right (or the elders first if بو يوسف leads you to them), with مساء الخير or شلونك to each.", next: "elder", score: 10, feedback: "The round acknowledges every man. Following the host's lead settles the direction question." },
            { text: "Raise your hand to the room and sit down; there are many men standing.", next: "elder", score: 3, feedback: "Twelve men is not too many for a round, and they have already stood for you. Sitting now leaves them standing." },
            { text: "Shake hands only with the two older men, then sit.", next: "elder", score: 5, feedback: "Elders first is right, but the younger men have stood too; complete the round." },
          ],
        },
        elder: {
          md: "You are seated near the door with your coffee. Ten minutes later a third older man enters. Nobody near you has noticed yet.",
          choices: [
            { text: "Put the cup down safely, stand at once and wait to shake his hand as he comes round.", score: 10, feedback: "Standing for an elder is the most noticed courtesy in the room. Being first to stand, as the young man by the door, is exactly right." },
            { text: "Stay seated and stand only when he reaches you.", score: 5, feedback: "You stood eventually, but the gesture is standing when he enters, especially for a young man near the door." },
            { text: "Stay seated; you are holding coffee.", score: 0, feedback: "The cup is not an excuse. Set it down and stand." },
          ],
        },
      },
      concepts: ["rj04.entering", "rj04.welcome-replies", "rj04.standing"],
    },
  ],
  quiz: [
    {
      id: "rj04-l01-q1",
      type: "order",
      prompt: "Put the entrance to a diwaniya in order.",
      items: ["Say السلام عليكم to the room from the threshold", "Greet the host and answer his welcome", "Shake hands around the room", "Sit where the host indicates or near the door"],
      explanation: md`Room, host, each man, then sit. The order makes sure nobody is passed over and the host is acknowledged as host.`,
      concepts: ["rj04.entering"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj04-l01-q2",
      type: "mcq",
      prompt: md`The host says **نورت الديوانية**. What is the standard reply?`,
      options: ["العفو", "النور نورك", "الله يحييك", "مشكور"],
      answer: 1,
      explanation: md`النور نورك returns the light to him. الله يحييك answers حياك الله; العفو answers thanks, not a welcome.`,
      concepts: ["rj04.welcome-replies"],
      difficulty: 1,
    },
    {
      id: "rj04-l01-q3",
      type: "decision",
      prompt: md`You are seated with coffee in your uncle's diwaniya. An older neighbour, بو جاسم, comes in. What do you do?`,
      options: [
        { text: "Set the cup down, stand straight away, and shake his hand when he reaches you, with مساء الخير يا بو جاسم.", score: 1, feedback: "Standing as he enters, and greeting him by his kunya, is exactly what is expected of a young man." },
        { text: "Raise your hand from your seat and say هلا بو جاسم.", score: 0.2, feedback: "For an elder, a greeting from your seat looks lazy or proud." },
        { text: "Wait until your uncle stands, then stand.", score: 0.5, feedback: "You stood, but a young man should not wait for his elders to stand first." },
      ],
      explanation: md`Standing for whoever enters, and above all for an elder, is the courtesy people notice most in a diwaniya.`,
      concepts: ["rj04.standing"],
      difficulty: 1,
    },
    {
      id: "rj04-l01-q4",
      type: "multi",
      prompt: "Which of these vary between families or diwaniyas, so you should watch or ask? (Select all that apply.)",
      options: [
        "Whether the handshake round starts from the right or with the eldest",
        "Whether shoes come off at the door",
        "Whether the man who arrives says السلام عليكم",
        "Whether men kiss an elder's head or nose, or only shake hands",
      ],
      answer: [0, 1, 3],
      explanation: md`The salam on entering is universal. The direction of the round, shoes and the form of greeting an elder vary.`,
      concepts: ["rj04.entering"],
      difficulty: 2,
    },
    {
      id: "rj04-l01-q5",
      type: "mcq",
      prompt: "You want to visit a well-known diwaniya for the first time. What is the best approach?",
      options: [
        "Go alone on any night; diwaniyas are open to everyone",
        "Go with someone who is a regular there and can introduce you",
        "Message the host on WhatsApp asking for an appointment",
        "Wait for an election, when diwaniyas are more open",
      ],
      answer: 1,
      explanation: md`Many diwaniyas are open in principle, but a first visit with a regular means you are introduced and placed, not a stranger.`,
      concepts: ["rj04.visit-timing"],
      difficulty: 1,
    },
    {
      id: "rj04-l01-q6",
      type: "decision",
      prompt: md`The host greets you: **وينك يا رجال؟ فاقدينك!** Best reply?`,
      options: [
        { text: "والله مقصرين، إن شاء الله ما نغيب.", score: 1, feedback: "Accepts the affectionate reproach humbly; that is the tone expected." },
        { text: "I was very busy with work, we had a big tender.", score: 0.3, feedback: "A defence answers a question he did not really ask. The reproach is affection, not an accusation." },
        { text: "هلا.", score: 0, feedback: "Ignores both the warmth and the reproach." },
      ],
      explanation: md`وينك؟ فاقدينك says we missed you. The natural reply admits the absence (مقصرين) and promises to come more.`,
      concepts: ["rj04.welcome-replies"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "rj04-l01-f1", front: "Entrance order", back: "Room (السلام عليكم), host, the round of handshakes, then sit.", concepts: ["rj04.entering"] },
    { id: "rj04-l01-f2", front: "حياك الله", back: "الله يحييك", concepts: ["rj04.welcome-replies"] },
    { id: "rj04-l01-f3", front: "نورت (الديوانية)", back: "النور نورك (also: منورة بأهلها)", concepts: ["rj04.welcome-replies"] },
    { id: "rj04-l01-f4", front: "يا هلا والله", back: "هلا والله فيك (or هلا بك), with his kunya", concepts: ["rj04.welcome-replies"] },
    { id: "rj04-l01-f5", front: "Who greets first on entering?", back: "The one who arrives greets those seated (and the few greet the many).", concepts: ["rj04.entering"] },
    { id: "rj04-l01-f6", front: "An elder enters while you sit", back: "Stand at once, wait for him, shake his hand; a young man never waits for others to stand first.", concepts: ["rj04.standing"] },
    { id: "rj04-l01-f7", front: "Direction of the handshake round", back: "Commonly from the right; in some diwaniyas the eldest first. Follow the host or your companion.", concepts: ["rj04.entering"] },
    { id: "rj04-l01-f8", front: "First visit to someone else's diwaniya", back: "Go with a regular who can introduce you, or after the host has said حياك الله أي وقت.", concepts: ["rj04.visit-timing"] },
    { id: "rj04-l01-f9", front: "شلون الأهل؟", back: "بخير، يسلمون عليك. Then ask after his.", concepts: ["rj04.welcome-replies"] },
    { id: "rj04-l01-f10", front: "Shoes at the door?", back: "Look at the door: a row of sandals means take yours off.", concepts: ["rj04.entering"] },
  ],
};

export default lesson;
