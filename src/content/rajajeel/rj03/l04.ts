import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj03-l04",
  title: "Food, grooming and the reply algorithm",
  summary:
    "The small daily blessings: نعيماً after a haircut or shower, صحة and بالعافية around food and drink, the exact sneeze formula, and thanking a host for a meal. Then the whole module in one algorithm: deny the debt, return the blessing, answer praise with a blessing, say وإياك to a prayer for reward, and fall back on الله يحفظك when unsure.",
  minutes: 40,
  objectives: [
    "You can give and answer نعيماً، صحة، بالعافية and the sneeze formula correctly.",
    "You can thank a host and the cook after a meal and answer the host's replies.",
    "You can apply a five-step algorithm to choose the reply to any thanks, praise or blessing.",
    "You can explain the reply system to someone outside the culture.",
  ],
  concepts: [
    { id: "rj03.daily-blessings", name: "Daily blessings around the body and food", description: "نعيماً (after a haircut, shave or shower) → ينعم عليك; صحة (after eating or drinking) → على قلبك; بالعافية → الله يعافيك; the sneeze: الحمد لله، يرحمك الله، يهديكم الله ويصلح بالكم.", competency: "rj-replies", related: ["rj03.blessing-return"] },
    { id: "rj03.reply-algorithm", name: "The reply algorithm", description: "Classify what you heard: thanks (deny the debt), a blessing (return the verb), praise (bless back and credit God or the team), a prayer for reward or success (وإياك, آمين), unsure (الله يحفظك plus his name).", competency: "rj-replies", related: ["rj03.modest-reply", "rj03.blessing-return", "rj03.receiving-praise"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The small blessings, and the system behind all of them",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You walk into the diwaniya after the barber and three men say نعيماً. You finish lunch at your grandfather's and your aunt says صحة. Someone sneezes next to you in a meeting. These moments are tiny and come many times a week. Missing them marks you as an outsider more than any long conversation; answering them without thinking is what makes you sound at home.`,
        },
        {
          kind: "md",
          md: md`### Grooming, food and drink

| When | They say | You reply | Note |
|---|---|---|---|
| You have just had a haircut, a shave or a shower | نعيماً | ينعم عليك | Also الله ينعم عليك. Said to anyone who looks freshly groomed |
| You have just eaten or drunk (water, juice, a meal) | صحة | على قلبك | Some say صحة وعافية; صحتين is more Levantine and Egyptian but also heard |
| The host as you eat, or as you finish | بالعافية | الله يعافيك | Also said as "you're welcome" to thanks for food |
| You thank the cook (to the host or the family) | تسلم إيدكم، الله يعطيكم العافية | بالعافية، or الله يعافيك | Thank the cook through the host if she is not present |
| You thank the host after a meal | ما قصرتوا، الله يعطيكم العافية | بالعافية، or الله يعافيك | Plural, to the household |

### The sneeze: an exact religious formula

The words are fixed by a hadith in al-Bukhari, and many Kuwaitis say them in full:

| Who | Says |
|---|---|
| The one who sneezes | الحمد لله |
| The one who hears him | يرحمك الله |
| The one who sneezed, in reply | يهديكم الله ويصلح بالكم |

If the man who sneezed does not say الحمد لله, the custom (also from hadith) is not to say يرحمك الله; some people prompt gently with قول الحمد لله. In a meeting at the ministry, a quiet يرحمك الله is normal and welcome.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Meal formulas vary: check with your family",
          md: md`- **الله يخلف عليك / خلف الله عليكم** (may God replace what you spent) is said by guests after a meal in parts of the Gulf, especially in Saudi and among some tribal families. It is not certain how common it is in Kuwaiti حضر families; listen at the next family meal or ask an older relative. ما قصرتوا and الله يعطيكم العافية are safe everywhere.
- **صحة** after a drink of water is very common in Kuwait; whether it is also said after coffee in a diwaniya varies, and coffee has its own etiquette (rj04).
- **نعيماً** is also said by some after ablution or a bath; the reply is the same.`,
        },
        {
          kind: "md",
          md: md`### The reply algorithm

Everything in this module reduces to five questions. Ask them in order:

| Step | Ask | If yes | Examples |
|---|---|---|---|
| 1 | Is it **thanks** for something I did? | **Deny the debt** | مشكور → العفو، تدلل; ما قصرت → ما سويت شي، واجبك |
| 2 | Is it a **blessing**, الله plus a verb (or the verb alone)? | **Return the verb** | تسلم → الله يسلمك; يعطيك العافية → الله يعافيك; نعيماً → ينعم عليك |
| 3 | Is it a **prayer for reward or success**? | **وإياك**, with آمين if you like | جزاك الله خير → وإياك; الله يوفقك → آمين، وإياك |
| 4 | Is it **praise** of me, my child, my things? | **Bless back and credit God or others** | ما شاء الله عليك → الله يحفظك; مبروك → الله يبارك فيك |
| 5 | **Unsure?** | **Safe fallback** | الله يحفظك or الله يسلمك, plus his name or kunya |

Then add the person: يا عمي، يا بو فلان، طال عمرك. And if he gave two formulas, answer both.`,
        },
        {
          kind: "matrix",
          title: "What you heard, and the move",
          xAxis: ["About what you did", "About you or yours"],
          yAxis: ["Plain words (thanks, praise)", "A prayer (الله + verb)"],
          cells: [
            { label: "A prayer about what you did", detail: "جزاك الله خير، بيض الله وجهك, يعطيك العافية: return it (وإياك، الله يبيض وجهك، الله يعافيك)" },
            { label: "A prayer for you or yours", detail: "الله يحفظك، الله يحفظ عيالك، نعيماً: return the same verb" },
            { label: "Thanks for what you did", detail: "مشكور، ما قصرت: deny the debt (العفو، ما سويت شي، واجبك)" },
            { label: "Praise of you or yours", detail: "ما شاء الله عليك، مبروك: bless back (الله يحفظك، الله يبارك فيك), credit God or the team" },
          ],
          caption: "Two questions decide the move: did he thank or pray, and was it about your deed or about you.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the daily blessings and mixed practice",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Daily blessings and mixed replies",
            pairs: [
              { say: "نعيماً", reply: "ينعم عليك", note: "After a haircut, shave or shower. Also الله ينعم عليك." },
              { say: "صحة", reply: "على قلبك", note: "After you eat or drink. Also heard: صحة وعافية." },
              { say: "بالعافية", reply: "الله يعافيك", note: "From the host as you eat or finish." },
              { say: "يرحمك الله (after you sneezed and said الحمد لله)", reply: "يهديكم الله ويصلح بالكم", note: "Exact formula from hadith. Say الحمد لله first when you sneeze." },
              { say: "الحمد لله (he sneezed)", reply: "يرحمك الله", note: "Only if he said الحمد لله." },
              { say: "ما قصرتوا (a guest after your meal)", reply: "بالعافية", note: "As host, you answer thanks for food with بالعافية, or الله يعافيك." },
              { say: "تسلم إيدكم", reply: "الله يسلمك، بالعافية", note: "Praise of the food or work: blessing back, then بالعافية." },
              { say: "ما شاء الله عليك", reply: "الله يحفظك", note: "Mixed practice: praise → bless back." },
              { say: "جزاك الله خير", reply: "وإياك", note: "Mixed practice: prayer for reward → وإياك." },
              { say: "ما قصرت", reply: "ما سويت شي", note: "Mixed practice: thanks → deny the debt." },
              { say: "بيض الله وجهك", reply: "الله يبيض وجهك", note: "Mixed practice: blessing → return the verb." },
              { say: "مبروك", reply: "الله يبارك فيك", note: "Mixed practice: congratulation → blessing back." },
            ],
          },
          caption: "The second half mixes everything from the module. Aim for under a second per reply.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Running the algorithm on one sentence",
          given: md`Your uncle, after you fixed the router in his diwaniya and stayed to serve coffee, says as you stand to leave: ما شاء الله عليك، الله يرحم والديك، ما قصرت، الله يوفقك.`,
          steps: [
            { md: md`**Split it into formulas.** Four parts: praise (ما شاء الله عليك), a blessing on your parents (الله يرحم والديك), thanks (ما قصرت), a prayer for success (الله يوفقك).` },
            { md: md`**Thanks: deny the debt.** ما سويت شي يا عمي, or هذا واجبك.` },
            { md: md`**Blessing: return the verb.** ويرحم والديك.` },
            { md: md`**Prayer for success: آمين and وإياك.** From an elder, آمين، الله يخليك is also natural.` },
            { md: md`**Praise: bless back.** الله يحفظك. You can merge it with the others rather than answer each separately.` },
            { md: md`**Assemble, shortest natural order.** You do not need four sentences; two or three returns plus the denial is complete.` },
          ],
          result: md`"ويرحم والديك يا عمي، ما سويت شي، هذا واجبك. آمين، الله يحفظك." Every formula is answered: the prayer returned, the debt denied, the success prayer accepted, the praise blessed back.`,
        },
        { kind: "scenario", scenario: "rj03-s2" },
      ],
    },
    {
      layer: "field",
      title: "In real life: one week of small blessings",
      blocks: [
        {
          kind: "md",
          md: md`### Where the small blessings come up

| Day | Moment | You hear | You reply |
|---|---|---|---|
| Sunday | Back from the barber, at the office | نعيماً | ينعم عليك |
| Monday | A colleague sneezes in a meeting and says الحمد لله | | يرحمك الله (quietly) |
| Tuesday | The مراسل brings water and you drink | صحة | على قلبك |
| Wednesday | Lunch at a colleague's after a project milestone | بالعافية (host) | الله يعافيك; then ما قصرتوا، تسلم إيدكم |
| Thursday | The diwaniya, after a shower and fresh dishdasha | نعيماً | ينعم عليك |
| Friday | Lunch at your grandfather's | صحة (your aunt) | على قلبك، تسلم إيدج |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"Bless you" in English after a sneeze.** It is the English habit; the Arabic formula is expected and easy.
- **Answering نعيماً with مشكور.** It is a blessing: ينعم عليك.
- **Saying يرحمك الله when he did not say الحمد لله.** Not a disaster, but those who know the hadith will notice. A gentle قول الحمد لله among friends is fine.
- **Leaving a meal without thanking the household.** Say ما قصرتوا and a blessing to the host before you stand, and thank the cook through him.
- **Answering a stack of formulas with one word.** When an elder gives you four, return at least the blessings and deny the thanks.`,
        },
        {
          kind: "checklist",
          title: "This week",
          items: [
            "When I sneeze, I say الحمد لله.",
            "When someone else sneezes and says الحمد لله, I say يرحمك الله.",
            "نعيماً gets ينعم عليك.",
            "صحة gets على قلبك; بالعافية gets الله يعافيك.",
            "After every meal at someone's house: ما قصرتوا، الله يعطيكم العافية.",
            "When unsure: الله يحفظك, plus his name.",
          ],
        },
        {
          kind: "feynman",
          prompt: "A Dutch colleague visiting Kuwait asks you: why do people here answer thanks with 'I did nothing', why does everyone say 'God keep you' back and forth, and why do they say ma sha Allah before every compliment? Explain the reply system in under two minutes, with one example of each move.",
          keyPoints: [
            "Thanks is answered by denying the debt (ما سويت شي، العفو، واجبك), which keeps people equal and keeps the door open for future favours: generosity and modesty.",
            "Blessings are short prayers (الله plus a verb) and are returned, usually with the same verb (تسلم → الله يسلمك), following the instinct of returning a greeting equally or better (Qur'an 4:86).",
            "Praise is wrapped in ما شاء الله so it reads as a blessing and not envy (العين); the person praised blesses back instead of agreeing.",
            "Prayers for reward or success are answered with وإياك or آمين.",
            "A missing or wrong reply is noticed: it reads as coldness or as not having been raised in the culture.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj03-l04-p1",
            type: "short",
            prompt: md`It is Friday lunch at your grandfather's house. Write your exact reply to each line, in order, and mark which step of the algorithm (thanks, blessing, prayer for reward or success, praise, fallback) you used:

1. Your uncle as you walk in, fresh from the barber: نعيماً.
2. Your grandfather after you serve him the rice: الله يرضى عليك.
3. Your aunt as you finish eating: صحة.
4. Your cousin sneezes and says الحمد لله.
5. As you leave, your uncle: ما قصرت اليوم، بيض الله وجهك.`,
            rubric: [
              "1: ينعم عليك (or الله ينعم عليك), identified as a blessing returned.",
              "2: آمين plus a blessing to the grandfather (الله يخليك لنا or الله يطول بعمرك), without giving الله يرضى عليك back; identified as a top-down prayer.",
              "3: على قلبك, possibly with تسلم إيدج (feminine).",
              "4: يرحمك الله, and the cousin's expected reply يهديكم الله ويصلح بالكم noted or implied.",
              "5: denies the debt (ما سويت شي، هذا واجبك) and returns the honour blessing (الله يبيض وجهك), with يا عمي.",
              "Labels each step correctly and uses no English filler.",
            ],
            modelAnswer: md`1. ينعم عليك يا عمي. (Blessing: return the verb.)
2. آمين، الله يخليك لنا يبه. (Prayer from an elder, top-down: آمين plus a blessing; I use the word my family uses for grandfather.)
3. على قلبك، تسلم إيدج. (Blessing around food: the fixed reply, then thanks to her for the food.)
4. يرحمك الله. He answers: يهديكم الله ويصلح بالكم. (Fixed religious formula.)
5. ما سويت شي يا عمي، هذا واجبك. الله يبيض وجهك. (Thanks: deny the debt; blessing: return the verb.)`,
            explanation: md`One meal, five different moves. Classifying each line first (thanks, blessing, prayer, praise) is what makes the reply automatic.`,
            concepts: ["rj03.daily-blessings", "rj03.reply-algorithm", "rj03.blessing-direction"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj03-r2", "rj03-r3", "rj03-r6"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj03-s2",
      title: "Dinner at your uncle's",
      dayInLife: true,
      context: md`Your paternal uncle has invited the family for dinner on Thursday night. You come straight from the barber. About fifteen people: your uncle, his sons, older relatives, a few family friends.`,
      start: "a",
      concepts: ["rj03.daily-blessings", "rj03.reply-algorithm", "rj03.blessing-return"],
      nodes: {
        a: {
          md: md`As you greet the room, a family friend says: نعيماً.`,
          choices: [
            { text: "ينعم عليك", score: 10, feedback: "The blessing returned. Exactly right.", next: "b" },
            { text: "مشكور", score: 4, feedback: "Polite, but نعيماً is a blessing, not a compliment to thank for.", next: "b" },
            { text: "Smile and keep walking.", score: 1, feedback: "An unanswered blessing in the first minute is noticed.", next: "b" },
          ],
        },
        b: {
          md: md`At dinner, your uncle puts more meat on your plate and says: بالعافية. A few minutes later, an older man beside you sneezes and says الحمد لله.`,
          choices: [
            { text: "To your uncle: الله يعافيك يا عمي. To the man: يرحمك الله.", score: 10, feedback: "Both formulas answered correctly.", next: "c" },
            { text: "To your uncle: مشكور. To the man: bless you.", score: 2, feedback: "The host's blessing answered as thanks, and English for the sneeze.", next: "c" },
            { text: "To your uncle: الله يعافيك. To the man: nothing, since you were eating.", score: 5, feedback: "The host is answered, but a sneeze with الحمد لله deserves يرحمك الله, even with food in front of you.", next: "c" },
          ],
        },
        c: {
          md: md`After dinner your cousin says: صحة. Then your uncle, as he sees the family off at the door, says to you: الله يحفظك، ما قصرت إنك جيت.`,
          choices: [
            { text: "To your cousin: على قلبك. To your uncle: الله يحفظك يا عمي، ما سوينا شي، ما قصرتوا والله، الله يعطيكم العافية.", score: 10, feedback: "Food blessing answered; uncle's blessing returned, his thanks denied, and the household thanked for the meal." },
            { text: "To your cousin: مشكور. To your uncle: العفو.", score: 3, feedback: "Both blessings answered as if they were thanks, and the meal never thanked." },
            { text: "To your cousin: على قلبك. To your uncle: الله يحفظك, then leave.", score: 7, feedback: "Correct pairs, but the host was never thanked for the dinner. Add ما قصرتوا." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj03-l04-q1",
      type: "mcq",
      prompt: md`You come back from the barber and a colleague says نعيماً. Your reply?`,
      options: ["مشكور", "ينعم عليك", "على قلبك", "وإياك"],
      answer: 1,
      explanation: md`نعيماً is answered ينعم عليك (or الله ينعم عليك). على قلبك answers صحة.`,
      concepts: ["rj03.daily-blessings"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj03-l04-q2",
      type: "order",
      prompt: "Order the sneeze exchange.",
      items: ["The one who sneezes: الحمد لله", "The one who hears: يرحمك الله", "The one who sneezed: يهديكم الله ويصلح بالكم"],
      explanation: md`The formula is fixed by a hadith in al-Bukhari.`,
      concepts: ["rj03.daily-blessings"],
      difficulty: 1,
    },
    {
      id: "rj03-l04-q3",
      type: "mcq",
      prompt: md`Your aunt says صحة as you put down your glass of water. Your reply?`,
      options: ["على قلبك", "الله يسلمك", "العفو", "ينعم عليك"],
      answer: 0,
      explanation: md`صحة after eating or drinking is answered على قلبك.`,
      concepts: ["rj03.daily-blessings"],
      difficulty: 1,
    },
    {
      id: "rj03-l04-q4",
      type: "decision",
      prompt: md`An older family friend says to you: جزاك الله خير، ما قصرت. Using the algorithm, which reply answers both parts?`,
      options: [
        { text: "وإياك يا عمي، ما سويت شي", score: 1, feedback: "Prayer for reward → وإياك; thanks → deny the debt. Both answered." },
        { text: "العفو", score: 0.4, feedback: "Answers the thanks only; the prayer is left unreturned." },
        { text: "الله يعافيك", score: 0.3, feedback: "That answers يعطيك العافية, not either of these." },
        { text: "وإياك", score: 0.7, feedback: "The prayer is returned; adding ما سويت شي would answer the thanks too." },
      ],
      explanation: md`Two formulas, two moves: وإياك for the prayer, ما سويت شي for the thanks.`,
      concepts: ["rj03.reply-algorithm"],
      difficulty: 2,
    },
    {
      id: "rj03-l04-q5",
      type: "multi",
      prompt: "Match the move: which of these are answered by returning the same verb? (Select all that apply.)",
      options: ["تسلم", "يعطيك العافية", "نعيماً", "مشكور", "الله يحفظك"],
      answer: [0, 1, 2, 4],
      explanation: md`تسلم → الله يسلمك; يعطيك العافية → الله يعافيك; نعيماً → ينعم عليك; الله يحفظك → الله يحفظك. مشكور is thanks: deny the debt with العفو.`,
      concepts: ["rj03.reply-algorithm", "rj03.blessing-return"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj03-l04-q6",
      type: "mcq",
      prompt: md`You did not catch exactly which blessing an elder gave you. What is the safest reply?`,
      options: ["العفو", "الله يحفظك, with his name or يا عمي", "OK, thanks", "Silence and a smile"],
      answer: 1,
      explanation: md`الله يحفظك (or الله يسلمك) with his name fits almost any blessing, thanks or praise.`,
      concepts: ["rj03.reply-algorithm"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj03-l04-f1", front: "نعيماً", back: "ينعم عليك (or الله ينعم عليك). After a haircut, shave or shower.", concepts: ["rj03.daily-blessings"] },
    { id: "rj03-l04-f2", front: "صحة", back: "على قلبك. After eating or drinking.", concepts: ["rj03.daily-blessings"] },
    { id: "rj03-l04-f3", front: "بالعافية", back: "الله يعافيك", concepts: ["rj03.daily-blessings"] },
    { id: "rj03-l04-f4", front: "He sneezes and says الحمد لله", back: "يرحمك الله. He replies: يهديكم الله ويصلح بالكم.", concepts: ["rj03.daily-blessings"] },
    { id: "rj03-l04-f5", front: "Thanking the host after a meal", back: "ما قصرتوا، الله يعطيكم العافية، تسلم إيدكم. Host: بالعافية.", concepts: ["rj03.daily-blessings"] },
    { id: "rj03-l04-f6", front: "Algorithm step 1: thanks", back: "Deny the debt: العفو، ما سويت شي، واجبك، تدلل.", concepts: ["rj03.reply-algorithm"] },
    { id: "rj03-l04-f7", front: "Algorithm step 2: a blessing", back: "Return the verb: تسلم → الله يسلمك.", concepts: ["rj03.reply-algorithm"] },
    { id: "rj03-l04-f8", front: "Algorithm step 3: a prayer for reward or success", back: "وإياك (آمين، وإياك).", concepts: ["rj03.reply-algorithm"] },
    { id: "rj03-l04-f9", front: "Algorithm step 4: praise", back: "Bless back and credit God or the team: الله يحفظك، الحمد لله.", concepts: ["rj03.reply-algorithm"] },
    { id: "rj03-l04-f10", front: "Algorithm step 5: unsure", back: "الله يحفظك or الله يسلمك, plus his name or kunya.", concepts: ["rj03.reply-algorithm"] },
  ],
};

export default lesson;
