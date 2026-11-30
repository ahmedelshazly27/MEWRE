import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj09-l04",
  title: "Humour, الطقطقة, and the topics that need care",
  summary:
    "Kuwaiti majlis talk is full of humour, and الطقطقة (teasing) is how friends show closeness. Learn how to tease and be teased, where the lines are (elders, families, origins, appearance, absent people), the religious limits on mockery and backbiting, why what is said in a majlis stays there, and how to handle politics and religion without losing friends or breaking the law.",
  minutes: 40,
  objectives: [
    "You can take a tease well and return one at the right level, and recognise when teasing has become hurtful.",
    "You can name the lines teasing must not cross and the religious basis for them (الحجرات 11 and 12).",
    "You can apply the confidentiality of the majlis and avoid غيبة and نميمة.",
    "You can join, cool down and exit a political or religious argument in a diwaniya with set phrases.",
  ],
  concepts: [
    { id: "rj09.tagtaga", name: "الطقطقة (teasing)", description: "Playful teasing among friends and peers. It signals closeness when it stays light, mutual and among equals; it becomes bullying when it targets the weak, the absent, origins, families or real flaws.", competency: "rj-dialect", related: ["rj09.joke-limits"] },
    { id: "rj09.joke-limits", name: "The limits of humour", description: "No mocking elders, families, women, tribe or origin, sect, real disabilities or the absent; no lying to make people laugh. Grounded in الحجرات 11 (no mockery or insulting nicknames) and the hadith against lying to amuse.", competency: "rj-dialect", related: ["rj09.tagtaga", "rj09.majlis-trust"] },
    { id: "rj09.majlis-trust", name: "The majlis is a trust", description: "What is said in a majlis is not carried outside it, recorded or posted. Speaking about absent people is limited by the ban on غيبة (backbiting) and نميمة (carrying tales).", competency: "rj-majlis", related: ["rj09.joke-limits", "rj09.sensitive-topics"] },
    { id: "rj09.sensitive-topics", name: "Politics and religion in the majlis", description: "Political talk is normal in diwaniyas, but personal attacks, sectarian or tribal remarks and anything touching the Amir are off limits. Cool a heated argument with صلوا على النبي or وحدوا الله, and exit with grace.", competency: "rj-majlis", related: ["rj09.majlis-trust"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why teasing bonds, and where it breaks",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`If you cannot take a طقطقة, your friends will stop teasing you, and that is a sign you are being treated as an outsider. If you tease the wrong person, you can damage a friendship or a family tie for years. The same evening may bring a heated argument about a minister or a parliament decision. A man who can laugh, stop the laughing at the right line, and calm a political argument with one phrase is the man every diwaniya wants back.`,
        },
        {
          kind: "md",
          md: md`### What الطقطقة does

**الطقطقة** (verb: يطقطق على) is light, playful teasing. Researchers on conversational joking (for example Boxer and Cortés-Conde, 1997) describe a spectrum from **bonding** to **biting**: teasing builds closeness when both sides know it is play and the target can answer back, and it wounds when one side has the power or the target cannot reply.

That gives three simple tests before you tease:

1. **Equals?** Peers tease peers. A younger man does not tease an elder; a manager teasing a junior in front of others is not play.
2. **Can he answer back?** Tease about things he can laugh at and return: his football team, his driving, his love of a certain restaurant. Not about things he cannot change or did not choose.
3. **Is he here?** Teasing someone absent is not teasing. It is غيبة.

### The lines

| Never tease about | Why |
|---|---|
| An elder, or someone's father or mother | احترام الكبير; it touches the family's honour |
| Women of a family | الحشمة; even mentioning them in jest is out of place |
| Tribe, family name, origin, حضر or بدو, nationality | These touch identity and can split a room |
| Sect or religion | Sectarian remarks divide and in Kuwait can be a legal matter |
| Real disabilities, illness, weight, appearance he cannot change | He cannot answer back; it is cruelty, not play |
| Someone absent | It is غيبة |
| Money troubles, a divorce, a failure that still hurts | Private pain is not material |

### The religious limits

- **The Qur'an, al-Hujurat 49:11:** «يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَسْخَرْ قَوْمٌ مِّن قَوْمٍ عَسَىٰ أَن يَكُونُوا خَيْرًا مِّنْهُمْ... وَلَا تَلْمِزُوا أَنفُسَكُمْ وَلَا تَنَابَزُوا بِالْأَلْقَابِ». No mockery of others and no insulting nicknames.
- **Al-Hujurat 49:12:** «وَلَا يَغْتَب بَّعْضُكُم بَعْضًا». No backbiting (**غيبة**): saying about an absent person what he would dislike, even if true.
- **Joking without lying.** The Prophet joked, and when his companions remarked on it he said «إني لا أقول إلا حقا» (al-Tirmidhi). He also warned against the one who lies to make people laugh: «ويل للذي يحدث فيكذب ليضحك به القوم، ويل له، ويل له» (Abu Dawud and al-Tirmidhi).
- **Speak well or stay silent.** «من كان يؤمن بالله واليوم الآخر فليقل خيرا أو ليصمت» (al-Bukhari and Muslim).

### The majlis is a trust

What is said in a diwaniya stays there. This is captured in the common saying **المجالس بالأمانة** (gatherings are held in trust): you do not repeat what a man said in confidence, you do not record the room, and you do not post what was said. Carrying words from one person to another to stir trouble is **نميمة**, which is condemned even more strongly than غيبة.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check the grading and the phrasing",
          md: md`- **المجالس بالأمانة** is narrated as a hadith in Sunan Abi Dawud, and its chain is graded weak by a number of scholars; the meaning is widely accepted and the phrase is used as a saying. Some say المجالس أمانات. If you quote it as a hadith, check the grading on sunnah.com first; as a saying it is safe.
- **صلوا على النبي** and **وحدوا الله** as phrases to calm an argument are used across the Gulf and the wider Arab world. Replies vary: اللهم صل وسلم عليه or عليه الصلاة والسلام; لا إله إلا الله.
- **عمك أصمخ** ("your uncle is deaf"), said jokingly when someone pretends not to hear a request, is a well-known Kuwaiti expression in its use; its origin story is told in different ways. Do not claim one.`,
        },
        {
          kind: "matrix",
          title: "Is this teasing or something else?",
          xAxis: ["Target is present and can answer back", "Target is absent or cannot answer back"],
          yAxis: ["About something serious (family, origin, flaw)", "About something light (habits, team, choices)"],
          cells: [
            { label: "Bonding: الطقطقة", detail: "His team lost again; he is always late; his car is older than him. Light, mutual, laughed at together." },
            { label: "Backbiting in a joke's clothes", detail: "Joking about an absent friend's habits is still غيبة. Wait until he is here, or drop it." },
            { label: "Biting", detail: "His family, his tribe, his weight, his divorce, to his face. It humiliates even if he laughs." },
            { label: "Never", detail: "Mocking an absent person's family, origin or misfortune. Damages you, him and the room." },
          ],
          caption: "Only the top-left box is الطقطقة. Everything else is something the room will remember about you.",
        },
        {
          kind: "md",
          md: md`### Politics and religion

Politics is a normal diwaniya topic in Kuwait, and has been for generations: candidates have long toured diwaniyas, and diwaniyas were a space for public debate. Religion comes up too, usually as advice, stories or questions. Both need three rules:

1. **Argue ideas, not people.** Criticising a decision is talk; insulting a person, a family or a group is a quarrel.
2. **Stay away from the red lines.** The Constitution (Article 54) makes the person of the Amir immune and inviolable: «ذاته مصونة لا تمس». Kuwaiti law also penalises insulting the Amir and inciting sectarian or tribal hatred, and remarks recorded at gatherings or posted online have led to prosecutions. Sectarian and tribal remarks also split friendships for good.
3. **Know when you do not know.** On a religious ruling you are unsure of, the answer is **الله أعلم**, or "ask a scholar". Debating fiqh without knowledge is a bad look.

The phrase **الشيوخ أبخص** ("the sheikhs know best") is a well-known Kuwaiti saying. It can be sincere (deferring to the rulers' judgement) or ironic (ending a political argument with a shrug). Hear which one it is from the tone; do not use it ironically yourself in a room you do not know.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: taking a tease, cooling a room",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Teasing, calming and exiting",
            pairs: [
              { say: "قاعد يطقطق عليك", reply: "خله، يوم له ويوم عليه", note: "Taking it in good humour, with a promise of a return. Smile." },
              { say: "(A friend teases you about always being late)", reply: "ههه، الله يهداك، أحسن من اللي ما يجي", note: "Laugh, one light line back, move on." },
              { say: "(The teasing keeps going and starts to sting)", reply: "خلاص عاد", note: "Kuwaiti for that is enough now. Said with a smile, it ends the round." },
              { say: "(A friend pretends not to hear your request)", reply: "شفيك؟ عمك أصمخ؟", note: "Well-known Kuwaiti jibe among peers only. See the unverified note." },
              { say: "صلوا على النبي", reply: "اللهم صل وسلم عليه", note: "The standard call to calm a heated argument. Also: عليه الصلاة والسلام." },
              { say: "وحدوا الله", reply: "لا إله إلا الله", note: "Same use: cool the room." },
              { say: "شرايك في قرار الوزير؟", reply: "والله له إيجابيات وعليه ملاحظات، بس خلنا نشوف التطبيق", note: "A balanced answer on a political question in a mixed room." },
              { say: "(Someone starts mocking an absent man)", reply: "الله يذكره بالخير، خلونا منه", note: "A soft stop to غيبة without lecturing." },
              { say: "هالكلام بيني وبينك", reply: "أكيد، المجالس بالأمانة", note: "A confidence: reassure him and keep it." },
              { say: "(A religious ruling you are not sure of)", reply: "الله أعلم، الأحسن نسأل شيخ", note: "Never improvise a fatwa in a majlis." },
              { say: "(An argument has become personal)", reply: "يا جماعة، الاختلاف ما يفسد للود قضية", note: "A well-known modern Arabic saying for agreeing to disagree." },
            ],
          },
          caption: "Practise the tone, not just the words: the same خلاص عاد can be warm or cold.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one moment apart: a tease that goes too far",
          given: md`At a friends' diwaniya, the group is teasing a friend, فيصل, about his new car. It is light and he is laughing. Then one of the group adds a remark about فيصل's family's origins. فيصل's smile goes; two of the elders present look up.`,
          steps: [
            { md: md`**See the line.** Car: light, he can answer back. Family origin: identity, family honour, and it can split the room. The tease has moved from the top-left box to the bottom-left.` },
            { md: md`**Do not laugh.** Even a polite laugh is read as agreement. Keep your face neutral.` },
            { md: md`**Stop it lightly, without shaming the joker.** "خلاص عاد، خلونا في السيارة" brings the topic back to where the joke was fine. A smile keeps it from sounding like a lecture.` },
            { md: md`**Restore فيصل.** Say something warm about him or his family: "والله فيصل وأهله ما عليهم كلام." This shows the room, and the elders, where you stand.` },
            { md: md`**Change the subject.** Use على طاري to move on: "على طاري السيارات، شفتوا الشارع الجديد؟"` },
            { md: md`**Privately, later.** If the joker is a close friend, a quiet word afterwards: "ترى زعلته، ما تسوى." Not in front of the room.` },
          ],
          result: md`You protected a friend's dignity without humiliating the joker, gave the elders the signal they were looking for, and moved the evening on in four short lines. That is الشهامة in conversation: stepping in for someone who has been wronged.`,
        },
        { kind: "scenario", scenario: "rj09-s2" },
      ],
    },
    {
      layer: "field",
      title: "In real life: WhatsApp, the office, the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### The same rules in other places

| Setting | What to watch |
|---|---|
| Family WhatsApp group | No forwarded political or sectarian content; no jokes on a thread about illness or a death; never forward a private message |
| Friends' WhatsApp group | Teasing is fine among equals; a screenshot of a joke about someone can travel. Write only what you would say in front of him |
| The ministry | No teasing a junior in front of others; no political opinions about your own minister or ministry decisions in meetings or on record |
| A diwaniya you visit for the first time | Listen more; no teasing until you know the room; no political or religious opinions until you know who is there |
| An election season diwaniya | Candidates and supporters are present; ask questions, do not attack anyone |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Recording the diwaniya.** Filming or recording a conversation without everyone's agreement breaks the trust of the majlis and, if posted, can create legal trouble for the speakers.
- **Taking a tease badly.** Getting angry or sulking tells the room you are fragile. If it hurts, خلاص عاد with a smile, and deal with it privately.
- **Laughing along with a biting joke.** Silence or a change of topic is the minimum; laughing makes you part of it.
- **Arguing politics with an elder.** You may give a view if asked. You do not argue him down in front of the room.
- **Carrying words.** "Did you know فلان said this about you?" is نميمة, whatever your intention.`,
        },
        {
          kind: "checklist",
          title: "Humour and sensitive topics",
          items: [
            "I tease only equals, about things they can laugh at, and only when they are present.",
            "I can take a tease with a smile and one light line back.",
            "I have خلاص عاد and على طاري ready to stop a tease or change the subject.",
            "I never repeat, record or post what was said in a majlis.",
            "In political talk I argue ideas, not people, and I never touch the Amir, sects or tribes.",
            "On religious rulings I am unsure of, I say الله أعلم.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj09-l04-p1",
            type: "short",
            prompt: md`At your uncle's diwaniya, two men in their forties start arguing about a recent government decision. Voices rise and one says something personal about the other's family. Your uncle, the host, is out of the room taking a call. Several elders are present. Write what you would say (Kuwaiti Arabic, two to four short lines) and then, in English, two sentences on why you said it in that order and why you did not give your own opinion.`,
            rubric: [
              "Uses a recognised calming phrase (صلوا على النبي or وحدوا الله) and expects the reply.",
              "Separates the idea from the personal attack (for example الاختلاف ما يفسد للود قضية, or a line that the topic is the decision, not families).",
              "Does not take sides or give his own political opinion while tempers are high.",
              "Moves the room on (a change of subject, coffee, على طاري) or defers to an elder present.",
              "Keeps a respectful register towards older men (يا جماعة الخير, يا بو فلان), not scolding them.",
              "The English explanation covers calming first, defending dignity second, and why a younger man's opinion would add fuel.",
            ],
            modelAnswer: md`Me: "يا جماعة الخير، صلوا على النبي." (Room: اللهم صل وسلم عليه.)
Me: "الاختلاف ما يفسد للود قضية، والكلام عن القرار مو عن الأهل."
Me, turning to the eldest: "يا بو عبدالله، إنت شفت قرارات مثلها أيام أول، شلون مرت؟" (Then I pour coffee for the two men.)

Why: calming the room comes first, then drawing the line between the decision and the family, then handing the conversation to the eldest so the topic cools on its own. I did not give my opinion because a younger man taking sides in a heated argument between older men adds fuel and looks like he is judging them.`,
            explanation: md`The calming phrase works because everyone must reply to it, which interrupts the heat. The line about families defends dignity without blaming either man. Handing the floor to an elder, and serving coffee, gives the room a way out. If the host returns, step back and let him take over.`,
            concepts: ["rj09.sensitive-topics", "rj09.joke-limits"],
            difficulty: 3,
          },
        },
        { kind: "sources", refs: ["rj09-r7", "rj09-r8", "rj09-r9"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj09-s2",
      title: "The new face in the diwaniya",
      context: md`You are visiting a friend's diwaniya for the first time. About fifteen men are present, most of whom you do not know. The talk is lively and there is a lot of teasing.`,
      start: "a",
      concepts: ["rj09.tagtaga", "rj09.joke-limits", "rj09.majlis-trust", "rj09.sensitive-topics"],
      nodes: {
        a: {
          md: md`Your friend introduces you. One of the regulars says, laughing: "هذا اللي يشتغل في الوزارة؟ عيل نبي واسطة!" The room laughs.`,
          choices: [
            { text: "Laugh along and reply lightly: \"ههه، أبشر، بس الدور طويل!\"", score: 10, feedback: "You took the tease well and returned it at the same level. You are now part of the room.", next: "b" },
            { text: "Explain seriously that you do not do wasta and the ministry has procedures.", score: 3, feedback: "Correct in substance, but a serious answer to a joke tells the room you cannot take one.", next: "b" },
            { text: "Ignore it and look at your phone.", score: 1, feedback: "Ignoring a tease reads as offence or arrogance.", next: "b" },
          ],
        },
        b: {
          md: md`Later, the group starts joking about a regular who is not there tonight, about his marriage problems.`,
          choices: [
            { text: "Do not laugh; say lightly: \"الله يصلح حاله، خلونا منه\", and change the subject.", score: 10, feedback: "A soft stop to غيبة without lecturing strangers.", next: "c" },
            { text: "Laugh politely so as not to seem stiff on your first visit.", score: 2, feedback: "Laughing at an absent man's private pain makes you part of the backbiting.", next: "c" },
            { text: "Tell them firmly that this is غيبة and haram.", score: 5, feedback: "Right in principle, but lecturing a room of strangers on your first visit is heavy. A soft stop works better.", next: "c" },
          ],
        },
        c: {
          md: md`The talk moves to politics. Someone asks you directly: "شرايك في الحكومة الحين؟" The room is clearly divided.`,
          choices: [
            { text: "Give a balanced, short answer about policies, not people, and turn the question back: \"وإنتو شرايكم؟\"", score: 10, feedback: "Ideas not people, short, and you let the room speak. Ideal for a first visit.", next: "d" },
            { text: "Give your full opinion, including on specific ministers by name.", score: 3, feedback: "On a first visit, in a divided room, naming people is how you lose friends you have not made yet.", next: "d" },
            { text: "Say: \"الشيوخ أبخص\" with a knowing smile.", score: 5, feedback: "It ends the question, but the ironic tone in a room you do not know can be misread.", next: "d" },
          ],
        },
        d: {
          md: md`As you leave, a man you just met says quietly: "اللي قلته عن مديري لا يطلع برا، ترى هالكلام بيني وبينك."`,
          choices: [
            { text: "\"أكيد، المجالس بالأمانة.\" And keep it.", score: 10, feedback: "The majlis is a trust. Your reassurance and your silence afterwards are what make you trusted." },
            { text: "\"ولا يهمك\", then mention it to your friend on the drive home since he knows the man.", score: 1, feedback: "Repeating a confidence, even to a friend, is the start of نميمة." },
            { text: "Laugh and say nothing.", score: 4, feedback: "He asked for reassurance. Give it in words." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj09-l04-q1",
      type: "multi",
      prompt: "Which of these are acceptable الطقطقة among close friends? (Select all that apply.)",
      options: [
        "His football team losing again",
        "His always being late",
        "His family's origins",
        "His weight",
        "His very old car",
      ],
      answer: [0, 1, 4],
      explanation: md`Light things he can laugh at and answer back. Origins and body are identity and cruelty, not play.`,
      concepts: ["rj09.tagtaga", "rj09.joke-limits"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj09-l04-q2",
      type: "mcq",
      prompt: md`Which verse is the basis for "no mockery and no insulting nicknames"?`,
      options: ["الحجرات 11", "النساء 86", "البقرة 255", "الحجرات 13"],
      answer: 0,
      explanation: md`الحجرات 49:11: لا يسخر قوم من قوم... ولا تنابزوا بالألقاب. Verse 12 forbids backbiting. النساء 86 is about returning greetings.`,
      concepts: ["rj09.joke-limits"],
      difficulty: 2,
    },
    {
      id: "rj09-l04-q3",
      type: "decision",
      prompt: md`A heated political argument in the diwaniya is turning personal. You are among the younger men. What do you say first?`,
      options: [
        { text: "صلوا على النبي", score: 1, feedback: "Everyone must reply, which breaks the heat. Then draw the line and move on." },
        { text: "Give your own view to settle it.", score: 0.1, feedback: "A younger man's opinion adds fuel." },
        { text: "Tell them both they are being disrespectful.", score: 0.2, feedback: "Scolding older men is itself disrespectful." },
      ],
      explanation: md`The calming phrase works through the reply it demands: اللهم صل وسلم عليه.`,
      concepts: ["rj09.sensitive-topics"],
      difficulty: 1,
    },
    {
      id: "rj09-l04-q4",
      type: "mcq",
      prompt: md`What is غيبة?`,
      options: [
        "Saying about an absent person what he would dislike, even if it is true",
        "Telling a lie about someone",
        "Being absent from the diwaniya for a long time",
        "Teasing someone to his face",
      ],
      answer: 0,
      explanation: md`If it is false it is worse still (بهتان). Carrying words between people to cause trouble is نميمة.`,
      concepts: ["rj09.majlis-trust"],
      difficulty: 1,
    },
    {
      id: "rj09-l04-q5",
      type: "decision",
      prompt: md`Your friends are teasing you about your Dutch accent when you speak English. It is light, but it has gone on for a while. Best move?`,
      options: [
        { text: "Laugh, return one light line, then خلاص عاد with a smile and move the topic on.", score: 1, feedback: "You took it well and ended it without sulking." },
        { text: "Get visibly annoyed so they stop.", score: 0.2, feedback: "It stops the teasing and tells them you are fragile." },
        { text: "Leave the diwaniya early.", score: 0, feedback: "Overreaction to a light tease." },
      ],
      explanation: md`Taking a tease is part of belonging. خلاص عاد ends a round without offence.`,
      concepts: ["rj09.tagtaga"],
      difficulty: 1,
    },
    {
      id: "rj09-l04-q6",
      type: "multi",
      prompt: "Which of these break the trust of the majlis? (Select all that apply.)",
      options: [
        "Recording the conversation on your phone",
        "Telling a friend what another man said about him",
        "Posting a clip of an elder's political remark",
        "Repeating a funny story that the teller told openly and is happy to share",
        "Keeping a confidence you were asked to keep",
      ],
      answer: [0, 1, 2],
      explanation: md`Recording, posting and carrying words break the trust. A story told openly for the room is fine to retell kindly; keeping a confidence is the trust itself.`,
      concepts: ["rj09.majlis-trust"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj09-l04-f1", front: "الطقطقة", back: "Playful teasing among equals, about light things, when he is present.", concepts: ["rj09.tagtaga"] },
    { id: "rj09-l04-f2", front: "خلاص عاد", back: "\"That is enough now\": ends a round of teasing, said with a smile.", concepts: ["rj09.tagtaga"] },
    { id: "rj09-l04-f3", front: "Three tests before you tease", back: "Equals? Can he answer back? Is he here?", concepts: ["rj09.tagtaga", "rj09.joke-limits"] },
    { id: "rj09-l04-f4", front: "صلوا على النبي", back: "اللهم صل وسلم عليه (calms a heated argument)", concepts: ["rj09.sensitive-topics"] },
    { id: "rj09-l04-f5", front: "وحدوا الله", back: "لا إله إلا الله", concepts: ["rj09.sensitive-topics"] },
    { id: "rj09-l04-f6", front: "غيبة vs نميمة", back: "غيبة: speaking ill of the absent. نميمة: carrying words between people to cause trouble.", concepts: ["rj09.majlis-trust"] },
    { id: "rj09-l04-f7", front: "هالكلام بيني وبينك", back: "أكيد، المجالس بالأمانة (then keep it)", concepts: ["rj09.majlis-trust"] },
    { id: "rj09-l04-f8", front: "الحجرات 11", back: "No mockery of others, no insulting nicknames.", concepts: ["rj09.joke-limits"] },
    { id: "rj09-l04-f9", front: "Article 54 of the Kuwaiti Constitution", back: "The Amir's person is immune and inviolable: ذاته مصونة لا تمس.", concepts: ["rj09.sensitive-topics"] },
    { id: "rj09-l04-f10", front: "A religious ruling you are unsure of", back: "الله أعلم، الأحسن نسأل شيخ", concepts: ["rj09.sensitive-topics"] },
    { id: "rj09-l04-f11", front: "الشيوخ أبخص", back: "\"The sheikhs know best\": sincere deference or an ironic shrug; read the tone.", concepts: ["rj09.sensitive-topics"] },
  ],
};

export default lesson;
