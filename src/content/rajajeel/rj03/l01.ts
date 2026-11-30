import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj03-l01",
  title: "Thanks, and how to receive it",
  summary:
    "Kuwaitis thank often and in layers: مشكور، يعطيك العافية، ما قصرت، تسلم، الله يخليك. Each has its expected reply, and the replies share one logic: you never accept the debt. Learn the thanks ladder, the modest replies (العفو، ما سويت شي، واجبك، تدلل), and how to thank people at the ministry, in service and on WhatsApp.",
  minutes: 40,
  objectives: [
    "You can give the expected reply to each common Kuwaiti expression of thanks without thinking.",
    "You can explain why Kuwaiti replies to thanks deny the debt instead of accepting it.",
    "You can choose the right level of thanks for the size of the favour and the rank of the person.",
    "You can thank a senior official, a colleague, a service worker and a relative correctly, in person and on WhatsApp.",
  ],
  concepts: [
    { id: "rj03.thanks-ladder", name: "The thanks ladder", description: "Kuwaiti thanks come in rising strength: شكراً and مشكور for small things, يعطيك العافية for effort, تسلم and الله يخليك for personal kindness, ما قصرت for a real favour, then the religious and honour formulas (جزاك الله خير، بيض الله وجهك). Match the level to the favour and the person.", competency: "rj-replies", related: ["rj03.modest-reply", "rj03.blessing-return"] },
    { id: "rj03.modest-reply", name: "Denying the debt", description: "The reply to thanks says the favour was nothing or was owed: العفو، ما سويت شي، هذا واجبك، واجبك، تدلل. Accepting the thanks (yes, it was hard work) breaks the pattern and sounds boastful.", competency: "rj-replies", related: ["rj03.thanks-ladder"] },
    { id: "rj03.effort-blessing", name: "يعطيك العافية and its reply", description: "يعطيك العافية (may God give you health) recognises effort and closes many conversations; its reply is the blessing returned, الله يعافيك, never العفو.", competency: "rj-replies", related: ["rj03.thanks-ladder", "rj03.blessing-return"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The ladder of thanks and the logic of the reply",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In one day at the ministry you will be thanked and will need to thank a dozen times: the office manager who got a signature, a colleague who sent a file late at night, the director after your briefing, the مراسل who brought tea. A Kuwaiti hears not only whether you thanked but **how**: which formula, which reply, whether you added his name. Getting this automatic costs a week of drilling and pays back in every relationship you have.`,
        },
        {
          kind: "md",
          md: md`### The ladder: from small to large

Kuwaitis rarely use one word of thanks. They pick from a ladder, and often stack two or three (مشكور، ما قصرت، الله يعطيك العافية).

| Level | They say | Literal sense | Used for | You reply |
|---|---|---|---|---|
| 1 | شكراً | Thanks | Neutral, a little formal or flat; fine with strangers and in shops | العفو |
| 1 | مشكور | Thanked (you are) | The everyday default for small things | العفو، or تدلل, or ما سويت شي |
| 2 | يعطيك العافية | May God give you health | Effort: someone working, or who has just done something for you; also a polite way to close | الله يعافيك |
| 2 | تسلم | May you be kept safe | Personal kindness: he poured your coffee, passed you something, did you a turn | الله يسلمك |
| 2 | تسلم إيدك | May your hand be kept safe | Something made or done by hand: food, a repair, a gift prepared | الله يسلمك |
| 3 | الله يخليك | May God keep you | Warm thanks, often to someone close or senior; also means "please" before a request | الله يخليك, or ويخليك |
| 3 | ما قصرت | You did not fall short | A real favour; the strongest everyday thanks | ما سويت شي, or هذا واجبك, or واجبك |
| 4 | جزاك الله خير | May God reward you with good | Religious thanks, warm and serious | وإياك (lesson 2) |
| 4 | بيض الله وجهك | May God whiten your face | A deed that honoured you or your family (lesson 2) | الله يبيض وجهك |

The feminine forms follow the grammar: مشكورة، تسلمين، يعطيج العافية (Kuwaiti ج for the feminine ك), ما قصرتي. Plural: مشكورين، تسلمون، يعطيكم العافية، ما قصرتوا.`,
        },
        {
          kind: "md",
          md: md`### Why the reply denies the debt

In English, "you're welcome" **accepts** the thanks: a favour was done, and it was given gladly. Kuwaiti replies do something different. They either **deny there was a debt** or **bless the person back**:

- **ما سويت شي** (I did nothing): the favour was too small to count.
- **هذا واجبك / واجبك** (that is your due): you had a right to it, so no thanks are owed.
- **العفو** (pardon, it is nothing): the standard modest reply.
- **تدلل** (be pampered, anything for you): common in Kuwait as a warm "you're welcome", promising more.
- **الله يسلمك، الله يعافيك**: the blessing comes back to him (lesson 2 explains the pattern).

The mechanism is social, not only polite. A favour accepted as a favour creates a debt and a small imbalance. A favour declared to be "nothing" or "your right" keeps the two men equal and keeps the door open: he can ask you next time without embarrassment, and you can ask him. This is **الكرم** and **المروءة** in miniature: a decent man does not keep accounts of what he did for you.

There is also a religious ground. A hadith reported by Abu Dawud and al-Tirmidhi says «لا يشكر اللهَ من لا يشكر الناس» (whoever does not thank people does not thank God). Thanking is a duty; boasting about what you did is not.`,
        },
        {
          kind: "matrix",
          title: "How much thanks: favour size and the person's rank",
          xAxis: ["Small favour", "Real favour"],
          yAxis: ["Peer, friend, colleague", "Elder or senior"],
          cells: [
            { label: "Elder, small favour", detail: "يعطيك العافية يا عمي، تسلم. Add his kunya. Never a bare شكراً." },
            { label: "Elder, real favour", detail: "ما قصرت يا بو فلان، الله يعطيك العافية، جزاك الله خير. Thank again later, in person or by a call." },
            { label: "Peer, small favour", detail: "مشكور، تسلم. Short and warm is right; more sounds stiff." },
            { label: "Peer, real favour", detail: "ما قصرت، تسلم، الله يخليك. Remember it and return the favour when you can." },
          ],
          caption: "Move up a level when the person is older or senior, and add his name or kunya.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: receiving thanks",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Thanks and the replies",
            pairs: [
              { say: "مشكور", reply: "العفو", note: "The default. Warmer alternatives: ما سويت شي، تدلل." },
              { say: "مشكور يا بو فلان", reply: "تدلل", note: "تدلل is a warm Kuwaiti you're welcome: anything for you. Fine with friends and elders." },
              { say: "شكراً", reply: "العفو", note: "Neutral and slightly formal. In a shop or with a stranger, العفو is enough." },
              { say: "يعطيك العافية", reply: "الله يعافيك", note: "Never العفو. The blessing comes back with the same root. Also: ويعافيك." },
              { say: "الله يعطيك العافية", reply: "الله يعافيك", note: "Same pair, slightly fuller. Add يا عمي or his kunya to an elder." },
              { say: "ما قصرت", reply: "ما سويت شي", note: "Alternatives: هذا واجبك، واجبك. Never agree that you did a lot." },
              { say: "ما قصرت يا ولدي", reply: "هذا واجبك يا عمي", note: "From an elder. Returning it as his right is the most respectful reply." },
              { say: "تسلم", reply: "الله يسلمك", note: "The blessing returned, same root." },
              { say: "تسلم إيدك", reply: "الله يسلمك", note: "For something made or done by hand. If it was food you served, add بالعافية." },
              { say: "الله يخليك", reply: "الله يخليك", note: "Also ويخليك. When الله يخليك comes before a request it means please: then answer the request (أبشر)." },
              { say: "مشكور، ما قصرت", reply: "العفو، ما سويت شي", note: "Two formulas, two replies. Answer both." },
              { say: "يلا، يعطيك العافية (ending a call)", reply: "الله يعافيك، في أمان الله", note: "Here يعطيك العافية closes the conversation. Reply, then take your leave." },
            ],
          },
          caption: "Say each reply out loud. Then drill again, adding يا عمي or a kunya to every reply.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one exchange apart: the office manager who got your letter signed",
          given: md`You needed the وكيل's signature on a letter to a contractor. His office manager, بو عبدالله, about fifteen years older than you, took it in himself and brought it back signed in ten minutes. You first said, by reflex: "Thanks a lot, appreciate it." He smiled and said: ولا يهمك. Here is how to rebuild it.`,
          steps: [
            { md: md`**Name the size of the favour.** It saved you days and he is older and senior in the office: this is level 3, a real favour, to an elder. مشكور alone is too small; English thanks reads as distance.` },
            { md: md`**Choose the formulas.** ما قصرت for the favour, and الله يعطيك العافية for the effort he made. Stack them: ما قصرت يا بو عبدالله، الله يعطيك العافية.` },
            { md: md`**Add his name.** The kunya turns a formula into a personal thanks. Use it once, at the start or the end.` },
            { md: md`**Predict his reply and yours.** He will say something like العفو or ما سوينا شي or الله يعافيك. If he says الله يعافيك, the exchange is complete. If he says ولا يهمك or واجبنا, a short تسلم closes it.` },
            { md: md`**Remember it.** A real favour is not finished with one sentence. Greet him warmly next time; if he ever needs something from your side, be the first to help. That is how the favour is repaid without anyone keeping accounts.` },
          ],
          result: md`Rebuilt: "ما قصرت يا بو عبدالله، الله يعطيك العافية." He: "الله يعافيك، ما سوينا شي." You: "تسلم." Eight seconds, and he will remember you as a well brought-up young man.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: the ministry, service and WhatsApp",
      blocks: [
        {
          kind: "md",
          md: md`### Who you thank, and how

| Situation | You say | They reply | Note |
|---|---|---|---|
| A director or وكيل thanks you after a briefing: ما قصرت | هذا واجبنا طال عمرك | | Deny the debt; credit the team if others worked on it |
| A colleague sends you a file late at night | مشكور، ما قصرت، يعطيك العافية | الله يعافيك | On WhatsApp, the same words in writing |
| The مراسل brings tea or carries files | يعطيك العافية | الله يعافيك | Say it every time; it is noticed by everyone in the office |
| A petrol station attendant or delivery driver | مشكور، يعطيك العافية | الله يعافيك | People notice how you treat those who serve you |
| Your mother or aunt serves you food | تسلم إيدك، الله يعطيج العافية | بالعافية | Feminine ج; she will often answer بالعافية |
| Your father does something for you | الله يخليك لي، يعطيك العافية يبه | | Words for parents vary by family; يبه is used in many Kuwaiti families |
| A friend helped you move house | ما قصرت والله | ما سويت شي | Then return the favour when he needs hands: الفزعة |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Variation and things to confirm",
          md: md`- **تدلل** as a reply to thanks is common in Kuwait and widely in the Gulf. Some older speakers prefer العفو or الله يسلمك with elders; listen to how your father answers his elders.
- **عساك على القوة** (may you stay strong), said to someone working, with the reply **الله يقويك**, is used in parts of the Gulf, especially in Saudi and among some tribal families. Check whether your family and circle use it before adopting it; يعطيك العافية is safe everywhere in Kuwait.
- **Thanking parents.** Some families use الله يخليك لي, others الله يحفظك or simply kissing the head or hand. Follow what your family does.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **العفو to يعطيك العافية.** The most common mistake of men who grew up speaking English. يعطيك العافية is a blessing; it gets الله يعافيك.
- **Accepting the praise.** "إي والله، تعبت عليه" (yes, I worked hard on it) to ما قصرت sounds like you are collecting a debt. Deny it, then, if you must, mention the effort lightly another time.
- **English thanks with elders.** "Thanks" and "no worries" with an elder reads as distance or showing off.
- **Thanking once for a big favour.** A real favour gets thanks on the day and a warm reminder later (سلم لي على بو عبدالله، ما قصر معي).
- **Leaving thanks on "seen".** On WhatsApp, an unanswered مشكور or يعطيك العافية from an elder looks like you ignored him. Reply within the day.`,
        },
        {
          kind: "checklist",
          title: "Before the day at the ministry",
          items: [
            "My reply to يعطيك العافية is الله يعافيك, every time.",
            "My reply to ما قصرت is ما سويت شي or هذا واجبك, never agreement.",
            "I thank the مراسل, the secretary and the office manager, not only the official.",
            "For a real favour I use ما قصرت plus the person's kunya.",
            "I answer every thanks message on WhatsApp the same day.",
            "No English thanks with elders.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj03-l01-p1",
            type: "short",
            prompt: md`Write exactly what you would say (in Arabic) in each of these three moments, and one line explaining your choice of formula for each:

1. The office manager of the وكيل, بو خالد, older than you, got your memo signed the same morning. You see him in the corridor.
2. After your briefing, the director says to you in front of the team: ما قصرت، شغل مرتب.
3. At 11 pm a colleague your age sends you the tender file you needed for tomorrow. Write your WhatsApp reply.`,
            rubric: [
              "Moment 1 uses a level-3 thanks to an elder: ما قصرت and/or الله يعطيك العافية, with the kunya بو خالد; not a bare مشكور or شكراً.",
              "Moment 2 denies the debt (هذا واجبنا, ما سويت إلا الواجب or similar), uses طال عمرك or the director's title, and credits the team; it does not accept the praise as personal achievement.",
              "Moment 3 is a warm but short peer thanks in writing (مشكور، ما قصرت، يعطيك العافية or تسلم), sent the same night.",
              "No English filler (thanks, no worries) and no reply of العفو to a blessing.",
              "Each explanation names the logic: size of favour, rank of the person, and denying the debt or returning the blessing.",
            ],
            modelAnswer: md`1. "ما قصرت يا بو خالد، الله يعطيك العافية." A real favour from an older man: level 3 with his kunya. He will likely say الله يعافيك, and I close with تسلم.
2. "تسلم طال عمرك، هذا واجبنا، والشباب كلهم تعبوا عليه." Praise from a senior is answered by denying the debt and spreading the credit; accepting it as mine would sound like boasting.
3. "مشكور يا بو فلان، ما قصرت والله، يعطيك العافية." A real favour from a peer, so ما قصرت, but short. Sent at once, not the next morning.`,
            explanation: md`The same three questions decide every thanks: how big was the favour, how senior is the person, and what reply does the formula expect. Denying the debt and returning the blessing are the two moves.`,
            concepts: ["rj03.thanks-ladder", "rj03.modest-reply", "rj03.effort-blessing"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj03-r1", "rj03-r2", "rj03-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj03-l01-q1",
      type: "mcq",
      prompt: md`A colleague says to you as you finish a long site visit together: يعطيك العافية. Best reply?`,
      options: ["العفو", "الله يعافيك", "مشكور", "وإياك"],
      answer: 1,
      explanation: md`يعطيك العافية is a blessing, so it gets a blessing back with the same root: الله يعافيك. العفو answers thanks, not a blessing.`,
      concepts: ["rj03.effort-blessing"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj03-l01-q2",
      type: "decision",
      prompt: md`Your uncle's friend, whom you drove to the hospital for his appointment, says as he gets out: ما قصرت يا ولدي. Best reply?`,
      options: [
        { text: "هذا واجبك يا عمي", score: 1, feedback: "Denies the debt and tells him it was his right, with respectful address." },
        { text: "ما سويت شي", score: 0.8, feedback: "Correct and modest; adding يا عمي would make it warmer." },
        { text: "إي والله، الزحمة كانت وايد", score: 0.1, feedback: "Pointing to your effort turns the favour into a debt." },
        { text: "No problem, any time", score: 0, feedback: "English with an elder reads as distance." },
      ],
      explanation: md`ما قصرت is the strongest everyday thanks. The reply denies there was anything owed: ما سويت شي or هذا واجبك.`,
      concepts: ["rj03.modest-reply"],
      difficulty: 1,
    },
    {
      id: "rj03-l01-q3",
      type: "order",
      prompt: "Order these from the lightest to the strongest everyday thanks.",
      items: ["مشكور", "يعطيك العافية", "ما قصرت", "جزاك الله خير"],
      explanation: md`مشكور is the everyday default; يعطيك العافية recognises effort; ما قصرت thanks a real favour; جزاك الله خير adds a prayer for reward and is the most serious.`,
      concepts: ["rj03.thanks-ladder"],
      difficulty: 2,
    },
    {
      id: "rj03-l01-q4",
      type: "multi",
      prompt: "Which of these are accepted replies to مشكور? (Select all that apply.)",
      options: ["العفو", "تدلل", "ما سويت شي", "الله يعافيك", "إي، تعبت"],
      answer: [0, 1, 2],
      explanation: md`العفو, تدلل and ما سويت شي all deny the debt. الله يعافيك answers يعطيك العافية. Agreeing that you worked hard accepts the debt.`,
      concepts: ["rj03.modest-reply"],
      difficulty: 1,
    },
    {
      id: "rj03-l01-q5",
      type: "mcq",
      prompt: md`Why does a Kuwaiti reply to thanks with ما سويت شي rather than accepting it?`,
      options: [
        "Because the favour really was small",
        "Because denying the debt keeps the two people equal and the door open for future favours",
        "Because accepting thanks is forbidden in religion",
        "Because it is shorter",
      ],
      answer: 1,
      explanation: md`Declaring the favour nothing, or the other man's right, avoids creating a debt between you. It is modesty and generosity at once.`,
      concepts: ["rj03.modest-reply"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj03-l01-q6",
      type: "decision",
      prompt: md`The مراسل brings tea to the meeting room where you are sitting with your director. What do you do?`,
      options: [
        { text: "Look up and say يعطيك العافية or تسلم.", score: 1, feedback: "Right. Thanking people who serve you is noticed by everyone, including your director." },
        { text: "Nod without speaking, so as not to interrupt the director.", score: 0.4, feedback: "Better than nothing, but a quiet تسلم does not interrupt anyone." },
        { text: "Say nothing; it is his job.", score: 0, feedback: "يعطيك العافية exists exactly for people doing their job." },
      ],
      explanation: md`يعطيك العافية recognises effort, including paid work. How you treat those who serve you is part of how people judge your upbringing.`,
      concepts: ["rj03.effort-blessing", "rj03.thanks-ladder"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj03-l01-f1", front: "مشكور", back: "العفو (or تدلل، ما سويت شي)", concepts: ["rj03.modest-reply"] },
    { id: "rj03-l01-f2", front: "يعطيك العافية", back: "الله يعافيك (never العفو)", concepts: ["rj03.effort-blessing"] },
    { id: "rj03-l01-f3", front: "ما قصرت", back: "ما سويت شي (or هذا واجبك، واجبك)", concepts: ["rj03.modest-reply"] },
    { id: "rj03-l01-f4", front: "تسلم", back: "الله يسلمك", concepts: ["rj03.thanks-ladder"] },
    { id: "rj03-l01-f5", front: "تسلم إيدك", back: "الله يسلمك (for food you served, add بالعافية)", concepts: ["rj03.thanks-ladder"] },
    { id: "rj03-l01-f6", front: "الله يخليك (as thanks)", back: "الله يخليك, or ويخليك. Before a request it means please.", concepts: ["rj03.thanks-ladder"] },
    { id: "rj03-l01-f7", front: "تدلل", back: "A warm Kuwaiti you're welcome: anything for you.", concepts: ["rj03.modest-reply"] },
    { id: "rj03-l01-f8", front: "The logic of every reply to thanks", back: "Deny the debt (it was nothing, it was your right) or bless him back.", concepts: ["rj03.modest-reply"] },
    { id: "rj03-l01-f9", front: "A director says ما قصرت after your briefing", back: "هذا واجبنا طال عمرك, and credit the team.", concepts: ["rj03.modest-reply"] },
    { id: "rj03-l01-f10", front: "Feminine of يعطيك العافية and ما قصرت", back: "يعطيج العافية، ما قصرتي", concepts: ["rj03.thanks-ladder"] },
  ],
};

export default lesson;
