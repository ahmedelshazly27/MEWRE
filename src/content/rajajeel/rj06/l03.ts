import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj06-l03",
  title: "يالغالي، وايد and جذي: endearments and the everyday Kuwaiti words",
  summary:
    "The words that make you sound Kuwaiti rather than formal: how men address each other warmly (يا الحبيب، يالغالي، يا خوي، يا رجال, and in close circles فديتك and يا بعد قلبي), the reverse address يبه, and the core everyday vocabulary (وايد، زين، خوش، جذي، شلون، وين، ليش، شنو، منو، أبي، الحين، باچر، ماكو، مو) with standard equivalents and the sound patterns behind them.",
  minutes: 40,
  objectives: [
    "You can place the common male endearments on a scale from broad (يا الحبيب) to intimate (يا بعد قلبي) and choose the right one.",
    "You can replace formal or pan-Arab words in your speech with their Kuwaiti forms.",
    "You recognise the main Kuwaiti sound patterns (ج as ي, ك as چ, ق as گ in many words) and know they vary between families and backgrounds.",
    "You can answer a call from a parent or elder with سم.",
  ],
  concepts: [
    { id: "rj06.endearments", name: "The endearment scale between men", description: "From broad and safe (يا الحبيب، يالغالي، يا خوي) to peer-only (يا رجال) to close circles (فديتك، يا بعد قلبي). The closer the term, the narrower the circle it fits.", competency: "rj-dialect", related: ["rj06.core-words"] },
    { id: "rj06.core-words", name: "Core Kuwaiti vocabulary", description: "The everyday words that replace formal Arabic: وايد، زين، خوش، جذي، شلون، وين، ليش، شنو، منو، أبي، الحين، باچر، شوي، هني، ماكو، مو، ويا، دز، سولف.", competency: "rj-dialect", related: ["rj06.sound-patterns"] },
    { id: "rj06.sound-patterns", name: "Kuwaiti sound patterns", description: "In many words ج is said ي (ريال، يهال، ياي), ك is said چ (چذي، چم), and ق is said گ; these features differ between حضر and بدو backgrounds and between generations.", competency: "rj-dialect", related: ["rj06.core-words"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Endearments, everyday words and their sounds",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Years of studying and working in English and formal Arabic leave a trace: you reach for كثير instead of وايد, ماذا instead of شنو, and you call your friends by name when they call you يالغالي. Nobody will correct you, but it puts a small distance between you and the room. These words are the cheapest way to sound like you belong, and most of them you already understand: the job is to make them come out first.`,
        },
        {
          kind: "md",
          md: md`### How men address each other

| Address | Warmth | Who with | Note |
|---|---|---|---|
| يا الحبيب، يالحبيب | Friendly, broad | Almost anyone your age or younger: friends, colleagues, a shop assistant | Safe default between men |
| يالغالي | Warm | Friends, acquaintances you like; also to make a stranger feel valued | Warmer than يالحبيب, still broad |
| حبيبي | Friendly | Friends, colleagues | Very common; between men it is plain friendliness |
| يا خوي، أخوي | Brotherly | Peers, strangers of similar age | Polite to a stranger: لو سمحت يا خوي |
| يا رجال | Familiar | Peers only | وينك يا رجال؟ To an elder it sounds too familiar |
| فديتك | Affectionate ("may I be your ransom") | Close friends and family | Very common in Kuwait, among men and women |
| يا بعد قلبي، يا بعد عمري | Intimate | Close circles: parents to children, close family, very close friends | Not for colleagues or acquaintances |
| يا ولدي | Fatherly | An elder to a younger man | If an elder calls you this, it is warmth: reply with يا عمي or his kunya |

**يبه: the reverse address.** In many Kuwaiti families a father calls his son يبه (literally "father"), and a mother may call her child يمه: the parent addresses the child with the parent's own title, as affection. Hearing your father say تعال يبه is normal. Answer with **سم يبه** (rj06-l04 has more on سم). Use and frequency vary by family.

**Why endearments matter.** They are **الكرم** in words: you give the other man value before you give him anything else. A man who answers يالغالي with a flat "yes?" seems to refuse the gift. Match the warmth you receive, within your relationship.`,
        },
        {
          kind: "md",
          md: md`### The everyday words

| Kuwaiti | Standard Arabic | Example | Note |
|---|---|---|---|
| وايد | كثير، جداً | وايد زين؛ وايد ناس | The Kuwaiti "a lot", "very" |
| زين | جيد، حسناً | زين، نشوفك باچر | Also "okay" |
| خوش | جيد (before a noun) | خوش رجال؛ خوش فكرة | From Persian; used before the noun |
| جذي (چذي) | هكذا | ليش جذي؟ | ك said as چ |
| شلون | كيف | شلونك؟ شلون صار جذي؟ | |
| وين | أين | وينك؟ | |
| ليش | لماذا | ليش ما ييت؟ | ييت: جئت |
| شنو، شنهو، شنهي | ماذا، ما هو، ما هي | شنو تبي؟ شنهو هذا؟ | |
| منو | من | منو هذا؟ | |
| أبي | أريد | أبي أروح | Also heard أبغي, more associated with Saudi speech |
| الحين | الآن | الحين ياي | ياي: جاي (coming) |
| باچر (باجر) | غداً | باچر الصبح | |
| شوي | قليلاً | شوي شوي؛ انطر شوي | انطر: wait |
| هني | هنا | تعال هني | |
| ماكو | لا يوجد | ماكو مشكلة | Shared with Iraqi; "there is" is usually فيه |
| مو | ليس | مو زين؛ مو جذي | |
| إي | نعم | إي، صج | |
| چم (جم) | كم | بچم؟ (how much?) | |
| ويا | مع | تعال ويانا | |
| بعد | أيضاً | وأنا بعد | In the Gulf, بعد also means "also" |
| ريال، يهال | رجل، أطفال | خوش ريال؛ اليهال نايمين | ج said as ي |
| سالفة، سولف | قصة/موضوع، تحدث | شنو السالفة؟ تعال نسولف | |
| دز | أرسل | دزلي الملف | Very common for files and messages |
| طفشان | ضجر | طفشان من الزحمة | |
| استانس | استمتع | استانست وايد | |
| ترى، عاد | (discourse markers) | ترى الاجتماع الحين؛ خلاص عاد | ترى: "mind you"; عاد: emphasis, "enough already" |`,
        },
        {
          kind: "md",
          md: md`### The sound patterns behind them

| Pattern | Examples | Note |
|---|---|---|
| ج said as ي | ريال (رجال)، يهال، ياي، دياية (دجاجة)، مسيد (مسجد) | Characteristic of the old settled (حضر) Kuwaiti speech |
| ك said as چ in many words | چذي، چم، چبير | Not in every word with ك |
| ق said as گ in many words | گال، گلت (often written قال، قلت) | Written with ق, pronounced g |

You do not need to analyse these; you need to stop "correcting" them in your own mouth. When your grandfather says ريال and you say رجّال, nobody is wrong, but you are speaking a different register.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Variation: check with an older relative",
          md: md`- **حضر and بدو.** Many Kuwaitis of tribal (بدو) background keep ج as ج (رجّال، جاي) and use words and endearments that settled families use less, and the reverse. Neither is more correct. Speak the way your family speaks, and do not mock either.
- **Generations.** Younger Kuwaitis mix English freely (أوكي، سوري، "bro") and use some pan-Arab or Saudi forms (أبغي). Older speakers may use older words that young people no longer know.
- **Spelling.** چ and گ are often written ج/ك and ق in messages. باچر is also written باجر.
- **يبه and يمه as reverse address** are widespread but not universal; some families use the child's name instead. Ask your father which your family uses.
- **The exact sound rules** (which words take چ or گ) are lexical and vary. A descriptive grammar of Gulf Arabic (rj06-r1) treats them in detail.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: endearments and everyday words",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Endearments and everyday Kuwaiti",
            pairs: [
              { say: "شلونك يالغالي؟", reply: "بخير الله يسلمك، إنت شلونك؟", note: "Return the question; you may return the warmth too: شلونك إنت يالغالي؟" },
              { say: "وينك يا رجال؟ فاقدينك", reply: "والله موجود، بس الشغل وايد", note: "Between peers. See rj02 for more on long absences." },
              { say: "فديتك، تقدر تدزلي الملف؟", reply: "أبشر، الحين أدزه", note: "A friend's affectionate request: a quick yes." },
              { say: "شنو السالفة؟", reply: "ماكو شي، كل شي زين", note: "What is going on? Nothing, all fine." },
              { say: "شفيك؟ طفشان؟", reply: "لا، بس تعبان شوي", note: "شفيك: what is wrong with you? Between peers." },
              { say: "تعال ويانا الديوانية باچر", reply: "إن شاء الله، أكيد", note: "ويانا: with us." },
              { say: "يبه، تعال", reply: "سم يبه", note: "Your father calling you. سم: at your service. Never هاه." },
              { say: "استانست اليوم؟", reply: "إي والله، وايد", note: "استانس: enjoyed." },
              { say: "ترى الاجتماع الحين", reply: "زين، ياي", note: "ترى: mind you. ياي: I am coming." },
              { say: "بچم شريتها؟", reply: "مو وايد، الحمد لله", note: "Asking a price is normal among friends; a modest answer is fine if you prefer not to say." },
              { say: "خوش سيارة، ما شاء الله", reply: "تسلم، الله يسلمك", note: "Compliments and their replies are in rj03." },
              { say: "يا ولدي، وين صار مكتبك الحين؟", reply: "بالوزارة يا عمي، بالدور الثالث", note: "An elder's يا ولدي is warmth: answer with يا عمي." },
            ],
          },
          caption: "Say the Kuwaiti form aloud each time, even when the formal one comes to mind first.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Rewriting a formal sentence into natural Kuwaiti",
          given: md`You want to tell a friend in a voice note: "I want to come with you to the diwaniya tomorrow, but I have a lot of work now. Send me the location and I will come a little late." Your first draft comes out formal: أريد أن آتي معكم إلى الديوانية غداً، لكن لدي عمل كثير الآن. أرسل لي الموقع وسآتي متأخراً قليلاً.`,
          steps: [
            { md: md`**أريد أن آتي → أبي أيي.** أبي for "I want"; أيي is the Kuwaiti form of آتي/أجي (ج as ي).` },
            { md: md`**معكم → وياكم.** ويا for "with".` },
            { md: md`**غداً → باچر. الآن → الحين.**` },
            { md: md`**لدي عمل كثير → عندي شغل وايد.** عندي for "I have"; شغل for work; وايد for "a lot".` },
            { md: md`**أرسل لي الموقع → دزلي اللوكيشن (or الموقع).** دز is the everyday verb; the English loanword is common in voice notes.` },
            { md: md`**وسآتي متأخراً قليلاً → وبيي متأخر شوي.** بـ for the near future; شوي for "a little".` },
            { md: md`**Add the warmth.** Open with هلا يالغالي and close with إن شاء الله.` },
          ],
          result: md`هلا يالغالي. أبي أيي وياكم الديوانية باچر، بس عندي شغل وايد الحين. دزلي اللوكيشن وبيي متأخر شوي إن شاء الله.

Same content, but now it sounds like you, not like a ministry letter.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: picking the right word for the person",
      blocks: [
        {
          kind: "matrix",
          title: "Endearments: closeness and seniority",
          xAxis: ["Distant", "Close"],
          yAxis: ["Peer or younger", "Senior"],
          cells: [
            { label: "Senior, distant", detail: "No endearments. يا عمي، يا بو فلان، طال عمرك" },
            { label: "Senior, close", detail: "Kinship words (يبه، يا عمي، يا خالي); fond blessings such as الله يحفظك, not فديتك" },
            { label: "Peer, distant", detail: "يا الحبيب، يالغالي، يا خوي" },
            { label: "Peer, close", detail: "فديتك، يالغالي، يا رجال; يا بعد قلبي in very close circles" },
          ],
          caption: "Warmth goes up with closeness; familiarity goes down with seniority.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Over-familiar with seniors.** يا رجال or فديتك to your director or an elder you barely know. Warmth to seniors comes through titles, kunya and blessings, not endearments.
- **Intimate words with colleagues.** يا بعد قلبي to a colleague sounds odd or worse.
- **Answering an elder's call with هاه or شنو.** It sounds rude. Say سم or نعم.
- **Over-correcting.** Switching to formal Arabic words (كيف، ماذا، الآن) in a diwaniya makes you sound like a news reader.
- **Imitating another background's accent.** Putting on a بدو or حضر accent that is not yours can sound like mockery. Use the words, keep your own voice.`,
        },
        {
          kind: "checklist",
          title: "This week",
          items: [
            "I answer يالغالي and يالحبيب with matching warmth.",
            "I answer my father and elders with سم, never هاه.",
            "I say وايد, شنو, الحين, باچر in speech, not كثير, ماذا, الآن, غداً.",
            "I keep فديتك and يا بعد قلبي for close circles.",
            "I asked my father which endearments and forms our family uses.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj06-l03-p1",
            type: "short",
            prompt: md`Rewrite this formal message into natural Kuwaiti for a close friend, then write a second version of the same content for your father's friend بو يوسف (an elder). Content: "How are you, dear? I'm sorry I didn't come yesterday, I had a lot of work. I'll come tomorrow, God willing. What time do you want me?"`,
            rubric: [
              "Friend version uses Kuwaiti words (شلونك، وايد، باچر، شغل، أبي or تبي، الساعة چم) rather than formal Arabic.",
              "Friend version uses a fitting endearment (يالغالي، فديتك or يالحبيب) and a light apology (السموحة).",
              "Elder version drops the peer endearments and uses يا بو يوسف or يا عمي with a respectful asking-after (عساك بخير).",
              "Elder version uses a softer, more respectful apology and asks his preference with deference (for example متى يناسبك؟ or شنو الوقت اللي يناسبك؟).",
              "Both versions end with إن شاء الله and a closing courtesy suited to the person.",
            ],
            modelAnswer: md`Friend: هلا يالغالي، شلونك؟ السموحة ما ييت أمس، كان عندي شغل وايد. باچر أيي إن شاء الله. الساعة چم تبيني؟

بو يوسف: السلام عليكم، شلونك يا بو يوسف؟ عساك بخير. السموحة ما قدرت أيي أمس، كان عندي شغل بالوزارة. إن شاء الله أمر عليك باچر، متى يناسبك؟ الله يحفظك.`,
            explanation: md`The content is identical; the register is not. With the friend: endearment, quick Kuwaiti, light apology. With the elder: greeting with the kunya, عساك بخير, a fuller apology, his time preference first, and a blessing to close.`,
            concepts: ["rj06.endearments", "rj06.core-words"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj06-r1", "rj06-r6", "rj06-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj06-l03-q1",
      type: "mcq",
      prompt: md`Which is the Kuwaiti everyday word for "a lot" or "very"?`,
      options: ["وايد", "كثير", "مرة", "حيل"],
      answer: 0,
      explanation: md`وايد is the Kuwaiti form. كثير is standard Arabic; مرة in this sense is more associated with Saudi speech; حيل is heard but less central.`,
      concepts: ["rj06.core-words"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj06-l03-q2",
      type: "decision",
      prompt: md`Your father calls from the next room: يبه، تعال. Best reply?`,
      options: [
        { text: "سم يبه", score: 1, feedback: "سم: at your service. The respectful, warm answer." },
        { text: "نعم", score: 0.7, feedback: "Polite and acceptable, but less warm than سم." },
        { text: "هاه؟", score: 0, feedback: "To a parent or elder it sounds rude." },
        { text: "شنو؟", score: 0.1, feedback: "Sounds impatient." },
      ],
      explanation: md`In many Kuwaiti families the father calls his son يبه (reverse address). Answer with سم.`,
      concepts: ["rj06.endearments"],
      difficulty: 1,
    },
    {
      id: "rj06-l03-q3",
      type: "order",
      prompt: "Order these endearments from broadest (safe with almost anyone) to most intimate.",
      items: ["يا الحبيب", "يالغالي", "فديتك", "يا بعد قلبي"],
      explanation: md`يا الحبيب is a safe default; يالغالي is warmer; فديتك belongs to friends and family; يا بعد قلبي is for very close circles.`,
      concepts: ["rj06.endearments"],
      difficulty: 2,
    },
    {
      id: "rj06-l03-q4",
      type: "multi",
      prompt: "Match the meaning: which of these mean 'there is not' or 'not'? (Select all that apply.)",
      options: ["ماكو", "مو", "وايد", "الحين", "زين"],
      answer: [0, 1],
      explanation: md`ماكو: there is not (ماكو مشكلة). مو: not (مو زين). وايد: a lot; الحين: now; زين: good, okay.`,
      concepts: ["rj06.core-words"],
      difficulty: 1,
    },
    {
      id: "rj06-l03-q5",
      type: "mcq",
      prompt: md`Why do you hear ريال for رجال and يهال for جهال from many Kuwaitis?`,
      options: [
        "In the old settled Kuwaiti speech, ج is said as ي in many words",
        "They are spelling mistakes",
        "They are English loanwords",
        "They are only used by children",
      ],
      answer: 0,
      explanation: md`ج as ي is a well-known feature of settled (حضر) Gulf speech. Many speakers of tribal background keep ج.`,
      concepts: ["rj06.sound-patterns"],
      difficulty: 1,
    },
    {
      id: "rj06-l03-q6",
      type: "decision",
      prompt: md`At a ministry workshop, a senior engineer from another authority whom you have just met helps you with a question. Which thanks fits best?`,
      options: [
        { text: "تسلم، ما تقصر يا بو فلان (with his kunya if you know it)", score: 1, feedback: "Warm and respectful, no over-familiarity." },
        { text: "فديتك!", score: 0.2, feedback: "Too familiar for a senior you just met." },
        { text: "مشكور يا رجال", score: 0.3, feedback: "يا رجال is for peers you know." },
      ],
      explanation: md`With seniors, warmth goes through the kunya and the thanks formulas, not through endearments.`,
      concepts: ["rj06.endearments"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj06-l03-f1", front: "يا الحبيب / يالغالي", back: "Broad, friendly endearments; safe with most men your age or younger.", concepts: ["rj06.endearments"] },
    { id: "rj06-l03-f2", front: "فديتك", back: "'May I be your ransom': affectionate; close friends and family.", concepts: ["rj06.endearments"] },
    { id: "rj06-l03-f3", front: "يا بعد قلبي", back: "Intimate: close circles only.", concepts: ["rj06.endearments"] },
    { id: "rj06-l03-f4", front: "يبه (from your father to you)", back: "Reverse address: affection. Reply: سم يبه.", concepts: ["rj06.endearments"] },
    { id: "rj06-l03-f5", front: "وايد / زين / خوش", back: "A lot, very / good, okay / good (before a noun: خوش رجال).", concepts: ["rj06.core-words"] },
    { id: "rj06-l03-f6", front: "شنو / منو / شلون / ليش / وين", back: "What / who / how / why / where.", concepts: ["rj06.core-words"] },
    { id: "rj06-l03-f7", front: "الحين / باچر", back: "Now / tomorrow.", concepts: ["rj06.core-words"] },
    { id: "rj06-l03-f8", front: "ماكو / مو", back: "There is not / not.", concepts: ["rj06.core-words"] },
    { id: "rj06-l03-f9", front: "دز / سولف / ويا", back: "Send / chat / with.", concepts: ["rj06.core-words"] },
    { id: "rj06-l03-f10", front: "ريال، يهال، ياي", back: "ج said as ي: رجال، جهال، جاي.", concepts: ["rj06.sound-patterns"] },
    { id: "rj06-l03-f11", front: "چذي، چم", back: "ك said as چ: كذا/هكذا، كم.", concepts: ["rj06.sound-patterns"] },
  ],
};

export default lesson;
