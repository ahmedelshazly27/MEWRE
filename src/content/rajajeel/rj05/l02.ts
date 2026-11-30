import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj05-l02",
  title: "Illness, hospital visits and travel: سلامات and الحمد لله على السلامة",
  summary:
    "When someone is ill, injured, having surgery or travelling, Kuwaitis wish them safety and health with short fixed formulas: سلامات، ما تشوف شر، طهور إن شاء الله، الله يشفيك، أجر وعافية, and on return الحمد لله على السلامة. Learn each formula, its reply (الله يسلمك، الشر ما يجيك، آمين), the Prophetic prayers for the sick, and how to run a short, correct hospital visit.",
  minutes: 40,
  objectives: [
    "You can say the right formula on hearing that someone is ill, at the bedside, and after recovery, and reply when you are the one who is ill.",
    "You can use the two Prophetic prayers for the sick and know where each is narrated.",
    "You can plan and conduct a hospital or home visit to a sick person: timing, length, what to bring, what not to say.",
    "You can see someone off on a journey and welcome him back with the correct pairs.",
  ],
  concepts: [
    { id: "rj05.illness-formulas", name: "Illness formulas and replies", description: "سلامات (reply الله يسلمك), ما تشوف شر (reply الشر ما يجيك), طهور إن شاء الله (reply إن شاء الله or الله يسلمك), الله يشفيك (reply آمين، الله يعافيك), أجر وعافية (reply آمين); after recovery الحمد لله على السلامة (reply الله يسلمك).", competency: "rj-occasions", related: ["rj05.sick-visit"] },
    { id: "rj05.sick-visit", name: "Visiting the sick (عيادة المريض)", description: "A religious and social duty: go, keep it short, pray for him, do not tire him with questions or bad stories, and let the family set the time and the length.", competency: "rj-occasions", related: ["rj05.illness-formulas"] },
    { id: "rj05.travel-pairs", name: "Travel pairs", description: "Departing: في أمان الله (reply الله يحفظك), توصل بالسلامة (reply الله يسلمك). Returning: الحمد لله على السلامة (reply الله يسلمك), نورت (reply النور نورك).", competency: "rj-occasions", related: ["rj05.illness-formulas"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The language of safety: سلامة and شفاء",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In Kuwait, a relative or colleague in hospital is visited, and the visit is remembered. Your mother will tell you who came and who did not. At the ministry, a colleague back from surgery will be greeted by everyone with الحمد لله على السلامة, and the one man who says "welcome back" in English stands out. The words are few and short; knowing them lets you spend the visit on the person instead of on what to say.`,
        },
        {
          kind: "md",
          md: md`### Two root ideas

Almost every formula here is built on one of two roots:

- **سلامة** (safety, being unharmed): سلامات، سلامتك، الحمد لله على السلامة، الله يسلمك. Used for illness, accidents, travel and any return from risk.
- **شفاء and عافية** (healing and wellbeing): الله يشفيك، الله يعافيك، أجر وعافية.

And one Islamic idea sits underneath: illness is not only a misfortune, it can **wipe away sins** (hence طهور, "a purification") and earn **reward** (hence أجر). So the wishes comfort with meaning as well as hope.

### The formulas

| When | They say | You reply | Note |
|---|---|---|---|
| You hear he is ill, or see him unwell | سلامات | الله يسلمك | The most common. Also سلامتك. |
| You hear he is in hospital | عسى ما شر؟ | ما شر إن شاء الله | Asking "nothing bad, I hope?". He then explains briefly. |
| At the bedside, or on any illness or injury | ما تشوف شر | الشر ما يجيك | "May you see no harm" / "may harm not reach you". |
| After a fever, surgery or illness | طهور إن شاء الله | إن شاء الله / الله يسلمك | From the hadith: لا بأس، طهور إن شاء الله (al-Bukhari). |
| Wishing recovery | الله يشفيك / شفاك الله | آمين، الله يعافيك | Also الله يعافيك as the wish itself. |
| Wishing reward and health | أجر وعافية | آمين، الله يعافيك | Reward for the patience, health for the body. |
| He has recovered or is discharged | الحمد لله على السلامة | الله يسلمك | Also said on any return: travel, a hard exam, an accident survived. |
| To a relative of the patient | ما يشوف شر، الله يشفيه | آمين، الله يسلمك | Third person. Also: سلامته. |

### The two Prophetic prayers for the sick

| Prayer | Source | When |
|---|---|---|
| اللهم رب الناس، أذهب البأس، اشفه وأنت الشافي، لا شفاء إلا شفاؤك، شفاءً لا يغادر سقماً | al-Bukhari and Muslim | At the bedside, quietly, often with the right hand on the patient if he is close family |
| أسأل الله العظيم رب العرش العظيم أن يشفيك (seven times) | Abu Dawud, al-Tirmidhi | At the bedside or as a message |

You do not need to recite them aloud at every visit. Saying الله يشفيك with sincerity is enough; the prayers are there when the moment is serious or the patient is an elder.`,
        },
        {
          kind: "flow",
          title: "A hospital visit, start to finish",
          steps: [
            { label: "Ask first", detail: "Call or message a close relative: is he receiving visitors? when?" },
            { label: "Arrive", detail: "السلام عليكم softly; phone on silent" },
            { label: "Greet him", detail: "سلامات، ما تشوف شر. Hand on his shoulder or a handshake if he can" },
            { label: "Short talk", detail: "How he feels, in his words; light, positive topics" },
            { label: "Pray", detail: "الله يشفيك، طهور إن شاء الله, or the Prophetic prayer" },
            { label: "Leave early", detail: "10 to 20 minutes; ما تشوف شر again on the way out" },
          ],
          caption: "Let the patient and his family set the length. If he is tired, leave sooner.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: illness and travel pairs",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Illness, recovery and travel",
            pairs: [
              { say: "سلامات", reply: "الله يسلمك", note: "The everyday wish on hearing you are ill." },
              { say: "سلامتك", reply: "الله يسلمك", note: "Same meaning. Also the host's reply to تامرون على شي؟, a different use." },
              { say: "عسى ما شر؟", reply: "ما شر إن شاء الله", note: "Then a one-line explanation. Do not give a medical lecture." },
              { say: "ما تشوف شر", reply: "الشر ما يجيك", note: "The fixed pair. Learn it as one unit." },
              { say: "طهور إن شاء الله", reply: "إن شاء الله", note: "From the hadith لا بأس، طهور إن شاء الله. Also reply الله يسلمك." },
              { say: "الله يشفيك", reply: "آمين، الله يعافيك", note: "Also شفاك الله. Reply with آمين first." },
              { say: "أجر وعافية", reply: "آمين، الله يعافيك", note: "Wishing reward for the illness and health after it." },
              { say: "الحمد لله على السلامة", reply: "الله يسلمك", note: "After recovery, a discharge, or a return from travel." },
              { say: "ما يشوف شر، الله يشفيه", reply: "آمين، الله يسلمك", note: "Said to you about your sick father or relative." },
              { say: "في أمان الله", reply: "الله يحفظك", note: "Seeing someone off. Also في حفظ الله." },
              { say: "توصل بالسلامة", reply: "الله يسلمك", note: "To someone leaving on a trip or a long drive." },
              { say: "الحمد لله على السلامة، نورت الديرة", reply: "الله يسلمك، النور نورك", note: "Welcoming someone back to Kuwait. الديرة = the country, home." },
            ],
          },
          caption: "Drill both sides: you are the patient for one round, the visitor for the next.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one visit apart: your father's friend after heart surgery",
          given: md`بو فيصل, a close friend of your father in his late sixties, had a heart procedure two days ago and is in a private room. Your father cannot go this evening and asks you to visit on behalf of the family. His son فيصل, about your age, is with him.`,
          steps: [
            { md: md`**Ask first.** Message فيصل: السلام عليكم، سلامات على الوالد، ما يشوف شر. أبي أمر عليه اليوم إذا يناسبكم، أي وقت زين؟ He replies with a time. You do not just turn up at an ICU or a recovering cardiac patient.` },
            { md: md`**What to bring.** Something small that the family can share or keep (sweets, chocolates or flowers, depending on what the family does; some hospital wards restrict flowers). Not food for the patient unless the family asks.` },
            { md: md`**Arrive.** Knock, السلام عليكم softly. Greet فيصل first at the door if he meets you, then go to his father.` },
            { md: md`**At the bed.** Do not make him sit up. Take his hand gently or put your hand on his shoulder: سلامات يا عمي، ما تشوف شر. He replies: الشر ما يجيك، هلا فيك. Then: الوالد يسلم عليك وايد، ودّه يجي بس ما قدر، إن شاء الله يمرك باجر. (This carries your father's greeting and explains his absence.)` },
            { md: md`**Short conversation.** Let him tell you how he feels if he wants to. Do not ask about test results or say that someone you know had the same thing and it went badly. Talk briefly about something light: the family, the weather, the diwaniya.` },
            { md: md`**Pray.** Before leaving: طهور إن شاء الله، أسأل الله العظيم رب العرش العظيم أن يشفيك. He replies: آمين، جزاك الله خير، ما قصرت.` },
            { md: md`**Leave after about 15 minutes.** Reply to ما قصرت: ما سويت شي يا عمي، واجبك. To فيصل at the door: إذا تبون أي شي أنا موجود. This last line is الفزعة: a real offer, so mean it.` },
          ],
          result: md`You asked first, brought your father's greeting, used three short formulas, prayed for him, offered help to the son and left before he tired. That is a visit he and your father will both remember.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: wards, offices and messages",
      blocks: [
        {
          kind: "md",
          md: md`### Why the visit matters

**عيادة المريض** (visiting the sick) is a recommended act in Islam: a hadith in Muslim says the one who visits a sick Muslim remains in the "harvest of Paradise" (خرفة الجنة) until he returns. In Kuwait it is also صلة الرحم and الوفاء: people remember who came. If you truly cannot go, call: a phone call to the patient (if he is well enough) or to his son is the next best thing; a WhatsApp message is the minimum.

| Channel | What to say |
|---|---|
| Visit | سلامات، ما تشوف شر، طهور إن شاء الله |
| Phone call to the patient | سلامات يا بو فلان، ما تشوف شر، الله يشفيك. Keep it to two minutes. |
| Message to the son | سلامات على الوالد، ما يشوف شر، الله يشفيه ويعافيه |
| Colleague back at work | الحمد لله على السلامة، طهور إن شاء الله |
| Family WhatsApp group | ما يشوف شر، الله يشفيه ويعافيه |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong at the bedside",
          md: md`- **Too long.** A patient will not ask you to leave. Fifteen minutes is generous; leave sooner if he is tired or other visitors arrive.
- **The interrogation.** "What did the doctor say exactly? What was the reading?" belongs to his family, not to visitors.
- **The bad story.** "My uncle had the same thing and..." is the worst thing you can say. Say nothing about other cases.
- **The phone.** Silent, in the pocket, no photos of the patient.
- **Visiting a woman.** Men do not visit a woman patient who is not a close relative alone; send wishes through her husband, son or your mother.
- **Getting the reply wrong when you are ill.** When people say ما تشوف شر to you, the reply is الشر ما يجيك, not شكرا.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with your family",
          md: md`- **الله يقومك بالسلامة** ("may God raise you up in safety") is heard in Gulf speech for a patient, especially before or after surgery. Usage varies; if your elders use it, use it.
- **What to bring.** Families differ: some expect sweets or flowers, others prefer you bring nothing. Ask your mother what is usual in your family.
- **Visiting after discharge.** Many families receive visitors at home after an operation, sometimes for a few days; ask the son when the family is receiving.`,
        },
        {
          kind: "checklist",
          title: "Before a sick visit",
          items: [
            "I have asked a relative whether and when he is receiving visitors.",
            "I know his kunya and what he had, in one line, from the family.",
            "My lines are ready: سلامات، ما تشوف شر، طهور إن شاء الله، الله يشفيك.",
            "I will bring any greeting my father or family asked me to carry.",
            "I will stay 10 to 20 minutes at most.",
            "I will offer real help to the family on the way out.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj05-l02-p1",
            type: "short",
            prompt: md`Your section head at the ministry, بو ناصر, is back at work after a week off for a minor operation. Then, that afternoon, you hear that your mother's uncle has been admitted to hospital, and you cannot visit until Thursday. Write: (1) what you say to بو ناصر when you see him in the morning, with his reply and yours; (2) the message you send to your mother's cousin (the patient's son) today.`,
            rubric: [
              "Greets بو ناصر with الحمد لله على السلامة and a wish such as طهور إن شاء الله or الله يعافيك, using his kunya.",
              "Replies correctly to his reply (for example answers ما قصرت or الله يسلمك naturally; if he says nothing more, closes with a short wish).",
              "Message to the son uses the third person correctly: ما يشوف شر، الله يشفيه or سلامات على الوالد.",
              "Says honestly that he will visit on Thursday, or asks when the family is receiving visitors, rather than promising vaguely.",
              "Offers concrete help (الفزعة) and keeps the message short; no questions about diagnosis or test results.",
            ],
            modelAnswer: md`**(1) بو ناصر, in the corridor**
- Me: صباح الخير بو ناصر، الحمد لله على السلامة، طهور إن شاء الله.
- بو ناصر: الله يسلمك، جزاك الله خير.
- Me: وإياك، الله يعافيك. إذا تحتاج شي في الشغل هالأسبوع قول لي.

**(2) WhatsApp to the patient's son**
"السلام عليكم، سلامات على الوالد، ما يشوف شر، الله يشفيه ويعافيه. إن شاء الله أمر عليه يوم الخميس إذا يناسبكم. إذا تحتاجون أي شي أنا موجود."`,
            explanation: md`الحمد لله على السلامة is the return formula; طهور adds the religious comfort. For the relative, use the third person (يشوف، يشفيه). A dated visit is better than "I will come soon", and an offer of help is الفزعة in practice.`,
            concepts: ["rj05.illness-formulas", "rj05.sick-visit"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj05-r1", "rj05-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj05-l02-q1",
      type: "mcq",
      prompt: md`A visitor says ما تشوف شر to you in hospital. What is the fixed reply?`,
      options: ["تسلم", "الشر ما يجيك", "العفو", "وإياك"],
      answer: 1,
      explanation: md`ما تشوف شر and الشر ما يجيك are a fixed pair: "may you see no harm" and "may harm not reach you".`,
      concepts: ["rj05.illness-formulas"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj05-l02-q2",
      type: "mcq",
      prompt: md`طهور إن شاء الله comes from a hadith. What does it mean?`,
      options: [
        "May you be clean after your shower",
        "May the illness be a purification from sins, if God wills",
        "May you be discharged soon",
        "May God reward your family",
      ],
      answer: 1,
      explanation: md`From the Prophet's words to a sick man, لا بأس، طهور إن شاء الله (al-Bukhari): the illness is a purification.`,
      concepts: ["rj05.illness-formulas"],
      difficulty: 1,
    },
    {
      id: "rj05-l02-q3",
      type: "decision",
      prompt: md`Your colleague tells you his father was admitted to hospital last night. Best response?`,
      options: [
        { text: "عسى ما شر؟ ما يشوف شر، الله يشفيه. Then listen, and offer help.", score: 1, feedback: "The right formulas in the third person, then attention and an offer." },
        { text: "سلامات. What did the doctors say exactly?", score: 0.4, feedback: "Good start, but pressing for medical details is intrusive." },
        { text: "Oh no. My grandfather was admitted for the same thing and did not come out.", score: 0, feedback: "Never tell bad stories about other cases to a worried family." },
      ],
      explanation: md`Wish safety for the patient in the third person, let the son say what he wants to, and offer help.`,
      concepts: ["rj05.illness-formulas", "rj05.sick-visit"],
      difficulty: 2,
    },
    {
      id: "rj05-l02-q4",
      type: "multi",
      prompt: "Which are good practice when visiting a sick elder in hospital? (Select all that apply.)",
      options: [
        "Asking a family member first when he is receiving visitors",
        "Staying about 10 to 20 minutes",
        "Asking for his latest test results",
        "Praying for him, for example أسأل الله العظيم رب العرش العظيم أن يشفيك",
        "Offering help to the family as you leave",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`Test results are the family's business. The rest is the shape of a good visit.`,
      concepts: ["rj05.sick-visit"],
      difficulty: 1,
    },
    {
      id: "rj05-l02-q5",
      type: "decision",
      prompt: md`Your cousin returns from a year of study in London. At the family lunch he greets you. What do you say?`,
      options: [
        { text: "الحمد لله على السلامة، نورت الديرة", score: 1, feedback: "The return formula and a warm welcome home. He replies الله يسلمك، النور نورك." },
        { text: "Welcome back!", score: 0.2, feedback: "Friendly, but an elder watching hears that you lack the formula." },
        { text: "مبروك", score: 0.3, feedback: "Only if he graduated. For a return, the formula is الحمد لله على السلامة." },
      ],
      explanation: md`Any return from travel is greeted with الحمد لله على السلامة; the reply is الله يسلمك.`,
      concepts: ["rj05.travel-pairs"],
      difficulty: 1,
    },
    {
      id: "rj05-l02-q6",
      type: "order",
      prompt: "Order the steps of a hospital visit.",
      items: ["Ask the family when he receives visitors", "السلام عليكم softly as you enter", "سلامات، ما تشوف شر at the bed", "Short, light conversation", "A prayer for his recovery", "Leave within about 15 minutes"],
      explanation: md`Ask, enter softly, wish safety, keep it light, pray, leave before he tires.`,
      concepts: ["rj05.sick-visit"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj05-l02-f1", front: "سلامات", back: "الله يسلمك", concepts: ["rj05.illness-formulas"] },
    { id: "rj05-l02-f2", front: "ما تشوف شر", back: "الشر ما يجيك", concepts: ["rj05.illness-formulas"] },
    { id: "rj05-l02-f3", front: "طهور إن شاء الله", back: "إن شاء الله (or الله يسلمك). From the hadith لا بأس، طهور إن شاء الله (al-Bukhari).", concepts: ["rj05.illness-formulas"] },
    { id: "rj05-l02-f4", front: "الله يشفيك", back: "آمين، الله يعافيك", concepts: ["rj05.illness-formulas"] },
    { id: "rj05-l02-f5", front: "أجر وعافية", back: "آمين، الله يعافيك", concepts: ["rj05.illness-formulas"] },
    { id: "rj05-l02-f6", front: "عسى ما شر؟", back: "ما شر إن شاء الله, then one line of explanation.", concepts: ["rj05.illness-formulas"] },
    { id: "rj05-l02-f7", front: "The seven-times prayer for the sick", back: "أسأل الله العظيم رب العرش العظيم أن يشفيك (Abu Dawud, al-Tirmidhi)", concepts: ["rj05.sick-visit"] },
    { id: "rj05-l02-f8", front: "اللهم رب الناس، أذهب البأس...", back: "...اشفه وأنت الشافي، لا شفاء إلا شفاؤك، شفاءً لا يغادر سقماً (al-Bukhari, Muslim)", concepts: ["rj05.sick-visit"] },
    { id: "rj05-l02-f9", front: "الحمد لله على السلامة", back: "الله يسلمك. After recovery or any return from travel.", concepts: ["rj05.travel-pairs"] },
    { id: "rj05-l02-f10", front: "في أمان الله / توصل بالسلامة", back: "الله يحفظك / الله يسلمك", concepts: ["rj05.travel-pairs"] },
    { id: "rj05-l02-f11", front: "How long is a hospital visit?", back: "10 to 20 minutes; less if he is tired. Ask the family first.", concepts: ["rj05.sick-visit"] },
  ],
};

export default lesson;
