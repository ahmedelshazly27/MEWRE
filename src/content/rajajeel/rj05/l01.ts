import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj05-l01",
  title: "Good news: weddings, births, a new house, a new job",
  summary:
    "Every piece of good news in Kuwait has its formula and its reply: مبروك and الله يبارك فيك, the wedding wishes (الله يتمم عليكم بخير، بالرفاه والبنين and the Prophetic بارك الله لك), the birth wishes (مبروك ما جاكم، يتربى في عزكم، الله يجعله من مواليد السعادة), and the shorter forms for a house, a car, a promotion or a graduation. Learn who says what to whom, the reply to each, and where families differ.",
  minutes: 40,
  objectives: [
    "You can congratulate the groom, his father and the family at a wedding with the right formula for each, and reply when they say عقبالك or عقبال عيالك.",
    "You can congratulate a new father and reply to يتربى في عزكم and الله يجعله من مواليد السعادة.",
    "You can congratulate on a house, car, job, promotion or graduation and pair each with ما شاء الله where praise could carry envy.",
    "You can explain why every congratulation is a prayer and why the reply is a prayer back.",
  ],
  concepts: [
    { id: "rj05.mabrook-pair", name: "The congratulation pair", description: "مبروك (or ألف مبروك) answered with الله يبارك فيك (or يبارك فيك). The base pair under every happy occasion; the occasion-specific wishes are added on top of it.", competency: "rj-occasions", related: ["rj05.wedding-wishes", "rj05.birth-wishes"] },
    { id: "rj05.wedding-wishes", name: "Wedding wishes", description: "مبروك، الله يتمم عليكم بخير to the family; بالرفاه والبنين (traditional) or بارك الله لك وبارك عليك وجمع بينكما في خير (the Prophetic formula) to the groom; عقبالك or عقبال عيالك said back to the guest.", competency: "rj-occasions", related: ["rj05.mabrook-pair"] },
    { id: "rj05.birth-wishes", name: "Birth wishes", description: "مبروك ما جاكم (Kuwaiti often ما ياكم), يتربى في عزكم, الله يجعله من مواليد السعادة, and asking after the mother through الأهل; replies الله يبارك فيك and آمين.", competency: "rj-occasions", related: ["rj05.mabrook-pair"] },
    { id: "rj05.mashallah-guard", name: "ما شاء الله as protection", description: "Praise of a new car, house, child or success is paired with ما شاء الله or تبارك الله so it cannot be read as envy (الحسد) or the evil eye.", competency: "rj-occasions", related: ["rj05.mabrook-pair"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why every congratulation is a prayer",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Weddings, births and promotions are where your family and colleagues see you most, and they are where a thin reply shows most. A bare مبروك with nothing after it, or a شكرا when someone wishes you عقبالك, sounds like a man who was not raised in a diwaniya. With six or seven fixed pairs you can go through a wedding receiving line, a new father's diwaniya and a colleague's promotion message without hesitating once.`,
        },
        {
          kind: "md",
          md: md`### The mechanism: a wish is answered with a wish

Almost every Kuwaiti congratulation is a short **prayer** (دعاء), not a compliment. مبروك means "blessed"; الله يتمم عليكم بخير means "may God complete it for you in goodness". So the reply is never "thank you": it is a prayer back, usually **الله يبارك فيك** ("may God bless you"), or **آمين** when the wish was a prayer for the other person. This is the same reply rule as rj01 (return better or the same), applied to good news.

Three layers stack on every happy occasion:

1. **The base pair:** مبروك (or ألف مبروك) and الله يبارك فيك. Never wrong.
2. **The occasion wish:** the wedding, birth, house or job formula below. This is what shows you know the occasion.
3. **The protection:** where you praise something (a car, a child, a house), add **ما شاء الله** or **تبارك الله** so praise cannot be heard as envy (الحسد). See rj03 for the full praise system.

### The occasion formulas

| Occasion | Say to whom | They say | You reply | Note |
|---|---|---|---|---|
| Any good news | Anyone | مبروك / ألف مبروك | الله يبارك فيك | The base pair. يبارك فيك is a shorter reply. |
| Wedding | The groom's father or family | مبروك، الله يتمم عليكم بخير | آمين، الله يبارك فيك | The most useful wedding sentence. |
| Wedding | The groom | مبروك، بالرفاه والبنين | الله يبارك فيك | Traditional; see the callout below. |
| Wedding | The groom (religious register) | بارك الله لك وبارك عليك وجمع بينكما في خير | آمين، وفيك بارك الله | The Prophetic formula (Abu Dawud, al-Tirmidhi). |
| Wedding | Said TO you if you are single | عقبالك | إن شاء الله / الله يسمع منك | Never شكرا. |
| Wedding | Said TO you by the groom's father, if you are married with children | عقبال عيالك | إن شاء الله / آمين | He wishes you the same joy at your children's weddings. |
| Birth | The new father | مبروك ما جاكم | الله يبارك فيك | Kuwaitis often say ما ياكم (ج as ي). |
| Birth | The new father | يتربى في عزكم | آمين، الله يبارك فيك | "May he grow up in your honour and care". Also بعزكم. |
| Birth | The new father | الله يجعله من مواليد السعادة | آمين | Use the feminine for a girl: يجعلها. |
| Birth | The new father, about the mother | الحمد لله على سلامة الأهل | الله يسلمك | Ask after the mother through الأهل, never by name. |
| New house | The owner | مبروك البيت، الله يبارك لك فيه | آمين، الله يبارك فيك | Add ما شاء الله if you praise it. |
| New car | The owner | مبروك السيارة، ما شاء الله | الله يبارك فيك | ما شاء الله guards the praise. |
| New job or promotion | The colleague | مبروك، الله يوفقك | آمين، الله يبارك فيك | Also تستاهل ("you deserve it"): reply تسلم or الله يسلمك. |
| Graduation | The graduate | ألف مبروك، عقبال الماجستير | الله يبارك فيك، إن شاء الله | To his parents: مبروك، الله يوفقه. |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "بالرفاه والبنين: widely said, and discouraged by some",
          md: md`**بالرفاه والبنين** (classically بالرفاء والبنين, "with harmony and sons") is an old Arab wedding wish and is still heard in Kuwait. A narration attributed to عقيل بن أبي طالب (in al-Nasa'i and Ibn Majah) reports that the Prophet discouraged it and taught instead **بارك الله لكم وبارك عليكم**. For that reason many religious Kuwaitis avoid it and use the Prophetic formula. Others use both without a second thought. Safe choice: الله يتمم عليكم بخير to the family and بارك الله لك وبارك عليك وجمع بينكما في خير to the groom. If your family uses بالرفاه والبنين, it is not rude; check with an older relative what they prefer.`,
        },
        {
          kind: "flow",
          title: "The wedding receiving line (men's side)",
          steps: [
            { label: "Enter", detail: "السلام عليكم to the line; phone away" },
            { label: "The groom's father", detail: "مبروك، الله يتمم عليكم بخير" },
            { label: "The groom", detail: "مبروك، بارك الله لك (or بالرفاه والبنين)" },
            { label: "Brothers and close men", detail: "مبروك، الله يتمم عليكم بخير" },
            { label: "Receive the reply", detail: "عقبالك / عقبال عيالك: answer إن شاء الله or آمين" },
            { label: "Sit, eat, leave", detail: "On leaving: مبروك مرة ثانية, or تامرون على شي؟" },
          ],
          caption: "The order follows the line as it stands; the groom's father usually stands first or next to the groom.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where wedding custom varies",
          md: md`- **الملچة** is the common Kuwaiti name for the marriage contract occasion (عقد القران), often held at home or in a diwaniya, separate from the wedding party itself. What is served, who attends and whether there is a dinner differ by family.
- Men's receptions may be a dinner in a hall, a gathering at the family diwaniya over one or more evenings, or both. Some tribal families hold larger gatherings with ذبائح; many حضر families keep it smaller.
- Whether men give money or gifts to the groom differs by family and tribe. Do not assume: ask your father or an older cousin what is expected from your side.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the happy-occasion pairs",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Weddings, births and good news",
            pairs: [
              { say: "مبروك", reply: "الله يبارك فيك", note: "The base pair. ألف مبروك gets the same reply." },
              { say: "مبروك، الله يتمم عليكم بخير", reply: "آمين، الله يبارك فيك", note: "Said to the groom's family. If you are the family, this is your reply." },
              { say: "مبروك، بالرفاه والبنين", reply: "الله يبارك فيك", note: "Traditional wish to the groom; some prefer the Prophetic formula." },
              { say: "بارك الله لك وبارك عليك وجمع بينكما في خير", reply: "آمين، وفيك بارك الله", note: "The Prophetic wedding wish (Abu Dawud, al-Tirmidhi)." },
              { say: "عقبالك", reply: "إن شاء الله، الله يسمع منك", note: "Said to a single man at a wedding. Smile; never شكرا." },
              { say: "عقبال عيالك", reply: "آمين، إن شاء الله", note: "From the groom's father to a married guest with children." },
              { say: "مبروك ما جاكم", reply: "الله يبارك فيك", note: "To a new father. Often pronounced ما ياكم in Kuwait." },
              { say: "يتربى في عزكم", reply: "آمين، الله يبارك فيك", note: "For a girl: تتربى في عزكم." },
              { say: "الله يجعله من مواليد السعادة", reply: "آمين", note: "For a girl: الله يجعلها." },
              { say: "الحمد لله على سلامة الأهل", reply: "الله يسلمك", note: "Asking after the new mother through الأهل." },
              { say: "مبروك البيت، الله يبارك لك فيه", reply: "آمين، الله يبارك فيك", note: "Add ما شاء الله if you praise the house." },
              { say: "مبروك الترقية، الله يوفقك", reply: "آمين، الله يبارك فيك", note: "Ministry corridor or WhatsApp. Also تستاهل: reply تسلم." },
              { say: "ألف مبروك التخرج، عقبال الماجستير", reply: "الله يبارك فيك، إن شاء الله", note: "عقبال here means 'may the next step come too'." },
            ],
          },
          caption: "Say each reply out loud. Then swap: you are the groom's brother receiving the line.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one evening apart: your cousin's wedding dinner",
          given: md`Your paternal cousin is getting married. The men's dinner is in a hall. At the entrance stand your uncle (the groom's father), the groom, and two of his brothers. You are 28 and single. Your father is with you.`,
          steps: [
            { md: md`**Arrive with your father, let him go first.** He is the elder of your pair. You follow, a step behind.` },
            { md: md`**Your uncle.** You shake his hand (and kiss his head if your family does): مبروك يا عمي، الله يتمم عليكم بخير. He replies: الله يبارك فيك، عقبالك. You reply: إن شاء الله، الله يسمع منك. Short, smiling, and you move on.` },
            { md: md`**The groom.** He is your cousin and your age: a warmer, closer greeting is fine. مبروك يا بو فلان (if he has a kunya) or by name, and بارك الله لك وبارك عليك وجمع بينكما في خير. He replies: الله يبارك فيك، عقبالك. You reply: إن شاء الله.` },
            { md: md`**The brothers.** مبروك، الله يتمم عليكم بخير to each. They reply الله يبارك فيك.` },
            { md: md`**Sit, and serve if needed.** You are family. If the young men of the family are serving water or coffee to the guests, join them: الفزعة at a family wedding is noticed.` },
            { md: md`**Leaving.** Go back to your uncle: مبروك مرة ثانية، تامرون على شي؟ He replies: سلامتك، ما قصرت. You reply: ما سويت شي، الله يتمم عليكم بخير.` },
          ],
          result: md`Four people, the same two sentences, the right reply to عقبالك each time, and help with serving because you are family. Nobody will remember the words; they will remember that nothing was missing.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: halls, hospitals, corridors and WhatsApp",
      blocks: [
        {
          kind: "md",
          md: md`### Where you will use it

| Situation | Best line | Why |
|---|---|---|
| A colleague's son is born; you see him at the ministry | مبروك ما جاكم، يتربى في عزكم. شسميتوه؟ | Asking the name shows real interest; do not ask about the mother beyond الحمد لله على سلامة الأهل |
| A colleague is promoted to head of section | مبروك، تستاهل، الله يوفقك | تستاهل credits his merit; الله يوفقك wishes him success |
| A family WhatsApp group announces an engagement | مبروك، الله يتمم عليهم بخير | Use the third person (عليهم) when the couple are not the reader |
| Your friend shows you his new car | ما شاء الله، مبروك، الله يبارك لك فيها | ما شاء الله first, before any comment on price or specs |
| Your manager's daughter graduates | مبروك، الله يوفقها، الله يخليها لك | Keep it about her success; a short wish to the father is enough |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Thanking instead of praying back.** عقبالك answered with شكرا or مشكور sounds like a translation. Use إن شاء الله or الله يسمع منك.
- **Praise without ما شاء الله.** "Wow, your son is so big and strong" in English or Arabic, with no ما شاء الله, can make a mother or grandmother uneasy. Say it first.
- **Any hint of disappointment at a girl.** Never say anything like "next time a boy". Congratulate a daughter exactly as warmly as a son. يتربى and تتربى, يجعله and يجعلها: get the gender right.
- **Asking about the wife directly.** Ask after الأهل; do not use her name, ask about the delivery, or ask to see photos of her.
- **Price talk.** Asking what the house, car or dowry cost is out of place at the moment of congratulation.`,
        },
        {
          kind: "checklist",
          title: "Before a wedding or a new-baby visit",
          items: [
            "I know the groom's father's name or kunya, and the baby's name if announced.",
            "My lines are ready: مبروك، الله يتمم عليكم بخير and مبروك ما جاكم، يتربى في عزكم.",
            "I am ready for عقبالك or عقبال عيالك: إن شاء الله.",
            "I have asked my father what our family gives or brings, if anything.",
            "If I am family, I will offer to help serve.",
            "I will say ما شاء الله before any praise of the child, the house or the car.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj05-l01-p1",
            type: "short",
            prompt: md`Your director at the ministry, بو خالد, has just had a baby daughter, his first girl after two sons. You see him in the corridor the next morning. Then at lunchtime his father, whom you know slightly, posts a photo of the baby in a family WhatsApp group you belong to. Write exactly what you say to بو خالد in the corridor (with his likely replies and yours), and your WhatsApp message in the group.`,
            rubric: [
              "Uses the base congratulation and a birth wish in the feminine: مبروك ما جاكم (or ما ياكم), تتربى في عزكم or الله يجعلها من مواليد السعادة.",
              "Asks after the mother only through الأهل (for example الحمد لله على سلامة الأهل) and does not ask about her by name or about the delivery.",
              "Responds correctly to his replies, for example answers عقبالك with إن شاء الله or الله يسمع منك, never with thanks alone.",
              "Shows equal warmth for a girl and makes no comment comparing her to sons.",
              "WhatsApp message uses ما شاء الله or تبارك الله with any praise of the photo and addresses the grandfather or the family respectfully.",
              "Register is right for a director: uses بو خالد, short and warm, no jokes.",
            ],
            modelAnswer: md`**Corridor**
- Me: صباح الخير بو خالد، مبروك ما ياكم، الله يجعلها من مواليد السعادة.
- بو خالد: الله يبارك فيك.
- Me: الحمد لله على سلامة الأهل. شسميتوها؟
- بو خالد: الله يسلمك. سميناها نورة.
- Me: ما شاء الله، الله يحفظها، تتربى في عزكم.
- بو خالد: آمين، عقبالك.
- Me: إن شاء الله، الله يسمع منك.

**WhatsApp (family group)**
"ما شاء الله تبارك الله، مبروك ما ياكم يا بو خالد، الله يجعلها من مواليد السعادة وتتربى في عزكم. والحمد لله على سلامة الأهل."`,
            explanation: md`The feminine forms (يجعلها، تتربى، الله يحفظها) show attention. ما شاء الله comes before praising the baby. The mother is asked after only through الأهل. عقبالك is answered with a wish, not thanks.`,
            concepts: ["rj05.birth-wishes", "rj05.mashallah-guard", "rj05.mabrook-pair"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "rj01-l02", note: "The entering and leaving sequence you use at a wedding hall is the same one taught for the diwaniya." },
        { kind: "sources", refs: ["rj05-r1", "rj05-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj05-l01-q1",
      type: "mcq",
      prompt: md`Someone says مبروك to you on your promotion. What is the standard reply?`,
      options: ["شكرا", "الله يبارك فيك", "العفو", "وعليكم السلام"],
      answer: 1,
      explanation: md`مبروك is a blessing; the reply is a blessing back: الله يبارك فيك (or the shorter يبارك فيك).`,
      concepts: ["rj05.mabrook-pair"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj05-l01-q2",
      type: "decision",
      prompt: md`At your friend's wedding, the groom's father shakes your hand and says: الله يبارك فيك، عقبالك. You are single. Best reply?`,
      options: [
        { text: "إن شاء الله، الله يسمع منك", score: 1, feedback: "Right: a wish answered with acceptance and a wish." },
        { text: "مشكور يا عمي", score: 0.3, feedback: "Polite but it treats a prayer as a compliment. Use إن شاء الله." },
        { text: "لا والله، بعدين", score: 0, feedback: "Deflecting the wish with a joke or a refusal is out of place in a receiving line." },
      ],
      explanation: md`عقبالك ("may yours come next") is answered with إن شاء الله or الله يسمع منك.`,
      concepts: ["rj05.wedding-wishes"],
      difficulty: 1,
    },
    {
      id: "rj05-l01-q3",
      type: "multi",
      prompt: "Which are suitable to say to a new father whose baby is a girl? (Select all that apply.)",
      options: ["مبروك ما جاكم", "الله يجعلها من مواليد السعادة", "تتربى في عزكم", "إن شاء الله المرة الياية ولد", "الحمد لله على سلامة الأهل"],
      answer: [0, 1, 2, 4],
      explanation: md`Wishing for a boy next time implies disappointment and is offensive. The others are the standard birth wishes in the feminine, and asking after the mother through الأهل.`,
      concepts: ["rj05.birth-wishes"],
      difficulty: 1,
    },
    {
      id: "rj05-l01-q4",
      type: "mcq",
      prompt: md`Which wedding wish is the formula taught by the Prophet, according to the hadith in Abu Dawud and al-Tirmidhi?`,
      options: ["بالرفاه والبنين", "بارك الله لك وبارك عليك وجمع بينكما في خير", "عقبال عيالك", "الله يتمم عليكم بخير"],
      answer: 1,
      explanation: md`بارك الله لك وبارك عليك وجمع بينكما في خير. بالرفاه والبنين is the older Arab wish that a narration reports the Prophet discouraged; many still use it.`,
      concepts: ["rj05.wedding-wishes"],
      difficulty: 2,
    },
    {
      id: "rj05-l01-q5",
      type: "decision",
      prompt: md`Your cousin proudly shows you his new car in front of his mother. What do you say first?`,
      options: [
        { text: "ما شاء الله، مبروك، الله يبارك لك فيها", score: 1, feedback: "ما شاء الله first protects the praise; then the congratulation and the wish." },
        { text: "Wow, بكم شريتها؟", score: 0.1, feedback: "Price first, no blessing: the two things to avoid." },
        { text: "مبروك", score: 0.6, feedback: "Correct but thin. Add ما شاء الله before praising and a wish after." },
      ],
      explanation: md`Praise of a possession is paired with ما شاء الله so it cannot be read as envy.`,
      concepts: ["rj05.mashallah-guard"],
      difficulty: 1,
    },
    {
      id: "rj05-l01-q6",
      type: "order",
      prompt: "Order the men's wedding receiving line as you would normally go through it.",
      items: ["السلام عليكم to the line", "The groom's father: مبروك، الله يتمم عليكم بخير", "The groom: مبروك، بارك الله لك", "His brothers and close men", "Take a seat"],
      explanation: md`Greet the line, then the father of the groom (the host), the groom, then the rest. Follow the actual line if it stands differently.`,
      concepts: ["rj05.wedding-wishes"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj05-l01-f1", front: "مبروك", back: "الله يبارك فيك", concepts: ["rj05.mabrook-pair"] },
    { id: "rj05-l01-f2", front: "To the groom's family: the most useful sentence", back: "مبروك، الله يتمم عليكم بخير. Reply: آمين، الله يبارك فيك.", concepts: ["rj05.wedding-wishes"] },
    { id: "rj05-l01-f3", front: "The Prophetic wedding wish", back: "بارك الله لك وبارك عليك وجمع بينكما في خير (Abu Dawud, al-Tirmidhi)", concepts: ["rj05.wedding-wishes"] },
    { id: "rj05-l01-f4", front: "عقبالك (you are single)", back: "إن شاء الله، الله يسمع منك", concepts: ["rj05.wedding-wishes"] },
    { id: "rj05-l01-f5", front: "عقبال عيالك", back: "آمين، إن شاء الله", concepts: ["rj05.wedding-wishes"] },
    { id: "rj05-l01-f6", front: "To a new father", back: "مبروك ما جاكم (ما ياكم)، يتربى في عزكم. Reply: الله يبارك فيك.", concepts: ["rj05.birth-wishes"] },
    { id: "rj05-l01-f7", front: "الله يجعله من مواليد السعادة", back: "آمين. For a girl: يجعلها.", concepts: ["rj05.birth-wishes"] },
    { id: "rj05-l01-f8", front: "Asking after the new mother", back: "الحمد لله على سلامة الأهل. Reply: الله يسلمك.", concepts: ["rj05.birth-wishes"] },
    { id: "rj05-l01-f9", front: "Praising a car, house or child", back: "ما شاء الله (or تبارك الله) first, then مبروك, then الله يبارك لك فيه.", concepts: ["rj05.mashallah-guard"] },
    { id: "rj05-l01-f10", front: "تستاهل (on your promotion)", back: "تسلم / الله يسلمك", concepts: ["rj05.mabrook-pair"] },
    { id: "rj05-l01-f11", front: "الملچة", back: "The Kuwaiti name for the marriage contract occasion (عقد القران).", concepts: ["rj05.wedding-wishes"] },
  ],
};

export default lesson;
