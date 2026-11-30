import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj06-l01",
  title: "والله، صج and أبشر: oaths, emphasis and saying yes",
  summary:
    "The small words that carry most of the warmth in Kuwaiti speech: والله as emphasis and as a real oath, the stronger oaths kept for serious moments, the everyday words for agreeing and acknowledging (إي والله، صج، أكيد، تم، زين، يصير), and the commitment phrases (أبشر، على راسي، من عيوني، ولا يهمك) with their replies.",
  minutes: 40,
  objectives: [
    "You can use والله for emphasis without turning every sentence into an oath, and keep والله العظيم and أقسم بالله for when you mean it.",
    "You can agree and acknowledge in natural Kuwaiti (إي والله، صج، أكيد، تم، زين، يصير) instead of a flat أوكي.",
    "You can say yes to a request with أبشر, على راسي or من عيوني, and reply correctly when someone says them to you.",
    "You know that أبشر and إن شاء الله are heard as commitments and you can make them specific.",
  ],
  concepts: [
    { id: "rj06.wallah", name: "والله: emphasis and oath", description: "The most frequent emphatic word in Kuwaiti speech. Mostly used for emphasis or sincerity (إي والله، والله ما أدري); والله العظيم and أقسم بالله are real, serious oaths for rare moments.", competency: "rj-dialect", related: ["rj06.agreement"] },
    { id: "rj06.agreement", name: "Agreement and acknowledgement words", description: "إي والله، صج، أكيد، تم، زين، يصير: the everyday Kuwaiti ways to agree, confirm and show you are listening, each with its own shade.", competency: "rj-dialect", related: ["rj06.wallah", "rj06.commitment"] },
    { id: "rj06.commitment", name: "Commitment phrases and their replies", description: "أبشر (reply الله يبشرك بالخير), على راسي and من عيوني (reply تسلم or تسلم عيونك), ولا يهمك (reply تسلم): saying yes warmly, which binds you to deliver.", competency: "rj-dialect", related: ["rj06.agreement"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why Kuwaiti speech is full of small emphatic words",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You already know what to say; the problem is how it lands. A bare أوكي or a flat نعم to your uncle, your director or a friend asking a favour sounds cold, even foreign. Kuwaitis wrap almost every yes, every agreement and every promise in a small warm word: والله، صج، أبشر، على راسي. These words cost nothing, and without them you sound like you are reading from a form.`,
        },
        {
          kind: "md",
          md: md`### والله: three jobs, one word

**والله** is the most common emphatic word in Kuwaiti speech. In daily talk it does three different jobs:

| Job | Example | What it means |
|---|---|---|
| Emphasis or sincerity | والله زين، والله ما أدري | "Honestly", "really": it adds warmth, not a legal oath |
| Agreement | إي والله | "Yes indeed", "so true": the standard reply when someone states something you agree with |
| Surprise, as a question | والله؟ | "Really?": you are inviting him to go on |

Then there are the **real oaths**, which you keep for serious moments: **والله العظيم** (when you need to be believed, for example that you did not know something) and **أقسم بالله** (formal, rare in casual talk; heard in serious disputes, promises and official oaths).

**Why the light والله is not a problem, and why heavy oaths are kept rare.** The Qur'an distinguishes the unintended, habitual oath (**لغو اليمين**) from a deliberate one: «لَا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي أَيْمَانِكُمْ» (al-Baqarah 2:225 and al-Ma'idah 5:89). A narration from Aisha in al-Bukhari explains the habitual oath as a man saying «لا والله، وبلى والله» in ordinary speech. The same verse in al-Ma'idah also says «وَاحْفَظُوا أَيْمَانَكُمْ», and a man who swears heavily all the time is trusted less, not more. So: light والله freely, heavy oaths rarely.

**Swear only by God.** The hadith in al-Bukhari and Muslim: «مَنْ كَانَ حَالِفًا فَلْيَحْلِفْ بِاللَّهِ أَوْ لِيَصْمُتْ». Oaths by other things that you may hear in other Arab dialects (by someone's life, by the Prophet) are avoided by careful Kuwaitis, and an oath by divorce (**الحلف بالطلاق**) is treated by scholars as a serious matter with consequences: never use it, even as a joke.`,
        },
        {
          kind: "md",
          md: md`### Agreeing and acknowledging

| Word | Shade | Typical use |
|---|---|---|
| إي، إي والله | Yes; yes indeed | Agreeing with a statement: الجو حر اليوم. إي والله. |
| صج | True; truly | صج كلامك (you are right). As a question, صج؟ means "really?" |
| أكيد | Of course, for sure | Confirming plans: بتيي باچر؟ أكيد. |
| تم | Done, agreed | Settling something quickly: نلتقي الساعة ثمان؟ تم. Very common in WhatsApp. Casual: use with peers. |
| زين | Fine, okay, good | Acknowledging an instruction or plan: زين، بشوفه. |
| يصير | That works, it is acceptable | Answering "can we...?": يصير نأجلها؟ يصير. Its negative ما يصير means "that is not right" or "not acceptable". |
| خلاص | Settled, enough | Closing a discussion: خلاص، اتفقنا. Can sound curt alone with an elder. |

These words also act as **listening signals**. When an elder tells a story, a quiet إي، صج، الله! at the right moments tells him you are with him. Silence can read as boredom.`,
        },
        {
          kind: "md",
          md: md`### Saying yes to a request: the commitment phrases

| When | They say | You reply | Note |
|---|---|---|---|
| You ask someone for something and he agrees | أبشر | الله يبشرك بالخير | The most common Gulf yes to a request. Literally "receive good news". Also تسلم. |
| You ask; he agrees warmly | على راسي | تسلم، ما تقصر | "On my head": gladly, it is an honour. Also على راسي من فوق. |
| You ask; he agrees warmly | من عيوني | تسلم عيونك | "From my eyes": gladly. |
| You apologise or thank and he waves it away | ولا يهمك | تسلم | "Do not worry about it." Also reassures after a small mistake. |
| Someone asks you for a favour | (You say) أبشر | الله يبشرك بالخير (he says) | Practise both sides: you will give these as often as you receive them. |

**Why they matter.** The value behind them is **الوفاء بالكلمة** (keeping your word) and **الفزعة**. A man who says أبشر has promised. Saying أبشر and then not delivering is worse than a polite no (rj08 covers soft refusals).

**إن شاء الله is a commitment too.** Kuwaitis say it for every future plan, and it is a sincere phrase. But in practice it is heard two ways: as a real promise, or as a polite way to avoid one. Remove the doubt by adding a specific: إن شاء الله، الأربعاء الصبح يكون عندك.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`- **على هالخشم** ("on this nose": gladly, I will do it with honour) is well known across the Gulf and strongly associated with tribal (بدو) speech. Many Kuwaiti men of all backgrounds use it, but some حضر families rarely do. Ask your father whether it sounds natural from you.
- **The replies vary.** For أبشر, الله يبشرك بالخير is the most widespread; some families answer تسلم or the same blessing with a different wording. For على راسي and من عيوني, تسلم is safe everywhere. If you hear a different reply from an elder, copy it.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: emphasis, agreement and commitment",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "والله، صج and أبشر",
            pairs: [
              { say: "الجو حر اليوم", reply: "إي والله", note: "The standard agreement with a statement. Not نعم." },
              { say: "عندي لك طلب", reply: "أبشر", note: "Say it before you know what the request is: that is the warmth. Add آمر (command me) for extra warmth." },
              { say: "أبشر", reply: "الله يبشرك بالخير", note: "Your reply when he agrees to your request. Also تسلم." },
              { say: "على راسي", reply: "تسلم، ما تقصر", note: "He has accepted your request with honour. Thank him." },
              { say: "من عيوني", reply: "تسلم عيونك", note: "Return the eyes." },
              { say: "السموحة، تأخرت عليك", reply: "ولا يهمك", note: "Reassure. Also ما صار شي." },
              { say: "تدري إن بو خالد ترقى؟", reply: "صج؟ ما شاء الله، الله يوفقه", note: "صج؟ invites him to go on; then bless the news." },
              { say: "يصير نأجل الاجتماع لباچر؟", reply: "يصير، ما عندي مانع", note: "يصير answers a 'can we...?' question." },
              { say: "نلتقي الساعة ثمان؟", reply: "تم", note: "Peers and WhatsApp. To an elder say إن شاء الله or أبشر instead." },
              { say: "تقدر تمر علي بالمكتب؟", reply: "إن شاء الله، باچر الساعة عشر", note: "Make إن شاء الله specific so it is heard as a promise." },
              { say: "والله ما دريت إنك مريض", reply: "ولا يهمك، الحمد لله الحين زين", note: "His والله is sincerity, not an oath. Reassure him." },
            ],
          },
          caption: "Say each reply aloud before revealing it. Then swap roles: you say أبشر, the app gives the reply.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one exchange apart: your cousin asks for a favour",
          given: md`Your cousin calls: his father (your uncle) has a مراجعة at your ministry next week and needs to know which department handles a document. You know who to ask. Compare a flat answer with a natural one.`,
          steps: [
            { md: md`**The flat version.** Cousin: عندي لك طلب. You: أوكي، شنو؟ Nothing wrong in the words, but it sounds like a clerk taking a ticket.` },
            { md: md`**Step 1: yes before the request.** You: أبشر، آمر. Saying أبشر before you even hear the request tells him his family can rely on you. This is الفزعة in one word.` },
            { md: md`**Step 2: listen with signals.** While he explains, short acknowledgements: إي... زين... صج. They show you are following without interrupting.` },
            { md: md`**Step 3: commit with a specific.** You: على راسي. باچر الصبح أسأل في الإدارة وأرد عليك قبل الظهر إن شاء الله. The specific time turns إن شاء الله into a promise he can trust.` },
            { md: md`**Step 4: send respects to the elder.** You: وسلم لي على عمي. He replies يوصل إن شاء الله.` },
            { md: md`**Step 5: deliver, then close.** Next day you message him by noon. He writes ما قصرت، الله يعطيك العافية. You reply الله يعافيك، ما سويت شي (rj03).` },
          ],
          result: md`Same information, but now your cousin will tell his father "قال أبشر وما قصر". The words promised; the follow-through made them true. That is how a reputation for الوفاء بالكلمة is built.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: the ministry, the diwaniya and WhatsApp",
      blocks: [
        {
          kind: "md",
          md: md`### Where these words go wrong

| Setting | Natural | Sounds off |
|---|---|---|
| Your director asks you to prepare a briefing | أبشر، إن شاء الله يكون عندك الأربعاء | أوكي (too casual) or تم (peer register) |
| An elder in the diwaniya says the old days were simpler | إي والله، صج كلامك يا عمي | Silence, or a counter-argument straight away |
| A friend proposes dinner in WhatsApp | تم، الساعة كم؟ | A long formal reply |
| You must convince someone you were not told about a meeting | والله العظيم ما وصلني شي | أقسم بالله العظيم... for a minor matter (oversized) |
| A contractor's manager asks for an extension you cannot grant | (A clear, polite no: see rj08) | أبشر, then nothing happens |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The empty أبشر.** Saying أبشر to escape the conversation and then not delivering. In a small society it is remembered and retold. If you cannot do it, do not say أبشر.
- **Oath inflation.** Swearing والله العظيم over trivial things makes people trust you less. Keep the strong oaths rare.
- **Oaths by other than God.** Phrases you may pick up from other dialects or series (by your life, by the Prophet) sound wrong in a Kuwaiti majlis. Swear by God or not at all.
- **The vague إن شاء الله.** At the ministry a vague إن شاء الله in reply to a deadline reads as "maybe never". Add a day and time.
- **Flat English yes.** أوكي and يس are common among younger Kuwaitis, but with elders and officials they sound careless.`,
        },
        {
          kind: "checklist",
          title: "Before your next request or reply",
          items: [
            "When someone asks me for a favour I can do, I say أبشر before the details.",
            "When someone agrees to my request, I reply الله يبشرك بالخير or تسلم.",
            "I agree with a statement with إي والله, not نعم.",
            "Every إن شاء الله I give about work has a day attached.",
            "I keep والله العظيم for when I must be believed, and never swear by anything but God.",
            "I use تم and أوكي with peers only.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj06-l01-p1",
            type: "short",
            prompt: md`It is Sunday. In a WhatsApp voice note, بو فهد, a senior colleague of your father's at another ministry, asks whether you can find out who in your department handles grid-connection approvals for a small rooftop project of his son's. He ends with: إذا ما عليك أمر يا ولدي. Write your voice-note reply in Kuwaiti Arabic (3 to 5 sentences), then one English line on why you chose each phrase.`,
            rubric: [
              "Opens with a warm return greeting and addresses him respectfully (يا بو فهد or يا عمي), not by first name.",
              "Agrees with a commitment phrase suited to an elder (أبشر, على راسي or من عيوني), not تم or أوكي.",
              "Makes the promise specific: what he will do and by when (for example باچر قبل الظهر إن شاء الله).",
              "Does not over-promise the approval itself: he promises to find the right person, not the outcome.",
              "Closes with a respectful line (for example a greeting to his family or a blessing: الله يحفظك، سلم لي على الأهل).",
              "Uses Kuwaiti forms throughout (باچر، الحين، وايد...) and no strong oath.",
            ],
            modelAnswer: md`وعليكم السلام، هلا والله يا بو فهد. أبشر، على راسي، وما عليّ أمر أبد. باچر الصبح أسأل في الإدارة منو المسؤول عن موافقات الربط، وأرد عليك قبل الظهر إن شاء الله برقمه واسمه. الله يحفظك، وسلم لي على الأهل.

Why: هلا والله and the kunya honour him; أبشر and على راسي say yes warmly, as to an elder; وما عليّ أمر answers his إذا ما عليك أمر; the day and time make إن شاء الله a promise; I promise a name, not the approval, so I can keep my word; the closing blessing returns his courtesy.`,
            explanation: md`The order is greeting, warm yes, specific promise, respectful close. With an elder, أبشر and على راسي replace تم; the specific time protects your word; and you commit only to what is in your hands.`,
            concepts: ["rj06.commitment", "rj06.agreement"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj06-r1", "rj06-r2", "rj06-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj06-l01-q1",
      type: "mcq",
      prompt: md`Your uncle says: الدنيا تغيرت، أول كان الناس يزورون بعض أكثر. What is the most natural short reply?`,
      options: ["نعم", "إي والله، صج كلامك يا عمي", "أوكي", "أقسم بالله"],
      answer: 1,
      explanation: md`إي والله agrees warmly, صج كلامك confirms he is right, and يا عمي adds respect. نعم and أوكي are flat; أقسم بالله is a heavy oath with nothing to swear about.`,
      concepts: ["rj06.agreement", "rj06.wallah"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj06-l01-q2",
      type: "mcq",
      prompt: md`You ask a friend's father for help and he replies أبشر. What do you say?`,
      options: ["العفو", "الله يبشرك بالخير", "وعليكم السلام", "ولا يهمك"],
      answer: 1,
      explanation: md`أبشر is answered with الله يبشرك بالخير (or تسلم). العفو answers thanks, not a promise.`,
      concepts: ["rj06.commitment"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj06-l01-q3",
      type: "decision",
      prompt: md`Your director asks in a meeting: تقدر تجهز ملخص المشروع للوكيل هالأسبوع؟ Best reply?`,
      options: [
        { text: "أبشر، إن شاء الله يكون عندك الأربعاء.", score: 1, feedback: "Warm, respectful and specific: the day makes it a promise." },
        { text: "إن شاء الله.", score: 0.4, feedback: "Sincere, but without a day it can be heard as 'maybe'." },
        { text: "تم.", score: 0.3, feedback: "Fine with a peer, too casual for a director in a meeting." },
        { text: "والله العظيم بخلصه.", score: 0.1, feedback: "A heavy oath over a routine task is oversized and odd." },
      ],
      explanation: md`With seniors, أبشر plus a specific date. Keep heavy oaths for when you must be believed.`,
      concepts: ["rj06.commitment", "rj06.wallah"],
      difficulty: 2,
    },
    {
      id: "rj06-l01-q4",
      type: "multi",
      prompt: "Which of these are commitment phrases that mean you have agreed to do what was asked? (Select all that apply.)",
      options: ["أبشر", "على راسي", "من عيوني", "صج؟", "والله؟"],
      answer: [0, 1, 2],
      explanation: md`أبشر، على راسي and من عيوني all say "yes, gladly". صج؟ and والله؟ mean "really?": they react, they do not promise.`,
      concepts: ["rj06.commitment", "rj06.agreement"],
      difficulty: 1,
    },
    {
      id: "rj06-l01-q5",
      type: "mcq",
      prompt: md`Someone tells you يصير نأجلها للأسبوع الياي؟ What does a reply of يصير mean?`,
      options: ["It is impossible", "That works for me", "I will think about it", "Thank you"],
      answer: 1,
      explanation: md`يصير answers a "can we...?" question: yes, that works. Its negative ما يصير means "that is not right" or "not acceptable".`,
      concepts: ["rj06.agreement"],
      difficulty: 1,
    },
    {
      id: "rj06-l01-q6",
      type: "decision",
      prompt: md`A colleague's relative asks you, at a diwaniya, to "push" his file at your ministry. You cannot influence the outcome, but you can tell him the right department. Best reply?`,
      options: [
        { text: "أبشر باللي أقدر عليه: باچر أسأل لك منو المسؤول وأرد عليك.", score: 1, feedback: "Warm, honest about the limit, specific. You will be able to keep this word." },
        { text: "أبشر، على راسي.", score: 0.3, feedback: "Warm, but he will hear a promise about the outcome, which you cannot keep." },
        { text: "ما أقدر، هذا مو شغلي.", score: 0.1, feedback: "Honest but cold, and it ignores the part you can help with." },
      ],
      explanation: md`أبشر binds you. Scope it to what is in your hands, so the warmth and your word both survive.`,
      concepts: ["rj06.commitment"],
      difficulty: 3,
    },
    {
      id: "rj06-l01-q7",
      type: "mcq",
      prompt: md`According to the hadith in al-Bukhari and Muslim, by what may a Muslim swear?`,
      options: ["By God only, or stay silent", "By God or by the life of a parent", "By anything he holds dear", "Only in court"],
      answer: 0,
      explanation: md`«مَنْ كَانَ حَالِفًا فَلْيَحْلِفْ بِاللَّهِ أَوْ لِيَصْمُتْ». Oaths by other things are avoided.`,
      concepts: ["rj06.wallah"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj06-l01-f1", front: "إي والله", back: "Yes indeed, so true: the standard reply when you agree with a statement.", concepts: ["rj06.wallah"] },
    { id: "rj06-l01-f2", front: "والله؟", back: "Really? (inviting him to go on)", concepts: ["rj06.wallah"] },
    { id: "rj06-l01-f3", front: "والله العظيم / أقسم بالله", back: "Real, serious oaths: keep for when you must be believed. Never over trivia.", concepts: ["rj06.wallah"] },
    { id: "rj06-l01-f4", front: "أبشر", back: "Reply: الله يبشرك بالخير (or تسلم). Saying it binds you to deliver.", concepts: ["rj06.commitment"] },
    { id: "rj06-l01-f5", front: "على راسي", back: "Gladly, with honour. Reply: تسلم، ما تقصر.", concepts: ["rj06.commitment"] },
    { id: "rj06-l01-f6", front: "من عيوني", back: "Gladly. Reply: تسلم عيونك.", concepts: ["rj06.commitment"] },
    { id: "rj06-l01-f7", front: "ولا يهمك", back: "Do not worry about it. Reply: تسلم.", concepts: ["rj06.commitment"] },
    { id: "rj06-l01-f8", front: "صج / صج؟", back: "True, truly / Really?", concepts: ["rj06.agreement"] },
    { id: "rj06-l01-f9", front: "يصير / ما يصير", back: "That works / That is not right, not acceptable.", concepts: ["rj06.agreement"] },
    { id: "rj06-l01-f10", front: "تم", back: "Done, agreed: casual, for peers and WhatsApp. To elders say أبشر or إن شاء الله.", concepts: ["rj06.agreement"] },
    { id: "rj06-l01-f11", front: "Making إن شاء الله a promise", back: "Add a day and time: إن شاء الله يكون عندك الأربعاء.", concepts: ["rj06.commitment"] },
  ],
};

export default lesson;
