import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj08-l03",
  title: "Asking for a favour, and thanking afterwards",
  summary:
    "Asking for help is normal in Kuwait, and helping is a point of pride (الفزعة). What separates a dignified request from a demeaning one is the structure: a warm opening, a clear ask, an easy way out for the other man, and thanks that continue after the favour is done. Learn the request formulas, the replies you will hear (أبشر، تامر، من عيوني) and how to close the loop.",
  minutes: 40,
  objectives: [
    "You can make a request with the right formulas (لو سمحت، لو تكرمت، إذا ما عليك أمر، الله يخليك) and a clear structure.",
    "You can ask for help without demeaning yourself: no grovelling, no over-explaining, and an easy way out for the other man.",
    "You can read the replies you get (أبشر، تامر، من عيوني، خلني أشوف) and know which are commitments.",
    "You can thank properly afterwards and close the loop by telling him how it turned out.",
  ],
  concepts: [
    { id: "rj08.request-dignity", name: "The dignified request", description: "Warm opening, short context, one clear ask, an easy way out (وإذا ما تقدر، ما عليه), thanks in advance kept short. Dignity comes from clarity and restraint, not from humbling yourself.", competency: "rj-hosting", related: ["rj08.helper-replies", "rj08.thank-after"] },
    { id: "rj08.helper-replies", name: "The helper's replies", description: "أبشر, تامر, من عيوني and على راسي promise help; خلني أشوف and إن شاء الله on their own can mean maybe. Know which one you got.", competency: "rj-hosting", related: ["rj08.request-dignity", "rj01.values"] },
    { id: "rj08.thank-after", name: "Thanking and closing the loop", description: "Thank when the favour is done (ما قصرت، الله يعطيك العافية، جزاك الله خير), tell him how it turned out, and remember it: return the favour when you can.", competency: "rj-hosting", related: ["rj08.request-dignity"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why asking well matters, and how a request is built",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Much of getting things done in Kuwait runs through people: a colleague in another department who can find a file, a relative who knows the right engineer at a utility, a friend's father who can introduce you to an investor. Asking clumsily (too long, too humble or too demanding) costs you twice: you may not get the help, and you look like someone who does not know how to carry himself. Asking well, and thanking well, makes people glad to help you again.`,
        },
        {
          kind: "md",
          md: md`### The mechanism: a request borrows from the other man's time and standing

In politeness theory (Brown and Levinson, 1987), a request is a **face-threatening act**: it imposes on the other person's freedom. Every culture softens that imposition. Kuwaiti speech does it with fixed formulas that honour the other man, and with **الفزعة**: helping is seen as a mark of a real man, so a good request lets him show it.

Two things can go wrong:

- **Too little softening.** "أبي منك هالشي" with no opening sounds like an order.
- **Too much self-abasement.** Pleading, repeating how much you need it, or flattering him heavily puts you below him and puts pressure on him. It reads as a lack of **المروءة** (self-respect), and it makes refusing harder for him, which makes him resent the request.

The dignified middle is a request that is **clear, brief and easy to refuse**. Social psychologists describe a strong norm of **reciprocity** (Cialdini, *Influence*): people feel obliged to return favours, which is why thanking and returning help matters as much as the ask.

### The five parts of a request

| Part | What it does | Kuwaiti words |
|---|---|---|
| 1. Opening | Greet, ask after him, signal a request is coming | السلام عليكم، شلونك؟ ... عندي لك طلب / أبيك في موضوع |
| 2. Context | One or two sentences: why you need it | عندي معاملة في الوزارة الفلانية وواقفة |
| 3. The ask | One clear thing he can do | إذا ما عليك أمر، تعرف أحد في ... ؟ / لو تكرمت ... |
| 4. The way out | Makes a no easy for him | وإذا ما تقدر، ما عليه، ما تقصر |
| 5. Thanks | Short, now; full thanks later | الله يخليك، تسلم |`,
        },
        {
          kind: "flow",
          title: "From request to closed loop",
          steps: [
            { label: "Open", detail: "Greeting, asking after, عندي لك طلب" },
            { label: "Context", detail: "Why, in two sentences" },
            { label: "Ask", detail: "One clear thing: لو تكرمت ..." },
            { label: "Way out", detail: "وإذا ما تقدر، ما عليه" },
            { label: "He answers", detail: "أبشر / خلني أشوف / soft no" },
            { label: "Thank and report", detail: "ما قصرت; tell him how it ended" },
          ],
          caption: "The last box is the one most people forget, and the one people remember.",
        },
        {
          kind: "md",
          md: md`### The replies you will hear

| He says | What it usually means | Your reply |
|---|---|---|
| أبشر / أبشر بعزك | Yes, consider it done. A promise | الله يبشرك بالخير، تسلم |
| تامر / تامر أمر | At your command. A yes | الله يسلمك، ما تقصر |
| من عيوني / على راسي | Gladly. A warm yes | تسلم عيونك / الله يخليك |
| ولا يهمك | Do not worry about it. A yes | الله يخليك |
| خلني أشوف | Let me see. Maybe; he will try | تسلم، على راحتك |
| إن شاء الله (alone, flat) | Can mean yes, maybe or a polite no | Wait; follow up once, gently |
| والله صعبة، بس بحاول | Unlikely, but he will try | الله يعطيك العافية، حتى لو ما صارت ما تقصر |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Replies to أبشر vary: confirm with an older relative",
          md: md`أبشر is answered in several ways: الله يبشرك بالخير, بشرك الله بالخير, or simply تسلم and الله يخليك. All are heard. Ask your father which one your family uses. Likewise, إذا ما عليك أمر (if it is no trouble) is common in Kuwait, while other Gulf speakers may say إذا ما عليك كلافة or simply إذا تقدر; use the one you hear around you.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: asking, answering and thanking",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Requests and thanks",
            pairs: [
              { say: "عندي لك طلب", reply: "تامر", note: "Signal the request. The reply تامر (or آمر) invites you to go on." },
              { say: "أبيك في موضوع، إذا ما عليك أمر", reply: "تفضل، آمر", note: "إذا ما عليك أمر: if it is no trouble for you." },
              { say: "لو تكرمت ...", reply: "أبشر", note: "لو تكرمت is a step above لو سمحت in courtesy." },
              { say: "أبشر", reply: "الله يبشرك بالخير", note: "He has promised. Thank him and leave the details to him." },
              { say: "أبشر بعزك", reply: "الله يعزك، تسلم", note: "A stronger أبشر. Answer with its own word: يعزك." },
              { say: "من عيوني", reply: "تسلم عيونك", note: "Also على راسي, answered الله يخليك." },
              { say: "ولا يهمك", reply: "الله يخليك", note: "Do not worry about it." },
              { say: "خلني أشوف", reply: "تسلم، على راحتك", note: "A maybe. Do not press now; follow up once in a few days." },
              { say: "(when it is done, you say) ما قصرت", reply: "ما سويت شي، واجبك", note: "The basic thanks afterwards. He deflects." },
              { say: "(you say) جزاك الله خير", reply: "وإياك", note: "Religious thanks. Also: وجزاك." },
              { say: "(you say) تعبتك وياي", reply: "ما في تعب", note: "I have tired you with my matter. He waves it away." },
              { say: "(you say) الله يعطيك العافية، والله ما قصرت", reply: "الله يعافيك، أي خدمة", note: "أي خدمة: any time, for anything." },
            ],
          },
          caption: "Drill both sides. You will give these replies as often as you hear them.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Rewriting a weak request into a dignified one",
          given: md`You need an introduction to an engineer at a power plant operator for a project data question. Your uncle's friend بو يوسف knows him. Your first draft, as a WhatsApp voice note: "السلام عليكم عمي، آسف والله على الإزعاج، أدري إنك مشغول وايد وما أبي أثقل عليك، بس والله محتاج مساعدتك ضروري، إنت الوحيد اللي ممكن يساعدني، والله أكون شاكر لك طول عمري ..." and the actual request comes after a minute.`,
          steps: [
            { md: md`**Diagnose.** Three apologies, two oaths, flattery (إنت الوحيد), lifelong gratitude promised in advance, and the ask buried. It sounds desperate and puts him under pressure.` },
            { md: md`**Channel.** For a man of his age and a first request, a call is better than a voice note. If you must message, send a short text asking when you may call.` },
            { md: md`**Opening.** "السلام عليكم يا بو يوسف، شلونك؟ عساك بخير. عندي لك طلب صغير إذا ما عليك أمر."` },
            { md: md`**Context in two sentences.** "أنا شغال على مشروع في الوزارة، ومحتاج أتكلم مع مهندس في (the operator) عن بيانات تشغيل. عرفت إنك تعرف المهندس فلان."` },
            { md: md`**One clear ask.** "لو تكرمت، تعرفني عليه، ولو برسالة."` },
            { md: md`**The way out.** "وإذا ما تقدر أو الوقت مو مناسب، ما عليه، ما تقصر." This lowers the pressure and makes a yes more likely.` },
            { md: md`**Short thanks now.** "الله يخليك، تسلم." Full thanks come after he has done it.` },
          ],
          result: md`About twenty seconds instead of a minute of apologies. He knows exactly what you need, he can say no without embarrassment, and you sounded like a man who carries himself well. When the introduction happens, call him back: "ما قصرت يا بو يوسف، كلمته وفادني وايد."`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: the ministry, WhatsApp and closing the loop",
      blocks: [
        {
          kind: "md",
          md: md`### Asking at work

| Situation | What to say | Note |
|---|---|---|
| Asking a colleague in another department for a file | السلام عليكم، شلونك؟ عندي طلب إذا ما عليك أمر: محتاج نسخة من ... ، متى يناسبك؟ | Give him the timing; do not demand it today |
| Asking a senior for his time | طال عمرك، إذا عندك خمس دقايق، أبي رايك في موضوع | rj07 covers addressing seniors |
| Following up a request politely | السلام عليكم، بس حبيت أذكرك بموضوع ...، وإذا فيه شي أقدر أسويه أنا خبرني | One follow-up; never accuse him of forgetting |
| A friend's help with something personal | أبيك في موضوع، تفضى الليلة؟ | Serious requests are made in person or by call |

### WhatsApp

- **Open with a greeting**, not with the request: السلام عليكم، شلونك؟ first.
- **Voice notes** are common between friends; for elders and seniors, a short text asking when to call is safer.
- **Do not send "?" or a bare "هلا" and wait.** Say what you want in the first message.
- **Thank in writing too** when it is done: a short message, then thank him again in person when you see him.

### Closing the loop

Most people thank once. Men who are respected do three things after a favour:

1. **Thank promptly**: ما قصرت، الله يعطيك العافية، جزاك الله خير.
2. **Report back**: tell him how it ended. "كلمته، والموضوع انحل الحمد لله." The helper used his name and standing for you; he deserves to know it worked.
3. **Remember it**: be the one who turns up when he needs something (الفزعة), and mention his help to others when appropriate: "بو يوسف ما قصر معاي."`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "بيض الله وجهك: check how your family uses it",
          md: md`بيض الله وجهك (may God whiten your face, that is, may your honour shine) is a strong Gulf thanks for someone who did something honourable, often a favour done in front of others or for the family's name. The reply heard is often وجهك أبيض or الله يبيض وجهك. How freely it is used, and with whom, varies; rj03 discusses it with the other thanks formulas. Confirm with an older relative before using it with elders.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Grovelling.** Three apologies and lifelong gratitude in advance put you below him and pressure him. One clear ask is more dignified.
- **The buried ask.** If he cannot tell what you want in the first thirty seconds, you have lost him.
- **Hearing أبشر, then chasing every day.** أبشر is a promise; trust it, follow up once after a reasonable time.
- **Taking a maybe for a yes.** خلني أشوف or a flat إن شاء الله is not a promise. Plan for both outcomes.
- **Silence after the favour.** Not reporting back is the most common failure and the most remembered.
- **Asking for something improper.** A request to bypass rules (a واسطة beyond fair help) puts the other man in a bad position. See rj08-l04 and rj07.`,
        },
        {
          kind: "checklist",
          title: "Before you ask",
          items: [
            "Is this the right person, and the right channel (call or in person for elders and serious requests)?",
            "Opening: greeting and asking after him first.",
            "Context in two sentences, one clear ask.",
            "A way out: وإذا ما تقدر، ما عليه.",
            "No grovelling, no oath, no flattery.",
            "After: thank, report back, remember.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj08-l03-p1",
            type: "short",
            prompt: md`Your car is at a garage, and you need a lift to the ministry tomorrow at 7 am. Your neighbour بو مشعل, about ten years older than you, drives past the ministry every morning. Write (1) the request as you would say it when you see him outside this evening, (2) your reply when he says "أبشر", and (3) what you say and do the following day after he drops you off and on the next occasion you see him.`,
            rubric: [
              "Opens with a greeting and asking after him before the request; uses his kunya.",
              "States the need briefly (car at the garage, the time, the ministry) with one clear ask and a softener such as إذا ما عليك أمر or لو تكرمت.",
              "Gives him an easy way out (وإذا مو مناسب، ما عليه) and avoids grovelling or oaths.",
              "Replies correctly to أبشر (الله يبشرك بالخير or تسلم).",
              "Thanks him on arrival with a proper formula (ما قصرت، الله يعطيك العافية) and is ready on time.",
              "Closes the loop later: thanks him again, and offers or plans to return the favour.",
            ],
            modelAnswer: md`1. Me: السلام عليكم يا بو مشعل، شلونك؟ عساك بخير. Him: هلا والله، الحمد لله. Me: عندي لك طلب إذا ما عليك أمر: سيارتي في الكراج، وباجر لازم أكون في الوزارة الساعة سبع. إنت تمر من صوبها الصبح؟ لو تكرمت توصلني. وإذا مو مناسب، ما عليه، أدبر عمري.
2. Him: أبشر. Me: الله يبشرك بالخير يا بو مشعل، تسلم. أكون جاهز عند الباب الساعة سبع إلا ربع.
3. Next morning I am waiting outside before the time. When he drops me: الله يعطيك العافية يا بو مشعل، والله ما قصرت. Him: ما سويت شي. Me: الله يخليك.
Next time I see him: Me: مشكور مرة ثانية على أمس، وأي شي تحتاجه أنا موجود. And when an occasion comes, I return the favour.`,
            explanation: md`Greeting first, a two-sentence context, one ask with a softener and a way out, a correct reply to أبشر, punctuality (the respect behind the words), and thanks repeated later with an offer to return the help.`,
            concepts: ["rj08.request-dignity", "rj08.helper-replies", "rj08.thank-after"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj08-r3", "rj08-r6"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj08-l03-q1",
      type: "order",
      prompt: "Order the parts of a dignified request.",
      items: ["Greeting and asking after him", "Two sentences of context", "One clear ask with لو تكرمت", "A way out: وإذا ما تقدر، ما عليه", "Short thanks now: الله يخليك"],
      explanation: md`Open, context, ask, way out, thanks. The way out lowers the pressure and makes him more willing.`,
      concepts: ["rj08.request-dignity"],
      difficulty: 1,
    },
    {
      id: "rj08-l03-q2",
      type: "mcq",
      prompt: md`Which of these replies to a request is a clear promise to help?`,
      options: ["خلني أشوف", "إن شاء الله (said flatly, nothing more)", "أبشر", "والله صعبة"],
      answer: 2,
      explanation: md`أبشر is a commitment. خلني أشوف and a flat إن شاء الله are maybes; والله صعبة leans to no.`,
      concepts: ["rj08.helper-replies"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj08-l03-q3",
      type: "decision",
      prompt: md`A senior relative said "أبشر" to your request four days ago. Nothing has happened yet. What do you do?`,
      options: [
        { text: "Wait a few more days, then follow up once gently, offering to help: إذا فيه شي أقدر أسويه خبرني.", score: 1, feedback: "Trust the promise, follow up once, make it easy for him." },
        { text: "Message him every morning to remind him.", score: 0.1, feedback: "Chasing an elder's أبشر daily implies he will not keep his word." },
        { text: "Ask someone else behind his back to do the same thing.", score: 0.3, feedback: "If he finds out, it reads as distrust. Follow up with him first." },
      ],
      explanation: md`أبشر is a promise. A single respectful follow-up is fine; daily chasing is an insult.`,
      concepts: ["rj08.helper-replies"],
      difficulty: 2,
    },
    {
      id: "rj08-l03-q4",
      type: "multi",
      prompt: "Which make a request sound demeaning to yourself? (Select all that apply.)",
      options: ["Repeating several apologies before the ask", "Saying إنت الوحيد اللي ممكن يساعدني", "Promising lifelong gratitude in advance", "Giving two sentences of context", "Swearing that you really need it"],
      answer: [0, 1, 2, 4],
      explanation: md`Apologies, flattery, oaths and pre-paid gratitude put you below him and press him. Brief context is good practice.`,
      concepts: ["rj08.request-dignity"],
      difficulty: 1,
    },
    {
      id: "rj08-l03-q5",
      type: "mcq",
      prompt: md`After someone helped you, you say "جزاك الله خير". What is the usual reply?`,
      options: ["العفو فقط", "وإياك", "الله يسلمك", "مسموح"],
      answer: 1,
      explanation: md`وإياك (and you too) or وجزاك. The blessing is returned.`,
      concepts: ["rj08.thank-after"],
      difficulty: 1,
    },
    {
      id: "rj08-l03-q6",
      type: "decision",
      prompt: md`Your cousin introduced you to an investor. The meeting went well. What is the best next step towards your cousin?`,
      options: [
        { text: "Call him: ما قصرت، كلمته والاجتماع كان زين، والله فادني, and remember to support him when he needs it.", score: 1, feedback: "Thanks, a report and reciprocity: the full loop." },
        { text: "Send a thumbs-up on WhatsApp.", score: 0.3, feedback: "Better than nothing, but he lent you his name; give him more than an emoji." },
        { text: "Say nothing; he will hear about it.", score: 0, feedback: "Silence after a favour is the failure people remember." },
      ],
      explanation: md`The helper used his standing for you. Reporting back honours that and makes him willing to help again.`,
      concepts: ["rj08.thank-after"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj08-l03-f1", front: "The five parts of a request", back: "Opening, context, one clear ask, a way out, short thanks.", concepts: ["rj08.request-dignity"] },
    { id: "rj08-l03-f2", front: "إذا ما عليك أمر", back: "If it is no trouble for you: the Kuwaiti softener before a request.", concepts: ["rj08.request-dignity"] },
    { id: "rj08-l03-f3", front: "The way out", back: "وإذا ما تقدر، ما عليه، ما تقصر", concepts: ["rj08.request-dignity"] },
    { id: "rj08-l03-f4", front: "أبشر", back: "A promise. Reply: الله يبشرك بالخير (or تسلم).", concepts: ["rj08.helper-replies"] },
    { id: "rj08-l03-f5", front: "أبشر بعزك", back: "الله يعزك، تسلم", concepts: ["rj08.helper-replies"] },
    { id: "rj08-l03-f6", front: "خلني أشوف", back: "A maybe, not a promise. Reply تسلم، على راحتك; follow up once later.", concepts: ["rj08.helper-replies"] },
    { id: "rj08-l03-f7", front: "من عيوني", back: "تسلم عيونك", concepts: ["rj08.helper-replies"] },
    { id: "rj08-l03-f8", front: "جزاك الله خير", back: "وإياك (or وجزاك)", concepts: ["rj08.thank-after"] },
    { id: "rj08-l03-f9", front: "تعبتك وياي", back: "ما في تعب (I have tired you with my matter / no trouble at all)", concepts: ["rj08.thank-after"] },
    { id: "rj08-l03-f10", front: "Closing the loop", back: "Thank promptly, report how it ended, remember and return the favour.", concepts: ["rj08.thank-after"] },
  ],
};

export default lesson;
