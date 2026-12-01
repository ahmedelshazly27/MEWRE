import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl15-l02",
  title: "Energy, heat and entropy: why time has a direction",
  summary:
    "Why coffee cools and never warms itself: energy is conserved (first law) but spreads out (second law). Carnot's limit on every heat engine and what it means for Kuwait's power plants and air conditioners, Boltzmann's counting picture of entropy, and Eddington's arrow of time.",
  minutes: 30,
  takeaway:
    "Energy is never created or destroyed, but it always spreads out: entropy rises, which caps every engine's efficiency and is the only law of physics that tells the past from the future.",
  apply:
    "This week, check the label or datasheet of one air conditioner at home or at work and find its efficiency rating (COP, EER or SEER). Work out how many kilowatts of heat it dumps outside for each kilowatt of electricity, and explain to one person why the outdoor unit blows hot air.",
  objectives: [
    "You can state the first and second laws of thermodynamics in plain words and say who found them and when.",
    "You can compute the Carnot efficiency limit and explain why hot Kuwaiti summers lower power plant efficiency.",
    "You can explain entropy as counting arrangements (Boltzmann) and why it almost never decreases.",
    "You can explain the arrow of time, and why fridges, air conditioners and living things do not break the second law.",
  ],
  concepts: [
    { id: "pl15.energy-conservation", name: "First law of thermodynamics (conservation of energy)", description: "Energy is never created or destroyed, only converted from one form to another; heat is one form of energy (Mayer, Joule, Helmholtz, 1840s).", competency: "pl-science", related: ["pl15.second-law", "pl15.mass-energy"] },
    { id: "pl15.second-law", name: "Second law of thermodynamics (entropy)", description: "In an isolated system entropy never decreases; heat flows by itself only from hot to cold (Clausius 1850, entropy named 1865).", competency: "pl-science", related: ["pl15.energy-conservation", "pl15.carnot-limit", "pl15.boltzmann-entropy", "pl15.arrow-of-time"] },
    { id: "pl15.carnot-limit", name: "Carnot limit", description: "No heat engine working between a hot source at Th and a cold sink at Tc (in kelvin) can exceed efficiency 1 − Tc/Th (Sadi Carnot, 1824).", competency: "pl-science", related: ["pl15.second-law", "m00.fuel-mix-heat-rate"] },
    { id: "pl15.boltzmann-entropy", name: "Statistical entropy (Boltzmann)", description: "Entropy measures how many microscopic arrangements match what we see: S = k ln W. Disordered states win because there are overwhelmingly more of them (Boltzmann, 1877).", competency: "pl-science", related: ["pl15.second-law"] },
    { id: "pl15.arrow-of-time", name: "The arrow of time", description: "The laws of motion run equally well backwards; the direction of time we experience comes from entropy rising from a very low-entropy past (term coined by Arthur Eddington, 1927).", competency: "pl-science", related: ["pl15.second-law", "pl15.big-bang"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Energy is kept, but it spreads",
      blocks: [
        {
          kind: "md",
          md: md`### The puzzle

Pour a cup of hot coffee and leave it on the desk. It cools to room temperature. **Why does a cold cup never get hotter on its own, by taking heat from the cooler room?** No law of motion forbids it: every molecular collision could run backwards. Energy would be conserved either way. Yet nobody has ever seen it.

And a second puzzle, closer to your job: a modern gas power plant burns fuel at well over 1,000 °C. Why does even the best one turn only about 60 % of the fuel's energy into electricity? Is the rest just bad engineering?

The two puzzles have one answer, and it is the law that the British astronomer Arthur Eddington said holds "the supreme position among the laws of Nature".`,
        },
        {
          kind: "timeline",
          title: "From steam engines to the arrow of time",
          events: [
            { year: 1712, label: "Newcomen's steam engine pumps mines", detail: "Burns a lot of coal for little work." },
            { year: 1824, label: "Carnot: the limit on any heat engine" },
            { year: 1845, label: "Joule: work and heat are the same currency" },
            { year: 1850, label: "Clausius states the second law" },
            { year: 1865, label: "Clausius names entropy" },
            { year: 1877, label: "Boltzmann: entropy counts arrangements" },
            { year: 1927, label: "Eddington names the arrow of time" },
          ],
          caption: "Thermodynamics began as engineering (how to get more work from coal) and ended as a theory of why time has a direction.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Sadi Carnot, and why did steam matter?",
          md: md`From the 1700s, Britain's **Industrial Revolution** ran on coal and steam engines: pumping water from mines, then driving mills, ships and railways. Engineers improved engines by trial and error, with no theory of how good an engine could be. **Sadi Carnot** (1796 to 1832) was a young French military engineer, son of a minister of Napoleon. In 1824, nine years after France's final defeat at Waterloo, he published a short book, *Reflections on the Motive Power of Fire*, arguing that Britain's power rested on steam and asking what limits an engine's work. His answer, the Carnot limit, depended only on temperatures. Almost nobody read it; he died of cholera at 36. The idea was rescued in the 1830s and 1840s and became the foundation of thermodynamics.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the first law, energy is conserved

**Statement:** energy cannot be created or destroyed; it only changes form (motion, heat, chemical, electrical, light). In the 1840s three people reached it independently: the German doctor **Julius Robert Mayer** (1842), the English brewer and amateur scientist **James Prescott Joule**, who showed with a falling weight turning a paddle wheel in water that a fixed amount of work always produces the same amount of heat (about 4.2 joules per calorie), and the German physician and physicist **Hermann von Helmholtz** (1847), who stated it as a general law.

**What it rules out:** a machine that produces energy from nothing (a **perpetual motion machine of the first kind**).

**What it does not say:** which way things go. Energy would be conserved just as well if the coffee warmed up. For direction we need the second law.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the second law, entropy never decreases

**Statement (Clausius, 1850, in plain words):** heat flows by itself only from hotter to colder. In 1865 the German physicist **Rudolf Clausius** defined a quantity he named **entropy** (from the Greek for "transformation") and summed up both laws: "The energy of the universe is constant. The entropy of the universe tends to a maximum."

**Consequence for engines (Carnot):** to get work from heat you must let heat flow from a hot source to a cold sink, and some heat must always be dumped into the sink. The best possible efficiency depends only on the two absolute temperatures (in kelvin, which is degrees Celsius plus 273.15):`,
        },
        { kind: "equation", formula: "pl15-carnot" },
        {
          kind: "md",
          md: md`A steam turbine with steam at 565 °C (838 K) and a condenser at 45 °C (318 K) can never exceed $1 - 318/838 = 62$ %. Real steam plants reach about 35 to 40 %, and combined-cycle gas plants about 55 to 60 %, because their hot end is much hotter (the gas turbine burns at well over 1,000 °C). The "lost" heat is not waste from bad design: most of it is the price the second law charges.

**The four laws in one line** (a popular joke summary): you cannot win (first law), you cannot break even (second law), and you cannot leave the game (third law: absolute zero, 0 K, can never be reached). The **zeroth law**, added later, says that two things each in thermal balance with a third are in balance with each other, which is what makes a thermometer meaningful.`,
        },
        {
          kind: "explain",
          prompt: "Why does a power plant in Kuwait become slightly less efficient on a 48 °C summer afternoon than on a mild winter day, even with the same fuel and turbines?",
          answer: "The Carnot limit depends on the cold sink temperature as well as the hot source: efficiency is at most 1 − Tc/Th. In summer the cooling water or air that takes the dumped heat is hotter, so Tc rises and the limit falls. The real plant follows the same direction: it needs more fuel per kWh just when demand for air conditioning peaks.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ludwig Boltzmann?",
          md: md`**Ludwig Boltzmann** (1844 to 1906) was an Austrian physicist in Vienna, at a time when many leading scientists still doubted that atoms existed. He argued that heat is the random motion of huge numbers of molecules, and that the second law is a law of **probability**, not of certainty. His 1877 work linked entropy to the number of ways the molecules can be arranged. His ideas were attacked for years, and he died in 1906, shortly before experiments on the random jiggling of small particles (Brownian motion, explained by Einstein in 1905 and confirmed by Jean Perrin) convinced the remaining sceptics that atoms are real. The formula $S = k\log W$, in the form later written by Max Planck, is carved on his tomb in Vienna.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: entropy as counting

Boltzmann's insight: a **macrostate** (what we see: "the coffee is warm, the room is cool") can be produced by a number $W$ of **microstates** (exact positions and speeds of every molecule). Entropy measures that number:`,
        },
        { kind: "equation", formula: "pl15-boltzmann" },
        {
          kind: "md",
          md: md`Count with coins. Toss 4 coins: there is 1 way to get 4 heads, 4 ways to get 3 heads, **6 ways** to get 2 heads and 2 tails, 4 ways for 1 head, 1 way for none. The mixed state is already the most likely. With 100 coins, there is 1 way to get all heads and about $1.0\times10^{29}$ ways to get exactly 50 heads; about 73 % of all tosses land between 45 and 55 heads. A glass of water has around $10^{25}$ molecules, so the mixed, spread-out states do not just win, they win so overwhelmingly that the reverse is never seen in the lifetime of the universe.

That is the answer to the coffee: there are vastly more ways to share the energy between the cup and the room than to keep it concentrated in the cup. Random collisions wander into the more numerous states. The second law is **statistics**, but with numbers this large it is as reliable as any law we have.`,
        },
        {
          kind: "explain",
          prompt: "Each collision between molecules obeys laws that work equally well backwards. Explain, using Boltzmann's counting, why a cooled cup of coffee never heats itself up again.",
          answer: "The state 'heat concentrated in the cup' corresponds to far fewer molecular arrangements than 'heat spread between cup and room'. Random collisions move the system through arrangements more or less blindly, so it ends up in the overwhelmingly more numerous spread-out states and stays there. Reheating itself is not forbidden by the laws of motion; it is just so improbable, with about 10 to the power 25 molecules, that it never happens.",
        },
        {
          kind: "md",
          md: md`### Idea 4: the arrow of time

Newton's laws, and nearly all the fundamental laws, do not care which way time runs: a film of two billiard balls colliding looks normal played backwards. A film of an egg breaking does not. The difference is entropy: the past is the direction of lower entropy. In 1927 Eddington called this the **arrow of time**.

This raises a deep question: if entropy always rises, why was it ever low? The usual answer is that the universe began in an extraordinarily low-entropy state (smooth, hot and dense, lesson 4), and everything since, including stars, weather, life and your memories, is part of the long slide towards equilibrium. Why it started that way is an open question. Philosophers call the assumption the **past hypothesis**.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Arthur Eddington?",
          md: md`**Arthur Eddington** (1882 to 1944) was an English astronomer at Cambridge, a Quaker, and one of the great explainers of physics. In 1919, just after the First World War, he led an expedition to the island of Príncipe off West Africa to photograph stars during a solar eclipse and test Einstein's theory of gravity (lesson 3). In his Gifford Lectures in Edinburgh in 1927, published in 1928 as *The Nature of the Physical World*, he coined the phrase "time's arrow" and argued that the second law is the one law that gives time a direction.`,
        },
        { kind: "sources", refs: ["pl15-r2", "pl15-r4", "pl15-r9"] },
      ],
    },
    {
      layer: "applied",
      title: "Carnot and Kuwait's heat",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The Carnot limit of a steam plant, winter against summer",
          given: md`Steam enters the turbine at 565 °C. The condenser rejects heat at 25 °C in winter and 45 °C in a Kuwaiti summer. Real plants reach about 60 % of the Carnot limit (illustrative).`,
          steps: [
            { md: md`**Convert to kelvin:** $T_h = 565 + 273 = 838$ K; $T_c = 298$ K (winter) and $318$ K (summer).` },
            { md: md`**Winter limit:** $1 - 298/838 = 0.644$, so 64.4 %.` },
            { md: md`**Summer limit:** $1 - 318/838 = 0.620$, so 62.0 %. A 20-degree hotter sink costs 2.4 points of theoretical efficiency.` },
            { md: md`**Realistic plant:** $0.6\times62.0 \approx 37$ %. Heat rate $= 3600/\eta = 3600/0.37 \approx 9{,}700$ kJ of fuel per kWh.` },
          ],
          result: md`The Carnot limit sets the ceiling; summer heat lowers it. Every kWh from a 37 % plant needs about 2.7 kWh of fuel energy, and the remaining 1.7 kWh leaves as heat into the sea or air. That is why the heat rate of the marginal plant matters so much in any fuel-savings case.`,
        },
        { kind: "xref", to: "m00.fuel-mix-heat-rate", note: "Track 0 covers heat rate and Kuwait's fuel mix in detail; the Carnot limit is the physics floor under those numbers." },
        {
          kind: "md",
          md: md`### Fridges and air conditioners: running heat uphill

An air conditioner moves heat from a cool room to the hot outdoors, the opposite of the natural direction. The second law allows this only if you pay with work (electricity), and then the heat dumped outside equals the heat removed plus the electricity used. The best possible **coefficient of performance** for cooling is:`,
        },
        { kind: "equation", formula: "pl15-cop-cooling" },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: the air conditioner on a 48 °C day",
          given: md`Indoors 24 °C (297 K), outdoors 48 °C (321 K). A real split unit has a COP of about 3 at these conditions (illustrative) and removes 3 kW of heat from the room.`,
          steps: [
            { md: md`Carnot COP $= T_c/(T_h - T_c) = 297/(321 - 297)$.` },
            { md: md`$= 297/24 \approx 12.4$. The ideal machine could move 12.4 kW of heat per kW of electricity.`, hidden: true, check: { prompt: "Carnot COP", answer: 12.4, tolerance: { abs: 0.1 } } },
            { md: md`Real unit: electricity $= 3/3 = 1$ kW.` },
            { md: md`Heat dumped outdoors $= 3 + 1 = 4$ kW.`, hidden: true, check: { prompt: "Heat rejected outdoors (kW)", answer: 4, unit: "kW", tolerance: { abs: 0.05 } } },
          ],
          result: md`The outdoor unit blows out more heat than the room lost. Real machines reach only a fraction of the Carnot COP, and the hotter the outdoor air, the lower both the ideal and the real COP: one reason summer peak demand is so high.`,
        },
        {
          kind: "md",
          md: md`### Which idea is this? Examples and non-examples

| Situation | Verdict |
|---|---|
| An inventor claims a box that delivers electricity forever with no fuel | Violates the **first law**: impossible |
| A vendor claims to turn 85 % of 180 °C exhaust heat into electricity with 45 °C air for cooling | Violates the **second law**: the Carnot limit is 30 % |
| A fridge makes ice in a warm kitchen | **Not a violation**: it dumps more heat (and entropy) into the kitchen than it removes |
| A plant grows ordered leaves from air and water | **Not a violation**: sunlight in, heat out; total entropy rises |
| Your desk gets messier over the week | A **metaphor** for entropy, not an example: a messy desk is not thermodynamic entropy |
| Opening the fridge door to cool the kitchen | Backfires: the motor's heat goes into the same room, so the kitchen warms |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misconceptions",
          md: md`- **"Entropy is disorder."** A useful first picture, but the precise idea is the number of arrangements, or how spread out energy is. Some ordered-looking things (crystals forming as a liquid cools while releasing heat) increase total entropy.
- **"Life violates the second law."** Living things lower their own entropy by raising the entropy around them, powered by sunlight or food.
- **"Inefficient plants waste energy because of poor design."** Part of the loss is design; most of it is the Carnot limit.
- **"Energy is used up."** Energy is conserved. What is used up is its usefulness (its ability to do work), which is what rising entropy measures.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Thermodynamics as a lie detector",
      blocks: [
        {
          kind: "md",
          md: md`### Why this is your most useful law

In an energy ministry you will meet claims about efficiency: waste-heat recovery, "free" cooling, new engines, storage. The two laws are the fastest filter in engineering: before reading the brochure, ask what temperatures the device works between and compare the claim with $1 - T_c/T_h$. Anything above it is wrong, whatever the explanation.

### Say it well

- "Energy is never lost, it just spreads out; and spread-out energy is less useful. That spreading is entropy."
- "No engine can beat the Carnot limit. In our summers the limit itself drops, which is why plants burn more fuel per kWh exactly when we need them most."
- "The laws of motion work backwards just as well. The only reason the past is different from the future is that entropy was low at the start."`,
        },
        { kind: "scenario", scenario: "pl15-s1" },
        {
          kind: "question",
          question: {
            id: "pl15-l02-p1",
            type: "short",
            prompt: md`A colleague forwards a startup's pitch: "Our module recovers waste heat from a 150 °C industrial exhaust and turns 70 % of it into electricity, cooled by ambient air." Write a short reply (80 to 130 words) explaining whether this is possible, with the number that decides it, and what you would ask for.`,
            rubric: [
              "Converts both temperatures to kelvin (about 423 K and 318 K for 45 °C ambient, or a stated ambient).",
              "Computes the Carnot limit correctly (about 25 % for 45 °C ambient; about 30 % for 25 °C).",
              "Concludes that 70 % violates the second law, regardless of the technology.",
              "Notes that real devices (for example organic Rankine cycles) reach only a fraction of the limit.",
              "Proposes a professional next step: ask for the claim's basis, independent test data, or a corrected figure.",
            ],
            modelAnswer: md`"This claim is not possible. Any heat engine is capped by the Carnot limit, 1 minus Tc over Th in kelvin. The exhaust is at 150 °C, or 423 K; summer ambient air is about 45 °C, or 318 K. The limit is 1 − 318/423, about 25 %, and real waste-heat units (organic Rankine cycles) reach perhaps half of that. A claim of 70 % breaks the second law of thermodynamics, whatever the design. Before any meeting, I would ask them to say exactly what the 70 % is a percentage of, and to provide independent test data with inlet and outlet temperatures. Possibly they mean something else (heat recovered rather than electricity produced), which would be a different and plausible claim."`,
            explanation: md`$1 - 318.15/423.15 = 0.248$. Always check whether a vendor's "efficiency" is electricity out over heat in, or heat recovered over heat available: the second can be high, the first cannot.`,
            concepts: ["pl15.carnot-limit", "pl15.second-law"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend why hot coffee cools down but cold coffee never heats itself up, without using the word 'entropy' until the very end.",
          keyPoints: [
            "Heat is the random jiggling of molecules; collisions share energy around.",
            "There are vastly more ways for the energy to be spread between cup and room than concentrated in the cup.",
            "Random sharing therefore drifts towards the spread-out state and stays there.",
            "The reverse is not forbidden, just so improbable with trillions of trillions of molecules that it never happens.",
            "The name for this count of ways is entropy, and its increase is the second law.",
          ],
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl15-s1",
      title: "The miracle heat-to-power unit",
      context: md`You manage a renewable energy programme at the ministry. A well-connected vendor has a meeting with your director next week. Their brochure promises a unit that turns 85 % of the heat in 180 °C exhaust gas into electricity, air-cooled at up to 45 °C, "with a payback of under one year". Your director asks you for a view.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`What is your first move?`,
          choices: [
            { text: "Work out the Carnot limit for 180 °C and 45 °C before anything else.", next: "n2", score: 10, feedback: "Right: two temperatures and one line of arithmetic decide whether the claim is even possible." },
            { text: "Ask the vendor for references from other governments that bought it.", next: "n2", score: 4, feedback: "References help for a plausible product. Here the physics should come first: if the number is impossible, references do not matter." },
            { text: "Recommend a pilot, since the payback sounds attractive.", next: "n3", score: 0, feedback: "A pilot of an impossible claim wastes money and lends the vendor credibility." },
          ],
        },
        n2: {
          md: md`The limit is $1 - 318/453 \approx 30$ %. The vendor's claim of 85 % is nearly three times the theoretical maximum. When you raise this, the vendor says: "Our technology uses a new quantum effect, so the old Carnot rule does not apply." What now?`,
          choices: [
            { text: "Explain that the second law has no known exception, ask what the 85 % is a percentage of, and request independent test data with measured temperatures and electrical output.", score: 10, feedback: "Professional and decisive. Often the figure turns out to be heat recovered, not electricity produced, which is a different claim." },
            { text: "Accept the explanation: quantum physics is strange and you are not an expert in it.", score: 0, feedback: "'Quantum' is a common word in pseudo-scientific pitches. No quantum device has ever beaten the second law." },
            { text: "Refuse the meeting without explanation.", score: 5, feedback: "The conclusion is right, but your director needs the reasoning in a sentence, and the vendor may have mislabelled a plausible product." },
          ],
        },
        n3: {
          md: md`Six months later the pilot unit produces about a quarter of the promised electricity. The vendor blames the hot weather. What should you have done?`,
          choices: [
            { text: "Checked the Carnot limit first: 30 % at best, and real units reach perhaps half of that.", score: 8, feedback: "Lesson learned: run the thermodynamics check before any pilot." },
            { text: "Extended the pilot to the cooler months to give it a fair chance.", score: 1, feedback: "Cooler air raises the limit only slightly: at 25 °C ambient it is about 34 %, still far below 85 %." },
          ],
        },
      },
      concepts: ["pl15.carnot-limit", "pl15.second-law"],
    },
  ],
  quiz: [
    {
      id: "pl15-l02-q1",
      type: "mcq",
      prompt: "A cup of coffee has cooled to room temperature. Why does it never heat itself up again by drawing heat from the cooler room around it?",
      options: [
        "It would break conservation of energy",
        "There are overwhelmingly more ways to have the energy spread out than concentrated, so the spread-out state is where random collisions lead",
        "Molecules can only move in one direction in time",
        "Cups are insulated",
      ],
      answer: 1,
      explanation: md`Energy would be conserved either way, so the first law does not forbid it. The second law, in Boltzmann's form, says the system drifts to the macrostate with the most microstates.`,
      concepts: ["pl15.second-law", "pl15.boltzmann-entropy"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl15-l02-q2",
      type: "numeric",
      prompt: md`What is the Carnot efficiency limit of an engine with a hot source at 600 °C and a cold sink at 40 °C? Give a percentage.`,
      answer: 64.1,
      tolerance: { abs: 0.5 },
      unit: "%",
      explanation: md`$T_h = 873$ K, $T_c = 313$ K: $1 - 313/873 = 0.641$, so 64.1 %. Always use kelvin; in Celsius you would get a nonsense 93 %.`,
      concepts: ["pl15.carnot-limit"],
      difficulty: 2,
    },
    {
      id: "pl15-l02-q3",
      type: "mcq",
      prompt: "You leave the fridge door open in a closed kitchen to cool it on a hot day. What happens to the kitchen's temperature over an hour?",
      options: [
        "It falls, because the fridge produces cold",
        "It stays the same",
        "It rises, because the heat removed plus the motor's electricity all end up in the kitchen",
        "It falls at first and then stays cold",
      ],
      answer: 2,
      explanation: md`A fridge moves heat; it does not destroy it. With the door open, it moves heat from the kitchen to the kitchen and adds its own electrical energy as heat.`,
      concepts: ["pl15.energy-conservation", "pl15.second-law"],
      difficulty: 2,
    },
    {
      id: "pl15-l02-q4",
      type: "multi",
      prompt: "Which of these are consistent with the second law of thermodynamics? (Select all that apply.)",
      options: [
        "An air conditioner cooling a room by dumping heat outdoors",
        "A tree building ordered wood from air, water and sunlight",
        "An engine turning all the heat from burning fuel into work with no heat rejected",
        "Ice forming in a freezer",
        "A cup of coffee spontaneously warming up in a cooler room",
      ],
      answer: [0, 1, 3],
      explanation: md`Local decreases of entropy are allowed when more entropy is exported (as heat) to the surroundings. A heat engine with no heat rejected, or coffee warming itself from a cooler room, would lower total entropy.`,
      concepts: ["pl15.second-law"],
      difficulty: 2,
    },
    {
      id: "pl15-l02-q5",
      type: "numeric",
      prompt: md`A combined-cycle plant converts 60 % of its fuel energy into electricity. What is its heat rate in kJ of fuel per kWh?`,
      answer: 6000,
      tolerance: { rel: 0.01 },
      unit: "kJ/kWh",
      explanation: md`One kWh is 3,600 kJ. Heat rate $= 3600/0.60 = 6{,}000$ kJ/kWh.`,
      concepts: ["pl15.carnot-limit", "pl15.energy-conservation"],
      difficulty: 1,
    },
    {
      id: "pl15-l02-q6",
      type: "order",
      prompt: "Put these steps in the history of thermodynamics in order, oldest first.",
      items: [
        "Carnot publishes the limit on heat engines",
        "Joule shows that work and heat are interchangeable",
        "Clausius names entropy",
        "Boltzmann links entropy to counting arrangements",
        "Eddington coins the arrow of time",
      ],
      explanation: md`1824, 1840s, 1865, 1877, 1927: from engineering a better steam engine to a statistical theory of time's direction.`,
      concepts: ["pl15.second-law", "pl15.arrow-of-time"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl15-l02-f1", front: "First law of thermodynamics in plain words", back: "Energy is never created or destroyed, only converted from one form to another.", concepts: ["pl15.energy-conservation"] },
    { id: "pl15-l02-f2", front: "Second law of thermodynamics (Clausius) in plain words", back: "Heat flows by itself only from hot to cold; the total entropy of an isolated system never decreases.", concepts: ["pl15.second-law"] },
    { id: "pl15-l02-f3", front: "Carnot efficiency limit (formula)", back: md`$\eta_{max} = 1 - T_c/T_h$, with temperatures in kelvin.`, concepts: ["pl15.carnot-limit"] },
    { id: "pl15-l02-f4", front: "Why do power plants lose efficiency in a Kuwaiti summer?", back: "The cold sink (cooling water or air) is hotter, so 1 − Tc/Th falls.", concepts: ["pl15.carnot-limit"] },
    { id: "pl15-l02-f5", front: "Boltzmann's entropy formula", back: md`$S = k\ln W$: entropy is proportional to the log of the number of microscopic arrangements.`, concepts: ["pl15.boltzmann-entropy"] },
    { id: "pl15-l02-f6", front: "Why is the second law reliable if it is only statistics?", back: "With about 10^25 molecules, the spread-out states outnumber the ordered ones so vastly that a reversal is never seen.", concepts: ["pl15.boltzmann-entropy"] },
    { id: "pl15-l02-f7", front: "Who and when: Carnot's limit", back: "Sadi Carnot, a French military engineer, 1824, Reflections on the Motive Power of Fire.", concepts: ["pl15.carnot-limit"] },
    { id: "pl15-l02-f8", front: "The arrow of time comes from what?", back: "Entropy rising from a very low-entropy start of the universe; the laws of motion themselves run either way.", concepts: ["pl15.arrow-of-time"] },
    { id: "pl15-l02-f9", front: "Does a fridge break the second law? Why not?", back: "No: it lowers entropy inside by dumping more heat, and entropy, into the kitchen, paid for with electricity.", concepts: ["pl15.second-law"] },
    { id: "pl15-l02-f10", front: "Air conditioner: heat dumped outside for 3 kW removed at COP 3", back: "4 kW: the 3 kW removed plus 1 kW of electricity.", concepts: ["pl15.energy-conservation"] },
    { id: "pl15-l02-f11", front: "At the ministry, what is the first check on a vendor's waste-heat efficiency claim?", back: "Compute the Carnot limit from its hot and cold temperatures in kelvin; any claim above it is impossible.", concepts: ["pl15.carnot-limit"] },
  ],
};

export default lesson;
