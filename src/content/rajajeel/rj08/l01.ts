import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj08-l01",
  title: "The invitation ritual: inviting, insisting, declining and the bill",
  summary:
    "In Kuwait an invitation is rarely a single sentence: it is an offer, a polite holding back, an insistence and an answer. Learn to tell a real invitation from a courtesy one, to invite properly, to accept or decline without offence, and to handle the fight over the bill in a restaurant.",
  minutes: 40,
  objectives: [
    "You can invite someone properly (in person or by phone for elders, with a day and a time) and use the right words.",
    "You can tell a genuine invitation from a courtesy offer and respond to each correctly.",
    "You can decline with warmth (يعطيك العافية، مرة ثانية إن شاء الله) and accept after an insistence without awkwardness.",
    "You can handle the bill in a restaurant: when to insist, when to let the other man pay, and how to pay quietly.",
  ],
  concepts: [
    { id: "rj08.invitation-ritual", name: "The invitation ritual", description: "Offer, modest holding back, insistence, answer. The host must offer and insist; the guest may hold back once; a repeated insistence, especially with والله, is usually accepted.", competency: "rj-hosting", related: ["rj08.genuine-vs-courtesy", "rj01.values"] },
    { id: "rj08.genuine-vs-courtesy", name: "Genuine and courtesy invitations", description: "A courtesy offer (تفضل، تغدى ويانا said at the door) honours you and is normally declined with thanks; a genuine invitation names a day, a time or a reason and is repeated.", competency: "rj-hosting", related: ["rj08.invitation-ritual"] },
    { id: "rj08.bill-fight", name: "The fight over the bill", description: "Whoever invited pays; among peers the bill alternates; a visitor and an elder are rarely allowed to pay. Insist once or twice, then yield gracefully and promise the next one.", competency: "rj-hosting", related: ["rj08.invitation-ritual"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why an invitation has several turns",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Invitations come at you all the time: a colleague at the ministry who says تعال تغدى ويانا, a friend's father at the door of his house, a contractor's manager who wants to take you to dinner, a cousin who insists on paying. If you answer them like an English speaker (a quick "thanks, I'm fine" or a quick "yes"), you come across as cold or as too eager. The words are few and fixed; the skill is knowing which turn of the ritual you are in.`,
        },
        {
          kind: "md",
          md: md`### The mechanism: generosity must be offered, and seen to be offered

**الكرم** (generosity) is a man's public duty in Gulf culture, and an invitation is the most visible way to show it. Two pressures follow from that:

- **The host must offer, and must insist.** An offer made once and dropped looks half-hearted. Insisting proves the offer was real.
- **The guest must not look greedy.** Accepting the first offer instantly can look like you were waiting for it. Holding back once shows **الحشمة** (restraint).

So the exchange has several turns: **offer, holding back, insistence, answer**. Both sides know the script. The religious background reinforces it: honouring the guest is part of faith («مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ», al-Bukhari and Muslim), and answering an invitation is among the rights one Muslim has over another («وَإِذَا دَعَاكَ فَأَجِبْهُ», Muslim).

In politeness theory (Brown and Levinson, 1987), an invitation is a gift to the other person's **face** (his wish to be valued) but also a small imposition. The turns of holding back and insisting let both men protect face: the host is shown to be generous, the guest is shown not to be grasping.

### The words of inviting

| When | They say | You reply | Note |
|---|---|---|---|
| A friend invites you to a meal | تعال تغدى ويانا | تسلم، الله يكثر خيرك | ويانا is Kuwaiti for "with us". Reply with thanks first, then accept or decline |
| A firm invitation with a day | عزيمتك علينا يوم الخميس | الله يحييك، إن شاء الله | عزيمة is an invitation to a meal, and the meal itself |
| Someone invites you as you pass his door | تفضل، حياك | تسلم، الله يحييك | Usually a courtesy: decline with thanks unless he insists |
| Welcome on arrival | حياك الله، البيت بيتك | الله يحييك، تسلم | البيت بيتك: make yourself at home |
| He insists | لا والله، لازم | خلاص، ما يخالف | ما يخالف (fine, all right) accepts without fuss |
| You decline | (you say) يعطيك العافية، مرة ثانية إن شاء الله | الله يعافيك، تعال أي وقت | The standard soft decline |
| You decline with a reason | (you say) والله مرتبط الليلة، الله يكثر خيرك | الله يعافيك، مرة ثانية | مرتبط: I have a prior commitment |`,
        },
        {
          kind: "flow",
          title: "The four turns of an invitation",
          steps: [
            { label: "Offer", detail: "Host: تعال تغدى ويانا / عزيمتك علينا" },
            { label: "Holding back", detail: "Guest: تسلم، الله يكثر خيرك، مرة ثانية إن شاء الله" },
            { label: "Insistence", detail: "Host: لا والله، لازم / ما يصير" },
            { label: "Answer", detail: "Accept: ما يخالف، تسلم. Or decline firmly with a true reason and a blessing" },
          ],
          caption: "A courtesy offer usually stops after turn 2. A genuine one comes back at turn 3, often with والله.",
        },
        {
          kind: "md",
          md: md`### Genuine or courtesy?

Many offers are **courtesy offers**: the polite thing to say, not a plan. Treating one as a plan can embarrass the host (he must now feed you with no notice); treating a genuine one as courtesy can offend him.

| Sign | Courtesy offer | Genuine invitation |
|---|---|---|
| Timing | Said in passing, at a door, at the end of a call | Names a day, a time or an occasion |
| Repetition | Said once; drops when you thank him | Comes back after you hold back |
| Oath | Rarely | Often: لا والله، لازم |
| Follow-up | None | A call or message to confirm |
| Your best move | Thank and decline: تسلم، الله يكثر خيرك | Hold back once, then accept or decline with a real reason |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Oaths over invitations and bills: confirm with an older relative or a scholar",
          md: md`Men often insist with an oath: والله ما تطلع إلا متعشي, or والله ما تدفع. Two points are well established. First, helping someone keep his oath (**إبرار المقسم**) is among the seven things the Prophet commanded in a hadith narrated by al-Bara' ibn Azib (al-Bukhari and Muslim), which is one reason people give way to a man who has sworn. Second, a deliberate oath that is broken requires expiation (كفارة يمين, المائدة 89), while the Qur'an in the same verse does not hold people to habitual, unintended oaths (اللغو). Where exactly a quick والله over a bill falls is a question for a scholar, not this course. The practical rule many men follow: do not swear yourself to win the bill, and if an elder has sworn, let him have it.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: inviting, declining and the bill",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Invitations and the bill",
            pairs: [
              { say: "تعال تغدى ويانا", reply: "تسلم، الله يكثر خيرك", note: "Thank first. Then accept or decline in the next sentence." },
              { say: "عزيمتك علينا يوم الخميس", reply: "الله يحييك، إن شاء الله", note: "A real invitation: confirm the time, and turn up." },
              { say: "تفضل، حياك", reply: "تسلم، الله يحييك", note: "At a door in passing, usually a courtesy. Decline with thanks unless he insists." },
              { say: "لا والله، لازم تتغدى ويانا", reply: "خلاص، ما يخالف، تسلم", note: "He has insisted with an oath: accepting is the gracious answer." },
              { say: "حياك الله، البيت بيتك", reply: "الله يحييك، تسلم", note: "On arrival. Add his kunya if you know it." },
              { say: "شرفتنا", reply: "الشرف لي", note: "Also نورتنا, answered with النور نورك." },
              { say: "خلها علي", reply: "لا والله، هالمرة علي", note: "The first move in the bill fight. Insist once or twice, not more." },
              { say: "عيب عليك، إنت ضيفي", reply: "تسلم، بس المرة الياية علي", note: "Yield and claim the next one. الياية is the Kuwaiti pronunciation of الجاية; both are written." },
              { say: "الحساب واصل", reply: "ليش يا بو فلان؟ ما يصير، الله يكثر خيرك", note: "He paid quietly already. Protest briefly, then thank; do not try to pay him back in cash." },
              { say: "تعال أي وقت، الباب مفتوح", reply: "تسلم، الله يحفظك", note: "A warm courtesy at the end of a visit. No plan needed." },
            ],
          },
          caption: "Then reverse it: you invite, you insist, and he declines.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one exchange apart: the colleague who invites you home",
          given: md`Bu Khalid, an older engineer in your department, says at the end of a meeting: "تعال عندنا الخميس الجاي، عندنا عزيمة صغيرة، حياك." You are free on Thursday.`,
          steps: [
            { md: md`**Read the signals.** A day (Thursday), a reason (a small gathering), said directly to you. This is a **genuine** invitation, not a courtesy.` },
            { md: md`**Thank first.** "الله يحييك يا بو خالد، تسلم." Thanks before any yes or no; the invitation is an honour in itself.` },
            { md: md`**Accept clearly.** "إن شاء الله، أكيد." With a real invitation and a free evening, holding back is unnecessary; a clear yes shows you value it. If you hesitate too long he may think you are looking for an excuse.` },
            { md: md`**Ask the practical questions lightly.** "شنو الساعة؟" and, if you do not know the house, "عطني اللوكيشن." Asking the time is normal; asking who else is coming is not.` },
            { md: md`**Confirm the day before** with a short message: "مساء الخير يا بو خالد، إن شاء الله نشوفكم باجر." It tells him to count you in.` },
            { md: md`**Arrive with something small** (rj08-l02) and on time or slightly after. Do not arrive early at a house.` },
          ],
          result: md`Thanks, a clear yes, the time, a confirmation and a small gift. Had you needed to decline, the same frame works: الله يحييك، تسلم، والله مرتبط الخميس، مرة ثانية إن شاء الله.`,
        },
        { kind: "scenario", scenario: "rj08-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: restaurants, the ministry and WhatsApp",
      blocks: [
        {
          kind: "md",
          md: md`### Who pays

The bill is a small contest of generosity. The rules are not written down, but most men follow these:

| Situation | Who usually pays | What you do |
|---|---|---|
| He invited you | He does | Offer once (خلها علي), then thank him and say المرة الياية علي |
| You invited him | You do | Pay quietly, ideally before the bill reaches the table |
| An elder or a much more senior man is present | He usually insists, and often wins | Try once, respectfully; if he refuses or swears, yield and thank him |
| A visitor from outside Kuwait | Never him | You host; refuse his attempts warmly: إنت ضيفنا |
| Friends of the same age, often together | It alternates, or they pool it (قطة) | Keep track: pay the next round without being asked |
| A work meal with a contractor or supplier | Check the rules first | See the pitfall below |

**Paying quietly** is the elegant move: excuse yourself near the end, settle the bill at the counter, and come back. When the others ask for the bill and hear الحساب واصل, the matter is closed without a scene.

**Splitting the bill** item by item is common among younger friends and colleagues but can read as stingy with older men. **القطة** (everyone chips in, often for a trip, a gift or a shared expense) is a well-known Gulf practice and not seen as stingy.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Fighting too long.** One or two rounds is warmth; five rounds at the counter is a scene. Yield gracefully and claim the next one.
- **Taking a courtesy offer literally.** You drop by a relative's house at lunchtime and he says تفضل تغدى ويانا. If he says it once, thank him and leave; staying uninvited at a meal can embarrass the household.
- **A quick "no thanks" with no blessing.** لا شكرا on its own sounds cold. Wrap every refusal: يعطيك العافية، الله يكثر خيرك، مرة ثانية إن شاء الله.
- **Contractors and suppliers.** As a public employee, a contractor's lunch or a gift is not only etiquette: public sector rules on gifts and conflicts of interest apply, and a meal with a bidder during a tender can look bad even when it is innocent. Check your ministry's current rules; when in doubt, decline warmly (يعطيك العافية، بس خلها مرة ثانية) or pay your own share.
- **Inviting an elder by WhatsApp group message.** For an elder or an important guest, invite in person or by a call, then confirm by message. A forwarded card alone can read as offhand. Families differ on this; with peers, a message is normal.`,
        },
        {
          kind: "checklist",
          title: "Before you invite, accept or decline",
          items: [
            "Is this a genuine invitation (day, time, repeated) or a courtesy?",
            "Thanks first: تسلم، الله يكثر خيرك, or الله يحييك to حياك.",
            "If I decline: a true reason, a blessing and مرة ثانية إن شاء الله.",
            "If he insists with والله: accept unless I truly cannot.",
            "When I invite: in person or by call for elders, with a day and time, then confirm.",
            "At a restaurant: who invited? Is an elder or a visitor present? Pay quietly if it is mine.",
            "If it is a contractor or supplier: check the rules before accepting.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj08-l01-p1",
            type: "short",
            prompt: md`Your father's friend, بو فهد, whom you meet at a wedding, says to you warmly: "وينك يا رجال؟ تعال عندنا الجمعة على الغدا، حياك." You cannot go on Friday because you are travelling for work. He insists: "لا والله لازم تيي." Write exactly what you say, turn by turn, from his first sentence until the matter is settled, and add one line on what you will do in the following week.`,
            rubric: [
              "Opens with thanks and a blessing before any refusal (for example الله يحييك يا بو فهد، تسلم، الله يكثر خيرك).",
              "Uses his kunya and a respectful register throughout; no bare لا or لا شكرا.",
              "Gives a short, true reason (travelling for work) and expresses regret (والله ودي).",
              "Handles the oath gracefully: does not argue it, softens with regret and offers a concrete alternative rather than a vague promise.",
              "Closes with a blessing or a warm line and a commitment (مرة ثانية إن شاء الله, or a specific later day).",
              "Follows up: calls or visits after returning, or takes up the invitation on another date.",
            ],
            modelAnswer: md`1. بو فهد: وينك يا رجال؟ تعال عندنا الجمعة على الغدا، حياك.
2. Me: الله يحييك يا بو فهد، تسلم، الله يكثر خيرك. والله ودي، بس عندي سفرة شغل هالأسبوع وما أرجع إلا السبت.
3. بو فهد: لا والله لازم تيي.
4. Me: والله يا بو فهد إن عزيمتك على راسي، بس السفرة مو بإيدي. إذا ما عليك أمر، خلها الجمعة اللي بعدها، أنا اللي بتصل فيك.
5. بو فهد: خلاص، حياك أي وقت.
6. Me: الله يحفظك. والوالد يسلم عليك. (He is my father's friend, so I pass on my father's greeting.)

Following week: I call him after I return: "مساء الخير يا بو فهد، رجعت الحمد لله، إذا الجمعة الياية تناسبكم أنا جاهز." If he confirms, I go, with a small gift.`,
            explanation: md`Thanks before the refusal, his kunya, a true reason, regret (ودي), and an alternative that turns a no into a later yes. The oath is answered with respect, not argued. The follow-up call is what shows the refusal was real and not an excuse.`,
            concepts: ["rj08.invitation-ritual", "rj08.genuine-vs-courtesy"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "rj01.reply-pattern", note: "The reply pattern from rj01: every offer and blessing gets a blessing back. Invitations are the same pattern with extra turns." },
        { kind: "sources", refs: ["rj08-r1", "rj08-r3", "rj08-r7", "rj08-r8"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj08-s1",
      title: "Dinner with your cousin and his father-in-law",
      context: md`Your cousin invited you to dinner at a restaurant. His father-in-law, بو ناصر, a man in his sixties, joined unexpectedly. The meal is ending and the waiter is coming with the bill.`,
      start: "a",
      concepts: ["rj08.bill-fight", "rj08.invitation-ritual"],
      nodes: {
        a: {
          md: md`Your cousin reaches for the bill. Who should pay, and what do you do?`,
          choices: [
            { text: "Offer once: خلها علي. If your cousin refuses, thank him and say المرة الياية علي.", score: 10, feedback: "He invited, so it is his. One offer shows you are not taking it for granted.", next: "b" },
            { text: "Grab the bill and insist until he gives up.", score: 3, feedback: "He invited you. Winning the bill here takes his generosity from him in front of his father-in-law.", next: "b" },
            { text: "Say nothing and let him pay.", score: 5, feedback: "He should pay, but a silent acceptance looks as if you expected it. Offer once.", next: "b" },
          ],
        },
        b: {
          md: md`Before your cousin can pay, بو ناصر takes the bill and says: "والله ما يدفع أحد غيري."`,
          choices: [
            { text: "Make one respectful attempt (ما يصير يا بو ناصر), then yield: الله يكثر خيرك، ما تقصر.", score: 10, feedback: "He is the elder and he has sworn. Letting him keep his oath is respect (إبرار المقسم).", next: "c" },
            { text: "Swear back: والله ما تدفع.", score: 2, feedback: "Now two oaths collide and someone must break his. Do not swear to win a bill, least of all against an elder.", next: "c" },
            { text: "Keep arguing with your cousin about who should pay, ignoring بو ناصر.", score: 1, feedback: "The elder has spoken. Arguing past him treats his gesture as nothing." },
          ],
        },
        c: {
          md: md`Outside the restaurant, بو ناصر says: "حياكم عندنا في البيت مرة."`,
          choices: [
            { text: "الله يحييك يا بو ناصر، تسلم، إن شاء الله. Then, a week later, thank your cousin and ask him to pass on your thanks.", score: 10, feedback: "A warm reply to what is probably a courtesy invitation, and a thank-you that reaches him through the family. If he follows up with a day, it was genuine: accept." },
            { text: "Ask him which day suits him.", score: 5, feedback: "Not wrong, but pushing a general courtesy into a date can put him on the spot. Let him name it." },
            { text: "Say شكرا and get in the car.", score: 2, feedback: "A bare شكرا to an elder who just paid for your dinner sounds thin. Bless him back." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj08-l01-q1",
      type: "order",
      prompt: "Put the turns of a genuine invitation in order.",
      items: ["The host offers: تعال تغدى ويانا", "The guest holds back: تسلم، الله يكثر خيرك", "The host insists: لا والله، لازم", "The guest answers: خلاص، ما يخالف"],
      explanation: md`Offer, holding back, insistence, answer. The insistence proves the offer is real; the holding back shows restraint.`,
      concepts: ["rj08.invitation-ritual"],
      difficulty: 1,
    },
    {
      id: "rj08-l01-q2",
      type: "decision",
      prompt: md`You drop off a document at a relative's house at 1:30 pm. He says once at the door: "تفضل تغدى ويانا." He does not repeat it. Best response?`,
      options: [
        { text: "تسلم، الله يكثر خيرك، مرة ثانية إن شاء الله, and leave.", score: 1, feedback: "A courtesy offer: thank him and do not impose on the household's meal." },
        { text: "Accept and go in.", score: 0.3, feedback: "He said it once, in passing, at the door. Accepting can embarrass the household." },
        { text: "لا شكرا.", score: 0.1, feedback: "Declining is right; the words are too cold. Add a blessing." },
      ],
      explanation: md`One offer at the door with no day, time or repetition is a courtesy. The right answer is thanks, a blessing and a polite decline.`,
      concepts: ["rj08.genuine-vs-courtesy"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj08-l01-q3",
      type: "mcq",
      prompt: md`Which is the standard soft way to decline an invitation in Kuwait?`,
      options: ["لا، ما أبي", "يعطيك العافية، مرة ثانية إن شاء الله", "مشغول", "ما أقدر، باي"],
      answer: 1,
      explanation: md`A blessing (يعطيك العافية) and a door left open (مرة ثانية إن شاء الله). The others refuse without warmth.`,
      concepts: ["rj08.invitation-ritual"],
      difficulty: 1,
    },
    {
      id: "rj08-l01-q4",
      type: "multi",
      prompt: "Which signs suggest an invitation is genuine rather than a courtesy? (Select all that apply.)",
      options: ["It names a day or a time", "He repeats it after you hold back", "He swears: لا والله، لازم", "He says it once as you leave his door", "He calls or messages later to confirm"],
      answer: [0, 1, 2, 4],
      explanation: md`Specifics, repetition, an oath and a follow-up mark a real invitation. A single line at the door is usually courtesy.`,
      concepts: ["rj08.genuine-vs-courtesy"],
      difficulty: 1,
    },
    {
      id: "rj08-l01-q5",
      type: "decision",
      prompt: md`You invited a Dutch colleague visiting Kuwait to dinner. At the end he reaches for his wallet and says he would like to pay. Best response?`,
      options: [
        { text: "Refuse warmly (you are my guest here) and pay, ideally quietly before the bill arrives.", score: 1, feedback: "You invited, and he is a visitor: in Kuwaiti custom he does not pay." },
        { text: "Split the bill to be fair, since that is his culture.", score: 0.3, feedback: "Considerate, but you invited him to your country. Hosting him fully is the Kuwaiti way and he will appreciate it." },
        { text: "Let him pay, since he offered.", score: 0, feedback: "A guest paying for your invitation reverses the roles." },
      ],
      explanation: md`The one who invites pays, and a visitor from outside is never allowed to pay. Paying quietly avoids the debate.`,
      concepts: ["rj08.bill-fight"],
      difficulty: 1,
    },
    {
      id: "rj08-l01-q6",
      type: "decision",
      prompt: md`At a dinner with friends, an older man at the table takes the bill and says "والله ما يدفع غيري." You had planned to pay. What do you do?`,
      options: [
        { text: "One respectful attempt, then yield: الله يكثر خيرك، ما تقصر.", score: 1, feedback: "He is older and has sworn. Yielding honours both." },
        { text: "Swear back so that he cannot pay.", score: 0.1, feedback: "Duelling oaths force someone to break one. Avoid swearing over a bill." },
        { text: "Pay at the counter behind his back anyway.", score: 0.3, feedback: "Paying quietly is elegant when it is your invitation; after an elder has sworn, overriding him slights him." },
      ],
      explanation: md`Helping a man keep his oath (إبرار المقسم) is itself a courtesy, and with an elder it is respect.`,
      concepts: ["rj08.bill-fight", "rj08.invitation-ritual"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "rj08-l01-f1", front: "The four turns of an invitation", back: "Offer, holding back, insistence, answer.", concepts: ["rj08.invitation-ritual"] },
    { id: "rj08-l01-f2", front: "تعال تغدى ويانا", back: "تسلم، الله يكثر خيرك (then accept or decline)", concepts: ["rj08.invitation-ritual"] },
    { id: "rj08-l01-f3", front: "Standard soft decline", back: "يعطيك العافية، مرة ثانية إن شاء الله", concepts: ["rj08.invitation-ritual"] },
    { id: "rj08-l01-f4", front: "Declining with a reason", back: "والله ودي، بس مرتبط. الله يكثر خيرك.", concepts: ["rj08.invitation-ritual"] },
    { id: "rj08-l01-f5", front: "Accepting after he insists", back: "خلاص، ما يخالف، تسلم", concepts: ["rj08.invitation-ritual"] },
    { id: "rj08-l01-f6", front: "Courtesy offer vs genuine invitation", back: "Courtesy: once, in passing, no day. Genuine: a day or time, repeated, often with والله, confirmed later.", concepts: ["rj08.genuine-vs-courtesy"] },
    { id: "rj08-l01-f7", front: "Who pays the bill?", back: "Whoever invited. Elders and visitors are rarely allowed to pay. Peers alternate or pool (قطة).", concepts: ["rj08.bill-fight"] },
    { id: "rj08-l01-f8", front: "الحساب واصل", back: "The bill is already paid (someone settled it quietly). Protest briefly, then thank: الله يكثر خيرك.", concepts: ["rj08.bill-fight"] },
    { id: "rj08-l01-f9", front: "خلها علي / هالمرة علي", back: "Leave it to me / this time it is on me: the moves in the bill fight. Yield after one or two rounds.", concepts: ["rj08.bill-fight"] },
    { id: "rj08-l01-f10", front: "إبرار المقسم", back: "Helping a man keep his oath (a Prophetic instruction). Why you let an elder who swore pay.", concepts: ["rj08.bill-fight"] },
  ],
};

export default lesson;
