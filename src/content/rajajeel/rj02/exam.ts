import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "rj02-x1",
    type: "decision",
    prompt: md`You enter your uncle's diwaniya. Before you speak, an older man near the door says: السلام عليكم، هلا والله، حياك الله. Best reply?`,
    options: [
      { text: "وعليكم السلام ورحمة الله، هلا بك يا عمي، الله يحييك. Then go round the room.", score: 1, feedback: "Salam reply first, each welcome returned, a respectful address, then the round. You should have greeted first; a full, warm reply recovers it." },
      { text: "هلا والله، الله يحييك", score: 0.4, feedback: "The welcomes are returned, but the salam reply, the one obligatory part, is missing." },
      { text: "السلام عليكم", score: 0.2, feedback: "He already greeted. Now you owe the reply, not a second greeting." },
    ],
    explanation: md`Order: وعليكم السلام first, then return each welcome phrase. Being greeted first is a cue to reply fully and warmly.`,
    concepts: ["rj02.salam-reply", "rj02.welcome-words", "rj02.who-first"],
    difficulty: 2,
  },
  {
    id: "rj02-x2",
    type: "mcq",
    prompt: md`Your grandmother greets you with هلا يمه، حياك الله. Which reply is correct Kuwaiti?`,
    options: ["هلا فيك، الله يحييك", "هلا فيج يمه، الله يحييج", "أهلين، شكرا", "هلا بكِ، الله يحييكِ (with kasra)"],
    answer: 1,
    explanation: md`To a woman the Kuwaiti ending is ـج: هلا فيج، الله يحييج. The kasra forms are standard Arabic and sound foreign at home. Use the word your family uses for grandmother.`,
    concepts: ["rj02.gender-number", "rj02.welcome-words"],
    difficulty: 1,
  },
  {
    id: "rj02-x3",
    type: "order",
    prompt: "Order a full arrival at a family elder's house, from the door to the asking-after.",
    items: [
      "You: السلام عليكم",
      "Elder: وعليكم السلام، حياك الله",
      "You: الله يحييك يا عمي (with a handshake, or his head as your family does)",
      "Elder: شلونك؟ عساك طيب؟",
      "You: طيب الحمد لله، الله يسلمك. وإنت شلونك؟",
    ],
    explanation: md`Salam, its reply with the welcome, the returned welcome with the gesture, the asking-after, praise and the question returned.`,
    concepts: ["rj02.salam-reply", "rj02.asking-after", "rj02.handshake"],
    difficulty: 1,
  },
  {
    id: "rj02-x4",
    type: "multi",
    prompt: "Which of these are mistakes a Kuwaiti elder would notice? (Select all that apply.)",
    options: [
      "Answering السلام عليكم with only هلا",
      "Answering شلونك؟ with بخير الحمد لله and then falling silent",
      "Replying هلا فيج to your aunt",
      "Asking a man you hardly know شلون زوجتك؟",
      "Initiating a nose greeting with a man who offered only a handshake",
    ],
    answer: [0, 1, 3, 4],
    explanation: md`هلا فيج to your aunt is correct. The others skip an obligation, fail to return a question, break الحشمة or impose a gesture.`,
    concepts: ["rj02.salam-reply", "rj02.return-question", "rj02.family-asking", "rj02.follow-lead"],
    difficulty: 2,
  },
  {
    id: "rj02-x5",
    type: "decision",
    prompt: md`After months away for a project, you meet your father's close friend at a wedding. He says: وينك يا رجال؟ فاقدينك! شلون الوالد؟ Best reply?`,
    options: [
      { text: "والله السموحة يا عمي، المشاغل. وأنا أكثر والله. الوالد بخير، يسلم عليك. وإنت شلونك؟ عساك طيب", score: 1, feedback: "Apology, the feeling returned, your father's greeting, the questions returned." },
      { text: "Explain the project and the travel schedule in detail.", score: 0.3, feedback: "A reproach of affection needs a short السموحة, not a report." },
      { text: "الوالد بخير", score: 0.3, feedback: "Answers one question and ignores the warmth and the reproach." },
    ],
    explanation: md`وينك and فاقدينك are affection. Short apology, return the feeling, answer for your father with يسلم عليك, then ask after him.`,
    concepts: ["rj02.long-absence", "rj02.asking-after", "rj02.family-asking"],
    difficulty: 2,
  },
  {
    id: "rj02-x6",
    type: "decision",
    prompt: md`At a business lunch in Kuwait City, a Kuwaiti woman investor you are meeting for the first time arrives at the table. You do not know whether she shakes hands with men. What do you do?`,
    options: [
      { text: "Stand, greet her in words (السلام عليكم، or أهلا وسهلا، or good afternoon in English), and let her lead on the handshake.", score: 1, feedback: "Standing and words are always right; her lead decides the rest." },
      { text: "Extend your hand straight away; it is a business meeting.", score: 0.3, feedback: "She may not shake hands with men. Offering first can put her in an awkward position." },
      { text: "Stay seated and nod.", score: 0.2, feedback: "Stand for an arriving guest, man or woman." },
    ],
    explanation: md`With a woman outside the family: stand, greet in words, let her lead. If she offers her hand and you do not shake hands with women, a hand on the chest and a smile are courteous.`,
    concepts: ["rj02.greeting-women", "rj02.handshake"],
    difficulty: 2,
    diagnostic: true,
  },
  {
    id: "rj02-x7",
    type: "mcq",
    prompt: md`Which principle explains both "the reply should be fuller than the greeting" and "a stacked welcome needs a stacked reply"?`,
    options: [
      "Who greets first",
      "Equal or better (Qur'an 4:86)",
      "Starting from the right",
      "One for all (Abi Dawud)",
    ],
    answer: 1,
    explanation: md`«فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا»: return a greeting with a better one or the same. Kuwaiti custom applies it to every welcome word.`,
    concepts: ["rj02.equal-or-better"],
    difficulty: 1,
  },
  {
    id: "rj02-x8",
    type: "decision",
    prompt: md`You need a signature from an assistant undersecretary today. You have his office manager's number. Which first WhatsApp message is best?`,
    options: [
      { text: "السلام عليكم، صباح الخير يا بو فلان. معاك فلان من مشاريع الطاقة المتجددة. إذا يناسب، ودي أمر اليوم على الوكيل المساعد بخصوص توقيع كتاب. مشكور، الله يعطيك العافية.", score: 1, feedback: "Greeting, address, identity, softened request, thanks." },
      { text: "Need the undersecretary's signature today. What time can I come?", score: 0.1, feedback: "A bare request reads as an order, and to the gatekeeper." },
      { text: "صباح الخير. ممكن توقيع اليوم؟", score: 0.4, feedback: "A greeting, but no address, no identity, no thanks." },
    ],
    explanation: md`Every message to a senior or his office opens with a greeting and an address, then who you are, then the request, then thanks.`,
    concepts: ["rj02.written-greeting", "rj02.office-greeting"],
    difficulty: 2,
  },
  {
    id: "rj02-x9",
    type: "short",
    prompt: md`Eid evening. You walk into a large family diwaniya: your grandfather at the top, your father's cousin (a man of tribal background who greets elders with the nose), six men of various ages, and two young cousins serving coffee. Write, in order and marking who speaks, how you greet the room and the first three people you go to, including one asking-after run. Leave the Eid phrases themselves aside (they are in rj05).`,
    rubric: [
      "Greets the room first with السلام عليكم on entering.",
      "Chooses an order and justifies it (grandfather as eldest first, or the house's order from the right), noting he would follow the house.",
      "Uses the right gesture for each: head kiss for the grandfather as the family does; follows the father's cousin's lead on the nose greeting; handshake (and cheek kisses if close) for others.",
      "Returns every welcome phrase and runs one asking-after exchange completely: الحمد لله first, every question returned, health asked of an elder.",
      "Uses correct Kuwaiti forms and register (يا عمي، الله يحييك، عساك طيب), with no Levantine or standard Arabic substitutes.",
    ],
    modelAnswer: md`1. Me (from the door): السلام عليكم. Room: وعليكم السلام.
2. To my grandfather first (the eldest; I would follow the house if they go from the right). I kiss his head. Grandfather: هلا والله، حياك الله. Me: هلا بك، الله يحييك. شلونك؟ عساك طيب؟ شلون صحتك؟ Grandfather: الحمد لله، بخير. شلونك إنت؟ Me: بخير الحمد لله، الله يسلمك.
3. To my father's cousin: I take his hand and he leans in; I return the nose greeting. Him: حياك الله. Me: الله يحييك يا عمي، شلونك؟ عساك بخير. Him: بخير الحمد لله، شلون الوالد؟ Me: بخير، يسلم عليك.
4. To the next man on the round: handshake. Him: هلا. Me: هلا بك، شلونك؟
Then I continue round, take a modest seat, and accept coffee from my cousins with the right hand.`,
    explanation: md`The test is the combination: who first, in what order, with what gesture, with every phrase returned and the asking-after run completed. The grandfather first is justified by age; following the cousin's lead on the nose greeting is the key judgement.`,
    concepts: ["rj02.who-first", "rj02.room-order", "rj02.kisses", "rj02.follow-lead", "rj02.asking-after"],
    difficulty: 3,
  },
];

export default exam;
