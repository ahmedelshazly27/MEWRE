import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj07-l03",
  title: "Asking upwards: requests, WhatsApp and مراجعات",
  summary:
    "How to ask someone senior for something without demeaning yourself: the structure of a request, the Kuwaiti softeners (لو سمحت، إذا ما عليك أمر، الله لا يهينك), taking a yes or a no gracefully and thanking afterwards. Then WhatsApp etiquette with seniors, and the مراجعة: dealing with a government counter as a visitor, and receiving visitors yourself.",
  minutes: 40,
  objectives: [
    "You can structure a request to a senior in six moves, with the right softeners.",
    "You can answer a yes (أبشر) and a soft no with the right formula, and thank afterwards.",
    "You can write a WhatsApp message to a director or a وكيل that is correct in timing, form and length.",
    "You can handle a مراجعة at a government counter with courtesy and patience, and receive مراجعين the same way.",
  ],
  concepts: [
    { id: "rj07.request", name: "The dignified request", description: "Greeting and asking-after, context, one clear request with a softener, the reason, an easy way out for him, thanks in advance, and thanks and a report afterwards. No begging, no flattery, no pressure.", competency: "rj-respect", related: ["rj07.whatsapp", "rj07.meeting-protocol"] },
    { id: "rj07.whatsapp", name: "WhatsApp with seniors", description: "Working hours, greeting and identification first, one complete message, no voice notes unless he uses them, a prompt acknowledgement of his instructions, and replies to his greetings on occasions.", competency: "rj-respect", related: ["rj07.request"] },
    { id: "rj07.muraja", name: "The مراجعة", description: "A visit to a government office to follow a transaction (معاملة). Greet the employee, have papers ready, be patient, escalate politely to the head of section if stuck, and thank him when it is done.", competency: "rj-respect", related: ["rj07.request"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "How a request works, and why dignity matters",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every week you need something from someone above you: a signature, a meeting slot, data from another department, a recommendation letter. How you ask decides not only whether you get it, but what people think of you afterwards. Ask clumsily and you are a nuisance; ask humbly but with dignity and you are the young man people like to help.`,
        },
        {
          kind: "md",
          md: md`### Two ways to fail

There are two opposite mistakes:

- **Too blunt.** Starting with the request, no greeting, no softener, as if he owes it to you: أبي توقيعك على الورقة. Common among people who have worked abroad, where directness is a virtue. In Kuwait it reads as arrogance.
- **Too low.** Pleading, repeating the request, heavy flattery, telling him your problems: أرجوك طال عمرك، ما لي غيرك، تكفى... This demeans you, and seniors respect a man less after it. (تكفى is a real and strong Gulf plea, "please, I beg you"; keep it for genuine emergencies among people close to you.)

The code asks for something in between: **humble in form, dignified in substance.** You honour him with a greeting, a softener and thanks; you ask once, clearly, and you give him an easy way to say no.

### The softeners

| Softener | Meaning | Register |
|---|---|---|
| لو سمحت | If you allow | Neutral, everywhere |
| لو تكرمت | If you would be so kind | More formal, very respectful |
| إذا تسمح لي | If you permit me | Before a request or a point, with a senior |
| إذا ما عليك أمر | If it is no trouble to you | Warm, very common in Kuwait and the Gulf |
| الله لا يهينك | (lit. may God never humble you) please | Common in the Gulf for asking a favour; warm, among people who know each other |
| بغيت أطلب منك شي | I wanted to ask you something | Kuwaiti opener; prepares him for the request |
| الله يخليك | (lit. may God keep you) please | Warm, also used with peers |`,
        },
        {
          kind: "flow",
          title: "A request to someone senior, in six moves",
          steps: [
            { label: "Greeting and asking-after", detail: "السلام عليكم، صباح الخير طال عمرك، عساك طيب" },
            { label: "Who you are and the context", detail: "One sentence, if he may not place you" },
            { label: "The request, once, with a softener", detail: "إذا ما عليك أمر، أحتاج توقيعك على..." },
            { label: "The reason", detail: "Why it matters: deadline, benefit to the project" },
            { label: "Make it easy, and leave him a way out", detail: "What exactly, by when; إذا ما يناسب، ما عليه" },
            { label: "Thanks", detail: "الله يعطيك العافية; and afterwards, ما قصرت plus a short report" },
          ],
          caption: "The thanks after the help, and telling him how it turned out, are what make him help you again.",
        },
        {
          kind: "md",
          md: md`### Answers you will get, and your reply

| He says | What it means | You reply |
|---|---|---|
| أبشر | Yes, consider it done | الله يبشرك بالخير |
| تم | Done | ما قصرت طال عمرك |
| ما عليه، بشوف لك | I will look into it (a real maybe) | مشكور طال عمرك، الله يعطيك العافية |
| إن شاء الله، خلني أشوف | Possibly yes, possibly a polite no | تسلم طال عمرك. Follow up once, after a reasonable time |
| والله صعبة هالفترة | A soft no | ما عليه طال عمرك، مقدّر. مشكور على وقتك |

A soft no is still a no. Pushing after it costs you more than the request was worth. Accept it warmly: he will remember that too.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: asking, being answered, thanking",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Requests and their answers",
            pairs: [
              { say: "أبشر", reply: "الله يبشرك بالخير", note: "The reply to أبشر. Add ما تقصر or طال عمرك." },
              { say: "تم", reply: "ما قصرت طال عمرك", note: "When he confirms it is done." },
              { say: "ما عليه، بشوف لك", reply: "مشكور طال عمرك، الله يعطيك العافية", note: "A real maybe. Follow up once if you hear nothing." },
              { say: "والله صعبة هالفترة", reply: "ما عليه طال عمرك، مقدّر. مشكور على وقتك", note: "A soft no. Accept it warmly; do not push." },
              { say: "ما سويت شي، هذا واجبي", reply: "ما قصرت، الله يجزاك خير", note: "He deflects your thanks; thank him again." },
              { say: "وصلت (he confirms your message)", reply: "مشكور، الله يعطيك العافية", note: "Close the thread politely." },
              { say: "تفضل، شنو معاملتك؟ (a counter employee)", reply: "الله يعطيك العافية، عندي معاملة ...", note: "Greet the employee before the transaction." },
              { say: "ارجع لنا باجر", reply: "إن شاء الله. الساعة كم يناسبك؟", note: "Accept and pin down a time, calmly." },
              { say: "خلصت معاملتك", reply: "الله يعطيك العافية، ما قصرت", note: "Thank him even if it took three visits." },
              { say: "عساكم من عواده (a senior's Eid message)", reply: "وإنت من عواده طال عمرك", note: "Other replies are heard too (rj05). Reply personally to his occasion messages, not with a forwarded card." },
            ],
          },
          caption: "Then reverse it: you are the senior, someone asks you. Answer with أبشر, a maybe and a soft no.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Rewriting one WhatsApp message to a director",
          given: md`You need your director's approval today on a revised consultant scope, so it can go to the tender committee tomorrow. Your first draft, sent at 11:40 pm, was: "Hi, please approve the attached ASAP" followed by a voice note and two more messages: "?", "Did you see?".`,
          steps: [
            { md: md`**Timing.** 11:40 pm is outside working hours, and the "?" messages read as pressure. Send it at a reasonable hour in the morning (in Ramadan, follow the shortened working hours and avoid the time around الفطور).` },
            { md: md`**Greeting first.** صباح الخير طال عمرك، عساك طيب.` },
            { md: md`**Context in one line.** If he might not place the file: بخصوص نطاق عمل الاستشاري لمشروع ...` },
            { md: md`**The request, once, with a softener.** إذا ما عليك أمر، أحتاج اعتمادك على النطاق المعدل اليوم.` },
            { md: md`**The reason and what he needs to read.** عشان يروح للجنة باجر. التعديلات بالأصفر في الصفحة ٣ و ٤ فقط.` },
            { md: md`**An easy way out.** وإذا تفضل نمر عليه مع بعض خمس دقايق، أنا جاهز.` },
            { md: md`**Thanks.** الله يعطيك العافية. One message, the attachment, no voice note, no follow-up "?". If there is no answer by early afternoon, one polite reminder or a visit to his office manager.` },
          ],
          result: md`The final message: صباح الخير طال عمرك، عساك طيب. بخصوص نطاق عمل الاستشاري لمشروع ...، إذا ما عليك أمر أحتاج اعتمادك على النطاق المعدل اليوم عشان يروح للجنة باجر. التعديلات بالأصفر في الصفحة ٣ و ٤ فقط، وإذا تفضل نمر عليه مع بعض خمس دقايق أنا جاهز. الله يعطيك العافية.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: WhatsApp rules and the government counter",
      blocks: [
        {
          kind: "md",
          md: md`### WhatsApp with seniors

| Rule | Do | Avoid |
|---|---|---|
| Timing | Working hours; Ramadan hours in Ramadan | Late night, Friday prayer time, family meal times |
| Opening | Greeting and, if he may not have your number saved, your name and department | A bare "Hi", or the request as the first word |
| Length | One complete message with the attachment | Five short messages, "?" and "Did you see?" |
| Voice notes | Only if he sends them to you first | Voice notes to a وكيل or a minister |
| Acknowledging | أبشر طال عمرك، وصلت, as soon as you read an instruction | Read receipts with no reply |
| Occasions | A personal reply to his Ramadan or Eid message | Ignoring it, or forwarding a generic card back |
| Calling | Call a senior only if he has asked you to, or through his office manager | Calling the وكيل's mobile unannounced |
| Groups | Facts and acknowledgements in work groups; disagreements in private | Arguing with a senior in a group |

### The مراجعة: when you are the visitor

A **مراجعة** is a visit to a government office to follow a transaction (**معاملة**): a permit, a certificate, a file in another ministry. The same code applies at the counter:

- Greet the employee first: السلام عليكم، الله يعطيك العافية. Then the transaction.
- Have every paper ready, copies included. Do not make him wait while you search your phone.
- Take a ticket, keep your place, do not lean over the counter or jump the queue.
- If you are stuck, ask calmly for the person in charge: ممكن أكلم رئيس القسم؟ لو سمحت. Never raise your voice.
- Do not open by naming who you know. If a connection really is needed, that is a different conversation (lesson 4).
- When it is done, thank him: الله يعطيك العافية، ما قصرت.

### When you are the one at the counter

At the ministry, contractors, citizens and other departments come to you. Stand or at least look up when an older visitor arrives, greet him first if you can (تفضل يا عمي، حياك الله), offer him a seat, and give him the same answer you would give a relative. The reputation of a government office is made by its counters.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The blunt request.** No greeting, no softener. Abroad it is efficient; here it is rude.
- **Pleading and over-flattering.** It lowers you. Ask once, clearly, with respect.
- **Pushing after a soft no.** والله صعبة means no. Thank him and look for another route.
- **Forgetting the thanks after.** The favour is not finished until you have thanked him and told him how it went.
- **Voice notes and "?" to seniors.** Both put your convenience above his.
- **Losing patience at a counter.** Raising your voice ends any goodwill; ask for the head of section politely instead.`,
        },
        {
          kind: "checklist",
          title: "Before you send a request upwards",
          items: [
            "Is this the right person, and the right time of day?",
            "Greeting and asking-after first.",
            "One clear request, with a softener.",
            "The reason and exactly what he needs to do.",
            "An easy way out for him.",
            "One message, no voice note.",
            "A note in my calendar to thank him and report back.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj07-l03-p1",
            type: "short",
            prompt: md`You need data on grid substation loading from another department at the ministry. The head of that department, a man in his fifties you have met once, is the only one who can release it. Write the WhatsApp message you send him (in Arabic, Kuwaiti register), then your reply if he answers أبشر, and the message you send after the data arrives.`,
            rubric: [
              "Opens with a greeting and asking-after, then identifies himself (name, department) since they have met only once.",
              "States one clear request with a softener (إذا ما عليك أمر، لو تكرمت، إذا تسمح لي) and the reason, with what exactly is needed and by when.",
              "Gives him an easy way out or an alternative (a colleague to coordinate with, a call if he prefers) and thanks in advance.",
              "Replies to أبشر correctly (الله يبشرك بالخير or similar).",
              "Sends thanks after the data arrives (ما قصرت، الله يعطيك العافية) and a short report of how it helped, without over-flattery.",
              "Keeps it to one message per step, respectful register, no pleading, no voice note.",
            ],
            modelAnswer: md`**First message (morning, working hours):**
السلام عليكم، صباح الخير بو فلان، عساك طيب. معاك فلان من إدارة مشاريع الطاقة المتجددة، تشرفت فيك في اجتماع الشهر الماضي. إذا ما عليك أمر، نحتاج بيانات أحمال محطات التحويل في منطقة ... لآخر سنتين، عشان دراسة الربط لمشروع ... وموعدها نهاية الشهر. إذا يناسبك أنسق مع أحد من الشباب عندك، أو أتصل فيك بالوقت اللي يناسبك. الله يعطيك العافية.

**He replies:** أبشر.
**Me:** الله يبشرك بالخير، ما تقصر بو فلان.

**After the data arrives:**
ما قصرت بو فلان، وصلت البيانات اليوم، الله يعطيك العافية. ساعدتنا نخلص الدراسة في موعدها، وبأرسل لك نسخة من النتائج إذا تحب.`,
            explanation: md`Greeting, identification, one softened request with reason and deadline, an easy way out, thanks; the reply to أبشر; and the thanks with a report afterwards. The kunya is fine here: a one-to-one message to a department head, not a formal meeting. If you do not know his kunya, use طال عمرك or his title.`,
            concepts: ["rj07.request", "rj07.whatsapp"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj07-r5", "rj07-r8"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj07-l03-q1",
      type: "mcq",
      prompt: md`A senior answers your request with أبشر. What is the natural reply?`,
      options: ["العفو", "الله يبشرك بالخير", "وعليكم السلام", "إن شاء الله"],
      answer: 1,
      explanation: md`أبشر (consider it good news) is answered with الله يبشرك بالخير. Add ما تقصر or طال عمرك.`,
      concepts: ["rj07.request"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj07-l03-q2",
      type: "decision",
      prompt: md`You asked a senior colleague to introduce you to a consultant. He replies: والله صعبة هالفترة. What do you do?`,
      options: [
        { text: "ما عليه طال عمرك، مقدّر. مشكور على وقتك. Then look for another route.", score: 1, feedback: "A soft no, accepted warmly. He will remember the grace." },
        { text: "Explain again why it is important and ask once more.", score: 0.2, feedback: "Pushing after a soft no costs you more than the introduction is worth." },
        { text: "Say nothing and stop replying.", score: 0, feedback: "Silence after a refusal reads as offence." },
      ],
      explanation: md`والله صعبة is a polite no. The reply honours him and closes the matter.`,
      concepts: ["rj07.request"],
      difficulty: 2,
    },
    {
      id: "rj07-l03-q3",
      type: "multi",
      prompt: "Which are good practice when messaging a وكيل on WhatsApp? (Select all that apply.)",
      options: [
        "A greeting and your name before the request",
        "A voice note, because it is quicker",
        "One complete message with the attachment",
        "A follow-up '?' after an hour",
        "Acknowledging his instruction with أبشر طال عمرك as soon as you read it",
      ],
      answer: [0, 2, 4],
      explanation: md`Greeting and identification, one complete message, prompt acknowledgement. Voice notes and "?" put your convenience above his.`,
      concepts: ["rj07.whatsapp"],
      difficulty: 1,
    },
    {
      id: "rj07-l03-q4",
      type: "order",
      prompt: "Order the moves of a request to a senior.",
      items: [
        "Greeting and asking-after",
        "Who you are and the context",
        "The request, once, with a softener",
        "The reason",
        "An easy way out for him",
        "Thanks, and later a report of how it went",
      ],
      explanation: md`Courtesy, context, the ask, the reason, the exit, the thanks.`,
      concepts: ["rj07.request"],
      difficulty: 1,
    },
    {
      id: "rj07-l03-q5",
      type: "decision",
      prompt: md`At another ministry's counter, the employee tells you for the second time to come back tomorrow, and you suspect your file is stuck. What do you do?`,
      options: [
        { text: "Stay calm and ask: ممكن أكلم رئيس القسم؟ لو سمحت.", score: 1, feedback: "A polite escalation within the office, with no raised voice." },
        { text: "Tell him loudly that this is unacceptable and that you know people in the ministry.", score: 0, feedback: "Raising your voice and name-dropping end any goodwill and can make things worse." },
        { text: "Leave and come back tomorrow without asking anything.", score: 0.4, feedback: "Patient, but you have not found out what is blocking the file." },
      ],
      explanation: md`Patience and a polite request for the head of section is the dignified route.`,
      concepts: ["rj07.muraja"],
      difficulty: 2,
    },
    {
      id: "rj07-l03-q6",
      type: "mcq",
      prompt: md`Which softener is the warm, very common Kuwaiti way of saying "if it is no trouble to you"?`,
      options: ["إذا ما عليك أمر", "تكفى", "يا ليت", "عن إذنك"],
      answer: 0,
      explanation: md`إذا ما عليك أمر. تكفى is a strong plea; عن إذنك asks permission to leave or to step in.`,
      concepts: ["rj07.request"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj07-l03-f1", front: "أبشر", back: "الله يبشرك بالخير", concepts: ["rj07.request"] },
    { id: "rj07-l03-f2", front: "تم (it is done)", back: "ما قصرت طال عمرك", concepts: ["rj07.request"] },
    { id: "rj07-l03-f3", front: "والله صعبة هالفترة", back: "A soft no. Reply: ما عليه طال عمرك، مقدّر. مشكور على وقتك.", concepts: ["rj07.request"] },
    { id: "rj07-l03-f4", front: "إذا ما عليك أمر", back: "If it is no trouble to you: the warm Kuwaiti softener.", concepts: ["rj07.request"] },
    { id: "rj07-l03-f5", front: "الله لا يهينك", back: "A warm Gulf way of saying please when asking a favour.", concepts: ["rj07.request"] },
    { id: "rj07-l03-f6", front: "تكفى", back: "A strong plea (I beg you). Keep it for real emergencies among people close to you.", concepts: ["rj07.request"] },
    { id: "rj07-l03-f7", front: "The two failures of a request", back: "Too blunt (no greeting, no softener) and too low (pleading, flattery).", concepts: ["rj07.request"] },
    { id: "rj07-l03-f8", front: "WhatsApp to a senior: three rules", back: "Greeting and name first; one complete message; no voice notes unless he uses them.", concepts: ["rj07.whatsapp"] },
    { id: "rj07-l03-f9", front: "مراجعة", back: "A visit to a government office to follow a معاملة. Greet, papers ready, patience, thank.", concepts: ["rj07.muraja"] },
    { id: "rj07-l03-f10", front: "Stuck at a counter", back: "ممكن أكلم رئيس القسم؟ لو سمحت. Calm voice, no name-dropping.", concepts: ["rj07.muraja"] },
  ],
};

export default lesson;
