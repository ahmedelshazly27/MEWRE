import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj06-l04",
  title: "Registers: what is fine with friends and wrong with elders",
  summary:
    "The same idea said three ways: to a close friend, to an elder, to an official. The swaps that matter (تم to أبشر, هاه to سم, يا رجال to يا عمي or the kunya, أوكي and سوري to إن شاء الله and السموحة), how to disagree and decline upward, written registers at the ministry and on WhatsApp, and how to move between them in one evening.",
  minutes: 40,
  objectives: [
    "You can say the same thing in a peer register and in an elder or official register.",
    "You can make the key swaps automatically (تم/أبشر، هاه/سم، يا رجال/يا عمي، أوكي/إن شاء الله، سوري/السموحة).",
    "You can write a WhatsApp message to a senior official in the right semi-formal register.",
    "You can disagree with an elder or a senior without breaking respect.",
  ],
  concepts: [
    { id: "rj06.register-shift", name: "Register shift", description: "Kuwaitis change words, not just tone, with the person: peers get endearments, تم and teasing; elders and officials get titles, kunya, أبشر, سم and blessings. Choosing the register is itself a sign of respect.", competency: "rj-dialect", related: ["rj06.sam", "rj06.written-register"] },
    { id: "rj06.sam", name: "سم: answering a call or instruction", description: "The respectful answer when an elder, parent or senior calls you or gives an instruction: سم (also نعم, or سم طال عمرك to an official). هاه or شنو sounds rude.", competency: "rj-dialect", related: ["rj06.register-shift"] },
    { id: "rj06.written-register", name: "Written registers at work", description: "Official letters are in formal Arabic; WhatsApp with seniors is semi-formal (full greeting, title or kunya, short Kuwaiti sentences, a blessing to close); WhatsApp with peers is fully dialect.", competency: "rj-dialect", related: ["rj06.register-shift"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "One idea, three registers",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In one day you may text a friend, call your grandfather, and brief a وكيل. Each one expects a different Kuwaiti. The words you learned in the last three lessons are not good or bad in themselves: تم is perfect with a friend and careless with your director; فديتك is warm with your cousin and strange with an official. Getting the register right is what people mean when they say a young man "يعرف السنع" or "عنده علوم".`,
        },
        {
          kind: "md",
          md: md`### The swaps that matter most

| Situation | With a close friend | With an elder or official | Why |
|---|---|---|---|
| Agreeing to do something | تم، أوكي | أبشر، إن شاء الله، على راسي | تم settles; أبشر honours |
| Being called or given an instruction | هاه؟ شنو؟ (only with close peers) | سم، نعم، سم طال عمرك | سم offers yourself; هاه demands |
| Addressing him | يا رجال، فديتك، يالغالي | يا عمي، يا بو فلان، طال عمرك، his title | Seniority is shown in the name you use |
| Apologising | سوري، السموحة | السموحة، لا تواخذني | English loanwords sound careless upward |
| Thanking | ثانكيو، مشكور | تسلم، ما تقصر، الله يعطيك العافية، الله يحفظك | Blessings carry more weight than a bare thanks |
| Asking what is wrong | شفيك؟ | عسى ما شر؟ | شفيك can sound blunt |
| Disagreeing | لا لا، مو صج | صحيح يا بو فلان، بس لو تسمح لي... | Agree with something first, then ask permission |
| Leaving | يالله، أشوفك | تامرون على شي؟ في أمان الله | The formal leaving sequence (rj01, rj04) |
| Teasing (الطقطقة) | Within limits, among peers | Never towards an elder or official | rj09 covers its limits |

**Why it works this way.** Kuwaiti society is built on **احترام الكبير** and on rank, and language is where both are made visible. Using a peer register with an elder tells him you see him as an equal, which is a small insult; using a stiff formal register with a close friend tells him you have become distant. The skill is not formality; it is **fit**.`,
        },
        {
          kind: "md",
          md: md`### Dialect, formal Arabic and English

Kuwait, like the rest of the Arab world, uses two varieties of Arabic for different jobs, a situation the linguist Charles Ferguson called **diglossia** (1959): formal Arabic (الفصحى) for writing, official letters, speeches and the news; Kuwaiti dialect for speech. English adds a third layer at work and among younger people.

| Channel | Register |
|---|---|
| Official letter or memo at the ministry | Formal Arabic (rj07 and Track 0 cover ministry correspondence) |
| Speech to a minister, وكيل or in a formal meeting | Polite Kuwaiti with formal touches: titles, معالي، سعادة, full sentences |
| WhatsApp to a senior | Semi-formal: full greeting, title or kunya, short Kuwaiti sentences, a blessing |
| Diwaniya with elders | Respectful Kuwaiti: kunya, يا عمي, أبشر, سم |
| Friends, WhatsApp groups | Full dialect, English mixing, endearments, teasing |

Switching into formal Arabic in the diwaniya sounds stiff; switching into English with elders sounds like distance. Stay in respectful Kuwaiti.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`- **سنع.** "يعرف السنع" (he knows proper conduct) is common in Gulf speech, especially among families of tribal background; some Kuwaiti families say "عنده علوم" or "مربى" instead. Ask which your family uses.
- **لا تواخذني** ("do not hold it against me") is common Arabic and heard in Kuwait; some families prefer السموحة alone. Both are polite.
- **Titles.** The exact forms for officials (معالي for ministers, سعادة for senior officials, and when sheikhs are addressed as الشيخ) follow protocol; rj07 covers them. When unsure, طال عمرك is safe in speech.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: switching registers",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Same idea, right register",
            pairs: [
              { say: "يا ولدي (an elder calls you)", reply: "سم يا عمي", note: "Never هاه or شنو to an elder." },
              { say: "تقدر تخلص التقرير قبل الخميس؟ (your director)", reply: "أبشر طال عمرك، إن شاء الله يكون عندك الأربعاء", note: "أبشر plus a day." },
              { say: "نتغدى ويا بعض باچر؟ (a friend)", reply: "تم، وين؟", note: "تم is right here." },
              { say: "عساك مرتاح بالشغل؟ (your grandfather)", reply: "الحمد لله، الله يحفظك", note: "A blessing back, not just 'yes'." },
              { say: "السموحة، نسيت أرد عليك (a peer)", reply: "عادي، ولا يهمك", note: "عادي is fine with peers." },
              { say: "السموحة يا ولدي، تأخرت عليك (an elder)", reply: "شدعوة يا عمي، ما صار شي", note: "Reassure an elder warmly." },
              { say: "الوكيل مشغول الحين (his office manager)", reply: "ما عليه، أنتظره. مشكور", note: "Patience and thanks: the office manager is the gatekeeper." },
              { say: "الله يوفقك يا ولدي (an elder)", reply: "آمين، الله يحفظك يا عمي", note: "Every blessing gets a blessing back (rj03)." },
              { say: "شفيك؟ (a close friend)", reply: "ماكو شي، تعبان شوي", note: "With an elder he would ask عسى ما شر؟" },
              { say: "شرايك بالمشروع؟ (a senior asks your opinion)", reply: "والله يا بو فلان، شايفه زين، بس عندي ملاحظة وحدة لو تسمح لي", note: "Positive first, then ask permission to add a point." },
            ],
          },
          caption: "For each line, say who is speaking before you answer: the register follows the person.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "One message, two registers: postponing a meeting",
          given: md`You must move a Tuesday meeting to Wednesday. You send one message to a peer engineer at KISR you know well, and one to a senior director at another authority whom you have met twice. Content: sorry, something came up; can we move to Wednesday at the same time?`,
          steps: [
            { md: md`**Peer, step 1: open light.** هلا يالغالي.` },
            { md: md`**Peer, step 2: the content, short.** السموحة، طلع لي شغل الثلاثاء. يصير نخليها الأربعاء نفس الوقت؟` },
            { md: md`**Peer result.** He replies تم. Done in two lines.` },
            { md: md`**Senior, step 1: full greeting with title.** السلام عليكم ورحمة الله، صباح الخير يا بو فلان (or his title, such as الدكتور or المهندس, if that is how he is addressed).` },
            { md: md`**Senior, step 2: apologise with weight.** السموحة منك، طرأ عندي ارتباط بالوزارة يوم الثلاثاء.` },
            { md: md`**Senior, step 3: ask, do not propose as fixed.** إذا يناسبك، ممكن نخلي الموعد يوم الأربعاء بنفس الوقت؟ وإذا ما يناسبك أنا تحت أمرك بأي وقت ثاني.` },
            { md: md`**Senior, step 4: close with a blessing.** الله يعطيك العافية.` },
          ],
          result: md`The peer gets two lines and يصير. The senior gets a full greeting, a weightier apology, his convenience first (إذا يناسبك، تحت أمرك) and a blessing. Same request; the second version protects your reputation with a man you will need again.`,
        },
        { kind: "scenario", scenario: "rj06-s2" },
      ],
    },
    {
      layer: "field",
      title: "In real life: moving between registers in one day",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Carrying the friends' register into the diwaniya.** You arrive from dinner with friends still saying تم and يا رجال, and use them to your uncle's friends.
- **Carrying the office register home.** Formal Arabic and English work words with your grandmother make you sound like a visitor.
- **WhatsApp to a senior written like a group chat.** No greeting, تم, a voice note at midnight, stickers. Write a greeting, your request, a blessing; send during the day.
- **Disagreeing upward with a flat لا.** To an elder or senior, agree with something first, then ask permission: صحيح، بس لو تسمح لي...
- **Teasing an elder.** Even if he teases you, do not return it in kind.`,
        },
        {
          kind: "checklist",
          title: "Before you speak: three questions",
          items: [
            "Who is he to me: peer, elder, official? Close or distant?",
            "Which yes do I use: تم or أبشر? Which answer to a call: سم?",
            "Which name: endearment, kunya, يا عمي or title?",
            "In writing to a senior: full greeting, short request, blessing, daytime.",
            "If I disagree upward: something positive first, then لو تسمح لي.",
          ],
        },
        {
          kind: "feynman",
          prompt: "A Dutch colleague who is learning Arabic asks you: \"Your friend says تم to you and you say أبشر to your grandfather. Both mean OK. Why does it matter which one you use?\" Explain in plain English, in a few sentences.",
          keyPoints: [
            "Both mean yes, but they carry different relationships: تم is a quick, equal 'done'; أبشر gives the other person good news and honours him.",
            "Kuwaiti speech marks respect for elders and rank through word choice, not only through tone.",
            "Using the peer word with an elder treats him as an equal, which reads as a small disrespect; using the formal word with a friend sounds distant.",
            "أبشر is also a commitment: you are bound to deliver what you promised.",
            "The skill is fit to the person and setting, not formality for its own sake.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj06-l04-p1",
            type: "short",
            prompt: md`Write a WhatsApp message (3 to 5 lines, Kuwaiti semi-formal) to the office manager of a وكيل at another ministry, whom you have not met, asking for a 15-minute appointment with the وكيل next week about coordination on a solar project. Then write the one-line reply you would send if the office manager answers: الوكيل مسافر هالأسبوع، إن شاء الله الأسبوع الياي.`,
            rubric: [
              "Opens with a full greeting (السلام عليكم and صباح الخير) and introduces himself briefly with name and department.",
              "States the request clearly and briefly (15 minutes, the topic) with a respectful softener (لو تكرمت or إذا ممكن).",
              "Leaves the choice of time to the other side (حسب الوقت اللي يناسب الوكيل) and avoids peer register (no تم، أوكي، يالغالي).",
              "Closes with thanks or a blessing (مشكور، الله يعطيك العافية).",
              "The follow-up reply accepts graciously, asks to be contacted or says he will follow up on a date, and thanks him (for example ما عليه، الله يرده بالسلامة، أتواصل معاك الأسبوع الياي إن شاء الله).",
            ],
            modelAnswer: md`السلام عليكم ورحمة الله، صباح الخير.
معاك فلان الفلاني من إدارة مشاريع الطاقة المتجددة بوزارة الكهرباء والماء والطاقة المتجددة.
لو تكرمت، أبي موعد مع الوكيل ربع ساعة الأسبوع الياي بخصوص التنسيق على مشروع طاقة شمسية، حسب الوقت اللي يناسبه.
مشكور، والله يعطيك العافية.

Reply: ما عليه، الله يرده بالسلامة. أتواصل معاك بداية الأسبوع الياي إن شاء الله، تسلم.`,
            explanation: md`The office manager is the gatekeeper: greet him fully, identify yourself, make a short softened request, leave the timing to the وكيل, and thank him. When the answer is "not this week", accept warmly (الله يرده بالسلامة for a traveller) and set your own follow-up date.`,
            concepts: ["rj06.written-register", "rj06.register-shift"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj06-r4", "rj06-r5", "rj06-r8"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj06-s2",
      title: "One evening, three registers",
      dayInLife: true,
      context: md`Wednesday. You finish at the ministry, have a quick coffee with two old friends, then go to your grandfather's house where his friends are visiting.`,
      start: "a",
      concepts: ["rj06.register-shift", "rj06.sam"],
      nodes: {
        a: {
          md: md`Leaving the ministry, your director stops you in the corridor: باچر الصبح أبي الأرقام المحدثة قبل الاجتماع.`,
          choices: [
            { text: "أبشر طال عمرك، تكون عندك قبل الساعة تسع إن شاء الله.", score: 10, feedback: "Respectful yes, with a time. Exactly the register.", next: "b" },
            { text: "تم.", score: 4, feedback: "Clear, but a peer register for your director.", next: "b" },
            { text: "أوكي، إن شاء الله.", score: 5, feedback: "Polite enough, but أوكي is casual and there is no time.", next: "b" },
          ],
        },
        b: {
          md: md`At the café your friend teases you: شفيك يا رجال، صاير مدير؟ لابس رسمي!`,
          choices: [
            { text: "Laugh and answer in kind, lightly: هههه، فديتك، هذا الدوام.", score: 10, feedback: "Among close friends, light teasing and endearments are the register.", next: "c" },
            { text: "Answer formally and stiffly: لا، هذا لباس العمل الرسمي.", score: 4, feedback: "Not wrong, but you have brought the office into the café.", next: "c" },
            { text: "Get offended.", score: 2, feedback: "Between friends this is affection; taking it badly creates distance.", next: "c" },
          ],
        },
        c: {
          md: md`At your grandfather's, one of his friends, whom you barely know, calls across the majlis: يا ولد!`,
          choices: [
            { text: "Stand or turn fully, and say: سم يا عمي.", score: 10, feedback: "سم offers yourself; يا عمي honours him. The room notices.", next: "d" },
            { text: "هاه؟", score: 0, feedback: "To an elder, هاه sounds rude. This is the slip people retell.", next: "d" },
            { text: "نعم؟", score: 6, feedback: "Polite, but سم يا عمي is warmer and more natural here.", next: "d" },
          ],
        },
        d: {
          md: md`He says the government should stop building solar plants because "they do not work in our dust". You know the data well and disagree.`,
          choices: [
            { text: "والله صج يا عمي، الغبار عندنا مشكلة. بس لو تسمح لي، المحطات الجديدة فيها تنظيف ومتابعة، والأرقام زينة.", score: 10, feedback: "Agree with the real point, ask permission, then give your view briefly. Respect and substance together." },
            { text: "لا لا، هذا مو صحيح، الدراسات تقول عكس جذي.", score: 3, feedback: "Probably correct, but a flat لا to an elder in front of the majlis costs you more than you gain." },
            { text: "Say nothing and nod.", score: 5, feedback: "Respectful, but you had something useful to say. A soft disagreement is possible and expected from an engineer." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj06-l04-q1",
      type: "mcq",
      prompt: md`An elder in the majlis calls your name. What do you answer?`,
      options: ["سم", "هاه", "شنو", "أوكي"],
      answer: 0,
      explanation: md`سم (or نعم) is the respectful answer. هاه and شنو sound rude to an elder.`,
      concepts: ["rj06.sam"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj06-l04-q2",
      type: "multi",
      prompt: "Which are fine with a close friend but wrong with an elder you barely know? (Select all that apply.)",
      options: ["تم", "يا رجال", "فديتك", "أبشر", "الله يحفظك"],
      answer: [0, 1, 2],
      explanation: md`تم، يا رجال and فديتك are peer register. أبشر and الله يحفظك fit elders (and are fine with friends too).`,
      concepts: ["rj06.register-shift"],
      difficulty: 1,
    },
    {
      id: "rj06-l04-q3",
      type: "decision",
      prompt: md`Your uncle says something about solar energy that you know is out of date. Best way to disagree in front of the diwaniya?`,
      options: [
        { text: "Agree with the part that is true, then: بس لو تسمح لي يا عمي... and give your point briefly.", score: 1, feedback: "Respect first, then substance." },
        { text: "لا، غلط.", score: 0.1, feedback: "A flat contradiction of an elder in public." },
        { text: "Say nothing ever, to be safe.", score: 0.4, feedback: "Safe, but a respectful disagreement is possible and often valued from someone with knowledge." },
      ],
      explanation: md`The pattern upward: acknowledge, ask permission, be brief.`,
      concepts: ["rj06.register-shift"],
      difficulty: 2,
    },
    {
      id: "rj06-l04-q4",
      type: "order",
      prompt: "Order the parts of a WhatsApp message to a senior official you do not know well.",
      items: ["السلام عليكم and a time greeting", "Your name and department", "The short request with a softener", "Leave the timing to him (حسب ما يناسبك)", "Thanks or a blessing"],
      explanation: md`Greeting, identity, softened request, his convenience, blessing. And send it during the day.`,
      concepts: ["rj06.written-register"],
      difficulty: 2,
    },
    {
      id: "rj06-l04-q5",
      type: "mcq",
      prompt: md`What is diglossia, in Ferguson's sense?`,
      options: [
        "A society using two varieties of a language for different functions, such as formal Arabic for writing and dialect for speech",
        "Speaking two foreign languages",
        "A speech disorder",
        "Mixing English into Arabic",
      ],
      answer: 0,
      explanation: md`Ferguson (1959) used Arabic as one of his main cases: a high variety (الفصحى) for formal functions and a low variety (the dialect) for everyday speech. English mixing is a separate phenomenon.`,
      concepts: ["rj06.written-register"],
      difficulty: 2,
    },
    {
      id: "rj06-l04-q6",
      type: "decision",
      prompt: md`Your grandfather's friend says: الله يوفقك يا ولدي. Best reply?`,
      options: [
        { text: "آمين، الله يحفظك يا عمي", score: 1, feedback: "Amen to the prayer, a blessing back, and يا عمي." },
        { text: "ثانكيو", score: 0, feedback: "English to an elder's blessing sounds like distance." },
        { text: "مشكور", score: 0.4, feedback: "Polite, but a blessing deserves a blessing." },
      ],
      explanation: md`Every blessing gets a blessing back, and with an elder add يا عمي.`,
      concepts: ["rj06.register-shift"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj06-l04-f1", front: "تم → ? (to an elder)", back: "أبشر, or إن شاء الله with a time.", concepts: ["rj06.register-shift"] },
    { id: "rj06-l04-f2", front: "هاه؟ → ? (when an elder calls you)", back: "سم (or نعم). To an official: سم طال عمرك.", concepts: ["rj06.sam"] },
    { id: "rj06-l04-f3", front: "يا رجال → ? (to an elder)", back: "يا عمي or his kunya (يا بو فلان).", concepts: ["rj06.register-shift"] },
    { id: "rj06-l04-f4", front: "سوري → ? (to an elder)", back: "السموحة.", concepts: ["rj06.register-shift"] },
    { id: "rj06-l04-f5", front: "شفيك؟ → ? (to an elder)", back: "عسى ما شر؟", concepts: ["rj06.register-shift"] },
    { id: "rj06-l04-f6", front: "Disagreeing upward", back: "Agree with something first, then: بس لو تسمح لي...", concepts: ["rj06.register-shift"] },
    { id: "rj06-l04-f7", front: "WhatsApp to a senior", back: "Greeting, name and department, softened request, his convenience, blessing; daytime.", concepts: ["rj06.written-register"] },
    { id: "rj06-l04-f8", front: "Diglossia (Ferguson 1959)", back: "Formal Arabic for writing and formal functions; dialect for speech.", concepts: ["rj06.written-register"] },
    { id: "rj06-l04-f9", front: "Teasing (الطقطقة) with elders", back: "Never towards an elder or official, even if he teases you.", concepts: ["rj06.register-shift"] },
  ],
};

export default lesson;
