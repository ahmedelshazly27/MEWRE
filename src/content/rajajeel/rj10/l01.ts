import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj10-l01",
  title: "Sunday to Tuesday: the وكيل's office, the hospital and the عزاء",
  summary:
    "The first half of a realistic week: a Sunday meeting with the وكيل, a Monday evening visit to a colleague's father in hospital, and a Tuesday condolence. Three settings, three registers (authority, care, grief), each with its opening, its replies, its sequence and the value behind it. You rehearse each one from the door to the goodbye.",
  minutes: 45,
  objectives: [
    "You can run a short meeting with a senior official from the office manager's desk to the goodbye, using طال عمرك, أبشر and تامر على شي correctly.",
    "You can make a hospital visit with the right formulas for the patient and for his family, and keep it short.",
    "You can enter, offer condolences at and leave an عزاء with the exact religious formulas and their replies.",
    "You can switch register between authority, care and grief without carrying the wrong tone from one into the next.",
  ],
  concepts: [
    { id: "rj10.register", name: "Register follows the situation", description: "Each setting has its own register: formal deference with officials, warm brevity with the sick, quiet restraint at a condolence, open warmth at joyful occasions. The same man changes tone, not character.", competency: "rj-values", related: ["rj10.ministry", "rj10.sick-visit", "rj10.condolence"] },
    { id: "rj10.ministry", name: "Meeting a senior official", description: "Greet the office manager as well as the official; طال عمرك in speech; sit when invited; keep it short; أبشر only for what you can deliver; leave with تامر على شي؟", competency: "rj-respect", related: ["rj10.register"] },
    { id: "rj10.sick-visit", name: "The hospital visit", description: "A short visit with fixed formulas for the patient (سلامات، ما تشوف شر، طهور إن شاء الله) and for his family (الحمد لله على سلامته), a dua, and no long stay.", competency: "rj-occasions", related: ["rj10.register"] },
    { id: "rj10.condolence", name: "The condolence (العزاء)", description: "Enter quietly, give each man of the family عظم الله أجركم (or أحسن الله عزاكم، غفر الله لميتكم), accept شكر الله سعيك, sit briefly without phones or laughter, and leave quietly.", competency: "rj-occasions", related: ["rj10.register"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "One week, three registers",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Nothing in this capstone is exotic. In an ordinary month you will sit across from a وكيل, visit someone in hospital and go to at least one عزاء. These are the moments where a man is watched most closely, because people are under strain or in authority, and where a wrong word (a joke at a condolence, a casual هلا to the وكيل, a long visit to a tired patient) is remembered. Rehearsed once properly, they become routine.`,
        },
        {
          kind: "md",
          md: md`### The mechanism: same code, different register

Every situation in this track has the same skeleton, which you met in rj01: **an opening formula, its fixed reply, the act that goes with it, and the value underneath**. What changes from one setting to the next is the **register**: how formal, how warm, how loud, how long.

| Day | Setting | Register | The opening you give | The reply you must recognise | Value |
|---|---|---|---|---|---|
| Sunday | The وكيل's office | Formal deference | السلام عليكم، صباح الخير طال عمرك | صباح النور، حياك الله تفضل | احترام الكبير، الوفاء بالكلمة |
| Monday | A colleague's father in hospital | Warm and brief | سلامات، ما تشوف شر | الله يسلمك، الشر ما يجيك | صلة الرحم، المروءة |
| Tuesday | An عزاء | Quiet restraint | عظم الله أجركم | شكر الله سعيك، أجرنا وأجرك | الفزعة، الوفاء |

The common mistake is not ignorance of the words. It is **carrying the register of the last room into the next one**: the cheerful هلا والله of the diwaniya at the door of an عزاء, or the familiarity of friends with a senior official.`,
        },
        {
          kind: "matrix",
          title: "Where each situation sits",
          xAxis: ["Informal, among equals", "Formal, rank or public"],
          yAxis: ["Joyful", "Sombre"],
          cells: [
            { label: "Visiting a friend who is ill at home", detail: "سلامات، ما تشوف شر; brief, warm, a dua" },
            { label: "An عزاء, a hospital visit to a senior man's family", detail: "عظم الله أجركم; quiet, short, no phones, no jokes" },
            { label: "The diwaniya with friends, a cousin's wedding", detail: "هلا والله، مبروك; warmth, teasing within limits" },
            { label: "Congratulating the وكيل on a promotion, a formal reception", detail: "مبروك طال عمرك; warm words, formal manner" },
          ],
          caption: "Before you walk in, place the room on this grid. The grid sets your volume, your length of stay and how much you joke.",
        },
        {
          kind: "md",
          md: md`### Sunday: the وكيل's office

A **وكيل** (undersecretary) is the most senior civil servant in a ministry under the minister; a **وكيل مساعد** (assistant undersecretary) heads a sector. You will usually reach him through his **office manager** (مدير المكتب), who controls the diary and remembers who was courteous.

1. **The outer office.** Greet the office manager properly, not only as a gatekeeper: السلام عليكم، صباح الخير. Give your name and appointment. He may say تفضل اقعد، دقايق ويستقبلك. Reply: الله يعافيك or تسلم.
2. **Entering.** السلام عليكم، صباح الخير طال عمرك. Wait for him to gesture to a seat. He says حياك الله، تفضل: you reply الله يحييك and sit.
3. **Coffee or tea.** If offered (تشرب شي؟), accept or decline lightly: شاي لو سمحت، or الله يخليك، ما يحتاج. Either is fine; take the cup with the right hand.
4. **The business.** Short, prepared, his time respected. If he gives you a task you can deliver: أبشر طال عمرك. If you cannot by his date, say so now, politely, with an option (rj01: an أبشر you cannot keep breaks الوفاء بالكلمة).
5. **Disagreeing.** Through deference, never through contradiction in front of others: طال عمرك، إذا تسمح لي بملاحظة... then the fact.
6. **Thanks.** If he says ما قصرت or يعطيك العافية: هذا واجبنا طال عمرك, or الله يعافيك.
7. **Leaving.** Stand: تامر على شي طال عمرك؟ He replies سلامتك or يعطيك العافية. Thank the office manager on the way out.

### Monday: the hospital visit

Visiting the sick (عيادة المريض) is a religious recommendation as well as a social duty, and in Kuwait people notice who came. The Prophet, visiting a sick man, said «لا بأس، طهور إن شاء الله» (al-Bukhari), which is where the Kuwaiti طهور إن شاء الله comes from.

| To | You say | He or they reply | Note |
|---|---|---|---|
| The patient | سلامات | الله يسلمك | The standard opening by the bed |
| The patient | ما تشوف شر | الشر ما يجيك | Wishes him no further harm; the reply returns it |
| The patient | طهور إن شاء الله | إن شاء الله، الله يسلمك | May the illness purify you of sins |
| The patient | أجر وعافية | آمين، الله يعافيك | Reward for the patience, and health |
| The patient | الله يشفيك | آمين، الله يسلمك | Also: الله يشافيك |
| The patient after surgery | الحمد لله على السلامة | الله يسلمك | Also used once he is home |
| His son, your colleague | الحمد لله على سلامة الوالد | الله يسلمك، ما قصرت | Ask after the father through the son |
| The son thanks you for coming | ما قصرت، تعنيت | ما سوينا شي، هذا واجبنا | تعنيت: you took the trouble to come |

A dua many say at the bedside, from the Sunnah (Abu Dawud and al-Tirmidhi), seven times: «أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ». It can be said quietly; you do not have to perform it aloud.

### Tuesday: the عزاء

In Kuwait a death is usually announced the same day, with the burial soon after, and the obituary states where condolences are received: often separately for men and for women, in a diwaniya, a house or a hall, typically for three days. Some families now announce that condolences are by phone only; then you call or message, and do not go.

**The exact formulas** (religious, so say them exactly):

| You say | Most common reply | Accepted alternatives |
|---|---|---|
| عظم الله أجركم | شكر الله سعيك | أجرنا وأجرك، جزاك الله خير |
| أحسن الله عزاكم | شكر الله سعيك | جزاك الله خير |
| غفر الله لميتكم | آمين، جزاك الله خير | شكر الله سعيك |
| الله يرحمه | آمين، الله يرحمنا ويرحمه | جزاك الله خير |
| On hearing the news: إنا لله وإنا إليه راجعون | (no reply expected) | Al-Baqara 156 |

Many men combine them in one breath when shaking each hand: عظم الله أجركم، وأحسن عزاكم، وغفر لميتكم. To one man, the singular is also heard: عظم الله أجرك.

**The sequence:** enter with a quiet السلام عليكم; go along the line of the family's men (they usually stand together near the entrance or the head of the room) and give each the formula with a handshake; sit for a short while; drink the coffee if served; leave quietly, often with the formula again to the nearest family member.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where custom varies: confirm with an older relative",
          md: md`- **طال عمرك vs other address.** طال عمرك is the usual Kuwaiti spoken address to a senior official. طويل العمر is also heard in the Gulf, more in Saudi usage. Written titles (for example السيد الوكيل المحترم in a letter) follow the ministry's correspondence template: check a recent letter from your department rather than guessing.
- **How long the عزاء lasts and when.** Three days is common; the hours (for example after the afternoon or evening prayer) are in the obituary. Families differ.
- **Reciting al-Fatiha at the عزاء.** Some men raise their hands and recite al-Fatiha on sitting down; others regard this as a practice without basis and do not. Follow the room, and do not comment on what others do.
- **Hospital gifts.** Some bring flowers or sweets, many bring nothing. The visit and the dua are what count; ask the family before bringing food.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill and rehearsal: the first three days",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Sunday to Tuesday: office, hospital, عزاء",
            pairs: [
              { say: "حياك الله، تفضل (the وكيل)", reply: "الله يحييك طال عمرك", note: "Sit only once he gestures to the seat." },
              { say: "تشرب شي؟", reply: "شاي لو سمحت / الله يخليك، ما يحتاج", note: "Accepting or declining are both fine. Keep it light." },
              { say: "أبيها قبل الخميس", reply: "أبشر طال عمرك", note: "Only if you can deliver. If not: إن شاء الله طال عمرك، بس... and give the real date now." },
              { say: "ما قصرت", reply: "هذا واجبنا طال عمرك", note: "Deflect the praise. ما سويت شي is also fine." },
              { say: "تامر على شي طال عمرك؟ (you, leaving)", reply: "سلامتك", note: "He may also say يعطيك العافية: reply الله يعافيك." },
              { say: "سلامات", reply: "الله يسلمك", note: "Your opening at the bedside; drill the patient's side too." },
              { say: "ما تشوف شر", reply: "الشر ما يجيك", note: "The reply returns the wish. Some add: الله يسلمك." },
              { say: "طهور إن شاء الله", reply: "إن شاء الله، الله يسلمك", note: "From the Prophetic «لا بأس، طهور إن شاء الله»." },
              { say: "الحمد لله على سلامة الوالد", reply: "الله يسلمك، ما قصرت", note: "To the son. Then: ما سوينا شي، هذا واجبنا." },
              { say: "ما قصرت، تعنيت", reply: "ما سوينا شي، هذا واجبنا", note: "تعنيت: you took the trouble. Never agree that it was trouble." },
              { say: "عظم الله أجركم", reply: "شكر الله سعيك", note: "The core condolence pair. Also: أجرنا وأجرك." },
              { say: "أحسن الله عزاكم", reply: "شكر الله سعيك", note: "Often combined: عظم الله أجركم وأحسن عزاكم." },
              { say: "غفر الله لميتكم", reply: "آمين، جزاك الله خير", note: "A prayer for the deceased; آمين comes first." },
              { say: "الله يرحمه", reply: "آمين، الله يرحمنا ويرحمه", note: "Also: جزاك الله خير." },
            ],
          },
          caption: "Drill both sides. In real life you will also be the son at the bedside and the family at the عزاء one day.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one عزاء apart: your colleague's uncle has died",
          given: md`Tuesday, 8 pm. On the ministry WhatsApp group a colleague, بو يوسف, posts that his uncle has died; the obituary says condolences for men are received at the family diwaniya for three days. You did not know the uncle. You go after work.`,
          steps: [
            { md: md`**On the group, the same hour.** One line, no emoji, no sticker: إنا لله وإنا إليه راجعون، عظم الله أجركم يا بو يوسف، الله يرحمه ويغفر له. Do not add a question about how he died.` },
            { md: md`**Before you go.** Plain, sober clothes; phone on silent before you leave the car. Check the obituary for the men's venue and the hours.` },
            { md: md`**At the door.** A quiet السلام عليكم. No هلا والله, no smile across the room to friends you recognise.` },
            { md: md`**The line of the family.** Shake each man's hand in turn, the eldest usually first, and say to each: عظم الله أجركم. Each replies شكر الله سعيك. When you reach بو يوسف, the same formula, perhaps with his kunya: عظم الله أجرك يا بو يوسف. He says: شكر الله سعيك، ما قصرت.` },
            { md: md`**Sit.** Take a seat where there is room. If men around you recite al-Fatiha, you may join quietly; if not, sit in silence. Accept coffee with the right hand.` },
            { md: md`**The talk.** Little and low. If someone speaks of the deceased, listen; a short الله يرحمه is enough. No business, no politics, no jokes, no phone.` },
            { md: md`**Leave after a short while.** Ten to fifteen minutes is enough for a colleague's relative. Stand, go to the nearest family member or to بو يوسف: عظم الله أجركم. Then leave without a loud farewell.` },
          ],
          result: md`What the family remembers: that you came, that you said the right formula to each of them, and that you were quiet. Nobody expects a speech. The value is **الفزعة** and **الوفاء**: turning up for a colleague when it matters.`,
        },
        { kind: "scenario", scenario: "rj10-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: what goes wrong, and your rehearsal",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Familiarity with the وكيل.** Calling him by his kunya because a friend does, or replying هلا to his حياك الله. Use طال عمرك until he clearly invites more, and then still use it in front of others.
- **An أبشر you cannot keep.** In the ministry it travels upwards. Say the real date in the room, with an option.
- **Skipping the office manager.** He remembers. A warm صباح الخير، يعطيك العافية costs nothing.
- **The long hospital visit.** The patient is tired and the family is hosting. Ten to twenty minutes, unless he or the family clearly ask you to stay.
- **Asking for medical details.** شلون صار؟ in detail is intrusive. Let the family tell what they choose.
- **Imported condolence phrases.** البقية في حياتك is common in Egypt and parts of the Levant; it is not the usual Kuwaiti formula. Use عظم الله أجركم.
- **The عزاء as a social event.** Greeting friends loudly, laughing, talking business or checking your phone. People do talk quietly at an عزاء, but you take your tone from the family, not from the friends you meet there.`,
        },
        {
          kind: "checklist",
          title: "Before each of the three",
          items: [
            "Office: I know the وكيل's title and the office manager's name; my point fits in two minutes; I know which dates I can promise.",
            "Office: my leaving line is ready: تامر على شي طال عمرك؟",
            "Hospital: I checked visiting hours and that the family welcomes visitors; I will stay ten to twenty minutes.",
            "Hospital: سلامات، ما تشوف شر، طهور إن شاء الله are ready, and الحمد لله على سلامة الوالد for the son.",
            "عزاء: I checked the obituary for the men's venue, the hours and whether it is phone only.",
            "عزاء: phone on silent in the car; عظم الله أجركم for each man of the family; quiet exit.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj10-l01-p1",
            type: "short",
            prompt: md`Monday evening. Your director at the ministry, بو خالد, has told the team that his father had heart surgery and is recovering in hospital. You go with a colleague. In the room are the father (in bed), بو خالد and his younger brother. Write, in order, what you say and do from the door to the goodbye, marking who says each Arabic line. Include the replies you expect and give.`,
            rubric: [
              "Opens with السلام عليكم on entering, then greets the patient first (as the eldest and the one being visited) with سلامات and/or ما تشوف شر, and gives the correct replies (الله يسلمك، الشر ما يجيك).",
              "Uses at least one further correct formula for the patient (طهور إن شاء الله، أجر وعافية، الله يشفيك، الحمد لله على السلامة) and/or a quiet dua.",
              "Addresses بو خالد and his brother with the formula for the family (الحمد لله على سلامة الوالد) and handles their thanks correctly (ما قصرت answered with ما سوينا شي، هذا واجبنا).",
              "Keeps the register right: a senior's family, so respectful (يا بو خالد or طال عمرك as fits), no work talk unless the director raises it, no questions about medical details.",
              "Keeps the visit short (about ten to twenty minutes) and leaves properly, with a closing wish to the patient and a goodbye to the sons.",
            ],
            modelAnswer: md`1. At the door, me: السلام عليكم. All: وعليكم السلام.
2. To the father first, me: سلامات يا عمي، ما تشوف شر. Father: الله يسلمك، الشر ما يجيك.
3. Me: الحمد لله على السلامة، طهور إن شاء الله. Father: إن شاء الله، الله يسلمك.
4. To بو خالد, me: الحمد لله على سلامة الوالد يا بو خالد. بو خالد: الله يسلمك، ما قصرت، تعنيت. Me: ما سوينا شي، هذا واجبنا. The same to his brother with a handshake.
5. I sit if offered a seat, keep my voice low, and let them lead the talk. If the father asks about me, I answer briefly and ask after him: شلونك اليوم يا عمي؟ عساك أحسن. I do not ask about the operation unless they tell me.
6. No work talk unless بو خالد raises it; if he does, I keep it to one sentence: لا تشيل هم، الشغل ماشي.
7. After about fifteen minutes I stand. To the father: الله يشفيك يا عمي، أجر وعافية. Father: آمين، الله يعافيك. Quietly to myself, the dua: أسأل الله العظيم رب العرش العظيم أن يشفيك.
8. To بو خالد and his brother: ما تشوفون شر. They: الشر ما يجيك. Then: في أمان الله. Me: الله يحفظك.`,
            explanation: md`The order is patient first, then the family; the register is respectful warmth; the visit is short. The director will remember that you came and that you did not turn his father's room into a meeting.`,
            concepts: ["rj10.sick-visit", "rj10.register"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "rj07-l02", note: "Officials and the ministry hierarchy: titles, the office manager and the full meeting sequence." },
        { kind: "xref", to: "rj05-l02", note: "Illness and hospital visits in detail, with travel greetings." },
        { kind: "xref", to: "rj05-l03", note: "The عزاء in detail: what to say, how to sit, when to leave." },
        { kind: "sources", refs: ["rj10-r1", "rj10-r2", "rj10-r3"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj10-s1",
      title: "Tuesday night: the عزاء of a colleague's uncle",
      dayInLife: true,
      context: md`Your colleague بو يوسف's uncle has died. Condolences for men are at the family diwaniya. You arrive after the evening prayer. The diwaniya is full; the family's men stand in a line near the entrance.`,
      start: "a",
      concepts: ["rj10.condolence", "rj10.register"],
      nodes: {
        a: {
          md: md`As you step in, you see two friends from university sitting near the door. They smile and wave. What do you do?`,
          choices: [
            { text: "A quiet السلام عليكم, a small nod to the friends, and go straight to the family's line.", score: 10, feedback: "The family comes first; your friends can wait. The nod acknowledges them without turning the entrance into a reunion.", next: "b" },
            { text: "Go to your friends first: هلا والله، وينكم؟", score: 2, feedback: "Wrong room for هلا والله, and you made the family wait while you greeted friends.", next: "b" },
            { text: "Ignore everyone and go to the line.", score: 7, feedback: "Right priority, but a quiet السلام عليكم on entering is still due.", next: "b" },
          ],
        },
        b: {
          md: md`You reach the first man in the line, an older man you do not know. What do you say as you shake his hand?`,
          choices: [
            { text: "عظم الله أجركم", score: 10, feedback: "The standard formula. He replies شكر الله سعيك.", next: "c" },
            { text: "البقية في حياتك", score: 3, feedback: "Understood, but not the usual Kuwaiti formula. Use عظم الله أجركم.", next: "c" },
            { text: "Shake his hand silently, since you do not know him.", score: 3, feedback: "Every man in the line gets the formula, known to you or not. That is the condolence.", next: "c" },
          ],
        },
        c: {
          md: md`You sit. The man beside you, also a ministry colleague, starts telling you about the reshuffle in your department and asks what you have heard.`,
          choices: [
            { text: "Answer in one low sentence that you have heard nothing, and let the conversation fall back to silence or to the deceased.", score: 10, feedback: "You did not snub him, and you did not turn the عزاء into the office. Quiet restraint is the register.", next: "d" },
            { text: "Join in fully; it is useful information.", score: 2, feedback: "The family can see you. Office gossip at their عزاء reads as disrespect.", next: "d" },
            { text: "Tell him: this is not the place.", score: 5, feedback: "True, but said aloud it embarrasses him. Steer quietly instead.", next: "d" },
          ],
        },
        d: {
          md: md`Fifteen minutes have passed. You are ready to leave. How do you go?`,
          choices: [
            { text: "Stand, go to بو يوسف: عظم الله أجرك يا بو يوسف. He says شكر الله سعيك، ما قصرت. You leave quietly.", score: 10, feedback: "A clean exit: the formula again, to the person you came for, and no loud farewell." },
            { text: "Go round the whole room shaking hands and saying تامرون على شي؟", score: 3, feedback: "تامرون على شي is the diwaniya goodbye, not the عزاء one. Keep it to the family and leave quietly." },
            { text: "Slip out without a word.", score: 5, feedback: "Acceptable in a crowded عزاء, but a last عظم الله أجرك to بو يوسف is better, since he is the reason you came." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj10-l01-q1",
      type: "mcq",
      prompt: md`At an عزاء, you shake a family member's hand and say عظم الله أجركم. What is the most common reply?`,
      options: ["وعليكم السلام", "شكر الله سعيك", "الله يسلمك", "العفو"],
      answer: 1,
      explanation: md`شكر الله سعيك (may God reward your effort in coming). أجرنا وأجرك and جزاك الله خير are accepted alternatives.`,
      concepts: ["rj10.condolence"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj10-l01-q2",
      type: "decision",
      prompt: md`At the bedside, the patient, an older relative of a friend, says to you: الله يسلمك، ما قصرت. You had just said سلامات. What is the best next line?`,
      options: [
        { text: "ما سوينا شي، ما تشوف شر يا عمي.", score: 1, feedback: "Deflect the thanks and add the wish. Warm and correct." },
        { text: "العفو.", score: 0.4, feedback: "Not wrong, but thin for an elder in hospital. Deflect the thanks and add a wish." },
        { text: "Ask him what exactly the doctors found.", score: 0, feedback: "Medical questions are for the family to raise, not for the visitor." },
      ],
      explanation: md`ما قصرت gets a modest deflection (ما سوينا شي، هذا واجبنا), and the visit is the place for wishes, not questions.`,
      concepts: ["rj10.sick-visit"],
      difficulty: 2,
    },
    {
      id: "rj10-l01-q3",
      type: "order",
      prompt: "Order the steps of a meeting in the وكيل's office.",
      items: [
        "Greet the office manager and give your appointment",
        "Enter: السلام عليكم، صباح الخير طال عمرك",
        "Sit when he gestures: الله يحييك",
        "State your business briefly",
        "أبشر طال عمرك for what you can deliver",
        "Stand: تامر على شي طال عمرك؟",
      ],
      explanation: md`Outer office, greeting, seat on invitation, short business, commitment, formal leave. Thank the office manager again on the way out.`,
      concepts: ["rj10.ministry"],
      difficulty: 1,
    },
    {
      id: "rj10-l01-q4",
      type: "multi",
      prompt: "Which of these are correct formulas to say to a patient? (Select all that apply.)",
      options: ["سلامات", "ما تشوف شر", "طهور إن شاء الله", "عظم الله أجركم", "أجر وعافية", "مبروك"],
      answer: [0, 1, 2, 4],
      explanation: md`عظم الله أجركم is for a death, and مبروك for good news. Do not mix the grief formulas with the illness ones.`,
      concepts: ["rj10.sick-visit"],
      difficulty: 1,
    },
    {
      id: "rj10-l01-q5",
      type: "decision",
      prompt: md`On Sunday the وكيل asks you for a revised schedule by Tuesday. A site inspection makes Wednesday the earliest realistic date. What do you say?`,
      options: [
        { text: "طال عمرك، الثلاثاء عندي زيارة موقع؛ أقدر أسلمها الأربعاء الصبح، أو نسخة مختصرة يوم الثلاثاء إذا تبي.", score: 1, feedback: "Respectful, honest now, with an option. Your word stays worth something." },
        { text: "أبشر طال عمرك.", score: 0.1, feedback: "A promise you already know you will break. It costs more on Wednesday than the honesty costs now." },
        { text: "Say nothing and email on Tuesday night asking for an extension.", score: 0.2, feedback: "Late and indirect. He hears about the delay when it is too late to plan around it." },
      ],
      explanation: md`أبشر is a commitment. With a senior, the dignified move is an early, polite counter-offer.`,
      concepts: ["rj10.ministry"],
      difficulty: 2,
    },
    {
      id: "rj10-l01-q6",
      type: "mcq",
      prompt: md`Which phrase is the usual Kuwaiti condolence formula, in place of البقية في حياتك?`,
      options: ["الله يعافيك", "عظم الله أجركم", "الحمد لله على السلامة", "ما تشوف شر"],
      answer: 1,
      explanation: md`عظم الله أجركم (often with وأحسن عزاكم وغفر لميتكم). البقية في حياتك is an Egyptian and Levantine usage.`,
      concepts: ["rj10.condolence"],
      difficulty: 1,
    },
    {
      id: "rj10-l01-q7",
      type: "decision",
      prompt: md`You leave the cheerful wedding of a cousin at 9 pm and go straight on to an عزاء in the same area. What matters most at the door?`,
      options: [
        { text: "Changing register completely: quiet greeting, no smiles across the room, straight to the family's line.", score: 1, feedback: "The skill is the switch. The family should see a man who came for them." },
        { text: "Telling friends there that you have come from the wedding.", score: 0, feedback: "Bringing the wedding into the عزاء is exactly the mistake to avoid." },
        { text: "Going home first, because one should never attend both on the same evening.", score: 0.4, feedback: "There is no such rule; men often attend both. What matters is the change of tone." },
      ],
      explanation: md`Register follows the room. The same evening can hold مبروك and عظم الله أجركم; the error is to carry one into the other.`,
      concepts: ["rj10.register"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "rj10-l01-f1", front: "عظم الله أجركم", back: "شكر الله سعيك (also: أجرنا وأجرك، جزاك الله خير)", concepts: ["rj10.condolence"] },
    { id: "rj10-l01-f2", front: "أحسن الله عزاكم", back: "شكر الله سعيك", concepts: ["rj10.condolence"] },
    { id: "rj10-l01-f3", front: "غفر الله لميتكم", back: "آمين، جزاك الله خير", concepts: ["rj10.condolence"] },
    { id: "rj10-l01-f4", front: "On hearing of a death", back: "إنا لله وإنا إليه راجعون (al-Baqara 156), then الله يرحمه", concepts: ["rj10.condolence"] },
    { id: "rj10-l01-f5", front: "ما تشوف شر", back: "الشر ما يجيك", concepts: ["rj10.sick-visit"] },
    { id: "rj10-l01-f6", front: "طهور إن شاء الله: where it comes from", back: "The Prophet's words to a sick man: «لا بأس، طهور إن شاء الله» (al-Bukhari).", concepts: ["rj10.sick-visit"] },
    { id: "rj10-l01-f7", front: "To the son of a patient", back: "الحمد لله على سلامة الوالد. Reply: الله يسلمك، ما قصرت.", concepts: ["rj10.sick-visit"] },
    { id: "rj10-l01-f8", front: "How long is a hospital visit?", back: "Ten to twenty minutes, unless the patient or family clearly ask you to stay.", concepts: ["rj10.sick-visit"] },
    { id: "rj10-l01-f9", front: "Spoken address to the وكيل", back: "طال عمرك (written titles: follow the ministry's letter template).", concepts: ["rj10.ministry"] },
    { id: "rj10-l01-f10", front: "Leaving the وكيل's office", back: "تامر على شي طال عمرك؟ Reply: سلامتك or يعطيك العافية.", concepts: ["rj10.ministry"] },
    { id: "rj10-l01-f11", front: "The register mistake", back: "Carrying the tone of the last room into the next: diwaniya warmth at an عزاء, friends' familiarity with an official.", concepts: ["rj10.register"] },
  ],
};

export default lesson;
