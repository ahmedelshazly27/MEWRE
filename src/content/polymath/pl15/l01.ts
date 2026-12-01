import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl15-l01",
  title: "Newton and the clockwork universe",
  summary:
    "Why the Moon is falling and never lands: Newton's three laws and universal gravitation, the Moon test that joined the sky and the Earth, the predictions that made the theory famous (Halley's comet, Neptune), Laplace's dream of perfect prediction, and why chaos means a deterministic world can still be unpredictable.",
  minutes: 30,
  takeaway:
    "One set of simple laws (F = ma and inverse-square gravity) governs both a falling apple and the Moon; the world they describe is deterministic, yet chaos makes much of it unpredictable in practice.",
  apply:
    "This week, write down the forecast maximum temperature for Kuwait City for tomorrow and for seven days ahead, then record the actual values. Note how much worse the day-7 forecast was and explain the gap to someone using the word chaos.",
  objectives: [
    "You can state Newton's three laws and the law of universal gravitation, and use F = ma and the inverse-square law with real numbers.",
    "You can explain Newton's Moon test and why an orbit is a fall that keeps missing.",
    "You can say who Newton, Kepler, Galileo, Halley and Laplace were and what the clockwork universe meant.",
    "You can explain why determinism does not mean predictability (chaos) and where Newton's physics stops working.",
  ],
  concepts: [
    { id: "pl15.newtons-laws", name: "Newton's laws of motion", description: "Inertia (no net force, no change in motion), F = ma (net force equals mass times acceleration), and action equals reaction (forces come in equal and opposite pairs). Principia, 1687.", competency: "pl-science", related: ["pl15.universal-gravitation"] },
    { id: "pl15.universal-gravitation", name: "Universal gravitation", description: "Every mass attracts every other with a force proportional to both masses and inversely proportional to the square of the distance between them: F = Gm1m2/r². The same law for apples, moons and planets.", competency: "pl-science", related: ["pl15.newtons-laws", "pl15.general-relativity"] },
    { id: "pl15.clockwork-universe", name: "The clockwork universe (Laplace's demon)", description: "The idea that if the laws are exact and the present state were known perfectly, the whole future and past could be calculated (Laplace, 1814). Determinism as a world view.", competency: "pl-science", related: ["pl15.chaos", "pl15.quantum-probability"] },
    { id: "pl15.chaos", name: "Chaos (sensitive dependence on initial conditions)", description: "In many deterministic systems, tiny differences in the starting state grow exponentially, so long-range prediction is impossible in practice even though the laws are exact (Poincaré 1890, Lorenz 1963).", competency: "pl-science", related: ["pl15.clockwork-universe"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "One law for the apple and the Moon",
      blocks: [
        {
          kind: "md",
          md: md`### The puzzle

The Moon is a rock with a mass of about 73 million million million tonnes, and the Earth pulls on it all the time. **So why does it not fall down?**

Hold that question. The answer, found by one man in the 1660s and published in 1687, is one of the great surprises in the history of thought: **the Moon is falling**, all the time, exactly like an apple. It just moves sideways so fast that it keeps missing the Earth. The same law runs the apple, the Moon, the tides, the planets and the comets. Before this, almost everyone believed the heavens and the Earth obeyed different rules.`,
        },
        {
          kind: "timeline",
          title: "From a Sun-centred sky to a predicted planet",
          events: [
            { year: 1543, label: "Copernicus puts the Sun at the centre", detail: "On the Revolutions of the Heavenly Spheres, published the year he died." },
            { year: 1609, label: "Kepler: planets move in ellipses", detail: "Astronomia nova, from Tycho Brahe's careful observations." },
            { year: 1610, label: "Galileo turns a telescope on the sky", detail: "Moons of Jupiter, phases of Venus, craters on the Moon." },
            { year: 1687, label: "Newton's Principia", detail: "Three laws of motion and universal gravitation." },
            { year: 1758, label: "Halley's comet returns as predicted", detail: "Sixteen years after Halley's death." },
            { year: 1814, label: "Laplace's all-knowing intellect", detail: "The clockwork universe stated as a philosophy." },
            { year: 1846, label: "Neptune found where the maths said", detail: "Predicted by Le Verrier, seen by Galle in Berlin." },
          ],
          caption: "About 300 years from doubting that the Earth is the centre to finding a planet with pen and paper.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Scientific Revolution?",
          md: md`Between about **1540 and 1700**, in a Europe split by wars of religion after the Protestant Reformation, a small network of astronomers and philosophers overturned the picture of the cosmos inherited from the Greek philosopher Aristotle (4th century BCE) and the astronomer Ptolemy (Alexandria, 2nd century CE): Earth at the centre, perfect heavens above. **Nicolaus Copernicus**, a Polish church official, proposed in 1543 that the Earth goes round the Sun. **Johannes Kepler**, a German mathematician, working from the precise naked-eye observations of the Danish nobleman Tycho Brahe, showed in 1609 that planets move in ellipses, not circles. **Galileo Galilei**, an Italian professor, used the new telescope from 1610 and studied falling bodies; in 1633 the Roman Inquisition tried him and kept him under house arrest for supporting Copernicus. Historians also note that Copernicus used geometric devices first devised by astronomers of the Maragha observatory in Iran, such as **Nasir al-Din al-Tusi** (the "Tusi couple"); how he learned of them is still debated. Newton built on all of them.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Isaac Newton?",
          md: md`**Isaac Newton** (1642 to 1727) was an English mathematician and physicist, the son of a farmer from Woolsthorpe in Lincolnshire. In **1665 and 1666**, when plague closed the University of Cambridge, he went home and in about eighteen months laid the foundations of calculus, the theory of colour and his ideas on gravity. He published little until the astronomer **Edmond Halley** pushed him to write up his work and paid for the printing: the *Philosophiae Naturalis Principia Mathematica* ("Mathematical Principles of Natural Philosophy"), **1687**. Later he ran the Royal Mint and presided over the Royal Society. He also spent years on alchemy and biblical chronology. The story of the falling apple comes from Newton himself, told in old age to his friend William Stukeley; the apple hitting him on the head is a later embellishment.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the three laws of motion

| Law | Statement | In one picture |
|---|---|---|
| **First (inertia)** | A body keeps its state of rest or steady straight-line motion unless a net force acts on it. | A puck on ice keeps sliding. Things stop on the road because friction is a force. |
| **Second** | The net force equals mass times acceleration: $F = ma$. | Push a full trolley and an empty one equally hard: the empty one speeds up more. |
| **Third** | Forces come in pairs: if A pushes B, B pushes A equally hard in the opposite direction. | A rifle kicks back; a rocket pushes gas down and the gas pushes the rocket up. |

The big shift is in the first law. For 2,000 years, following Aristotle, people believed a moving thing needs a force to **keep** moving. Newton (building on Galileo) said the opposite: motion continues by itself; force is what **changes** motion. Force causes acceleration, not speed.

**Units.** Force is measured in **newtons** (N): 1 N accelerates 1 kg by 1 m/s². An apple weighs about 1 N.`,
        },
        { kind: "equation", formula: "pl15-newton-second" },
        {
          kind: "md",
          md: md`### Idea 2: universal gravitation

Every mass attracts every other mass. The force grows with both masses and falls with the **square** of the distance between their centres: double the distance, a quarter of the force; ten times the distance, a hundredth.`,
        },
        { kind: "equation", formula: "pl15-gravitation" },
        {
          kind: "md",
          md: md`$G$ is tiny ($6.67\times10^{-11}$ in SI units), which is why you do not feel the pull of the car next to you: two 1,000 kg cars 2 m apart attract with about $0.000017$ N, the weight of a speck of dust. Gravity only becomes large when one of the masses is a planet.

**Why a heavy ball does not fall faster.** The Earth pulls twice as hard on a 2 kg ball as on a 1 kg ball, but the 2 kg ball needs twice the force to accelerate the same amount. The two effects cancel exactly, so near the surface everything accelerates at $g \approx 9.81$ m/s² (if air resistance is small). This is why a hammer and a feather dropped by the Apollo 15 astronaut David Scott on the airless Moon in 1971 landed together.`,
        },
        {
          kind: "explain",
          prompt: "Using F = ma and the law of gravitation, explain why a 10 kg stone and a 1 kg stone dropped together hit the ground at the same time (ignoring air).",
          answer: "Gravity pulls ten times as hard on the 10 kg stone, because the force is proportional to its mass. But by F = ma the 10 kg stone also needs ten times as much force for the same acceleration. The mass cancels, so both accelerate at g, about 9.81 m/s², and land together. Air resistance is what makes a feather slow on Earth, not gravity.",
        },
        {
          kind: "md",
          md: md`### The Moon test: an orbit is a fall that keeps missing

Newton's leap was to ask whether the force that pulls the apple also reaches the Moon. He imagined a cannon on a very high mountain firing a ball sideways: faster and faster shots land further away, until at one speed the ground curves away as fast as the ball falls. The ball never lands. That is an **orbit**.

The test: the Moon is about **60 Earth radii** away. If gravity weakens with the square of distance, the Moon should fall towards the Earth with $g/60^2 = 9.81/3600 \approx 0.0027$ m/s². From the Moon's distance and its 27.3-day orbit, you can calculate how fast it actually curves towards the Earth (its **centripetal acceleration**). The answer, worked out in the applied section, is $0.0027$ m/s². The heavens and the Earth obey one law.`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Earth's gravity weakens with the square of distance",
          xKey: "radii",
          xLabel: "Distance from Earth's centre (Earth radii)",
          yLabel: "Gravitational acceleration (m/s²)",
          series: [{ key: "g", label: "g = 9.81 / d²" }],
          data: [
            { radii: 1, g: 9.81 },
            { radii: 1.07, g: 8.63 },
            { radii: 2, g: 2.45 },
            { radii: 3, g: 1.09 },
            { radii: 4, g: 0.61 },
            { radii: 6.6, g: 0.23 },
            { radii: 10, g: 0.098 },
          ],
          caption: "At 1.07 Earth radii (the International Space Station, about 420 km up) gravity is still 88 % of its surface value. At 60 radii (the Moon) it is 0.0027 m/s², too small to show on this scale.",
        },
        {
          kind: "explain",
          prompt: "Astronauts on the International Space Station float. Gravity there is about 8.6 m/s². Explain why they float anyway.",
          answer: "They float because they and the station are falling together, all the time, at the same acceleration. Nothing pushes against them (no floor pushing up), so they feel weightless. They do not hit the Earth because they also move sideways at about 7.7 km/s, so the Earth curves away beneath them as fast as they fall. Weightlessness is free fall, not the absence of gravity.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Halley's comet and the planet found on paper",
          md: md`**Edmond Halley** (1656 to 1742), an English astronomer and Newton's friend, used Newton's laws to argue that the comets seen in 1531, 1607 and 1682 were one object on a 75 to 76 year orbit, and predicted its return for **1758**. He died in 1742. The comet was seen again on Christmas night 1758, and has carried his name since. In the 1840s the planet Uranus was drifting from its predicted path. The French mathematician **Urbain Le Verrier** assumed an unseen planet was pulling it, calculated where it must be, and wrote to the Berlin Observatory; on **23 September 1846** Johann Galle found **Neptune** within about a degree of the predicted spot (John Couch Adams in England had made a similar calculation). A planet discovered with mathematics made Newton's physics look like the code of the universe.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the clockwork universe

If every particle obeys exact laws, then the present fixes the future completely. The French mathematician Pierre-Simon Laplace put it most boldly in 1814: an intellect that knew every force and the position of every particle at one instant, and could do the calculation, would see the future and the past "as present before its eyes". Later writers called this imagined being **Laplace's demon**. The picture is called **determinism**, and the image used for it was a **clockwork universe**: wound up once, then running by law.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Laplace?",
          md: md`**Pierre-Simon Laplace** (1749 to 1827) was a French mathematician and astronomer who lived through the French Revolution (1789) and served briefly as Napoleon's minister of the interior. In his five-volume *Celestial Mechanics* he showed that the solar system's wobbles could be explained by Newton's law alone. In 1814, in the introduction to a book on probability (*A Philosophical Essay on Probabilities*), he wrote the passage about an all-knowing intellect. The famous exchange in which Napoleon asks where God is in his system and Laplace answers that he "had no need of that hypothesis" is a later anecdote with no reliable record, so treat it as a story.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: chaos, why exact laws still do not give exact forecasts

Determinism and predictability are different things. In 1890 the French mathematician **Henri Poincaré**, studying three bodies pulling on each other, found that their motion could be so sensitive to the starting positions that no formula could describe it. In 1961 the American meteorologist **Edward Lorenz** reran a weather simulation on an early computer from numbers he had rounded from six decimal places to three; the simulated weather soon diverged completely from the first run. He published the result in 1963, and later talks popularised it as the **butterfly effect**.

This is **chaos**: tiny differences in the starting state grow exponentially. Because no measurement is perfect, the forecast eventually fails, even with exact laws. That is why weather forecasts are good for a few days and poor beyond about ten, while eclipses can be predicted centuries ahead: the solar system over centuries is far less sensitive than the atmosphere.`,
        },
        {
          kind: "matrix",
          title: "Determinism versus predictability",
          xAxis: ["Hard to predict in practice", "Easy to predict"],
          yAxis: ["Laws involve chance", "Laws are deterministic"],
          cells: [
            { label: "Chaos", detail: "Weather beyond ten days, a double pendulum, dripping taps. Exact laws, unpredictable in practice." },
            { label: "Clockwork", detail: "Eclipses, Halley's comet, a satellite's next orbit. Exact laws, stable system." },
            { label: "Quantum single events", detail: "When one radioactive atom decays. Only probabilities exist (lesson 4)." },
            { label: "Statistical regularity", detail: "Half of a gram of radium-226 decays in about 1,600 years. Chance per atom, certainty in bulk." },
          ],
          caption: "Laplace's dream lives in the top-right cell. Chaos (top left) and quantum chance (bottom row) are the two ways it fails.",
        },
        {
          kind: "explain",
          prompt: "Newton's laws are exact and deterministic. Why, then, can nobody forecast Kuwait's weather three weeks ahead?",
          answer: "The atmosphere is a chaotic system: tiny differences in the starting state (a temperature measured to 0.1 degree, a gust nobody recorded) grow exponentially with time. We can never measure the whole atmosphere perfectly, so after a week or two the forecast and reality diverge completely. The laws are exact; the knowledge of the starting point is not, and chaos amplifies that small ignorance.",
        },
        { kind: "sources", refs: ["pl15-r1", "pl15-r2", "pl15-r3"] },
      ],
    },
    {
      layer: "applied",
      title: "Doing Newton's sums",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Newton's Moon test, with modern numbers",
          given: md`The Moon orbits at $r = 384{,}400$ km from Earth's centre, once every $T = 27.32$ days. Earth's radius is $R = 6{,}371$ km and $g = 9.81$ m/s² at the surface. Does the Moon fall as fast as the inverse-square law predicts?`,
          steps: [
            { md: md`**Distance in Earth radii:** $384{,}400/6{,}371 = 60.3$. Newton used 60.` },
            { md: md`**Prediction from the inverse-square law:** $g/60^2 = 9.81/3600 = 0.00273$ m/s².` },
            { md: md`**Actual curving of the Moon:** for a circular orbit the centripetal acceleration is $a = 4\pi^2 r/T^2$. With $r = 3.844\times10^8$ m and $T = 27.32\times86{,}400 = 2.36\times10^6$ s: $a = 4\pi^2\times3.844\times10^8/(2.36\times10^6)^2 = 0.00272$ m/s².` },
            { md: md`**Compare:** 0.00272 against 0.00273. In 1666 Newton's figures agreed only "pretty nearly", partly because the Earth's size was poorly known; the better match came later.` },
          ],
          result: md`The Moon falls towards the Earth at about $0.0027$ m/s², exactly what the apple's law predicts at 60 times the distance. In each second it drops about 1.4 mm from a straight line, while travelling about 1 km sideways.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: how fast is the International Space Station?",
          given: md`For a circular orbit, gravity supplies the centripetal force: $v = \sqrt{GM/r}$, with $GM = 3.986\times10^{14}$ m³/s² for the Earth. The station flies about 420 km up, so $r = 6{,}371 + 420 = 6{,}791$ km.`,
          steps: [
            { md: md`Convert: $r = 6.791\times10^6$ m.` },
            { md: md`$v = \sqrt{3.986\times10^{14}/6.791\times10^6} \approx 7{,}660$ m/s, about 7.7 km/s or 27,600 km/h.`, hidden: true, check: { prompt: "Orbital speed (m/s)", answer: 7661, unit: "m/s", tolerance: { rel: 0.01 } } },
            { md: md`One orbit is $2\pi r = 4.27\times10^7$ m long.` },
            { md: md`Period $= 2\pi r/v \approx 5{,}570$ s, about 93 minutes.`, hidden: true, check: { prompt: "Orbital period (minutes)", answer: 92.8, unit: "min", tolerance: { abs: 1 } } },
          ],
          result: md`About 7.7 km/s and one lap every 93 minutes: astronauts see about 15 or 16 sunrises a day. Notice that the mass of the station never appeared: a spanner and the station orbit together, which is why the spanner floats.`,
        },
        {
          kind: "md",
          md: md`### Which idea is this? Discrimination practice

| Situation | Idea that explains it |
|---|---|
| A seatbelt locks and your body keeps moving forward in a sudden stop | First law (inertia) |
| A loaded pickup takes longer to stop than an empty one with the same brakes | Second law ($F = ma$: more mass, less deceleration for the same force) |
| A fire hose pushes back on the firefighter | Third law (action and reaction) |
| Tides: the Moon pulls the near side of the ocean harder than the far side | Universal gravitation (the force depends on distance) |
| A ten-day forecast is unreliable although the physics is known | Chaos, not a failure of Newton's laws |
| Mercury's orbit turns 43 arcseconds per century more than Newton predicts | A real limit of Newton: explained by Einstein's general relativity (lesson 3) |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misconceptions",
          md: md`- **"A force is needed to keep things moving."** No: a force is needed to change motion. Cars need the engine because friction and air drag keep slowing them.
- **"Heavier things fall faster."** Only when air resistance matters. In a vacuum all fall together.
- **"There is no gravity in space."** At the space station it is 88 % of the surface value. Astronauts float because they are in free fall.
- **"Newton was proven wrong."** Einstein showed where Newton fails (very high speeds, very strong gravity, very precise timing). For bridges, cars, cranes and most spacecraft, Newton is still what engineers use.
- **"Deterministic means predictable."** Chaos breaks that link.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using it in conversation and decisions",
      blocks: [
        {
          kind: "md",
          md: md`### Where Newton shows up in your world

- **Engineering:** every structural load, crane lift and wind-load calculation on a PV tracker is Newton's second law with careful bookkeeping of forces.
- **Vehicles:** braking a 1,500 kg car from 100 km/h to rest in 4 s needs an average deceleration of $27.8/4 = 6.9$ m/s² and a force of about 10,400 N. Double the speed and, for the same deceleration, the stopping distance quadruples.
- **Forecasts:** the chaos idea is the honest answer to "why can't the model just tell us?" for weather, dust storms, and also markets and project schedules, which are complex systems where small surprises compound.

### Say it well

- "Newton's great idea is that the Moon is falling, just like an apple; it moves sideways fast enough to keep missing."
- "Newton made the universe look like a clock. Chaos showed that even a perfect clock can be impossible to forecast if it is sensitive enough."
- "Einstein did not throw Newton away. He showed where Newton stops working; for almost everything we build, Newton is still the right tool."`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Stories to tell with care",
          md: md`- **The apple** is from Newton's own late-life account to William Stukeley (published 1752). The bump on the head is a later invention.
- **Laplace and Napoleon** ("I had no need of that hypothesis") has no reliable contemporary record.
- **Lorenz's rounding** (0.506127 entered as 0.506) is how Lorenz himself told it in later accounts; the details of the original printout are as he remembered them.`,
        },
        {
          kind: "question",
          question: {
            id: "pl15-l01-p1",
            type: "short",
            prompt: md`Your 10-year-old nephew asks: "If the Earth pulls everything down, why do astronauts float, and why doesn't the space station fall?" Write what you would say (about 80 to 120 words), in plain words, using Newton's cannon idea.`,
            rubric: [
              "States that gravity is still strong at the station (most of its surface value), so 'no gravity' is wrong.",
              "Explains that the station and astronauts are falling together (free fall), which is why they feel weightless.",
              "Uses the cannon or sideways-speed idea: the station moves sideways so fast that the Earth curves away as it falls.",
              "Gives a sense of the speed (about 8 km/s or 90-minute laps) or a simple analogy.",
              "Language suitable for a 10-year-old, accurate and short.",
            ],
            modelAnswer: md`"Gravity up there is almost as strong as here. The astronauts float because they and the station are all falling together, like when a lift drops fast and your tummy feels light. So why don't they crash? Imagine throwing a ball sideways from a giant mountain. Throw it faster and it lands further away. Throw it fast enough, about 8 kilometres every second, and the ground curves away just as fast as the ball falls, so it never lands. That is what the station does. It goes round the whole Earth in about an hour and a half, falling all the way and always missing."`,
            explanation: md`The two ideas a child must leave with: weightless means falling, and orbiting means falling while moving sideways fast enough to miss.`,
            concepts: ["pl15.universal-gravitation", "pl15.newtons-laws"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without equations, why Newton's laws are exact but the weather three weeks from now is impossible to predict.",
          keyPoints: [
            "Newton's laws are deterministic: the present state fixes the future.",
            "Laplace drew the conclusion that a perfect calculator could predict everything.",
            "In chaotic systems tiny differences in the starting state grow very fast (exponentially).",
            "We can never measure the starting state perfectly, so forecasts drift away from reality after a while.",
            "Stable systems like the planets can be predicted far ahead; the atmosphere cannot beyond about ten days.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl15-l01-q1",
      type: "mcq",
      prompt: "Why does the Moon not crash into the Earth?",
      options: [
        "Gravity does not reach that far",
        "It is falling towards the Earth all the time but moves sideways fast enough to keep missing",
        "The Sun's gravity cancels the Earth's",
        "It has no mass, so gravity does not act on it",
      ],
      answer: 1,
      explanation: md`An orbit is a continuous fall combined with sideways motion. The Moon curves towards the Earth at about 0.0027 m/s², exactly what the inverse-square law predicts at 60 Earth radii.`,
      concepts: ["pl15.universal-gravitation"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl15-l01-q2",
      type: "numeric",
      prompt: md`Gravity at the Earth's surface is 9.81 m/s². What is it at 3 Earth radii from the Earth's centre?`,
      answer: 1.09,
      tolerance: { abs: 0.02 },
      unit: "m/s²",
      explanation: md`Three times the distance gives $1/3^2 = 1/9$ of the pull: $9.81/9 = 1.09$ m/s².`,
      concepts: ["pl15.universal-gravitation"],
      difficulty: 1,
    },
    {
      id: "pl15-l01-q3",
      type: "numeric",
      prompt: md`A 1,500 kg car brakes from 100 km/h to rest in 4.0 s at a steady rate. What average braking force acts on it, in newtons?`,
      answer: 10417,
      tolerance: { rel: 0.03 },
      unit: "N",
      explanation: md`$100$ km/h $= 27.8$ m/s, so $a = 27.8/4 = 6.94$ m/s² and $F = ma = 1500\times6.94 \approx 10{,}400$ N.`,
      concepts: ["pl15.newtons-laws"],
      difficulty: 2,
    },
    {
      id: "pl15-l01-q4",
      type: "order",
      prompt: "Put these events in order, oldest first.",
      items: [
        "Copernicus proposes a Sun-centred system",
        "Kepler shows planets move in ellipses",
        "Newton publishes the Principia",
        "Halley's comet returns as predicted",
        "Neptune is found where the maths said it would be",
      ],
      explanation: md`1543, 1609, 1687, 1758, 1846. Each step built on the last: Kepler's ellipses were what Newton's gravity had to explain, and Newton's laws made the later predictions possible.`,
      concepts: ["pl15.universal-gravitation"],
      difficulty: 1,
    },
    {
      id: "pl15-l01-q5",
      type: "mcq",
      prompt: "Weather forecasts are poor beyond about ten days, yet eclipses can be predicted centuries ahead. Which idea explains the difference?",
      options: [
        "Newton's laws do not apply to air",
        "Quantum uncertainty in the air molecules",
        "Chaos: the atmosphere magnifies tiny errors in the starting state much faster than the solar system does",
        "Meteorologists use less accurate computers than astronomers",
      ],
      answer: 2,
      explanation: md`Both systems obey deterministic laws. The atmosphere is chaotic on a timescale of days, so small measurement errors grow quickly; the planets' motion is far less sensitive over centuries.`,
      concepts: ["pl15.chaos", "pl15.clockwork-universe"],
      difficulty: 2,
    },
    {
      id: "pl15-l01-q6",
      type: "decision",
      prompt: md`In a meeting, a colleague says: "Einstein proved Newton wrong, so why do engineers still learn Newton?" Your best answer?`,
      options: [
        { text: "Agree that Newton is obsolete and only taught for history.", score: 0, feedback: "Wrong: Newtonian mechanics is used every day for structures, vehicles and most spacecraft." },
        { text: "Say Newton's laws are an extremely accurate approximation at everyday speeds and gravity; Einstein's theory is needed only for very high speeds, strong gravity or very precise timing such as GPS.", score: 1, feedback: "Right: a theory can be superseded and still be the correct tool inside its domain." },
        { text: "Say Einstein was wrong and Newton is the true theory.", score: 0, feedback: "Relativity passes every test so far, from Mercury's orbit to GPS clocks." },
      ],
      explanation: md`Science often keeps an old theory as a limiting case of the new one. Newton is what relativity becomes when speeds are small compared with light and gravity is weak.`,
      concepts: ["pl15.newtons-laws"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl15-l01-f1", front: "Newton's first law (inertia) in one sentence", back: "A body keeps moving in a straight line at steady speed, or stays at rest, unless a net force acts on it.", concepts: ["pl15.newtons-laws"] },
    { id: "pl15-l01-f2", front: "Newton's second law as a formula", back: md`$F = ma$: net force equals mass times acceleration.`, concepts: ["pl15.newtons-laws"] },
    { id: "pl15-l01-f3", front: "Universal gravitation: what happens to the force when the distance doubles?", back: "It falls to a quarter (inverse-square law).", concepts: ["pl15.universal-gravitation"] },
    { id: "pl15-l01-f4", front: "Why do a heavy and a light ball fall together in a vacuum?", back: "Gravity's pull is proportional to mass, and so is the force needed to accelerate it; the mass cancels.", concepts: ["pl15.universal-gravitation"] },
    { id: "pl15-l01-f5", front: "Newton's Moon test: what did he compare?", back: md`The Moon's actual curving towards Earth (about 0.0027 m/s²) with $g/60^2$ for a body 60 Earth radii away: they match.`, concepts: ["pl15.universal-gravitation"] },
    { id: "pl15-l01-f6", front: "Why do astronauts on the space station float?", back: "They are in free fall with the station; gravity there is still about 88 % of its surface value.", concepts: ["pl15.universal-gravitation"] },
    { id: "pl15-l01-f7", front: "Who and when: the Principia", back: "Isaac Newton, 1687, printed at Edmond Halley's expense.", concepts: ["pl15.newtons-laws"] },
    { id: "pl15-l01-f8", front: "Laplace's demon", back: "An imagined intellect that knows every particle and force at one instant and so could compute the whole future (Laplace, 1814).", concepts: ["pl15.clockwork-universe"] },
    { id: "pl15-l01-f9", front: "Chaos in one sentence", back: "In some deterministic systems tiny differences in the starting state grow exponentially, so long-range prediction fails.", concepts: ["pl15.chaos"] },
    { id: "pl15-l01-f10", front: "Which discovery in 1846 made Newton's gravity look infallible?", back: "Neptune, found by Galle where Le Verrier had calculated it must be from Uranus's wobbles.", concepts: ["pl15.universal-gravitation"] },
    { id: "pl15-l01-f11", front: "When does Newton's physics fail?", back: "At speeds near light, in very strong gravity, for very precise timing (GPS), and for atoms (quantum mechanics).", concepts: ["pl15.newtons-laws"] },
    { id: "pl15-l01-f12", front: "In your work, where does chaos make a forecast honest only for a short horizon?", back: "Dust storm and weather forecasts for a solar plant, and any long-range schedule or market forecast: give ranges, not points.", concepts: ["pl15.chaos"] },
  ],
};

export default lesson;
