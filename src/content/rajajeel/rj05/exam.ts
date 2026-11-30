import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "rj05-x1",
    type: "decision",
    prompt: md`On the same evening you go first to a colleague's wedding dinner and then, an hour later, to the عزاء of a neighbour. At the عزاء a man you met at the wedding greets you. Best response?`,
    options: [
      { text: "A quiet handshake, then the family line with عظم الله أجركم; no mention of the wedding there.", score: 1, feedback: "Each occasion has its own register; at a عزاء, joy talk is out of place." },
      { text: "هلا والله! What a wedding it was, ما شاء الله.", score: 0, feedback: "Talking about a celebration at a عزاء is a serious lapse." },
      { text: "مبروك again for your friend's wedding.", score: 0.1, feedback: "مبروك has no place at a عزاء." },
    ],
    explanation: md`The register follows the occasion you are in, not the one you came from.`,
    concepts: ["rj05.azza-conduct", "rj05.wedding-wishes"],
    difficulty: 2,
  },
  {
    id: "rj05-x2",
    type: "multi",
    prompt: "Which replies are correct? (Select all that apply.)",
    options: [
      "ما تشوف شر / الشر ما يجيك",
      "عظم الله أجركم / الله يبارك فيك",
      "مبارك عليكم الشهر / علينا وعليكم",
      "يتربى في عزكم / آمين، الله يبارك فيك",
      "تقبل الله / منا ومنكم",
      "أحسن الله عزاكم / الحمد لله على السلامة",
    ],
    answer: [0, 2, 3, 4],
    explanation: md`عظم الله أجركم is answered with أجرنا وأجركم; أحسن الله عزاكم with شكر الله سعيك. Mixing joy and sorrow replies is the classic error.`,
    concepts: ["rj05.illness-formulas", "rj05.condolence-formulas", "rj05.ramadan-greetings", "rj05.birth-wishes"],
    difficulty: 2,
  },
  {
    id: "rj05-x3",
    type: "decision",
    prompt: md`Your uncle's friend, an elder, says to you at a family wedding: عقبال ما نفرح فيك. You are single. Best reply?`,
    options: [
      { text: "إن شاء الله يا عمي، الله يسمع منك", score: 1, feedback: "Acceptance and a prayer back, with respectful address." },
      { text: "مشكور يا عمي", score: 0.3, feedback: "Polite but thin: a wish is answered with a wish." },
      { text: "لا والله، مو الحين", score: 0, feedback: "Rejecting an elder's prayer in front of others is rude, even as a joke." },
    ],
    explanation: md`Any "may yours come next" wish is answered with إن شاء الله or الله يسمع منك.`,
    concepts: ["rj05.wedding-wishes"],
    difficulty: 1,
  },
  {
    id: "rj05-x4",
    type: "order",
    prompt: "A colleague is in hospital. Order your actions.",
    items: [
      "Message his brother: سلامات على أخوك، ما يشوف شر",
      "Ask when he is receiving visitors",
      "At the bed: سلامات، ما تشوف شر",
      "Pray: الله يشفيك، طهور إن شاء الله",
      "Leave within about 15 minutes, offering help",
      "On his return to work: الحمد لله على السلامة",
    ],
    explanation: md`Wish safety, ask before visiting, keep the visit short with a prayer, and close the occasion on his return.`,
    concepts: ["rj05.sick-visit", "rj05.illness-formulas"],
    difficulty: 2,
  },
  {
    id: "rj05-x5",
    type: "mcq",
    prompt: md`Which of these is the condolence formula taught in the hadith of Usama ibn Zayd (al-Bukhari and Muslim)?`,
    options: [
      "البقية في حياتك",
      "إن لله ما أخذ وله ما أعطى، وكل شيء عنده بأجل مسمى، فلتصبر ولتحتسب",
      "الله يتمم عليكم بخير",
      "طهور إن شاء الله",
    ],
    answer: 1,
    explanation: md`The Prophet's message to his grieving daughter: to God belongs what He took and what He gave, everything has its appointed term, so be patient and seek reward.`,
    concepts: ["rj05.condolence-formulas"],
    difficulty: 2,
  },
  {
    id: "rj05-x6",
    type: "decision",
    prompt: md`On Eid morning, your grandfather says to you: عساك من عواده. Best reply?`,
    options: [
      { text: "وإياك, with the head kiss or gesture your family uses", score: 1, feedback: "A blessing back with the gesture of respect." },
      { text: "Thanks, Eid Mubarak", score: 0.1, feedback: "English to a grandfather on Eid misses the occasion." },
      { text: "الله يسلمك", score: 0.3, feedback: "That answers safety wishes, not the Eid wish." },
    ],
    explanation: md`عساكم من عواده is answered with وإياكم (or ومنكم, وإنت من عواده, as your family says it).`,
    concepts: ["rj05.eid-greetings"],
    difficulty: 1,
  },
  {
    id: "rj05-x7",
    type: "decision",
    prompt: md`A friend proudly shows you photos of his newborn son, in front of his mother. You want to say the boy looks strong and healthy. How?`,
    options: [
      { text: "ما شاء الله تبارك الله، الله يحفظه، يتربى في عزكم", score: 1, feedback: "Praise guarded by ما شاء الله, then a protective prayer and the birth wish." },
      { text: "Wow, he is so big and strong!", score: 0.2, feedback: "Praise without ما شاء الله can make the family uneasy." },
      { text: "Say nothing, to be safe", score: 0.3, feedback: "Silence at a friend's joy reads as coldness. Praise, but guard it." },
    ],
    explanation: md`Praise of a child is always preceded by ما شاء الله or تبارك الله.`,
    concepts: ["rj05.mashallah-guard", "rj05.birth-wishes"],
    difficulty: 1,
  },
  {
    id: "rj05-x8",
    type: "multi",
    prompt: "A senior colleague returns from Hajj. Which are appropriate? (Select all that apply.)",
    options: [
      "الحمد لله على السلامة",
      "حج مبرور وذنب مغفور",
      "عمرة مقبولة",
      "Visiting him at home in the days after his return, if you are close",
      "مبروك ما جاكم",
    ],
    answer: [0, 1, 3],
    explanation: md`The return formula, the Hajj wish, and a visit if you are close. عمرة مقبولة is for the Umrah; مبروك ما جاكم is for a birth.`,
    concepts: ["rj05.hajj-greetings", "rj05.travel-pairs"],
    difficulty: 1,
  },
  {
    id: "rj05-x9",
    type: "short",
    prompt: md`Write the five lines you would most need in one busy week: (1) to the groom's father at a wedding; (2) at the bedside of a sick elder; (3) to each man in the line at a عزاء; (4) to colleagues on the first day of Ramadan; (5) on Eid morning to your uncle. For each, give the expected reply.`,
    rubric: [
      "Wedding: مبروك، الله يتمم عليكم بخير, reply آمين، الله يبارك فيك (or similar).",
      "Sick elder: سلامات or ما تشوف شر (reply الشر ما يجيك), or طهور إن شاء الله, with a prayer such as الله يشفيك.",
      "عزاء: عظم الله أجركم (or the combined form), reply أجرنا وأجركم or شكر الله سعيك.",
      "Ramadan: مبارك عليكم الشهر, reply علينا وعليكم (or رمضان كريم / الله أكرم).",
      "Eid: عيدكم مبارك or عساكم من عواده, with the correct reply.",
      "Formulas are exact and no reply is شكرا or a translation.",
    ],
    modelAnswer: md`1. مبروك يا عمي، الله يتمم عليكم بخير. Reply: آمين، الله يبارك فيك، عقبالك.
2. سلامات يا عمي، ما تشوف شر، طهور إن شاء الله. Reply: الشر ما يجيك، الله يسلمك.
3. عظم الله أجركم وأحسن عزاكم وغفر لميتكم. Reply: شكر الله سعيك.
4. مبارك عليكم الشهر. Reply: علينا وعليكم.
5. عيدكم مبارك يا عمي، عساكم من عواده. Reply: علينا وعليك، وإياك.`,
    explanation: md`Five occasions, five fixed pairs. Joy, illness, death and the religious year each have their own words; mixing them is the error people notice.`,
    concepts: ["rj05.wedding-wishes", "rj05.illness-formulas", "rj05.condolence-formulas", "rj05.ramadan-greetings", "rj05.eid-greetings"],
    difficulty: 2,
  },
];

export default exam;
