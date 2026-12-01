import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl09-l02",
  title: "Influence II: liking, scarcity, unity and the Benjamin Franklin effect",
  summary:
    "The relationship principles: we say yes to people we like and to people who are 'one of us', and we want what is scarce. Add the Benjamin Franklin effect (asking a favour can make someone like you more) and a simple test for the line between persuasion and manipulation.",
  minutes: 45,
  takeaway:
    "People say yes to those they like and see as 'one of us', and they want what is scarce; use these levers only when they are true, and build the relationship before any deadline.",
  apply:
    "This week, ask one senior colleague for his advice on a specific problem you genuinely face, then go back within a few days and tell him what you did with it. Note how the next conversation with him feels.",
  objectives: [
    "You can state liking, scarcity and unity in one sentence each, with origin, mechanism and evidence strength.",
    "You can explain the Benjamin Franklin effect, where it comes from and why its evidence is thin.",
    "You can sequence an ask: relationship first, then evidence, then the reason to act now.",
    "You can apply the honesty test to any use of influence, including your own.",
  ],
  concepts: [
    { id: "pl09.liking", name: "Liking", description: "People say yes more readily to those they like; liking is raised by similarity, genuine compliments, cooperation towards shared goals and familiarity.", competency: "pl-society", related: ["pl09.unity", "pl09.franklin-effect"] },
    { id: "pl09.scarcity", name: "Scarcity", description: "Things seem more valuable when they are rare, dwindling or about to be lost; explained by loss aversion and by reactance against lost freedom.", competency: "pl-society", related: ["pl09.ethical-influence"] },
    { id: "pl09.unity", name: "Unity", description: "People say yes to those they see as part of their own group ('one of us'): family, place, faith, shared experience; stronger than mere liking because it is about identity.", competency: "pl-society", related: ["pl09.liking"] },
    { id: "pl09.franklin-effect", name: "Benjamin Franklin effect", description: "Doing someone a favour can make you like them more; from Franklin's autobiography, tested by Jecker and Landy (1969), with few modern replications.", competency: "pl-society", related: ["pl09.liking", "pl09.commitment-consistency"] },
    { id: "pl09.ethical-influence", name: "Honest influence", description: "Influence is honest when the levers you use are true and the outcome serves the other person too; false levers or exploited needs make it manipulation.", competency: "pl-society", related: ["pl09.influence-principles", "pl09.scarcity"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The relationship principles and the line you do not cross",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In Kuwait, almost every important yes passes through a relationship: who you are, whose son you are, which diwaniya you sit in, whether people like you. Investors say the same thing in other words ("we back founders we trust"). These principles explain why, and they also explain the most common manipulation you will meet: the fake deadline.`,
        },
        {
          kind: "timeline",
          title: "The relationship principles: where they come from",
          events: [
            { year: 1736, label: "Franklin becomes clerk of the Pennsylvania Assembly", detail: "The setting of his borrowed-book story." },
            { year: 1954, label: "Robbers Cave camp study", detail: "Shared goals reduce hostility between groups." },
            { year: 1966, label: "Brehm's reactance", detail: "A threatened freedom becomes more wanted." },
            { year: 1968, label: "Zajonc's mere exposure", detail: "Familiar things are liked more." },
            { year: 1969, label: "Jecker and Landy test the Franklin effect", detail: "A small study, rarely repeated." },
            { year: 1970, label: "Tajfel's minimal groups", detail: "Even arbitrary groups favour their own." },
            { year: 1975, label: "The cookie jar study", detail: "Scarce, and newly scarce, seems better." },
            { year: 1979, label: "Prospect theory", detail: "Kahneman and Tversky: losses loom larger than gains." },
            { year: 1984, label: "Cialdini's Influence", detail: "Liking and scarcity among the six principles." },
            { year: 2016, label: "Pre-Suasion adds unity", detail: "Shared identity as the seventh principle." },
          ],
          caption: "Two centuries between Franklin's anecdote and Cialdini's list: the anecdote came first, the experiments much later.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Robbers Cave study, and who was Robert Zajonc?",
          md: md`In the summer of 1954, **Muzafer Sherif** (whom you met in lesson 1) and colleagues took 22 American boys of about eleven, from similar backgrounds, to a summer camp in **Robbers Cave State Park, Oklahoma**. This was post-war America, at the start of the Cold War and in the years when racial segregation was being challenged in the courts, and the question was how hostility between groups starts and how it ends. The boys were split into two groups, the **Eagles** and the **Rattlers**. Competitions with prizes quickly produced name-calling and raids on each other's cabins. Simply bringing the groups together did not help; what reduced hostility were **shared goals** that needed both groups, such as fixing the camp's water supply. (A 2018 book by Gina Perry, *The Lost Boys*, raised questions about how the camp was run.) **Robert Zajonc** (1923 to 2008) was born in Poland, lived through the Second World War in Europe as a young man, and became a leading social psychologist at the University of Michigan; his 1968 **mere exposure** studies showed that people rate unfamiliar words, faces and symbols more positively the more often they have seen them.`,
        },
        {
          kind: "md",
          md: md`### 5. Liking

| | |
|---|---|
| **Statement** | We say yes more easily to people we like, and we like people who are similar to us, praise us, cooperate with us and are familiar. |
| **Origin** | Cialdini, Influence (1984). Ingredients come from earlier research: **similarity-attraction** (Donn Byrne, 1960s), the **mere exposure effect** (Robert Zajonc, 1968: repeated exposure to a neutral stimulus increases liking), and Muzafer Sherif's Robbers Cave study (1954) on shared goals reducing hostility between groups. |
| **Why it holds** | Similar, friendly, familiar people are more likely to be allies and less likely to cheat us, so we lower our guard. Cooperation turns "him" into "us". |
| **Evidence** | **Solid** for similarity and familiarity effects in many studies. Compliments work even when people suspect them, but obvious flattery from someone who wants something can backfire. Mere exposure is well replicated for neutral stimuli and weaker for things people already dislike. |
| **Limits** | Liking makes people listen, not accept bad terms. It is weak against strong self-interest and can collapse if the similarity or praise is found to be fake. |
| **Example** | Before a contract negotiation, a contractor's manager learns that you both studied in the Netherlands. The conversation warms up, and the negotiation feels easier. Nothing about the contract changed. |
| **Say it well** | "We got on well, which helps, but I want to read the terms as if I had never met him." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Kahneman, Tversky and Brehm?",
          md: md`**Daniel Kahneman** (1934 to 2024) and **Amos Tversky** (1937 to 1996) were Israeli psychologists at the Hebrew University of Jerusalem who began working together in 1969. Economics at the time assumed that people choose rationally; the two showed, with simple questions about bets, that people are systematically "irrational" in predictable ways. Their **prospect theory** (1979) found that **losses loom larger than equal gains**: losing 100 KWD hurts more than winning 100 KWD pleases. Kahneman received the Nobel memorial prize in economics in 2002; Tversky had died, and the prize is not given after death (pl03 covers their work). **Jack Brehm** (1928 to 2009) was an American psychologist who had worked on cognitive dissonance; in 1966 he proposed **reactance**: when someone threatens to take away a freedom, we want it more. Together these explain why "only two left" and "offer ends Friday" work: they turn a missed chance into a loss and a threat to our freedom to choose.`,
        },
        {
          kind: "md",
          md: md`### 6. Scarcity

| | |
|---|---|
| **Statement** | Things seem more valuable when they are rare, running out or about to be lost, and exclusive information seems more persuasive. |
| **Origin** | Cialdini, Influence (1984). Supporting mechanisms: **psychological reactance** (Jack Brehm, 1966: when a freedom is threatened, we want it more) and **loss aversion** (Kahneman and Tversky's prospect theory, 1979; see pl03). Classic study: **Worchel, Lee and Adewole (1975)**: the same cookies were rated more desirable from a jar with two than from a jar with ten, and more again when the jar had just gone from ten to two. |
| **Why it holds** | Scarce things often are better (or at least harder to get), and losing an option feels worse than never having it. Deadlines also force a decision, which suits the person setting them. |
| **Evidence** | **Solid as a tendency**, with effects depending on whether people already want the thing. Scarcity raises value mostly for items people already find attractive; it does little for things they do not want. |
| **Limits** | Weak when the scarcity is obviously artificial, when the decider is experienced (good procurement officers ignore "this price is valid until Friday"), or when there are substitutes. |
| **Example** | A vendor says the price is valid "only this week because of a regional allocation". An investor says "the round closes in ten days". Sometimes true; often a tactic. |
| **Say it well** | "If the deadline is real, I understand. If it is not, I would rather take a week and give you a proper answer." |`,
        },
        {
          kind: "explain",
          prompt: "In the cookie study, why did cookies from a jar that had just dropped from ten to two seem better than cookies from a jar that always held two?",
          answer: "Both jars signal scarcity, but the falling jar also signals a loss: something you could have had is disappearing. Loss aversion makes that loss feel larger than the simple absence of cookies, and reactance makes you want the option more because your freedom to have it is being taken away. The change also suggests that other people wanted them, which adds a touch of social proof. Fixed scarcity tells you the thing is rare; newly created scarcity tells you that you are losing it.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Henri Tajfel?",
          md: md`**Henri Tajfel** (1919 to 1982) was born into a Jewish family in Poland and went to study in France, partly because Polish universities then restricted Jewish students. When the **Second World War** began he joined the French army, was captured by the Germans in 1940 and survived five years as a prisoner of war by hiding that he was a Polish Jew. After the war he found that almost all his family and many friends had been murdered in the **Holocaust**. He spent his career asking how ordinary people come to favour their own group and discriminate against others. At the **University of Bristol** in England, around 1970, he divided schoolboys into groups on trivial grounds (for example which of two modern painters they preferred) and found that they still favoured their own group when sharing out rewards. With John Turner he built **social identity theory** (1979): part of who we are comes from the groups we belong to. Cialdini's unity is a practical use of this idea.`,
        },
        {
          kind: "md",
          md: md`### 7. Unity

| | |
|---|---|
| **Statement** | We say yes to people we see as part of our own group: not "they are like us" but "they are us". |
| **Origin** | Added by Cialdini in **Pre-Suasion** (2016). Two routes to unity: **being together** (kinship, place, faith, nation) and **acting together** (shared experiences, working, singing or moving in synchrony). Related: Henri Tajfel's **social identity theory** (1970s) and minimal-group experiments. |
| **Why it holds** | Helping kin and close group members has deep evolutionary and social roots: obligations within the group are enforced by reputation and by love. When someone is one of us, their interest feels like ours. |
| **Evidence** | **Solid** for in-group favouritism generally (Tajfel's minimal groups showed favouritism even with arbitrary groups). Specific "unity" persuasion techniques are newer and less tested. |
| **Limits** | Unity excludes as easily as it includes: appealing to one group can alienate everyone else in the room. In a public body, family or tribal unity in decisions is the root of **wasta**, which can turn favouritism into unfairness. |
| **Example** | Two Kuwaiti engineers meet at an overseas conference. "You are from Kuwait? Which area? Whose son are you?" Within a minute there is a shared map of families and schools, and trust is high. |
| **Say it well** | "We are all trying to get this plant connected before summer, so let us solve it as one team." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Benjamin Franklin, and what was Pennsylvania in the 1730s?",
          md: md`**Benjamin Franklin** (1706 to 1790) was one of the most remarkable people of the eighteenth century: a printer and newspaper owner in **Philadelphia**, a scientist famous for his experiments with electricity and the invention of the lightning rod, a writer of practical sayings, and later a diplomat and one of the **founders of the United States**, who signed the Declaration of Independence in 1776. In the 1730s there was no United States yet: the east coast of North America was a row of **British colonies**, each with its own elected assembly. Franklin, then in his early thirties and rising in business, became clerk of the **Pennsylvania Assembly** in 1736. His *Autobiography*, which he began writing in 1771 and which was published after his death, is a famous guide to self-improvement, and the borrowed-book story is one of its best-known anecdotes. That is why it matters: the "effect" begins as one shrewd man's observation about his own life, not as an experiment.`,
        },
        {
          kind: "md",
          md: md`### Bonus idea: the Benjamin Franklin effect

| | |
|---|---|
| **Statement** | A person who has done you a favour tends to like you more and is more ready to do you another. |
| **Origin** | **Benjamin Franklin's Autobiography**: as a young clerk of the Pennsylvania Assembly (late 1730s), he faced a hostile new member. Instead of flattering him, Franklin asked to borrow a rare book from his library, returned it with a thank-you note, and found the man friendly afterwards. Franklin quoted "an old maxim" that he who has once done you a kindness will be more ready to do you another than he whom you yourself have obliged. Experiment: **Jon Jecker and David Landy (1969)**. |
| **Why it holds** | Probably **cognitive dissonance** or **self-perception**: "I helped him, so I must like him." It is the mirror image of reciprocity: the helper's attitude changes to fit the action. |
| **Evidence** | **Mixed and thin.** Jecker and Landy's study was small, and there are few modern replications. The idea fits well-established dissonance research, so it is plausible, but treat the specific effect as under-tested. |
| **Limits** | Works for small, easy favours asked respectfully. Large or repeated requests feel like exploitation and backfire. |
| **Example** | Asking a senior engineer in another department, "Could I ask your advice on how you handled the grid connection at your plant?" often builds more goodwill than praising him. |
| **Say it well** | "I find people like being asked for advice: it is the Benjamin Franklin effect, I suppose, and it costs nothing." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check the exact Franklin wording before quoting it",
          md: md`The paraphrase above follows the well-known passage in Franklin's Autobiography. Wording differs slightly between editions. If you want to quote it word for word in a talk, check a reliable edition first (for example the Library of America or Yale edition of Franklin's papers).`,
        },
        {
          kind: "explain",
          prompt: "Reciprocity says the person who received a favour feels drawn to the giver. The Benjamin Franklin effect says the person who gave the favour comes to like the receiver. How can both be true?",
          answer: "They work on different people through different mechanisms. Reciprocity acts on the receiver: owing a debt is uncomfortable, so he wants to repay. The Franklin effect acts on the giver: having helped someone, he explains his own action to himself by deciding that he must like that person (dissonance or self-perception). So a small, respectful request for help can build goodwill in the helper, while a gift builds obligation in the receiver; the two can even run in a cycle.",
        },
        {
          kind: "matrix",
          title: "The honesty test for any use of influence",
          xAxis: ["The lever is false", "The lever is true"],
          yAxis: ["Outcome bad for them", "Outcome good for them"],
          cells: [
            { label: "Well-meant trick", detail: "Fake deadline for a good deal. Still wrong: when it is discovered, trust is gone, and trust is your main asset." },
            { label: "Honest persuasion", detail: "Real scarcity, real experts, real peers, for an outcome that serves them. Use freely." },
            { label: "Manipulation", detail: "Invented social proof or false urgency to push something they do not need. Never." },
            { label: "Exploitation", detail: "True levers used against their interest (a real deadline used to rush a bad decision). Avoid." },
          ],
          caption: "Cialdini's own advice is to use influence only when the levers are genuinely present: point them out, do not manufacture them.",
        },
        {
          kind: "flow",
          title: "A useful order for an important ask (a working heuristic, not a law)",
          steps: [
            { label: "Relationship", detail: "Unity and liking: shared goals, real common ground" },
            { label: "Give first", detail: "Reciprocity: information, help, credit" },
            { label: "Reduce doubt", detail: "Social proof and authority: comparable bodies, experts" },
            { label: "Small yes", detail: "Commitment: agree criteria or a first step" },
            { label: "Reason to act now", detail: "Scarcity: only if a real deadline or limit exists" },
          ],
          caption: "Relationship and evidence before urgency. Starting with a deadline makes people suspicious.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Rewriting an ask with the relationship principles",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "An investor follow-up that pushes too hard",
          given: md`Illustrative draft email after a first meeting with a Gulf investor: "Dear Mr. Faisal, thanks for the meeting. Our round is closing very soon and we are oversubscribed, so please confirm your interest by Thursday. Many top investors are already in. Best regards."`,
          steps: [
            { md: md`**Diagnose:** three levers (scarcity, social proof, a commitment request), all vague. If the round is not oversubscribed, it is a false lever. If it is true, it reads as pressure without warmth. No relationship, no reciprocity.` },
            { md: md`**Unity and liking first:** refer to something genuine you share from the meeting: "I enjoyed our conversation about building energy companies in the Gulf; your point about utilities moving slowly was exactly what we see too."` },
            { md: md`**Reciprocity:** give something useful: "As promised, attached is the short note on the tender calendar we discussed."` },
            { md: md`**Social proof and authority, specifically and truthfully:** "Two angel investors with energy backgrounds have committed" (only if true; names when they agree to be named).` },
            { md: md`**Scarcity only if real:** "We plan to close the round at the end of the month, so if you would like to look at the data room, next week would be ideal." A real date, stated calmly, is a reason, not a threat.` },
            { md: md`**Small commitment:** "Would a 30-minute call on Tuesday or Wednesday work to go through the numbers?"` },
          ],
          result: md`Same levers, but true, specific and in the right order. The rewritten email is warmer, more credible and gives the investor an easy small yes (a call) instead of a big one (commit by Thursday).`,
        },
        {
          kind: "md",
          md: md`### Phrases to memorise: instead of ... say ...

| Instead of | Say | Principle, used honestly |
|---|---|---|
| "You look great, sir, very smart." | "Your team's work on the substation was the clearest I have seen in the ministry." | Liking: a specific, true compliment |
| "Everyone wants this, you must hurry." | "We have two slots left for site visits this month; would you like one?" | Scarcity: real and specific |
| "As a Kuwaiti you have to support us." | "We both want this built here, by people from here." | Unity: shared goal, not pressure |
| "Can you sign off on the whole design?" | "Could I ask your advice on one part of the design?" | Franklin effect and a small commitment |
| "Our price is the best in the region." | "If the timing does not work for you, I would rather you wait than rush." | Honesty, which builds liking and trust |

Say each pair out loud twice. The second column should feel natural in your voice; adjust the words until it does.`,
        },
        {
          kind: "question",
          question: {
            id: "pl09-l02-p1",
            type: "decision",
            prompt: md`A vendor tells you: "This price is only valid until the end of the week, because our regional allocation for this inverter model is almost gone." You are not ready to decide. What do you say?`,
            options: [
              { text: "\"Fine, we will sign by Friday.\"", score: 0.1, feedback: "Scarcity has made the decision for you, before your evaluation is done." },
              { text: "\"I understand if the allocation is real. Could you put the deadline and the allocation in writing? We will decide when our evaluation is complete, and if the price changes we will compare it then.\"", score: 1, feedback: "Respects the possibility that it is true, tests it, and keeps your process in charge." },
              { text: "\"I do not believe you.\"", score: 0.3, feedback: "May be right, but accusing damages the relationship. Testing the claim works better." },
            ],
            explanation: md`The defence against scarcity is to ask for the limit in writing and to separate the decision from the deadline. Real limits survive the request; invented ones usually soften.`,
            concepts: ["pl09.scarcity", "pl09.ethical-influence"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Relationships in Kuwait: warmth without wasta",
      blocks: [
        {
          kind: "md",
          md: md`### Where these principles show up for you

- **The diwaniya:** liking and unity are built over years of attendance, not one evening. Regular presence is the mere exposure effect in its most Kuwaiti form. Do not pitch business in your first visits; be there, listen, help when asked.
- **The ministry:** unity is a powerful frame for cross-department problems: "we all answer for this plant in summer". The danger is the other side of unity: favouring your own family, area or group. A decision you would not defend in front of the Audit Bureau is not unity, it is wasta.
- **Investors:** Gulf investors often invest in people they know or who are introduced by someone they trust. A warm introduction is unity and authority together. Ask for introductions; do not fake familiarity.
- **Family occasions:** asking an uncle for advice (the Franklin effect) is often the best way to win his support for a career move. Advice-seeking signals respect.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The fake deadline.** It works once. Then everyone in a small market knows, and your real deadlines stop working.
- **Flattery instead of specific praise.** Generic compliments to a senior official read as wanting something. Praise one concrete piece of work, or say nothing.
- **Unity that excludes.** "We Kuwaitis" in a room that includes expatriate engineers, or a family reference in a mixed committee, wins one person and loses five.
- **Using the Franklin effect as a trick.** Asking for advice you do not want, or many favours in a row, is noticed. Ask only when you genuinely value the advice, and report back on what you did with it.
- **Liking clouding judgement.** You will like some contractors more than others. Write down the evaluation criteria before the meeting so liking cannot quietly change them.`,
        },
        {
          kind: "checklist",
          title: "The honesty test, before you use any lever",
          items: [
            "Is the lever true (the deadline real, the expert real, the shared identity real)?",
            "Does the outcome serve the other person as well as me?",
            "Would I be comfortable if they read my plan and saw exactly which levers I used?",
            "Would this decision stand up if it were reviewed by an auditor or written about in the press?",
            "Am I building a relationship I will be glad of in five years?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl09-l02-p2",
            type: "short",
            prompt: md`A senior engineer in another directorate (older than you, whom you hardly know) controls the grid connection data you need for your project. Write what you would say to him, in person, in four to six sentences, to start a working relationship and get the data. Use liking, unity and the Franklin effect honestly, and say which sentence uses which.`,
            rubric: [
              "Opens with genuine respect or a specific, true compliment about his work (not generic flattery).",
              "Frames a shared goal or identity (unity) that is real and inclusive, such as both being responsible for getting plants connected.",
              "Asks for his advice or a small favour first (Franklin effect) before the full data request.",
              "Makes the actual request clear and specific, with what he gets in return (credit, updates, reduced work).",
              "Register suits an older, senior colleague in a Kuwaiti ministry: polite, unhurried, no pressure or false urgency.",
            ],
            modelAnswer: md`"Good morning, Bu Ahmad, I hope I am not interrupting. I have heard from several colleagues that the connection studies for the last two plants went smoothly because of your team's work. [Liking: specific, true praise.] We are on the same side of this: whatever we build, it is your grid that has to carry it in August. [Unity: a shared goal.] Could I ask your advice on how you would approach the connection for the new site? [Franklin effect: advice first.] If it helps, I would also like to request the substation loading data for the area, and I will make sure your team is credited in the study and receives a copy of the results. [Clear request and reciprocity.] Whenever suits you; I can come back next week."

(Use his real kunya or title; "Bu Ahmad" here is a placeholder.)`,
            explanation: md`Respect, a real shared goal and an honest request for advice open the door; the specific request with credit and a copy of the results makes it easy to say yes.`,
            concepts: ["pl09.liking", "pl09.unity", "pl09.franklin-effect"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl09-l01", note: "The first four principles (reciprocity, commitment, social proof, authority) and the contractor scenario." },
        { kind: "sources", refs: ["pl09-r1"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl09-l02-q1",
      type: "multi",
      prompt: "Which factors increase liking, according to the research Cialdini draws on? (Select all that apply.)",
      options: ["Similarity", "Specific, genuine compliments", "Cooperation towards a shared goal", "Repeated familiar contact", "Pressure to decide quickly"],
      answer: [0, 1, 2, 3],
      explanation: md`Similarity, compliments, cooperation and familiarity (mere exposure) all raise liking. Pressure is a scarcity tactic and usually lowers liking.`,
      concepts: ["pl09.liking"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl09-l02-q2",
      type: "mcq",
      prompt: "In Worchel, Lee and Adewole's (1975) cookie study, which jar made the cookies seem most desirable?",
      options: ["A jar that always had ten cookies", "A jar that always had two cookies", "A jar that went from two to ten", "A jar that went from ten to two"],
      answer: 3,
      explanation: md`Scarcity raised value, and newly created scarcity (ten falling to two) raised it most. Losing availability hurts more than never having had it.`,
      concepts: ["pl09.scarcity"],
      difficulty: 1,
    },
    {
      id: "pl09-l02-q3",
      type: "mcq",
      prompt: "How does unity differ from liking?",
      options: [
        "Unity is about being similar; liking is about being the same",
        "Unity is shared identity ('they are us'); liking is warmth towards someone, often because they are like us",
        "They are the same principle with a new name",
        "Unity only applies to families",
      ],
      answer: 1,
      explanation: md`Cialdini added unity because shared identity (kinship, place, faith, shared experience) is stronger than similarity: the other person's interest starts to feel like your own.`,
      concepts: ["pl09.unity", "pl09.liking"],
      difficulty: 2,
    },
    {
      id: "pl09-l02-q4",
      type: "mcq",
      prompt: "What is the most accurate statement about the evidence for the Benjamin Franklin effect?",
      options: [
        "It is one of the most replicated effects in psychology",
        "It was disproved in 1969",
        "It comes from Franklin's anecdote and a small 1969 study, fits dissonance theory, and has few modern replications",
        "It was invented by Cialdini in 2016",
      ],
      answer: 2,
      explanation: md`Plausible and consistent with cognitive dissonance research, but under-tested. Use it gently and do not oversell it.`,
      concepts: ["pl09.franklin-effect"],
      difficulty: 2,
    },
    {
      id: "pl09-l02-q5",
      type: "decision",
      prompt: md`In a ministry committee with Kuwaiti and expatriate engineers, you want support for your proposal. Which opening line uses unity best?`,
      options: [
        { text: "\"As Kuwaitis, we should back a Kuwaiti solution.\"", score: 0.2, feedback: "Unity for some, exclusion for others. You lose half the room." },
        { text: "\"Everyone in this room will be asked in August why the plant is not online. This proposal is how we answer together.\"", score: 1, feedback: "A real shared identity (the team that answers for the plant) that includes everyone present." },
        { text: "\"My uncle sits on the board, so this will get approved.\"", score: 0, feedback: "That is wasta and authority by association, and it undermines your proposal on its merits." },
      ],
      explanation: md`The best unity frames are true and include everyone you need.`,
      concepts: ["pl09.unity", "pl09.ethical-influence"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl09-l02-q6",
      type: "order",
      prompt: "Order a well-sequenced important ask (the working heuristic from this lesson).",
      items: ["Build the relationship (unity, liking)", "Give something useful first (reciprocity)", "Reduce doubt (social proof, authority)", "Secure a small yes (commitment)", "Give a real reason to act now (scarcity)"],
      explanation: md`Relationship and evidence before urgency. Leading with a deadline triggers suspicion and reactance.`,
      concepts: ["pl09.ethical-influence", "pl09.influence-principles"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl09-l02-f1", front: "Liking (Cialdini): three ingredients besides familiarity", back: "Similarity, genuine compliments, cooperation towards shared goals.", concepts: ["pl09.liking"] },
    { id: "pl09-l02-f2", front: "Mere exposure effect", back: "Zajonc (1968): repeated exposure to a neutral stimulus increases liking. In Kuwait: keep showing up at the diwaniya.", concepts: ["pl09.liking"] },
    { id: "pl09-l02-f3", front: "Scarcity: two mechanisms", back: "Loss aversion (losing an option hurts) and reactance (Brehm 1966: a threatened freedom becomes more wanted).", concepts: ["pl09.scarcity"] },
    { id: "pl09-l02-f4", front: "Cookie jar study", back: "Worchel, Lee and Adewole (1975): cookies from a jar of two rated better than from ten; best when ten had just fallen to two.", concepts: ["pl09.scarcity"] },
    { id: "pl09-l02-f5", front: "Defence against a deadline", back: "\"Could you put the deadline in writing?\" Then decide on your own timetable.", concepts: ["pl09.scarcity", "pl09.ethical-influence"] },
    { id: "pl09-l02-f6", front: "Unity in one sentence", back: "People say yes to those they see as part of their own group: not 'like us' but 'us' (Pre-Suasion, 2016).", concepts: ["pl09.unity"] },
    { id: "pl09-l02-f7", front: "Two routes to unity", back: "Being together (family, place, faith) and acting together (shared experiences, working side by side).", concepts: ["pl09.unity"] },
    { id: "pl09-l02-f8", front: "Benjamin Franklin effect", back: "Someone who has done you a favour tends to like you more. Franklin borrowed a rival's rare book. Evidence: thin (Jecker and Landy 1969).", concepts: ["pl09.franklin-effect"] },
    { id: "pl09-l02-f9", front: "Honest influence: two questions", back: "Is the lever true? Does the outcome serve them too?", concepts: ["pl09.ethical-influence"] },
    { id: "pl09-l02-f10", front: "Unity's dark side in a public body", back: "Favouring your own family, area or group: wasta. Test: would it survive an audit?", concepts: ["pl09.unity", "pl09.ethical-influence"] },
    { id: "pl09-l02-f11", front: "Liking: why do we say yes more easily to people we like?", back: "Similar, friendly, familiar people are more likely to be allies and less likely to cheat us, so we lower our guard.", concepts: ["pl09.liking"] },
    { id: "pl09-l02-f12", front: "Scarcity: when does it fail?", back: "When the scarcity is obviously artificial, the decider is experienced, or good substitutes exist.", concepts: ["pl09.scarcity"] },
    { id: "pl09-l02-f13", front: "Tajfel's minimal group experiments (Bristol, about 1970): what did they show?", back: "Even boys split into groups on trivial grounds favoured their own group when sharing rewards.", concepts: ["pl09.unity"] },
    { id: "pl09-l02-f14", front: "Benjamin Franklin effect: when does it backfire?", back: "When the favour is large or repeated, or the request for advice is fake: it then feels like exploitation.", concepts: ["pl09.franklin-effect"] },
  ],
};

export default lesson;
