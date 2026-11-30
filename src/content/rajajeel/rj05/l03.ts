import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj05-l03",
  title: "Condolences and the عزاء: what to say, how to sit, when to leave",
  summary:
    "The عزاء is the occasion where getting it right matters most and the words are most fixed: إنا لله وإنا إليه راجعون on hearing the news; عظم الله أجركم، أحسن الله عزاكم، غفر الله لميتكم to the family; and their replies أجرنا وأجركم and شكر الله سعيكم. Learn the formulas exactly, how a Kuwaiti men's عزاء runs, how long to stay, what never to say, and how to offer condolences by phone or message.",
  minutes: 45,
  objectives: [
    "You can say the condolence formulas exactly and reply correctly when you are among the bereaved.",
    "You can walk into a men's عزاء, go down the family line, sit, and leave in the correct way.",
    "You can avoid the things that offend at a عزاء (questions, jokes, phones, foreign formulas said wrongly).",
    "You can write a correct condolence message when you cannot attend.",
  ],
  concepts: [
    { id: "rj05.condolence-formulas", name: "Condolence formulas and replies", description: "عظم الله أجركم (reply أجرنا وأجركم or عظم الله أجرنا وأجركم), أحسن الله عزاكم (reply شكر الله سعيك), غفر الله لميتكم (reply آمين); often combined as عظم الله أجركم وأحسن عزاكم وغفر لميتكم, answered شكر الله سعيكم.", competency: "rj-occasions", related: ["rj05.azza-conduct"] },
    { id: "rj05.azza-conduct", name: "Conduct at the عزاء", description: "Enter quietly, greet softly, go down the line of the family men with the formula, sit briefly (often 10 to 20 minutes) without phones or laughter, and leave quietly; follow the family's announced times and place.", competency: "rj-occasions", related: ["rj05.condolence-formulas"] },
    { id: "rj05.istirja", name: "Istirja (إنا لله وإنا إليه راجعون)", description: "The Qur'anic words (al-Baqarah 2:156) said on hearing of a death or any loss: we belong to God and to Him we return.", competency: "rj-occasions", related: ["rj05.condolence-formulas"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The formulas, word for word",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Of all the occasions, the عزاء is the one people never forget. A family remembers who came on the first day, who called, and who said nothing. It is also the occasion where improvising is most dangerous: a wrong word, a laugh or a long question can hurt. The formulas are fixed, short and religious, so once you have them exactly, you can go to any عزاء, of a relative, a colleague's father or a minister's brother, with confidence.`,
        },
        {
          kind: "md",
          md: md`### What the words mean

The Kuwaiti condolence formulas do not say "I am sorry". They speak of **reward** (أجر) for the patience of the bereaved, of a **good consolation** (عزاء), and of **forgiveness** for the dead. The reply returns the reward to the visitor ("our reward and yours") or thanks God for his effort in coming (شكر الله سعيك). That is why they comfort: they turn the loss towards God and towards reward.

| When | They say | You reply | Note |
|---|---|---|---|
| You hear of a death | إنا لله وإنا إليه راجعون | (Said by everyone) | Qur'an, al-Baqarah 2:156. Then: الله يرحمه (or يرحمها). |
| To each man of the family | عظم الله أجركم | أجرنا وأجركم | The core formula. Also: عظم الله أجرنا وأجركم. |
| To each man of the family | أحسن الله عزاكم | شكر الله سعيك | "May God make your consolation good". |
| To each man of the family | غفر الله لميتكم | آمين | Also: الله يرحمه. |
| The combined form (very common) | عظم الله أجركم وأحسن عزاكم وغفر لميتكم | شكر الله سعيكم | Use the singular سعيك to one man, سعيكم to several. |
| Someone says of the dead | الله يرحمه | آمين | Some add الله يرحم موتانا وموتاكم; follow what you hear. |
| Wishing patience | الله يصبركم | آمين | Also الله يصبر قلوبكم. |
| The Prophetic consolation (formal, or in a message) | إن لله ما أخذ وله ما أعطى، وكل شيء عنده بأجل مسمى، فلتصبر ولتحتسب | آمين، جزاك الله خير | al-Bukhari and Muslim. Address the man in the masculine: فاصبر واحتسب. |

**If you are the bereaved:** to every visitor, reply شكر الله سعيك or أجرنا وأجركم, with a handshake. You do not need to say more. To a close friend, جزاك الله خير، ما قصرت is natural after the formula.`,
        },
        {
          kind: "flow",
          title: "A men's عزاء, step by step",
          steps: [
            { label: "Check the announcement", detail: "Place, men's hours, number of days" },
            { label: "Enter quietly", detail: "السلام عليكم in a low voice; phone on silent" },
            { label: "The family line", detail: "Shake each man's hand: عظم الله أجركم" },
            { label: "Sit", detail: "Where there is space; coffee if offered; quiet talk only" },
            { label: "Stay briefly", detail: "Often 10 to 20 minutes; longer if you are close family" },
            { label: "Leave quietly", detail: "Repeat the formula to the nearest family man; no loud goodbyes" },
          ],
          caption: "At the cemetery after the burial, the family men often stand in a line; the same formula is said down the line.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where practice varies: confirm with an older relative",
          md: md`- **Days and hours.** Three days of عزاء is the common custom, and the family announces the place and the separate men's and women's times (in newspapers, on social media, by WhatsApp). Some families hold it for fewer days or ask for condolences by phone only. Always follow the announcement.
- **Reading الفاتحة.** In some gatherings visitors raise their hands and recite al-Fatiha silently on sitting down; others regard this as an innovation and do not do it. Follow what the room does; do not start it yourself.
- **Shia families.** Kuwait's Shia community often holds the عزاء in a حسينية or a family hall with a recitation (مجلس). The core formulas such as عظم الله أجوركم (plural أجوركم is common) are shared, but details of conduct and timing differ. Ask a friend from the community or follow the family.
- **Sitting or standing family.** In some عزاء the family stand at the entrance in a line; in others they sit in the صدر and visitors go to them. Do what the man in front of you does.
- **البقية في حياتك** is common in Egypt and the Levant and is less typical in Kuwait; some also object to its meaning. Use the Kuwaiti formulas above.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the condolence pairs",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Condolences: say it exactly",
            pairs: [
              { say: "عظم الله أجركم", reply: "أجرنا وأجركم", note: "The core pair. Also reply: عظم الله أجرنا وأجركم." },
              { say: "أحسن الله عزاكم", reply: "شكر الله سعيك", note: "سعيكم if speaking to several visitors." },
              { say: "غفر الله لميتكم", reply: "آمين", note: "Often said after عظم الله أجركم." },
              { say: "عظم الله أجركم وأحسن عزاكم وغفر لميتكم", reply: "شكر الله سعيكم", note: "The full combined form; very common in Kuwait." },
              { say: "إنا لله وإنا إليه راجعون", reply: "إنا لله وإنا إليه راجعون، الله يرحمه", note: "On hearing the news. Use يرحمها for a woman." },
              { say: "الله يرحمه", reply: "آمين", note: "Some add: الله يرحم موتانا وموتاكم." },
              { say: "الله يصبركم", reply: "آمين", note: "Also: الله يصبر قلوبكم." },
              { say: "فاصبر واحتسب", reply: "الحمد لله، آمين", note: "From the Prophetic consolation (al-Bukhari, Muslim)." },
              { say: "عظم الله أجوركم", reply: "أجرنا وأجركم", note: "Plural of أجر; common in Shia usage and heard more widely." },
              { say: "ما قصرت، جزاك الله خير", reply: "واجبنا، الله يرحمه", note: "The family thanking you for coming. Deflect and pray for the dead." },
            ],
          },
          caption: "Say each formula slowly and completely. At a عزاء, saying it exactly matters more than saying it fast.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one عزاء apart: your colleague's father",
          given: md`Your colleague عبدالعزيز's father died this morning. The announcement in the ministry WhatsApp group says: burial after the عصر prayer; men's عزاء at the family diwaniya, from after المغرب until 9 pm, for three days. You did not know his father. You go on the first evening with two colleagues.`,
          steps: [
            { md: md`**On hearing the news (in the group).** إنا لله وإنا إليه راجعون، عظم الله أجرك يا عبدالعزيز وغفر لوالدك. Keep it to one message, with no emojis.` },
            { md: md`**Dress and arrival.** Ordinary دشداشة; nothing flashy. Arrive within the announced hours. Park sensibly: many visitors are coming.` },
            { md: md`**Enter.** A low السلام عليكم. The family men are standing in a line near the door: عبدالعزيز, his brothers, his uncles.` },
            { md: md`**Down the line.** To each man, a handshake and: عظم الله أجركم. To عبدالعزيز, whom you know: عظم الله أجرك وأحسن عزاك وغفر لميتك. He replies: شكر الله سعيك. You do not ask how it happened.` },
            { md: md`**Sit.** Take a free seat. If coffee is offered, take one cup with the right hand and shake it when you have had enough. Talk only in a low voice, briefly, with the men beside you. If Qur'an is playing, listen.` },
            { md: md`**After about 15 minutes, leave.** Stand quietly. On the way out, to the nearest family man or to عبدالعزيز: عظم الله أجركم. He replies: أجرنا وأجركم، شكر الله سعيك. No تامرون على شي؟ and no loud goodbyes.` },
            { md: md`**The next days.** When عبدالعزيز returns to work: عظم الله أجرك again, quietly, and الله يرحمه. Then treat him normally; offer to cover a task if he needs time.` },
          ],
          result: md`One formula, said to every man in the line, a brief and silent sit, a quiet exit. You did not need to have known the deceased: your presence was the message.`,
        },
        { kind: "scenario", scenario: "rj05-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: what not to say, and condolences from a distance",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What never to do at a عزاء",
          md: md`- **Asking how he died** in detail, or whether it was expected. If the family wants to tell you, they will.
- **Laughing, joking, loud talk**, or reunion greetings like هلا والله وينك يا رجال across the room. Greet acquaintances with a nod and a quiet word.
- **Business, politics or the ministry** at a عزاء. Not even "while I have you here".
- **The phone**: no calls, no scrolling, no photos.
- **Translated formulas.** "I am sorry for your loss" in Arabic (آسف على خسارتك) is not used; say عظم الله أجركم.
- **Staying too long** if you are not close family, or leaving without the formula.
- **Comparing losses** or saying "at least he lived long". Stay with the formulas.`,
        },
        {
          kind: "md",
          md: md`### When you cannot attend

A call to the closest man of the family, or a message, is acceptable when you are abroad, ill, or the family asked for phone condolences. Use the full formula:

| Channel | What to say |
|---|---|
| Phone call | السلام عليكم، عظم الله أجركم وأحسن عزاكم وغفر لميتكم. Then one line: اعذرني ما قدرت أحضر، أنا برا الكويت. Keep it short. |
| WhatsApp to the son | إنا لله وإنا إليه راجعون. عظم الله أجركم وأحسن عزاكم وغفر لميتكم، الله يرحمه ويسكنه فسيح جناته. |
| Reply you will receive | شكر الله سعيك / جزاك الله خير / أجرنا وأجركم |
| Later, in person | عظم الله أجرك, when you first see him after the عزاء |

### The family's side: food and help

The hadith in Abu Dawud and al-Tirmidhi, اصنعوا لآل جعفر طعاماً ("make food for the family of Ja'far, for what has occupied them"), is behind the custom of relatives and neighbours sending food to the bereaved family. If it is your relative's عزاء, ask what is needed: serving coffee, parking, organising chairs. This is الفزعة at its most important.`,
        },
        {
          kind: "checklist",
          title: "Before you go to a عزاء",
          items: [
            "I have read the announcement: place, men's hours, number of days.",
            "I know the deceased's name and who the closest men of the family are.",
            "My formula is ready and exact: عظم الله أجركم وأحسن عزاكم وغفر لميتكم.",
            "Phone on silent before I get out of the car.",
            "I will not ask how it happened.",
            "I will stay briefly and leave quietly, repeating the formula.",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a non-Muslim colleague from the Netherlands why Kuwaitis say عظم الله أجركم at a funeral instead of 'I am sorry for your loss', what the reply أجرنا وأجركم means, and why the visit is short and quiet.",
          keyPoints: [
            "The formula is a prayer that God make the family's reward great for their patience, not an expression of the visitor's feelings.",
            "Grief is placed in a religious frame: loss is borne with patience (صبر) and earns reward (أجر), and the dead are prayed for (غفر الله لميتكم).",
            "The reply returns the prayer to the visitor (our reward and yours) or thanks God for his effort (شكر الله سعيك), so both sides exchange prayers.",
            "Presence is the main message; the visit is short and quiet so the family can receive everyone over the days of the عزاء.",
            "Many people come over three days, so the formula, not a long conversation, is the unit of the visit.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj05-l03-p1",
            type: "short",
            prompt: md`The brother of the وكيل of your sector has died. The وكيل is بو محمد. You go to the men's عزاء on the second day with your director. Write what you say (a) to the family line on entering, (b) to بو محمد specifically, (c) as you leave, and (d) to بو محمد when he returns to the office a week later. Mark each line with who says it, including the replies you expect.`,
            rubric: [
              "Uses an exact condolence formula to each man in the line (عظم الله أجركم or the combined form), with no improvised or translated phrases.",
              "To بو محمد uses the formula with his kunya or a respectful address and expects the correct reply (شكر الله سعيك or أجرنا وأجركم).",
              "Lets the director go first and does not ask about the cause of death or raise work.",
              "Leaves quietly, repeating the formula to a family man; no تامرون على شي؟ or loud goodbyes.",
              "At the office a week later, repeats عظم الله أجرك or الله يرحمه briefly and returns to normal work talk only after that.",
            ],
            modelAnswer: md`**(a) Entering, behind my director, to each man in the line**
- Me: عظم الله أجركم.
- Family: أجرنا وأجركم.

**(b) To بو محمد**
- Me: عظم الله أجرك يا بو محمد، وأحسن عزاك، وغفر لميتك.
- بو محمد: شكر الله سعيك.
- Me: الله يرحمه ويصبركم.
- بو محمد: آمين.

(Then I sit near my director, coffee if offered, no phone, and I say nothing about how it happened or about work.)

**(c) Leaving, after my director stands**
- Me (to the nearest family man): عظم الله أجركم.
- Family: شكر الله سعيكم.

**(d) Office, a week later**
- Me: عظم الله أجرك يا بو محمد، الله يرحمه.
- بو محمد: أجرنا وأجركم.
(Only then, if needed, a work matter, and briefly.)`,
            explanation: md`The formula is the whole message at each step. Following the director's lead respects rank (rj07). The repetition on his return is expected and closes the occasion before normal work resumes.`,
            concepts: ["rj05.condolence-formulas", "rj05.azza-conduct"],
            difficulty: 3,
          },
        },
        { kind: "sources", refs: ["rj05-r1", "rj05-r2", "rj05-r4"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj05-s1",
      title: "The condolence visit",
      dayInLife: true,
      context: md`Your mother's cousin, an older man you saw at family occasions, has died. The men's عزاء is at his family diwaniya this evening. You go alone after work.`,
      start: "a",
      concepts: ["rj05.condolence-formulas", "rj05.azza-conduct"],
      nodes: {
        a: {
          md: md`You reach the door. Inside, the sons and brothers of the deceased are standing in a line. A friend of yours from university is sitting nearby and waves.`,
          choices: [
            { text: "A quiet السلام عليكم, then go straight to the family line; nod to your friend.", score: 10, feedback: "Right. The family comes first; friends get a nod.", next: "b" },
            { text: "Go to your friend first: هلا والله، وينك يا رجال!", score: 1, feedback: "A reunion greeting at a عزاء, before the family, is exactly what people notice.", next: "b" },
            { text: "Sit down near your friend and greet the family later.", score: 2, feedback: "The family line is the purpose of the visit. Greet them first.", next: "b" },
          ],
        },
        b: {
          md: md`You reach the eldest son, whom you barely know. What do you say?`,
          choices: [
            { text: "عظم الله أجركم وأحسن عزاكم وغفر لميتكم", score: 10, feedback: "The full formula. He replies شكر الله سعيك.", next: "c" },
            { text: "الله يرحمه. شلون صار؟ كان مريض؟", score: 2, feedback: "The prayer is good; the questions are not. Never ask how it happened.", next: "c" },
            { text: "البقية في حياتك", score: 5, feedback: "Understood, but not the Kuwaiti formula, and some object to its meaning. Use عظم الله أجركم.", next: "c" },
          ],
        },
        c: {
          md: md`He replies شكر الله سعيك and you continue down the line. You sit. A man next to you begins talking loudly about a land deal and asks your opinion.`,
          choices: [
            { text: "Answer briefly and quietly, and steer back to silence: الله يرحمه، كان رجال طيب.", score: 9, feedback: "Polite to the man, respectful of the place.", next: "d" },
            { text: "Join the conversation enthusiastically: you have views on land prices.", score: 1, feedback: "Business talk at a عزاء reflects on you as well as him.", next: "d" },
            { text: "Ignore him completely and look at your phone.", score: 3, feedback: "Avoiding the topic is right; the phone is not.", next: "d" },
          ],
        },
        d: {
          md: md`Fifteen minutes have passed. More visitors are arriving and seats are short.`,
          choices: [
            { text: "Stand, go to the nearest son: عظم الله أجركم. He replies أجرنا وأجركم. Leave quietly.", score: 10, feedback: "Brief, with the formula, freeing a seat for the next visitor." },
            { text: "Stand and say loudly to the room: تامرون على شي؟ في أمان الله.", score: 2, feedback: "The diwaniya leaving phrases are out of place at a عزاء. Leave with the condolence formula." },
            { text: "Stay another hour to show how much you care.", score: 4, feedback: "Close family may stay long; for you, a short visit is the respect, and seats are needed." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj05-l03-q1",
      type: "mcq",
      prompt: md`You say عظم الله أجركم to a man of the bereaved family. What is the most common reply?`,
      options: ["الله يسلمك", "أجرنا وأجركم", "الله يبارك فيك", "وعليكم السلام"],
      answer: 1,
      explanation: md`أجرنا وأجركم ("our reward and yours"), or the longer عظم الله أجرنا وأجركم. شكر الله سعيك is also common.`,
      concepts: ["rj05.condolence-formulas"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj05-l03-q2",
      type: "mcq",
      prompt: md`What does شكر الله سعيك mean, and who says it?`,
      options: [
        "The visitor thanks the family for the coffee",
        "The bereaved family: may God reward your effort in coming",
        "The visitor: may God accept your fasting",
        "The imam after the funeral prayer",
      ],
      answer: 1,
      explanation: md`It is the family's reply to condolences: "may God be grateful for (reward) your effort".`,
      concepts: ["rj05.condolence-formulas"],
      difficulty: 1,
    },
    {
      id: "rj05-l03-q3",
      type: "multi",
      prompt: "Which are wrong at a men's عزاء in Kuwait? (Select all that apply.)",
      options: [
        "Asking the son how his father died",
        "Shaking hands with each man in the family line with عظم الله أجركم",
        "Leaving with تامرون على شي؟ في أمان الله said loudly",
        "Taking a cup of coffee if offered",
        "Discussing a ministry tender with the man beside you",
      ],
      answer: [0, 2, 4],
      explanation: md`Questions about the death, diwaniya-style loud goodbyes and business talk are out of place. The line with the formula and accepting coffee are normal.`,
      concepts: ["rj05.azza-conduct"],
      difficulty: 2,
    },
    {
      id: "rj05-l03-q4",
      type: "mcq",
      prompt: md`Where does إنا لله وإنا إليه راجعون come from?`,
      options: ["A hadith in Muslim", "The Qur'an, al-Baqarah 2:156", "A Kuwaiti proverb", "The funeral prayer only"],
      answer: 1,
      explanation: md`It is Qur'anic (al-Baqarah 2:156), said by those who are patient when a loss strikes them.`,
      concepts: ["rj05.istirja"],
      difficulty: 1,
    },
    {
      id: "rj05-l03-q5",
      type: "decision",
      prompt: md`You are abroad when your friend's mother dies and cannot attend. What do you do?`,
      options: [
        { text: "Call him (or message if a call is not possible) with the full formula, and see him when you return with عظم الله أجرك.", score: 1, feedback: "Right: the full formula at a distance, and again in person." },
        { text: "Send a heart emoji in the group.", score: 0, feedback: "An emoji is not a condolence." },
        { text: "Wait until you return to say anything, so you can do it in person.", score: 0.3, feedback: "Silence during the days of the عزاء is noticed. Call or message now." },
      ],
      explanation: md`Phone or written condolences with the full formula are accepted when you cannot attend.`,
      concepts: ["rj05.condolence-formulas", "rj05.azza-conduct"],
      difficulty: 1,
    },
    {
      id: "rj05-l03-q6",
      type: "order",
      prompt: "Order a visit to a men's عزاء.",
      items: ["Read the announced place and hours", "A low السلام عليكم on entering", "عظم الله أجركم to each man in the line", "Sit briefly and quietly", "Repeat the formula to a family man as you leave"],
      explanation: md`Check the announcement, enter softly, go down the line, sit briefly, leave with the formula.`,
      concepts: ["rj05.azza-conduct"],
      difficulty: 1,
    },
    {
      id: "rj05-l03-q7",
      type: "decision",
      prompt: md`At your own grandfather's عزاء, a man you do not know says to you: أحسن الله عزاكم. Your reply?`,
      options: [
        { text: "شكر الله سعيك", score: 1, feedback: "The standard reply of the bereaved." },
        { text: "الله يسلمك", score: 0.3, feedback: "That answers safety wishes, not condolences." },
        { text: "هلا والله، تفضل", score: 0.1, feedback: "Welcome words, not a reply to a condolence." },
      ],
      explanation: md`When you are among the family, every condolence gets شكر الله سعيك or أجرنا وأجركم.`,
      concepts: ["rj05.condolence-formulas"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj05-l03-f1", front: "عظم الله أجركم", back: "أجرنا وأجركم (or عظم الله أجرنا وأجركم)", concepts: ["rj05.condolence-formulas"] },
    { id: "rj05-l03-f2", front: "أحسن الله عزاكم", back: "شكر الله سعيك", concepts: ["rj05.condolence-formulas"] },
    { id: "rj05-l03-f3", front: "غفر الله لميتكم", back: "آمين", concepts: ["rj05.condolence-formulas"] },
    { id: "rj05-l03-f4", front: "The full combined condolence", back: "عظم الله أجركم وأحسن عزاكم وغفر لميتكم. Reply: شكر الله سعيكم.", concepts: ["rj05.condolence-formulas"] },
    { id: "rj05-l03-f5", front: "On hearing of a death", back: "إنا لله وإنا إليه راجعون (al-Baqarah 2:156), then الله يرحمه / يرحمها.", concepts: ["rj05.istirja"] },
    { id: "rj05-l03-f6", front: "The Prophetic consolation", back: "إن لله ما أخذ وله ما أعطى، وكل شيء عنده بأجل مسمى، فلتصبر ولتحتسب (al-Bukhari, Muslim)", concepts: ["rj05.condolence-formulas"] },
    { id: "rj05-l03-f7", front: "How long at a عزاء (not close family)?", back: "Often 10 to 20 minutes. Leave quietly with the formula.", concepts: ["rj05.azza-conduct"] },
    { id: "rj05-l03-f8", front: "The one question never to ask", back: "How he died.", concepts: ["rj05.azza-conduct"] },
    { id: "rj05-l03-f9", front: "Leaving a عزاء", back: "Not تامرون على شي؟ Say عظم الله أجركم to a family man and leave quietly.", concepts: ["rj05.azza-conduct"] },
    { id: "rj05-l03-f10", front: "اصنعوا لآل جعفر طعاماً", back: "Hadith (Abu Dawud, al-Tirmidhi) behind sending food to a bereaved family.", concepts: ["rj05.azza-conduct"] },
  ],
};

export default lesson;
