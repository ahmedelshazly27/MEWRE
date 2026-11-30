import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "rj10-x1",
    type: "decision",
    prompt: md`On the same evening you have a cousin's wedding at 8 pm and the عزاء of a neighbour's father at 9 pm. Which plan is best?`,
    options: [
      { text: "Go to the wedding, congratulate every man in the line, leave after coffee; at the عزاء, enter quietly, عظم الله أجركم to each man of the family, sit briefly, leave quietly.", score: 1, feedback: "Both duties done, and the register switched completely between them." },
      { text: "Skip the عزاء: a wedding and a condolence on the same night do not mix.", score: 0.2, feedback: "There is no such rule. Men often attend both; skipping a neighbour's عزاء is noticed." },
      { text: "Go to both, and at the عزاء tell people you came from the wedding.", score: 0.1, feedback: "Bringing the joy of one room into the grief of the other is the core register mistake." },
    ],
    explanation: md`The same evening can hold مبروك and عظم الله أجركم. The skill is the switch of register at the door.`,
    concepts: ["rj10.register", "rj10.wedding", "rj10.condolence"],
    difficulty: 2,
  },
  {
    id: "rj10-x2",
    type: "multi",
    prompt: "Match each formula with its correct reply. Which of these pairs are correct? (Select all that apply.)",
    options: [
      "عظم الله أجركم → شكر الله سعيك",
      "ما تشوف شر → الشر ما يجيك",
      "عساكم من عواده → ومن الفايزين",
      "عقبالك → الله يسمع منك",
      "تقبل الله منا ومنكم → منا ومنكم",
      "يعطيك العافية → العفو",
    ],
    answer: [0, 1, 3, 4],
    explanation: md`عساكم من عواده gets ومن عواده (ومن الفايزين answers من العايدين). يعطيك العافية gets الله يعافيك (العفو answers مشكور).`,
    concepts: ["rj10.reply-system"],
    difficulty: 2,
    diagnostic: true,
  },
  {
    id: "rj10-x3",
    type: "decision",
    prompt: md`At the end of a meeting the وكيل says: يعطيك العافية، أبي التقرير الأحد. You know Sunday is possible only if you skip a site visit he himself approved. Best reply?`,
    options: [
      { text: "الله يعافيك طال عمرك. أقدر أسلمه الأحد إذا أجلنا زيارة الموقع، أو الثلاثاء إذا نروح الموقع أول. شنو تفضل؟", score: 1, feedback: "Reply to the blessing, then put the trade-off to him respectfully and let him choose." },
      { text: "أبشر طال عمرك.", score: 0.3, feedback: "You would then either miss the date or silently cancel an approved visit. Both cost trust." },
      { text: "العفو. Then email him later about the clash.", score: 0.2, feedback: "Wrong reply to يعطيك العافية, and the clash raised too late." },
    ],
    explanation: md`يعطيك العافية gets الله يعافيك; أبشر is a promise; with a senior, give him the choice rather than a promise you cannot keep.`,
    concepts: ["rj10.ministry", "rj10.reply-system"],
    difficulty: 3,
  },
  {
    id: "rj10-x4",
    type: "order",
    prompt: "Order an عزاء visit.",
    items: [
      "Read the obituary for the men's venue and hours, and whether it is phone only",
      "Phone on silent before you enter",
      "Quiet السلام عليكم at the door",
      "عظم الله أجركم to each man of the family, with a handshake",
      "Sit briefly; coffee with the right hand; little and low talk",
      "Leave quietly, with the formula again to the nearest family member",
    ],
    explanation: md`Check first, silence the phone, greet quietly, give each man the formula, sit briefly, leave quietly.`,
    concepts: ["rj10.condolence"],
    difficulty: 1,
  },
  {
    id: "rj10-x5",
    type: "decision",
    prompt: md`At a diwaniya, an older man you do not know tells you his wife is in hospital. What do you say?`,
    options: [
      { text: "Say nothing, since you do not know him.", score: 0.1, feedback: "A man who shares news of illness expects the wish, stranger or not." },
      { text: "ما تشوف شر يا عمي، الله يشفيها.", score: 1, feedback: "The standard formula to the family of a sick person, with a dua for her, and no questions about her condition." },
      { text: "شفيها؟ شنو قال الدكتور؟", score: 0, feedback: "Medical questions about another man's wife are intrusive, especially from a stranger. Give the formula and the dua." },
    ],
    explanation: md`The family of a sick person receives the same wish (ما تشوف شر) with a dua for the patient. Note الحشمة: you do not ask about another man's wife.`,
    concepts: ["rj10.sick-visit", "rj10.diwaniya-visit"],
    difficulty: 2,
  },
  {
    id: "rj10-x6",
    type: "mcq",
    prompt: md`Why does the master table list الله يسلمك or الله يحفظك as the safe reply to a blessing you do not know?`,
    options: [
      "Because they are the replies to every formula",
      "Because returning a blessing, warmly, satisfies the core rule of the reply system even when the exact pair is unknown",
      "Because they are the most formal replies",
      "Because silence is acceptable only with strangers",
    ],
    answer: 1,
    explanation: md`They are not the exact reply to everything, but a blessing back keeps the exchange warm and equal, which is what the system demands; then learn the exact reply from an elder.`,
    concepts: ["rj10.reply-system"],
    difficulty: 2,
  },
  {
    id: "rj10-x7",
    type: "decision",
    prompt: md`Eid morning. Your senior colleague at the ministry has invited you to his family diwaniya at 7 am; your grandparents expect the family at 7 am too. What do you do?`,
    options: [
      { text: "Go to your grandparents first, then the colleague's diwaniya later in the morning or on the second day of Eid, and call him if you are delayed.", score: 1, feedback: "Elders first. Your colleague, as a Kuwaiti, will understand and respect the order." },
      { text: "Go to the colleague first; it is good for your career.", score: 0.1, feedback: "Putting work before grandparents on Eid morning is noticed in your family, and the colleague would not expect it." },
      { text: "Skip the colleague's invitation; work and Eid do not mix.", score: 0.4, feedback: "No need to skip: Eid visits continue over several days. A later visit or a call honours him." },
    ],
    explanation: md`Eid order: the eldest first, family before others. Visits continue over the days of Eid.`,
    concepts: ["rj10.eid", "rj10.register"],
    difficulty: 2,
  },
  {
    id: "rj10-x8",
    type: "multi",
    prompt: "At the Friday family lunch, which of these will your elders notice favourably? (Select all that apply.)",
    options: [
      "Greeting your grandfather before your cousins",
      "Waiting for the eldest to start eating",
      "Passing dishes to the elders first",
      "Thanking the cook: تسلم إيدچ",
      "Answering متى نفرح فيك؟ with a short explanation of your career plans",
      "Saying دايمة after the meal",
    ],
    answer: [0, 1, 2, 3, 5],
    explanation: md`The personal question is best answered with a smile and a dua (إن شاء الله قريب، ادعوا لي), not a career explanation.`,
    concepts: ["rj10.family-elders"],
    difficulty: 1,
  },
  {
    id: "rj10-x9",
    type: "decision",
    prompt: md`In the ministry WhatsApp group, a colleague posts that his mother has died. What do you post?`,
    options: [
      { text: "إنا لله وإنا إليه راجعون، عظم الله أجرك يا بو فلان، الله يرحمها ويغفر لها. Then attend the عزاء if it is open, or call him if condolences are by phone.", score: 1, feedback: "The exact formulas, his kunya, no emoji, then the real visit or call." },
      { text: "A sad emoji and a prayer-hands sticker.", score: 0.1, feedback: "Stickers are not condolences. Write the formula." },
      { text: "البقية في حياتك.", score: 0.3, feedback: "Understood, but not the Kuwaiti formula. Use عظم الله أجرك." },
    ],
    explanation: md`Written condolences use the same exact formulas as spoken ones. The message does not replace the visit or the call.`,
    concepts: ["rj10.condolence", "rj10.ministry"],
    difficulty: 2,
  },
  {
    id: "rj10-x10",
    type: "short",
    prompt: md`Write the outline of your own week of practice for the month after this track: the daily ten minutes, one real-life step for each day of the week, and the four phrases from this track you are least sure of and whom you will ask about them. Explain in one or two sentences why the routine is built this way.`,
    rubric: [
      "Gives a daily routine of about ten minutes that includes saying replies out loud from memory (retrieval), not just reading.",
      "Spreads practice across days with reviews at growing intervals (spacing), rather than one long session.",
      "Gives a real-life step for each day of the week tied to actual settings (ministry, diwaniya, family lunch, a call to an elder).",
      "Names four specific uncertain phrases from the track (for example the reply to دايمة, Eid replies, greeting order, kissing customs) and a specific older relative to ask.",
      "Explains the rationale: retrieval practice, spacing and feedback from real gatherings and elders.",
    ],
    modelAnswer: md`**Daily (10 minutes, after the evening prayer):** 3 minutes phrase-drill on the mixed deck, saying each reply aloud before revealing it; 3 minutes rehearsing tomorrow's real situation aloud from the door to the goodbye; 2 minutes of due flashcards; 2 minutes logging one phrase I heard today and one I was unsure of.

**Weekly:** Sunday: طال عمرك, أبشر and تامر على شي in my meeting with the director. Monday: call my great-uncle. Tuesday: review the log. Wednesday: ask my father about one phrase. Thursday: my uncle's diwaniya, listening for one formula I do not use. Friday: lunch at البيت العود: eldest first, serve, thank the cook, دايمة. Saturday: re-drill the week's misses.

**Four phrases to check, and with whom:** the reply to دايمة in our family (my father); whether we say ومن عواده or عساك من عواده (my grandmother); the order we go round in my uncle's diwaniya (my uncle); whether our family uses the nose greeting with my grandfather's friends (my father).

**Why:** saying replies from memory strengthens them more than reading; short daily sessions at growing gaps last longer than one long session; and the real gatherings and my elders give the feedback that the app cannot.`,
    explanation: md`The plan is judged on retrieval, spacing, real-life feedback and honest gaps. Any reasonable week with those four elements is good.`,
    concepts: ["rj10.practice"],
    difficulty: 2,
  },
];

export default exam;
