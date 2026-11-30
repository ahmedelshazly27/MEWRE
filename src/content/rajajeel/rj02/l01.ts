import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj02-l01",
  title: "السلام عليكم and the welcome words: هلا، حياك الله، مرحبا",
  summary:
    "Every greeting in Kuwait has an expected reply, and the reply should match or exceed the greeting. Learn the full reply to السلام عليكم and why it comes before anything else, then the welcome family (هلا، هلا والله، هلا وغلا، يا هلا، مرحبا، حياك الله، نورت) with their replies, so that you never answer warmth with a bare word.",
  minutes: 40,
  objectives: [
    "You can return السلام عليكم in its short and full forms and explain why the reply is not optional.",
    "You can reply to each of the common welcome words (هلا، هلا والله، هلا وغلا، يا هلا، مرحبا، حياك الله، نورت) with its expected answer.",
    "You can scale your reply to the warmth of the greeting: a long welcome gets a long reply.",
    "You can switch the endings for a woman (ـج) and for a group (ـكم) without thinking.",
  ],
  concepts: [
    { id: "rj02.salam-reply", name: "Returning the salam", description: "السلام عليكم is answered with وعليكم السلام, ideally with ورحمة الله وبركاته. Starting the greeting is recommended; returning it is an obligation, and it comes before هلا or any other word.", competency: "rj-greetings", related: ["rj02.equal-or-better", "rj02.welcome-words"] },
    { id: "rj02.equal-or-better", name: "Equal or better", description: "The reply matches or exceeds the greeting (Qur'an 4:86). In practice: answer a long, warm welcome with a long, warm reply, never with a bare word.", competency: "rj-greetings", related: ["rj02.salam-reply"] },
    { id: "rj02.welcome-words", name: "The welcome family", description: "هلا، هلا والله، هلا وغلا، يا هلا، مرحبا، حياك الله، نورت: each has a fixed reply (هلا بك or هلا فيك، الله يحييك، النور نورك) that returns the welcome to the speaker.", competency: "rj-greetings", related: ["rj02.equal-or-better", "rj02.gender-number"] },
    { id: "rj02.gender-number", name: "Endings for a woman and a group", description: "In Kuwaiti speech the feminine 'you' ending is ـج (حياج الله، الله يحييج، هلا فيج) and the plural is ـكم (حياكم الله، الله يحييكم).", competency: "rj-greetings", related: ["rj02.welcome-words"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The reply rule, and the words that carry the welcome",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Greetings are the most frequent exchange in your week: the ministry corridor, the diwaniya door, the family lunch, the phone. They are also where people decide, in two seconds, whether you were raised among them. You do not lack the words; you lack the reflex for the matching reply. When an older man says هلا والله، حياك الله، نورت and you answer هلا, he hears coldness or a man who has lived abroad too long. This lesson builds the reflex.`,
        },
        {
          kind: "md",
          md: md`### The rule under every greeting: equal or better

The rule comes from the Qur'an (al-Nisa 4:86):

«وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا»

"When you are greeted with a greeting, greet back with a better one, or return it." Kuwaiti custom applies the same logic to every welcome word, religious or not: **the reply matches or exceeds the greeting**. A welcome of three phrases deserves a reply of three phrases.

Two further points from the religious side that Kuwaitis take for granted:

- **Starting the salam is recommended (sunnah); returning it is an obligation.** Jurists such as al-Nawawi treat replying as obligatory. That is why a missing وعليكم السلام is noticed far more than a missing هلا.
- **The fuller form carries more reward.** A narration in Sunan Abi Dawud and Jami' al-Tirmidhi reports that a man said السلام عليكم and the Prophet said "ten", the next added ورحمة الله: "twenty", the next added وبركاته: "thirty". Hence the habit of the full reply.

Linguists describe the same thing from outside: Ferguson's classic study of politeness formulas (1976) showed that Arabic has many fixed **greeting and response pairs**, where the response is conventional and its absence is marked. Schegloff (1968) showed that when an expected reply is missing, people do not hear nothing: they hear a message.

### السلام عليكم and its reply

| They say | You reply (good) | You reply (best) | Note |
|---|---|---|---|
| السلام عليكم | وعليكم السلام | وعليكم السلام ورحمة الله وبركاته | Use the plural عليكم even to one person |
| السلام عليكم ورحمة الله | وعليكم السلام ورحمة الله | وعليكم السلام ورحمة الله وبركاته | Match at least what you heard |
| السلام عليكم ورحمة الله وبركاته | وعليكم السلام ورحمة الله وبركاته | (the same) | The common practice is to stop at وبركاته |

**Order matters.** The salam reply comes first, then the welcome words: وعليكم السلام، هلا والله، حياك الله. Answering السلام عليكم with only هلا or أهلين skips the obligatory part; people notice, even if they say nothing.`,
        },
        {
          kind: "md",
          md: md`### The welcome family

These are the words a Kuwaiti uses to receive someone. They are said on arrival, often stacked two or three at a time, and each has its usual reply.

| When | They say | You reply | Note |
|---|---|---|---|
| Any arrival, informal | هلا | هلا بك، or هلا فيك | The basic Kuwaiti welcome. Both replies are common |
| Warmer | هلا والله | هلا والله فيك، or هلا بك | The والله adds warmth, not an oath |
| Warm, to someone dear | هلا وغلا | هلا فيك، or هلا وغلا فيك | غلا: "and you are dear to us" |
| Warm, often to someone arriving | يا هلا | يا هلا فيك، or هلا والله | Often يا هلا والله، يا هلا بفلان |
| Neutral, all ages | مرحبا | مرحبا بك، or هلا مرحبا | Common, a little less local than هلا |
| The standard welcome to a visitor | حياك الله | الله يحييك | The most important pair in this lesson |
| Honouring your arrival | نورت | النور نورك، or منور بأهله | Never answer with a bare شكرا |
| Formal, mixed or non-Kuwaiti company | أهلا وسهلا | أهلا بك، or أهلين | General Arabic; fine at the ministry |

### Endings: a woman, a group

Kuwaiti speech marks the feminine "you" with **ـج** where other dialects use ـك or ـكِ. This catches out people who learned their Arabic at school or abroad.

| To a man | To a woman | To a group |
|---|---|---|
| حياك الله | حياج الله | حياكم الله |
| الله يحييك | الله يحييج | الله يحييكم |
| هلا فيك | هلا فيج | هلا فيكم |
| شلونك؟ | شلونج؟ | شلونكم؟ |
| نورت | نورتي | نورتوا |

When a host welcomes several of you with حياكم الله, you can reply for yourself (الله يحييك) or for all (الله يحييك، or الله يحييكم if he is with his family).`,
        },
        {
          kind: "flow",
          title: "The shape of a full exchange at the door",
          steps: [
            { label: "Arriving man", detail: "السلام عليكم" },
            { label: "Host: salam first", detail: "وعليكم السلام ورحمة الله" },
            { label: "Host: welcome", detail: "هلا والله، حياك الله، نورت" },
            { label: "You: return each", detail: "هلا بك، الله يحييك، النور نورك" },
            { label: "Asking after", detail: "شلونك؟ (lesson 2)" },
          ],
          caption: "Salam, its reply, the welcome, the returned welcome, then the asking-after. Each step answers the one before.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Variants you may hear: confirm with an older relative",
          md: md`- **مرحبا replies.** Besides مرحبا بك and هلا مرحبا, you will hear مراحب and, from people of Levantine background, مرحبتين. Ask an older relative which your family uses; مرحبا بك is always safe.
- **منور بأهله** ("it is lit by its people") as a reply to نورت is common across the Gulf and Egypt. Some older Kuwaitis prefer the simpler النور نورك.
- **Tribal and older forms.** In families of tribal (بدو) background and among older men you may hear longer, more poetic welcomes, for example حياك الله وبياك. Do not imitate a form you are unsure of; reply with the safe pair (الله يحييك) and listen.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the salam and the welcome pairs",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "السلام عليكم and the welcome words",
            pairs: [
              { say: "السلام عليكم", reply: "وعليكم السلام ورحمة الله وبركاته", note: "The full reply. وعليكم السلام alone is acceptable; the fuller form is better." },
              { say: "السلام عليكم ورحمة الله وبركاته", reply: "وعليكم السلام ورحمة الله وبركاته", note: "Match it. Do not drop to a shorter form." },
              { say: "هلا", reply: "هلا بك", note: "Or هلا فيك. Both are everyday Kuwaiti." },
              { say: "هلا والله", reply: "هلا والله فيك", note: "Return the والله: it carries the warmth." },
              { say: "هلا وغلا", reply: "هلا وغلا فيك", note: "Or simply هلا فيك." },
              { say: "يا هلا", reply: "يا هلا فيك", note: "Or هلا والله." },
              { say: "مرحبا", reply: "مرحبا بك", note: "Or هلا مرحبا." },
              { say: "حياك الله", reply: "الله يحييك", note: "The core pair. To a woman: حياج الله / الله يحييج." },
              { say: "حياكم الله", reply: "الله يحييك", note: "A host welcoming your group. الله يحييكم if he is with others." },
              { say: "نورت", reply: "النور نورك", note: "Or منور بأهله. Never a bare شكرا." },
              { say: "حياج الله (to your aunt)", reply: "الله يحييج", note: "When the welcome comes from a woman, your reply takes ـج." },
              { say: "هلا والله، حياك الله، نورت", reply: "هلا بك، الله يحييك، النور نورك", note: "Stacked welcome, stacked reply: one answer per phrase." },
            ],
          },
          caption: "Say every reply aloud. Then swap: you say the greeting, a friend or the widget gives the reply.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one exchange apart: your father's friend at the door",
          given: md`You arrive at a family friend's house for a Friday lunch. The host, a man in his sixties who knows your father well, opens the door himself. You say السلام عليكم. He says: وعليكم السلام ورحمة الله، هلا والله، هلا وغلا، حياك الله، نورت.`,
          steps: [
            { md: md`**Count what you received.** A salam reply plus four welcome phrases. Equal or better means you owe him at least a reply for each of the welcomes. You have already done the salam.` },
            { md: md`**Do not repeat the salam.** He has returned it. Your turn is the welcome.` },
            { md: md`**Return the welcomes in his order, briefly.** هلا بك يا عمي، الله يحييك، النور نورك. Add يا عمي (or his kunya, بو فلان, if you know it): it honours him and fills the moment.` },
            { md: md`**Shake his hand while you speak.** The words and the handshake happen together, not one after the other (lesson 3).` },
            { md: md`**Hand him the next turn.** Ask after him before he asks after you: شلونك يا عمي؟ عساك بخير. That shows you know the sequence and puts you ahead (lesson 2).` },
          ],
          result: md`Your reply: هلا بك يا عمي، الله يحييك، النور نورك. شلونك؟ عساك بخير. Five seconds, matched phrase for phrase, with his name in it. Compare the reflex answer, هلا، شكرا: shorter than what he gave, and it ends the exchange instead of returning it.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a younger cousin who grew up abroad why answering هلا والله، حياك الله with just هلا is a small mistake, and what he should say instead.",
          keyPoints: [
            "Every greeting has an expected reply; a missing or short reply is heard as a message (coldness, ignorance), not as nothing.",
            "The rule is equal or better (Qur'an 4:86): the reply matches or exceeds the greeting in length and warmth.",
            "Each phrase gets its own answer: هلا والله gets هلا والله فيك or هلا بك; حياك الله gets الله يحييك.",
            "If there was a salam, its reply (وعليكم السلام) comes first and is obligatory.",
          ],
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: the door, the corridor and the phone",
      blocks: [
        {
          kind: "md",
          md: md`### Which words where

| Setting | Typical greeting | Your best reply |
|---|---|---|
| Diwaniya, entering | You: السلام عليكم. Room: وعليكم السلام | Then go round; the host adds حياك الله, you reply الله يحييك |
| Family elder at home | هلا والله، حياك الله | هلا بك يا عمي، الله يحييك, then ask after him |
| Friend your age | هلا، or هلا والله، or يا هلا | The same back, often with his name or يا الحبيب |
| Ministry corridor, a senior colleague | السلام عليكم، or صباح الخير | The full salam reply, or صباح النور, with his title or kunya |
| A colleague who is a woman | صباح الخير، or السلام عليكم | صباح النور، or وعليكم السلام, with her title (أستاذة، دكتورة، مهندسة) |
| Phone, a relative calls | السلام عليكم | وعليكم السلام، هلا والله بفلان |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Skipping the salam reply.** Someone says السلام عليكم and you answer هلا or أهلين. Always وعليكم السلام first, then the welcome.
- **The bare word.** Answering a stacked welcome with one word, or with شكرا. Return each phrase.
- **The wrong ending.** Saying الله يحييك to your aunt instead of الله يحييج. Small, but it marks you as someone who does not speak the dialect at home.
- **Greeting while looking elsewhere.** Words to the man, eyes on the phone or on the next person. The reply is half the gesture; the other half is your attention.
- **Mumbling.** A quiet salam into a full room is not heard, and a greeting not heard is a greeting not given. Say it clearly.`,
        },
        {
          kind: "checklist",
          title: "Greeting reflexes to build this week",
          items: [
            "Every السلام عليكم I hear gets وعليكم السلام ورحمة الله وبركاته, out loud, before anything else.",
            "Every حياك الله gets الله يحييك.",
            "Every نورت gets النور نورك.",
            "A stacked welcome gets a stacked reply, one phrase per phrase.",
            "To a woman I switch to ـج: حياج الله، الله يحييج، هلا فيج.",
            "I add the person's title or kunya to the reply when I know it.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj02-l01-p1",
            type: "short",
            prompt: md`Write the exact exchange, line by line and marking who speaks, for these three moments on one evening:
1. You enter your uncle's diwaniya and greet the room.
2. Your uncle says: هلا والله، حياك الله، نورت.
3. Later, your uncle's wife comes to the door of the majlis to say hello to you and says: هلا والله، حياك الله.`,
            rubric: [
              "Opens moment 1 with السلام عليكم to the whole room, said by him first (the arriving person greets).",
              "In moment 2, returns each phrase of the uncle's welcome (for example هلا بك، الله يحييك، النور نورك), not a single word or شكرا.",
              "Adds a respectful address (يا عمي, or the kunya) and moves to asking after the uncle.",
              "In moment 3, uses the Kuwaiti feminine endings: الله يحييج، هلا فيج (not الله يحييك).",
              "Keeps the register right: warm and full with elders; no over-familiar endearments with the uncle's wife.",
            ],
            modelAnswer: md`1. Me (at the door, to the room): السلام عليكم. Room: وعليكم السلام.
2. Uncle: هلا والله، حياك الله، نورت. Me: هلا والله فيك يا عمي، الله يحييك، النور نورك. شلونك؟ عساك بخير. Uncle: بخير الحمد لله.
3. Uncle's wife: هلا والله، حياك الله. Me: هلا فيج، الله يحييج. شلونج؟ عساج بخير. (I greet her as my family does with her: a verbal greeting, or more if she is my blood relative and that is our custom.)`,
            explanation: md`The pattern is always the same: the arriving person greets first, every phrase is returned, and the ending follows the person: ـك for a man, ـج for a woman, ـكم for a group. Whether you shake hands with or kiss your uncle's wife depends on whether she is a blood relative and on your family's custom; lesson 3 covers this.`,
            concepts: ["rj02.salam-reply", "rj02.equal-or-better", "rj02.gender-number"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj02-r1", "rj02-r2", "rj02-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj02-l01-q1",
      type: "mcq",
      prompt: md`Someone says السلام عليكم ورحمة الله. What is the minimum reply that meets the rule of "equal or better"?`,
      options: ["هلا والله", "وعليكم السلام", "وعليكم السلام ورحمة الله", "أهلين"],
      answer: 2,
      explanation: md`You must at least match what you heard: وعليكم السلام ورحمة الله. Adding وبركاته is better. هلا and أهلين are welcomes, not salam replies.`,
      concepts: ["rj02.salam-reply", "rj02.equal-or-better"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj02-l01-q2",
      type: "decision",
      prompt: md`An older man at a wedding hall says to you: هلا والله، حياك الله. Best reply?`,
      options: [
        { text: "هلا بك يا عمي، الله يحييك", score: 1, feedback: "Each phrase returned, with a respectful address." },
        { text: "هلا", score: 0.2, feedback: "Shorter than what you received. It reads as cold." },
        { text: "شكرا", score: 0, feedback: "A welcome is not thanked; it is returned." },
        { text: "الله يحييك", score: 0.6, feedback: "Correct for حياك الله, but his هلا والله went unanswered. Return both." },
      ],
      explanation: md`Return every phrase: هلا والله gets هلا بك (or هلا والله فيك), حياك الله gets الله يحييك. Add يا عمي or his kunya.`,
      concepts: ["rj02.welcome-words", "rj02.equal-or-better"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj02-l01-q3",
      type: "mcq",
      prompt: md`Your aunt arrives at your parents' house and you open the door. Which is the correct Kuwaiti welcome to her?`,
      options: ["حياك الله يا خالتي", "حياج الله يا خالتي", "حياكِ الله يا خالتي (with a kasra)", "أهلين"],
      answer: 1,
      explanation: md`Kuwaiti uses ـج for the feminine "you": حياج الله, and the reply is الله يحييج. The kasra form is standard Arabic and sounds foreign in a Kuwaiti home.`,
      concepts: ["rj02.gender-number"],
      difficulty: 1,
    },
    {
      id: "rj02-l01-q4",
      type: "order",
      prompt: "Order a full exchange at the door, starting with the arriving guest.",
      items: [
        "Guest: السلام عليكم",
        "Host: وعليكم السلام ورحمة الله",
        "Host: هلا والله، حياك الله",
        "Guest: هلا بك، الله يحييك",
        "Guest: شلونك؟ عساك بخير",
      ],
      explanation: md`Salam, its reply, the welcome, the returned welcome, then the asking-after. The guest can take the initiative on the asking-after.`,
      concepts: ["rj02.salam-reply", "rj02.welcome-words"],
      difficulty: 1,
    },
    {
      id: "rj02-l01-q5",
      type: "multi",
      prompt: "Which of these are accepted replies to نورت? (Select all that apply.)",
      options: ["النور نورك", "منور بأهله", "شكرا", "وعليكم السلام"],
      answer: [0, 1],
      explanation: md`النور نورك returns the light to the speaker; منور بأهله ("lit by its people") is a common Gulf alternative. شكرا is a thank-you, not a return, and وعليكم السلام answers only the salam.`,
      concepts: ["rj02.welcome-words"],
      difficulty: 1,
    },
    {
      id: "rj02-l01-q6",
      type: "numeric",
      prompt: md`According to the narration in Abi Dawud and al-Tirmidhi, السلام عليكم earns "ten". How many does the full form السلام عليكم ورحمة الله وبركاته earn?`,
      answer: 30,
      tolerance: { abs: 0 },
      explanation: md`Ten for السلام عليكم, twenty with ورحمة الله, thirty with وبركاته. It is the reason Kuwaitis favour the full form in both greeting and reply.`,
      concepts: ["rj02.salam-reply"],
      difficulty: 1,
    },
    {
      id: "rj02-l01-q7",
      type: "decision",
      prompt: md`You walk into a meeting room at the ministry. A colleague says السلام عليكم as you enter, before you have said anything. What do you do?`,
      options: [
        { text: "Reply وعليكم السلام ورحمة الله, then greet the others in the room.", score: 1, feedback: "The salam reply is owed whoever started. Reply fully, then carry on." },
        { text: "Say هلا and sit down.", score: 0.2, feedback: "The salam reply was skipped. It is the one part that is not optional." },
        { text: "Nod and smile without speaking, as the meeting is starting.", score: 0, feedback: "A spoken salam needs a spoken reply, even a quiet one." },
      ],
      explanation: md`Returning the salam is an obligation regardless of who should have greeted first. Being greeted first is a cue to reply warmly, not a reason to stay silent.`,
      concepts: ["rj02.salam-reply"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj02-l01-f1", front: "السلام عليكم", back: "وعليكم السلام ورحمة الله وبركاته", concepts: ["rj02.salam-reply"] },
    { id: "rj02-l01-f2", front: "The rule for every reply", back: "Equal or better (Qur'an 4:86): match or exceed the greeting.", concepts: ["rj02.equal-or-better"] },
    { id: "rj02-l01-f3", front: "Starting the salam vs returning it", back: "Starting is recommended (sunnah); returning is an obligation.", concepts: ["rj02.salam-reply"] },
    { id: "rj02-l01-f4", front: "حياك الله", back: "الله يحييك", concepts: ["rj02.welcome-words"] },
    { id: "rj02-l01-f5", front: "هلا والله", back: "هلا والله فيك (or هلا بك)", concepts: ["rj02.welcome-words"] },
    { id: "rj02-l01-f6", front: "هلا وغلا", back: "هلا وغلا فيك (or هلا فيك)", concepts: ["rj02.welcome-words"] },
    { id: "rj02-l01-f7", front: "مرحبا", back: "مرحبا بك (or هلا مرحبا)", concepts: ["rj02.welcome-words"] },
    { id: "rj02-l01-f8", front: "نورت", back: "النور نورك (or منور بأهله). Never a bare شكرا.", concepts: ["rj02.welcome-words"] },
    { id: "rj02-l01-f9", front: "حياك الله, to a woman (Kuwaiti)", back: "حياج الله; her reply or yours: الله يحييج", concepts: ["rj02.gender-number"] },
    { id: "rj02-l01-f10", front: "Salam and welcome together: which first?", back: "وعليكم السلام first, then هلا والله، حياك الله.", concepts: ["rj02.salam-reply"] },
  ],
};

export default lesson;
