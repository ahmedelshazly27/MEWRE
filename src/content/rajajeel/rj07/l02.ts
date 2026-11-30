import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj07-l02",
  title: "Officials, sheikhs and the ministry hierarchy",
  summary:
    "How to address the people above you at the ministry and in public life: طال عمرك, titles such as معالي الوزير, the sheikh, the وكيل and the director, and the office manager who controls access. Then the meeting itself: entering, sitting, opening, speaking, closing and leaving, with the replies to the things seniors say.",
  minutes: 40,
  objectives: [
    "You can address a minister, a sheikh, a وكيل, a director and an office manager correctly in speech.",
    "You can explain what طال عمرك does and when to use it rather than a kunya or a title.",
    "You can run the protocol of a meeting in a senior official's office from waiting room to exit.",
    "You can answer a senior's instructions, thanks and questions with the right formula.",
  ],
  concepts: [
    { id: "rj07.titles", name: "Titles and طال عمرك", description: "طال عمرك is the all-purpose respectful address to anyone senior by rank or age. Formal titles (معالي الوزير، الشيخ, the post) are used when referring to or introducing the person; the kunya only once he invites it.", competency: "rj-respect", related: ["rj07.meeting-protocol", "rj07.elder-address"] },
    { id: "rj07.meeting-protocol", name: "Protocol in a senior's office", description: "Arrive early, wait for the office manager, enter when called, greet first, sit when invited, let him open, state your point briefly, close with تامر على شي طال عمرك؟ and leave.", competency: "rj-respect", related: ["rj07.titles", "rj07.gatekeeper"] },
    { id: "rj07.gatekeeper", name: "The office manager", description: "The مدير المكتب and the secretaries decide when and whether you get in. Treat them with the same courtesy as the official; never go around them.", competency: "rj-respect", related: ["rj07.meeting-protocol"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The ladder of rank and how to address each step",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your projects move when a director, a وكيل مساعد or the وكيل signs. Those men decide in seconds whether you are a serious young engineer or a clumsy one, and they decide it from how you enter, address them and leave, before they read a single slide. The technical content is yours already; this lesson removes the friction around it.`,
        },
        {
          kind: "md",
          md: md`### طال عمرك: the key that fits every senior door

**طال عمرك** (literally "may your life be long") is the respectful address to anyone above you by rank, and to many people above you by age. It is used across Kuwait and the Gulf, in the ministry corridor, in a sheikh's diwaniya and at a counter. It works like "sir" in English, but warmer, because it is a short prayer for the person.

How to use it well:

- **At the opening:** صباح الخير طال عمرك.
- **When you agree or accept:** أبشر طال عمرك، إن شاء الله.
- **When you ask or disagree** (lessons 3 and 4): إذا تسمح لي طال عمرك...
- **At the close:** تامر على شي طال عمرك؟

Once or twice in each exchange is natural; at the end of every sentence it starts to sound like flattery.

### Who is who, and how to address him

| Person | Referring to him or introducing him | Speaking to him | Note |
|---|---|---|---|
| The minister | معالي الوزير | طال عمرك (or معالي الوزير in a formal opening) | You will rarely speak first; answer what he asks |
| A member of the ruling family | الشيخ فلان | طال عمرك، or يا شيخ | Members of the Al Sabah family carry the title الشيخ |
| The undersecretary (وكيل الوزارة) | الوكيل، or by his title and name | طال عمرك | His kunya only if he invites it, and not in a formal meeting |
| An assistant undersecretary (وكيل مساعد) | الوكيل المساعد لقطاع ... | طال عمرك، or his kunya once invited | |
| The director (مدير الإدارة) | المدير، or المهندس فلان / الدكتور فلان | طال عمرك، يا بو فلان, or his title | Most directors you work with daily settle into the kunya |
| The office manager (مدير المكتب) and secretaries | الأخ فلان | His kunya or his name with respect | The gatekeeper; lesson section 3 |
| An older colleague of lower grade | Kunya or يا عمي | Kunya or يا عمي | Age keeps its respect regardless of grade |

**Titles of profession** are used constantly at the ministry: **يا دكتور** for anyone with a doctorate, **المهندس فلان** or **يا مهندس** for engineers, **يا أستاذ** for others. Using a man's title correctly is a small way to honour his name.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Written titles: check the ministry's own templates",
          md: md`Speech is forgiving; written protocol is not. Forms of address in official letters (for example whether a وكيل is written as السيد الوكيل or سعادة الوكيل, the use of معالي for a minister, the honorifics for the Amir, the Crown Prince and the Prime Minister, and the closing المحترم) follow the government's and the ministry's conventions, which this lesson does not reproduce in full. Before writing to a senior office, copy the form from a recent approved letter in your department, or ask the office manager or the correspondence section. Module m13 lesson 2 covers official letters.`,
        },
        {
          kind: "flow",
          title: "A meeting in a senior official's office",
          steps: [
            { label: "Arrive early", detail: "Ten minutes; greet the office manager and secretaries" },
            { label: "Wait to be called", detail: "Do not knock and walk in; he may be on a call" },
            { label: "Enter and greet first", detail: "السلام عليكم، صباح الخير طال عمرك" },
            { label: "Sit when invited", detail: "تفضل اقعد; reply تسلم طال عمرك" },
            { label: "Let him open", detail: "Small talk, tea or coffee first if he offers" },
            { label: "Your point, short", detail: "One sentence of purpose, then the decision you need" },
            { label: "Close", detail: "تامر على شي طال عمرك؟" },
            { label: "Leave and follow up", detail: "Thank the office manager; confirm in writing" },
          ],
          caption: "If others are senior to you in the room, they speak and sit before you, too.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the replies a senior expects",
      blocks: [
        {
          kind: "md",
          md: md`| When | They say | You reply | Note |
|---|---|---|---|
| He offers you a seat | تفضل اقعد | تسلم طال عمرك | Sit after he sits |
| He greets you warmly | هلا والله، شلونك؟ | الحمد لله بخير طال عمرك، الله يسلمك | Return it briefly: شلونك إنت طال عمرك؟ |
| He asks what you came for | شعندك؟ | طال عمرك، عندي موضوع واحد وأحتاج توجيهك فيه | Purpose in one sentence |
| He gives an instruction | أبي التقرير باجر | أبشر طال عمرك | Only if you can deliver |
| He thanks you | مشكور، ما قصرت | هذا واجبنا طال عمرك | Deflect the thanks |
| He blesses you | الله يوفقك | آمين، وإياك طال عمرك | |
| He sends greetings to your team | سلم لي على الشباب | يوصل إن شاء الله | Then pass it on |
| You leave | (you) تامر على شي طال عمرك؟ | سلامتك | Then في أمان الله / الله يحفظك |`,
        },
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "In the senior's office",
            pairs: [
              { say: "تفضل اقعد", reply: "تسلم طال عمرك", note: "Wait until he sits or gestures again." },
              { say: "هلا والله، شلونك؟", reply: "الحمد لله بخير طال عمرك، الله يسلمك", note: "Keep the return brief: شلونك إنت طال عمرك؟" },
              { say: "شعندك؟", reply: "طال عمرك، عندي موضوع واحد وأحتاج توجيهك فيه", note: "State purpose first; detail only if he asks." },
              { say: "أبي التقرير باجر", reply: "أبشر طال عمرك", note: "أبشر is a promise. If tomorrow is impossible, say so now (lesson 4)." },
              { say: "مشكور، ما قصرت", reply: "هذا واجبنا طال عمرك", note: "Or ما سويت شي. Never accept the thanks with a list of what you did." },
              { say: "الله يوفقك", reply: "آمين، وإياك طال عمرك", note: "Every blessing gets one back." },
              { say: "يعطيك العافية على الشغل", reply: "الله يعافيك طال عمرك", note: "The most common pair at work." },
              { say: "سلم لي على الشباب", reply: "يوصل إن شاء الله", note: "Tell the team: الوكيل يسلم عليكم." },
              { say: "يا فلان (a senior calls you in the corridor)", reply: "نعم طال عمرك", note: "Some use لبيه with seniors too; نعم طال عمرك is always correct at work." },
              { say: "صباح الخير (the minister, in passing)", reply: "صباح النور طال عمرك", note: "Stop, face him, and reply. Do not start a conversation unless he does." },
              { say: "تامر على شي طال عمرك؟ (you, leaving)", reply: "سلامتك", note: "His usual reply. Then: في أمان الله, and you: الله يحفظك." },
            ],
          },
          caption: "Drill both roles: you as the junior engineer, then you as the senior answering a junior.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one meeting apart: called to the وكيل المساعد's office about a delay",
          given: md`At 10:30 the office manager of the assistant undersecretary calls you: the وكيل المساعد wants a five-minute update on why a PV project's grid connection study is late. Your director is on leave.`,
          steps: [
            { md: md`**Before you go.** Two lines in your head: the cause and the new date. One sheet of paper with three bullet points. Phone on silent.` },
            { md: md`**At the office.** To the office manager: السلام عليكم، الله يعطيك العافية. بو فلان طلبني. He says: لحظة، عنده مكالمة. You wait, standing or seated where he shows you, without checking your phone in front of him.` },
            { md: md`**Enter.** When called in: السلام عليكم، صباح الخير طال عمرك. Stand until he says تفضل اقعد. Reply تسلم طال عمرك and sit.` },
            { md: md`**Let him open.** He asks شلونك؟ شلون الشغل؟ You: الحمد لله بخير طال عمرك. Then wait: he will ask about the study.` },
            { md: md`**Your point, in two sentences.** طال عمرك، الدراسة تأخرت لأن الاستشاري ينتظر بيانات الشبكة من إدارة التحكم. وصلتنا أمس، والموعد الجديد نهاية الشهر. Then stop and let him ask.` },
            { md: md`**Take the instruction.** He says: أبي تحديث كل أسبوع. You: أبشر طال عمرك. Write it down in front of him.` },
            { md: md`**Close.** You: تامر على شي ثاني طال عمرك؟ He: سلامتك، يعطيك العافية. You: الله يعافيك. Stand, leave, and on the way out thank the office manager: مشكور، الله يعطيك العافية.` },
            { md: md`**Follow up.** Send the short written update the same day, and copy your director as your department's practice requires, so he is not surprised on his return.` },
          ],
          result: md`Seven minutes. He saw a young engineer who arrived prepared, waited properly, gave him the cause and the date in two sentences, accepted the instruction with أبشر and kept his own director informed.`,
        },
        { kind: "scenario", scenario: "rj07-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: the office manager, sheikhs and public occasions",
      blocks: [
        {
          kind: "md",
          md: md`### The office manager is the door

The **مدير المكتب** and the secretaries of a senior official decide when you get in, whether your paper goes on top of the pile, and what the official hears about you before you arrive. Courtesy to them is not optional:

- Greet them by name or kunya every time, and ask after them: شلونك بو فلان؟ عساك طيب.
- Ask, do not demand: إذا فيه مجال اليوم أشوف الوكيل خمس دقايق.
- Thank them afterwards: ما قصرت، الله يعطيك العافية.
- Never go around them by messaging the official directly to skip the queue. They will notice, and they will remember.

### Meeting a sheikh or a minister at an event

At a ministry event, a conference or a diwaniya, you may be introduced to a minister or a member of the ruling family. Stand, shake hands when he offers, say **حياك الله طال عمرك** or **تشرفنا طال عمرك**, give your name and post in one sentence if asked, and let him end the exchange. Follow what the men around you do; a handshake with طال عمرك is always correct.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Calling the وكيل by his kunya in a formal meeting** because you know his family. Use طال عمرك or his title; save the kunya for when he invites it, one to one.
- **Calling a senior official يا عمي.** At work it sounds like a family visit and lowers his rank to a social one. Use طال عمرك.
- **Starting your point before he has opened.** Let him greet and settle, even if you are nervous.
- **Talking over the minister or the وكيل** when he pauses to think. A pause is his, not yours.
- **Ignoring the office manager.** He is the one who tells the official you are waiting, or does not.
- **أبشر to an instruction you cannot meet.** Say it now, respectfully, with an alternative (lesson 4).`,
        },
        {
          kind: "checklist",
          title: "Before a meeting with a senior official",
          items: [
            "I know his correct title and how others address him.",
            "I have my purpose in one sentence and the decision I need.",
            "Phone on silent and away.",
            "I will greet the office manager by name and wait to be called.",
            "I will stand until invited to sit and let him open.",
            "I will close with تامر على شي طال عمرك؟ and thank the office manager on the way out.",
            "I will send the written follow-up the same day.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj07-l02-p1",
            type: "short",
            prompt: md`You have a 10-minute appointment with the وكيل to ask him to approve a site visit by an international consultant. You arrive to find the office manager, بو عبدالله, at his desk. Write what you say and do, in order, from greeting بو عبدالله to leaving the وكيل's office, including the two-sentence opening of your request and the replies to what the وكيل says (invent his lines naturally: a greeting, تفضل اقعد, and an approval with الله يوفقك).`,
            rubric: [
              "Greets the office manager first with courtesy and his kunya, asks after him and waits to be called rather than walking in.",
              "Greets the وكيل first on entering with طال عمرك, waits for تفضل اقعد and replies تسلم طال عمرك.",
              "Lets the وكيل open; answers his asking-after briefly and returns it.",
              "States the request in one or two clear sentences (what, why, what decision he needs), with إذا تسمح or a similar softener.",
              "Replies correctly to his approval and blessing (أبشر، آمين وإياك، هذا واجبنا) and closes with تامر على شي طال عمرك؟",
              "Thanks the office manager on the way out; uses no kunya or يا عمي with the وكيل in this formal setting.",
            ],
            modelAnswer: md`1. Me, to the office manager: السلام عليكم، صباح الخير بو عبدالله، شلونك؟ عساك طيب. He: هلا والله، بخير الحمد لله. Me: عندي موعد مع الوكيل الساعة عشر. He: لحظة، أبلغه. I wait where he shows me, phone away.
2. He shows me in. Me: السلام عليكم، صباح الخير طال عمرك. وكيل: هلا والله، تفضل اقعد. Me: تسلم طال عمرك. I sit after he does.
3. وكيل: شلونك؟ شلون الشغل؟ Me: الحمد لله بخير طال عمرك، الله يسلمك.
4. Me: طال عمرك، إذا تسمح لي، عندي طلب واحد: الاستشاري الدولي يحتاج زيارة موقع لمدة يومين قبل اعتماد التصميم. أحتاج موافقتك على الزيارة الأسبوع الجاي، والتفاصيل في هالورقة.
5. وكيل: ما عندي مانع، الله يوفقك. Me: آمين، وإياك طال عمرك. أبشر، بأرسل لك التفاصيل اليوم.
6. Me: تامر على شي ثاني طال عمرك؟ وكيل: سلامتك، يعطيك العافية. Me: الله يعافيك. I stand and leave.
7. Me, to بو عبدالله: ما قصرت بو عبدالله، الله يعطيك العافية.`,
            explanation: md`The gatekeeper gets the same courtesy as the official. With the وكيل: greet first, sit when invited, let him open, purpose in one sentence, reply to each blessing, close with the leaving question. The kunya is used with the office manager, not with the وكيل in a formal meeting.`,
            concepts: ["rj07.titles", "rj07.meeting-protocol", "rj07.gatekeeper"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "m13-l03", note: "Presenting to senior officials (structure and content of the briefing itself) is covered in Track 0, module 13." },
        { kind: "sources", refs: ["rj07-r5", "rj07-r7"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj07-s1",
      title: "The وكيل's office",
      dayInLife: true,
      context: md`You have a meeting with the وكيل at 11:00 to brief him on a tender evaluation. You arrive at 10:50. The office manager is on the phone; the وكيل's door is closed.`,
      start: "a",
      concepts: ["rj07.meeting-protocol", "rj07.gatekeeper", "rj07.titles"],
      nodes: {
        a: {
          md: md`The office manager finishes his call and looks up.`,
          choices: [
            { text: "السلام عليكم، الله يعطيك العافية يا بو فلان. عندي موعد مع الوكيل الساعة إحدعش.", score: 10, feedback: "Greeting, courtesy, his kunya, and the purpose. He is now on your side.", next: "b" },
            { text: "Nod, point at the door and ask: موجود؟", score: 3, feedback: "Efficient, but it treats him as a turnstile. Gatekeepers remember.", next: "b" },
            { text: "Knock on the وكيل's door and go in, since you are on time.", score: 0, feedback: "Walking past the office manager is the one mistake here that cannot be undone today.", next: "b" },
          ],
        },
        b: {
          md: md`You are shown in. The وكيل is at his desk with an assistant undersecretary sitting on the sofa. Both look up.`,
          choices: [
            { text: "السلام عليكم، صباح الخير طال عمرك, to the room, then shake hands with the وكيل and the وكيل المساعد, and wait to be offered a seat.", score: 10, feedback: "Greet the room, honour both, wait for the seat. Correct.", next: "c" },
            { text: "Greet the وكيل only and sit on the nearest chair.", score: 3, feedback: "The assistant undersecretary is senior to you too, and you sat uninvited.", next: "c" },
            { text: "هلا يا بو فهد (his kunya, which you know from family).", score: 2, feedback: "Too familiar in a formal meeting with another senior present. Use طال عمرك.", next: "c" },
          ],
        },
        c: {
          md: md`He says تفضل اقعد and asks the office boy to bring tea. Then: ها، شعندك؟`,
          choices: [
            { text: "تسلم طال عمرك. In one sentence: the evaluation is finished, two bidders are compliant, and you need his decision on whether to negotiate with the first.", score: 10, feedback: "Purpose and the decision needed, up front. Detail follows if he asks.", next: "d" },
            { text: "Start with the background of the tender from the beginning, to give full context.", score: 4, feedback: "He asked what you have. Give him the point, then the background if he wants it.", next: "d" },
            { text: "Hand him the 40-page report and wait.", score: 2, feedback: "A senior expects you to tell him what matters in it.", next: "d" },
          ],
        },
        d: {
          md: md`He agrees, says الله يوفقك، يعطيك العافية, and turns to his screen.`,
          choices: [
            { text: "آمين، الله يعافيك طال عمرك. تامر على شي ثاني؟ Then leave, and thank the office manager on the way out.", score: 10, feedback: "Replies to both formulas, the leaving question, and the gatekeeper thanked. Complete." },
            { text: "Thank him, then raise a second, unrelated issue since you have his attention.", score: 3, feedback: "His turning to the screen ends the meeting. Book a separate slot for the second issue." },
            { text: "Leave quietly so as not to disturb him.", score: 4, feedback: "His blessing needs its reply, and leaving without a word reads as cold." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj07-l02-q1",
      type: "mcq",
      prompt: md`What does طال عمرك do in a conversation with a senior official?`,
      options: [
        "It is a formal title reserved for the minister",
        "It is a respectful address to someone senior, carrying a short prayer for long life, usable with any senior by rank or age",
        "It is used only for members of the ruling family",
        "It is a way of ending a meeting",
      ],
      answer: 1,
      explanation: md`طال عمرك works like "sir", but as a prayer. It fits ministers, sheikhs, the وكيل, directors and many elders.`,
      concepts: ["rj07.titles"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj07-l02-q2",
      type: "decision",
      prompt: md`In a meeting with the وكيل and three directors, you know from family that the وكيل's kunya is بو ناصر. How do you address him?`,
      options: [
        { text: "طال عمرك", score: 1, feedback: "Right: formal setting, others present. The kunya can come later, one to one, if he invites it." },
        { text: "يا بو ناصر", score: 0.3, feedback: "Warm, but too familiar in a formal meeting, and it advertises a family link in front of others." },
        { text: "يا عمي", score: 0, feedback: "A family word that lowers his official rank to a social one." },
      ],
      explanation: md`Rank and setting decide. In a formal meeting, طال عمرك or his title.`,
      concepts: ["rj07.titles"],
      difficulty: 2,
    },
    {
      id: "rj07-l02-q3",
      type: "order",
      prompt: "Order the steps of a meeting in a senior official's office.",
      items: [
        "Greet the office manager and wait to be called",
        "Enter and greet first with طال عمرك",
        "Sit when invited",
        "Let him open",
        "State your purpose and the decision you need",
        "Ask تامر على شي طال عمرك؟ and leave",
      ],
      explanation: md`Gatekeeper, greeting, seat, his opening, your point, the close.`,
      concepts: ["rj07.meeting-protocol"],
      difficulty: 1,
    },
    {
      id: "rj07-l02-q4",
      type: "mcq",
      prompt: md`The وكيل says: مشكور، ما قصرت. Best reply?`,
      options: ["العفو", "هذا واجبنا طال عمرك", "أدري", "تسلم"],
      answer: 1,
      explanation: md`Deflect the thanks and honour him: هذا واجبنا طال عمرك, or ما سويت شي. العفو is acceptable but flat for a senior.`,
      concepts: ["rj07.titles", "rj07.meeting-protocol"],
      difficulty: 1,
    },
    {
      id: "rj07-l02-q5",
      type: "multi",
      prompt: "Which of these will damage you with a senior official's office manager? (Select all that apply.)",
      options: [
        "Messaging the official directly to skip the queue",
        "Greeting him by kunya and asking after him",
        "Walking into the official's office while he is on the phone",
        "Thanking him on the way out",
        "Asking him whether there is room today rather than demanding a slot",
      ],
      answer: [0, 2],
      explanation: md`Going around him and walking in uninvited both bypass the gatekeeper. The others are exactly what builds goodwill.`,
      concepts: ["rj07.gatekeeper"],
      difficulty: 1,
    },
    {
      id: "rj07-l02-q6",
      type: "decision",
      prompt: md`At a conference, your director introduces you to a minister. The minister shakes your hand and says: هلا والله. What do you say?`,
      options: [
        { text: "حياك الله طال عمرك, then your name and post in one sentence if he asks, and let him end the exchange.", score: 1, feedback: "Warm, brief and correct." },
        { text: "Take the chance to explain your project in detail.", score: 0.1, feedback: "An introduction is not a briefing. He decides whether it goes further." },
        { text: "هلا فيك", score: 0.4, feedback: "A reply between peers. With a minister add طال عمرك and use the welcoming form." },
      ],
      explanation: md`Short, respectful, and he leads.`,
      concepts: ["rj07.titles"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "rj07-l02-f1", front: "طال عمرك", back: "Respectful address to anyone senior by rank or age; a short prayer for long life. Once or twice per exchange.", concepts: ["rj07.titles"] },
    { id: "rj07-l02-f2", front: "How do you refer to the minister?", back: "معالي الوزير; speak to him with طال عمرك.", concepts: ["rj07.titles"] },
    { id: "rj07-l02-f3", front: "A member of the ruling family", back: "الشيخ فلان; to him: طال عمرك or يا شيخ.", concepts: ["rj07.titles"] },
    { id: "rj07-l02-f4", front: "تفضل اقعد (a senior)", back: "تسلم طال عمرك, and sit after he sits.", concepts: ["rj07.meeting-protocol"] },
    { id: "rj07-l02-f5", front: "شعندك؟", back: "Your purpose in one sentence, then the decision you need.", concepts: ["rj07.meeting-protocol"] },
    { id: "rj07-l02-f6", front: "مشكور، ما قصرت (a senior)", back: "هذا واجبنا طال عمرك", concepts: ["rj07.meeting-protocol"] },
    { id: "rj07-l02-f7", front: "الله يوفقك", back: "آمين، وإياك طال عمرك", concepts: ["rj07.meeting-protocol"] },
    { id: "rj07-l02-f8", front: "Leaving a senior's office", back: "تامر على شي طال عمرك؟ He: سلامتك.", concepts: ["rj07.meeting-protocol"] },
    { id: "rj07-l02-f9", front: "مدير المكتب", back: "The gatekeeper. Greet him by name, ask, thank him; never go around him.", concepts: ["rj07.gatekeeper"] },
    { id: "rj07-l02-f10", front: "The وكيل's kunya in a formal meeting?", back: "No. طال عمرك or his title; kunya only one to one, once invited.", concepts: ["rj07.titles"] },
  ],
};

export default lesson;
