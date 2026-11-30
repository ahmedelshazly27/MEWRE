import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj10-l03",
  title: "Eid morning, the master table and your daily practice",
  summary:
    "The last day of the capstone is Eid morning: the prayer, the round of visits starting with the eldest, the Eid greetings and their replies, العيدية and the open diwaniyas. Then the whole track on two pages: a master table of every expression and its reply, grouped by situation, and a ten-minute daily practice plan built on retrieval, spacing and real-life observation.",
  minutes: 40,
  objectives: [
    "You can plan and carry out an Eid morning round of visits, with the correct greetings and replies at each house.",
    "You can find any expression and its reply in the master table and say the reply without hesitation.",
    "You can explain the reply system as one pattern rather than a list to memorise.",
    "You can run a ten-minute daily practice routine and a weekly real-life check that keeps the code automatic.",
  ],
  concepts: [
    { id: "rj10.eid", name: "Eid greetings and visits", description: "After the Eid prayer, visits start with the eldest of the family; the greetings عيدكم مبارك، عساكم من عواده، من العايدين، تقبل الله منا ومنكم each have their reply; children receive العيدية.", competency: "rj-occasions", related: ["rj10.reply-system"] },
    { id: "rj10.reply-system", name: "The reply system", description: "Every formula has its reply; a blessing is returned, often from the same root; a question about you is returned; and the reply aims to equal or exceed what was given.", competency: "rj-replies", related: ["rj10.eid", "rj10.practice"] },
    { id: "rj10.practice", name: "The practice loop", description: "Drill out loud from memory (retrieval), on a spaced schedule, then observe real gatherings, note what elders actually say, and confirm uncertain phrases with an older relative.", competency: "rj-values", related: ["rj10.reply-system"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Eid morning, and the whole system on one page",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Eid morning compresses the whole track into four hours: you greet more people, more formally and more warmly, than on any other day, and every elder you visit notices whether you came, whether you came early, and whether you knew what to say. After Eid, the master table is your reference for the rest of the year, and the daily practice is what turns this track from something you read into something you do without thinking.`,
        },
        {
          kind: "md",
          md: md`### Eid morning

1. **The Eid prayer** early in the morning, often with your father, brothers and cousins. As people leave, they greet each other with the Eid greetings below.
2. **The eldest first.** The first visit is usually to the senior house (البيت العود): grandparents, or the eldest uncle. Then the rest of the family in order of seniority, then friends' and neighbours' diwaniyas, many of which open on Eid morning.
3. **Short visits.** Ten to fifteen minutes each, because everyone is doing the same round. Coffee, sweets, sometimes an Eid breakfast at the senior house.
4. **العيدية.** Money given to children (and sometimes to young unmarried relatives) on Eid. If you are now among the givers, carry new notes for the children of the family.
5. **Phone and WhatsApp** for those you cannot visit: a personal message or call to elders, not only a forwarded image.

| They say | You reply | Note |
|---|---|---|
| عيدكم مبارك | علينا وعليكم | Also: علينا وعليك, عيدك مبارك |
| عساكم من عواده | ومن عواده / وإياكم | May you live to see it return; also عساك من عواده |
| من العايدين | ومن الفايزين | From من العايدين والفايزين |
| تقبل الله منا ومنكم | منا ومنكم | Also: منا ومنك; full form: تقبل الله منا ومنكم صالح الأعمال |
| كل عام وأنتم بخير | وأنتم بخير | Pan-Arab; common in messages |
| (To a returning pilgrim, Eid al-Adha) حج مبرور وسعي مشكور | الله يتقبل منا ومنك / تقبل الله منا ومنكم | Also: حج مبرور وذنب مغفور |

### The reply system in one picture

Across all ten modules, almost every pair you learned follows four rules:

1. **Every formula has its reply.** صباح الخير gets صباح النور; عظم الله أجركم gets شكر الله سعيك. Silence or an English reply is heard as a missing reply.
2. **A blessing is returned, often from the same root.** يعطيك العافية, الله يعافيك; تسلم, الله يسلمك; حياك الله, الله يحييك.
3. **A question about you is returned.** شلونك؟ is answered and then asked back.
4. **Equal or better.** «فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا» (al-Nisa 86): a warm greeting gets at least as warm a reply, often with the kunya.

When you meet a formula you do not know, these four rules give you a safe reply: answer with a blessing back (الله يسلمك، الله يحفظك، الله يبارك فيك) and a warm tone, then ask an older relative later what the exact reply is.`,
        },
        {
          kind: "md",
          md: md`### The master table

Every expression in the track and its usual reply, grouped by situation. Where usage varies, the note says so; the module that teaches it is in brackets.

**Greetings and asking after (rj02)**

| When | They say | You reply | Note |
|---|---|---|---|
| Any meeting | السلام عليكم | وعليكم السلام ورحمة الله وبركاته | The fuller reply is better |
| Welcome | هلا / هلا والله | هلا بك / هلا والله فيك | Match the warmth; add the kunya |
| Warm welcome | هلا وغلا | هلا بك | Also: هلا وغلا فيك |
| Welcome | حياك الله | الله يحييك | |
| Welcome | مرحبا | مرحبا / هلا بك | |
| A guest arrives | نورت | النور نورك | Also: منورة بأهلها (about the place) |
| Morning | صباح الخير | صباح النور | |
| Evening | مساء الخير | مساء النور | |
| Asking after you | شلونك؟ / شخبارك؟ | بخير الحمد لله، شلونك إنت؟ | Always return it |
| Asking after you | عساك بخير / عساك طيب | بخير الله يسلمك، وإنت عساك بخير | |
| Your household | شلون الأهل؟ | بخير، يسلمون عليك | Never name your wife |
| Your father | شلون الوالد؟ | بخير الحمد لله، يسلم عليك | |
| Long absence | وينك يا رجال؟ ما نشوفك | والله مقصرين، إن شاء الله ما نغيب | Humility, not excuses |

**Thanks, praise and blessings (rj03)**

| When | They say | You reply | Note |
|---|---|---|---|
| You did something, or are working | يعطيك العافية | الله يعافيك | Also closes a conversation |
| Thanks | مشكور | العفو / ما سويت شي | |
| Thanks for effort | ما قصرت | ما سويت شي / واجبك | Never accept it as owed |
| Thanks or blessing | تسلم | الله يسلمك | |
| Earnest thanks | الله يخليك | ويخليك / الله يخليك | Also used as please |
| Heartfelt thanks | الله يرحم والديك | ويرحم والديك | |
| Religious thanks | جزاك الله خير | وإياك / وإياكم | |
| Blessing | بارك الله فيك | وفيك بارك الله | |
| Praise | ما شاء الله عليك | الله يحفظك / الله يبارك فيك | Praise others with ما شاء الله، تبارك الله |
| Food or the cook | تسلم إيدك (to a woman: تسلم إيدچ) | الله يسلمك / بالعافية | |
| After a haircut or shower | نعيماً | ينعم عليك | |
| Someone eating or after eating | بالعافية | الله يعافيك | |

**Diwaniya, coffee and leaving (rj01, rj04)**

| When | They say | You reply | Note |
|---|---|---|---|
| An elder tells you to sit as you stand | اقعد، اقعد | تفضل يا عمي | Stand until he sits |
| After coffee or a meal | دايمة (the guest) | دامت أيامك | Reply varies by family |
| Guest leaving | تامرون على شي؟ | سلامتك | The guest asks, the host replies |
| Seeing off | في أمان الله / في حفظ الله | الله يحفظك | |
| Seeing off | مع السلامة | الله يسلمك | |
| Passing on greetings | سلم لي على الوالد | يوصل إن شاء الله | Then pass it on |

**Requests, apologies and answers (rj06, rj07, rj08)**

| When | They say | You reply | Note |
|---|---|---|---|
| A request | ممكن تساعدني؟ | أبشر / على راسي / من عيوني / تامر | A promise: keep it |
| An apology | السموحة | مسموح / ما صار شي | Do not make him apologise twice |
| A senior's instruction | (task) | أبشر طال عمرك | Only if deliverable |
| Leaving a senior | تامر على شي طال عمرك؟ | سلامتك / يعطيك العافية | |

**Occasions of joy (rj05)**

| When | They say | You reply | Note |
|---|---|---|---|
| Any good news | مبروك / ألف مبروك | الله يبارك فيك | |
| A wedding | الله يتمم عليكم بخير | آمين، الله يبارك فيك | |
| A wedding (to the groom) | بالرفاه والبنين | الله يبارك فيك | Or the Prophetic بارك الله لك وبارك عليك وجمع بينكما في خير |
| Wishing it on you | عقبالك / عقبال عيالك | الله يسمع منك / إن شاء الله | |
| A birth | مبروك ما جاكم | الله يبارك فيك | |
| A birth | يتربى في عزكم | آمين، الله يبارك فيك | Replies vary |
| A birth | الله يجعله من مواليد السعادة | آمين، الله يبارك فيك | |
| Back from travel | الحمد لله على السلامة | الله يسلمك | |
| Before travel | في أمان الله | الله يحفظك / في حفظ الله | |
| Ramadan begins | مبارك عليكم الشهر | علينا وعليك | |
| Ramadan | رمضان كريم | الله أكرم | |
| After prayer, fasting or Eid | تقبل الله | منا ومنكم | |
| Eid | عيدكم مبارك | علينا وعليكم | |
| Eid | عساكم من عواده | ومن عواده / وإياكم | |
| Eid | من العايدين | ومن الفايزين | |
| Returning pilgrim | حج مبرور وسعي مشكور | الله يتقبل منا ومنك | |

**Illness and death (rj05)**

| When | They say | You reply | Note |
|---|---|---|---|
| Illness | سلامات | الله يسلمك | |
| Illness | ما تشوف شر | الشر ما يجيك | |
| Illness | طهور إن شاء الله | إن شاء الله، الله يسلمك | From «لا بأس، طهور إن شاء الله» |
| Illness | أجر وعافية | آمين، الله يعافيك | |
| Illness | الله يشفيك | آمين، الله يسلمك | |
| News of a death | إنا لله وإنا إليه راجعون | | Al-Baqara 156 |
| Condolence | عظم الله أجركم | شكر الله سعيك / أجرنا وأجرك | |
| Condolence | أحسن الله عزاكم | شكر الله سعيك | |
| Condolence | غفر الله لميتكم | آمين، جزاك الله خير | |
| The deceased | الله يرحمه | آمين، الله يرحمنا ويرحمه | |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check these with an older relative",
          md: md`- **Eid replies.** ومن عواده, عساك من عواده and وإياكم are all heard as replies to عساكم من عواده; families have their favourite. ومن الفايزين is the standard reply to من العايدين.
- **Birth replies.** Replies to يتربى في عزكم vary; الله يبارك فيك is always safe.
- **دايمة.** The host's reply varies (دامت أيامك is common).
- **Order of Eid visits.** Most families start with the eldest; some go first to the paternal side, others alternate between the paternal and maternal sides year by year. Ask your father.
- **العيدية for adults.** Whether young unmarried adults still receive it differs between families.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: Eid morning and the mixed review",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Eid morning and the week in review",
            pairs: [
              { say: "عيدكم مبارك", reply: "علينا وعليكم", note: "Also: علينا وعليك." },
              { say: "عساكم من عواده", reply: "ومن عواده", note: "Also: وإياكم، عساك من عواده; to a senior: وإنت من عواده طال عمرك." },
              { say: "من العايدين", reply: "ومن الفايزين", note: "From من العايدين والفايزين." },
              { say: "تقبل الله منا ومنكم", reply: "منا ومنكم", note: "Also: منا ومنك. Full form: تقبل الله منا ومنكم صالح الأعمال." },
              { say: "حج مبرور وسعي مشكور", reply: "الله يتقبل منا ومنك", note: "To a pilgrim back from Hajj. Also: جزاك الله خير." },
              { say: "مبارك عليكم الشهر", reply: "علينا وعليك", note: "Ramadan begins." },
              { say: "رمضان كريم", reply: "الله أكرم", note: "Said through the month of Ramadan." },
              { say: "عظم الله أجركم", reply: "شكر الله سعيك", note: "Review from Tuesday." },
              { say: "ما تشوف شر", reply: "الشر ما يجيك", note: "Review from Monday." },
              { say: "عقبالك", reply: "الله يسمع منك", note: "Review from Wednesday." },
              { say: "نعيماً", reply: "ينعم عليك", note: "After a haircut or a shower." },
              { say: "السموحة", reply: "مسموح", note: "Also: ما صار شي." },
              { say: "الله يرحم والديك", reply: "ويرحم والديك", note: "Heartfelt thanks." },
              { say: "جزاك الله خير", reply: "وإياك", note: "To a group: وإياكم." },
              { say: "تامرون على شي؟", reply: "سلامتك", note: "Practise the host's side." },
            ],
          },
          caption: "A mixed deck: the hardest test is switching between joy, grief and thanks without a pause.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one Eid morning apart",
          given: md`Eid al-Fitr. You pray with your father and brother at 6 am. The plan: your grandfather's house (البيت العود), your eldest uncle, your maternal uncle, then two friends' diwaniyas. At your grandfather's you meet an uncle back from Umrah, and children who expect العيدية.`,
          steps: [
            { md: md`**After the prayer.** To the men around you, with a handshake: عيدكم مبارك. Reply: علينا وعليكم. Or: تقبل الله منا ومنكم. Reply: منا ومنكم.` },
            { md: md`**At البيت العود, the grandfather first.** Kiss his head as your family does. Me: عساك من عواده يا يبه. Grandfather: ومن عواده، الله يحفظك.` },
            { md: md`**Your grandmother next,** the same way, then your uncles and aunts by age. With each: عيدكم مبارك or من العايدين. Replies: علينا وعليكم, ومن الفايزين.` },
            { md: md`**The uncle back from Umrah.** The fixed Hajj formula is for Hajj, so for Umrah use the general one: تقبل الله منك يا عمي. He: منا ومنك.` },
            { md: md`**The children.** New notes in envelopes or folded, with: عساكم من عواده. Small children may not reply; their parents will: الله يخليك.` },
            { md: md`**Coffee and sweets, fifteen minutes.** Then on to the next house: same sequence, eldest first. At each diwaniya: السلام عليكم، عيدكم مبارك to the room, then go round.` },
            { md: md`**Elders you cannot visit.** A short call, not a forwarded image: عساك من عواده يا عمي، السموحة ما قدرت أمر عليك اليوم. Reply: ومن عواده، مسموح.` },
          ],
          result: md`Five houses before noon, the eldest first in each, every greeting answered, and the absent elders phoned. That is **صلة الرحم** in its most visible form: on Eid, being present is the message.`,
        },
        { kind: "scenario", scenario: "rj10-s3" },
        {
          kind: "feynman",
          prompt: "Your younger cousin, sixteen, grew up mostly abroad and says: \"There are hundreds of these phrases. I can't memorise them all, so I just say thanks.\" Explain to him, in simple English, why that is not good enough and how the reply system works so that he does not need to memorise everything at once.",
          keyPoints: [
            "Each formula comes with an expected reply; when the reply is missing or in English, people notice it and read it as coldness or distance, not as neutral.",
            "Most replies follow a few rules: return the blessing (often from the same root: تسلم/الله يسلمك، يعطيك العافية/الله يعافيك), return the question, and reply equal or better (al-Nisa 86).",
            "Register changes by situation: joy (مبروك), illness (سلامات، ما تشوف شر), death (عظم الله أجركم), authority (طال عمرك), and the fixed religious formulas must be said exactly.",
            "A safe default when unsure is a blessing back (الله يسلمك، الله يحفظك) said warmly, then asking an elder later.",
            "Learn the twenty most frequent pairs first, drill them out loud, and add the rest by watching elders in real gatherings.",
          ],
        },
      ],
    },
    {
      layer: "field",
      title: "Your daily practice plan",
      blocks: [
        {
          kind: "md",
          md: md`### Why the plan looks like this

Three well-established findings from learning research shape the routine:

- **Retrieval practice.** Recalling an answer from memory strengthens it more than re-reading it (Roediger and Karpicke, 2006). So you say the reply out loud before you reveal it, which is exactly what the phrase-drill does.
- **Spacing.** Reviews spread over days and weeks produce more durable memory than the same time massed in one session (Cepeda and colleagues, 2006, a meta-analysis of the spacing literature). So ten minutes a day beats an hour on Friday.
- **Deliberate practice.** Improvement comes from focused practice on specific weaknesses with feedback (Ericsson, Krampe and Tesch-Römer, 1993). Your feedback here comes from real gatherings and from older relatives who correct you.

### Ten minutes a day

| Minutes | Do | How |
|---|---|---|
| 0 to 3 | Phrase-drill, mixed deck | Say each reply out loud before revealing it; re-drill misses |
| 3 to 6 | One situation, start to finish | Pick tomorrow's real setting (office, diwaniya, a visit); say the whole sequence aloud from the door to the goodbye |
| 6 to 8 | Flashcards due today | The spaced cards from this track |
| 8 to 10 | Log | Write one phrase you heard today from an older man, where and how he used it, and one you were unsure of |

### Each week

| Day | Real-life step |
|---|---|
| Sunday | At the ministry, use طال عمرك, أبشر and تامر على شي deliberately in at least one meeting |
| Monday | Call one elder relative you have not spoken to for a while (صلة الرحم) |
| Tuesday | Review this week's log; pick one uncertain phrase |
| Wednesday | Ask your father or an uncle about that phrase: what he says and what he replies |
| Thursday | Attend a diwaniya; listen for one formula you do not use yet |
| Friday | Family lunch: greet the eldest first, serve, thank the cook, answer every blessing |
| Saturday | Re-drill the misses of the week; add new pairs from the log to your deck |

### A thirty-day target

By the end of the month you should be able to answer the twenty most common pairs (the core of the master table) in under a second, run the seven situations of this capstone aloud without notes, and have asked an older relative about at least four phrases you were unsure of.`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "A spaced review schedule for a new phrase (illustrative)",
          xKey: "review",
          xLabel: "Review number",
          yLabel: "Days after first learning",
          series: [{ key: "day", label: "Day of review" }],
          data: [
            { review: "1st", day: 1 },
            { review: "2nd", day: 3 },
            { review: "3rd", day: 7 },
            { review: "4th", day: 14 },
            { review: "5th", day: 30 },
          ],
          caption: "Illustrative expanding intervals, not a prescription from one study: review a new pair the next day, then at growing gaps. Missed it? Start the gaps again.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong with practice",
          md: md`- **Reading instead of saying.** Recognising the reply on the screen is not the same as producing it under pressure. Say it out loud.
- **Learning from the internet only.** Lists online mix Egyptian, Levantine and Gulf usage. Your reference is how older Kuwaiti men around you speak.
- **Stopping once it feels easy.** The spaced reviews are what keep it. A week without practice and the slow replies come back.
- **Being embarrassed to ask.** Asking your father or an uncle "شنو تقول إذا أحد قال لك...؟" is itself respectful: it honours their knowledge.`,
        },
        {
          kind: "checklist",
          title: "Your thirty-day checklist",
          items: [
            "Ten minutes a day, five days a week minimum.",
            "One elder called each week.",
            "One diwaniya each week, listening for a new formula.",
            "Four uncertain phrases confirmed with an older relative.",
            "The seven capstone situations rehearsed aloud once each.",
            "The core twenty pairs answered in under a second.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj10-l03-p1",
            type: "short",
            prompt: md`It is Eid al-Adha morning. Write your plan and your words for the first two hours: the prayer, the visit to البيت العود (grandfather, grandmother, an uncle who has just returned from Hajj, children), and one friend's diwaniya. Mark each Arabic line with who says it and give the replies you expect.`,
            rubric: [
              "Orders the visits correctly: after the prayer, the senior house first and the eldest first within it, then others.",
              "Uses correct Eid greetings with their replies (for example عيدكم مبارك/علينا وعليكم، عساكم من عواده/ومن عواده، من العايدين/ومن الفايزين، تقبل الله منا ومنكم/منا ومنكم).",
              "Uses the Hajj formula correctly for the returning pilgrim (حج مبرور وسعي مشكور or حج مبرور وذنب مغفور) with an acceptable reply.",
              "Includes العيدية for the children and the respectful greeting of grandparents as the family does.",
              "Enters the friend's diwaniya correctly (greets the room, Eid greeting, goes round), keeps visits short, and leaves with the right phrase.",
            ],
            modelAnswer: md`1. 6 am, Eid prayer with my father. Afterwards, to the men around us, me: عيدكم مبارك. They: علينا وعليكم. Or, me: تقبل الله منا ومنكم. They: منا ومنكم.
2. البيت العود, about 7 am. My grandfather first: I kiss his head. Me: عساك من عواده يا يبه. Grandfather: ومن عواده، الله يحفظك.
3. My grandmother next, the same way. Me: عيدچ مبارك، عساچ من عواده. Grandmother: علينا وعليك، ومن عواده يا ولدي.
4. My uncle back from Hajj. Me: حج مبرور وسعي مشكور يا عمي، وعيدكم مبارك. Uncle: الله يتقبل منا ومنك، علينا وعليك.
5. Then the other uncles and aunts by age: من العايدين. They: ومن الفايزين.
6. The children: new notes as العيدية. Me: عساكم من عواده. Their parents: الله يخليك، ما تقصر.
7. Coffee, sweets, about twenty minutes because it is the senior house. Leaving: تامرون على شي؟ Grandfather: سلامتك، في أمان الله. Me: الله يحفظك.
8. 8:30 am, my friend's family diwaniya. Me, to the room: السلام عليكم، عيدكم مبارك. Room: وعليكم السلام، علينا وعليكم. I go round: من العايدين to each man; reply ومن الفايزين. Ten to fifteen minutes, one coffee, then: تامرون على شي؟ Host: سلامتك.`,
            explanation: md`The order (senior house, eldest first) matters as much as the words. Note the Kuwaiti feminine forms with the grandmother (عيدچ، عساچ). The Hajj formula is for Hajj specifically; for Umrah, use تقبل الله منك.`,
            concepts: ["rj10.eid", "rj10.reply-system"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "rj05-l04", note: "Ramadan, Eid and the Hajj: the greetings of the religious year in full." },
        { kind: "xref", to: "rj03-l04", note: "The reply algorithm for thanks and blessings." },
        { kind: "xref", to: "rj01-l04", note: "Why replies matter: paired turns and the reply pattern." },
        { kind: "sources", refs: ["rj10-r1", "rj10-r2", "rj10-r6", "rj10-r7", "rj10-r8"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj10-s3",
      title: "Eid morning: four houses before noon",
      dayInLife: true,
      context: md`It is the first morning of Eid al-Fitr. You have prayed and have about four hours. Your grandparents expect the family early; your best friend has invited you to his family's diwaniya; a senior colleague from the ministry has an open diwaniya too.`,
      start: "a",
      concepts: ["rj10.eid", "rj10.reply-system"],
      nodes: {
        a: {
          md: md`Where do you go first?`,
          choices: [
            { text: "البيت العود: your grandparents, with your father and brothers.", score: 10, feedback: "The eldest first. Everything else can follow.", next: "b" },
            { text: "Your senior colleague's diwaniya, because it gets crowded later.", score: 2, feedback: "Putting work before your grandparents on Eid morning is noticed by the family, and the colleague would not expect it.", next: "b" },
            { text: "Your friend's diwaniya, since it is nearest.", score: 3, feedback: "Convenience is not the order. Family elders first.", next: "b" },
          ],
        },
        b: {
          md: md`At your grandparents', an elderly neighbour of theirs says to you: عساكم من عواده. What do you reply?`,
          choices: [
            { text: "ومن عواده يا عمي", score: 10, feedback: "The standard reply, with respectful address.", next: "c" },
            { text: "Happy Eid to you too.", score: 1, feedback: "English to an elderly neighbour on Eid sounds distant. Use ومن عواده.", next: "c" },
            { text: "ومن الفايزين", score: 4, feedback: "That answers من العايدين. Close in spirit, wrong pair.", next: "c" },
          ],
        },
        c: {
          md: md`At your colleague's diwaniya, the man next to you says: تقبل الله منا ومنكم. What do you reply?`,
          choices: [
            { text: "منا ومنكم", score: 10, feedback: "Correct and complete.", next: "d" },
            { text: "آمين", score: 5, feedback: "Not wrong as a response to a prayer, but the expected reply is منا ومنكم.", next: "d" },
            { text: "الله يسلمك", score: 3, feedback: "A blessing back is never offensive, but this pair has a fixed reply.", next: "d" },
          ],
        },
        d: {
          md: md`It is noon. You did not reach your great-uncle, who is housebound. What do you do?`,
          choices: [
            { text: "Call him today: عساك من عواده يا عمي، السموحة ما قدرت أمر عليك، إن شاء الله أزورك بكرة. And go tomorrow.", score: 10, feedback: "A call today and a visit tomorrow. Eid visits continue over the days of Eid." },
            { text: "Send a forwarded Eid image to the family group.", score: 2, feedback: "A forwarded image to a group is not a greeting to an elder." },
            { text: "Leave it until the next family gathering.", score: 1, feedback: "Skipping an elder at Eid is remembered. At least call." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj10-l03-q1",
      type: "mcq",
      prompt: md`Someone says to you: من العايدين. The standard reply?`,
      options: ["ومن عواده", "ومن الفايزين", "علينا وعليكم", "منا ومنكم"],
      answer: 1,
      explanation: md`From the full wish من العايدين والفايزين. ومن عواده answers عساكم من عواده; علينا وعليكم answers عيدكم مبارك; منا ومنكم answers تقبل الله.`,
      concepts: ["rj10.eid"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj10-l03-q2",
      type: "multi",
      prompt: "Which of these follow the rule \"a blessing is returned from the same root\"? (Select all that apply.)",
      options: [
        "يعطيك العافية → الله يعافيك",
        "تسلم → الله يسلمك",
        "حياك الله → الله يحييك",
        "مشكور → العفو",
        "نعيماً → ينعم عليك",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`العفو answers thanks but is not built from the same root as مشكور. The others return the blessing with its own root.`,
      concepts: ["rj10.reply-system"],
      difficulty: 2,
    },
    {
      id: "rj10-l03-q3",
      type: "decision",
      prompt: md`An older man at a diwaniya says a blessing to you that you have never heard and do not know the reply to. What is your best move?`,
      options: [
        { text: "Reply warmly with a general blessing back (الله يسلمك or الله يحفظك يا عمي), and later ask your father what the exact reply is.", score: 1, feedback: "The four rules give you a safe reply now; asking later closes the gap." },
        { text: "Smile and say nothing, to avoid a mistake.", score: 0.1, feedback: "Silence is the one reply that is always wrong." },
        { text: "Ask him what the phrase means.", score: 0.4, feedback: "Honest, and he may enjoy explaining, but in a full room it can embarrass you both. Reply first, ask your own family later." },
      ],
      explanation: md`When in doubt: a blessing back, warmly, and learn the exact reply afterwards from an older relative.`,
      concepts: ["rj10.reply-system", "rj10.practice"],
      difficulty: 2,
    },
    {
      id: "rj10-l03-q4",
      type: "mcq",
      prompt: md`Your uncle has just returned from Umrah (not Hajj). What is the most fitting thing to say?`,
      options: ["حج مبرور وسعي مشكور", "تقبل الله منك", "عظم الله أجركم", "الحمد لله على السلامة only, nothing about the Umrah"],
      answer: 1,
      explanation: md`حج مبرور is for Hajj. For Umrah, تقبل الله منك (or تقبل الله) fits; you can add الحمد لله على السلامة for the return.`,
      concepts: ["rj10.eid"],
      difficulty: 2,
    },
    {
      id: "rj10-l03-q5",
      type: "order",
      prompt: "Order the ten-minute daily practice.",
      items: [
        "Phrase-drill, mixed deck, replies out loud",
        "One situation rehearsed aloud from door to goodbye",
        "Spaced flashcards due today",
        "Log one phrase heard today and one you were unsure of",
      ],
      explanation: md`Retrieval first (drill), then a whole situation, then the spaced cards, then the log that feeds next week's questions to an older relative.`,
      concepts: ["rj10.practice"],
      difficulty: 1,
    },
    {
      id: "rj10-l03-q6",
      type: "mcq",
      prompt: md`Why does the plan use ten minutes a day rather than one hour on Friday?`,
      options: [
        "Because Kuwaitis expect daily practice",
        "Because spaced reviews over days produce more durable memory than the same time massed in one session",
        "Because one hour is too long to concentrate",
        "Because the phrase-drill only allows ten minutes",
      ],
      answer: 1,
      explanation: md`The spacing effect: distributed practice beats massed practice for long-term retention (Cepeda and colleagues, 2006).`,
      concepts: ["rj10.practice"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj10-l03-f1", front: "عيدكم مبارك", back: "علينا وعليكم", concepts: ["rj10.eid"] },
    { id: "rj10-l03-f2", front: "عساكم من عواده", back: "ومن عواده (also: عساك من عواده)", concepts: ["rj10.eid"] },
    { id: "rj10-l03-f3", front: "من العايدين", back: "ومن الفايزين", concepts: ["rj10.eid"] },
    { id: "rj10-l03-f4", front: "تقبل الله منا ومنكم", back: "منا ومنكم", concepts: ["rj10.eid"] },
    { id: "rj10-l03-f5", front: "حج مبرور وسعي مشكور", back: "الله يتقبل منا ومنك (also: جزاك الله خير). For Umrah say تقبل الله منك.", concepts: ["rj10.eid"] },
    { id: "rj10-l03-f6", front: "Eid morning order", back: "Prayer, then البيت العود and the eldest first, then the family by seniority, then friends' diwaniyas.", concepts: ["rj10.eid"] },
    { id: "rj10-l03-f7", front: "العيدية", back: "Eid money for the children of the family; carry new notes.", concepts: ["rj10.eid"] },
    { id: "rj10-l03-f8", front: "The four rules of the reply system", back: "Every formula has a reply; return the blessing (same root); return the question; equal or better.", concepts: ["rj10.reply-system"] },
    { id: "rj10-l03-f9", front: "A formula you do not know", back: "A warm blessing back (الله يسلمك، الله يحفظك), then ask an older relative the exact reply.", concepts: ["rj10.reply-system"] },
    { id: "rj10-l03-f10", front: "The three learning principles in the plan", back: "Retrieval (say it before you see it), spacing (daily, growing gaps), deliberate practice with feedback (elders correct you).", concepts: ["rj10.practice"] },
  ],
};

export default lesson;
