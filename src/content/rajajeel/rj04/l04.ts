import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj04-l04",
  title: "Tea, incense and leaving well",
  summary:
    "The end of a visit is remembered as much as the entrance. Learn how tea follows coffee, what the incense means when it goes round, when it is time to go, and the exact leave-taking formulas and replies (تامرون على شي؟، سلامتك، في أمان الله، في حفظ الله), including how to refuse the host's insistence that you stay. Ramadan diwaniyas close the module.",
  minutes: 35,
  objectives: [
    "You can take tea correctly and decline more without offence.",
    "You can receive the incense burner and understand what it signals.",
    "You can choose a good moment to leave and take leave of the host and the elders with the right formulas.",
    "You can answer every leave-taking formula, and decline the host's insistence to stay warmly.",
  ],
  concepts: [
    { id: "rj04.tea", name: "Tea after coffee", description: "Sweet tea in small glasses (استكانة) often follows or accompanies coffee; it is taken with the right hand and declined with words or a hand over the glass rather than the coffee shake.", competency: "rj-majlis", related: ["rj04.incense"] },
    { id: "rj04.incense", name: "Incense (البخور والعود)", description: "Incense or agarwood carried round in a burner honours guests and, in many homes and gatherings, signals the end of the visit; each man wafts the smoke briefly and passes it on.", competency: "rj-majlis", related: ["rj04.leaving"] },
    { id: "rj04.leaving", name: "Taking leave", description: "Stand at a natural pause, take leave of the host and elders with تامرون على شي؟ or عن إذنكم, answer the host's insistence warmly, and exchange the farewell formulas (في أمان الله، في حفظ الله).", competency: "rj-majlis", related: ["rj04.incense", "rj04.ramadan"] },
    { id: "rj04.ramadan", name: "Ramadan diwaniyas", description: "In Ramadan many diwaniyas open every night after the تراويح prayers; men visit several in an evening, with the season's greetings and replies.", competency: "rj-majlis", related: ["rj04.leaving"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The end of the sitting",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will often need to leave a diwaniya early: work the next morning, a second diwaniya, a family commitment. Leaving badly (slipping out, leaving mid-story, a bare "bye") undoes a good evening; leaving well, with the right words to the host and a handshake for the elders, is what makes people say حياك الله أي وقت and mean it. The same formulas close a visit to an official's office.`,
        },
        {
          kind: "md",
          md: md`### Tea

In many Kuwaiti diwaniyas **شاي** follows the coffee or is served alongside it, usually sweet and in a small glass, the **استكانة**. Milk tea is also common. The order (coffee then tea, or both from the start) varies by diwaniya.

- Take the glass with the **right** hand, by the rim or the saucer, as it is hot.
- The **cup shake belongs to Arabic coffee**. To decline more tea, say بس، الله يسلمك, or hold your hand briefly over the glass.
- Put the empty glass back on its saucer or the tray when it comes round, or hand it to the server.

### Incense: البخور and العود

**البخور** (scented wood chips or pastes) or **العود** (agarwood) burning on coals is carried round in a **مبخرة** (incense burner). It honours the guests, and in many homes and gatherings it is the sign that the sitting is ending. You will hear the saying **عقب العود ما في قعود** (after the oud, no more sitting).

When the burner reaches you:

1. Take it with your **right** hand (or both hands), تسلم.
2. Waft the smoke towards yourself briefly: towards the face and beard, and many men lift the edge of the غترة or hold the burner near the chest so the scent stays in the clothes.
3. Keep it **briefly**, a few seconds, and pass it on to the next man (usually to your right) or back to the man carrying it.

In a diwaniya that runs all evening, incense may go round more than once and does not always mean everyone should leave; in a home visit or after a meal it usually does. Watch whether others start to stand.

### When to leave

- **Not immediately.** A visit that is only the entrance and one cup can look like a duty call. Stay long enough for coffee and some conversation; for a first visit, people often stay somewhere from half an hour to an hour, but there is no fixed rule.
- **At a pause.** Not in the middle of an elder's story or while someone is speaking to you.
- **Before you overstay** on a first visit, especially in someone's home rather than an open diwaniya.

### The leave-taking sequence

1. **Stand** at a pause. Those near you may start to stand.
2. **Go to the host**: تامرون على شي؟ (is there anything you need from me?), or عن إذنكم (with your permission).
3. **He replies** سلامتك (only your safety). He will often **insist** you stay: توه الناس، اقعد or ليش مستعجل؟ This is courtesy, and you decline it warmly with a reason: الله يخليك، باچر عندي دوام بدري.
4. **Shake hands** with the host and the elders at least; in a small room, with everyone, the same way you came in.
5. **The farewell pair**: في أمان الله or بأمان الله, answered by في أمان الله, في حفظ الله or الله يحفظك.
6. **The host may walk you to the door.** That is an honour; thank him there.`,
        },
        {
          kind: "md",
          md: md`### The farewell formulas and their replies

| When | They say | You reply | Note |
|---|---|---|---|
| You ask leave of the host | سلامتك (after your تامرون على شي؟) | الله يسلمك | You are the one leaving |
| A guest asks leave of you | تامرون على شي؟ | سلامتك | When you are the host, or staying |
| The host insists you stay | توه الناس! اقعد | الله يخليك، مرة ثانية إن شاء الله | Decline warmly, give a reason |
| He sends you off | في أمان الله | في أمان الله، الله يحفظك | Either is fine |
| Farewell | بأمان الله | في حفظ الله | Also الله يحفظك |
| Farewell | مع السلامة | الله يسلمك | Same root returned |
| He hopes to see you again | لا تقطعنا، حياك الله أي وقت | إن شاء الله، الله يحييك | A promise to come back |
| Greetings to your family | سلم على الأهل، سلم على أبوك | يوصل إن شاء الله | Pass it on at home |`,
        },
        {
          kind: "flow",
          title: "Leaving in six moves",
          steps: [
            { label: "Pause", detail: "Wait for a break in the talk" },
            { label: "Stand", detail: "Go to the host" },
            { label: "Ask leave", detail: "تامرون على شي؟ / عن إذنكم" },
            { label: "Decline the insistence", detail: "الله يخليك، باچر دوام" },
            { label: "Hands", detail: "Host and elders, or the whole room" },
            { label: "Farewell", detail: "في أمان الله / في حفظ الله" },
          ],
          caption: "Mirror of the entrance: the host, then the men, then the words that close the visit.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: leaving, and a leave-taking rebuilt",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Tea, incense and leaving",
            pairs: [
              { say: "شاي؟", reply: "إي، الله يخليك", note: "Or بس، الله يسلمك if you have had enough." },
              { say: "تفضل (the incense burner is held out to you)", reply: "تسلم", note: "Right hand, a few seconds of smoke, pass it on." },
              { say: "تامرون على شي؟ (a guest leaving your family's diwaniya)", reply: "سلامتك", note: "The standard reply. Some add ما يامر عليك ظالم; check your family's usage." },
              { say: "سلامتك (the host, after you ask leave)", reply: "الله يسلمك", note: "Then shake his hand." },
              { say: "توه الناس! اقعد", reply: "الله يخليك، باچر عندي دوام بدري", note: "Decline warmly with a reason; insisting is his courtesy." },
              { say: "ليش مستعجل؟", reply: "والله ودي أقعد، بس مرة ثانية إن شاء الله", note: "Show you would like to stay." },
              { say: "في أمان الله", reply: "في أمان الله", note: "Also الله يحفظك." },
              { say: "بأمان الله", reply: "في حفظ الله", note: "Also الله يحفظك." },
              { say: "مع السلامة", reply: "الله يسلمك", note: "Same root returned." },
              { say: "لا تقطعنا", reply: "إن شاء الله ما نقطعكم", note: "A promise to come back; keep it." },
              { say: "حياك الله أي وقت", reply: "الله يحييك، تسلم", note: "An open invitation: you may now come without being brought." },
              { say: "سلم على الأهل", reply: "يوصل إن شاء الله", note: "And deliver it at home." },
              { say: "مبارك عليكم الشهر (a Ramadan diwaniya)", reply: "علينا وعليك", note: "Also علينا وعليكم. rj05 covers Ramadan in full." },
              { say: "تقبل الله (after the تراويح)", reply: "منا ومنكم", note: "The full form is تقبل الله منا ومنكم." },
            ],
          },
          caption: "Drill the farewell pairs until they are reflexes; they close every visit, office meeting and phone call.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "A leave-taking rebuilt",
          given: md`At a friend's family diwaniya, after 25 minutes, your phone shows a message and you need to go. What you did: stood up while your friend's uncle was in the middle of a story, waved to the room, said "يلا باي" to your friend, and when the host called after you "توه الناس!" you said "sorry, I have to go" from the doorway.`,
          steps: [
            { md: md`**The timing.** Standing in the middle of the uncle's story cut him off. Rebuilt: wait for the story to end (a minute or two), then stand.` },
            { md: md`**The host was skipped.** You said goodbye to your friend and waved to the room. Rebuilt: go to the host first: تامرون على شي يا بو فلان؟` },
            { md: md`**The insistence answered from the doorway, in English.** His توه الناس is a courtesy that expects a warm decline, face to face. Rebuilt: الله يخليك، والله ودي أقعد بس عندي شغلة ضرورية، مرة ثانية إن شاء الله.` },
            { md: md`**No hands, no farewell pair.** Rebuilt: shake the host's hand and the uncle's, and the others near you; في أمان الله, answered by في حفظ الله.` },
            { md: md`**The friend.** يلا باي is fine among friends outside, but here it is the only farewell you gave. Rebuilt: say it to him at the door after the host, if you like.` },
          ],
          result: md`Rebuilt: wait for the pause, stand, go to the host: تامرون على شي يا بو فلان؟ He says سلامتك، توه الناس! You say الله يسلمك، الله يخليك، عندي شغلة ضرورية، مرة ثانية إن شاء الله. Shake his hand and the uncle's, then the others nearby. في أمان الله. Thirty seconds longer than what you did, and the host remembers that you left well.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Leaving in real life, and Ramadan",
      blocks: [
        {
          kind: "md",
          md: md`### Ramadan diwaniyas

In Ramadan the diwaniya season peaks. Many families open their diwaniyas **every night after the تراويح prayers**, and men make the rounds of several in an evening: relatives, neighbours, colleagues, notable families. Some diwaniyas serve a late-night meal, the **غبقة**.

- **Short visits are normal** in Ramadan: enter, greet, coffee, a few minutes, leave properly. Doing five diwaniyas in a night with the full entrance and leave-taking at each is the skill.
- **The season's greeting** on entering: مبارك عليكم الشهر (reply علينا وعليك) or رمضان كريم (reply الله أكرم). rj05 covers these.
- **Your ministry colleagues' and director's diwaniyas** in Ramadan are an accepted way to visit people you would not otherwise visit at home. Go with a colleague the first time.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Slipping out** without taking leave of the host.
- **Leaving mid-story** or while an elder is talking to you.
- **Taking the insistence literally**, either sitting back down every time (and never leaving) or ignoring it. Decline it once or twice, warmly, with a reason.
- **Holding the incense burner too long**, or waving it about. A few seconds, then pass it on.
- **Shaking a tea glass** as if it were coffee. Say بس، الله يسلمك instead.
- **A promise you do not keep.** إن شاء الله ما نقطعكم means you come back.`,
        },
        {
          kind: "checklist",
          title: "Leaving well",
          items: [
            "I waited for a pause, not mid-story.",
            "I went to the host first: تامرون على شي؟",
            "I declined his insistence warmly, with a reason.",
            "I shook hands with the host and the elders (or the whole room if small).",
            "I gave and answered the farewell pair: في أمان الله / في حفظ الله.",
            "I will pass on any greetings sent to my family.",
          ],
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check with an older relative",
          md: md`- **ما يامر عليك ظالم** as a reply to تامرون على شي؟ is heard in parts of the Gulf; confirm whether your family uses it or simply says سلامتك.
- **The incense** as the signal to leave: strong in homes and after meals, weaker in open diwaniyas that run all evening. The name of the burner also varies (مبخرة, and other local words).
- **توه الناس** and similar insistence formulas vary in wording between families and generations.`,
        },
        {
          kind: "question",
          question: {
            id: "rj04-l04-p1",
            type: "short",
            prompt: md`It is Ramadan. You are at your director's (بو فهد) family diwaniya, which you entered twenty minutes ago with a colleague. You need to leave for your grandfather's diwaniya. The incense has not come round. بو فهد's older brother is telling a story. Write in Kuwaiti Arabic, with short English stage notes, how you leave: timing, the exchange with بو فهد (who will insist you stay and send greetings to your father), and the farewell.`,
            rubric: [
              "Waits for the story to end before standing (stage note).",
              "Goes to the host first and asks leave with تامرون على شي؟ or عن إذنكم, using his kunya.",
              "Answers سلامتك with الله يسلمك and declines the insistence warmly with a reason (for example the grandfather's diwaniya).",
              "Answers the greeting to his father with يوصل إن شاء الله.",
              "Shakes hands with the host and the elder brother at least, and closes with the farewell pair (في أمان الله / في حفظ الله).",
              "Optionally uses a Ramadan formula correctly (تقبل الله، مبارك عليكم الشهر); register is respectful, no English.",
            ],
            modelAnswer: md`(I wait until بو فهد's brother finishes his story, then stand and go to بو فهد.)
Me: تامرون على شي يا بو فهد؟
بو فهد: سلامتك! توه الناس، اقعد.
Me: الله يسلمك، الله يخليك. والله ودي أقعد، بس جدي ينتظرني بديوانيته، مرة ثانية إن شاء الله.
بو فهد: حياك الله أي وقت، وسلم على أبوك.
Me: الله يحييك، يوصل إن شاء الله. مبارك عليكم الشهر، وتقبل الله منا ومنكم.
(I shake his hand, then his brother's: في أمان الله يا بو فلان. Then those nearby.)
بو فهد: في أمان الله.
Me: في حفظ الله.`,
            explanation: md`A good answer mirrors the entrance: the host first, each formula with its pair, the insistence declined with a real reason, the elder honoured, and the farewell closed.`,
            concepts: ["rj04.leaving", "rj04.ramadan"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "rj01-l04", note: "The diwaniya as an institution and the logic of paired replies, from rj01." },
        { kind: "sources", refs: ["rj04-r3", "rj04-r6"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj04-l04-q1",
      type: "mcq",
      prompt: md`You are leaving and say **تامرون على شي؟** to the host. What does he usually reply?`,
      options: ["العفو", "سلامتك", "الله يحييك", "النور نورك"],
      answer: 1,
      explanation: md`سلامتك (only your safety). You answer الله يسلمك.`,
      concepts: ["rj04.leaving"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj04-l04-q2",
      type: "decision",
      prompt: md`You stand to leave. The host says **توه الناس! اقعد**. You genuinely must go. Best response?`,
      options: [
        { text: "الله يخليك، والله ودي أقعد بس عندي دوام بدري، مرة ثانية إن شاء الله.", score: 1, feedback: "Warm, with a reason and a promise. The insistence is courtesy, answered with courtesy." },
        { text: "Sit back down; refusing would be rude.", score: 0.3, feedback: "You may sit once if you can, but if you must go, a warm decline is expected and accepted." },
        { text: "Leave without answering.", score: 0, feedback: "His insistence needs a reply; silence turns courtesy into a snub." },
      ],
      explanation: md`Insisting is how the host honours you; declining warmly with a reason is how you honour him back.`,
      concepts: ["rj04.leaving"],
      difficulty: 1,
    },
    {
      id: "rj04-l04-q3",
      type: "mcq",
      prompt: md`What does **عقب العود ما في قعود** refer to?`,
      options: [
        "Playing the oud ends the music",
        "Once the incense (oud) has gone round, the sitting is ending",
        "The oldest man leaves first",
        "Do not sit on wooden benches",
      ],
      answer: 1,
      explanation: md`العود here is agarwood incense. In many homes and gatherings, its round signals the end of the visit.`,
      concepts: ["rj04.incense"],
      difficulty: 1,
    },
    {
      id: "rj04-l04-q4",
      type: "order",
      prompt: "Put the leave-taking in order.",
      items: [
        "Wait for a pause in the conversation",
        "Stand and go to the host",
        "Ask leave: تامرون على شي؟",
        "Decline his insistence warmly",
        "Shake hands with the host and the elders",
        "Exchange في أمان الله / في حفظ الله",
      ],
      explanation: md`Timing, host, the asking of leave and its insistence, the hands, then the farewell pair.`,
      concepts: ["rj04.leaving"],
      difficulty: 2,
    },
    {
      id: "rj04-l04-q5",
      type: "multi",
      prompt: "Which are correct? (Select all that apply.)",
      options: [
        "To decline more tea, say بس، الله يسلمك or hold your hand over the glass",
        "The incense burner should be kept for a minute or more to honour the host",
        "بأمان الله is answered with في حفظ الله",
        "In Ramadan many diwaniyas open every night after the تراويح",
        "مع السلامة is answered with النور نورك",
      ],
      answer: [0, 2, 3],
      explanation: md`A few seconds of incense, then pass it on. مع السلامة is answered with الله يسلمك.`,
      concepts: ["rj04.tea", "rj04.incense", "rj04.leaving", "rj04.ramadan"],
      difficulty: 2,
    },
    {
      id: "rj04-l04-q6",
      type: "decision",
      prompt: md`As you leave, the host says **سلم على أبوك**. What do you say, and do?`,
      options: [
        { text: "يوصل إن شاء الله, and tell your father at home that بو فلان sends his greetings.", score: 1, feedback: "The reply, and the delivery. Your father will reply with greetings back, and the tie is kept." },
        { text: "إن شاء الله, and forget it.", score: 0.4, feedback: "The reply is fine, but greetings are meant to be delivered." },
        { text: "مشكور.", score: 0.2, feedback: "Thanks is not the pair for a greeting sent to your family." },
      ],
      explanation: md`Greetings passed through you are small acts of صلة الرحم and friendship between families; deliver them.`,
      concepts: ["rj04.leaving"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "rj04-l04-f1", front: "تامرون على شي؟", back: "Said when leaving. Reply: سلامتك. Then you: الله يسلمك.", concepts: ["rj04.leaving"] },
    { id: "rj04-l04-f2", front: "توه الناس! اقعد", back: "الله يخليك، باچر عندي دوام بدري، مرة ثانية إن شاء الله.", concepts: ["rj04.leaving"] },
    { id: "rj04-l04-f3", front: "في أمان الله", back: "في أمان الله, or الله يحفظك", concepts: ["rj04.leaving"] },
    { id: "rj04-l04-f4", front: "بأمان الله", back: "في حفظ الله", concepts: ["rj04.leaving"] },
    { id: "rj04-l04-f5", front: "مع السلامة", back: "الله يسلمك", concepts: ["rj04.leaving"] },
    { id: "rj04-l04-f6", front: "سلم على الأهل", back: "يوصل إن شاء الله (and deliver it)", concepts: ["rj04.leaving"] },
    { id: "rj04-l04-f7", front: "عقب العود ما في قعود", back: "After the incense has gone round, the sitting is ending.", concepts: ["rj04.incense"] },
    { id: "rj04-l04-f8", front: "Receiving the incense", back: "Right hand, waft briefly to face and clothes, a few seconds, pass it on.", concepts: ["rj04.incense"] },
    { id: "rj04-l04-f9", front: "Declining more tea", back: "بس، الله يسلمك, or a hand over the glass. The shake is for coffee.", concepts: ["rj04.tea"] },
    { id: "rj04-l04-f10", front: "Ramadan diwaniyas", back: "Open nightly after the تراويح; short visits to several; مبارك عليكم الشهر / علينا وعليك.", concepts: ["rj04.ramadan"] },
  ],
};

export default lesson;
