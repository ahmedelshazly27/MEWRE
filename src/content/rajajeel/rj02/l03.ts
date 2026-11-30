import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj02-l03",
  title: "The body of the greeting: handshake, cheek, nose, head, and greeting women",
  summary:
    "The words come with a gesture: a handshake for everyone, cheek kisses for close men, the nose greeting in some families, a kiss on the head for the elders you honour. Learn who does what, why custom varies between families and backgrounds, the rule of following the other man's lead, and how to greet women relatives, women colleagues and mixed groups with care.",
  minutes: 35,
  objectives: [
    "You can choose the right physical greeting for a peer, a close friend, an elder and a senior relative.",
    "You can follow the other man's lead on cheek and nose greetings without awkwardness.",
    "You can greet a woman relative, a woman colleague and a mixed group correctly, including when not to offer a hand.",
    "You can explain why these gestures vary between families, and what to do when unsure.",
  ],
  concepts: [
    { id: "rj02.handshake", name: "The handshake", description: "Stand, right hand, face him, a steady grip held a moment, with the greeting said at the same time. The universal greeting between men; a hand on the chest can follow or replace it.", competency: "rj-greetings", related: ["rj02.kisses", "rj02.follow-lead"] },
    { id: "rj02.kisses", name: "Cheek, nose and head", description: "Cheek kisses between male relatives and close friends; the nose greeting (الخشم) in some families, more common among those of tribal background; kissing the head (حب الراس) of parents, grandparents and senior elders as a sign of honour.", competency: "rj-greetings", related: ["rj02.handshake", "rj02.follow-lead"] },
    { id: "rj02.follow-lead", name: "Follow the other man's lead", description: "Where physical greetings vary, let the other man (especially the elder) set the form: if he leans in, kiss; if he offers the nose, return it; never initiate a form he may not use.", competency: "rj-greetings", related: ["rj02.kisses"] },
    { id: "rj02.greeting-women", name: "Greeting women with care", description: "With mahram women relatives, follow the family's custom. With women outside the family, greet in words, do not offer a hand first, and if she offers hers, respond as your own practice allows; a hand on the chest is a courteous alternative.", competency: "rj-greetings", related: ["rj02.handshake", "rj02.gender-number"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Who does what, and why it varies",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Most awkward moments in a Kuwaiti greeting are physical, not verbal: a nose offered and missed, a cheek kiss you did not expect, a hand held out to a woman who does not shake hands, an uncle whose head you should have kissed. Years in the Netherlands trained your body for a single handshake. Here the gesture tells the room how close you are and how much you honour someone, so it is worth getting right.`,
        },
        {
          kind: "md",
          md: md`### The gestures, from most common to most marked

| Gesture | Between whom | How | Value |
|---|---|---|---|
| **Handshake** (مصافحة) | All men, every time | Stand. Right hand. Face him and look at him. A steady grip, held a moment longer than in Europe; say the greeting as you shake | احترام |
| **Hand on the chest** | After a handshake, or instead of one | Right hand flat on the chest, a slight nod | Sincerity; also a polite alternative where you do not shake hands |
| **Cheek kisses** | Male relatives and close friends, especially after an absence or on occasions | Cheek to cheek, usually starting on the right; the number varies | Closeness |
| **Nose greeting** (الخشم) | Some families and between some men, more common among those of tribal (بدو) background and across the wider Gulf | Nose touched to nose, or to the other man's nose and forehead area, often with a handshake | Honour between men; respect to an elder |
| **Kiss on the head** (حب الراس) | To your father, mother, grandparents, senior uncles, elders you honour | Lean down and kiss the top or front of the head | احترام الكبير; also used to apologise or make peace |
| **Kiss on the hand** | Some families: to the father, mother, grandparents | Kiss the back of the hand; many elders pull it away out of modesty | Deep respect |

### Why it varies

These gestures are custom, not rule. They vary by **family**, by **background** (families of urban حضر background and of tribal بدو background have somewhat different habits, and both are Kuwaiti), by **generation** (younger men in offices often keep to the handshake), and by **closeness**. Two well-raised Kuwaitis can greet differently and both be right.

So the one rule that never fails is: **follow the other man's lead**, especially an elder's. If he leans in, kiss. If he brings his nose forward, return it. If he stays at a handshake, so do you. Your job is to read the offer and accept it, not to impose a form.

### Greeting women

| Who | What to do | Note |
|---|---|---|
| Your mother, grandmothers, aunts, sisters (mahram) | As your family does: a kiss on the head or hand for your mother and grandmother, cheek kisses for aunts and sisters in many families | Ask yourself what your family does, and do it every time |
| Female cousins and in-laws (not mahram) | Words only, unless your family clearly does otherwise: هلا فلانة، شلونج؟ | Families differ a great deal here; follow your parents' lead |
| A woman colleague at the ministry | Words and her title: صباح الخير أستاذة، السلام عليكم دكتورة | Do not offer your hand first |
| A woman who offers her hand | Respond as your practice allows. If you do not shake hands with women, place your right hand on your chest, smile, and say the greeting | Many Kuwaiti men and women do not shake hands across genders; many in business do. Neither should embarrass the other |
| A mixed group | Greet the whole group in words; shake hands with the men who offer | Do not skip the women in the verbal greeting |

Behind this is **الحشمة**: modesty and propriety. A man who greets women correctly is careful with his eyes, his hands and his words, without becoming cold. Being correct and warm at once is the skill.`,
        },
        {
          kind: "matrix",
          title: "Choosing the gesture",
          xAxis: ["Not close", "Close"],
          yAxis: ["Peer or younger", "Elder or senior"],
          cells: [
            { label: "Handshake, hand on chest; head kiss only if family or deeply honoured", detail: "An elder you know less: a respectful handshake, eyes down a little, both words and posture. If he offers the nose, return it." },
            { label: "Head kiss, or as the family does", detail: "Father, grandfather, senior uncles: حب الراس. Some families add the hand or the nose." },
            { label: "Handshake", detail: "Colleagues, acquaintances, men you meet in a diwaniya: a firm handshake with the greeting." },
            { label: "Handshake and cheek kisses", detail: "Brothers, cousins, close friends, especially after an absence or at an occasion." },
          ],
          caption: "A starting point. The other man's lead always overrides the grid.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Details to confirm with an older relative",
          md: md`- **How many cheek kisses, and which side first.** Two, three or more, and repeated kisses on one cheek after a long absence, all occur. Ask your father what your family does; otherwise follow the other man.
- **The nose greeting in your family.** Whether your father and uncles use الخشم, with whom, and whether they expect it from you with certain elders. Do not start it with someone who does not offer it.
- **Kissing the hand.** Which elders in your family expect it (some only for parents and grandparents).
- **Female cousins and in-laws.** How your family greets them, which varies a great deal from one house to the next.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drill: words with the gesture",
      blocks: [
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Greeting with the body: words to go with each gesture",
            pairs: [
              { say: "هلا والله (a friend leans in for cheek kisses)", reply: "هلا والله فيك، شلونك؟", note: "Kiss as he leads. Words and kisses together." },
              { say: "هلا يبه", reply: "(kiss his head) هلا بك، عساك بخير", note: "Your father greets you. Many Kuwaiti parents call their children يبه or يمه, the same word the child uses for them. Kiss his head." },
              { say: "حياك الله (an elder offers the nose)", reply: "(return the nose greeting) الله يحييك يا عمي", note: "Return it if offered. Never initiate it." },
              { say: "حياك الله (an elder who stays at the handshake)", reply: "الله يحييك يا عمي، شلونك؟", note: "He set the form: handshake only." },
              { say: "هلا يمه", reply: "(kiss her head or hand) هلا فيج، شلونج؟ عساج بخير", note: "Your mother greets you with يمه. Kiss her head, or her hand if your family does." },
              { say: "حياك الله (your aunt welcomes you)", reply: "الله يحييج، شلونج؟ عساج بخير", note: "Your reply to a woman takes ـج." },
              { say: "صباح الخير (a woman colleague)", reply: "صباح النور أستاذة", note: "Words and title. Do not offer a hand first." },
              { say: "(a woman offers her hand; you do not shake hands with women)", reply: "(hand on chest, smile) هلا، حياج الله", note: "Courteous, not cold. Do not apologise at length." },
              { say: "السلام عليكم (a mixed group as you arrive)", reply: "وعليكم السلام ورحمة الله", note: "You arrived: you should have said it first. Then greet the whole group in words." },
              { say: "هلا والله (a colleague your age, at work)", reply: "هلا فيك، شلونك؟", note: "Handshake. Cheek kisses at work only if that is how you two always greet." },
            ],
          },
          caption: "Say the words while doing the gesture, slowly at first. The awkwardness is in the timing, not the words.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one arrival apart: Eid morning at your grandmother's",
          given: md`Eid morning. You walk into your grandmother's house. In the main room: your grandmother, your father, your paternal uncle, an older man of tribal background who is a family friend, two male cousins, and an aunt by marriage (your uncle's wife). Eid phrases themselves are in rj05; here, the greetings.`,
          steps: [
            { md: md`**Room first.** السلام عليكم, clearly, from the door.` },
            { md: md`**Grandmother first.** The eldest and the head of the house. Kiss her head (and her hand, if your family does): هلا يمه، شلونج؟ عساج بخير (using the word your family uses for grandmother).` },
            { md: md`**Your father and uncle.** Kiss your father's head as usual; with your uncle, as your family does (head kiss or cheek kisses).` },
            { md: md`**The family friend.** Handshake, and watch: he leans forward with his nose. Return the nose greeting: الله يحييك يا عمي، شلونك؟ Had he stayed at the handshake, you would have too.` },
            { md: md`**Cousins.** Handshake and cheek kisses: هلا والله، شلونكم؟` },
            { md: md`**Your uncle's wife.** Not a blood relative: words only unless your family clearly does otherwise. هلا خالتي، حياج الله، شلونج؟ Do not offer a hand first.` },
          ],
          result: md`Six people, four different gestures, one principle: honour by age and closeness, follow each person's lead, and keep the words going with every gesture. The grandmother first because she is the eldest and the head of the house; the women addressed by name and with the ـج ending.`,
        },
        { kind: "scenario", scenario: "rj02-s1" },
      ],
    },
    {
      layer: "field",
      title: "In real life: the office, the wedding line, the hospital",
      blocks: [
        {
          kind: "md",
          md: md`### Gesture by setting

| Setting | What is usual | Watch for |
|---|---|---|
| Ministry, colleagues | Handshake with men; words and title with women | Senior officials: stand, wait for his hand, hand on chest |
| Ministry, a senior you know well | Handshake; some older seniors greet younger men with cheek kisses | Let him lead |
| Wedding receiving line (men's side) | Handshake with each man in the line; cheek kisses with the groom and his close family if you are close | Keep it brief; the line is long |
| Diwaniya | Handshake round the room; cheek kisses with close friends; head kiss for your own elders | Do not hold up the room with long embraces |
| Hospital visit | A gentle handshake or a head kiss for an elder in bed, without pressing on him | Words matter more than gesture here (rj05) |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Sitting while shaking hands.** Stand for every handshake with someone arriving, unless you are ill or very old.
- **The left hand.** Always the right. If your right hand is full (a cup, a phone), free it first.
- **The limp or the crushing grip.** A steady grip, held a moment. Not the brief Dutch pump, not a test of strength.
- **Initiating a nose greeting** with someone who does not use it. It puts him on the spot.
- **Offering your hand to a woman first.** Let her lead. If she does not offer, a verbal greeting and a nod are complete.
- **Ignoring the women in a mixed group** because you are unsure. Greet everyone in words; that is always correct.
- **Forgetting to kiss your grandfather's head** because you are in a hurry. People notice the omission more than the act.`,
        },
        {
          kind: "checklist",
          title: "Before your next family gathering",
          items: [
            "I have asked my father which elders I should greet with a head kiss.",
            "I know whether my family uses the nose greeting, and with whom.",
            "I know how my family greets female cousins and in-laws.",
            "I will stand for every greeting and use my right hand.",
            "I will follow each elder's lead on the gesture.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj02-l03-p1",
            type: "short",
            prompt: md`You arrive at a ministry workshop. In the room: the department director (a man in his fifties you have met twice), two male engineers your age, and a female engineer you work with on one project. The director stands to greet you. Write what you do and say with each of them, in order, and explain each choice in one line.`,
            rubric: [
              "Greets the room first with السلام عليكم on entering.",
              "Greets the director first (most senior): goes to him, handshake with the right hand, a respectful address (for example his title or kunya), lets him lead on any further gesture.",
              "Greets the two peers with a handshake and a short phrase (هلا، صباح الخير، شلونكم).",
              "Greets the female colleague in words with her title (for example صباح الخير مهندسة), does not offer a hand first, and knows how he will respond if she offers hers.",
              "Each choice is explained with the value or rule behind it (seniority first, follow the lead, الحشمة).",
            ],
            modelAnswer: md`1. At the door, to the room: السلام عليكم. (The arriving person greets first.)
2. To the director, first: I go to him, shake his hand with my right hand, and say صباح الخير يا بو فلان، شلونك؟ I stay at a handshake unless he leans in. (Seniority first; he sets the gesture.)
3. To the two engineers: a handshake each, هلا، صباح الخير، شلونكم؟ (Peers: a handshake is enough at work.)
4. To my female colleague: صباح الخير مهندسة، شلونج؟ with a nod. If she offers her hand, I respond as my practice allows; if I do not shake hands with women, I put my right hand on my chest and smile. (الحشمة: courteous and warm, without assuming.)`,
            explanation: md`Room, senior, peers, then everyone else in words. The director's lead decides whether it stays a handshake. With the female colleague the greeting is complete in words and title; neither side should be put on the spot.`,
            concepts: ["rj02.handshake", "rj02.follow-lead", "rj02.greeting-women"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj02-r2", "rj02-r6"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "rj02-s1",
      title: "A family engagement gathering",
      context: md`Your cousin's engagement gathering at your uncle's house. Men are in the main majlis; some women relatives pass through the hall. You arrive alone.`,
      start: "a",
      concepts: ["rj02.handshake", "rj02.kisses", "rj02.follow-lead", "rj02.greeting-women"],
      nodes: {
        a: {
          md: md`In the hall you meet your uncle's wife, who is not a blood relative. She says: هلا والله، حياك الله.`,
          choices: [
            { text: "Reply هلا بج، الله يحييج، شلونج خالتي؟ and keep your hands at your sides unless she offers hers.", score: 10, feedback: "Warm words, correct ending, no assumption about a handshake.", next: "b" },
            { text: "Hold out your hand and say هلا خالتي.", score: 4, feedback: "Offering your hand first may put her in an awkward position. Let her lead.", next: "b" },
            { text: "Nod and walk past to the majlis.", score: 1, feedback: "She welcomed you. Every welcome gets its reply.", next: "b" },
          ],
        },
        b: {
          md: md`In the majlis, an elderly man you have met once, of tribal background, stands and takes your hand. He leans his face towards yours.`,
          choices: [
            { text: "Follow his lead: return the nose greeting he is offering, with الله يحييك يا عمي، شلونك؟", score: 10, feedback: "You read the offer and accepted it. Following the elder is the rule.", next: "c" },
            { text: "Pull back slightly and keep shaking his hand.", score: 3, feedback: "Refusing an offered greeting can feel like a rebuff. Accept it.", next: "c" },
            { text: "Kiss his head.", score: 6, feedback: "Respectful, and not wrong, but he offered a specific greeting; returning it is better.", next: "c" },
          ],
        },
        c: {
          md: md`Your cousin, the groom-to-be, comes over. You are close; you have not seen him for two months.`,
          choices: [
            { text: "Handshake and cheek kisses: هلا والله بالمعرس! مبروك، شلونك؟", score: 10, feedback: "Close peer, occasion, absence: cheek kisses fit. (مبروك and its replies are in rj05.)", next: "d" },
            { text: "A quick handshake and هلا.", score: 5, feedback: "Correct but cool for a close cousin on his occasion.", next: "d" },
          ],
        },
        d: {
          md: md`Your grandfather enters the majlis. Everyone stands.`,
          choices: [
            { text: "Stand, go to him when he has been greeted by those nearer, and kiss his head: هلا يبه، عساك بخير.", score: 10, feedback: "Standing, waiting your turn, and the head kiss your family uses. (Use the word your family uses for grandfather.)" },
            { text: "Stand and wave from your place.", score: 3, feedback: "Standing is right, but your own grandfather expects you to come and greet him properly." },
            { text: "Push through to reach him first.", score: 5, feedback: "Eager, but crossing in front of others is clumsy. Wait your turn in the room's order." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "rj02-l03-q1",
      type: "decision",
      prompt: md`An older man of tribal background whom you hardly know shakes your hand and brings his nose towards you. What do you do?`,
      options: [
        { text: "Return the nose greeting he is offering.", score: 1, feedback: "He offered it; accepting is respect." },
        { text: "Keep to the handshake; you do not use the nose greeting.", score: 0.3, feedback: "Refusing an offered greeting can read as a rebuff." },
        { text: "Kiss both cheeks instead.", score: 0.4, feedback: "Not the greeting he offered. Follow his form." },
      ],
      explanation: md`Physical greetings vary by family and background. The rule is to follow the other man's lead, especially an elder's.`,
      concepts: ["rj02.follow-lead", "rj02.kisses"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj02-l03-q2",
      type: "mcq",
      prompt: md`What does حب الراس express when you do it to your grandfather?`,
      options: ["Closeness between equals", "Honour and respect for an elder (احترام الكبير)", "A formal business greeting", "Congratulations"],
      answer: 1,
      explanation: md`Kissing the head honours the elder. It is also used to apologise or make peace.`,
      concepts: ["rj02.kisses"],
      difficulty: 1,
    },
    {
      id: "rj02-l03-q3",
      type: "multi",
      prompt: "A female colleague at the ministry. Which of these are correct? (Select all that apply.)",
      options: [
        "Greet her in words with her title: صباح الخير أستاذة",
        "Offer your hand first, as you would with a man",
        "If she offers her hand and you do not shake hands with women, put your right hand on your chest and smile",
        "Use endearments like يالغالية to sound warm",
      ],
      answer: [0, 2],
      explanation: md`Words and title, let her lead on the handshake, and a hand on the chest is a courteous alternative. Endearments are out of place with a colleague.`,
      concepts: ["rj02.greeting-women"],
      difficulty: 1,
    },
    {
      id: "rj02-l03-q4",
      type: "mcq",
      prompt: md`Why do two well-raised Kuwaiti men sometimes greet the same elder differently (one kisses his head, the other offers the nose)?`,
      options: [
        "One of them is wrong",
        "Physical greetings vary by family, background (حضر and بدو), generation and closeness",
        "The nose greeting is only for foreigners",
        "The head kiss is only used at weddings",
      ],
      answer: 1,
      explanation: md`These gestures are custom, not rule. Both can be right; the safe practice is to follow your family and the other man's lead.`,
      concepts: ["rj02.kisses", "rj02.follow-lead"],
      difficulty: 1,
    },
    {
      id: "rj02-l03-q5",
      type: "order",
      prompt: "Order a correct handshake greeting with a man arriving at the diwaniya.",
      items: ["Stand up", "Free your right hand", "Face him and take his hand", "Say the greeting as you shake: حياك الله", "Hand on chest as you let go (optional)"],
      explanation: md`Standing comes first; then the right hand; the words go with the handshake, not after it.`,
      concepts: ["rj02.handshake"],
      difficulty: 1,
    },
    {
      id: "rj02-l03-q6",
      type: "decision",
      prompt: md`You arrive at a mixed family gathering. Your female cousins (not mahram) are standing with your aunts near the door. Your family's custom with cousins is a verbal greeting. Best approach?`,
      options: [
        { text: "Greet the whole group in words, greet your aunts as your family does, and greet your cousins by name in words.", score: 1, feedback: "Everyone greeted, each in the family's form." },
        { text: "Walk past quickly to the men to avoid any awkwardness.", score: 0.1, feedback: "Skipping the women's greeting reads as rude." },
        { text: "Shake hands with everyone to be safe.", score: 0.3, feedback: "Not your family's custom, and it may put your cousins in an awkward position." },
      ],
      explanation: md`A verbal greeting to everyone is always correct. The physical form follows the family's custom for each relationship.`,
      concepts: ["rj02.greeting-women"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj02-l03-f1", front: "The handshake, Kuwaiti style", back: "Stand, right hand, face him, steady grip held a moment, greeting said as you shake.", concepts: ["rj02.handshake"] },
    { id: "rj02-l03-f2", front: "Hand on the chest", back: "After a handshake for sincerity, or instead of one (for example with a woman who offers her hand).", concepts: ["rj02.handshake", "rj02.greeting-women"] },
    { id: "rj02-l03-f3", front: "حب الراس", back: "Kissing the head: honour to parents, grandparents and senior elders; also to make peace.", concepts: ["rj02.kisses"] },
    { id: "rj02-l03-f4", front: "الخشم", back: "The nose greeting: some families, more among those of tribal background. Return it if offered; never initiate.", concepts: ["rj02.kisses", "rj02.follow-lead"] },
    { id: "rj02-l03-f5", front: "Cheek kisses: with whom?", back: "Male relatives and close friends, especially after an absence or at an occasion. Number varies: follow him.", concepts: ["rj02.kisses"] },
    { id: "rj02-l03-f6", front: "The rule when gestures vary", back: "Follow the other man's lead, especially an elder's.", concepts: ["rj02.follow-lead"] },
    { id: "rj02-l03-f7", front: "A woman colleague", back: "Words and title (صباح الخير أستاذة). Do not offer your hand first.", concepts: ["rj02.greeting-women"] },
    { id: "rj02-l03-f8", front: "A mixed group", back: "Greet everyone in words; shake hands with the men who offer.", concepts: ["rj02.greeting-women"] },
    { id: "rj02-l03-f9", front: "Which hand?", back: "Always the right. Free it first if it is holding something.", concepts: ["rj02.handshake"] },
  ],
};

export default lesson;
