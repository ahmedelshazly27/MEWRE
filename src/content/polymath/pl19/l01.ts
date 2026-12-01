import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl19-l01",
  title: "Power as it is: Machiavelli and Weber",
  summary:
    "Three ideas for seeing power clearly: Machiavelli's insistence on describing politics as it is, with virtù and fortuna; Max Weber's definition of the state as the monopoly of legitimate force; and Weber's three sources of legitimate authority (tradition, charisma, rules). Linked to Ibn Khaldun's asabiyyah.",
  minutes: 30,
  takeaway:
    "Power is the ability to make things happen; the state is the body that successfully claims the right to use force, and it lasts only while people accept its authority as legitimate.",
  apply:
    "Pick one decision stuck at the ministry this week. Write down who can actually block it, and whether their authority rests on tradition, personal charisma or rules. Then plan your next move around the real source, not the org chart.",
  objectives: [
    "You can state Machiavelli's central claim, explain virtù and fortuna, and correct the 'ends justify the means' myth.",
    "You can give Weber's definition of the state and say why the word 'legitimate' carries the weight.",
    "You can name Weber's three types of legitimate authority and classify real examples, including from your own ministry.",
    "You can say how Ibn Khaldun's asabiyyah and Weber's legitimacy answer the same question differently.",
  ],
  concepts: [
    { id: "pl19.machiavelli-realism", name: "Machiavelli's political realism", description: "Machiavelli (The Prince, written 1513): study how rulers actually gain and keep power, not how they ought to behave; a ruler who acts only as morality demands among people who do not will come to ruin.", competency: "pl-society", related: ["pl19.virtu-fortuna", "pl19.realism-ir"] },
    { id: "pl19.virtu-fortuna", name: "Virtù and fortuna", description: "Machiavelli's pair: fortuna is chance and circumstance, which he says governs perhaps half of what happens; virtù is the skill, energy and adaptability with which a leader prepares for and seizes it.", competency: "pl-society", related: ["pl19.machiavelli-realism"] },
    { id: "pl19.weber-state", name: "Weber's definition of the state", description: "Max Weber (1919): the state is a human community that successfully claims the monopoly of the legitimate use of physical force within a given territory.", competency: "pl-society", related: ["pl19.legitimacy-types", "pl19.hobbes-leviathan"] },
    { id: "pl19.legitimacy-types", name: "Weber's three types of legitimate authority", description: "People obey because of tradition (it has always been so), charisma (devotion to an exceptional person) or rational-legal rules (the office and the procedure). Real regimes mix them.", competency: "pl-society", related: ["pl19.weber-state", "pl10.asabiyyah"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Three ideas for seeing power clearly",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You work inside a state: a ministry that spends public money, issues tenders and answers to a minister, a cabinet and an elected assembly. Every project you run is also a small exercise in power: who can say yes, who can block, and why people obey a signature at all. The thinkers in this module gave the vocabulary that political scientists, diplomats and journalists still use. Knowing it lets you read a ministerial reshuffle, a parliamentary questioning or a war in the news with more precision, and speak about politics without taking sides.`,
        },
        {
          kind: "timeline",
          title: "From Ibn Khaldun to Weber",
          events: [
            { year: 1377, label: "Ibn Khaldun writes the Muqaddimah", detail: "A theory of how group cohesion builds and loses states." },
            { year: 1498, label: "Machiavelli enters Florence's government", detail: "Secretary of the Second Chancery, a senior civil servant and diplomat." },
            { year: 1513, label: "Machiavelli writes The Prince", detail: "In forced retirement, after the Medici return to power." },
            { year: 1532, label: "The Prince is published", detail: "Five years after his death." },
            { year: 1919, label: "Weber lectures on 'Politics as a Vocation'", detail: "Munich, weeks after Germany's defeat in the First World War." },
            { year: 1922, label: "Weber's Economy and Society appears", detail: "Published after his death; it sets out the three types of authority in full." },
          ],
          caption: "Anchor dates only. The ideas matter more than the years.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ibn Khaldun, and why start with him?",
          md: md`**Ibn Khaldun** (1332 to 1406) was a North African scholar, judge and politician, born in Tunis, who served several rival dynasties of the Maghreb and al-Andalus and later lived in Mamluk Cairo. The Muslim West of his time was a patchwork of short-lived ruling houses that rose and fell within a few generations. In his **Muqaddimah** (1377) he asked why: his answer was **asabiyyah**, the group feeling that lets a band of people win power, which softens with luxury until a more cohesive group replaces them. You met him in the philosophy module. He matters here because he asked, four centuries before Weber, the question this lesson is about: what makes people follow a ruler at all?`,
        },
        { kind: "xref", to: "pl10-l03", note: "Ibn Khaldun's asabiyyah and the cycle of dynasties are taught in full in the philosophy module; this lesson only connects them to Weber." },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Machiavelli? Florence around 1500",
          md: md`**Niccolò Machiavelli** (1469 to 1527) was a Florentine civil servant. Italy around 1500 was not a country but a set of rival city-states (Florence, Venice, Milan, Naples, the Papal States), rich from trade and banking and at the height of the **Renaissance**, the revival of classical learning and art. It was also weak: from 1494 French and Spanish armies invaded again and again. Florence had expelled its ruling banking family, the **Medici**, and become a republic; Machiavelli served it for fourteen years as a senior official and envoy to kings and popes. In 1512 Spanish troops restored the Medici, the republic fell, and in 1513 he was arrested, tortured and released into retirement on his farm. There he wrote **The Prince**, a short handbook dedicated to a Medici, partly in hope of a job. Why it matters: he wrote from inside failure, watching good intentions lose to force.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Machiavelli's realism

| | |
|---|---|
| **Statement** | "Study how power is actually won and kept, not how rulers ought to behave; a leader who is good in every situation among many who are not will be ruined." |
| **Origin** | *The Prince*, written 1513, published 1532. Chapter 15 sets the programme: he will follow the **effectual truth** of things (*verità effettuale*) rather than imagined republics. |
| **Mechanism** | Politics is played against other players who may not keep promises. A ruler responsible for a whole city who keeps every promise and spares every enemy may bring ruin on the people who depend on him. So he must "learn to be able not to be good" and use that "according to necessity". |
| **Evidence strength** | A work of **political analysis**, not an experiment. Its descriptive claim (rulers who ignore force and self-interest tend to fall) is widely accepted; its advice is argued over to this day. |
| **Limits** | Machiavelli wrote for a new prince in a violent age. His other major book, the *Discourses on Livy*, praises republics, laws and citizen participation, so scholars disagree about whether *The Prince* is sincere advice, a job application or even satire. |
| **Canonical example** | Chapter 17: asked whether it is better to be loved or feared, he answers both, but if one must choose it is safer to be feared, provided the ruler avoids being **hated** (he must not seize his subjects' property or women). |
| **Your world** | A new director inherits a delayed solar tender. A purely "nice" approach (trusting every contractor's date) fails; a Machiavellian reading asks who gains from delay and what leverage exists. |
| **Non-example** | Lying to colleagues for personal gain. Machiavelli's argument concerns a ruler's duty to the state's survival, not everyday selfishness; "Machiavellian" in the psychology sense (manipulative personality) is a later, narrower use. |
| **Say it well** | "Machiavelli's real point was not 'be cruel', it was 'look at how power actually works before you decide what is right to do'." |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Myth: 'the end justifies the means'",
          md: md`Machiavelli never wrote this sentence. The closest passage (chapter 18) says that in the actions of princes, where there is no court to appeal to, people **look to the outcome**: if a prince wins and keeps his state, his means will be judged honourable. That is an observation about how the public judges rulers, not a general licence. Quote it that way and you will correct people politely and accurately.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: virtù and fortuna

| | |
|---|---|
| **Statement** | "Chance (**fortuna**) governs perhaps half of what happens; the other half is left to **virtù**, the skill, nerve and adaptability with which a leader prepares and acts." |
| **Origin** | *The Prince*, chapter 25. Fortuna is compared to a flooding river: you cannot stop the flood, but in calm times you can build dykes and channels. |
| **Mechanism** | Fortune offers occasions; virtù recognises and seizes them, and prepares defences in advance. Machiavelli adds that people fail when times change and they do not change their methods. |
| **Evidence strength** | A metaphor, not a measured split. "Half" is rhetorical. |
| **Limits** | Virtù is not moral virtue; it can include ruthlessness. The idea also invites hindsight: we call winners skilful and losers unlucky. |
| **Your world** | An unexpected budget surplus after an oil-price rise is fortuna; having a ready, costed project file that can be approved that month is virtù. |
| **Non-example** | Gambling on a risky contractor and calling it boldness. Virtù includes preparation (the dykes), not only daring. |
| **Say it well** | "Machiavelli would say luck is half the game, but you build the dykes before the flood." |`,
        },
        {
          kind: "explain",
          prompt: "Why does Machiavelli think a ruler who is good in every situation may harm his own people? Use the idea of other players.",
          answer: "Because a ruler is not acting alone: neighbours, rivals and factions may break promises and use force. If he always keeps his word and spares every enemy while others do not, they exploit him, and the cost falls on the city and its citizens, not only on him. Machiavelli therefore separates private virtue from the ruler's duty to keep the state safe.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Max Weber? Germany in 1919",
          md: md`**Max Weber** (1864 to 1920) was a German sociologist, economist and lawyer, one of the founders of modern social science (his best-known book links Protestant ethics to the spirit of capitalism). In **January 1919** Germany had just lost the **First World War** (1914 to 1918), the emperor had abdicated, and revolutionary councils and armed groups were fighting in the streets of Berlin and Munich over who should rule. In that chaos, students in Munich asked Weber to speak on politics as a profession. His lecture, **"Politics as a Vocation"**, opens with a definition of the state that is still the standard one. Why it matters: he defined the state at the very moment it was being contested by force.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the state as the monopoly of legitimate force

| | |
|---|---|
| **Statement** | "A state is a human community that (successfully) claims the **monopoly of the legitimate use of physical force** within a given territory." |
| **Origin** | Weber, "Politics as a Vocation", 1919. |
| **Mechanism** | Three parts do the work. **Force**: every state ultimately backs its rules with police, courts and army. **Monopoly**: others may use force only with the state's permission (self-defence, licensed guards). **Legitimate**: most people accept this claim as rightful, which is why most obey without force being used. |
| **Evidence strength** | A **definition**, so not true or false, but the most widely used one in political science. Its usefulness shows in how it identifies "failed states": places where militias or gangs share the use of force. |
| **Limits** | It defines the state by its means, not its purposes (welfare, justice). Many real states have contested monopolies at the edges. |
| **Your world** | A ministry inspector can close an unsafe site and a court can enforce the penalty; a private company cannot. Behind every tender rule is, ultimately, enforceable public authority. |
| **Non-example** | A large utility or oil company that controls vital resources. Economic power is not a state, because it has no rightful claim to force. |
| **Say it well** | "Weber's definition is the one to remember: the state is whoever successfully claims the right to use force, and the key word is legitimate." |

### Idea 4: three sources of legitimate authority

Why do people accept the claim? Weber's answer is three **ideal types** (pure models; real cases mix them):

| Type | People obey because... | Classic example | Weakness |
|---|---|---|---|
| **Traditional** | It has always been so; custom and inherited status | Hereditary rulers, tribal and family elders | Hard to adapt when conditions change |
| **Charismatic** | Devotion to an exceptional person seen as gifted | Founders of movements, revolutionary or war leaders | Fragile at succession: the gift is personal |
| **Rational-legal** | The rule and the office, not the person | A civil service, courts, elected offices | Can become rigid: Weber's "iron cage" of bureaucracy |

Weber also described the **routinisation of charisma**: after a charismatic founder, followers turn his authority into rules or a hereditary line so that it survives him.

**Say it well**: "Weber would ask whether people obey here because of custom, because of a person, or because of the rules. Most real systems are a blend."`,
        },
        {
          kind: "explain",
          prompt: "Weber's definition says the state 'successfully claims' a 'legitimate' monopoly. Why are both words needed? What would be missing without each?",
          answer: "Without 'successfully', any group that merely announced it was the state would qualify; the claim must actually hold in practice across the territory. Without 'legitimate', an occupying army or a gang that controlled a city by terror would count as a state. Legitimacy explains why most people obey without force being used, which is what makes a state cheap and stable to run.",
        },
        {
          kind: "callout",
          tone: "tip",
          title: "Ibn Khaldun and Weber side by side",
          md: md`Both ask why people follow rulers. **Ibn Khaldun** answers from the ruling group's side: cohesion (asabiyyah) wins power and its decay loses it. **Weber** answers from the followers' side: they accept the claim because of tradition, charisma or rules. Put together: a regime needs a cohesive core **and** wide acceptance. Ibn Khaldun's founding generation looks like charismatic authority; his later, settled dynasties rely on tradition and paid officials, which is close to Weber's routinisation.`,
        },
        { kind: "sources", refs: ["pl19-r1", "pl19-r2"] },
      ],
    },
    {
      layer: "applied",
      title: "Taking real situations apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Reading a ministry decision through Weber",
          given: md`Illustrative. A rooftop solar programme for government buildings has been approved in principle. Three people can move or stop it: the long-serving undersecretary, a popular new minister who announced it on television, and the tender committee that applies procurement law.`,
          steps: [
            { md: md`**Name each source of authority.** Undersecretary: largely **traditional** inside the ministry (seniority, relationships, "how things are done"), formally rational-legal. Minister: rational-legal (the office) plus **charismatic** (public profile, personal commitment). Tender committee: purely **rational-legal** (the law and the procedure).` },
            { md: md`**Ask what each one cannot do.** The minister cannot skip the tender law; the committee cannot invent a budget; the undersecretary cannot openly overrule the minister but can slow the file.` },
            { md: md`**Spot the fragility.** Charismatic backing is personal: if the minister changes in a reshuffle, the programme may lose its champion. That is Weber's succession problem.` },
            { md: md`**Apply the routinisation idea.** Turn the minister's backing into rules while it lasts: a cabinet decision, a budget line, a tender document. Then the programme survives a change of person.` },
            { md: md`**Add Machiavelli's question.** Who gains from delay (a competing department, a contractor with an older contract)? Plan for them rather than assume goodwill.` },
          ],
          result: md`Authority in the programme is a blend; its weak point is that the strongest support is personal. The practical move is to convert charisma into procedure early: formal decisions, budget lines and published documents.`,
        },
        {
          kind: "question",
          question: {
            id: "pl19-l01-p1",
            type: "mcq",
            prompt: md`A founder's startup has grown to 60 people. Staff follow decisions because "the founder said so", and nobody knows what happens when she is travelling. Which of Weber's ideas best names the risk?`,
            options: [
              "Traditional authority: the firm relies on old customs",
              "The succession problem of charismatic authority, solved by routinisation",
              "The monopoly of legitimate force",
              "Fortuna overwhelming virtù",
            ],
            answer: 1,
            explanation: md`Authority rests on one exceptional person. Weber's remedy is routinisation: written decision rights, processes and roles, so that the organisation runs when the person is absent.`,
            concepts: ["pl19.legitimacy-types"],
            difficulty: 1,
          },
        },
        {
          kind: "question",
          question: {
            id: "pl19-l01-p2",
            type: "mcq",
            prompt: md`Which of these is closest to what Machiavelli actually argued?`,
            options: [
              "Any act is justified if it brings personal advantage.",
              "Rulers should always be feared rather than loved, whatever the cost.",
              "A ruler must sometimes act against conventional morality to keep the state safe, and should avoid being hated.",
              "Politics should be guided by an ideal republic described by philosophers.",
            ],
            answer: 2,
            explanation: md`Machiavelli ties hard measures to the necessity of keeping the state, warns against being hated, and rejects imagined republics in favour of the effectual truth.`,
            concepts: ["pl19.machiavelli-realism"],
            difficulty: 2,
          },
        },
        {
          kind: "explain",
          prompt: "Why is charismatic authority strongest at the start of a movement and weakest at the moment of succession?",
          answer: "At the start, people follow the person directly, so decisions are fast and loyalty is intense, with no rules to slow anything down. But the authority lives in that person, not in an office, so it cannot be handed on automatically. When the leader goes, followers must either find a new extraordinary person or convert the authority into rules or heredity, and that transition is where movements split.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using these ideas in conversation and at work",
      blocks: [
        {
          kind: "md",
          md: md`### How to use them well

- **When politics comes up at a diwaniya**, describe mechanisms, not sides: "Weber would say the question is whether people see this decision as legitimate" is neutral and sharp.
- **When someone says "Machiavellian"**, you can add the nuance: he described power honestly, also wrote in praise of republics, and never wrote "the end justifies the means".
- **At work**, map authority before you push a file: who has the office (rational-legal), who has the history (traditional), who has the following (charismatic). Many stuck decisions are stuck because they were sent to the formal owner when the real veto sat elsewhere.
- **In your ventures**, routinise early: decision rights and simple procedures make you less of a bottleneck.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Cynicism as sophistication.** Realism describes power; it does not say that ethics is irrelevant. Weber himself ended his lecture demanding an **ethic of responsibility**: answer for the foreseeable consequences of your acts, not only for good intentions.
- **Treating the three types as boxes.** They are ideal types; real authority is a blend, and the blend shifts over time.
- **Using these words about Kuwait carelessly.** Classifying a specific government or ruling family in a social setting can sound like a political verdict. Keep to concepts and widely accepted facts.`,
        },
        {
          kind: "scenario",
          scenario: "pl19-s1",
        },
        {
          kind: "question",
          question: {
            id: "pl19-l01-p3",
            type: "short",
            prompt: md`Choose one project or decision you are involved in now (ministry or venture). In 100 to 150 words, map the authority around it: name two or three actors, classify each one's authority using Weber's types, name one fortuna risk, and state one virtù move (preparation) you will make this month.`,
            rubric: [
              "Names two or three concrete actors (roles are enough, no private details needed).",
              "Classifies each with a Weber type and a reason, allowing for blends.",
              "Identifies a realistic fortuna risk (a reshuffle, a budget shock, a price change).",
              "Proposes a specific preparatory move that reduces dependence on one person or on luck.",
              "Neutral, professional tone; no personal attacks.",
            ],
            modelAnswer: md`Project: tender for rooftop PV on 40 schools. Actors: the minister, who announced it (rational-legal office plus charismatic public backing); the long-serving department director (formally rational-legal, in practice traditional: his sign-off is expected on every technical file); the Central Agency for Public Tenders committee (rational-legal: it follows procurement law only). Fortuna risk: a cabinet reshuffle before award would remove the charismatic champion. Virtù move: this month I will get the budget line and the tender scope approved as a formal decision and brief the director early so that he co-owns the technical specification, so the project rests on documents and the director's support rather than on one person.`,
            explanation: md`A strong answer treats authority as a blend and turns the analysis into a move that converts personal backing into procedure.`,
            concepts: ["pl19.legitimacy-types", "pl19.virtu-fortuna"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl19-s1",
      title: "The champion leaves",
      context: md`Illustrative. You lead a grid-scale storage pilot that the previous minister championed in public. A reshuffle brings a new minister who has not mentioned the pilot. The budget is approved in principle but the tender has not been issued.`,
      start: "n1",
      concepts: ["pl19.legitimacy-types", "pl19.virtu-fortuna", "pl19.machiavelli-realism"],
      nodes: {
        n1: {
          md: md`A colleague says: "Let us just wait; if the new minister likes it, he will call us." What do you do first?`,
          choices: [
            { text: "Wait as suggested; pushing now looks political.", next: "n2", score: 3, feedback: "Waiting leaves the pilot dependent on fortuna. Charismatic backing has gone and nothing has replaced it." },
            { text: "Prepare a two-page brief tied to the new minister's stated priorities and request a short slot through the undersecretary.", next: "n3", score: 9, feedback: "Virtù: you prepare the dyke before the flood and use the proper channel, which respects rational-legal and traditional authority." },
            { text: "Ask the former minister to call the new one on your behalf.", next: "n2", score: 2, feedback: "This ties the pilot to a person who has lost office and may look like going around the new chain of command." },
          ],
        },
        n2: {
          md: md`Two months pass. The finance department proposes moving the unused budget to another programme. What now?`,
          choices: [
            { text: "Send the brief now, with the approved budget decision attached and the risk of losing the slot spelled out.", next: "n3", score: 6, feedback: "Better late than never; the formal decision is your strongest asset because it is rational-legal, not personal." },
            { text: "Accept the loss; it was the old minister's project.", score: 1, feedback: "You let the project die with its champion: the classic failure of authority that was never routinised." },
          ],
        },
        n3: {
          md: md`The new minister is interested but says: "I do not want to carry my predecessor's projects." How do you frame it?`,
          choices: [
            { text: "Frame it as the ministry's programme, grounded in the approved plan and in his priorities, and offer him the first public milestone.", score: 10, feedback: "You move the project from personal to institutional ownership and give the new leader a reason to own it. Weber and Machiavelli would both approve." },
            { text: "Insist it was already approved and he has no choice.", score: 3, feedback: "Formally true perhaps, but it makes him an opponent. Authority that is accepted is cheaper than authority that is enforced." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "pl19-l01-q1",
      type: "mcq",
      prompt: "Complete Weber's definition: the state is a human community that successfully claims the monopoly of...",
      options: [
        "taxation within a given territory",
        "the legitimate use of physical force within a given territory",
        "law-making for its citizens",
        "the loyalty of a nation",
      ],
      answer: 1,
      explanation: md`"Politics as a Vocation" (1919). Taxes and laws follow from it, but the defining means is legitimate force.`,
      concepts: ["pl19.weber-state"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl19-l01-q2",
      type: "mcq",
      prompt: "A respected tribal elder settles a dispute and both families accept his ruling because 'this is how it has always been done'. Which type of authority is this?",
      options: ["Charismatic", "Traditional", "Rational-legal", "Coercive"],
      answer: 1,
      explanation: md`Obedience rests on custom and inherited status, Weber's traditional authority. If they obeyed because of his extraordinary personal qualities alone it would lean charismatic.`,
      concepts: ["pl19.legitimacy-types"],
      difficulty: 1,
    },
    {
      id: "pl19-l01-q3",
      type: "multi",
      prompt: "Which statements about Machiavelli are accurate? (Select all that apply.)",
      options: [
        "He wrote The Prince after losing his post when the Medici returned to Florence.",
        "He wrote the phrase 'the end justifies the means'.",
        "He also wrote the Discourses on Livy, which praise republics.",
        "He advised rulers to be feared rather than loved, but never hated.",
        "He was a Medici prince himself.",
      ],
      answer: [0, 2, 3],
      explanation: md`He was a republican civil servant who lost office in 1512, wrote The Prince in 1513, and also wrote the Discourses. The famous phrase is a later paraphrase.`,
      concepts: ["pl19.machiavelli-realism"],
      difficulty: 2,
    },
    {
      id: "pl19-l01-q4",
      type: "mcq",
      prompt: "In Machiavelli's image of fortuna as a flooding river, what does virtù correspond to?",
      options: [
        "Praying that the river does not flood",
        "Building dykes and channels in calm weather",
        "Moving away from the river",
        "Accepting the flood as fate",
      ],
      answer: 1,
      explanation: md`Virtù is preparation plus decisive action; it cannot stop chance but can limit and channel its damage.`,
      concepts: ["pl19.virtu-fortuna"],
      difficulty: 1,
    },
    {
      id: "pl19-l01-q5",
      type: "decision",
      prompt: md`A friend says: "Weber proves that might makes right: whoever has the guns is the state." Your best reply?`,
      options: [
        { text: "Agree: force is all that matters.", score: 0, feedback: "That drops the key word, legitimate." },
        { text: "Point out that Weber says legitimate force: a gang that rules by terror is not a state in his sense, and legitimacy is why most people obey without force.", score: 1, feedback: "Accurate and concise." },
        { text: "Say Weber was writing about Germany only, so it does not apply elsewhere.", score: 0.2, feedback: "His definition is general; that is why it is still used." },
      ],
      explanation: md`Weber separates power (force) from authority (power accepted as rightful).`,
      concepts: ["pl19.weber-state", "pl19.legitimacy-types"],
      difficulty: 2,
    },
    {
      id: "pl19-l01-q6",
      type: "short",
      prompt: "In two or three sentences, what is the routinisation of charisma and why does it happen?",
      rubric: [
        "Charismatic authority rests on an extraordinary person.",
        "It cannot be passed on automatically at succession.",
        "Followers convert it into rules, offices or heredity so it outlasts the person.",
      ],
      modelAnswer: md`Charismatic authority belongs to an exceptional individual, so it is unstable when that person dies or leaves. To keep the movement or organisation going, followers turn it into something transferable, written rules, offices or a hereditary line. That is the routinisation of charisma.`,
      explanation: md`Weber's answer to the succession problem; it also maps onto Ibn Khaldun's settled later generations.`,
      concepts: ["pl19.legitimacy-types"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl19-l01-f1", front: "Weber's definition of the state (1919)", back: "A human community that successfully claims the monopoly of the legitimate use of physical force within a given territory.", concepts: ["pl19.weber-state"] },
    { id: "pl19-l01-f2", front: "In Weber's definition of the state, why does the word 'legitimate' matter?", back: "It separates a state from a gang or an occupier: people accept the claim as rightful, so most obey without force.", concepts: ["pl19.weber-state"] },
    { id: "pl19-l01-f3", front: "Weber: authority based on custom and inherited status", back: "Traditional authority.", concepts: ["pl19.legitimacy-types"] },
    { id: "pl19-l01-f4", front: "Weber: authority based on devotion to an exceptional person", back: "Charismatic authority.", concepts: ["pl19.legitimacy-types"] },
    { id: "pl19-l01-f5", front: "Weber: authority based on rules and offices, not persons", back: "Rational-legal authority (bureaucracy, courts, elected offices).", concepts: ["pl19.legitimacy-types"] },
    { id: "pl19-l01-f6", front: "Weak point of charismatic authority (Weber)", back: "Succession: the gift belongs to the person, so it must be routinised into rules or heredity to survive.", concepts: ["pl19.legitimacy-types"] },
    { id: "pl19-l01-f7", front: "Machiavelli's central method in The Prince", back: "Describe the 'effectual truth' of how power is won and kept, not how rulers ought to behave.", concepts: ["pl19.machiavelli-realism"] },
    { id: "pl19-l01-f8", front: "Did Machiavelli write 'the end justifies the means'?", back: "No. Chapter 18 says people judge princes by outcomes when there is no court to appeal to; the phrase is a later paraphrase.", concepts: ["pl19.machiavelli-realism"] },
    { id: "pl19-l01-f9", front: "Machiavelli's virtù versus fortuna", back: "Fortuna: chance, a flooding river. Virtù: the skill and preparation that builds dykes before the flood.", concepts: ["pl19.virtu-fortuna"] },
    { id: "pl19-l01-f10", front: "Who and when: The Prince", back: "Niccolò Machiavelli, Florentine official, written 1513 after the Medici returned; published 1532.", concepts: ["pl19.machiavelli-realism"] },
    { id: "pl19-l01-f11", front: "At the ministry, how do you protect a project backed only by one minister's charisma?", back: "Routinise it: a formal decision, a budget line and published tender documents, so it survives a reshuffle.", concepts: ["pl19.legitimacy-types"] },
  ],
};

export default lesson;
