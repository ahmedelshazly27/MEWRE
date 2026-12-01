import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl07-l01",
  title: "Feedback loops, stocks and flows: how systems behave",
  summary:
    "Five ideas that explain why systems behave the way they do: reinforcing loops (growth and collapse), balancing loops (goal seeking), stocks and flows (Meadows' bathtub), delays (overshoot and oscillation) and Le Chatelier's principle used carefully as a metaphor for systems that push back.",
  minutes: 45,
  takeaway:
    "Systems behave as their structure makes them behave: before you blame anyone or push harder, name the stock, its two flows, the loops and the delays.",
  apply:
    "This week pick one backlog at work, get two numbers (how many items arrive per week and how many are closed), work out the net flow and the average wait, and say both numbers at your next progress meeting. Note how the discussion changes.",
  objectives: [
    "You can state, for each of the five ideas, the one-sentence version, its origin, its evidence and its limits.",
    "You can tell a reinforcing loop from a balancing loop in a real situation and predict the shape of its curve.",
    "You can compute how a stock (a backlog, a queue, a reservoir) changes from its inflow and outflow, and the waiting time it implies.",
    "You can explain why a delay in a balancing loop produces overshoot, and say it in one sentence in a meeting.",
  ],
  concepts: [
    { id: "pl07.reinforcing-loop", name: "Reinforcing feedback loop", description: "A loop in which a change feeds back to produce more of the same change: growth or collapse that accelerates (compounding, word of mouth, vicious circles).", competency: "pl-systems", related: ["pl07.balancing-loop", "pl07.stocks-flows"] },
    { id: "pl07.balancing-loop", name: "Balancing feedback loop", description: "A loop that closes the gap between a state and a goal: thermostats, budgets, markets clearing; produces goal-seeking behaviour and resists change.", competency: "pl-systems", related: ["pl07.reinforcing-loop", "pl07.delays", "pl07.le-chatelier"] },
    { id: "pl07.stocks-flows", name: "Stocks and flows", description: "A stock is an accumulation (water in a tank, a backlog, staff, trust); it changes only through its inflows and outflows, so it changes slowly and acts as a buffer and a memory.", competency: "pl-systems", related: ["pl07.delays", "pl07.reinforcing-loop"] },
    { id: "pl07.delays", name: "Delays in feedback", description: "When the information or the response in a balancing loop arrives late, decision makers overcorrect and the system overshoots and oscillates (the Beer Game).", competency: "pl-systems", related: ["pl07.balancing-loop", "pl07.stocks-flows"] },
    { id: "pl07.le-chatelier", name: "Le Chatelier's principle (as a metaphor)", description: "In chemistry, a system at equilibrium shifts to counteract an imposed change; used outside chemistry only as an image for policy resistance, never as a law.", competency: "pl-systems", related: ["pl07.balancing-loop"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Loops, bathtubs and delays",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Almost every frustrating thing at work is a system behaving exactly as its structure makes it behave: the approvals queue that never shrinks, the project that slips more after you push it, the policy that the organisation quietly absorbs and undoes. If you can name the loop and the stock, you stop blaming people for what structure produces, and you sound like the person in the room who understands why. This is the vocabulary of **systems thinking**, and it is short.`,
        },
        {
          kind: "timeline",
          title: "From steam engines to system dynamics",
          events: [
            { year: 1788, label: "Watt fits a governor to his steam engine", detail: "The classic balancing loop in a machine" },
            { year: 1868, label: "Maxwell analyses governors mathematically" },
            { year: 1884, label: "Le Chatelier states his principle", detail: "Chemistry: equilibria push back" },
            { year: 1948, label: "Wiener's Cybernetics", detail: "Feedback as a general idea" },
            { year: 1961, label: "Forrester's Industrial Dynamics", detail: "Feedback applied to firms" },
            { year: 1972, label: "The Limits to Growth", detail: "Meadows and colleagues model the world" },
            { year: 1990, label: "Senge's The Fifth Discipline", detail: "Systems thinking reaches managers" },
            { year: 2008, label: "Meadows' Thinking in Systems published" },
          ],
          caption: "The same idea, feedback, travelled from machines to chemistry to organisations over two centuries.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Jay Forrester and Donella Meadows?",
          md: md`**MIT** (the Massachusetts Institute of Technology, near Boston) was one of the great engineering schools of the **Cold War** (about 1947 to 1991), the long stand-off between the United States and the Soviet Union in which both poured money into science. **Jay Forrester** (1918 to 2016) was an MIT electrical engineer who led the building of Whirlwind, one of the first fast digital computers, used for American air defence. In 1956 he moved to MIT's management school and asked why firms swing between boom and bust; his answer, **system dynamics**, used computer models of feedback.

**Donella Meadows** (1941 to 2001), an American scientist in his group, led the team behind *The Limits to Growth* (1972), a report for the Club of Rome (an international group of business people and scholars worried about growth and resources). It simulated the world economy and caused a fierce debate, sharpened a year later by the 1973 oil crisis. **John Sterman** carries the MIT tradition today.`,
        },
        {
          kind: "md",
          md: md`### The roots in one paragraph

**System dynamics** was founded by **Jay Forrester** at MIT in the late 1950s (his book *Industrial Dynamics* appeared in 1961), applying feedback control ideas from engineering to firms and cities. **Donella Meadows**, who worked in his group at MIT and was the lead author of *The Limits to Growth* (1972), wrote the clearest introduction, *Thinking in Systems: A Primer* (published in 2008, after her death in 2001). **John Sterman** at MIT later wrote the standard textbook, *Business Dynamics* (2000). As a former systems engineer, you already know half of this: it is control theory applied to people.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Norbert Wiener and Peter Senge?",
          md: md`**Norbert Wiener** (1894 to 1964) was an American mathematician at MIT. During the **Second World War** (1939 to 1945) he worked on aiming anti-aircraft guns at fast planes, which meant predicting where a target would be and correcting the aim as new information came in. That made him see **feedback** everywhere: in machines, in the nervous system, in society. In 1948 he named the new field **cybernetics**, from the Greek for "steersman", and his book of that name became a surprise best seller.

**Peter Senge** (born 1947) is a lecturer at MIT's management school. His book *The Fifth Discipline* (1990) turned Forrester's technical ideas into plain-language patterns ("archetypes") for managers, and it is the reason words like "reinforcing loop" are heard in boardrooms today.`,
        },
        {
          kind: "md",
          md: md`### 1. Reinforcing loop

- **Statement:** a **reinforcing loop** is a chain of cause and effect in which a change comes back to produce more of the same change, so growth (or decline) accelerates.
- **Origin:** feedback concepts from control engineering and cybernetics (Norbert Wiener, *Cybernetics*, 1948); the term "reinforcing loop" is standard in system dynamics and in Peter Senge's *The Fifth Discipline* (1990). Engineers call it **positive feedback** (positive means same direction, not good).
- **Why it holds:** the output of the loop is an input to its own growth. Interest earns interest; users attract users; distrust produces behaviour that justifies more distrust.
- **Evidence:** solid as a description of structure. Exponential phases are measured everywhere (epidemics before control, compound interest, early adoption of a technology).
- **Limits:** no reinforcing loop runs forever. A balancing loop always appears (market saturation, resources, capacity), giving the S-curve. Peter Senge named this archetype **limits to growth**.
- **Example:** a contractor who delivers late loses trust, gets tighter supervision and more paperwork, which consumes the time he needed to deliver, so he delivers later. A vicious circle is a reinforcing loop running downwards.
- **Say it well:** "This is feeding on itself: each delay is creating the paperwork that causes the next delay."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were James Watt and James Clerk Maxwell?",
          md: md`The **Industrial Revolution** began in Britain in the second half of the 1700s, when machines driven by water and then by steam started to replace muscle in mills and mines. **James Watt** (1736 to 1819), a Scottish instrument maker, greatly improved the steam engine. In 1788 he fitted it with a **centrifugal governor**: two spinning metal balls that fly outwards when the engine runs fast and, through a linkage, close the steam valve. Faster engine, less steam; slower engine, more steam. It was a balancing loop made of iron.

As engines grew, governors sometimes made them "hunt", speeding up and slowing down in cycles. In 1868 **James Clerk Maxwell** (1831 to 1879), the Scottish physicist best known for the equations of electricity and magnetism, wrote a paper explaining mathematically when a governor is stable. It is one of the founding documents of control theory, the subject you studied as an engineer.`,
        },
        {
          kind: "md",
          md: md`### 2. Balancing loop

- **Statement:** a **balancing loop** compares a state with a goal and acts to close the gap, so the system seeks the goal and resists being moved away from it.
- **Origin:** the governor on Watt's steam engine (1788) is the classic engineering case; James Clerk Maxwell analysed governors mathematically in 1868. Engineers call it **negative feedback**.
- **Why it holds:** the corrective action is proportional to the gap, so it shrinks as the gap shrinks. The curve approaches the goal fast at first, then slowly.
- **Evidence:** solid: every thermostat, every cruise control and every budget variance meeting works this way.
- **Limits:** the "goal" may be implicit and not the one written in the strategy. A department may be balancing towards "no complaints from the minister" rather than "projects delivered". Find the real goal by watching what the loop corrects.
- **Example:** a reservoir level falls, the pumping station increases output; your weight rises, you eat less. In an organisation: overtime rises when a deadline looms and falls after it.
- **Say it well:** "The system is correcting towards something; the question is what it is actually correcting towards."`,
        },
        {
          kind: "explain",
          prompt: "Why does a balancing loop move quickly towards its goal at first and then more and more slowly, while a reinforcing loop does the opposite?",
          answer: "In a balancing loop the correction is proportional to the gap, so when the gap is large the push is large, and as the gap shrinks the push shrinks with it. In a reinforcing loop the growth is proportional to the current size, so the bigger it gets, the faster it grows. One loop feeds on the gap, the other on the state itself, and that decides the shape of the curve.",
        },
        {
          kind: "chart",
          chart: "line",
          title: "Three shapes of behaviour (illustrative)",
          xKey: "t",
          xLabel: "Period",
          yLabel: "State of the system",
          series: [
            { key: "reinforcing", label: "Reinforcing loop (+20% per period)" },
            { key: "balancing", label: "Balancing loop, goal 100 (closes 30% of the gap)" },
            { key: "delayed", label: "Same balancing loop, 2-period delay" },
          ],
          data: [
            { t: 0, reinforcing: 10, balancing: 10, delayed: 10 },
            { t: 1, reinforcing: 12, balancing: 37, delayed: 37 },
            { t: 2, reinforcing: 14.4, balancing: 55.9, delayed: 64 },
            { t: 3, reinforcing: 17.3, balancing: 69.1, delayed: 91 },
            { t: 4, reinforcing: 20.7, balancing: 78.4, delayed: 110 },
            { t: 5, reinforcing: 24.9, balancing: 84.9, delayed: 121 },
            { t: 6, reinforcing: 29.9, balancing: 89.4, delayed: 123 },
            { t: 7, reinforcing: 35.8, balancing: 92.6, delayed: 120 },
            { t: 8, reinforcing: 43, balancing: 94.8, delayed: 114 },
            { t: 9, reinforcing: 51.6, balancing: 96.4, delayed: 107 },
            { t: 10, reinforcing: 61.9, balancing: 97.5, delayed: 101 },
            { t: 11, reinforcing: 74.3, balancing: 98.2, delayed: 97 },
            { t: 12, reinforcing: 89.2, balancing: 98.8, delayed: 95 },
          ],
          caption: "Exponential growth starts slowly and then explodes; goal seeking moves fast and then slowly; the same goal seeking with a delay overshoots to about 123 before settling. Recognise the shape and you know the structure.",
        },
        { kind: "equation", formula: "pl07-doubling-time" },
        {
          kind: "md",
          md: md`### 3. Stocks and flows

- **Statement:** a **stock** is whatever accumulates (water, money, staff, a backlog, trust); it changes only through its **inflows** and **outflows**, so it changes gradually even when the flows change suddenly.
- **Origin:** the stock-and-flow notation comes from Forrester's system dynamics; Meadows made the **bathtub** image famous in *Thinking in Systems*.
- **Why it holds:** it is accounting. What is in the tub now equals what was there, plus what came in, minus what went out. Nothing else can change it.
- **Evidence:** solid (it is conservation). What is well documented is how badly people reason about it: Sweeney and Sterman (2000) found that even MIT graduate students often failed simple bathtub questions, for example assuming the stock peaks when the inflow peaks.
- **Limits:** soft stocks (trust, morale, reputation) cannot be measured precisely; the logic still holds, the numbers do not.
- **Example:** the backlog of grid-connection applications grows whenever arrivals exceed processing, however hard the team works. Raising the outflow slightly above the inflow only shrinks it slowly.
- **Say it well:** "As long as more comes in than goes out, the pile grows, whatever we say in the meeting. We have to change one of the two flows."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the Beer Game?",
          md: md`The **Beer Game** is a board game created at MIT's management school in the early 1960s, in Forrester's system dynamics group, and still played in business schools worldwide. Four players form a supply chain for beer: a retailer, a wholesaler, a distributor and a brewery. Each sees only the orders from the player next to them, and goods take several weeks to arrive. Customer demand changes once, by a small step. Almost every group ends up with huge swings: shortages, then mountains of unwanted beer, with each player blaming the others. **John Sterman**, an MIT professor, collected the results of many games and showed in 1989 that the cause is the same in almost every game: players forget the orders they have already placed. Supply-chain managers call the real-world version the **bullwhip effect**.`,
        },
        { kind: "equation", formula: "pl07-stock-flow" },
        { kind: "equation", formula: "pl07-littles-law" },
        {
          kind: "md",
          md: md`### 4. Delays

- **Statement:** a **delay** between action and visible result in a balancing loop makes people overcorrect, so the system overshoots and oscillates.
- **Origin:** Forrester's work on production and distribution (1950s); the **Beer Game**, a supply-chain simulation developed at MIT in the 1960s, made it famous. Sterman (1989, *Management Science*) analysed how players ignore orders already in the pipeline.
- **Why it holds:** you act on the gap you see, but your earlier actions have not arrived yet. You keep pushing, then everything arrives at once and you overshoot. The longer the delay and the stronger the reaction, the bigger the swings.
- **Evidence:** solid: replicated in thousands of classroom and experimental runs; the same pattern (the **bullwhip effect**) is documented in real supply chains.
- **Limits:** if the delay is short relative to how fast you correct, it hardly matters. The fix is not "act faster" but "account for what is already in the pipeline" and correct more gently.
- **Example:** a hot shower with a long pipe: you turn it hotter, nothing happens, you turn it more, then you are scalded. At work: hiring in a panic after a busy quarter, so the new staff arrive when the rush is over.
- **Say it well:** "We have already ordered the fix; it just has not arrived. If we push again now, we will overshoot."`,
        },
        {
          kind: "explain",
          prompt: "In the chart above, the same balancing loop overshoots to about 123 when its information is two periods late. Why does a delay produce overshoot rather than just a slower approach to 100?",
          answer: "The loop corrects the gap it can see, but with a delay that gap is out of date: it still shows a big shortfall when earlier corrections are already on their way. So it keeps pushing hard, and when all those corrections arrive together the state passes the goal. Then the same thing happens in reverse, which is why the curve oscillates before it settles.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Henri Le Chatelier?",
          md: md`**Henri Louis Le Chatelier** (1850 to 1936) was a French chemist and engineer. He worked in the 1880s, when France, defeated by Prussia in the war of 1870 to 1871, was racing Germany to build chemical and industrial power, and chemists were trying to understand why some reactions run fully and others stop halfway. In 1884 he stated his rule: push a chemical equilibrium (add more of a substance, heat it, squeeze it) and it shifts so as to partly undo the push. The German physicist **Karl Ferdinand Braun** stated a related idea in 1887. The principle helped chemists reason about how to make ammonia under high pressure, the basis of the fertiliser industry that later fed much of the world. It matters here because people borrow it for organisations, and you should know where it really comes from.`,
        },
        {
          kind: "md",
          md: md`### 5. Le Chatelier's principle, as a metaphor

- **Statement:** in chemistry, when a system at equilibrium is disturbed (concentration, temperature, pressure), the equilibrium shifts in the direction that partly counteracts the disturbance.
- **Origin:** Henri Louis Le Chatelier, 1884; Karl Ferdinand Braun stated a related principle in 1887, so chemists sometimes say the Le Chatelier and Braun principle.
- **Why it holds (in chemistry):** it follows from thermodynamics for equilibria; it is a qualitative rule of thumb, and chemists know it has exceptions and must be used with care.
- **Evidence:** solid inside its domain. Outside chemistry it is **only a metaphor**. The social science name for the phenomenon is **policy resistance** (Sterman): a system's balancing loops absorb or undo an intervention because the actors are each pursuing their own goals.
- **Limits:** a metaphor proves nothing. Say "like Le Chatelier" as an image, then name the actual balancing loops (who is correcting what, towards which goal).
- **Example:** a ministry sets a strict deadline for approvals; officers respond by asking for "missing documents" to restart the clock. The measured time improves, the real time does not.
- **Say it well:** "The system pushes back, a bit like Le Chatelier in chemistry: let us find who is quietly undoing this and why it makes sense for them."`,
        },
        {
          kind: "md",
          md: md`### The five ideas at a glance

| Idea | Curve or signature | First question to ask |
|---|---|---|
| Reinforcing loop | Slow, then explosive (or collapse) | What feeds on itself here, and what will eventually limit it? |
| Balancing loop | Fast, then levelling towards a goal | What is the real goal this system corrects towards? |
| Stocks and flows | Smooth, lagging change | What accumulates, and what are its inflow and outflow? |
| Delay | Overshoot and oscillation | What is already in the pipeline? |
| Policy resistance (Le Chatelier image) | Intervention absorbed, back to normal | Who is pushing back, and why is that rational for them? |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drills: bathtub arithmetic and naming the loop",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Why the connection queue keeps growing",
          given: md`Illustrative numbers. A unit reviews applications to connect rooftop solar systems. Arrivals: 120 per month. Reviews completed: 100 per month. Backlog today: 200 applications. The director asks: "We are working flat out, why is it getting worse, and what happens if we add one reviewer (+40 per month)?"`,
          steps: [
            { md: md`**Name the stock and the flows.** Stock: the backlog $S$. Inflow: arrivals, 120/month. Outflow: reviews, 100/month. Net flow: $120 - 100 = +20$/month.` },
            { md: md`**Project the stock.** $S_6 = 200 + 6\times20 = 320$ applications after six months. Hard work at 100/month cannot shrink the pile, because the pile only cares about the net flow.` },
            { md: md`**Waiting time (Little's law).** Average wait $W = S/\text{throughput}$. Today $200/100 = 2$ months; in six months $320/100 = 3.2$ months. Applicants feel the stock, not the effort.` },
            { md: md`**The fix.** With one more reviewer the outflow is 140/month and the net flow is $120 - 140 = -20$/month. Clearing 320 takes $320/20 = 16$ months. A small surplus clears a stock slowly: that is the bathtub.` },
            { md: md`**Name the loops.** Balancing: a longer wait leads some applicants to give up or delay (lowers inflow). Reinforcing (vicious): a longer wait triggers follow-up calls, which take reviewers' time, which lowers the outflow, which lengthens the wait. Cut the follow-up calls (a status tracker) and you strengthen the outflow without hiring.` },
          ],
          result: md`The queue grows by 20 a month because inflow exceeds outflow, not because people are lazy; one reviewer reverses it but takes about 16 months to clear the six-month backlog, and a status tracker that stops chasing calls may be cheaper. That sentence, with the numbers, is a systems-thinking answer a director remembers.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: contractor submittals",
          given: md`Illustrative. On a PV project, the contractor sends 60 document submittals a week for review; the consultant clears 50 a week; 90 are waiting today.`,
          steps: [
            { md: md`Net flow $= 60 - 50 = +10$ per week. Stock after 4 weeks: $90 + 4\times10$.` },
            { md: md`$S_4 = 130$ submittals.`, hidden: true, check: { prompt: "Submittals waiting after 4 weeks", answer: 130, unit: "submittals", tolerance: { abs: 0.5 } } },
            { md: md`Average wait at that point, with the outflow at 50 per week: $W = S/\text{throughput}$.` },
            { md: md`$W = 130/50 = 2.6$ weeks.`, hidden: true, check: { prompt: "Average waiting time (weeks)", answer: 2.6, unit: "weeks", tolerance: { abs: 0.05 } } },
            { md: md`Arrivals stay at 60 per week. What outflow clears the 130 within 10 weeks? It must cover the arrivals plus $130/10$ per week.` },
            { md: md`Outflow $= 60 + 13 = 73$ per week.`, hidden: true, check: { prompt: "Required review rate (per week)", answer: 73, unit: "per week", tolerance: { abs: 0.5 } } },
          ],
          result: md`The consultant needs about 46% more review capacity (73 vs 50) for ten weeks, or the contractor must send fewer, better submittals (lower the inflow). Both are valid levers; arguing about effort is not.`,
        },
        {
          kind: "md",
          md: md`### Drill: name the loop (say each answer out loud)

| Situation | Loop | Why |
|---|---|---|
| A popular diwaniya attracts more visitors, which makes it more popular | Reinforcing | Popularity feeds popularity |
| A thermostat in a hot office | Balancing | Corrects towards the set temperature |
| Electricity demand rises, the tariff rises, demand eases | Balancing | Price corrects demand (if prices are allowed to move) |
| Staff leave, the rest are overloaded, more leave | Reinforcing (vicious) | Attrition causes attrition |
| A team cuts quality to meet a deadline, rework grows, the next deadline is tighter | Reinforcing (vicious) | The fix creates the next problem |
| Savings earning interest | Reinforcing | The stock grows its own inflow |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using it at the ministry and in conversation",
      blocks: [
        {
          kind: "md",
          md: md`### Three moves to use this week

1. **In a progress meeting:** when a backlog or delay is discussed, ask for the two flows ("How many come in per week, and how many do we close?"). It moves the discussion from blame to arithmetic.
2. **Before pushing harder:** ask what is already in the pipeline. Instructions sent, staff hired, materials ordered: if they have not arrived, a second push will overshoot.
3. **When a reform is being absorbed:** ask who is correcting it back, and towards what goal. Then change the goal or the information they see, not just the rule.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Blaming people for structure.** If everyone who sits in a role produces the same result, it is the system. Meadows' and Senge's central point.
- **Confusing stock and flow.** "Complaints fell this month" (a flow) does not mean the stock of unresolved complaints fell.
- **Positive means good.** In systems language, positive feedback means reinforcing, and it is often a vicious circle.
- **Overusing the vocabulary.** Saying "reinforcing loop" five times in a meeting sounds like a lecture. Describe the circle in plain words; use the term once, if at all.
- **Treating Le Chatelier as a law of society.** It is an image. Name the real actors and their goals.`,
        },
        {
          kind: "checklist",
          title: "Systems check before you propose a fix",
          items: [
            "What is the stock, and what are its inflow and outflow (with numbers)?",
            "Which loops are reinforcing and which balancing?",
            "What is the real goal each balancing loop corrects towards?",
            "Where are the delays, and what is already in the pipeline?",
            "Who will push back, and why is it rational for them?",
            "What will limit any growth loop?",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a non-engineer friend, in under a minute, why a balancing loop with a delay overshoots, using the hot shower and one example from work.",
          keyPoints: [
            "A balancing loop corrects towards a goal in proportion to the gap it sees.",
            "With a delay, the gap you see is out of date: earlier corrections have not arrived yet.",
            "So you keep correcting, and when everything arrives you overshoot; then you correct back and oscillate.",
            "The remedy is to account for what is already in the pipeline and to correct more gently, not to act faster.",
            "A concrete work example, such as panic hiring after a busy quarter.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl07-l01-p1",
            type: "short",
            prompt: md`Pick one persistent problem you see at work (a backlog, a recurring delay, a reform that did not stick). Write what you would say in a three-minute slot at a meeting with your director: (1) the stock and its two flows, with numbers or labelled estimates; (2) one reinforcing and one balancing loop, in plain words; (3) any delay and what is in the pipeline; (4) one structural fix that changes a flow or a loop, not "work harder"; (5) one natural sentence you would use to open.`,
            rubric: [
              "Names a real stock with its inflow and outflow, and uses numbers or clearly labelled estimates with the bathtub arithmetic correct.",
              "Identifies at least one reinforcing and one balancing loop correctly, described in plain words rather than jargon.",
              "Mentions a delay or pipeline effect, or explicitly checks that there is none.",
              "Proposes a structural fix (change a flow, break a vicious loop, change the information or goal), not more effort or blame.",
              "Opening sentence is natural, short and non-technical, suitable for a director.",
            ],
            modelAnswer: md`**Opening:** "The connection queue is not a performance problem, it is an arithmetic problem, and I think we can fix it without a big hiring round."

**Stock and flows (estimates):** about 200 applications waiting; roughly 120 arrive a month and we finish about 100. So the queue grows by about 20 a month, and the average wait is already about two months.

**Loops:** the longer people wait, the more they call to chase, and those calls take reviewer time, so we finish fewer and the wait grows further: it feeds on itself. There is a brake: when waits are long, some applicants delay, but we should not rely on putting people off.

**Delay:** the two reviewers we asked for in the summer have not started; when they do, the net flow turns negative. If we also hire temporary staff now, we will have too many people in six months.

**Fix:** a public status page and a single weekly update for each applicant, so the chasing calls stop (that raises our real outflow), plus a checklist that rejects incomplete files on day one (lowers rework). Then the pending reviewers clear the backlog in about a year.`,
            explanation: md`A good answer turns a complaint into a stock with flows, finds the loop that makes it worse, notices what is already in the pipeline, and proposes a structural lever.`,
            concepts: ["pl07.stocks-flows", "pl07.reinforcing-loop", "pl07.balancing-loop", "pl07.delays"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl07-r1", "pl07-r3"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl07-l01-q1",
      type: "mcq",
      prompt: "Which of these is a balancing loop?",
      options: [
        "A video gets shared more because it has already been shared a lot",
        "An air conditioner switches on when the room is warmer than the set point",
        "Savings that earn compound interest",
        "Staff leave, the rest are overloaded, more leave",
      ],
      answer: 1,
      explanation: md`The air conditioner corrects towards a goal (the set point), in proportion to the gap. The other three feed on themselves: reinforcing loops.`,
      concepts: ["pl07.balancing-loop", "pl07.reinforcing-loop"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl07-l01-q2",
      type: "numeric",
      prompt: md`Electricity demand in a region grows at 7% a year (a reinforcing pattern). Using the exact formula $t_d = \ln 2/\ln(1+r)$, how many years does it take to double?`,
      answer: 10.24,
      tolerance: { abs: 0.1 },
      unit: "years",
      explanation: md`$t_d = 0.693/\ln 1.07 = 0.693/0.0677 \approx 10.2$ years. The rule of 70 gives $70/7 = 10$ years, close enough to say out loud.`,
      concepts: ["pl07.reinforcing-loop"],
      difficulty: 1,
    },
    {
      id: "pl07-l01-q3",
      type: "numeric",
      prompt: md`A complaints backlog is 300. Each week 80 new complaints arrive and 95 are closed. How many are waiting after 8 weeks?`,
      answer: 180,
      tolerance: { abs: 0.5 },
      unit: "complaints",
      explanation: md`Net flow $= 80 - 95 = -15$ per week. $S_8 = 300 - 8\times15 = 180$. The stock only responds to the net flow.`,
      concepts: ["pl07.stocks-flows"],
      difficulty: 1,
    },
    {
      id: "pl07-l01-q4",
      type: "multi",
      prompt: "Which of these are stocks rather than flows? (Select all that apply.)",
      options: ["Water in a reservoir", "Monthly hiring", "Number of staff in a department", "A team's reputation", "Electricity consumed per hour", "Unresolved contractor claims"],
      answer: [0, 2, 3, 5],
      explanation: md`Stocks are accumulations you could count at an instant (water, staff, reputation, open claims). Hiring per month and consumption per hour are rates: flows.`,
      concepts: ["pl07.stocks-flows"],
      difficulty: 1,
    },
    {
      id: "pl07-l01-q5",
      type: "decision",
      prompt: md`Two months ago the department asked for six extra engineers to clear a design backlog; they start next month. The backlog is still high and your director wants to hire six more temporary staff now. What do you say?`,
      options: [
        { text: "Support the temporary hiring: the backlog is still high, so more capacity is needed.", score: 0.2, feedback: "You are acting on a gap that does not yet include the six who are already coming. Classic delay overshoot." },
        { text: "Point out that six engineers are already in the pipeline, estimate the backlog once they start, and propose deciding on temporary staff after one month of data.", score: 1, feedback: "You account for what is already in the pipeline and correct gently. This is the Beer Game lesson in one sentence." },
        { text: "Say nothing; the director has decided.", score: 0, feedback: "You saw the overshoot coming and stayed silent. A short, respectful question with a number is expected of you." },
      ],
      explanation: md`Delays in a balancing loop cause overcorrection. The fix is to count the supply line (orders placed, staff hired) before acting again.`,
      concepts: ["pl07.delays"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl07-l01-q6",
      type: "mcq",
      prompt: "What is the honest status of Le Chatelier's principle when you use it about organisations?",
      options: [
        "A proven law of social systems",
        "A chemistry principle used only as a metaphor; the real mechanism is balancing loops and policy resistance",
        "A discredited idea in chemistry as well",
        "A principle of economics stated by Le Chatelier in 1884",
      ],
      answer: 1,
      explanation: md`Le Chatelier (1884) described chemical equilibria. Applied to organisations it is an image; the explanation is the actors' own balancing loops (Sterman calls it policy resistance).`,
      concepts: ["pl07.le-chatelier"],
      difficulty: 1,
    },
    {
      id: "pl07-l01-q7",
      type: "order",
      prompt: "Order the steps of a quick systems analysis of a persistent problem.",
      items: [
        "Describe the behaviour over time (the curve)",
        "Identify the stocks and their flows",
        "Draw the reinforcing and balancing loops",
        "Find the delays and what is in the pipeline",
        "Choose a structural lever and predict the side effects",
      ],
      explanation: md`Start with what you observe over time, then the accounting (stocks and flows), then the loops that drive it, then the delays, then the intervention.`,
      concepts: ["pl07.stocks-flows", "pl07.reinforcing-loop", "pl07.delays"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl07-l01-f1", front: "Reinforcing loop: one sentence", back: "A change feeds back to produce more of the same change, so growth or decline accelerates (vicious or virtuous circle).", concepts: ["pl07.reinforcing-loop"] },
    { id: "pl07-l01-f2", front: "Balancing loop: one sentence", back: "Compares a state with a goal and acts to close the gap: goal seeking and resistance to change.", concepts: ["pl07.balancing-loop"] },
    { id: "pl07-l01-f3", front: "Positive feedback means...", back: "Reinforcing (same direction), not good. Many positive feedback loops are vicious circles.", concepts: ["pl07.reinforcing-loop"] },
    { id: "pl07-l01-f4", front: "Bathtub rule", back: "A stock changes only through its inflow minus its outflow. If more comes in than goes out, it grows, however hard anyone works.", concepts: ["pl07.stocks-flows"] },
    { id: "pl07-l01-f5", front: "Little's law", back: md`Average waiting time = stock / throughput, $W = L/\lambda$ (John Little, 1961). 200 waiting, 100 done a month: 2 months.`, concepts: ["pl07.stocks-flows"] },
    { id: "pl07-l01-f6", front: "Rule of 70", back: md`Doubling time $\approx 70/r$ with $r$ in % per period. 7% a year doubles in about 10 years.`, concepts: ["pl07.reinforcing-loop"] },
    { id: "pl07-l01-f7", front: "Why does a delay cause overshoot?", back: "You correct the gap you see, but earlier corrections have not arrived; you over-push, then everything lands at once.", concepts: ["pl07.delays"] },
    { id: "pl07-l01-f8", front: "The Beer Game", back: "MIT supply-chain simulation (1960s). Players ignore orders already in the pipeline and produce large oscillations (Sterman, 1989).", concepts: ["pl07.delays"] },
    { id: "pl07-l01-f9", front: "Le Chatelier's principle in chemistry (1884): what does it say?", back: "A system at equilibrium, when disturbed, shifts so as to partly counteract the disturbance.", concepts: ["pl07.le-chatelier"] },
    { id: "pl07-l01-f10", front: "Limits to growth (archetype)", back: "Every reinforcing loop eventually meets a balancing loop (saturation, capacity), giving an S-curve.", concepts: ["pl07.reinforcing-loop", "pl07.balancing-loop"] },
    { id: "pl07-l01-f11", front: "Say it well: backlog", back: "\"As long as more comes in than goes out, the pile grows. We have to change one of the two flows.\"", concepts: ["pl07.stocks-flows"] },
    { id: "pl07-l01-f12", front: "Le Chatelier's principle applied to an organisation: law or metaphor?", back: "Only a metaphor. The real mechanism is the actors' own balancing loops undoing the change (Sterman calls it policy resistance).", concepts: ["pl07.le-chatelier"] },
    { id: "pl07-l01-f13", front: "Why does a stock (a backlog, a reservoir) change slowly even when its flows change suddenly?", back: "Because a stock only accumulates the net flow over time: it is accounting, so it lags behind and acts as a buffer and a memory.", concepts: ["pl07.stocks-flows"] },
    { id: "pl07-l01-f14", front: "At the ministry: where would a delay in a balancing loop make you overshoot?", back: "For example, panic hiring after a busy quarter: staff already approved have not started, so a second round arrives when the rush is over. Count the pipeline first.", concepts: ["pl07.delays"] },
  ],
};

export default lesson;
