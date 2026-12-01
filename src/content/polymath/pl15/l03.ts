import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl15-l03",
  title: "Fields, light and relativity: from Maxwell to GPS",
  summary:
    "How Faraday's invisible fields and Maxwell's equations revealed that light is an electromagnetic wave, why the fixed speed of light forced Einstein to rebuild space and time, what E = mc² really says, and how general relativity bends time itself. The GPS in your phone is the proof you carry every day.",
  minutes: 30,
  takeaway:
    "Light always travels at the same speed for everyone, so time and space must stretch instead: moving clocks and clocks higher above the Earth run at different rates, and GPS works only because engineers correct for it.",
  apply:
    "This week, open the maps app on your phone and, when it shows your position, explain to one person (in one minute) why the satellites' clocks would put you kilometres off within a day without Einstein's two corrections. Note what question they asked back.",
  objectives: [
    "You can explain what a field is and how Maxwell showed that light is an electromagnetic wave.",
    "You can state the two postulates of special relativity and compute time dilation with the Lorentz factor.",
    "You can explain what E = mc² means, compute energies from it and correct the common myths around it.",
    "You can explain the two relativistic effects on GPS clocks, their signs and their sizes.",
  ],
  concepts: [
    { id: "pl15.fields", name: "Fields and electromagnetic waves", description: "A field is a property of space at every point (Faraday). Maxwell's equations (1865) unified electricity and magnetism and predicted waves travelling at the speed of light: light is an electromagnetic wave.", competency: "pl-science", related: ["pl15.special-relativity", "pl15.photons"] },
    { id: "pl15.special-relativity", name: "Special relativity and time dilation", description: "The laws of physics and the speed of light are the same for all observers moving steadily (Einstein, 1905). Consequence: a moving clock runs slow by the Lorentz factor γ = 1/√(1 − v²/c²).", competency: "pl-science", related: ["pl15.fields", "pl15.mass-energy", "pl15.general-relativity"] },
    { id: "pl15.mass-energy", name: "Mass-energy equivalence (E = mc²)", description: "Mass is a form of energy: a body's rest energy equals its mass times the speed of light squared. One gram corresponds to about 9 × 10¹³ joules (Einstein, 1905).", competency: "pl-science", related: ["pl15.special-relativity", "pl15.energy-conservation"] },
    { id: "pl15.general-relativity", name: "General relativity (gravity as curved spacetime)", description: "Gravity is the curvature of space and time by mass and energy (Einstein, 1915). Clocks deeper in a gravitational field run slower; light bends near the Sun; Mercury's orbit precesses.", competency: "pl-science", related: ["pl15.special-relativity", "pl15.universal-gravitation"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Light, fields and the rebuilding of time",
      blocks: [
        {
          kind: "md",
          md: md`### The puzzle

Your phone finds your position from radio signals sent by satellites about 20,000 km up. Each signal says "I am here, and it is now exactly this time". The phone measures how late the signals arrive, and since radio waves travel at about 300,000 km per second, **one millionth of a second of clock error means about 300 m of position error**.

Here is the strange part: the clocks on those satellites, built to be perfect, would gain about **38 millionths of a second every day** compared with clocks on the ground if engineers did nothing. Not because of a fault, but because time itself runs at a different rate up there. To see why, we need two ideas from the nineteenth century (fields and light) and two from Albert Einstein (special and general relativity).`,
        },
        {
          kind: "timeline",
          title: "From a compass needle to the GPS constellation",
          events: [
            { year: 1831, label: "Faraday discovers electromagnetic induction" },
            { year: 1865, label: "Maxwell: light is an electromagnetic wave" },
            { year: 1887, label: "Michelson and Morley find no ether wind", detail: "Hertz produces radio waves in the lab in the same period (1886 to 1888)." },
            { year: 1905, label: "Einstein: special relativity and E = mc²" },
            { year: 1915, label: "Einstein: general relativity" },
            { year: 1919, label: "Eclipse expedition sees starlight bend" },
            { year: 1971, label: "Atomic clocks flown round the world", detail: "Hafele and Keating confirm time dilation on airliners." },
            { year: 1978, label: "First GPS satellite launched" },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Faraday and Maxwell?",
          md: md`**Michael Faraday** (1791 to 1867) was the son of a London blacksmith who left school early and became a bookbinder's apprentice, educating himself from the books he bound. Working at the Royal Institution in London, at the height of Britain's industrial age, he discovered in **1831** that a changing magnetic field makes an electric current: **induction**, the principle of every generator and transformer in Kuwait's grid. Lacking mathematics, he pictured invisible "lines of force" filling space. **James Clerk Maxwell** (1831 to 1879), a Scottish mathematical physicist, turned Faraday's pictures into a set of equations, published in **1865**.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: fields, and light as a wave in them

**Statement:** a **field** is something that has a value at every point in space, like the temperature everywhere in a room. Electric charges create electric fields; currents and magnets create magnetic fields; and a **changing** field of one kind creates the other.

**The great unification:** Maxwell's equations showed that a changing electric field and a changing magnetic field can sustain each other and travel through empty space as a **wave**. He calculated its speed from two constants measured in the lab with batteries and coils. The answer, $c = 1/\sqrt{\mu_0\varepsilon_0}$, came out at about 300,000 km/s: the measured speed of light. Light, he concluded, is an electromagnetic wave. Radio, microwaves, infrared, X-rays and gamma rays are the same thing at different wavelengths. In 1886 to 1888 the German physicist **Heinrich Hertz** made and detected radio waves in his laboratory, confirming the prediction; the unit of frequency carries his name.`,
        },
        {
          kind: "explain",
          prompt: "Maxwell never measured light in his own work on electromagnetism. Explain how he could still conclude that light is an electromagnetic wave.",
          answer: "His equations predicted that electric and magnetic fields could travel together as a wave, and gave its speed from two constants measured with electrical and magnetic experiments. That predicted speed matched the independently measured speed of light, about 300,000 km/s. Such a coincidence was too precise to be chance, so he concluded light is that wave. Hertz later confirmed electromagnetic waves directly.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Albert Einstein?",
          md: md`**Albert Einstein** (1879 to 1955) was born in Germany to a secular Jewish family and studied in Zurich. Unable to get a university post, he worked from 1902 as a technical examiner at the Swiss patent office in Bern. In **1905**, aged 26, he published four papers that changed physics: on light coming in packets (lesson 4), on the jiggling of small particles that proved atoms exist, on **special relativity**, and on **E = mc²**. In **1915**, in Berlin during the First World War, he completed **general relativity**. He received the 1921 Nobel Prize in Physics, cited mainly for the light-packet work. When the Nazis took power in 1933 he left Germany for Princeton in the United States, where he lived until his death.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: special relativity, the speed of light is the same for everyone

Nineteenth-century physicists assumed light waves travelled through an invisible medium, the **ether**, so the Earth's motion through it should change the measured speed of light. In 1887 the Americans **Albert Michelson** and **Edward Morley**, in Cleveland, built an instrument sensitive enough to see the difference. They found nothing.

Einstein in 1905 took this at face value with two postulates:

1. The laws of physics are the same for everyone moving at a steady velocity.
2. The speed of light in vacuum is the same for every such observer, about 300,000 km/s.

If the speed is fixed, something else must give: **time and length**. A clock moving relative to you ticks slower by the **Lorentz factor**:`,
        },
        { kind: "equation", formula: "pl15-lorentz-factor" },
        {
          kind: "chart",
          chart: "line",
          title: "Time dilation is negligible until you approach light speed",
          xKey: "v",
          xLabel: "Speed as a fraction of the speed of light",
          yLabel: "Lorentz factor γ (how many times slower a moving clock ticks)",
          series: [{ key: "gamma", label: "γ = 1/√(1 − v²/c²)" }],
          data: [
            { v: 0, gamma: 1 },
            { v: 0.1, gamma: 1.005 },
            { v: 0.3, gamma: 1.048 },
            { v: 0.5, gamma: 1.155 },
            { v: 0.7, gamma: 1.4 },
            { v: 0.8, gamma: 1.667 },
            { v: 0.9, gamma: 2.294 },
            { v: 0.95, gamma: 3.203 },
            { v: 0.99, gamma: 7.089 },
          ],
          caption: "A satellite at 3.9 km/s has v/c of about 0.000013: γ differs from 1 by less than one part in ten billion, yet that is enough to matter for GPS.",
        },
        {
          kind: "md",
          md: md`**The evidence is everyday.** Cosmic rays hitting the upper atmosphere create particles called **muons**, which decay with an average life of 2.2 millionths of a second. Travelling at 99.5 % of light speed, a muon should cover only about 660 m before decaying, yet huge numbers reach the ground from 10 to 15 km up. With $\gamma \approx 10$ their clocks run ten times slow as seen from the ground, so they travel about 6.6 km on average before decaying, and enough survive the trip to be counted. Particle accelerators see the same effect every day.

### Idea 3: E = mc²

In a three-page follow-up paper in September 1905, Einstein showed that if a body gives off energy $E$ as light, its mass falls by $E/c^2$. Mass is a form of energy:`,
        },
        { kind: "equation", formula: "pl15-mass-energy" },
        {
          kind: "md",
          md: md`Because $c^2$ is enormous ($9\times10^{16}$ m²/s²), a tiny mass holds vast energy: **one gram** is $9\times10^{13}$ J, about 25 GWh, roughly a full day of output from a 1,000 MW power station. In practice no process turns all its mass into energy. Nuclear fission of uranium releases about 0.1 % of the fuel's mass as energy; chemical burning releases less than a billionth, far too small to weigh. The Sun turns about 4.3 million tonnes of mass into sunlight every second, and has done so for 4.6 billion years.

### Idea 4: general relativity, gravity slows time

In 1915 Einstein extended relativity to gravity. Gravity, in his theory, is not a force pulling across space but the **curvature of space and time** by mass and energy; objects follow the straightest possible paths through curved spacetime. Three classic consequences: light bends as it passes the Sun (measured in **1919**), Mercury's orbit turns 43 arcseconds per century more than Newton predicts (explained exactly), and **clocks deeper in gravity run slower**. A clock on the ground ticks slightly slower than one 20,000 km up.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "The 1919 eclipse and Einstein's fame",
          md: md`In **May 1919**, six months after the First World War ended, two British expeditions organised by Arthur Eddington and the Astronomer Royal Frank Dyson photographed stars near the Sun during a total eclipse, from Sobral in Brazil and the island of Príncipe off West Africa. Starlight passing the Sun appeared shifted by about the amount general relativity predicted, twice Newton's value. The announcement in London in November 1919 made headlines worldwide: a German theory confirmed by British scientists just after the war. Historians have since debated whether the 1919 data were strong enough on their own; later eclipses and modern radio measurements confirm the prediction precisely.`,
        },
        {
          kind: "flow",
          title: "Why GPS needs Einstein",
          steps: [
            { label: "Satellites move at about 3.9 km/s", detail: "Special relativity: their clocks run slow by about 7 μs per day." },
            { label: "Satellites sit higher in Earth's gravity", detail: "General relativity: their clocks run fast by about 45 μs per day." },
            { label: "Net effect: fast by about 38 μs per day", detail: "Gravity wins over speed at this altitude." },
            { label: "Uncorrected, ranges drift by about 11 km a day", detail: "38 μs times the speed of light." },
            { label: "Fix: slow the clocks before launch", detail: "Their 10.23 MHz is set to 10.22999999543 MHz, so they tick correctly in orbit." },
          ],
          caption: "The two effects have opposite signs; the receiver also applies a small correction for each satellite's slightly elliptical orbit.",
        },
        {
          kind: "explain",
          prompt: "Special relativity says the GPS satellites' clocks run slow; general relativity says they run fast. Explain why the net result is fast, and why both must be included.",
          answer: "The satellites move at about 3.9 km/s, which slows their clocks by about 7 microseconds a day (special relativity). But they are also 20,000 km higher in Earth's gravity, where time runs faster than on the ground, by about 45 microseconds a day (general relativity). The gravity effect is larger at that altitude, so the net drift is about 38 microseconds a day fast. Leaving out either effect would leave an error of kilometres a day.",
        },
        { kind: "sources", refs: ["pl15-r5", "pl15-r6"] },
      ],
    },
    {
      layer: "applied",
      title: "Relativity with real numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The GPS clock budget",
          given: md`GPS satellites orbit at radius $r = 26{,}560$ km (about 20,200 km altitude). Earth: $GM = 3.986\times10^{14}$ m³/s², radius $R = 6{,}371$ km. Speed of light $c = 3.00\times10^8$ m/s. One day is 86,400 s.`,
          steps: [
            { md: md`**Orbital speed:** $v = \sqrt{GM/r} = \sqrt{3.986\times10^{14}/2.656\times10^7} = 3{,}874$ m/s.` },
            { md: md`**Special relativity (speed):** for small speeds the clock loses the fraction $v^2/2c^2 = 3874^2/(2\times9\times10^{16}) = 8.35\times10^{-11}$. Per day: $8.35\times10^{-11}\times86{,}400 = 7.2$ μs slow.` },
            { md: md`**General relativity (height):** the clock gains the fraction $\frac{GM}{c^2}\left(\frac{1}{R} - \frac{1}{r}\right) = 4.43\times10^{-3}\times(1.570 - 0.377)\times10^{-7} = 5.29\times10^{-10}$. Per day: 45.7 μs fast.` },
            { md: md`**Net:** $45.7 - 7.2 = 38.5$ μs fast per day.` },
            { md: md`**As a distance:** $38.5\times10^{-6}\times3\times10^8 \approx 11{,}500$ m, about 11.5 km per day.` },
          ],
          result: md`About 38 μs a day, which as light-travel distance is over 11 km a day. Engineers lower the satellites' clock frequency by about 4.5 parts in ten billion before launch. The popular "GPS would be 10 km off per day" is a fair way to show the size of the effect; in a real receiver the errors would show up in a more complicated way, but the system would quickly become useless.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: E = mc² against a power station",
          given: md`Take one gram of mass, $m = 0.001$ kg, and $c = 3.00\times10^8$ m/s. Compare its energy with a 1,000 MW power station running for 24 hours. 1 GWh $= 3.6\times10^{12}$ J.`,
          steps: [
            { md: md`$E = mc^2 = 0.001\times(3.00\times10^8)^2$.` },
            { md: md`$E = 9.0\times10^{13}$ J.`, hidden: true, check: { prompt: "Energy of one gram (J), enter in units of 10^13 J", answer: 9.0, tolerance: { abs: 0.1 } } },
            { md: md`In GWh: $9.0\times10^{13}/3.6\times10^{12}$.` },
            { md: md`$= 25$ GWh.`, hidden: true, check: { prompt: "Energy of one gram (GWh)", answer: 25, unit: "GWh", tolerance: { abs: 0.5 } } },
            { md: md`The station: $1{,}000$ MW $\times 24$ h $= 24$ GWh.` },
          ],
          result: md`One gram of mass, fully converted, equals about one day of a large power station's output. Fission releases only about 0.1 % of the fuel's mass, so a reactor needs about a kilogram of uranium fissioned for the same energy: millions of times less fuel mass than coal for the same energy.`,
        },
        {
          kind: "md",
          md: md`### Which idea is this?

| Observation | Idea |
|---|---|
| A transformer steps 132 kV down to 33 kV | Faraday's induction (fields), not relativity |
| Radio, Wi-Fi and sunlight are the same kind of thing | Maxwell: electromagnetic waves of different wavelengths |
| Muons from the upper atmosphere reach the ground | Special relativity: time dilation |
| The Sun loses about 4 million tonnes a second | $E = mc^2$: mass carried away as light |
| A clock at sea level runs slower than one on a mountain | General relativity: gravity slows time |
| You feel tired after flying to London | **Non-example:** jet lag is biology, not relativity (the time dilation on that flight is tens of nanoseconds) |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misconceptions",
          md: md`- **"Everything is relative."** Relativity is built on what is **not** relative: the speed of light and the laws of physics are the same for everyone. It says nothing about morals or opinions.
- **"Time dilation is just clocks malfunctioning."** It affects every process: atomic clocks, muon decay, ageing. Astronauts returning from six months on the space station have aged about 0.005 s less than people on the ground.
- **"E = mc² is about bombs."** It applies to all energy changes. A charged phone battery is heavier by a mass far too small to measure; nuclear reactions just make the effect large.
- **"Einstein built the atomic bomb."** He signed a 1939 letter, drafted by the physicist Leó Szilárd, warning President Roosevelt that Germany might build one. He did not work on the Manhattan Project, the secret US programme (1942 to 1946) that built the bombs used on Hiroshima and Nagasaki in August 1945, and he later said he regretted signing.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using relativity in conversation and at work",
      blocks: [
        {
          kind: "md",
          md: md`### Where it shows up in your world

- **The grid:** synchronised measurements across a transmission network (phasor measurement units, which compare voltage angles at substations hundreds of kilometres apart) are commonly time-stamped from GPS. The time they get is relativity-corrected.
- **Solar plant surveys:** precision GPS surveying of a site layout relies on the same corrected clocks.
- **Nuclear power debates:** $E = mc^2$ is why a small mass of fuel can power a city, and why the waste question is about radioactivity, not volume.

### Say it well

- "Einstein's starting point was simple: the speed of light is the same for everyone. Everything strange about relativity follows from that."
- "Your phone's GPS is the everyday proof: the satellite clocks run about 38 microseconds a day fast, and without correcting for Einstein the positions would drift by kilometres within a day."
- "E = mc² says mass is a form of energy. One gram, fully converted, is a day of a big power station."`,
        },
        {
          kind: "question",
          question: {
            id: "pl15-l03-p1",
            type: "short",
            prompt: md`A friend at a diwaniya says: "Relativity is just theory, it has nothing to do with real life." Write a respectful reply of 80 to 120 words that uses GPS as evidence, with the two effects, their directions and rough sizes.`,
            rubric: [
              "Respectful opening, no lecturing.",
              "Names both effects: speed slows the satellite clocks (special relativity), height in weaker gravity speeds them up (general relativity).",
              "Gives rough sizes: about 7 μs/day slow, about 45 μs/day fast, net about 38 μs/day fast.",
              "Converts to a consequence: kilometres of position error per day if uncorrected; clocks are adjusted before launch.",
              "Clear, natural spoken English.",
            ],
            modelAnswer: md`"I used to think so too, but you use it every time you open Google Maps. The GPS satellites carry atomic clocks. Because they move fast, Einstein's special relativity makes them tick slower, by about 7 millionths of a second a day. Because they are high up, where gravity is weaker, general relativity makes them tick faster, by about 45. Overall they gain about 38 millionths of a second a day. That sounds tiny, but signals travel 300 metres in a millionth of a second, so positions would drift by around ten kilometres a day. So the engineers set the clocks slightly slow before launch. Relativity is in your pocket."`,
            explanation: md`The strength of the answer is the chain: two effects, opposite signs, a net number, and a consequence anyone can picture.`,
            concepts: ["pl15.special-relativity", "pl15.general-relativity"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a curious teenager why, if the speed of light is the same for everyone, a moving clock must run slow.",
          keyPoints: [
            "Imagine a light clock: a pulse bouncing between two mirrors; each bounce is a tick.",
            "Seen by someone the clock is moving past, the light travels a longer, slanted path between the mirrors.",
            "Since light's speed is the same for that observer, the longer path takes longer, so the ticks are slower.",
            "All processes in the moving system slow down the same way, not just this clock.",
            "The effect is tiny at everyday speeds and large near light speed (Lorentz factor).",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl15-l03-q1",
      type: "mcq",
      prompt: "Without corrections, GPS satellite clocks would run fast compared with ground clocks by about 38 microseconds a day. What is the main reason?",
      options: [
        "Their speed makes them run fast (special relativity)",
        "They sit higher in Earth's gravity, where time runs faster (general relativity), which outweighs the slowing from their speed",
        "Cosmic rays damage the clocks",
        "The Sun's heat speeds up the electronics",
      ],
      answer: 1,
      explanation: md`Speed slows them by about 7 μs/day; weaker gravity speeds them up by about 45 μs/day. The net is about 38 μs/day fast.`,
      concepts: ["pl15.general-relativity", "pl15.special-relativity"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl15-l03-q2",
      type: "numeric",
      prompt: md`A spacecraft passes you at 80 % of the speed of light. By what factor does its clock run slow, as seen by you? (Compute the Lorentz factor.)`,
      answer: 1.667,
      tolerance: { abs: 0.01 },
      explanation: md`$\gamma = 1/\sqrt{1 - 0.8^2} = 1/\sqrt{0.36} = 1/0.6 = 1.667$.`,
      concepts: ["pl15.special-relativity"],
      difficulty: 2,
    },
    {
      id: "pl15-l03-q3",
      type: "numeric",
      prompt: md`If 2 grams of mass were converted completely into energy, how many GWh would that be? (Use $c = 3.0\times10^8$ m/s and 1 GWh $= 3.6\times10^{12}$ J.)`,
      answer: 50,
      tolerance: { rel: 0.02 },
      unit: "GWh",
      explanation: md`$E = 0.002\times9\times10^{16} = 1.8\times10^{14}$ J; $1.8\times10^{14}/3.6\times10^{12} = 50$ GWh.`,
      concepts: ["pl15.mass-energy"],
      difficulty: 2,
    },
    {
      id: "pl15-l03-q4",
      type: "mcq",
      prompt: "What convinced Maxwell that light is an electromagnetic wave?",
      options: [
        "He saw light deflected by a magnet",
        "The speed of the waves predicted by his equations, computed from electrical and magnetic constants, matched the measured speed of light",
        "Michelson and Morley's experiment",
        "Einstein's 1905 paper",
      ],
      answer: 1,
      explanation: md`Maxwell (1865) calculated $c = 1/\sqrt{\mu_0\varepsilon_0}$ from lab constants and found the speed of light. Michelson and Morley (1887) and Einstein (1905) came later.`,
      concepts: ["pl15.fields"],
      difficulty: 1,
    },
    {
      id: "pl15-l03-q5",
      type: "order",
      prompt: "Put these in order, oldest first.",
      items: [
        "Faraday discovers electromagnetic induction",
        "Maxwell publishes his electromagnetic theory of light",
        "Michelson and Morley fail to detect the ether",
        "Einstein publishes special relativity",
        "Eclipse measurements support general relativity",
      ],
      explanation: md`1831, 1865, 1887, 1905, 1919. The null result of 1887 was one of the puzzles that special relativity resolved.`,
      concepts: ["pl15.fields", "pl15.special-relativity"],
      difficulty: 1,
    },
    {
      id: "pl15-l03-q6",
      type: "multi",
      prompt: "Which statements are accurate? (Select all that apply.)",
      options: [
        "Relativity says the speed of light in vacuum is the same for all observers moving steadily.",
        "Einstein directed the Manhattan Project.",
        "E = mc² applies to chemical reactions too, though the mass change is far too small to measure.",
        "Clocks at higher altitude run slightly faster than clocks at sea level.",
        "Time dilation only affects mechanical clocks, not living things.",
      ],
      answer: [0, 2, 3],
      explanation: md`Einstein signed a warning letter in 1939 but did not work on the bomb. Time dilation affects every physical process, including ageing.`,
      concepts: ["pl15.special-relativity", "pl15.mass-energy", "pl15.general-relativity"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl15-l03-f1", front: "What is a field, in physics?", back: "A quantity with a value at every point in space, such as the electric or magnetic field.", concepts: ["pl15.fields"] },
    { id: "pl15-l03-f2", front: "Maxwell's great conclusion (1865)", back: "Light is an electromagnetic wave: travelling, mutually sustaining electric and magnetic fields.", concepts: ["pl15.fields"] },
    { id: "pl15-l03-f3", front: "The two postulates of special relativity", back: "The laws of physics are the same for all steadily moving observers; the speed of light is the same for all of them.", concepts: ["pl15.special-relativity"] },
    { id: "pl15-l03-f4", front: "Lorentz factor (formula)", back: md`$\gamma = 1/\sqrt{1 - v^2/c^2}$: a moving clock runs slow by this factor.`, concepts: ["pl15.special-relativity"] },
    { id: "pl15-l03-f5", front: "Why do cosmic-ray muons reach the ground although they decay in about 2.2 μs?", back: "Time dilation: at 99.5 % of light speed their clocks run about 10 times slow as seen from the ground.", concepts: ["pl15.special-relativity"] },
    { id: "pl15-l03-f6", front: "E = mc²: energy in one gram of mass", back: "About 9 × 10^13 J, or 25 GWh: a day of a 1,000 MW power station.", concepts: ["pl15.mass-energy"] },
    { id: "pl15-l03-f7", front: "General relativity in one sentence", back: "Gravity is the curvature of space and time by mass and energy (Einstein, 1915).", concepts: ["pl15.general-relativity"] },
    { id: "pl15-l03-f8", front: "GPS satellite clocks: net drift per day without correction", back: "About 38 μs fast (45 fast from gravity, 7 slow from speed).", concepts: ["pl15.general-relativity", "pl15.special-relativity"] },
    { id: "pl15-l03-f9", front: "Which experiment in 1887 found no ether?", back: "Michelson and Morley's: the speed of light did not change with the Earth's motion.", concepts: ["pl15.special-relativity"] },
    { id: "pl15-l03-f10", front: "Einstein's real role in the atomic bomb", back: "He signed a 1939 warning letter to Roosevelt; he did not work on the Manhattan Project.", concepts: ["pl15.mass-energy"] },
    { id: "pl15-l03-f11", front: "In Kuwait's grid, where is relativity quietly at work?", back: "GPS time-stamps for synchronised substation measurements (phasor measurement units) come from relativity-corrected satellite clocks.", concepts: ["pl15.general-relativity"] },
  ],
};

export default lesson;
