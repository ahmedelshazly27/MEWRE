import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj04-l03",
  title: "Arabic coffee: the dallah, the finjan and the signals",
  summary:
    "Arabic coffee is the language of hospitality in the diwaniya. Learn what Kuwaiti coffee is, how the server pours and in what order, how you receive it with the right hand, how many cups to take, and the one gesture every man must know: shaking the cup to say you have had enough. Then learn to pour it yourself.",
  minutes: 40,
  objectives: [
    "You can describe Kuwaiti Arabic coffee and its tools: the dallah, the finjan, cardamom, dates.",
    "You can receive, drink and return coffee correctly, and signal you have had enough by shaking the cup.",
    "You can pour coffee in your family's diwaniya: order, amount, stance and when to stop.",
    "You can explain the values behind each gesture (الكرم، احترام الكبير، serving before yourself).",
  ],
  concepts: [
    { id: "rj04.coffee", name: "Kuwaiti Arabic coffee", description: "Lightly roasted coffee boiled with cardamom (often with saffron, sometimes other spices), served unsweetened from a dallah or flask in small handleless cups, usually with dates.", competency: "rj-majlis", related: ["rj04.receiving", "rj04.serving"] },
    { id: "rj04.receiving", name: "Receiving coffee", description: "Take the cup with the right hand, drink while the server waits or comes back, and hand the cup back to him; leaving it on the floor or table while he waits is not the custom.", competency: "rj-majlis", related: ["rj04.shake"] },
    { id: "rj04.shake", name: "Shaking the cup (هز الفنجان)", description: "Gently rocking the empty cup from side to side as you hand it back means you have had enough; without it, the server pours again.", competency: "rj-majlis", related: ["rj04.receiving", "rj04.serving"] },
    { id: "rj04.serving", name: "Serving coffee", description: "The server stands, holds the dallah in the left hand and the cups in the right, starts with the guest of honour or the eldest and then goes to the right, pours a small amount, and drinks last.", competency: "rj-majlis", related: ["rj04.shake", "rj04.coffee"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What the coffee is, and what each gesture says",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Coffee is the first thing that happens to you after you sit, in a diwaniya, a ministry office or a family visit, and there is a right way to take it. Men who grew up in diwaniyas never think about it; a man who hesitates, keeps the cup too long, or gets a fourth refill he did not want stands out. And sooner or later your uncle will hand you the dallah, which is an honour to do well.`,
        },
        {
          kind: "md",
          md: md`### Kuwaiti coffee

**القهوة** in a diwaniya means Arabic coffee, not espresso. It is made from **lightly roasted** beans, ground and boiled, with **هيل** (cardamom) as the main flavour and often **زعفران** (saffron); some families add other spices. It is served **without sugar**, very hot, in small amounts. Sweetness comes from the **تمر** (dates) served with it: a date, then a sip.

- **الدلة** (plural دلال): the coffee pot with a long beak-shaped spout. In many modern diwaniyas the coffee is kept hot in a **thermos flask** and poured from that, or from a dallah filled from it.
- **الفنجان** (plural فناجين): the small handleless cup.
- **The server:** in many diwaniyas a paid server (often called القهوجي) pours; in family diwaniyas the young men of the host family often do it themselves.

Arabic coffee, and the Gulf majlis, were both inscribed by UNESCO in 2015 on its list of the Intangible Cultural Heritage of Humanity, nominated by several Gulf states. That is a fair measure of how central both are to Gulf hospitality.

### The round, from the server's side

1. **Stance.** The server **stands**, holding the dallah in his **left** hand and the cups in his **right**.
2. **Order.** He starts with the **guest of honour or the eldest**, then goes round **to the right**. The Prophet's practice of giving to the person on the right first (الأيمن فالأيمن, in al-Bukhari and Muslim) is the reason usually given; in practice many diwaniyas start with the most senior man wherever he sits, then go right.
3. **Amount.** A **small pour**, a few sips, not a full cup. In Gulf tradition a full cup is considered improper; in some old customs it was even a hint that the guest should drink and go. Little and often is the generosity.
4. **Waiting.** He waits near you while you drink, or moves on and comes back. He takes the cup back from your hand.
5. **Refill.** He pours again unless you **shake the cup**.
6. **Himself last.** A hadith in Sahih Muslim says the one who serves the people drinks last (ساقي القوم آخرهم شرباً). The server, or the young man pouring, drinks after everyone.

### The round, from your side

| Moment | What you do | What it says |
|---|---|---|
| The cup is offered | Take it with your **right** hand; تسلم | Respect; the right hand is for eating and drinking (Sahih Muslim) |
| You drink | A few sips; do not let it go cold while he waits | You value his serving |
| You want more | Hand it back **still**, without shaking | Pour again |
| You have had enough | **Shake the cup gently** side to side as you hand it back | Enough, thank you |
| You do not drink coffee | Accept one and sip, or decline with your right hand on your chest and مشكور | Accepting at least once honours the host |

### How many cups

There is no single Kuwaiti rule. **One** is the minimum courtesy, and **two or three** is normal; in a long evening among friends men drink more. Some people prefer an odd number. Bedouin tradition in Arabia gives the first cups names (often cited as الهيف، الضيف، الكيف, and a fourth, السيف): this is folklore you may hear, not a rule you will be held to in an urban Kuwaiti diwaniya.`,
        },
        {
          kind: "flow",
          title: "One cup, start to finish",
          steps: [
            { label: "Offered", detail: "Server stands before you, dallah in left hand" },
            { label: "Right hand", detail: "Take the cup: تسلم" },
            { label: "Drink", detail: "A few sips; a date first if offered" },
            { label: "Decide", detail: "Still cup = more; shaken cup = enough" },
            { label: "Return", detail: "Into his hand, not on the floor" },
          ],
          caption: "The whole exchange is silent apart from تسلم. The cup does the talking.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: coffee talk, and pouring for the room",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Coffee: what is said and what you answer",
            pairs: [
              { say: "تفضل (the server offers you a cup)", reply: "تسلم", note: "Take it with the right hand. الله يسلمك is also fine." },
              { say: "قهوة؟ (the host lifts the dallah towards you)", reply: "إي، الله يسلمك", note: "Or, if you have had enough: لا، بس، الله يسلمك, with your right hand on your chest." },
              { say: "تقهوا (the host urges everyone to have coffee)", reply: "الله يسلمك", note: "Usage varies; تفضلوا القهوة is also heard." },
              { say: "خذ تمر (a date is offered)", reply: "تسلم", note: "Take one with the right hand; a date, then coffee." },
              { say: "صب لي يا ولدي (an elder asks you to pour)", reply: "أبشر يا عمي", note: "Stand, take the dallah in the left hand, pour a small amount." },
              { say: "عطنا قهوة (the host asks you to serve the room)", reply: "أبشر", note: "Start with the guest of honour or the eldest, then to the right." },
              { say: "بس، الله يسلمك (a man shakes his cup)", reply: "بالعافية", note: "When you are pouring. Take the cup and move on." },
              { say: "قهوتكم زينة (a guest praises the coffee)", reply: "بالعافية عليك", note: "Or عليك بالعافية. Praise is answered with a blessing." },
              { say: "دايمة (a guest, after coffee in your diwaniya)", reply: "دامت أيامك", note: "Check with your family: الله يديم عزك and similar replies are also heard." },
              { say: "صحة (after you drink water)", reply: "على قلبك", note: "rj03 covers صحة and بالعافية in detail." },
              { say: "بالعافية", reply: "الله يعافيك", note: "The blessing comes back." },
            ],
          },
          caption: "Then practise the gestures with a real cup: right hand, still cup, shaken cup. Ten repetitions each.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Your uncle hands you the dallah",
          given: md`Your family's diwaniya, Thursday night. Nine men are seated: your grandfather's old friend بو عادل (about 80) in the head of the room, your uncle (the host), two of his friends in their fifties, and five younger men including you. The server has gone home. Your uncle says: عطنا قهوة يا ولدي.`,
          steps: [
            { md: md`**Answer and stand.** أبشر. Stand up, take the dallah in your **left** hand and three or four cups stacked in your **right**.` },
            { md: md`**Start with the most senior.** That is بو عادل, not your uncle: the host honours his guest by having him served first. Go to him, pour a **small** amount, hand it with your right hand.` },
            { md: md`**Wait.** Stand by him while he drinks, or serve the next man and come back. Take the cup back from his hand. If he holds it still, pour again; if he shakes it, take it and say بالعافية.` },
            { md: md`**Go to the right.** From بو عادل, continue round the room to the right (in your family, ask whether they go to the next most senior man instead). Your uncle, as host, is served in turn.` },
            { md: md`**Watch every cup.** Keep an eye on who is holding an empty cup still: that is a request for more.` },
            { md: md`**Yourself last.** When everyone is served and has had enough, pour for yourself, or sit down and let the next round wait.` },
          ],
          result: md`Done well, nobody notices, which is the point: بو عادل served first with a small cup, the room served to the right, every still cup refilled, every shaken cup taken, and you drinking last. If you spill or start in the wrong place, quietly correct it and carry on; nobody will mind a young man learning, but they will mind if he refuses or does it carelessly.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Coffee in diwaniyas, offices and homes",
      blocks: [
        {
          kind: "md",
          md: md`### The same coffee in other places

| Place | What to expect |
|---|---|
| A ministry or government office | Coffee or tea is often brought by the office's staff. Take it with the right hand and تسلم; shaking the cup applies to Arabic coffee wherever it is poured. |
| A family visit at home | The host or a son pours. Accept at least one cup; refusing coffee altogether on a home visit can sound like refusing the welcome. |
| A condolence (العزاء) | Arabic coffee is usually served, often with dates. Take one cup, shake, no conversation about the coffee. rj05 covers the عزاء. |
| A wedding or large occasion | Servers move fast. Shake clearly when you have had enough, or they will keep pouring. |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The left hand.** Taking or offering the cup with the left hand. Hold your phone, your car keys or anything else in the left.
- **The still cup handed back** by someone who did not know the signal, followed by a fourth and fifth cup he did not want.
- **Putting the cup down** on the floor or table while the server waits, so he has to bend for it.
- **Pouring a full cup** for a guest. Small pours, more often.
- **Serving yourself first**, or starting with your friends rather than the elders.
- **Refusing outright** with a wave of the hand. If you do not want coffee, use your right hand on your chest and مشكور، الله يسلمك.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`- **Pronunciation and names.** In Kuwaiti speech ج often becomes ي, so you may hear forms such as فنيان or فنجال for الفنجان; the name used for the paid server also varies. Ask what your family says.
- **Order of serving.** Strictly to the right after the first man, or by seniority round the room: families differ.
- **Replies after coffee.** دايمة and its replies (دامت أيامك and others) are heard across the Gulf, but the exact wording varies; confirm your family's.
- **The named cups** (الهيف، الضيف، الكيف، السيف) are Bedouin folklore with variant explanations; do not present them as a Kuwaiti rule.`,
        },
        { kind: "scenario", scenario: "rj04-s2" },
        {
          kind: "feynman",
          prompt: "A Dutch colleague visiting Kuwait with you asks: \"Why did the man keep refilling my tiny cup, and why did everyone wiggle theirs before giving it back? And why does the young guy pour and not the host's servant?\" Explain it simply, in English.",
          keyPoints: [
            "Arabic coffee is poured in small amounts and refilled as a sign of generosity (الكرم); a full cup is not the custom.",
            "The server keeps pouring until you signal; the signal is to shake the cup gently as you hand it back.",
            "Order and hands carry respect: the most senior man is served first, then to the right; the cup is taken and given with the right hand.",
            "Serving is an honour, not a menial task: young men of the family serve their elders and guests and drink last, which shows respect for elders.",
            "Accepting at least one cup honours the host; refusing outright can read as refusing his welcome.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj04-l03-p1",
            type: "short",
            prompt: md`Write a short guide (six to eight bullet points, English with the Arabic phrases in Arabic script) that you could send to a younger cousin before his first time pouring coffee in the family diwaniya. It must cover stance and hands, whom to serve first and in what order, how much to pour, what to do while the man drinks, how to read the cup, what to say, and when he drinks himself.`,
            rubric: [
              "Stance and hands: stand, dallah in the left hand, cups in the right, give and take with the right hand.",
              "Order: the guest of honour or eldest first, then to the right, with the family variation noted.",
              "Amount: a small pour, never a full cup.",
              "Reading the cup: a still cup handed back means pour again; a shaken cup means enough; take it back from the hand.",
              "Phrases: أبشر when asked to pour, بالعافية when a man has had enough, and the server drinks last.",
              "Clear, concise bullets a teenager could follow; nothing invented about customs.",
            ],
            modelAnswer: md`- When your uncle says عطنا قهوة, say أبشر and stand up straight away.
- Dallah in your **left** hand, a few cups in your **right**. Give and take cups only with the right hand.
- Start with the **most senior man or the guest of honour**, not your friends and not necessarily the host. Then go round **to the right** (ask your uncle whether we go by seniority instead).
- Pour a **small** amount, a few sips. Never fill the cup.
- Stand near him while he drinks, or serve the next man and come back. Take the cup **from his hand**.
- If he hands it back **still**, pour again. If he **shakes** it, take it and say بالعافية.
- Keep watching the room: an empty cup held still means he wants more.
- **You drink last**, after everyone has been served.`,
            explanation: md`The model covers every element in the order he will need them, with the variation in serving order flagged rather than hidden.`,
            concepts: ["rj04.serving", "rj04.shake", "rj04.receiving"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj04-r2", "rj04-r3", "rj04-r4"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj04-s2",
      title: "Coffee at a وكيل's diwaniya",
      context: "You are visiting the family diwaniya of a وكيل at your ministry with your father, who knows him. A server comes round with the dallah. You are seated between your father and a man you do not know.",
      start: "offer",
      nodes: {
        offer: {
          md: "The server has served the وكيل's elderly guest, then your father, and now stands in front of you holding out a cup. Your phone is in your right hand.",
          choices: [
            { text: "Move the phone to your pocket or left hand, take the cup with your right hand: تسلم.", next: "second", score: 10, feedback: "Right hand, and the phone out of the way. Small, and noticed." },
            { text: "Take the cup with your left hand; your right hand is busy.", next: "second", score: 2, feedback: "The cup goes in the right hand. Put the phone away first." },
            { text: "Wave it away; you had coffee at work.", next: "second", score: 3, feedback: "In a host's diwaniya, accept at least one cup. If you truly cannot, right hand on the chest and مشكور، الله يسلمك." },
          ],
        },
        second: {
          md: "You have finished the cup. The server is waiting. You would like one more.",
          choices: [
            { text: "Hand the cup back still, without shaking it.", next: "enough", score: 10, feedback: "A still cup means pour again." },
            { text: "Shake the cup and say قهوة بعد.", next: "enough", score: 3, feedback: "The shake means enough. He will be confused, and the words contradict the gesture." },
            { text: "Put the cup on the floor beside you and ask him to come back.", next: "enough", score: 2, feedback: "The custom is to hand the cup back into his hand while he waits." },
          ],
        },
        enough: {
          md: "After the second cup you have had enough. The وكيل turns to you and asks how long you have been in the renewable energy sector.",
          choices: [
            { text: "Shake the cup gently as you hand it back, then turn to the وكيل and answer.", score: 10, feedback: "Close the coffee first with a clear shake, then give him your full attention." },
            { text: "Keep the cup in your hand while you answer him at length.", score: 4, feedback: "The server is left waiting through your answer. Hand it back first; it takes one second." },
            { text: "Hand it back still and answer him.", score: 3, feedback: "You will get a third cup you did not want, poured while you talk to the وكيل." },
          ],
        },
      },
      concepts: ["rj04.receiving", "rj04.shake"],
    },
  ],
  quiz: [
    {
      id: "rj04-l03-q1",
      type: "mcq",
      prompt: "How do you say you have had enough Arabic coffee?",
      options: [
        "Put the cup upside down on the floor",
        "Shake the cup gently from side to side as you hand it back",
        "Leave a little coffee in the cup",
        "Say nothing; the server stops after three cups",
      ],
      answer: 1,
      explanation: md`The shake is the signal. Without it, the server keeps pouring.`,
      concepts: ["rj04.shake"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj04-l03-q2",
      type: "order",
      prompt: "You are pouring coffee in your family's diwaniya. Put the steps in order.",
      items: [
        "Say أبشر and stand with the dallah in your left hand",
        "Serve the guest of honour or the eldest first",
        "Continue round the room to the right",
        "Refill still cups and take back shaken ones",
        "Drink last yourself",
      ],
      explanation: md`Stand and answer, most senior first, then to the right, read every cup, and the server drinks last (ساقي القوم آخرهم شرباً).`,
      concepts: ["rj04.serving"],
      difficulty: 2,
    },
    {
      id: "rj04-l03-q3",
      type: "multi",
      prompt: "Which are correct about Kuwaiti Arabic coffee? (Select all that apply.)",
      options: [
        "It is flavoured mainly with cardamom, often with saffron",
        "It is served sweetened, with sugar in the dallah",
        "It is served in small amounts in handleless cups",
        "Dates are commonly served with it",
        "A full cup is the generous way to pour",
      ],
      answer: [0, 2, 3],
      explanation: md`Unsweetened coffee, cardamom, small pours, dates on the side. A full cup is not the custom.`,
      concepts: ["rj04.coffee"],
      difficulty: 1,
    },
    {
      id: "rj04-l03-q4",
      type: "decision",
      prompt: md`An elder says to you: **صب لي يا ولدي**. What do you do?`,
      options: [
        { text: "أبشر يا عمي; stand, dallah in the left hand, pour him a small amount and hand it with the right.", score: 1, feedback: "Immediate, respectful, correct technique." },
        { text: "Pour him a full cup from where you sit.", score: 0.2, feedback: "Stand to serve an elder, and pour a small amount." },
        { text: "Call the server to do it.", score: 0.1, feedback: "He asked you. Serving an elder is an honour, not a chore to pass on." },
      ],
      explanation: md`أبشر, then the server's technique: standing, left hand for the dallah, right for the cup, a small pour.`,
      concepts: ["rj04.serving"],
      difficulty: 1,
    },
    {
      id: "rj04-l03-q5",
      type: "mcq",
      prompt: "Why does the man pouring drink last?",
      options: [
        "Because the coffee at the bottom is the best",
        "Because a hadith says the one who serves the people drinks last, and it puts guests and elders first",
        "Because servers are not allowed to drink",
        "It is a modern hygiene rule",
      ],
      answer: 1,
      explanation: md`ساقي القوم آخرهم شرباً (Sahih Muslim). It puts everyone else first, which is the point of hospitality.`,
      concepts: ["rj04.serving"],
      difficulty: 1,
    },
    {
      id: "rj04-l03-q6",
      type: "decision",
      prompt: md`At a family visit, you do not drink coffee for health reasons. The host offers you a cup. Best response?`,
      options: [
        { text: "Right hand on your chest: مشكور، الله يسلمك. If he insists, take the cup and a token sip, or explain briefly.", score: 1, feedback: "A gracious refusal that honours the offer." },
        { text: "Wave your hand and say no thanks.", score: 0.2, feedback: "A wave reads as dismissive. The hand on the chest is the polite form." },
        { text: "Take the cup and leave it full on the table.", score: 0.3, feedback: "The full cup left sitting is noticed and awkward for the server." },
      ],
      explanation: md`Accepting at least once honours the host. If you cannot, refuse with a gesture of thanks, not a wave.`,
      concepts: ["rj04.receiving"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj04-l03-f1", front: "Enough coffee", back: "Shake the cup gently side to side as you hand it back.", concepts: ["rj04.shake"] },
    { id: "rj04-l03-f2", front: "More coffee", back: "Hand the cup back still.", concepts: ["rj04.shake"] },
    { id: "rj04-l03-f3", front: "Which hand for the cup?", back: "The right, to take and to give.", concepts: ["rj04.receiving"] },
    { id: "rj04-l03-f4", front: "Server's hands", back: "Dallah in the left, cups in the right; he stands.", concepts: ["rj04.serving"] },
    { id: "rj04-l03-f5", front: "Serving order", back: "Guest of honour or eldest first, then to the right (or by seniority in some families).", concepts: ["rj04.serving"] },
    { id: "rj04-l03-f6", front: "How much to pour", back: "A small amount, a few sips. Never a full cup.", concepts: ["rj04.serving"] },
    { id: "rj04-l03-f7", front: "ساقي القوم آخرهم شرباً", back: "The one who serves the people drinks last (Sahih Muslim).", concepts: ["rj04.serving"] },
    { id: "rj04-l03-f8", front: "Kuwaiti coffee in one line", back: "Lightly roasted, cardamom (often saffron), unsweetened, small cups, dates on the side.", concepts: ["rj04.coffee"] },
    { id: "rj04-l03-f9", front: "صب لي يا ولدي", back: "أبشر يا عمي, then stand and pour.", concepts: ["rj04.serving"] },
    { id: "rj04-l03-f10", front: "How many cups?", back: "At least one; two or three is normal. No fixed Kuwaiti rule.", concepts: ["rj04.receiving"] },
    { id: "rj04-l03-f11", front: "Declining coffee politely", back: "Right hand on the chest: مشكور، الله يسلمك. Not a wave.", concepts: ["rj04.receiving"] },
  ],
};

export default lesson;
