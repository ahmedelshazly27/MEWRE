import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj09-l01",
  title: "How proverbs work, and a core set to know cold",
  summary:
    "A proverb (مثل) lets a man say something pointed without saying it himself: the ancestors say it for him. Learn why proverbs carry weight in a Kuwaiti majlis, how they are introduced and half-said, and a core set of well-established Kuwaiti and Gulf proverbs about people, judgement and life, each with its meaning and when to use it.",
  minutes: 40,
  objectives: [
    "You can explain why a proverb persuades and softens at the same time (borrowed authority, indirectness, shared knowledge).",
    "You can introduce a proverb naturally (مثل ما يقولون، قالوا، يقول المثل) and complete one an elder starts.",
    "You can give the meaning and a fitting situation for each of the twelve core proverbs.",
    "You can avoid the three common errors: the wrong proverb, the wrong audience, and too many proverbs.",
  ],
  concepts: [
    { id: "rj09.proverb-function", name: "What a proverb does", description: "A proverb states a judgement in the voice of shared tradition. It borrows the authority of the ancestors, lets the speaker be indirect (the proverb, not he, makes the point) and signals that he belongs to the community that knows it.", competency: "rj-dialect", related: ["rj09.proverb-use"] },
    { id: "rj09.proverb-use", name: "Using a proverb well", description: "Introduce it lightly (مثل ما يقولون), fit it exactly to the situation, often say only the first half and let the room finish it, and use one, not five, in an evening.", competency: "rj-dialect", related: ["rj09.proverb-function", "rj09.core-proverbs"] },
    { id: "rj09.core-proverbs", name: "The core proverbs", description: "A small set of well-established Kuwaiti and Gulf proverbs that come up again and again in a majlis: about neighbours and companions, judging people, knowing value, envy, limits, luck and patience.", competency: "rj-dialect", related: ["rj09.proverb-use"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why proverbs carry weight",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In a diwaniya, the older men often close a discussion not with an argument but with a proverb, and the room nods. If you do not recognise it, you miss the point of the conversation; if you can finish it, or drop the right one at the right moment, you are heard as someone raised among men. You do not need fifty. You need a dozen you know cold, with the exact situation each one fits.`,
        },
        {
          kind: "md",
          md: md`### What a proverb is doing

A **proverb** (المثل، الأمثال) is a short, fixed saying that the community already knows. Proverb scholars (Wolfgang Mieder, Neal Norrick) describe three things a proverb does that ordinary speech cannot:

1. **Borrowed authority.** The speaker is not giving his own opinion; he is citing what "they" have always said. That is why proverbs are introduced with **مثل ما يقولون** or **قالوا**: the ancestors are made to speak. A young man who would never correct an elder directly can let a proverb do it.
2. **Indirectness.** A proverb is about a type of situation, not about the person in front of you. Saying اللي ما يعرف الصقر يشويه about a manager who undervalues a colleague makes the point without naming an insult. This protects **face** (the public dignity of everyone present).
3. **Membership.** Knowing the proverb, and especially being able to finish it when someone starts it, shows you belong to the same community. In Kuwait that matters: it marks you as someone who sat with elders.

### How proverbs are said in a majlis

- **The introduction.** مثل ما يقولون... / قالوا... / يقول المثل... / الأولين قالوا... Any of these is natural. The last one honours the older generation explicitly.
- **The half proverb.** Among people who know it, saying the first half is often enough: "مد ريولك..." and the room completes "على قد لحافك". Finishing an elder's proverb (quietly, not over him) is a small sign of respect and knowledge.
- **The pause.** A proverb lands best after the story or the facts, as the summary, not as the opening.
- **One is enough.** A man who speaks only in proverbs sounds like he is performing. One well-placed proverb in an evening is worth more than five.`,
        },
        {
          kind: "md",
          md: md`### The core twelve

These are widely known across Kuwait and the Gulf, and most have equivalents across the Arab world. Note the Kuwaiti sound ي for ج in ريولك.

| Proverb | Literal sense | Meaning | Use it when |
|---|---|---|---|
| الرفيق قبل الطريق | The companion before the road | Choose who you travel or work with before you choose the plan | Picking a partner, a cofounder, a travel companion |
| الجار قبل الدار | The neighbour before the house | When buying or renting, check the neighbours first | A friend is choosing a house or a plot |
| اللي ما يعرف الصقر يشويه | He who does not know the falcon grills it | People who cannot recognise value waste it | Someone capable is being undervalued or misused |
| مد ريولك على قد لحافك | Stretch your legs as far as your blanket | Live and spend within your means | Spending, borrowing, a wedding budget, a too-ambitious plan |
| القرد في عين أمه غزال | The monkey in his mother's eye is a gazelle | Everyone sees their own as beautiful | Gently, about parents' pride in their children (never about a specific child in front of his father) |
| اللي ما يطول العنب يقول عنه حامض | He who cannot reach the grapes says they are sour | Belittling what you could not get | Someone runs down a job, a deal or a person he failed to get |
| اسأل مجرب ولا تسأل حكيم | Ask the experienced, not the wise | Practical experience beats theory | Asking who to consult; honouring an older man's experience |
| يوم لك ويوم عليك | A day for you, a day against you | Fortune turns; stay humble in success and patient in loss | After a loss, a market turn, a lost tender |
| الصبر مفتاح الفرج | Patience is the key to relief | Endure and relief will come | Consoling someone waiting for a job, a result, a recovery |
| يا غريب كن أديب | Stranger, be well-mannered | A newcomer must be extra careful with manners | Advising someone new to a place, a family, a company |
| الطول طول نخلة والعقل عقل صخلة | Tall as a palm tree, mind of a young goat | Size or age without sense | Teasing among close peers only; never to an elder |
| من صادها عشى عياله | Whoever catches it feeds his children dinner | The opportunity goes to whoever seizes it first | A tender, an opening, a deal: whoever moves first wins |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Wording varies: confirm with an older relative",
          md: md`- Most proverbs have small variants: مد ريولك على قد لحافك is also heard as مد رجلك على قد لحافك; اسأل مجرب ولا تسأل حكيم is sometimes said with طبيب instead of حكيم. Learn the version your family uses.
- **الطول طول نخلة والعقل عقل صخلة** is widely known in the Gulf; some say it with slightly different wording. It is an insult in substance, so it belongs only to joking among close friends.
- **من صادها عشى عياله** is well known in Kuwait and the Gulf. Its origin is usually told as a hunting image; do not claim a specific story behind it unless an elder tells you one.`,
        },
        {
          kind: "matrix",
          title: "Where a proverb lands: tone and who you are speaking to",
          xAxis: ["Speaking to a peer", "Speaking to an elder or senior"],
          yAxis: ["Pointed (rebuke, tease)", "Warm (console, praise, advise)"],
          cells: [
            { label: "Warm, to a peer", detail: "الرفيق قبل الطريق to a friend choosing a partner; الصبر مفتاح الفرج to a friend waiting on a result. Always fine." },
            { label: "Warm, to an elder", detail: "اسأل مجرب ولا تسأل حكيم as a compliment to his experience; يوم لك ويوم عليك after his loss. Fine, said humbly." },
            { label: "Pointed, to a peer", detail: "اللي ما يطول العنب يقول عنه حامض, الطول طول نخلة... Only with close friends and with a smile." },
            { label: "Pointed, to an elder", detail: "Do not. A younger man does not rebuke an elder with a proverb. Elders may use pointed proverbs on you; take them well." },
          ],
          caption: "The same proverb can be warm or cutting depending on who says it to whom.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: finish the proverb",
      blocks: [
        {
          kind: "md",
          md: md`In a majlis the commonest test is simple: someone starts a proverb and you finish it. The drill below gives you the first half; say the second half out loud before you reveal it.`,
        },
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Finish the proverb",
            pairs: [
              { say: "الرفيق قبل...", reply: "الطريق", note: "Often paired with الجار قبل الدار. Choose people before plans." },
              { say: "الجار قبل...", reply: "الدار", note: "Check the neighbours before the house." },
              { say: "اللي ما يعرف الصقر...", reply: "يشويه", note: "Those who do not recognise value waste it." },
              { say: "مد ريولك...", reply: "على قد لحافك", note: "Live within your means. Kuwaiti ريول for رجول." },
              { say: "القرد في عين أمه...", reply: "غزال", note: "Everyone sees their own as beautiful. Light, never about a named child." },
              { say: "اللي ما يطول العنب...", reply: "يقول عنه حامض", note: "Running down what you could not get." },
              { say: "اسأل مجرب...", reply: "ولا تسأل حكيم", note: "Experience over theory. Some say طبيب." },
              { say: "يوم لك...", reply: "ويوم عليك", note: "Fortune turns." },
              { say: "الصبر...", reply: "مفتاح الفرج", note: "Consolation for someone waiting." },
              { say: "يا غريب...", reply: "كن أديب", note: "A newcomer must mind his manners." },
              { say: "الطول طول نخلة...", reply: "والعقل عقل صخلة", note: "Teasing among close peers only." },
              { say: "من صادها...", reply: "عشى عياله", note: "The opportunity goes to whoever seizes it." },
            ],
          },
          caption: "Then reverse it: read the meaning in the notes and produce the whole proverb.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one moment apart: the right proverb at the right time",
          given: md`Thursday night at a friend's diwaniya. A man your age is complaining that his department head keeps giving the important files to a less able colleague, while he, who has the expertise, does the photocopying. An older man, بو خالد, is listening. The room turns to you, since you work in a ministry too.`,
          steps: [
            { md: md`**Listen first.** Let him finish. Show you are following: إي والله، صج؟ A proverb before the story is over sounds like you were waiting to perform.` },
            { md: md`**Choose the proverb that fits exactly.** The situation is someone capable being undervalued by someone who cannot see it: that is **اللي ما يعرف الصقر يشويه**. Not اللي ما يطول العنب (that is about belittling what you could not get) and not من صادها عشى عياله (that is about speed).` },
            { md: md`**Check the audience.** The target of the proverb (the department head) is absent; the speaker is a peer; nobody present is insulted. Safe.` },
            { md: md`**Introduce it lightly.** "والله مثل ما يقولون: اللي ما يعرف الصقر يشويه." Short, then stop.` },
            { md: md`**Add one practical line.** "بس لا تخليها تأثر عليك، وثّق شغلك وخل مديرك الأعلى يشوفه." The proverb consoles; the advice helps.` },
            { md: md`**Leave room for the elder.** Turn to بو خالد: "شرايك يا بو خالد؟" He has the experience; inviting him honours اسأل مجرب ولا تسأل حكيم without saying it.` },
          ],
          result: md`One proverb, exactly fitted, placed after the story, followed by one useful sentence and a turn handed to the elder. The room hears sympathy, knowledge and respect in about fifteen seconds.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: using proverbs without misfiring",
      blocks: [
        {
          kind: "md",
          md: md`### Where you will hear them

| Setting | Typical proverbs | What to do |
|---|---|---|
| The family diwaniya | يوم لك ويوم عليك, اسأل مجرب ولا تسأل حكيم, الصبر مفتاح الفرج | Recognise, nod, finish quietly if the elder pauses |
| A friend choosing a partner or a house | الرفيق قبل الطريق, الجار قبل الدار | Use freely: warm advice |
| Ministry corridor talk about promotions | اللي ما يعرف الصقر يشويه, من صادها عشى عياله | Fine among trusted colleagues; never about a named official in a group |
| Wedding planning, a new car, a loan | مد ريولك على قد لحافك | Only if asked for advice, and gently |
| WhatsApp family group | الصبر مفتاح الفرج under a message about an illness or a delayed result | A short proverb plus a dua is better than a long message |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The wrong proverb.** A proverb that nearly fits is worse than none: the room notices. If you are not sure which one fits, say the point plainly.
- **The wrong audience.** Using a pointed proverb on an elder, or about a person who is present, or about someone's child, is a serious slip.
- **Too many.** Two proverbs in one minute sounds like a quiz show.
- **Classical Arabic in a Kuwaiti room.** Reciting a formal fusha saying in a stiff voice can sound like a schoolteacher. Most proverbs are said in the dialect form: ريولك, not رجليك.
- **Getting the half wrong.** If you start a proverb and cannot finish it, an elder will finish it for you. Laugh and accept it: صح، الله يعطيك العافية.`,
        },
        {
          kind: "checklist",
          title: "Before you use a proverb",
          items: [
            "I know the whole proverb, both halves, in the form people around me say it.",
            "I know its meaning, not just its words.",
            "It fits this situation exactly, not approximately.",
            "Nobody present is its target, and it is not about anyone's child or family.",
            "I am not using it to correct an elder.",
            "I have not already used one in the last half hour.",
          ],
        },
        {
          kind: "feynman",
          prompt: "Your Dutch colleague noticed that Kuwaiti colleagues often answer a complaint with a short saying and everybody nods. Explain to him, simply and in English, what a proverb does in a Kuwaiti conversation and why it can be more effective than giving your own opinion.",
          keyPoints: [
            "A proverb is a fixed saying everyone already knows, so it carries the authority of tradition rather than the speaker's personal view.",
            "It is indirect: it describes a type of situation, so it can make a pointed judgement without insulting a specific person (it protects face).",
            "Knowing and finishing proverbs signals belonging to the community and having sat with elders.",
            "It must fit exactly and suit the audience: a younger man does not rebuke an elder with one, and one is enough.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj09-l01-p1",
            type: "short",
            prompt: md`Your cousin tells you, in your grandfather's majlis, that he is planning a wedding with a hall, a band and a honeymoon that will cost about three times his savings, financed by a personal loan. Your grandfather is present and listening. Write what you would say (two to four sentences in Kuwaiti Arabic), using one proverb, and then explain in one English sentence why you chose that proverb and how you kept it respectful.`,
            rubric: [
              "Uses مد ريولك على قد لحافك (or its accepted variant), correctly worded and introduced naturally (for example مثل ما يقولون).",
              "Places the proverb after acknowledging the occasion warmly (for example مبروك or الله يتمم عليك بخير), not as an opening attack.",
              "Keeps it gentle and private in tone: advice, not public mockery; no other pointed proverb.",
              "Hands the final word to the grandfather or invites his view, showing respect for the elder present.",
              "The English explanation names the fit (spending beyond means) and the respect strategy (warmth first, one proverb, deferring to the elder).",
            ],
            modelAnswer: md`Me: "مبروك مقدما، الله يتمم عليك بخير. بس والله مثل ما يقولون: مد ريولك على قد لحافك. العرس ليلة، والقرض سنين. شرايك يا يبه؟"

Why: the plan spends beyond his means, which is exactly what مد ريولك على قد لحافك is about; I congratulated him first, used one proverb as gentle advice rather than mockery, and handed the final word to my grandfather.`,
            explanation: md`The proverb does the advising so you do not lecture your cousin. Warmth first, one proverb, then deference to the elder keeps it from sounding like a rebuke. Use the word your family uses for grandfather.`,
            concepts: ["rj09.proverb-use", "rj09.core-proverbs"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj09-r1", "rj09-r2", "rj09-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj09-l01-q1",
      type: "mcq",
      prompt: md`A friend is about to sign a lease on a flat he loves, but he knows nothing about the people in the building. Which proverb fits?`,
      options: ["الجار قبل الدار", "من صادها عشى عياله", "يوم لك ويوم عليك", "القرد في عين أمه غزال"],
      answer: 0,
      explanation: md`الجار قبل الدار: check the neighbours before the house. من صادها would push him to sign fast, the opposite advice.`,
      concepts: ["rj09.core-proverbs"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj09-l01-q2",
      type: "multi",
      prompt: "Which of these are reasons a proverb can be more effective than your own opinion in a majlis? (Select all that apply.)",
      options: [
        "It carries the authority of tradition, not just yours",
        "It describes a type of situation, so nobody present is directly insulted",
        "It shows you belong to the community that knows it",
        "It lets a younger man correct an elder without consequence",
        "It is always more polite than plain speech",
      ],
      answer: [0, 1, 2],
      explanation: md`Borrowed authority, indirectness and membership. It does not license correcting elders, and a misused proverb can be ruder than plain speech.`,
      concepts: ["rj09.proverb-function"],
      difficulty: 2,
    },
    {
      id: "rj09-l01-q3",
      type: "decision",
      prompt: md`Your uncle starts a proverb: "مد ريولك..." and pauses, looking at the young men. Best response?`,
      options: [
        { text: "Quietly complete it: على قد لحافك, and nod.", score: 1, feedback: "Right. Finishing an elder's proverb quietly shows knowledge and respect." },
        { text: "Say it loudly over him, then add another proverb on the same theme.", score: 0.2, feedback: "Talking over an elder and stacking proverbs turns respect into performance." },
        { text: "Stay silent so as not to interrupt.", score: 0.5, feedback: "Not rude, but he paused for the room. A quiet completion is better." },
      ],
      explanation: md`An elder's pause in a proverb is an invitation. Complete it softly, do not take the floor.`,
      concepts: ["rj09.proverb-use"],
      difficulty: 1,
    },
    {
      id: "rj09-l01-q4",
      type: "mcq",
      prompt: md`A colleague who failed to get a post on a project now tells everyone the project is badly run and not worth joining. Which proverb describes him?`,
      options: ["اللي ما يطول العنب يقول عنه حامض", "اسأل مجرب ولا تسأل حكيم", "الرفيق قبل الطريق", "الصبر مفتاح الفرج"],
      answer: 0,
      explanation: md`He belittles what he could not reach. Use it among trusted peers, not in front of him.`,
      concepts: ["rj09.core-proverbs"],
      difficulty: 1,
    },
    {
      id: "rj09-l01-q5",
      type: "decision",
      prompt: md`An elderly relative tells a long story about a decision he made that you think was a mistake. You know a sharp proverb that would make your point. What do you do?`,
      options: [
        { text: "Keep the proverb to yourself; ask a respectful question or say يوم لك ويوم عليك if he regrets it.", score: 1, feedback: "Right. Pointed proverbs do not go from younger to elder." },
        { text: "Use the sharp proverb with a smile, since it is only a saying.", score: 0.1, feedback: "The smile does not change who is rebuking whom." },
        { text: "Use it, but introduce it with الأولين قالوا so the ancestors take the blame.", score: 0.2, feedback: "Borrowed authority softens speech between peers. It does not make rebuking an elder acceptable." },
      ],
      explanation: md`The matrix: pointed proverbs to an elder fall in the box you avoid.`,
      concepts: ["rj09.proverb-use", "rj09.proverb-function"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj09-l01-q6",
      type: "order",
      prompt: "Order the steps of using a proverb well in a majlis conversation.",
      items: [
        "Listen to the whole story first",
        "Pick the proverb that fits exactly",
        "Check nobody present is its target",
        "Introduce it lightly: مثل ما يقولون",
        "Add one practical sentence or hand the turn to an elder",
      ],
      explanation: md`Story, fit, audience, introduction, then a useful line or a turn to the elder.`,
      concepts: ["rj09.proverb-use"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj09-l01-f1", front: "الرفيق قبل...", back: "الطريق: choose the companion before the road.", concepts: ["rj09.core-proverbs"] },
    { id: "rj09-l01-f2", front: "الجار قبل...", back: "الدار: check the neighbours before the house.", concepts: ["rj09.core-proverbs"] },
    { id: "rj09-l01-f3", front: "اللي ما يعرف الصقر...", back: "يشويه: those who cannot recognise value waste it.", concepts: ["rj09.core-proverbs"] },
    { id: "rj09-l01-f4", front: "مد ريولك...", back: "على قد لحافك: live within your means.", concepts: ["rj09.core-proverbs"] },
    { id: "rj09-l01-f5", front: "اللي ما يطول العنب...", back: "يقول عنه حامض: belittling what you could not get.", concepts: ["rj09.core-proverbs"] },
    { id: "rj09-l01-f6", front: "اسأل مجرب...", back: "ولا تسأل حكيم: experience over theory.", concepts: ["rj09.core-proverbs"] },
    { id: "rj09-l01-f7", front: "من صادها...", back: "عشى عياله: the opportunity goes to whoever seizes it.", concepts: ["rj09.core-proverbs"] },
    { id: "rj09-l01-f8", front: "Three ways to introduce a proverb", back: "مثل ما يقولون / قالوا / الأولين قالوا", concepts: ["rj09.proverb-use"] },
    { id: "rj09-l01-f9", front: "What three things does a proverb do?", back: "Borrows the authority of tradition, makes the point indirectly (saves face), shows membership.", concepts: ["rj09.proverb-function"] },
    { id: "rj09-l01-f10", front: "The one box to avoid", back: "A pointed proverb from a younger man to an elder.", concepts: ["rj09.proverb-use"] },
  ],
};

export default lesson;
