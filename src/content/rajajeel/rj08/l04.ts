import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj08-l04",
  title: "Saying no without offence, and apologising",
  summary:
    "أبشر is a promise, so a man who says it to everything soon has a word worth nothing. Learn the structure of a soft refusal (warmth, regret, a true reason, an alternative, a blessing), how to say no to a واسطة request at the ministry with dignity, and how to apologise and accept an apology (السموحة، حقك علي، لا تزعل).",
  minutes: 40,
  objectives: [
    "You can explain why a clear, kind no protects your word better than an أبشر you cannot keep.",
    "You can build a soft refusal in five parts and say it in Kuwaiti Arabic.",
    "You can refuse an improper request (a واسطة beyond the rules) firmly, without insulting the man who asked.",
    "You can apologise with the right formula for the situation and accept an apology graciously.",
  ],
  concepts: [
    { id: "rj08.abshir-commitment", name: "أبشر is a commitment", description: "أبشر, تامر and من عيوني promise delivery. Saying them when you cannot deliver breaks الوفاء بالكلمة; a timely, kind no keeps your word valuable.", competency: "rj-hosting", related: ["rj08.soft-no", "rj08.helper-replies"] },
    { id: "rj08.soft-no", name: "The soft refusal", description: "Warmth (his name, a blessing), regret (والله ودي), a short true reason, an alternative (بس أقدر ...), and a closing blessing. Refuse the request, never the person.", competency: "rj-hosting", related: ["rj08.abshir-commitment", "rj08.wasta-no"] },
    { id: "rj08.wasta-no", name: "Refusing an improper request", description: "When asked to bypass rules, refuse the bypass, not the man: name the rule as the obstacle, offer the help that is proper (following up, explaining the process), and keep the relationship warm.", competency: "rj-hosting", related: ["rj08.soft-no"] },
    { id: "rj08.apology", name: "Apologising and accepting an apology", description: "السموحة for small lapses, حقك علي when you were in the wrong, لا تزعل to soothe; with an elder, a kiss on the head may carry the apology. Accept with مسموح or ما صار شي.", competency: "rj-hosting", related: ["rj08.soft-no"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why a kind no protects your word",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You said you are not sure how to reply to many things; refusals are the hardest of them. At the ministry people will ask you to speed up a file, to favour a contractor, to find a job for someone's son. Relatives will ask for loans, lifts and introductions. If the only words you have are أبشر and silence, you will either break promises or seem cold. A man who can say no warmly is trusted more, because his yes then means something.`,
        },
        {
          kind: "md",
          md: md`### The mechanism

**الوفاء بالكلمة** (keeping your word) makes أبشر a promise (rj01). That creates a trap: in a culture where helping is honourable, saying no feels shameful, so people say أبشر or إن شاء الله and then do nothing. Everyone learns to discount those words, and the man who does it often finds his أبشر no longer believed.

Research on refusals across languages (the classification of refusal strategies by Beebe and colleagues in 1990, used in later studies of Arabic speakers such as Nelson, Al Batal and El Bakary 2002 on Egyptian Arabic and Al-Issa 2003 on Jordanian Arabic) finds that Arabic speakers typically refuse **indirectly**, wrapping the no in reasons, regret, wishes and blessings rather than saying a bare no. Those studies are not of Kuwaiti speakers specifically, but the pattern matches Gulf practice: the refusal is softened, never naked.

### The five parts of a soft refusal

| Part | Purpose | Kuwaiti words |
|---|---|---|
| 1. Warmth | Show the relationship is fine | يا بو فلان، الله يحييك، طلبك على راسي |
| 2. Regret | Show you would like to | والله ودي، والله ودي أساعدك |
| 3. Reason | Short and true; the obstacle is outside you | بس هالشي مو بإيدي / بس عندي ارتباط / بس النظام ما يسمح |
| 4. Alternative | Turn the no into some help | بس اللي أقدر عليه ... / أعطيك رقم فلان / خلني أتابع لك |
| 5. Blessing | Close warmly | الله يسهل أمرك، الله يكتب اللي فيه الخير، السموحة |

Short and true matters: a long list of excuses sounds invented, and a false reason can be found out in a small society.`,
        },
        {
          kind: "matrix",
          title: "Should you say yes?",
          xAxis: ["I cannot do it", "I can do it"],
          yAxis: ["It is not proper", "It is proper"],
          cells: [
            { label: "Honest no with help", detail: "Regret, true reason, an alternative or a referral: والله ودي، بس ... أعطيك رقم فلان" },
            { label: "أبشر, and deliver", detail: "Say it only here, then keep it" },
            { label: "Clear, kind no", detail: "The request is improper and beyond you anyway: refuse briefly, with a blessing" },
            { label: "Firm no to the bypass, yes to the person", detail: "النظام ما يسمح، بس أقدر أتابع لك وأشرح لك الإجراء" },
          ],
          caption: "Top row: the request is proper. Bottom row: it would bend rules or harm someone. Only the top right earns an أبشر.",
        },
        {
          kind: "md",
          md: md`### Apologising

| You did | You say | He replies | Note |
|---|---|---|---|
| A small lapse (late, missed a call, did not greet) | السموحة | مسموح / ما صار شي | The everyday apology |
| You could not attend his occasion | السموحة، ما قدرت أحضر | معذور / ما عليه | Call or visit soon after; rj05 covers occasions |
| You were in the wrong towards him | حقك علي | ما صار إلا الخير / حصل خير | You accept the fault; do not add "but" |
| He is upset with you | لا تزعل، ما كان قصدي | ما زعلت / خلاص، ما صار شي | Soothe, then explain if he asks |
| A serious wrong to an elder | حقك علي يا عمي (often with a kiss on the head) | الله يسامحك / خلاص، ما صار شي | The gesture carries more than words; practice varies by family |
| Asking forgiveness more formally | سامحني / اعذرني | مسامح / الله يسامحنا ويسامحك | Also المعذرة |

**Accepting an apology** quickly and fully is part of the code too. The Qur'an praises those who pardon: «وَلْيَعْفُوا وَلْيَصْفَحُوا ۗ أَلَا تُحِبُّونَ أَن يَغْفِرَ اللَّهُ لَكُمْ» (النور 22). A grudging "okay" after a sincere حقك علي is a second offence.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Apology gestures and some replies vary",
          md: md`Kissing the head (حب الراس) of an elder or of a peer you have wronged is a well-known Gulf gesture of apology and reconciliation, and some men say أبوس راسك as a verbal form of it. How common it is between peers, and in which families, varies. The reply مسموح to السموحة is widespread; some people answer ما صار شي or الله يسامحك instead. When you are unsure, watch how the older men of your family apologise and make peace, and ask your father.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: refusing, apologising and accepting",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Saying no and saying sorry",
            pairs: [
              { say: "(he asks for something you cannot do) تقدر تخلصها لي باجر؟", reply: "والله ودي، بس مو بإيدي. اللي أقدر عليه إني أتابعها لك.", note: "Regret, true reason, alternative. No أبشر you cannot keep." },
              { say: "الله يخليك، شوف لي حل", reply: "والله يا بو فلان طلبك على راسي، بس النظام ما يسمح. أشرح لك الإجراء؟", note: "Warmth first, the rule as the obstacle, then real help." },
              { say: "(you decline, he says) يعني ما تقدر؟", reply: "السموحة، والله ما أقدر. الله يسهل أمرك.", note: "When he presses, repeat calmly; do not invent new reasons." },
              { say: "(someone asks you for money in the street)", reply: "الله يسهل عليك", note: "The common formula to decline a request for money or charity politely." },
              { say: "السموحة", reply: "مسموح", note: "Also ما صار شي." },
              { say: "حقك علي", reply: "ما صار إلا الخير", note: "Also حصل خير. Accept fully." },
              { say: "لا تزعل", reply: "لا والله ما زعلت", note: "Even if he was a little upset, the reply closes it." },
              { say: "سامحني", reply: "مسامح، الله يسامحنا ويسامحك", note: "A fuller apology; a fuller acceptance." },
              { say: "السموحة، ما قدرت أحضر العرس", reply: "معذور، ما عليه", note: "For a missed occasion. Then congratulate him: مبروك، الله يتمم عليكم بخير." },
              { say: "المعذرة على التأخير", reply: "ولا يهمك", note: "At work, for lateness or a delayed reply." },
              { say: "(you say) اعذرني، كنت غلطان", reply: "خلاص، ما صار شي", note: "Owning the fault plainly is respected." },
            ],
          },
          caption: "Say the refusals out loud until they come as easily as أبشر.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Rewriting a false أبشر into a kind no",
          given: md`A distant relative calls you: his son applied for a job at the ministry, the shortlist is decided by a committee you are not on, and he asks you to "make sure" his son is chosen. Your instinct is to say "أبشر، إن شاء الله خير" and end the call.`,
          steps: [
            { md: md`**See the trap.** You cannot make sure, and trying would be improper. An أبشر now becomes a broken promise later, and he will tell the family you did nothing.` },
            { md: md`**Warmth.** "هلا والله يا بو فهد، الله يحييك، ولدك ولدنا، وطلبك على راسي."` },
            { md: md`**Regret and the true reason.** "بس والله يا بو فهد، التعيين عند لجنة وأنا مو فيها، وما أقدر أتدخل في قرارها." The obstacle is the process, not your will.` },
            { md: md`**The proper alternative.** "اللي أقدر عليه: أتأكد إن أوراقه كاملة، وأقول له شلون يتجهز للمقابلة." Real help, within the rules.` },
            { md: md`**Blessing and close.** "الله يكتب له اللي فيه الخير، وإن شاء الله يتوفق."` },
            { md: md`**Follow through.** Do exactly what you offered, quickly. Your credibility now rests on the alternative.` },
          ],
          result: md`He hears warmth, a clear reason, real help and a blessing. He may be disappointed, but he cannot say you refused him. And your أبشر stays worth something for the next time you give it.`,
        },
        { kind: "scenario", scenario: "rj08-s2" },
      ],
    },
    {
      layer: "field",
      title: "In real life: the ministry, family and repair",
      blocks: [
        {
          kind: "md",
          md: md`### Common requests and a good no

| Request | A good no | What makes it work |
|---|---|---|
| Speed up a file past others | والله يا بو فلان، المعاملات بالدور وما أقدر أقدمها، بس أتابع لك وين واصلة وأخبرك | Rule as obstacle; follow-up as real help |
| Favour a contractor in an evaluation | السموحة، التقييم له لجنة ومعايير، وما أقدر أتكلم فيه | Firm, short; no alternative needed for an improper ask |
| A loan you cannot give | والله ودي، بس ظروفي هالفترة ما تسمح. الله يسهل أمرك | True, short, blessing; no detail of your finances |
| An invitation you cannot attend | يعطيك العافية، والله مرتبط، مرة ثانية إن شاء الله | rj08-l01 |
| Extra work you have no time for | والله ودي أساعد، بس عندي تسليم هالأسبوع. أقدر الأسبوع الياي | Offer a time instead of a flat no |

### Repair after a mistake

- **Apologise early.** The longer you wait, the bigger the apology must be.
- **In person or by a call** for anything serious; a message for small lapses.
- **No "but".** "حقك علي، بس إنت بعد ..." cancels the apology.
- **Use a mediator** for a serious rift: an older relative or a respected friend who can carry the apology and bring the two of you together. Reconciliation through a respected third party is a long Gulf tradition.
- **Mark the repair**: a visit, a coffee, an invitation. The relationship is restored by being seen together again.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The false أبشر.** Said to end an awkward moment, it becomes a broken promise and a story in the family.
- **The vague إن شاء الله as a no.** Many people use it to mean no. The other man may hear yes and wait. When you mean no, say it kindly but clearly.
- **Too many reasons.** One true reason is credible; five sound invented.
- **Blaming the person.** "طلبك غلط" insults him. Refuse the request, never the man: the rule, the timing or your limits are the obstacle.
- **The apology with a "but".** It turns an apology into an argument.
- **Ignoring the message.** Leaving a request "on read" is the coldest refusal of all. Reply, even with a no.`,
        },
        {
          kind: "checklist",
          title: "Before you say yes or no",
          items: [
            "Can I actually do it? Is it proper?",
            "If yes to both: أبشر, then deliver.",
            "If no: warmth, regret, one true reason, an alternative, a blessing.",
            "If it bends rules: refuse the bypass, help with the proper route.",
            "Never leave it unanswered.",
            "If I got something wrong: apologise early, no but, repair in person.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj08-l04-p1",
            type: "short",
            prompt: md`A contractor's manager you know socially (بو ماجد) calls you at the ministry. His company's invoice is in the approval queue, and he asks you to "push it" ahead of the others this week. You are not the approver, and invoices are processed in order. Write exactly what you say to him, then the one-line message you send him later in the week.`,
            rubric: [
              "Opens warmly with his kunya and a greeting; does not sound offended or accusing.",
              "Expresses regret (والله ودي) and names the process as the obstacle (the queue, the approver), not his request or him.",
              "Gives a clear no to jumping the queue; no أبشر and no vague إن شاء الله that could be heard as yes.",
              "Offers proper help: checking the status, telling him what documents might be missing, or whom to follow up with officially.",
              "Closes with a blessing or warm line in a respectful register.",
              "The follow-up message reports status or the promised information, keeping the word given.",
            ],
            modelAnswer: md`Me: هلا والله يا بو ماجد، الله يحييك، شلونك؟
Him: الحمد لله. والله عندي طلب، الفاتورة عندكم، أبيك تمشيها هالأسبوع.
Me: والله يا بو ماجد ودي أخدمك، بس الفواتير تمشي بالدور، والاعتماد مو عندي، فما أقدر أقدمها على غيرها. اللي أقدر عليه: أشيك لك وين واصلة، وإذا فيها نقص في الأوراق أقول لك عشان ما تتأخر. وإذا تبي، أعطيك اسم الموظف المسؤول تتابع معاه رسمي.
Him: زين، تسلم.
Me: الله يسلمك، وإن شاء الله تخلص قريب.

Later message: السلام عليكم بو ماجد، شيكت على الفاتورة: واصلة لمرحلة الاعتماد وأوراقها كاملة، إن شاء الله تخلص بدورها. أي شي ثاني خبرني.`,
            explanation: md`A warm opening, regret, the process as the obstacle, a clear no to the bypass, help within the rules and a follow-up that keeps the word he was given. Nothing in it can be read as a promise to push the invoice, which also protects you as a public employee.`,
            concepts: ["rj08.wasta-no", "rj08.soft-no", "rj08.abshir-commitment"],
            difficulty: 3,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a younger cousin who has just started working why a man who says أبشر to everything ends up less trusted than one who sometimes says no, and how to say no in Kuwaiti Arabic without offending anyone.",
          keyPoints: [
            "أبشر is a promise; breaking it damages الوفاء بالكلمة and makes future أبشر worthless.",
            "A vague إن شاء الله used as a hidden no confuses people and is discovered later.",
            "The soft refusal has five parts: warmth, regret, one true reason, an alternative, a blessing.",
            "Refuse the request, not the person: the rule, the timing or the limit is the obstacle.",
            "For improper requests, refuse the bypass clearly and offer proper help.",
            "Follow through on the alternative quickly; that is what keeps the relationship and the reputation.",
          ],
        },
        { kind: "xref", to: "rj01-l02", note: "rj01 lesson 2 covers recovering from small slips in a gathering; this lesson adds the words of apology and repair." },
        { kind: "sources", refs: ["rj08-r4", "rj08-r5", "rj08-r7"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj08-s2",
      title: "The wasta call from your uncle's friend",
      dayInLife: true,
      context: md`It is Sunday evening. بو خالد, an old friend of your uncle, calls you. His nephew has a pending request at your department, and he wants it approved this week. You know the request is missing a required technical document.`,
      start: "a",
      concepts: ["rj08.wasta-no", "rj08.soft-no", "rj08.abshir-commitment"],
      nodes: {
        a: {
          md: md`بو خالد: "السلام عليكم، شلونك يا ولدي؟ والله عندي لك طلب، معاملة ولد أخوي عندكم، أبيك تمشيها هالأسبوع."`,
          choices: [
            { text: "وعليكم السلام، هلا والله يا بو خالد، الله يحييك، طلبك على راسي. خلني أشيك على المعاملة وأرد عليك باجر.", score: 10, feedback: "Warm, respectful, and you promised only what you can do: check and call back.", next: "b" },
            { text: "أبشر، إن شاء الله تخلص هالأسبوع.", score: 2, feedback: "You promised something you do not control, and you know a document is missing.", next: "b" },
            { text: "والله يا عمي ما أقدر أتدخل في المعاملات.", score: 5, feedback: "Honest, but too quick and cold for an elder. Warmth and an offer to check first.", next: "b" },
          ],
        },
        b: {
          md: md`The next day you confirm: the file lacks the technical document. You call him back.`,
          choices: [
            { text: "Explain: والله يا بو خالد شيكت، المعاملة ناقصها المستند الفلاني، وبدونه ما تمشي. إذا يجيبه ولد أخوك، أتابعها لك بدورها.", score: 10, feedback: "The rule is the obstacle, the fix is clear, and your help is real.", next: "c" },
            { text: "Ask a colleague to approve it anyway, as a favour to the family.", score: 0, feedback: "Bypassing a required document is improper and can harm you, your colleague and the project. Never.", next: "c" },
            { text: "Do not call back; he will understand from the silence.", score: 1, feedback: "Silence is the coldest refusal, and he will tell your uncle.", next: "c" },
          ],
        },
        c: {
          md: md`بو خالد: "يعني ما فيه طريقة؟ والله الولد محتاجها."`,
          choices: [
            { text: "والله ودي يا بو خالد، بس بدون المستند ما أقدر. أول ما يجيبه، أنا بنفسي أتابعها. الله يسهل أمره.", score: 10, feedback: "You repeated the same true reason calmly, renewed the offer and closed with a blessing." },
            { text: "Invent a new reason: the system is down this week.", score: 2, feedback: "A false reason will be found out. One true reason, repeated calmly, is stronger." },
            { text: "Give in: خلاص، أشوف شنو أقدر أسوي.", score: 3, feedback: "A vague half-promise under pressure. He will now expect it done." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj08-l04-q1",
      type: "order",
      prompt: "Order the parts of a soft refusal.",
      items: ["Warmth: يا بو فلان، طلبك على راسي", "Regret: والله ودي", "One true reason: بس مو بإيدي", "An alternative: اللي أقدر عليه ...", "A blessing: الله يسهل أمرك"],
      explanation: md`Warmth, regret, reason, alternative, blessing. The person is honoured at both ends; only the request is refused.`,
      concepts: ["rj08.soft-no"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj08-l04-q2",
      type: "mcq",
      prompt: md`Someone says to you "حقك علي." What is a good reply?`,
      options: ["صح، غلطت", "ما صار إلا الخير", "العفو", "أبشر"],
      answer: 1,
      explanation: md`ما صار إلا الخير (or حصل خير) accepts the apology fully. Agreeing that he was wrong is a second offence.`,
      concepts: ["rj08.apology"],
      difficulty: 1,
    },
    {
      id: "rj08-l04-q3",
      type: "decision",
      prompt: md`A relative asks you to get his friend's company onto a shortlist you are evaluating. Best response?`,
      options: [
        { text: "Warmly, but clearly: السموحة، التقييم له لجنة ومعايير وما أقدر أتكلم فيه. Offer to explain the public tender process.", score: 1, feedback: "A firm no to an improper request, without insulting him, with proper help." },
        { text: "إن شاء الله خير, and do nothing.", score: 0.2, feedback: "He may hear yes. A vague answer to an improper request invites more pressure." },
        { text: "Tell him his request is corrupt.", score: 0.2, feedback: "Right to refuse, wrong to attack the person. Refuse the request, not the man." },
      ],
      explanation: md`Bottom-right of the matrix: firm no to the bypass, warmth and proper help to the person.`,
      concepts: ["rj08.wasta-no"],
      difficulty: 2,
    },
    {
      id: "rj08-l04-q4",
      type: "multi",
      prompt: "Which make a refusal worse? (Select all that apply.)",
      options: ["Giving five different reasons", "Leaving the message unanswered", "Saying والله ودي before the reason", "A vague إن شاء الله when you mean no", "Offering an alternative you can deliver"],
      answer: [0, 1, 3],
      explanation: md`Too many reasons sound false, silence is cold, and a vague إن شاء الله misleads. Regret and a real alternative make it better.`,
      concepts: ["rj08.soft-no", "rj08.abshir-commitment"],
      difficulty: 1,
    },
    {
      id: "rj08-l04-q5",
      type: "mcq",
      prompt: md`You arrive late to a meeting with an older colleague. Which apology fits best?`,
      options: ["حقك علي يا عمي", "السموحة، تأخرت عليك", "سامحني، أبوس راسك", "لا تزعل"],
      answer: 1,
      explanation: md`A small lapse needs السموحة. حقك علي and kissing the head are for real wrongs; لا تزعل soothes someone already upset.`,
      concepts: ["rj08.apology"],
      difficulty: 2,
    },
    {
      id: "rj08-l04-q6",
      type: "decision",
      prompt: md`Your friend asks you to help him move house on Friday. You will be at your grandmother's for a family lunch. Best response?`,
      options: [
        { text: "والله ودي، بس الجمعة عندنا غدا عائلي. أقدر أييك السبت الصبح أو الجمعة بعد العصر.", score: 1, feedback: "Regret, a true reason and a concrete alternative: الفزعة kept, family kept." },
        { text: "أبشر, then send a message on Friday that something came up.", score: 0, feedback: "A false أبشر, then a late excuse: the worst combination." },
        { text: "ما أقدر.", score: 0.3, feedback: "Honest but bare, to a friend asking for الفزعة. Add regret and an alternative." },
      ],
      explanation: md`The alternative turns the no into help. أييك is the Kuwaiti pronunciation of أجيك.`,
      concepts: ["rj08.soft-no"],
      difficulty: 1,
    },
    {
      id: "rj08-l04-q7",
      type: "mcq",
      prompt: md`Why is a timely, kind no often better for your reputation than an أبشر you cannot keep?`,
      options: [
        "Because Kuwaitis prefer directness to warmth",
        "Because أبشر is a promise; breaking it damages الوفاء بالكلمة and makes your future yes worthless",
        "Because refusals are rarely remembered",
        "Because أبشر is only used with elders",
      ],
      answer: 1,
      explanation: md`Your word is your credit. Each broken أبشر spends it.`,
      concepts: ["rj08.abshir-commitment"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj08-l04-f1", front: "The five parts of a soft refusal", back: "Warmth, regret (والله ودي), one true reason, an alternative, a blessing.", concepts: ["rj08.soft-no"] },
    { id: "rj08-l04-f2", front: "والله ودي، بس ...", back: "I would really like to, but ...: the regret that opens a Kuwaiti no.", concepts: ["rj08.soft-no"] },
    { id: "rj08-l04-f3", front: "Refusing a واسطة", back: "Refuse the bypass, not the man: النظام ما يسمح، بس أقدر أتابع لك.", concepts: ["rj08.wasta-no"] },
    { id: "rj08-l04-f4", front: "Only one box earns أبشر", back: "When you can do it AND it is proper. Then deliver.", concepts: ["rj08.abshir-commitment"] },
    { id: "rj08-l04-f5", front: "السموحة", back: "مسموح (or ما صار شي): the everyday apology and its reply.", concepts: ["rj08.apology"] },
    { id: "rj08-l04-f6", front: "حقك علي", back: "ما صار إلا الخير / حصل خير", concepts: ["rj08.apology"] },
    { id: "rj08-l04-f7", front: "لا تزعل", back: "لا والله ما زعلت", concepts: ["rj08.apology"] },
    { id: "rj08-l04-f8", front: "سامحني", back: "مسامح، الله يسامحنا ويسامحك", concepts: ["rj08.apology"] },
    { id: "rj08-l04-f9", front: "Declining a request for money politely", back: "الله يسهل عليك", concepts: ["rj08.soft-no"] },
    { id: "rj08-l04-f10", front: "The apology killer", back: "Adding بس (but): حقك علي، بس إنت بعد ... cancels the apology.", concepts: ["rj08.apology"] },
  ],
};

export default lesson;
