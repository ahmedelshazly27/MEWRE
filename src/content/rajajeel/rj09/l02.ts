import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj09-l02",
  title: "Sayings about generosity, men and loyalty",
  summary:
    "Many of the proverbs you hear in a Kuwaiti majlis are about what a man is worth: generosity with what you have, substance over appearance, loyalty in hard times, keeping your word and knowing your place. Learn a second set of well-established sayings, the value each one carries, and how to reply when a saying is used about you or your family.",
  minutes: 40,
  objectives: [
    "You can give the meaning, the value behind it and a fitting situation for each of the sayings in this lesson.",
    "You can reply correctly when an elder praises you or your family with a saying.",
    "You can recognise when a saying is being used as a quiet rebuke, and respond with grace.",
    "You can tie each saying back to the values of علوم الرجاجيل (الكرم، المروءة، الوفاء، احترام الكبير).",
  ],
  concepts: [
    { id: "rj09.generosity-sayings", name: "Sayings about generosity", description: "الجود من الموجود (give from what you have) and the host's duty to the guest: generosity is measured by willingness, not by wealth.", competency: "rj-dialect", related: ["rj09.character-sayings"] },
    { id: "rj09.character-sayings", name: "Sayings about a man's worth and loyalty", description: "Men are judged by what they do, not how they look; friends are proven in hard times; a free man's promise is a debt; what is inside shows in the end.", competency: "rj-dialect", related: ["rj09.generosity-sayings", "rj09.receiving-sayings"] },
    { id: "rj09.receiving-sayings", name: "Receiving a saying aimed at you", description: "When praised with a saying, deflect and bless back (الله يحفظك، هذا من طيبك). When gently rebuked with one, accept it without arguing (صدقت، الله يجزاك خير) and fix the behaviour.", competency: "rj-dialect", related: ["rj09.character-sayings"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The values inside the sayings",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`These are the sayings older men use to praise someone, to judge someone, or to correct a young man without embarrassing him. When your uncle says of you "من شابه أباه فما ظلم", you need the right reply on the spot. When an elder says "كلام الليل يمحوه النهار" after you forgot a promise, you need to hear the rebuke inside it. They are also a short course in what Kuwaiti men respect, which tells you how to act at the ministry and with investors too.`,
        },
        {
          kind: "md",
          md: md`### Generosity and the guest (الكرم)

| Saying | Meaning | Use it when | Value |
|---|---|---|---|
| الجود من الموجود | Generosity is giving from what you have | A host apologises that the food is simple; someone gives modestly but sincerely | الكرم |
| الضيف أسير المعزب | The guest is the host's captive: he follows the host's arrangements | Explaining why you accept the host's seat, food or insistence instead of refusing | الكرم، احترام المعزب |

The point of الجود من الموجود is that a poor man who serves what he has is generous, and a rich man who holds back is not. It is the reply to embarrassment: a host who says "اعذرونا على التقصير" is answered with praise, never with agreement.

### A man's worth (المروءة)

| Saying | Meaning | Use it when |
|---|---|---|
| الرجال مخابر مو مناظر | Men are known by their substance, not their looks | Someone is judged on appearance, title or car rather than conduct |
| اللي في الجدر يطلعه الملاس | What is in the pot comes out on the ladle | A person's true nature shows in the end (good or bad) |
| من شابه أباه فما ظلم | He who resembles his father does no wrong | Praising a young man whose conduct recalls his father |
| الجمل ما يشوف عوجة رقبته | The camel does not see the bend in its own neck | Someone criticises in others a fault he has himself (use with care) |

### Loyalty and keeping your word (الوفاء)

| Saying | Meaning | Use it when |
|---|---|---|
| الصديق وقت الضيق | The friend is the one who is there in hard times | Thanking someone who stood by you; noticing who did not |
| عند الشدائد تعرف الإخوان | In hardship you know who your brothers are | Same theme, a little more formal |
| وعد الحر دين عليه | A free man's promise is a debt on him | Explaining why you will deliver what you said, even at a cost |
| كلام الليل يمحوه النهار | Night talk is wiped out by the day | Someone made a promise and did not keep it (often a teasing rebuke) |

### Rank and roots (احترام الكبير)

| Saying | Meaning | Use it when |
|---|---|---|
| العين ما تعلى على الحاجب | The eye does not rise above the eyebrow | Explaining that a junior does not put himself above a senior; said modestly about yourself |
| اللي ما له أول ما له تالي | He who has no past has no future | Honouring heritage, elders and roots; often said about forgetting the old ways |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check these wordings with an older relative",
          md: md`- **الضيف أسير المعزب.** Widely cited in the Gulf, but the wording varies (some say الضيف أسير المضيف, and the meaning is sometimes extended to "the guest must accept what is offered"). Confirm the form your family uses.
- **الرجال مخابر مو مناظر.** Heard in several forms (الرجال مخابر ما هي مناظر, الرجاجيل مخابر). The meaning is stable; the exact wording is not.
- **اللي في الجدر يطلعه الملاس.** جدر is the Kuwaiti and Gulf word for a cooking pot; ملاس is the ladle. Some families say اللي في القدر. The standard Arabic equivalent is كل إناء بما فيه ينضح.
- **الجمل ما يشوف عوجة رقبته.** Also heard with حدبته (his hump) instead of عوجة رقبته.`,
        },
        {
          kind: "flow",
          title: "When a saying is aimed at you",
          steps: [
            { label: "Hear the tone", detail: "Praise, tease or rebuke? Watch the face and who said it" },
            { label: "Praise", detail: "Deflect and bless back: الله يحفظك، هذا من طيبك" },
            { label: "Tease from a peer", detail: "Laugh, give one light line back, move on" },
            { label: "Rebuke from an elder", detail: "Accept: صدقت يا عمي، الله يجزاك خير. No argument in public" },
            { label: "Fix it", detail: "Deliver the promise, make the call, correct the habit" },
          ],
          caption: "Arguing with a proverb an elder used on you makes the proverb truer.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: say it, and answer it",
      blocks: [
        {
          kind: "md",
          md: md`Two kinds of pair. First, finishing the saying. Second, what you reply when a saying or a related courtesy is said to you.

| When | They say | You reply | Note |
|---|---|---|---|
| The host apologises for simple food | اعذرونا على التقصير | ما قصرتوا، الله يكثر خيركم | Never agree with the apology; الجود من الموجود if you want a saying |
| An elder praises you with your father | من شابه أباه فما ظلم | الله يحفظك، هذا من طيبك | If your father has died: الله يرحمه |
| A friend thanks you for standing by him | الصديق وقت الضيق، ما قصرت | ما سويت إلا الواجب | Deflect; do not list what you did |
| An elder reminds you of a promise | كلام الليل يمحوه النهار؟ | لا والله، وعد الحر دين عليه. باجر إن شاء الله | Then keep it |
| You are praised in front of seniors | تراه شاطر | العين ما تعلى على الحاجب، كلنا نتعلم منكم | Modest deflection that honours the seniors |`,
        },
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Sayings and their replies",
            pairs: [
              { say: "الجود...", reply: "من الموجود", note: "Generosity is from what you have." },
              { say: "الرجال مخابر...", reply: "مو مناظر", note: "Substance, not looks. Wording varies." },
              { say: "اللي في الجدر...", reply: "يطلعه الملاس", note: "True nature comes out in the end. جدر = pot." },
              { say: "الصديق...", reply: "وقت الضيق", note: "Friends are proven in hard times." },
              { say: "وعد الحر...", reply: "دين عليه", note: "A promise is a debt." },
              { say: "العين ما تعلى...", reply: "على الحاجب", note: "A junior does not rise above a senior. Say it about yourself." },
              { say: "اللي ما له أول...", reply: "ما له تالي", note: "No past, no future: honouring roots." },
              { say: "الجمل ما يشوف...", reply: "عوجة رقبته", note: "Blind to your own fault. Some say حدبته." },
              { say: "اعذرونا على التقصير", reply: "ما قصرتوا، الله يكثر خيركم", note: "Never agree with a host's apology." },
              { say: "من شابه أباه فما ظلم", reply: "الله يحفظك، هذا من طيبك", note: "If your father has died: الله يرحمه، وهذا من طيبك." },
              { say: "الصديق وقت الضيق، ما قصرت", reply: "ما سويت إلا الواجب", note: "Deflect the thanks." },
              { say: "كلام الليل يمحوه النهار؟", reply: "لا والله، وعد الحر دين عليه", note: "Accept the nudge, then deliver." },
            ],
          },
          caption: "Drill until the reply comes before you think. Then say each saying in a sentence of your own.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one moment apart: the forgotten promise",
          given: md`Two weeks ago, at your uncle's diwaniya, you told an older family friend, بو فهد, that you would ask a colleague at the ministry which department handles a permit his son needs. You forgot. Tonight he sees you as you come in and says, smiling: "هلا والله... كلام الليل يمحوه النهار؟"`,
          steps: [
            { md: md`**Hear the tone.** He is smiling and used a saying rather than a complaint: this is a gentle rebuke, not an attack. He is giving you the chance to fix it without embarrassment.` },
            { md: md`**Do not argue or over-explain.** A long excuse ("والله انشغلت، كان عندنا مشروع، وبعدين...") makes the saying truer. One short apology: "السموحة يا بو فهد، حقك علي."` },
            { md: md`**Answer the saying with a saying, if it comes naturally.** "لا والله، وعد الحر دين عليه." This shows you understood him and accept the standard.` },
            { md: md`**Give a date.** "باجر الصبح إن شاء الله أكلم الربع وأرد عليك قبل الظهر." A specific time turns words back into a promise.` },
            { md: md`**Deliver, and close the loop.** Call or message him the next day with the answer, whatever it is. If the answer is no, say so: a clear no delivered on time keeps your word; silence does not.` },
          ],
          result: md`He used a saying to correct you without shaming you in front of the room. You accepted it in one line, matched it with a saying, set a time and delivered. In his eyes the slip is now evidence that you keep your word.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: the ministry, the family, investors",
      blocks: [
        {
          kind: "md",
          md: md`### Where these sayings meet your week

| Setting | Saying that fits | How it shows up |
|---|---|---|
| A director praises your work in front of the وكيل | العين ما تعلى على الحاجب | Deflect to the seniors and the team; do not take the praise for yourself in front of rank |
| A contractor who looks impressive but does not deliver | الرجال مخابر مو مناظر | Said privately to a trusted colleague; never in the meeting |
| An investor promised an introduction and went quiet | كلام الليل يمحوه النهار | Think it, do not say it to him; follow up politely |
| A friend helped when your father was in hospital | الصديق وقت الضيق | Say it to him directly, with a blessing: الله لا يخليني منك |
| Hosting colleagues at home with simple food | الجود من الموجود | Said by a guest in praise, or by you modestly |
| Your cousin dismisses the old family house | اللي ما له أول ما له تالي | An elder will say it; you agree |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Using a judging saying about someone present.** الجمل ما يشوف عوجة رقبته said to a man's face is an insult, however funny it sounds.
- **Agreeing with a host's apology.** "صج، الأكل بسيط" is a disaster. The only answer to اعذرونا على التقصير is praise.
- **Quoting a loyalty saying to claim credit.** "الصديق وقت الضيق، وأنا كنت معاك" turns a value into a bill. Let others say it about you.
- **Arguing with a rebuke.** When an elder uses a saying on you, the reply is acceptance, then action. Discuss the details privately later if you must.
- **Using العين ما تعلى على الحاجب about someone else.** Said about yourself it is modesty; said to a junior it is putting him in his place, which is harsh.`,
        },
        {
          kind: "checklist",
          title: "Sayings and your reputation",
          items: [
            "I have replies ready for praise: الله يحفظك، هذا من طيبك.",
            "I never agree with a host's apology for his hospitality.",
            "When an elder uses a saying to correct me, I accept in one line and fix it.",
            "Every promise I make in a diwaniya goes into my phone with a date.",
            "I use judging sayings only in private, never about someone present.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj09-l02-p1",
            type: "short",
            prompt: md`At a family gathering, your father's old friend بو ناصر says in front of everyone: "ما شاء الله عليه، من شابه أباه فما ظلم. أبوه كان ما يرد أحد." Then he adds, half joking: "بس وينك عنا؟ صار لك شهور ما مريتنا." Write your reply in Kuwaiti Arabic (three to five short sentences) and then, in one English sentence, explain each move you made.`,
            rubric: [
              "Thanks and deflects the praise with a blessing (for example الله يحفظك، هذا من طيبك) without boasting or agreeing about himself.",
              "Honours his father in the reply (for example الله يحفظه, or الله يرحمه if deceased) or honours بو ناصر's friendship with him.",
              "Accepts the gentle rebuke about not visiting without a long excuse (for example السموحة، حقك علي).",
              "Commits to a concrete visit (a day or occasion) rather than a vague promise.",
              "Uses his kunya (يا بو ناصر) and keeps the register respectful throughout.",
              "The English explanation names the moves: deflect praise, honour the father, accept the rebuke, specific commitment.",
            ],
            modelAnswer: md`Me: "الله يحفظك يا بو ناصر، هذا من طيبك، والوالد دايم يذكرك بالخير. والله حقك علي، السموحة على الغيبة. إن شاء الله الخميس الياي أمر عليكم في الديوانية."

Explanation: I deflected the praise with a blessing and turned it back to him and my father, accepted his half-joking rebuke in one line without excuses, and replaced a vague "soon" with a specific day so the promise counts.`,
            explanation: md`Praise and rebuke often come together from elders. Answer both: a blessing for the praise, an apology for the absence, and a specific commitment, because كلام الليل يمحوه النهار is the next saying he will use if you do not come. If your father has died, use الله يرحمه.`,
            concepts: ["rj09.receiving-sayings", "rj09.character-sayings"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj09-r1", "rj09-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj09-l02-q1",
      type: "decision",
      prompt: md`Your host says: "اعذرونا على التقصير، الأكل على قد الحال." Best reply?`,
      options: [
        { text: "ما قصرتوا، الله يكثر خيركم. الجود من الموجود.", score: 1, feedback: "Praise, a blessing and the right saying. Never agree with the apology." },
        { text: "لا عادي، ما عليه.", score: 0.3, feedback: "عادي sounds like you agree it was ordinary. Praise the hospitality." },
        { text: "صج كان ممكن تسوون أكثر، بس زين.", score: 0, feedback: "Agreeing with a host's apology is a serious insult." },
      ],
      explanation: md`A host's apology is a courtesy that demands praise in return. الجود من الموجود reframes modest food as generosity.`,
      concepts: ["rj09.generosity-sayings", "rj09.receiving-sayings"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj09-l02-q2",
      type: "mcq",
      prompt: md`An elder says of a young man who is well dressed and talks a lot but never turns up when needed: "الرجال مخابر مو مناظر". What does he mean?`,
      options: [
        "Men are judged by what they do, not how they look",
        "Men should dress modestly",
        "Men should not be looked at directly",
        "Men are known by their families",
      ],
      answer: 0,
      explanation: md`مخابر: what is found when a man is tested; مناظر: how he looks. Substance over appearance.`,
      concepts: ["rj09.character-sayings"],
      difficulty: 1,
    },
    {
      id: "rj09-l02-q3",
      type: "decision",
      prompt: md`In a meeting, your director tells the وكيل that the tender evaluation was entirely your work. Best response?`,
      options: [
        { text: "Thank him and deflect: the team did it with his guidance (in the spirit of العين ما تعلى على الحاجب).", score: 1, feedback: "Modesty in front of rank, credit shared upward and sideways." },
        { text: "Explain in detail what you did so the وكيل knows.", score: 0.2, feedback: "Taking the credit in front of your seniors reads as rising above the eyebrow." },
        { text: "Say nothing and look down.", score: 0.5, feedback: "Modest, but a short gracious reply is better than silence." },
      ],
      explanation: md`Praise from a senior in front of a more senior person is answered with modesty and shared credit. Your director will remember it.`,
      concepts: ["rj09.receiving-sayings", "rj09.character-sayings"],
      difficulty: 2,
    },
    {
      id: "rj09-l02-q4",
      type: "multi",
      prompt: "Which sayings are about loyalty and keeping your word? (Select all that apply.)",
      options: ["الصديق وقت الضيق", "وعد الحر دين عليه", "كلام الليل يمحوه النهار", "الجود من الموجود", "عند الشدائد تعرف الإخوان"],
      answer: [0, 1, 2, 4],
      explanation: md`الجود من الموجود is about generosity. The other four are about standing by people and keeping promises.`,
      concepts: ["rj09.character-sayings"],
      difficulty: 1,
    },
    {
      id: "rj09-l02-q5",
      type: "decision",
      prompt: md`An elder, smiling, says to you in the diwaniya: "كلام الليل يمحوه النهار؟" about an introduction you promised and forgot. Best reply?`,
      options: [
        { text: "السموحة يا عمي، حقك علي. وعد الحر دين عليه: باجر إن شاء الله أرد عليك.", score: 1, feedback: "Short apology, accepts the standard, gives a time." },
        { text: "Explain at length how busy work has been.", score: 0.2, feedback: "A long excuse in public makes the saying truer." },
        { text: "Laugh and say: لا تحاتي.", score: 0.4, feedback: "Warm, but no apology and no date. He will ask again." },
      ],
      explanation: md`A rebuke delivered through a saying is an elder's gentle way of correcting you. Accept it and fix it.`,
      concepts: ["rj09.receiving-sayings"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj09-l02-q6",
      type: "mcq",
      prompt: md`Which saying would you use when explaining to a friend why you accepted your host's insistence that you sit at the top of the room?`,
      options: ["الضيف أسير المعزب", "اللي ما له أول ما له تالي", "الجمل ما يشوف عوجة رقبته", "اللي في الجدر يطلعه الملاس"],
      answer: 0,
      explanation: md`The guest follows the host's arrangements. (Wording varies; see the unverified note.)`,
      concepts: ["rj09.generosity-sayings"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj09-l02-f1", front: "الجود...", back: "من الموجود: generosity is giving from what you have.", concepts: ["rj09.generosity-sayings"] },
    { id: "rj09-l02-f2", front: "الرجال مخابر...", back: "مو مناظر: substance, not looks.", concepts: ["rj09.character-sayings"] },
    { id: "rj09-l02-f3", front: "اللي في الجدر...", back: "يطلعه الملاس: true nature comes out.", concepts: ["rj09.character-sayings"] },
    { id: "rj09-l02-f4", front: "وعد الحر...", back: "دين عليه: a promise is a debt.", concepts: ["rj09.character-sayings"] },
    { id: "rj09-l02-f5", front: "كلام الليل...", back: "يمحوه النهار: night promises forgotten by day (a rebuke).", concepts: ["rj09.character-sayings"] },
    { id: "rj09-l02-f6", front: "العين ما تعلى...", back: "على الحاجب: the junior does not rise above the senior. Say it of yourself.", concepts: ["rj09.character-sayings"] },
    { id: "rj09-l02-f7", front: "اللي ما له أول...", back: "ما له تالي: no past, no future.", concepts: ["rj09.character-sayings"] },
    { id: "rj09-l02-f8", front: "اعذرونا على التقصير", back: "ما قصرتوا، الله يكثر خيركم", concepts: ["rj09.receiving-sayings"] },
    { id: "rj09-l02-f9", front: "من شابه أباه فما ظلم (said of you)", back: "الله يحفظك، هذا من طيبك (الله يرحمه if your father has died)", concepts: ["rj09.receiving-sayings"] },
    { id: "rj09-l02-f10", front: "An elder corrects you with a saying. Your two moves?", back: "Accept in one line (السموحة، حقك علي), then fix it with a specific time.", concepts: ["rj09.receiving-sayings"] },
  ],
};

export default lesson;
