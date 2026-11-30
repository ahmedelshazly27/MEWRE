import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj09-l03",
  title: "The سالفة: telling a story briefly, and listening well",
  summary:
    "Much of a diwaniya evening is سوالف: stories, news and memories passed around the room. Learn the shape of a good story (the same shape researchers find in oral storytelling everywhere), the Kuwaiti phrases that open, carry and close it, how to keep it under two minutes, and the other half of the art: listening, back-channelling and knowing when it is your turn to speak.",
  minutes: 40,
  objectives: [
    "You can tell a short story in the shape opener, setting, twist, reaction, outcome, link back.",
    "You can use the Kuwaiti markers that open, carry and close a سالفة (تدري شصار؟، على طاري، المهم، الزبدة).",
    "You can listen actively with the right back-channel responses for good news, bad news and surprise.",
    "You can judge when to speak, when to let an elder tell it, and how to invite an elder's story.",
  ],
  concepts: [
    { id: "rj09.story-shape", name: "The shape of a سالفة", description: "Opener (a hook), setting (who, where, when), twist (what went wrong or surprised), reaction (how it felt), outcome, and a link back to the conversation. Labov and Waletzky found this shape in oral stories in 1967.", competency: "rj-majlis", related: ["rj09.story-markers"] },
    { id: "rj09.story-markers", name: "Story markers in Kuwaiti speech", description: "Openers (تدري شصار؟، صارت لي سالفة، على طاري), carriers (المهم، المشكلة إنه), closers (الزبدة، وهذي السالفة). They tell the room where you are in the story.", competency: "rj-majlis", related: ["rj09.story-shape", "rj09.listening"] },
    { id: "rj09.listening", name: "Listening and turn-taking in the majlis", description: "Short back-channel responses fitted to the news (صج؟، لا والله، ما شاء الله، لا حول ولا قوة إلا بالله), no interrupting elders, waiting for a natural pause, and inviting elders' stories.", competency: "rj-majlis", related: ["rj09.story-markers"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why some stories land and others drag",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In a diwaniya, the man who can tell a story in ninety seconds and stop is asked to tell more; the man who takes ten minutes to reach the point is politely talked over. The same skill wins at the ministry (briefing a director with a short account of what happened on site) and with investors (the founder story). And since the elders tell most of the stories, listening well is half of the art, and the half people notice first.`,
        },
        {
          kind: "md",
          md: md`### The shape of a good story

In 1967 the sociolinguists **William Labov and Joshua Waletzky** recorded hundreds of ordinary people telling stories about their own lives and found that the stories that worked had the same parts. Their labels, mapped onto a diwaniya سالفة:

| Part (Labov) | What it does | Kuwaiti markers | Keep it to |
|---|---|---|---|
| Abstract (opener) | A hook that tells the room a story is coming and why it is worth hearing | تدري شصار؟ / صارت لي سالفة / على طاري فلان... | One sentence |
| Orientation (setting) | Who, where, when: only what the listener needs | كنا في... / يوم الخميس اللي طاف... | One or two sentences |
| Complicating action (twist) | What went wrong or surprised you | وفجأة... / المشكلة إنه... | The core: two to four sentences |
| Evaluation (reaction) | Why it matters: how it felt, what it meant | والله إني انصدمت / تخيل! | One sentence |
| Resolution (outcome) | How it ended | المهم... / وبالأخير... | One sentence |
| Coda (link back) | Returns to the present conversation | الزبدة... / وهذي السالفة / عشان جذي أقول... | One sentence |

Labov's key finding was that the **evaluation** is what makes a story worth telling: without it, the room hears a list of events and asks "and so?". The other lesson is what to cut: every detail in the setting must be needed for the twist.

### The Kuwaiti markers

- **تدري شصار؟** "Do you know what happened?" The standard hook. The listener answers: لا، شصار؟ or خير إن شاء الله؟
- **على طاري...** "Speaking of...". Links your story to what was just said, so it does not sound like you have hijacked the room.
- **المهم...** "Anyway...". Skips the detail and moves to the outcome. Useful when you notice you are rambling.
- **الزبدة...** "The gist is...". Also used by listeners, teasing: "الزبدة؟" means "get to the point".
- **سوالف الأولين.** The stories of the old days (the sea, pearling, the old town, before oil). Usually told by elders. Your role is to ask for them and listen.`,
        },
        {
          kind: "flow",
          title: "A سالفة in six beats, under two minutes",
          steps: [
            { label: "Opener", detail: "تدري شصار؟ or على طاري..." },
            { label: "Setting", detail: "Who, where, when: only what the twist needs" },
            { label: "Twist", detail: "وفجأة... the core of the story" },
            { label: "Reaction", detail: "والله إني انصدمت: why it matters" },
            { label: "Outcome", detail: "المهم... how it ended" },
            { label: "Link back", detail: "الزبدة... back to the room's topic" },
          ],
          caption: "If you hear yourself say المهم twice, you are rambling: jump to the outcome.",
        },
        {
          kind: "md",
          md: md`### Listening: the other half

In Kuwaiti conversation the listener is not silent. Short responses (researchers call them **back-channels**) show you are following and react to the content. The response must fit the news:

| What you hear | You say | Note |
|---|---|---|
| A surprising turn | صج؟ / لا والله! / يا سلام | صج؟ invites him to go on |
| Good news | ما شاء الله / الله يبارك / الحمد لله | ما شاء الله protects from envy |
| Bad news, a misfortune | لا حول ولا قوة إلا بالله / الله يستر | Lower your voice; stop smiling |
| News of a death | إنا لله وإنا إليه راجعون، الله يرحمه | Then stop and let the speaker continue |
| Something remarkable or strange | سبحان الله | Wonder, not mockery |
| An elder's memory of the old days | يا حليلها / الله يرحمهم | Nostalgia; then ask a question |
| He pauses mid-story | إيه، وبعدين؟ / كمل | Invites him to continue |

### When to speak

- **Elders first.** When an elder is speaking, you do not interrupt and you do not take the next turn ahead of other elders.
- **Wait for the pause.** Speak in a natural gap, not over the end of someone's sentence.
- **Stay on the room's topic.** Use على طاري to link; do not open a new subject that only interests you.
- **Invite.** Asking an elder for a story ("يا عمي، شلون كانت الديرة أيام أول؟") is one of the most valued things a young man can do in a majlis.
- **Brevity is respect.** The well-known Arabic saying **خير الكلام ما قل ودل** (the best speech is brief and to the point) is the standard.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: openers, back-channels and closers",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Carrying a سالفة",
            pairs: [
              { say: "تدري شصار؟", reply: "لا، شصار؟", note: "Or خير إن شاء الله؟ if his face suggests bad news." },
              { say: "صارت لي سالفة أمس", reply: "عسى خير؟", note: "Invites the story." },
              { say: "وفجأة سكروا الطريق علينا", reply: "صج؟ وبعدين؟", note: "Short, curious, keeps him going." },
              { say: "ولدي نجح وقبلوه في الجامعة", reply: "ما شاء الله، الله يوفقه", note: "Good news: ما شاء الله, then a dua for the person." },
              { say: "أبوي تعبان شوي هالأيام", reply: "لا حول ولا قوة إلا بالله، ما يشوف شر إن شاء الله", note: "Bad news: lower the voice." },
              { say: "توفى بو جاسم الله يرحمه", reply: "إنا لله وإنا إليه راجعون، الله يرحمه ويغفر له", note: "Then let him continue." },
              { say: "أيام أول كنا نسبح في البحر قدام البيت", reply: "يا حليلها، شلون كانت الديرة ذاك الوقت؟", note: "Nostalgia, then a question to invite more." },
              { say: "الزبدة؟", reply: "الزبدة إنه...", note: "A friend is teasing you to get to the point. Laugh and give the outcome in one sentence." },
              { say: "على طاري السفر...", reply: "إيه، تفضل", note: "He is linking to the topic. Give him the floor." },
              { say: "وما أطول عليكم...", reply: "لا، كمل كمل", note: "A speaker signalling he will cut it short. Politeness says: go on." },
            ],
          },
          caption: "Say each reply with the right tone of voice: curious, happy, grave, nostalgic.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one story apart: from rambling to ninety seconds",
          given: md`The room is talking about the summer heat. You want to tell about a site visit to a desert solar project last July. Your first version, as it came out: "إيه أنا رحت مرة، يعني كان يوم... مدري الثلاثاء أو الأربعاء، المهم رحنا أنا وثلاث من الشغل، واحد منهم من قسم ثاني، وكنا طالعين الساعة سبع، لا ثمان، وكان في زحمة، المهم وصلنا، وبعدين الحرارة كانت وايد، المهم السيارة... إيه نسيت أقول إن المكيف كان خربان من قبل..."`,
          steps: [
            { md: md`**Find the twist.** What is the story actually about? The car's air conditioning failed in the desert at about 50 degrees. Everything else serves that or goes.` },
            { md: md`**Write the opener that links.** The room is on the heat: "على طاري الحر، تدري شصار لي في يوليو؟"` },
            { md: md`**Cut the setting to what the twist needs.** Not the day, not the colleague's department, not the traffic. Only: "رحنا موقع مشروع شمسي في البر، والحرارة خمسين."` },
            { md: md`**Tell the twist in order.** "وبنص الطريق المكيف خرب، والسيارة صارت فرن، وما في تغطية."` },
            { md: md`**Add the reaction.** "والله حسيت إني بذوب، والمي اللي معانا صار حار." This is what makes the room react.` },
            { md: md`**Give the outcome in one line.** "المهم، وصلنا الموقع، وقعدنا ساعة في كبينة الحارس تحت المكيف قبل ما نقدر نشتغل."` },
            { md: md`**Link back.** "الزبدة، اللي يشتغلون في المواقع هالصيف الله يعينهم." A blessing that returns the story to the room's topic.` },
          ],
          result: md`Seven sentences, about ninety seconds aloud. The room gets a hook tied to their topic, a clear twist, a reaction to laugh or wince at, and a closing line that hands the conversation back. The rambling version had more facts and less story.`,
        },
        { kind: "scenario", scenario: "rj09-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: the diwaniya, the office, the dinner table",
      blocks: [
        {
          kind: "md",
          md: md`### The same skill in other rooms

| Setting | The story you will need | Keep in mind |
|---|---|---|
| The family diwaniya | A short account of your trip, your work, a funny moment | Under two minutes; let elders react; do not boast |
| The ministry | What happened on site, briefly, to a director | Opener is the conclusion ("the site is two weeks late because..."); evaluation is the impact |
| An investor dinner | Why you started the venture | One twist, one reaction, one outcome; no technical detail unless asked |
| A wedding or a large majlis | A story to someone beside you, not to the room | Lower voice; the room is not your audience |
| An elder's majlis | Mostly listening; one question that invites his story | سوالف الأولين are a gift: show you value them |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Correcting an elder's story.** If he gets a date or a name wrong, let it go. Correcting him in front of the room is far worse than the error.
- **Topping the story.** Answering someone's story with "هذا ولا شي، أنا صار لي..." takes his moment from him. React to his first.
- **Your phone while he talks.** Looking at the screen during an elder's story is the clearest possible message that you are not interested.
- **The story that is someone else's secret.** If the story is about a family's private matter, an illness or a divorce, it is not yours to tell. See lesson 4.
- **No evaluation.** A list of events without "and here is why it mattered" leaves the room waiting. Add the reaction line.
- **Two المهم.** If you say it twice, jump straight to the outcome.`,
        },
        {
          kind: "checklist",
          title: "Before you tell a story in a majlis",
          items: [
            "It links to what the room is talking about (على طاري).",
            "I know the twist and can say it in two to four sentences.",
            "I have cut every setting detail the twist does not need.",
            "I have a reaction line and a one-line outcome.",
            "No elder is in the middle of speaking, and it is not someone else's private matter.",
            "I will stop at under two minutes and hand the conversation back.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj09-l03-p1",
            type: "short",
            prompt: md`At your uncle's diwaniya the conversation turns to how hard it is to get things done in government offices. Write, in Kuwaiti Arabic, a short story (five to eight sentences) about a real or realistic مراجعة you made that went wrong and then worked out, using the six beats. Then, in English, write the one question you would use afterwards to invite an elder in the room to tell his own story about the old days.`,
            rubric: [
              "Opens with a hook that links to the room's topic (for example على طاري المراجعات, تدري شصار؟).",
              "Setting is brief (who, where, when) with no unnecessary detail.",
              "Has a clear twist and a reaction line (evaluation) that says why it mattered or how it felt.",
              "Gives a one-line outcome (المهم or بالأخير) and a link back or closing line (الزبدة).",
              "Total length stays within the five to eight sentences, without boasting or naming and shaming a specific official.",
              "The invitation question to the elder is respectful (يا عمي or his kunya) and asks about the old days specifically.",
            ],
            modelAnswer: md`"على طاري المراجعات، تدري شصار لي الشهر اللي طاف؟ رحت أخلص معاملة لأرض الوالد، وقعدت ساعتين أنتظر. وبالأخير قالوا لي: ناقصك ورقة من بلدية ثانية. والله إني انصدمت، لأني سألت قبل ورحت متأكد. المهم، رحت ثاني يوم الصبح بدري، وخلصتها بعشر دقايق. الزبدة: اسأل مجرب ولا تسأل حكيم، المرة الياية بسأل الموظف القديم."

Then, to the elder: "Ya ammi, how did people get these things done in the old days, before all the offices?" In Arabic: "يا عمي، أيام أول شلون كانوا الناس يخلصون أمورهم قبل كل هالوزارات؟"`,
            explanation: md`Six beats: a hook tied to the topic, a short setting, a twist, a reaction, a one-line outcome and a closing that hands the floor back. Inviting the elder's story turns your turn into an honour for him. The proverb at the end is optional; one is enough.`,
            concepts: ["rj09.story-shape", "rj09.story-markers", "rj09.listening"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj09-r5", "rj09-r6"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj09-s1",
      title: "Your story, your uncle's diwaniya",
      dayInLife: true,
      context: md`Thursday night, your uncle's diwaniya. About twelve men: your uncle, three elders, cousins and friends your age. The talk is about travel in the summer.`,
      start: "a",
      concepts: ["rj09.story-shape", "rj09.story-markers", "rj09.listening"],
      nodes: {
        a: {
          md: md`You have a funny story about a lost suitcase on your last trip. One of the elders, بو يوسف, is in the middle of describing his first trip abroad, by car to Lebanon, in his youth.`,
          choices: [
            { text: "Wait. Listen, react (يا حليلها، سبحان الله), and when he finishes, ask him one question about the journey.", score: 10, feedback: "Right. An elder's story comes first, and a question shows you valued it.", next: "b" },
            { text: "When he pauses for breath, jump in with على طاري السفر and tell your story.", score: 3, feedback: "على طاري links topics, but using it to cut off an elder mid-story is still interrupting.", next: "b" },
            { text: "Check your phone until he finishes, then tell your story.", score: 1, feedback: "The phone during an elder's story is noticed by everyone, including him.", next: "b" },
          ],
        },
        b: {
          md: md`بو يوسف finishes. Your uncle turns to you: "وإنت، وين سافرت هالصيف؟"`,
          choices: [
            { text: "على طاري السفر، تدري شصار لي في المطار؟ Then the setting in one sentence and straight to the lost suitcase.", score: 10, feedback: "A hook that links, a short setting, straight to the twist.", next: "c" },
            { text: "Start with the dates, the airline, the hotel booking and the reason for the trip.", score: 3, feedback: "The setting is crowding out the story. Only what the twist needs.", next: "c" },
            { text: "Say \"ولا شي، سفرة عادية\" and stop.", score: 4, feedback: "Modest, but your uncle invited you. A short story honours the invitation.", next: "c" },
          ],
        },
        c: {
          md: md`You are halfway through. A cousin calls out, laughing: "الزبدة؟"`,
          choices: [
            { text: "Laugh, and give the outcome in one line: المهم، لقوها بعد أسبوع في بلد ثاني! Then a closing line.", score: 10, feedback: "Taking the tease well and jumping to the outcome is exactly right.", next: "d" },
            { text: "Tell him not to interrupt and carry on with the details.", score: 2, feedback: "The room has signalled length. Defending the details loses them." },
            { text: "Stop the story there and say nothing more.", score: 4, feedback: "You took the tease, but the room never gets the outcome. Give it in one line." },
          ],
        },
        d: {
          md: md`The room laughs. Another elder starts to tell a similar story but gets the name of the airline wrong. You know the correct one.`,
          choices: [
            { text: "Let it go and listen. React to his story.", score: 10, feedback: "A wrong detail in an elder's story is not yours to correct in public." },
            { text: "Correct him politely: \"لا يا عمي، كانت الشركة الثانية.\"", score: 3, feedback: "Polite words, but correcting an elder's story in front of the room still costs him face." },
            { text: "Smile at your cousin to show you noticed.", score: 1, feedback: "Signalling to others about an elder's mistake is worse than correcting him." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj09-l03-q1",
      type: "order",
      prompt: "Put the six beats of a سالفة in order.",
      items: ["Opener (تدري شصار؟)", "Setting (who, where, when)", "Twist (وفجأة...)", "Reaction (والله إني انصدمت)", "Outcome (المهم...)", "Link back (الزبدة...)"],
      explanation: md`Labov and Waletzky's abstract, orientation, complicating action, evaluation, resolution and coda, in Kuwaiti dress.`,
      concepts: ["rj09.story-shape"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj09-l03-q2",
      type: "mcq",
      prompt: md`According to Labov, which part of a story is most responsible for making it worth telling?`,
      options: ["The evaluation: why it mattered, how it felt", "The setting: the precise date and place", "The opener", "The number of characters"],
      answer: 0,
      explanation: md`Without evaluation the listener hears a list of events and wonders why he was told.`,
      concepts: ["rj09.story-shape"],
      difficulty: 2,
    },
    {
      id: "rj09-l03-q3",
      type: "decision",
      prompt: md`A friend tells you, mid-story, that his father was taken to hospital yesterday. Best response?`,
      options: [
        { text: "Lower your voice: لا حول ولا قوة إلا بالله، ما يشوف شر إن شاء الله. Then let him continue.", score: 1, feedback: "The right formula, the right tone, and you give him the floor back." },
        { text: "صج؟ Then tell him about when your own father was in hospital.", score: 0.2, feedback: "صج؟ is fine, but topping his story with yours takes his moment." },
        { text: "يا سلام!", score: 0, feedback: "يا سلام expresses delight or wonder. Wrong for bad news." },
      ],
      explanation: md`Back-channels must fit the content: grave formulas for bad news, and his story stays his.`,
      concepts: ["rj09.listening"],
      difficulty: 1,
    },
    {
      id: "rj09-l03-q4",
      type: "mcq",
      prompt: md`What does على طاري... do at the start of your story?`,
      options: [
        "It links your story to what the room is already discussing",
        "It apologises for interrupting",
        "It signals the story is about a death",
        "It asks the eldest for permission",
      ],
      answer: 0,
      explanation: md`"Speaking of...". It makes your turn a continuation of the room's topic rather than a new subject.`,
      concepts: ["rj09.story-markers"],
      difficulty: 1,
    },
    {
      id: "rj09-l03-q5",
      type: "multi",
      prompt: "Which of these are good listening behaviour while an elder tells a story of the old days? (Select all that apply.)",
      options: [
        "Reacting with يا حليلها or سبحان الله at the right moments",
        "Asking him a question about it when he finishes",
        "Correcting a date he gets wrong",
        "Answering with a better story of your own straight away",
        "Keeping your phone out of sight",
      ],
      answer: [0, 1, 4],
      explanation: md`React, ask, and give full attention. Correcting him or topping his story takes his moment.`,
      concepts: ["rj09.listening"],
      difficulty: 1,
    },
    {
      id: "rj09-l03-q6",
      type: "decision",
      prompt: md`Halfway through your story you realise you have said المهم twice and still have not reached the twist. Best move?`,
      options: [
        { text: "Jump straight to the twist and outcome in two sentences, then close.", score: 1, feedback: "Two المهم means you are rambling. Cut to the point." },
        { text: "Apologise and start again from the beginning, more carefully.", score: 0.2, feedback: "Starting over doubles the length." },
        { text: "Keep going, the room is being polite.", score: 0.1, feedback: "Polite rooms still stop listening." },
      ],
      explanation: md`المهم is a tool for skipping detail; needing it twice is the signal to finish.`,
      concepts: ["rj09.story-shape", "rj09.story-markers"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj09-l03-f1", front: "تدري شصار؟", back: "لا، شصار؟ (or خير إن شاء الله؟)", concepts: ["rj09.story-markers"] },
    { id: "rj09-l03-f2", front: "على طاري...", back: "\"Speaking of...\": links your story to the room's topic.", concepts: ["rj09.story-markers"] },
    { id: "rj09-l03-f3", front: "المهم... / الزبدة...", back: "Skip to the outcome / the gist. From a listener, الزبدة؟ means get to the point.", concepts: ["rj09.story-markers"] },
    { id: "rj09-l03-f4", front: "The six beats of a story", back: "Opener, setting, twist, reaction, outcome, link back (after Labov and Waletzky, 1967).", concepts: ["rj09.story-shape"] },
    { id: "rj09-l03-f5", front: "What makes a story worth telling?", back: "The evaluation: why it mattered, how it felt.", concepts: ["rj09.story-shape"] },
    { id: "rj09-l03-f6", front: "Bad news in a story", back: "لا حول ولا قوة إلا بالله (lower voice)", concepts: ["rj09.listening"] },
    { id: "rj09-l03-f7", front: "News of a death", back: "إنا لله وإنا إليه راجعون، الله يرحمه", concepts: ["rj09.listening"] },
    { id: "rj09-l03-f8", front: "An elder recalls the old days", back: "يا حليلها، then ask a question to invite more", concepts: ["rj09.listening"] },
    { id: "rj09-l03-f9", front: "خير الكلام...", back: "ما قل ودل: the best speech is brief and to the point.", concepts: ["rj09.story-shape"] },
    { id: "rj09-l03-f10", front: "An elder gets a detail wrong in his story", back: "Let it go. Never correct him in front of the room.", concepts: ["rj09.listening"] },
  ],
};

export default lesson;
