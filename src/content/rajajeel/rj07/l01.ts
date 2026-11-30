import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "rj07-l01",
  title: "Elders: how to address them and the acts of respect",
  summary:
    "How to address an older man who is or is not a relative (يا عمي، يا خالي، the kunya, يبه in the family), the physical acts that show respect (standing, kissing the head, serving first, walking behind, answering with لبيه), the blessings elders give you and how to answer each one, and how to handle the moments where families differ.",
  minutes: 40,
  objectives: [
    "You can choose the right word to address an older man: relative, family friend or stranger.",
    "You can perform the acts of respect for an elder in the right order, and know which ones vary by family.",
    "You can answer the blessings and questions elders typically give a younger man, out loud and without hesitation.",
    "You can host your father's older friend at home from the door to his car.",
  ],
  concepts: [
    { id: "rj07.elder-address", name: "Addressing elders", description: "The kinship word for relatives (عمي، خالي، يبه, the family's word for a grandfather), يا عمي for an older man who is not a relative, the kunya once you know it, and يا الوالد for a much older man in some circles.", competency: "rj-respect", related: ["rj07.elder-acts", "rj01.kunya"] },
    { id: "rj07.elder-acts", name: "The acts of respect for elders", description: "Standing, letting him pass and sit first, kissing his head where the family does, serving him first, not raising your voice or smoking before him, answering when called, and seeing him off to his car.", competency: "rj-respect", related: ["rj07.elder-address", "rj07.elder-blessings"] },
    { id: "rj07.elder-blessings", name: "Elders' blessings and their replies", description: "Elders thank and bless constantly (الله يرضى عليك، يزاك الله خير، عساك على القوة، الله يحفظك). Each gets its reply, usually with يا عمي added.", competency: "rj-respect", related: ["rj07.elder-acts"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why rank by age comes first, and how to address an elder",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your father's friends, your uncles and the old men of the diwaniya are the people who tell others what kind of man you are. They do not judge your degree; they judge whether you stood, whether you answered لبيه when called, and whether you saw them to the car. You are at the age where these men are deciding whether you are one of the serious young men of the family. A few fixed words and acts decide it.`,
        },
        {
          kind: "md",
          md: md`### The principle: age is the first rank

In the Kuwaiti code, **age outranks almost everything** in a social setting: wealth, job title and education come after it. A director of 35 still stands for a retired man of 70 in a diwaniya. The religious grounding is explicit: the hadith «ليس منا من لم يرحم صغيرنا ويوقر كبيرنا» (al-Tirmidhi, with several wordings) and «إن من إجلال الله إكرام ذي الشيبة المسلم» (Abu Dawud). The social logic is just as strong: elders hold the family's memory, settle its disputes and vouch for its young men.

So the rule for this module is simple. **In social settings, age sets the order; at work, rank sets the order, and age still softens how you speak.** Lessons 2 to 4 cover rank. This lesson covers age.

### How to address an older man

| Who he is | What you call him | Note |
|---|---|---|
| Your father | يبه | The usual Kuwaiti form; some families say يبا or بابا |
| Your paternal uncle | عمي، يا عمي | Also with his name: عمي فلان |
| Your maternal uncle | خالي، يا خالي | |
| Your grandfather | The word your family uses | Many Kuwaiti families say يدي (the Kuwaiti pronunciation of جدي); others use different words. Follow your family |
| Your father's friend | His kunya (يا بو فلان) or يا عمي | The kunya is warmer once you know it |
| An older man you do not know | يا عمي | The safe default across Kuwait and the Gulf |
| A much older man you do not know | يا عمي, or يا الوالد | يا الوالد is heard widely in the Gulf for an old man |
| An older woman you do not know (where you must address her) | يا خالة | Keep it brief and respectful |

**يا عمي for a stranger** does not mean he is your uncle. It is a respectful kinship word that places him above you in age. In the same way, an older man will call you **يا ولدي** (my son) or simply by your name.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Where usage varies: confirm with an older relative",
          md: md`- **يا خالي for a non-relative.** Some people address an older stranger as يا خال or يا خالي rather than يا عمي. يا عمي is the more common and safer choice; ask your father whether your family uses both.
- **يبه beyond the father.** In some families grandchildren raised in their grandfather's house call him يبه too, and fathers and elders often call a child يبه back affectionately (the word for father used towards the child). Use it only where your family does.
- **Words for grandparents** differ a lot between families. There is no single correct Kuwaiti word: use your family's.
- **Age gap.** With a man only ten or so years older than you, يا عمي can sound as if you are calling him old. With men in their thirties and forties, his kunya, his name with أخوي, or a title at work is often better. Watch how men your age address him.`,
        },
        {
          kind: "md",
          md: md`### The acts of respect

| Act | What to do | Why |
|---|---|---|
| Stand | Stand when he enters; sit after he sits | The room makes space for him |
| Let him go first | Through doors, into the lift, into the car (offer him the front seat), to the food | Precedence is the visible form of rank |
| Walk with him, not ahead of him | Stay at his side or slightly behind; slow down to his pace | Walking ahead says your time matters more |
| Greet him with a kiss on the head (حب الراس) | For your father, grandfather, uncles and close elders, as your family does | Kissing the head is the gesture of honour towards an elder in Kuwait |
| Serve him first | Coffee, water, food; fill his cup; bring what he needs before he asks | الكرم and احترام الكبير together |
| Let him start eating | Do not start until he has | He opens the meal |
| Lower your voice | Do not argue loudly or contradict him in front of others | His standing in the room is protected |
| No smoking in front of him | Step outside or wait, unless he clearly does not mind | Widely observed as a mark of respect |
| Answer when called | لبيه or نعم, and go to him | Making an elder wait for an answer is rude |
| See him off | Walk him to the door or to his car; open the car door if he is frail | The host's duty does not end at the majlis door |

The **nose greeting** (الخشم) is used in some families, especially of tribal (بدو) background, between men and towards elders. Do not initiate it with someone who has not offered it; follow his lead. Kissing an elder's hand is practised in some families towards a parent or grandparent; elsewhere it is rare. When in doubt, a handshake with a slight bow of the head, then follow what he does, is never wrong.`,
        },
        {
          kind: "matrix",
          title: "Which address to use",
          xAxis: ["You know him only a little", "You know him well"],
          yAxis: ["Close to your age", "Much older"],
          cells: [
            { label: "يا عمي, or يا الوالد if very old", detail: "Safe and respectful until you learn his kunya" },
            { label: "The kinship word or his kunya", detail: "عمي، خالي، يا بو فلان: warmth plus respect" },
            { label: "His name, or a title at work", detail: "Avoid يا عمي if he is only a little older" },
            { label: "His kunya or his name", detail: "With close peers, first names are fine" },
          ],
          caption: "Rows: age gap. Columns: how well you know him. Top row is the elder; bottom row is near your age.",
        },
        { kind: "xref", to: "rj01-l03", note: "How the kunya is formed and when to switch to it: covered in rj01 lesson 3." },
      ],
    },
    {
      layer: "applied",
      title: "Drill: what elders say to you and what you say back",
      blocks: [
        {
          kind: "md",
          md: md`Elders bless and thank all the time, and they ask questions that place you in your family. Every one of these needs a fast, warm reply. Adding **يا عمي** (or his kunya) to the reply is what makes it sound respectful rather than merely correct.

| When | They say | You reply | Note |
|---|---|---|---|
| An elder calls your name | يا فلان! | لبيه | Or نعم. Never هاه or شنو. Then go to him |
| You served him coffee or helped | الله يرضى عليك | الله يخليك يا عمي | آمين first is also fine |
| He thanks you | يزاك الله خير | وإياك يا عمي | يزاك is the Kuwaiti pronunciation of جزاك |
| You did some work for him | عساك على القوة | الله يقويك | A Gulf blessing after effort |
| You helped him | يعطيك العافية | الله يعافيك | The most common pair of all |
| He asks after you | شلونك يا ولدي؟ | بخير الحمد لله، الله يسلمك. إنت شلونك يا عمي؟ | Always return the question |
| He asks whose son you are | ولد منو إنت؟ | أنا فلان، ولد فلان الفلاني | Give your father's name and the family name |
| He sends greetings to your father | سلم لي على أبوك | يوصل إن شاء الله | Then actually pass it on |
| He tells you to sit as you stand | اقعد، اقعد | تفضل يا عمي | Stay standing until he sits |`,
        },
        {
          kind: "widget",
          widget: "phrase-drill",
          props: {
            title: "Elders: blessings, questions and replies",
            pairs: [
              { say: "يا فلان! (an elder calls you)", reply: "لبيه", note: "Or نعم. Answer at once and go to him." },
              { say: "الله يرضى عليك", reply: "الله يخليك يا عمي", note: "Said after you serve or help him. آمين، الله يخليك is also natural." },
              { say: "يزاك الله خير", reply: "وإياك يا عمي", note: "The reply to جزاك الله خير in any pronunciation is وإياك." },
              { say: "عساك على القوة", reply: "الله يقويك", note: "Said to someone who has been working or carrying something." },
              { say: "يعطيك العافية", reply: "الله يعافيك", note: "Add يا عمي or his kunya with an elder." },
              { say: "شلونك يا ولدي؟", reply: "بخير الحمد لله، الله يسلمك. إنت شلونك يا عمي؟", note: "Answer, then return the question." },
              { say: "شلون الوالد؟", reply: "بخير الحمد لله، يسلم عليك", note: "The expected form, even if your father did not literally send a greeting." },
              { say: "ولد منو إنت؟", reply: "أنا فلان، ولد فلان الفلاني", note: "Elders place you by your father and family. Say both." },
              { say: "سلم لي على أبوك", reply: "يوصل إن شاء الله", note: "And tell your father that evening: فلان يسلم عليك." },
              { say: "اقعد، اقعد", reply: "تفضل يا عمي", note: "Courtesy, not an order. Stay standing until he has sat down." },
            ],
          },
          caption: "Say every reply out loud with يا عمي at the end, then again with a kunya (يا بو محمد).",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking one visit apart: your father's old friend arrives when your father is out",
          given: md`It is about 7 pm. The doorbell rings. It is بو خالد, a friend of your father's for thirty years, in his seventies. Your father has gone to the mosque and will be back in about twenty minutes.`,
          steps: [
            { md: md`**At the door.** Open it yourself, do not shout from inside. Greet first: السلام عليكم، هلا والله يا عمي، حياك الله. Kiss his head if that is how your family greets him; otherwise a warm handshake.` },
            { md: md`**Tell him where your father is, and invite him in.** الوالد في المسجد، دقايق ويوصل. تفضل يا عمي. He may say he will come back later. Insist once: تفضل، ما يصير ترجع. If he insists on leaving, accept and walk him to the car.` },
            { md: md`**Let him go first.** Hold the door, let him walk ahead into the majlis, and show him to the best seat (the صدر).` },
            { md: md`**Serve him.** Coffee or tea and water at once, without asking whether he wants it: serving is the default. Pour, hand it with your right hand, stand while he takes it.` },
            { md: md`**Sit and talk, lower than him.** Take a seat below him, not at his side unless he waves you there. He asks شلونك يا ولدي؟ شلون الشغل؟ Answer briefly and return the question. Let him lead the conversation.` },
            { md: md`**Message your father.** Discreetly, a short message: بو خالد عندنا في الديوانية. Do not leave him alone for long.` },
            { md: md`**When your father arrives,** stand. Your father takes over as host; you keep serving.` },
            { md: md`**When he leaves,** walk with him to the car with your father. He says الله يرضى عليك. You reply الله يخليك يا عمي، في أمان الله.` },
          ],
          result: md`What he will tell your father: the boy opened the door himself, made me sit, served me and walked me to the car. That one sentence, repeated in his diwaniya, is your reputation.`,
        },
      ],
    },
    {
      layer: "field",
      title: "In real life: the places where respect for elders is tested",
      blocks: [
        {
          kind: "md",
          md: md`### Everyday settings

| Setting | What to do |
|---|---|
| The car | Offer the front seat to the elder; drive gently; let him choose the air conditioning and the radio |
| The lift or a doorway | He goes first; hold the door |
| A buffet or a family lunch | Bring his plate or wait until he has served himself; do not start before him |
| The mosque | Make space for him in the row; help him with his shoes if he is frail |
| A hospital visit | Stand when an elder visitor arrives; give him your chair |
| The ministry | An older employee of lower grade still gets يا عمي or his kunya and your respect; his age counts even if your post is higher |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Answering an elder's call with هاه or شنو.** It sounds careless. لبيه or نعم, and go to him.
- **Calling a man of 40 يا عمي.** He may feel you have called him old. Watch what his peers call him.
- **Guessing a kunya.** A wrong kunya is worse than يا عمي.
- **Starting a nose greeting he did not offer.** Let him lead; a handshake is always correct.
- **Smoking or vaping in front of him.** Even outside, step away from where he sits.
- **Leaving an elder alone in the majlis.** If you must step out, say عن إذنك يا عمي and come back quickly.
- **Contradicting him in front of others.** If he has a fact wrong and it matters, raise it gently and privately later (lesson 4).`,
        },
        {
          kind: "checklist",
          title: "With any elder, every time",
          items: [
            "I greeted him first and stood.",
            "I used يا عمي, his kunya or the family word, never his bare first name.",
            "I let him go first and gave him the better seat.",
            "I served him before myself.",
            "I answered every blessing with its reply.",
            "I kept my voice below his and did not interrupt.",
            "I saw him off to the door or the car.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "rj07-l01-p1",
            type: "short",
            prompt: md`Your grandfather's old friend, an elderly man you have met only twice, comes to your uncle's house on the second day of Eid. You are the only young man at the door when he arrives; your uncle is inside. Write, in order, what you do and the exact words you say from the moment he gets out of his car until he is seated with coffee. Mark each Arabic line with who says it, and note one point where you would follow the family's custom.`,
            rubric: [
              "Goes out to meet him at the car or the door, greets first, and uses يا عمي (or his kunya if known), not his first name.",
              "Gives an Eid greeting appropriate to the day (for example عساكم من عواده or عيدكم مبارك) and the correct reply to his.",
              "Lets him go first, holds the door, takes him to the صدر or the best seat, and calls or informs the host.",
              "Serves him coffee with the right hand before anyone younger, standing as he takes it.",
              "Answers his questions (شلونك؟ ولد منو إنت؟) correctly and returns the asking-after.",
              "Notes a point of family custom (kissing his head or not, nose greeting only if he offers) instead of presenting one way as universal.",
            ],
            modelAnswer: md`1. I walk to his car as he arrives. Me: السلام عليكم، هلا والله يا عمي، حياك الله. He: وعليكم السلام، هلا يا ولدي.
2. Me: عساكم من عواده يا عمي. He: وإنت من عواده.
3. I shake his hand; I kiss his head only if that is how my family greets my grandfather's friends, and I do not start a nose greeting unless he does.
4. He: ولد منو إنت؟ Me: أنا فلان، ولد فلان، حفيد بو فلان. He: ما شاء الله، الله يحفظك.
5. Me: تفضل يا عمي. I hold the door, let him walk in first and take him to the top of the majlis. I tell my uncle: عمي، بو فلان وصل.
6. I bring coffee straight away, pour his first, hand it with my right hand and stand until he takes it. He: الله يرضى عليك. Me: الله يخليك يا عمي.
7. I sit lower down. He: شلونك؟ شلون الوالد؟ Me: بخير الحمد لله، يسلم عليك. إنت شلونك يا عمي؟ عساك بخير.`,
            explanation: md`The sequence is what makes it right: meet him outside, greet first, the Eid formula, let him in first, the best seat, inform the host, serve, answer and return his questions. The kiss is a matter of family custom, so the answer should say so.`,
            concepts: ["rj07.elder-address", "rj07.elder-acts", "rj07.elder-blessings"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["rj07-r1", "rj07-r6"] },
      ],
    },
  ],
  quiz: [
    {
      id: "rj07-l01-q1",
      type: "mcq",
      prompt: md`An older man you have never met is sitting next to you in a hospital waiting room and you need to ask him something. What is the safest way to address him?`,
      options: ["يا أخي", "يا عمي", "By his first name, once he tells you", "يا شيخ"],
      answer: 1,
      explanation: md`يا عمي is the respectful default for an older man who is not a relative. يا الوالد also works for a very old man. يا شيخ is a title for members of the ruling family and some others and would be odd here.`,
      concepts: ["rj07.elder-address"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "rj07-l01-q2",
      type: "decision",
      prompt: md`Your father's elderly friend calls your name from across the diwaniya: يا فلان! You are talking to a cousin. What do you do?`,
      options: [
        { text: "Say لبيه, stand and go to him.", score: 1, feedback: "Right. Answer at once and go to him rather than shouting across the room." },
        { text: "Say نعم and stay where you are, waiting for him to say what he wants.", score: 0.5, feedback: "The word is fine; making an elder speak across the room to you is not." },
        { text: "Finish your sentence to your cousin, then turn and say هاه؟", score: 0, feedback: "Making him wait and answering with هاه both read as careless." },
      ],
      explanation: md`لبيه (or نعم) and moving to him is the expected response to an elder calling you.`,
      concepts: ["rj07.elder-acts"],
      difficulty: 1,
    },
    {
      id: "rj07-l01-q3",
      type: "mcq",
      prompt: md`After you help an old man carry boxes into his house, he says: عساك على القوة. Best reply?`,
      options: ["العفو", "الله يقويك", "وعليكم السلام", "تسلم"],
      answer: 1,
      explanation: md`عساك على القوة (may you stay strong) is answered with الله يقويك. تسلم answers a different formula and العفو is a reply to thanks, not to a blessing.`,
      concepts: ["rj07.elder-blessings"],
      difficulty: 1,
    },
    {
      id: "rj07-l01-q4",
      type: "multi",
      prompt: "Which of these are standard acts of respect towards an elder in Kuwait? (Select all that apply.)",
      options: [
        "Offering him the front seat of the car",
        "Walking a few steps ahead of him to show the way quickly",
        "Not starting the meal until he has",
        "Walking him to his car when he leaves",
        "Smoking next to him if you are outdoors",
      ],
      answer: [0, 2, 3],
      explanation: md`Precedence (front seat, first to eat) and seeing him off are standard. Walking ahead of him and smoking near him are the opposite.`,
      concepts: ["rj07.elder-acts"],
      difficulty: 1,
    },
    {
      id: "rj07-l01-q5",
      type: "decision",
      prompt: md`At a wedding, an older man from a family of tribal background greets you. You are unsure whether he will shake hands or offer a nose greeting. What do you do?`,
      options: [
        { text: "Offer a handshake and follow his lead if he moves towards a nose greeting.", score: 1, feedback: "Let him lead. A handshake is always correct; matching his gesture shows respect." },
        { text: "Go straight for the nose greeting to show you know the custom.", score: 0.2, feedback: "Initiating a gesture he did not offer can be awkward. Follow, do not lead." },
        { text: "Wave and say هلا from a distance to avoid getting it wrong.", score: 0, feedback: "Avoiding the handshake is far worse than any variation in the greeting." },
      ],
      explanation: md`Where the greeting varies by family or background, the younger man follows the elder's lead.`,
      concepts: ["rj07.elder-acts"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "rj07-l01-q6",
      type: "order",
      prompt: "Your father's friend arrives while your father is out. Put your steps in order.",
      items: [
        "Open the door yourself and greet him first",
        "Tell him where your father is and invite him in",
        "Let him enter first and give him the best seat",
        "Serve coffee and water",
        "Message your father discreetly",
        "Walk him to his car when he leaves",
      ],
      explanation: md`Greet, explain and invite, precedence, serve, inform the host, see him off.`,
      concepts: ["rj07.elder-acts"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "rj07-l01-f1", front: "Older man, not a relative, kunya unknown", back: "يا عمي (يا الوالد for a very old man)", concepts: ["rj07.elder-address"] },
    { id: "rj07-l01-f2", front: "An elder calls your name", back: "لبيه (or نعم), and go to him", concepts: ["rj07.elder-acts"] },
    { id: "rj07-l01-f3", front: "الله يرضى عليك", back: "الله يخليك يا عمي", concepts: ["rj07.elder-blessings"] },
    { id: "rj07-l01-f4", front: "يزاك الله خير", back: "وإياك يا عمي", concepts: ["rj07.elder-blessings"] },
    { id: "rj07-l01-f5", front: "عساك على القوة", back: "الله يقويك", concepts: ["rj07.elder-blessings"] },
    { id: "rj07-l01-f6", front: "ولد منو إنت؟", back: "أنا فلان، ولد فلان الفلاني (your name, your father, the family)", concepts: ["rj07.elder-blessings"] },
    { id: "rj07-l01-f7", front: "سلم لي على أبوك", back: "يوصل إن شاء الله (and pass it on that evening)", concepts: ["rj07.elder-blessings"] },
    { id: "rj07-l01-f8", front: "حب الراس", back: "Kissing an elder's head: father, grandfather, uncles, close elders, as your family does.", concepts: ["rj07.elder-acts"] },
    { id: "rj07-l01-f9", front: "The nose greeting (الخشم)", back: "Used in some families, especially بدو. Never initiate it; follow his lead.", concepts: ["rj07.elder-acts"] },
    { id: "rj07-l01-f10", front: "Social setting vs work: what sets the order?", back: "Socially, age. At work, rank, with age still softening how you speak.", concepts: ["rj07.elder-address"] },
  ],
};

export default lesson;
