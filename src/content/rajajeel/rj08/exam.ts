import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "rj08-x1",
    type: "decision",
    prompt: md`At a wedding, an older man you barely know says to you: "حياك عندنا في الديوانية." He does not mention a day. Best response?`,
    options: [
      { text: "الله يحييك، تسلم، إن شاء الله. If he later names a day or repeats it, go.", score: 1, feedback: "A warm reply to what is probably a courtesy, with the door left open for a genuine invitation." },
      { text: "Ask for the address and say you will come tomorrow.", score: 0.4, feedback: "Forcing a general courtesy into a plan can put him on the spot." },
      { text: "شكرا.", score: 0.2, feedback: "Too thin. حياك is answered with الله يحييك." },
    ],
    explanation: md`Read the signals: no day, no repetition, said in passing. Answer the formula, do not force a plan.`,
    concepts: ["rj08.genuine-vs-courtesy", "rj08.invitation-ritual"],
    difficulty: 2,
  },
  {
    id: "rj08-x2",
    type: "order",
    prompt: "A friend's father has visited you at home. Put your actions in order, from his arrival to his departure.",
    items: ["Open the door: حياك الله، تفضل", "Seat him at the head of the majlis", "Serve coffee with the right hand", "Serve him first at the meal and keep offering", "Answer تامرون على شي؟ with سلامتك", "Walk him to his car: نورتنا، لا تقطع"],
    explanation: md`The host opens, seats, serves, keeps offering, answers the leaving question and sees the guest off.`,
    concepts: ["rj08.hosting-cycle"],
    difficulty: 1,
  },
  {
    id: "rj08-x3",
    type: "multi",
    prompt: "You invited two colleagues to lunch. An older colleague who joined uninvited insists on paying and says \"والله ما يدفع غيري\". Which responses are appropriate? (Select all that apply.)",
    options: [
      "One respectful attempt: ما يصير يا بو فلان، العزيمة عزيمتي",
      "Yield after his oath: الله يكثر خيرك، ما تقصر",
      "Swear back: والله ما تدفع",
      "Plan to host him next time: المرة الياية علي",
      "Pay behind his back after he has sworn",
    ],
    answer: [0, 1, 3],
    explanation: md`One attempt honours your invitation; yielding honours his oath and his age (إبرار المقسم); claiming the next one keeps the balance.`,
    concepts: ["rj08.bill-fight"],
    difficulty: 2,
  },
  {
    id: "rj08-x4",
    type: "mcq",
    prompt: md`You hand a gift to your host, who says "ما كان له داعي." The giver's usual reply is:`,
    options: ["العفو", "ما يغلى عليك", "صح، كلفني وايد", "وإياك"],
    answer: 1,
    explanation: md`ما يغلى عليك: nothing is too dear for you. Never mention the price.`,
    concepts: ["rj08.gifts"],
    difficulty: 1,
  },
  {
    id: "rj08-x5",
    type: "decision",
    prompt: md`You need a colleague in procurement to send you a copy of a signed contract annex. Which WhatsApp message is best?`,
    options: [
      { text: "السلام عليكم بو أحمد، شلونك؟ عندي طلب إذا ما عليك أمر: محتاج نسخة من ملحق العقد الفلاني لمراجعة الجدول الزمني. متى يناسبك ترسلها؟ وإذا مو عندك، دلني على اللي عنده. تسلم.", score: 1, feedback: "Greeting, context, one clear ask, his timing, a way out, thanks." },
      { text: "أبي ملحق العقد اليوم.", score: 0.1, feedback: "An order, with no greeting and no softener." },
      { text: "السلام عليكم، آسف والله على الإزعاج، أدري إنك مشغول وايد، سامحني، بس محتاج ...", score: 0.4, feedback: "Polite, but the apologies bury the ask and lower your standing." },
    ],
    explanation: md`A dignified request is clear, brief and easy to refuse.`,
    concepts: ["rj08.request-dignity"],
    difficulty: 2,
  },
  {
    id: "rj08-x6",
    type: "mcq",
    prompt: md`Which reply is a firm commitment rather than a maybe?`,
    options: ["خلني أشوف", "إن شاء الله (flat, nothing more)", "أبشر بعزك", "والله صعبة، بس بحاول"],
    answer: 2,
    explanation: md`أبشر بعزك is a strong promise; answer الله يعزك، تسلم. The others leave the outcome open.`,
    concepts: ["rj08.helper-replies"],
    difficulty: 1,
  },
  {
    id: "rj08-x7",
    type: "decision",
    prompt: md`A friend's father asks you to help his nephew skip the queue for an appointment at a government office where you have a contact. Best response?`,
    options: [
      { text: "يا عمي طلبك على راسي، بس المواعيد بالدور وما أقدر أقدمه على غيره. اللي أقدر عليه أسأل لك عن أقرب موعد متاح وأتأكد إن أوراقه كاملة.", score: 1, feedback: "Warmth, a clear no to the bypass, the rule as obstacle, proper help." },
      { text: "أبشر يا عمي.", score: 0.1, feedback: "An أبشر you should not keep. Either you bend a rule or you break a promise." },
      { text: "Say nothing and hope he forgets.", score: 0, feedback: "Silence is the coldest refusal, and he will not forget." },
    ],
    explanation: md`Refuse the bypass, not the man, and give him the help that is proper.`,
    concepts: ["rj08.wasta-no", "rj08.soft-no"],
    difficulty: 2,
  },
  {
    id: "rj08-x8",
    type: "multi",
    prompt: "You forgot to call your cousin on the day of his promotion, and he mentions it with some hurt. Which belong in a good repair? (Select all that apply.)",
    options: [
      "حقك علي، والله فاتتني",
      "Congratulate him properly now: مبروك، الله يوفقك",
      "حقك علي، بس إنت بعد ما اتصلت يوم ...",
      "Visit or invite him soon to mark it",
      "Explain at length how busy you were",
    ],
    answer: [0, 1, 3],
    explanation: md`Own it, congratulate him, and mark the repair in person. A "but" or a long excuse cancels the apology.`,
    concepts: ["rj08.apology"],
    difficulty: 2,
  },
  {
    id: "rj08-x9",
    type: "decision",
    prompt: md`Your neighbour helped you get your car to a garage last week. Today you see him at the mosque. What do you do?`,
    options: [
      { text: "Greet him and thank him again: الله يعطيك العافية على اللي سويته، والله ما قصرت، and tell him the car is fixed; offer help if he ever needs it.", score: 1, feedback: "Thanks repeated, the loop closed, reciprocity offered." },
      { text: "Greet him normally; you already thanked him last week.", score: 0.4, feedback: "Polite, but the second thanks and the news of the car are what people remember." },
      { text: "Avoid him so as not to seem to need more help.", score: 0, feedback: "Avoiding a helper reads as ingratitude." },
    ],
    explanation: md`Closing the loop: thank promptly, report how it ended, and remember the favour.`,
    concepts: ["rj08.thank-after"],
    difficulty: 1,
  },
  {
    id: "rj08-x10",
    type: "short",
    prompt: md`Your uncle invites the whole family to a lunch on Friday, but you have promised to take a visiting Dutch business partner to dinner on Thursday and he now asks to meet on Friday instead because his flight changed. Write (1) what you say to your uncle and (2) what you say to your partner (in English), keeping both relationships intact.`,
    rubric: [
      "To the uncle: thanks and a blessing first, his name or يا عمي, regret (والله ودي), a short true reason, and no bare refusal.",
      "Offers the uncle an alternative or partial attendance (coming for coffee after lunch, or visiting him later that week) and follows through.",
      "Considers that family occasions carry weight in Kuwait: weighs whether the partner can be met at another time before declining the uncle.",
      "To the partner: a clear, polite English answer proposing a concrete alternative time.",
      "Avoids false promises to either side (no أبشر or yes that cannot be kept).",
    ],
    modelAnswer: md`First I check whether my partner can meet on Saturday morning or Friday evening, since my uncle's family lunch matters.

To my partner: "Friday lunchtime is a family commitment I can't move, but I'd be glad to meet you on Friday evening at seven, or Saturday morning before your flight. Which suits you?"

To my uncle (if I can attend after all): "الله يحييك يا عمي، أكيد إن شاء الله، تسلم."
If I cannot: "الله يحييك يا عمي، تسلم على العزيمة. والله ودي، بس عندي ضيف من برا رحلته تغيرت وما عنده إلا الجمعة. إن شاء الله أمر عليكم بعد الغدا على القهوة، وإذا ما لحقت أييك السبت."
Then I go, as promised.`,
    explanation: md`The answer weighs the two obligations, protects the family occasion where possible, and in every case gives thanks, regret, a true reason and a concrete alternative. Each promise made is one that can be kept.`,
    concepts: ["rj08.soft-no", "rj08.invitation-ritual", "rj08.abshir-commitment"],
    difficulty: 3,
  },
];

export default exam;
