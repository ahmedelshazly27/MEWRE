import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl07-l02",
  title: "Complexity: emergence, Gall's law, Chesterton's fence, Merton and Murphy",
  summary:
    "Why complex systems surprise their designers. Emergence (wholes that behave unlike their parts), Gall's law (working complex systems grow from working simple ones), Chesterton's fence (understand a rule before you remove it), Merton's unanticipated consequences, and Murphy's law read as probability rather than pessimism.",
  minutes: 45,
  takeaway:
    "Complex systems surprise their designers: start small, find out why a rule exists before removing it, ask how people will adapt, and design so errors cannot happen.",
  apply:
    "Before you propose removing or changing any step at work this week, spend fifteen minutes finding out who introduced it and after what event. Write the reason in one line and decide: remove, keep or replace.",
  objectives: [
    "You can state each of the five ideas, its origin, its evidence and its limits, and use each in one natural sentence.",
    "You can recognise emergent behaviour and avoid explaining it by blaming one actor.",
    "You can apply Chesterton's fence and Gall's law to a proposed reform or a new system at work.",
    "You can compute the chance that at least one of many small risks happens, and turn it into a design decision.",
  ],
  concepts: [
    { id: "pl07.emergence", name: "Emergence", description: "Patterns at the level of the whole (traffic jams, segregation, markets, flocks) that arise from local interactions and are not designed or intended by any part.", competency: "pl-systems", related: ["pl07.unintended-consequences", "pl07.reinforcing-loop"] },
    { id: "pl07.galls-law", name: "Gall's law", description: "A complex system that works has evolved from a simple system that worked; a complex system designed from scratch rarely works and cannot easily be patched (John Gall, 1975).", competency: "pl-systems", related: ["pl07.emergence"] },
    { id: "pl07.chestertons-fence", name: "Chesterton's fence", description: "Do not remove a rule, process or structure until you know why it was put there (G. K. Chesterton, 1929).", competency: "pl-systems", related: ["pl07.unintended-consequences"] },
    { id: "pl07.unintended-consequences", name: "Unanticipated consequences (Merton)", description: "Purposeful action produces effects nobody intended, through ignorance, error, short-term interest, values or predictions that change behaviour (Robert K. Merton, 1936).", competency: "pl-systems", related: ["pl07.chestertons-fence", "pl07.emergence"] },
    { id: "pl07.murphys-law", name: "Murphy's law", description: "Anything that can go wrong will go wrong; read properly, with enough exposures even rare failures become likely, so design so that errors cannot be made or do no harm.", competency: "pl-systems", related: ["pl07.unintended-consequences"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why complex systems surprise us",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will spend your career proposing reforms, new systems and new procedures in an organisation that is older and more complicated than any one person understands. These five ideas are the ones that stop clever people from breaking things: they tell you when to start small, when to ask before removing, and how to expect the side effect before it arrives. They also give you a calm way to push back in a meeting without sounding negative.`,
        },
        {
          kind: "timeline",
          title: "Where this lesson's ideas come from",
          events: [
            { year: 1875, label: "Lewes coins \"emergent\"" },
            { year: 1929, label: "Chesterton's fence", detail: "In his book The Thing" },
            { year: 1936, label: "Merton on unanticipated consequences" },
            { year: 1949, label: "Murphy's law at Edwards Air Force Base" },
            { year: 1962, label: "Simon's two watchmakers" },
            { year: 1971, label: "Schelling's segregation model" },
            { year: 1972, label: "Anderson's \"More Is Different\"" },
            { year: 1975, label: "Gall's Systemantics" },
            { year: 1991, label: "The World Wide Web opens to the public" },
            { year: 2008, label: "Sugiyama's traffic-jam experiment" },
          ],
          caption: "A century of people noticing, from very different fields, that complex systems do not do what their designers intend.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were George Henry Lewes and Philip Anderson?",
          md: md`**George Henry Lewes** (1817 to 1878) was an English writer and philosopher of the Victorian era, when Britain was the world's leading industrial power and science was reshaping how educated people thought about life and mind. He was also the partner of the novelist George Eliot. In 1875 he used the word **emergent** for effects that cannot be predicted by simply adding up their causes.

**Philip Anderson** (1923 to 2020) was an American physicist at Bell Labs, the research laboratory of the American telephone company, and later at Princeton; he shared the Nobel Prize in Physics in 1977. In 1972, when many physicists believed that understanding the smallest particles would explain everything else, he wrote "More Is Different", arguing that each level (atoms, materials, cells, societies) has its own laws. It became the modern charter for studying emergence.`,
        },
        {
          kind: "md",
          md: md`### 1. Emergence

- **Statement:** **emergence** is when a whole shows behaviour that none of its parts has or intends, arising from simple local interactions.
- **Origin:** the word "emergent" was coined by the English philosopher George Henry Lewes in 1875. Physicist Philip Anderson's essay "More Is Different" (*Science*, 1972) is the modern classic: each level of complexity has its own laws.
- **Why it holds:** parts react to their neighbours, not to the whole. Small reactions add up and feed back, so global patterns form that nobody chose.
- **Evidence:** solid for many cases (see the box on Schelling below). In 2008 Sugiyama and colleagues had 22 cars drive in a circle on a track about 230 m round; with no bottleneck, a stop-and-go jam appeared by itself. Thomas Schelling's segregation model (1971) showed that mild individual preferences for similar neighbours can produce strongly segregated neighbourhoods. Craig Reynolds' "boids" (1987) produced realistic flocking from three local rules. What is debated is philosophical "strong emergence" (whether some wholes are in principle unexplainable from their parts); you do not need that debate.
- **Limits:** "it is emergent" is a label, not an explanation. You still need the local rules and loops that produce it.
- **Example:** a traffic jam on the Fifth Ring Road with no accident in sight; a culture of late meeting starts that no manager decided.
- **Say it well:** "Nobody designed this; it comes out of how everyone is reacting to everyone else, so changing one person will not fix it."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Thomas Schelling, and what was the traffic experiment?",
          md: md`**Thomas Schelling** (1921 to 2016) was an American economist best known as a strategist of the **Cold War**, the long stand-off between the United States and the Soviet Union, where he studied how nuclear rivals could avoid war. In the late 1960s, when American cities were divided by race and the civil rights movement was challenging segregation, he asked how separated neighbourhoods could arise even if nobody wanted strict separation. Using coins on a board, he showed in 1971 that a mild wish to have some neighbours like yourself is enough to produce sharply divided neighbourhoods. He shared the Nobel Prize in Economics in 2005.

The 2008 traffic experiment was run in Japan by physicist **Yuki Sugiyama** and colleagues, who asked ordinary drivers to circle a track at a steady speed. **Craig Reynolds** was a computer-graphics researcher whose 1987 simulated "boids" flocked like birds.`,
        },
        {
          kind: "explain",
          prompt: "In Sugiyama's experiment no driver wanted a jam and there was no bottleneck. How, then, did a jam appear?",
          answer: "Each driver reacts only to the car in front, and reactions are slightly late and slightly too strong. A small slowdown by one driver makes the next brake a little harder, and the next harder still, so the disturbance grows as it passes back through the line. The jam is a property of the interactions, not of any one driver, which is what emergence means.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were John Gall and Herbert Simon?",
          md: md`**John Gall** (1925 to 2014) was an American children's doctor in Michigan who wrote, half as a joke, about why large systems misbehave. His book *General Systemantics* appeared in 1975, at a time when many Americans had lost faith in huge plans: the long war in Vietnam had gone badly and several ambitious government programmes had disappointed. The book is satire, but its rules stuck.

**Herbert Simon** (1916 to 2001) was an American scholar at Carnegie Mellon University in Pittsburgh who worked across economics, psychology and computer science; he was one of the founders of artificial intelligence and won the Nobel Prize in Economics in 1978. His 1962 essay "The Architecture of Complexity" told of two watchmakers: one built each watch in one go and had to restart whenever he was interrupted; the other built small stable sub-assemblies and finished far more watches.`,
        },
        {
          kind: "md",
          md: md`### 2. Gall's law

- **Statement:** a complex system that works is invariably found to have evolved from a simple system that worked; a complex system designed from scratch never works and cannot be patched up to make it work.
- **Origin:** John Gall, an American paediatrician, in his satirical book *Systemantics* (first published 1975 as *General Systemantics*). Herbert Simon's essay "The Architecture of Complexity" (1962) makes a related serious argument: his parable of two watchmakers shows that systems built from stable intermediate assemblies are far more likely to be completed.
- **Why it holds:** a simple working system has been tested by reality; every addition is tested against something that already works. A large design from scratch contains thousands of untested assumptions that all meet reality at once.
- **Evidence:** an aphorism, not a measured law; strong anecdotal and historical support. The World Wide Web grew from a very simple working system (documents, links, one protocol); several large "big bang" government IT programmes, such as the UK National Programme for IT in the NHS (launched 2002, dismantled from 2011), are widely cited as the opposite.
- **Limits:** "never" is too strong. Some systems must work the first time (a spacecraft launch), and they succeed by building and testing subsystems separately: Gall's law in disguise.
- **Example:** a ministry-wide data platform for every power plant at once, versus one dashboard for one plant that operators actually use, then the second plant.
- **Say it well:** "Can we get a small version working first? Big systems that work usually grew from small ones that worked."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were the World Wide Web and the NHS IT programme?",
          md: md`The **World Wide Web** was invented by **Tim Berners-Lee**, a British scientist at **CERN**, the European particle-physics laboratory near Geneva. In 1989 he proposed a simple way for physicists to share documents: pages, links between them and one protocol. It ran on a single computer at first, opened to the public in 1991, and grew piece by piece into the web you use today.

The **NHS** (National Health Service) is Britain's state health system, created in 1948. In 2002 the British government launched the **National Programme for IT**, meant to give every patient in England an electronic record through a few very large contracts. It ran years late, cost billions of pounds and was dismantled from 2011. Official reviews blamed, among other things, trying to do everything at once from the centre.`,
        },
        {
          kind: "flow",
          title: "Gall's law as a delivery path",
          steps: [
            { label: "Simple version that works", detail: "One site, one user group, real use" },
            { label: "Learn from reality", detail: "What broke, what nobody used" },
            { label: "Add one capability", detail: "Tested against the working core" },
            { label: "Repeat and scale", detail: "Second site, more users" },
            { label: "Complex system that works", detail: "Grown, not designed in one go" },
          ],
          caption: "Each step is tested against something that already works. A big-bang design skips straight to the last box.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was G. K. Chesterton?",
          md: md`**Gilbert Keith Chesterton** (1874 to 1936) was an English journalist, novelist and essayist, famous for paradoxes and for the Father Brown detective stories. He wrote in the 1920s, after the **First World War** (1914 to 1918) had killed millions and shaken Europe's confidence. Many reformers of the time, socialists, modernisers and supporters of schemes to "improve" society, wanted to sweep away old customs and rebuild from reason. Chesterton, who became a Catholic in 1922, debated them constantly in print and on stage. His fence appears in *The Thing* (1929), a book defending tradition against reformers who could not see what old institutions were for. You do not need to share his views to use his test.`,
        },
        {
          kind: "md",
          md: md`### 3. Chesterton's fence

- **Statement:** do not remove a fence (a rule, a form, a step, a structure) until you know why it was put up.
- **Origin:** G. K. Chesterton, *The Thing* (1929), in the essay "The Drift from Domesticity". His image: a reformer finds a fence across a road and wants it cleared because he sees no use for it; the wiser reformer replies that if he does not see its use, he certainly should not clear it: go and find out, then come back.
- **Why it holds:** rules are often fossilised answers to problems that no longer appear, because the rule is preventing them. The absence of the problem is invisible evidence that the fence works.
- **Evidence:** a heuristic, not an empirical finding; it is widely used in engineering, law and policy. Its logic connects to Merton's point that we act with incomplete knowledge.
- **Limits:** it is not an argument for keeping everything. Finding the reason costs time; some reasons are obsolete; and the people who benefit from a fence will always say it is essential. Once you know the reason, you may well remove it, or replace it with a cheaper control.
- **Example:** a second signature on payments that "slows everything down" may have been added after a past problem with duplicate payments. If so, an automatic duplicate check can replace it.
- **Say it well:** "Before we drop this step, can we find out why it was added? If the reason is gone, I am happy to remove it."`,
        },
        {
          kind: "matrix",
          title: "Chesterton's fence: what to do with an old rule",
          xAxis: ["Reason unknown", "Reason known"],
          yAxis: ["Still needed", "No longer needed"],
          cells: [
            { label: "Investigate first", detail: "You cannot tell yet. Ask who added it and after what event; try a reversible trial." },
            { label: "Remove it", detail: "You know why it existed and that the reason is gone. Document the decision." },
            { label: "Keep it, find the reason", detail: "Something still depends on it, even if nobody remembers what. Do not touch until you know." },
            { label: "Keep or replace", detail: "The reason is real and current. Keep it, or replace it with a cheaper control that does the same job." },
          ],
          caption: "Top-left and bottom-left are where reformers do damage: acting without knowing why the fence is there.",
        },
        {
          kind: "explain",
          prompt: "Chesterton's fence says the absence of a problem can be evidence that a rule works. Why is that evidence so easy to miss?",
          answer: "If a rule prevents a problem, the problem simply does not happen, so nobody sees it. The people who remember why the rule was added may have left, and what remains visible is only the cost of the rule. That is why a reformer has to ask about the history rather than judge from what he sees today.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Robert K. Merton?",
          md: md`**Robert K. Merton** (1910 to 2003) was an American sociologist, the son of poor Jewish immigrants in Philadelphia, who spent most of his career at Columbia University in New York. He published his paper on unanticipated consequences in 1936, during the **Great Depression**, the worldwide economic collapse that began in 1929. In the United States, President Franklin Roosevelt's government was launching many new programmes (the New Deal) to fight unemployment, and people argued fiercely about what these would really do. Merton asked a general question: why do purposeful actions so often produce results nobody planned? He also coined the terms "self-fulfilling prophecy" and "role model". His son, Robert C. Merton, won the Nobel Prize in Economics in 1997.`,
        },
        {
          kind: "md",
          md: md`### 4. Unanticipated consequences (Merton)

- **Statement:** purposeful action regularly produces consequences that nobody intended, some good, many bad, some the opposite of the goal.
- **Origin:** sociologist Robert K. Merton, "The Unanticipated Consequences of Purposive Social Action", *American Sociological Review*, 1936. He listed five sources: **ignorance**, **error** (for example assuming what worked before will work again), the **imperious immediacy of interest** (caring only about the short-term effect), **basic values** that forbid considering consequences, and **self-defeating predictions** (a forecast that changes behaviour so it does not come true). Merton also coined "self-fulfilling prophecy" (1948).
- **Why it holds:** systems have more loops than any actor sees, and people adapt to every new rule in ways that serve their own goals.
- **Evidence:** solid as a general pattern, with many well-measured cases. Duranton and Turner (*American Economic Review*, 2011) found that vehicle travel in US cities rises roughly in proportion to new road capacity ("the fundamental law of road congestion"), so new roads alone do not cure congestion.
- **Limits:** "there may be side effects" is not an argument against acting; it is an argument for thinking one step further, piloting and monitoring.
- **Example:** a rule that rejects any bid without a certain certificate can reduce competition to two bidders and raise prices; Senge called this pattern **fixes that fail**.
- **Say it well:** "Let us think one step further: if we do this, how will contractors (or staff, or applicants) adapt?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was happening at Edwards Air Force Base in 1949?",
          md: md`After the **Second World War** (1939 to 1945), the United States raced to build faster jets and, later, rockets. **Edwards Air Force Base**, in the Mojave Desert in California, was its main flight-test centre; in 1947 a pilot there first flew faster than sound. Nobody knew how much sudden deceleration a human body could survive in a crash. **John Paul Stapp** (1910 to 1999), an Air Force doctor, found out by riding a **rocket sled** himself: a seat on rails, driven by rockets and stopped violently by brakes. **Edward A. Murphy Jr.** (1918 to 1990) was an engineer who supplied sensors for the tests. The story is that a set of sensors had been wired the wrong way, and Murphy remarked that if something could be done wrong, it would be. Accounts differ on the details. Stapp's work later helped make car seat belts standard.`,
        },
        {
          kind: "md",
          md: md`### 5. Murphy's law

- **Statement:** anything that can go wrong will go wrong.
- **Origin:** attributed to Captain Edward A. Murphy Jr., a US Air Force engineer working on John Paul Stapp's rocket-sled deceleration tests at Edwards Air Force Base around 1949; accounts of exactly what he said differ, and similar sayings existed earlier. Stapp popularised it at a press conference.
- **Why it holds (properly read):** it is a statement about exposure. If something can fail with probability $p$ each time and you do it $n$ times, the chance of at least one failure rises quickly with $n$.
- **Evidence:** as a literal law, false (most things go right most of the time), and memory is biased towards the failures. As engineering advice, solid: the original lesson was to design parts so that they cannot be installed the wrong way.
- **Limits:** it is not pessimism and it is not fate. Its use is to make you remove the possibility of error, not to make you gloomy.
- **Example:** a connector that fits both ways will, across thousands of installations, eventually be fitted the wrong way. Keyed connectors and checklists exist because of this.
- **Say it well:** "If it can be done wrong, across a whole project it will be done wrong somewhere, so let us make the wrong way impossible."`,
        },
        { kind: "equation", formula: "pl07-at-least-one" },
      ],
    },
    {
      layer: "applied",
      title: "Drills: Murphy's arithmetic and the reform test",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Murphy's law on a PV plant",
          given: md`Illustrative. A PV plant has about 2,000 DC connector pairs crimped on site. Field experience on the project suggests a bad crimp rate of 0.1% per connection if no inspection is done. What is the chance that at least one connection is bad, and what should you do?`,
          steps: [
            { md: md`**Per-item probability:** $p = 0.001$; **exposures:** $n = 2{,}000$.` },
            { md: md`**At least one failure:** $P = 1 - (1-p)^n = 1 - 0.999^{2000}$. Since $0.999^{2000} \approx e^{-2} \approx 0.135$, $P \approx 0.865$, about 86%.` },
            { md: md`**Expected number of bad crimps:** $np = 2{,}000\times0.001 = 2$. Murphy is not saying "maybe"; he is saying "expect about two".` },
            { md: md`**Design response:** require the specified crimping tool, inspect a sample and pull-test, and do thermal imaging at commissioning to catch hot connections. You do not argue with the arithmetic; you shrink $p$ or catch the failures.` },
          ],
          result: md`About an 86% chance of at least one bad connection, with about two expected. That is why commissioning checks exist; the 0.1% figure here is illustrative and the real rate depends on tools and training.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: many small risks",
          given: md`Illustrative. A project has 50 independent permits, each with a 2% chance of being delayed.`,
          steps: [
            { md: md`$P(\text{at least one delayed}) = 1 - 0.98^{50}$.` },
            { md: md`$0.98^{50} \approx 0.364$, so $P \approx 0.636$: about 64%.`, hidden: true, check: { prompt: "Chance at least one permit is delayed (%)", answer: 63.6, unit: "%", tolerance: { abs: 0.5 } } },
            { md: md`Expected number of delayed permits: $np$.` },
            { md: md`$50\times0.02 = 1$ permit.`, hidden: true, check: { prompt: "Expected number of delayed permits", answer: 1, unit: "permits", tolerance: { abs: 0.05 } } },
          ],
          result: md`Each permit looks safe at 2%, but the project as a whole should plan for at least one delay. That is Murphy's law as schedule contingency.`,
        },
        {
          kind: "md",
          md: md`### Drill: which idea fits? (answer aloud, then check)

| Situation | Idea | What to say |
|---|---|---|
| A new manager wants to delete a weekly safety meeting nobody likes | Chesterton's fence | "Why was it set up? What incident came before it?" |
| A consultant proposes a single integrated system for every department, live in 18 months | Gall's law | "What is the smallest version that would work for one department?" |
| Congestion returns a few years after a road is widened | Unanticipated consequences (induced demand) | "More capacity attracted more trips." |
| Meetings start 20 minutes late although nobody wants that | Emergence | "Everyone arrives late because everyone else does." |
| A form accepts dates in two formats | Murphy's law | "Somebody will use the wrong one; force one format." |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Proposing change without breaking things",
      blocks: [
        {
          kind: "md",
          md: md`### A four-question reform test

Before you propose removing or replacing anything at the ministry, ask:

1. **Chesterton:** do I know why the current rule exists? Who added it, after what?
2. **Merton:** how will each affected group adapt? Who gains from gaming it?
3. **Gall:** what is the smallest version that could work for real in a few weeks?
4. **Murphy:** where can this be done wrong, and can I make the wrong way impossible?

Saying these out loud makes you sound careful rather than obstructive, especially if you end with a concrete small pilot.`,
        },
        { kind: "scenario", scenario: "pl07-s1" },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Chesterton as a veto.** Using "we must understand it first" to block every change forever. Set a time box to find the reason.
- **Gall as an excuse for no plan.** Starting small still needs a clear direction; the simple system must be the seed of the big one.
- **Murphy as gloom.** Listing everything that might go wrong without a design response sounds negative. Pair every risk with a control.
- **"Unintended" as "unforeseeable".** Many side effects were foreseeable by someone; ask the people who will live with the change.
- **Emergence as a shrug.** "Nobody is responsible" is not the end of the analysis. Find the local rule that produces the pattern.`,
        },
        {
          kind: "checklist",
          title: "Before you remove a rule or launch a system",
          items: [
            "I know who introduced the rule and why, or I have time-boxed the search.",
            "I have listed the groups affected and how each could adapt or game it.",
            "There is a small version that can work for real users within weeks.",
            "Every error-prone step is either made impossible or checked.",
            "The change is reversible, or there is a trial before full roll-out.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl07-l02-p1",
            type: "short",
            prompt: md`A colleague proposes, in a meeting, to abolish the requirement that contractors submit a monthly paper progress report, because "nobody reads it and we have the online dashboard now". Write what you would say in reply (about one minute spoken). Use at least three of the five ideas from this lesson without lecturing, and end with a concrete proposal.`,
            rubric: [
              "Supports the aim (less waste) rather than opposing the colleague, so the tone is constructive.",
              "Applies Chesterton's fence correctly: asks what the report was for (for example contractual record, claims evidence, audit) before removing it.",
              "Anticipates at least one concrete adaptation or side effect (Merton), such as contractors losing a formal record that is used later in claims or disputes.",
              "Proposes a small reversible trial or replacement (Gall), and mentions a Murphy-type risk with a control.",
              "Uses plain language; names at most one idea explicitly and sounds natural.",
            ],
            modelAnswer: md`"I like the idea; if nobody reads it, it is waste. Before we drop it, can we check why it was required in the first place? My guess is it is the contractual record of progress, and the Audit Bureau or our legal team may rely on it if there is ever a dispute or a delay claim. If that is the reason, the dashboard needs to give us the same record: dated, signed off and stored.

I would also think about how contractors will respond. If the formal report goes, some will treat the dashboard as informal and update it late, so let us make the monthly snapshot automatic and require their sign-off on it.

So my proposal: run it for three months on two projects. Dashboard snapshot instead of the paper report, signed by both sides, and we check with legal that it counts as the contractual record. If it works, we roll it out."`,
            explanation: md`The strongest replies agree with the goal, ask why the fence exists, think one step ahead about adaptation, and turn the debate into a small, reversible pilot.`,
            concepts: ["pl07.chestertons-fence", "pl07.unintended-consequences", "pl07.galls-law", "pl07.murphys-law"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl07-r4", "pl07-r1"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl07-l02-q1",
      type: "mcq",
      prompt: "Chesterton's fence says:",
      options: [
        "Every old rule should be kept",
        "Do not remove a rule until you understand why it was put there",
        "Rules should be reviewed every year",
        "Fences make good neighbours",
      ],
      answer: 1,
      explanation: md`Chesterton (1929) does not defend every rule; he asks the reformer to find out its purpose first. Once you know, removing it may be right.`,
      concepts: ["pl07.chestertons-fence"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl07-l02-q2",
      type: "numeric",
      prompt: md`A process step is done 300 times a year with a 0.5% error rate each time, independently. What is the probability (in %) of at least one error in a year?`,
      answer: 77.8,
      tolerance: { abs: 0.5 },
      unit: "%",
      explanation: md`$1 - 0.995^{300} = 1 - e^{300\ln 0.995} = 1 - e^{-1.504} \approx 1 - 0.222 = 0.778$, about 78%. Expected errors: $300\times0.005 = 1.5$.`,
      concepts: ["pl07.murphys-law"],
      difficulty: 2,
    },
    {
      id: "pl07-l02-q3",
      type: "multi",
      prompt: "Which of these are among the sources of unanticipated consequences that Merton listed in 1936? (Select all that apply.)",
      options: ["Ignorance", "Error", "Imperious immediacy of interest", "Self-defeating prediction", "Bad luck", "Conspiracy"],
      answer: [0, 1, 2, 3],
      explanation: md`Merton's five were ignorance, error, imperious immediacy of interest, basic values and self-defeating prediction. Luck and conspiracy are not on his list.`,
      concepts: ["pl07.unintended-consequences"],
      difficulty: 2,
    },
    {
      id: "pl07-l02-q4",
      type: "decision",
      prompt: md`A vendor proposes a single platform replacing all of the department's systems, to go live everywhere on one date in 18 months. What is your best response?`,
      options: [
        { text: "Approve: one integrated system is cleaner than many.", score: 0.1, feedback: "Clean on paper, but it is a complex system designed from scratch meeting reality on one day: Gall's law predicts trouble." },
        { text: "Ask for a working version for one unit within three months, then expand in stages with go or no-go points.", score: 1, feedback: "Gall's law in practice: grow the complex system from a simple one that works." },
        { text: "Reject any new system; the current ones work.", score: 0.3, feedback: "Too defensive. The problem may be real; the issue is the big-bang approach, not change itself." },
      ],
      explanation: md`Gall's law and Simon's watchmakers both favour stable, working intermediate stages over a single large build.`,
      concepts: ["pl07.galls-law"],
      difficulty: 2,
    },
    {
      id: "pl07-l02-q5",
      type: "mcq",
      prompt: "In Sugiyama and colleagues' 2008 experiment with cars on a circular track, what happened?",
      options: [
        "Cars kept perfect spacing indefinitely",
        "A stop-and-go jam formed with no bottleneck or accident",
        "Jams formed only when one driver braked on instruction",
        "Cars sped up until they crashed",
      ],
      answer: 1,
      explanation: md`Small variations in drivers' reactions grew into a jam wave: an emergent pattern that no driver intended.`,
      concepts: ["pl07.emergence"],
      difficulty: 1,
    },
    {
      id: "pl07-l02-q6",
      type: "mcq",
      prompt: "What is the most accurate statement about Murphy's law?",
      options: [
        "It is a proven physical law",
        "It is pessimism with no practical use",
        "Taken literally it is false, but as design advice it is sound: with enough exposures, possible errors happen, so design them out",
        "It was first stated by Edward Murphy in a 1949 scientific paper",
      ],
      answer: 2,
      explanation: md`Its origin is an anecdote at Edwards Air Force Base (accounts differ), not a paper. Its value is as an argument for error-proof design.`,
      concepts: ["pl07.murphys-law"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl07-l02-f1", front: "Emergence: one sentence", back: "Whole-system behaviour (jams, markets, flocks) that comes from local interactions and that no part designed or intends.", concepts: ["pl07.emergence"] },
    { id: "pl07-l02-f2", front: "Who coined \"emergent\"?", back: "George Henry Lewes, 1875. Modern classic: Philip Anderson, \"More Is Different\", Science, 1972.", concepts: ["pl07.emergence"] },
    { id: "pl07-l02-f3", front: "Gall's law", back: "A complex system that works evolved from a simple system that worked. John Gall, Systemantics, 1975.", concepts: ["pl07.galls-law"] },
    { id: "pl07-l02-f4", front: "Simon's watchmakers", back: "Herbert Simon (1962): systems built from stable sub-assemblies are far more likely to be completed than ones that must be built in one go.", concepts: ["pl07.galls-law"] },
    { id: "pl07-l02-f5", front: "Chesterton's fence", back: "Do not remove a rule until you know why it was put there. G. K. Chesterton, The Thing, 1929.", concepts: ["pl07.chestertons-fence"] },
    { id: "pl07-l02-f6", front: "Merton (1936), \"The Unanticipated Consequences of Purposive Social Action\": the core claim", back: "Purposeful action regularly produces effects nobody intended, some of them the opposite of the goal.", concepts: ["pl07.unintended-consequences"] },
    { id: "pl07-l02-f7", front: "Fundamental law of road congestion", back: "Duranton and Turner (2011): vehicle travel rises roughly in proportion to new road capacity. A measured unintended consequence.", concepts: ["pl07.unintended-consequences"] },
    { id: "pl07-l02-f8", front: "Murphy's law: origin", back: "Attributed to Capt. Edward A. Murphy Jr., rocket-sled tests at Edwards AFB, about 1949; accounts differ.", concepts: ["pl07.murphys-law"] },
    { id: "pl07-l02-f9", front: "Murphy as maths", back: md`$P(\text{at least one}) = 1-(1-p)^n$. 0.1% risk, 2,000 times: about 86%.`, concepts: ["pl07.murphys-law"] },
    { id: "pl07-l02-f10", front: "Say it well: Chesterton", back: "\"Before we drop this step, can we find out why it was added? If the reason is gone, I am happy to remove it.\"", concepts: ["pl07.chestertons-fence"] },
    { id: "pl07-l02-f11", front: "Merton's \"imperious immediacy of interest\": what does it mean?", back: "Caring so much about the immediate effect of an action that you ignore its later consequences.", concepts: ["pl07.unintended-consequences"] },
    { id: "pl07-l02-f12", front: "Why does Chesterton's fence hold? (the invisible evidence)", back: "A rule that prevents a problem makes the problem disappear, so only the rule's cost is visible. The absence of the problem is the evidence.", concepts: ["pl07.chestertons-fence"] },
    { id: "pl07-l02-f13", front: "When does Chesterton's fence become bad advice?", back: "When it is used as a permanent veto. Time-box the search; once the reason is known and gone, remove or replace the rule.", concepts: ["pl07.chestertons-fence"] },
    { id: "pl07-l02-f14", front: "At the ministry: how does Murphy's law apply to a project with 50 permits, each 2% likely to be delayed?", back: "About a 64% chance that at least one is delayed, so plan schedule contingency for it rather than hoping.", concepts: ["pl07.murphys-law"] },
  ],
  scenarios: [
    {
      id: "pl07-s1",
      title: "The extra signature",
      context: md`A fictional case. You join a new department. Every payment certificate to contractors needs a second signature from a senior engineer who is often travelling, and payments are frequently a week late. Contractors complain, and a colleague suggests you simply propose dropping the second signature.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`Your director asks for your view at Sunday's meeting. What do you do first?`,
          choices: [
            { text: "Propose removing the second signature immediately: it is obvious waste.", next: "n2a", score: 2, feedback: "Fast, but you do not know why the fence is there. If it guards against a real risk, you will own the next incident." },
            { text: "Spend the week finding out when and why the second signature was introduced, and what the late payments cost.", next: "n2b", score: 10, feedback: "Chesterton's fence, with a time box. You will arrive with both the reason and the cost." },
            { text: "Say nothing; rules are rules.", next: "n2c", score: 1, feedback: "This leaves a real problem (late payments, contractor goodwill) unaddressed." },
          ],
        },
        n2a: {
          md: md`The director asks: "Do you know why we added it?" You do not. A senior colleague mentions an old case of a certificate paid twice.`,
          choices: [
            { text: "Withdraw and offer to come back next week with the history and an alternative control.", next: "n3", score: 6, feedback: "A good recovery: you turn a rushed proposal into the right process." },
            { text: "Insist it is outdated anyway.", score: 0, feedback: "You are now arguing without evidence against someone who has some. Credibility lost." },
          ],
        },
        n2b: {
          md: md`You learn that the second signature was added years ago after a certificate was paid twice. The finance system at the time could not detect duplicates; the current system can flag duplicate certificate numbers automatically.`,
          choices: [
            { text: "Propose replacing the second signature with the automatic duplicate check plus a monthly sample audit, trialled for three months.", next: "n3", score: 10, feedback: "You kept the purpose of the fence and replaced it with a cheaper control, reversibly. That is Chesterton and Gall together." },
            { text: "Propose keeping the signature but allowing a delegate when the senior engineer travels.", next: "n3", score: 7, feedback: "Reasonable and low risk, but you leave a slower control in place when a better one exists." },
          ],
        },
        n2c: {
          md: md`Two months later a contractor formally complains about payment delays and threatens a claim for late payment.`,
          choices: [
            { text: "Now investigate why the signature exists and propose an alternative.", next: "n3", score: 5, feedback: "Right method, but later and under pressure." },
          ],
        },
        n3: {
          md: md`Your proposal goes ahead as a trial. What do you add so Murphy and Merton do not catch you out?`,
          choices: [
            { text: "Test the duplicate check with a deliberately duplicated certificate before relying on it, and watch whether staff start splitting certificates to stay under any review threshold.", score: 10, feedback: "You test the control (Murphy) and anticipate how people will adapt (Merton)." },
            { text: "Nothing: the system vendor says the check works.", score: 3, feedback: "Trust, but verify. An untested control is a fence with a hole." },
          ],
        },
      },
      concepts: ["pl07.chestertons-fence", "pl07.galls-law", "pl07.murphys-law", "pl07.unintended-consequences"],
    },
  ],
};

export default lesson;
