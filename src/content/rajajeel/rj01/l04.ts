import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj01-l04",
  title: "The diwaniya as an institution, and why the replies matter",
  summary:
    "The diwaniya is where Kuwaiti men meet, hear the news, settle matters, campaign and keep ties alive, and it is where the code is most visible. Learn what the diwaniya is and does, then the mechanism that makes replies so important: a greeting or blessing creates an expected reply, and a missing or weak reply is heard as coldness or ignorance.",
  minutes: 40,
  objectives: [
    "You can explain what a diwaniya is, how it works and the social and political roles it has played in Kuwait.",
    "You can explain, using the idea of paired turns, why a missing reply is noticed and what it signals.",
    "You can apply the reply pattern: answer, bless back, return the question, and match or exceed the warmth you were given.",
    "You can turn a cold, minimal exchange into a warm, correct one.",
  ],
  concepts: [
    { id: "rj01.diwaniya", name: "The diwaniya", description: "A reception room, usually attached to a house, where men gather on regular evenings, and the gathering itself. In Kuwait it is a social, informational and at times political institution.", competency: "rj-values", related: ["rj01.code"] },
    { id: "rj01.paired-turns", name: "Paired turns (call and response)", description: "Many Kuwaiti courtesies are the first half of a pair with an expected second half (تسلم, الله يسلمك). When the second half is missing, people notice its absence.", competency: "rj-values", related: ["rj01.reply-pattern"] },
    { id: "rj01.reply-pattern", name: "The reply pattern", description: "Answer the formula with its reply, return the blessing, return the question when asked after, and match or exceed the warmth given (النساء 86).", competency: "rj-values", related: ["rj01.paired-turns"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The diwaniya, and the mechanics of a reply",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Much of Kuwaiti life is arranged in diwaniyas: who knows whom, who is getting married, which official is moving, what people think of a decision. As a project manager at the ministry and a founder, the diwaniya is where you will hear things before they are announced and meet people you would never reach by email. And it is the room where replies are counted: a man who answers every greeting and blessing warmly is welcome everywhere.`,
        },
        {
          kind: "md",
          md: md`### What a diwaniya is

The word **ديوانية** means both a place and a gathering. The place is a reception room or annex, usually attached to a family house with its own entrance, furnished for sitting along the walls. The gathering is the men who come to it, often on fixed evenings each week; some large family diwaniyas are open most nights.

- **Who hosts.** A family, or the senior man of a family; sometimes a group of friends keep one together. Many Kuwaiti men attend more than one: the family's, friends', and one or two others in a week.
- **Who comes.** Relatives, neighbours, friends, colleagues, and visitors brought by a regular. A diwaniya is generally open to a respectable visitor who comes with someone known.
- **What happens.** Greetings, coffee and tea, news, discussion of politics, business, sport and family matters, and plenty of humour. Matters are also settled there: introductions, reconciliations, help for someone in need.

### What it has done in Kuwait

- **Before oil**, merchant and family diwaniyas were where trade, pearling and community matters were discussed.
- **Politically**, diwaniyas have served as a space for public discussion. The best-known case is the **Monday diwaniyas** (دواوين الاثنين) of late 1989 and early 1990, gatherings that called for the restoration of the National Assembly, which had been suspended in 1986 (described by Tétreault, *Stories of Democracy*).
- **In elections**, candidates have traditionally toured diwaniyas to meet voters.
- **Socially**, the diwaniya is the main place where men keep up صلة الرحم and ties with neighbours and friends, and where the young learn the code by watching.

Women's gatherings and, in some families, women's diwaniyas also exist; this track focuses on the men's diwaniya because that is the setting you asked about.

### Why the replies matter: paired turns

Conversation analysts have shown that much talk comes in **paired turns**: a first part (a greeting, a question, an offer, a thanks) makes a particular second part expected. Emanuel Schegloff's work on conversational openings showed that when the expected second part does not come, its absence is noticed and interpreted: people do not hear nothing, they hear a missing reply. Charles Ferguson, studying politeness formulas in Arabic (Syrian Arabic in his 1976 paper), described how many Arabic courtesies are fixed formulas used in specific situations, each with conventional responses.

Kuwaiti speech is especially rich in these pairs. Look at how they are built:

| First part | Expected reply | What the reply does |
|---|---|---|
| السلام عليكم | وعليكم السلام ورحمة الله وبركاته | Returns the greeting, fuller |
| صباح الخير | صباح النور | Returns it, upgraded |
| مساء الخير | مساء النور | Returns it, upgraded |
| تسلم | الله يسلمك | Returns the blessing, same root |
| يعطيك العافية | الله يعافيك | Returns the blessing, same root |
| حياك الله | الله يحييك | Returns the blessing, same root |
| شلونك؟ | بخير الحمد لله، شلونك إنت؟ | Answers, then returns the question |
| مبروك | الله يبارك فيك | Returns the blessing |

Two patterns stand out. **The blessing comes back**, often built from the same root (يسلم, يعافي, يحيي). And **the reply aims to be equal or better**, which matches the Qur'anic instruction: «فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا».`,
        },
        {
          kind: "flow",
          title: "The reply pattern",
          steps: [
            { label: "Hear the formula", detail: "Greeting, thanks, blessing, asking after you" },
            { label: "Give its reply", detail: "The fixed second half: الله يسلمك، مساء النور" },
            { label: "Bless back", detail: "Return any prayer or blessing to him" },
            { label: "Return the question", detail: "If he asked after you, ask after him" },
            { label: "Match or exceed", detail: "As warm as he was, or warmer; add the kunya" },
          ],
          caption: "Five seconds, every time. Done consistently, it is most of what people mean when they say a man is well brought up.",
        },
        {
          kind: "md",
          md: md`### What a missing or weak reply signals

| What you do | What he may conclude |
|---|---|
| No reply | Coldness, arrogance, or that you were not listening |
| A reply in English (thanks, no problem) | Distance; that you are more at home outside the culture |
| The wrong reply (العفو to يعطيك العافية) | That you were not raised around these formulas |
| A minimal reply to a warm greeting (هلا to هلا والله وغلا) | That you are not pleased to see him |
| Not returning the question | That you are not interested in him |

None of these is a disaster once. Repeated, they become what people say about you.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: the diwaniya replies",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "The diwaniya: replies people count",
            pairs: [
              { say: "مساء الخير", reply: "مساء النور", note: "The standard evening pair." },
              { say: "هلا والله", reply: "هلا بك", note: "Warmer: هلا والله فيك, or add the kunya. Never a bare هلا to a warm هلا والله." },
              { say: "يا هلا", reply: "هلا بك", note: "Also: هلا والله." },
              { say: "شخبارك؟", reply: "زين الحمد لله، إنت شخبارك؟", note: "Like شلونك, it needs the question returned." },
              { say: "وينك؟ ما نشوفك", reply: "والله مقصرين، إن شاء الله ما نغيب", note: "Not a fixed formula, but admitting the absence humbly is the expected tone. Do not argue that you were busy." },
              { say: "الحمد لله على السلامة", reply: "الله يسلمك", note: "Said when you are back from travel or recovered from illness." },
              { say: "مبروك (on your promotion)", reply: "الله يبارك فيك", note: "Also: الله يبارك فيك، عقبالك in some contexts; rj05 covers occasions." },
              { say: "ما شاء الله عليك", reply: "الله يحفظك", note: "Praise answered with a blessing, not with agreement." },
              { say: "بارك الله فيك", reply: "وفيك بارك الله", note: "Shorter: وفيك." },
              { say: "ما تشوف شر (you mention you were ill)", reply: "الشر ما يجيك", note: "rj05 covers illness and its formulas in detail." },
              { say: "نورت الديوانية", reply: "النور نورك", note: "Also heard: منورة بأهلها." },
              { say: "تامرون على شي؟ (a guest leaving)", reply: "سلامتك", note: "When you are the one staying, you give this reply." },
            ],
          },
          caption: "Drill until each reply is under a second. Then add the kunya of a man you know to each reply and drill again.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Rewriting a cold exchange into a warm one",
          given: md`You enter a friend's diwaniya after three months away. An older regular, بو فيصل, greets you. Here is what you said the first time, almost by reflex:

بو فيصل: هلا والله، هلا والله، وينك يا رجال؟ الحمد لله على السلامة.
You: هلا. Thanks. Yes, I was travelling.

Take it apart and rewrite it.`,
          steps: [
            { md: md`**Count his parts.** Four: a warm doubled welcome (هلا والله، هلا والله), a reproach of affection (وينك يا رجال؟), and a blessing on your return (الحمد لله على السلامة).` },
            { md: md`**Count yours.** One bare هلا (weaker than his welcome), English thanks (distance), and an explanation (fine, but it came instead of the replies).` },
            { md: md`**Match the welcome.** هلا بك يا بو فيصل, or هلا والله فيك يا بو فيصل. At least as warm as his, plus his kunya.` },
            { md: md`**Answer the blessing.** الله يسلمك. This is the fixed reply to الحمد لله على السلامة, and it is the one that was missing.` },
            { md: md`**Answer the reproach humbly.** والله مقصرين، كنت مسافر. You accept the affection in his reproach rather than defending yourself.` },
            { md: md`**Return the question.** وإنت شلونك؟ عساك بخير. Now he is the one being asked after.` },
          ],
          result: md`Rewritten: هلا والله فيك يا بو فيصل، الله يسلمك. والله مقصرين، كنت مسافر. وإنت شلونك؟ عساك بخير. Same length as a sentence in a meeting, and it answers every part of his greeting, at the same warmth, with his kunya and a question back.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Going to the diwaniya, and building the habit",
      blocks: [
        {
          kind: "md",
          md: md`### A practical start

- **Pick one diwaniya to attend regularly.** Your family's is the natural first one. Regularity matters more than the number of diwaniyas: men notice who comes.
- **Go with someone the first time** to any diwaniya that is not your family's.
- **Arrive at a normal hour** for that diwaniya, and stay long enough to drink coffee and join a conversation; a visit that is only a greeting can look like a duty call.
- **Listen more than you talk** for the first visits. Note who is who, and their kunyas.
- **Leave properly.** Stand, take leave of the host and the elders: تامرون على شي؟
- **Diwaniya details** (coffee, seating, conversation, phones, politics) are in rj04.

### Building the reply habit

Fluency in replies comes from repetition, the same way it does in a foreign language: you learn the pairs, you drill them aloud, and you use them in real situations until they come without thought. Three habits:

1. **The daily drill.** Five minutes with the phrase drills in this module, out loud.
2. **The one-reply rule.** In every gathering, aim for one reply you would not have given before: the full السلام reply, a returned blessing, a returned question.
3. **The evening debrief.** After a gathering, note any formula someone said that you did not know how to answer. Ask your father or an uncle what the reply is. Add it to your list.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Treating replies as optional small talk.** They are not filler; they are how warmth and respect are exchanged.
- **Learning formulas from television or social media** without checking. Some are regional (Saudi, Emirati, Levantine) and sound foreign in a Kuwaiti diwaniya. Check with family.
- **Over-ornamenting.** Three blessings stacked on one reply from a young man can sound like mockery. Match the other man's level; add one notch of warmth with elders.
- **Being silent for fear of getting it wrong.** A slightly wrong but warm reply is better than none.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`Replies to the warm welcomes (هلا والله، هلا وغلا، يا هلا) vary between families and generations: هلا بك، هلا فيك، هلا والله فيك are all heard. The admission والله مقصرين in reply to وينك؟ is a natural response rather than a fixed formula. Ask an older relative what your family says, and use that.`,
        },
        {
          kind: "feynman",
          prompt: "A Dutch friend who visited Kuwait asks you: \"Why do Kuwaitis say so many greetings and blessings to each other, and why did your uncle seem bothered when your cousin only said 'hala' back?\" Explain it simply, as you would to him, in English.",
          keyPoints: [
            "Many courtesies come in pairs: a greeting or blessing has an expected reply, often the blessing returned with the same root.",
            "When the expected reply is missing or weaker, people notice it and read it as coldness, distance or poor upbringing (paired turns: the absence is heard).",
            "Religion reinforces it: the Qur'an asks for a reply that is better than or equal to the greeting.",
            "In a small society where families know each other, these small acts are seen and retold and become reputation for the person and the family.",
            "The diwaniya is where this is most visible, because men meet there regularly and the young learn by watching.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj01-l04-p1",
            type: "short",
            prompt: md`You visit your family's diwaniya on a Monday evening after two weeks abroad for work. Write the exchanges (in Kuwaiti Arabic, marking who speaks) for: (1) entering and greeting the room; (2) your uncle, who says هلا والله، الحمد لله على السلامة; (3) an older regular, بو ناصر, who says وينك؟ ما نشوفك; (4) a cousin who congratulates you on a recent promotion; (5) leaving an hour later. Keep each exchange to two or three lines.`,
            rubric: [
              "Entering: greets the room first with السلام عليكم; the room's reply is shown.",
              "Uncle: matches the warm welcome (هلا بك or هلا والله فيك يا عمي) and replies الله يسلمك to الحمد لله على السلامة.",
              "بو ناصر: uses his kunya, replies humbly (for example والله مقصرين) without defending, and returns the question.",
              "Promotion: replies الله يبارك فيك (or an accepted variant) rather than agreeing or boasting.",
              "Leaving: تامرون على شي؟ and the correct reply to the host's farewell (الله يحفظك or similar).",
              "Throughout: every blessing is returned, every asking-after is returned, register is warm and Kuwaiti, no English.",
            ],
            modelAnswer: md`1. Me: السلام عليكم. Room: وعليكم السلام.
2. Uncle: هلا والله، الحمد لله على السلامة. Me: هلا والله فيك يا عمي، الله يسلمك. شلونك؟ عساك بخير. Uncle: بخير الحمد لله.
3. بو ناصر: وينك؟ ما نشوفك. Me: والله مقصرين يا بو ناصر، كنت مسافر شغل. وإنت شلونك؟ شلون العيال؟ بو ناصر: الحمد لله، كلهم بخير.
4. Cousin: مبروك الترقية! Me: الله يبارك فيك، عقبالك.
5. Me (standing, to my uncle): تامرون على شي؟ Uncle: سلامتك، في أمان الله. Me: الله يحفظك.`,
            explanation: md`Each exchange answers every part of what was said: the welcome at the same warmth, the blessing returned, the reproach accepted humbly, the question returned, the congratulation answered with a blessing. عقبالك after a promotion is a friendly wish that he gets the same; it is common, but with an elder you would simply say الله يبارك فيك.`,
            concepts: ["rj01.reply-pattern", "rj01.paired-turns", "rj01.diwaniya"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "rj01-l02", note: "The entering and leaving sequence for any gathering, with the scenario." },
        { kind: "sources", refs: ["rj01-r3", "rj01-r4", "rj01-r5", "rj01-r7"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj01-l04-q1",
      type: "mcq",
      prompt: md`Why is a missing reply to a greeting or blessing noticed, rather than simply ignored?`,
      options: [
        "Because Kuwaitis are unusually sensitive",
        "Because the first part of a paired turn makes a reply expected, so its absence is heard as a meaningful signal",
        "Because there is a legal requirement to reply",
        "Because it is only noticed when elders are present",
      ],
      answer: 1,
      explanation: md`Conversation analysis (Schegloff) shows that once a first part such as a greeting is said, the reply is expected; when it does not come, people interpret its absence. Kuwaiti courtesies are mostly such pairs.`,
      concepts: ["rj01.paired-turns"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj01-l04-q2",
      type: "decision",
      prompt: md`An older man greets you warmly: هلا والله، هلا والله. Best reply?`,
      options: [
        { text: "هلا والله فيك, with his kunya if you know it.", score: 1, feedback: "Matches his warmth and adds the honour of his name." },
        { text: "هلا.", score: 0.3, feedback: "Weaker than his greeting; it can sound unenthusiastic." },
        { text: "Hi, how are you?", score: 0, feedback: "English reads as distance in a diwaniya." },
      ],
      explanation: md`The reply should be at least as warm as the greeting (النساء 86). With an older man, add one notch: his kunya, or a question after his health.`,
      concepts: ["rj01.reply-pattern"],
      difficulty: 1,
    },
    {
      id: "rj01-l04-q3",
      type: "multi",
      prompt: "Which of these have been roles of the diwaniya in Kuwait? (Select all that apply.)",
      options: [
        "A place where men keep up ties with relatives, neighbours and friends",
        "A space for public discussion, including the Monday diwaniyas of 1989 to 1990",
        "A place candidates visit to meet voters during elections",
        "A formal court that issues legally binding rulings",
        "A place where young men learn the code by watching",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Diwaniyas help settle matters informally, but they are not courts and their outcomes have no legal force.`,
      concepts: ["rj01.diwaniya"],
      difficulty: 1,
    },
    {
      id: "rj01-l04-q4",
      type: "order",
      prompt: "Order the reply pattern when an elder says: الحمد لله على السلامة، شلونك؟",
      items: ["Give the fixed reply: الله يسلمك", "Answer the question: بخير الحمد لله", "Return the question: وإنت شلونك؟", "Add warmth: his kunya or عساك بخير"],
      explanation: md`Reply to the formula, answer, return, and add warmth. In practice it is one sentence: الله يسلمك، بخير الحمد لله، وإنت شلونك يا بو فلان؟ عساك بخير.`,
      concepts: ["rj01.reply-pattern"],
      difficulty: 1,
    },
    {
      id: "rj01-l04-q5",
      type: "mcq",
      prompt: md`What does the pair تسلم and الله يسلمك illustrate?`,
      options: [
        "That replies should be shorter than the original",
        "That a blessing is returned, often built on the same root",
        "That only religious phrases need a reply",
        "That the reply depends on the speaker's age only",
      ],
      answer: 1,
      explanation: md`تسلم becomes الله يسلمك; يعطيك العافية becomes الله يعافيك; حياك الله becomes الله يحييك. The blessing comes back.`,
      concepts: ["rj01.paired-turns"],
      difficulty: 1,
    },
    {
      id: "rj01-l04-q6",
      type: "decision",
      prompt: md`At the diwaniya someone uses a formula you have never heard, clearly a blessing aimed at you. You do not know the fixed reply. Best move?`,
      options: [
        { text: "Reply warmly with a general blessing (الله يحفظك or الله يسلمك), then ask your father later what the proper reply is.", score: 1, feedback: "A warm general blessing is never wrong, and you close the gap for next time." },
        { text: "Smile and say nothing to avoid a mistake.", score: 0.2, feedback: "Silence is the one reply that is always wrong." },
        { text: "Ask him in front of everyone what the right reply is.", score: 0.4, feedback: "Honest, and some elders enjoy teaching, but it puts attention on the gap. Better to reply warmly now and ask privately later." },
      ],
      explanation: md`When you do not know the fixed reply, return a general blessing. The values matter more than the exact words; then learn the exact words.`,
      concepts: ["rj01.reply-pattern"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj01-l04-f1", front: "ديوانية", back: "A reception room, usually attached to a house, and the regular gathering of men in it. Social, informational and at times political.", concepts: ["rj01.diwaniya"] },
    { id: "rj01-l04-f2", front: "دواوين الاثنين", back: "The Monday diwaniyas of late 1989 and early 1990, calling for the restoration of the National Assembly suspended in 1986.", concepts: ["rj01.diwaniya"] },
    { id: "rj01-l04-f3", front: "Paired turns", back: "A greeting, thanks or blessing makes a specific reply expected; when it is missing, people notice and interpret the absence.", concepts: ["rj01.paired-turns"] },
    { id: "rj01-l04-f4", front: "The reply pattern", back: "Give the fixed reply, bless back, answer, return the question, match or exceed the warmth.", concepts: ["rj01.reply-pattern"] },
    { id: "rj01-l04-f5", front: "الحمد لله على السلامة", back: "الله يسلمك", concepts: ["rj01.reply-pattern"] },
    { id: "rj01-l04-f6", front: "هلا والله", back: "هلا بك (warmer: هلا والله فيك, plus the kunya)", concepts: ["rj01.reply-pattern"] },
    { id: "rj01-l04-f7", front: "مبروك", back: "الله يبارك فيك", concepts: ["rj01.reply-pattern"] },
    { id: "rj01-l04-f8", front: "ما شاء الله عليك", back: "الله يحفظك (praise is answered with a blessing)", concepts: ["rj01.reply-pattern"] },
    { id: "rj01-l04-f9", front: "وينك؟ ما نشوفك", back: "Answer humbly, for example والله مقصرين, and return the question. Do not argue that you were busy.", concepts: ["rj01.reply-pattern"] },
    { id: "rj01-l04-f10", front: "You do not know the fixed reply", back: "Return a general blessing (الله يحفظك، الله يسلمك), then ask an older relative privately.", concepts: ["rj01.reply-pattern"] },
  ],
};

export default lesson;
