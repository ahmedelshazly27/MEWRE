import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj03-l03",
  title: "Praise without envy: ما شاء الله and compliments",
  summary:
    "In Kuwait a compliment on a child, a car, a house or a man's success is wrapped in ما شاء الله or تبارك الله so that it reads as a blessing and not as envy. Learn why (the belief in العين and the Prophetic instruction to bless what you admire), the compliment formula, how to receive praise, and what never to praise.",
  minutes: 40,
  objectives: [
    "You can explain why Kuwaitis say ما شاء الله before or with any praise.",
    "You can compliment a child, a car, a house and a colleague's work with the right formula and blessing.",
    "You can receive praise of yourself, your child or your possessions with the expected reply.",
    "You can avoid the compliments that cause unease, especially about a man's wife or female relatives.",
  ],
  concepts: [
    { id: "rj03.mashallah", name: "ما شاء الله and تبارك الله", description: "Said with any admiration so that praise becomes a blessing and not envy (العين). Rooted in al-Kahf 18:39 and the hadith instructing a man who admires something to invoke blessing on it.", competency: "rj-replies", related: ["rj03.compliment-formula", "rj03.receiving-praise"] },
    { id: "rj03.compliment-formula", name: "The compliment formula", description: "ما شاء الله (or تبارك الله) first, then the specific praise, then a blessing on the person or thing: ما شاء الله، خوش بيت، الله يبارك لك فيه.", competency: "rj-replies", related: ["rj03.mashallah"] },
    { id: "rj03.receiving-praise", name: "Receiving praise", description: "Praise is not accepted as fact; it is answered with a blessing (الله يحفظك، تسلم، الله يبارك فيك) and, for your work, a share of the credit to God or the team.", competency: "rj-replies", related: ["rj03.mashallah", "rj03.modest-reply"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why praise needs a blessing",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`A colleague shows you his newborn on his phone, a cousin parks his new car outside the diwaniya, your uncle moves into a new house. "Wow, he's so cute" or "nice car, how much was it?" can land badly even when meant warmly. ما شاء الله first, then the praise, then a blessing: that is what makes the compliment safe and makes you sound like you belong.`,
        },
        {
          kind: "md",
          md: md`### The belief behind it: العين

Across the Gulf, many people take seriously **العين** (the evil eye): the harm that admiration mixed with envy can bring on a person or a thing. The belief has religious grounding. A hadith in al-Bukhari and Muslim says «العين حق» (the eye is real). Another narration, in the Muwatta of Malik and the Sunan of Ibn Majah, tells of a Companion who admired another man and was rebuked for not blessing him: when you see something you admire in your brother, pray for blessing on it.

The Qur'an gives the phrase itself. In Surat al-Kahf, a man is told he should have said on entering his garden «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ» (18:39): what God has willed; there is no power except with God.

So **ما شاء الله** does two things. It credits the good thing to God, not to luck or to the owner's cleverness, and it signals that your admiration carries no envy. **تبارك الله** (blessed is God) is used the same way and is often paired: ما شاء الله تبارك الله.

You do not need to hold any view on the eye to follow the custom. Many people will feel uneasy if their child or new car is praised without it, and some will say it for you: قول ما شاء الله.`,
        },
        {
          kind: "flow",
          title: "The compliment formula",
          steps: [
            { label: "ما شاء الله", detail: "Or ما شاء الله تبارك الله; first, before any praise" },
            { label: "The specific praise", detail: "خوش سيارة، البيت وايد حلو، الولد ذكي" },
            { label: "A blessing", detail: "الله يحفظه، الله يبارك لك فيه، الله يهنيك فيه" },
          ],
          caption: "Three parts, a few seconds. The blessing at the end is what turns a remark into a gift.",
        },
        {
          kind: "md",
          md: md`### What to praise, and how

| You praise | You say | They reply | Note |
|---|---|---|---|
| A child or baby | ما شاء الله تبارك الله، الله يحفظه | الله يحفظك، or تسلم | Do not pile on praise of a baby's looks; a blessing is better than five adjectives |
| A man's sons | ما شاء الله، الله يحفظهم لك | الله يحفظك، or الله يخليك | Praising his sons honours him |
| A new car | ما شاء الله، مبروك، الله يهنيك فيها | الله يبارك فيك | خوش سيارة is natural Kuwaiti praise; avoid asking the price in front of others |
| A new house | ما شاء الله، الله يبارك لك فيه | الله يبارك فيك، حياك الله فيه أي وقت | The host may add البيت بيتك: answer تسلم or الله يسلمك |
| A man himself (his work, success, health) | ما شاء الله عليك | الله يحفظك، or تسلم | |
| A colleague's work | ما شاء الله، شغل مرتب | تسلم، هذا من فضل الله, or الشباب كلهم تعبوا | Credit God or the team |
| Someone's health or looks after illness | ما شاء الله عليك، صاير أحسن | الحمد لله، الله يسلمك | Praise the recovery, not the weight lost |

### What never to praise

A man's **wife, sisters or daughters**: their looks, their cooking described as personal, their dress. Ask after them only through **الأهل** or **العيال** (rj02) and never by name. This is **الحشمة**, and breaking it is one of the few things that can turn a friendly man cold at once.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Customs that vary: check before relying on them",
          md: md`- **Offering the admired item.** In older Arab and Gulf custom, a host whose possession is praised may offer it to the guest as a courtesy. It is rarely meant literally today; if it happens, decline warmly (تسلم، الله يهنيك فيه). Ask an older relative how often this is still heard in Kuwait.
- **قول ما شاء الله.** Elders, especially grandmothers, may say this to you if you praise without it. Some families are much more sensitive about praise of babies than others; with a newborn, keep compliments short and add الله يحفظه.
- **الله يهنيك فيه** (may you enjoy it) for a new possession is widely used in the Gulf; some speakers prefer الله يبارك لك فيه. Both are safe.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: giving and receiving praise",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Praise and its replies",
            pairs: [
              { say: "ما شاء الله عليك", reply: "الله يحفظك", note: "Also تسلم. Praise is answered with a blessing, not agreement." },
              { say: "ما شاء الله تبارك الله، الله يحفظه (your son)", reply: "الله يحفظك", note: "Also الله يخليك، تسلم." },
              { say: "مبروك السيارة", reply: "الله يبارك فيك", note: "مبروك always gets الله يبارك فيك." },
              { say: "ما شاء الله، الله يبارك لك فيه (your new house)", reply: "الله يبارك فيك، حياك الله فيه أي وقت", note: "Return the blessing and open the door: الكرم." },
              { say: "الله يهنيك فيها", reply: "الله يسلمك", note: "Also تسلم. Said of a new car, phone, or anything you just bought." },
              { say: "ما شاء الله، شغل مرتب", reply: "تسلم، هذا من فضل الله", note: "At work, share the credit: الشباب كلهم تعبوا." },
              { say: "البيت بيتك", reply: "تسلم", note: "Also الله يسلمك. The host's welcome when you praise his home." },
              { say: "ما شاء الله عليك، صاير أحسن (after illness)", reply: "الحمد لله، الله يسلمك", note: "Thank God first, then bless him." },
              { say: "قول ما شاء الله", reply: "ما شاء الله تبارك الله", note: "An elder reminding you. Just say it, with a smile; no need to explain." },
              { say: "عيالك ما شاء الله كبروا", reply: "الله يحفظك، الحمد لله", note: "Praise of your children through their growth; bless him back." },
            ],
          },
          caption: "Practise both sides: give the compliment with the three-part formula, then receive it.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one visit apart: your cousin's new house",
          given: md`Your cousin بو يوسف has moved into a new house and invites you for dinner. He opens the door with his five-year-old son. You want to say something about the house and the boy. Your first instinct: "Wow, the house is amazing! How much did the plot cost? And he's so big now!"`,
          steps: [
            { md: md`**Start with the blessing word.** ما شاء الله, or ما شاء الله تبارك الله for the house. It frames everything after it.` },
            { md: md`**One specific praise, not a list.** البيت وايد حلو, or خوش بيت. The price question goes: it turns praise into valuation and can embarrass him in front of others.` },
            { md: md`**Bless the house.** الله يبارك لك فيه, or الله يهنيك فيه. He will answer الله يبارك فيك, and likely add حياك الله, البيت بيتك. You reply تسلم.` },
            { md: md`**The boy.** Put a hand on his head or shake his hand: ما شاء الله، كبر، الله يحفظه. His father replies الله يحفظك.` },
            { md: md`**Mind what you do not mention.** You do not praise anything about his wife, even the decoration as her taste. If you ask after the household, say شلون الأهل.` },
          ],
          result: md`Rebuilt: "ما شاء الله تبارك الله، البيت وايد حلو، الله يبارك لك فيه." Then, to the boy: "ما شاء الله كبر، الله يحفظه." Two sentences that praise, bless and stay inside the lines.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: offices, phones and the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Praise in practice

| Situation | What works | What to avoid |
|---|---|---|
| A colleague shows a photo of his newborn on WhatsApp | ما شاء الله تبارك الله، الله يحفظه ويخليه لكم، مبروك ما ياكم | Comments on the baby's weight or looks; a lone emoji |
| A friend arrives in a new car | ما شاء الله، مبروك، خوش سيارة، الله يهنيك فيها | Asking the price in front of others; joking that he must have borrowed |
| You praise a senior's project or speech | ما شاء الله طال عمرك، كلامك في محله | Over-praising a superior in public; it sounds like flattery |
| Someone praises your presentation | تسلم، هذا من فضل الله، والفريق كله تعب | Agreeing (I worked weeks on it) |
| Someone praises your son | الله يحفظك، تسلم | Listing his achievements |

مبروك ما ياكم is the Kuwaiti pronunciation of مبروك ما جاكم (ج pronounced ي), the standard congratulation for a birth; rj05 covers births and its replies in full.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Praise without ما شاء الله.** Especially of a child, a new car or a new house. It is the single most noticed omission.
- **Praising women of the family.** Even "your wife cooks well" can be read as overstepping. Praise the food to the host: تسلم إيدكم، الله يعطيكم العافية.
- **Agreeing with praise.** "إي، أنا شاطر بهالشي" breaks the pattern. Bless him and share the credit.
- **Valuing instead of praising.** Asking the price, comparing with your own car, guessing the cost of the house.
- **Too much praise for a superior.** In a ministry meeting, one blessing-wrapped compliment is respect; three is flattery that colleagues will notice.`,
        },
        {
          kind: "checklist",
          title: "Before you compliment anything",
          items: [
            "ما شاء الله first.",
            "One specific praise, not a list.",
            "A blessing at the end: الله يحفظه، الله يبارك لك فيه، الله يهنيك فيه.",
            "No price questions, no comparisons.",
            "Nothing about the women of his family; ask after الأهل only.",
            "When praised: bless back and share the credit.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj03-l03-p1",
            type: "short",
            prompt: md`Write what you would say in each case:

1. A colleague at the ministry posts a photo of his newborn son in the section's WhatsApp group.
2. Your friend بو ناصر parks his new car outside the diwaniya and everyone goes to look.
3. Your uncle says to you in front of the diwaniya: ما شاء الله عليك، سمعنا إنك ترقيت.

Then one sentence on what you deliberately avoided.`,
            rubric: [
              "Each compliment starts with ما شاء الله (or ما شاء الله تبارك الله).",
              "Each compliment ends with a fitting blessing: for the baby الله يحفظه or similar with a congratulation (مبروك ما ياكم or مبروك); for the car الله يهنيك فيها or مبروك.",
              "The reply to the uncle returns a blessing (الله يحفظك or تسلم يا عمي), thanks God (الحمد لله), and does not boast; it may share the credit.",
              "Avoids price questions, comments on the baby's looks or weight, and anything about the colleague's wife.",
              "The avoidance sentence names at least one of these and the reason (العين, الحشمة, modesty).",
            ],
            modelAnswer: md`1. "ما شاء الله تبارك الله، مبروك ما ياكم، الله يحفظه ويخليه لكم."
2. "ما شاء الله، مبروك يا بو ناصر، خوش سيارة، الله يهنيك فيها." He: "الله يبارك فيك."
3. "الحمد لله، الله يحفظك يا عمي، هذا من فضل الله ثم دعواتكم."
I avoided asking the price of the car, commenting on the baby's looks, and mentioning the colleague's wife: praise without a blessing can read as envy, valuation embarrasses, and the women of the family are not mine to praise.`,
            explanation: md`The same three-part formula covers a baby, a car and a promotion: ما شاء الله, a specific praise, a blessing. Receiving praise reverses it: thank God, bless back, deflect.`,
            concepts: ["rj03.mashallah", "rj03.compliment-formula", "rj03.receiving-praise"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj03-r1", "rj03-r2", "rj03-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj03-l03-q1",
      type: "mcq",
      prompt: md`Your cousin shows you his baby daughter. What is the best first thing to say?`,
      options: ["Wow, she's so cute!", "ما شاء الله تبارك الله، الله يحفظها", "How much does she weigh?", "تشبه أمها"],
      answer: 1,
      explanation: md`ما شاء الله first, then a blessing. Comments on looks or resemblance to the mother are best avoided.`,
      concepts: ["rj03.mashallah", "rj03.compliment-formula"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj03-l03-q2",
      type: "mcq",
      prompt: md`Which Qur'anic verse is the source of the phrase ما شاء الله لا قوة إلا بالله?`,
      options: ["al-Nisa 4:86", "al-Kahf 18:39", "al-Fatiha 1:2", "al-Baqarah 2:255"],
      answer: 1,
      explanation: md`al-Kahf 18:39: the owner of the garden should have said on entering it «مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ». al-Nisa 4:86 is the verse on returning greetings.`,
      concepts: ["rj03.mashallah"],
      difficulty: 2,
    },
    {
      id: "rj03-l03-q3",
      type: "decision",
      prompt: md`At the diwaniya, an older man says to you: ما شاء الله عليك، صرت مدير مشروع. Best reply?`,
      options: [
        { text: "الحمد لله، الله يحفظك يا عمي", score: 1, feedback: "Thanks God, blesses him back, and stays modest." },
        { text: "إي، تعبت وايد عشان أوصل", score: 0.1, feedback: "Accepting and pointing to your effort breaks the pattern." },
        { text: "Thanks!", score: 0, feedback: "English filler and no blessing." },
        { text: "تسلم", score: 0.7, feedback: "Correct and short; الحمد لله and يا عمي would make it warmer." },
      ],
      explanation: md`Praise is answered with a blessing and a credit to God, not with agreement.`,
      concepts: ["rj03.receiving-praise"],
      difficulty: 1,
    },
    {
      id: "rj03-l03-q4",
      type: "order",
      prompt: "Put the three parts of a compliment in order.",
      items: ["ما شاء الله", "The specific praise (خوش سيارة)", "A blessing (الله يهنيك فيها)"],
      explanation: md`Blessing word, praise, blessing on the person or thing.`,
      concepts: ["rj03.compliment-formula"],
      difficulty: 1,
    },
    {
      id: "rj03-l03-q5",
      type: "multi",
      prompt: "Which of these should you avoid when complimenting a friend's new house? (Select all that apply.)",
      options: [
        "Asking how much the plot cost",
        "Saying ما شاء الله، الله يبارك لك فيه",
        "Praising his wife's taste in decoration",
        "Comparing it with your own house",
        "Accepting his invitation حياك الله فيه أي وقت with تسلم",
      ],
      answer: [0, 2, 3],
      explanation: md`Price, comparisons and the women of the family stay out of compliments. The blessing and the gracious reply to his invitation are right.`,
      concepts: ["rj03.compliment-formula"],
      difficulty: 2,
    },
    {
      id: "rj03-l03-q6",
      type: "mcq",
      prompt: md`A friend says مبروك السيارة. What do you reply?`,
      options: ["الله يبارك فيك", "وإياك", "العفو", "مبروك عليك"],
      answer: 0,
      explanation: md`مبروك is always answered with الله يبارك فيك.`,
      concepts: ["rj03.receiving-praise"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj03-l03-f1", front: "Why say ما شاء الله with praise?", back: "It credits the good to God and shows your admiration carries no envy (العين).", concepts: ["rj03.mashallah"] },
    { id: "rj03-l03-f2", front: "The compliment formula", back: "ما شاء الله + specific praise + blessing (الله يحفظه، الله يبارك لك فيه).", concepts: ["rj03.compliment-formula"] },
    { id: "rj03-l03-f3", front: "ما شاء الله عليك", back: "الله يحفظك (or تسلم)", concepts: ["rj03.receiving-praise"] },
    { id: "rj03-l03-f4", front: "Praising a child", back: "ما شاء الله تبارك الله، الله يحفظه. Reply: الله يحفظك.", concepts: ["rj03.compliment-formula"] },
    { id: "rj03-l03-f5", front: "مبروك (on a car, house, job)", back: "الله يبارك فيك", concepts: ["rj03.receiving-praise"] },
    { id: "rj03-l03-f6", front: "الله يهنيك فيها (new car)", back: "الله يسلمك (or تسلم)", concepts: ["rj03.receiving-praise"] },
    { id: "rj03-l03-f7", front: "Praise of your work at the ministry", back: "تسلم، هذا من فضل الله، والفريق كله تعب.", concepts: ["rj03.receiving-praise"] },
    { id: "rj03-l03-f8", front: "Source of ما شاء الله لا قوة إلا بالله", back: "al-Kahf 18:39", concepts: ["rj03.mashallah"] },
    { id: "rj03-l03-f9", front: "What never to praise", back: "A man's wife, sisters or daughters. Ask after الأهل only.", concepts: ["rj03.compliment-formula"] },
    { id: "rj03-l03-f10", front: "البيت بيتك", back: "تسلم (or الله يسلمك)", concepts: ["rj03.receiving-praise"] },
  ],
};

export default lesson;
