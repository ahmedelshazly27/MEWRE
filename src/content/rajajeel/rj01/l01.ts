import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj01-l01",
  title: "The code: what علوم الرجاجيل means and the values behind it",
  summary:
    "علوم الرجاجيل is the unwritten code of how a man conducts himself among people: how he greets, replies, serves, helps and keeps his word. Learn the eight values that sit underneath it, what each one looks like in Kuwaiti daily life, why a small society runs on them, and the first ten replies that show them.",
  minutes: 45,
  objectives: [
    "You can explain in two sentences what علوم الرجاجيل means and why it is about conduct, not knowledge.",
    "You can name the eight core values and give one concrete Kuwaiti behaviour for each.",
    "You can explain why, in a small society with dense family networks, a small act becomes reputation for you and your family.",
    "You can give the correct reply, out loud and without thinking, to ten everyday phrases that carry these values.",
  ],
  concepts: [
    { id: "rj01.code", name: "علوم الرجاجيل (the unwritten code)", description: "The customs and conduct a man is expected to know and show among people: greeting, replying, serving, respecting elders, helping, hosting and keeping his word. Learned by watching and being corrected, not from a book.", competency: "rj-values", related: ["rj01.values", "rj01.reputation"] },
    { id: "rj01.values", name: "The eight core values", description: "الكرم، المروءة، الشهامة، احترام الكبير، صلة الرحم، الفزعة، الحشمة، الوفاء بالكلمة: the values every custom in the code expresses.", competency: "rj-values", related: ["rj01.code"] },
    { id: "rj01.reputation", name: "Conduct becomes reputation", description: "In a small society where families know each other and news travels through diwaniyas and WhatsApp, a man's small acts are noticed, retold and attached to his name and his family's name.", competency: "rj-values", related: ["rj01.code"] },
    { id: "rj01.word", name: "Your word is a commitment", description: "Saying أبشر or على راسي to a request is a promise. Under الوفاء بالكلمة, a promise you do not keep costs more than a polite refusal would have.", competency: "rj-values", related: ["rj01.values"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What the code is, and the eight values under it",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You can run a project meeting at the ministry and brief a director in two languages, yet a moment at a family gathering or a diwaniya can leave you without the right reply. Kuwaitis rarely correct a grown man out loud; they simply form a view. Knowing the code, and the values behind it, turns those moments from a test you might fail into the easiest way to be respected, at home, in the diwaniya and in the office.`,
        },
        {
          kind: "md",
          md: md`### What the phrase means

In Gulf speech, **علوم** has a wider meaning than "sciences". It also means news and doings (you will hear علومك or شعلومك used for "what is your news", more often in families of Najdi or Bedouin background). **علوم الرجاجيل** is the knowledge of how men conduct themselves: the customs a man is expected to know without being told. People say a man "يعرف علوم الرجاجيل" when he greets correctly, replies well, serves others, respects elders and keeps his word. When someone lacks them, the comment is usually short and quiet: the word **عيب**, or **ما يصير**.

Three things to hold on to:

1. **It is conduct, not knowledge.** Nobody asks you to recite it. They watch what you do in the first minute of entering a room.
2. **It is learned by imitation.** Boys learn it by sitting in the diwaniya beside their fathers and uncles and being quietly corrected. If you spent your formative years in university, abroad or at work, you missed some of that repetition. That is a gap in practice, not in character, and practice closes it.
3. **It varies.** Families of حضر (settled, town) and بدو (tribal, Bedouin) background, different tribes and different generations do some things differently. This track flags those places. The values do not vary much; the exact words and gestures sometimes do.

A note on the word itself: **الرجاجيل** is the plural form you hear across the Gulf. In Kuwaiti pronunciation ج often becomes ي, which is why a man is a **ريّال** in Kuwaiti speech (see Holes, *Gulf Arabic*, for this sound change). Both forms will be understood.

### The eight values

Every custom in this track expresses one or more of these values. When you do not know the exact phrase in a situation, ask yourself which value is in play; the right behaviour usually follows.`,
        },
        {
          kind: "md",
          md: md`| Value | What it means | What it looks like in Kuwait | What its absence looks like |
|---|---|---|---|
| الكرم | Generosity and hospitality | Coffee and something to eat for every visitor; insisting on paying; welcoming people warmly | A guest left unserved; counting what you give |
| المروءة | Decency and self-respect: doing what a decent man does even when no one is watching | Not taking advantage, not gossiping about someone's private matters, speaking cleanly | Pettiness, mocking the weak, broken trust |
| الشهامة | Gallantry: stepping in for someone who needs it | Helping a stranger whose car broke down; defending someone being humiliated | Looking away when someone needs help |
| احترام الكبير | Respect for elders and for rank | Standing when an elder enters, greeting him first, serving him first, not interrupting him | Staying seated, talking over him, legs stretched towards him |
| صلة الرحم | Keeping ties with relatives | Regular visits to grandparents, uncles and aunts; calling on Eid; attending occasions | Relatives who only see you at funerals |
| الفزعة | Rushing to help, often collectively | Turning up to help with a wedding, a funeral, a move or a crisis without being asked twice | "I was busy" when a cousin needed hands |
| الحشمة | Modesty, propriety and restraint | Appropriate dress for the setting; restraint in speech and with women; not exposing family matters | Loud, careless talk; naming a man's female relatives freely |
| الوفاء بالكلمة | Keeping your word | When you say أبشر you deliver; you arrive when you said you would | Promises made easily and forgotten |`,
        },
        {
          kind: "md",
          md: md`### Where the code comes from

Two sources reinforce each other.

**Religion.** Many customs have a direct basis in the Qur'an and hadith, which is why they are held so firmly. The instruction to return a greeting with a better one or the same (النساء 86): «وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا». The hadith on who greets first (al-Bukhari): «يُسَلِّمُ الصَّغِيرُ عَلَى الكَبِيرِ، وَالمَارُّ عَلَى القَاعِدِ، وَالقَلِيلُ عَلَى الكَثِيرِ». On kinship (al-Bukhari and Muslim): «مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ». On elders (al-Tirmidhi; other narrations word the second half differently): «لَيْسَ مِنَّا مَنْ لَمْ يَرْحَمْ صَغِيرَنَا وَيُوَقِّرْ كَبِيرَنَا».

**Society.** Kuwait is a small society. Its citizens are a population in which families know one another, marry into one another and meet constantly at diwaniyas, weddings and condolences. In that kind of network, behaviour does not stay private:

- **Acts are observed.** Someone always sees whether you stood up, greeted, served.
- **Acts are retold.** "ولد فلان ما قصر" travels through the diwaniya and the family WhatsApp group.
- **Reputation attaches to the family name.** People say "ولد فلان", not just your name. Your conduct reflects on your father, and his on you.
- **Reputation is what people trust.** Help, introductions, marriages and business often run on "we know his family" more than on contracts.

This is why a small act matters out of proportion to its size: it is evidence about your character, and the evidence is shared. (This explanation is the standard way anthropologists of the Gulf describe tight-knit societies; for Kuwait specifically, see Longva and Tétreault in the references. The behaviour is what matters for you: assume you are always being seen by someone who knows your family.)`,
        },
        {
          kind: "flow",
          title: "How a small act becomes reputation",
          steps: [
            { label: "The act", detail: "You stand, greet first, serve the coffee, help with the chairs" },
            { label: "It is seen", detail: "By elders, cousins, the host" },
            { label: "It is retold", detail: "In the diwaniya, at home, on WhatsApp" },
            { label: "It attaches to the name", detail: "People say: ولد فلان ما قصر" },
            { label: "It becomes trust", detail: "Introductions, help, respect in the room" },
          ],
          caption: "The same chain runs in reverse: one cold reply to an elder is also retold.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Values in ten everyday replies",
      blocks: [
        {
          kind: "md",
          md: md`The values are abstract; the replies are concrete. The ten pairs below are among the most frequent in Kuwaiti life, and each one carries a value. The rule underneath all of them: **every courtesy gets a courtesy back, and a blessing gets a blessing back.** Later modules go deep on greetings (rj02), thanks and blessings (rj03) and occasions (rj05); here you only need these ten to be automatic.

| When | They say | You reply | Value behind it |
|---|---|---|---|
| Someone greets you | السلام عليكم | وعليكم السلام ورحمة الله وبركاته | Reply with better or equal (النساء 86) |
| You are working, or have just done something for them | يعطيك العافية | الله يعافيك | Recognising effort |
| They thank you | مشكور | العفو | Modesty |
| They thank you warmly for a favour | ما قصرت | ما سويت شي | Modesty; the favour was a duty |
| They thank you | تسلم | الله يسلمك | A blessing returned |
| They thank you in religious terms | جزاك الله خير | وإياك | A prayer returned |
| They thank you deeply, or ask earnestly | الله يرحم والديك | ويرحم والديك | A prayer for your parents returned to theirs |
| They ask you for help | ممكن تساعدني؟ | أبشر | الفزعة and الوفاء بالكلمة |
| They apologise | السموحة | مسموح | Graciousness |
| They send greetings to your father | سلم لي على الوالد | يوصل إن شاء الله | صلة الرحم, honour to the family |`,
        },
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Ten replies that carry the values",
            pairs: [
              { say: "السلام عليكم", reply: "وعليكم السلام ورحمة الله وبركاته", note: "The full reply is better than the minimum وعليكم السلام: the Qur'an asks for a better or equal reply." },
              { say: "يعطيك العافية", reply: "الله يعافيك", note: "Said to someone working or who has just done something. Also used to close a conversation politely." },
              { say: "مشكور", reply: "العفو", note: "ما سويت شي is also common and a little warmer." },
              { say: "ما قصرت", reply: "ما سويت شي", note: "Alternatives: هذا واجبك، واجبك. Never accept the praise as if it was owed to you." },
              { say: "تسلم", reply: "الله يسلمك", note: "A blessing gets a blessing back. Same root, returned." },
              { say: "جزاك الله خير", reply: "وإياك", note: "To a group or to show extra respect: وإياكم." },
              { say: "الله يرحم والديك", reply: "ويرحم والديك", note: "Used as heartfelt thanks or as an earnest please. Return it to his parents." },
              { say: "ممكن تساعدني في شغلة؟", reply: "أبشر", note: "Means: consider it done. Only say it if you will do it. Other accepted replies: على راسي، من عيوني، تامر." },
              { say: "السموحة", reply: "مسموح", note: "Also: ما صار شي. Do not make the person apologise twice." },
              { say: "سلم لي على الوالد", reply: "يوصل إن شاء الله", note: "Also: الله يسلمك، يوصل. Then actually pass it on: صلة الرحم works through these messages." },
            ],
          },
          caption: "Say each reply out loud before revealing it. Repeat the misses until the reply comes in under a second.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one moment apart: helping your uncle's neighbour",
          given: md`You arrive at your uncle's house in the evening. An older neighbour is struggling to carry boxes from his car. You help him carry three boxes in. He says: يعطيك العافية يا ولدي، ما قصرت. As you go, he adds: سلم لي على أبوك.`,
          steps: [
            { md: md`**Spot the values in play.** Helping without being asked is الشهامة and الفزعة. He is older than you, so احترام الكبير applies to how you speak.` },
            { md: md`**Do not wait to be asked.** The act that counted was offering help before he asked. "Can I help?" is fine; simply taking a box is better.` },
            { md: md`**Reply to both parts of his thanks.** He gave two formulas: يعطيك العافية, then ما قصرت. A clean reply: الله يعافيك يا عمي، ما سويت شي. Addressing him as يا عمي shows respect to an older man who is not a relative (this is common Gulf usage).` },
            { md: md`**Reply to the greeting for your father.** يوصل إن شاء الله. Later that evening, tell your father: "فلان يسلم عليك". That closes the loop and is part of صلة الرحم and of neighbourly ties.` },
            { md: md`**What not to do.** Do not say "no problem" in English, do not say "it was nothing, I was going in anyway" (it shrinks his thanks), and do not ignore the greeting to your father.` },
          ],
          result: md`Total time: two minutes. What the neighbour remembers: a young man who helped without being asked, replied correctly and remembered his father. That is the code in one moment, and it will reach your father.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Living the values: at home, in the diwaniya, at the ministry",
      blocks: [
        {
          kind: "md",
          md: md`### The values in your week

| Setting | Value | What to do this week |
|---|---|---|
| Family | صلة الرحم | Visit or call one older relative you have not seen for a month. A short visit counts more than a long message. |
| Family | احترام الكبير | At the next family gathering, stand when each elder enters and greet him before you sit. |
| Diwaniya | الكرم | When coffee or water is being served and the server is a young man like you, offer to help, or serve the person beside you. |
| Friends | الفزعة | When a friend or cousin has an occasion (a wedding, a funeral, a move), offer specific help: "أنا موجود يوم الخميس، شنو تبي أسوي؟" |
| Ministry | الوفاء بالكلمة | Track every أبشر you say to a colleague or a senior. Deliver it, or go back early and say what you can do instead. |
| Ministry | الحشمة | In meetings with seniors: measured voice, no sprawling in the chair, phone face down. |

### At the ministry

The code does not stop at the office door. A وكيل or a director notices the same things an uncle notices: whether you greet him first, stand when he enters, let him finish speaking and keep your word. In government offices, where much depends on relationships and on who will pick up your call, the code is part of how work gets done. Module rj07 covers ranks and titles in detail.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Treating it as theatre.** The phrases without the values sound hollow. If you say أبشر and do not deliver, it is worse than not saying it.
- **Over-correcting.** Elaborate classical phrases or Najdi poetry formulas from a man who usually speaks plainly sound forced. Use the common forms in this track; warmth matters more than ornament.
- **Replying in English.** "Thanks" or "no worries" in reply to يعطيك العافية reads as distance, even if meant kindly.
- **Judging the code by your Dutch experience.** In the Netherlands, directness and self-reliance signal respect; here, deference to elders and offering help unasked do. Both are coherent systems. Switch, do not compare.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`The use of علومك or شعلومك as "what is your news" is common across the Gulf but more frequent in some Kuwaiti families than others. Ask your father or an uncle whether your family uses it, and what they say when they mean that someone lacks the code (some families use ما عنده سنع; others use other expressions). Use what your family uses.`,
        },
        {
          kind: "checklist",
          title: "Values self-audit (score yourself honestly, then pick one to work on)",
          items: [
            "In the last month I visited or called an older relative without a reason other than to ask after them.",
            "When an elder entered the room, I stood and greeted him before sitting again.",
            "When I said أبشر or على راسي, I delivered on time.",
            "I helped at someone's occasion without being asked twice.",
            "I replied to every greeting, thanks and blessing in Arabic, with the correct reply.",
            "I passed on greetings that were sent to my father or family.",
            "I offered to serve or help when I was among the younger men present.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj01-l01-p1",
            type: "short",
            prompt: md`It is Wednesday evening. Your cousin calls: his family is moving house on Friday morning and he asks if you can help. You have a Friday morning meeting you agreed to with a friend about one of your ventures, which can be moved. Write, in Kuwaiti Arabic, (1) what you say to your cousin on the phone, (2) the short message you send your friend to move the meeting, and (3) in one English sentence, which values you are acting on and why.`,
            rubric: [
              "The reply to the cousin is a clear yes in natural Kuwaiti form (for example أبشر or على راسي), not a hesitant maybe.",
              "The reply commits to something specific (time, what you will bring or do), honouring الوفاء بالكلمة.",
              "The message to the friend is polite, takes responsibility, proposes a new time and does not over-explain (السموحة or a similar apology is used naturally).",
              "Register is right: warm and brief with the cousin, courteous with the friend; no English filler.",
              "The English sentence names الفزعة and الوفاء بالكلمة (or صلة الرحم) and explains that showing up when family asks is noticed and remembered.",
            ],
            modelAnswer: md`**(1) To your cousin:** أبشر، ولا يهمك. الساعة كم تبيني؟ أنا عندكم الساعة سبع الصبح، وإذا تحتاج ناس زيادة قول لي.

**(2) To your friend:** السلام عليكم، السموحة منك، صار عندي ظرف عائلي يوم الجمعة الصبح، عندنا فزعة لنقل بيت ولد عمي. شرايك نخليها السبت العصر أو الأحد بعد الدوام؟

**(3) Values:** I am acting on الفزعة and صلة الرحم (my cousin asked once and I answer at once, with a time) and on الوفاء بالكلمة (I move my other commitment openly instead of half-showing at both), because in my family this is what is remembered.`,
            explanation: md`A strong answer says yes without hedging, makes it concrete (a time), and handles the other commitment honestly and early. Saying أبشر and then arriving late, or arriving and leaving after half an hour for the other meeting, would undo the value of the yes.`,
            concepts: ["rj01.values", "rj01.word"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj01-r1", "rj01-r2", "rj01-r8", "rj01-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj01-l01-q1",
      type: "mcq",
      prompt: md`What does **علوم الرجاجيل** refer to?`,
      options: [
        "Traditional knowledge of the desert, such as navigation and hunting",
        "The customs and conduct a man is expected to know and show among people",
        "A formal etiquette curriculum taught in Kuwaiti schools",
        "Religious rulings on social behaviour",
      ],
      answer: 1,
      explanation: md`It is the unwritten code of conduct: greeting, replying, serving, respecting elders, helping and keeping your word. It is learned by imitation and judged by what you do, not by what you know.`,
      concepts: ["rj01.code"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj01-l01-q2",
      type: "decision",
      prompt: md`An older friend of your father's says to you as you leave a gathering: الله يرحم والديك، ما قصرت (you had helped serve). Best reply?`,
      options: [
        { text: "ويرحم والديك يا عمي، ما سويت شي", score: 1, feedback: "Returns the prayer to his parents, addresses him respectfully and declines the praise with modesty." },
        { text: "العفو", score: 0.4, feedback: "Polite, but it answers only the thanks and leaves the prayer for your parents unreturned." },
        { text: "Thanks, no problem", score: 0, feedback: "English filler reads as distance and misses both formulas." },
        { text: "إي والله تعبت اليوم", score: 0.1, feedback: "Accepting the praise and pointing to your effort is the opposite of the expected modesty." },
      ],
      explanation: md`He gave two formulas, a prayer and a thanks. A good reply answers both: the prayer comes back (ويرحم والديك), the praise is deflected (ما سويت شي).`,
      concepts: ["rj01.values", "rj01.code"],
      difficulty: 2,
    },
    {
      id: "rj01-l01-q3",
      type: "multi",
      prompt: "Which of these are expressions of احترام الكبير? (Select all that apply.)",
      options: [
        "Standing when an elder enters the room",
        "Greeting the elder before he greets you",
        "Letting him finish before you speak",
        "Sitting with your legs stretched towards him because the majlis is informal",
        "Serving him coffee or water before yourself",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Stretching your legs towards someone, with the soles of your feet facing him, is disrespectful in any majlis, formal or not.`,
      concepts: ["rj01.values"],
      difficulty: 1,
    },
    {
      id: "rj01-l01-q4",
      type: "mcq",
      prompt: md`A colleague asks you to send him a document by tomorrow. You say أبشر, then forget. Which value have you broken?`,
      options: ["الحشمة", "الوفاء بالكلمة", "صلة الرحم", "الكرم"],
      answer: 1,
      explanation: md`أبشر is a promise. Failing to deliver breaks الوفاء بالكلمة, and it costs more than a polite "I can do it by Thursday" would have.`,
      concepts: ["rj01.word"],
      difficulty: 1,
    },
    {
      id: "rj01-l01-q5",
      type: "order",
      prompt: "Order the chain by which a small act becomes reputation.",
      items: ["The act", "It is seen by someone present", "It is retold in the diwaniya or family", "It attaches to your name and your family's name", "It shapes trust and how people treat you"],
      explanation: md`In a small, dense society the chain is short and fast. The same chain carries a cold or careless act.`,
      concepts: ["rj01.reputation"],
      difficulty: 1,
    },
    {
      id: "rj01-l01-q6",
      type: "mcq",
      prompt: md`Which value is closest to "rushing to help, often collectively, when someone needs hands"?`,
      options: ["المروءة", "الفزعة", "الحشمة", "الكرم"],
      answer: 1,
      explanation: md`الفزعة is turning up to help, at a wedding, a funeral, a move or a crisis. الشهامة is close (stepping in for someone in need), but الفزعة carries the sense of rallying to help.`,
      concepts: ["rj01.values"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "rj01-l01-f1", front: "علوم الرجاجيل", back: "The unwritten code of how a man conducts himself among people. Judged by conduct, learned by imitation.", concepts: ["rj01.code"] },
    { id: "rj01-l01-f2", front: "The eight values", back: "الكرم، المروءة، الشهامة، احترام الكبير، صلة الرحم، الفزعة، الحشمة، الوفاء بالكلمة", concepts: ["rj01.values"] },
    { id: "rj01-l01-f3", front: "المروءة vs الشهامة", back: "المروءة: decency and self-respect, doing what a decent man does even unseen. الشهامة: gallantry, stepping in for someone who needs it.", concepts: ["rj01.values"] },
    { id: "rj01-l01-f4", front: "يعطيك العافية", back: "الله يعافيك", concepts: ["rj01.code"] },
    { id: "rj01-l01-f5", front: "ما قصرت", back: "ما سويت شي (or: واجبك)", concepts: ["rj01.code"] },
    { id: "rj01-l01-f6", front: "الله يرحم والديك", back: "ويرحم والديك", concepts: ["rj01.code"] },
    { id: "rj01-l01-f7", front: "أبشر means", back: "Consider it done. A promise: say it only if you will deliver (الوفاء بالكلمة).", concepts: ["rj01.word"] },
    { id: "rj01-l01-f8", front: "سلم لي على الوالد", back: "يوصل إن شاء الله, and then actually pass the greeting on.", concepts: ["rj01.values"] },
    { id: "rj01-l01-f9", front: "Why small acts matter so much in Kuwait", back: "A small, dense society: acts are seen, retold, attached to your family name, and become the basis of trust.", concepts: ["rj01.reputation"] },
    { id: "rj01-l01-f10", front: "النساء 86, the reply rule", back: "وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا: reply with better, or at least the same.", concepts: ["rj01.code"] },
  ],
};

export default lesson;
