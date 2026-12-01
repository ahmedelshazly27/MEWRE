import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl15-l04",
  title: "The quantum world and the cosmos",
  summary:
    "Light comes in packets, which is why a solar cell works; the quantum world runs on probability and has a built-in limit to precision (Heisenberg). Then the largest scale: an expanding universe 13.8 billion years old, the echo of the Big Bang, the sheer size of what we can see, and the 95 % of it we do not understand (dark matter and dark energy).",
  minutes: 35,
  takeaway:
    "At the smallest scale nature is lumpy and probabilistic; at the largest, the universe has been expanding from a hot, dense state for 13.8 billion years, and about 95 % of its contents are still unexplained.",
  apply:
    "One clear night this week, away from city lights, find one bright star (Canopus, called Suhail, rises before dawn from late August; Betelgeuse and Aldebaran in winter evenings). Look up its distance and tell someone how many years ago the light you are seeing left it.",
  objectives: [
    "You can explain light quanta (E = hf) and use them to explain why a silicon solar cell ignores light beyond about 1.1 μm.",
    "You can state the uncertainty principle, explain why it is not just clumsy measurement, and say what 'quantum probability' means.",
    "You can explain the evidence for the Big Bang (expansion, the cosmic microwave background) and estimate the age of the universe from the Hubble constant.",
    "You can describe the scale of the universe and say honestly what we do not know: dark matter, dark energy, the Hubble tension.",
  ],
  concepts: [
    { id: "pl15.photons", name: "Light quanta (photons)", description: "Light is absorbed and emitted in packets of energy E = hf = hc/λ (Planck 1900, Einstein 1905). One photon frees one electron only if its energy exceeds a threshold: the photoelectric and photovoltaic effects.", competency: "pl-science", related: ["pl15.fields", "pl15.quantum-probability"] },
    { id: "pl15.uncertainty", name: "The uncertainty principle", description: "Position and momentum cannot both be sharply defined: Δx·Δp ≥ ħ/2 (Heisenberg, 1927). A property of nature, not of clumsy instruments; negligible for everyday objects.", competency: "pl-science", related: ["pl15.quantum-probability"] },
    { id: "pl15.quantum-probability", name: "Quantum probability", description: "Quantum theory predicts only the probabilities of outcomes of single events (Born, 1926), though those probabilities are extremely precise. The end of Laplace's demon at the atomic scale.", competency: "pl-science", related: ["pl15.uncertainty", "pl15.clockwork-universe"] },
    { id: "pl15.big-bang", name: "The Big Bang and cosmic expansion", description: "The universe has expanded from a hot, dense state about 13.8 billion years ago. Evidence: galaxies recede faster the further they are (Lemaître 1927, Hubble 1929), the cosmic microwave background (1965), light-element abundances.", competency: "pl-science", related: ["pl15.dark-universe", "pl15.arrow-of-time"] },
    { id: "pl15.dark-universe", name: "Dark matter and dark energy", description: "Ordinary matter is about 5 % of the universe's energy content; unseen dark matter about 27 % (inferred from gravity) and dark energy about 68 % (driving accelerating expansion, found 1998). Their nature is unknown.", competency: "pl-science", related: ["pl15.big-bang"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The very small and the very large",
      blocks: [
        {
          kind: "md",
          md: md`### Two puzzles

**The small one.** A silicon solar cell turns sunlight into current. Shine a very bright beam of infrared light of wavelength 1.3 μm on it: no current at all. Shine a dim blue light: current flows at once. If light were only a wave, more brightness should mean more energy delivered and, eventually, current. Why does the colour matter more than the brightness?

**The big one.** On a dark desert night you can see a faint smudge in the constellation Andromeda. It is a galaxy of perhaps a trillion stars, and the light reaching your eye left it about **2.5 million years ago**. How do we know such distances, and how old is the universe that contains it?`,
        },
        {
          kind: "timeline",
          title: "Quanta and the cosmos",
          events: [
            { year: 964, label: "Al-Sufi records the Andromeda 'little cloud'", detail: "The first known written record of another galaxy." },
            { year: 1900, label: "Planck: energy comes in quanta" },
            { year: 1905, label: "Einstein: light itself comes in packets" },
            { year: 1913, label: "Bohr's quantum model of the atom" },
            { year: 1927, label: "Heisenberg's uncertainty principle; Lemaître's expanding universe" },
            { year: 1929, label: "Hubble: distant galaxies recede faster" },
            { year: 1933, label: "Zwicky: clusters hold unseen mass" },
            { year: 1965, label: "Penzias and Wilson find the Big Bang's afterglow" },
            { year: 1998, label: "The expansion is accelerating: dark energy" },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who made quantum physics, and what was going on?",
          md: md`In **1900** the German physicist **Max Planck** found he could explain the colours of glowing hot objects only by assuming energy is given off in fixed packets, **quanta**; he saw it as a mathematical trick. In **1905** Einstein said light really comes in packets (later called **photons**). In **1913** the Danish physicist **Niels Bohr** built a quantum model of the atom. The full theory came in the mid-1920s from young physicists in Germany and Bohr's institute in Copenhagen, in the unstable years of Germany's Weimar Republic after the First World War: **Werner Heisenberg** (aged 23 in 1925), **Erwin Schrödinger** (Austrian, his wave equation in 1926) and **Max Born** (who in 1926 gave the waves their meaning as probabilities). Many of them, including Born and Einstein, later fled Nazi Germany.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: light comes in packets

**Statement:** light is absorbed and emitted in packets (**photons**) whose energy depends only on the frequency $f$, or wavelength $\lambda$:`,
        },
        { kind: "equation", formula: "pl15-photon-energy" },
        {
          kind: "md",
          md: md`In convenient units, $E$ in electronvolts $\approx 1240/\lambda$ in nanometres. Red light at 700 nm: 1.77 eV per photon; violet at 400 nm: 3.1 eV.

**Why colour beats brightness.** One photon frees at most one electron, and only if it has enough energy. In silicon, an electron needs about **1.12 eV** to break free and carry current (the **band gap**). Any photon with less, meaning a wavelength longer than $1240/1.12 \approx 1{,}107$ nm, passes through or warms the cell, however bright the beam. Brightness means more photons, not stronger ones. This is the **photoelectric effect** that Einstein explained in 1905, and the **photovoltaic effect** in every solar panel is its cousin. Photons with much more than 1.12 eV free an electron too, but the extra energy is lost as heat: together these two losses set the **Shockley-Queisser limit**: about 33 % for a single-junction cell with the best possible band gap, and in practice about 29 % for silicon once its other unavoidable losses are included.`,
        },
        {
          kind: "explain",
          prompt: "Using photons, explain why a very bright infrared lamp at 1,300 nm produces no current in a silicon solar cell, while a dim blue LED does.",
          answer: "Light delivers energy one photon at a time, and each photon's energy is set by its wavelength (E ≈ 1240/λ in eV with λ in nm). A 1,300 nm photon carries about 0.95 eV, below silicon's 1.12 eV band gap, so no single photon can free an electron, however many arrive. A blue photon carries about 2.6 eV, more than enough, so even a dim blue light frees some electrons and makes current.",
        },
        {
          kind: "md",
          md: md`### Idea 2: uncertainty and probability

**Statement (Heisenberg, 1927):** a particle cannot have both a sharply defined position and a sharply defined momentum (mass times velocity). The product of their spreads has a floor:`,
        },
        { kind: "equation", formula: "pl15-uncertainty" },
        {
          kind: "md",
          md: md`$\hbar$ (h-bar) is tiny, about $1.05\times10^{-34}$ J·s, so this never matters for everyday things: a 0.1 kg ball located to within 1 mm has a velocity uncertainty of about $5\times10^{-31}$ m/s. For an electron confined to an atom, about $10^{-10}$ m across, the velocity spread is at least about 580 km/s. This is why electrons do not simply fall into the nucleus: squeezing them into a smaller space would give them more motion, not less. It is a reason atoms have a size at all.

**It is not clumsy measurement.** The popular explanation ("looking at an electron with light kicks it") was one of Heisenberg's own early illustrations, but the modern understanding is deeper: in quantum theory a particle does not **have** a precise position and momentum at the same time to be disturbed.

**Probability.** Quantum theory predicts outcomes only as probabilities (Max Born, 1926). It can say that a radioactive atom has a 50 % chance of decaying within its half-life, never **when** this atom will decay. Those probabilities are extraordinarily precise and the theory has passed every test, but at the atomic scale Laplace's demon (lesson 1) has nothing to calculate. Einstein disliked this; in a 1926 letter to Born he wrote that he was convinced "He" does not throw dice, usually quoted as "God does not play dice". The experiments since have sided with Born.`,
        },
        {
          kind: "explain",
          prompt: "Why is it wrong to say that the uncertainty principle is just about our instruments disturbing what we measure?",
          answer: "The disturbance picture suggests the particle has an exact position and momentum that we simply cannot see without disturbing it. Quantum theory says the particle does not have both sharp values at once; the spread is a property of its state, present before any measurement. That is why the principle also explains things nobody is measuring, such as why atoms do not collapse.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were al-Sufi, Lemaître and Hubble?",
          md: md`**Abd al-Rahman al-Sufi** (903 to 986) was a Persian astronomer who worked for the Buyid rulers of Iran, in Isfahan and Shiraz. His *Book of Fixed Stars* (about 964) combined Ptolemy's star catalogue with Arab star lore, and describes a "little cloud" in Andromeda: the first known record of another galaxy. Many star names we use today, such as Aldebaran, Altair and Deneb, come from Arabic. A thousand years later, astronomers still did not know whether such smudges were inside our galaxy. **Georges Lemaître** (1894 to 1966), a Belgian Catholic priest and physicist, showed in **1927** that Einstein's equations allow an expanding universe and that distant galaxies should recede faster. In **1929** the American astronomer **Edwin Hubble** (1889 to 1953), at Mount Wilson Observatory in California, published measurements showing just that.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the expanding universe and the Big Bang

**The observation:** light from distant galaxies is stretched to longer, redder wavelengths (**redshift**), and the further the galaxy, the faster it recedes. This is the **Hubble-Lemaître law**:`,
        },
        { kind: "equation", formula: "pl15-hubble-law" },
        {
          kind: "md",
          md: md`**The inference:** run the film backwards and everything was once closer, denser and hotter. The British astronomer **Fred Hoyle**, who preferred a universe without a beginning, coined the name **"Big Bang"** on BBC radio in 1949. The decisive evidence came in **1965**, when **Arno Penzias** and **Robert Wilson** at Bell Labs in New Jersey found a faint microwave hiss from every direction in the sky that would not go away (they even cleaned pigeon droppings from their antenna). It was the **cosmic microwave background**: light released when the universe was about 380,000 years old, now cooled to 2.7 K. Measurements by the European Space Agency's Planck satellite put the age of the universe at **13.8 billion years**.

**It was not an explosion in space.** Space itself expands everywhere; there is no centre and no edge we know of. Galaxies are not flying through space away from us; the space between them is stretching.`,
        },
        {
          kind: "explain",
          prompt: "Explain how the fact that more distant galaxies are receding faster leads to the idea that the universe had a hot, dense beginning, and why the microwave background was such strong evidence.",
          answer: "If every galaxy is moving apart at a speed proportional to its distance, then running time backwards brings them all together at about the same moment, roughly 1/H0 ago: a dense, hot past. A hot, dense universe would have been filled with glowing gas, and that light, stretched by expansion, should still fill the sky as faint microwaves. Finding that uniform microwave glow in 1965 confirmed a specific prediction that rival theories without a beginning could not explain.",
        },
        {
          kind: "md",
          md: md`### The scale of it

| Object | Distance | Light-travel time |
|---|---|---|
| The Moon | 384,000 km | 1.3 seconds |
| The Sun | 150 million km | 8.3 minutes |
| Canopus (Suhail) | about 310 light-years | about 310 years |
| Nearest star after the Sun (Proxima Centauri) | 4.2 light-years | 4.2 years |
| Across our galaxy, the Milky Way | about 100,000 light-years | 100,000 years |
| Andromeda galaxy | about 2.5 million light-years | 2.5 million years |
| Edge of the observable universe | about 46 billion light-years (radius) | light emitted 13.8 billion years ago |

The observable radius is larger than 13.8 billion light-years because space has expanded while the light was travelling. A light-year is about $9.5\times10^{12}$ km. The number of galaxies in the observable universe is estimated at hundreds of billions to about two trillion; the estimates differ by method.

### Idea 4: what we do not know

Add up the ordinary matter (atoms: stars, gas, planets, us) and it is only about **5 %** of the universe's energy content.`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "What the universe is made of (Planck satellite, 2018)",
          xKey: "part",
          yLabel: "Share of total energy content (%)",
          series: [{ key: "share", label: "Share (%)" }],
          data: [
            { part: "Ordinary matter", share: 4.9 },
            { part: "Dark matter", share: 26.6 },
            { part: "Dark energy", share: 68.5 },
          ],
          caption: "Shares today, from fits to the cosmic microwave background. About 95 % is matter and energy whose nature is unknown.",
        },
        {
          kind: "md",
          md: md`- **Dark matter (about 27 %).** In **1933** the Swiss astronomer **Fritz Zwicky**, working in California, found that galaxies in the Coma cluster move too fast to be held together by the visible mass. In the 1970s the American astronomer **Vera Rubin** and her colleague Kent Ford showed that the outer parts of spiral galaxies orbit too fast as well. Gravitational lensing and the microwave background point the same way. Something with mass that does not emit light is there; decades of experiments have not identified what. A minority of physicists argue instead that gravity itself behaves differently at low accelerations (modified gravity, such as MOND); this is contested.
- **Dark energy (about 68 %).** In **1998** two teams measuring distant exploding stars (supernovae) found that the expansion is **speeding up**, not slowing down (Nobel Prize 2011 for Saul Perlmutter, Brian Schmidt and Adam Riess). Whatever drives it is called dark energy; its nature is unknown.
- **The Hubble tension.** The expansion rate measured from the early universe (about 67 km/s per megaparsec) and from nearby stars and supernovae (about 73) disagree by more than the stated errors. It may be a measurement problem or a sign of new physics; this is an open question.
- **Deeper open questions:** how to combine quantum theory with general relativity (quantum gravity), why there is more matter than antimatter, and what, if anything, "before" the Big Bang means.`,
        },
        { kind: "sources", refs: ["pl15-r7", "pl15-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Quanta and cosmology with real numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The age of the universe from the Hubble constant",
          given: md`Take $H_0 = 70$ km/s per megaparsec. One megaparsec (Mpc) is $3.086\times10^{19}$ km. One year is $3.156\times10^7$ s.`,
          steps: [
            { md: md`**Meaning of $H_0$:** a galaxy 100 Mpc away recedes at $70\times100 = 7{,}000$ km/s.` },
            { md: md`**Hubble time:** if speeds had been constant, the time since everything was together is $d/v = 1/H_0$.` },
            { md: md`**Convert:** $1/H_0 = 3.086\times10^{19}/70 = 4.41\times10^{17}$ s.` },
            { md: md`**In years:** $4.41\times10^{17}/3.156\times10^7 = 1.40\times10^{10}$ years, about 14.0 billion.` },
          ],
          result: md`The crude estimate gives about 14 billion years, close to the 13.8 billion from detailed models (the expansion first slowed, then sped up, and the two nearly cancel). With $H_0 = 67$ the same sum gives 14.6, with 73 it gives 13.4: the Hubble tension in one line.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: which sunlight can silicon use?",
          given: md`Photon energy in eV $\approx 1240/\lambda$ (nm). Silicon's band gap is 1.12 eV.`,
          steps: [
            { md: md`Red light, 700 nm: $E = 1240/700$.` },
            { md: md`$E \approx 1.77$ eV: above 1.12 eV, so it can free an electron (the extra 0.65 eV becomes heat).`, hidden: true, check: { prompt: "Photon energy at 700 nm (eV)", answer: 1.77, unit: "eV", tolerance: { abs: 0.02 } } },
            { md: md`Longest usable wavelength: $\lambda_{max} = 1240/1.12$.` },
            { md: md`$\lambda_{max} \approx 1{,}107$ nm, about 1.1 μm.`, hidden: true, check: { prompt: "Cut-off wavelength (nm)", answer: 1107, unit: "nm", tolerance: { abs: 5 } } },
          ],
          result: md`Sunlight beyond about 1.1 μm (a large part of the infrared) cannot be used by silicon at all, and blue light wastes over half of each photon's energy as heat. That is the quantum reason behind a panel's efficiency ceiling, and why tandem cells stack materials with different band gaps.`,
        },
        {
          kind: "md",
          md: md`### Which idea is this? Examples and non-examples

| Claim or observation | Verdict |
|---|---|
| Solar cells need photons above a threshold energy | **Photons** (quantum) |
| Nobody can predict when one uranium atom will decay | **Quantum probability** |
| Atoms do not collapse although electrons are attracted to the nucleus | **Uncertainty principle** |
| Distant galaxies' light is redshifted in proportion to distance | **Expansion** (Hubble-Lemaître law) |
| A "quantum healing" bracelet that "realigns your energy field" | **Non-example:** marketing that borrows the word; no quantum effect is involved |
| "The Big Bang happened at one point in space" | **Non-example:** the expansion is of space itself, everywhere |
| "Observing" in quantum physics means a conscious person looking | **Non-example:** any physical interaction that records information counts |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misconceptions",
          md: md`- **"Quantum means anything is possible."** Quantum theory is the most precisely tested theory in science. It forbids far more than it allows.
- **"Uncertainty is about bad instruments."** It is about what a particle's state is.
- **"Dark matter is a fudge."** It is inferred from several independent kinds of evidence (galaxy rotation, cluster motions, lensing, the microwave background). What it is remains unknown; that it is there, or something that mimics it, is well supported.
- **"Galaxies receding faster than light break relativity."** Relativity limits motion through space, not the stretching of space itself.
- **"Scientists know what happened at the very beginning."** The theory works back to a tiny fraction of a second; the very first moment is beyond current physics.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Speaking about the frontier honestly",
      blocks: [
        {
          kind: "md",
          md: md`### Where it shows up in your world

- **Solar energy:** every PV panel is applied quantum physics: photons, band gaps, the efficiency ceiling. When someone asks why panel efficiency is "only" around 20 to 23 %, the band gap is the first part of the answer.
- **Lasers, LEDs, MRI scanners, transistors in every chip:** all quantum devices.
- **The night sky:** in Gulf tradition the rising of **Suhail** (Canopus) in late August signals that the worst of the summer heat is ending. Its light left it about three centuries ago, around the time traditionally given for the founding of Kuwait town.

### Say it well

- "A solar cell counts photons, not brightness: each photon either has enough energy to free an electron or it does not."
- "Quantum theory does not say anything goes. It says nature gives exact probabilities, not exact outcomes."
- "Everything we can see, every star and galaxy, is about 5 % of the universe. The rest is dark matter and dark energy, and nobody knows what they are."`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Numbers that are still moving",
          md: md`- The **shares** of dark energy, dark matter and ordinary matter (68.5, 26.6, 4.9 %) are the Planck 2018 best fits under the standard model; other data sets give slightly different values.
- The **Hubble constant** is genuinely disputed (about 67 against about 73 km/s per Mpc).
- The **number of galaxies** in the observable universe is an estimate that has changed by a factor of ten in the past decade.
- **Canopus's distance** is about 310 light-years from satellite measurements, with an uncertainty of several per cent; the founding date of Kuwait town is itself traditional and debated.`,
        },
        {
          kind: "question",
          question: {
            id: "pl15-l04-p1",
            type: "short",
            prompt: md`A relative shares a video claiming that "quantum physics proves your thoughts shape reality, so this energy bracelet can heal you." Write a kind reply (80 to 130 words) that explains in plain words what quantum physics actually says and why the bracelet claim does not follow.`,
            rubric: [
              "Kind, non-mocking tone suitable for family.",
              "States what quantum physics actually says: small-scale behaviour is lumpy and probabilistic, with precise predictions.",
              "Corrects 'observation' as conscious thought: any physical interaction counts; no evidence that thoughts change outcomes.",
              "Explains that borrowing the word 'quantum' is a marketing pattern and the bracelet has no tested quantum mechanism.",
              "Suggests a sensible test or standard (independent trials) rather than just dismissal.",
            ],
            modelAnswer: md`"I can see why it sounds convincing, quantum physics really is strange. But what it says is narrower: at the scale of atoms, things come in tiny packets and the theory predicts probabilities, very precisely. When physicists say 'observation', they mean any physical interaction with an instrument, not a person thinking. There is no experiment showing that thoughts change physical outcomes. The word 'quantum' is often borrowed by sellers because it sounds scientific. The real test for the bracelet is simple: has it been tried in a proper trial against a dummy bracelet? If not, I would keep the money for something proven."`,
            explanation: md`Correct the specific confusion (observation equals consciousness), give the real content, and point to the test that would settle it.`,
            concepts: ["pl15.quantum-probability", "pl15.uncertainty"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl08-l03", note: "Sagan's standard and Brandolini's law: tools for extraordinary claims like quantum healing." },
        {
          kind: "feynman",
          prompt: "Explain to a friend how we know the universe had a beginning about 13.8 billion years ago.",
          keyPoints: [
            "Light from distant galaxies is redshifted, and the further they are, the faster they recede (Hubble-Lemaître law).",
            "Running the expansion backwards brings everything together: a hot, dense past roughly 1/H0 ago.",
            "A hot early universe predicts a leftover glow; the cosmic microwave background was found in 1965.",
            "Detailed measurements of that glow (Planck satellite) give an age of 13.8 billion years.",
            "It was an expansion of space everywhere, not an explosion from a point; the very first moment is still unknown.",
          ],
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl15" }, caption: "How the module's ideas connect, from Newton's laws to dark energy." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl15-l04-q1",
      type: "mcq",
      prompt: "A very bright infrared lamp at 1,300 nm produces no current in a silicon solar cell. Why?",
      options: [
        "Infrared light is not electromagnetic",
        "Each photon at 1,300 nm has less energy than silicon's 1.12 eV band gap, and brightness only adds more photons, not stronger ones",
        "The cell is too hot",
        "Silicon reflects all infrared light",
      ],
      answer: 1,
      explanation: md`$E \approx 1240/1300 = 0.95$ eV per photon, below 1.12 eV. One photon frees at most one electron, so no number of weak photons will do it.`,
      concepts: ["pl15.photons"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl15-l04-q2",
      type: "numeric",
      prompt: md`What is the energy of a green photon of wavelength 500 nm, in electronvolts? (Use $E \approx 1240/\lambda$.)`,
      answer: 2.48,
      tolerance: { abs: 0.02 },
      unit: "eV",
      explanation: md`$1240/500 = 2.48$ eV.`,
      concepts: ["pl15.photons"],
      difficulty: 1,
    },
    {
      id: "pl15-l04-q3",
      type: "mcq",
      prompt: "Which statement best describes the uncertainty principle?",
      options: [
        "Our instruments are not yet precise enough to measure electrons",
        "A particle does not have both a sharply defined position and a sharply defined momentum at the same time",
        "Conscious observation changes physical reality",
        "Everything in physics is uncertain, so no prediction is reliable",
      ],
      answer: 1,
      explanation: md`It is a property of quantum states ($\Delta x\,\Delta p \geq \hbar/2$), not of instruments or minds, and quantum theory's predictions are extremely precise.`,
      concepts: ["pl15.uncertainty"],
      difficulty: 1,
    },
    {
      id: "pl15-l04-q4",
      type: "numeric",
      prompt: md`With a Hubble constant of 70 km/s per megaparsec, how fast does a galaxy 200 megaparsecs away recede, in km/s?`,
      answer: 14000,
      tolerance: { rel: 0.01 },
      unit: "km/s",
      explanation: md`$v = H_0 d = 70\times200 = 14{,}000$ km/s.`,
      concepts: ["pl15.big-bang"],
      difficulty: 1,
    },
    {
      id: "pl15-l04-q5",
      type: "mcq",
      prompt: "About what share of the universe's energy content is ordinary matter (atoms)?",
      options: ["About 5 %", "About 27 %", "About 68 %", "About 95 %"],
      answer: 0,
      explanation: md`About 5 % ordinary matter, about 27 % dark matter, about 68 % dark energy (Planck 2018).`,
      concepts: ["pl15.dark-universe"],
      difficulty: 1,
    },
    {
      id: "pl15-l04-q6",
      type: "order",
      prompt: "Put these discoveries in order, oldest first.",
      items: [
        "Planck introduces energy quanta",
        "Bohr's quantum model of the atom",
        "Hubble shows distant galaxies recede faster",
        "The cosmic microwave background is discovered",
        "The expansion of the universe is found to be accelerating",
      ],
      explanation: md`1900, 1913, 1929, 1965, 1998.`,
      concepts: ["pl15.photons", "pl15.big-bang", "pl15.dark-universe"],
      difficulty: 1,
    },
    {
      id: "pl15-l04-q7",
      type: "multi",
      prompt: "Which of these are genuinely open questions in physics today? (Select all that apply.)",
      options: [
        "What dark matter is made of",
        "Whether the universe is expanding",
        "Why the two main methods of measuring the Hubble constant disagree",
        "Whether light comes in packets",
        "How to combine quantum theory with general relativity",
      ],
      answer: [0, 2, 4],
      explanation: md`Expansion and light quanta are established beyond reasonable doubt. Dark matter's nature, the Hubble tension and quantum gravity are open.`,
      concepts: ["pl15.dark-universe", "pl15.big-bang"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl15-l04-f1", front: "Photon energy formula", back: md`$E = hf = hc/\lambda$; in eV, about $1240/\lambda$ with $\lambda$ in nm.`, concepts: ["pl15.photons"] },
    { id: "pl15-l04-f2", front: "Why does colour matter more than brightness for a solar cell?", back: "Each photon must carry more energy than the band gap to free an electron; brightness only adds photons.", concepts: ["pl15.photons"] },
    { id: "pl15-l04-f3", front: "Longest wavelength a silicon solar cell can use", back: "About 1,100 nm (1.1 μm), set by silicon's 1.12 eV band gap.", concepts: ["pl15.photons"] },
    { id: "pl15-l04-f4", front: "Heisenberg's uncertainty principle (formula)", back: md`$\Delta x\,\Delta p \geq \hbar/2$.`, concepts: ["pl15.uncertainty"] },
    { id: "pl15-l04-f5", front: "Why is the uncertainty principle not about clumsy measurement?", back: "A particle does not have sharp position and momentum at once; the spread is in its state before any measurement.", concepts: ["pl15.uncertainty"] },
    { id: "pl15-l04-f6", front: "What does quantum theory predict for a single atom's decay?", back: "Only the probability of decay in a given time, never the moment.", concepts: ["pl15.quantum-probability"] },
    { id: "pl15-l04-f7", front: "Hubble-Lemaître law", back: md`$v = H_0 d$: recession speed is proportional to distance.`, concepts: ["pl15.big-bang"] },
    { id: "pl15-l04-f8", front: "Strongest single piece of evidence for the Big Bang", back: "The cosmic microwave background (Penzias and Wilson, 1965): the cooled glow of the hot early universe.", concepts: ["pl15.big-bang"] },
    { id: "pl15-l04-f9", front: "Age of the universe", back: "About 13.8 billion years (Planck satellite).", concepts: ["pl15.big-bang"] },
    { id: "pl15-l04-f10", front: "Evidence for dark matter (one item)", back: "The outer parts of spiral galaxies orbit too fast for their visible mass (Vera Rubin, 1970s).", concepts: ["pl15.dark-universe"] },
    { id: "pl15-l04-f11", front: "What was discovered in 1998 that points to dark energy?", back: "Distant supernovae showed the expansion of the universe is accelerating.", concepts: ["pl15.dark-universe"] },
    { id: "pl15-l04-f12", front: "A vendor sells a 'quantum' energy product to your ministry. What do you ask?", back: "What measurable quantum effect is involved, and where is the independent test data? The word alone is not evidence.", concepts: ["pl15.quantum-probability"] },
  ],
};

export default lesson;
