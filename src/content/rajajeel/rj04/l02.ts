import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj04-l02",
  title: "Where to sit and how to talk: seating, conversation, phones and politics",
  summary:
    "Where you sit says how you see yourself; how you talk says whether you were raised in majlis. Learn صدر المجلس and the modest seat, the rules of the floor (elders first, no interrupting, no side talk), what the phone does to a room, what stays inside the diwaniya, and how to handle election and political talk as a ministry employee.",
  minutes: 40,
  objectives: [
    "You can choose your seat correctly and give it up gracefully when an elder or guest arrives.",
    "You can apply the conversation rules of the diwaniya: listen first, do not interrupt, include everyone, no backbiting.",
    "You can use your phone without offending the room.",
    "You can take part in political and election talk without exposing yourself or your ministry.",
  ],
  concepts: [
    { id: "rj04.sadr", name: "صدر المجلس and the modest seat", description: "The head of the room, usually facing the entrance, is for elders and honoured guests; a young man sits lower, nearer the door, and moves up only when the host insists.", competency: "rj-majlis", related: ["rj04.floor"] },
    { id: "rj04.floor", name: "The floor in a diwaniya", description: "One conversation at a time; elders speak and are not interrupted; nobody is excluded by side talk or a language others do not share; no backbiting.", competency: "rj-majlis", related: ["rj04.sadr", "rj04.amana"] },
    { id: "rj04.amana", name: "What is said stays (المجالس بالأمانة)", description: "Talk in a diwaniya is treated as a trust: you do not quote, record or post what others said there without their permission.", competency: "rj-majlis", related: ["rj04.floor", "rj04.politics"] },
    { id: "rj04.politics", name: "Political and election talk", description: "Diwaniyas are Kuwait's traditional forum for political discussion and campaigning; take part as a listener and with measured opinions, never with insult, and with extra care as a government employee.", competency: "rj-majlis", related: ["rj04.amana"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The geometry of the room, and the rules of the floor",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In a ministry meeting your rank sets the seating; in a diwaniya you set it yourself, and everyone sees what you chose. The same room will contain your elders, men who know your director, and sometimes a candidate or an official. Sitting modestly, listening well and keeping what you hear to yourself is how a young man earns a voice there, and it is also what protects you as a government employee.`,
        },
        {
          kind: "md",
          md: md`### صدر المجلس and the modest seat

Seats in a diwaniya run along the walls. The **صدر المجلس** is the head of the room, usually the wall facing the entrance. It is where the **elders and honoured guests** sit. Seats nearer the door are lower.

- **A young man sits lower**, towards the door, especially on a first visit.
- **The host may insist** you move up: تفضل هني or تعال فوق. Decline once politely (لا والله، مرتاح هني); if he insists again, accept. Refusing a host twice turns modesty into a refusal of his hospitality.
- **Give up your seat** when an elder arrives and the good seats are taken. Stand, offer it with a gesture or تفضل يا عمي.
- **Do not make a man get up for you.** A hadith in al-Bukhari and Muslim forbids making a man rise from his seat so you can sit in it. If you step out briefly, your seat is still yours when you return.
- **How you sit.** Do not stretch your legs out towards others, especially elders, and do not point the soles of your feet at anyone. Sit upright when an elder addresses you.

### The rules of the floor

A diwaniya is one conversation, sometimes two or three in a big room, but each one has a floor. Four rules keep it:

1. **Elders and the host lead.** Let the older men open topics. A young man speaks when asked, or adds briefly to a topic already open.
2. **Do not interrupt**, especially an elder. If you must, السموحة first. If someone interrupts you, let him finish.
3. **Do not exclude anyone.** A well-known hadith (al-Bukhari and Muslim) says that when there are three, two should not talk privately leaving the third out. Whispering, a side conversation, or switching to English with your friend while an elder sits beside you does exactly that.
4. **No backbiting (الغيبة).** Discussing an absent man's faults is forbidden in Islam (Qur'an, al-Hujurat 49:12), and in a small society it travels back to him. Criticise decisions, not people's private lives.

### What is said stays

**المجالس بالأمانة** is a widely used saying: talk in a majlis is a trust. Men speak openly in diwaniyas because they expect it will not be quoted. That is why you **do not record, photograph or post** from a diwaniya without asking, and why you never repeat "بو فلان said in X's diwaniya that...". The right of Kuwaitis to meet privately has constitutional protection (Article 44 of the Constitution), and the openness of the diwaniya depends on that trust.

### The phone

| Do | Do not |
|---|---|
| Silent mode before entering | Ringtones, voice notes on speaker |
| Step outside for a call, with عن إذنكم | Talk on the phone in the middle of the room |
| A quick glance when the conversation has moved away from you | Scroll while an elder is speaking to you or the group |
| Ask before any photo: تسمحون نصور؟ | Photograph men or the room and post it |

### Election and political talk

Diwaniyas have long been where Kuwaitis discuss politics: candidates tour them during election campaigns, open their own for the campaign period, and are judged there. Politics is a normal diwaniya topic. Three limits:

- **The Emir is not a subject for criticism.** Criticising or insulting the Emir is a criminal offence in Kuwait. Do not joke about it either.
- **You are a government employee.** Do not criticise your minister, your وكيل or your colleagues by name in a diwaniya, and do not share internal ministry information (tenders, decisions not yet announced). What you say will be repeated, with your name and your ministry attached.
- **Disagree with ideas, calmly.** Political talk can heat up. Make your point once, briefly, then listen. A man who stays calm while others shout gains standing.

The political setting changes over time. In May 2024 the Emir dissolved the National Assembly and suspended some articles of the Constitution for up to four years, which changed how political talk sounds in many diwaniyas. Read the room before you speak.`,
        },
        {
          kind: "matrix",
          title: "Should you say it in the diwaniya?",
          xAxis: ["Close circle you know well", "Mixed room, people you do not know"],
          yAxis: ["Low sensitivity", "High sensitivity"],
          cells: [
            { label: "Careful, briefly", detail: "Even among friends: opinions on politics, no names of officials, no internal ministry information." },
            { label: "Do not", detail: "Criticism of named officials or your ministry, anything about the Emir, family matters of others, internal information." },
            { label: "Talk freely", detail: "Sport, travel, work in general, news everyone has read, your own projects in public terms." },
            { label: "Talk, and listen more", detail: "General news, sport, weather, public projects; let the elders lead; ask questions." },
          ],
          caption: "Top row is high sensitivity, bottom row low. The right-hand column is where most first visits are: listen more than you talk.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: replies during the sitting, and a conversation repaired",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "During the sitting: what is said and what you answer",
            pairs: [
              { say: "تفضل هني (the host invites you to a higher seat)", reply: "لا والله، مرتاح هني", note: "Decline once. If he insists again, accept with تسلم and move." },
              { say: "يا فلان! (someone calls your name)", reply: "لبيه", note: "Also سم or نعم. لبيه is warm and very common in Kuwait." },
              { say: "عن إذنكم (a man excuses himself to take a call or leave)", reply: "تفضل", note: "Some say إذنك معك; check what your family uses." },
              { say: "السموحة (someone apologises, for example for interrupting)", reply: "مسموح", note: "Also ما عليه or حياك." },
              { say: "الحمد لله (a man sneezes and praises God)", reply: "يرحمك الله", note: "He then replies يهدينا ويهديكم الله ويصلح بالكم, or يهديكم الله ويصلح بالكم." },
              { say: "قال النبي... (someone quotes the Prophet)", reply: "صلى الله عليه وسلم", note: "Said quietly by those listening whenever the Prophet is mentioned." },
              { say: "توفى بو فلان (news of a death)", reply: "إنا لله وإنا إليه راجعون، الله يرحمه", note: "rj05 covers condolences in full." },
              { say: "المرحوم أبوي كان يقول... (a man mentions his late father)", reply: "الله يرحمه", note: "Every mention of the dead gets a prayer." },
              { say: "شرايك؟ (an elder asks your opinion)", reply: "والله يا عمي، أشوف إن...", note: "Brief, respectful framing; give your view in two or three sentences, then stop." },
              { say: "تسمحون نصور؟ (someone asks to take a photo)", reply: "تفضل", note: "Or decline politely. When you want a photo, you ask the same way first." },
            ],
          },
          caption: "These come up in every sitting. لبيه, يرحمك الله and الله يرحمه should come out without thought.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "A conversation that went wrong, rebuilt",
          given: md`At a friend's family diwaniya, the friend's uncle is talking about a new power plant he read about. You know the project from work. You cut in: "That's not right, actually the tender was delayed because the minister..." and explain the internal reasons, then turn to your friend and continue in English about the evaluation committee. Your phone buzzes twice and you answer the second call in your seat.`,
          steps: [
            { md: md`**The interruption.** You cut off an elder mid-sentence and corrected him in front of the room. Rebuilt: let him finish, then السموحة يا عمي، إذا تسمح أضيف شي صغير.` },
            { md: md`**The internal information.** Reasons for a delay that the ministry has not announced, and the minister's role in it, are not yours to share. Rebuilt: say only what is public ("المشروع للحين في مرحلة الطرح، وإن شاء الله يمشي") or nothing.` },
            { md: md`**The side conversation in English.** Two talking privately while the uncle sits by breaks the rule of three, and English adds distance. Rebuilt: stay in the room's conversation, in Arabic.` },
            { md: md`**The phone.** Answering in your seat makes the room listen to your call. Rebuilt: let it ring silently; if you must take it, stand, عن إذنكم, and step outside.` },
          ],
          result: md`Rebuilt: you listen until the uncle finishes, then: السموحة يا عمي، أنا أشتغل بالوزارة، والمشروع زين وإن شاء الله نشوفه قريب. You add nothing internal, nobody is excluded, the phone stays silent, and the uncle is honoured rather than corrected. If he asks for more, حياك الله في الوزارة يا عمي, or speak only about what has been announced.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real diwaniyas",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Taking the head of the room** on a first visit, or not moving when an elder arrives.
- **Correcting an elder in public.** Even when you are right. Add, do not correct: إذا تسمح يا عمي...
- **Being the ministry's spokesman.** People will ask you about electricity cuts, tariffs, tenders and jobs. Speak only about what is public; you can say والله ما عندي علم أكيد.
- **Reporting the diwaniya.** Quoting a named man's remarks elsewhere, or a WhatsApp message beginning "in X's diwaniya tonight...", breaks the trust that keeps diwaniyas open.
- **Heated politics.** Raising your voice, or pressing a point after it has been made once.`,
        },
        {
          kind: "checklist",
          title: "During the sitting",
          items: [
            "I sat lower than the elders and moved when one arrived.",
            "I spoke when asked, briefly, and let elders finish.",
            "No side talk in English while others sat by.",
            "No backbiting, no named criticism of officials, nothing internal from the ministry.",
            "Phone silent; calls taken outside with عن إذنكم.",
            "No photos without asking, and nothing posted.",
          ],
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before relying on these",
          md: md`- **المجالس بالأمانة** is used everywhere as a saying. It is also narrated as a hadith in Sunan Abi Dawud; scholars differ on the grading of that narration, so quote it as a saying unless you have checked it.
- **The political situation** described here is as of late 2026. Check the current status of the National Assembly before relying on it.
- **Replies such as إذنك معك and مسموح** are common in the Gulf, but families differ. Ask an older relative which your family uses.`,
        },
        {
          kind: "question",
          question: {
            id: "rj04-l02-p1",
            type: "short",
            prompt: md`In a neighbour's diwaniya, an older man you do not know well turns to you: إنت بالوزارة صح؟ ليش الكهرباء تنقطع بالصيف؟ ومتى تخلص مشاريع الطاقة الشمسية؟ Other men stop talking to listen. Write what you would say (in Kuwaiti Arabic), in four to six sentences, and add one line in English explaining what you deliberately left out.`,
            rubric: [
              "Opens respectfully (يا عمي or his kunya) and thanks or acknowledges the question rather than defending.",
              "Says only what is public or general (summer demand, projects under way), without internal information, figures not announced, or blame of named officials.",
              "Does not criticise the minister, the ministry or colleagues, and does not overpromise dates.",
              "Is brief (four to six sentences) and hands the floor back (for example by asking his view or offering to help with a specific matter).",
              "Register is warm and respectful Kuwaiti, not formal fusha or English.",
              "The English note correctly identifies what was withheld (internal reasons, unannounced dates, names) and why.",
            ],
            modelAnswer: md`والله يا عمي سؤالك في محله، والكل يسأل عنه. بالصيف الأحمال توصل لأعلى مستوى بسبب المكيفات، والوزارة تشتغل على زيادة الإنتاج وتقوية الشبكة. ومشاريع الطاقة الشمسية بعضها شغال وبعضها للحين بمراحل الطرح والتنفيذ، وإن شاء الله نشوف نتايجها بالسنين الياية. والمواعيد الرسمية تطلع من الوزارة، فما أحب أقول شي مو أكيد. وإذا عندك موضوع معين يخصك، حياك الله، أخدمك بالي أقدر عليه.

(Left out: any internal reason for specific cuts, tender details and dates not announced, and anything about the minister or colleagues by name, because what I say here will be repeated with my name and my ministry attached.)`,
            explanation: md`The strong answer honours the question, stays public and general, avoids dates and names, and ends with an offer of personal help, which is a form of الفزعة without turning you into the ministry's spokesman.`,
            concepts: ["rj04.politics", "rj04.floor", "rj04.amana"],
            difficulty: 3,
          },
        },
        { kind: "sources", refs: ["rj04-r1", "rj04-r2", "rj04-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj04-l02-q1",
      type: "mcq",
      prompt: md`Where is **صدر المجلس**, and who sits there?`,
      options: [
        "Next to the door; the host's sons",
        "The head of the room, usually facing the entrance; elders and honoured guests",
        "Anywhere the first arrival chooses",
        "Beside the coffee server; the youngest men",
      ],
      answer: 1,
      explanation: md`The head of the room is for elders and honoured guests. A young man sits lower, nearer the door.`,
      concepts: ["rj04.sadr"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj04-l02-q2",
      type: "decision",
      prompt: md`The host says to you, a young first-time guest: **تفضل هني**, pointing to a seat near his father at the head of the room. What do you do?`,
      options: [
        { text: "Decline once (لا والله، مرتاح هني); if he insists, say تسلم and move.", score: 1, feedback: "Modesty first, then accepting his hospitality. Refusing twice becomes a refusal of the host." },
        { text: "Move at once without a word.", score: 0.5, feedback: "Acceptable, but a token modest refusal is the expected courtesy for a young guest." },
        { text: "Refuse firmly every time he asks.", score: 0.1, feedback: "Repeated refusal rejects his hospitality and embarrasses him in front of the room." },
      ],
      explanation: md`The pattern is modest refusal, then acceptance if he insists.`,
      concepts: ["rj04.sadr"],
      difficulty: 2,
    },
    {
      id: "rj04-l02-q3",
      type: "multi",
      prompt: "Which of these break the rules of the floor? (Select all that apply.)",
      options: [
        "Talking in English with your friend while an elder sits beside you",
        "Letting an elder finish before adding a point",
        "Discussing an absent man's private faults",
        "Correcting an elder's facts in front of the room",
        "Saying السموحة before you add something",
      ],
      answer: [0, 2, 3],
      explanation: md`Side talk excludes; backbiting is forbidden and travels back; public correction shames the elder. Waiting and asking permission are the right way to add.`,
      concepts: ["rj04.floor"],
      difficulty: 1,
    },
    {
      id: "rj04-l02-q4",
      type: "mcq",
      prompt: md`A man sneezes and says **الحمد لله**. What do you say?`,
      options: ["صحة", "يرحمك الله", "الله يرحمه", "سلامات"],
      answer: 1,
      explanation: md`يرحمك الله, and he replies يهديكم الله ويصلح بالكم. الله يرحمه is for the dead.`,
      concepts: ["rj04.floor"],
      difficulty: 1,
    },
    {
      id: "rj04-l02-q5",
      type: "decision",
      prompt: md`In a diwaniya, someone asks you why a ministry tender you work on was cancelled. The reason has not been announced. Best reply?`,
      options: [
        { text: "والله القرار من الإدارة، وإن شاء الله تطلع التفاصيل رسمياً قريب.", score: 1, feedback: "Honest, polite, and nothing internal disclosed." },
        { text: "Explain the internal reason, asking them to keep it between them.", score: 0, feedback: "Diwaniya talk travels. You would be the source, by name." },
        { text: "Criticise the decision and the people who made it.", score: 0, feedback: "Named criticism of your own ministry, in public, harms you and them." },
      ],
      explanation: md`Speak only about what is public. A polite non-answer protects you, your colleagues and the trust placed in you.`,
      concepts: ["rj04.politics", "rj04.amana"],
      difficulty: 2,
    },
    {
      id: "rj04-l02-q6",
      type: "mcq",
      prompt: "Someone calls your name across the diwaniya. Which reply is warm and very common in Kuwait?",
      options: ["شنو؟", "لبيه", "إيش؟", "Yes?"],
      answer: 1,
      explanation: md`لبيه (also سم or نعم). شنو؟ alone sounds abrupt; إيش is not Kuwaiti.`,
      concepts: ["rj04.floor"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj04-l02-f1", front: "صدر المجلس", back: "The head of the room, usually facing the entrance: for elders and honoured guests.", concepts: ["rj04.sadr"] },
    { id: "rj04-l02-f2", front: "The host insists you move up", back: "Decline once (لا والله، مرتاح هني), accept if he insists again (تسلم).", concepts: ["rj04.sadr"] },
    { id: "rj04-l02-f3", front: "Rule of three", back: "When three sit together, two do not talk privately leaving the third out (hadith, al-Bukhari and Muslim). Side talk in English does this.", concepts: ["rj04.floor"] },
    { id: "rj04-l02-f4", front: "الحمد لله (after a sneeze)", back: "يرحمك الله. He replies يهديكم الله ويصلح بالكم.", concepts: ["rj04.floor"] },
    { id: "rj04-l02-f5", front: "Someone calls your name", back: "لبيه (or سم, نعم)", concepts: ["rj04.floor"] },
    { id: "rj04-l02-f6", front: "المجالس بالأمانة", back: "What is said in a majlis is a trust: do not quote, record or post it.", concepts: ["rj04.amana"] },
    { id: "rj04-l02-f7", front: "Phone in the diwaniya", back: "Silent before entering; calls outside with عن إذنكم; no scrolling while an elder talks; ask before photos.", concepts: ["rj04.floor"] },
    { id: "rj04-l02-f8", front: "Three political limits", back: "Nothing against the Emir; no named criticism of your ministry or officials; make your point once, calmly.", concepts: ["rj04.politics"] },
    { id: "rj04-l02-f9", front: "Mention of a dead man", back: "الله يرحمه. News of a death: إنا لله وإنا إليه راجعون.", concepts: ["rj04.floor"] },
    { id: "rj04-l02-f10", front: "Adding to an elder's point", back: "Let him finish, then السموحة يا عمي، إذا تسمح أضيف شي. Add, do not correct.", concepts: ["rj04.floor"] },
  ],
};

export default lesson;
