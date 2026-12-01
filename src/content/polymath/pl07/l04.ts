import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl07-l04",
  title: "Organisations: the Peter principle, bikeshedding, requisite variety and leverage points",
  summary:
    "Why organisations drift: the Peter principle (people are promoted until they stop being good at their job), Parkinson's law of triviality (meetings spend longest on what matters least), Ashby's law of requisite variety (a controller must be as varied as what it controls) and Meadows' leverage points (where an intervention actually changes a system). Then the whole module combined into a systems diagnosis you can give in a meeting.",
  minutes: 50,
  takeaway:
    "Organisations drift through promotion, meeting habits and one-size procedures; the strongest place to push is usually information, rules or goals, not the numbers people argue about.",
  apply:
    "Before your next committee meeting this week, reorder the agenda by stakes, time-box each item and delegate one small item to a named person. Afterwards, note how much of the time went to the largest decision.",
  objectives: [
    "You can state the Peter principle, the law of triviality, requisite variety and leverage points with their origins, evidence and limits.",
    "You can recognise bikeshedding in a meeting and redesign the agenda so that time follows stakes.",
    "You can explain why one rigid procedure fails for very different cases, and the two ways to fix it.",
    "You can rank interventions in a system from weak (parameters) to strong (rules, goals, paradigms).",
    "You can combine the module's ideas into a short systems diagnosis of a real problem.",
  ],
  concepts: [
    { id: "pl07.peter-principle", name: "Peter principle", description: "In a hierarchy, people tend to be promoted on performance in their current job until they reach a job they are not good at, where they stay (Peter and Hull, 1969).", competency: "pl-systems", related: ["pl07.unintended-consequences"] },
    { id: "pl07.law-of-triviality", name: "Parkinson's law of triviality (bikeshedding)", description: "Groups spend time on agenda items in inverse proportion to their importance, because everyone understands small items and few understand big ones (Parkinson, 1957).", competency: "pl-systems", related: ["pl07.emergence"] },
    { id: "pl07.requisite-variety", name: "Law of requisite variety", description: "A regulator can only control a system if it has at least as much variety (range of responses) as the disturbances it must handle; only variety can destroy variety (Ashby, 1956).", competency: "pl-systems", related: ["pl07.balancing-loop", "pl07.leverage-points"] },
    { id: "pl07.leverage-points", name: "Leverage points", description: "Places to intervene in a system, ranked by Meadows (1999) from weak (numbers, parameters) through feedback, information and rules to strong (goals, paradigms).", competency: "pl-systems", related: ["pl07.reinforcing-loop", "pl07.balancing-loop", "pl07.stocks-flows"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "How organisations drift, and where to push",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You are moving up a hierarchy and you sit in many meetings. These four ideas explain things you will see every month: a brilliant engineer who becomes an unhappy manager, a committee that approves a large contract in minutes and argues about a car park for an hour, a single procedure applied to projects that have nothing in common, and reforms that change the numbers but not the results. They also tell you where your own effort will have the most effect.`,
        },
        {
          kind: "timeline",
          title: "The organisational ideas of this lesson",
          events: [
            { year: 1948, label: "Wiener's Cybernetics", detail: "The field Ashby and Beer belonged to" },
            { year: 1956, label: "Ashby's law of requisite variety" },
            { year: 1957, label: "Parkinson's law of triviality", detail: "The reactor and the bicycle shed" },
            { year: 1969, label: "The Peter Principle", detail: "Peter and Hull" },
            { year: 1972, label: "Beer's Brain of the Firm" },
            { year: 1999, label: "Meadows' leverage points; \"bikeshedding\" spreads online" },
            { year: 2019, label: "Evidence on promoted sales stars", detail: "Benson, Li and Shue" },
          ],
          caption: "Most of these ideas came out of the post-war decades, when large organisations and the hope of managing them scientifically were both at their height.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Laurence Peter and Raymond Hull?",
          md: md`**Laurence J. Peter** (1919 to 1990) was a Canadian teacher and later a professor of education in the United States; **Raymond Hull** (1919 to 1985) was a Canadian writer and playwright. They wrote *The Peter Principle* in 1969, after two decades of post-war growth in which governments, school systems and corporations in North America had become very large hierarchies with many layers of managers. The book was a comic look at that world, and it became an international best seller because readers recognised their own offices in it.

The 2010 simulation mentioned below won an **Ig Nobel Prize**, a light-hearted award first given in 1991, for many years at a ceremony at Harvard University, for research that "first makes people laugh, and then makes them think". It is a joke prize, though the research behind it is usually real.`,
        },
        {
          kind: "md",
          md: md`### 1. The Peter principle

- **Statement:** in a hierarchy, every employee tends to rise to their level of incompetence.
- **Origin:** Laurence J. Peter and Raymond Hull, *The Peter Principle* (1969), written as satire about schools and bureaucracies.
- **Why it holds:** promotion is usually a reward for being good at the current job, but the next job needs different skills. People keep rising while they do well and stop when they reach a job they do badly, so over time many posts are held by people who were promoted out of what they were good at.
- **Evidence:** started as satire, now with some real support. Benson, Li and Shue (*Quarterly Journal of Economics*, 2019), using data on sales workers in many US firms, found that firms tend to promote their best salespeople to manager, and that those promoted stars' teams perform worse than teams under other managers. A simulation by Pluchino, Rapisarda and Garofalo (2010) found that, under the principle's assumptions, promoting at random could do better than promoting the best; it won an Ig Nobel prize, which tells you how seriously to take it.
- **Limits:** many people grow into new roles; firms that promote on the skills of the next job, use trial assignments or offer dual career ladders (expert and manager tracks) weaken the effect.
- **Example:** the best protection engineer becomes head of section and spends the day on approvals and staffing, which he neither enjoys nor does well, while the section loses its best engineer.
- **Say it well:** "He is our best engineer; are we sure promoting him to manager is the reward he wants, and the one we need?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was C. Northcote Parkinson?",
          md: md`**Cyril Northcote Parkinson** (1909 to 1993) was a British naval historian who taught for some years at the University of Malaya in Singapore. In the 1950s the **British Empire** was shrinking fast: India had become independent in 1947 and many colonies were following. Parkinson noticed that the offices running the empire and the navy kept growing anyway. In 1955 he published a humorous essay in *The Economist* magazine ("work expands so as to fill the time available"), and in 1957 a book, *Parkinson's Law*, which included the chapter on committees with the nuclear reactor and the bicycle shed. Nuclear power was then the newest and most prestigious technology, which is why he chose it as the item nobody dared question.

**Poul-Henning Kamp** is a Danish software developer who worked on **FreeBSD**, a free operating system built by volunteers who argue in public email lists; his 1999 message about a "bikeshed" debate gave the effect its popular name.`,
        },
        {
          kind: "md",
          md: md`### 2. Parkinson's law of triviality (bikeshedding)

- **Statement:** the time a committee spends on an agenda item is in inverse proportion to the sum involved.
- **Origin:** C. Northcote Parkinson, *Parkinson's Law* (1957). His example: a finance committee approves a nuclear reactor quickly because few members understand it, then debates the cost of a bicycle shed at length because everyone does. The word **bikeshedding** was popularised by Poul-Henning Kamp in a 1999 FreeBSD mailing-list post. (Parkinson's better-known law, that work expands to fill the time available, is in pl04.)
- **Why it holds:** on a complex item, most members cannot contribute and do not want to look ignorant; on a simple item, everyone can have an opinion and be seen to contribute.
- **Evidence:** satire and anecdote, not measurement; but the mechanism (visible contribution and familiarity) is plausible and the pattern is widely recognised. Treat it as a useful lens, not a law.
- **Limits:** small items sometimes matter a lot (a safety sign, a public-facing name). The problem is when time is allocated by familiarity rather than by stakes.
- **Example:** a meeting spends ten minutes on a variation order worth KWD 2 million and forty minutes on the logo for a project signboard.
- **Say it well:** "We have spent longer on the signboard than on the variation. Can we park the signboard and give the variation the time it needs?"`,
        },
        {
          kind: "explain",
          prompt: "Why does a committee spend longer on the bicycle shed than on the nuclear reactor?",
          answer: "On the reactor, most members cannot judge the details and do not want to show it, so they stay quiet and it passes quickly. On the bicycle shed, everyone understands enough to have an opinion and wants to be seen contributing, so discussion expands. Time follows familiarity and the wish to be visible, not the size of the stakes.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were W. Ross Ashby and Stafford Beer?",
          md: md`After the **Second World War**, a group of scientists in Britain and the United States believed that feedback and control could explain brains, machines and societies with one language: **cybernetics** (named by Norbert Wiener in 1948; see lesson 1). **W. Ross Ashby** (1903 to 1972) was an English psychiatrist and one of its leading thinkers. He built the "homeostat", a machine that found its own stable state, wrote *Design for a Brain* (1952), and in *An Introduction to Cybernetics* (1956) stated the law of requisite variety.

**Stafford Beer** (1926 to 2002) was a British management consultant who applied cybernetics to companies, in books such as *Brain of the Firm* (1972). His most famous project was in Chile from 1971 to 1973, where the elected socialist government of Salvador Allende asked him to build a system (called Cybersyn) to steer the national economy with near real-time data; it ended with the military coup of 1973.`,
        },
        {
          kind: "md",
          md: md`### 3. Ashby's law of requisite variety

- **Statement:** only variety can destroy variety: a controller can keep a system stable only if it can produce at least as many distinct responses as there are distinct disturbances to handle.
- **Origin:** W. Ross Ashby, British psychiatrist and cybernetician, *An Introduction to Cybernetics* (1956). Conant and Ashby (1970) added the related **good regulator theorem**: every good regulator of a system must be a model of that system. Stafford Beer applied both to management.
- **Why it holds:** if the world can be in ten different states that each need a different response, a controller with three responses must get some cases wrong.
- **Evidence:** solid as a formal result in cybernetics and control; in management it is used as a strong analogy rather than a measured law.
- **Limits:** "variety" in an organisation is hard to count. Adding variety costs money and consistency; sometimes it is better to reduce the variety of what comes in.
- **Two fixes (Beer's terms):** **attenuate** the incoming variety (standardise inputs, sort cases into a few types) or **amplify** the regulator's variety (delegate decisions, tiered procedures, local discretion).
- **Example:** one tender procedure and one approval path for everything from a 10 kW rooftop system to a 1 GW plant. Either sort projects into a few classes with their own procedures, or delegate small cases.
- **Say it well:** "One procedure cannot fit cases this different; either we sort them into a few types, or we let the smaller ones be decided lower down."

### 4. Leverage points

- **Statement:** some places in a system are far more effective to intervene in than others, and they are usually not the numbers people argue about.
- **Origin:** Donella Meadows, "Leverage Points: Places to Intervene in a System" (Sustainability Institute, 1999), developed from a list she first sketched at a meeting on trade policy; expanded in *Thinking in Systems*.
- **Why it holds:** parameters change flows a little; feedback, information, rules and goals change the structure that produces behaviour, so their effects last and spread.
- **Evidence:** expert judgement from decades of modelling, not an empirically tested ranking; Meadows herself called the list tentative. Its core message (structure beats parameters) is widely accepted in system dynamics.
- **Limits:** high-leverage points are also the hardest to move and the most resisted. A small parameter change you can actually make may beat a paradigm change you cannot.
- **Example:** raising a fine (a parameter) versus publishing every department's approval times monthly (an information flow) versus changing who has the right to approve (a rule).
- **Say it well:** "Changing the number will help a little; changing who sees the information, or who decides, changes the behaviour."`,
        },
        {
          kind: "md",
          md: md`### Meadows' twelve places to intervene (from weakest to strongest)

| Rank | Leverage point | Ministry-style example |
|---|---|---|
| 12 | Constants, parameters, numbers (subsidies, taxes, standards) | Change a fee or a threshold |
| 11 | Sizes of buffers and stabilising stocks | Keep a larger stock of spare transformers |
| 10 | Structure of material stocks and flows | Redesign the physical process or network |
| 9 | Lengths of delays | Shorten the approval chain |
| 8 | Strength of balancing feedback loops | An inspection regime that actually corrects |
| 7 | Gain of reinforcing loops | Slow a vicious circle of rework |
| 6 | Structure of information flows (who has access to what) | Publish approval times by department |
| 5 | Rules (incentives, punishments, constraints) | Change who can approve and on what basis |
| 4 | Power to add, change or self-organise system structure | Let teams redesign their own procedures |
| 3 | Goals of the system | From "no audit findings" to "projects delivered on time" |
| 2 | The mindset or paradigm out of which the system arises | From "control" to "service" |
| 1 | The power to transcend paradigms | Holding any one paradigm lightly |`,
        },
        {
          kind: "explain",
          prompt: "According to Meadows, why does changing who sees the information (rank 6) usually do more than changing a fee or penalty (rank 12)?",
          answer: "A parameter change only adjusts the size of a flow within the existing structure, and people often adapt around it. Making information visible creates a new balancing loop: the people who can act now see the gap and correct it themselves, every week, without anyone pushing. Changing structure changes behaviour in a lasting way; changing a number usually does not.",
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl07" }, caption: "How the ideas of this module connect: loops and stocks at the centre, organisations built on top." },
      ],
    },
    {
      layer: "applied",
      title: "Drills: redesign the agenda, rank the levers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Fixing a bikeshedding agenda",
          given: md`Illustrative. A monthly project committee has 90 minutes. Last month: signboard design 35 min, car park allocation 25 min, a KWD 2 million variation order 10 min, schedule recovery plan 15 min, any other business 5 min.`,
          steps: [
            { md: md`**Diagnose.** 60 of 90 minutes (67%) went to two items with trivial stakes; the two items that decide cost and schedule got 25 minutes (28%). Classic triviality.` },
            { md: md`**Reorder by stakes.** Put the variation order and the schedule recovery first, while attention is fresh; time-box them at 30 and 25 minutes with a written pre-read sent two days before.` },
            { md: md`**Delegate the small items.** Signboard and car park go to one named person who decides and reports in one line (5 minutes in total for both). This also applies requisite variety: small cases are decided lower down.` },
            { md: md`**Protect the big item.** Start the variation with a two-minute summary: what it is, what it costs, what happens if we refuse. People who do not understand it can then contribute.` },
          ],
          result: md`New agenda: variation 30, schedule 25, delegated items 5, risks 15, any other business 5, buffer 10. Time now follows stakes, and the people least able to engage with the big item have been given a way in.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Ranking levers for slow approvals",
          given: md`Illustrative. Approvals for contractor drawings take an average of six weeks. Options on the table: (a) add a penalty clause for late review by the consultant; (b) publish each reviewer's average turnaround weekly to the project team; (c) allow drawings below a defined risk class to be approved by the package engineer; (d) change the project's goal from "zero rejected drawings in audit" to "drawings approved within ten days with zero safety findings".`,
          steps: [
            { md: md`**(a) Penalty:** a parameter (rank 12). Easy, but the consultant may respond by rejecting faster (Merton), which restarts the clock.` },
            { md: md`**(b) Publish turnaround:** an information flow (rank 6). Cheap, fast, and it creates a balancing loop where none existed: people correct what they can see.` },
            { md: md`**(c) Delegate low-risk drawings:** a rule (rank 5) and an increase in regulator variety (Ashby). Removes most volume from the slow path.` },
            { md: md`**(d) Change the goal:** rank 3. The current goal rewards caution over speed, which explains the six weeks. Hardest to change, largest effect.` },
          ],
          result: md`Do (b) and (c) now, propose (d) to the director with evidence from (b), and keep (a) as a backstop. Ranking the levers out loud is a strong way to show you understand the system rather than just the symptom.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Putting the module together",
      blocks: [
        {
          kind: "md",
          md: md`### A systems diagnosis in five sentences

When someone asks "why does this keep happening?", answer in this order:

1. **The behaviour:** what has happened over time (growing, oscillating, stuck).
2. **The structure:** the stock and flows, and the main loop that drives it.
3. **The organisation:** where the boundaries are (Conway), who decides (Peter, requisite variety), where the meeting time goes (triviality).
4. **The caution:** why the current arrangement exists (Chesterton) and how people will adapt (Merton).
5. **The lever:** the highest leverage point you can actually move, starting small (Gall).

You do not need to name the laws. Naming one, once, is enough to sound well read rather than pretentious.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Using the Peter principle as an insult.** Saying it about a named manager is cruel and unprofessional. Use it about promotion systems, not people.
- **Calling every disagreement bikeshedding.** Some small items carry real reputational or safety weight. Test the stakes before dismissing.
- **Variety without limits.** Too much local discretion creates inconsistency and room for favouritism. Attenuate as well as amplify.
- **Only proposing paradigm shifts.** High-leverage points are slow and resisted; pair them with a lower-leverage change you can make this month.
- **Systems talk as a shield.** "It is the system" must not become an excuse for your own part in it.`,
        },
        {
          kind: "checklist",
          title: "Before your next committee meeting",
          items: [
            "Agenda ordered by stakes, with time boxes.",
            "A written pre-read for any item over a set value or risk.",
            "Small items delegated to a named person who reports in one line.",
            "For any proposed reform: the leverage point named and the likely adaptation predicted.",
            "One sentence ready that reframes a recurring problem as structure, not blame.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl07-l04-p1",
            type: "short",
            prompt: md`Choose a recurring problem in your organisation (or a realistic one: renewable projects that are approved but slow to reach financial close, or a backlog of grid-connection studies). Write a two-minute talk outline for your director using the five-sentence systems diagnosis: behaviour, structure, organisation, caution, lever. Use at least four ideas from this module correctly, and write the exact opening sentence you would say.`,
            rubric: [
              "Describes the behaviour over time and identifies a stock with its flows and at least one loop correctly.",
              "Uses at least one organisational idea correctly (Conway, Peter principle, requisite variety or triviality) tied to a specific feature of the case.",
              "Applies Chesterton's fence or Merton's unanticipated consequences to the proposed change.",
              "Chooses a lever and places it correctly on Meadows' scale, with a small first step (Gall) that can start soon.",
              "Opening sentence is natural and non-technical; the outline names at most one or two laws explicitly and does not lecture.",
              "No invented statistics; any numbers are labelled as estimates.",
            ],
            modelAnswer: md`**Opening:** "I think the delays in grid-connection studies come from how the work is set up, not from people being slow, and there is a cheap change we could try next month."

**Behaviour:** the queue of studies has grown steadily for a year (my estimate: from about 20 to about 45), and each new staff member helps only for a few months.

**Structure:** more requests arrive than we complete, so the backlog grows; and long waits trigger chasing emails and meetings, which take the study engineers' time, so we complete even fewer: a vicious circle.

**Organisation:** the studies sit between two sectors that meet monthly, and most rework happens exactly at that boundary, which is what Conway's law would predict. Every study, from a small rooftop cluster to a large plant, goes through the same full procedure, so the system cannot tell easy cases from hard ones.

**Caution:** the full procedure was introduced for good reasons (system security after large plants were connected), so we should keep it for large cases. If we only set a deadline, people will start asking for missing data to stop the clock.

**Lever:** two changes, starting small. Publish the queue and each study's status weekly to both sectors (an information flow, which also stops the chasing), and create a short procedure for projects below a size threshold, trialled for three months on one category. If it works, we extend it.`,
            explanation: md`A strong diagnosis moves from behaviour to structure to organisation, respects why things are the way they are, and ends with a realistic, high-leverage first step.`,
            concepts: ["pl07.leverage-points", "pl07.requisite-variety", "pl07.conways-law", "pl07.stocks-flows", "pl07.chestertons-fence"],
            difficulty: 3,
          },
        },
        { kind: "sources", refs: ["pl07-r2", "pl07-r7", "pl07-r8", "pl07-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl07-l04-q1",
      type: "mcq",
      prompt: "The Peter principle predicts that:",
      options: [
        "The best people always end up at the top",
        "People are promoted for doing their current job well until they reach a job they do poorly, where they stay",
        "Organisations promote at random",
        "Managers should never be promoted",
      ],
      answer: 1,
      explanation: md`Promotion rewards performance in the current role, not the skills of the next one (Peter and Hull, 1969). Benson, Li and Shue (2019) found evidence consistent with it among sales managers.`,
      concepts: ["pl07.peter-principle"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl07-l04-q2",
      type: "numeric",
      prompt: md`In a 120-minute meeting, 15 minutes went to a decision worth KWD 5 million and 50 minutes to the office move. What percentage of the meeting went to the KWD 5 million decision?`,
      answer: 12.5,
      tolerance: { abs: 0.1 },
      unit: "%",
      explanation: md`$15/120 = 0.125$, 12.5%. The office move got $50/120 \approx 42\%$. Time followed familiarity, not stakes: bikeshedding.`,
      concepts: ["pl07.law-of-triviality"],
      difficulty: 1,
    },
    {
      id: "pl07-l04-q3",
      type: "multi",
      prompt: "A single approval procedure is failing for projects that range from tiny to huge. Which responses follow Ashby's law of requisite variety? (Select all that apply.)",
      options: [
        "Sort projects into a few classes, each with its own procedure",
        "Delegate decisions on small projects to a lower level",
        "Apply the same procedure more strictly",
        "Standardise the information applicants must submit",
        "Add one more signature to every approval",
      ],
      answer: [0, 1, 3],
      explanation: md`Either attenuate incoming variety (sort into classes, standardise inputs) or amplify the regulator's variety (delegate). Doing the same thing harder adds no variety.`,
      concepts: ["pl07.requisite-variety"],
      difficulty: 2,
    },
    {
      id: "pl07-l04-q4",
      type: "order",
      prompt: "Order these interventions from weakest to strongest leverage, according to Meadows.",
      items: [
        "Change a fee or penalty amount",
        "Shorten a delay in the approval chain",
        "Make performance information visible to those who act",
        "Change the rules on who can approve",
        "Change the goal the system pursues",
      ],
      explanation: md`Parameters (12), delays (9), information flows (6), rules (5), goals (3). Higher leverage changes structure, not just numbers.`,
      concepts: ["pl07.leverage-points"],
      difficulty: 2,
    },
    {
      id: "pl07-l04-q5",
      type: "decision",
      prompt: md`Your section's best engineer is offered promotion to head of section. He tells you privately he would rather keep doing technical work but feels he cannot refuse. You are asked for your view. What do you say?`,
      options: [
        { text: "Support the promotion: refusing would hurt his career.", score: 0.3, feedback: "Possibly true in a single-ladder system, but you ignore the Peter principle risk for him and for the section." },
        { text: "Suggest exploring a senior technical role or a trial period as acting head, and raise with your director whether a technical career path exists.", score: 1, feedback: "You address the individual case and the structure that produces the Peter principle (a single ladder)." },
        { text: "Tell him he would be a bad manager.", score: 0, feedback: "Unkind and not your call. The point is the fit of role and skills, not a verdict on a person." },
      ],
      explanation: md`The remedy for the Peter principle is structural: promote on the skills of the next role, use trials, and offer dual ladders.`,
      concepts: ["pl07.peter-principle"],
      difficulty: 2,
    },
    {
      id: "pl07-l04-q6",
      type: "mcq",
      prompt: "What is the honest evidence status of Meadows' ranking of leverage points?",
      options: [
        "A meta-analysis of hundreds of interventions",
        "Expert judgement from a leading modeller, which she called tentative; the general idea that structure beats parameters is widely accepted",
        "Discredited",
        "A theorem of control theory",
      ],
      answer: 1,
      explanation: md`It is a reasoned list, not a measured ranking. Use it to think, not to prove.`,
      concepts: ["pl07.leverage-points"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl07-l04-f1", front: "Peter principle", back: "In a hierarchy, every employee tends to rise to their level of incompetence. Peter and Hull, 1969.", concepts: ["pl07.peter-principle"] },
    { id: "pl07-l04-f2", front: "Evidence for the Peter principle", back: "Benson, Li and Shue (QJE, 2019): top salespeople are promoted to manager and their teams do worse. Started as satire.", concepts: ["pl07.peter-principle"] },
    { id: "pl07-l04-f3", front: "Remedies for the Peter principle", back: "Promote on next-role skills, trial or acting assignments, dual career ladders (expert and manager).", concepts: ["pl07.peter-principle"] },
    { id: "pl07-l04-f4", front: "Law of triviality", back: "Time spent on an item is in inverse proportion to the sum involved. C. Northcote Parkinson, 1957: the reactor and the bicycle shed.", concepts: ["pl07.law-of-triviality"] },
    { id: "pl07-l04-f5", front: "Bikeshedding: who popularised the word?", back: "Poul-Henning Kamp, FreeBSD mailing list, 1999.", concepts: ["pl07.law-of-triviality"] },
    { id: "pl07-l04-f6", front: "Requisite variety", back: "Only variety can destroy variety: a controller needs at least as many responses as there are disturbances. W. Ross Ashby, 1956.", concepts: ["pl07.requisite-variety"] },
    { id: "pl07-l04-f7", front: "Attenuate vs amplify (Beer)", back: "Attenuate: reduce incoming variety (sort, standardise). Amplify: raise the regulator's variety (delegate, tiered procedures).", concepts: ["pl07.requisite-variety"] },
    { id: "pl07-l04-f8", front: "Good regulator theorem", back: "Every good regulator of a system must be a model of that system. Conant and Ashby, 1970.", concepts: ["pl07.requisite-variety"] },
    { id: "pl07-l04-f9", front: "Leverage points: the top three", back: "3 goals of the system; 2 the paradigm it arises from; 1 the power to transcend paradigms (Meadows, 1999).", concepts: ["pl07.leverage-points"] },
    { id: "pl07-l04-f10", front: "Leverage points: the weakest", back: "12: constants, parameters and numbers, the things people argue about most.", concepts: ["pl07.leverage-points"] },
    { id: "pl07-l04-f11", front: "Systems diagnosis: what do you describe first, before any structure?", back: "The behaviour over time: is it growing, oscillating or stuck? Then the stocks, flows and loops that produce it.", concepts: ["pl07.leverage-points", "pl07.stocks-flows"] },
    { id: "pl07-l04-f12", front: "Systems diagnosis: how should it end?", back: "With the highest leverage point you can actually move, starting with a small version (Gall).", concepts: ["pl07.leverage-points"] },
    { id: "pl07-l04-f13", front: "Why does bikeshedding happen?", back: "Everyone understands the small item and wants to be seen contributing; few understand the big item and do not want to look ignorant.", concepts: ["pl07.law-of-triviality"] },
    { id: "pl07-l04-f14", front: "At the ministry: one approval procedure handles both 10 kW rooftops and 1 GW plants. What does requisite variety suggest?", back: "Sort projects into a few classes with their own procedures, or delegate the small ones to a lower level.", concepts: ["pl07.requisite-variety"] },
  ],
};

export default lesson;
