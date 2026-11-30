import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "rj06-x1",
    type: "decision",
    prompt: md`Your uncle's friend, بو مشاري, asks you at the diwaniya: تقدر تشوف لي موعد بالوزارة لولدي؟ You can find out the right person but cannot promise a result. Best reply?`,
    options: [
      { text: "أبشر يا بو مشاري، باچر أسأل منو المسؤول وأرد عليك إن شاء الله.", score: 1, feedback: "Warm yes, kunya, a specific step and a time, and no promise you cannot keep." },
      { text: "تم.", score: 0.2, feedback: "Peer register to an elder, and no specifics." },
      { text: "والله العظيم بخلصها لك.", score: 0.1, feedback: "A heavy oath, and a promise about an outcome outside your hands." },
      { text: "إن شاء الله.", score: 0.4, feedback: "Sincere but vague: it can be heard as 'maybe'." },
    ],
    explanation: md`أبشر binds you: scope it to what you control and make it specific. With an elder use his kunya and avoid تم.`,
    concepts: ["rj06.commitment", "rj06.register-shift"],
    difficulty: 2,
  },
  {
    id: "rj06-x2",
    type: "mcq",
    prompt: md`A colleague tells you: أخوي سوا حادث أمس، بس الحمد لله سليم. What do you say first?`,
    options: ["لا حول ولا قوة إلا بالله، الحمد لله على سلامته", "ما شاء الله", "شدعوة!", "صج؟ هههه"],
    answer: 0,
    explanation: md`Bad news gets the formula first, then the thing that matters: he is safe. ما شاء الله is for good things; شدعوة protests excess.`,
    concepts: ["rj06.reaction-weight"],
    difficulty: 1,
  },
  {
    id: "rj06-x3",
    type: "multi",
    prompt: "You are writing on WhatsApp to a senior director you have met once. Which belong in the message? (Select all that apply.)",
    options: ["السلام عليكم and صباح الخير", "Your name and department", "لو تكرمت before the request", "تم at the end", "A blessing such as الله يعطيك العافية", "A sticker"],
    answer: [0, 1, 2, 4],
    explanation: md`Semi-formal register: full greeting, who you are, softened request, blessing. تم and stickers belong to peers.`,
    concepts: ["rj06.written-register", "rj06.softeners"],
    difficulty: 1,
  },
  {
    id: "rj06-x4",
    type: "order",
    prompt: "Order these from the most casual to the most respectful way of saying yes to a request.",
    items: ["أوكي", "تم", "إن شاء الله، باچر الصبح", "أبشر، على راسي"],
    explanation: md`أوكي and تم are peer register; إن شاء الله with a time is polite and specific; أبشر and على راسي honour the person who asked.`,
    concepts: ["rj06.commitment", "rj06.register-shift"],
    difficulty: 2,
  },
  {
    id: "rj06-x5",
    type: "mcq",
    prompt: md`Which sentence is natural Kuwaiti for "I want to come with you tomorrow, but I have a lot of work now"?`,
    options: [
      "أبي أيي وياكم باچر، بس عندي شغل وايد الحين",
      "أريد أن آتي معكم غداً، لكن لدي عمل كثير الآن",
      "بدي إجي معكم بكرة، بس عندي شغل كتير هلق",
      "عايز آجي معاكم بكرة، بس عندي شغل كتير دلوقتي",
    ],
    answer: 0,
    explanation: md`أبي، أيي، ويا، باچر، وايد، الحين are Kuwaiti. The second is formal Arabic, the third Levantine, the fourth Egyptian.`,
    concepts: ["rj06.core-words"],
    difficulty: 1,
    diagnostic: true,
  },
  {
    id: "rj06-x6",
    type: "decision",
    prompt: md`Your grandfather's guest, whom you have just met, calls across the majlis: يا ولدي! You were looking at your phone. Best response?`,
    options: [
      { text: "Put the phone away, turn to him fully: سم يا عمي.", score: 1, feedback: "Phone away and سم يا عمي: full attention and respect." },
      { text: "Look up: هاه؟", score: 0, feedback: "هاه to an elder sounds rude, and the phone makes it worse." },
      { text: "Keep the phone, answer نعم.", score: 0.4, feedback: "Polite word, half attention." },
    ],
    explanation: md`سم is the respectful answer to a call; the phone goes away first.`,
    concepts: ["rj06.sam"],
    difficulty: 1,
  },
  {
    id: "rj06-x7",
    type: "mcq",
    prompt: md`Why do careful speakers avoid heavy oaths such as والله العظيم over small things, while using a light والله freely?`,
    options: [
      "The Qur'an distinguishes the habitual oath (لغو اليمين) from deliberate oaths and asks people to guard their oaths; oath inflation also reduces trust",
      "والله is forbidden in all forms",
      "Oaths are only allowed in court",
      "Heavy oaths are a Levantine habit only",
    ],
    answer: 0,
    explanation: md`لا يؤاخذكم الله باللغو في أيمانكم (2:225, 5:89) and واحفظوا أيمانكم (5:89). Light emphasis is everyday speech; heavy oaths are kept for when you must be believed.`,
    concepts: ["rj06.wallah"],
    difficulty: 2,
  },
  {
    id: "rj06-x8",
    type: "decision",
    prompt: md`At a ministry workshop, a senior engineer you barely know praises your presentation: والله خوش عرض، ما شاء الله. Best reply?`,
    options: [
      { text: "شكراً.", score: 0.4, feedback: "Polite but thin; praise from a senior deserves a blessing back." },
      { text: "تسلم، ما تقصر، الله يحفظك.", score: 1, feedback: "Thanks, a blessing back, no over-familiarity. The safest fit." },
      { text: "فديتك!", score: 0.1, feedback: "Too familiar for a senior you barely know." },
      { text: "I know, thanks.", score: 0, feedback: "English and no modesty." },
    ],
    explanation: md`A compliment from a senior gets thanks and a blessing, not an endearment. Modesty (not claiming the praise) fits الحشمة.`,
    concepts: ["rj06.register-shift", "rj06.endearments"],
    difficulty: 2,
  },
  {
    id: "rj06-x9",
    type: "short",
    prompt: md`Your close friend texts: وينك يا رجال؟ ما تبين! تعال الديوانية الليلة. Write your reply (Kuwaiti, 2 to 3 lines). Then your grandfather's friend بو عبدالعزيز calls you and says: وينك يا ولدي؟ ما نشوفك. Write your spoken reply (2 to 3 lines). Explain in one English sentence the main difference.`,
    rubric: [
      "Friend reply is in casual Kuwaiti (فديتك or يالغالي, الحين، باچر، وايد، تم) and gives a clear answer about tonight.",
      "Elder reply opens with a respectful return (هلا والله يا بو عبدالعزيز or يا عمي) and asks after him (شلونك؟ عساك بخير).",
      "Elder reply apologises properly (السموحة، مقصر) and gives a brief reason without excuses piling up.",
      "Elder reply commits specifically and warmly (إن شاء الله أمر عليكم...) and closes with a blessing (الله يحفظك).",
      "The English sentence names the register shift: peer endearments and تم for the friend; kunya, apology, blessing and أبشر-type commitment for the elder.",
    ],
    modelAnswer: md`Friend: هلا فديتك، والله الشغل وايد هالأسبوع. تم، الليلة أيي بس متأخر شوي، الساعة عشر.

بو عبدالعزيز: هلا والله يا بو عبدالعزيز، شلونك؟ عساك بخير. السموحة والله، مقصر معاكم، الشغل بالوزارة وايد هالفترة. إن شاء الله أمر عليكم الخميس، الله يحفظك.

Difference: with my friend I use endearments and تم; with the elder I use his kunya, ask after him, apologise properly, commit to a day and close with a blessing.`,
    explanation: md`The same message (I have been busy, I will come) in two registers. The elder version adds the kunya, the asking-after, a fuller apology (مقصر), a specific day and a blessing.`,
    concepts: ["rj06.register-shift", "rj06.endearments", "rj06.commitment"],
    difficulty: 3,
  },
];

export default exam;
