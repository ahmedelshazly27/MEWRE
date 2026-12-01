import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl22-l02",
  title: "Meaning without guarantees: Kierkegaard, Sartre, Camus and Frankl",
  summary:
    "Four modern answers to the question of meaning: Kierkegaard's passionate commitment and faith, Sartre's existence before essence and bad faith, Camus's absurd and the revolt that answers it, and Viktor Frankl's will to meaning, drawn from his survival of the Nazi camps. What each claims, where it came from, what the evidence says about purpose and well-being, and the famous quotations that are misattributed.",
  minutes: 35,
  takeaway:
    "Existentialists say meaning is not handed to you ready-made; Frankl adds that it can be found in work, in love and in the attitude you take to suffering you cannot avoid.",
  apply:
    "Before the weekend, write one line under each of Frankl's three avenues for this week: something you created or did, someone or something you experienced fully, and one difficulty you could not change and the attitude you chose towards it.",
  objectives: [
    "You can state the core idea of Kierkegaard, Sartre and Camus, with the context in which each wrote.",
    "You can explain Frankl's will to meaning and his three avenues to meaning, and the story behind Man's Search for Meaning.",
    "You can distinguish \"meaning is made\" from \"meaning is found\", and say where religious traditions stand.",
    "You can say honestly what research on purpose and well-being shows, and spot misattributed quotations.",
  ],
  concepts: [
    { id: "pl22.kierkegaard-commitment", name: "Kierkegaard: truth as subjectivity", description: "Søren Kierkegaard (1813 to 1855): what matters most is not detached knowledge but the passionate commitment of a single individual; the highest stage of life is a religious commitment made without proof.", competency: "pl-philosophy", related: ["pl22.existence-precedes-essence", "pl22.absurd"] },
    { id: "pl22.existence-precedes-essence", name: "Existence precedes essence", description: "Jean-Paul Sartre (1945): humans are not made to a prior design; we exist first and define ourselves by our choices, so we are fully responsible ('condemned to be free').", competency: "pl-philosophy", related: ["pl22.bad-faith", "pl22.kierkegaard-commitment"] },
    { id: "pl22.bad-faith", name: "Bad faith", description: "Sartre's term for deceiving yourself that you have no choice, by hiding behind a role, a rule or your circumstances ('I am just a civil servant').", competency: "pl-philosophy", related: ["pl22.existence-precedes-essence"] },
    { id: "pl22.absurd", name: "The absurd", description: "Albert Camus (1942): the clash between our need for meaning and a world that gives no answer; his response is revolt, living fully and lucidly without escaping into false hope. 'One must imagine Sisyphus happy.'", competency: "pl-philosophy", related: ["pl22.existence-precedes-essence", "pl22.logotherapy"] },
    { id: "pl22.logotherapy", name: "Frankl's will to meaning", description: "Viktor Frankl (1905 to 1997): the primary human drive is to find meaning, which can be found through creating or doing, through experiencing and loving, and through the attitude taken to unavoidable suffering.", competency: "pl-philosophy", related: ["pl22.absurd", "pl10.dichotomy-of-control"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four answers to the question of meaning",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You are at the age when the big structure of a life gets chosen: career, marriage, ventures, where to live. Many people in comfortable, secure jobs feel a quiet emptiness despite everything going right, and the thinkers in this lesson have the sharpest words for it. They also come up constantly in books, talks and podcasts, often badly quoted. Knowing who said what, and what lies behind it, lets you use them well.`,
        },
        {
          kind: "md",
          md: md`For most of history, and for most believers today, the question "what is the meaning of my life?" is answered within a religious tradition: you were created for a purpose, and scripture and community tell you what it is. In nineteenth- and twentieth-century Europe, as religious belief weakened among many intellectuals, a group of thinkers asked what follows if that answer is doubted or absent. They were later grouped under the name **existentialism**, because they started from concrete human **existence** (choosing, dying, being anxious) rather than from abstract systems. Notably, the first of them was a deeply religious man.`,
        },
        {
          kind: "timeline",
          title: "The existentialists and Frankl",
          events: [
            { year: 1843, label: "Kierkegaard publishes Either/Or and Fear and Trembling", detail: "In Copenhagen, under pseudonyms." },
            { year: 1855, label: "Kierkegaard dies, aged 42" },
            { year: 1940, label: "Germany occupies France", detail: "Sartre and Camus write their main early works under occupation." },
            { year: 1942, label: "Camus publishes The Myth of Sisyphus; Frankl is deported", detail: "Frankl and his family are sent to the Theresienstadt ghetto in September 1942." },
            { year: 1943, label: "Sartre publishes Being and Nothingness" },
            { year: 1945, label: "Frankl is liberated; Sartre lectures \"Existentialism is a Humanism\" in Paris" },
            { year: 1946, label: "Frankl publishes the book later titled Man's Search for Meaning" },
            { year: 1957, label: "Camus wins the Nobel Prize in Literature" },
          ],
          caption: "Kierkegaard came almost a century before the others; the twentieth-century writers all wrote in the shadow of the Second World War.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Søren Kierkegaard?",
          md: md`**Søren Kierkegaard** (1813 to 1855) lived almost his whole life in **Copenhagen**, Denmark, then a small, prosperous Lutheran Christian kingdom where nearly everyone belonged to the state church. The dominant philosophy in Europe was Hegel's grand system, which claimed to explain all of history by reason. Kierkegaard, the son of a wealthy merchant, broke off his engagement to Regine Olsen in 1841 and spent his inheritance writing a stream of books, many under pseudonyms. He attacked both Hegel's system and the comfortable official Christianity around him, arguing that faith is a costly personal commitment, not a matter of belonging. He is often called the father of existentialism, though the word came a century later.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Kierkegaard, truth as subjectivity

| | |
|---|---|
| **Statement to remember** | "The questions that matter most cannot be settled by detached proof; they are answered by how a single person commits their life." |
| **The idea** | In *Concluding Unscientific Postscript* (1846) he wrote that "subjectivity is truth": not that anything you feel is true, but that the truths that matter for living must be appropriated with passion by the individual. He described three **stages of life**: the **aesthetic** (living for pleasure and interest, which ends in boredom and despair), the **ethical** (taking on duties and commitments, like marriage), and the **religious** (a personal relationship with God that goes beyond what reason can prove). |
| **The famous case** | *Fear and Trembling* (1843) dwells on Abraham's readiness to sacrifice his son at God's command (in Islamic tradition the son is usually identified as Ismail, in the Jewish and Christian as Isaac). Kierkegaard asks how such faith can be understood at all, and concludes that faith is not a comfortable belief but something that makes one tremble. |
| **Limits and objections** | Critics say making commitment the test of truth cannot tell good commitments from bad ones. Religious critics and admirers alike debate whether he places faith too far beyond reason. |
| **Myth to avoid** | "Kierkegaard coined the leap of faith." He wrote of a **leap** (the decisive move into faith); the exact phrase "leap of faith" is a later summary. |
| **Say it well** | "Kierkegaard's point was that the big questions of life are not answered by an argument you read but by a commitment you live." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Jean-Paul Sartre, and what was occupied Paris?",
          md: md`**Jean-Paul Sartre** (1905 to 1980) was a French philosopher, novelist and playwright. In 1940, early in the **Second World War**, Nazi Germany defeated France and occupied Paris until 1944. French people faced daily choices about collaborating, resisting or keeping their heads down, and Sartre, briefly a prisoner of war, wrote his main work *Being and Nothingness* (1943) in that atmosphere. In October 1945, two months after the war ended, he gave a packed public lecture, **"Existentialism is a Humanism"**, which made existentialism a fashion across Europe. He was an atheist, later a committed Marxist, and in 1964 refused the Nobel Prize in Literature.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Sartre, existence precedes essence, and bad faith

| | |
|---|---|
| **Statement to remember** | "There is no blueprint for a human being: you exist first and become what you make of yourself, so you are responsible for your choices." |
| **The argument** | In the 1945 lecture Sartre used a **paper-knife**: a craftsman has its purpose (its **essence**) in mind before he makes it. If there is no designer of human beings (Sartre's atheist premise), then for humans **existence precedes essence**: we are not made for a purpose given in advance, and we define ourselves through what we do. Hence his line that we are **"condemned to be free"**: we did not choose to be free, but we cannot escape choosing. |
| **Bad faith** | **Bad faith** (*mauvaise foi*) is lying to yourself that you have no choice. In *Being and Nothingness* his example is a café waiter whose movements are a little too perfect: he plays at being a waiter as if the role decided everything for him. "I had no choice, those are the procedures" is often bad faith. |
| **Limits and objections** | Freedom in Sartre can sound unlimited, ignoring poverty, illness, upbringing and law (he later gave more weight to circumstances). Religious thinkers reject the premise: if there is a Creator, human beings do have an essence and a purpose. |
| **Non-example** | Saying "I cannot change the tender rules on my own" is not bad faith: it is an accurate statement of a limit. Bad faith is using such a limit to deny the choices you **do** have (to raise the issue, to write a memo, to refuse to sign). |
| **Say it well** | "Sartre's sharpest idea is bad faith: hiding behind a role or a rule to pretend we had no choice, when we did." |`,
        },
        {
          kind: "explain",
          prompt: "Why does Sartre's slogan \"existence precedes essence\" depend on his atheism, and how would a religious thinker answer it?",
          answer: md`The paper-knife has an essence before it exists because its maker designed it for a purpose. Sartre argues that without a divine maker, no purpose is given to humans in advance, so we must define ourselves. A religious thinker accepts the logic but rejects the premise: if God created human beings, they do have a given nature and purpose, and freedom is the freedom to live up to it or not. The disagreement is about the premise, not about the importance of responsibility, which both sides stress.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Albert Camus?",
          md: md`**Albert Camus** (1913 to 1960) was born into a poor family in **French Algeria**, then ruled by France as part of its empire; his father was killed in the First World War when Albert was a baby. He became a journalist in Algiers, moved to Paris, edited the Resistance newspaper *Combat* during the German occupation, and won fame with the novel *The Stranger* and the essay *The Myth of Sisyphus* (both 1942), then *The Plague* (1947). He won the Nobel Prize in 1957 and died in a car accident in 1960, aged 46. He rejected the label "existentialist" and quarrelled publicly with Sartre in 1952.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Camus, the absurd and revolt

| | |
|---|---|
| **Statement to remember** | "The absurd is the clash between our hunger for meaning and a world that stays silent; the answer is to live fully and honestly anyway." |
| **The idea** | In *The Myth of Sisyphus* Camus asked the bluntest question: whether life is worth living. The **absurd** is not the world itself, nor us, but the confrontation between the human need for clarity and meaning and what he called the world's "unreasonable silence". He considered escapes and rejected them, including what he called **philosophical suicide**: leaping to a hope beyond reason (here he criticised Kierkegaard). His answer is **revolt**: lucid, defiant living with no final appeal, embracing freedom and passion. |
| **The image** | In Greek myth, the gods condemned **Sisyphus** to roll a boulder up a hill forever, only for it to roll back down each time. Camus ends: **"One must imagine Sisyphus happy."** The struggle itself, fully owned, can fill a heart. |
| **Limits and objections** | Religious readers see the "silence" as a premise, not a finding: for a believer the world is not silent. Others ask why revolt is better than despair if nothing grounds it. Camus later stressed solidarity: in *The Plague*, people resist suffering together. |
| **Non-example** | Nihilism ("nothing matters, so anything goes") is not Camus's view. He argued the absurd demands more honesty and more care for others, not less. |
| **Say it well** | "Camus said the struggle itself can be enough to fill a heart: one must imagine Sisyphus happy." |`,
        },
        {
          kind: "explain",
          prompt: "Camus and Kierkegaard both start from the same experience: reason cannot prove the meaning of life. Why do they end in opposite places?",
          answer: md`Kierkegaard answers the gap with faith: a passionate commitment to God beyond what reason can show. Camus sees that move as an escape from the problem ("philosophical suicide") and insists on staying with the tension, living lucidly without a final answer. The shared starting point is the limit of reason; the difference is whether to leap beyond it or to refuse the leap.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Frankl: meaning found under the worst conditions",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was Viktor Frankl, and what happened to him?",
          md: md`**Viktor Frankl** (1905 to 1997) was a Jewish psychiatrist and neurologist in **Vienna**, Austria, already working on the role of meaning in mental health in the 1930s. In 1938 Nazi Germany annexed Austria, and Jews were stripped of rights. During the **Holocaust**, the Nazi regime's systematic murder of about six million European Jews, Frankl and his family were deported in 1942 to the Theresienstadt ghetto, where his father died. In 1944 he was sent to **Auschwitz** and then to camps near Dachau. His mother, his brother and his wife Tilly were killed. Liberated in April 1945, he returned to Vienna and wrote, in a few weeks, the book known in English as ***Man's Search for Meaning***, published in German in 1946. It has sold many millions of copies.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: Frankl's will to meaning

| | |
|---|---|
| **Statement to remember** | "The deepest human drive is the search for meaning, and meaning can be found in what we do, in whom we love, and in the attitude we take to suffering we cannot avoid." |
| **The idea** | Frankl founded **logotherapy** (from Greek *logos*, meaning), sometimes called the third Viennese school of psychotherapy after Freud (who stressed pleasure) and Adler (who stressed power). For Frankl the primary drive is the **will to meaning**. Unlike Sartre, he held that meaning is **discovered**, not invented: each situation asks something of you. |
| **Three avenues** | (1) **Creating a work or doing a deed**; (2) **experiencing something or encountering someone**, above all in love; (3) the **attitude** we take towards unavoidable suffering. The third is his distinctive claim: even when nothing can be changed, the stance you take remains yours. |
| **From the camps** | He observed that prisoners who held on to a reason to live (a person waiting for them, a task unfinished) seemed better able to endure. He quotes Nietzsche: "He who has a *why* to live for can bear with almost any *how*." He was careful to add that survival was mostly luck, and that the best did not return. |
| **The existential vacuum** | Frankl also described a modern **existential vacuum**: boredom and emptiness in people who have security and comfort but no sense of purpose, visible for example in the "Sunday neurosis" after a busy working week, or after retirement. |
| **Evidence strength** | **Mixed and indirect.** Large observational studies link a stronger **sense of purpose** to better health and lower mortality (for example Hill and Turiano, 2014, in a US sample followed for 14 years), but these are correlations: healthier people may also find purpose easier. Controlled trials of logotherapy itself are few and small. His camp observations are testimony, not data. |
| **Say it well** | "Frankl's claim is that you can lose almost everything except the attitude you take, and that meaning can be found even there." |`,
        },
        { kind: "xref", to: "pl10.dichotomy-of-control", note: "Frankl's third avenue echoes the Stoic dichotomy of control (Philosophy and wisdom traditions, lesson 1): what remains up to us is our judgement and stance." },
        {
          kind: "matrix",
          title: "Where does meaning come from? Four positions",
          xAxis: ["No God assumed", "God central"],
          yAxis: ["Meaning made or lived", "Meaning found or given"],
          cells: [
            { label: "Frankl", detail: "Meaning is discovered in each situation; logotherapy does not require faith (Frankl himself was privately religious)." },
            { label: "The religious traditions", detail: "Meaning is given by the Creator and revealed; the believer's task is to recognise and live it." },
            { label: "Sartre and Camus", detail: "No meaning is given in advance: Sartre says we make it by choosing; Camus says we live lucidly without a final one." },
            { label: "Kierkegaard", detail: "Meaning is lived through a passionate personal commitment of faith, beyond what reason can prove." },
          ],
          caption: "A simplification for remembering, not a ranking. Top row: meaning is found or given; bottom row: made or lived by the individual.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Misattributed and loosely quoted lines",
          md: md`- **"Between stimulus and response there is a space. In that space is our power to choose our response..."** is constantly attributed to Frankl, but it has not been found in his writings. Stephen Covey popularised it and said he had read it in a library book whose author he could not recall. Treat it as **not Frankl**.
- **"Life can only be understood backwards, but it must be lived forwards"** is a fair paraphrase of an 1843 entry in Kierkegaard's journals, not a line from his books.
- **"Condemned to be free"** (Sartre, 1945 lecture) and **"One must imagine Sisyphus happy"** (Camus, 1942) are genuine, in translation.
- Frankl's figures and dates above follow standard biographies; check details (camp names, dates of deportation) before writing them down.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Frankl's three avenues, applied to a hard year",
          given: md`Illustrative. A project manager's flagship solar project is suspended for a year by a decision far above him. His father is ill. He feels the year is wasted. Apply Frankl's avenues one by one.`,
          steps: [
            { md: md`**Creating or doing:** what can still be built? He uses the pause to write the lessons-learned report and train two junior engineers on grid studies: a deed with his name on it.` },
            { md: md`**Experiencing and loving:** whom can he be fully present for? He takes the afternoon shift at the hospital twice a week and is with his father in a way a busy year would not have allowed.` },
            { md: md`**Attitude to what cannot change:** the suspension and the illness are not his to change. He can choose whether the year is "wasted" or "the year I stood by my father and trained my team".` },
            { md: md`**Check against Sartre's bad faith:** is he using "it is out of my hands" to avoid choices he does have? He checks: he can still raise the project's case in writing, and he does.` },
          ],
          result: md`The events are the same; the meaning differs. Frankl does not promise that suffering is good, only that the stance towards it remains a place of freedom. That is the practical core of the lesson.`,
        },
        {
          kind: "explain",
          prompt: "Why does Frankl insist that meaning is discovered rather than invented, and why does that matter in practice?",
          answer: md`If meaning were simply invented, any choice would be as meaningful as any other, and in a dark moment nothing would ask anything of you. Frankl held that each situation makes a demand (a person needs you, a task waits for you), so meaning is something you respond to. In practice that turns the question from "what do I want from life?" to "what is life asking of me now?", which is easier to answer when you feel empty.`,
        },
        { kind: "sources", refs: ["pl22-r3", "pl22-r4", "pl22-r5"] },
      ],
    },
    {
      layer: "field",
      title: "Using these ideas without getting them wrong",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"Existentialism means nothing matters."** That is nihilism; Sartre, Camus and Frankl all argued for more responsibility, not less.
- **Treating existentialism as anti-religious.** Kierkegaard was a Christian thinker, and later existentialists included religious writers. Sartre and Camus were not believers; the movement as a whole is not one position.
- **Making Frankl a slogan.** "Find your why" is a thin version. Frankl survived through luck as much as attitude, and said so. Use his story with weight.
- **Quoting Frankl's most famous line that he never wrote** (see above).
- **Calling Camus an existentialist without the caveat.** He rejected the label.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend who feels empty in a good, secure job what Frankl meant by the existential vacuum and his three avenues to meaning, and how it differs from Sartre's view.",
          keyPoints: [
            "The existential vacuum is emptiness or boredom despite comfort and security, because no sense of purpose fills the time.",
            "For Frankl the deepest drive is the will to meaning, not pleasure or power.",
            "Meaning can be found by creating or doing something, by experiencing or loving someone, and by the attitude taken to suffering that cannot be changed.",
            "Frankl says meaning is discovered (each situation asks something of you); Sartre says we create it by our choices since no purpose is given in advance.",
            "Frankl's view came from surviving the Nazi camps, but the evidence for logotherapy as a therapy is limited; purpose is linked to health in observational studies.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl22-l02-p1",
            type: "short",
            prompt: md`A friend from university, now in a secure government job, tells you at a diwaniya: "Everything is fine. Good salary, family, house. But I feel nothing; every week is the same." Write what you would say (100 to 160 words). Be kind, not preachy; use Frankl (and optionally Camus or Sartre) accurately; suggest one concrete step.`,
            rubric: [
              "Responds with warmth and takes the feeling seriously before offering ideas.",
              "Names the feeling accurately with Frankl's existential vacuum (emptiness despite comfort).",
              "Gives at least two of Frankl's avenues (creating or doing, experiencing or loving, attitude) correctly.",
              "Uses Sartre or Camus accurately if mentioned (no misattributed quotations).",
              "Suggests one concrete, small step that fits his life.",
              "Leaves room for the friend's own faith or values rather than imposing a single answer, and suggests professional help if the feeling is persistent or heavy.",
            ],
            modelAnswer: md`"I think a lot of people feel that and do not say it, so I am glad you did. There is a psychiatrist, Viktor Frankl, who survived the Nazi camps and wrote about exactly this. He called it the existential vacuum: life is comfortable, but nothing is asking anything of you. His idea is that meaning is not something you feel first; you find it through three doors: building or doing something that matters, being fully present with people you love, and the attitude you take to what you cannot change. Your job may not change soon, but maybe something can sit next to it: mentoring the new engineers, a project for your old school, something with your kids every week. Try one thing for a month and see. And if the heaviness stays, it is worth talking to someone properly, a doctor or a counsellor; there is no shame in it."`,
            explanation: md`Good answers name the feeling, give Frankl's avenues accurately, offer one small step, and leave space for the friend's own values. The last point matters: if the low mood is persistent, suggesting professional help is responsible, not weak.`,
            concepts: ["pl22.logotherapy"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl22-l02-q1",
      type: "mcq",
      prompt: "What did Sartre mean by \"existence precedes essence\"?",
      options: [
        "Humans have a fixed nature that they discover over time.",
        "Humans are not made to a prior design; they define themselves through their choices.",
        "Only things that exist physically are real.",
        "The essence of a person is their family and nation.",
      ],
      answer: 1,
      explanation: md`Unlike a paper-knife designed for a purpose, a human being (on Sartre's atheist premise) has no given purpose and becomes what he makes of himself.`,
      concepts: ["pl22.existence-precedes-essence"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl22-l02-q2",
      type: "mcq",
      prompt: "An official says: \"I signed it because the procedure required it; I am just a cog.\" He could have raised his concern in writing but chose not to. Which idea describes this best?",
      options: ["The absurd", "Bad faith", "The existential vacuum", "Truth as subjectivity"],
      answer: 1,
      explanation: md`Bad faith: hiding behind a role or rule to deny the choice he actually had.`,
      concepts: ["pl22.bad-faith"],
      difficulty: 1,
    },
    {
      id: "pl22-l02-q3",
      type: "multi",
      prompt: "Which are among Frankl's three avenues to meaning? (Select all that apply.)",
      options: [
        "Creating a work or doing a deed",
        "Accumulating wealth and status",
        "Experiencing something or loving someone",
        "The attitude taken towards unavoidable suffering",
        "Forgetting the past entirely",
      ],
      answer: [0, 2, 3],
      explanation: md`Doing, experiencing and loving, and attitude. Wealth and status were not on his list; he saw the pursuit of power as Adler's emphasis, not the primary drive.`,
      concepts: ["pl22.logotherapy"],
      difficulty: 1,
    },
    {
      id: "pl22-l02-q4",
      type: "order",
      prompt: "Put these in chronological order, oldest first.",
      items: [
        "Kierkegaard publishes Fear and Trembling",
        "Germany occupies France",
        "Sartre lectures \"Existentialism is a Humanism\"",
        "Camus wins the Nobel Prize in Literature",
      ],
      explanation: md`1843, 1940, 1945, 1957.`,
      concepts: ["pl22.kierkegaard-commitment", "pl22.existence-precedes-essence", "pl22.absurd"],
      difficulty: 1,
    },
    {
      id: "pl22-l02-q5",
      type: "mcq",
      prompt: "Why did Camus criticise Kierkegaard?",
      options: [
        "Because Kierkegaard denied that life is difficult.",
        "Because Kierkegaard escaped the absurd by a leap of faith, which Camus called philosophical suicide.",
        "Because Kierkegaard supported the Nazi occupation.",
        "Because Kierkegaard said nothing matters.",
      ],
      answer: 1,
      explanation: md`Camus wanted to stay with the tension between our need for meaning and the world's silence; leaping to a hope beyond reason was, for him, giving up the problem.`,
      concepts: ["pl22.absurd", "pl22.kierkegaard-commitment"],
      difficulty: 2,
    },
    {
      id: "pl22-l02-q6",
      type: "decision",
      prompt: md`In a presentation, a speaker shows the slide: "Between stimulus and response there is a space... (Viktor Frankl)". Afterwards a colleague asks you about it. Your best response?`,
      options: [
        { text: "Confirm it is Frankl's most famous line.", score: 0, feedback: "It has not been found in his writings." },
        { text: "Say it is often attributed to Frankl but has not been found in his work (Stephen Covey popularised it), and offer a genuine Frankl idea: the freedom to choose one's attitude.", score: 1, feedback: "Accurate, and you leave the colleague with the real idea rather than only a correction." },
        { text: "Say Frankl's ideas have all been discredited.", score: 0.1, feedback: "Overcorrection: the quote is misattributed, but Frankl's work is genuine and widely respected." },
      ],
      explanation: md`Correct the attribution, keep the substance: the real Frankl says something close about attitude and freedom.`,
      concepts: ["pl22.logotherapy"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl22-l02-f1", front: "Existentialism: what do its thinkers start from?", back: "Concrete human existence (choice, anxiety, death) rather than abstract systems.", concepts: ["pl22.existence-precedes-essence"] },
    { id: "pl22-l02-f2", front: "Kierkegaard's \"subjectivity is truth\" means...", back: "The truths that matter for living must be committed to with passion by the individual, not just known.", concepts: ["pl22.kierkegaard-commitment"] },
    { id: "pl22-l02-f3", front: "Kierkegaard: who, where, when?", back: "Danish Christian thinker in Copenhagen, 1813 to 1855; called the father of existentialism.", concepts: ["pl22.kierkegaard-commitment"] },
    { id: "pl22-l02-f4", front: "Sartre's paper-knife: what does it show?", back: "A made object has its purpose before it exists; humans (with no designer, on Sartre's view) do not.", concepts: ["pl22.existence-precedes-essence"] },
    { id: "pl22-l02-f5", front: "Bad faith (Sartre)", back: "Lying to yourself that you have no choice, by hiding behind a role, rule or circumstance.", concepts: ["pl22.bad-faith"] },
    { id: "pl22-l02-f6", front: "At the ministry, what would bad faith sound like?", back: "\"I had no choice, it is the procedure\", when you could have raised the concern.", concepts: ["pl22.bad-faith"] },
    { id: "pl22-l02-f7", front: "Camus's absurd", back: "The clash between our need for meaning and a world that gives no answer.", concepts: ["pl22.absurd"] },
    { id: "pl22-l02-f8", front: "Camus's answer to the absurd", back: "Revolt: live fully and lucidly without escaping into false hope. \"One must imagine Sisyphus happy.\"", concepts: ["pl22.absurd"] },
    { id: "pl22-l02-f9", front: "Frankl's will to meaning", back: "The primary human drive is to find meaning (not pleasure, as Freud stressed, or power, as Adler stressed).", concepts: ["pl22.logotherapy"] },
    { id: "pl22-l02-f10", front: "Frankl's most distinctive avenue to meaning", back: "The attitude you take towards suffering you cannot avoid.", concepts: ["pl22.logotherapy"] },
    { id: "pl22-l02-f11", front: "\"Between stimulus and response there is a space\": whose line?", back: "Not found in Frankl's writings; popularised by Stephen Covey.", concepts: ["pl22.logotherapy"] },
    { id: "pl22-l02-f12", front: "Evidence on purpose in life: how strong?", back: "Observational links to better health and lower mortality; causation unproven, few trials of logotherapy.", concepts: ["pl22.logotherapy"] },
  ],
};

export default lesson;
