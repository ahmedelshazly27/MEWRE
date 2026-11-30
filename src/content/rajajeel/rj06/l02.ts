import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj06-l02",
  title: "لو تكرمت، شدعوة and يا حليله: softeners, surprise and sympathy",
  summary:
    "How Kuwaitis soften a request (لو سمحت، لو تكرمت، الله يخليك، إذا ما عليك أمر، عن إذنك), apologise lightly (السموحة، ما عليه), react to news with the right weight (صج؟، سبحان الله، لا حول ولا قوة إلا بالله، شدعوة) and show sympathy (يا حليله، مسكين، الله يعينك، عسى ما شر، سلامته، والله ما قصرت).",
  minutes: 40,
  objectives: [
    "You can soften any request to the right degree for a peer, an elder or an official.",
    "You can react to good news, bad news and surprising news with a formula of the right weight, instead of silence or an English 'oh'.",
    "You can show sympathy and reply when sympathy is shown to you (الله يعينك، عسى ما شر، سلامته).",
    "You know what شدعوة and يا حليله do, and when they are said.",
  ],
  concepts: [
    { id: "rj06.softeners", name: "Politeness softeners", description: "لو سمحت (neutral), لو تكرمت (more honorific), الله يخليك (warm pleading please), إذا ما عليك أمر (if it is no imposition), عن إذنك or بعد إذنك (with your permission): the words that turn a demand into a request.", competency: "rj-dialect", related: ["rj06.reaction-weight"] },
    { id: "rj06.reaction-weight", name: "Reactions of the right weight", description: "Every piece of news gets a reaction matched to it: ما شاء الله for good news, صج؟ or سبحان الله for surprising news, لا حول ولا قوة إلا بالله for bad news, and a blessing for the person affected.", competency: "rj-dialect", related: ["rj06.sympathy"] },
    { id: "rj06.sympathy", name: "Sympathy phrases", description: "يا حليله (tender affection or pity, said about someone), مسكين, الله يعينك (reply آمين، الله يسلمك), عسى ما شر (reply خير إن شاء الله), سلامته or سلامتها for an ill relative, والله ما قصرت for someone who did his best.", competency: "rj-dialect", related: ["rj06.reaction-weight"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Softening, reacting, sympathising",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Two moments make people decide whether you are warm or cold: when you ask for something, and when they tell you something. A request without a softener sounds like an order, and a piece of news met with silence sounds like you do not care. Kuwaitis fill both moments with short, fixed phrases. Learn them and you will stop freezing when your colleague tells you his mother is in hospital, or when you need the office manager to get you five minutes with the وكيل.`,
        },
        {
          kind: "md",
          md: md`### Softening a request

| Softener | Weight | Example | Use with |
|---|---|---|---|
| لو سمحت | Neutral, polite | لو سمحت، وين قسم التراخيص؟ | Anyone; safe default |
| لو تكرمت | More honorific ("if you would be so generous") | لو تكرمت، توقع هني | Elders, officials, anyone you want to honour |
| الله يخليك | Warm, pleading "please" | الله يخليك، دزلي الملف اليوم | Peers, family; with elders it sounds like a sincere plea |
| إذا ما عليك أمر | "If it is no imposition" | إذا ما عليك أمر، تمر علي بالمكتب؟ | Asking a favour of someone you respect |
| عن إذنك، بعد إذنك | "With your permission", "excuse me" | عن إذنك، أبي أسأل سؤال | Interrupting, leaving the room, passing in front of someone |
| من فضلك | Polite, closer to formal Arabic | (in writing, signs, formal settings) | Fine, but less warm in speech |

**Apologising lightly.** **السموحة** is the everyday Kuwaiti "sorry" or "excuse me" (bumping into someone, being late, missing a call). The reply is **مسموح** or **ما صار شي**. **ما عليه** means "never mind, it is fine": you say it when someone apologises for something small. (Bigger apologies such as حقك علي are in rj08.)

**Why softeners matter here.** A request asks the other person to give something of himself. The softener acknowledges his **الكرم** and protects his face: he can say yes as a gift, not as an order obeyed. With an elder, the softener is also **احترام الكبير**.`,
        },
        {
          kind: "md",
          md: md`### Reacting with the right weight

| News | Reaction | Then |
|---|---|---|
| Good news (a promotion, a birth, a new house) | ما شاء الله، الله يبارك (or مبروك) | A blessing for the person: الله يوفقه، الله يتمم عليه |
| Surprising news | صج؟ / والله؟ / سبحان الله | Ask him to go on: شلون؟ شصار؟ |
| Bad news (an accident, a loss, a theft) | لا حول ولا قوة إلا بالله | الحمد لله على كل حال, or a blessing: الله يعوضك، الحمد لله على سلامتك |
| Alarming news | يا ساتر، الله يستر | Ask if everyone is safe |
| A death | إنا لله وإنا إليه راجعون | The condolence formulas (rj05) |
| Someone gives you more than needed (a gift, a big effort) | شدعوة! | ليش تعبت نفسك؟ تسلم |

**شدعوة** is a very Kuwaiti word of protest and surprise: "come on!", "what is all this!". It is said when someone brings a gift (شدعوة، ليش تعبت نفسك؟), when someone apologises too much (شدعوة، ما صار شي) or when something seems out of proportion. It is warm, not rude, unless said sharply.`,
        },
        {
          kind: "md",
          md: md`### Sympathy

| When | They say | You reply | Note |
|---|---|---|---|
| He sees you look tired or worried, or calls at an odd hour | عسى ما شر؟ | خير إن شاء الله، ما في شي | "I hope nothing is wrong." If something is wrong, tell him briefly. |
| You mention a heavy load | الله يعينك | آمين، الله يسلمك | Say الله يعينك to others carrying a burden too |
| He tells you his mother is unwell | (You say) سلامتها، الله يشفيها | الله يسلمك | سلامته for a man, سلامتهم for several. To the patient himself: ما تشوف شر (rj05) |
| You tried to help and could not | والله ما قصرت | ما سويت شي | "You did all you could": thanks for effort, not only for results |
| Someone behaves badly and it is discussed | الله يهديه | | Mild, polite disapproval. Better than an insult in a majlis |

**يا حليله** expresses tender affection, often with a touch of pity: about a child (يا حليله، يبي يصير مهندس), about an old man still insisting on serving guests, or about someone in a small misfortune. It is said **about** someone, so it changes with the person: يا حليلها، يا حليلهم. **مسكين** (poor thing) is plainer sympathy; said about someone present, it can sound condescending.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`- **لا يكثر.** You will hear لا يكثر in Kuwaiti speech, but its exact sense depends on the context and the speaker (it is often heard as a modest pushback when someone praises or gives too much). This lesson does not teach it as a fixed formula: ask an older relative how your family uses it before you use it.
- **تكفى** ("I beg you") is a strong plea, very common in Najdi and tribal Gulf speech and heard in Kuwait. Custom treats it as hard to refuse. It is not a casual please: do not use it for small things, and if it is said to you, take the request seriously.
- **Replies differ by family.** For الله يعينك some answer آمين alone, others آمين، ويعينك or الله يسلمك. All are fine.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: requests, reactions and sympathy",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Softeners, reactions and sympathy",
            pairs: [
              { say: "لو تكرمت، توقع هني", reply: "أبشر، تفضل", note: "An honorific request gets a warm yes." },
              { say: "إذا ما عليك أمر، تمر علي بالمكتب؟", reply: "أبشر، ما علي أمر", note: "Answer his softener: no imposition at all." },
              { say: "السموحة، تأخرت عليك", reply: "مسموح، ما صار شي", note: "The everyday Kuwaiti apology and its reply." },
              { say: "عسى ما شر؟", reply: "خير إن شاء الله، ما في شي", note: "If something is wrong, say it briefly: الوالدة تعبانة شوي." },
              { say: "عندي ثلاث مشاريع هالشهر", reply: "الله يعينك", note: "Sympathy for a heavy load." },
              { say: "الله يعينك", reply: "آمين، الله يسلمك", note: "When it is said to you." },
              { say: "الوالدة تعبانة شوي", reply: "سلامتها، الله يشفيها", note: "سلامته for a man. To the patient himself: ما تشوف شر." },
              { say: "سيارتي انسرقت أمس", reply: "لا حول ولا قوة إلا بالله! الحمد لله على سلامتك", note: "Bad news: the formula first, then the person." },
              { say: "يبت لك هدية بسيطة", reply: "شدعوة! ليش تعبت نفسك؟ تسلم", note: "شدعوة protests warmly; then thank him." },
              { say: "السموحة، ما قدرت أخلصها لك", reply: "شدعوة، والله ما قصرت", note: "Thank the effort even when it failed." },
              { say: "ولدي يقول يبي يصير مهندس مثل عمه", reply: "يا حليله، الله يحفظه", note: "Tender affection about a child." },
              { say: "بو خالد صار جد", reply: "ما شاء الله، مبروك! الله يخليه له", note: "Good news: admiration, congratulation, blessing." },
            ],
          },
          caption: "Drill the reaction until it comes before you think. The formula buys you a second to find the rest.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one exchange apart: bad news at the coffee corner",
          given: md`At the ministry, a colleague you know only slightly says: والله اليوم ما نمت، أبوي بالمستشفى من أمس. Your instinct is to say "oh" and change the subject. Here is the full move.`,
          steps: [
            { md: md`**Step 1: the reaction formula.** لا حول ولا قوة إلا بالله. It shows you heard the weight of it, in a second.` },
            { md: md`**Step 2: the blessing for the patient.** سلامته، الله يشفيه ويقومه بالسلامة. سلامته, because the patient is a man.` },
            { md: md`**Step 3: one caring question, not an interrogation.** شلونه الحين؟ Do not ask for medical details; he will share what he wants.` },
            { md: md`**Step 4: sympathy for him.** الله يعينك. He replies آمين، الله يسلمك.` },
            { md: md`**Step 5: an offer you can keep.** إذا تحتاج شي بالشغل، أنا موجود. This is الفزعة at work: covering for him in a meeting is a real help.` },
            { md: md`**Step 6: follow up.** Two days later: شلون الوالد؟ عساه أحسن. That second question is what he will remember.` },
          ],
          result: md`Six short lines: formula, blessing, one question, sympathy, offer, follow-up. None of it requires you to know what to say about hospitals. The formulas carry the feeling; your job is to say them and mean them.`,
        },
        { kind: "scenario", scenario: "rj06-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: the office manager, the diwaniya, the family group",
      blocks: [
        {
          kind: "md",
          md: md`### The same tools in different rooms

| Setting | What works |
|---|---|
| Asking the وكيل's office manager for an appointment | السلام عليكم، صباح الخير. لو تكرمت، أبي موعد مع الوكيل عشر دقايق بخصوص مشروع... Thank him by name or kunya if you know it. |
| A contractor's engineer apologises for a late report | ما عليه. بس الله يخليك، نبيه قبل الخميس. Soft on the person, firm on the date. |
| An elder in the diwaniya tells a sad story about an old friend | لا حول ولا قوة إلا بالله، الله يرحمه (if the friend has died) or الله يشفيه. Listen; no jokes. |
| A family WhatsApp group announces a cousin is in hospital | سلامته، ما يشوف شر إن شاء الله. A short, correct line, then a call or visit if close. |
| A friend shows you a video of his son's first steps | يا حليله! ما شاء الله، الله يحفظه |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The bare imperative.** عطني الملف to a peer is fine; to the office manager of a senior official it sounds like an order. Add لو سمحت or لو تكرمت.
- **Silence after bad news.** The worst reaction is none. If you remember nothing else, say لا حول ولا قوة إلا بالله.
- **Too much curiosity.** After bad news, one caring question is enough. Asking for medical or family details breaks الحشمة.
- **The mismatched weight.** Laughing reactions in a thread about an illness; a casual صج؟ to news of a death. Match the weight first.
- **مسكين about someone present.** It can sound like pity from above. Use الله يعينه or say nothing.`,
        },
        {
          kind: "checklist",
          title: "The reflexes to build",
          items: [
            "Every request starts with a softener matched to the person.",
            "Bad news: لا حول ولا قوة إلا بالله, then a blessing for the person.",
            "Good news: ما شاء الله, then a blessing.",
            "An ill relative: سلامته or سلامتها, then الله يشفيه or الله يشفيها.",
            "Effort that failed: والله ما قصرت.",
            "A gift or excess effort: شدعوة! then تسلم.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj06-l02-p1",
            type: "short",
            prompt: md`You need a signature from a senior engineer in another department, بو ناصر, whom you have met twice. He is older than you and busy. He starts by telling you he is tired because his son was in a small car accident yesterday (the son is fine). Write what you say, in Kuwaiti Arabic, from his news to your request and your thanks after he signs (4 to 6 lines). Mark who says what if you include his replies.`,
            rubric: [
              "Reacts to the news first with a fitting formula (لا حول ولا قوة إلا بالله or الحمد لله على سلامته) before any request.",
              "Adds a blessing or sympathy line (الحمد لله على سلامته، الله يحفظه، الله يعينك) and at most one caring question.",
              "Softens the request with an honorific softener suited to a senior (لو تكرمت or إذا ما عليك أمر) and addresses him as بو ناصر.",
              "Keeps the request short and acknowledges his state (for example ما راح آخذ من وقتك وايد).",
              "Thanks him properly after the signature (تسلم، ما تقصر، الله يعطيك العافية) and closes with a blessing for the son.",
            ],
            modelAnswer: md`Me: لا حول ولا قوة إلا بالله! الحمد لله على سلامته يا بو ناصر، الله يحفظه.
بو ناصر: الحمد لله، هو بخير.
Me: الحمد لله. الله يعينك، أدري إنك تعبان اليوم. لو تكرمت، عندي ورقة وحدة تبي توقيعك، ما راح آخذ من وقتك وايد.
بو ناصر: أبشر، هاتها.
Me (after he signs): تسلم يا بو ناصر، ما تقصر، الله يعطيك العافية. وسلامة ولدك مرة ثانية.`,
            explanation: md`News first, then the request: if you jump to the signature you tell him his son matters less than your paper. The honorific softener and the short request respect his rank and his tiredness; the closing blessing returns to the person.`,
            concepts: ["rj06.reaction-weight", "rj06.softeners", "rj06.sympathy"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj06-r4", "rj06-r5"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj06-s1",
      title: "News in the diwaniya",
      context: md`Thursday night in a friend's diwaniya. Men of mixed ages. In the space of twenty minutes you hear three pieces of news.`,
      start: "a",
      concepts: ["rj06.reaction-weight", "rj06.sympathy"],
      nodes: {
        a: {
          md: md`An older man, بو سالم, mentions that his grandson got a scholarship to study engineering abroad. What do you say?`,
          choices: [
            { text: "ما شاء الله، مبروك يا بو سالم! الله يوفقه ويرده لكم بالسلامة.", score: 10, feedback: "Admiration, congratulation and a blessing for the young man. Exactly the weight it needs.", next: "b" },
            { text: "Nice, which university?", score: 4, feedback: "Interest is good, but without ما شاء الله and مبروك it sounds like an interview.", next: "b" },
            { text: "Smile and nod.", score: 2, feedback: "Good news left without a blessing reads as coldness, or worse, as envy.", next: "b" },
          ],
        },
        b: {
          md: md`A man your age tells the room his car was hit while parked at the co-op, and the other driver left.`,
          choices: [
            { text: "لا حول ولا قوة إلا بالله! الحمد لله إنك ما كنت فيها.", score: 10, feedback: "The bad-news formula, then the thing that matters: he was not hurt.", next: "c" },
            { text: "صج؟ هههه حظك.", score: 1, feedback: "Laughter at someone's loss in front of the room. Even among friends, the formula comes first; teasing, if any, much later.", next: "c" },
            { text: "شدعوة!", score: 3, feedback: "شدعوة protests excess; it does not fit a loss. Use لا حول ولا قوة إلا بالله.", next: "c" },
          ],
        },
        c: {
          md: md`Your host's father, a frail old man, insists on standing to pour coffee for the guests himself.`,
          choices: [
            { text: "Stand, go to him: عنك يا عمي، الله يخليك تفضل اقعد, and take the dallah if he lets you.", score: 10, feedback: "الله يخليك as a plea, and the young serving the old. If he refuses, let him: it is his honour as host." },
            { text: "Say quietly to your neighbour: يا حليله.", score: 5, feedback: "The feeling is right, but the moment calls for action: offer to serve." },
            { text: "Stay seated and accept the coffee.", score: 2, feedback: "Letting a frail elder serve you without even offering is the thing people notice." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj06-l02-q1",
      type: "mcq",
      prompt: md`Which softener is the most honorific way to ask an official to sign a form?`,
      options: ["لو تكرمت", "يالله", "عطني", "تم"],
      answer: 0,
      explanation: md`لو تكرمت ("if you would be so generous") honours the person. لو سمحت is also fine; the others are not softeners.`,
      concepts: ["rj06.softeners"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj06-l02-q2",
      type: "mcq",
      prompt: md`A colleague says عسى ما شر؟ when he sees your face. Nothing serious is wrong. Best reply?`,
      options: ["خير إن شاء الله، ما في شي", "وعليكم السلام", "العفو", "شدعوة"],
      answer: 0,
      explanation: md`عسى ما شر ("I hope nothing is wrong") is answered with خير إن شاء الله and a reassurance.`,
      concepts: ["rj06.sympathy"],
      difficulty: 1,
    },
    {
      id: "rj06-l02-q3",
      type: "decision",
      prompt: md`A friend brings you a box of sweets after you helped him move house. Best reaction?`,
      options: [
        { text: "شدعوة! ليش تعبت نفسك؟ تسلم.", score: 1, feedback: "The warm protest, then thanks. Very Kuwaiti." },
        { text: "مشكور.", score: 0.5, feedback: "Correct but thin for a gift." },
        { text: "Refuse it until he takes it back.", score: 0.1, feedback: "A protest is ritual; an actual refusal offends." },
      ],
      explanation: md`شدعوة protests the excess warmly; it is not a refusal. Accept and thank.`,
      concepts: ["rj06.reaction-weight"],
      difficulty: 1,
    },
    {
      id: "rj06-l02-q4",
      type: "order",
      prompt: "A colleague tells you his father is in hospital. Put your response in order.",
      items: ["لا حول ولا قوة إلا بالله", "سلامته، الله يشفيه", "شلونه الحين؟ (one question)", "الله يعينك", "An offer of practical help", "A follow-up question two days later"],
      explanation: md`Formula, blessing, one caring question, sympathy for him, an offer you can keep, then follow up.`,
      concepts: ["rj06.reaction-weight", "rj06.sympathy"],
      difficulty: 2,
    },
    {
      id: "rj06-l02-q5",
      type: "multi",
      prompt: "Which are fitting reactions to bad news? (Select all that apply.)",
      options: ["لا حول ولا قوة إلا بالله", "الحمد لله على سلامتك", "ما شاء الله", "شدعوة", "الله يعوضك"],
      answer: [0, 1, 4],
      explanation: md`ما شاء الله is for good things (admiration); شدعوة protests excess. The others fit a loss or an accident.`,
      concepts: ["rj06.reaction-weight"],
      difficulty: 2,
    },
    {
      id: "rj06-l02-q6",
      type: "mcq",
      prompt: md`Your cousin, who tried hard to get you a hospital appointment but failed, says السموحة، ما قدرت. Best reply?`,
      options: ["شدعوة، والله ما قصرت", "ما عليه، بس كان المفروض تقدر", "صج؟", "الله يهديك"],
      answer: 0,
      explanation: md`والله ما قصرت thanks the effort regardless of the result. Blaming him or a الله يهديك (used for bad behaviour) would hurt.`,
      concepts: ["rj06.sympathy"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj06-l02-q7",
      type: "mcq",
      prompt: md`Which is true of يا حليله?`,
      options: [
        "It is said about someone, and changes with the person (يا حليلها، يا حليلهم)",
        "It is an insult",
        "It is only said to elders",
        "It is a reply to السلام عليكم",
      ],
      answer: 0,
      explanation: md`يا حليله expresses tender affection or gentle pity about someone: a child, an old man, someone in a small misfortune.`,
      concepts: ["rj06.sympathy"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj06-l02-f1", front: "لو سمحت vs لو تكرمت", back: "Both mean please. لو تكرمت is more honorific: elders and officials.", concepts: ["rj06.softeners"] },
    { id: "rj06-l02-f2", front: "الله يخليك (as a request)", back: "A warm, pleading please: الله يخليك، دزلي الملف.", concepts: ["rj06.softeners"] },
    { id: "rj06-l02-f3", front: "إذا ما عليك أمر", back: "If it is no imposition. Reply: أبشر، ما علي أمر.", concepts: ["rj06.softeners"] },
    { id: "rj06-l02-f4", front: "السموحة", back: "Sorry, excuse me. Reply: مسموح or ما صار شي.", concepts: ["rj06.softeners"] },
    { id: "rj06-l02-f5", front: "Bad news reflex", back: "لا حول ولا قوة إلا بالله, then a blessing for the person.", concepts: ["rj06.reaction-weight"] },
    { id: "rj06-l02-f6", front: "شدعوة!", back: "Warm protest or surprise: 'come on, what is all this!' (a gift, an excessive apology).", concepts: ["rj06.reaction-weight"] },
    { id: "rj06-l02-f7", front: "عسى ما شر؟", back: "I hope nothing is wrong. Reply: خير إن شاء الله.", concepts: ["rj06.sympathy"] },
    { id: "rj06-l02-f8", front: "الله يعينك", back: "May God help you (with a burden). Reply: آمين، الله يسلمك.", concepts: ["rj06.sympathy"] },
    { id: "rj06-l02-f9", front: "His mother is unwell", back: "سلامتها، الله يشفيها (سلامته for a man).", concepts: ["rj06.sympathy"] },
    { id: "rj06-l02-f10", front: "والله ما قصرت", back: "You did all you could: thanks for the effort, even when it failed. Reply: ما سويت شي.", concepts: ["rj06.sympathy"] },
    { id: "rj06-l02-f11", front: "يا حليله", back: "Tender affection or gentle pity, said about someone (a child, an old man).", concepts: ["rj06.sympathy"] },
    { id: "rj06-l02-f12", front: "الله يهديه", back: "May God guide him: mild, polite disapproval of someone's behaviour.", concepts: ["rj06.sympathy"] },
  ],
};

export default lesson;
