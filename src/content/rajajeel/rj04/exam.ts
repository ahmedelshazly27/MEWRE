import { md, type Question } from "../../schema";

const exam: Question[] = [
  {
    id: "rj04-x1",
    type: "order",
    prompt: "Order a complete diwaniya visit.",
    items: [
      "السلام عليكم from the threshold",
      "Greet the host and answer حياك الله with الله يحييك",
      "The handshake round",
      "Sit modestly, below the elders",
      "Take coffee with the right hand and shake the cup when done",
      "At a pause, go to the host: تامرون على شي؟",
      "Farewell: في أمان الله / في حفظ الله",
    ],
    explanation: md`The entrance and the leave-taking mirror each other around the host; coffee and the sitting come between.`,
    concepts: ["rj04.entering", "rj04.sadr", "rj04.shake", "rj04.leaving"],
    difficulty: 2,
  },
  {
    id: "rj04-x2",
    type: "decision",
    prompt: md`You have just sat down with your first coffee when an elder enters. You are holding the cup, and the server is standing in front of you waiting to take it. What do you do?`,
    options: [
      { text: "Finish or hand the cup back to the server at once (shaking it if you have had enough), stand, and greet the elder as he comes round.", score: 1, feedback: "Both duties done in two seconds: the server is not left waiting and the elder is stood for." },
      { text: "Stand holding the cup and shake the elder's hand with your left.", score: 0.2, feedback: "The left hand for an elder's greeting is worse than a moment's delay. Free your right hand first." },
      { text: "Stay seated until you have finished the coffee.", score: 0, feedback: "Coffee never outranks standing for an elder." },
    ],
    explanation: md`When courtesies collide, clear the smaller one fast (the cup) and give the larger one (the elder) its due.`,
    concepts: ["rj04.standing", "rj04.receiving"],
    difficulty: 2,
  },
  {
    id: "rj04-x3",
    type: "multi",
    prompt: "Which pairs are correct? (Select all that apply.)",
    options: [
      "نورت / النور نورك",
      "تامرون على شي؟ / سلامتك",
      "بأمان الله / في حفظ الله",
      "حياك الله / العفو",
      "الحمد لله (after a sneeze) / الله يرحمه",
    ],
    answer: [0, 1, 2],
    explanation: md`حياك الله is answered with الله يحييك; a sneeze with يرحمك الله. الله يرحمه is for the dead.`,
    concepts: ["rj04.welcome-replies", "rj04.leaving", "rj04.floor"],
    difficulty: 1,
    diagnostic: true,
  },
  {
    id: "rj04-x4",
    type: "decision",
    prompt: md`You are pouring coffee in your family's diwaniya. In the room: your father (the host), your friend, and بو مشعل, an elderly guest seated in the head of the room. Whom do you serve first?`,
    options: [
      { text: "بو مشعل, the elderly guest; then round to the right.", score: 1, feedback: "The guest of honour and eldest first. Your father, as host, honours him by having him served first." },
      { text: "Your father, as host.", score: 0.3, feedback: "The host is not served first in his own diwaniya when an honoured guest is present." },
      { text: "Your friend, who is nearest.", score: 0, feedback: "Nearest is not the rule; seniority and the guest come first." },
    ],
    explanation: md`Most senior or honoured guest first, then to the right (or by seniority in some families).`,
    concepts: ["rj04.serving"],
    difficulty: 2,
  },
  {
    id: "rj04-x5",
    type: "mcq",
    prompt: md`A guest hands his coffee cup back to you **still**, without shaking it. What does it mean?`,
    options: ["He has had enough", "He would like more", "The coffee was too bitter", "He wants tea instead"],
    answer: 1,
    explanation: md`A still cup asks for more; a shaken cup says enough.`,
    concepts: ["rj04.shake"],
    difficulty: 1,
  },
  {
    id: "rj04-x6",
    type: "decision",
    prompt: md`At a diwaniya, a man you have just met asks for your view on a decision by your minister that has been criticised in the press. Several men are listening. Best approach?`,
    options: [
      { text: "Give a brief, measured view on what is public, without criticising the minister or colleagues by name, and invite his view.", score: 1, feedback: "You take part without making yourself the ministry's source or critic." },
      { text: "Agree with the criticism to fit in with the room.", score: 0.1, feedback: "It will be repeated with your name and your ministry attached." },
      { text: "Explain the internal background to show you know.", score: 0, feedback: "Internal information shared in a diwaniya travels, and it is not yours to share." },
    ],
    explanation: md`Political talk is normal in diwaniyas, but as a government employee you speak briefly, publicly and without names.`,
    concepts: ["rj04.politics", "rj04.amana"],
    difficulty: 2,
  },
  {
    id: "rj04-x7",
    type: "multi",
    prompt: "Which are good practice in a diwaniya? (Select all that apply.)",
    options: [
      "Asking before taking a photo, and not posting what is said",
      "Stretching your legs towards the elders when the sitting is relaxed",
      "Declining the host's offer of a higher seat once, then accepting if he insists",
      "Taking a call in your seat so you do not leave the room",
      "Waiting for a pause before standing to leave",
    ],
    answer: [0, 2, 4],
    explanation: md`Legs towards elders and calls in your seat are both noticed. The others are the expected courtesies.`,
    concepts: ["rj04.amana", "rj04.sadr", "rj04.floor", "rj04.leaving"],
    difficulty: 1,
  },
  {
    id: "rj04-x8",
    type: "mcq",
    prompt: "The incense burner has just gone round a relative's home majlis after dinner. What does it most likely signal?",
    options: [
      "Dessert is coming",
      "The visit is ending; guests start to take leave",
      "A new guest is about to arrive",
      "Prayers are about to start",
    ],
    answer: 1,
    explanation: md`عقب العود ما في قعود: in homes and after meals, the incense usually closes the visit. In all-evening diwaniyas the signal is weaker.`,
    concepts: ["rj04.incense"],
    difficulty: 1,
  },
  {
    id: "rj04-x9",
    type: "short",
    prompt: md`Your Dutch business partner will join you at a Kuwaiti friend's diwaniya next week. Write him a briefing in English (eight to ten bullet points) covering: entering and greeting, where to sit, coffee (hands, signal for enough, how many cups), phones and photos, topics to avoid, and leaving. Include the two or three Arabic phrases he can realistically say (in Arabic script with a short English gloss).`,
    rubric: [
      "Entrance: greet on entering, the host first, standing to shake hands, follow you for the round.",
      "Seating: sit where shown or lower, not at the head of the room; no soles of feet towards others.",
      "Coffee: right hand; shake the cup for enough; one to three cups is normal; accept at least one.",
      "Phones and photos: silent, step out for calls, ask before photos and post nothing.",
      "Topics: avoid the Emir, religion as debate, and criticism of named people; listen more than talk.",
      "Leaving: with you, taking leave of the host; a realistic short phrase set (السلام عليكم، شكراً or تسلم، مع السلامة) with glosses; nothing invented.",
    ],
    modelAnswer: md`- **Arrive with me** and come in just behind me. Say السلام عليكم (peace be upon you) as you enter; I will do the rest.
- **The host first.** I will take you to him. Shake his hand; he may say حياك الله (welcome).
- **Everyone stands to shake hands.** Follow me round the room and shake each hand with your right. When someone enters later, stand with me.
- **Sit where the host shows you**, or near the door. The head of the room is for the elders. Do not point the soles of your feet at anyone.
- **Coffee** comes in a tiny cup with no sugar. Take it with your **right** hand. Accept at least one. To say you have had enough, **gently shake the cup** side to side as you hand it back; otherwise it will be refilled. Two or three cups is normal.
- **Tea** may follow in a small glass. Say "enough, thanks" or hold your hand over it.
- **Phone** on silent. If you must take a call, step outside. **Ask before any photo**, and do not post anything from the evening.
- **Topics:** sport, travel, business in general and Dutch life are all welcome. Avoid the Emir and the ruling family, religion as debate, and criticising anyone by name. Listen more than you talk.
- **Leaving:** we leave together. Shake the host's hand; تسلم (thank you) and مع السلامة (goodbye) are enough.`,
    explanation: md`A strong briefing is short, ordered like the visit, and limited to phrases a foreigner can actually say; Kuwaiti hosts are generous with foreigners who follow the basics.`,
    concepts: ["rj04.entering", "rj04.sadr", "rj04.shake", "rj04.floor", "rj04.leaving"],
    difficulty: 3,
  },
];

export default exam;
