import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl09-l04",
  title: "The crowd and the self: Overton window, pluralistic ignorance, bystanders and the spotlight",
  summary:
    "How groups decide what is sayable and what to do, and how much the group actually watches you. The Overton window (the range of acceptable policy), pluralistic ignorance (everyone privately disagrees, nobody says so), the bystander effect (and the 2019 CCTV reanalysis showing that intervention is the norm) and the spotlight effect (people notice you far less than you think).",
  minutes: 45,
  takeaway:
    "Groups fall silent when everyone wrongly assumes the others agree, yet in real emergencies someone usually helps; speak first, give people specific jobs, and remember nobody watches you as closely as you think.",
  apply:
    "In your next meeting where a decision is about to be closed, ask each person for one risk and give yours first. Afterwards, write down how many concerns came out that nobody had raised before.",
  objectives: [
    "You can state the four ideas, their origins and their evidence strength, including the Kitty Genovese myth.",
    "You can compute the chance that at least one bystander helps and explain why groups can still help more.",
    "You can break pluralistic ignorance in a meeting and in an emergency.",
    "You can use the spotlight effect to reduce your own speaking anxiety.",
  ],
  concepts: [
    { id: "pl09.overton", name: "Overton window", description: "The range of policies the public and politicians currently treat as acceptable; ideas outside it are seen as radical. Proposed by Joseph Overton (Mackinac Center, 1990s); a descriptive heuristic, not a tested theory.", competency: "pl-society", related: ["pl09.pluralistic-ignorance"] },
    { id: "pl09.pluralistic-ignorance", name: "Pluralistic ignorance", description: "Most members of a group privately reject a norm but wrongly assume most others accept it, so everyone goes along (Katz and Allport, 1931; Prentice and Miller, 1993).", competency: "pl-society", related: ["pl09.bystander", "pl09.overton"] },
    { id: "pl09.bystander", name: "Bystander effect", description: "Each individual is less likely to help when others are present (Darley and Latané, 1968); yet in real public conflicts, at least one bystander intervenes in about 9 of 10 cases (Philpot et al., 2019 online, 2020 in print).", competency: "pl-society", related: ["pl09.pluralistic-ignorance"] },
    { id: "pl09.spotlight", name: "Spotlight effect", description: "People overestimate how much others notice their appearance and actions (Gilovich, Medvec and Savitsky, 2000); with the illusion of transparency, it inflates social and speaking anxiety.", competency: "pl-society", related: ["pl09.pluralistic-ignorance"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "What the crowd allows, does and notices",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In ministry meetings, a room full of engineers can all doubt a schedule and nobody says it. In public debates on electricity tariffs or renewables targets, what is "sayable" moves slowly and then suddenly. And when you speak in English, you feel that everyone notices every pause. These four ideas explain all three, and two of them come with a correction to the popular story that you should know before you quote them.`,
        },
        {
          kind: "timeline",
          title: "The crowd and the self: key dates",
          events: [
            { year: 1931, label: "Pluralistic ignorance named", detail: "Katz and Allport, from a survey of American students." },
            { year: 1964, label: "Murder of Kitty Genovese", detail: "New York; the '38 witnesses' story follows two weeks later." },
            { year: 1968, label: "Darley and Latané's seizure study", detail: "The bystander effect in the laboratory." },
            { year: 1993, label: "Prentice and Miller on campus drinking", detail: "Students privately less comfortable than they assumed others were." },
            { year: 1995, label: "Overton's window (mid-1990s)", detail: "A think tank's picture of acceptable policy." },
            { year: 2000, label: "The spotlight effect", detail: "Gilovich and colleagues' T-shirt study." },
            { year: 2003, label: "The window gets Overton's name", detail: "After his death in a plane accident." },
            { year: 2007, label: "The Genovese story corrected", detail: "Manning, Levine and Collins: the 38 witnesses are a myth." },
            { year: 2014, label: "Oil price collapse", detail: "A shock that moved the Gulf subsidy debate." },
            { year: 2019, label: "CCTV study of real conflicts", detail: "Philpot and colleagues: someone intervenes in about 9 of 10." },
          ],
          caption: "A New York murder in 1964 shaped fifty years of teaching about bystanders; the correction came only in the 2000s.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Joseph Overton, and what is a think tank?",
          md: md`A **think tank** is an organisation that researches policy questions and argues for its answers in public, usually from a particular point of view; it does not run for election. The **Mackinac Center for Public Policy**, in Michigan in the United States, is a think tank that favours free markets and a smaller role for government. **Joseph P. Overton** (1960 to 2003) worked there in the 1990s, when American politics was arguing about welfare reform and choice in schooling. Explaining to supporters what a think tank is for, he drew a simple picture: politicians can only back policies inside a "window" of what voters consider acceptable, so the real work is not lobbying politicians but moving the window. After he died in a plane accident in 2003, his colleague **Joseph Lehman** gave the idea his name. It spread far beyond the center in the 2010s, when politics in America and Europe became more polarised and people used it to describe ideas moving from the edge to the centre. Remember its origin: an advocate's working model, not a scientific theory.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What happened to oil prices in 2014?",
          md: md`In mid-2014 the price of oil was above 100 USD a barrel. By early 2015 it had fallen to around 50, and in early 2016 it briefly dropped near 30. The main causes were a boom in **shale oil** production in the United States, slower growth in world demand, and the decision of **OPEC** in November 2014, led by Saudi Arabia, not to cut its own production to support the price. For the Gulf states, where oil pays for most of the government budget, the fall turned surpluses into deficits almost overnight. Ideas that had been politically difficult for decades, such as raising subsidised fuel and electricity prices, suddenly entered official debate: the UAE linked its petrol prices to world prices in 2015, Saudi Arabia raised energy prices at the end of 2015, and Kuwait raised petrol prices in 2016. That is the example in the table below: a shock, not a campaign, moved the window.`,
        },
        {
          kind: "md",
          md: md`### 1. The Overton window

| | |
|---|---|
| **Statement** | At any time there is a range of policies that politicians can support without seeming extreme; to change policy, you usually have to shift public opinion and so move the window. |
| **Origin** | **Joseph P. Overton** (1960 to 2003), vice president of the **Mackinac Center for Public Policy**, a think tank in Michigan, in the mid-1990s. Named the "Overton window" by his colleague Joseph Lehman after Overton died in a plane accident in 2003. A popular later scale (unthinkable, radical, acceptable, sensible, popular, policy) is not Overton's own. |
| **Why it holds** | Elected officials mostly follow rather than lead opinion, because supporting ideas outside the window costs them. So advocates work on what the public thinks is normal: research, media, repeated arguments, and sometimes a more radical position that makes a moderate one look reasonable. |
| **Evidence** | **Descriptive heuristic, contested as a theory.** It describes real episodes of opinion change well (for example public attitudes on smoking in public places), but it does not predict how fast or why a window moves, and it was designed for democratic politics. |
| **Limits** | Windows differ between groups and can shift because of shocks (a crisis, a war, a blackout) rather than advocacy. In systems where decisions are less driven by public opinion, the window applies more to what officials and elites consider acceptable. |
| **Example** | In the Gulf, the idea of cutting energy subsidies or charging cost-reflective tariffs was once almost unsayable; after the 2014 oil price fall it entered official debate in several GCC states. |
| **Say it well** | "Five years ago nobody in the ministry would have said that in a meeting. The window has moved, so now is the time to bring the proposal." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Katz, Allport, Prentice and Miller?",
          md: md`**Floyd Allport** (1890 to 1979) was one of the founders of social psychology in the United States and wrote one of its first textbooks, in 1924. In 1931, with his student **Daniel Katz**, he published a large survey of the attitudes of American university students and gave a name to a pattern they found: people misjudging what their peers privately think. Sixty years later, **Deborah Prentice and Dale Miller** studied it at **Princeton University**, one of America's oldest and most selective universities, in New Jersey, where heavy drinking was a well-known part of student social life. Their finding, that the typical student was privately less comfortable with it than he assumed others were, made the idea famous again and inspired campaigns that tell students the real figures. Why it matters: pluralistic ignorance is not a quirk of one culture; it appears wherever people judge others' views from their public behaviour.`,
        },
        {
          kind: "md",
          md: md`### 2. Pluralistic ignorance

| | |
|---|---|
| **Statement** | Most members of a group privately disagree with a norm but believe the others agree with it, so they all comply and the norm survives. |
| **Origin** | Term coined by **Daniel Katz and Floyd Allport** (1931). Classic modern study: **Deborah Prentice and Dale Miller (1993)**: Princeton students were, on average, less comfortable with campus drinking habits than they believed the typical student was. |
| **Why it holds** | People infer what others think from what they do. Everyone sees others going along, does not see their private doubts, and concludes "only I disagree". Fear of embarrassment keeps each person quiet, which confirms the illusion for the others. |
| **Evidence** | **Solid** in many settings (student drinking, workplace silence, some social norms). Interventions that reveal the real distribution of private opinion ("most students here drink less than you think") have a mixed record but sometimes work. |
| **Limits** | Sometimes people really do agree; not all silence is hidden dissent. |
| **Example** | In a project review, everyone thinks the commissioning date is impossible, sees everyone else nodding, and says nothing. Then the date is missed and everyone says "I knew it". |
| **Say it well** | "I suspect I am not the only one who has doubts about this date, so let me say it: I do not see how we make it without a second crew." |`,
        },
        {
          kind: "explain",
          prompt: "How can a norm that most members of a group privately reject survive for years?",
          answer: "Each person sees only the others' public behaviour, which is compliance, and not their private doubts. So each concludes that he is the only one who disagrees and stays quiet to avoid embarrassment. His silence then becomes part of the evidence that convinces everyone else that the norm is accepted. The illusion feeds itself until someone speaks first or the real distribution of opinion is revealed.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What happened to Kitty Genovese, and what was New York like in 1964?",
          md: md`In the early hours of 13 March 1964, **Catherine "Kitty" Genovese**, a 28-year-old bar manager, was walking home from her car in **Kew Gardens**, a quiet middle-class neighbourhood of Queens, New York, when a stranger, Winston Moseley, attacked and stabbed her. He returned minutes later and attacked her again; she died on the way to hospital. Two weeks later *The New York Times* ran a front-page story saying that 38 respectable neighbours had watched the attack and not one had called the police. New York was then the largest city in the United States, with about eight million people; crime was rising, and many Americans feared that big-city life was making people cold to strangers. The country was also still shaken by the assassination of President Kennedy a few months earlier and divided over civil rights. The story fitted those fears perfectly and was repeated in textbooks for decades. Later research showed it was badly exaggerated: few neighbours saw the attack, one shouted at the attacker, police were called, and a neighbour, Sophia Farrar, went out and held Kitty as she was dying. In 2016 the *Times* itself wrote that its original account had grossly exaggerated the number of witnesses and what they had seen.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Darley and Latané, and who corrected the story?",
          md: md`**John Darley** (1938 to 2018) and **Bibb Latané** (born 1937) were two young psychology professors in New York, at New York University and Columbia University, when the Genovese story broke. Instead of blaming city people's character, they wondered whether the very number of witnesses was the problem, and designed experiments to test it. In the seizure study, students talked to each other over an intercom from separate rooms, and one voice (a recording) appeared to have a seizure. The correction came from British psychologists: **Rachel Manning, Mark Levine and Alan Collins** (2007) went back to the court and police records. Then **Richard Philpot** of Lancaster University in England, with colleagues in Denmark and the Netherlands, studied CCTV footage of arguments and fights in three very different cities: **Amsterdam** in the Netherlands, **Lancaster** in England and **Cape Town** in South Africa, a city with much higher levels of violence. That the result held in all three is part of why it is persuasive.`,
        },
        {
          kind: "md",
          md: md`### 3. The bystander effect (and its correction)

| | |
|---|---|
| **Statement** | Each person is less likely to help in an emergency when other people are present. |
| **Origin** | Prompted by the murder of **Kitty Genovese** in Queens, New York, in March 1964, after a *New York Times* report that 38 people watched and did nothing. **John Darley and Bibb Latané** tested it in the lab. In their 1968 seizure study, about 85% of participants who believed they were the only listener sought help before the end of the "seizure", against about 31% of those who believed four others were also listening. |
| **Why it holds** | **Diffusion of responsibility** (someone else will act), **pluralistic ignorance** (nobody else looks alarmed, so it must be fine) and **audience inhibition** (fear of looking foolish). |
| **Evidence** | **Solid in the lab for individual probability, but the popular story is wrong in two ways.** (1) **The Genovese story was exaggerated:** Manning, Levine and Collins (2007) showed that few witnesses saw the attack, and some did try to help or call; the *Times* later acknowledged the errors. (2) **Groups often do help:** Fischer and colleagues' 2011 meta-analysis found the effect weaker in clearly dangerous emergencies. **Philpot, Liebst, Levine, Bernasco and Lindegaard** (published online 2019, *American Psychologist* 2020) analysed CCTV of 219 real public conflicts in Amsterdam, Lancaster and Cape Town: in about 91% at least one bystander intervened, and the chance of intervention rose with the number of bystanders. |
| **Limits** | Even if each person is less likely to act, more people means more potential helpers. And when bystanders know each other, or the danger is clear, the effect shrinks. |
| **Example** | A guest collapses at a large family wedding. Fifty people look at each other. The person who says "You, call 112. You, find the doctor in the next hall" changes everything. |
| **Say it well** | "The famous bystander story turns out to be mostly a myth: real CCTV studies show someone usually helps. But in the moment, point at one person and give them a job." |`,
        },
        { kind: "equation", formula: "pl09-at-least-one" },
        {
          kind: "chart",
          chart: "line",
          title: "Each person helps less, the group still helps more (illustrative)",
          xKey: "n",
          xLabel: "Number of bystanders",
          yLabel: "Probability (%)",
          series: [
            { key: "each", label: "Each bystander intervenes" },
            { key: "any", label: "At least one intervenes" },
          ],
          data: [
            { n: 1, each: 60, any: 60 },
            { n: 2, each: 45, any: 70 },
            { n: 3, each: 36, any: 74 },
            { n: 4, each: 30, any: 76 },
            { n: 5, each: 26, any: 78 },
            { n: 6, each: 23, any: 79 },
          ],
          caption: "Illustrative numbers, assuming independent decisions: the per-person rate falls (the classic bystander effect) while the chance that someone acts still rises. Real decisions are not independent, which is why one person acting often triggers others.",
        },
        {
          kind: "explain",
          prompt: "Darley and Latané found that each person is less likely to help when others are present, yet Philpot's CCTV study found that bigger groups were more likely to produce a helper. Explain how both findings can be true.",
          answer: "The laboratory result is about each individual's probability, which falls because responsibility is diffused and everyone reads the others' calm as a sign that nothing is wrong. The CCTV result is about the chance that at least one person acts, which depends on how many potential helpers there are. Even if each person's chance drops, adding people can still raise the chance that someone steps in, and once one person moves, others often follow. So 'each helps less' and 'the group helps more' describe different quantities.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Thomas Gilovich, and why a Barry Manilow T-shirt?",
          md: md`**Thomas Gilovich** (born 1954) is an American psychologist at **Cornell University** in New York State who studies how people reason in everyday life; he is also known for a famous 1985 study questioning the "hot hand" in basketball. He worked on the spotlight effect with his former students **Victoria Medvec** and **Kenneth Savitsky**. **Barry Manilow** is an American singer who was hugely popular in the 1970s with romantic ballads; by the late 1990s, to most American university students, his face on a T-shirt was about as unfashionable as it gets. The researchers chose him for exactly that reason: the shirt had to be genuinely embarrassing to wear, so that the wearer would feel the spotlight strongly.`,
        },
        {
          kind: "md",
          md: md`### 4. The spotlight effect (and the illusion of transparency)

| | |
|---|---|
| **Statement** | We overestimate how much other people notice our appearance, mistakes and nervousness. |
| **Origin** | **Thomas Gilovich, Victoria Medvec and Kenneth Savitsky** (2000), Cornell. Students wore an embarrassing T-shirt (with the singer Barry Manilow's face) into a room of peers. Wearers estimated that about half of the people in the room would notice it; in fact about a quarter (around 23%) did. The related **illusion of transparency** (Gilovich, Savitsky and Medvec, 1998): people think their nervousness is far more visible than it is. |
| **Why it holds** | **Anchoring and insufficient adjustment:** you experience yourself from the inside, intensely, and adjust too little for the fact that others are busy with their own spotlights. |
| **Evidence** | **Solid** for the direction; replicated in several studies, including for mistakes and for good performances. In a later study (Savitsky and Gilovich, 2003), speakers who were told about the illusion of transparency before speaking gave talks that observers rated better, and they felt less anxious. |
| **Limits** | In small, close communities (a Kuwaiti family occasion, a ministry where everyone knows everyone) some things are noticed and discussed. The effect says "less than you think", not "nobody notices". |
| **Example** | You pause for three seconds looking for an English word in a briefing. To you it lasted forever; most listeners barely registered it, and some thought you were choosing your words carefully. |
| **Say it well** | "I used to think everyone noticed every pause. Apparently people notice about half as much as we think: the spotlight effect." |`,
        },
        {
          kind: "explain",
          prompt: "Why do we overestimate how much other people notice our pauses, mistakes and nervousness?",
          answer: "We experience ourselves from the inside, where a three-second pause or a racing heart is vivid and intense. We use that experience as our starting point (an anchor) when guessing what others see, and adjust too little for the fact that they cannot feel what we feel and are busy with their own concerns. So our estimate stays close to our own intense experience and far above what observers actually notice.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Working the numbers and breaking the silence",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Why a crowd can be safer than one witness",
          given: md`Illustrative. Alone, a witness intervenes with probability 0.60. With four bystanders present, suppose each one's probability falls to 0.30 (the classic bystander effect), and assume, simplistically, that they decide independently.`,
          steps: [
            { md: md`**Alone:** $P_{\text{any}} = 0.60$.` },
            { md: md`**Four bystanders:** probability that a given one does not act $= 1 - 0.30 = 0.70$.` },
            { md: md`**Nobody acts:** $0.70^4 = 0.2401$.` },
            { md: md`**At least one acts:** $1 - 0.2401 = 0.7599 \approx 76\%$, higher than the 60% for a lone witness.` },
            { md: md`**The catch:** decisions are not independent. If everyone waits to see what others do (pluralistic ignorance), they are correlated, and the group can freeze. That is why naming one person works: it breaks the correlation and removes the diffusion of responsibility.` },
          ],
          result: md`Both stories are true at once: each person is less likely to help in a group, yet the group as a whole often helps more, which is what Philpot and colleagues saw on CCTV. In an emergency, do not wait for the statistics: be the first, or assign the first.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: the silent project review",
          given: md`Illustrative. In a review meeting, 8 engineers privately doubt the commissioning date. Each one, seeing others silent, speaks up with probability 0.10, independently.`,
          steps: [
            { md: md`Probability nobody speaks: $0.90^8$.` },
            { md: md`$0.90^8 = 0.4305$, so about **43%** of such meetings end in silence.`, hidden: true, check: { prompt: "Probability that nobody speaks", answer: 0.4305, unit: "probability", tolerance: { abs: 0.003 } } },
            { md: md`If you make it normal to speak (you ask each person directly, or you speak first) and the probability per person rises to 0.30, what is the probability that at least one speaks?` },
            { md: md`$1 - 0.70^8 = 1 - 0.0576 = 0.9424$, about **94%**.`, hidden: true, check: { prompt: "Probability that at least one speaks at 0.30 each", answer: 0.9424, unit: "probability", tolerance: { abs: 0.003 } } },
          ],
          result: md`A small change in each person's willingness to speak changes the meeting from a coin flip to near certainty. A chair who asks each person "what worries you about the date?" is changing $p$.`,
        },
        {
          kind: "md",
          md: md`### Phrases that break pluralistic ignorance (memorise two)

| Situation | Say |
|---|---|
| A doubtful schedule in a meeting | "Before we close, can I ask each of us for one risk to this date? I will start." |
| Everyone is nodding, you are not sure | "I may be the only one, but I am not convinced by the cost estimate. Can we look at it again?" |
| A senior person's proposal | "With respect, I would like to test one assumption before we commit." |
| An emergency in a crowd | "You, in the white dishdasha: call 112 now. You: find a doctor." |
| After the meeting, a colleague agrees privately | "Would you be willing to say that in the next meeting? I think others feel the same." |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Meetings, emergencies, public debate and your own nerves",
      blocks: [
        {
          kind: "md",
          md: md`### Using the four ideas

- **In meetings (pluralistic ignorance):** Kuwaiti meeting culture values respect for seniority, which raises the cost of being the first to disagree. Make it cheap: ask for risks as a routine round, speak first yourself, or collect anonymous views before the meeting.
- **In emergencies (bystander):** at a diwaniya, wedding hall or site, point at one person and give one job. Kuwait's emergency number is 112. Learn basic first aid: knowing what to do removes the "maybe someone else knows better" excuse.
- **In policy (Overton):** when you propose something new at the ministry (a new procurement model, a tariff change, a target), check whether it is inside the window of what directors already consider acceptable. If not, move the window first: a study, a regional comparison, a pilot, a respected voice.
- **For your own speaking (spotlight):** before a talk, remind yourself that listeners notice your nervousness and pauses far less than you feel. Then stop monitoring yourself and focus on the listener. If you must, say it: "Let me find the right word." It reads as care.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Telling the Genovese story as fact.** "38 people watched and did nothing" is a known exaggeration. If you tell it, tell the correction too; it is the more interesting story.
- **Concluding that crowds never help.** Real-world CCTV shows intervention is the norm in public conflicts. The lesson is to act fast and assign jobs, not to despair of people.
- **Using the Overton window to justify extreme positions.** "I said something outrageous to move the window" is usually an excuse. In a ministry, a radical proposal can also close the window by discrediting you.
- **Over-correcting on the spotlight effect.** People notice less than you think, not nothing. Preparation still matters.`,
        },
        {
          kind: "checklist",
          title: "Before a meeting where a hard truth needs to be said",
          items: [
            "Have I spoken privately to one or two colleagues who share the doubt?",
            "Can the chair (or I) run a round of risks so speaking is normal, not brave?",
            "Do I have one specific fact, not just a feeling, to say first?",
            "Is my proposal inside the window of what this audience can accept now? If not, what is the first step?",
            "Have I reminded myself that my nerves are less visible than they feel?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl09-l04-p1",
            type: "short",
            prompt: md`In a project review chaired by your director, a contractor presents a commissioning date you and, you suspect, several colleagues think is impossible. Nobody has said anything. Write exactly what you would say (three to five sentences) to break the silence without embarrassing the director or the contractor, and explain in one or two sentences which ideas from this lesson you are using.`,
            rubric: [
              "Opens respectfully and acknowledges the work presented, suiting a meeting chaired by a senior person.",
              "States one specific, factual reason for doubt (a quantity, a dependency, a lead time), not a vague feeling.",
              "Invites others to share views in a way that makes speaking normal (breaking pluralistic ignorance), for example a round of risks.",
              "Proposes a constructive next step (a recovery plan, a review date, a revised schedule) rather than only criticising.",
              "Explanation correctly names pluralistic ignorance and, where relevant, the spotlight effect or the bystander logic of assigning responsibility.",
            ],
            modelAnswer: md`"Thank you, that is a clear presentation, and I can see the effort in the schedule. My one concern is the transformer: the delivery confirmed last week is mid-May, and the plan shows energisation in early May, so I do not see how the date holds without an alternative. Before we close, could we take a minute for each of us to name the main risk we see to this date? I suspect we will find two or three in common, and then the contractor can come back next week with a recovery plan."

**Ideas used:** I break **pluralistic ignorance** by stating a fact first and then making it normal for everyone to speak (a round of risks), which also assigns each person responsibility instead of leaving it diffused, as in the **bystander effect**. The **spotlight effect** reminds me that the room will judge my point far more than my nerves.`,
            explanation: md`A specific fact, a respectful frame and a structured invitation to others turn a private doubt into a shared, actionable risk.`,
            concepts: ["pl09.pluralistic-ignorance", "pl09.bystander", "pl09.spotlight"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl09-l03", note: "Status and expectations: why disagreeing with seniors feels costly, and how early wins compound." },
        { kind: "sources", refs: ["pl09-r7", "pl09-r8", "pl09-r9", "pl09-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl09-l04-q1",
      type: "mcq",
      prompt: "What did Philpot and colleagues' CCTV study of real public conflicts find?",
      options: [
        "Bystanders almost never intervene",
        "In about 91% of conflicts at least one bystander intervened, and intervention became more likely as the number of bystanders rose",
        "Only police intervene",
        "The bystander effect is stronger in real life than in the lab",
      ],
      answer: 1,
      explanation: md`219 conflicts in Amsterdam, Lancaster and Cape Town: intervention was the norm, and more bystanders meant a higher chance that someone acted.`,
      concepts: ["pl09.bystander"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl09-l04-q2",
      type: "numeric",
      prompt: md`Five bystanders each intervene with probability 0.20, independently. What is the probability that at least one intervenes?`,
      answer: 0.672,
      tolerance: { abs: 0.003 },
      unit: "probability",
      explanation: md`$1 - 0.80^5 = 1 - 0.32768 = 0.672$.`,
      concepts: ["pl09.bystander"],
      difficulty: 1,
    },
    {
      id: "pl09-l04-q3",
      type: "multi",
      prompt: "Which are mechanisms behind the classic bystander effect? (Select all that apply.)",
      options: ["Diffusion of responsibility", "Pluralistic ignorance", "Audience inhibition (fear of looking foolish)", "Reciprocity", "The Matthew effect"],
      answer: [0, 1, 2],
      explanation: md`Darley and Latané's three processes: responsibility is spread, others' calm suggests nothing is wrong, and people fear embarrassment.`,
      concepts: ["pl09.bystander", "pl09.pluralistic-ignorance"],
      difficulty: 1,
    },
    {
      id: "pl09-l04-q4",
      type: "mcq",
      prompt: "Who proposed the Overton window, and what is it?",
      options: [
        "George Orwell; the limits of free speech",
        "Joseph Overton of the Mackinac Center, 1990s; the range of policies politicians can support without seeming extreme",
        "Daniel Kahneman; a framing effect",
        "Robert Merton; the range of acceptable scientific claims",
      ],
      answer: 1,
      explanation: md`Overton developed the idea at a Michigan think tank; his colleague Joseph Lehman named it after Overton died in 2003.`,
      concepts: ["pl09.overton"],
      difficulty: 1,
    },
    {
      id: "pl09-l04-q5",
      type: "mcq",
      prompt: "In the Barry Manilow T-shirt study, how did wearers' estimates compare with reality?",
      options: [
        "They estimated about a quarter would notice; about half did",
        "They estimated about half would notice; about a quarter did",
        "Estimates were accurate",
        "Nobody noticed at all",
      ],
      answer: 1,
      explanation: md`About 50% predicted, about 23% actual (Gilovich, Medvec and Savitsky, 2000): the spotlight effect.`,
      concepts: ["pl09.spotlight"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl09-l04-q6",
      type: "decision",
      prompt: md`At a large family wedding, an older guest collapses. Many people gather and look at each other. What do you do first?`,
      options: [
        { text: "Wait a moment to see whether someone more qualified steps in.", score: 0.1, feedback: "That is diffusion of responsibility in action, and everyone else is thinking the same." },
        { text: "Point at one specific person and tell them to call 112, ask loudly whether there is a doctor or nurse, and check the guest's breathing.", score: 1, feedback: "Assigning a named job breaks the bystander freeze; checking breathing is the first aid priority." },
        { text: "Call the guest's family to ask what to do.", score: 0.3, feedback: "Inform them, but emergency help comes first." },
      ],
      explanation: md`Be the first mover and assign tasks to specific people. Knowing basic first aid removes the excuse that someone else knows better.`,
      concepts: ["pl09.bystander"],
      difficulty: 1,
    },
    {
      id: "pl09-l04-q7",
      type: "mcq",
      prompt: "What is pluralistic ignorance?",
      options: [
        "Not knowing about other cultures",
        "Most people privately reject a norm but believe most others accept it, so they all go along",
        "A group deliberately ignoring information",
        "Overestimating how much others notice you",
      ],
      answer: 1,
      explanation: md`Katz and Allport (1931); Prentice and Miller (1993) on student drinking. The last option is the spotlight effect.`,
      concepts: ["pl09.pluralistic-ignorance"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl09-l04-f1", front: "Overton window", back: "The range of policies politicians can support without seeming extreme. Joseph Overton, Mackinac Center, 1990s; named after his death in 2003.", concepts: ["pl09.overton"] },
    { id: "pl09-l04-f2", front: "How to move a window", back: "Change what the audience sees as normal: studies, comparisons, pilots, respected voices; then propose.", concepts: ["pl09.overton"] },
    { id: "pl09-l04-f3", front: "Pluralistic ignorance", back: "Everyone privately doubts, assumes the others agree, and stays quiet. Katz and Allport 1931; Prentice and Miller 1993.", concepts: ["pl09.pluralistic-ignorance"] },
    { id: "pl09-l04-f4", front: "Darley and Latané 1968 seizure study", back: "About 85% helped when they believed they were alone; about 31% when they believed four others heard.", concepts: ["pl09.bystander"] },
    { id: "pl09-l04-f5", front: "Kitty Genovese, 1964", back: "The '38 witnesses who did nothing' story was exaggerated: few saw, some tried to help (Manning, Levine and Collins 2007).", concepts: ["pl09.bystander"] },
    { id: "pl09-l04-f6", front: "Philpot et al. (2019 online, 2020 print)", back: "CCTV of 219 real conflicts: at least one bystander intervened in about 91%; more bystanders, more likely.", concepts: ["pl09.bystander"] },
    { id: "pl09-l04-f7", front: "At least one helps", back: md`$P = 1 - (1-p)^n$, if decisions are independent.`, concepts: ["pl09.bystander"] },
    { id: "pl09-l04-f8", front: "Emergency rule", back: "Point at one person, give one job: \"You, call 112.\"", concepts: ["pl09.bystander"] },
    { id: "pl09-l04-f9", front: "Spotlight effect", back: "Gilovich, Medvec and Savitsky 2000: T-shirt wearers expected about 50% to notice; about 23% did.", concepts: ["pl09.spotlight"] },
    { id: "pl09-l04-f10", front: "Illusion of transparency", back: "You think your nervousness is visible; it mostly is not. Knowing this can make talks better and calmer.", concepts: ["pl09.spotlight"] },
    { id: "pl09-l04-f11", front: "Why did the Kitty Genovese story (New York, 1964) spread so widely?", back: "It fitted the fear that big-city life was making people cold to strangers, at a time of rising crime.", concepts: ["pl09.bystander"] },
    { id: "pl09-l04-f12", front: "Overton window: when does it fail as an explanation?", back: "When a shock (a crisis, an oil price collapse, a blackout) moves opinion rather than advocacy, or where policy does not follow public opinion.", concepts: ["pl09.overton"] },
    { id: "pl09-l04-f13", front: "Spotlight effect: when does it not reassure you?", back: "In small, close communities where things really are noticed and discussed: people notice less than you think, not nothing.", concepts: ["pl09.spotlight"] },
    { id: "pl09-l04-f14", front: "In a ministry project review, how do you break pluralistic ignorance?", back: "State one specific fact first, then ask each person for one risk so that speaking becomes routine.", concepts: ["pl09.pluralistic-ignorance"] },
  ],
};

export default lesson;
