import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl07-l03",
  title: "Networks and teams: network effects, Metcalfe, Conway and Brooks",
  summary:
    "Four ideas about connections: network effects (a product is worth more as more people use it), Metcalfe's law and its critics (value as n squared or less), Conway's law (systems copy the communication structure of the organisation that builds them) and Brooks's law (adding people to a late project makes it later), all resting on one formula: n(n-1)/2 pairs.",
  minutes: 40,
  objectives: [
    "You can state network effects, Metcalfe's law, Conway's law and Brooks's law with their origins, evidence and limits.",
    "You can compute the number of pairwise links in a group and explain why it grows much faster than the group.",
    "You can say honestly why Metcalfe's n squared overstates the value of most networks.",
    "You can use Conway's and Brooks's laws to question an organisation chart or a plan to add staff to a late project.",
  ],
  concepts: [
    { id: "pl07.network-effects", name: "Network effects", description: "The value of a product or network to each user rises with the number of other users (direct), or with users on another side (indirect, two-sided); they can also turn negative through congestion.", competency: "pl-systems", related: ["pl07.metcalfes-law", "pl07.reinforcing-loop"] },
    { id: "pl07.metcalfes-law", name: "Metcalfe's law", description: "The value of a network grows with the number of possible connections, n(n-1)/2, roughly n squared; critics argue n log n or less for real networks because most links are worth little.", competency: "pl-systems", related: ["pl07.network-effects", "pl07.brooks-law"] },
    { id: "pl07.conways-law", name: "Conway's law", description: "Organisations that design systems produce designs that copy their own communication structures (Melvin Conway, 1968).", competency: "pl-systems", related: ["pl07.brooks-law", "pl07.emergence"] },
    { id: "pl07.brooks-law", name: "Brooks's law", description: "Adding people to a late software project makes it later, because of ramp-up time, communication overhead and work that cannot be split (Fred Brooks, 1975).", competency: "pl-systems", related: ["pl07.metcalfes-law", "pl07.conways-law", "pl07.delays"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The arithmetic of connections",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will hear "network effects" in every startup pitch and "let us add more people" in every late project. Both rest on the same arithmetic of pairs, and both are misused. Knowing these four laws lets you ask the right question politely: "Is this really a network effect?" or "Will more people make us faster at this stage?" They also explain why the system you get from a ministry project often looks exactly like the ministry's organisation chart.`,
        },
        { kind: "equation", formula: "pl07-pairs" },
        {
          kind: "chart",
          chart: "line",
          title: "Group size vs number of pairwise links",
          xKey: "n",
          xLabel: "Number of people (or users)",
          yLabel: "Links",
          series: [
            { key: "pairs", label: "Possible pairs n(n-1)/2 (Metcalfe, Brooks)" },
            { key: "nlogn", label: "n ln n (Briscoe, Odlyzko and Tilly)" },
          ],
          data: [
            { n: 2, pairs: 1, nlogn: 1.4 },
            { n: 5, pairs: 10, nlogn: 8 },
            { n: 10, pairs: 45, nlogn: 23 },
            { n: 15, pairs: 105, nlogn: 40.6 },
            { n: 20, pairs: 190, nlogn: 59.9 },
            { n: 30, pairs: 435, nlogn: 102 },
            { n: 40, pairs: 780, nlogn: 147.6 },
            { n: 50, pairs: 1225, nlogn: 195.6 },
          ],
          caption: "Pairs grow roughly as the square of the group. That is good news for a network's potential value and bad news for a team's coordination cost.",
        },
        {
          kind: "md",
          md: md`### 1. Network effects

- **Statement:** a product has **network effects** when each user gets more value as more people use it.
- **Origin:** AT&T's president Theodore Vail argued in the company's 1908 annual report that a telephone's value grows with the number of people it can reach. Economists formalised **network externalities** in the 1980s (Katz and Shapiro, *American Economic Review*, 1985).
- **Why it holds:** each new user adds possible connections for everyone already there. **Direct** effects: phones, messaging. **Indirect** or **two-sided** effects: more buyers attract more sellers and the reverse (marketplaces, app stores).
- **Evidence:** solid for communication networks and platforms; it explains why such markets often tip towards one or two winners.
- **Limits:** many products claimed to have network effects do not (a better product is not a network). Effects can saturate or turn negative (congestion, spam, too many irrelevant members). Users who use several networks at once (**multi-homing**) weaken them.
- **Example:** WhatsApp in Kuwait: you use it because everyone you know uses it, not because it is technically the best.
- **Say it well:** "Does each new user make it better for the existing ones? If not, it is a good product, not a network effect."

### 2. Metcalfe's law

- **Statement:** the value of a network is proportional to the square of the number of its users.
- **Origin:** Robert Metcalfe, co-inventor of Ethernet and founder of 3Com, around 1980, to argue that networks become worth their cost once they pass a critical size. George Gilder named it "Metcalfe's law" in 1993.
- **Why it holds (in theory):** $n$ users can form $n(n-1)/2$ pairs; if every pair is worth the same, value grows as about $n^2$.
- **Evidence:** contested. Briscoe, Odlyzko and Tilly ("Metcalfe's Law is Wrong", *IEEE Spectrum*, 2006) argued that most links are worth little and proposed growth closer to $n \log n$. Metcalfe (2013) fitted Facebook's revenue to an $n^2$ curve, but a fit to one company is weak evidence.
- **Limits:** treat it as an upper bound on potential, not a valuation method. Real value depends on how many useful connections each person actually has.
- **Example:** a professional community of 1,000 has about 500,000 possible pairs, but each member may have a few dozen useful contacts in it.
- **Say it well:** "Metcalfe's law is the ceiling, not the forecast: value depends on how many of those connections people actually use."`,
        },
        { kind: "equation", formula: "pl07-network-value" },
        { kind: "xref", to: "sh01-l01", note: "Network value under Metcalfe, Odlyzko-Tilly and bounded-ties models, worked through for a builder community." },
        {
          kind: "md",
          md: md`### 3. Conway's law

- **Statement:** any organisation that designs a system will produce a design whose structure copies the organisation's communication structure.
- **Origin:** Melvin Conway, "How Do Committees Invent?", *Datamation*, April 1968 (the *Harvard Business Review* had turned it down). Fred Brooks named it "Conway's law" in *The Mythical Man-Month* (1975).
- **Why it holds:** two parts of a system can only fit well if the people designing them talk. Where teams are separate, interfaces appear; where they talk constantly, the parts merge.
- **Evidence:** reasonably solid. Studies of software (MacCormack, Rusnak and Baldwin, *Research Policy*, 2012, the "mirroring hypothesis") found that loosely coupled organisations such as open-source projects tend to produce more modular code. A Microsoft study by Nagappan, Murphy and Basili (2008) found that organisational structure predicted failure-proneness in Windows Vista components better than many code metrics.
- **Limits:** it is a tendency, not destiny. Strong architecture and deliberate cross-team interfaces can counter it, and some teams reorganise on purpose to match the system they want (sometimes called the "inverse Conway manoeuvre").
- **Example:** if a PV plant and its grid connection are handled by different sectors that rarely meet, expect the problems to sit exactly at the interface: protection settings, metering, the substation boundary.
- **Say it well:** "The problems are at the boundary between our two teams; that usually means the teams need to talk more, not that the engineers are bad."

### 4. Brooks's law

- **Statement:** adding manpower to a late software project makes it later.
- **Origin:** Fred Brooks, who managed IBM's OS/360 operating system, in *The Mythical Man-Month* (1975). His image: bearing a child takes nine months, however many women are assigned.
- **Why it holds:** three mechanisms. **Ramp-up:** newcomers produce little at first and take experienced people's time to train. **Communication:** links grow as $n(n-1)/2$, so coordination eats into everyone's time. **Indivisibility:** some tasks cannot be split.
- **Evidence:** mixed. Brooks himself, in the 1995 anniversary edition, called it an "outrageous oversimplification" that still captures the main point. Simulation studies of software projects (Abdel-Hamid and Madnick, 1991) found that adding staff late reliably raises cost, but makes the project later only under some conditions.
- **Limits:** adding people early, to work that can be partitioned, and with low training cost can help. It is about late projects and tightly coupled work.
- **Example:** a design team six weeks from a deadline asks for four extra engineers; by the time they are productive, the deadline has passed.
- **Say it well:** "At this stage, extra people will slow the current team down while they learn. Can we cut scope or extend the date instead?"`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Drills: counting links and testing Brooks's law",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Will four more engineers help?",
          given: md`Illustrative model. A team of 6 has work remaining. Each person loses 3% of their time per colleague to coordination, so productivity per person is $1 - 0.03(n-1)$. Four newcomers would produce nothing for their first 4 weeks and would each take 0.25 of a veteran's week per week in training. Compare two cases: 60 and 25 person-weeks of effective work remaining.`,
          steps: [
            { md: md`**Links:** with 6 people, $6\times5/2 = 15$ pairs; with 10, $10\times9/2 = 45$ pairs. The team grows by 67%, the links triple.` },
            { md: md`**Team output per week:** 6 people: $6\times(1-0.15) = 5.1$; 10 people once productive: $10\times(1-0.27) = 7.3$. During training: $5.1 - 4\times0.25 = 4.1$.` },
            { md: md`**Case A, 60 remaining.** Keep 6: $60/5.1 \approx 11.8$ weeks. Add 4: first 4 weeks give $4\times4.1 = 16.4$; the remaining $43.6/7.3 \approx 6.0$ weeks; total **about 10.0 weeks**. Adding people helps a little.` },
            { md: md`**Case B, 25 remaining.** Keep 6: $25/5.1 \approx 4.9$ weeks. Add 4: 4 weeks give 16.4; remaining $8.6/7.3 \approx 1.2$ weeks; total **about 5.2 weeks**. Adding people makes it later.` },
          ],
          result: md`With lots of work left, extra people can pay off despite the overhead; close to the end, they cannot, which is exactly Brooks's case of the late project. The numbers are a toy model, but the shape is general: the less work remains, the less time there is to recover the training cost.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: committees and networks",
          given: md`Use $L = n(n-1)/2$.`,
          steps: [
            { md: md`A steering committee grows from 8 to 12 members. Links before: $8\times7/2 = 28$. Links after: $12\times11/2$.` },
            { md: md`$L = 66$ links.`, hidden: true, check: { prompt: "Links with 12 members", answer: 66, unit: "links", tolerance: { abs: 0.5 } } },
            { md: md`A community has 100 members. How many possible pairs?` },
            { md: md`$100\times99/2 = 4{,}950$ pairs.`, hidden: true, check: { prompt: "Possible pairs with 100 members", answer: 4950, unit: "pairs", tolerance: { abs: 0.5 } } },
          ],
          result: md`A committee 50% larger has more than twice as many relationships to manage, which is one reason large committees decide slowly. A community of 100 has nearly 5,000 potential pairs, but most will never talk: Metcalfe's ceiling, not reality.`,
        },
        {
          kind: "md",
          md: md`### Drill: real network effect or not?

| Claim | Network effect? | Why |
|---|---|---|
| A messaging app | Yes, direct | Each user can reach more people |
| A marketplace for solar installers and homeowners | Yes, indirect (two-sided) | More installers attract homeowners and the reverse |
| A better project-management tool for one team | No | Value does not depend on other users |
| A professional event series | Weak, partly | Bigger audience attracts speakers and sponsors, but crowding lowers quality |
| A shared standard such as a connector type | Yes | Compatibility rises with adoption |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Organisation charts, late projects and pitches",
      blocks: [
        {
          kind: "md",
          md: md`### Where these laws show up for you

- **Ministry projects:** draw the communication lines between the sectors, consultants and contractors involved. Conway predicts where the integration problems will be: at boundaries with weak communication. Put a named interface owner there.
- **Late projects:** before agreeing to add staff, ask how much work remains, how long newcomers take to become useful, and whether the work can be split. Often the better levers are scope and date.
- **Investor and startup conversations:** when someone claims network effects, ask "What does user 1,001 add for user 1?" When someone values a network with Metcalfe's law, say it is an upper bound.
- **Meetings:** a meeting of 12 has 66 pairs. If decisions are slow, the fix may be fewer people in the room and a written pre-read.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Calling every growth story a network effect.** Word of mouth and brand are not network effects unless users' value depends on each other.
- **Valuing with $n^2$.** It overstates large networks badly; investors who know the critique will discount you.
- **Reorganising without Conway.** Changing the org chart will change the systems it produces, sometimes for the worse.
- **Quoting Brooks's law as absolute.** Early, divisible work can absorb new people. Say "late and tightly coupled".
- **Adding people to a meeting to be inclusive.** Each person added raises coordination cost for everyone; include people through a pre-read and a short consultation instead.`,
        },
        {
          kind: "ask",
          title: "Questions to ask in a meeting",
          items: [
            "Which two teams have to talk for this interface to work, and how often do they actually meet?",
            "How long will new staff take to become productive, and who trains them?",
            "Can the remaining work actually be split between more people?",
            "What does each additional user add for existing users?",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague in under a minute why Metcalfe's law and Brooks's law are two sides of the same formula.",
          keyPoints: [
            "Both count pairwise links: n people or users form n(n-1)/2 pairs, which grows roughly as n squared.",
            "In a network, links are potential value, so value can grow faster than the number of users (Metcalfe).",
            "In a team, links are coordination cost, so cost grows faster than the number of people (Brooks).",
            "In both cases, the real effect is smaller than n squared because most pairs never matter much.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl07-l03-p1",
            type: "short",
            prompt: md`Your director says: "The substation and PV plant packages are three months late. Let us add five engineers from another department." Write what you would say (about one minute spoken), using Brooks's law and Conway's law, with at least one number, and ending with an alternative proposal.`,
            rubric: [
              "Acknowledges the director's goal (recover the delay) before raising concerns.",
              "Applies Brooks's law correctly: ramp-up time, training load on current staff, and communication overhead, with an approximate number (for example pairs or weeks to productivity).",
              "Applies Conway's law: asks whether the delay sits at an interface between teams and proposes improving communication there.",
              "Offers concrete alternatives (scope, sequencing, a named interface owner, targeted specialist help) rather than a flat refusal.",
              "Sounds natural and respectful to a senior person; no lecturing or jargon overload.",
            ],
            modelAnswer: md`"I agree we need to recover the time. My worry with five new engineers now is that they will need three or four weeks to learn the packages, and the people who would train them are the same people doing the critical work. We would also go from about eight people coordinating to thirteen, which is roughly 28 relationships to 78, so meetings slow down too.

Looking at where the delay sits, most of it is at the interface between the substation and the plant: protection settings and the metering boundary, where our two teams and the two contractors rarely sit together. That is where I would act.

So my proposal: one named interface owner with a weekly joint session between both teams and both contractors, and if we need extra people, one or two specialists in protection who can be useful from day one, not five generalists. I can bring a revised schedule with that by Thursday."`,
            explanation: md`Strong answers use the arithmetic gently, locate the delay at an interface, and replace "more people" with targeted levers.`,
            concepts: ["pl07.brooks-law", "pl07.conways-law", "pl07.metcalfes-law"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl07-r5", "pl07-r6", "pl07-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl07-l03-q1",
      type: "numeric",
      prompt: md`A project team grows from 5 to 9 people. By how many does the number of pairwise communication links increase?`,
      answer: 26,
      tolerance: { abs: 0.5 },
      unit: "links",
      explanation: md`$5\times4/2 = 10$; $9\times8/2 = 36$; increase $= 26$. The team grows by 80%, the links by 260%.`,
      concepts: ["pl07.brooks-law", "pl07.metcalfes-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl07-l03-q2",
      type: "mcq",
      prompt: "Which is the strongest criticism of Metcalfe's law?",
      options: [
        "Networks have no value",
        "Most possible links are worth little, so real value grows more slowly than n squared (perhaps n log n)",
        "Metcalfe never worked on networks",
        "Value grows faster than n squared",
      ],
      answer: 1,
      explanation: md`Briscoe, Odlyzko and Tilly (2006) argued that link values are very unequal, so the sum grows closer to $n \log n$. Use $n^2$ as a ceiling.`,
      concepts: ["pl07.metcalfes-law"],
      difficulty: 1,
    },
    {
      id: "pl07-l03-q3",
      type: "multi",
      prompt: "Which mechanisms did Brooks give for why adding people to a late project makes it later? (Select all that apply.)",
      options: ["Newcomers need time to become productive", "Training them takes experienced people's time", "Communication overhead grows with team size", "Some tasks cannot be divided", "Larger teams always have lower morale"],
      answer: [0, 1, 2, 3],
      explanation: md`Ramp-up, training load, communication overhead and indivisible tasks. Morale is not one of Brooks's mechanisms.`,
      concepts: ["pl07.brooks-law"],
      difficulty: 1,
    },
    {
      id: "pl07-l03-q4",
      type: "decision",
      prompt: md`A founder tells you his solar-cleaning booking app "has strong network effects". Each household books cleaners for its own roof. What is the best reply?`,
      options: [
        { text: "Agree: more users means more value.", score: 0.1, feedback: "More users means more revenue, not more value per user. That is not a network effect." },
        { text: "Ask what one more household adds for existing households; suggest the real effect may be two-sided only if more households attract more and better cleaners nearby, which shortens waiting times.", score: 1, feedback: "Precise and useful: you test for a direct effect, find none, and identify the possible indirect (two-sided, local) effect." },
        { text: "Say network effects are a myth.", score: 0.2, feedback: "Too broad. They are real for many products; the question is whether this one has them." },
      ],
      explanation: md`A network effect exists only if users' value depends on other users. Marketplaces can have local two-sided effects; single-user tools do not.`,
      concepts: ["pl07.network-effects"],
      difficulty: 2,
    },
    {
      id: "pl07-l03-q5",
      type: "mcq",
      prompt: "Conway's law predicts that in a project run by three separate departments that rarely communicate, the system will:",
      options: [
        "Be perfectly integrated because each department is expert",
        "Tend to split into three parts, with problems at the interfaces between them",
        "Be built faster",
        "Have no interfaces",
      ],
      answer: 1,
      explanation: md`Designs mirror communication structures (Conway, 1968). Weak communication between departments becomes weak interfaces in the system.`,
      concepts: ["pl07.conways-law"],
      difficulty: 1,
    },
    {
      id: "pl07-l03-q6",
      type: "order",
      prompt: "Order these events in time.",
      items: [
        "Vail's AT&T annual report on the value of connections (1908)",
        "Conway's \"How Do Committees Invent?\" (1968)",
        "Brooks's The Mythical Man-Month (1975)",
        "Gilder names \"Metcalfe's law\" (1993)",
        "Briscoe, Odlyzko and Tilly: \"Metcalfe's Law is Wrong\" (2006)",
      ],
      explanation: md`1908, 1968, 1975, 1993, 2006. Knowing the dates helps you attribute each idea correctly in conversation.`,
      concepts: ["pl07.network-effects", "pl07.conways-law", "pl07.brooks-law", "pl07.metcalfes-law"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl07-l03-f1", front: "Pairwise links in a group of n", back: md`$L = n(n-1)/2$. 6 people: 15; 10 people: 45; 12 people: 66.`, concepts: ["pl07.metcalfes-law", "pl07.brooks-law"] },
    { id: "pl07-l03-f2", front: "Network effect: the test question", back: "What does one more user add for the existing users? If nothing, it is not a network effect.", concepts: ["pl07.network-effects"] },
    { id: "pl07-l03-f3", front: "Direct vs indirect network effects", back: "Direct: users benefit from more users of the same kind (phones). Indirect or two-sided: more of one side attracts the other (buyers and sellers).", concepts: ["pl07.network-effects"] },
    { id: "pl07-l03-f4", front: "Metcalfe's law", back: md`Network value $\propto n^2$. Robert Metcalfe, about 1980; named by George Gilder, 1993.`, concepts: ["pl07.metcalfes-law"] },
    { id: "pl07-l03-f5", front: "The critique of Metcalfe", back: md`Briscoe, Odlyzko and Tilly (2006): most links are worth little; value grows closer to $n \log n$. Treat $n^2$ as a ceiling.`, concepts: ["pl07.metcalfes-law"] },
    { id: "pl07-l03-f6", front: "Conway's law", back: "Systems copy the communication structure of the organisation that designs them. Melvin Conway, Datamation, 1968.", concepts: ["pl07.conways-law"] },
    { id: "pl07-l03-f7", front: "Brooks's law", back: "Adding people to a late software project makes it later. Fred Brooks, The Mythical Man-Month, 1975 (from IBM OS/360).", concepts: ["pl07.brooks-law"] },
    { id: "pl07-l03-f8", front: "Brooks's three mechanisms", back: "Ramp-up and training, communication overhead, indivisible tasks.", concepts: ["pl07.brooks-law"] },
    { id: "pl07-l03-f9", front: "When Brooks's law does not apply", back: "Early in a project, with divisible work and fast onboarding. Brooks himself called it an \"outrageous oversimplification\" (1995).", concepts: ["pl07.brooks-law"] },
    { id: "pl07-l03-f10", front: "Say it well: Metcalfe", back: "\"Metcalfe's law is the ceiling, not the forecast: value depends on how many of those connections people actually use.\"", concepts: ["pl07.metcalfes-law"] },
  ],
};

export default lesson;
