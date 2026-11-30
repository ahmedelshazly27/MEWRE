import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj01-l03",
  title: "The kunya: بو فلان and the honour of a name",
  summary:
    "Kuwaiti men address each other by the kunya, بو plus the name of a son, far more than by first name. Learn how a kunya is formed and chosen, why it honours a man, when to use it and when a title or يا عمي is better, how the same logic protects the names of women, and how to use it at the ministry and on WhatsApp.",
  minutes: 35,
  objectives: [
    "You can explain what a kunya is, how it is usually chosen, and why using it honours a man.",
    "You can choose the right form of address (kunya, يا عمي, title, first name, طال عمرك) for a person's age, rank and closeness to you.",
    "You can find out someone's kunya without an awkward question, and know your own.",
    "You can use the kunya naturally in greetings, replies, requests and WhatsApp messages.",
  ],
  concepts: [
    { id: "rj01.kunya", name: "The kunya (بو فلان)", description: "A man's honorific name: بو (أبو) plus the name of his son, usually the eldest. Using it honours him as a father and head of a family, and is warmer and more respectful than his first name.", competency: "rj-values", related: ["rj01.address-choice", "rj01.hashma-names"] },
    { id: "rj01.address-choice", name: "Choosing the form of address", description: "Seniority and closeness set the form: title or طال عمرك for officials and the very senior, يا عمي for an older man, the kunya for men you know and respect, first name for close peers.", competency: "rj-values", related: ["rj01.kunya"] },
    { id: "rj01.hashma-names", name: "الحشمة and women's names", description: "In many families men avoid saying the first names of other men's wives, mothers and sisters in front of non-relatives; they say أم فلان, الأهل or الوالدة instead.", competency: "rj-values", related: ["rj01.kunya", "rj01.values"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What a kunya is and why it honours",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Listen to a diwaniya for ten minutes and you will hear بو محمد، بو خالد، بو فهد far more than first names. Using a man's kunya tells him, and the room, that you know who he is and that you respect him. Calling an older man by his first name, or not knowing your own kunya when someone uses it, marks you as an outsider to the code. It is one of the cheapest upgrades in this track.`,
        },
        {
          kind: "md",
          md: md`### Form

The **kunya** (كنية) is أبو plus a son's name. In Kuwaiti speech the first letter drops and it is said, and often written, **بو**: بو محمد، بو عبدالله، بو ناصر. The women's equivalent is **أم**: أم محمد، أم عبدالله. You call a man **يا بو محمد**, or simply **بو محمد** in the middle of a sentence.

### How it is chosen

- **After the eldest son.** Once a man has a son, he is usually known by his eldest son's name.
- **Before he has a son.** Many Kuwaiti families name the first son after his paternal grandfather. So a young man is often called by his **own father's name** as a kunya before he has children: the son of عبدالله is often called بو عبدالله by friends and relatives. This is why you may already have a kunya without being a father.
- **Some names carry a customary kunya** that people use regardless of children (see the callout below).

### Why it honours

1. **It names him as a father and head of a family.** In a society where family is the core unit, that is the most respected role a man has.
2. **It connects him to his lineage.** The kunya often carries his father's name forward, which honours both.
3. **It avoids bluntness.** A bare first name, especially to an older man, can sound like you are speaking to a junior.
4. **It signals belonging.** Knowing a man's kunya shows you know his family. That is exactly what the code rewards.

### The same logic protects women's names

Under **الحشمة**, many men avoid saying aloud the first names of the women of another man's family (his wife, mother, sisters) in front of non-relatives. Instead they say **أم فلان**, **الأهل**, **الوالدة** or **البيت**. When someone asks you **شلون الأهل؟** he is asking after your wife and household without naming her; answer in the same way: **بخير، يسلمون عليك**. This is less strict among younger and more urban Kuwaitis, but with elders and in a diwaniya, keep to it.`,
        },
        {
          kind: "matrix",
          title: "Which form of address?",
          xAxis: ["Not close", "Close"],
          yAxis: ["Peer or younger", "Older or senior"],
          cells: [
            { label: "Title, يا عمي, or طال عمرك", detail: "An older stranger: يا عمي. An official or very senior man: his title (يا دكتور، the post) or طال عمرك." },
            { label: "Kunya, or يا عمي / يا خالي", detail: "Your father's friends and older relatives: their kunya or the kinship word your family uses." },
            { label: "Kunya if known, or أخوي", detail: "A man your age you do not know well: his kunya if you have heard it, otherwise أخوي or a polite form." },
            { label: "First name or kunya", detail: "Close friends and cousins: first name is fine; the kunya is warmer and often used in teasing affection." },
          ],
          caption: "A guide, not a law: families, diwaniyas and offices differ. Listen to what others in the room call him, and use that.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`- **Customary kunyas.** Some first names are traditionally paired with a particular kunya across the Arab world and the Gulf; for example a man named علي is often called بو حسين. Which pairings are used in Kuwait, and in your family, varies: ask your father or an uncle which ones he uses, rather than guessing.
- **A man with only daughters, or whose son has died.** Families handle these differently. Do not improvise a kunya in these cases; use the one you hear others use, or his first name with respect, or يا عمي.
- **Your own kunya.** Ask your father what people in the family call you, or will call you (often بو plus your father's name).`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: putting the kunya into every reply",
      blocks: [
        {
          kind: "md",
          md: md`The kunya is not a separate phrase; it is added to the replies you already know. Adding it to a reply to an older man turns a correct reply into a warm one. In the drill below, your father's friend is **بو خالد**.

| When | They say | You reply | Note |
|---|---|---|---|
| He welcomes you | هلا والله | هلا بك يا بو خالد | Kunya at the end of the reply |
| He asks after you | شلونك يا ولدي؟ | بخير الله يسلمك، شلونك إنت يا بو خالد؟ | Return the question with his kunya |
| He sends greetings to your father | سلم لي على أبوك | يوصل إن شاء الله | Then tell your father |
| He asks after your mother | شلون الوالدة؟ | بخير الحمد لله، تسلم عليك | Feminine verb; no first name |
| He thanks you | تسلم | الله يسلمك يا بو خالد | |
| A senior official greets you at work | صباح الخير | صباح النور طال عمرك | طال عمرك rather than a kunya, in a formal setting |`,
        },
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "The kunya in everyday replies",
            pairs: [
              { say: "هلا والله", reply: "هلا بك يا بو خالد", note: "Add his kunya to the reply. Also heard: هلا فيك." },
              { say: "شلونك يا ولدي؟", reply: "بخير الله يسلمك، شلونك إنت يا بو خالد؟", note: "Answer, bless, return the question, add the kunya." },
              { say: "سلم لي على أبوك", reply: "يوصل إن شاء الله", note: "Pass it on the same day: بو خالد يسلم عليك." },
              { say: "شلون الوالدة؟", reply: "بخير الحمد لله، تسلم عليك", note: "Never her first name. تسلم here is the feminine she sends greetings." },
              { say: "شلون الأهل؟", reply: "بخير، يسلمون عليك", note: "He is asking after your household without naming your wife. Answer the same way." },
              { say: "تسلم", reply: "الله يسلمك يا بو خالد", note: "The blessing returned, with his kunya." },
              { say: "يعطيك العافية", reply: "الله يعافيك يا بو خالد", note: "Same reply as always; the kunya makes it warm." },
              { say: "عساك طيب", reply: "طيب الله يسلمك، وإنت عساك بخير", note: "Return the wish to an older man." },
              { say: "الله يحفظك", reply: "ويحفظك", note: "With an elder, also: الله يحفظك يا بو خالد." },
              { say: "صباح الخير (a senior official)", reply: "صباح النور طال عمرك", note: "In a formal setting, طال عمرك or his title, not his kunya, unless he has invited it." },
            ],
          },
          caption: "Replace بو خالد with the kunya of a real man you will see this week, and drill again.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Finding and using a kunya: your father's old colleague",
          given: md`At a wedding your father introduces you to an older man: "هذا فلان، ربعنا من أيام الشغل". You do not know his kunya. You have twenty minutes beside him before dinner.`,
          steps: [
            { md: md`**Start safe.** Until you know the kunya, use يا عمي: هلا يا عمي، تشرفنا. This is respectful and never wrong with an older man.` },
            { md: md`**Listen.** Within minutes, someone will greet him: هلا بو فيصل! Now you know.` },
            { md: md`**If no one does, ask indirectly.** Ask your father quietly later, or ask the man about his children in a natural way (عيالك وين يدرسون؟), which often reveals the eldest son's name. Do not ask "what is your kunya?" directly unless you are close in age and the mood is easy.` },
            { md: md`**Use it.** For the rest of the evening: تفضل يا بو فيصل; and on leaving: تامر على شي يا بو فيصل؟` },
            { md: md`**Remember it.** Save it in your phone contact as بو فيصل with a note on how you met. Next time you see him, greeting him by his kunya without hesitation is exactly what makes him tell your father "ولدك ما شاء الله عليه".` },
          ],
          result: md`The skill is not memorising a list. It is starting with a safe address, listening, finding out discreetly, and then using the kunya consistently.`,
        },
      ],
    },
    {
      layer: "field",
      title: "The kunya at the ministry and on WhatsApp",
      blocks: [
        {
          kind: "md",
          md: md`### At work

| Situation | Address | Why |
|---|---|---|
| Formal meeting with a وكيل or the minister | His title, or طال عمرك | Formality and rank come first in a meeting with others present |
| A director you know well, one to one | Follow his lead; many seniors are comfortable with their kunya once you have a relationship | The kunya is warm; using it too early can sound overfamiliar |
| A colleague of similar grade | Kunya, or first name if you are close | Normal office usage |
| An older colleague of lower grade | Kunya or يا عمي | Age earns respect regardless of grade |
| The office manager or the مراسل | His kunya or name, always with a greeting | الحشمة and احترام: people notice who you greet |

### On WhatsApp

- **Open with the greeting and the kunya:** السلام عليكم بو خالد، صباح الخير. Do not open with the request.
- **Ask after him** before the request with an older man: عساك بخير.
- **Close with a blessing or thanks:** الله يعطيك العافية، or مشكور مقدماً بو خالد.
- **Reply to his reply.** If he answers with تامر or أبشر, close the loop: الله يسلمك بو خالد، ما تقصر.

Module rj07 covers ranks, requests and the ministry in depth.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Guessing the kunya.** A wrong kunya is worse than none; it shows you do not know his family. Use يا عمي until you know.
- **Using the kunya too early with a senior official.** In a formal meeting, use the title or طال عمرك. Move to the kunya only when he or the people around him signal it.
- **Naming women.** "شلون فاطمة؟" about a man's wife, in front of others, is a breach of الحشمة in most families. Say شلون الأهل؟ or شلون أم خالد؟ if you know the family well.
- **Not knowing your own.** If an elder calls you by your kunya and you look confused, he learns you are not used to the code. Know yours.`,
        },
        {
          kind: "checklist",
          title: "This week",
          items: [
            "I know my own kunya (or what the family calls me) and I answer to it.",
            "I have the kunyas of five older men I see regularly saved in my phone.",
            "I used a kunya in at least three replies this week.",
            "In one WhatsApp message to an older man I opened with greeting and kunya, asked after him, then made my point.",
            "I asked after a man's family with شلون الأهل؟, not by naming anyone.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj01-l03-p1",
            type: "short",
            prompt: md`Your father's friend بو خالد is now a director at another government body that your renewable energy project depends on. You want fifteen minutes of his time next week to understand how his team reviews applications like yours. Write the WhatsApp message you would send him in Kuwaiti Arabic, and in one English line say what each part of the message is doing.`,
            rubric: [
              "Opens with السلام عليكم and his kunya, not with the request.",
              "Asks after him (عساك بخير or similar) and connects through your father naturally (for example الوالد يسلم عليك) without leaning on it as pressure.",
              "States the request clearly and briefly: purpose, fifteen minutes, flexible timing at his convenience.",
              "Asks for advice, not a favour that bypasses process; dignified, neither demanding nor self-demeaning.",
              "Closes with thanks or a blessing (مشكور مقدماً، الله يعطيك العافية).",
              "Register: respectful Kuwaiti, short (a few lines), no English filler.",
            ],
            modelAnswer: md`السلام عليكم بو خالد، مساء الخير، عساك بخير وطيب. الوالد يسلم عليك.

حبيت أستأذنك في ربع ساعة من وقتك الأسبوع الياي، أبي أفهم منك كيف فريقكم يراجع الطلبات اللي مثل طلب مشروعنا، عشان نقدم الشي الصح من أول مرة. أي وقت يناسبك أنا حاضر.

مشكور مقدماً، والله يعطيك العافية.

**What each part does:** greeting and kunya first (honour, not transaction); asking after him and the father's greeting (the relationship, lightly); a short, specific request for advice, framed around doing things properly (dignity on both sides, no واسطة implied); flexibility on time (respect for his rank); thanks and blessing to close.`,
            explanation: md`The order is the code: greeting, kunya, asking after him, relationship, request, thanks. Asking to understand the process keeps your dignity and his; asking him to push your file through would put both in an awkward position. Note الياي: the Kuwaiti form of الجاي.`,
            concepts: ["rj01.kunya", "rj01.address-choice"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj01-r7", "rj01-r8"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj01-l03-q1",
      type: "mcq",
      prompt: md`A young man whose father is called ناصر has no children yet. Which kunya are friends and relatives most likely to use for him?`,
      options: ["بو ناصر", "بو محمد, for everyone", "None; a kunya needs a son", "أم ناصر"],
      answer: 0,
      explanation: md`Because the first son is often named after his paternal grandfather, a young man is often called by his own father's name as a kunya before he has children. Families vary, so listen to what people actually call him.`,
      concepts: ["rj01.kunya"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj01-l03-q2",
      type: "decision",
      prompt: md`You meet an older man at a wedding; you do not know his kunya. Best way to address him at first?`,
      options: [
        { text: "يا عمي, then listen for what others call him and switch to his kunya.", score: 1, feedback: "Safe, respectful, and you upgrade as soon as you know." },
        { text: "Guess a kunya from his first name.", score: 0.1, feedback: "A wrong kunya shows you do not know his family. Do not guess." },
        { text: "Call him by his first name since you were just introduced.", score: 0.2, feedback: "Too blunt with an older man." },
        { text: "Ask him directly: شنو كنيتك؟", score: 0.4, feedback: "Not wrong among peers in a relaxed setting, but with an older man it is better to find out discreetly." },
      ],
      explanation: md`Start safe, listen, find out discreetly, then use the kunya consistently.`,
      concepts: ["rj01.address-choice", "rj01.kunya"],
      difficulty: 2,
    },
    {
      id: "rj01-l03-q3",
      type: "mcq",
      prompt: md`An older relative asks you: شلون الأهل؟ What is he asking, and what is the best reply?`,
      options: [
        "About your parents only; reply with their names",
        "About your household, including your wife, without naming her; reply بخير، يسلمون عليك",
        "About your extended tribe; reply with news of everyone",
        "It is a greeting with no real question; say nothing",
      ],
      answer: 1,
      explanation: md`الأهل lets him ask after your wife and household without naming a woman (الحشمة). Reply in the same way, and do not name her either.`,
      concepts: ["rj01.hashma-names"],
      difficulty: 1,
    },
    {
      id: "rj01-l03-q4",
      type: "decision",
      prompt: md`In a formal meeting with the وكيل and four other officials, you need to address him. You know from family that his kunya is بو فهد. What do you use?`,
      options: [
        { text: "His title or طال عمرك, in this setting.", score: 1, feedback: "Formal settings call for the title. Save the kunya for one-to-one, once he signals it." },
        { text: "يا بو فهد, to show you know his family.", score: 0.3, feedback: "In front of other officials this can sound overfamiliar, as if you are claiming a closeness." },
        { text: "His first name.", score: 0, feedback: "Inappropriate with a senior official." },
      ],
      explanation: md`Rank and setting decide. Knowing the kunya is valuable; choosing when to use it is the skill.`,
      concepts: ["rj01.address-choice"],
      difficulty: 2,
    },
    {
      id: "rj01-l03-q5",
      type: "multi",
      prompt: "Which reasons explain why using a man's kunya honours him? (Select all that apply.)",
      options: [
        "It names him as a father and head of a family",
        "It often carries his father's name forward",
        "It shows you know his family",
        "It is required by law in official documents",
        "It avoids the bluntness of a bare first name with an older man",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`The kunya is social, not legal. Official documents use the full name.`,
      concepts: ["rj01.kunya"],
      difficulty: 1,
    },
    {
      id: "rj01-l03-q6",
      type: "order",
      prompt: "Order a WhatsApp message to an older man you need something from.",
      items: ["السلام عليكم and his kunya", "Ask after him (عساك بخير)", "The request, briefly and specifically", "Flexibility on time or form", "Thanks or a blessing"],
      explanation: md`Greeting and honour first, the request in the middle, thanks to close. Opening with the request reads as transactional.`,
      concepts: ["rj01.kunya", "rj01.address-choice"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj01-l03-f1", front: "Kunya", back: "بو (أبو) plus a son's name, usually the eldest: بو محمد. Women: أم محمد.", concepts: ["rj01.kunya"] },
    { id: "rj01-l03-f2", front: "Kunya before having children", back: "Often بو plus your own father's name, since the first son is often named after the paternal grandfather. Families vary.", concepts: ["rj01.kunya"] },
    { id: "rj01-l03-f3", front: "Older man, kunya unknown", back: "يا عمي, then listen and switch to his kunya.", concepts: ["rj01.address-choice"] },
    { id: "rj01-l03-f4", front: "Senior official in a formal meeting", back: "His title or طال عمرك, not the kunya.", concepts: ["rj01.address-choice"] },
    { id: "rj01-l03-f5", front: "شلون الأهل؟", back: "Asks after your household without naming your wife. Reply: بخير، يسلمون عليك.", concepts: ["rj01.hashma-names"] },
    { id: "rj01-l03-f6", front: "شلون الوالدة؟", back: "بخير الحمد لله، تسلم عليك", concepts: ["rj01.hashma-names"] },
    { id: "rj01-l03-f7", front: "شلونك يا ولدي؟ (from بو خالد)", back: "بخير الله يسلمك، شلونك إنت يا بو خالد؟", concepts: ["rj01.kunya"] },
    { id: "rj01-l03-f8", front: "Wrong kunya vs no kunya", back: "A wrong kunya is worse: it shows you do not know his family. Use يا عمي until sure.", concepts: ["rj01.kunya"] },
    { id: "rj01-l03-f9", front: "الحشمة and women's names", back: "Do not name other men's wives, mothers or sisters before non-relatives: say أم فلان، الأهل، الوالدة.", concepts: ["rj01.hashma-names"] },
  ],
};

export default lesson;
