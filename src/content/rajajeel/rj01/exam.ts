import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "rj01-x1",
    type: "decision",
    prompt: md`You enter your uncle's diwaniya. Before you can speak, an older man near the door says السلام عليكم to you. Best response?`,
    options: [
      { text: "وعليكم السلام ورحمة الله وبركاته, stand or step to him at once, shake his hand warmly, then greet the room.", score: 1, feedback: "A full reply and a warm recovery. The slip (you should have greeted first) is forgotten if the recovery is generous." },
      { text: "وعليكم السلام, then carry on to your uncle.", score: 0.4, feedback: "Correct but minimal, and after a slip the reply should be fuller and warmer." },
      { text: "Nod and smile, then greet your uncle first because he is the host.", score: 0, feedback: "A greeting without a reply is the one thing that is always wrong." },
    ],
    explanation: md`The younger and the arriving man greet first; when that fails, reply with better than you received (النساء 86) and go to him.`,
    concepts: ["rj01.greet-first", "rj01.reply-pattern"],
    difficulty: 2,
  },
  {
    id: "rj01-x2",
    type: "multi",
    prompt: "Your friend's father, بو عبدالله, tells you: يعطيك العافية يا ولدي، الله يرحم والديك (you helped at his son's wedding). Which elements belong in a good reply? (Select all that apply.)",
    options: [
      "الله يعافيك",
      "ويرحم والديك",
      "His kunya: يا بو عبدالله",
      "A modest deflection such as ما سويت شي or واجبنا",
      "An account of how tiring the work was",
    ],
    answer: [0, 1, 2, 3],
    explanation: md`Reply to each formula (الله يعافيك, ويرحم والديك), honour him with his kunya, and deflect the thanks. Describing your effort turns modesty into a claim.`,
    concepts: ["rj01.reply-pattern", "rj01.kunya", "rj01.values"],
    difficulty: 2,
  },
  {
    id: "rj01-x3",
    type: "decision",
    prompt: md`A senior colleague at the ministry asks you on Sunday to prepare a short note for the وكيل by Tuesday. You know you cannot finish it before Wednesday because of a site visit. What do you say?`,
    options: [
      { text: "Explain now, politely, that the site visit takes Monday and offer Wednesday morning, or a shorter version by Tuesday.", score: 1, feedback: "Honest early, with options. This keeps your word worth something." },
      { text: "أبشر, and hope to fit it in.", score: 0.1, feedback: "An أبشر you cannot keep breaks الوفاء بالكلمة and damages trust more than a clear answer." },
      { text: "Say nothing now and send it Wednesday with an apology.", score: 0.2, feedback: "Silence followed by a late delivery is the worst of both." },
    ],
    explanation: md`أبشر is a promise. When you cannot keep it, an early, respectful counter-offer honours both the senior and the value.`,
    concepts: ["rj01.word", "rj01.values"],
    difficulty: 2,
  },
  {
    id: "rj01-x4",
    type: "mcq",
    prompt: md`Which explanation best accounts for why small acts of courtesy carry so much weight in Kuwait?`,
    options: [
      "They are required by law",
      "In a small, dense society, acts are seen, retold, attached to the family name and become the basis of trust",
      "They are only important to the older generation",
      "They are a recent fashion spread by social media",
    ],
    answer: 1,
    explanation: md`Religion grounds many of the customs; the small, interconnected society makes them consequential, because reputation travels quickly and attaches to the family.`,
    concepts: ["rj01.reputation", "rj01.code"],
    difficulty: 1,
  },
  {
    id: "rj01-x5",
    type: "order",
    prompt: "Order the full sequence of a correct visit to a family diwaniya.",
    items: [
      "Phone away at the door",
      "السلام عليكم to the room",
      "Greet the host and elders, then the rest in the room's order",
      "A modest seat; offer to serve",
      "Listen, reply to every greeting and blessing",
      "Stand, take leave of host and elders: تامرون على شي؟",
    ],
    explanation: md`The visit opens and closes through the same people: host and elders. Everything in between is listening and replying.`,
    concepts: ["rj01.respect-acts", "rj01.reply-pattern", "rj01.diwaniya"],
    difficulty: 1,
  },
  {
    id: "rj01-x6",
    type: "decision",
    prompt: md`At a family lunch, an older relative asks you in front of others about a cousin's wife, using her first name. Later, a man you do not know well asks: شلون الأهل؟ How do you reply to the second question?`,
    options: [
      { text: "بخير، يسلمون عليك, without naming anyone.", score: 1, feedback: "Matches the discretion of his question (الحشمة)." },
      { text: "Name your wife and say she is fine, since the elder used first names earlier.", score: 0.2, feedback: "An elder relative within the family may use names; with a man you do not know well, keep to الأهل." },
      { text: "Ask him what he means by الأهل.", score: 0.1, feedback: "It is a standard question; answer in kind." },
    ],
    explanation: md`Inside a close family, naming may be normal; with outsiders and in a diwaniya, women's names are kept private. Families and generations vary, so follow the setting.`,
    concepts: ["rj01.hashma-names", "rj01.address-choice"],
    difficulty: 2,
  },
  {
    id: "rj01-x7",
    type: "mcq",
    prompt: md`You meet your father's old friend for the first time at an Eid visit. You do not know his kunya. Which choice is best?`,
    options: [
      "Use his first name, since your father introduced you",
      "Guess a kunya based on his first name",
      "Use يا عمي, listen for what others call him, then use his kunya",
      "Avoid addressing him at all",
    ],
    answer: 2,
    explanation: md`Start safe, listen, find out discreetly (ask your father), then use the kunya consistently and save it in your phone.`,
    concepts: ["rj01.kunya", "rj01.address-choice"],
    difficulty: 1,
  },
  {
    id: "rj01-x8",
    type: "multi",
    prompt: "Which of these replies would be heard as cold or out of place in a Kuwaiti diwaniya? (Select all that apply.)",
    options: [
      "Answering يعطيك العافية with Thanks!",
      "Answering هلا والله، هلا والله with a bare هلا",
      "Answering تسلم with الله يسلمك",
      "Answering شلونك؟ with بخير and nothing more",
      "Answering الحمد لله على السلامة with الله يسلمك",
    ],
    answer: [0, 1, 3],
    explanation: md`English replies, weaker replies to warm greetings, and not returning the question are the three common cold signals. The other two are the correct pairs.`,
    concepts: ["rj01.paired-turns", "rj01.reply-pattern"],
    difficulty: 2,
  },
  {
    id: "rj01-x9",
    type: "short",
    prompt: md`A Dutch colleague will join you at a Kuwaiti diwaniya next week. Write a short briefing for him, in English, of no more than eight bullet points: what to do from the door to leaving, and which three Arabic replies he should learn (write them in Arabic with a gloss), and why replies matter.`,
    rubric: [
      "Covers entering: greet the room, then host and elders, handshakes in the room's order.",
      "Covers sitting: modest seat, no soles of the feet towards anyone, phone away, right hand for the cup.",
      "Covers standing for elders who enter, and leaving through the host.",
      "Gives three correct pairs in Arabic with glosses (for example حياك الله and الله يحييك; تسلم and الله يسلمك; يعطيك العافية and الله يعافيك).",
      "Explains in one line why replies matter (paired courtesies: a missing reply reads as coldness).",
      "Concise, practical, at most eight bullets, and notes that customs vary so he should follow the host.",
    ],
    modelAnswer: md`- **At the door:** phones away; follow me in.
- **Greeting:** I will say السلام عليكم to the room; then we shake hands with the host and the elders first, then everyone else in the order the room goes.
- **Sitting:** take a seat lower down, not at the head of the room. Never point the soles of your feet at anyone.
- **Coffee:** take and return the cup with your right hand. A small shake of the cup when handing it back means you have had enough.
- **Elders arriving:** when an older man comes in, stand with everyone and sit after he does.
- **Three replies:** حياك الله (welcome) is answered with الله يحييك; تسلم (thank you, bless you) with الله يسلمك; يعطيك العافية (may God give you health) with الله يعافيك.
- **Why replies matter:** courtesies here come in pairs. Giving the reply, even with an accent, shows warmth; silence reads as coldness.
- **Leaving:** we stand and take leave of the host together. Customs vary between houses, so when unsure, copy me.`,
    explanation: md`A strong briefing is short, ordered from door to departure, and gives a few correct pairs with the reason they matter. Coffee is covered in depth in rj04.`,
    concepts: ["rj01.respect-acts", "rj01.paired-turns", "rj01.diwaniya", "rj01.follow-host"],
    difficulty: 2,
  },
];

export default exam;
