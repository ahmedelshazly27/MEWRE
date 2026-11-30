import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj03-l02",
  title: "Blessings: the prayer that comes back",
  summary:
    "Much Kuwaiti thanks is a short prayer: تسلم، الله يحفظك، الله يخليك، جزاك الله خير، الله يرحم والديك، بيض الله وجهك. Each one is returned, usually with the same verb. Learn the anatomy of a blessing, the three ways to return it (same verb, و plus the verb, وإياك), which blessings flow from elders to the young, and how to use them with officials and family.",
  minutes: 40,
  objectives: [
    "You can return any common blessing with its expected reply.",
    "You can recognise the structure الله plus a verb plus you, and build the return from it.",
    "You can tell top-down blessings (from elders) from those you can give to anyone.",
    "You can use بيض الله وجهك and جزاك الله خير at the right moment and answer them.",
  ],
  concepts: [
    { id: "rj03.blessing-return", name: "Every blessing comes back", description: "A blessing (الله plus a verb plus you) is answered by returning it: the same verb (الله يحفظك), the verb with و (ويحفظك، ويرحم والديك), or وإياك for prayers of reward. Answering a blessing with العفو or silence leaves the pair incomplete.", competency: "rj-replies", related: ["rj03.effort-blessing", "rj03.honour-blessing"] },
    { id: "rj03.honour-blessing", name: "بيض الله وجهك: honour", description: "The white face is honour; a black face is shame. بيض الله وجهك thanks someone whose deed honoured you or your family; the usual reply is الله يبيض وجهك.", competency: "rj-replies", related: ["rj03.blessing-return"] },
    { id: "rj03.blessing-direction", name: "Direction of blessings", description: "Some blessings go mostly from elders to the young (الله يرضى عليك، الله يوفقك يا ولدي); a young man answers them with آمين and a blessing, not by giving the same one back down.", competency: "rj-replies", related: ["rj03.blessing-return"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The anatomy of a blessing and its return",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Elders, officials and older relatives rarely say a plain thank you. They bless: الله يحفظك، الله يرحم والديك، بيض الله وجهك. If your reply is العفو, or nothing, you have answered a prayer with a receipt. If you return it, with his kunya, you show in two words that you were raised among these people. This is the part of the code that marks a man most clearly as one of them.`,
        },
        {
          kind: "md",
          md: md`### The structure

Most Kuwaiti blessings are a short prayer: **الله + verb + you**. Sometimes الله is dropped and only the verb remains (تسلم، يعطيك العافية).

| Blessing | Literal sense | Most common reply | Accepted alternatives |
|---|---|---|---|
| تسلم | May you be kept safe | الله يسلمك | |
| يعطيك العافية | May God give you health | الله يعافيك | ويعافيك |
| الله يحفظك | May God protect you | الله يحفظك | ويحفظك، وإياك |
| الله يخليك | May God keep you | الله يخليك | ويخليك |
| الله يسعدك | May God make you happy | الله يسعدك | ويسعدك |
| الله يوفقك | May God give you success | آمين، وإياك | الله يوفقك |
| جزاك الله خير | May God reward you with good | وإياك | وإياكم (to a group, or for extra respect) |
| بارك الله فيك | May God bless you | وفيك بارك الله | وفيك |
| الله يرحم والديك | May God have mercy on your parents | ويرحم والديك | ووالديك |
| بيض الله وجهك | May God whiten your face | الله يبيض وجهك | ويبيض وجهك |

### Three ways to return

1. **The same verb back.** الله يحفظك → الله يحفظك. The cleanest and most common.
2. **و plus the verb.** ويحفظك، ويرحم والديك. Shorter, and it sounds like "and you too".
3. **وإياك.** For prayers of reward or success (جزاك الله خير، الله يوفقك): "and you as well".

When the prayer is for something you want (success, recovery, reward), many people say **آمين** first: آمين، وإياك.

The Qur'anic basis is the verse on greetings, «وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا» (al-Nisa 4:86): return a greeting with a better one, or the same. Kuwaitis apply the same instinct to blessings.`,
        },
        {
          kind: "flow",
          title: "Returning a blessing in one second",
          steps: [
            { label: "Hear the verb", detail: "يسلم، يعافي، يحفظ، يخلي، يرحم، يبيض" },
            { label: "Is it a prayer for reward or success?", detail: "جزاك الله خير، الله يوفقك: say وإياك (with آمين if you like)" },
            { label: "Otherwise return the verb", detail: "الله + the same verb + ك, or و + verb" },
            { label: "Add the name", detail: "يا بو فلان، يا عمي، طال عمرك" },
          ],
          caption: "If you freeze, الله يحفظك or الله يسلمك with his name is almost never wrong.",
        },
        {
          kind: "md",
          md: md`### بيض الله وجهك: the white face

In Gulf and wider Arab speech, a **white face** stands for honour and a clear conscience, and a **black face** for shame (سواد الوجه). **بيض الله وجهك** thanks someone whose act honoured you, your family or your word: he stood by you, spoke well of you in your absence, delivered what you had promised on your behalf, or made the family proud. It is stronger than ما قصرت and has a ring of praise for his character, not only for the favour.

Related forms you will hear: **بيضت الوجه** (you have honoured us), said to someone who did the family proud, for example at a graduation or after he represented them well.

### Direction: blessings that come down

Some blessings come mostly **from elders to the young**: a mother's or grandfather's **الله يرضى عليك** (may God be pleased with you), and **الله يوفقك يا ولدي**. You do not give الله يرضى عليك back to your father; you answer **آمين** and bless him: آمين، الله يخليك لي، or kiss his head. Saying it to an elder sounds like you are placing yourself above him.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`- **بيض الله وجهك.** The reply الله يبيض وجهك (or ويبيض وجهك) is the well-attested form; ask an older relative whether your family uses another form, and whether they also use بيضت الوجه or بيض الله وجهك mainly for family honour or also for everyday favours.
- **الله يرحم والديك.** Both ويرحم والديك and ووالديك are heard as replies. If your parents are alive, it still applies: in Gulf usage the phrase is said regardless.
- **الله يرضى عليك.** Mostly from parents and grandparents, and in some families also from older uncles and aunts. Watch who uses it in your family before assuming.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: returning blessings",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Blessings and their return",
            pairs: [
              { say: "الله يحفظك", reply: "الله يحفظك", note: "Also ويحفظك. Add his kunya to make it warm." },
              { say: "الله يخليك", reply: "الله يخليك", note: "Also ويخليك." },
              { say: "الله يسعدك", reply: "الله يسعدك", note: "Also ويسعدك." },
              { say: "جزاك الله خير", reply: "وإياك", note: "To a group, or for extra respect: وإياكم. Some add آمين first." },
              { say: "الله يوفقك", reply: "آمين، وإياك", note: "Also الله يوفقك. From an elder: آمين، الله يخليك." },
              { say: "بارك الله فيك", reply: "وفيك بارك الله", note: "Shorter: وفيك." },
              { say: "الله يرحم والديك", reply: "ويرحم والديك", note: "Also ووالديك. Said by elders to a young man who served or helped them." },
              { say: "بيض الله وجهك", reply: "الله يبيض وجهك", note: "Thanks for a deed that honoured him or his family. Also ويبيض وجهك." },
              { say: "الله يرضى عليك (your grandmother)", reply: "آمين، الله يخليج لنا", note: "A top-down blessing. Do not give it back; answer آمين and bless her. Feminine ج." },
              { say: "يعطيك العافية", reply: "الله يعافيك", note: "The same pattern: a blessing returned with its root." },
              { say: "تسلم", reply: "الله يسلمك", note: "Same pattern again." },
              { say: "جزاك الله خير، ما قصرت", reply: "وإياك، ما سويت شي", note: "A prayer plus thanks: return the prayer and deny the debt." },
            ],
          },
          caption: "Drill until each return is automatic. Then let a family member say them to you at random.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one exchange apart: the neighbour at the mosque",
          given: md`After the Friday prayer you help an elderly neighbour, بو سليمان, find his shoes and walk him to his car. He holds your hand and says: الله يرحم والديك يا ولدي، بيض الله وجهك، الله يوفقك. You felt the urge to say "العفو يا عمي" and leave.`,
          steps: [
            { md: md`**Count the formulas.** Three blessings: one for your parents, one for honour, one for success. None of them is thanks to be denied; all three are prayers to be returned.` },
            { md: md`**Return the parents' prayer.** ويرحم والديك يا عمي. The و makes it "and yours too".` },
            { md: md`**Return the honour blessing.** الله يبيض وجهك. Same verb, returned.` },
            { md: md`**Answer the prayer for success.** It is a prayer for something you want, and it comes from an elder: آمين، وإياك. You need not return all three in full; returning two and answering the third is warm and natural.` },
            { md: md`**Deny the deed.** If he adds ما قصرت, answer ما سويت شي، هذا واجبك.` },
          ],
          result: md`Rebuilt: "ويرحم والديك يا عمي، الله يبيض وجهك. آمين، وإياك." Said while still holding his hand, with a small smile. العفو alone would have answered none of his three prayers.`,
        },
        { kind: "scenario", scenario: "rj03-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: officials, family and WhatsApp",
      blocks: [
        {
          kind: "md",
          md: md`### Blessings by setting

| Setting | When | They say | You reply | Note |
|---|---|---|---|---|
| Ministry | A وكيل or director thanks you for extra work | الله يعطيك العافية، بيض الله وجهك | الله يعافيك طال عمرك، هذا واجبنا | Return the blessing, deny the debt, keep the title |
| Ministry | You thank a senior who helped you | You say: الله يحفظك طال عمرك، ما قصرت | الله يحفظك | From junior to senior, الله يحفظك is safe and respectful |
| Family | Your mother after you ran an errand | الله يرضى عليك | آمين، الله يخليج لنا | Top-down; do not give it back |
| Family | An uncle after you represented the family at a wedding | بيضت الوجه | الله يبيض وجهك يا عمي | Accept with a blessing, not with "it was nothing" |
| Mosque or street | An elder you helped | الله يرحم والديك | ويرحم والديك يا عمي | |
| WhatsApp | Someone in a group thanks you for sharing a document | جزاك الله خير | وإياك | Write it; a thumbs-up alone looks lazy to many elders |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Answering a blessing as if it were thanks.** العفو to الله يحفظك or to بيض الله وجهك answers the wrong thing. Return the prayer.
- **Returning a top-down blessing to an elder.** الله يرضى عليك said to your father or the وكيل sounds presumptuous. Use الله يحفظك or الله يخليك instead.
- **Overloading.** Five blessings in a row in a short exchange sounds theatrical. Return what you were given, plus his name.
- **Mixing the verb.** الله يسلمك to الله يرحم والديك is not wrong, but it misses the prayer for your parents. Match the verb.
- **Emoji replies.** In family and work groups, many elders read a lone emoji as not bothering. Write the formula.`,
        },
        {
          kind: "checklist",
          title: "Blessings I can return without thinking",
          items: [
            "الله يحفظك → الله يحفظك",
            "الله يخليك → الله يخليك",
            "جزاك الله خير → وإياك",
            "الله يوفقك → آمين، وإياك",
            "الله يرحم والديك → ويرحم والديك",
            "بيض الله وجهك → الله يبيض وجهك",
            "الله يرضى عليك (from an elder) → آمين، الله يخليك لي",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj03-l02-p1",
            type: "short",
            prompt: md`Your father's old friend, بو فهد, used his contacts to get your cousin an early hospital appointment. Your father asks you to call him and thank him on behalf of the family. Write the call: your opening, your thanks, and your replies to what he is likely to say (ما سوينا شي، الله يحفظك، سلم على الوالد). Mark who says each line.`,
            rubric: [
              "Opens with a greeting and asks after him before thanking (السلام عليكم، شلونك يا عمي or يا بو فهد).",
              "Thanks at the right level for a real favour to an elder, on behalf of the family: ما قصرت, plus a blessing (بيض الله وجهك, الله يعطيك العافية, جزاك الله خير or الله يحفظك).",
              "Returns each blessing he gives with its correct reply (الله يحفظك → الله يحفظك; any prayer → وإياك or the same verb).",
              "When he denies the favour (ما سوينا شي), does not argue at length: insists once warmly (لا والله ما قصرت) and moves on.",
              "Replies correctly to سلم على الوالد (يوصل، or إن شاء الله يوصل) and closes with a leaving formula (يعطيك العافية, في أمان الله) and its reply.",
            ],
            modelAnswer: md`Me: السلام عليكم، هلا يا بو فهد، شلونك عساك بخير؟
بو فهد: وعليكم السلام، هلا والله، بخير الحمد لله، شلونك إنت وشلون الوالد؟
Me: بخير الحمد لله، والوالد يسلم عليك. يا بو فهد، الوالد طلب مني أتصل وأشكرك على موضوع الموعد، والله ما قصرت، بيض الله وجهك.
بو فهد: ما سوينا شي، هذا واجبنا، الله يحفظك.
Me: لا والله ما قصرت. الله يحفظك ويخليك.
بو فهد: سلم على الوالد.
Me: يوصل إن شاء الله. يلا يعطيك العافية يا بو فهد.
بو فهد: الله يعافيك، في أمان الله.
Me: الله يحفظك، في أمان الله.`,
            explanation: md`A thanks call to an elder follows the greeting order first (rj02), then the thanks at full strength, then each blessing returned. When he denies the favour, one warm insistence is enough; arguing longer becomes awkward.`,
            concepts: ["rj03.blessing-return", "rj03.honour-blessing", "rj03.thanks-ladder"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj03-r1", "rj03-r2", "rj03-r4"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj03-s1",
      title: "Thanks in the وكيل's office",
      dayInLife: true,
      context: md`You stayed until 9 pm to finish a project status report the وكيل asked for at short notice. The next morning you are called to his office. His office manager, بو عبدالله, older than you, helped you print and bind it last night.`,
      start: "a",
      concepts: ["rj03.blessing-return", "rj03.honour-blessing", "rj03.modest-reply"],
      nodes: {
        a: {
          md: md`As you walk in, بو عبدالله looks up from his desk and says: صباح الخير، يعطيك العافية على أمس.`,
          choices: [
            { text: "صباح النور يا بو عبدالله، الله يعافيك. وإنت ما قصرت أمس.", score: 10, feedback: "Greeting returned, blessing returned, and his help acknowledged. Perfect.", next: "b" },
            { text: "صباح النور، العفو.", score: 4, feedback: "العفو answers thanks, but he gave you a blessing. And his help last night went unthanked.", next: "b" },
            { text: "Morning! Thanks.", score: 1, feedback: "English with an older colleague in a government office reads as distance.", next: "b" },
          ],
        },
        b: {
          md: md`Inside, the وكيل stands to shake your hand and says: الله يعطيك العافية، بيض الله وجهك، التقرير مرتب.`,
          choices: [
            { text: "الله يعافيك طال عمرك، الله يبيض وجهك. هذا واجبنا، وبو عبدالله ساعدني وايد.", score: 10, feedback: "Both blessings returned, the debt denied, the title kept, and credit shared with the office manager who will hear of it.", next: "c" },
            { text: "تسلم طال عمرك، تعبت عليه وايد والله.", score: 3, feedback: "تسلم is fine, but pointing to your effort collects the debt. And بيض الله وجهك went unanswered.", next: "c" },
            { text: "العفو طال عمرك.", score: 4, feedback: "Respectful title, but both of his blessings were left unreturned.", next: "c" },
          ],
        },
        c: {
          md: md`As you leave, he says: الله يوفقك. Outside, بو عبدالله asks how it went.`,
          choices: [
            { text: "To the وكيل: آمين، وإياك طال عمرك. To بو عبدالله: الحمد لله، زين، وذكرتك عنده، ما قصرت.", score: 10, feedback: "The prayer for success answered with آمين and وإياك; the office manager told that you credited him. This is how relationships in an office are built." },
            { text: "To the وكيل: الله يوفقك. To بو عبدالله: Fine, thanks.", score: 5, feedback: "Returning الله يوفقك to a senior is acceptable, but آمين، وإياك is the more natural reply from a junior. English again with بو عبدالله." },
            { text: "Leave without replying to الله يوفقك; tell بو عبدالله nothing.", score: 1, feedback: "An unanswered blessing from the وكيل is noticed, and the man who helped you never learns he was credited." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj03-l02-q1",
      type: "mcq",
      prompt: md`Someone says to you: جزاك الله خير. What is the most common reply?`,
      options: ["الله يعافيك", "وإياك", "العفو", "الله يسلمك"],
      answer: 1,
      explanation: md`جزاك الله خير is a prayer for reward; it is answered وإياك (or وإياكم to a group or for respect).`,
      concepts: ["rj03.blessing-return"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj03-l02-q2",
      type: "decision",
      prompt: md`An old man you helped carry groceries says: الله يرحم والديك. Best reply?`,
      options: [
        { text: "ويرحم والديك يا عمي", score: 1, feedback: "The prayer returned to his parents, with respectful address." },
        { text: "العفو يا عمي", score: 0.4, feedback: "Respectful, but it answers thanks and leaves the prayer unreturned." },
        { text: "والداي على قيد الحياة", score: 0, feedback: "The phrase is a general prayer said regardless; correcting him is out of place." },
      ],
      explanation: md`الله يرحم والديك is returned with ويرحم والديك or ووالديك.`,
      concepts: ["rj03.blessing-return"],
      difficulty: 1,
    },
    {
      id: "rj03-l02-q3",
      type: "mcq",
      prompt: md`When is بيض الله وجهك most fitting?`,
      options: [
        "When someone passes you the salt",
        "When someone's deed honoured you or your family, such as standing by you or delivering on your word",
        "When someone sneezes",
        "When greeting someone in the morning",
      ],
      answer: 1,
      explanation: md`The white face is honour. بيض الله وجهك thanks a deed that honoured you; it is stronger than ما قصرت.`,
      concepts: ["rj03.honour-blessing"],
      difficulty: 1,
    },
    {
      id: "rj03-l02-q4",
      type: "decision",
      prompt: md`Your grandmother, after you drove her to the clinic, says: الله يرضى عليك يا وليدي. Best reply?`,
      options: [
        { text: "آمين، الله يخليج لنا", score: 1, feedback: "Answers the prayer and blesses her back, without giving a top-down blessing to an elder." },
        { text: "الله يرضى عليج", score: 0.2, feedback: "Giving a top-down blessing back to your grandmother sounds odd." },
        { text: "العفو يا يمه", score: 0.4, feedback: "Warm, but it answers thanks, not a prayer. (Forms of address for grandmothers vary by family.)" },
      ],
      explanation: md`الله يرضى عليك comes from elders to the young. Answer آمين and bless her: الله يخليج لنا.`,
      concepts: ["rj03.blessing-direction"],
      difficulty: 2,
    },
    {
      id: "rj03-l02-q5",
      type: "multi",
      prompt: "Which pairs are correct? (Select all that apply.)",
      options: [
        "الله يحفظك → الله يحفظك",
        "بارك الله فيك → وفيك بارك الله",
        "الله يوفقك → آمين، وإياك",
        "جزاك الله خير → الله يعافيك",
        "بيض الله وجهك → الله يبيض وجهك",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`جزاك الله خير is answered وإياك. الله يعافيك answers يعطيك العافية.`,
      concepts: ["rj03.blessing-return", "rj03.honour-blessing"],
      difficulty: 1,
    },
    {
      id: "rj03-l02-q6",
      type: "order",
      prompt: "Order the steps of returning a blessing.",
      items: ["Hear the verb in the blessing", "Decide: prayer for reward or success, or other", "Return it: وإياك, or the same verb", "Add his name, kunya or title"],
      explanation: md`Verb first, then the kind of prayer, then the return, then the name.`,
      concepts: ["rj03.blessing-return"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj03-l02-f1", front: "The structure of most blessings", back: "الله + verb + you (الله يحفظك). Return it with the same verb, with و + verb, or with وإياك.", concepts: ["rj03.blessing-return"] },
    { id: "rj03-l02-f2", front: "الله يحفظك", back: "الله يحفظك (or ويحفظك)", concepts: ["rj03.blessing-return"] },
    { id: "rj03-l02-f3", front: "جزاك الله خير", back: "وإياك (وإياكم to a group or for respect)", concepts: ["rj03.blessing-return"] },
    { id: "rj03-l02-f4", front: "الله يوفقك", back: "آمين، وإياك", concepts: ["rj03.blessing-return"] },
    { id: "rj03-l02-f5", front: "بارك الله فيك", back: "وفيك بارك الله (or وفيك)", concepts: ["rj03.blessing-return"] },
    { id: "rj03-l02-f6", front: "الله يرحم والديك", back: "ويرحم والديك (or ووالديك)", concepts: ["rj03.blessing-return"] },
    { id: "rj03-l02-f7", front: "بيض الله وجهك", back: "الله يبيض وجهك. Thanks for a deed that honoured you.", concepts: ["rj03.honour-blessing"] },
    { id: "rj03-l02-f8", front: "الله يرضى عليك (from your mother)", back: "آمين، الله يخليج لنا. Top-down: do not give it back.", concepts: ["rj03.blessing-direction"] },
    { id: "rj03-l02-f9", front: "Safe fallback when you freeze", back: "الله يحفظك or الله يسلمك, plus his name.", concepts: ["rj03.blessing-return"] },
    { id: "rj03-l02-f10", front: "سواد الوجه vs بياض الوجه", back: "Black face = shame; white face = honour.", concepts: ["rj03.honour-blessing"] },
  ],
};

export default lesson;
