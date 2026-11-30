import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj08-l02",
  title: "Hosting at home, being a good guest, gifts and visiting the sick",
  summary:
    "Hosting follows a cycle: welcome at the door, seat the guest, coffee, food, more insisting, incense or a last drink, and seeing him off to the door or the car. Learn the host's and the guest's words at each step, how to give and receive a gift, and how to visit someone who is ill without tiring him.",
  minutes: 40,
  objectives: [
    "You can host a guest at home through the full cycle, with the right words at each step.",
    "You can be a good guest: what to bring, what to say after the meal, when and how to leave.",
    "You can give and receive a gift with the right words (شي بسيط، ما يغلى عليك، ما كان له داعي).",
    "You can visit someone who is ill or in hospital: timing, length, words and what to avoid.",
  ],
  concepts: [
    { id: "rj08.hosting-cycle", name: "The hosting cycle", description: "Welcome at the door, seat the guest in the best place, coffee first, food served and pressed on him, a last drink or incense, then walk him to the door or the car. The host serves; the guest is served.", competency: "rj-hosting", related: ["rj08.guest-conduct", "rj01.values"] },
    { id: "rj08.guest-conduct", name: "The good guest", description: "Arrive on time with something small, accept what is served, praise the food with a blessing (الله يخلف عليكم), do not overstay, and thank the host on leaving and afterwards.", competency: "rj-hosting", related: ["rj08.hosting-cycle", "rj08.gifts"] },
    { id: "rj08.gifts", name: "Giving and receiving gifts", description: "Give with the right hand and play it down (شي بسيط); receive with a protest and thanks (ليش كلفت على نفسك، تسلم); the giver answers ما يغلى عليك. Return gifts in kind over time.", competency: "rj-hosting", related: ["rj08.guest-conduct"] },
    { id: "rj08.sick-visit", name: "Visiting the sick", description: "عيادة المريض is a religious and social duty: go at a suitable time, keep it short, bring something light, say the words of hope (لا بأس طهور إن شاء الله، ما تشوف شر) and do not tire him or his family.", competency: "rj-hosting", related: ["rj08.guest-conduct"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The cycle of hosting and why each step exists",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Sooner or later the guests come to you: your father's friends when he is out, colleagues after a promotion, friends after your wedding, relatives at Eid. A host who leaves a guest without coffee, serves himself first or says goodbye from the sofa is talked about. Hosting well is one of the fastest ways for a younger man to earn the respect of older men, and it costs nothing but attention.`,
        },
        {
          kind: "md",
          md: md`### The logic

Hosting is the clearest expression of **الكرم**. The Prophetic teaching on honouring the guest («فَلْيُكْرِمْ ضَيْفَهُ», al-Bukhari and Muslim) is quoted often in the Gulf, and the long Arab tradition of hospitality treats the guest as a trust: while he is in your house, his comfort is your responsibility. Three rules follow:

1. **The host serves, the guest is served.** You pour, you offer, you clear. If younger men of the family are present, they serve under the host's eye.
2. **The host keeps offering.** A guest will often hold back, so the host offers more food and more coffee without waiting to be asked.
3. **The host sees the guest off.** The visit ends where it began, at the door or at the car. Saying goodbye from your seat sends him away like a stranger.

### The cycle, step by step`,
        },
        {
          kind: "flow",
          title: "Hosting a guest at home",
          steps: [
            { label: "At the door", detail: "Open it yourself if you can: حياك الله، يا هلا، تفضل" },
            { label: "The best seat", detail: "Seat him at the head of the majlis; you sit beside or below him" },
            { label: "Coffee and dates", detail: "Arabic coffee first, often with dates; then tea or water" },
            { label: "The meal", detail: "Serve him first, put the best pieces near him, keep offering" },
            { label: "After the meal", detail: "Water, tea or coffee again; in many homes incense (بخور) near the end" },
            { label: "Seeing him off", detail: "Walk him to the door or the car; wait until he drives away" },
          ],
          caption: "Coffee, incense and seating details vary by family and are covered in rj04 (the diwaniya and Arabic coffee).",
        },
        {
          kind: "md",
          md: md`### The words at each step

| When | They say | You reply | Note |
|---|---|---|---|
| You open the door (host) | حياك الله، يا هلا، تفضل | الله يحييك (the guest) | Step aside and let him enter first |
| At the door, the guest gives way | (guest) تفضل إنت | لا والله، الضيف أول | The host insists the guest goes first; with an elder guest, he goes first anyway |
| The guest sits | نورت، شرفتنا | النور نورك، الشرف لي | Say it to every guest, not only elders |
| The host presses food | (host) مد يدك، ما أكلت شي | الحمد لله، أكلت وايد، الله يخلف عليكم | Hold back once; the host will usually put more in front of you |
| After the meal (guest) | الله يخلف عليكم | بالعافية / عليك بالعافية | The standard thanks for food in a home |
| Praising the hospitality (guest) | عساه دوم | دامت أيامك | Common in the Gulf; see the callout on variation |
| Leaving (guest) | تامرون على شي؟ | سلامتك | The leaving question from rj01 |
| The guest thanks the host | ما قصرتوا | ما سوينا شي، هذا واجبك | Deflect the thanks |
| At the car (host) | نورتنا، لا تقطع | الله يحفظك، ما قصرت | لا تقطع: do not be a stranger |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Mealtime phrases vary: confirm with an older relative",
          md: md`The core pairs above (حياك الله / الله يحييك, نورت / النور نورك, تامرون على شي؟ / سلامتك) are standard. The after-meal phrases vary more by family and background: you will hear الله يخلف عليكم, الله ينعم عليكم, عساه دوم (answered دامت أيامك) and others, and the host may answer بالعافية, ألف عافية or عليك بالعافية. Listen to what your father and uncles say after a meal in someone's house and use the same.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: host, guest, gift and sickbed",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Hosting, gifts and the sick",
            pairs: [
              { say: "حياك الله، تفضل", reply: "الله يحييك", note: "At the door. The host steps aside; the guest enters." },
              { say: "نورت البيت", reply: "النور نورك", note: "Also شرفتنا, answered الشرف لي." },
              { say: "مد يدك، ما أكلت شي", reply: "الحمد لله، أكلت وايد، الله يخلف عليكم", note: "The host's pressing. Thank and bless; he may still add more to your plate." },
              { say: "الله يخلف عليكم", reply: "بالعافية", note: "Thanks for food. Also: ألف عافية، عليك بالعافية." },
              { say: "عساه دوم", reply: "دامت أيامك", note: "Praise of a generous table or occasion. Usage varies; see the callout." },
              { say: "ما قصرتوا", reply: "ما سوينا شي، هذا واجبك", note: "Deflect the thanks: hospitality is a duty, not a favour." },
              { say: "هذا شي بسيط", reply: "ليش كلفت على نفسك؟ تسلم", note: "Receiving a gift: a small protest, then thanks." },
              { say: "ليش كلفت على نفسك؟", reply: "ما يغلى عليك", note: "The giver's answer: nothing is too dear for you." },
              { say: "ما كان له داعي", reply: "ما يغلى عليك", note: "Another way to receive a gift. Same answer." },
              { say: "(you visit a sick man) لا بأس، طهور إن شاء الله", reply: "الله يسلمك، يعطيك العافية على الزيارة", note: "The Prophetic words at a sickbed (al-Bukhari). The reply thanks you for coming." },
              { say: "ما تشوف شر", reply: "الشر ما يجيك", note: "The common Gulf wish to the sick and its reply (see rj05)." },
              { say: "نورتنا، لا تقطع", reply: "الله يحفظك، ما قصرت", note: "The host at the car. The guest thanks once more." },
            ],
          },
          caption: "Play both parts. Hosting well means you must know the guest's lines too, so you can answer them.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one visit apart: your father's friend arrives and your father is out",
          given: md`It is 8 pm. Your father's old friend بو سالم, in his seventies, rings the bell. Your father went out ten minutes ago and will be back within the hour.`,
          steps: [
            { md: md`**Open the door yourself and welcome him fully.** "يا هلا والله يا بو سالم، حياك الله، تفضل." Step aside and let him enter first. If he hesitates because your father is out, insist: "تفضل يا عمي، الوالد شوي ويرجع."` },
            { md: md`**Seat him in the best place.** The head of the majlis or the most comfortable seat, not by the door. "تفضل هني يا عمي."` },
            { md: md`**Call your father** briefly, out of earshot or after excusing yourself: "بو سالم عندنا." Then come back. Do not leave him alone for long.` },
            { md: md`**Coffee first.** Serve him with the right hand, standing, and refill until he shakes the cup. Then offer dates, tea, water.` },
            { md: md`**Keep him company.** Ask after him and his family (شلونك يا عمي؟ شلون العيال؟), listen more than you talk. No phone.` },
            { md: md`**When your father arrives**, stand, let your father take the lead, and keep serving.` },
            { md: md`**At the end, see him to his car** together with your father, or on your own if your father is busy with other guests. "نورتنا يا بو سالم، لا تقطع." Wait until the car moves.` },
          ],
          result: md`The welcome, the best seat, coffee by your hand, company without the phone and the walk to the car. بو سالم will tell your father: "ولدك ما قصر."`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: gifts, hospital visits and what goes wrong",
      blocks: [
        {
          kind: "md",
          md: md`### Gifts

Giving and returning gifts builds ties. The Prophet accepted gifts and gave something back in return (Aisha's report in al-Bukhari: «كَانَ يَقْبَلُ الْهَدِيَّةَ وَيُثِيبُ عَلَيْهَا»), and «تَهَادَوْا تَحَابُّوا» (give gifts to one another and you will love one another) is reported in al-Bukhari's *al-Adab al-Mufrad* and graded hasan by several later scholars. The anthropologist Marcel Mauss, in *The Gift* (1925), described the same structure across many societies: the obligation to give, to receive and to give back. Refusing a gift outright is a refusal of the relationship.

| Occasion | Common gift | Note |
|---|---|---|
| First visit to a house, or an invitation to a meal | Sweets, good dates, chocolate, a box from a known shop | Small and consumable; nobody expects much |
| A new house | Something for the house, incense (بخور) or oud, sweets | Often with مبروك البيت (rj05) |
| A birth | Gifts for the baby or mother, often from women to women; men often give money in an envelope or a gift through the family | Varies a lot between families |
| A sick visit | Fruit, flowers in hospital, juice, sweets for the family's visitors | Light and practical |
| A visitor from abroad | Something Kuwaiti: dates, incense, a dallah ornament | It is about the meaning, not the price |

**Giving:** with the right hand, and play it down: "هذا شي بسيط." Do not mention the price.
**Receiving:** a short protest and thanks: "ليش كلفت على نفسك؟ تسلم." The giver answers: "ما يغلى عليك."
**Opening:** many people put a gift aside and open it later rather than in front of the giver; others open it at once. Follow the household.

### Visiting the sick (عيادة المريض)

Visiting the sick is a religious duty with a reward attached (the visitor "remains in the harvest of Paradise until he returns", narrated in Muslim), and in Kuwait it is also a duty of the family and of colleagues. The words of the occasion (سلامات، ما تشوف شر، طهور إن شاء الله، الله يشفيك) are taught in rj05. The etiquette:

- **Timing.** Hospital visiting hours, or after asking the family at home. Not at mealtimes or late at night.
- **Length.** Short: around a quarter of an hour is common unless he clearly wants company. A tired patient will not ask you to leave.
- **The words.** The Prophetic «لا بأس، طهور إن شاء الله» (al-Bukhari) and the supplication «أسأل الله العظيم رب العرش العظيم أن يشفيك», said seven times in a hadith reported by Abu Dawud and al-Tirmidhi.
- **Do not** ask for medical details he does not offer, tell stories of others who died of the same illness, or sit on your phone.
- **The family.** Greet and reassure them too. Offer help practically: rides, errands, staying a night (الفزعة).`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Serving yourself first, or sitting while the guest stands.** The host stands to serve and sits last.
- **Letting the coffee run dry.** Watch the guest's cup; refill until he shakes it (rj04).
- **Goodbye from the sofa.** Walk him to the door; for an elder or an important guest, to the car.
- **The guest who overstays.** As a guest, leave before you are the last one unless the host clearly wants you to stay. Incense or a final round of coffee often signals the end; families differ.
- **Arriving empty-handed at a first invitation.** Not an offence, but a small box of sweets costs little and is noticed.
- **A long hospital visit.** The patient and his family pay for your politeness with their rest. Keep it short.`,
        },
        {
          kind: "checklist",
          title: "Hosting at home",
          items: [
            "Open the door myself: حياك الله، تفضل. The guest enters first.",
            "Best seat for the guest; I sit beside or below him.",
            "Coffee first, right hand, standing; refill until he shakes the cup.",
            "At the meal: serve him first, keep offering, do not finish before him.",
            "Phone away the whole time.",
            "See him off at the door or the car: نورتنا، لا تقطع.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj08-l02-p1",
            type: "short",
            prompt: md`Your colleague بو عبدالعزيز, older than you, invites you to dinner at his home for the first time. Write: (1) what you bring and the words when you hand it over, (2) what you say at the door, (3) what you say during and after the meal when he presses more food on you, and (4) how you leave, including the next day. Mark each Arabic line with who says it.`,
            rubric: [
              "Brings something small and appropriate (sweets, dates) and hands it over with the right hand, playing it down (شي بسيط) and replying to his protest correctly (ما يغلى عليك).",
              "Uses correct door exchanges: الله يحييك to حياك الله, النور نورك to نورت, with his kunya.",
              "Handles the pressing of food with thanks and a blessing (الحمد لله، الله يخلف عليكم) rather than a bare refusal, and accepts a little more if he insists.",
              "Thanks the host with a deflection-inviting phrase (ما قصرتوا or ما قصرت) and uses تامرون على شي؟ when leaving, replying correctly to his send-off.",
              "Does not overstay: leaves at a sensible time and lets him see him off without protest beyond a polite word.",
              "Follows up the next day with a short thank-you message or call.",
            ],
            modelAnswer: md`1. I bring a box of good sweets. At the door, with my right hand. Me: هذا شي بسيط يا بو عبدالعزيز. Him: ليش كلفت على نفسك؟ Me: ما يغلى عليك.
2. Him: حياك الله، يا هلا، تفضل. Me: الله يحييك. Him: نورت. Me: النور نورك يا بو عبدالعزيز.
3. During the meal. Him: مد يدك، ما أكلت شي. Me: الحمد لله، أكلت وايد، الله يخلف عليكم. If he puts more in front of me, I take a little. After the meal. Me: الله يخلف عليكم. Him: بالعافية.
4. After tea, about an hour after dinner, I stand. Me: تامرون على شي؟ Him: سلامتك. Me: والله ما قصرتوا. Him: ما سوينا شي، نورتنا. At the car. Him: لا تقطع، في أمان الله. Me: الله يحفظك، تسلم.
Next day, a message: صباح الخير يا بو عبدالعزيز، الله يعطيك العافية على عزيمة أمس، ما قصرتوا.`,
            explanation: md`A small gift played down, the paired welcome lines, food refused with a blessing rather than a no, a clean exit with the leaving question, and a thank-you the next day. The content of the gift matters far less than the words around it.`,
            concepts: ["rj08.guest-conduct", "rj08.gifts", "rj08.hosting-cycle"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj08-r1", "rj08-r2"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj08-l02-q1",
      type: "order",
      prompt: "Order the hosting cycle at home.",
      items: ["Welcome at the door: حياك الله، تفضل", "Seat the guest in the best place", "Arabic coffee and dates", "The meal, serving him first", "A last drink or incense", "Walk him to the door or the car"],
      explanation: md`The visit is framed by the door: it begins and ends there, with the host present both times.`,
      concepts: ["rj08.hosting-cycle"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj08-l02-q2",
      type: "mcq",
      prompt: md`You hand a box of sweets to your host, who says "ليش كلفت على نفسك؟" What do you reply?`,
      options: ["العفو", "ما يغلى عليك", "مشكور", "الله يسلمك"],
      answer: 1,
      explanation: md`ما يغلى عليك: nothing is too dear for you. It answers the protest with a compliment.`,
      concepts: ["rj08.gifts"],
      difficulty: 1,
    },
    {
      id: "rj08-l02-q3",
      type: "decision",
      prompt: md`You are a guest. After you have eaten well, the host says "مد يدك، ما أكلت شي" and pushes the dish towards you. Best response?`,
      options: [
        { text: "الحمد لله، أكلت وايد، الله يخلف عليكم, and take a little more if he insists again.", score: 1, feedback: "Thanks, a blessing, and a small acceptance that honours his insistence." },
        { text: "لا، شبعت.", score: 0.3, feedback: "True but bare. Wrap it in thanks and a blessing." },
        { text: "Push the dish back towards him without a word.", score: 0, feedback: "A refusal with no words reads as displeasure with the food." },
      ],
      explanation: md`The host's pressing is part of his generosity. The guest answers with praise and a blessing, not a flat no.`,
      concepts: ["rj08.guest-conduct"],
      difficulty: 1,
    },
    {
      id: "rj08-l02-q4",
      type: "multi",
      prompt: "Which are good practice when visiting a sick relative in hospital? (Select all that apply.)",
      options: ["Visiting during visiting hours", "Staying around a quarter of an hour unless he clearly wants more company", "Asking for full details of his diagnosis", "Saying لا بأس، طهور إن شاء الله", "Offering practical help to the family"],
      answer: [0, 1, 3, 4],
      explanation: md`Short, timely, hopeful and practical. Medical details are his to offer, not yours to ask.`,
      concepts: ["rj08.sick-visit"],
      difficulty: 1,
    },
    {
      id: "rj08-l02-q5",
      type: "decision",
      prompt: md`Your father's friend is leaving your house after a visit. You are the only man at home. What do you do?`,
      options: [
        { text: "Walk him to his car, say نورتنا يا عمي، لا تقطع, and wait until he drives off.", score: 1, feedback: "The visit ends where it began, with the host beside him." },
        { text: "Stand, shake hands, and say goodbye at the majlis door.", score: 0.5, feedback: "Better than sitting, but with an elder, go to the outside door or the car." },
        { text: "Say مع السلامة from your seat.", score: 0, feedback: "A send-off from the sofa treats an elder like a delivery man." },
      ],
      explanation: md`Seeing the guest off is the last act of hosting, and with an elder it should be complete.`,
      concepts: ["rj08.hosting-cycle"],
      difficulty: 1,
    },
    {
      id: "rj08-l02-q6",
      type: "mcq",
      prompt: md`A guest says to you after the meal "ما قصرتوا." Which reply fits best?`,
      options: ["ما سوينا شي، هذا واجبك", "صح، تعبنا وايد", "العفو، باي", "مشكور"],
      answer: 0,
      explanation: md`Deflect the thanks: hospitality is a duty you owe him, not a favour you did him.`,
      concepts: ["rj08.hosting-cycle"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj08-l02-f1", front: "The three rules of hosting", back: "The host serves; the host keeps offering; the host sees the guest off.", concepts: ["rj08.hosting-cycle"] },
    { id: "rj08-l02-f2", front: "الله يخلف عليكم", back: "Thanks for a meal in someone's home. Reply: بالعافية (also ألف عافية).", concepts: ["rj08.guest-conduct"] },
    { id: "rj08-l02-f3", front: "عساه دوم", back: "دامت أيامك (praise of hospitality; usage varies)", concepts: ["rj08.guest-conduct"] },
    { id: "rj08-l02-f4", front: "ما قصرتوا", back: "ما سوينا شي، هذا واجبك", concepts: ["rj08.hosting-cycle"] },
    { id: "rj08-l02-f5", front: "هذا شي بسيط (handing over a gift)", back: "Receiver: ليش كلفت على نفسك؟ تسلم. Giver: ما يغلى عليك.", concepts: ["rj08.gifts"] },
    { id: "rj08-l02-f6", front: "Who enters the door first?", back: "The guest. If he says تفضل إنت, the host insists: الضيف أول.", concepts: ["rj08.hosting-cycle"] },
    { id: "rj08-l02-f7", front: "The host at the car", back: "نورتنا، لا تقطع. Guest: الله يحفظك، ما قصرت.", concepts: ["rj08.hosting-cycle"] },
    { id: "rj08-l02-f8", front: "At a sickbed (Prophetic words)", back: "لا بأس، طهور إن شاء الله (al-Bukhari)", concepts: ["rj08.sick-visit"] },
    { id: "rj08-l02-f9", front: "How long to stay with a sick person", back: "Short, around a quarter of an hour, unless he clearly wants company.", concepts: ["rj08.sick-visit"] },
    { id: "rj08-l02-f10", front: "Mauss's three obligations of the gift", back: "To give, to receive, to give back.", concepts: ["rj08.gifts"] },
  ],
};

export default lesson;
