import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj07-l04",
  title: "Disagreeing with a senior, and واسطة with dignity",
  summary:
    "How to disagree with someone above you without costing him face: private before public, agree before you differ, ask permission, frame it as risk and data, leave him the decision (الشور شورك) and commit once he decides. Then واسطة: good and bad intercession, how to ask for help without breaking rules, and how to refuse a relative's request without breaking the relationship.",
  minutes: 45,
  objectives: [
    "You can raise a disagreement with a senior in the right setting, order and words.",
    "You can accept a decision you disagreed with, and record a serious concern properly.",
    "You can tell good intercession from bad, using the Qur'anic distinction and Kuwait's rules on conflicts of interest.",
    "You can refuse an improper واسطة request from a relative warmly, and offer the help you can lawfully give.",
  ],
  concepts: [
    { id: "rj07.disagree", name: "Disagreeing respectfully", description: "Private before public; agree with what you can; ask permission; state the concern as risk and data; offer an option; leave the decision to him (الشور شورك); commit once he decides, recording serious concerns in writing.", competency: "rj-respect", related: ["rj07.meeting-protocol", "rj07.face"] },
    { id: "rj07.face", name: "Protecting his standing", description: "A senior must not be seen to be corrected or overruled in front of his peers or juniors. The same point that is welcome in private can be an insult in a full meeting.", competency: "rj-respect", related: ["rj07.disagree"] },
    { id: "rj07.wasta", name: "واسطة with dignity", description: "Good intercession helps someone reach his right (information, an introduction, a follow-up); bad intercession takes someone else's right or bends the rules. You may offer the first and must refuse the second, warmly.", competency: "rj-respect", related: ["rj07.request"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why disagreement must protect his standing",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`As a project manager you will often know something a senior does not: the timeline is unrealistic, the contractor's claim is weak, the site has a problem. If you stay silent, the project pays. If you say it badly, you pay. And sooner or later a cousin will ask you to "put in a word" for his company or his son. How you handle both will define your name at the ministry and in the family.`,
        },
        {
          kind: "md",
          md: md`### The mechanism: correction in public costs face

A senior's authority rests partly on being seen to be right and in control by the people around him. When a junior corrects him in front of others, the content may be fine but the **setting** makes it a challenge to his standing. Researchers of politeness call this a threat to **face** (Brown and Levinson); in Kuwaiti terms it is a breach of احترام الكبير. The same sentence said privately, with permission and with respect, is often welcome, because it protects him from a mistake without exposing him.

So the **setting** matters as much as the **wording**:

- **Private first.** Before the meeting, after the meeting, or at his office.
- **In a meeting**, only if it cannot wait, and then as a question or an added point, not a correction.
- **In writing**, when the concern is serious (safety, legality, large cost): a short, respectful note that records it.

### The ladder of a respectful disagreement

1. **Agree with what you can.** كلامك صحيح طال عمرك في ...
2. **Ask permission.** بس إذا تسمح لي، عندي ملاحظة بسيطة.
3. **State it as risk and data, not as his error.** عندي تخوف إن الموعد ما يكفي، لأن الاستشاري يحتاج ست أسابيع للدراسة.
4. **Offer an option.** إذا نأجل أسبوعين، أو نقسم المرحلة الأولى...
5. **Leave the decision to him.** والشور شورك طال عمرك.
6. **Commit once he decides.** أبشر، بنمشي على توجيهك. If the concern is serious, record it in writing afterwards.

**الشور شورك** (the decision is yours) is a common Kuwaiti and Gulf phrase. It tells him you know your place in the decision, which is exactly what makes him willing to listen to your point.`,
        },
        {
          kind: "matrix",
          title: "Where and how to raise it",
          xAxis: ["Minor point", "Serious point (safety, legality, large cost)"],
          yAxis: ["In private", "In front of others"],
          cells: [
            { label: "Say it simply, as a suggestion", detail: "إذا تسمح لي طال عمرك، عندي ملاحظة بسيطة" },
            { label: "Say it fully, then put it in writing", detail: "Data, risk, options; a short memo afterwards" },
            { label: "Let it go, or raise it later in private", detail: "Not worth his face in front of others" },
            { label: "Raise it as a question, then follow up privately", detail: "يمكن فيه شي فاتني: هل أخذنا بعين الاعتبار...؟" },
          ],
          caption: "Top row: in front of others. Bottom row: in private. Move a point down a row whenever you can.",
        },
        {
          kind: "md",
          md: md`### واسطة: good and bad intercession

**واسطة** means using a connection to get something done. It is part of daily life in Kuwait, widely discussed and widely criticised, and the line between help and wrongdoing is the whole question. The Qur'an draws it clearly: «مَّن يَشْفَعْ شَفَاعَةً حَسَنَةً يَكُن لَّهُ نَصِيبٌ مِّنْهَا ۖ وَمَن يَشْفَعْ شَفَاعَةً سَيِّئَةً يَكُن لَّهُ كِفْلٌ مِّنْهَا» (النساء 85).

| Good intercession (شفاعة حسنة) | Bad intercession (شفاعة سيئة) |
|---|---|
| Telling someone the correct procedure and the right office | Asking an employee to skip the queue or the rules |
| Introducing him to the responsible person | Pressing a committee member about a tender |
| Following up on a file that is stuck for no reason | Getting someone a job, grade or contract over better candidates |
| Vouching honestly for someone you know | Hiding a conflict of interest |

At the ministry, your own position adds a duty: if a relative or friend has an interest in a decision you take part in (a tender, a hire, a contract), you must not influence it and must declare the link according to the rules.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check the rules that apply to you",
          md: md`Kuwait has an Anti-Corruption Authority (هيئة مكافحة الفساد، known as نزاهة), established by Law No. 2 of 2016, and a law on conflicts of interest (Law No. 13 of 2018, as far as can be confirmed here). The exact duties of a ministry employee (what to declare, to whom, and when to withdraw from a committee) are set by those laws, the civil service rules and the ministry's own instructions. Confirm them with the ministry's legal affairs department before you rely on any detail in this lesson.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: disagreeing, deferring and refusing",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Disagreement and واسطة",
            pairs: [
              { say: "شرايك؟ (a senior asks your view)", reply: "اللي أشوفه طال عمرك إن ...، والشور شورك", note: "Give your view clearly, then return the decision to him." },
              { say: "عندك شي تضيفه؟", reply: "إذا تسمح لي طال عمرك، نقطة وحدة بسيطة", note: "Permission first, even when invited." },
              { say: "هذا رأيي", reply: "على العين والراس طال عمرك، بس إذا تسمح لي أوضح شي", note: "Honour his view before adding yours." },
              { say: "ليش ما توافق؟", reply: "أوافق على الفكرة طال عمرك، بس عندي تخوف من الموعد", note: "Agree with what you can; the concern is about risk, not about him." },
              { say: "إنت متأكد؟", reply: "إن شاء الله متأكد طال عمرك، والأرقام في هالورقة", note: "Back it with data, not with insistence." },
              { say: "خلاص، نمشي على كلامي", reply: "أبشر طال عمرك، بنمشي على توجيهك", note: "Commit. Record a serious concern in writing afterwards." },
              { say: "شنو هالكلام؟ (he is annoyed)", reply: "السموحة طال عمرك، ما قصدت. خلني أوضح", note: "Apologise for the delivery, then restate calmly." },
              { say: "أبيك تكلم لي أحد في الوزارة", reply: "أبشر بالمساعدة اللي أقدر عليها: أعرف لك الإجراء ومنو المسؤول", note: "Promise only what is lawful." },
              { say: "بس كلمة منك تمشي الموضوع", reply: "والله يا بو فلان ما أقدر، هذا خلاف النظام. بس اللي أقدر عليه ...", note: "A warm no, with a reason, and the help you can give." },
              { say: "ما قصرت، الله يجزاك خير (after lawful help)", reply: "ما سويت إلا الواجب", note: "Deflect the thanks." },
            ],
          },
          caption: "Say each disagreement line slowly and quietly: tone carries half of the respect.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one disagreement apart: the director's deadline",
          given: md`In a meeting with your director and two other engineers, the director says: نبي نطرح المناقصة بعد أسبوعين. You know the technical specifications need at least five weeks, because the grid study is not finished. The وكيل المساعد expects the tender soon.`,
          steps: [
            { md: md`**Decide the setting.** This is serious (a tender issued on incomplete specifications invites claims), but saying "that is impossible" in front of two juniors would expose him. Option: a brief question now, the full point in private straight after.` },
            { md: md`**In the meeting: agree, ask permission, raise it as a question.** كلامك صحيح طال عمرك إننا لازم نسرّع. بس إذا تسمح لي سؤال: المواصفات الفنية تعتمد على دراسة الشبكة، وهي للحين ما خلصت. نقدر نطرح قبل ما تخلص؟` },
            { md: md`**He replies:** خلنا نتكلم بعد الاجتماع. You: أبشر طال عمرك. Do not continue in the meeting.` },
            { md: md`**In private: the data and the risk.** طال عمرك، الدراسة تحتاج ثلاث أسابيع، والمواصفات أسبوعين بعدها. إذا طرحنا الحين، بنصدر ملاحق وتعديلات، والمقاولين بيطالبون بتمديد.` },
            { md: md`**Offer options.** عندنا خيارين: نطرح بعد خمس أسابيع بمواصفات كاملة، أو نطرح التأهيل المسبق الحين والمواصفات بعدين.` },
            { md: md`**Leave him the decision.** والشور شورك طال عمرك.` },
            { md: md`**Commit, and record if needed.** He chooses prequalification first. You: أبشر، بنمشي على توجيهك. You send a short note summarising the decision and the dependency on the grid study.` },
          ],
          result: md`He kept his face in the meeting, got the risk and two options in private, and made the decision himself. You were right without making him wrong.`,
        },
        { kind: "scenario", scenario: "rj07-s2" },
      ],
    },
    {
      layer: "field",
      title: "In real life: the ministry, the family and the line you do not cross",
      blocks: [
        {
          kind: "md",
          md: md`### Disagreeing with elders in the family

The same ladder works in the diwaniya and at home, with one difference: with an elder relative, a **factual** point is often better let go unless something real depends on it. If it matters (a health decision, money, a family dispute), raise it privately, with يا عمي or يبه, as a question: يبه، إذا تسمح لي، ما تشوف إن...؟ Never in front of the younger men of the family.

### When a relative asks for واسطة

| He asks | What is behind it | Your answer |
|---|---|---|
| "Tell me who to see" | A genuine need for information | أبشر: the procedure, the office, the person |
| "Follow up my file, it has been stuck for months" | Possibly a real delay | Ask the responsible office about the status, as any citizen could. No pressure |
| "Speak to the committee about my company's bid" | Influence on a tender | Refuse warmly. If you sit on or near that committee, declare the link |
| "Get my son a job in your department" | Bypassing a competitive process | Refuse the bypass; offer to explain how to apply and what is looked for |

**The refusal that keeps the relationship:** warmth first, a short honest reason, then what you can do.
والله يا بو فلان، إنت تدري غلاتك عندي، بس هالشي خلاف النظام وما أرضاه لك ولا لي. اللي أقدر عليه إني أشرح لك الإجراء وأعرفك على الموظف المختص.

### When you need help yourself

You may ask a senior or a relative for **information or an introduction**, never for a rule to be bent. Ask as in lesson 3: once, clearly, with a softener and an easy way out. Do not drop names at a counter, and never offer anything in return.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Correcting a senior in front of his juniors or his own senior.** Even if you are right, the room remembers the challenge, not the point.
- **Using مع احترامي as an opener.** Like "with all due respect" in English, it often signals the opposite. إذا تسمح لي is safer.
- **Disagreeing and then not committing.** After الشور شورك, sulking or quiet resistance breaks your word.
- **Staying silent on a serious risk.** Respect does not mean silence about safety, legality or large losses. Say it privately and record it.
- **Promising a relative what you cannot lawfully do.** An أبشر to an improper request breaks either the law or your word.
- **A cold refusal.** "No, that is against the rules" with no warmth loses a relative; the same no with warmth and an alternative keeps him.`,
        },
        {
          kind: "checklist",
          title: "Before you disagree with a senior",
          items: [
            "Is this serious enough to raise? If minor and public, let it go or save it for private.",
            "Can I say it in private first?",
            "What do I agree with in his position?",
            "I have the data and at least one option.",
            "I will ask permission and end with الشور شورك.",
            "I will commit once he decides, and record a serious concern in writing.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj07-l04-p1",
            type: "short",
            prompt: md`Your father's cousin, بو سالم, whom you respect, calls you. His company has bid on a MEWRE tender, and he says: «إنت داخل الوزارة، بس كلمة منك للجنة تمشي الأمور». You are not on the committee, but you know two of its members. Write what you say to him on the phone, in Kuwaiti Arabic, from your first reply to the end of the call.`,
            rubric: [
              "Opens warmly and respectfully (his kunya, asking after him) before any refusal.",
              "Refuses clearly to speak to the committee, with a short honest reason (it is against the rules, it could harm his bid and your position), without lecturing him.",
              "Avoids an empty أبشر or a vague إن شاء الله that he would read as a yes.",
              "Offers lawful help instead (explaining the procedure, where to submit queries, how evaluation works, wishing him success).",
              "Protects the relationship: warmth at the end, a blessing, an invitation or a promise to visit.",
              "Keeps the register right for an elder relative: يا بو سالم or يا عمي, no harshness.",
            ],
            modelAnswer: md`Me: هلا والله يا بو سالم، شلونك؟ عساك طيب، وشلون الأهل؟
He explains the request.
Me: والله يا بو سالم، إنت تدري غلاتك عندي، وأتمنى لكم التوفيق من قلبي. بس كلام مع اللجنة ما أقدر عليه: هذا خلاف النظام، ولو أحد درى يضركم إنتو قبل لا يضرني.
Me: اللي أقدر عليه إني أشرح لك كيف يصير التقييم، ووين ترسلون الاستفسارات رسمياً قبل الموعد، عشان عرضكم يكون كامل. وإذا فيه شي ما هو واضح في كراسة الشروط، الاستفسار الرسمي حق للكل.
Me: والله يوفقكم، وإن شاء الله أمر عليك في الديوانية هالأسبوع.
He: الله يحفظك.
Me: الله يسلمك يا بو سالم، في أمان الله.`,
            explanation: md`Warmth, a clear no with a short reason that is in his interest as well as yours, lawful help instead, and warmth again at the end. An أبشر or إن شاء الله here would be read as a yes and would trap you.`,
            concepts: ["rj07.wasta"],
            difficulty: 3,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a younger cousin who has just joined a ministry why he should never correct his director in a full meeting, what he should do instead when he knows the director is wrong, and where respect stops and duty to speak begins.",
          keyPoints: [
            "Correction in public threatens the senior's standing (face), so the setting changes how the same words land.",
            "Private first; in a meeting only as a question or an added point if it cannot wait.",
            "The ladder: agree with what you can, ask permission, state risk and data, offer an option, الشور شورك.",
            "Commit once he decides; sulking or quiet resistance breaks your word.",
            "On serious matters (safety, legality, large cost), respect does not mean silence: say it privately and record it in writing.",
          ],
        },
        { kind: "sources", refs: ["rj07-r2", "rj07-r3", "rj07-r9", "rj07-r4", "rj07-r5"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj07-s2",
      title: "The cousin and the tender",
      context: md`At a family lunch, an older cousin who runs a contracting company takes you aside. His company is bidding for a MEWRE project, and he knows you work in the renewable energy sector.`,
      start: "a",
      concepts: ["rj07.wasta", "rj07.disagree"],
      nodes: {
        a: {
          md: md`He says: «أبيك تشوف لي منو في اللجنة، وتوصي علينا».`,
          choices: [
            { text: "Warmly refuse to recommend the bid, explain briefly why, and offer to explain how the evaluation works and where official queries go.", score: 10, feedback: "Warm, clear and helpful within the rules.", next: "b" },
            { text: "إن شاء الله، بشوف.", score: 2, feedback: "He will hear a yes. You have now made a promise you cannot keep.", next: "b" },
            { text: "Tell him firmly that this is corruption and you will not discuss it.", score: 4, feedback: "Right in substance, but the harshness costs a relative and his face in front of the family.", next: "b" },
          ],
        },
        b: {
          md: md`He presses: «يا رجال، الكل يسوي جذي. ما راح أنسى لك هالوقفة».`,
          choices: [
            { text: "والله أبي لكم الخير، بس هالشي ما أقدر عليه. وإذا صار عندكم استفسار فني، أشرح لك كيف ترسلونه رسمي. Stay warm and repeat the offer.", score: 10, feedback: "You held the line without arguing, and kept offering the help you can give.", next: "c" },
            { text: "Agree to just ask a committee member informally how the bid is looking.", score: 1, feedback: "That is exactly the influence you refused, and it can harm you and his company.", next: "c" },
            { text: "Walk away without answering.", score: 3, feedback: "You did not give in, but leaving an elder cousin mid-sentence is a slight he will remember.", next: "c" },
          ],
        },
        c: {
          md: md`Two weeks later you are asked to join the technical evaluation committee for the same tender.`,
          choices: [
            { text: "Declare the family link to your director before the first meeting and follow the ministry's rules on whether you should withdraw.", score: 10, feedback: "Declaring the link protects you, the ministry and your cousin's bid from later challenge." },
            { text: "Join without saying anything, since you plan to be fair.", score: 1, feedback: "Fairness is not enough; an undeclared link can void the process and damage your name." },
            { text: "Join and quietly avoid scoring his company.", score: 2, feedback: "An informal fix is still an undeclared conflict. Declare it properly." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj07-l04-q1",
      type: "decision",
      prompt: md`In a meeting with the وكيل, your director gives a figure you know is out of date. It is not critical to today's decision. What do you do?`,
      options: [
        { text: "Let it pass, and tell your director privately after the meeting so he can correct it later.", score: 1, feedback: "Minor point, public setting: protect his face and fix it privately." },
        { text: "Correct him immediately so the وكيل has the right figure.", score: 0.2, feedback: "You expose your director in front of his senior over a non-critical point." },
        { text: "Say nothing, now or later.", score: 0.3, feedback: "His face is protected, but the wrong figure stays in circulation." },
      ],
      explanation: md`Move minor points from public to private. Serious points are different: raise them as a question if they cannot wait.`,
      concepts: ["rj07.disagree", "rj07.face"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj07-l04-q2",
      type: "order",
      prompt: "Order the ladder of a respectful disagreement.",
      items: [
        "Agree with what you can",
        "Ask permission",
        "State the concern as risk and data",
        "Offer an option",
        "Leave the decision to him: الشور شورك",
        "Commit once he decides",
      ],
      explanation: md`Agreement opens the door, permission honours him, data replaces opinion, an option makes it easy, and the decision stays his.`,
      concepts: ["rj07.disagree"],
      difficulty: 1,
    },
    {
      id: "rj07-l04-q3",
      type: "mcq",
      prompt: md`What does الشور شورك tell a senior?`,
      options: [
        "That you refuse his decision",
        "That the decision is his, after you have given your view",
        "That you need more time",
        "That you will escalate the matter",
      ],
      answer: 1,
      explanation: md`الشور شورك: the decision is yours. It returns the decision to him after your point, which is what makes him willing to hear it.`,
      concepts: ["rj07.disagree"],
      difficulty: 1,
    },
    {
      id: "rj07-l04-q4",
      type: "multi",
      prompt: "Which of these are good intercession (شفاعة حسنة)? (Select all that apply.)",
      options: [
        "Telling a relative the right office and procedure for his permit",
        "Asking a committee member to favour a relative's bid",
        "Asking the responsible office about a file stuck for months, as any citizen could",
        "Getting a friend's son hired over better candidates",
        "Introducing someone to the official responsible for his request",
      ],
      answer: [0, 2, 4],
      explanation: md`Information, a fair follow-up and an introduction help someone reach his right. Influencing a tender or a hire takes someone else's right.`,
      concepts: ["rj07.wasta"],
      difficulty: 2,
    },
    {
      id: "rj07-l04-q5",
      type: "decision",
      prompt: md`An uncle asks you to "put in a word" to get his son a job in your department, which hires through a competitive process. Best reply?`,
      options: [
        { text: "Warmly decline the bypass, and offer to explain how to apply and what the department looks for.", score: 1, feedback: "A warm no with real help keeps both the rules and the relationship." },
        { text: "أبشر يا عمي.", score: 0, feedback: "A promise you cannot lawfully keep: it breaks either the rules or your word." },
        { text: "Tell him this is how corruption starts.", score: 0.3, feedback: "Correct in substance, but harsh to an elder relative." },
      ],
      explanation: md`Refuse the bypass, never the person: warmth, a short reason and lawful help.`,
      concepts: ["rj07.wasta"],
      difficulty: 2,
    },
    {
      id: "rj07-l04-q6",
      type: "mcq",
      prompt: md`Why is مع احترامي a risky opener with a senior?`,
      options: [
        "It is too informal",
        "Like 'with all due respect', it often signals that a sharp disagreement is coming",
        "It is only used in writing",
        "It is a religious formula",
      ],
      answer: 1,
      explanation: md`It announces a challenge. إذا تسمح لي طال عمرك opens the same point more softly.`,
      concepts: ["rj07.disagree"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj07-l04-f1", front: "الشور شورك", back: "The decision is yours: said after you give your view.", concepts: ["rj07.disagree"] },
    { id: "rj07-l04-f2", front: "Opening a disagreement", back: "إذا تسمح لي طال عمرك، عندي ملاحظة بسيطة", concepts: ["rj07.disagree"] },
    { id: "rj07-l04-f3", front: "هذا رأيي (a senior)", back: "على العين والراس طال عمرك، بس إذا تسمح لي أوضح شي", concepts: ["rj07.disagree"] },
    { id: "rj07-l04-f4", front: "After he decides", back: "أبشر طال عمرك، بنمشي على توجيهك (record serious concerns in writing)", concepts: ["rj07.disagree"] },
    { id: "rj07-l04-f5", front: "Private or public?", back: "Private first. In public only if it cannot wait, and as a question.", concepts: ["rj07.face"] },
    { id: "rj07-l04-f6", front: "مع احترامي", back: "Risky opener: signals a challenge, like 'with all due respect'.", concepts: ["rj07.disagree"] },
    { id: "rj07-l04-f7", front: "Good vs bad intercession", back: "Good: information, introduction, fair follow-up. Bad: bending rules, taking someone else's right (النساء 85).", concepts: ["rj07.wasta"] },
    { id: "rj07-l04-f8", front: "Refusing an improper واسطة", back: "Warmth, a short honest reason, then the help you can lawfully give.", concepts: ["rj07.wasta"] },
    { id: "rj07-l04-f9", front: "A relative has a stake in your committee's decision", back: "Declare the link and follow the rules on withdrawing.", concepts: ["rj07.wasta"] },
    { id: "rj07-l04-f10", front: "Why an empty أبشر or إن شاء الله is dangerous here", back: "He hears a yes; you either break the rules or break your word.", concepts: ["rj07.wasta"] },
  ],
};

export default lesson;
