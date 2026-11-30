import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj02-l02",
  title: "Asking after someone: شلونك، morning and evening, and the long absence",
  summary:
    "After the welcome comes the asking-after: شلونك، شخبارك، عساك بخير، شلون الأهل، شلون العيال. Learn the answers (always الحمد لله first), the rule that every question is returned, the morning and evening pairs, and how to handle وينك يا رجال and فاقدينك when you have not been seen for a while.",
  minutes: 40,
  objectives: [
    "You can answer and return each of the common asking-after questions, in a run of three or four.",
    "You can ask after someone's family correctly, without naming the women of his household.",
    "You can use صباح الخير and مساء الخير with their replies, and recognise the older forms.",
    "You can reply to وينك يا رجال، فاقدينك and لا تغيب gracefully, with a short apology and a promise.",
  ],
  concepts: [
    { id: "rj02.asking-after", name: "The asking-after run", description: "After the welcome, both sides exchange several questions (شلونك، شخبارك، عساك بخير، شلون الأهل). Each is answered with الحمد لله or بخير and returned; the exchange is ritual, and real news comes later.", competency: "rj-greetings", related: ["rj02.return-question", "rj02.family-asking"] },
    { id: "rj02.return-question", name: "Return the question", description: "Every asking-after question you answer is asked back (شلونك إنت؟، وإنت عساك بخير). Answering without returning ends the exchange and reads as self-centred.", competency: "rj-greetings", related: ["rj02.asking-after"] },
    { id: "rj02.family-asking", name: "Asking after the family", description: "Ask شلون الأهل؟ or شلون العيال؟ and after a man's father (شلون الوالد؟). Do not ask after a man's wife or female relatives by name. The answer is بخير، يسلمون عليك.", competency: "rj-greetings", related: ["rj02.asking-after"] },
    { id: "rj02.time-greetings", name: "Morning and evening pairs", description: "صباح الخير / صباح النور and مساء الخير / مساء النور; at night تصبح على خير / وإنت من أهله.", competency: "rj-greetings", related: ["rj02.asking-after"] },
    { id: "rj02.long-absence", name: "Greeting after a long absence", description: "وينك يا رجال؟، وينك ما تبين؟، فاقدينك، لا تغيب: the reproach is affection. Reply with warmth, a short apology (السموحة), a reason without detail and a promise (إن شاء الله، أبشر).", competency: "rj-greetings", related: ["rj02.asking-after"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why Kuwaitis ask three times, and what the answers mean",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will be asked شلونك several times in the first minute with an elder, and each question expects an answer and a return. If you answer once and fall silent, the elder carries the conversation alone and concludes you are either shy or have forgotten your manners. If you run the sequence smoothly, and especially if you ask after his health and his family before he asks after yours, you look like a man raised in a diwaniya.`,
        },
        {
          kind: "md",
          md: md`### The run is a ritual, not a survey

In Kuwait and across the Gulf, two men meeting exchange several asking-after questions in a row, often overlapping: شلونك؟ شخبارك؟ عساك بخير؟ شلون الأهل؟ The answers are fixed and positive: **الحمد لله** and **بخير**. Nobody expects a report. Ferguson's observation about Arabic politeness formulas applies directly: the response is conventional, and what matters is that it is given and returned.

Two rules carry the whole run:

1. **الحمد لله first.** Even on a bad day, the first answer praises God: بخير الحمد لله، or الحمد لله على كل حال if things are hard and the person knows it. Real news (an illness, a problem at work) comes later, in private, if at all.
2. **Return every question.** شلونك إنت؟، وإنت عساك بخير، إنت شخبارك؟ The younger man should ask after the elder at least as much as he is asked.

### The pairs

| When | They say | You reply | Note |
|---|---|---|---|
| Any meeting | شلونك؟ | بخير الحمد لله، شلونك إنت؟ | Or زين الحمد لله. The core question |
| Any meeting | شخبارك؟ | الحمد لله بخير، إنت شخبارك؟ | "What is your news": still ritual |
| Warm, often from an elder | عساك بخير؟ | بخير الحمد لله، الله يسلمك. وإنت عساك بخير | "I hope you are well": return the wish |
| Warm, often from an elder | عساك طيب؟ | طيب الحمد لله، عساك إنت طيب | Same shape |
| About your household | شلون الأهل؟ | بخير الحمد لله، يسلمون عليك | Say يسلمون عليك even if nobody sent a greeting |
| About your children | شلون العيال؟ | بخير الحمد لله، يسلمون عليك | العيال here means your children |
| About your father | شلون الوالد؟ | بخير الحمد لله، يسلم عليك | For your mother: شلون الوالدة؟ / تسلم عليك |
| To an elder, about his health | (you ask) شلون صحتك يا عمي؟ | (he) الحمد لله | Asking after an elder's health is a mark of care |
| Sending greetings through you | سلم لي على الوالد | يوصل إن شاء الله، or إن شاء الله | Then pass it on: فلان يسلم عليك |

### Asking after the family without crossing a line

Ask after **الأهل** (the household), **العيال** (the children) and a man's **father** or **mother**. Do not ask a man directly about his wife or his sisters, and do not name them; that is a matter of الحشمة. If you know the family well, شلون الأهل؟ already includes them. Among close relatives practice is looser; follow your family.`,
        },
        {
          kind: "md",
          md: md`### Morning, evening and night

| When | They say | You reply | Note |
|---|---|---|---|
| Morning to about noon | صباح الخير | صباح النور | The standard pair; fine at the ministry |
| Afternoon and evening | مساء الخير | مساء النور | Used from the afternoon onwards |
| Parting at night | تصبح على خير | وإنت من أهله | To a woman: تصبحين على خير / وإنتي من أهله |
| Older or more traditional | صبحك الله بالخير | الله يصبحك بالخير | See the callout below |
| Older or more traditional | مساك الله بالخير | الله يمسيك بالخير | See the callout below |

Playful variants such as صباح الورد or صباح الفل are used among friends and family, more by women and young people. Keep them out of the ministry and away from elders you do not know well.

### The long absence

When you have not been seen for weeks, the greeting carries a reproach. The reproach **is the affection**: it says your absence was noticed. Answer it warmly, never defensively.

| When | They say | You reply | Note |
|---|---|---|---|
| You have not been seen | وينك يا رجال؟ | موجود والله، بس المشاغل. السموحة | Warmth, short apology, no long excuse |
| Same, Kuwaiti form | وينك ما تبين؟ | والله الشغل، السموحة. إن شاء الله ما أغيب | ما تبين: "you do not show up" |
| Same, a longer gap | طوّلت الغيبة | والله صج، السموحة | Agree; do not argue |
| They missed you | فاقدينك | وأنا أكثر والله | Return the feeling |
| As you leave | لا تغيب | إن شاء الله، or أبشر | أبشر: "you have my word", a Gulf promise |
| Back from travel | الحمد لله على السلامة | الله يسلمك | Covered fully in rj05 |`,
        },
        {
          kind: "matrix",
          title: "How to answer an asking-after",
          xAxis: ["You do not return it", "You return it"],
          yAxis: ["Bare or negative answer", "الحمد لله answer"],
          cells: [
            { label: "Polite but closed", detail: "بخير الحمد لله, then silence. The other man must carry the exchange; with an elder it looks careless." },
            { label: "Warm and complete", detail: "بخير الحمد لله، شلونك إنت؟ The target every time." },
            { label: "Cold", detail: "زين. Nothing returned, nothing given. Reads as rude or distracted." },
            { label: "Engaged but off-key", detail: "والله تعبان، شلونك إنت؟ You returned it, but a complaint at the door breaks the ritual. Save it for later." },
          ],
          caption: "Aim for the top-right cell: praise first, then the question back.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Forms that vary by family and background: check before using",
          md: md`- **صبحك الله بالخير / مساك الله بالخير** with replies الله يصبحك بالخير / الله يمسيك بالخير: heard from older men and in families of tribal background. The reply may also be given with بالنور. Confirm the form your elders use before you use it yourself.
- **شعلومك؟ or علومك؟** ("what are your tidings") with the reply **علوم الخير** or **ما عندي إلا علوم الخير**: an older Gulf and Najdi form, heard among بدو families in Kuwait. You may be asked it; the safe reply is علوم الخير، الحمد لله، إنت شعلومك؟ Ask an older relative whether your family uses it.
- **Replies to فاقدينك.** Besides وأنا أكثر, some people answer الله لا يفقدك or الله لا يفقدنا منك. Usage varies; وأنا أكثر والله is always safe.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the asking-after run",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Asking after, morning and evening, the long absence",
            pairs: [
              { say: "شلونك؟", reply: "بخير الحمد لله، شلونك إنت؟", note: "Always return it. زين الحمد لله is also fine." },
              { say: "شخبارك؟", reply: "الحمد لله بخير، إنت شخبارك؟", note: "Ritual, not a request for news." },
              { say: "عساك بخير؟", reply: "بخير الحمد لله، الله يسلمك. وإنت عساك بخير", note: "Return the wish, especially to an elder." },
              { say: "عساك طيب؟", reply: "طيب الحمد لله، عساك إنت طيب", note: "Same shape as عساك بخير." },
              { say: "شلون الأهل؟", reply: "بخير الحمد لله، يسلمون عليك", note: "Never name the women of your household." },
              { say: "شلون العيال؟", reply: "بخير الحمد لله، يسلمون عليك", note: "العيال: your children." },
              { say: "شلون الوالد؟", reply: "بخير الحمد لله، يسلم عليك", note: "For your mother: شلون الوالدة؟ / تسلم عليك." },
              { say: "سلم لي على الوالد", reply: "يوصل إن شاء الله", note: "Then actually pass it on at home." },
              { say: "صباح الخير", reply: "صباح النور", note: "Morning to about noon." },
              { say: "مساء الخير", reply: "مساء النور", note: "Afternoon and evening." },
              { say: "تصبح على خير", reply: "وإنت من أهله", note: "At night, when parting." },
              { say: "وينك يا رجال؟", reply: "موجود والله، بس المشاغل. السموحة", note: "Warm, short, apologetic. No long excuse." },
              { say: "فاقدينك", reply: "وأنا أكثر والله", note: "Return the feeling." },
              { say: "لا تغيب", reply: "إن شاء الله", note: "Or أبشر, if you mean it." },
            ],
          },
          caption: "Run it twice: once answering, once asking. The second run builds the habit of asking first.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one run apart: your grandfather's cousin, after three months",
          given: md`At a family lunch you meet your grandfather's cousin, a man in his seventies you have not seen for three months. You have already exchanged the salam and the welcome. He holds your hand and says: وينك يا رجال؟ ما تبين! شلونك؟ عساك طيب؟ شلون الوالد؟`,
          steps: [
            { md: md`**Take the reproach first, warmly.** والله يا عمي السموحة، المشاغل. No list of reasons: he did not ask for one.` },
            { md: md`**Answer the asking-after with praise.** بخير الحمد لله، الله يسلمك.` },
            { md: md`**Answer about your father, with the expected greeting.** الوالد بخير الحمد لله، يسلم عليك.` },
            { md: md`**Return every question, aimed at him.** وإنت شلونك يا عمي؟ عساك طيب؟ شلون صحتك؟ Asking about his health matters at his age.` },
            { md: md`**Close with a promise.** When he says لا تغيب، or as you part: إن شاء الله ما أغيب، or أبشر.` },
          ],
          result: md`Spoken together: والله يا عمي السموحة، المشاغل. بخير الحمد لله، الله يسلمك. الوالد بخير، يسلم عليك. وإنت شلونك يا عمي؟ عساك طيب؟ شلون صحتك؟ About ten seconds. He hears an apology, praise, a greeting from your father and three questions about himself: the respect is in the returns.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: elders, colleagues and WhatsApp",
      blocks: [
        {
          kind: "md",
          md: md`### Who asks what, and how much

| With | How long the run is | Note |
|---|---|---|
| An elder relative | Long: three or four questions each way, including health and family | Ask first if you can; it shows you were raised well |
| A friend your age | Short: شلونك؟ شخبارك؟ and on to the news | Endearments (يا الحبيب، يالغالي) are fine here |
| A senior official | Short and formal: صباح الخير، شلونك طال عمرك؟ | Do not ask after his family unless you know him; rj07 covers rank |
| A colleague who is a woman | One question at most: صباح الخير، شلونج؟ | Do not ask after her family in detail |
| WhatsApp to an elder | صباح الخير يا عمي، عساك بخير, then your point | Greet before the request, always |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Answering and stopping.** بخير الحمد لله, then silence. Always ask back.
- **The real answer at the door.** "Honestly, tired, work is terrible." The run is a ritual; keep the details for later or for close friends.
- **Asking about his wife.** شلون زوجتك؟ to a man you are not close to. Ask شلون الأهل؟ instead.
- **A defensive reply to وينك.** "I was busy, you know how the ministry is, and then I travelled, and..." A reproach of affection needs a short السموحة, not a defence.
- **Forgetting to pass on the greeting.** سلم لي على الوالد is a small trust. Tell your father that evening: فلان يسلم عليك.`,
        },
        {
          kind: "checklist",
          title: "Before a family occasion",
          items: [
            "I will answer every question with الحمد لله first.",
            "I will return every question, and with elders I will ask first.",
            "I will ask the elders about their health.",
            "I know which relatives I have not seen for a while, and I have my السموحة ready.",
            "I will pass on every greeting I am given.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj02-l02-p1",
            type: "short",
            prompt: md`At the ministry, at 9 am, you meet a retired senior engineer who used to work with your father and whom you have not seen for a year. After the salam, he says: صباح الخير، وينك يا رجال؟ شلونك؟ شلون الوالد؟ Write your full reply, then the one line you will say to your father that evening.`,
            rubric: [
              "Answers the morning greeting with صباح النور.",
              "Takes the reproach warmly with a short apology (for example السموحة) and no long excuse.",
              "Answers شلونك and شلون الوالد with الحمد لله / بخير and يسلم عليك.",
              "Returns the questions to him (his health, his news), with a respectful address (يا عمي or his kunya).",
              "Passes on the greeting to his father that evening (for example فلان يسلم عليك).",
            ],
            modelAnswer: md`Me: صباح النور يا بو فلان. والله السموحة، المشاغل وايد. بخير الحمد لله، الله يسلمك. الوالد بخير، يسلم عليك. وإنت شلونك؟ عساك طيب؟ شلون صحتك؟
Later, to my father: يبه، شفت اليوم بو فلان في الوزارة، يسلم عليك.`,
            explanation: md`Morning reply, short apology, praise, father's greeting, then the questions returned to him with his kunya. Passing on the greeting completes the exchange; your father may well call him, and that is the point.`,
            concepts: ["rj02.asking-after", "rj02.return-question", "rj02.long-absence", "rj02.time-greetings"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj02-r3", "rj02-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj02-l02-q1",
      type: "decision",
      prompt: md`Your uncle's friend asks: شلونك؟ عساك طيب؟ Best reply?`,
      options: [
        { text: "طيب الحمد لله، الله يسلمك. وإنت شلونك يا عمي؟ عساك طيب", score: 1, feedback: "Praise first, then the questions returned to him." },
        { text: "زين", score: 0.1, feedback: "One word, nothing returned. Reads as cold." },
        { text: "والله تعبان شوي من الشغل", score: 0.2, feedback: "The asking-after is a ritual; complaints come later, if at all." },
        { text: "بخير الحمد لله", score: 0.5, feedback: "Correct answer, but you did not return the question." },
      ],
      explanation: md`Answer with praise, then return every question. With an elder, add يا عمي and ask about his health.`,
      concepts: ["rj02.asking-after", "rj02.return-question"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj02-l02-q2",
      type: "mcq",
      prompt: md`What is the usual reply to شلون الأهل؟`,
      options: ["بخير الحمد لله، يسلمون عليك", "زوجتي بخير", "ما أدري", "الله يحييك"],
      answer: 0,
      explanation: md`بخير الحمد لله، يسلمون عليك. It is said even if nobody sent a greeting; it is the expected form. Do not name your wife.`,
      concepts: ["rj02.family-asking"],
      difficulty: 1,
    },
    {
      id: "rj02-l02-q3",
      type: "mcq",
      prompt: md`At night, as you leave a cousin's house, he says تصبح على خير. You reply:`,
      options: ["صباح النور", "وإنت من أهله", "مساء النور", "الله يحييك"],
      answer: 1,
      explanation: md`وإنت من أهله: "and you are among its people". صباح النور answers صباح الخير, not the night farewell.`,
      concepts: ["rj02.time-greetings"],
      difficulty: 1,
    },
    {
      id: "rj02-l02-q4",
      type: "decision",
      prompt: md`An older relative says: وينك يا رجال؟ ما تبين! Best reply?`,
      options: [
        { text: "والله السموحة يا عمي، المشاغل. إن شاء الله ما أغيب", score: 1, feedback: "Warm, short apology, promise. Exactly what the reproach invites." },
        { text: "I explain in detail the project, the travel and the deadlines.", score: 0.3, feedback: "A defence turns affection into an argument. Keep it short." },
        { text: "إنت اللي ما تبين!", score: 0.2, feedback: "Teasing back works with a friend your age, not with an elder." },
      ],
      explanation: md`The reproach is affection: your absence was noticed. Answer with warmth, السموحة, and a promise.`,
      concepts: ["rj02.long-absence"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj02-l02-q5",
      type: "multi",
      prompt: "Which of these are good ways to ask after a man's family when you do not know him well? (Select all that apply.)",
      options: ["شلون الأهل؟", "شلون العيال؟", "شلون زوجتك؟", "شلون الوالد؟"],
      answer: [0, 1, 3],
      explanation: md`Ask after the household, the children and his parents. Asking a man you are not close to about his wife directly breaks الحشمة.`,
      concepts: ["rj02.family-asking"],
      difficulty: 1,
    },
    {
      id: "rj02-l02-q6",
      type: "order",
      prompt: "Order your reply to: وينك يا رجال؟ شلونك؟ شلون الوالد؟",
      items: [
        "السموحة، المشاغل",
        "بخير الحمد لله",
        "الوالد بخير، يسلم عليك",
        "وإنت شلونك؟ عساك طيب؟",
      ],
      explanation: md`Take the reproach, answer for yourself, answer for your father, then return the questions. The questions back are the part people remember.`,
      concepts: ["rj02.long-absence", "rj02.return-question"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj02-l02-f1", front: "شلونك؟", back: "بخير الحمد لله، شلونك إنت؟", concepts: ["rj02.asking-after"] },
    { id: "rj02-l02-f2", front: "شخبارك؟", back: "الحمد لله بخير، إنت شخبارك؟", concepts: ["rj02.asking-after"] },
    { id: "rj02-l02-f3", front: "عساك بخير؟", back: "بخير الحمد لله، الله يسلمك. وإنت عساك بخير", concepts: ["rj02.asking-after"] },
    { id: "rj02-l02-f4", front: "شلون الأهل؟ / شلون العيال؟", back: "بخير الحمد لله، يسلمون عليك", concepts: ["rj02.family-asking"] },
    { id: "rj02-l02-f5", front: "سلم لي على الوالد", back: "يوصل إن شاء الله; then tell your father: فلان يسلم عليك", concepts: ["rj02.family-asking"] },
    { id: "rj02-l02-f6", front: "صباح الخير / مساء الخير", back: "صباح النور / مساء النور", concepts: ["rj02.time-greetings"] },
    { id: "rj02-l02-f7", front: "تصبح على خير", back: "وإنت من أهله", concepts: ["rj02.time-greetings"] },
    { id: "rj02-l02-f8", front: "وينك يا رجال؟", back: "موجود والله، بس المشاغل. السموحة", concepts: ["rj02.long-absence"] },
    { id: "rj02-l02-f9", front: "فاقدينك", back: "وأنا أكثر والله", concepts: ["rj02.long-absence"] },
    { id: "rj02-l02-f10", front: "The two rules of the asking-after run", back: "الحمد لله first; return every question.", concepts: ["rj02.asking-after", "rj02.return-question"] },
  ],
};

export default lesson;
