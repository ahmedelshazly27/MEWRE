import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl17-l03",
  title: "Proof, infinity and limits: Euclid, Cantor and Gödel",
  summary:
    "What makes a mathematical proof different from evidence; Euclid's proof that the primes never end; how limits tamed Zeno's paradoxes; Cantor's discovery that some infinities are bigger than others; and what Gödel's incompleteness theorems really say, and what they do not.",
  minutes: 30,
  takeaway:
    "A proof shows something must be true in every case, and one counterexample kills a universal claim; even so, Gödel showed that no single rulebook can prove every truth of arithmetic.",
  apply:
    "This week, when someone at work makes an 'always' or 'never' claim (every vendor, all projects, never on time), ask yourself what one counterexample would look like and whether you know of one. Write down the claim and the result.",
  objectives: [
    "You can explain the difference between a proof and a pile of confirming examples, and why one counterexample is enough to refute a universal claim.",
    "You can retell Euclid's proof that there are infinitely many primes and spot the common error in it.",
    "You can explain a limit with Zeno's paradox and the series 1/2 + 1/4 + ... = 1.",
    "You can say in plain words what Cantor and Gödel showed, and name two common misuses of Gödel's theorems.",
  ],
  concepts: [
    { id: "pl17.proof", name: "Proof", description: "A chain of steps, each following by agreed rules from axioms or earlier results, that shows a statement holds in every case, not just the cases checked.", competency: "pl-math", related: ["pl17.counterexample", "pl17.incompleteness"] },
    { id: "pl17.counterexample", name: "Counterexample", description: "A single case where a universal claim fails. n² + n + 41 is prime for n = 0 to 39, but n = 40 gives 1,681 = 41²: forty confirmations, one refutation.", competency: "pl-math", related: ["pl17.proof", "pl08.falsifiability"] },
    { id: "pl17.limit", name: "Limit", description: "The value a sequence or sum gets arbitrarily close to: 1/2 + 1/4 + 1/8 + ... has limit 1. Made rigorous by Cauchy (1821) and Weierstrass.", competency: "pl-math", related: ["pl17.countable-uncountable"] },
    { id: "pl17.countable-uncountable", name: "Countable and uncountable infinity", description: "Cantor (1874, 1891): the whole numbers, the even numbers and the fractions can be listed one by one (countable); the real numbers cannot (uncountable), so some infinities are bigger.", competency: "pl-math", related: ["pl17.limit", "pl17.proof"] },
    { id: "pl17.incompleteness", name: "Gödel's incompleteness theorems", description: "Gödel (1931): any consistent formal system strong enough for basic arithmetic contains true statements it cannot prove, and cannot prove its own consistency.", competency: "pl-math", related: ["pl17.proof"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Proof, the infinite and the limits of proof",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In engineering and at the ministry you live on evidence: tests, measurements, track records. Mathematics works differently, and knowing how is a thinking tool: it teaches you the difference between "it held every time we checked" and "it must hold", and that one clear counterexample beats a hundred confirmations. And Cantor and Gödel are names that come up in clever conversation, often misused; you will be the one who knows what they really said.`,
        },
        {
          kind: "md",
          md: md`### A puzzle first

Take the formula $n^2 + n + 41$. Try $n = 0$: 41, prime. $n = 1$: 43, prime. $n = 2$: 47, prime. Keep going: every value up to $n = 39$ is prime (the last is 1,601). Forty successes in a row. Is it always prime?

No. At $n = 40$: $1{,}600 + 40 + 41 = 1{,}681 = 41\times41$. (Leonhard Euler, the great eighteenth-century Swiss mathematician, noted this formula in 1772.) In science, forty confirmations would be strong evidence. In mathematics, they prove nothing, and one case refutes the claim.`,
        },
        {
          kind: "timeline",
          title: "From Greek proof to the limits of proof",
          events: [
            { year: -450, label: "Zeno's paradoxes", detail: md`About 450 BCE, in Elea (southern Italy): motion seems impossible.` },
            { year: -300, label: "Euclid's Elements", detail: md`About 300 BCE, Alexandria: axioms, proofs, infinitely many primes.` },
            { year: 1687, label: "Newton's Principia", detail: md`Calculus (Newton and Leibniz) uses infinitely small quantities.` },
            { year: 1821, label: "Cauchy defines limits", detail: md`Calculus put on a rigorous footing.` },
            { year: 1874, label: "Cantor: bigger infinities", detail: md`The real numbers cannot be listed.` },
            { year: 1900, label: "Hilbert's problems", detail: md`23 open problems set out in Paris.` },
            { year: 1931, label: "Gödel's incompleteness", detail: md`No consistent rulebook proves every arithmetic truth.` },
            { year: 1936, label: "Turing's halting problem", detail: md`Some questions no computer program can decide (module 18).` },
          ],
          caption: "Anchor dates: Euclid (about 300 BCE), Cantor (1874), Gödel (1931).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Euclid, and what was Alexandria?",
          md: md`**Alexandria**, on the Egyptian coast, was founded by **Alexander the Great** in 331 BCE during his conquest of the Persian Empire. After his death his general Ptolemy made Egypt a Greek-ruled kingdom, and Alexandria became the intellectual capital of the Mediterranean, with its famous **Library**. Around **300 BCE**, **Euclid** taught there. We know almost nothing about his life. His *Elements*, thirteen books of geometry and number theory, starts from a few definitions and **axioms** (statements accepted without proof) and derives hundreds of results step by step. It was copied, translated into Arabic in Abbasid Baghdad and later into Latin, and used as a textbook for over 2,000 years. It matters because it set the model of what a proof is.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: proof and counterexample

| | |
|---|---|
| **Statement to memorise** | "A proof shows a statement holds in **every** case, by steps that follow from accepted starting points. One counterexample is enough to refute a universal claim." |
| **Mechanism** | Each step follows by agreed rules of logic from axioms or from results already proved. Nothing rests on observation, so a proof does not weaken with time. |
| **Euclid's proof (Elements, Book IX, Proposition 20)** | Suppose the primes were a finite list $p_1, p_2, \dots, p_k$. Multiply them all and add 1: $N = p_1p_2\cdots p_k + 1$. Dividing $N$ by any prime on the list leaves remainder 1, so none divides it. But every number above 1 has a prime factor, so $N$ has a prime factor **not on the list**. The list was not complete, whatever list you start with. |
| **Proof by contradiction** | Assume the opposite, derive something impossible, conclude the opposite was false. The same structure shows $\sqrt{2}$ is not a fraction. |
| **Evidence strength** | **Certain within its axioms**: a correct proof is as strong as knowledge gets. The only questions are whether the proof has an error and whether the axioms fit the world you apply them to. |
| **Non-example** | "It worked for the last 40 projects" is **induction in the everyday sense**: strong evidence, not proof. (Mathematicians also have "proof by induction", which is a real proof: show it for 1, then show case $n$ implies case $n+1$.) |
| **Say it well** | "That is evidence, not proof. One counterexample would settle it the other way." |`,
        },
        {
          kind: "flow",
          title: "Euclid's proof in five steps",
          steps: [
            { label: "Assume", detail: "Suppose the primes form a finite list." },
            { label: "Build", detail: "Multiply them all and add 1: call it N." },
            { label: "Observe", detail: "No prime on the list divides N (remainder 1)." },
            { label: "Use a known fact", detail: "N has some prime factor (it may be N itself)." },
            { label: "Conclude", detail: "That prime is not on the list: no finite list is complete." },
          ],
          caption: "The proof never says N is prime. It says N has a prime factor that is missing from the list.",
        },
        {
          kind: "explain",
          prompt: "In Euclid's proof, why does it not matter whether N = (product of the primes) + 1 is itself prime?",
          answer: "The proof only needs N to have at least one prime factor that is not on the list. If N is prime, N itself is the new prime. If N is not prime, its prime factors cannot be on the list, because every listed prime leaves remainder 1. Either way the list was incomplete, which is all the argument needs.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Zeno, and what was his paradox?",
          md: md`**Zeno of Elea** (about 490 to 430 BCE) was a Greek philosopher from a colony in southern Italy, a student of Parmenides, who argued that change and motion are illusions. His paradoxes survive mainly through **Aristotle**. The best known: to cross a room you must first cover half the distance, then half of what remains, then half again, forever. Infinitely many steps, so how do you ever arrive? Greek mathematicians avoided the infinite after this. The answer came two thousand years later with the idea of a **limit**. It matters because it is the clearest picture of how an infinite process can have a finite result.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: limits, taming the infinitely many steps

| | |
|---|---|
| **Statement to memorise** | "An infinite sum can have a finite value: the limit is the number the sum gets as close to as you like." |
| **Zeno's answer** | $\frac12 + \frac14 + \frac18 + \dots = 1$. After 10 halvings you have covered $1 - \frac{1}{1024} \approx 0.999$ of the room; the gap shrinks below any distance you name. |
| **History** | **Newton** and **Leibniz** built calculus in the late seventeenth century on "infinitely small" quantities that worked but were hard to justify (in 1734 the philosopher George Berkeley mocked them as "the ghosts of departed quantities"). **Augustin-Louis Cauchy** (1821) and **Karl Weierstrass** (later in the century) made limits precise: "for any tolerance you choose, from some point on, every term is within it." |
| **A famous consequence** | $0.999\ldots = 1$ exactly: there is no gap between them. If $x = 0.999\ldots$, then $10x - x = 9$, so $x = 1$. |
| **Limits** | Not every infinite sum settles: $1 + \frac12 + \frac13 + \frac14 + \dots$ grows without bound, very slowly. |
| **Say it well** | "Zeno's runner arrives because infinitely many steps can add up to a finite distance: that is what a limit is." |`,
        },
        { kind: "equation", formula: "pl17-geometric-series" },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Georg Cantor?",
          md: md`**Georg Cantor** (1845 to 1918) was a German mathematician, born in St Petersburg, who spent his career at the University of Halle. In late nineteenth-century Europe mathematics was being rebuilt on careful foundations, and Cantor asked a simple question: can two infinite collections be compared in size? In **1874** he proved that the real numbers cannot be listed, and in **1891** gave his famous **diagonal argument**. Some leading mathematicians, notably Leopold Kronecker in Berlin, rejected his work, and Cantor suffered long periods of depression. Later it became the foundation of modern mathematics; in 1926 David Hilbert wrote that "no one shall expel us from the paradise that Cantor has created". He matters because he showed that "infinite" is not one thing.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: some infinities are bigger than others

| | |
|---|---|
| **Statement to memorise** | "Two collections are the same size if you can pair them off one to one. The whole numbers and the fractions pair off; the real numbers cannot, so there are more of them." |
| **Countable** | A set you can list as first, second, third... The even numbers are as many as all whole numbers (pair $n$ with $2n$), strange as that sounds. The fractions are countable too. |
| **Hilbert's hotel** | A hotel with infinitely many rooms, all full (a picture from David Hilbert's lectures in the 1920s). A new guest arrives: move everyone from room $n$ to room $n+1$, and room 1 is free. Infinitely many new guests: move everyone to room $2n$, and all the odd rooms are free. |
| **Uncountable** | Suppose you had a complete list of all decimals between 0 and 1. Build a new decimal whose first digit differs from the first number's first digit, whose second digit differs from the second number's second digit, and so on down the **diagonal**. It differs from every number on the list, so the list was not complete. The reals are a **bigger infinity**. |
| **Evidence strength** | **Proved** (within standard set theory). |
| **Non-example** | "Infinity plus one is bigger than infinity" is not Cantor's point: adding one guest to Hilbert's hotel does not change the size. Bigger means no pairing is possible. |
| **Say it well** | "Cantor showed you cannot even list the decimals: there are more of them than there are whole numbers, both infinite." |`,
        },
        {
          kind: "explain",
          prompt: "Why does the diagonal argument prove that no list of decimals can be complete, rather than just showing that one particular list is missing a number?",
          answer: "The construction works on any list you are given: whatever list someone proposes, you can build a decimal that differs from its nth entry in the nth digit, so it is not on that list. Since the argument applies to every possible list, no complete list can exist. That is what 'uncountable' means.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Hilbert and Gödel, and what was at stake?",
          md: md`**David Hilbert** (1862 to 1943), at Göttingen in Germany, was the most influential mathematician of his time. At the 1900 International Congress of Mathematicians in Paris he set out 23 problems for the new century. In the 1920s, after paradoxes in set theory had shaken confidence, he proposed a programme: write all of mathematics as a formal system and prove, by safe methods, that it is **complete** (every true statement provable) and **consistent** (no contradictions). **Kurt Gödel** (1906 to 1978) was a young logician in Vienna, then a city of brilliant intellectual circles. In **1931**, aged 25, he proved that this programme could not succeed as hoped. He left Austria in 1940 for the Institute for Advanced Study in Princeton, where he became a close friend of Albert Einstein.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: Gödel's incompleteness theorems, in plain words

| | |
|---|---|
| **First theorem** | "Any consistent formal system strong enough to do basic arithmetic contains statements that it can neither prove nor disprove." Gödel built a sentence that, in effect, says "this sentence cannot be proved in this system". If the system is consistent, the sentence is true and unprovable. |
| **Second theorem** | "Such a system cannot prove its own consistency." |
| **What it means** | Mathematical truth is bigger than any single fixed rulebook. You can add the unprovable sentence as a new axiom, but the new system has its own unprovable sentence. |
| **Evidence strength** | **Proved**, and among the most carefully checked results in logic. |
| **What it does NOT mean** | It does not say "nothing can be known", "all systems are inconsistent", "mathematics is unreliable", or anything directly about law, religion, economics or the human mind. It applies to **formal systems** that can express arithmetic. Arguments that stretch it further are contested at best. |
| **Link** | In 1936 Alan Turing proved a cousin result for computers: no program can decide, for every program, whether it will stop (module 18). |
| **Say it well** | "Gödel showed that any consistent rulebook for arithmetic leaves some truths unprovable inside it. It is a result about formal systems, not a licence to say we can know nothing." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Stories to tell carefully",
          md: md`- **Hippasus**, a Pythagorean said to have been drowned for revealing that $\sqrt{2}$ is irrational, is a **legend** from late sources. Present it as a story, not history.
- **Hilbert's hotel** is usually traced to a 1924 lecture by Hilbert and was made famous by George Gamow's book *One Two Three... Infinity* (1947); check before giving the year as fact.
- Popular claims that Gödel "proves" the mind is not a computer (associated with the British physicist Roger Penrose and, earlier, the Oxford philosopher John Lucas) are **contested** among logicians and philosophers.`,
        },
        { kind: "sources", refs: ["pl17-r5", "pl17-r6", "pl17-r7", "pl17-r2"] },
      ],
    },
    {
      layer: "applied",
      title: "Working through the arguments",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Run Euclid's construction on real lists",
          given: md`Apply "multiply the primes on the list and add 1" to two lists and see what the proof does and does not claim.`,
          steps: [
            { md: md`**List {2, 3, 5}:** $N = 30 + 1 = 31$, which is prime and not on the list.` },
            { md: md`**List {2, 3, 5, 7}:** $N = 210 + 1 = 211$, also prime.` },
            { md: md`**List {2, 3, 5, 7, 11, 13}:** $N = 30{,}030 + 1 = 30{,}031$.` },
            { md: md`**Factorise:** $30{,}031 = 59\times509$. **Not prime.**` },
            { md: md`**But** 59 and 509 are primes **missing from the list**, exactly as the proof says. The pattern "N is always prime" fails; the theorem does not.` },
          ],
          result: md`The proof claims only that $N$ has a prime factor outside the list. The popular version, "N is always a new prime", is false, and 30,031 is the counterexample. Reading a proof carefully means knowing exactly what it claims.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: Zeno's runner after ten halvings",
          given: md`A runner covers half the remaining distance in each stage. Use $S_n = 1 - (1/2)^n$ for the share of the room covered after $n$ stages.`,
          steps: [
            { md: md`After 1 stage: $S_1 = 1/2$; after 2: $S_2 = 3/4$.` },
            { md: md`After 10 stages: $S_{10} = 1 - 1/1024$.`, hidden: true, check: { prompt: "S₁₀ to three decimal places", answer: 0.999, tolerance: { abs: 0.0005 } } },
            { md: md`The gap left after 10 stages is $1/1024$ of the room, about 0.1 %.` },
            { md: md`To make the gap smaller than one millionth you need $2^n > 1{,}000{,}000$, so $n = 20$ ($2^{20} = 1{,}048{,}576$).`, hidden: true, check: { prompt: "Smallest number of stages for a gap below one millionth", answer: 20, tolerance: { abs: 0 } } },
          ],
          result: md`For any tolerance you name, there is a stage after which the runner is closer than that. That is exactly the definition of the limit being 1, so the runner arrives.`,
        },
        {
          kind: "question",
          question: {
            id: "pl17-l03-p1",
            type: "mcq",
            prompt: "Hilbert's hotel is full. A coach with infinitely many new guests (numbered 1, 2, 3...) arrives. Which instruction makes room for all of them?",
            options: [
              "Move everyone from room n to room n + 1",
              "Move everyone from room n to room 2n, then put the new guests in the odd-numbered rooms",
              "It cannot be done: the hotel is full",
              "Build a second hotel",
            ],
            answer: 1,
            explanation: md`Moving each guest to room $2n$ fills the even rooms and frees every odd room: infinitely many vacancies. Moving to $n+1$ frees only room 1.`,
            concepts: ["pl17.countable-uncountable"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Thinking like a mathematician at work",
      blocks: [
        {
          kind: "md",
          md: md`### Habits worth stealing from proof

| Habit | In practice |
|---|---|
| **State your axioms** | "We are assuming the grid connection is ready by June." Most disagreements are about unstated starting points. |
| **Define terms before arguing** | "Commissioning complete" means what, exactly? A proof cannot start without definitions; neither can a contract. |
| **Hunt the counterexample** | When someone says "every" or "never", ask for, or look for, one case that breaks it. |
| **Know what the claim actually says** | Like Euclid's proof (not "N is prime"), many reports and clauses claim less than people repeat. |
| **Respect evidence too** | Outside mathematics there are no proofs, only evidence of different strength. Do not demand proof where only evidence is possible. |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "How Gödel and infinity get misused",
          md: md`- "Gödel proved we can never be sure of anything." No: he proved a precise limit on formal systems for arithmetic.
- "By Gödel, the law (or the constitution, or economics) is incomplete." A legal code is not a formal system of arithmetic; whatever you want to say about gaps in law, Gödel does not prove it.
- "Infinity is just a very big number." Infinite sets behave differently: a part can be as big as the whole (the even numbers and all whole numbers).
- "0.999... is just below 1." It equals 1.`,
        },
        {
          kind: "question",
          question: {
            id: "pl17-l03-p2",
            type: "short",
            prompt: md`In a meeting, a supplier says: "Our inverters have never failed in heat. We have installed them at 40 sites across the Gulf with no heat-related failures, so they will not fail at Shagaya." Write what you would reply (70 to 130 words), using the difference between evidence and proof, and asking for the right additional information.`,
            rubric: [
              "Acknowledges the 40-site record as real evidence (not dismissive).",
              "Points out that a track record is evidence, not proof: it cannot guarantee the next case.",
              "Notes the reference class question: whether those 40 sites match Shagaya's conditions (temperature, dust, loading, age).",
              "Asks for specific additional information: test data at rated temperature, derating curves, failure data from comparable sites, warranty terms.",
              "Optionally notes that one documented failure elsewhere would refute 'never'.",
              "Professional and concise.",
            ],
            modelAnswer: md`"Forty sites with no heat failures is a good record, and we take it seriously. But it is evidence, not a guarantee: it tells us they have not failed yet in those conditions. Before we rely on it, I would like to know how similar those sites are to Shagaya: peak ambient temperatures, dust, loading, and how many years they have run. Could you also share the type-test results at rated temperature, the derating curve, field failure rates across your whole fleet, not only these sites, and the warranty terms that apply if a heat failure does happen? If any unit has failed in heat anywhere, we would rather hear about it now."`,
            explanation: md`The mathematical habit is to separate "has always held" from "must hold", then ask for evidence that addresses the gap and for the possible counterexample.`,
            concepts: ["pl17.proof", "pl17.counterexample"],
            difficulty: 2,
          },
        },
        {
          kind: "xref",
          to: "pl08-l01",
          note: "Popper's falsifiability is the scientific cousin of the counterexample: a universal claim can be refuted by one case but never fully confirmed by many.",
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without technical words, how there can be 'different sizes of infinity'.",
          keyPoints: [
            "Two collections are the same size if you can pair them off one to one.",
            "The whole numbers and the even numbers pair off (n with 2n), so they are the same size even though one is part of the other.",
            "Any list of decimals misses some decimal: change the first digit of the first, the second digit of the second, and so on.",
            "So the decimals cannot be paired with the whole numbers: there are more of them.",
            "This was Georg Cantor's discovery in the 1870s to 1890s.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl17-l03-q1",
      type: "mcq",
      prompt: md`$n^2 + n + 41$ gives a prime for every $n$ from 0 to 39. What does this show about whether it is always prime?`,
      options: [
        "It proves it is always prime, since 40 cases is a lot",
        "It is strong evidence but not proof; and in fact n = 40 gives 41², a counterexample",
        "It proves it is prime for all odd n",
        "Nothing, because 40 is too few cases to count as evidence",
      ],
      answer: 1,
      explanation: md`$40^2 + 40 + 41 = 1{,}681 = 41^2$. Many confirmations cannot prove a universal claim; one counterexample refutes it.`,
      concepts: ["pl17.counterexample", "pl17.proof"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl17-l03-q2",
      type: "mcq",
      prompt: "In Euclid's proof that there are infinitely many primes, what is true of N = (product of the listed primes) + 1?",
      options: [
        "N is always prime",
        "N always has a prime factor that is not on the list",
        "N is always even",
        "N is always divisible by the largest prime on the list",
      ],
      answer: 1,
      explanation: md`Every listed prime leaves remainder 1, so N's prime factors are new. N need not be prime: $2\cdot3\cdot5\cdot7\cdot11\cdot13 + 1 = 30{,}031 = 59\times509$.`,
      concepts: ["pl17.proof"],
      difficulty: 2,
    },
    {
      id: "pl17-l03-q3",
      type: "numeric",
      prompt: md`What is $\frac12 + \frac14 + \frac18 + \frac1{16} + \frac1{32}$? (Give a decimal.)`,
      answer: 0.96875,
      tolerance: { abs: 0.0001 },
      explanation: md`$S_5 = 1 - (1/2)^5 = 1 - 1/32 = 31/32 = 0.96875$. The infinite sum has limit 1.`,
      concepts: ["pl17.limit"],
      difficulty: 1,
    },
    {
      id: "pl17-l03-q4",
      type: "multi",
      prompt: "Which of these sets are countable, meaning they can be listed one by one? (Select all that apply.)",
      options: [
        "The whole numbers 1, 2, 3, ...",
        "The even numbers",
        "All fractions (ratios of whole numbers)",
        "All real numbers between 0 and 1",
      ],
      answer: [0, 1, 2],
      explanation: md`The whole numbers, even numbers and fractions are countable. The reals between 0 and 1 are uncountable (Cantor's diagonal argument).`,
      concepts: ["pl17.countable-uncountable"],
      difficulty: 2,
    },
    {
      id: "pl17-l03-q5",
      type: "order",
      prompt: "Put these in chronological order, oldest first.",
      items: [
        "Euclid's Elements",
        "Newton and Leibniz develop calculus",
        "Cauchy makes limits rigorous",
        "Cantor shows the real numbers cannot be listed",
        "Gödel's incompleteness theorems",
      ],
      explanation: md`About 300 BCE; late 1600s; 1821; 1874; 1931.`,
      concepts: ["pl17.proof", "pl17.limit", "pl17.countable-uncountable", "pl17.incompleteness"],
      difficulty: 1,
    },
    {
      id: "pl17-l03-q6",
      type: "decision",
      prompt: md`A speaker at a conference says: "Gödel proved that every system is incomplete, so no regulation can ever cover all cases. That is why rules are pointless." How do you respond?`,
      options: [
        { text: "Agree: Gödel settled this.", score: 0, feedback: "Gödel's theorems are about formal systems that can express arithmetic, not regulations." },
        { text: "Say Gödel's theorems are about formal systems for arithmetic; regulations may well have gaps, but that needs its own argument, and gaps do not make rules pointless.", score: 1, feedback: "Accurate on Gödel and fair on the underlying point about gaps." },
        { text: "Say Gödel was later proved wrong.", score: 0, feedback: "False: the theorems are proved and universally accepted." },
      ],
      explanation: md`The theorems are precise results about formal systems. Using them as a metaphor is fine if labelled as one; using them as proof outside mathematics is a misuse.`,
      concepts: ["pl17.incompleteness"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl17-l03-f1", front: "Proof versus evidence", back: "A proof shows a claim holds in every case; evidence makes it more or less likely from cases observed.", concepts: ["pl17.proof"] },
    { id: "pl17-l03-f2", front: "How many counterexamples refute a universal claim?", back: "One.", concepts: ["pl17.counterexample"] },
    { id: "pl17-l03-f3", front: md`Counterexample to "$n^2 + n + 41$ is always prime"`, back: md`$n = 40$: $1{,}681 = 41^2$.`, concepts: ["pl17.counterexample"] },
    { id: "pl17-l03-f4", front: "Euclid's proof of infinitely many primes: the key step", back: "Multiply all primes on a supposed complete list and add 1; its prime factors cannot be on the list.", concepts: ["pl17.proof"] },
    { id: "pl17-l03-f5", front: "Common error about Euclid's N = (product of primes) + 1", back: "Thinking N is always prime; 2·3·5·7·11·13 + 1 = 30,031 = 59 × 509.", concepts: ["pl17.proof"] },
    { id: "pl17-l03-f6", front: "Zeno's paradox resolved in one sentence", back: "Infinitely many steps can add up to a finite distance: 1/2 + 1/4 + 1/8 + ... = 1 (a limit).", concepts: ["pl17.limit"] },
    { id: "pl17-l03-f7", front: "Is 0.999... less than 1?", back: "No: it equals 1 (if x = 0.999..., then 10x − x = 9, so x = 1).", concepts: ["pl17.limit"] },
    { id: "pl17-l03-f8", front: "Cantor: when are two infinite sets the same size?", back: "When they can be paired off one to one.", concepts: ["pl17.countable-uncountable"] },
    { id: "pl17-l03-f9", front: "Why are the real numbers uncountable?", back: "The diagonal argument: from any list of decimals you can build one that differs from the nth entry in its nth digit.", concepts: ["pl17.countable-uncountable"] },
    { id: "pl17-l03-f10", front: "Gödel's first incompleteness theorem (1931) in plain words", back: "Any consistent formal system strong enough for arithmetic has true statements it cannot prove.", concepts: ["pl17.incompleteness"] },
    { id: "pl17-l03-f11", front: "What Gödel's theorems do NOT show", back: "That nothing can be known, or anything directly about law, minds or society: they are about formal systems.", concepts: ["pl17.incompleteness"] },
    { id: "pl17-l03-f12", front: "At work: a supplier says 'never failed at 40 sites'. What is the mathematical habit?", back: "Treat it as evidence, not proof; ask whether the sites match yours and look for the counterexample.", concepts: ["pl17.counterexample"] },
  ],
};

export default lesson;
